document.addEventListener("DOMContentLoaded", () => {
    const grid = document.querySelector(".project-grid");
    if (!grid) return;

    const projects = [...grid.querySelectorAll(".project-card")];

    const filters = document.createElement("div");
    filters.className = "project-filters";

    filters.innerHTML = `
        <div class="filter-search">
            <input
                type="search"
                id="project-search"
                placeholder="SEARCH PROJECTS..."
                aria-label="Buscar proyectos"
            >
        </div>

        <div class="filter-selects">
            <select id="category-filter" aria-label="Filtrar por categoría">
                <option value="all">ALL CATEGORIES</option>
            </select>

            <select id="status-filter" aria-label="Filtrar por estado">
                <option value="all">ALL STATUSES</option>
            </select>
        </div>

        <p class="filter-count" aria-live="polite"></p>
    `;

    grid.parentNode.insertBefore(filters, grid);

    const categorySelect = filters.querySelector("#category-filter");
    const statusSelect = filters.querySelector("#status-filter");
    const searchInput = filters.querySelector("#project-search");
    const count = filters.querySelector(".filter-count");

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
        categorySelect.appendChild(option);
    });

    [...statuses].sort().forEach(status => {
        const option = document.createElement("option");
        option.value = status;
        option.textContent = status;
        statusSelect.appendChild(option);
    });

    function filterProjects() {
        const category = categorySelect.value;
        const status = statusSelect.value;
        const search = searchInput.value.toLowerCase().trim();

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

        count.textContent =
            `${visible} / ${projects.length} PROJECTS DISPLAYED`;
    }

    categorySelect.addEventListener("change", filterProjects);
    statusSelect.addEventListener("change", filterProjects);
    searchInput.addEventListener("input", filterProjects);

    filterProjects();
});
  
