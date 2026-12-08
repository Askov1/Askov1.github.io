document.addEventListener("DOMContentLoaded", () => {
    let language = "es";

    const header = document.querySelector(".header");
    const button = document.createElement("button");

    button.id = "language-toggle";
    button.type = "button";
    button.textContent = "ES / EN";
    button.setAttribute("aria-label", "Cambiar idioma");

    header.appendChild(button);

    const translations = {
        es: {
            nav: ["PROYECTOS", "SOBRE MÍ", "CONTACTO"],
            online: "● EN LÍNEA",
            tag: "DESARROLLADOR INDEPENDIENTE / DESDE 2026",
            heroTitle: "NO SOLO<br><span>CÓDIGO.</span><br>CREAMOS<br>MUNDOS.",
            heroDescription: "Software · Videojuegos · Tecnología · Experimentos",
            heroButton: "EXPLORA MI MUNDO ↓",
            ticker: "ASKOV1® ✳ DESARROLLADOR INDEPENDIENTE ✳ CONSTRUYENDO EL FUTURO ✳ ASKOV1® ✳",
            sectionLabels: [
                "01 / LOS PROYECTOS",
                "02 / LA PERSONA",
                "03 / CONTACTO"
            ],
            projectsTitle: "MURO DE<br><span>PROYECTOS.</span>",
            projectIntro: "IDEAS, EXPERIMENTOS Y COSAS CREADAS DESDE CERO.",
            aboutTitle: "¿QUIÉN ES<br><span>ASKOV1?</span>",
            aboutDescription: "Desarrollador independiente de El Salvador. Explorando la programación, el desarrollo de videojuegos y la tecnología mediante la creación de proyectos originales.",
            aboutStamp: "CREA<br>SIN<br>LÍMITES.",
            contactTitle: "VAMOS A<br><span>CONECTAR.</span>",
            contactButton: "GITHUB ↗",
            footer: "CREADO DESDE EL UNDERGROUND.",
            search: "BUSCAR PROYECTOS...",
            allCategories: "TODAS LAS CATEGORÍAS",
            allStatuses: "TODOS LOS ESTADOS",
            displayed: "PROYECTOS MOSTRADOS",
            categories: {
                GAME: "JUEGOS",
                AI: "INTELIGENCIA ARTIFICIAL",
                ENGINE: "MOTORES",
                LANGUAGE: "LENGUAJES",
                SOFTWARE: "SOFTWARE",
                "GAME TOOLS": "HERRAMIENTAS DE JUEGOS",
                MOD: "MODIFICACIONES",
                BUSINESS: "EMPRESAS",
                HARDWARE: "HARDWARE"
            },
            statuses: {
                "IN DEVELOPMENT": "EN DESARROLLO",
                "STATUS TO CONFIRM": "ESTADO POR CONFIRMAR",
                "PLANNED": "PLANIFICADO",
                "DISCONTINUED": "DESCONTINUADO",
                "EXISTING PROJECT": "PROYECTO EXISTENTE",
                "ON HOLD": "EN PAUSA",
                "CONCEPT": "CONCEPTO"
            },
            descriptions: [
                "Asistente de IA local con Qwen, memoria persistente e investigación web.",
                "Proyecto independiente de supervivencia postapocalíptica.",
                "Videojuego centrado en criaturas prehistóricas.",
                "Carreras espaciales con pistas flotantes y circuitos generados.",
                "Antiguo concepto de videojuego de combate contra zombis.",
                "Motor de videojuegos independiente enfocado en dispositivos de gama baja.",
                "Lenguaje de programación experimental con sintaxis en español.",
                "Aplicación de dibujo con referencias y herramientas de animación.",
                "Concepto de aplicación para edición de vídeo.",
                "Concepto de aplicación para imágenes.",
                "Godot Funkin' Engine, herramientas para crear mods de Friday Night Funkin'.",
                "Modificación de Friday Night Funkin'.",
                "Concepto de compañero de IA local y adaptable.",
                "Iniciativa de servicios tecnológicos y soluciones digitales.",
                "Iniciativa de productos y herramientas tecnológicas útiles.",
                "Experimento de hardware basado en una Lenovo Tab M10 HD."
            ]
        },

        en: {
            nav: ["PROJECTS", "ABOUT", "CONTACT"],
            online: "● ONLINE",
            tag: "INDEPENDENT DEVELOPER / EST. 2026",
            heroTitle: "NOT JUST<br><span>CODE.</span><br>WE BUILD<br>WORLDS.",
            heroDescription: "Software · Games · Technology · Experiments",
            heroButton: "EXPLORE MY WORLD ↓",
            ticker: "ASKOV1® ✳ INDEPENDENT DEVELOPER ✳ BUILDING THE FUTURE ✳ ASKOV1® ✳",
            sectionLabels: [
                "01 / THE WORK",
                "02 / THE PERSON",
                "03 / GET IN TOUCH"
            ],
            projectsTitle: "PROJECT<br><span>WALL.</span>",
            projectIntro: "IDEAS, EXPERIMENTS AND THINGS BUILT FROM ZERO.",
            aboutTitle: "WHO IS<br><span>ASKOV1?</span>",
            aboutDescription: "Independent developer from El Salvador. Exploring programming, game development and technology by building original projects.",
            aboutStamp: "CREATE<br>WITHOUT<br>LIMITS.",
            contactTitle: "LET'S<br><span>CONNECT.</span>",
            contactButton: "GITHUB ↗",
            footer: "BUILT FROM THE UNDERGROUND.",
            search: "SEARCH PROJECTS...",
            allCategories: "ALL CATEGORIES",
            allStatuses: "ALL STATUSES",
            displayed: "PROJECTS DISPLAYED",
            categories: {
                GAME: "GAMES",
                AI: "ARTIFICIAL INTELLIGENCE",
                ENGINE: "ENGINES",
                LANGUAGE: "LANGUAGES",
                SOFTWARE: "SOFTWARE",
                "GAME TOOLS": "GAME TOOLS",
                MOD: "MODS",
                BUSINESS: "BUSINESS",
                HARDWARE: "HARDWARE"
            },
            statuses: {
                "IN DEVELOPMENT": "IN DEVELOPMENT",
                "STATUS TO CONFIRM": "STATUS TO CONFIRM",
                "PLANNED": "PLANNED",
                "DISCONTINUED": "DISCONTINUED",
                "EXISTING PROJECT": "EXISTING PROJECT",
                "ON HOLD": "ON HOLD",
                "CONCEPT": "CONCEPT"
            },
            descriptions: [
                "Local AI assistant with Qwen, persistent memory and web research.",
                "Independent post-apocalyptic survival game project.",
                "Video game project centered around prehistoric creatures.",
                "Space racing with floating tracks and generated circuits.",
                "Former zombie combat game concept.",
                "Independent game engine focused on low-end devices.",
                "Experimental programming language with Spanish syntax.",
                "Drawing application with references and animation tools.",
                "Video editing application concept.",
                "Image application concept.",
                "Godot Funkin' Engine, tools for Friday Night Funkin' modding.",
                "Friday Night Funkin' modification.",
                "Concept for an adaptive local AI companion.",
                "Technology services and digital solutions initiative.",
                "Initiative for useful technology products and tools.",
                "Hardware experiment based on a Lenovo Tab M10 HD."
            ]
        }
    };

    function updateLanguage() {
        const t = translations[language];

        document.querySelectorAll(".header nav a").forEach((element, i) => {
            element.textContent = t.nav[i];
        });

        document.querySelector(".status").textContent = t.online;
        document.querySelector(".hero-tag").textContent = t.tag;
        document.querySelector(".hero h1").innerHTML = t.heroTitle;
        document.querySelector(".hero p").textContent = t.heroDescription;
        document.querySelector(".hero-button").textContent = t.heroButton;
        document.querySelector(".ticker div").textContent = t.ticker;

        document.querySelectorAll(".section-label").forEach((element, i) => {
            element.textContent = t.sectionLabels[i];
        });

        document.querySelector(".projects h2").innerHTML = t.projectsTitle;
        document.querySelector(".project-intro").textContent = t.projectIntro;
        document.querySelector(".about h2").innerHTML = t.aboutTitle;
        document.querySelector(".about p").textContent = t.aboutDescription;
        document.querySelector(".about-stamp").innerHTML = t.aboutStamp;
        document.querySelector(".contact h2").innerHTML = t.contactTitle;
        document.querySelector(".contact a").textContent = t.contactButton;

        document.querySelectorAll("footer span")[1].textContent = t.footer;

        document.querySelectorAll(".project-card").forEach((card, i) => {
            const description = card.querySelector("p");
            const status = card.querySelector(".project-status");

            if (description) {
                description.textContent = t.descriptions[i] || "";
            }

            if (status) {
                const originalStatus = Object.keys(translations.en.statuses)
                    .find(key => status.classList.contains(
                        key.toLowerCase().replaceAll(" ", "-")
                    ));

                // Status is identified by its original class.
                const statusClass = [...status.classList]
                    .find(name => name !== "project-status");

                const statusMap = {
                    active: "IN DEVELOPMENT",
                    unknown: "STATUS TO CONFIRM",
                    planned: "PLANNED",
                    discontinued: "DISCONTINUED",
                    prototype: "EXISTING PROJECT",
                    paused: "ON HOLD",
                    concept: "CONCEPT"
                };

                const key = statusMap[statusClass];
                if (key) status.textContent = t.statuses[key];
            }
        });

        const search = document.querySelector("#project-search");
        const category = document.querySelector("#category-filter");
        const status = document.querySelector("#status-filter");

        if (search) search.placeholder = t.search;

        if (category) {
            category.options[0].textContent = t.allCategories;

            [...category.options].slice(1).forEach(option => {
                option.textContent =
                    t.categories[option.value] || option.value;
            });
        }

        if (status) {
            status.options[0].textContent = t.allStatuses;

            [...status.options].slice(1).forEach(option => {
                option.textContent =
                    t.statuses[option.value] || option.value;
            });
        }

        button.textContent = language === "es" ? "ES / EN" : "EN / ES";
        document.documentElement.lang = language;
    }

    button.addEventListener("click", () => {
        language = language === "es" ? "en" : "es";
        updateLanguage();
    });

    updateLanguage();
});
          
