// Basic checks on the built site. Build first: bundle exec jekyll build
// Then: node --test .github/tests/site.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const site = process.env.SITE_DIR || "_site";
const read = (file) => readFileSync(join(site, file), "utf8");
const exists = (url) => existsSync(join(site, `${url}.html`));

for (const [page, prefix] of [["blog.html", ""], ["ja/blog.html", "/ja"]]) {
  test(`${page} opens with Start here and three working links`, () => {
    const html = read(page);
    const block = html.match(/<section class="blog-start[\s\S]*?<\/section>/);
    assert.ok(block, "no Start here block");
    assert.ok(block.index < html.indexOf('id="blog-filter"'), "block is not above the filter and list");
    const links = [...block[0].matchAll(/<a href="([^"]*)">([^<]*)<\/a>/g)];
    assert.deepEqual(
      links.map((m) => m[1].replace(/\/\d{4}\/\d{2}\/\d{2}\//, "/")),
      ["why-a-lake", "the-treasure-map", "the-daily-scrum-is-the-helm"].map((s) => `${prefix}/${s}`),
    );
    for (const [, url, title] of links) {
      assert.ok(title.trim(), `${url} has no title`);
      assert.ok(exists(url), `${url} is not a page`);
    }
  });

  test(`${page} still lists every story below it`, () => {
    const html = read(page);
    const all = Number(html.match(/data-topic="all"[^>]*>[^<]*<span class="blog-filter-count">(\d+)/)[1]);
    assert.ok(all > 3);
    assert.equal(html.split('class="col-md-6 col-lg-4 mb-4 blog-item"').length - 1, all);
  });
}

test("RULES.md is not published", () => {
  assert.ok(!existsSync(join(site, "RULES.md")));
});

for (const [page, start, hint, practices, full] of [
  ["lake.html", "New to Scrum? Start by tapping the yellow submarine.", "Tap the picture, or pick from the list below.", "Practices", "The practices in full"],
  ["ja/lake.html", "スクラムが初めての方は、まず黄色い潜水艦をタップしてください。", "絵をタップするか、下の一覧から選んでください。", "プラクティス", "プラクティスの詳細"],
]) {
  test(`${page} tells a newcomer where to start`, () => {
    const html = read(page);
    const lead = html.match(/<p class="lead">([\s\S]*?)<\/p>/)[1];
    assert.ok(lead.endsWith(start), "the first line is missing");
    assert.ok(html.includes(`<p class="lake-phone-hint d-md-none mb-2">${hint}</p>`), "the phone line is missing");
    assert.ok(html.indexOf(hint) < html.indexOf('id="lake-figure"'), "the phone line is not above the picture");
    assert.ok(html.includes(`id="framework-title">${practices}</h2>`));
    assert.ok(html.includes(`id="framework-list-title">${full}</h2>`));
  });
}
