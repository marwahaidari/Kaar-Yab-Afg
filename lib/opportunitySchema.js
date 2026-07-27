import { z } from "zod";

const defaultEnglishMessages = {
    titleRequired: "Title is required",
    organizationRequired: "Organization is required",
    categoryRequired: "Category is required",
    locationRequired: "Location is required",
    typeRequired: "Type is required",
    deadlineRequired: "Deadline is required",
    descriptionMin:
        "Description must be at least 10 characters",
    requirementsRequired: "Requirements are required",
    validApplyLink: "Please enter a valid apply link",
    deadlineMustBeFuture: "Deadline cannot be in the past",
};

export function createOpportunitySchema(t) {
    return z.object({
        title: z
            .string()
            .trim()
            .min(1, t("titleRequired")),

        organization: z
            .string()
            .trim()
            .min(1, t("organizationRequired")),

        category: z
            .string()
            .trim()
            .min(1, t("categoryRequired")),

        location: z
            .string()
            .trim()
            .min(1, t("locationRequired")),

        type: z
            .string()
            .trim()
            .min(1, t("typeRequired")),

        deadline: z
            .string()
            .trim()
            .min(1, t("deadlineRequired"))
            .refine((value) => {
                if (!value) return false;
                const deadline = new Date(`${value}T23:59:59`);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return !Number.isNaN(deadline.getTime()) && deadline >= today;
            }, t("deadlineMustBeFuture")),

        description: z
            .string()
            .trim()
            .min(10, t("descriptionMin")),

        requirements: z
            .string()
            .trim()
            .min(1, t("requirementsRequired")),

        applyLink: z
            .string()
            .trim()
            .url(t("validApplyLink")),

        tags: z.string().optional(),
    });
}

export const opportunitySchema =
    createOpportunitySchema(
        (key) => defaultEnglishMessages[key] || key
    );