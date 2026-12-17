import {
  createHmac,
  randomBytes,
  randomInt,
  timingSafeEqual,
} from "node:crypto";
import nodemailer from "nodemailer";
import sharp from "sharp";

const alphabet =
  "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
const captchaLifetimeMs = 10 * 60 * 1000;
const captchaColors = ["#B16B09", "#C08A3E", "#1E1E1E", "#8A5208"];

function createCaptchaSvg(code) {
  const noise = Array.from({ length: 5 }, () => {
    const startX = randomInt(0, 300);
    const startY = randomInt(12, 84);
    const endX = randomInt(0, 300);
    const endY = randomInt(12, 84);
    const controlX = randomInt(60, 240);
    const controlY = randomInt(10, 86);
    const color = captchaColors[randomInt(0, captchaColors.length)];

    return `<path d="M${startX} ${startY} Q${controlX} ${controlY} ${endX} ${endY}" fill="none" stroke="${color}" stroke-width="1" opacity="0.16"/>`;
  }).join("");

  const letters = Array.from(code, (character, index) => {
    const x = 27 + index * 48;
    const y = randomInt(42, 50);
    const angle = randomInt(-8, 9);
    const color = captchaColors[randomInt(0, captchaColors.length)];

    return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-family="Arial, Helvetica, sans-serif" font-size="38" font-weight="700" fill="${color}" stroke="#FFFFFF" stroke-width="0.4" paint-order="stroke" transform="rotate(${angle} ${x} ${y})">${character}</text>`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="96" viewBox="0 0 300 96">
    <defs>
      <linearGradient id="background" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFF8DA"/>
        <stop offset="100%" stop-color="#FFFFFF"/>
      </linearGradient>
    </defs>
    <rect width="300" height="96" rx="14" fill="url(#background)" stroke="#E8D8B5" stroke-width="1"/>
    ${noise}
    ${letters}
  </svg>`;
}

function getCaptchaSecret() {
  return (
    process.env.CAPTCHA_SECRET?.trim() ||
    process.env.APP_PASSWORD?.trim() ||
    "change-this-captcha-secret"
  );
}

function signCaptchaPayload(payload) {
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString(
    "base64url",
  );
  const signature = createHmac("sha256", getCaptchaSecret())
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

function readCaptchaPayload(challengeId) {
  if (typeof challengeId !== "string") return null;

  const separator = challengeId.lastIndexOf(".");
  if (separator <= 0) return null;

  const encodedPayload = challengeId.slice(0, separator);
  const signature = challengeId.slice(separator + 1);
  const expectedSignature = createHmac("sha256", getCaptchaSecret())
    .update(encodedPayload)
    .digest("base64url");
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);

  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    );

    if (
      !payload ||
      typeof payload.expiresAt !== "number" ||
      typeof payload.nonce !== "string"
    ) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

function isValidEmail(email) {
  return (
    typeof email === "string" &&
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

function matchesCaptcha(answer, submittedCode) {
  const expected = Buffer.from(answer);
  const submitted = Buffer.from(submittedCode);

  return (
    expected.length === submitted.length && timingSafeEqual(expected, submitted)
  );
}

export async function GET() {
  try {
    const answer = Array.from(
      { length: 6 },
      () => alphabet[randomInt(0, alphabet.length)],
    ).join("");
    const image = await sharp(Buffer.from(createCaptchaSvg(answer)))
      .png()
      .toBuffer();
    const challengeId = signCaptchaPayload({
      answer,
      expiresAt: Date.now() + captchaLifetimeMs,
      nonce: randomBytes(24).toString("hex"),
    });

    return Response.json(
      { id: challengeId, image: image.toString("base64") },
      { headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  } catch (error) {
    console.error("Could not generate the contact CAPTCHA:", error);
    return Response.json(
      { error: "Could not load the security check. Please try again." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (body.action === "verify") {
    const { challengeId, code } = body;

    if (
      typeof challengeId !== "string" ||
      typeof code !== "string" ||
      code.length !== 6
    ) {
      return Response.json(
        { error: "Enter the 6-character security code." },
        { status: 400 },
      );
    }

    const challenge = readCaptchaPayload(challengeId);

    if (
      !challenge ||
      typeof challenge.answer !== "string" ||
      challenge.answer.length !== 6 ||
      challenge.expiresAt <= Date.now()
    ) {
      return Response.json(
        {
          error: "This security code expired. Please load a new one.",
          refreshCaptcha: true,
        },
        { status: 400 },
      );
    }

    if (!matchesCaptcha(challenge.answer, code)) {
      return Response.json(
        {
          error: "That code does not match. Check the letter case and try again.",
          refreshCaptcha: false,
        },
        { status: 400 },
      );
    }
    const verificationToken = signCaptchaPayload({
      nonce: challenge.nonce,
      expiresAt: Date.now() + captchaLifetimeMs,
      verified: true,
    });
    return Response.json({
      verified: true,
      verificationToken,
    });
  }

  if (body.action !== "submit") {
    return Response.json({ error: "Unsupported request." }, { status: 400 });
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const challengeId =
    typeof body.challengeId === "string" ? body.challengeId : "";
  const verificationToken =
    typeof body.verificationToken === "string" ? body.verificationToken : "";

  if (
    !fullName ||
    fullName.length > 120 ||
    !isValidEmail(email) ||
    !phone ||
    phone.length > 40 ||
    !message ||
    message.length > 5000
  ) {
    return Response.json(
      { error: "Please check all fields and try again." },
      { status: 400 },
    );
  }

  const challenge = readCaptchaPayload(challengeId);
  const verification = readCaptchaPayload(verificationToken);

  if (
    !challenge ||
    challenge.expiresAt <= Date.now() ||
    typeof challenge.answer !== "string" ||
    !verification ||
    verification.verified !== true ||
    verification.nonce !== challenge.nonce ||
    verification.expiresAt <= Date.now()
  ) {
    return Response.json(
      {
        error: "Please verify a current security code before sending.",
        refreshCaptcha: true,
      },
      { status: 400 },
    );
  }

  const senderEmail = process.env.EMAIL?.trim();
  const appPassword = process.env.APP_PASSWORD?.replace(/\s/g, "");

  if (!senderEmail || !appPassword || !isValidEmail(senderEmail)) {
    return Response.json(
      {
        error:
          "Email delivery is not configured. Please contact the website administrator.",
      },
      { status: 503 },
    );
  }

  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");
  const timestamp = new Date().toISOString();
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: senderEmail, pass: appPassword },
  });

  try {
    await transporter.sendMail({
      from: { name: "Rock Identifier Website", address: senderEmail },
      to: senderEmail,
      replyTo: email,
      subject: "New website inquiry | Rock Identifier",
      text: [
        "New contact form submission - Rock Identifier",
        "",
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        "",
        "Message:",
        message,
        "",
        `Received: ${timestamp}`,
        "Source: Rock Identifier website contact form",
      ].join("\n"),
      html: `
        <div style="margin:0;background:#f3f3f3;padding:32px 12px;font-family:Arial,Helvetica,sans-serif;color:#1e1e1e">
          <div style="max-width:640px;margin:0 auto;overflow:hidden;border:1px solid #ead8bd;border-radius:20px;background:#ffffff">
            <div style="padding:28px 32px;background:linear-gradient(135deg,#b16b09,#c08a3e);color:#ffffff">
              <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase">Rock Identifier</p>
              <h1 style="margin:0;font-size:24px;line-height:1.3">New website inquiry</h1>
              <p style="margin:8px 0 0;font-size:14px;opacity:.95">A visitor submitted the contact form.</p>
            </div>
            <div style="padding:28px 32px">
              <table role="presentation" style="width:100%;border-collapse:collapse">
                <tr>
                  <td style="width:110px;padding:10px 0;color:#7a684f;font-size:13px;font-weight:700;vertical-align:top">Name</td>
                  <td style="padding:10px 0;font-size:15px;vertical-align:top">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;color:#7a684f;font-size:13px;font-weight:700;vertical-align:top">Email</td>
                  <td style="padding:10px 0;font-size:15px;vertical-align:top"><a href="mailto:${safeEmail}" style="color:#9a5c0b">${safeEmail}</a></td>
                </tr>
                <tr>
                  <td style="padding:10px 0;color:#7a684f;font-size:13px;font-weight:700;vertical-align:top">Phone</td>
                  <td style="padding:10px 0;font-size:15px;vertical-align:top">${safePhone}</td>
                </tr>
              </table>
              <div style="margin-top:20px;border-radius:12px;background:#fff8e9;padding:18px 20px">
                <h2 style="margin:0 0 10px;color:#8a5208;font-size:14px">Message</h2>
                <p style="margin:0;font-size:15px;line-height:1.7;overflow-wrap:anywhere">${safeMessage}</p>
              </div>
              <p style="margin:24px 0 0;color:#756b5e;font-size:12px;line-height:1.6">
                Submitted through the Rock Identifier website contact form<br>
                Received: ${timestamp}
              </p>
            </div>
          </div>
        </div>
      `,
    });
  } catch (error) {
    console.error("Could not send the contact form email:", error);
    return Response.json(
      {
        error: "We could not send your message right now. Please try again.",
        refreshCaptcha: true,
      },
      { status: 502 },
    );
  } finally {
    transporter.close();
  }

  return Response.json({ sent: true });
}
