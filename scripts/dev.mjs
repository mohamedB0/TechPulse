import { spawn } from "node:child_process";

const services = [
  { name: "api", args: ["run", "dev", "--workspace=apps/api"] },
  { name: "web", args: ["run", "dev", "--workspace=apps/web"] },
];

const children = services.map(({ name, args }) => {
  const child = spawn("npm", args, {
    stdio: "inherit",
    shell: true,
  });

  child.on("exit", (code) => {
    if (code && code !== 0) {
      console.error(`[${name}] exited with code ${code}`);
    }
  });

  return child;
});

function shutdown() {
  for (const child of children) {
    child.kill();
  }
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
