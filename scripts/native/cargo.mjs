#!/usr/bin/env node
/**
 * Cross-platform runner for the Rust backend (replaces `bash scripts/native/task-*.sh`).
 *
 * Why this exists: on Windows, plain PowerShell and cmd.exe resolve `bash` to
 * C:\Windows\System32\bash.exe, which is WSL, not Git Bash. WSL has no cargo on PATH
 * and cannot see the Windows toolchain, so `pnpm dev` only worked when the shell was
 * Git Bash (Git prepends its own usr/bin to PATH).
 *
 * This runner reproduces what the .sh scripts do - run cargo with apps/server as the
 * working directory so `dotenvy::dotenv()` finds apps/server/.env - without a shell.
 *
 * Usage: node scripts/native/cargo.mjs <cargo-subcommand> [...args]
 */
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const serverDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../apps/server");

const [command, ...args] = process.argv.slice(2);

if (!command) {
  console.error("usage: node scripts/native/cargo.mjs <cargo-subcommand> [...args]");
  process.exit(1);
}

const child = spawn("cargo", [command, ...args], {
  cwd: serverDir,
  stdio: "inherit",
  shell: false,
});

const forward = (signal) => () => child.kill(signal);

process.once("SIGINT", forward("SIGINT"));
process.once("SIGTERM", forward("SIGTERM"));

child.once("error", (error) => {
  console.error(`failed to start cargo: ${error.message}`);
  process.exit(1);
});

child.once("exit", (code, signal) => {
  if (signal) {
    process.exit(1);
  }
  process.exit(code ?? 1);
});
