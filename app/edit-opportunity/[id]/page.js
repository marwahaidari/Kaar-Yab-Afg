"use client";

import { useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useOpportunities } from "../../../context/OpportunityContext";
import { useSettings } from "../../../context/SettingsContext";
import { createOpportunitySchema } from "../../../lib/opportunitySchema";

export default function EditOpportunityPage() {
    const params = useParams();
    const router = useRouter();

    const { getOpportunity, updateOpportunity } =
        useOpportunities();

    const { t } = useSettings();

    const opportunity = getOpportunity(params.id);

    const schema = useMemo(
        () => createOpportunitySchema(t),
        [t]
    );

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            title: "",
            organization: "",
            category: "Job",
            location: "",
            type: "Remote",
            deadline: "",
            description: "",
            requirements: "",
            applyLink: "",
            tags: "",
        },
    });

    useEffect(() => {
        if (!opportunity) return;

        reset({
            title: opportunity.title || "",
            organization: opportunity.organization || "",
            category: opportunity.category || "Job",
            location: opportunity.location || "",
            type: opportunity.type || "Remote",
            deadline: opportunity.deadline || "",
            description: opportunity.description || "",
            requirements: Array.isArray(
                opportunity.requirements
            )
                ? opportunity.requirements.join(", ")
                : "",
            applyLink: opportunity.applyLink || "",
            tags: Array.isArray(opportunity.tags)
                ? opportunity.tags.join(", ")
                : "",
        });
    }, [opportunity, reset]);

    function onSubmit(data) {
        const updatedOpportunity = {
            ...opportunity,
            id: params.id,
            title: data.title.trim(),
            organization: data.organization.trim(),
            category: data.category,
            location: data.location.trim(),
            type: data.type,
            deadline: data.deadline,
            description: data.description.trim(),
            requirements: data.requirements
                .split(/[,،]/)
                .map((item) => item.trim())
                .filter(Boolean),
            applyLink: data.applyLink.trim(),
            tags: data.tags
                ? data.tags
                    .split(/[,،]/)
                    .map((item) => item.trim())
                    .filter(Boolean)
                : [],
        };

        updateOpportunity(updatedOpportunity);
        router.push("/opportunities");
    }

    if (!opportunity) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="bg-white border rounded-2xl p-10 text-center">
                    <h1 className="text-2xl font-bold text-gray-900">
                        {t("opportunityNotFound")}
                    </h1>

                    <p className="text-gray-600 mt-2">
                        {t("opportunityDeletedText")}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    {t("editOpportunityTitle")}
                </h1>

                <p className="text-gray-600 mt-2">
                    {t("editOpportunityText")}
                </p>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white border rounded-2xl p-6 shadow-sm"
            >
                <div className="grid md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t("title")} *
                        </label>

                        <input
                            type="text"
                            {...register("title")}
                            className="w-full border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                        />

                        {errors.title && (
                            <p className="text-red-600 text-sm mt-1">
                                {errors.title.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t("organization")} *
                        </label>

                        <input
                            type="text"
                            {...register("organization")}
                            className="w-full border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                        />

                        {errors.organization && (
                            <p className="text-red-600 text-sm mt-1">
                                {errors.organization.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t("category")} *
                        </label>

                        <select
                            {...register("category")}
                            className="w-full border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                        >
                            <option value="Job">
                                {t("job")}
                            </option>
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

                        {errors.category && (
                            <p className="text-red-600 text-sm mt-1">
                                {errors.category.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t("location")} *
                        </label>

                        <input
                            type="text"
                            {...register("location")}
                            className="w-full border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                        />

                        {errors.location && (
                            <p className="text-red-600 text-sm mt-1">
                                {errors.location.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t("type")} *
                        </label>

                        <select
                            {...register("type")}
                            className="w-full border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                        >
                            <option value="Remote">
                                {t("remote")}
                            </option>
                            <option value="On-site">
                                {t("onSite")}
                            </option>
                            <option value="Hybrid">
                                {t("hybrid")}
                            </option>
                        </select>

                        {errors.type && (
                            <p className="text-red-600 text-sm mt-1">
                                {errors.type.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t("deadline")} *
                        </label>

                        <input
                            type="date"
                            dir="ltr"
                            {...register("deadline")}
                            className="w-full border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                        />

                        {errors.deadline && (
                            <p className="text-red-600 text-sm mt-1">
                                {errors.deadline.message}
                            </p>
                        )}
                    </div>
                </div>

                <div className="mt-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("description")} *
                    </label>

                    <textarea
                        rows={4}
                        {...register("description")}
                        className="w-full border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                    />

                    {errors.description && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.description.message}
                        </p>
                    )}
                </div>

                <div className="mt-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("requirements")} *
                    </label>

                    <input
                        type="text"
                        {...register("requirements")}
                        className="w-full border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                    />

                    {errors.requirements && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.requirements.message}
                        </p>
                    )}

                    <p className="text-gray-500 text-xs mt-1">
                        {t("separateRequirements")}
                    </p>
                </div>

                <div className="mt-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("applyLink")} *
                    </label>

                    <input
                        type="text"
                        dir="ltr"
                        {...register("applyLink")}
                        className="w-full border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                    />

                    {errors.applyLink && (
                        <p className="text-red-600 text-sm mt-1">
                            {errors.applyLink.message}
                        </p>
                    )}
                </div>

                <div className="mt-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("tags")}
                    </label>

                    <input
                        type="text"
                        {...register("tags")}
                        className="w-full border rounded-lg px-4 py-3 outline-none focus:border-green-700"
                    />

                    <p className="text-gray-500 text-xs mt-1">
                        {t("separateTags")}
                    </p>
                </div>

                <button
                    type="submit"
                    className="bg-green-700 text-white px-6 py-3 rounded-lg mt-6"
                >
                    {t("updateOpportunity")}
                </button>
            </form>
        </div>
    );
}