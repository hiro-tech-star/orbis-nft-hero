import {copyFile, mkdir, writeFile} from "node:fs/promises";
import {readFileSync} from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import {stdin as input, stdout as output} from "node:process";

const [, , mp4PathArg] = process.argv;

if (!mp4PathArg) {
  console.error("Usage: npm run setup:lp -- <path-to-video.mp4>");
  process.exit(1);
}

const sourcePath = path.resolve(mp4PathArg);

if (path.extname(sourcePath).toLowerCase() !== ".mp4") {
  console.error("Only MP4 input is supported.");
  process.exit(1);
}

const pipedAnswers = input.isTTY ? [] : readFileSync(0, "utf8").split(/\r?\n/);
const rl = input.isTTY ? readline.createInterface({input, output}) : null;

const ask = async (question, fallback) => {
  if (pipedAnswers.length > 0) {
    const answer = (pipedAnswers.shift() ?? "").trim();
    console.log(`${question}${fallback ? ` (${fallback})` : ""}: ${answer}`);
    return answer || fallback;
  }

  if (!rl) return fallback;

  const answer = (await rl.question(`${question}${fallback ? ` (${fallback})` : ""}: `)).trim();
  return answer || fallback;
};

const siteName = await ask("Site title", "Video LP");
const heroTitle = await ask("Hero title. Use / for line breaks", siteName);
const catchcopy = await ask("Catchcopy", "Move the story with one video.");
const ctaLabel = await ask("CTA button text", "Contact Us");
const accentLabel = await ask("Accent label", "Motion LP");

rl?.close();

const projectRoot = process.cwd();
const videoDir = path.join(projectRoot, "public", "video");
const targetVideo = path.join(videoDir, "hero.mp4");
const configPath = path.join(projectRoot, "src", "siteConfig.ts");

await mkdir(videoDir, {recursive: true});
await copyFile(sourcePath, targetVideo);

const normalizedHeroTitle = heroTitle
  .split("/")
  .map((line) => line.trim())
  .filter(Boolean)
  .join("\n");

const config = `export type SiteConfig = {
  siteName: string;
  heroTitle: string;
  catchcopy: string;
  ctaLabel: string;
  navItems: string[];
  accentLabel: string;
};

export const siteConfig: SiteConfig = {
  siteName: ${JSON.stringify(siteName)},
  heroTitle: ${JSON.stringify(normalizedHeroTitle)},
  catchcopy: ${JSON.stringify(catchcopy)},
  ctaLabel: ${JSON.stringify(ctaLabel)},
  navItems: ["Concept", "Story", "Features", "Plans", "Contact"],
  accentLabel: ${JSON.stringify(accentLabel)},
};
`;

await writeFile(configPath, config, "utf8");

console.log("");
console.log("LP setup complete.");
console.log(`Video copied to: ${targetVideo}`);
console.log(`Config written to: ${configPath}`);
console.log("Next: npm run dev");
