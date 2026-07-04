/* ==========================================
   Mobile Navigation Menu
========================================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});


/* ==========================================
   Close Mobile Menu When Clicking a Link
========================================== */

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});


/* ==========================================
   Display Projects
========================================== */

const projectContainer = document.getElementById("project-container");

projects.forEach(project => {

    projectContainer.innerHTML += `

        <div class="project-card">

            <img src="${project.image}" alt="${project.title}">

            <div class="project-content">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <a href="${project.link}" target="_blank">
                    View
                </a>

            </div>

        </div>

    `;

});


/* ==========================================
   Display Hobbies
========================================== */

const hobbyContainer = document.getElementById("hobby-container");

hobbies.forEach(hobby => {

    hobbyContainer.innerHTML += `

        <div class="hobby-card">

            <h1>${hobby.icon}</h1>

            <h3>${hobby.name}</h3>

            <p>${hobby.description}</p>

        </div>

    `;

});


/* ==========================================
   Active Navigation Link
========================================== */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


/* ==========================================
   Back To Top Button
========================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});


topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


/* ==========================================
   Button Hover Effect
========================================== */

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

});