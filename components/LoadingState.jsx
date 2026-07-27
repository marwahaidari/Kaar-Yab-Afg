"use client";

import { useSettings } from "../context/SettingsContext";

export default function LoadingState() {
  const { t } = useSettings();
  return (
    <div className="flex min-h-48 items-center justify-center" role="status" aria-live="polite">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-200 border-t-green-700" />
      <span className="ms-3 text-gray-600 dark:text-gray-300">{t("loading")}</span>
    </div>
  );
}
