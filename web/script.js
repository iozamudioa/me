"use strict";

const i18n = {
    es: {
        projects_title: "Construidos, no solo imaginados.",
        projects_intro: "Proyectos de ingeniería independientes, de la arquitectura al software funcional.",
        project_details: "Explorar proyecto",
        project_source: "Código fuente",
        project_back: "Todos los proyectos",
        kingdom_subtitle: "Seguridad e integración de aplicaciones",
        kingdom_description: "Bastion centraliza autenticación, autorización y rutas dinámicas. Emissary registra servicios mediante manifiestos y heartbeats; los contratos compartidos desacoplan las aplicaciones de la infraestructura de seguridad.",
        fueler_subtitle: "Gestión de combustible",
        fueler_description: "Aplicación móvil y API para registrar cargas, vehículos, operadores y estaciones. Calcula costos y rendimiento; utiliza arquitectura hexagonal, aislamiento por cliente y aprobación de dispositivos.",
        taskmanager_subtitle: "Gestión de tareas",
        taskmanager_description: "Organiza tareas por hogar y miembro, con recurrencia, generación automática, evidencia fotográfica y puntos. Integra una API REST con una interfaz Angular y Signals.",
        raven_subtitle: "Eventos, automatización y notificaciones",
        raven_description: "Motor que separa eventos, reglas, plantillas y canales de entrega. Utiliza SpEL, AOP y ejecución asíncrona, con integraciones HTTP y WebSocket mediante STOMP.",
        meta_title: "OLDAYR | Ingeniero Backend",
        identity_eyebrow: "Identidad",
        identity_description: "Ingeniero backend. Arquitecto de sistemas. Líder de ingeniería. Curioso por naturaleza.",
        identity_additional: "Desde 2014 construyo y modernizo sistemas. Me gusta entender el problema antes de escribir código. El caos, preferiblemente organizado.",
        currently_eyebrow: "Actualmente",
        currently_title: "Liderando, construyendo, descubriendo.",
        currently_description: "Actualmente lidero ingeniería backend y procesamiento masivo de notificaciones bancarias. Organizo equipos, diseño soluciones y sigo escribiendo código. Antes de que se acabe el café.",
        evidence_eyebrow: "Evidencia de que estuve ahí",
        evidence_title: "Problemas reales. Sistemas reales.",
        evidence_description: "De digitalizar inventarios a liderar ingeniería bancaria. Cada etapa me enseñó algo distinto.",
        selected_eyebrow: "Selección",
        selected_title: "Y esto es todos los días...",
        mini_leadership_title: "Liderazgo",
        mini_leadership_desc: "Autonomía, confianza y organización de entregables. El equipo pregunta, propone y construye en conjunto.",
        mini_backend_title: "Sistemas Backend",
        mini_backend_desc: "APIs, integraciones bancarias y procesamiento batch y reactivo a escala de millones de registros.",
        mini_architecture_title: "Arquitectura",
        mini_architecture_desc: "Microservicios, contratos, seguridad y modernización. El buen software debería sentirse invisible.",
        mini_automation_title: "Automatización",
        mini_automation_desc: "Porque repetir trabajo manual se siente como perder un pequeño pedazo del alma.",
        mini_creative_title: "Tecnología Creativa",
        mini_creative_desc: "Experimentos pequeños donde el código se quita la corbata.",
        mini_java_addict_title: "Java Addict",
        mini_java_addict_desc: "No digo que Java sea una religión, pero si hay que elegir entre drama y JVM, ya saben dónde encontrarme.",
        mini_docker_title: "Docker",
        mini_docker_desc: "De impulsar Docker y Swarm a trabajar con OpenShift. Menos rituales, más reproducibilidad.",
        mini_spring_title: "Spring",
        mini_spring_desc: "Impulsé Spring Boot para modernizar servicios Java. Hoy construyo con Batch y WebFlux.",
        mini_flutter_title: "Flutter",
        mini_flutter_desc: "Cuando hay que salir móvil rápido, bonito y con una sola base de código que no llora.",
        mini_angular_title: "Angular",
        mini_angular_desc: "Frontend estructurado, tipado y con suficiente orden para que el caos se quede afuera.",
        ai_eyebrow: "AI",
        ai_quote: "La IA funciona mejor cuando se mantiene práctica.",
        ai_description: "Uso la IA para explorar alternativas, revisar ideas y acelerar la ingeniería. El criterio y la responsabilidad siguen siendo humanos.",
        signals_eyebrow: "Señales",
        signals_title: "Algunas cosas que suelen orbitar a mi alrededor.",
        signal_family: "esposo",
        signal_father_of_3: "papá de tres niñas",
        signal_faith: "fe en Dios",
        signal_coffee: "café negro",
        signal_travel: "viajar y descubrir",
        signal_forest: "bosques, frío y cabañas",
        signal_photo: "fotografía",
        signal_blues: "música",
        signal_design: "diseño limpio",
        signal_systems: "pensamiento sistémico",
        signal_ideas: "ideas nocturnas",
        signal_homelab: "homelab y experimentos",
        signal_sarcasm: "sarcasmo, usado responsablemente",
        belief_eyebrow: "Convicciones",
        belief_quote: "Una buena carrera no necesariamente es una buena vida.",
        belief_description: "Dios es mi pilar. Mi familia, mi prioridad. La curiosidad, mi naturaleza.",
        contact_eyebrow: "Contacto",
        contact_title: "En algún punto entre ingeniería y arte.",
        contact_description: "Disponible para problemas interesantes, conversaciones agudas e ideas que probablemente empiezan con: \"esto debería ser simple.\"",
        footer_email: "Correo",
        next_section: "Ir a la siguiente sección",
        go_top: "Volver al inicio",
        mute_sound: "Silenciar sonido",
        unmute_sound: "Activar sonido",
        toggle_language: "Cambiar idioma",
        toggle_theme: "Cambiar tema",
        cv_eyebrow: "CV",
        cv_title: "¿Llegaste hasta aquí?",
        cv_intro: "Ya que invertiste parte de tu vida leyendo sobre mí, llévate algo útil.",
        cv_description: "Aquí tienes mi CV. Descárgalo, compártelo o mándaselo a alguien que necesite poner un poco de orden en su caos.",
        cv_note: "Dos ediciones. Sin dependencias externas. El sarcasmo viene incluido.",
        cv_action: "CV Summary",
        cv_full_action: "CV Full",
        evidence_gft: "Inversiones, integraciones bancarias y notificaciones masivas.",
        evidence_seg: "Emergencias 911, Avaya, WebSockets e interoperabilidad C5i/C4.",
        evidence_col: "Millones de estados de cuenta, cobranza omnicanal y billetera digital.",
        evidence_ges: "APIs industriales, SOAP a REST y contratos JSON.",
        evidence_pra: "Inventarios bursátiles, migración .NET a Java y Karpay CEP.",
        evidence_xal: "Inventarios PEPS, Android y Java Swing desde cero.",
        belief_more: "Creo en la dignidad, la libertad de construir mi camino y aprender de los errores. Quiero viajar, descubrir cosas y, sobre todo, que mis hijas recuerden que siempre estuve ahí.",
        download_cv: "Descargar CV"
    },
    en: {
        projects_title: "Built, not just imagined.",
        projects_intro: "Independent engineering projects, from architecture to working software.",
        project_details: "Explore project",
        project_source: "Source code",
        project_back: "All projects",
        kingdom_subtitle: "Application security and integration",
        kingdom_description: "Bastion centralizes authentication, authorization and dynamic routing. Emissary registers services through manifests and heartbeats; shared contracts decouple applications from security infrastructure.",
        fueler_subtitle: "Fuel management",
        fueler_description: "Mobile app and API for fuel purchases, vehicles, operators and stations. Calculates costs and efficiency, with hexagonal architecture, tenant isolation and device approval.",
        taskmanager_subtitle: "Task management",
        taskmanager_description: "Organizes tasks by household and member, with recurrence, automatic generation, photographic evidence and points. Integrates a REST API with an Angular and Signals interface.",
        raven_subtitle: "Events, automation and notifications",
        raven_description: "Engine separating events, rules, templates and delivery channels. Uses SpEL, AOP and asynchronous execution, with HTTP and WebSocket integrations via STOMP.",
        meta_title: "OLDAYR | Backend Engineer",
        identity_eyebrow: "Identity",
        identity_description: "Backend engineer. Systems architect. Engineering leader. Naturally curious.",
        identity_additional: "Building and modernizing systems since 2014. I like understanding the problem before writing code. Chaos, preferably organized.",
        currently_eyebrow: "Currently",
        currently_title: "Leading, building, discovering.",
        currently_description: "I currently lead backend engineering and large-scale banking notification processing. I organize teams, design solutions and still write code. Before the coffee runs out.",
        evidence_eyebrow: "Evidence that I was there",
        evidence_title: "Real problems. Real systems.",
        evidence_description: "From digitizing inventories to leading banking engineering. Every stage taught me something different.",
        selected_eyebrow: "Selected things",
        selected_title: "ToDo Daily.",
        mini_leadership_title: "Leadership",
        mini_leadership_desc: "Autonomy, trust and delivery planning. The team asks, proposes and builds together.",
        mini_backend_title: "Backend Systems",
        mini_backend_desc: "APIs, banking integrations and batch and reactive processing at the scale of millions of records.",
        mini_architecture_title: "Architecture",
        mini_architecture_desc: "Microservices, contracts, security and modernization. Good software should feel invisible.",
        mini_automation_title: "Automation",
        mini_automation_desc: "Because repeating manual work feels like losing a small piece of soul.",
        mini_creative_title: "Creative Tech",
        mini_creative_desc: "Small experiments where code stops wearing a tie.",
        mini_java_addict_title: "Java Addict",
        mini_java_addict_desc: "I am not saying Java is a religion, but between drama and the JVM, you already know where to find me.",
        mini_docker_title: "Docker",
        mini_docker_desc: "From championing Docker and Swarm to working with OpenShift. Fewer rituals, more reproducibility.",
        mini_spring_title: "Spring",
        mini_spring_desc: "I championed Spring Boot to modernize Java services. Today I build with Batch and WebFlux.",
        mini_flutter_title: "Flutter",
        mini_flutter_desc: "When mobile needs to ship fast, polished, and from a single codebase that does not complain.",
        mini_angular_title: "Angular",
        mini_angular_desc: "Structured, typed frontend with enough order to keep the chaos outside.",
        ai_eyebrow: "AI",
        ai_quote: "AI works best when it stays practical.",
        ai_description: "I use AI to explore alternatives, review ideas and accelerate engineering. Judgment and responsibility remain human.",
        signals_eyebrow: "Signals",
        signals_title: "A few things that usually orbit around me.",
        signal_family: "husband",
        signal_father_of_3: "father of three girls",
        signal_faith: "faith in God",
        signal_coffee: "black coffee",
        signal_travel: "travel and discovery",
        signal_forest: "forests, cold weather and cabins",
        signal_photo: "photography",
        signal_blues: "music",
        signal_design: "clean design",
        signal_systems: "systems thinking",
        signal_ideas: "late-night ideas",
        signal_homelab: "homelab and experiments",
        signal_sarcasm: "sarcasm, responsibly used",
        belief_eyebrow: "Belief",
        belief_quote: "A good career is not necessarily a good life.",
        belief_description: "God is my foundation. My family is my priority. Curiosity is my nature.",
        contact_eyebrow: "Contact",
        contact_title: "Somewhere between engineering and art.",
        contact_description: "Available for interesting problems, sharp conversations and ideas that probably start with: \"this should be simple.\"",
        footer_email: "Email",
        next_section: "Go to next section",
        go_top: "Back to top",
        mute_sound: "Mute sound",
        unmute_sound: "Unmute sound",
        toggle_language: "Switch language",
        toggle_theme: "Switch theme",
        cv_eyebrow: "CV",
        cv_title: "Made it this far?",
        cv_intro: "Since you spent part of your life reading about me, take something useful with you.",
        cv_description: "Here is my CV. Download it, share it, or send it to someone who needs a little order in their chaos.",
        cv_note: "Two editions. No external dependencies. Sarcasm included.",
        cv_action: "CV Summary",
        cv_full_action: "CV Full",
        evidence_gft: "Investments, banking integrations and bulk notifications.",
        evidence_seg: "911 emergency systems, Avaya, WebSockets and C5i/C4 interoperability.",
        evidence_col: "Millions of statements, omnichannel collections and a digital wallet.",
        evidence_ges: "Industrial APIs, SOAP to REST and JSON contracts.",
        evidence_pra: "Securities inventory, .NET-to-Java migration and Karpay CEP.",
        evidence_xal: "FIFO inventory, Android and Java Swing from scratch.",
        belief_more: "I believe in dignity, the freedom to build my own path and learning from mistakes. I want to travel, discover things and, above all, for my daughters to remember that I was always there.",
        download_cv: "Download CV"
    }
};

const main = document.querySelector("main");
const root = document.documentElement;
const themeColorMeta = document.querySelector("meta[name='theme-color']");
const themeMedia = window.matchMedia("(prefers-color-scheme: light)");
const themeColors = {
    dark: "#0b0b0f",
    light: "#f5f0e6"
};
const supportedLocales = ["es", "en"];
const basePath = "/";
let cachedSections = [];
let activeSectionRoute = "";
const eyebrowTypingTimers = new WeakMap();
const typeSoundStartAt = 3;
let typeSound = null;
let typeSoundReady = false;
let activeTypingAnimations = 0;
let audioInteractionUnlocked = false;
let pendingTypingSound = false;
let globalFabContainer = null;
let globalFabNav = null;
let fabUpButton = null;
let fabDownButton = null;
let fabHomeButton = null;
let selectedCarouselTimer = null;
let eyebrowRouteMenu = null;
let eyebrowRouteMenuButtons = [];
let eyebrowRouteMenuOpen = false;
let eyebrowRouteMenuAnchor = null;

function getDeviceLocale() {
    const candidates = [
        ...(Array.isArray(navigator.languages) ? navigator.languages : []),
        navigator.language,
        root.lang
    ].filter(Boolean);

    for (const locale of candidates) {
        const normalized = String(locale).toLowerCase();
        if (normalized.startsWith("es")) {
            return "es";
        }
        if (normalized.startsWith("en")) {
            return "en";
        }
    }

    return supportedLocales.includes(root.lang) ? root.lang : "es";
}

let currentLocale = getDeviceLocale();
let themePreference = "auto";
let soundMuted = true;

function getDeviceTheme() {
    return themeMedia.matches ? "light" : "dark";
}

function setupTypingSound() {
    typeSound = document.getElementById("typing-sound");

    if (!typeSound) {
        typeSound = new Audio("./media/sounds/type.ogg");
        typeSound.preload = "auto";
    }

    typeSound.volume = 0.35;

    const markReady = () => {
        typeSoundReady = true;
    };

    typeSound.addEventListener("loadedmetadata", markReady, { once: true });
    typeSound.addEventListener("canplay", markReady, { once: true });
    typeSound.addEventListener("canplaythrough", markReady, { once: true });
    if (typeSound.readyState >= 3) {
        markReady();
    }

    try {
        typeSound.load();
    } catch {
        // Ignore load errors.
    }
}

function playTypingSound() {
    if (!typeSound || !typeSoundReady || soundMuted) {
        return;
    }

    if (!audioInteractionUnlocked) {
        pendingTypingSound = true;
        return;
    }

    try {
        typeSound.pause();
        typeSound.currentTime = typeSoundStartAt;
        const playPromise = typeSound.play();
        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {
                // Ignore playback permission/runtime errors.
            });
        }
    } catch {
        // Ignore audio playback errors.
    }
}

function playTypingSoundImmediate() {
    if (!typeSound || soundMuted) {
        return;
    }

    try {
        typeSound.pause();
        typeSound.currentTime = typeSoundStartAt;
        typeSound.muted = false;

        const playPromise = typeSound.play();
        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {
                // Ignore playback permission/runtime errors.
            });
        }
    } catch {
        // Ignore audio playback errors.
    }
}

function stopTypingSound() {
    pendingTypingSound = false;

    if (!typeSound) {
        return;
    }

    try {
        typeSound.pause();
        typeSound.currentTime = typeSoundStartAt;
    } catch {
        // Ignore audio playback errors.
    }
}

function playTypingSoundWhenReadyOnce() {
    if (!typeSound) {
        return;
    }

    let played = false;
    const handleReady = () => {
        if (played) {
            return;
        }

        played = true;
        typeSound.removeEventListener("canplay", handleReady);
        typeSound.removeEventListener("canplaythrough", handleReady);
        playTypingSound();
    };

    typeSound.addEventListener("canplay", handleReady);
    typeSound.addEventListener("canplaythrough", handleReady);

    if (typeSoundReady) {
        handleReady();
    }
}

function replayCurrentSectionWithSoundWhenReady(section) {
    const currentSection = section || getCurrentSection() || cachedSections[0] || null;
    if (!currentSection) {
        return;
    }

    const startPlayback = () => {
        replayActiveSectionAnimation(true, currentSection);
    };

    if (!typeSound) {
        startPlayback();
        return;
    }

    if (typeSoundReady || typeSound.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
        startPlayback();
        return;
    }

    let settled = false;
    const settle = () => {
        if (settled) {
            return;
        }

        settled = true;
        typeSound.removeEventListener("canplay", settle);
        typeSound.removeEventListener("canplaythrough", settle);
        typeSound.removeEventListener("loadeddata", settle);
        startPlayback();
    };

    typeSound.addEventListener("canplay", settle, { once: true });
    typeSound.addEventListener("canplaythrough", settle, { once: true });
    typeSound.addEventListener("loadeddata", settle, { once: true });

    try {
        typeSound.load();
    } catch {
        // Ignore load errors.
    }

    const watchReadyState = () => {
        if (settled) {
            return;
        }

        if (typeSoundReady || typeSound.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
            settle();
            return;
        }

        requestAnimationFrame(watchReadyState);
    };

    requestAnimationFrame(watchReadyState);
}

function unlockAudioPlayback(onUnlocked) {
    if (!typeSound) {
        return false;
    }

    if (audioInteractionUnlocked) {
        if (typeof onUnlocked === "function") {
            onUnlocked();
        }
        return true;
    }

    const previousMuted = typeSound.muted;
    const previousTime = typeSound.currentTime;

    const finalizeUnlock = () => {
        audioInteractionUnlocked = true;
        typeSound.pause();
        typeSound.currentTime = typeSoundStartAt;
        typeSound.muted = previousMuted;

        if (typeof onUnlocked === "function") {
            onUnlocked();
        }
    };

    try {
        typeSound.muted = true;

        const playPromise = typeSound.play();
        if (playPromise && typeof playPromise.then === "function") {
            playPromise.then(finalizeUnlock).catch(() => {
                typeSound.muted = previousMuted;
                typeSound.currentTime = previousTime;
            });
            return true;
        }

        finalizeUnlock();
        return true;
    } catch {
        typeSound.muted = previousMuted;
        typeSound.currentTime = previousTime;
        return false;
    }
}

function replayActiveSectionAnimation(playSound = true, section = null) {
    const currentSection = section || getCurrentSection() || cachedSections[0];
    if (!currentSection) {
        return;
    }

    activeSectionRoute = "";
    runRouteTransition(currentSection, true, playSound);

    if (playSound && !soundMuted && !typeSoundReady) {
        playTypingSoundWhenReadyOnce();
    }
}

function setupAudioUnlockOnFirstInteraction() {
    if (!typeSound || audioInteractionUnlocked) {
        return;
    }

    const events = ["pointerdown", "click", "keydown", "touchstart"];

    const removeListeners = () => {
        events.forEach((eventName) => {
            document.removeEventListener(eventName, unlockAudioFromInteraction, true);
        });
    };

    const unlockAudioFromInteraction = (event) => {
        const target = event.target instanceof Element ? event.target.closest(".mute-toggle") : null;
        if (target) {
            return;
        }

        if (!typeSound || audioInteractionUnlocked) {
            removeListeners();
            return;
        }

        unlockAudioPlayback(() => {
            removeListeners();
        });
    };

    events.forEach((eventName) => {
        document.addEventListener(eventName, unlockAudioFromInteraction, {
            capture: true,
            passive: true
        });
    });
}

function updateThemeToggle() {
    const themeToggle = document.querySelector(".theme-toggle");
    if (!themeToggle) {
        return;
    }

    themeToggle.textContent = root.dataset.theme === "light" ? "☀" : "☾";
}

function updateMuteToggle() {
    const muteToggle = document.querySelector(".mute-toggle");
    if (!muteToggle) {
        return;
    }

    const dict = i18n[currentLocale] || i18n.es;
    muteToggle.textContent = soundMuted ? "🔇" : "🔊";
    muteToggle.setAttribute("aria-label", soundMuted ? dict.unmute_sound : dict.mute_sound);
    muteToggle.title = soundMuted ? dict.unmute_sound : dict.mute_sound;
}

function toggleMute() {
    soundMuted = !soundMuted;

    if (soundMuted) {
        stopTypingSound();
        updateMuteToggle();
        return;
    }

    const currentSection = getCurrentSection() || cachedSections[0] || null;
    pendingTypingSound = false;

    audioInteractionUnlocked = true;

    if (typeSound) {
        try {
            typeSound.muted = false;
            typeSound.load();
        } catch {
            // Ignore mute state errors.
        }
    }

    replayCurrentSectionWithSoundWhenReady(currentSection);

    updateMuteToggle();
}

function updateThemeColorMeta() {
    if (!themeColorMeta) {
        return;
    }

    const currentTheme = root.dataset.theme === "light" ? "light" : "dark";
    themeColorMeta.setAttribute("content", themeColors[currentTheme]);
}

function upsertMetaByProperty(property, content) {
    if (!property) {
        return;
    }

    let meta = document.querySelector(`meta[property="${property}"]`);
    if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("property", property);
        document.head.appendChild(meta);
    }

    meta.setAttribute("content", content);
}

function updateOpenGraphLocaleMeta(locale) {
    const isSpanish = locale === "es";
    upsertMetaByProperty("og:locale", isSpanish ? "es_MX" : "en_US");
    upsertMetaByProperty("og:locale:alternate", isSpanish ? "en_US" : "es_MX");
}

function applyPreferredTheme() {
    const themeToApply = themePreference === "auto" ? getDeviceTheme() : themePreference;
    root.dataset.theme = themeToApply;
    updateThemeToggle();
    updateThemeColorMeta();
}

function toggleTheme() {
    const currentTheme = root.dataset.theme === "light" ? "light" : "dark";
    themePreference = currentTheme === "light" ? "dark" : "light";
    applyPreferredTheme();
}

function slugify(value) {
    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") || "section";
}

function cacheEyebrowLabels() {
    cachedSections.forEach((section) => {
        const eyebrow = section.querySelector(".eyebrow");
        if (!eyebrow) {
            return;
        }

        eyebrow.dataset.eyebrowLabel = eyebrow.textContent.trim();
    });
}

function updateSectionRoutes() {
    const used = new Set();

    cachedSections.forEach((section, index) => {
        const explicitRoute = (section.dataset.route || "").split("/").map(slugify).join("/");
        const base = explicitRoute || `section-${index + 1}`;
        let route = base;
        let suffix = 2;

        while (used.has(route)) {
            route = `${base}-${suffix}`;
            suffix += 1;
        }

        used.add(route);
        section.dataset.route = route;
        section.id = route;
    });
}

function ensureEyebrowStructure(eyebrow) {
    if (!eyebrow.querySelector(".eyebrow-prefix")) {
        eyebrow.innerHTML = "";

        const prefix = document.createElement("span");
        const path = document.createElement("span");

        prefix.className = "eyebrow-prefix";
        path.className = "eyebrow-path";
        prefix.textContent = ">";

        eyebrow.appendChild(prefix);
        eyebrow.appendChild(path);
    }

    return eyebrow.querySelector(".eyebrow-path");
}

function stopEyebrowTyping(eyebrow) {
    const timer = eyebrowTypingTimers.get(eyebrow);
    if (timer) {
        clearInterval(timer);
        eyebrowTypingTimers.delete(eyebrow);
        activeTypingAnimations = Math.max(0, activeTypingAnimations - 1);

        if (activeTypingAnimations === 0) {
            stopTypingSound();
        }
    }
}

function setEyebrowTerminalText(eyebrow, route, animate = false, playSound = true) {
    if (!eyebrow) {
        return;
    }

    const pathNode = ensureEyebrowStructure(eyebrow);
    const fullPath = `/oldayr/${route}`;

    stopEyebrowTyping(eyebrow);

    if (!animate) {
        pathNode.textContent = fullPath;
        return;
    }

    if (playSound) {
        playTypingSound();
    }

    let index = 0;
    pathNode.textContent = "";
    activeTypingAnimations += 1;

    const timer = setInterval(() => {
        index += 1;
        pathNode.textContent = fullPath.slice(0, index);

        if (index >= fullPath.length) {
            stopEyebrowTyping(eyebrow);
        }
    }, 120);

    eyebrowTypingTimers.set(eyebrow, timer);
}

function renderTerminalEyebrows() {
    cachedSections.forEach((section) => {
        const eyebrow = section.querySelector(".eyebrow");
        if (!eyebrow) {
            return;
        }

        const route = section.dataset.route || "section";
        setEyebrowTerminalText(eyebrow, route, false);
    });
}

function animateActiveEyebrow(section, force = false, playSound = true) {
    if (!section) {
        return;
    }

    const route = section.dataset.route || "";
    if (!route || (!force && route === activeSectionRoute)) {
        return;
    }

    activeSectionRoute = route;
    const eyebrow = section.querySelector(".eyebrow");
    setEyebrowTerminalText(eyebrow, route, true, playSound);
}

function getCurrentSection() {
    if (!main || cachedSections.length === 0) {
        return null;
    }

    // Use an upper-viewport anchor to avoid switching route too early near section boundaries.
    const target = main.scrollTop + (main.clientHeight * 0.15);
    return cachedSections.reduce((closest, section) => {
        if (!closest) {
            return section;
        }

        const currentDistance = Math.abs(section.offsetTop - target);
        const closestDistance = Math.abs(closest.offsetTop - target);
        return currentDistance < closestDistance ? section : closest;
    }, null);
}

function isLastSectionActive() {
    if (cachedSections.length === 0) {
        return false;
    }

    const currentSection = getCurrentSection();
    return currentSection === cachedSections[cachedSections.length - 1];
}

function blockScrollDownOnLastSection() {
    if (!main) {
        return;
    }

    let touchStartY = null;

    main.addEventListener("wheel", (event) => {
        if (isLastSectionActive() && event.deltaY > 0) {
            event.preventDefault();
        }
    }, { passive: false });

    main.addEventListener("touchstart", (event) => {
        touchStartY = event.touches?.[0]?.clientY ?? null;
    }, { passive: true });

    main.addEventListener("touchmove", (event) => {
        if (!isLastSectionActive() || touchStartY === null) {
            return;
        }

        const currentY = event.touches?.[0]?.clientY ?? null;
        if (currentY === null) {
            return;
        }

        const deltaY = touchStartY - currentY;
        if (deltaY > 0) {
            event.preventDefault();
        }
    }, { passive: false });

    main.addEventListener("touchend", () => {
        touchStartY = null;
    }, { passive: true });

    main.addEventListener("keydown", (event) => {
        if (!isLastSectionActive()) {
            return;
        }

        const blockedKeys = ["ArrowDown", "PageDown", "End", " "];
        if (blockedKeys.includes(event.key)) {
            event.preventDefault();
        }
    });
}

function updateRouteIndicator(section) {
    if (!section) {
        return;
    }

    const route = section.dataset.route || "";
    const path = `${basePath}${route.split("/").map(encodeURIComponent).join("/")}`.replace(/\/+/g, "/");
    const nextUrl = `${path}${window.location.search}`;

    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        history.replaceState(null, "", nextUrl);
    }
}

function runRouteTransition(section, force = false, playSound = true) {
    if (!section) {
        return;
    }

    updateRouteIndicator(section);
    animateActiveEyebrow(section, force, playSound);
    updateGlobalFabNav(section);
    updateEyebrowRouteMenuState();
}

function getRouteFromUrl() {
    const normalizedPath = window.location.pathname;
    if (normalizedPath.startsWith(basePath)) {
        const relative = normalizedPath
            .slice(basePath.length)
            .replace(/^\/+|\/+$/g, "");

        if (relative && relative.toLowerCase() !== "index.html") {
            return relative.split("/").map(segment => slugify(decodeURIComponent(segment))).join("/");
        }
    }

    const hashMatch = window.location.hash.match(/^#\/(.+)$/);
    if (hashMatch) {
        return hashMatch[1].split("/").map(segment => slugify(decodeURIComponent(segment))).join("/");
    }

    return null;
}

function scrollToRouteFromUrl() {
    if (!main || cachedSections.length === 0) {
        return;
    }

    const route = getRouteFromUrl();
    if (!route) {
        runRouteTransition(getCurrentSection() || cachedSections[0]);
        return;
    }

    const targetSection = cachedSections.find((section) => section.dataset.route === route);

    if (targetSection) {
        const alignToSection = () => {
            main.scrollTo({
                top: targetSection.offsetTop,
                behavior: "auto"
            });
            runRouteTransition(targetSection, true);
        };

        // First pass: immediate navigation.
        alignToSection();

        // Second pass: after current paint/layout.
        requestAnimationFrame(alignToSection);

        // Third pass: after assets/fonts settle to keep route activation stable across all paths.
        setTimeout(alignToSection, 120);
        return;
    }

    runRouteTransition(getCurrentSection() || cachedSections[0]);
}

function setLocalizedContent(element, value) {
    const normalized = String(value ?? "").replace(/\\n/g, "\n");

    if (!normalized.includes("\n")) {
        element.textContent = normalized;
        return;
    }

    const lines = normalized.split("\n").map((line) => line.trim());
    element.textContent = "";

    lines.forEach((line, index) => {
        element.appendChild(document.createTextNode(line));
        if (index < lines.length - 1) {
            element.appendChild(document.createElement("br"));
        }
    });
}

function translatePage(locale) {
    const dict = i18n[locale] || i18n.es;

    root.lang = locale;
    document.title = dict.meta_title;
    updateOpenGraphLocaleMeta(locale);

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        if (dict[key]) {
            setLocalizedContent(element, dict[key]);
        }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
        const key = element.dataset.i18nAria;
        if (dict[key]) {
            element.setAttribute("aria-label", dict[key]);
        }
    });

    const langToggle = document.querySelector(".lang-toggle");
    if (langToggle) {
        langToggle.textContent = locale === "es" ? "EN" : "ES";
        langToggle.setAttribute("aria-label", dict.toggle_language);
        langToggle.title = dict.toggle_language;
    }

    const themeToggle = document.querySelector(".theme-toggle");
    if (themeToggle) {
        themeToggle.setAttribute("aria-label", dict.toggle_theme);
        themeToggle.title = dict.toggle_theme;
    }

    configureCvLinks(locale, dict);

    updateMuteToggle();

    if (cachedSections.length > 0) {
        cacheEyebrowLabels();
        updateSectionRoutes();
        renderTerminalEyebrows();
        const currentSection = getCurrentSection() || cachedSections[0];
        activeSectionRoute = currentSection.dataset.route || "";
    }
}

function configureCvLinks(locale, dict) {
    const filename = locale === "en" ? "OldayrZamudio-en.pdf" : "OldayrZamudio-es.pdf";
    document.querySelectorAll(".cv-download-link, .download-toggle").forEach(link => {
        const full = link.dataset.cv === "full";
        link.href = (full ? "/cv/full/" : "/cv/") + filename;
        link.download = filename;
        const label = link.classList.contains("cv-download-link") ? (full ? dict.cv_full_action : dict.cv_action) : dict.download_cv;
        link.setAttribute("aria-label", label);
        link.title = label;
    });
}

function createTopControls() {
    const controls = document.createElement("div");
    const muteToggle = document.createElement("button");
    const langToggle = document.createElement("button");
    const themeToggle = document.createElement("button");

    controls.className = "ui-toggle-bar";

    muteToggle.type = "button";
    muteToggle.className = "mute-toggle";
    muteToggle.addEventListener("click", toggleMute);

    langToggle.type = "button";
    langToggle.className = "lang-toggle";

    langToggle.addEventListener("click", () => {
        currentLocale = currentLocale === "es" ? "en" : "es";
        translatePage(currentLocale);
    });

    themeToggle.type = "button";
    themeToggle.className = "theme-toggle";

    themeToggle.addEventListener("click", toggleTheme);

    const downloadToggle = document.createElement("a");
    downloadToggle.className = "theme-toggle download-toggle";
    downloadToggle.href = currentLocale === "en" ? "/cv/OldayrZamudio-en.pdf" : "/cv/OldayrZamudio-es.pdf";
    downloadToggle.download = `OldayrZamudio-${currentLocale}.pdf`;
    downloadToggle.style.cssText = "display:inline-flex;align-items:center;justify-content:center;text-decoration:none;";
    downloadToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></svg>';
    const downloadLabel = (i18n[currentLocale] || i18n.es).download_cv;
    downloadToggle.setAttribute("aria-label", downloadLabel);
    downloadToggle.title = downloadLabel;

    controls.appendChild(muteToggle);
    controls.appendChild(langToggle);
    controls.appendChild(themeToggle);
    controls.appendChild(downloadToggle);
    document.body.appendChild(controls);

    updateMuteToggle();
}

function createFabButton(className, icon, ariaKey, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.dataset.i18nAria = ariaKey;
    button.textContent = icon;
    button.addEventListener("click", onClick);
    return button;
}

function scrollToSectionAt(index) {
    if (!main || index < 0 || index >= cachedSections.length) {
        return;
    }

    main.scrollTo({
        top: cachedSections[index].offsetTop,
        behavior: "smooth"
    });
}

function scrollToSectionByRoute(route) {
    if (!main || !route) {
        return;
    }

    const targetSection = cachedSections.find((section) => section.dataset.route === route);
    if (!targetSection) {
        return;
    }

    main.scrollTo({
        top: targetSection.offsetTop,
        behavior: "smooth"
    });
    runRouteTransition(targetSection, true);
}

function measureTextWidth(referenceElement, text) {
    if (!referenceElement || !text) {
        return 0;
    }

    const textNode = referenceElement.firstChild;
    if (!textNode || textNode.nodeType !== Node.TEXT_NODE) {
        return 0;
    }

    const range = document.createRange();
    range.setStart(textNode, 0);
    range.setEnd(textNode, Math.min(textNode.textContent.length, text.length));
    return range.getBoundingClientRect().width;
}

function positionEyebrowRouteMenu(anchorElement) {
    if (!eyebrowRouteMenu || !anchorElement) {
        return;
    }

    const anchorRect = anchorElement.getBoundingClientRect();
    const pathElement = anchorElement.querySelector(".eyebrow-path");
    const menuRect = eyebrowRouteMenu.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const gap = 10;
    const preferredTop = anchorRect.bottom + gap;
    const fallbackTop = anchorRect.top - menuRect.height - gap;
    const top = preferredTop + menuRect.height <= viewportHeight ? preferredTop : Math.max(10, fallbackTop);
    const routePrefixWidth = measureTextWidth(pathElement, "/oldayr");
    const anchorLeft = pathElement ? pathElement.getBoundingClientRect().left + routePrefixWidth + 12 : anchorRect.left;
    const left = Math.min(Math.max(10, anchorLeft), Math.max(10, viewportWidth - menuRect.width - 10));

    eyebrowRouteMenu.style.top = `${Math.round(top)}px`;
    eyebrowRouteMenu.style.left = `${Math.round(left)}px`;
}

function setEyebrowRouteMenuOpen(open, anchorElement = eyebrowRouteMenuAnchor) {
    eyebrowRouteMenuOpen = open;

    if (eyebrowRouteMenu) {
        eyebrowRouteMenu.classList.toggle("is-open", open);
    }

    if (main) {
        main.style.overflowY = open ? "hidden" : "scroll";
    }

    document.body.style.overflowY = open ? "hidden" : "";

    if (open) {
        eyebrowRouteMenuAnchor = anchorElement || eyebrowRouteMenuAnchor;
        requestAnimationFrame(() => positionEyebrowRouteMenu(eyebrowRouteMenuAnchor));
    }
}

function closeEyebrowRouteMenu() {
    setEyebrowRouteMenuOpen(false);
}

function toggleEyebrowRouteMenu() {
    setEyebrowRouteMenuOpen(!eyebrowRouteMenuOpen);
}

function updateEyebrowRouteMenuState() {
    const currentRoute = getCurrentSection()?.dataset.route || cachedSections[0]?.dataset.route || "";

    eyebrowRouteMenuButtons.forEach((button) => {
        button.classList.toggle("is-active", button.dataset.route === currentRoute);
    });
}

function createEyebrowRouteMenu() {
    if (!main || eyebrowRouteMenu) {
        return;
    }

    eyebrowRouteMenu = document.createElement("div");
    eyebrowRouteMenu.className = "eyebrow-route-menu";
    eyebrowRouteMenu.setAttribute("aria-label", "Route menu");

    const list = document.createElement("div");
    list.className = "eyebrow-route-menu-list";

    eyebrowRouteMenuButtons = cachedSections.map((section) => {
        const route = section.dataset.route || "section";
        const button = document.createElement("button");
        button.type = "button";
        button.className = "eyebrow-route-menu-item";
        button.dataset.route = route;
        button.innerHTML = `<span class="eyebrow-prefix">&gt;</span><span class="eyebrow-path">/${route}</span>`;
        button.addEventListener("click", () => {
            closeEyebrowRouteMenu();
            scrollToSectionByRoute(route);
        });
        list.appendChild(button);
        return button;
    });

    eyebrowRouteMenu.appendChild(list);
    document.body.appendChild(eyebrowRouteMenu);
    updateEyebrowRouteMenuState();
}

function setupEyebrowRouteMenu() {
    if (!cachedSections.length) {
        return;
    }

    createEyebrowRouteMenu();

    cachedSections.forEach((section) => {
        const eyebrow = section.querySelector(".eyebrow");
        if (!eyebrow || eyebrow.dataset.routeMenuBound === "true") {
            return;
        }

        eyebrow.dataset.routeMenuBound = "true";
        eyebrow.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            if (eyebrowRouteMenuOpen && eyebrowRouteMenuAnchor === eyebrow) {
                closeEyebrowRouteMenu();
                return;
            }

            setEyebrowRouteMenuOpen(true, eyebrow);
            updateEyebrowRouteMenuState();
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeEyebrowRouteMenu();
        }
    });

    main?.addEventListener("wheel", (event) => {
        if (eyebrowRouteMenuOpen) {
            event.preventDefault();
        }
    }, { passive: false });

    main?.addEventListener("touchmove", (event) => {
        if (eyebrowRouteMenuOpen) {
            event.preventDefault();
        }
    }, { passive: false });

    document.addEventListener("click", (event) => {
        if (!eyebrowRouteMenuOpen) {
            return;
        }

        const target = event.target instanceof Element ? event.target : null;
        if (target && (target.closest(".eyebrow-route-menu") || target.closest(".eyebrow"))) {
            return;
        }

        closeEyebrowRouteMenu();
    });
}

function getCurrentSectionIndex(section) {
    if (!section) {
        return -1;
    }

    return cachedSections.indexOf(section);
}

function setFabVisible(button, visible) {
    if (!button) {
        return;
    }

    button.style.display = visible ? "flex" : "none";
}

function updateGlobalFabNav(section) {
    if (!globalFabNav || !fabUpButton || !fabDownButton || !fabHomeButton) {
        return;
    }

    const index = getCurrentSectionIndex(section);
    const lastIndex = cachedSections.length - 1;

    if (index <= 0) {
        setFabVisible(fabUpButton, false);
        setFabVisible(fabDownButton, true);
        setFabVisible(fabHomeButton, false);
        return;
    }

    if (index >= lastIndex) {
        setFabVisible(fabUpButton, true);
        setFabVisible(fabDownButton, false);
        setFabVisible(fabHomeButton, true);
        return;
    }

    setFabVisible(fabUpButton, true);
    setFabVisible(fabDownButton, true);
    setFabVisible(fabHomeButton, false);
}

function createGlobalFabNav() {
    if (!main) {
        return;
    }

    if (globalFabContainer) {
        globalFabContainer.remove();
    }

    globalFabContainer = document.createElement("div");
    globalFabContainer.className = "global-fab-container";

    globalFabNav = document.createElement("div");
    globalFabNav.className = "global-fab-nav";

    fabUpButton = createFabButton("scroll-top-btn", "↑", "go_top", () => {
        const index = getCurrentSectionIndex(getCurrentSection());
        scrollToSectionAt(index - 1);
    });

    fabDownButton = createFabButton("scroll-next-btn", "↓", "next_section", () => {
        const index = getCurrentSectionIndex(getCurrentSection());
        if (index >= cachedSections.length - 1) {
            scrollToSectionAt(0);
            return;
        }

        scrollToSectionAt(index + 1);
    });

    fabHomeButton = createFabButton("scroll-home-btn", "⌂", "go_top", () => {
        main.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    globalFabNav.appendChild(fabUpButton);
    globalFabNav.appendChild(fabDownButton);
    globalFabNav.appendChild(fabHomeButton);
    globalFabContainer.appendChild(globalFabNav);
    document.body.appendChild(globalFabContainer);

    updateGlobalFabNav(getCurrentSection() || cachedSections[0] || null);
}

function setupSelectedMiniCardCarousel() {
    const selectedSection = document.querySelector('section[data-route="skills"]');
    const grid = selectedSection?.querySelector(".grid");
    const miniCards = grid ? Array.from(grid.querySelectorAll(".mini-card")) : [];
    const compactMedia = window.matchMedia("(max-width: 720px)");

    if (!grid || miniCards.length === 0) {
        return;
    }

    selectedSection.querySelectorAll(".carousel-dots").forEach((node) => {
        node.remove();
    });

    const dots = document.createElement("div");
    dots.className = "carousel-dots";
    dots.setAttribute("aria-hidden", "true");

    let dotButtons = [];
    let activeColumnIndex = 0;
    let swipeStartX = 0;
    let swipeStartY = 0;
    let swipeStartColumn = 0;
    let swipeTracking = false;
    let scrollSettleTimer = null;

    const getCardsPerColumn = () => (compactMedia.matches ? 1 : 2);
    const getColumnCount = () => Math.ceil(miniCards.length / getCardsPerColumn());
    const getColumnStartIndex = (columnIndex) => Math.min(miniCards.length - 1, columnIndex * getCardsPerColumn());

    const getPeek = () => {
        const baseCardWidth = miniCards[0]?.clientWidth || 0;
        const ratioPeek = grid.clientWidth * 0.2;
        const cardPeek = baseCardWidth * 0.5;
        return Math.max(0, Math.min(ratioPeek, cardPeek));
    };

    const getActiveIndex = () => {
        const anchorLeft = grid.scrollLeft + getPeek();

        return miniCards.reduce((closestIndex, card, index) => {
            const closestCard = miniCards[closestIndex];
            const currentDistance = Math.abs(card.offsetLeft - anchorLeft);
            const closestDistance = Math.abs(closestCard.offsetLeft - anchorLeft);
            return currentDistance < closestDistance ? index : closestIndex;
        }, 0);
    };

    const getActiveColumn = () => {
        const cardsPerColumn = getCardsPerColumn();
        const maxColumnIndex = Math.max(0, getColumnCount() - 1);
        return Math.max(0, Math.min(maxColumnIndex, Math.floor(getActiveIndex() / cardsPerColumn)));
    };

    const getMaxScrollLeft = () => Math.max(0, grid.scrollWidth - grid.clientWidth);

    const normalizeColumnIndex = (columnIndex) => {
        const maxColumn = Math.max(0, getColumnCount() - 1);
        return Math.max(0, Math.min(maxColumn, columnIndex));
    };

    const scrollColumnIntoView = (columnIndex, behavior = "smooth") => {
        const nextColumn = normalizeColumnIndex(columnIndex);
        scrollCardIntoView(getColumnStartIndex(nextColumn), false, behavior);
    };

    const stepColumn = (direction, fromColumn = getActiveColumn()) => {
        const targetColumn = normalizeColumnIndex(fromColumn + direction);
        scrollColumnIntoView(targetColumn);
    };

    const scrollCardIntoView = (index, useDirection = false, behavior = "smooth") => {
        if (index < 0 || index >= miniCards.length || grid.scrollWidth <= grid.clientWidth) {
            return;
        }

        const card = miniCards[index];
        const cardsPerColumn = getCardsPerColumn();
        const lastColumnStartIndex = miniCards.length - (((miniCards.length - 1) % cardsPerColumn) + 1);
        let targetLeft;

        if (index >= lastColumnStartIndex) {
            targetLeft = getMaxScrollLeft();
        } else {
            targetLeft = card.offsetLeft - getPeek();
        }

        targetLeft = Math.max(0, Math.min(targetLeft, getMaxScrollLeft()));

        grid.scrollTo({
            left: targetLeft,
            behavior
        });
    };

    const renderDots = () => {
        dots.innerHTML = "";
        dotButtons = Array.from({ length: getColumnCount() }, (_, columnIndex) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "carousel-dot";
            dot.addEventListener("click", () => {
                stopAutoplay();
                scrollColumnIntoView(columnIndex);
                startAutoplay();
            });
            dots.appendChild(dot);
            return dot;
        });
    };

    miniCards.forEach((card, index) => {
        card.addEventListener("click", () => {
            scrollCardIntoView(index, true);
        });
    });

    const updateActiveDot = () => {
        const activeColumn = getActiveColumn();
        activeColumnIndex = activeColumn;
        dotButtons.forEach((dot, index) => {
            dot.classList.toggle("is-active", index === activeColumn);
        });
    };

    const stopAutoplay = () => {
        if (selectedCarouselTimer) {
            clearInterval(selectedCarouselTimer);
            selectedCarouselTimer = null;
        }
    };

    const startAutoplay = () => {
        stopAutoplay();

        if (grid.scrollWidth <= grid.clientWidth) {
            return;
        }

        selectedCarouselTimer = setInterval(() => {
            const nextColumn = (getActiveColumn() + 1) % getColumnCount();
            scrollColumnIntoView(nextColumn);
        }, 5000);
    };

    const resetAutoplayForColumnChange = () => {
        stopAutoplay();
        startAutoplay();
    };

    const onSwipeStart = (clientX, clientY) => {
        swipeTracking = true;
        swipeStartX = clientX;
        swipeStartY = clientY;
        swipeStartColumn = getActiveColumn();
    };

    const onSwipeEnd = (clientX, clientY) => {
        if (!swipeTracking) {
            return;
        }

        swipeTracking = false;

        const deltaX = clientX - swipeStartX;
        const deltaY = clientY - swipeStartY;
        const minHorizontalSwipe = 24;
        const isHorizontalSwipe = Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) >= minHorizontalSwipe;

        if (!isHorizontalSwipe) {
            scrollColumnIntoView(getActiveColumn());
            return;
        }

        const direction = deltaX < 0 ? 1 : -1;
        stepColumn(direction, swipeStartColumn);
    };

    grid.insertAdjacentElement("afterend", dots);
    renderDots();
    grid.addEventListener("scroll", () => {
        const previousColumn = activeColumnIndex;
        updateActiveDot();
        if (activeColumnIndex !== previousColumn) {
            resetAutoplayForColumnChange();
        }

        if (scrollSettleTimer) {
            clearTimeout(scrollSettleTimer);
        }

        scrollSettleTimer = setTimeout(() => {
            scrollColumnIntoView(getActiveColumn());
        }, 90);
    }, { passive: true });
    grid.addEventListener("pointerdown", stopAutoplay, { passive: true });
    grid.addEventListener("touchstart", stopAutoplay, { passive: true });
    grid.addEventListener("pointerup", startAutoplay, { passive: true });
    grid.addEventListener("touchend", startAutoplay, { passive: true });

    grid.addEventListener("touchstart", (event) => {
        const touch = event.touches?.[0];
        if (!touch) {
            return;
        }
        onSwipeStart(touch.clientX, touch.clientY);
    }, { passive: true });

    grid.addEventListener("touchend", (event) => {
        const touch = event.changedTouches?.[0];
        if (!touch) {
            return;
        }
        onSwipeEnd(touch.clientX, touch.clientY);
    }, { passive: true });

    grid.addEventListener("touchcancel", () => {
        swipeTracking = false;
    }, { passive: true });

    grid.addEventListener("wheel", (event) => {
        const isHorizontalIntent = Math.abs(event.deltaX) > Math.abs(event.deltaY)
            || (event.shiftKey && Math.abs(event.deltaY) > 0);

        if (!isHorizontalIntent) {
            return;
        }

        event.preventDefault();
        stopAutoplay();

        const horizontalDelta = Math.abs(event.deltaX) > Math.abs(event.deltaY)
            ? event.deltaX
            : event.deltaY;

        const direction = horizontalDelta > 0 ? 1 : -1;
        stepColumn(direction);
        startAutoplay();
    }, { passive: false });

    window.addEventListener("resize", () => {
        renderDots();
        updateActiveDot();
        scrollColumnIntoView(activeColumnIndex, "auto");
        startAutoplay();
    });
    if (typeof compactMedia.addEventListener === "function") {
        compactMedia.addEventListener("change", () => {
            renderDots();
            updateActiveDot();
            startAutoplay();
        });
    } else if (typeof compactMedia.addListener === "function") {
        compactMedia.addListener(() => {
            renderDots();
            updateActiveDot();
            startAutoplay();
        });
    }
    updateActiveDot();
    startAutoplay();
}

if (main) {
    const sections = Array.from(main.querySelectorAll("section"));
    const totalSections = sections.length;
    cachedSections = sections;

    setupTypingSound();
    setupAudioUnlockOnFirstInteraction();
    createTopControls();
    blockScrollDownOnLastSection();
    applyPreferredTheme();
    if (typeof themeMedia.addEventListener === "function") {
        themeMedia.addEventListener("change", () => {
            if (themePreference === "auto") {
                applyPreferredTheme();
            }
        });
    } else if (typeof themeMedia.addListener === "function") {
        themeMedia.addListener(() => {
            if (themePreference === "auto") {
                applyPreferredTheme();
            }
        });
    }

    sections.forEach((section, index) => {
        const card = section.querySelector(".card");
        if (!card) {
            return;
        }

        let numberEl = card.querySelector(".number");
        if (!numberEl) {
            numberEl = document.createElement("div");
            numberEl.className = "number";
            card.appendChild(numberEl);
        }

        const current = String(index + 1).padStart(2, "0");
        const total = String(totalSections).padStart(2, "0");
        numberEl.textContent = `${current} / ${total}`;

        card.querySelectorAll(".scroll-next-btn, .scroll-top-btn, .scroll-home-btn, .fab-nav").forEach((node) => {
            node.remove();
        });
    });

    setupSelectedMiniCardCarousel();
    createGlobalFabNav();
    setupEyebrowRouteMenu();

    activeSectionRoute = "";
    translatePage(currentLocale);
    scrollToRouteFromUrl();

    main.addEventListener("scroll", () => {
        const currentSection = getCurrentSection();
        runRouteTransition(currentSection);
    }, { passive: true });

    window.addEventListener("popstate", scrollToRouteFromUrl);
    window.addEventListener("hashchange", scrollToRouteFromUrl);
}
