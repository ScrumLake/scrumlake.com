// Sends the private workshop enquiry form on scrumlake.com to our email.
// It stores nothing and logs nothing that a visitor typed. The email is plain text only.
// The "to" and "from" addresses are Cloudflare settings (FORM_TO, FORM_FROM), never in this file.

const SITE = "https://scrumlake.com";
const PAGES = { team: "/team", book: "/book" };
const LIMITS = { name: 100, email: 254, people: 40, when: 100, explore: 3000 };
// Room for every field filled to its limit in Japanese, which takes 9 bytes a character when posted.
const MAX_BODY = 40000;
const EMAIL_SHAPE = /^[^\s@<>",;:\\]+@[^\s@<>",;:\\]+\.[^\s@<>",;:\\]+$/;

// One line of text: no line breaks or control characters, so nothing typed can add to the email's headings.
const oneLine = (value) => String(value ?? "").replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim();
// Several lines of text: line breaks stay, other control characters go.
const manyLines = (value) =>
  String(value ?? "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim();

function backTo(form, note) {
  const page = PAGES[form?.get("page")] || PAGES.team;
  const prefix = form?.get("lang") === "ja" ? "/ja" : "";
  return Response.redirect(`${SITE}${prefix}${page}#enquiry-${note}`, 303);
}

export default {
  async fetch(request, env) {
    if (request.method !== "POST") return Response.redirect(`${SITE}${PAGES.team}`, 302);

    // Only the form on our own site may post here.
    if (request.headers.get("Origin") !== SITE) return new Response("Not allowed", { status: 403 });
    if (Number(request.headers.get("Content-Length") || 0) > MAX_BODY) {
      return new Response("Too large", { status: 413 });
    }

    let form;
    try {
      form = await request.formData();
    } catch {
      return new Response("Bad request", { status: 400 });
    }

    // The hidden field: people never see it, robots fill it in. Say "sent" and send nothing.
    if (oneLine(form.get("website"))) return backTo(form, "sent");

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const { success } = await env.FORM_LIMIT.limit({ key: ip });
    if (!success) return backTo(form, "failed");

    const name = oneLine(form.get("name"));
    const email = oneLine(form.get("email"));
    const people = oneLine(form.get("people"));
    const when = oneLine(form.get("when"));
    const explore = manyLines(form.get("explore"));

    const tooLong =
      name.length > LIMITS.name || email.length > LIMITS.email || people.length > LIMITS.people ||
      when.length > LIMITS.when || explore.length > LIMITS.explore;
    if (!name || !EMAIL_SHAPE.test(email) || tooLong) return backTo(form, "failed");

    const from = PAGES[form.get("page")] || PAGES.team;
    const language = form.get("lang") === "ja" ? "Japanese" : "English";
    const text = [
      `Private workshop enquiry from scrumlake.com (${language} page, ${from})`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `How many people are coming: ${people}`,
      `About when: ${when}`,
      "What they would like to explore:",
      explore,
      "",
      "Press reply to answer them.",
    ].join("\n");

    try {
      await env.EMAIL.send({
        from: env.FORM_FROM,
        to: env.FORM_TO,
        replyTo: email,
        // Cloudflare keeps subjects for a while, so nothing a visitor typed goes in it.
        subject: "Private Scrum Lake workshop enquiry",
        text,
      });
    } catch {
      return backTo(form, "failed");
    }
    return backTo(form, "sent");
  },
};
