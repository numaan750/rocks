"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  LuCheck,
  LuMail,
  LuMapPin,
  LuPhone,
  LuRefreshCw,
} from "react-icons/lu";

const contactInfo = [
  { Icon: LuMail, text: "akash@devsrank.com" },
  {
    Icon: LuMapPin,
    text: "Office #112, 2nd Floor Kohinoor Plaza 1, Faisalabad, Punjab, Pakistan",
  },
  { Icon: LuPhone, text: "+92 (300) 1234 968" },
];

const fieldClass =
  "w-full border border-[#C08A3E33] bg-white px-4 text-base text-black outline-none placeholder:text-black/70 focus:border-[#C08A3E]";

const emptyForm = {
  fullName: "",
  email: "",
  phone: "",
  message: "",
};

async function requestCaptcha() {
  const cacheKey = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const response = await fetch(`/api/contact?t=${cacheKey}`, {
    cache: "no-store",
  });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Could not load the security check.");
  }

  return {
    id: result.id,
    image: `data:image/png;base64,${result.image}`,
  };
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [captcha, setCaptcha] = useState(null);
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [captchaVerificationToken, setCaptchaVerificationToken] =
    useState("");
  const [captchaLoading, setCaptchaLoading] = useState(true);
  const [captchaError, setCaptchaError] = useState("");
  const [captchaSuccess, setCaptchaSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState(null);

  const loadCaptcha = useCallback(async () => {
    let nextCaptcha = null;
    let errorMessage = "";
    try {
      nextCaptcha = await requestCaptcha();
    } catch (error) {
      errorMessage =
        error instanceof Error
          ? error.message
          : "Could not load the security check. Please try again.";
    }

    setCaptcha(nextCaptcha);
    setCaptchaInput("");
    setCaptchaVerified(false);
    setCaptchaVerificationToken("");
    setCaptchaSuccess("");
    setCaptchaError(errorMessage);
    setCaptchaLoading(false);
  }, []);

  useEffect(() => {
    let active = true;

    requestCaptcha()
      .then((result) => {
        if (!active) return;
        setCaptcha(result);
        setCaptchaError("");
      })
      .catch((error) => {
        if (!active) return;
        setCaptcha(null);
        setCaptchaError(
          error instanceof Error
            ? error.message
            : "Could not load the security check. Please try again.",
        );
      })
      .finally(() => {
        if (active) setCaptchaLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  function refreshCaptcha() {
    setCaptchaLoading(true);
    setCaptchaError("");
    setCaptchaSuccess("");
    void loadCaptcha();
  }

  const allFieldsFilled = Object.values(form).every((value) => value.trim());
  const canSubmit =
    allFieldsFilled && captchaVerified && !captchaLoading && !submitting;

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setFormStatus(null);
  }

  async function verifyCaptcha() {
    if (!captcha || captchaInput.length !== 6) return;

    setCaptchaError("");
    setCaptchaSuccess("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "verify",
          challengeId: captcha.id,
          code: captchaInput,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        if (result.refreshCaptcha) refreshCaptcha();
        throw new Error(result.error || "The security code could not be verified.");
      }

      setCaptchaVerified(true);
      setCaptchaVerificationToken(result.verificationToken || "");
      setCaptchaSuccess("Code verified. You can now send your message.");
    } catch (error) {
      setCaptchaVerified(false);
      setCaptchaVerificationToken("");
      setCaptchaError(
        error instanceof Error
          ? error.message
          : "The security code could not be verified. Please try again.",
      );
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canSubmit || !captcha) return;

    setSubmitting(true);
    setFormStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          challengeId: captcha.id,
          verificationToken: captchaVerificationToken,
          ...form,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        if (result.refreshCaptcha) refreshCaptcha();
        throw new Error(result.error || "Your message could not be sent.");
      }

      setForm(emptyForm);
      setFormStatus({
        type: "success",
        message: "Thanks for reaching out. Your message has been sent.",
      });
      refreshCaptcha();
    } catch (error) {
      setFormStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Your message could not be sent. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="mycontainer mx-auto scroll-mt-28 py-10 sm:py-14"
    >
      <div className="grid grid-cols-1 gap-10 xl:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 className="text-4xl font-bold leading-tight text-black lg:text-5xl">
            Contact Us
          </h2>

          <p className="mt-4 max-w-md text-lg font-medium leading-8 text-black lg:text-[22px] lg:leading-9">
            We are committed to processing the information in order to contact
            you and talk about your project.
          </p>

          <ul className="mt-8 flex flex-col gap-6 lg:mt-10">
            {contactInfo.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-4">
                <Icon className="h-6 w-6 shrink-0 text-[#C08A3E]" />
                <span className="text-base leading-7 text-black lg:text-lg">
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {formStatus?.type === "success" ? (
          <div
            role="status"
            aria-live="polite"
            className="flex min-h-[420px] flex-col items-center justify-center rounded-[22px] border border-[#C08A3E]/25 bg-white px-6 py-12 text-center shadow-[0px_4px_20px_rgba(0,0,0,0.05)] sm:px-10"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#B16B09] to-[#C08A3E] text-white shadow-md shadow-[#C08A3E]/25">
              <LuCheck aria-hidden="true" className="h-8 w-8" strokeWidth={3} />
            </div>
            <p className="mt-6 text-sm font-bold uppercase tracking-[0.16em] text-[#9A5C0B]">
              Message received
            </p>
            <h3 className="mt-2 text-2xl font-bold text-[#1E1E1E] sm:text-3xl">
              Thank you for reaching out!
            </h3>
            <p className="mt-3 max-w-md text-base leading-7 text-[#4A4033] sm:text-lg">
              Your message has been sent successfully. Our team will get back
              to you as soon as possible.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-[22px] bg-white p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] lg:p-8"
          >
          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block text-base font-semibold text-black lg:text-lg"
            >
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              maxLength={120}
              required
              value={form.fullName}
              onChange={handleFieldChange}
              placeholder="Your full name"
              className={`${fieldClass} h-12 rounded-[14px]`}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-base font-semibold text-black lg:text-lg"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              value={form.email}
              onChange={handleFieldChange}
              placeholder="you@example.com"
              className={`${fieldClass} h-12 rounded-[14px]`}
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-base font-semibold text-black lg:text-lg"
            >
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={40}
              required
              value={form.phone}
              onChange={handleFieldChange}
              placeholder="Your phone number"
              className={`${fieldClass} h-12 rounded-[14px]`}
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-base font-semibold text-black lg:text-lg"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              maxLength={5000}
              required
              value={form.message}
              onChange={handleFieldChange}
              placeholder="How can we help?"
              className={`${fieldClass} h-36 resize-none rounded-3xl py-3`}
            />
          </div>

          <div className="rounded-2xl border border-[#C08A3E]/40 bg-[#FFF9EC] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold text-[#1E1E1E]">Security check</h3>
                <p className="text-sm text-[#4A4033]">
                  Enter the 6 letters and numbers shown.
                </p>
              </div>
              <button
                type="button"
                onClick={refreshCaptcha}
                disabled={captchaLoading}
                aria-label="Get a new security code"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C08A3E] text-[#8A5208] transition-colors hover:bg-[#C08A3E]/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <LuRefreshCw
                  aria-hidden="true"
                  className={`h-5 w-5 ${captchaLoading ? "animate-spin" : ""}`}
                />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
              <div
                className="flex h-[112px] items-center justify-center overflow-hidden md:w-[40%] md:shrink-0 lg:w-[38%]"
                aria-label="CAPTCHA image"
              >
                {captcha ? (
                  <Image
                    src={captcha.image}
                    width={360}
                    height={112}
                    unoptimized
                    alt="Visual security code"
                    className="h-[112px] w-full max-w-[360px] object-contain"
                  />
                ) : (
                  <span className="px-4 text-sm text-[#4A4033]">
                    {captchaLoading ? "Loading code..." : "Code unavailable"}
                  </span>
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <label htmlFor="captchaCode" className="text-sm font-semibold">
                  Security code
                </label>
                <div className="flex min-w-0 flex-col gap-2 md:flex-row md:items-center">
                  <input
                    id="captchaCode"
                    name="captchaCode"
                    type="text"
                    value={captchaInput}
                    onChange={(event) => {
                      setCaptchaInput(event.target.value.slice(0, 6));
                      setCaptchaVerified(false);
                      setCaptchaVerificationToken("");
                      setCaptchaSuccess("");
                      setCaptchaError("");
                    }}
                    placeholder="Enter code"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck="false"
                    maxLength={6}
                    disabled={!captcha || captchaLoading}
                    className={`${fieldClass} h-11 min-w-0 rounded-[12px] md:flex-1`}
                  />
                  <button
                    type="button"
                    onClick={() => void verifyCaptcha()}
                    disabled={!captcha || captchaInput.length !== 6 || captchaLoading}
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1E1E1E] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {captchaVerified && <LuCheck aria-hidden="true" className="h-4 w-4" />}
                    {captchaVerified ? "Verified" : "Verify code"}
                  </button>
                </div>
              </div>
            </div>

            {captchaError && (
              <p role="alert" className="mt-3 text-sm font-medium text-red-700">
                {captchaError}
              </p>
            )}
            {captchaSuccess && (
              <p
                role="status"
                className="mt-3 text-sm font-medium text-green-800"
              >
                {captchaSuccess}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className="mt-1 h-12 w-fit cursor-pointer rounded-[14px] bg-gradient-to-r from-[#C08A3E] to-[#B16B09] px-8 text-base font-semibold text-white transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50 lg:text-lg"
          >
            {submitting ? "Sending..." : "Send Message"}
          </button>

          {formStatus?.type === "error" && (
            <p
              role="alert"
              className="text-sm font-medium text-red-700"
            >
              {formStatus.message}
            </p>
          )}
          </form>
        )}
      </div>
    </section>
  );
}
