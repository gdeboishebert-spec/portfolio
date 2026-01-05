const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

window.addEventListener("mousemove", function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with a slight delay or just CSS transition
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Scroll Reveal
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    observer.observe(el);
});


// Theme Toggle & Animation
const themeToggleBtn = document.querySelector('.theme-toggle');
const body = document.body;

if (themeToggleBtn) {
    // Check for saved user preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'light') {
        body.classList.add('light-mode');
    }

    themeToggleBtn.addEventListener('click', () => {
        // Toggle Theme
        body.classList.toggle('light-mode');

        // Save preference
        if (body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
        } else {
            localStorage.setItem('theme', 'dark');
        }

        // Trigger Animation
        themeToggleBtn.classList.remove('animate'); // Reset
        void themeToggleBtn.offsetWidth; // Trigger reflow
        themeToggleBtn.classList.add('animate');
    });
}


// Tech Animations

// 1. Typewriter Effect
const typeWriterElement = document.getElementById('typewriter-text');
// Translations for Typewriter
const typewriterTexts = {
    fr: "Étudiant à Eugenia School - AI Applied to Business | Pilote de Drone & Passionné de Tech",
    en: "Student at Eugenia School - AI Applied to Business | Drone Pilot & Tech Enthusiast"
};

let currentLang = localStorage.getItem('lang') || 'fr'; // Default to French
let typeIndex = 0;
let typewriterTimeout;

function typeWriter() {
    const textToType = typewriterTexts[currentLang];

    if (typeIndex < textToType.length) {
        typeWriterElement.innerHTML += textToType.charAt(typeIndex);
        typeIndex++;
        typewriterTimeout = setTimeout(typeWriter, 50); // Speed of typing
    }
}

function resetTypewriter() {
    clearTimeout(typewriterTimeout);
    typeWriterElement.innerHTML = "";
    typeIndex = 0;
    typeWriter();
}

// Start typing when page loads
window.addEventListener('load', typeWriter);

// 2. Magnetic Buttons
const magneticBtns = document.querySelectorAll('.magnetic-btn');

magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const position = btn.getBoundingClientRect();
        const x = e.clientX - position.left - position.width / 2;
        const y = e.clientY - position.top - position.height / 2;

        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
    });
});

// --- Translations ---
const translations = {
    en: {
        "nav.home": "Home",
        "nav.about": "About",
        "nav.work": "Projects",
        "nav.creations": "Creations",
        "nav.contact": "Contact",
        "hero.btn.work": "View my projects",
        "hero.btn.contact": "Contact me",
        "about.title": "About",
        "about.school_title": "Student at Eugenia School",
        "about.school_year": "(1st year)",
        "about.lead": "Curious student and entrepreneur at heart.",
        "about.p1": "Hello, I'm Gaspard, I'm 18 years old and I'm passionate about technology and entrepreneurship.",
        "about.p2": "Fascinated by Artificial Intelligence, I love exploring how it optimizes processes and saves precious time to make every task more efficient. My entrepreneurial spirit has already pushed me to launch several projects, and my ambition is to create my own company in the future.",
        "about.p3": "Outside the digital world, I cultivate a great passion for nature and drone piloting, combining technology and escape.",
        "about.stats.bachelor": "AI & Business",
        "about.stats.drone": "Years Drone Exp.",
        "tools.title": "My Tech Stack",
        "work.title": "Journey & Experiences",
        "project.playconnect.tags": "Mobile App • Social Network",
        "project.playconnect.desc": "Social app dedicated to athletes. Find partners, organize matches, and join an active community. \"Meet. Play. Win.\"",
        "project.view_presentation": "View presentation →",
        "project.beitea.tags": "Growth Hacking • Marketing",
        "project.beitea.desc": "Acquisition and growth strategy for a Parisian Bubble Tea brand. Digital presence optimization and targeted campaigns.",
        "project.concession.tags": "SQL • Databases",
        "project.concession.desc": "Design and management of a complete database for a car dealership. Modeling of stock, clients, and sales.",
        "project.eulexis.tags": "Generative AI • Sport",
        "project.eulexis.desc": "Innovative sports app using generative AI to create ultra-personalized training programs.",
        "project.pitch.tags": "Public Speaking • Sales",
        "project.pitch.desc": "Sales challenge: pitch a random product (here, a luxury handkerchief) and convince an audience. Creation of the \"Arcanum\" brand universe.",
        "project.data.tags": "Google Sheets • Road Safety",
        "project.data.desc": "In-depth analysis of road accident data. Creation of interactive dashboards and visualization of critical KPIs.",
        "project.sezane.tags": "Brand Extension • Second Hand",
        "project.sezane.desc": "Development of an extension for the famous brand Sézane, integrating a resale and second-hand valuation service.",
        "project.looker.title": "Looker Studio Project",
        "project.looker.tags": "Looker Studio • Data Viz",
        "project.looker.desc": "Profitability and geographic performance analysis. Creation of interactive dashboards to visualize key KPIs.",
        "project.view_report": "View report →",
        "project.dashboard.title": "Performance Dashboard",
        "project.dashboard.tags": "Looker Studio • Sales Analysis",
        "project.dashboard.desc": "Sales performance tracking: Revenue, visits, and conversion rates. Geographic visualization and country breakdown.",
        "creations.title": "Personal Creations",
        "creations.drone.tags": "Showcase Site • Next.js",
        "creations.drone.desc": "Professional website for drone services (Wedding, Real Estate, Inspection). Immersive design and photo gallery.",
        "creations.view_site": "View site online →",
        "contact.title": "Contact",
        "contact.text": "Let's discuss your projects.",
        "contact.email_link": "Contact me",
        "contact.linkedin": "Find me on LinkedIn →",
        "footer.text": "© 2025 Portfolio. All rights reserved."
    },
    fr: {
        "nav.home": "Accueil",
        "nav.about": "À propos",
        "nav.work": "Projets",
        "nav.creations": "Créations",
        "nav.contact": "Contact",
        "hero.btn.work": "Voir mes projets",
        "hero.btn.contact": "Me contacter",
        "about.title": "À propos",
        "about.school_title": "Étudiant à Eugenia School",
        "about.school_year": "(1ère année)",
        "about.lead": "Étudiant curieux et entrepreneur dans l'âme.",
        "about.p1": "Bonjour, je m'appelle Gaspard, j'ai 18 ans et je suis un passionné de technologie et d'entrepreneuriat.",
        "about.p2": "Fasciné par l'Intelligence Artificielle, j'aime explorer comment elle permet d'optimiser les processus et d'économiser un temps précieux pour rendre chaque tâche plus efficace. Mon esprit entrepreneurial m'a déjà poussé à lancer plusieurs projets, et j'ai pour ambition de créer ma propre entreprise à l'avenir.",
        "about.p3": "En dehors du monde numérique, je cultive une grande passion pour la nature et le pilotage de drones, alliant ainsi technologie et évasion.",
        "about.stats.bachelor": "IA & Business",
        "about.stats.drone": "Ans d'expérience Drone",
        "tools.title": "Ma Stack Technique",
        "work.title": "Parcours & Expériences",
        "project.playconnect.tags": "App Mobile • Réseau Social",
        "project.playconnect.desc": "Application sociale dédiée aux sportifs. Permet de trouver des partenaires, organiser des matchs et rejoindre une communauté active. \"Rencontrez. Jouez. Gagnez.\"",
        "project.view_presentation": "Voir la présentation →",
        "project.beitea.tags": "Growth Hacking • Marketing",
        "project.beitea.desc": "Stratégie d'acquisition et de croissance pour une marque de Bubble Tea parisienne. Optimisation de la présence digitale et campagnes ciblées.",
        "project.concession.tags": "SQL • Base de Données",
        "project.concession.desc": "Conception et gestion d'une base de données complète pour une concession automobile. Modélisation des stocks, clients et ventes.",
        "project.eulexis.tags": "IA Générative • Sport",
        "project.eulexis.desc": "Application de sport innovante utilisant l'intelligence artificielle générative pour créer des programmes d'entraînement ultra-personnalisés.",
        "project.pitch.tags": "Art Oratoire • Vente",
        "project.pitch.desc": "Challenge de vente : pitcher un produit aléatoire (ici, un mouchoir de luxe) et convaincre un auditoire. Création d'un univers de marque \"Arcanum\".",
        "project.data.tags": "Google Sheets • Sécurité Routière",
        "project.data.desc": "Analyse approfondie de données d'accidents de la route. Création de dashboards interactifs et visualisation des KPIs critiques.",
        "project.sezane.tags": "Extension de Marque • Seconde Main",
        "project.sezane.desc": "Développement d'une extension pour la célèbre marque Sézane, intégrant un service de revente et de valorisation de seconde main.",
        "project.looker.title": "Projet Looker Studio",
        "project.looker.tags": "Looker Studio • Data Viz",
        "project.looker.desc": "Analyse de la rentabilité et de la performance géographique. Création de dashboards interactifs pour visualiser les KPIs clés.",
        "project.view_report": "Voir le rapport →",
        "project.dashboard.title": "Dashboard de Performance",
        "project.dashboard.tags": "Looker Studio • Analyse Commerciale",
        "project.dashboard.desc": "Suivi des performances commerciales : Chiffres d'affaires, visites et taux de conversion. Visualisation géographique et répartition par pays.",
        "creations.title": "Créations Personnelles",
        "creations.drone.tags": "Site Vitrine • Next.js",
        "creations.drone.desc": "Site web professionnel pour une activité de prestation de drone (Mariage, Immobilier, Inspection). Design immersif et galerie photo.",
        "creations.view_site": "Voir le site en ligne →",
        "contact.title": "Contact",
        "contact.text": "Discutons de vos projets.",
        "contact.email_link": "Me contacter",
        "contact.linkedin": "Retrouvez-moi sur LinkedIn →",
        "footer.text": "© 2025 Portfolio. Tous droits réservés."
    }
};

const langBtns = document.querySelectorAll('.lang-btn');

function updateLanguage(lang) {
    if (!translations[lang]) return;

    // Update Text Content
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Update Buttons State
    langBtns.forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update Typewriter
    currentLang = lang;
    resetTypewriter();

    // Save Preference
    localStorage.setItem('lang', lang);
}

// Event Listeners for Buttons
langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        updateLanguage(lang);
    });
});

// Init on Load
// Check if user has already selected a language
if (localStorage.getItem('lang')) {
    updateLanguage(localStorage.getItem('lang'));
} else {
    // Default is French (already in HTML), just ensure state matches
    // But if we want to support browser detection, we could do it here.
    // stick to default FR as requested
    updateLanguage('fr');
}
