"use client";

import { useSettings } from "../context/SettingsContext";

export default function SearchFilter({
    searchText,
    setSearchText,
    category,
    setCategory,
    location,
    setLocation,
    type,
    setType,
    deadline,
    setDeadline,
}) {
    const { t } = useSettings();

    return (
        <div className="bg-white border rounded-2xl p-5 mb-8 shadow-sm">
            <div className="grid md:grid-cols-5 gap-4">
                <input
                    type="text"
                    placeholder={t("searchByTitle")}
                    value={searchText}
                    onChange={(event) =>
                        setSearchText(event.target.value)
                    }
                    className="border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                />

                <select
                    value={category}
                    onChange={(event) =>
                        setCategory(event.target.value)
                    }
                    className="border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                >
                    <option value="">
                        {t("allCategories")}
                    </option>
                    <option value="Job">{t("job")}</option>
                    <option value="Internship">
                        {t("internship")}
                    </option>
                    <option value="Scholarship">
                        {t("scholarship")}
                    </option>
                    <option value="Online Course">
                        {t("onlineCourse")}
                    </option>
                    <option value="Remote Work">
                        {t("remoteWork")}
                    </option>
                    <option value="Training Program">
                        {t("trainingProgram")}
                    </option>
                    <option value="Volunteer Work">
                        {t("volunteerWork")}
                    </option>
                </select>

                <select
                    value={location}
                    onChange={(event) =>
                        setLocation(event.target.value)
                    }
                    className="border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                >
                    <option value="">
                        {t("allLocations")}
                    </option>
                    <option value="Kabul">{t("kabul")}</option>
                    <option value="Herat">{t("herat")}</option>
                    <option value="Mazar">{t("mazar")}</option>
                    <option value="Online">{t("online")}</option>
                </select>

                <select
                    value={type}
                    onChange={(event) =>
                        setType(event.target.value)
                    }
                    className="border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                >
                    <option value="">{t("allTypes")}</option>
                    <option value="Remote">{t("remote")}</option>
                    <option value="On-site">{t("onSite")}</option>
                    <option value="Hybrid">{t("hybrid")}</option>
                </select>

                <select
                    value={deadline}
                    onChange={(event) =>
                        setDeadline(event.target.value)
                    }
                    className="border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                >
                    <option value="">
                        {t("allDeadlines")}
                    </option>
                    <option value="expiringSoon">
                        {t("expiringSoon")}
                    </option>
                    <option value="thisMonth">
                        {t("thisMonth")}
                    </option>
                    <option value="future">
                        {t("future")}
                    </option>
                </select>
            </div>
        </div>
    );
}