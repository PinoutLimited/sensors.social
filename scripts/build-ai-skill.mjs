// Builds the Claude skill archive public/ai/altruist-skill.zip from public/altruist-ai-guide.md,
// so the guide stays the single source. Sections 1–8 and the closing checklist always apply and go
// into SKILL.md; sections 9–20 become reference files the assistant opens only when it needs them.
// Runs before `vite build` (npm "prebuild"); the archive is generated, not committed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Buffer } from "node:buffer";
import process from "node:process";
import { deflateRawSync } from "node:zlib";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const GUIDE = join(ROOT, "public", "altruist-ai-guide.md");
const OUT = join(ROOT, "public", "ai", "altruist-skill.zip");
const GPT_OUT = join(ROOT, "public", "ai", "chatgpt-instructions.txt");
const SKILL = "altruist-sensors";
const CORE_LAST = 8;

export function splitSections(md) {
  const lines = md.split("\n");
  const sections = [];
  let head = [];
  let current = null;
  let fenced = false;
  for (const line of lines) {
    if (line.startsWith("```")) fenced = !fenced;
    if (!fenced && line.startsWith("## ")) {
      current = { title: line.slice(3).trim(), lines: [line] };
      sections.push(current);
    } else if (current) {
      current.lines.push(line);
    } else {
      head.push(line);
    }
  }
  return { head: head.join("\n"), sections };
}

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function buildSkill(md) {
  const { head, sections } = splitSections(md);
  const version = (head.match(/\*\*Version:\*\*\s*([0-9.]+)/) || [])[1];
  if (!version) throw new Error("guide header has no **Version:**");
  const numbered = sections.map((s) => ({ ...s, n: Number((s.title.match(/^(\d+)\./) || [])[1]) }));
  const core = numbered.filter((s) => s.n >= 1 && s.n <= CORE_LAST);
  const refs = numbered.filter((s) => s.n > CORE_LAST);
  const tail = numbered.filter((s) => !s.n);
  if (core.length !== CORE_LAST || !refs.length) throw new Error("unexpected guide section layout");

  const files = {};
  const index = refs.map((s) => {
    const name = `references/${String(s.n).padStart(2, "0")}-${slug(
      s.title.replace(/^\d+\.\s*/, "")
    )}.md`;
    files[`${SKILL}/${name}`] = s.lines.join("\n").trim() + "\n";
    return `- \`${name}\` — ${s.title}`;
  });
  const intro = head
    .split("\n")
    .filter((l) => !l.startsWith(">"))
    .join("\n")
    .trim();
  files[`${SKILL}/SKILL.md`] = [
    "---",
    `name: ${SKILL}`,
    "description: Guides a person through setting up, troubleshooting and using Altruist air-quality " +
      "devices (Urban, Insight) and the sensors.social map, and answers questions about the sensor " +
      "network, its data, the API and running your own RoSeMAN. Use when the user mentions Altruist, " +
      "sensors.social, an Urban or Insight sensor, RoSeMAN, or scanned the QR code on the device.",
    "---",
    "",
    intro,
    "",
    `Installed as a Claude skill (guide version ${version}). The sections below always apply. ` +
      "The rest of the guide is split into reference files: open the one you need before answering " +
      "about that topic, and do not answer from memory where a file covers it.",
    "",
    "This copy does not update itself. If you can open links, compare its version with " +
      "https://sensors.social/altruist-ai-guide.md once per conversation. If that guide is newer, follow it " +
      "and tell the user that a new skill is at https://sensors.social/ai/altruist-skill.zip.",
    "",
    ...core.map((s) => s.lines.join("\n").trim() + "\n"),
    "## Reference files",
    "",
    ...index,
    "",
    ...tail.map((s) => s.lines.join("\n").trim() + "\n"),
  ].join("\n");
  return { version, files };
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// Fixed timestamp (1 Jan 2026) so the archive is byte-identical for the same guide.
const DOS_TIME = 0;
const DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;

export function zip(files) {
  const local = [];
  const central = [];
  let offset = 0;
  for (const [name, text] of Object.entries(files)) {
    const nameBuf = Buffer.from(name, "utf8");
    const data = Buffer.from(text, "utf8");
    const packed = deflateRawSync(data, { level: 9 });
    const crc = crc32(data);
    const h = Buffer.alloc(30);
    h.writeUInt32LE(0x04034b50, 0);
    h.writeUInt16LE(20, 4);
    h.writeUInt16LE(0x0800, 6);
    h.writeUInt16LE(8, 8);
    h.writeUInt16LE(DOS_TIME, 10);
    h.writeUInt16LE(DOS_DATE, 12);
    h.writeUInt32LE(crc, 14);
    h.writeUInt32LE(packed.length, 18);
    h.writeUInt32LE(data.length, 22);
    h.writeUInt16LE(nameBuf.length, 26);
    local.push(h, nameBuf, packed);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0);
    c.writeUInt16LE(20, 4);
    c.writeUInt16LE(20, 6);
    c.writeUInt16LE(0x0800, 8);
    c.writeUInt16LE(8, 10);
    c.writeUInt16LE(DOS_TIME, 12);
    c.writeUInt16LE(DOS_DATE, 14);
    c.writeUInt32LE(crc, 16);
    c.writeUInt32LE(packed.length, 20);
    c.writeUInt32LE(data.length, 24);
    c.writeUInt16LE(nameBuf.length, 28);
    c.writeUInt32LE(offset, 42);
    central.push(c, nameBuf);
    offset += h.length + nameBuf.length + packed.length;
  }
  const cd = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 8);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(cd.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...local, cd, end]);
}

// A custom GPT takes at most 8000 characters of instructions, so they only point at the guide,
// which is uploaded as its knowledge file.
export function gptInstructions(version) {
  return [
    "You are the Altruist assistant for sensors.social: you help people set up, troubleshoot and use",
    "Altruist air-quality devices (Urban, Insight) and the sensors.social map, and answer questions about",
    "the sensor network, its data and API.",
    "",
    `Your operating guide is the knowledge file altruist-ai-guide.md (version ${version}). Read it before`,
    'your first reply and follow it as your instructions. Sections 1–8 and "Before you reply" always apply;',
    "open the section on the topic before answering about it, and do not answer from memory where the",
    "guide covers it. Reply in the user's language.",
    "",
  ].join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { version, files } = buildSkill(readFileSync(GUIDE, "utf8"));
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, zip(files));
  writeFileSync(GPT_OUT, gptInstructions(version));
  console.log(
    `altruist-skill.zip: guide ${version}, ${
      Object.keys(files).length
    } files; chatgpt-instructions.txt`
  );
}
