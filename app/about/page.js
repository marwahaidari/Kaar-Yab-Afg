"use client";

import { useSettings } from "../../context/SettingsContext";

export default function AboutPage() {
    const { t } = useSettings();

    return (
        <div className="max-w-5xl mx-auto px-4 py-12">
            <div className="bg-white border rounded-2xl p-8 shadow-sm">
                <p className="text-green-700 font-semibold mb-3">
                    {t("aboutKaarYab")}
                </p>

                <h1 className="text-3xl font-bold text-gray-900">
                    {t("aboutTitle")}
                </h1>
                <p className="text-gray-600 mt-5 leading-7">
                    {t("aboutParagraphOne")}
                </p>

                <p className="text-gray-600 mt-4 leading-7">
                    {t("aboutParagraphTwo")}
                </p>

                <div className="grid md:grid-cols-3 gap-5 mt-10">
                    <div className="bg-green-50 p-5 rounded-xl">
                        <h3 className="font-bold text-gray-900">
                            {t("ourMission")}
                        </h3>

                        <p className="text-gray-600 text-sm mt-2">
                            {t("missionText")}
                        </p>
                    </div>

                    <div className="bg-green-50 p-5 rounded-xl">
                        <h3 className="font-bold text-gray-900">
                            {t("ourUsers")}
                        </h3>

                        <p className="text-gray-600 text-sm mt-2">
                            {t("usersText")}
                        </p>
                    </div>

                    <div className="bg-green-50 p-5 rounded-xl">
                        <h3 className="font-bold text-gray-900">
                            {t("ourGoal")}
                        </h3>

                        <p className="text-gray-600 text-sm mt-2">
                            {t("goalText")}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}