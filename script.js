document.addEventListener("DOMContentLoaded", function () {
    const cover = document.getElementById("cover");
    const intro = document.getElementById("intro");
    const principles = document.getElementById("principles");
    const sections = document.querySelectorAll(".page-container");
    const navLinks = document.querySelectorAll(".sidebar a, #mobileMenu a");
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");

    // Initially show cover, intro, and principles
    sections.forEach(sec => {
        if (sec !== cover && sec !== intro && sec !== principles) {
            sec.style.display = "none";
        } else {
            sec.style.display = "block";
        }
    });

    // Function to show a single section
    function showSection(id) {
        sections.forEach(sec => {
            sec.style.display = (sec.id === id) ? "block" : "none";
        });
    }

    // Function to show Intro + Cover + Principles
    function showIntroSections() {
        sections.forEach(sec => {
            if (sec === cover || sec === intro || sec === principles) {
                sec.style.display = "block";
            } else {
                sec.style.display = "none";
            }
        });
    }

    // Add click listeners to all nav links
    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);

            if (targetId === "intro") {
                showIntroSections(); // special case
            } else {
                cover.style.display = "none"; // hide cover for all others
                showSection(targetId);
            }

            // Close mobile menu if open
            if (!mobileMenu.classList.contains("hidden")) {
                mobileMenu.classList.add("hidden");
                mobileMenu.classList.remove("block");
            }
        });
    });

    // Mobile menu toggle
    menuToggle.addEventListener("click", function () {
        if (mobileMenu.classList.contains("hidden")) {
            mobileMenu.classList.remove("hidden");
            mobileMenu.classList.add("block");
        } else {
            mobileMenu.classList.remove("block");
            mobileMenu.classList.add("hidden");
        }
    });
});