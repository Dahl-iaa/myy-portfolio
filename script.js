
// ===== THEME TOGGLE =====

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    // Check which theme is currently active
    const isLight = document.body.classList.contains("light-theme");

    // Update button text
    themeButton.textContent = isLight ? "Dark mode" : "Light mode";
});


// ===== PROJECT FILTERS =====

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Get the selected category
        const selectedFilter = button.dataset.filter;

        // Show or hide projects
        projectCards.forEach(card => {

            if (
                selectedFilter === "all" ||
                card.dataset.category === selectedFilter
            ) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }

        });

        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});
