
/* =========================
   DISCOGRAPHY FILTER
========================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const releaseCards = document.querySelectorAll(".release-card");
const emptyMessage = document.getElementById("emptyMessage");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active state from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate selected button
        button.classList.add("active");

        const filter = button.dataset.filter;
        let visibleCount = 0;

        releaseCards.forEach(card => {

            const category = card.dataset.category;
            const isMajor = card.dataset.major === "true";

            let shouldShow = false;

            if (filter === "major") {
                shouldShow = isMajor;
            } else {
                shouldShow = category.split(" ").includes(filter);
            }

            card.style.display = shouldShow ? "block" : "none";

            if (shouldShow) {
                visibleCount++;
            }

        });

        // Show message if no results
        emptyMessage.style.display =
            visibleCount === 0 ? "block" : "none";

    });

});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "âœ•" : "â˜°";

});


// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "â˜°";

    });

});
