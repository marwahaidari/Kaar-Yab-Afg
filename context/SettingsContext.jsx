"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";

const SettingsContext = createContext();

const translations = {
    en: {
        logo: "KaarYab",
        home: "Home",
        opportunities: "Opportunities",
        saved: "Saved",
        dashboard: "Dashboard",
        about: "About",
        contact: "Contact",
        addOpportunity: "Add Opportunity",
        browseOpportunities: "Browse Opportunities",

        platform: "Opportunity Finder Platform",
        heroTitle: "Find Your Next Opportunity in Afghanistan",
        heroText:
            "KaarYab helps Afghan youth discover jobs, internships, scholarships, remote work and online courses in one place.",

        exploreCategories: "Explore Categories",
        featuredOpportunities: "Featured Opportunities",
        featured: "Featured",
        noFeaturedOpportunities: "No featured opportunities are available right now.",
        demoDataTitle: "Demo Data",
        demoDataText: "This educational project currently displays sample opportunities. Verify every real opportunity before applying.",
        loading: "Loading...",
        expired: "Expired",

        jobs: "Jobs",
        job: "Job",
        internships: "Internships",
        internship: "Internship",
        scholarships: "Scholarships",
        scholarship: "Scholarship",
        onlineCourses: "Online Courses",
        onlineCourse: "Online Course",
        remoteWork: "Remote Work",
        training: "Training",
        trainingProgram: "Training Program",
        volunteerWork: "Volunteer Work",

        footerTitle: "KaarYab Afghanistan",
        footerText:
            "Find jobs, internships, scholarships and online opportunities in one place.",
        rights: "© 2026 KaarYab Afghanistan. All rights reserved.",

        dark: "Dark",
        light: "Light",

        searchByTitle: "Search by title...",
        allCategories: "All Categories",
        allLocations: "All Locations",
        allTypes: "All Types",
        allDeadlines: "All Deadlines",

        kabul: "Kabul",
        herat: "Herat",
        mazar: "Mazar",
        online: "Online",

        remote: "Remote",
        onSite: "On-site",
        hybrid: "Hybrid",

        expiringSoon: "Expiring Soon",
        thisMonth: "This Month",
        future: "Future",

        allOpportunitiesTitle: "All Opportunities",
        allOpportunitiesText:
            "Browse jobs, internships, scholarships and online learning opportunities.",
        showingOpportunities: "Showing {count} opportunities",
        clearFilters: "Clear Filters",
        noOpportunitiesFound: "No opportunities found",
        tryChangingSearch:
            "Try changing your search or filter options.",

        savedOpportunitiesTitle: "Saved Opportunities",
        savedOpportunitiesText:
            "Here you can see the opportunities you saved.",
        noSavedOpportunities: "No saved opportunities yet",
        browseAndSave:
            "Browse opportunities and save the ones you like.",

        save: "Save",
        removeSaved: "Remove Saved",
        deadline: "Deadline",
        viewDetails: "View Details",
        edit: "Edit",
        delete: "Delete",
        deleteConfirmation:
            "Are you sure you want to delete this opportunity?",

        dashboardTitle: "Dashboard",
        dashboardText:
            "View statistics and manage opportunity data.",
        totalOpportunities: "Total Opportunities",
        totalJobs: "Total Jobs",
        remoteOpportunities: "Remote Opportunities",
        opportunitiesChart: "Opportunities Chart",
        recentSubmissions: "Recent Submissions",
        noOpportunitiesAdded: "No opportunities added yet.",
        allOpportunitiesTable: "All Opportunities Table",
        noOpportunitiesAvailable: "No opportunities available.",

        title: "Title",
        organization: "Organization",
        category: "Category",
        location: "Location",
        type: "Type",
        description: "Description",
        requirements: "Requirements",
        applyLink: "Apply Link",
        tags: "Tags",

        contactUs: "Contact Us",
        sendUsMessage: "Send Us a Message",
        contactText:
            "Do you have a question, suggestion, or opportunity to share? Contact us using the form. We will review your message and get back to you.",
        email: "Email",
        contactLocation: "Location",
        kabulAfghanistan: "Kabul, Afghanistan",
        fullName: "Full Name",
        emailAddress: "Email Address",
        message: "Message",
        enterYourName: "Enter your name",
        enterYourEmail: "Enter your email",
        writeYourMessage: "Write your message",
        sendMessage: "Send Message",

        aboutKaarYab: "About KaarYab",
        aboutTitle: "Helping Afghan Youth Find Better Opportunities",
        aboutParagraphOne:
            "KaarYab Afghanistan is an opportunity finder platform designed to help Afghan students, fresh graduates, job seekers, and young professionals find useful opportunities in one place.",
        aboutParagraphTwo:
            "Many opportunities such as jobs, internships, scholarships, online courses, and remote work are shared on different websites and social media pages. This makes it difficult for people to find them easily. KaarYab solves this problem by collecting opportunities in a clean and simple platform.",
        ourMission: "Our Mission",
        missionText:
            "To make opportunities easier to find for Afghan youth.",
        ourUsers: "Our Users",
        usersText:
            "Students, job seekers, graduates, women, and organizations.",
        ourGoal: "Our Goal",
        goalText:
            "To provide jobs, scholarships, internships, and learning resources.",

        opportunityNotFound: "Opportunity not found",
        opportunityNotFoundText:
            "This opportunity does not exist or was removed.",
        opportunityDeletedText:
            "This opportunity does not exist or was deleted.",
        backToOpportunities: "Back to opportunities",
        applyNow: "Apply Now",

        addNewOpportunity: "Add New Opportunity",
        addOpportunityText:
            "Share a job, internship, scholarship, course, or training opportunity.",
        editOpportunityTitle: "Edit Opportunity",
        editOpportunityText:
            "Update the opportunity information.",
        updateOpportunity: "Update Opportunity",

        titlePlaceholder: "Frontend Developer Intern",
        organizationPlaceholder: "Kabul Tech Community",
        locationPlaceholder: "Kabul or Online",
        descriptionPlaceholder: "Write a short description...",
        requirementsPlaceholder: "React, HTML/CSS, GitHub",
        applyLinkPlaceholder: "https://example.com/apply",
        tagsPlaceholder: "React, Next.js, Internship",

        separateRequirements:
            "Separate requirements with commas.",
        separateTags: "Separate tags with commas.",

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
        contactNameRequired: "Your name is required",
        contactEmailRequired: "Enter a valid email address",
        contactMessageMin: "Message must be at least 10 characters",
        messageSent: "Your message was submitted successfully.",
    },

    fa: {
        logo: "کاریاب",
        home: "خانه",
        opportunities: "فرصت‌ها",
        saved: "ذخیره‌شده‌ها",
        dashboard: "داشبورد",
        about: "درباره ما",
        contact: "تماس",
        addOpportunity: "اضافه کردن فرصت",
        browseOpportunities: "دیدن فرصت‌ها",

        platform: "پلتفرم پیدا کردن فرصت‌ها",
        heroTitle: "فرصت بعدی خود را در افغانستان پیدا کنید",
        heroText:
            "کاریاب به جوانان افغان کمک می‌کند تا وظیفه، انترنشیپ، بورسیه، کار ریموت و کورس‌های آنلاین را در یک جا پیدا کنند.",

        exploreCategories: "دسته‌بندی‌ها",
        featuredOpportunities: "فرصت‌های ویژه",
        featured: "ویژه",
        noFeaturedOpportunities: "در حال حاضر فرصت ویژه‌ای موجود نیست.",
        demoDataTitle: "داده‌های آزمایشی",
        demoDataText: "این پروژه آموزشی فعلاً فرصت‌های نمونه را نمایش می‌دهد. پیش از درخواست، هر فرصت واقعی را بررسی کنید.",
        loading: "در حال بارگذاری...",
        expired: "منقضی شده",

        jobs: "وظایف",
        job: "وظیفه",
        internships: "انترنشیپ‌ها",
        internship: "انترنشیپ",
        scholarships: "بورسیه‌ها",
        scholarship: "بورسیه",
        onlineCourses: "کورس‌های آنلاین",
        onlineCourse: "کورس آنلاین",
        remoteWork: "کار ریموت",
        training: "برنامه‌های آموزشی",
        trainingProgram: "برنامه آموزشی",
        volunteerWork: "کار داوطلبانه",

        footerTitle: "کاریاب افغانستان",
        footerText:
            "وظایف، انترنشیپ‌ها، بورسیه‌ها و فرصت‌های آموزشی را در یک جا پیدا کنید.",
        rights: "© ۲۰۲۶ کاریاب افغانستان. تمام حقوق محفوظ است.",

        dark: "تاریک",
        light: "روشن",

        searchByTitle: "جستجو براساس عنوان...",
        allCategories: "همه دسته‌بندی‌ها",
        allLocations: "همه موقعیت‌ها",
        allTypes: "همه انواع",
        allDeadlines: "همه مهلت‌ها",

        kabul: "کابل",
        herat: "هرات",
        mazar: "مزار",
        online: "آنلاین",

        remote: "ریموت",
        onSite: "حضوری",
        hybrid: "ترکیبی",

        expiringSoon: "رو به پایان",
        thisMonth: "این ماه",
        future: "آینده",

        allOpportunitiesTitle: "همه فرصت‌ها",
        allOpportunitiesText:
            "وظایف، انترنشیپ‌ها، بورسیه‌ها و فرصت‌های آموزشی آنلاین را مشاهده کنید.",
        showingOpportunities: "نمایش {count} فرصت",
        clearFilters: "پاک کردن فیلترها",
        noOpportunitiesFound: "هیچ فرصتی پیدا نشد",
        tryChangingSearch:
            "عبارت جستجو یا گزینه‌های فیلتر را تغییر دهید.",

        savedOpportunitiesTitle: "فرصت‌های ذخیره‌شده",
        savedOpportunitiesText:
            "در این بخش می‌توانید فرصت‌های ذخیره‌شده خود را مشاهده کنید.",
        noSavedOpportunities:
            "هنوز هیچ فرصتی ذخیره نشده است",
        browseAndSave:
            "فرصت‌ها را مشاهده کرده و موارد دلخواه خود را ذخیره کنید.",

        save: "ذخیره",
        removeSaved: "حذف از ذخیره‌ها",
        deadline: "آخرین مهلت",
        viewDetails: "مشاهده جزئیات",
        edit: "ویرایش",
        delete: "حذف",
        deleteConfirmation:
            "آیا مطمئن هستید که می‌خواهید این فرصت را حذف کنید؟",

        dashboardTitle: "داشبورد",
        dashboardText:
            "آمار را مشاهده کرده و اطلاعات فرصت‌ها را مدیریت کنید.",
        totalOpportunities: "مجموع فرصت‌ها",
        totalJobs: "مجموع وظایف",
        remoteOpportunities: "فرصت‌های ریموت",
        opportunitiesChart: "نمودار فرصت‌ها",
        recentSubmissions: "فرصت‌های تازه اضافه‌شده",
        noOpportunitiesAdded:
            "هنوز هیچ فرصتی اضافه نشده است.",
        allOpportunitiesTable: "جدول همه فرصت‌ها",
        noOpportunitiesAvailable:
            "هیچ فرصتی موجود نیست.",

        title: "عنوان",
        organization: "سازمان",
        category: "دسته‌بندی",
        location: "موقعیت",
        type: "نوع",
        description: "توضیحات",
        requirements: "شرایط و نیازمندی‌ها",
        applyLink: "لینک درخواست",
        tags: "برچسب‌ها",

        contactUs: "تماس با ما",
        sendUsMessage: "برای ما پیام بفرستید",
        contactText:
            "پرسش، پیشنهاد یا فرصتی برای اشتراک‌گذاری دارید؟ از طریق این فرم با ما تماس بگیرید. ما پیام شما را بررسی کرده و پاسخ خواهیم داد.",
        email: "ایمیل",
        contactLocation: "موقعیت",
        kabulAfghanistan: "کابل، افغانستان",
        fullName: "نام کامل",
        emailAddress: "آدرس ایمیل",
        message: "پیام",
        enterYourName: "نام خود را وارد کنید",
        enterYourEmail: "ایمیل خود را وارد کنید",
        writeYourMessage: "پیام خود را بنویسید",
        sendMessage: "ارسال پیام",

        aboutKaarYab: "درباره کاریاب",
        aboutTitle:
            "کمک به جوانان افغان برای یافتن فرصت‌های بهتر",
        aboutParagraphOne:
            "کاریاب افغانستان یک پلتفرم پیدا کردن فرصت‌ها است که برای کمک به دانشجویان، فارغ‌التحصیلان، جویندگان کار و جوانان متخصص افغان طراحی شده است تا فرصت‌های مفید را در یک جا پیدا کنند.",
        aboutParagraphTwo:
            "فرصت‌هایی مانند وظایف، انترنشیپ‌ها، بورسیه‌ها، کورس‌های آنلاین و کارهای ریموت در وب‌سایت‌ها و صفحات مختلف اجتماعی منتشر می‌شوند. این موضوع پیدا کردن فرصت‌ها را دشوار می‌سازد. کاریاب با جمع‌آوری فرصت‌ها در یک پلتفرم ساده و منظم، این مشکل را حل می‌کند.",
        ourMission: "ماموریت ما",
        missionText:
            "آسان‌تر ساختن دسترسی جوانان افغان به فرصت‌های مناسب.",
        ourUsers: "کاربران ما",
        usersText:
            "دانشجویان، جویندگان کار، فارغ‌التحصیلان، زنان و سازمان‌ها.",
        ourGoal: "هدف ما",
        goalText:
            "فراهم کردن دسترسی به وظایف، بورسیه‌ها، انترنشیپ‌ها و منابع آموزشی.",

        opportunityNotFound: "فرصت پیدا نشد",
        opportunityNotFoundText:
            "این فرصت وجود ندارد یا حذف شده است.",
        opportunityDeletedText:
            "این فرصت وجود ندارد یا قبلاً حذف شده است.",
        backToOpportunities: "بازگشت به فرصت‌ها",
        applyNow: "درخواست دادن",

        addNewOpportunity: "اضافه کردن فرصت جدید",
        addOpportunityText:
            "یک وظیفه، انترنشیپ، بورسیه، کورس یا برنامه آموزشی را به اشتراک بگذارید.",
        editOpportunityTitle: "ویرایش فرصت",
        editOpportunityText:
            "اطلاعات این فرصت را به‌روزرسانی کنید.",
        updateOpportunity: "به‌روزرسانی فرصت",

        titlePlaceholder: "انترن توسعه‌دهنده فرانت‌اند",
        organizationPlaceholder: "انجمن فناوری کابل",
        locationPlaceholder: "کابل یا آنلاین",
        descriptionPlaceholder:
            "توضیحات کوتاهی بنویسید...",
        requirementsPlaceholder:
            "React، HTML/CSS، GitHub",
        applyLinkPlaceholder: "https://example.com/apply",
        tagsPlaceholder: "React، Next.js، انترنشیپ",

        separateRequirements:
            "نیازمندی‌ها را با کاما از یکدیگر جدا کنید.",
        separateTags:
            "برچسب‌ها را با کاما از یکدیگر جدا کنید.",

        titleRequired: "وارد کردن عنوان الزامی است",
        organizationRequired:
            "وارد کردن نام سازمان الزامی است",
        categoryRequired:
            "انتخاب دسته‌بندی الزامی است",
        locationRequired:
            "وارد کردن موقعیت الزامی است",
        typeRequired: "انتخاب نوع فرصت الزامی است",
        deadlineRequired:
            "وارد کردن آخرین مهلت الزامی است",
        descriptionMin:
            "توضیحات باید حداقل ۱۰ حرف داشته باشد",
        requirementsRequired:
            "وارد کردن نیازمندی‌ها الزامی است",
        validApplyLink:
            "لطفاً یک لینک معتبر وارد کنید",
        deadlineMustBeFuture: "مهلت نمی‌تواند در گذشته باشد",
        contactNameRequired: "نام شما الزامی است",
        contactEmailRequired: "یک ایمیل معتبر وارد کنید",
        contactMessageMin: "پیام باید حداقل ۱۰ حرف باشد",
        messageSent: "پیام شما با موفقیت ثبت شد.",
    },
};

const contentTranslations = {
    fa: {
        Job: "وظیفه",
        Internship: "انترنشیپ",
        Scholarship: "بورسیه",
        "Online Course": "کورس آنلاین",
        "Remote Work": "کار ریموت",
        "Training Program": "برنامه آموزشی",
        "Volunteer Work": "کار داوطلبانه",

        Kabul: "کابل",
        Herat: "هرات",
        Mazar: "مزار",
        Online: "آنلاین",

        Remote: "ریموت",
        "On-site": "حضوری",
        Hybrid: "ترکیبی",

        "Frontend Developer Intern":
            "انترن توسعه‌دهنده فرانت‌اند",
        "Women in Tech Scholarship":
            "بورسیه زنان در فناوری",
        "English Online Course": "کورس آنلاین انگلیسی",
        "Marketing Assistant": "دستیار بازاریابی",
        "Remote Graphic Designer": "طراح گرافیک ریموت",
        "Leadership Training Program":
            "برنامه آموزشی رهبری",

        "Kabul Tech Community": "انجمن فناوری کابل",
        "Global Learning Foundation": "بنیاد آموزش جهانی",
        "Afghan Learning Center": "مرکز آموزشی افغان",
        "Herat Business Group": "گروه تجارتی هرات",
        "Creative Afghan Studio": "استودیوی خلاق افغان",
        "Youth Future Afghanistan":
            "آینده جوانان افغانستان",

        "A beginner-friendly internship for students who know React and Next.js.":
            "یک دوره انترنشیپ مناسب برای دانشجویانی که با React و Next.js آشنایی دارند.",

        "A scholarship opportunity for women who want to study technology online.":
            "یک فرصت بورسیه برای زنانی که می‌خواهند فناوری را به‌صورت آنلاین بیاموزند.",

        "A free online English course for Afghan youth.":
            "یک کورس رایگان آنلاین انگلیسی برای جوانان افغان.",

        "A full-time marketing job for fresh graduates in Herat.":
            "یک وظیفه تمام‌وقت بازاریابی برای فارغ‌التحصیلان تازه در هرات.",

        "Remote work opportunity for beginner graphic designers.":
            "یک فرصت کار ریموت برای طراحان گرافیک تازه‌کار.",

        "A training program for young leaders and students.":
            "یک برنامه آموزشی برای رهبران جوان و دانشجویان.",

        "Basic React": "آشنایی ابتدایی با React",
        "HTML/CSS": "HTML/CSS",
        GitHub: "GitHub",
        "Basic English": "انگلیسی ابتدایی",
        "Motivation letter": "انگیزه‌نامه",
        "Internet access": "دسترسی به اینترنت",
        "Basic reading skills": "مهارت ابتدایی خواندن",
        Commitment: "تعهد",
        "Communication skills": "مهارت‌های ارتباطی",
        "Basic computer skills": "مهارت‌های ابتدایی کمپیوتر",
        "Canva or Photoshop": "Canva یا Photoshop",
        Portfolio: "نمونه‌کار",
        Creativity: "خلاقیت",
        "Age 18-30": "سن بین ۱۸ تا ۳۰ سال",
        "Interest in leadership": "علاقه‌مندی به رهبری",
        Motivation: "انگیزه",

        Women: "زنان",
        Course: "کورس",
        English: "انگلیسی",
        Marketing: "بازاریابی",
        Design: "طراحی",
        Creative: "خلاقیت",
        Training: "آموزش",
        Leadership: "رهبری",
        Youth: "جوانان",
    },
};

function translateDynamicValue(value, language) {
    if (Array.isArray(value)) {
        return value.map((item) =>
            translateDynamicValue(item, language)
        );
    }

    if (typeof value !== "string") {
        return value;
    }

    return contentTranslations[language]?.[value] || value;
}

function loadSetting(key, fallback, allowedValues) {
    if (typeof window === "undefined") return fallback;
    const value = window.localStorage.getItem(key);
    return allowedValues.includes(value) ? value : fallback;
}

export function SettingsProvider({ children }) {
    const [language, setLanguage] = useState(() =>
        loadSetting("language", "en", ["en", "fa"])
    );
    const [theme, setTheme] = useState(() =>
        loadSetting("theme", "light", ["light", "dark"])
    );

    useEffect(() => {
        localStorage.setItem("language", language);
        localStorage.setItem("theme", theme);

        document.documentElement.lang = language;
        document.documentElement.dir =
            language === "fa" ? "rtl" : "ltr";

        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [language, theme]);

    const changeLanguage = useCallback(() => {
        setLanguage((currentLanguage) =>
            currentLanguage === "en" ? "fa" : "en"
        );
    }, []);

    const changeTheme = useCallback(() => {
        setTheme((currentTheme) =>
            currentTheme === "light" ? "dark" : "light"
        );
    }, []);

    const t = useCallback(
        (key, variables = {}) => {
            let text =
                translations[language]?.[key] ??
                translations.en[key] ??
                key;

            Object.entries(variables).forEach(
                ([variableName, variableValue]) => {
                    text = text
                        .split(`{${variableName}}`)
                        .join(String(variableValue));
                }
            );

            return text;
        },
        [language]
    );

    const translateValue = useCallback(
        (value) => translateDynamicValue(value, language),
        [language]
    );

    const formatDate = useCallback(
        (dateValue) => {
            if (!dateValue) return "";

            const date = new Date(`${dateValue}T00:00:00`);

            if (Number.isNaN(date.getTime())) {
                return dateValue;
            }

            try {
                return new Intl.DateTimeFormat(
                    language === "fa"
                        ? "fa-AF-u-ca-gregory"
                        : "en-CA",
                    {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                    }
                ).format(date);
            } catch {
                return dateValue;
            }
        },
        [language]
    );

    const value = useMemo(
        () => ({
            language,
            theme,
            changeLanguage,
            changeTheme,
            t,
            translateValue,
            formatDate,
        }),
        [
            language,
            theme,
            changeLanguage,
            changeTheme,
            t,
            translateValue,
            formatDate,
        ]
    );

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);

    if (!context) {
        throw new Error(
            "useSettings must be used inside SettingsProvider"
        );
    }

    return context;
}