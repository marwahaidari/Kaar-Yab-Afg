"use client";

import Link from "next/link";
import OpportunityCard from "../../components/OpportunityCard";
import { useSaved } from "../../context/SavedContext";
import { useSettings } from "../../context/SettingsContext";

export default function SavedPage() {
    const { savedOpportunities } = useSaved();
    const { t } = useSettings();

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    {t("savedOpportunitiesTitle")}
                </h1>

                <p className="text-gray-600 mt-2">
                    {t("savedOpportunitiesText")}
                </p>
            </div>

            {savedOpportunities.length === 0 ? (
                <div className="bg-white border rounded-2xl p-10 text-center">
                    <h2 className="text-xl font-bold text-gray-900">
                        {t("noSavedOpportunities")}
                    </h2>

                    <p className="text-gray-600 mt-2">
                        {t("browseAndSave")}
                    </p>

                    <Link
                        href="/opportunities"
                        className="inline-block bg-green-700 text-white px-6 py-3 rounded-lg mt-6"
                    >
                        {t("browseOpportunities")}
                    </Link>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savedOpportunities.map(
                        (opportunity) => (
                            <OpportunityCard
                                key={opportunity.id}
                                opportunity={opportunity}
                            />
                        )
                    )}
                </div>
            )}
        </div>
    );
}