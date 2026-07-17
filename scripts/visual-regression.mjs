import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const updateBaseline =
  process.argv.includes("--update") ||
  process.env.UPDATE_VISUAL_BASELINE === "1";

const baselinePath = path.join(
  root,
  "tests",
  "visual-regression",
  "baseline.json",
);

const visualSourceFiles = [
  "app/globals.css",
  "app/layout.tsx",
  "app/page.tsx",
  "app/dash/page.tsx",
  "components/ui/button.tsx",
];

const visualTokenPattern =
  /(?:^|\s)(?:absolute|animate-|antialiased|backdrop-|bg-|block|border|bottom-|container|duration-|flex|font-|gap-|grid|group|h-|hover:|inline-|inset-|items-|justify-|leading-|left-|lg:|max-|mb-|min-|mx-|object-|opacity-|outline-|overflow-|p-|pb-|pointer-|pr-|px-|py-|relative|right-|rounded|shadow|shrink|size-|sm:|space-|text-|top-|transform|transition|translate|via-|w-|z-|\[&)/;

function readProjectFile(file) {
  return readFileSync(path.join(root, file), "utf8");
}

function uniqueSorted(values) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function extractCssImports(css) {
  return uniqueSorted(
    [...css.matchAll(/@import\s+["']([^"']+)["'];/g)].map((match) => match[1]),
  );
}

function extractCssVariables(css, selector) {
  const block = css.match(new RegExp(`${selector.replace(".", "\\.")}\\s*\\{([\\s\\S]*?)\\}`));

  if (!block) {
    return {};
  }

  return Object.fromEntries(
    [...block[1].matchAll(/--([a-z0-9-]+):\s*([^;]+);/gi)]
      .map((match) => [match[1], match[2].trim()])
      .sort(([left], [right]) => left.localeCompare(right)),
  );
}

function extractQuotedStrings(source) {
  const strings = [];
  const quotedStringPattern =
    /(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|`((?:\\.|[^`\\])*)`)/g;

  for (const match of source.matchAll(quotedStringPattern)) {
    const value = match[1] ?? match[2] ?? match[3] ?? "";
    const normalized = value.replace(/\s+/g, " ").trim();

    if (normalized && visualTokenPattern.test(normalized)) {
      strings.push(normalized);
    }
  }

  return uniqueSorted(strings);
}

function createSnapshot() {
  const globalsCss = readProjectFile("app/globals.css");

  return {
    version: 1,
    files: visualSourceFiles,
    css: {
      imports: extractCssImports(globalsCss),
      rootVariables: extractCssVariables(globalsCss, ":root"),
      darkVariables: extractCssVariables(globalsCss, ".dark"),
    },
    visualStringsByFile: Object.fromEntries(
      visualSourceFiles
        .filter((file) => file.endsWith(".tsx"))
        .map((file) => [file, extractQuotedStrings(readProjectFile(file))]),
    ),
  };
}

function stableJson(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

function formatDelta(current, baseline) {
  const lines = [];

  if (stableJson(current.css) !== stableJson(baseline.css)) {
    lines.push("- Global CSS imports, theme variables, or color tokens changed.");
  }

  for (const file of Object.keys(current.visualStringsByFile)) {
    const currentStrings = current.visualStringsByFile[file] ?? [];
    const baselineStrings = baseline.visualStringsByFile?.[file] ?? [];
    const added = currentStrings.filter((value) => !baselineStrings.includes(value));
    const removed = baselineStrings.filter((value) => !currentStrings.includes(value));

    if (added.length || removed.length) {
      lines.push(
        `- ${file}: ${added.length} visual string(s) added, ${removed.length} removed.`,
      );
    }
  }

  return lines.join("\n");
}

const currentSnapshot = createSnapshot();

if (updateBaseline) {
  writeFileSync(baselinePath, stableJson(currentSnapshot));
  console.log(`Updated visual regression baseline: ${baselinePath}`);
  process.exit(0);
}

let baselineSnapshot;

try {
  baselineSnapshot = JSON.parse(readFileSync(baselinePath, "utf8"));
} catch (error) {
  console.error(`Unable to read visual regression baseline at ${baselinePath}.`);
  console.error(error instanceof Error ? error.message : error);
  console.error("Run `npm run test:visual:update` after reviewing the current UI.");
  process.exit(1);
}

if (stableJson(currentSnapshot) !== stableJson(baselineSnapshot)) {
  console.error("Visual regression baseline mismatch.");
  console.error(formatDelta(currentSnapshot, baselineSnapshot));
  console.error(
    "Review the UI change, then run `npm run test:visual:update` if the new CSS is intentional.",
  );
  process.exit(1);
}

console.log("Visual regression baseline matches current CSS and UI surfaces.");
