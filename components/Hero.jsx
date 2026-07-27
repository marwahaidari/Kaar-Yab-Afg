"use client";

import Link from "next/link";
import { useSettings } from "../context/SettingsContext";

export default function Hero() {
    const { t } = useSettings();

    return (
        <section className="bg-green-50">
            <div className="max-w-6xl mx-auto px-4 py-20 text-center">
                <p className="text-green-700 font-semibold mb-3">
                    {t("platform")}
                </p>

                <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                    {t("heroTitle")}
                </h1>

                <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
                    {t("heroText")}
                </p>

                <div className="mt-8 flex justify-center gap-4">
                    <Link
                        href="/opportunities"
                        className="bg-green-700 text-white px-6 py-3 rounded-lg"
                    >
                        {t("browseOpportunities")}
                    </Link>

                    <Link
                        href="/add-opportunity"
                        className="border border-green-700 text-green-700 px-6 py-3 rounded-lg"
                    >
                        {t("addOpportunity")}
                    </Link>
                </div>
            </div>
        </section>
    );
}