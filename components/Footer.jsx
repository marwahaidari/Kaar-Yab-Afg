"use client";

import { useSettings } from "../context/SettingsContext";

export default function Footer() {
    const { t } = useSettings();

    return (
        <footer className="bg-gray-900 text-white mt-16">
            <div className="max-w-6xl mx-auto px-4 py-8 text-center">
                <h2 className="text-xl font-bold">
                    {t("footerTitle")}
                </h2>

                <p className="text-gray-300 mt-2">
                    {t("footerText")}
                </p>

                <p className="text-gray-400 text-sm mt-6">
                    {t("rights")}
                </p>
            </div>
        </footer>
    );
}