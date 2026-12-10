// Mobile menu toggle
const toggle = document.querySelector(".hud__toggle");
const menu = document.getElementById("hud-menu");

function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
}

toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

// Close the menu after picking a link or pressing Escape
menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
});

// The current page's nav link is marked in the HTML with aria-current="page",
// so it works even without JavaScript.

// "On this page" menu: highlight the section currently in the middle of the screen
const subnavLinks = [...document.querySelectorAll(".subnav a")];
if (subnavLinks.length && "IntersectionObserver" in window) {
    const byId = new Map(subnavLinks.map((link) => [link.getAttribute("href").slice(1), link]));
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            subnavLinks.forEach((link) => link.classList.remove("is-current"));
            const link = byId.get(entry.target.id);
            if (link) {
                link.classList.add("is-current");
                // Keep the highlighted chip visible when the bar scrolls sideways on phones
                link.scrollIntoView({ block: "nearest", inline: "nearest" });
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    byId.forEach((_, id) => {
        const section = document.getElementById(id);
        if (section) sectionObserver.observe(section);
    });
}
