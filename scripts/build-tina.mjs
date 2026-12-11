import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import { join } from "node:path";

const cloudConfigured = Boolean(
  process.env.NEXT_PUBLIC_TINA_CLIENT_ID && process.env.TINA_TOKEN,
);
const args = cloudConfigured
  ? ["build", "--content=local"]
  : ["build", "--local", "--skip-cloud-checks"];

if (!cloudConfigured) {
  console.warn(
    "Tina Cloud credentials are not configured. Validating the CMS locally; the production admin bundle will not be published.",
  );
}

const result = spawnSync("tinacms", args, {
  env: process.env,
  shell: process.platform === "win32",
  stdio: "inherit",
});

if (result.error) {
  throw result.error;
}

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

if (!cloudConfigured) {
  rmSync(join(process.cwd(), "public", "admin"), {
    force: true,
    recursive: true,
  });
}
