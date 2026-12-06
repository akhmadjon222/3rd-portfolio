
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. MOBILE NAVIGATION
    // ==========================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });

        document.querySelectorAll(".nav-links a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
            });
        });
    }


    // ==========================================
    // 2. COPYRIGHT YEAR
    // ==========================================

    const yearEl = document.getElementById("year");

    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }


    // ==========================================
    // 3. COMPLETE WEBSITE TRANSLATIONS
    // ==========================================

    const translations = {

        // ======================================
        // ENGLISH
        // ======================================

        en: {

            page_title: "Akhmadjon Bekmirzaev | International Relations & Diplomacy",
            menu_label: "Open navigation menu",

            nav_about: "About",
            nav_education: "Education",
            nav_research: "Research",
            nav_goals: "Goals",
            nav_contact: "Contact",

            hero_eyebrow: "GLOBAL STUDIES · INTERNATIONAL TRADE",
            hero_title: "International Relations & Diplomacy",
            hero_text: "Exploring international cooperation, Central Asian affairs, foreign policy and the relationship between South Korea and Central Asia.",
            hero_button: "Discover My Profile",

            about_label: "01 / INTRODUCTION",
            about_title: "About Me",
            about_text: "I am a Bachelor's graduate in Global Studies from Pusan National University, Republic of Korea (2026). My academic and professional interests include international relations, diplomacy, foreign policy and Central Asian affairs. I am particularly interested in Korea-Central Asia relations, international cooperation and public diplomacy. I aim to develop my research, analytical and communication skills while building a career in international affairs.",

            edu_label: "02 / ACADEMIC BACKGROUND",
            edu_title: "Education",
            pusan: "Pusan National University",
            pusan_degree: "Bachelor's Degree in Global Studies",
            highschool: "High School",
            highschool_desc: "Secondary Education",

            lang_label: "03 / COMMUNICATION",
            lang_title: "Languages",
            tajik: "Tajik <span>Native</span>",
            uzbek: "Uzbek <span>Native</span>",
            english: "English <span>IELTS 6.0 / TOEIC 805</span>",
            korean: "Korean <span>KIIP Level 2</span>",

            res_label: "04 / INTELLECTUAL INTERESTS",
            res_title: "Research & Publications",
            res_intro: "Research and writing projects will be presented here.",
            res_card_title: "Uzbekistan–South Korea Relations",
            res_card_text: "A planned research project examining diplomatic, economic and cultural cooperation.",
            res_status: "In development",

            goals_label: "05 / FUTURE DIRECTION",
            goals_title: "My Goals",
            goals_text: "To develop a professional career in international relations, contribute to international cooperation and deepen my understanding of Central Asian diplomacy.",

            contact_label: "06 / GET IN TOUCH",
            contact_title: "Let's Connect",
            email: "Email",
            phone: "Phone",
            location: "Location",
            city: "Busan, South Korea",
            rights: "All rights reserved."
            
        },


        // ======================================
        // KOREAN
        // ======================================

        ko: {

            page_title: "베크미르자예프 아흐마드존 | 국제관계 및 외교",
            menu_label: "내비게이션 메뉴 열기",

            nav_about: "소개",
            nav_education: "학력",
            nav_research: "연구",
            nav_goals: "목표",
            nav_contact: "연락처",

            hero_eyebrow: "글로벌 스터디 · 국제 통상",
            hero_title: "국제관계 및 외교",
            hero_text: "국제 협력, 중앙아시아 문제, 외교 정책, 그리고 대한민국과 중앙아시아의 관계를 탐구합니다.",
            hero_button: "프로필 보기",

            about_label: "01 / 소개",
            about_title: "자기소개",
            about_text: "저는 대한민국 부산대학교 글로벌학 학사 졸업생(2026)입니다. 저의 학문적·직업적 관심 분야는 국제관계, 외교, 외교 정책 및 중앙아시아 문제입니다. 특히 한국과 중앙아시아의 관계, 국제 협력 및 공공외교에 관심이 있습니다. 국제 분야에서 경력을 쌓으며 연구, 분석 및 의사소통 능력을 발전시키고자 합니다.",

            edu_label: "02 / 학력",
            edu_title: "학력",
            pusan: "부산대학교",
            pusan_degree: "글로벌학 학사",
            highschool: "고등학교",
            highschool_desc: "중등교육",

            lang_label: "03 / 의사소통",
            lang_title: "언어",
            tajik: "타지크어 <span>모국어</span>",
            uzbek: "우즈베크어 <span>모국어</span>",
            english: "영어 <span>IELTS 6.0 / TOEIC 805</span>",
            korean: "한국어 <span>사회통합프로그램(KIIP) 2단계</span>",

            res_label: "04 / 학문적 관심 분야",
            res_title: "연구 및 출판",
            res_intro: "연구 및 글쓰기 프로젝트를 이곳에 소개할 예정입니다.",
            res_card_title: "우즈베키스탄–대한민국 관계",
            res_card_text: "외교, 경제 및 문화 협력을 살펴보는 연구 프로젝트를 계획하고 있습니다.",
            res_status: "개발 중",

            goals_label: "05 / 미래 방향",
            goals_title: "나의 목표",
            goals_text: "국제관계 분야에서 전문적인 경력을 쌓고, 국제 협력에 기여하며, 중앙아시아 외교에 대한 이해를 더욱 깊게 하는 것이 목표입니다.",

            contact_label: "06 / 연락하기",
            contact_title: "소통해요",
            email: "이메일",
            phone: "전화번호",
            location: "위치",
            city: "대한민국 부산",
            rights: "모든 권리 보유."
            
        },


        // ======================================
        // RUSSIAN
        // ======================================

        ru: {

            page_title: "Ахмаджон Бекмирзаев | Международные отношения и дипломатия",
            menu_label: "Открыть меню навигации",

            nav_about: "Обо мне",
            nav_education: "Образование",
            nav_research: "Исследования",
            nav_goals: "Цели",
            nav_contact: "Контакты",

            hero_eyebrow: "ГЛОБАЛЬНЫЕ ИССЛЕДОВАНИЯ · МЕЖДУНАРОДНАЯ ТОРГОВЛЯ",
            hero_title: "Международные отношения и дипломатия",
            hero_text: "Изучаю международное сотрудничество, вопросы Центральной Азии, внешнюю политику и отношения между Южной Кореей и странами Центральной Азии.",
            hero_button: "Ознакомиться с моим профилем",

            about_label: "01 / ВВЕДЕНИЕ",
            about_title: "Обо мне",
            about_text: "Я окончил программу бакалавриата по направлению «Глобальные исследования» в Пусанском национальном университете, Республика Корея (2026). Мои академические и профессиональные интересы включают международные отношения, дипломатию, внешнюю политику и вопросы Центральной Азии. Особый интерес для меня представляют отношения между Кореей и Центральной Азией, международное сотрудничество и публичная дипломатия. Я стремлюсь развивать исследовательские, аналитические и коммуникативные навыки, одновременно выстраивая карьеру в сфере международных отношений.",

            edu_label: "02 / ОБРАЗОВАНИЕ",
            edu_title: "Образование",
            pusan: "Пусанский национальный университет",
            pusan_degree: "Степень бакалавра по направлению «Глобальные исследования»",
            highschool: "Средняя школа",
            highschool_desc: "Среднее образование",

            lang_label: "03 / КОММУНИКАЦИЯ",
            lang_title: "Владение языками",
            tajik: "Таджикский <span>Родной язык</span>",
            uzbek: "Узбекский <span>Родной язык</span>",
            english: "Английский <span>IELTS 6.0 / TOEIC 805</span>",
            korean: "Корейский <span>Интеграционная программа KIIP, уровень 2</span>",

            res_label: "04 / НАУЧНЫЕ ИНТЕРЕСЫ",
            res_title: "Исследования и публикации",
            res_intro: "Здесь будут представлены мои исследовательские и письменные проекты.",
            res_card_title: "Отношения между Узбекистаном и Южной Кореей",
            res_card_text: "Планируемый исследовательский проект, посвящённый дипломатическому, экономическому и культурному сотрудничеству.",
            res_status: "В разработке",

            goals_label: "05 / ПЛАНЫ НА БУДУЩЕЕ",
            goals_title: "Мои цели",
            goals_text: "Построить профессиональную карьеру в сфере международных отношений, внести вклад в международное сотрудничество и углубить свои знания в области дипломатии Центральной Азии.",

            contact_label: "06 / КОНТАКТЫ",
            contact_title: "Будем на связи",
            email: "Электронная почта",
            phone: "Телефон",
            location: "Местоположение",
            city: "Пусан, Южная Корея",
            rights: "Все права защищены."
        
        },

    };


    // ==========================================
    // 4. LANGUAGE SWITCHING
    // ==========================================

    function setLanguage(lang) {

        if (!translations[lang]) {
            console.error("Language not found:", lang);
            return;
        }

        const selectedTranslations = translations[lang];

        // Translate every element with data-i18n
        document.querySelectorAll("[data-i18n]").forEach(function (element) {

            const key = element.getAttribute("data-i18n");

            if (Object.prototype.hasOwnProperty.call(selectedTranslations, key)) {
                element.innerHTML = selectedTranslations[key];
            } else {
                console.warn("Missing translation:", key, "for language:", lang);
            }

        });

        // Translate browser tab title
        document.title = selectedTranslations.page_title;

        // Translate mobile menu accessibility label
        if (menuToggle) {
            menuToggle.setAttribute("aria-label", selectedTranslations.menu_label);
        }

        // Update HTML language
        document.documentElement.lang = lang;

        // Highlight selected language button
        document.querySelectorAll(".lang-switch button").forEach(function (button) {

            const active = button.getAttribute("data-lang") === lang;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));

        });

        // Save selected language for this browser session
        try {
            sessionStorage.setItem("selectedLanguage", lang);
        } catch (error) {
            console.warn("Could not save language preference.");
        }

    }


    // ==========================================
    // 5. LANGUAGE BUTTONS
    // ==========================================

    document.querySelectorAll(".lang-switch button").forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedLanguage = button.getAttribute("data-lang");

            setLanguage(selectedLanguage);

        });

    });


    // ==========================================
    // 6. DEFAULT / REMEMBERED LANGUAGE
    // ==========================================

    let savedLanguage = "en";

    try {
        const storedLanguage = sessionStorage.getItem("selectedLanguage");

        if (storedLanguage && translations[storedLanguage]) {
            savedLanguage = storedLanguage;
        }
    } catch (error) {
        console.warn("Using default English language.");
    }

    setLanguage(savedLanguage);

});
