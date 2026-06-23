#!/usr/bin/env node
import { fileURLToPath } from "node:url";
import path from "node:path";
import process from "node:process";

import {
  installForPlatforms,
  parseInstallArgs,
  printInstallUsage,
} from "../scripts/install-support.mjs";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);

if (args[0] === "install") {
  await runInstall(args.slice(1));
} else {
  printSkillUsage();
}

async function runInstall(argv) {
  let options;
  try {
    options = parseInstallArgs(argv);
  } catch (error) {
    console.error(`[repo-hunt] ${error.message}`);
    console.error("");
    console.error(printInstallUsage());
    process.exit(2);
  }

  if (options.help) {
    console.log(printInstallUsage());
    return;
  }

  try {
    const results = await installForPlatforms({
      packageRoot,
      homeDir: process.env.HOME ?? process.env.USERPROFILE,
      ...options,
    });

    for (const result of results) {
      console.log(`[repo-hunt] ${result.action} ${result.platform}: ${result.destination}`);
    }
  } catch (error) {
    console.error(`[repo-hunt] ${error.message}`);
    process.exit(1);
  }
}

function printSkillUsage() {
  console.log(`Repo Hunt is an agent skill for finding trustworthy repositories.

Install it into Claude Code, Codex, and Cursor:

  repo-hunt install --platform all

Then invoke it from your agent:

  /repo-hunt best React data table library
`);
}
