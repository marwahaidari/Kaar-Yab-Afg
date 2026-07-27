"use client";

import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";
import OpportunityCard from "../components/OpportunityCard";
import DemoDataNotice from "../components/DemoDataNotice";
import { useOpportunities } from "../context/OpportunityContext";
import { useSettings } from "../context/SettingsContext";

export default function HomePage() {
  const { allOpportunities } = useOpportunities();
  const { t } = useSettings();

  const categories = [
    { value: "Job", title: t("jobs"), icon: "💼" },
    { value: "Internship", title: t("internships"), icon: "🎓" },
    { value: "Scholarship", title: t("scholarships"), icon: "🏆" },
    { value: "Online Course", title: t("onlineCourses"), icon: "💻" },
    { value: "Remote Work", title: t("remoteWork"), icon: "🌍" },
    { value: "Training Program", title: t("training"), icon: "📚" },
  ];

  const featuredOpportunities = allOpportunities
    .filter((opportunity) => opportunity.featured)
    .slice(0, 3);

  return (
    <div>
      <Hero />
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <DemoDataNotice />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
          {t("exploreCategories")}
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <CategoryCard key={category.value} {...category} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
          {t("featuredOpportunities")}
        </h2>
        {featuredOpportunities.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredOpportunities.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center dark:border-gray-700 dark:bg-gray-800">
            <p className="text-gray-600 dark:text-gray-300">{t("noFeaturedOpportunities")}</p>
          </div>
        )}
      </section>
    </div>
  );
}
