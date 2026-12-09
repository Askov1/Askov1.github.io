
document.addEventListener("DOMContentLoaded", () => {
    const grid = document.querySelector(".project-grid");
    if (!grid) return;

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
});
