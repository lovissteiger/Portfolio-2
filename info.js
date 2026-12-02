const infoParams = new URLSearchParams(window.location.search);
const infoView = infoParams.get("view") === "scroll" ? "scroll" : "overview";
const currentViewLink = document.querySelector("[data-info-current]");
const alternateViewLink = document.querySelector("[data-info-alternate]");

if (currentViewLink && alternateViewLink) {
    const isProcess = infoView === "scroll";
    currentViewLink.textContent = isProcess ? "PROCESS" : "WORK";
    currentViewLink.dataset.destination = `index.html?view=${infoView}#work`;
    alternateViewLink.textContent = isProcess ? "WORK" : "PROCESS";
    alternateViewLink.dataset.destination = `index.html?view=${isProcess ? "overview" : "scroll"}#work`;
}
