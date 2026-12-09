
document.addEventListener("DOMContentLoaded", () => {

    /* =================================
       PROJECT FILTER SYSTEM
    ================================= */

    const grid = document.querySelector(".project-grid");

    if (grid) {
        const projects = [...grid.querySelectorAll(".project-card")];

        const filters = {
            category: document.querySelector("#category-filter"),
            status: document.querySelector("#status-filter"),
            search: document.querySelector("#project-search"),
            count: document.querySelector(".filter-count")
        };

        const categories = new Set();
        const statuses = new Set();

        projects.forEach(project => {
            const categoryText =
                project.querySelector(".project-number")?.textContent || "";

            const category = categoryText.split("/").pop().trim();
            const statusElement = project.querySelector(".project-status");
            const status = statusElement?.textContent.trim() || "UNKNOWN";

            project.dataset.category = category;
            project.dataset.status = status;

            categories.add(category);
            statuses.add(status);
        });

        [...categories].sort().forEach(category => {
            const option = document.createElement("option");
            option.value = category;
            option.textContent = category;
            filters.category.appendChild(option);
        });

        [...statuses].sort().forEach(status => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            filters.status.appendChild(option);
        });

        function filterProjects() {
            const category = filters.category.value;
            const status = filters.status.value;
            const search = filters.search.value.toLowerCase().trim();

            let visible = 0;

            projects.forEach(project => {
                const matchesCategory =
                    category === "all" ||
                    project.dataset.category === category;

                const matchesStatus =
                    status === "all" ||
                    project.dataset.status === status;

                const matchesSearch =
                    project.textContent.toLowerCase().includes(search);

                const show =
                    matchesCategory && matchesStatus && matchesSearch;

                project.hidden = !show;

                if (show) visible++;
            });

            const language = document.documentElement.lang;

            filters.count.textContent = language === "es"
                ? `${visible} / ${projects.length} PROYECTOS MOSTRADOS`
                : `${visible} / ${projects.length} PROJECTS DISPLAYED`;
        }

        filters.category.addEventListener("change", filterProjects);
        filters.status.addEventListener("change", filterProjects);
        filters.search.addEventListener("input", filterProjects);

        document.addEventListener("languageChanged", filterProjects);

        filterProjects();
    }


    /* =================================
       ASKOV1 AUDIO SYSTEM
    ================================= */

    const musicButton = document.querySelector("#music-toggle");
    const fxButton = document.querySelector("#fx-toggle");

    const music = new Audio("askov1-background.mp3");
    const clickSound = new Audio("askov1-click.mp3");

    music.loop = true;
    music.volume = 0.22;
    music.preload = "none";

    clickSound.volume = 0.45;
    clickSound.preload = "auto";

    let fxEnabled = true;

    /* LOAD SAVED FX PREFERENCE */

    try {
        const savedFX = localStorage.getItem("askov1-fx");

        if (savedFX !== null) {
            fxEnabled = savedFX === "true";
        }
    } catch (error) {
        console.warn("Could not load audio preferences.");
    }


    /* UPDATE BUTTON LABELS */

    function updateAudioLabels() {
        const language = document.documentElement.lang;
        const spanish = language === "es";

        if (musicButton) {
            musicButton.textContent = music.paused
                ? (spanish ? "♫ MÚSICA: OFF" : "♫ MUSIC: OFF")
                : (spanish ? "♫ MÚSICA: ON" : "♫ MUSIC: ON");
        }

        if (fxButton) {
            fxButton.textContent = fxEnabled
                ? (spanish ? "✳ FX: ON" : "✳ FX: ON")
                : (spanish ? "✳ FX: OFF" : "✳ FX: OFF");
        }
    }


    /* BACKGROUND MUSIC */

    if (musicButton) {
        musicButton.addEventListener("click", async () => {
            if (music.paused) {
                try {
                    await music.play();
                } catch (error) {
                    console.warn("Music could not be started:", error);
                }
            } else {
                music.pause();
            }

            updateAudioLabels();
        });
    }

    music.addEventListener("play", updateAudioLabels);
    music.addEventListener("pause", updateAudioLabels);


    /* CLICK SOUND TOGGLE */

    if (fxButton) {
        fxButton.addEventListener("click", () => {
            fxEnabled = !fxEnabled;

            try {
                localStorage.setItem("askov1-fx", String(fxEnabled));
            } catch (error) {
                console.warn("Could not save audio preferences.");
            }

            updateAudioLabels();
        });
    }


    /* PLAY SOUND ON INTERACTION */

    document.addEventListener("click", event => {
        if (!fxEnabled) return;

        const target = event.target.closest("a, button, select");

        if (!target) return;

        try {
            clickSound.currentTime = 0;

            const sound = clickSound.cloneNode();
            sound.volume = clickSound.volume;

            sound.play().catch(() => {});
        } catch (error) {
            console.warn("Click sound could not be played.");
        }
    });


    /* LANGUAGE COMPATIBILITY */

    document.addEventListener("languageChanged", updateAudioLabels);

    updateAudioLabels();

});
        
