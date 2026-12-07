"use client";

import { useId, useRef, useState } from "react";
import { getDictionary } from "@/lib/i18n";
import type { ProductLocale } from "@/content/product-locales";
import { productFeedbackCopy } from "@/content/product-feedback";
import { Button } from "@/components/ui/button";

export function ProductContact({ productName, orderDetails, locale = "pt", className = "", purpose = "contact" }: { productName: string; orderDetails?: string; locale?: ProductLocale; className?: string; purpose?: "contact" | "feedback" }) {
  const t = getDictionary(locale);
  const feedback = purpose === "feedback" ? productFeedbackCopy[locale] : null;
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    // Honeypot: stays empty for a real visitor, bots fill every field they find.
    hp_website: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFailed(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          message: [orderDetails, formData.message].filter(Boolean).join("\n\n"),
          productName,
          purpose,
          ...(feedback && rating ? { rating } : {}),
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setRating(0);
        setFormData({ name: "", email: "", message: "", hp_website: "" });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        // Keep what they typed so the message is never lost.
        setFailed(true);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Button type="button" variant="secondary" size="lg" className={className} aria-haspopup="dialog" aria-controls={id} onClick={() => dialog.current?.showModal()}>
        {feedback?.action ?? t.productInfo.contactButton}
      </Button>
      <dialog ref={dialog} id={id} aria-labelledby={`${id}-title`} className="m-auto max-h-[85dvh] w-[90vw] max-w-lg overflow-y-auto rounded-3xl border border-moss/30 bg-paper p-0 text-ink shadow-2xl backdrop:bg-forest/55" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <section className="p-6 sm:p-8">
          <div className="mb-6 flex items-start gap-3">
            <svg aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <h2 id={`${id}-title`} data-wrap-heading className="min-w-0 flex-1 text-h3 text-forest lowercase">{feedback?.action ?? t.productInfo.contactTitle}</h2>
            <button type="button" aria-label={t.cart.close} className="-mr-2 -mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-forest transition-colors hover:bg-forest/10" onClick={() => dialog.current?.close()}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
          </div>

          {submitted ? (
            <div className="rounded-lg bg-green-50 border border-green-200 p-4">
              <p className="text-green-800 text-sm">{feedback?.success ?? t.productInfo.contactSuccess}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {feedback ? <p className="text-sm leading-relaxed">{feedback.prompt}</p> : null}
              {orderDetails ? <p className="whitespace-pre-line rounded-2xl bg-forest/5 p-4 text-sm leading-relaxed">{orderDetails}</p> : null}
              {failed ? (
                <div role="alert" className="rounded-lg bg-red-50 border border-red-200 p-4">
                  <p className="text-red-800 text-sm">
                    {feedback?.error ?? t.productInfo.contactError}{" "}
                    <a href={feedback ? `${t.brand.whatsapp}?text=${encodeURIComponent([`Feedback · ${productName}`, rating ? `${feedback.rating}: ${rating}/5` : "", formData.message].filter(Boolean).join("\n\n"))}` : `mailto:${t.brand.email}`} className="underline underline-offset-2">
                      {feedback?.whatsapp ?? t.brand.email}
                    </a>
                  </p>
                </div>
              ) : null}

              {/*
                Honeypot. Off-screen rather than display:none (which some bots skip),
                out of the tab order and hidden from screen readers, so no real visitor
                can reach it. The field name is deliberately not one a password manager
                recognises, so autofill will not put anything in it either.
              */}
              <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
                <label htmlFor={`${id}-hp_website`}>não preencher</label>
                <input
                  type="text"
                  id={`${id}-hp_website`}
                  name="hp_website"
                  value={formData.hp_website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div>
                <label htmlFor={`${id}-name`} className="block text-sm font-medium text-forest mb-2">
                  {t.productInfo.contactName}
                </label>
                <input
                  type="text"
                  id={`${id}-name`}
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-moss/40 bg-white text-ink placeholder:text-ink/40 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10"
                  placeholder={t.productInfo.contactNamePlaceholder}
                />
              </div>

              <div>
                <label htmlFor={`${id}-email`} className="block text-sm font-medium text-forest mb-2">
                  {t.productInfo.contactEmail}
                </label>
                <input
                  type="email"
                  id={`${id}-email`}
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-moss/40 bg-white text-ink placeholder:text-ink/40 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10"
                  placeholder={t.productInfo.contactEmailPlaceholder}
                />
              </div>

              {feedback ? (
                <fieldset>
                  <legend className="mb-2 text-sm font-medium text-forest">{feedback.rating}</legend>
                  <div className="flex flex-wrap gap-1">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <label key={value} className="cursor-pointer rounded-lg has-[:focus-visible]:outline has-[:focus-visible]:outline-violet">
                        <input
                          className="sr-only"
                          type="radio"
                          name={`${id}-rating`}
                          value={value}
                          checked={rating === value}
                          onChange={() => setRating(value)}
                          aria-label={`${value} / 5`}
                        />
                        <span aria-hidden="true" className={`grid size-11 place-items-center text-2xl ${rating >= value ? "text-clay" : "text-moss/55"}`}>
                          {rating >= value ? "★" : "☆"}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : null}

              <div>
                <label htmlFor={`${id}-message`} className="block text-sm font-medium text-forest mb-2">
                  {feedback?.message ?? t.productInfo.contactMessage}
                </label>
                <textarea
                  id={`${id}-message`}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg border border-moss/40 bg-white text-ink placeholder:text-ink/40 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10 resize-none"
                  placeholder={feedback?.placeholder ?? t.productInfo.contactMessagePlaceholder}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 mt-2 px-6 py-2.5 rounded-lg bg-forest text-ivory font-medium transition-all hover:bg-forest/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                {isSubmitting ? t.productInfo.contactSending : t.productInfo.contactSend}
              </button>
            </form>
          )}
        </section>
      </dialog>
    </>
  );
}
