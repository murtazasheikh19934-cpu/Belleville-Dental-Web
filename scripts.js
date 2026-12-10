
// ==============================
// VISITOR COUNTER
// ==============================

const visitorElement = document.getElementById("visitorCount");

if (visitorElement) {
    let totalVisits = localStorage.getItem("bellevilleVisits");

    if (totalVisits === null) {
        totalVisits = 1;
    } else {
        totalVisits = Number(totalVisits) + 1;
    }

    localStorage.setItem("bellevilleVisits", totalVisits);
    visitorElement.textContent = totalVisits;
}


// ==============================
// LOAD NAVBAR
// ==============================

fetch("navbar.html")
    .then(response => response.text())
    .then(info => {

        const navbarContainer = document.getElementById("navbar");

        if (!navbarContainer) return;

        navbarContainer.innerHTML = info;


        // ACTIVE NAVBAR LINK

        let currentPage = window.location.pathname.split("/").pop();

        if (currentPage === "") {
            currentPage = "index.html";
        }

        const navLinks = document.querySelectorAll(".nav-links a");

        navLinks.forEach(link => {

            const linkPage = link.getAttribute("href").split("/").pop();

            if (linkPage === currentPage) {
                link.classList.add("active");
            }

        });


        // ==============================
        // HAMBURGER MENU
        // ==============================

        const menuToggle = document.getElementById("menuToggle");
        const navMenu = document.getElementById("navLinks");

        if (menuToggle && navMenu) {

            menuToggle.addEventListener("click", function () {

                navMenu.classList.toggle("show");

                menuToggle.classList.toggle("open");

                const isOpen = navMenu.classList.contains("show");

                menuToggle.setAttribute("aria-expanded", isOpen);

            });


            // CLOSE MENU AFTER CLICKING LINK

            navMenu.querySelectorAll("a").forEach(link => {

                link.addEventListener("click", function () {

                    navMenu.classList.remove("show");

                    menuToggle.classList.remove("open");

                    menuToggle.setAttribute("aria-expanded", "false");

                });

            });

        }

    })

    .catch(error => {
        console.log("Navbar Error:", error);
    });


// ==============================
// LOAD FOOTER
// ==============================

fetch("footer.html")
    .then(response => response.text())
    .then(data => {

        const footerContainer = document.getElementById("footer");

        if (footerContainer) {
            footerContainer.innerHTML = data;
        }

    })
    .catch(error => {
        console.log("Footer Error:", error);
    });
