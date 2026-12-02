const navigableElements = document.querySelectorAll("[data-destination]");

const navigateToDestination = (element) => {
    const destination = element.dataset.destination;
    if (!destination) return;

    if (element.dataset.newTab === "true") {
        window.open(destination, "_blank", "noopener,noreferrer");
        return;
    }

    window.location.assign(destination);
};

navigableElements.forEach((element) => {
    element.addEventListener("click", () => navigateToDestination(element));

    if (element.getAttribute("role") !== "link") return;
    element.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        navigateToDestination(element);
    });
});
