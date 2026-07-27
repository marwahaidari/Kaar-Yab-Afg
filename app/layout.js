import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SavedProvider } from "../context/SavedContext";
import { OpportunityProvider } from "../context/OpportunityContext";
import { SettingsProvider } from "../context/SettingsContext";

export const metadata = {
  title: {
    default: "KaarYab Afghanistan | کاریاب افغانستان",
    template: "%s | KaarYab Afghanistan",
  },
  description: "Find jobs, internships, scholarships, remote work, courses, and training opportunities for Afghan youth.",
  keywords: ["Afghanistan jobs", "scholarships", "internships", "remote work", "Afghan youth"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased dark:bg-gray-900 dark:text-gray-100">
        <SettingsProvider>
          <OpportunityProvider>
            <SavedProvider>
              <div className="flex min-h-screen flex-col">
                <Header />
                <main className="flex-1">{children}</main>
                <Footer />
              </div>
            </SavedProvider>
          </OpportunityProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}