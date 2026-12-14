
/*
Name: Rahaima Khan
Date: December 13, 2026
Course: Code I
Project: Final Course Portfolio

Description:
JavaScript for navigating between the
Home, About, and Projects sections.
*/

const buttons = document.querySelectorAll("nav button");
const pages = document.querySelectorAll(".page");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const targetPage = button.dataset.page;

        // Update active button
        buttons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        // Show the selected page
        pages.forEach(page => {
            page.classList.toggle("active", page.id === targetPage);
        });
    });
});

// Interactive homepage shapes

const shapes = document.querySelectorAll(".shape");

const colors = [
    "#8a2846",
    "#b9375e",
    "#ff7aa2",
    "#e8a8ff",
    "#ffd65a",
    "#a8d8ff",
    "#c4e86b"
];

shapes.forEach(shape => {
    shape.addEventListener("click", () => {
        let randomColor = Math.floor(Math.random() * colors.length);

        shape.style.backgroundColor = colors[randomColor];
    });
});

// Explore projects button

const exploreBtn = document.getElementById("explore-btn");

exploreBtn.addEventListener("click", () => {
    document.querySelector('[data-page="examples"]').click();
    window.scrollTo(0, 0);
});
