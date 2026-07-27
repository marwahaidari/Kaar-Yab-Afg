"use client";

import DashboardCard from "../../components/DashboardCard";
import { useOpportunities } from "../../context/OpportunityContext";
import { useSettings } from "../../context/SettingsContext";

export default function DashboardPage() {
    const { allOpportunities } = useOpportunities();

    const {
        t,
        translateValue,
        formatDate,
    } = useSettings();

    const totalOpportunities = allOpportunities.length;

    const totalJobs = allOpportunities.filter(
        (item) => item.category === "Job"
    ).length;

    const totalScholarships = allOpportunities.filter(
        (item) => item.category === "Scholarship"
    ).length;

    const totalInternships = allOpportunities.filter(
        (item) => item.category === "Internship"
    ).length;

    const remoteOpportunities = allOpportunities.filter(
        (item) => item.type === "Remote"
    ).length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const nextThirtyDays = new Date(today);
    nextThirtyDays.setDate(today.getDate() + 30);

    const expiringSoon = allOpportunities.filter((item) => {
        const deadlineDate = new Date(
            `${item.deadline}T00:00:00`
        );

        return (
            deadlineDate >= today &&
            deadlineDate <= nextThirtyDays
        );
    }).length;

    const recentOpportunities = [...allOpportunities]
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        .slice(0, 5);

    const chartData = [
        { name: t("jobs"), value: totalJobs },
        {
            name: t("scholarships"),
            value: totalScholarships,
        },
        {
            name: t("internships"),
            value: totalInternships,
        },
        {
            name: t("remote"),
            value: remoteOpportunities,
        },
    ];

    const maxValue = Math.max(
        ...chartData.map((item) => item.value),
        1
    );

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    {t("dashboardTitle")}
                </h1>

                <p className="text-gray-600 mt-2">
                    {t("dashboardText")}
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                <DashboardCard
                    title={t("totalOpportunities")}
                    value={totalOpportunities}
                    icon="📌"
                />

                <DashboardCard
                    title={t("totalJobs")}
                    value={totalJobs}
                    icon="💼"
                />

                <DashboardCard
                    title={t("scholarships")}
                    value={totalScholarships}
                    icon="🏆"
                />

                <DashboardCard
                    title={t("internships")}
                    value={totalInternships}
                    icon="🎓"
                />

                <DashboardCard
                    title={t("remoteOpportunities")}
                    value={remoteOpportunities}
                    icon="🌍"
                />

                <DashboardCard
                    title={t("expiringSoon")}
                    value={expiringSoon}
                    icon="⏰"
                />
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mt-10">
                <div className="bg-white border rounded-2xl p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">
                        {t("opportunitiesChart")}
                    </h2>

                    <div className="space-y-5">
                        {chartData.map((item) => {
                            const width =
                                (item.value / maxValue) * 100;

                            return (
                                <div key={item.name}>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="font-medium text-gray-700">
                                            {item.name}
                                        </span>

                                        <span className="text-gray-500">
                                            {item.value}
                                        </span>
                                    </div>

                                    <div className="w-full bg-gray-100 rounded-full h-3">
                                        <div
                                            className="bg-green-700 h-3 rounded-full"
                                            style={{
                                                width: `${width}%`,
                                            }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="bg-white border rounded-2xl p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">
                        {t("recentSubmissions")}
                    </h2>

                    {recentOpportunities.length === 0 ? (
                        <p className="text-gray-600">
                            {t("noOpportunitiesAdded")}
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {recentOpportunities.map(
                                (opportunity) => (
                                    <div
                                        key={opportunity.id}
                                        className="border rounded-xl p-4 flex justify-between gap-4"
                                    >
                                        <div>
                                            <h3 className="font-bold text-gray-900">
                                                {translateValue(
                                                    opportunity.title
                                                )}
                                            </h3>

                                            <p className="text-sm text-gray-600 mt-1">
                                                {translateValue(
                                                    opportunity.organization
                                                )}
                                            </p>
                                        </div>

                                        <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full h-fit">
                                            {translateValue(
                                                opportunity.category
                                            )}
                                        </span>
                                    </div>
                                )
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-white border rounded-2xl p-6 shadow-sm mt-10">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                    {t("allOpportunitiesTable")}
                </h2>

                {allOpportunities.length === 0 ? (
                    <p className="text-gray-600">
                        {t("noOpportunitiesAvailable")}
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-start border-collapse">
                            <thead>
                                <tr className="border-b text-sm text-gray-500">
                                    <th className="py-3 px-2">
                                        {t("title")}
                                    </th>
                                    <th className="py-3 px-2">
                                        {t("category")}
                                    </th>
                                    <th className="py-3 px-2">
                                        {t("location")}
                                    </th>
                                    <th className="py-3 px-2">
                                        {t("type")}
                                    </th>
                                    <th className="py-3 px-2">
                                        {t("deadline")}
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {allOpportunities.map(
                                    (opportunity) => (
                                        <tr
                                            key={opportunity.id}
                                            className="border-b text-sm"
                                        >
                                            <td className="py-3 px-2 font-medium text-gray-900">
                                                {translateValue(
                                                    opportunity.title
                                                )}
                                            </td>

                                            <td className="py-3 px-2 text-gray-600">
                                                {translateValue(
                                                    opportunity.category
                                                )}
                                            </td>

                                            <td className="py-3 px-2 text-gray-600">
                                                {translateValue(
                                                    opportunity.location
                                                )}
                                            </td>

                                            <td className="py-3 px-2 text-gray-600">
                                                {translateValue(
                                                    opportunity.type
                                                )}
                                            </td>

                                            <td
                                                dir="ltr"
                                                className="py-3 px-2 text-gray-600"
                                            >
                                                {formatDate(
                                                    opportunity.deadline
                                                )}
                                            </td>
                                        </tr>
                                    )
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}