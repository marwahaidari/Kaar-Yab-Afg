"use client";

import { useState } from "react";
import Link from "next/link";
import { useSettings } from "../context/SettingsContext";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const {
        language,
        theme,
        changeLanguage,
        changeTheme,
        t,
    } = useSettings();

    const navigationItems = [
        {
            href: "/",
            label: t("home"),
        },
        {
            href: "/opportunities",
            label: t("opportunities"),
        },
        {
            href: "/saved",
            label: t("saved"),
        },
        {
            href: "/dashboard",
            label: t("dashboard"),
        },
        {
            href: "/about",
            label: t("about"),
        },
        {
            href: "/contact",
            label: t("contact"),
        },
    ];

    function toggleMenu() {
        setIsMenuOpen((currentValue) => !currentValue);
    }

    function closeMenu() {
        setIsMenuOpen(false);
    }

    return (
        <header className="bg-white border-b relative z-50">
            <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center gap-4">
                <Link
                    href="/"
                    onClick={closeMenu}
                    className="text-2xl font-bold text-green-700"
                >
                    {t("logo")}
                </Link>

                <nav className="hidden lg:flex items-center gap-5 text-sm">
                    {navigationItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-gray-700 hover:text-green-700 transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden lg:flex items-center gap-2">
                    <button
                        type="button"
                        onClick={changeLanguage}
                        className="border px-3 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
                    >
                        {language === "en" ? "FA" : "EN"}
                    </button>

                    <button
                        type="button"
                        onClick={changeTheme}
                        className="border px-3 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
                    >
                        {theme === "light"
                            ? t("dark")
                            : t("light")}
                    </button>

                    <Link
                        href="/add-opportunity"
                        className="bg-green-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-800 transition-colors"
                    >
                        {t("addOpportunity")}
                    </Link>
                </div>

                <div className="flex lg:hidden items-center gap-2">
                    <button
                        type="button"
                        onClick={changeLanguage}
                        className="border px-3 py-2 rounded-lg text-sm hover:bg-gray-50"
                    >
                        {language === "en" ? "FA" : "EN"}
                    </button>

                    <button
                        type="button"
                        onClick={toggleMenu}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                        aria-label={
                            language === "fa"
                                ? isMenuOpen
                                    ? "بستن منو"
                                    : "باز کردن منو"
                                : isMenuOpen
                                    ? "Close menu"
                                    : "Open menu"
                        }
                        className="border rounded-lg p-2 text-gray-700 hover:bg-gray-50"
                    >
                        {isMenuOpen ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M4 6h16" />
                                <path d="M4 12h16" />
                                <path d="M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <div
                    id="mobile-navigation"
                    className="lg:hidden border-t bg-white"
                >
                    <nav className="max-w-6xl mx-auto px-4 py-5 flex flex-col gap-2">
                        {navigationItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={closeMenu}
                                className="text-gray-700 hover:text-green-700 hover:bg-green-50 px-4 py-3 rounded-lg transition-colors"
                            >
                                {item.label}
                            </Link>
                        ))}

                        <div className="border-t mt-3 pt-4 flex flex-col gap-3">
                            <button
                                type="button"
                                onClick={changeTheme}
                                className="w-full border px-4 py-3 rounded-lg text-sm text-start hover:bg-gray-50"
                            >
                                {theme === "light"
                                    ? t("dark")
                                    : t("light")}
                            </button>

                            <Link
                                href="/add-opportunity"
                                onClick={closeMenu}
                                className="bg-green-700 text-white px-4 py-3 rounded-lg text-sm text-center hover:bg-green-800 transition-colors"
                            >
                                {t("addOpportunity")}
                            </Link>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}