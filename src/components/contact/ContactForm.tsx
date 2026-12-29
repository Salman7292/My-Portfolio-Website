"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      botcheck: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("idle");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setServerMessage(
          data.message || "Unable to send your message right now. Please email directly."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message || "Thank you! Your message has been sent successfully."
      );
      reset();
    } catch {
      setStatus("error");
      setServerMessage("Network error while submitting the form. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark sm:p-8"
    >
      {/* Honeypot field for spam protection */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("botcheck")}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-slate-800 dark:text-slate-200"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Dr. Jane Doe"
            {...register("name")}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-teal dark:border-slate-700 dark:bg-navy-900 dark:text-white"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-rose-500">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-slate-800 dark:text-slate-200"
          >
            Your Email
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="researcher@university.edu"
            {...register("email")}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-teal dark:border-slate-700 dark:bg-navy-900 dark:text-white"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-sm font-medium text-slate-800 dark:text-slate-200"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="Research collaboration / PhD opportunity / Project inquiry"
          {...register("subject")}
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-teal dark:border-slate-700 dark:bg-navy-900 dark:text-white"
        />
        {errors.subject && (
          <p className="mt-1 text-xs text-rose-500">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-slate-800 dark:text-slate-200"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={6}
          placeholder="Share details about your research inquiry, collaboration, or project..."
          {...register("message")}
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-teal dark:border-slate-700 dark:bg-navy-900 dark:text-white"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-rose-500">{errors.message.message}</p>
        )}
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-teal/40 bg-teal/10 p-3.5 text-sm text-teal"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{serverMessage}</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-sm text-rose-500"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{serverMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-teal-400 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
