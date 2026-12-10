"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const assetBase = "https://questerland.sfo2.cdn.digitaloceanspaces.com/questerland/mfe/reservation/current";
const scriptUrl = `${assetBase}/static/js/main.js`;
const styleUrl = `${assetBase}/static/css/main.css`;
const resizeMessage = "questerland-reservation-mfe-height";
const errorMessage = "questerland-reservation-mfe-error";

export function QuesterlandLiveMfe() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(720);
  const [failed, setFailed] = useState(false);

  const documentHtml = useMemo(
    () => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="stylesheet" href="${styleUrl}" />
    <style>
      html, body { margin: 0; min-height: 100%; background: #111316; }
      body, body * { font-family: Arial, sans-serif !important; }
      #root { min-height: 240px; }
      .mfe-loading { padding: 48px 24px; color: #afb1bd; font: 500 16px/1.5 Roboto, Arial, sans-serif; text-align: center; }
    </style>
    <script>
      window.wpmlLanguage = "en";
      window.quest_res_questname = "magic";
      window.quest_res_post_id = 13194;
      window.successfullReservation = "https://questerland.cz/en/thank-you-for-your-reservation/";

      function reportHeight() {
        parent.postMessage({
          type: "${resizeMessage}",
          height: Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)
        }, "*");
      }

      window.addEventListener("error", function () {
        parent.postMessage({ type: "${errorMessage}" }, "*");
      });
      window.addEventListener("load", reportHeight);
      new MutationObserver(reportHeight).observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true
      });
      new ResizeObserver(reportHeight).observe(document.documentElement);
    </script>
  </head>
  <body>
    <div id="root"><div class="mfe-loading">Loading live reservation system…</div></div>
    <script defer src="${scriptUrl}"></script>
    <style>
      html,
      body,
      #root,
      #root > div,
      .MuiScopedCssBaseline-root {
        background: #111316 !important;
      }
    </style>
  </body>
</html>`,
    []
  );

  useEffect(() => {
    function receiveMessage(event: MessageEvent) {
      if (event.source !== iframeRef.current?.contentWindow || typeof event.data !== "object" || event.data === null) {
        return;
      }

      if (event.data.type === resizeMessage && typeof event.data.height === "number") {
        setHeight(Math.min(Math.max(event.data.height, 320), 5000));
      }

      if (event.data.type === errorMessage) {
        setFailed(true);
      }
    }

    window.addEventListener("message", receiveMessage);
    return () => window.removeEventListener("message", receiveMessage);
  }, []);

  if (failed) {
    return (
      <div role="alert" className="border border-red-900 bg-red-950/30 p-5 text-sm leading-7 text-red-200">
        The live reservation system could not be loaded. Use the local preview or open Questerland directly.
      </div>
    );
  }

  return (
    <iframe
      ref={iframeRef}
      title="Live Questerland School of Magic reservation"
      srcDoc={documentHtml}
      sandbox="allow-forms allow-popups allow-scripts"
      className="w-full rounded-xl border border-line bg-[#111316]"
      style={{ height }}
    />
  );
}
