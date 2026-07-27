"use client";

import { useState } from "react";
import ConfirmModal from "./ConfirmModal";
import { useOpportunities } from "../context/OpportunityContext";
import { useSaved } from "../context/SavedContext";
import { useSettings } from "../context/SettingsContext";

export default function DeleteButton({ opportunityId }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { deleteOpportunity } = useOpportunities();
    const { removeSavedOpportunity } = useSaved();
    const { t } = useSettings();

    function openModal() {
        setIsModalOpen(true);
    }

    function closeModal() {
        setIsModalOpen(false);
    }

    function handleConfirmDelete() {
        deleteOpportunity(opportunityId);
        removeSavedOpportunity(opportunityId);
        closeModal();
    }

    return (
        <>
            <button
                type="button"
                onClick={openModal}
                className="rounded-lg bg-red-100 px-4 py-2 text-sm text-red-700 hover:bg-red-200"
            >
                {t("delete")}
            </button>

            <ConfirmModal
                isOpen={isModalOpen}
                title={t("confirmDeleteTitle")}
                message={t("deleteConfirmation")}
                onConfirm={handleConfirmDelete}
                onCancel={closeModal}
            />
        </>
    );
}