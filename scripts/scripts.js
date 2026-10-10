const translations = {
    pl: {
        headDescription: "Inżynier Testów Automatycznych ● Programista ● Certifykowany Tester (ISTQB Foundation Level)",
        expHeading: "Doświadczenie",
        gamesHeading: "Tworzę gry w:",
        languagesHeading: "Korzystam z języków:",
        techHeading: "Wykorzystuję technologie:",
        roleLabel: "Stanowisko:",
        periodLabel: "Okres:",
        descriptionLabel: "Opis:",
        projectsLabel: "Projekty:",
        capSeniorRole: "Senior Test Automation Engineer",
        capSeniorPeriod: "lut 2026 - teraz",
        capSeniorDesc: "Projektowanie testów automatycznych (aplikacje webowe i mobilne):",
        ewlRole: "Automation Tester",
        ewlPeriod: "gru 2024 – lis 2025",
        ewlDesc: "Projektowanie testów automatycznych (aplikacja webowa i zapytania API):",
        ewlProject: "Platforma webowa, wspomagająca proces rekrutacji, planowania podróży i zapewniania podstawowego zapotrzenia dla cudzoziemców.",
        capMidRole: "Test Automation Engineer",
        capMidPeriod: "sty 2023 - lis 2024",
        capMidDesc: "Projektowanie testów automatycznych (aplikacje webowe i mobilne):",
        hcCapMidProject: "Aplikacja mobilna (iOS, Android) w sektorze HealthCare dla pacjentów i lekarzy.",
        financeCapMidProject: "Testowanie zapytań REST API dla sektora Finance.",
        capJuniorRole: "Junior Automation Engineer",
        capJuniorPeriod: "sty 2022 - gru 2022",
        capJuniorDesc: "Projektowanie testów automatycznych (aplikacja webowa):",
        financeCapJuniorProject: "Aplikacja webowa w sektorze Finance, służąca do zarządzania finansami i tokenami.",
        capInternRole: "Staż - QA/Test Automation",
        capInternPeriod: "lis 2021 – gru 2021",
        capInternDesc: "Staż - nauka w praktyce technologii SQL, C#, Selenium i Specflow.",
        certificates: "Certyfikaty",
        istqb: "Certyfikat ISTQB FOUNDATION LEVEL – SEDACO Wojciech Pająk",
        tosca: "TRICENTIS TOSCA FUNDAMENTALS: AS1 i AS2 – Capgemini",
        az900: "MICROSOFT CERTIFIED AZURE FUNDAMENTALS (AZ-900)",
        e2eTest: "testów E2E",
        smokeTest: "Smoke testów",
        unitTest: "testów jednostkowych",
        negativeTest: "testów negatywnych",
        integrationTest: "testów integracyjnych",
        performanceTest: "testów wydajnościowych"
    },
    en: {
        headDescription: "QA Automation Engineer ● Programmer ● ISTQB Certified Tester (Foundation Level)",
        expHeading: "Experience",
        gamesHeading: "I'm making games in:",
        languagesHeading: "I use the following programming languages:",
        techHeading: "I use the following technologies:",
        roleLabel: "Role:",
        periodLabel: "Period:",
        descriptionLabel: "Description:",
        projectsLabel: "Projects:",
        capSeniorRole: "Senior Test Automation Engineer",
        capSeniorPeriod: "feb 2026 - now",
        capSeniorDesc: "Test Automation development (web and mobile application):",
        ewlRole: "Automation Tester",
        ewlPeriod: "dec 2024 – nov 2025",
        ewlDesc: "Test Automation development (web application and API requests):",
        ewlProject: "A web platform supporting the recruitment process, travel planning, and providing basic supplies for foreigners.",
        capMidRole: "Test Automation Engineer",
        capMidPeriod: "jan 2023 - nov 2024",
        capMidDesc: "Test Automation development (web and mobile application):",
        hcCapMidProject: "Mobile application (iOS, Android) in the HealthCare sector for patients and doctors.",
        financeCapMidProject: "Testing REST API queries for the Finance sector.",
        capJuniorRole: "Junior Automation Engineer",
        capJuniorPeriod: "jan 2022 - dec 2022",
        capJuniorDesc: "Test Automation development(web application):",
        financeCapJuniorProject: "A web application in the Finance sector, used for managing finances and tokens.",
        capInternRole: "Internship - QA/Test Automation",
        capInternPeriod: "nov 2021 – dec 2021",
        capInternDesc: "Internship - practical learning of SQL, C#, Selenium, and Specflow technologies.",
        certificates: "Certificates",
        istqb: "ISTQB FOUNDATION LEVEL Certificate – SEDACO Wojciech Pająk",
        tosca: "TRICENTIS TOSCA FUNDAMENTALS: AS1 i AS2 – Capgemini",
        az900: "MICROSOFT CERTIFIED AZURE FUNDAMENTALS (AZ-900)",
        e2eTest: "E2E tests",
        smokeTest: "Smoke tests",
        unitTest: "Unit tests",
        negativeTest: "Negative tests",
        integrationTest: "Integration tests",
        performanceTest: "Performance tests"
    }
};

let currentLang = "pl";
let langToggle;

document.addEventListener("DOMContentLoaded", () => {
    langToggle = document.getElementById("lang-toggle");
    langToggle.addEventListener("click", () => {setValues()});
    setValues();
});

function setValues() {
    currentLang = currentLang === "pl" ? "en" : "pl";
    langToggle.textContent = currentLang === "pl" ? "POLSKI" : "ENGLISH";

    const t = translations[currentLang];

    document.getElementById("headDescription").textContent = t.headDescription;
    document.getElementById("expHeading").textContent = t.expHeading;
    document.getElementById("gamesHeading").textContent = t.gamesHeading;
    document.getElementById("languagesHeading").textContent = t.languagesHeading;
    document.getElementById("techHeading").textContent = t.techHeading;
    changeTextByClassName("roleLabel", t.roleLabel);
    changeTextByClassName("periodLabel", t.periodLabel);
    changeTextByClassName("descriptionLabel", t.descriptionLabel);
    changeTextByClassName("projectsLabel", t.projectsLabel);
    document.getElementById("capSeniorRole").textContent = t.capSeniorRole;
    document.getElementById("capSeniorPeriod").textContent = t.capSeniorPeriod;
    document.getElementById("capSeniorDesc").textContent = t.capSeniorDesc;
    document.getElementById("ewlRole").textContent = t.ewlRole;
    document.getElementById("ewlPeriod").textContent = t.ewlPeriod;
    document.getElementById("ewlDesc").textContent = t.ewlDesc;
    document.getElementById("ewlProject").textContent = t.ewlProject;
    document.getElementById("capMidRole").textContent = t.capMidRole;
    document.getElementById("capMidPeriod").textContent = t.capMidPeriod;
    document.getElementById("capMidDesc").textContent = t.capMidDesc;
    document.getElementById("hcCapMidProject").textContent = t.hcCapMidProject;
    document.getElementById("financeCapMidProject").textContent = t.financeCapMidProject;
    document.getElementById("capJuniorRole").textContent = t.capJuniorRole;
    document.getElementById("capJuniorPeriod").textContent = t.capJuniorPeriod;
    document.getElementById("capJuniorDesc").textContent = t.capJuniorDesc;
    document.getElementById("financeCapJuniorProject").textContent = t.financeCapJuniorProject;
    document.getElementById("capInternRole").textContent = t.capInternRole;
    document.getElementById("capInternPeriod").textContent = t.capInternPeriod;
    document.getElementById("capInternDesc").textContent = t.capInternDesc;
    document.getElementById("certificates").textContent = t.certificates;
    document.getElementById("istqb").textContent = t.istqb;
    document.getElementById("tosca").textContent = t.tosca;
    document.getElementById("az900").textContent = t.az900;
    changeTextByClassName("e2eTest", t.e2eTest);
    changeTextByClassName("smokeTest", t.smokeTest);
    changeTextByClassName("unitTest", t.unitTest);
    changeTextByClassName("negativeTest", t.negativeTest);
    changeTextByClassName("integrationTest", t.integrationTest);
    changeTextByClassName("performanceTest", t.performanceTest);
}

function changeTextByClassName(obj, valueToChange) {
    const collection = document.getElementsByClassName(obj);
    const test = collection[0];
    for (var i = 0; i < collection.length; i++) {
        collection[i].textContent = valueToChange
    }
}