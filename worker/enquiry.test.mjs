import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "./enquiry.js";

const SITE = "https://scrumlake.com";
const good = { name: "Ada Diver", email: "ada@example.com", people: "8", when: "March", explore: "Our Sprint Reviews", page: "team", lang: "en", website: "" };

function setup({ allow = true, fail = false } = {}) {
  const sent = [];
  const env = {
    FORM_TO: "to@example.com",
    FORM_FROM: "from@example.com",
    FORM_LIMIT: { limit: async () => ({ success: allow }) },
    EMAIL: { send: async (message) => { if (fail) throw new Error("down"); sent.push(message); return { messageId: "1" }; } },
  };
  return { env, sent };
}

function post(fields, headers = { Origin: SITE }) {
  return new Request("https://worker.example/", { method: "POST", body: new URLSearchParams(fields), headers });
}

test("a good enquiry is sent once, as plain text, with reply-to", async () => {
  const { env, sent } = setup();
  const res = await worker.fetch(post(good), env);
  assert.equal(res.status, 303);
  assert.equal(res.headers.get("Location"), `${SITE}/team#enquiry-sent`);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "to@example.com");
  assert.equal(sent[0].from, "from@example.com");
  assert.equal(sent[0].replyTo, "ada@example.com");
  assert.equal(sent[0].html, undefined);
  assert.match(sent[0].text, /Name: Ada Diver/);
  assert.match(sent[0].text, /Our Sprint Reviews/);
});

test("the Japanese book page returns to /ja/book", async () => {
  const { env, sent } = setup();
  const res = await worker.fetch(post({ ...good, page: "book", lang: "ja", name: "山田 太郎", explore: "スプリントレビューについて" }), env);
  assert.equal(res.headers.get("Location"), `${SITE}/ja/book#enquiry-sent`);
  assert.match(sent[0].text, /山田 太郎/);
  assert.match(sent[0].text, /スプリントレビューについて/);
  assert.match(sent[0].text, /Japanese page, \/book/);
});

test("HTML typed by a visitor arrives as plain text and is never sent as HTML", async () => {
  const { env, sent } = setup();
  const nasty = '<script>alert(1)</script><img src=x onerror=alert(2)>';
  await worker.fetch(post({ ...good, name: nasty, explore: nasty }), env);
  assert.equal(sent[0].html, undefined);
  assert.ok(sent[0].text.includes(nasty));
});

test("line breaks cannot reach the subject or reply-to", async () => {
  const { env, sent } = setup();
  await worker.fetch(post({ ...good, name: "Ada\r\nBcc: someone@example.com" }), env);
  assert.ok(!/[\r\n]/.test(sent[0].subject));
  const second = setup();
  const res = await worker.fetch(post({ ...good, email: "ada@example.com\r\nBcc: x@example.com" }), second.env);
  assert.equal(res.headers.get("Location"), `${SITE}/team#enquiry-failed`);
  assert.equal(second.sent.length, 0);
});

test("a robot that fills the hidden field is told sent, and nothing is sent", async () => {
  const { env, sent } = setup();
  const res = await worker.fetch(post({ ...good, website: "http://spam.example" }), env);
  assert.equal(res.headers.get("Location"), `${SITE}/team#enquiry-sent`);
  assert.equal(sent.length, 0);
});

test("a post from another site, or with no origin, is refused", async () => {
  const { env, sent } = setup();
  assert.equal((await worker.fetch(post(good, { Origin: "https://evil.example" }), env)).status, 403);
  assert.equal((await worker.fetch(post(good, {}), env)).status, 403);
  assert.equal(sent.length, 0);
});

test("missing name, bad email and over-long text all fail without sending", async () => {
  for (const change of [{ name: "" }, { email: "not-an-email" }, { email: "a b@example.com" }, { explore: "x".repeat(3001) }, { name: "x".repeat(101) }]) {
    const { env, sent } = setup();
    const res = await worker.fetch(post({ ...good, ...change }), env);
    assert.equal(res.headers.get("Location"), `${SITE}/team#enquiry-failed`);
    assert.equal(sent.length, 0);
  }
});

test("over the rate limit, or when sending breaks, the visitor sees the failed note", async () => {
  const limited = setup({ allow: false });
  assert.equal((await worker.fetch(post(good), limited.env)).headers.get("Location"), `${SITE}/team#enquiry-failed`);
  assert.equal(limited.sent.length, 0);
  const broken = setup({ fail: true });
  assert.equal((await worker.fetch(post(good), broken.env)).headers.get("Location"), `${SITE}/team#enquiry-failed`);
});

test("an unknown page or language falls back to /team, so it can't send people elsewhere", async () => {
  const { env } = setup();
  const res = await worker.fetch(post({ ...good, page: "//evil.example", lang: "../x" }), env);
  assert.equal(res.headers.get("Location"), `${SITE}/team#enquiry-sent`);
});

test("opening the address in a browser goes to the site", async () => {
  const { env } = setup();
  const res = await worker.fetch(new Request("https://worker.example/"), env);
  assert.equal(res.status, 302);
  assert.equal(res.headers.get("Location"), `${SITE}/team`);
});

test("every field filled to its limit in Japanese gets through", async () => {
  const { env, sent } = setup();
  const full = { ...good, lang: "ja", name: "あ".repeat(100), people: "あ".repeat(40), when: "あ".repeat(100), explore: "あ".repeat(3000) };
  const body = new URLSearchParams(full).toString();
  assert.ok(body.length > 20000);
  const res = await worker.fetch(
    new Request("https://worker.example/", {
      method: "POST",
      body,
      headers: { Origin: SITE, "Content-Type": "application/x-www-form-urlencoded", "Content-Length": String(body.length) },
    }),
    env,
  );
  assert.equal(res.headers.get("Location"), `${SITE}/ja/team#enquiry-sent`);
  assert.equal(sent.length, 1);
  assert.ok(sent[0].text.includes("あ".repeat(3000)));
});

test("an email address with an apostrophe is accepted", async () => {
  const { env, sent } = setup();
  const res = await worker.fetch(post({ ...good, email: "o'brien@example.com" }), env);
  assert.equal(res.headers.get("Location"), `${SITE}/team#enquiry-sent`);
  assert.equal(sent[0].replyTo, "o'brien@example.com");
});

test("nothing a visitor typed reaches the subject", async () => {
  const { env, sent } = setup();
  await worker.fetch(post({ ...good, name: "Zed Unique", people: "zed-people", when: "zed-when", explore: "zed-explore" }), env);
  assert.equal(sent[0].subject, "Private Scrum Lake workshop enquiry");
});
