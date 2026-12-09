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

function element(properties = {}) {
  return {
    hidden: false,
    focus() {
      this.focused = true;
    },
    dataset: {},
    attributes: {},
    children: [],
    addEventListener(event, listener) {
      this[event] = listener;
    },
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    replaceChildren() {
      this.children = [];
    },
    append(child) {
      this.children.push(child);
    },
    ...properties,
  };
}

function setup(pageSize = 0) {
  const country = element({ value: "ウクライナ" });
  const region = element({
    value: "",
    options: [
      element({ value: "" }),
      ...["キーウ", "ハルキウ", "リヴィウ"].map((value) =>
        element({ value, dataset: { country: "ウクライナ" } }),
      ),
      element({ value: "ハルキウ", dataset: { country: "別の国" } }),
    ],
  });
  const controls = element({ hidden: true });
  const count = element();
  const empty = element({ hidden: true });
  const pages = element();
  const pagination = element();
  const previous = element();
  const next = element();
  const reset = element();
  const items = Array.from({ length: 9 }, (_, index) =>
    element({
      dataset: {
        country: index === 8 ? "別の国" : "ウクライナ",
        regions: JSON.stringify([
          index < 7 || index === 8 ? "ハルキウ" : "キーウ",
        ]),
      },
    }),
  );
  const selectors = {
    ".region-controls": controls,
    "[data-country-select]": country,
    "[data-region-select]": region,
    "[data-region-count]": count,
    "[data-region-empty]": empty,
    "[data-pagination]": pageSize ? pagination : null,
    "[data-pages]": pages,
    "[data-previous]": previous,
    "[data-next]": next,
    "[data-reset]": reset,
  };
  let Component;
  class Element {
    dataset = { pageSize: String(pageSize), label: "写真" };
    querySelector(selector) {
      return selectors[selector];
    }
    querySelectorAll() {
      return items;
    }
  }
  vm.runInNewContext(
    ts.transpileModule(script, {
      compilerOptions: { target: ts.ScriptTarget.ES2022 },
    }).outputText,
    {
      HTMLElement: Element,
      document: { createElement: () => element() },
      customElements: {
        get() {},
        define(_name, component) {
          Component = component;
        },
      },
    },
  );
  new Component().connectedCallback();
  return {
    country,
    region,
    controls,
    count,
    empty,
    pages,
    pagination,
    previous,
    next,
    reset,
    items,
  };
}

test("国に連動する地域、国をまたぐ同名地域、0件、解除を扱う", () => {
  const ui = setup();
  assert.equal(ui.controls.hidden, false);
  assert.equal(ui.count.textContent, "8件の写真");
  ui.region.value = "ハルキウ";
  ui.region.change();
  assert.equal(ui.count.textContent, "7件の写真");
  assert.equal(ui.items[8].hidden, true);
  ui.region.value = "リヴィウ";
  ui.region.change();
  assert.equal(ui.count.textContent, "0件の写真");
  assert.equal(ui.empty.hidden, false);
  ui.country.value = "別の国";
  ui.country.change();
  assert.equal(ui.region.value, "");
  assert.equal(ui.region.options[1].disabled, true);
  assert.equal(ui.region.options[4].disabled, false);
  assert.equal(ui.count.textContent, "1件の写真");
  ui.reset.click();
  assert.equal(ui.region.disabled, true);
  assert.equal(ui.count.textContent, "9件の写真");
  assert.equal(ui.empty.hidden, true);
  assert.equal(
    ui.items.some((item) => item.hidden),
    false,
  );
});

test("写真は6件ずつ表示し、条件を維持して移動、条件変更で先頭に戻る", () => {
  const ui = setup(6);
  assert.equal(ui.items.filter((item) => !item.hidden).length, 6);
  assert.equal(ui.previous.disabled, true);
  assert.equal(ui.next.disabled, false);
  assert.equal(ui.pages.children[0].attributes["aria-current"], "page");
  ui.next.click();
  assert.equal(ui.items.filter((item) => !item.hidden).length, 2);
  assert.equal(ui.country.value, "ウクライナ");
  assert.equal(ui.next.disabled, true);
  assert.equal(ui.pages.children[1].attributes["aria-current"], "page");
  ui.region.value = "ハルキウ";
  ui.region.change();
  assert.equal(ui.previous.disabled, true);
  assert.equal(ui.items.filter((item) => !item.hidden).length, 6);
  ui.pages.children[1].click();
  assert.equal(ui.items.filter((item) => !item.hidden).length, 1);
  assert.equal(ui.region.value, "ハルキウ");
  ui.region.value = "リヴィウ";
  ui.region.change();
  assert.equal(ui.pagination.hidden, true);
  ui.region.value = "キーウ";
  ui.region.change();
  assert.equal(ui.pagination.hidden, false);
  assert.equal(ui.previous.disabled, true);
  assert.equal(ui.next.disabled, true);
});
