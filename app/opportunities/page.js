"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import OpportunityCard from "../../components/OpportunityCard";
import SearchFilter from "../../components/SearchFilter";
import DemoDataNotice from "../../components/DemoDataNotice";
import LoadingState from "../../components/LoadingState";
import { useOpportunities } from "../../context/OpportunityContext";
import { useSettings } from "../../context/SettingsContext";

function OpportunitiesContent() {
  const searchParams = useSearchParams();
  const { allOpportunities } = useOpportunities();
  const { t, translateValue } = useSettings();

  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState(() => searchParams.get("category") || "");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [deadline, setDeadline] = useState("");

  const filteredOpportunities = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const nextThirtyDays = new Date(today);
    nextThirtyDays.setDate(today.getDate() + 30);
    const lastDayOfThisMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59);

    return allOpportunities.filter((opportunity) => {
      const normalizedSearch = searchText.trim().toLowerCase();
      const originalTitle = String(opportunity.title || "").toLowerCase();
      const translatedTitle = String(translateValue(opportunity.title || "")).toLowerCase();
      const opportunityDeadline = new Date(`${opportunity.deadline}T23:59:59`);

      const matchesSearch = !normalizedSearch || originalTitle.includes(normalizedSearch) || translatedTitle.includes(normalizedSearch);
      const matchesCategory = !category || opportunity.category === category;
      const matchesLocation = !location || opportunity.location === location;
      const matchesType = !type || opportunity.type === type;

      let matchesDeadline = true;
      if (deadline === "expiringSoon") matchesDeadline = opportunityDeadline >= today && opportunityDeadline <= nextThirtyDays;
      if (deadline === "thisMonth") matchesDeadline = opportunityDeadline >= today && opportunityDeadline <= lastDayOfThisMonth;
      if (deadline === "future") matchesDeadline = opportunityDeadline > nextThirtyDays;

      return matchesSearch && matchesCategory && matchesLocation && matchesType && matchesDeadline;
    });
  }, [allOpportunities, searchText, category, location, type, deadline, translateValue]);

  function clearFilters() {
    setSearchText("");
    setCategory("");
    setLocation("");
    setType("");
    setDeadline("");
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t("allOpportunitiesTitle")}</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">{t("allOpportunitiesText")}</p>
      </div>

      <DemoDataNotice />
      <SearchFilter {...{ searchText, setSearchText, category, setCategory, location, setLocation, type, setType, deadline, setDeadline }} />

      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-gray-600 dark:text-gray-300">{t("showingOpportunities", { count: filteredOpportunities.length })}</p>
        <button type="button" onClick={clearFilters} className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800">
          {t("clearFilters")}
        </button>
      </div>

      {filteredOpportunities.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center dark:border-gray-700 dark:bg-gray-800">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{t("noOpportunitiesFound")}</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-300">{t("tryChangingSearch")}</p>
          <button type="button" onClick={clearFilters} className="mt-6 rounded-lg bg-green-700 px-6 py-3 text-white">{t("clearFilters")}</button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredOpportunities.map((opportunity) => <OpportunityCard key={opportunity.id} opportunity={opportunity} />)}
        </div>
      )}
    </div>
  );
}

export default function OpportunitiesPage() {
  return <Suspense fallback={<LoadingState />}><OpportunitiesContent /></Suspense>;
}
