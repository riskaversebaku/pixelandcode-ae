const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};

function corsHeaders(origin) {
  return {
    ...JSON_HEADERS,
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: corsHeaders(origin),
  });
}

function text(value, maxLength) {
  return String(value ?? "").trim().slice(0, maxLength);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function verifyTurnstile(env, token, remoteIp) {
  if (!env.TURNSTILE_SECRET_KEY) {
    return { ok: false, configuration: true };
  }

  const body = new FormData();
  body.set("secret", env.TURNSTILE_SECRET_KEY);
  body.set("response", token);
  if (remoteIp) body.set("remoteip", remoteIp);

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    { method: "POST", body },
  );
  if (!response.ok) return { ok: false };

  const result = await response.json();
  return { ok: result.success === true };
}

const contactWorker = {
  async fetch(request, env) {
    const allowedOrigins = String(env.ALLOWED_ORIGINS || "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean);
    const origin = request.headers.get("Origin") || "";

    if (request.method === "GET") {
      return Response.json({ ok: true, service: "pixelandcode-contact" });
    }

    if (!allowedOrigins.includes(origin)) {
      return new Response("Origin not allowed", { status: 403 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(origin),
      });
    }

    if (request.method !== "POST") {
      return json({ ok: false, error: "Method not allowed" }, 405, origin);
    }

    const contentType = request.headers.get("Content-Type") || "";
    if (!contentType.includes("application/json")) {
      return json({ ok: false, error: "Invalid content type" }, 415, origin);
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ ok: false, error: "Invalid JSON" }, 400, origin);
    }

    const name = text(payload.name, 120);
    const email = text(payload.email, 180);
    const company = text(payload.company, 160);
    const projectType = text(payload.projectType, 120);
    const planning = text(payload.planning, 240);
    const description = text(payload.description, 5000);
    const locale = payload.locale === "ar" ? "ar" : "en";
    const honeypot = text(payload.website, 200);
    const startedAt = Number(payload.startedAt);
    const turnstileToken = text(payload.turnstileToken, 2048);
    const remoteIp = request.headers.get("CF-Connecting-IP") || "";

    if (
      !name ||
      !validEmail(email) ||
      !projectType ||
      description.length < 20
    ) {
      return json(
        { ok: false, error: "Please complete the required fields." },
        400,
        origin,
      );
    }

    if (honeypot || !Number.isFinite(startedAt) || Date.now() - startedAt < 2500) {
      return json({ ok: false, error: "Submission rejected." }, 400, origin);
    }

    const turnstile = await verifyTurnstile(env, turnstileToken, remoteIp);
    if (!turnstile.ok) {
      return json(
        {
          ok: false,
          error: turnstile.configuration
            ? "Contact service is not configured."
            : "Spam verification failed. Please try again.",
        },
        turnstile.configuration ? 503 : 400,
        origin,
      );
    }

    if (!env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL || !env.CONTACT_TO_EMAIL) {
      return json(
        { ok: false, error: "Contact service is not configured." },
        503,
        origin,
      );
    }

    const subjectCompany = company || name;
    const subject = `Project inquiry — ${subjectCompany}`;
    const rows = [
      ["Name", name],
      ["Business email", email],
      ["Company", company || "Not provided"],
      ["Project type", projectType],
      ["Budget / timeline", planning || "Not provided"],
      ["Language", locale],
      ["Description", description],
    ];
    const textBody = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
    const htmlBody = `<!doctype html>
<html><body style="margin:0;background:#f5f5f3;color:#181818;font-family:Arial,sans-serif">
  <div style="max-width:680px;margin:0 auto;padding:32px 20px">
    <div style="background:#090909;color:#fff;border-radius:14px 14px 0 0;padding:24px">
      <div style="color:#ff3b30;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase">Pixel &amp; Code</div>
      <h1 style="margin:10px 0 0;font-size:26px">New project inquiry</h1>
    </div>
    <div style="background:#fff;border:1px solid #ddd;border-top:0;border-radius:0 0 14px 14px;padding:24px">
      <table style="width:100%;border-collapse:collapse">
        ${rows
          .map(
            ([label, value]) => `<tr>
              <th style="width:170px;padding:10px 12px 10px 0;border-bottom:1px solid #eee;text-align:left;vertical-align:top;font-size:12px;color:#666">${escapeHtml(label)}</th>
              <td style="padding:10px 0;border-bottom:1px solid #eee;font-size:15px;line-height:1.6">${escapeHtml(value).replace(/\n/g, "<br>")}</td>
            </tr>`,
          )
          .join("")}
      </table>
      <p style="margin:22px 0 0;color:#777;font-size:12px">Reply directly to this email to contact ${escapeHtml(name)}.</p>
    </div>
  </div>
</body></html>`;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": crypto.randomUUID(),
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL,
        to: [env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendResponse.ok) {
      console.error("Resend request failed", resendResponse.status);
      return json(
        { ok: false, error: "The message could not be sent. Please email us directly." },
        502,
        origin,
      );
    }

    const result = await resendResponse.json();
    return json({ ok: true, id: result.id }, 200, origin);
  },
};

export default contactWorker;
