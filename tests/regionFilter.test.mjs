import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { test } from "node:test";
import ts from "typescript";

const source = readFileSync(
  new URL("../src/components/RegionFilter.astro", import.meta.url),
  "utf8",
);
const script = source.match(/<script>([\s\S]*?)<\/script>/)[1];

test("地域を選ぶと表示・見出し・件数・選択状態が変わり、すべてで復元する", () => {
  const controls = { hidden: true };
  const heading = { textContent: "すべての地域" };
  const count = { textContent: "3件のレポート" };
  const empty = { hidden: true };
  const items = [
    {
      dataset: { country: "ウクライナ", regions: '["キーウ"]' },
      hidden: false,
    },
    {
      dataset: { country: "ウクライナ", regions: '["ハルキウ"]' },
      hidden: false,
    },
    {
      dataset: { country: "ウクライナ", regions: '["キーウ"]' },
      hidden: false,
    },
  ];
  const buttons = ["", "リヴィウ", "キーウ", "ハルキウ"].map((region) => ({
    dataset: { region, country: region ? "ウクライナ" : "" },
    attributes: {},
    addEventListener(_event, listener) {
      this.click = listener;
    },
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
  }));
  let Component;
  class Element {
    querySelector(selector) {
      return {
        ".region-controls": controls,
        "[data-region-heading]": heading,
        "[data-region-count]": count,
        "[data-region-empty]": empty,
      }[selector];
    }
    querySelectorAll(selector) {
      return selector === "[data-regions]" ? items : buttons;
    }
  }
  vm.runInNewContext(
    ts.transpileModule(script, {
      compilerOptions: { target: ts.ScriptTarget.ES2022 },
    }).outputText,
    {
      HTMLElement: Element,
      customElements: {
        get() {},
        define(_name, component) {
          Component = component;
        },
      },
    },
  );
  new Component().connectedCallback();
  assert.equal(controls.hidden, false);
  buttons[3].click();
  assert.deepEqual(
    items.map((item) => item.hidden),
    [true, false, true],
  );
  assert.equal(heading.textContent, "ウクライナ / ハルキウ");
  assert.equal(count.textContent, "1件のレポート");
  assert.deepEqual(
    buttons.map((button) => button.attributes["aria-pressed"]),
    ["false", "false", "false", "true"],
  );
  assert.equal(empty.hidden, true);
  items[1].dataset.country = "別の国";
  buttons[3].click();
  assert.equal(count.textContent, "0件のレポート");
  assert.equal(empty.hidden, false);
  items[1].dataset.country = "ウクライナ";
  buttons[1].click();
  assert.deepEqual(
    items.map((item) => item.hidden),
    [true, true, true],
  );
  assert.equal(count.textContent, "0件のレポート");
  assert.equal(empty.hidden, false);
  buttons[0].click();
  assert.equal(empty.hidden, true);
  assert.deepEqual(
    items.map((item) => item.hidden),
    [false, false, false],
  );
  assert.equal(count.textContent, "3件のレポート");
  assert.equal(heading.textContent, "すべての地域");
});
