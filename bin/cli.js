#!/usr/bin/env node
// Installs the skill folder into every AI agent that is present on this machine.
const fs = require("fs"), os = require("os"), path = require("path");
const NAME = "adys-design-skill";
const VER = require("../package.json").version;
const SRC = path.join(__dirname, "..", "skill", NAME);
const H = os.homedir();
// [label, agent config dir (must exist unless --all), skills dir]
const AGENTS = [
  ["Claude Code", ".claude", ".claude/skills"],
  ["Codex CLI", ".codex", ".codex/skills"],
  ["Gemini CLI", ".gemini", ".gemini/skills"],
  ["GitHub Copilot", ".copilot", ".copilot/skills"],
  ["Cursor", ".cursor", ".cursor/skills"],
  ["OpenCode", ".config/opencode", ".config/opencode/skills"],
  ["Shared agents (.agents)", ".agents", ".agents/skills"],
];
const a = process.argv.slice(2);
const flag = (f) => a.includes(f);
const cmd = a.find((x) => !x.startsWith("-")) || "install";
if (flag("-h") || flag("--help") || cmd === "help") {
  console.log(`adys-designskill [install|uninstall|list] [--all] [--agent <name>] [--project]
  install     copy the skill into each detected agent (default)
  uninstall   remove it from each agent
  list        show detected agents
  --all       install for every known agent even if not detected
  --agent X   only agents whose label contains X (e.g. claude, codex)
  --project   install into ./ (project-level) instead of your home folder`);
  process.exit(0);
}
const base = flag("--project") ? process.cwd() : H;
const only = a.includes("--agent") ? (a[a.indexOf("--agent") + 1] || "").toLowerCase() : null;
const targets = AGENTS.filter(([l, d]) =>
  (!only || l.toLowerCase().includes(only)) &&
  (flag("--all") || flag("--project") || fs.existsSync(path.join(H, d))));
if (cmd === "list") {
  AGENTS.forEach(([l, d]) => console.log((fs.existsSync(path.join(H, d)) ? "found    " : "missing  ") + l));
  process.exit(0);
}
if (!targets.length) { console.log("No supported agent found. Use --all to install anyway."); process.exit(1); }
const cp = (s, d) => { fs.mkdirSync(d, { recursive: true });
  for (const e of fs.readdirSync(s, { withFileTypes: true })) {
    const x = path.join(s, e.name), y = path.join(d, e.name);
    e.isDirectory() ? cp(x, y) : fs.copyFileSync(x, y); } };
for (const [label, , sk] of targets) {
  const dest = path.join(base, sk, NAME);
  if (cmd === "uninstall") { fs.rmSync(dest, { recursive: true, force: true }); console.log("removed   " + label + "  " + dest); }
  else { fs.rmSync(dest, { recursive: true, force: true }); cp(SRC, dest); fs.writeFileSync(path.join(dest, "VERSION"), VER + "\n"); console.log("installed v" + VER + " " + label + "  " + dest); }
}
if (cmd !== "uninstall") console.log('\nDone. In your agent say: "use adys design skill to create <your page>"');
