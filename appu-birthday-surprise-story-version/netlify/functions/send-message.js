const MAX_MESSAGE_LENGTH = 3000;

function respond(statusCode, body) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body)
  };
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return respond(405, { error: "Method not allowed." });
  }

  const headers = event.headers || {};
  const origin = headers.origin;
  const host = headers["x-forwarded-host"] || headers.host;
  let originHost;
  try {
    originHost = new URL(origin).host;
  } catch {
    return respond(403, { error: "Origin is not allowed." });
  }
  if (!host || originHost.toLowerCase() !== host.toLowerCase()) {
    return respond(403, { error: "Origin is not allowed." });
  }
  if ((headers["content-type"] || "").split(";")[0].trim().toLowerCase() !== "application/json") {
    return respond(415, { error: "Expected a JSON request." });
  }
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
    return respond(503, { error: "Telegram is not configured." });
  }

  const rawBody = event.isBase64Encoded
    ? Buffer.from(event.body || "", "base64").toString("utf8")
    : event.body || "";
  if (Buffer.byteLength(rawBody, "utf8") > 20000) {
    return respond(413, { error: "Message is too large." });
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return respond(400, { error: "Invalid JSON." });
  }
  if (payload?.type !== "message" || typeof payload.message !== "string") {
    return respond(400, { error: "Unsupported request." });
  }

  const message = payload.message.trim();
  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return respond(400, { error: "Message must be between 1 and 3000 characters." });
  }

  try {
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text: `A note from the birthday site:\n\n${message}`
        })
      }
    );
    if (!telegramResponse.ok) {
      return respond(502, { error: "Telegram did not accept the message." });
    }
  } catch {
    return respond(502, { error: "Telegram could not be reached." });
  }

  return respond(200, { ok: true });
};
