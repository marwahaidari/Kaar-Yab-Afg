"use client";

import { useSaved } from "../context/SavedContext";
import { useSettings } from "../context/SettingsContext";

export default function SaveButton({ opportunity }) {
    const {
        saveOpportunity,
        removeSavedOpportunity,
        isSaved,
    } = useSaved();

    const { t } = useSettings();

    const saved = isSaved(opportunity.id);

    function handleClick() {
        if (saved) {
            removeSavedOpportunity(opportunity.id);
            return;
        }

        saveOpportunity(opportunity);
    }

    return (
        <button
            type="button"
            onClick={handleClick}
            className={
                saved
                    ? "bg-red-100 text-red-700 px-4 py-2 rounded-lg text-sm"
                    : "bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm"
            }
        >
            {saved ? t("removeSaved") : t("save")}
        </button>
    );
}