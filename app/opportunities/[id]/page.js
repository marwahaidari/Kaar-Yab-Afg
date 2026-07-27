"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useOpportunities } from "../../../context/OpportunityContext";
import { useSettings } from "../../../context/SettingsContext";

export default function OpportunityDetailsPage() {
    const params = useParams();

    const { getOpportunity } = useOpportunities();

    const {
        language,
        t,
        translateValue,
        formatDate,
    } = useSettings();

    const opportunity = getOpportunity(params.id);

    if (!opportunity) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="bg-white border rounded-2xl p-10 text-center">
                    <h1 className="text-2xl font-bold text-gray-900">
                        {t("opportunityNotFound")}
                    </h1>

                    <p className="text-gray-600 mt-2">
                        {t("opportunityNotFoundText")}
                    </p>

                    <Link
                        href="/opportunities"
                        className="inline-block bg-green-700 text-white px-6 py-3 rounded-lg mt-6"
                    >
                        {t("backToOpportunities")}
                    </Link>
                </div>
            </div>
        );
    }

    const requirements = Array.isArray(
        opportunity.requirements
    )
        ? opportunity.requirements
        : [];

    const tags = Array.isArray(opportunity.tags)
        ? opportunity.tags
        : [];

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <Link
                href="/opportunities"
                className="text-green-700 text-sm font-medium"
            >
                {language === "fa"
                    ? `${t("backToOpportunities")} →`
                    : `← ${t("backToOpportunities")}`}
            </Link>

            <div className="bg-white border rounded-2xl p-8 mt-6 shadow-sm">
                <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                    {translateValue(opportunity.category)}
                </span>

                <h1 className="text-3xl font-bold text-gray-900 mt-5">
                    {translateValue(opportunity.title)}
                </h1>

                <p className="text-gray-600 mt-2">
                    {translateValue(opportunity.organization)}
                </p>

                <div className="grid md:grid-cols-3 gap-4 mt-6">
                    <div className="bg-gray-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                            {t("location")}
                        </p>

                        <p className="font-semibold">
                            {translateValue(
                                opportunity.location
                            )}
                        </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                            {t("type")}
                        </p>

                        <p className="font-semibold">
                            {translateValue(opportunity.type)}
                        </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                            {t("deadline")}
                        </p>

                        <p
                            dir="ltr"
                            className="font-semibold"
                        >
                            {formatDate(
                                opportunity.deadline
                            )}
                        </p>
                    </div>
                </div>

                <div className="mt-8">
                    <h2 className="text-xl font-bold text-gray-900">
                        {t("description")}
                    </h2>

                    <p className="text-gray-600 mt-3 leading-7">
                        {translateValue(
                            opportunity.description
                        )}
                    </p>
                </div>

                <div className="mt-8">
                    <h2 className="text-xl font-bold text-gray-900">
                        {t("requirements")}
                    </h2>

                    <ul
                        className={`list-disc mt-3 text-gray-600 space-y-2 ${language === "fa"
                                ? "pr-6"
                                : "pl-6"
                            }`}
                    >
                        {requirements.map(
                            (requirement, index) => (
                                <li
                                    key={`${requirement}-${index}`}
                                >
                                    {translateValue(
                                        requirement
                                    )}
                                </li>
                            )
                        )}
                    </ul>
                </div>

                <div className="mt-8">
                    <h2 className="text-xl font-bold text-gray-900">
                        {t("tags")}
                    </h2>

                    <div className="flex flex-wrap gap-2 mt-3">
                        {tags.map((tag, index) => (
                            <span
                                key={`${tag}-${index}`}
                                className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full"
                            >
                                {translateValue(tag)}
                            </span>
                        ))}
                    </div>
                </div>

                <a
                    href={opportunity.applyLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block bg-green-700 text-white px-6 py-3 rounded-lg mt-8"
                >
                    {t("applyNow")}
                </a>
            </div>
        </div>
    );
}