"use client";

import Link from "next/link";
import SaveButton from "./SaveButton";
import DeleteButton from "./DeleteButton";
import { useSettings } from "../context/SettingsContext";

function getDeadlineState(deadline) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const end = new Date(`${deadline}T23:59:59`);
  const days = Math.ceil((end - now) / 86400000);
  if (days < 0) return "expired";
  if (days <= 7) return "expiringSoon";
  return null;
}

export default function OpportunityCard({ opportunity }) {
  const { language, t, translateValue, formatDate } = useSettings();
  const deadlineState = getDeadlineState(opportunity.deadline);

  return (
    <article className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700 dark:bg-green-950 dark:text-green-300">
            {translateValue(opportunity.category)}
          </span>
          {opportunity.featured && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-800 dark:bg-amber-950 dark:text-amber-200">
              {t("featured")}
            </span>
          )}
        </div>
        <SaveButton opportunity={opportunity} />
      </div>

      <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">
        {translateValue(opportunity.title)}
      </h3>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        {translateValue(opportunity.organization)}
      </p>
      <p className="mt-4 line-clamp-3 text-sm text-gray-600 dark:text-gray-300">
        {translateValue(opportunity.description)}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 dark:bg-gray-700 dark:text-gray-200">
          {translateValue(opportunity.location)}
        </span>
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 dark:bg-gray-700 dark:text-gray-200">
          {translateValue(opportunity.type)}
        </span>
      </div>

      <div className="mt-auto pt-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {t("deadline")}: <span dir="ltr">{formatDate(opportunity.deadline)}</span>
        </p>
        {deadlineState && (
          <p className={`mt-2 text-xs font-semibold ${deadlineState === "expired" ? "text-red-600" : "text-amber-600"}`}>
            {t(deadlineState)}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Link href={`/opportunities/${opportunity.id}`} className="text-sm font-medium text-green-700 dark:text-green-300">
            {language === "fa" ? `← ${t("viewDetails")}` : `${t("viewDetails")} →`}
          </Link>
          <div className="flex gap-2">
            <Link href={`/edit-opportunity/${opportunity.id}`} className="rounded-lg bg-blue-100 px-4 py-2 text-sm text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              {t("edit")}
            </Link>
            <DeleteButton opportunityId={opportunity.id} />
          </div>
        </div>
      </div>
    </article>
  );
}
