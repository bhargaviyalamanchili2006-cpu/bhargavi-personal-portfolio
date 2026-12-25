// 1. Project data stored in an array of objects

const projects = [
    {
        title: "Personal Portfolio Website",
        description: "A responsive personal website presenting my background, skills and projects.",
        tags: ["HTML/CSS", "JavaScript"],
        link: "#"
    },
    {
        title: "Data Analysis & Visualization",
        description: "Exploring datasets and visualizing useful trends using Python.",
        tags: ["Python"],
        link: "#"
    },
    {
        title: "AI Concepts & Mini-App",
        description: "A practice project applying foundational artificial intelligence concepts.",
        tags: ["AI", "Python"],
        link: "#"
    },
    {
        title: "Responsive Project Cards",
        description: "A responsive project gallery with JavaScript filtering functionality.",
        tags: ["HTML/CSS", "JavaScript"],
        link: "#"
    }
];


// 2. Select HTML elements

const projectsContainer =
    document.querySelector("#projectsContainer");

const filterButtons =
    document.querySelectorAll(".filter-btn");


// 3. Function to display project cards

function renderProjects(filter = "All") {

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(project =>
            project.tags.includes(filter)
        );

    projectsContainer.innerHTML = "";

    filteredProjects.forEach((project, index) => {

        const tagsHTML = project.tags.map(tag =>
            `<span class="tag">${tag}</span>`
        ).join("");

        const card = document.createElement("article");

        card.className = "project-card";

        card.innerHTML = `
            <span class="project-number">
                ${String(index + 1).padStart(2, "0")}
            </span>

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <div class="tags">
                ${tagsHTML}
            </div>

            <a href="${project.link}" class="project-link">
                View Project →
            </a>
        `;

        projectsContainer.appendChild(card);
    });
}


// 4. Filter button click events

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        renderProjects(selectedFilter);
    });
});


// 5. Mobile hamburger menu

// 5. Mobile hamburger menu
const menuBtn = document.querySelector("#menuBtn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    document.body.style.overflow = isOpen ? "hidden" : "";
});

// 6. Close menu after clicking a navigation link

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation");
        menuBtn.textContent = "☰";
        document.body.style.overflow = "";
    });
});


// 7. Display all projects when page loads

renderProjects("All");

console.log("Portfolio JavaScript loaded successfully!");
