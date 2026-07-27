"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSettings } from "../../context/SettingsContext";

export default function ContactPage() {
  const { t } = useSettings();
  const [submitted, setSubmitted] = useState(false);

  const schema = useMemo(() => z.object({
    name: z.string().trim().min(2, t("contactNameRequired")),
    email: z.string().trim().email(t("contactEmailRequired")),
    message: z.string().trim().min(10, t("contactMessageMin")),
  }), [t]);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
  });

  async function onSubmit(data) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    let previousMessages = [];
    try {
      const parsed = JSON.parse(localStorage.getItem("contactMessages") || "[]");
      previousMessages = Array.isArray(parsed) ? parsed : [];
    } catch {
      localStorage.removeItem("contactMessages");
    }
    localStorage.setItem("contactMessages", JSON.stringify([
      { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
      ...previousMessages,
    ]));
    setSubmitted(true);
    reset();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="mb-3 font-semibold text-green-700 dark:text-green-300">{t("contactUs")}</p>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t("sendUsMessage")}</h1>
          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">{t("contactText")}</p>

          <div className="mt-8 space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white">{t("email")}</h3>
              <p dir="ltr" className="mt-1 text-sm text-gray-600 dark:text-gray-300">contact@kaaryab.af</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white">{t("contactLocation")}</h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{t("kabulAfghanistan")}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800" noValidate>
          {submitted && (
            <div className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-800 dark:bg-green-950 dark:text-green-200" role="status">
              {t("messageSent")}
            </div>
          )}

          <div className="mb-4">
            <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">{t("fullName")}</label>
            <input id="contact-name" type="text" {...register("name")} placeholder={t("enterYourName")} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 dark:border-gray-600 dark:bg-gray-900" />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">{t("emailAddress")}</label>
            <input id="contact-email" type="email" dir="ltr" {...register("email")} placeholder={t("enterYourEmail")} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 dark:border-gray-600 dark:bg-gray-900" />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
          </div>

          <div className="mb-5">
            <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">{t("message")}</label>
            <textarea id="contact-message" rows={5} {...register("message")} placeholder={t("writeYourMessage")} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 dark:border-gray-600 dark:bg-gray-900" />
            {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-green-700 py-3 font-medium text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60">
            {isSubmitting ? t("loading") : t("sendMessage")}
          </button>
        </form>
      </div>
    </div>
  );
}
