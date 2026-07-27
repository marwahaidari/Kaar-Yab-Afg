"use client";

import { useSettings } from "../context/SettingsContext";

export default function DemoDataNotice() {
  const { t } = useSettings();
  return (
    <div className="mb-8 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200" role="note">
      <strong>{t("demoDataTitle")}: </strong>{t("demoDataText")}
    </div>
  );
}
