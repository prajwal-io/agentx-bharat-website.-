import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const component = readFileSync(new URL("../components/SocialChallengeCardBuilder.tsx", import.meta.url), "utf8");
const styles = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

function mediaBlocks(query) {
  const blocks = [];
  const opening = new RegExp(`@media\\s*\\([^)]*${query}[^)]*\\)\\s*\\{`, "g");

  while (true) {
    const match = opening.exec(styles);
    if (!match) break;
    let depth = 1;
    let cursor = opening.lastIndex;
    while (depth > 0 && cursor < styles.length) {
      if (styles[cursor] === "{") depth += 1;
      if (styles[cursor] === "}") depth -= 1;
      cursor += 1;
    }
    blocks.push(styles.slice(opening.lastIndex, cursor - 1));
    opening.lastIndex = cursor;
  }

  return blocks;
}

function latestDeclaration(css, selector, property) {
  const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const rules = [...css.matchAll(new RegExp(`${escapedSelector}\\s*\\{([^}]*)\\}`, "g"))];
  const declarations = rules.at(-1)?.[1] ?? "";
  return declarations.match(new RegExp(`(?:^|;)\\s*${property}\\s*:\\s*([^;]+)`))?.[1]?.trim();
}

test("mobile participant builder opens on details and offers preview navigation", () => {
  const formIndex = component.indexOf('id="participant-details"');
  const previewIndex = component.indexOf('id="participant-card-preview"');
  assert.ok(formIndex >= 0 && previewIndex > formIndex, "details should precede the preview in the document flow");
  assert.match(component, /href="#participant-card-preview"[^>]*>Preview your card/);
  assert.match(component, /href="#participant-details"[^>]*>.*Back to your details/);

  const responsiveCss = mediaBlocks("max-width:\\s*900px").join("\n");
  assert.equal(latestDeclaration(responsiveCss, ".social-challenge-form", "grid-row"), "1");
  assert.equal(latestDeclaration(responsiveCss, ".social-card-column", "grid-row"), "2");
});
