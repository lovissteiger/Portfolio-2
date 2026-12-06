

const siteCursor = document.querySelector(".site-cursor");

if (siteCursor) {
    window.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        siteCursor.style.left = `${event.clientX}px`;
        siteCursor.style.top = `${event.clientY}px`;
        siteCursor.classList.remove("is-hidden");
    });

    window.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "touch" && event.button === 0) siteCursor.classList.add("is-pressed");
    });
    window.addEventListener("pointerup", () => siteCursor.classList.remove("is-pressed"));
    window.addEventListener("blur", () => siteCursor.classList.remove("is-pressed"));
    document.documentElement.addEventListener("pointerleave", () => siteCursor.classList.add("is-hidden"));
    document.documentElement.addEventListener("pointerenter", () => siteCursor.classList.remove("is-hidden"));
}

const layoutButtons = document.querySelectorAll("[data-view-choice]");
const infoLink = document.querySelector(".info-link");
const navWorkLink = document.querySelector(".nav-work");
const galleryWindow = document.querySelector(".gallery-window");
const galleryTrack = document.querySelector(".gallery-track");
const galleryArea = document.querySelector(".gallery-area");
const gridProjectTitle = document.querySelector(".grid-project-title");
const processInstruction = document.querySelector(".process-instruction");
const touchPhoneQuery = window.matchMedia("(max-width: 760px) and (hover: none) and (pointer: coarse)");
const gridProjectTitleText = gridProjectTitle?.querySelector("span");
const projectTitles = ["24H", "LONDON", "BOOKS", "HKXP", "PARIS", "BLICKWECHSEL", "MASTER", "TYPO", "SCHNITTUNDFORM"];
const processPreviewImages = {
    "project-01": ["images/24h-process/01-fotografie-skizzen.webp", "images/24h-process/02-uhr-analog.webp", "images/24h-process/03-uhr-1232.webp"],
    "project-02": ["images/london-process/01-field-sketches.webp", "images/london-process/02-portraits-and-studies.webp", "images/london-process/03-first-street-panorama.webp"],
    "project-03": ["images/buecher/repro-566.webp", "images/buecher/repro-567.webp", "images/buecher/repro-670.webp"],
    "project-04": ["images/hkxp/repro-666.webp", "images/hkxp/repro-663.webp", "images/hkxp/repro-668.webp"],
    "project-05": ["images/paris-process/01-autopsie-paris-titel.webp", "images/paris-process/02-abfallobjekte-skizzen.webp", "images/paris-process/03-abfall-im-strassenraum.webp"],
    "project-06": ["images/blickwechsel-process/01-pflanzenform.webp", "images/blickwechsel-process/02-waffen-silhouetten.webp", "images/blickwechsel-process/03-formstudien.webp"],
    "project-07": ["images/master-process/01-komp-3.webp", "images/master-process/02-komp-9.webp", "images/master-process/03-komp-8.webp"],
    "project-08": ["images/hon-process/01-geraet-studie-wiederhergestellt.webp", "images/hon-process/02-tastatur-und-trackpad.webp", "images/hon-process/03-anschluesse-und-seitenansichten.webp"],
    "project-09": ["images/schnittundform-process/01-kammzeichen-formstudien.webp", "images/schnittundform-process/02-linien-und-negativform.webp", "images/schnittundform-process/03-bogenformen.webp"]
};
const originalCards = galleryTrack
    ? [...galleryTrack.querySelectorAll("button.work-image[data-project-id]")]
    : [];
const masterPreviewVideo = galleryTrack?.querySelector('[data-project-id="project-07"] .work-image-preview-video');
let hoveredProjectCard = null;
let gridTitlePositionFrame = 0;
let draggedGallery = null;
let suppressProjectClick = false;
let motionStates = [];
let previousFrame = 0;
let processZoom = 1;
let processZoomTarget = 1;
let processInstructionTimer = 0;
let processColorFlashTimer = 0;
let processPointerX = window.innerWidth / 2;
let processPointerY = window.innerHeight / 2;

const positionProcessInstruction = (x, y) => {
    if (!processInstruction) return;
    const gap = 22;
    const bounds = processInstruction.getBoundingClientRect();
    let left = x + gap;
    const top = Math.min(
        Math.max(8, y - bounds.height / 2),
        Math.max(8, window.innerHeight - bounds.height - 8)
    );
    if (left + bounds.width > window.innerWidth - 10) left = x - bounds.width - gap;
    processInstruction.style.left = `${Math.max(8, left)}px`;
    processInstruction.style.top = `${top}px`;
};

const updateProcessInstruction = (view) => {
    window.clearTimeout(processInstructionTimer);
    if (!processInstruction) return;
    if (touchPhoneQuery.matches) {
        processInstruction.textContent = "Tap a project to explore its process";
        processInstruction.classList.toggle("is-hidden", view !== "scroll");
        processInstruction.setAttribute("aria-hidden", String(view !== "scroll"));
        return;
    }
    processInstruction.textContent = "click anywhere and scroll";
    processInstruction.classList.toggle("is-hidden", view !== "scroll");
    processInstruction.setAttribute("aria-hidden", String(view !== "scroll"));
    if (view === "scroll") {
        positionProcessInstruction(processPointerX, processPointerY);
        processInstructionTimer = window.setTimeout(() => {
            processInstruction.classList.add("is-hidden");
        }, 6000);
    }
};

window.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    processPointerX = event.clientX;
    processPointerY = event.clientY;
    if (document.body.dataset.view === "scroll" && !processInstruction?.classList.contains("is-hidden")) {
        positionProcessInstruction(processPointerX, processPointerY);
    }
});

const projectIndexFor = (card) => Math.max(0, Number(card.dataset.projectId?.replace("project-", "")) - 1);

if (galleryTrack && originalCards.length) {
    originalCards.forEach((card) => {
        const image = card.querySelector("img");
        card.dataset.projectImageIndex = "0";
        if (image) {
            card.dataset.coverImageSrc = image.getAttribute("src") || "";
            card.dataset.coverImageAlt = image.alt;
        }
    });

    // Add two process images per project for the floating process view.
    for (let repeat = 0; repeat < 2; repeat += 1) {
        originalCards.forEach((card) => {
            const copy = card.cloneNode(true);
            copy.classList.add("loop-copy");
            copy.dataset.projectImageIndex = String(repeat + 1);
            copy.querySelector(".work-image-preview-video")?.remove();
            const image = copy.querySelector("img");
            const processImage = processPreviewImages[copy.dataset.projectId]?.[repeat + 1];
            if (image && processImage) image.src = processImage;
            galleryTrack.append(copy);
        });
    }
}

const setProcessPreviewImages = (view) => {
    if (!galleryTrack) return;
    galleryTrack.querySelectorAll("button.work-image").forEach((card) => {
        const image = card.querySelector("img");
        if (!image) return;
        if (view === "scroll") {
            const previewImages = processPreviewImages[card.dataset.projectId];
            const processImage = previewImages?.[Number(card.dataset.projectImageIndex)] || previewImages?.[0];
            if (processImage) {
                image.src = processImage;
                image.alt = "";
            }
        } else if (!card.classList.contains("loop-copy")) {
            image.src = card.dataset.coverImageSrc || image.src;
            image.alt = card.dataset.coverImageAlt || "";
        }
    });
};

const setMasterPreviewPlayback = (view = document.body.dataset.view) => {
    if (!masterPreviewVideo) return;
    if (view === "overview" && !document.hidden) {
        masterPreviewVideo.play().catch(() => {});
    } else {
        masterPreviewVideo.pause();
    }
};

const resetScrollMotion = () => {
    if (!galleryTrack || document.body.dataset.view !== "scroll") return;
    const cards = [...galleryTrack.querySelectorAll(".work-image")];
    if (touchPhoneQuery.matches) {
        cards.forEach((card) => {
            card.style.removeProperty("translate");
            card.style.removeProperty("scale");
            card.style.removeProperty("left");
            card.style.removeProperty("top");
        });
        motionStates = [];
        previousFrame = 0;
        processZoom = 1;
        processZoomTarget = 1;
        return;
    }
    const occupied = [];
    motionStates = cards.map((card, index) => {
        card.style.removeProperty("translate");
        card.style.removeProperty("scale");
        card.style.removeProperty("left");
        card.style.removeProperty("top");

        const width = card.offsetWidth;
        const height = card.offsetHeight;
        const gap = Math.max(5, Math.min(16, width * .16));
        let left = 8;
        let top = 8;
        let leastOverlap = Infinity;
        for (let attempt = 0; attempt < 120; attempt += 1) {
            const candidateLeft = 8 + Math.random() * Math.max(0, window.innerWidth - width - 16);
            const candidateTop = 8 + Math.random() * Math.max(0, window.innerHeight - height - 16);
            let overlap = 0;
            for (const other of occupied) {
                const overlapX = Math.max(0, (width + other.width) / 2 + gap - Math.abs(candidateLeft + width / 2 - other.centerX));
                const overlapY = Math.max(0, (height + other.height) / 2 + gap - Math.abs(candidateTop + height / 2 - other.centerY));
                overlap += overlapX * overlapY;
            }
            if (overlap < leastOverlap) {
                leastOverlap = overlap;
                left = candidateLeft;
                top = candidateTop;
            }
            if (overlap === 0) break;
        }
        occupied.push({ centerX: left + width / 2, centerY: top + height / 2, width, height });
        card.style.left = `${left}px`;
        card.style.top = `${top}px`;
        const speed = 18 + Math.random() * 28;
        const vx = (Math.random() < .5 ? -1 : 1) * speed;
        const vy = (Math.random() < .5 ? -1 : 1) * speed;
        return {
            card,
            x: 0,
            y: 0,
            vx,
            vy,
            driftVx: vx,
            driftVy: vy,
            scattering: false,
            hoverScale: 1,
            phase: index * .73 + Math.random() * 2
        };
    });
    previousFrame = 0;
};

const clearScrollMotion = () => {
    motionStates.forEach(({ card }) => {
        card.style.removeProperty("translate");
        card.style.removeProperty("scale");
        card.style.removeProperty("left");
        card.style.removeProperty("top");
    });
    motionStates = [];
    previousFrame = 0;
    processZoom = 1;
    processZoomTarget = 1;
};

const animateFloatingCards = (now) => {
    if (document.body.dataset.view === "scroll" && galleryTrack && !touchPhoneQuery.matches) {
        if (!motionStates.length) resetScrollMotion();
        const deltaTime = previousFrame ? Math.min((now - previousFrame) / 1000, .045) : 0;
        processZoom += (processZoomTarget - processZoom) * Math.min(1, deltaTime * 4.2);
        const viewportCenterX = window.innerWidth / 2;
        const viewportCenterY = window.innerHeight / 2;
        motionStates.forEach((state) => {
            const width = state.card.offsetWidth;
            const height = state.card.offsetHeight;
            state.x += state.vx * deltaTime;
            state.y += state.vy * deltaTime;

            if (state.scattering) {
                const drag = Math.pow(.12, deltaTime);
                state.vx *= drag;
                state.vy *= drag;
                if (Math.hypot(state.vx, state.vy) < 22) {
                    state.scattering = false;
                    state.vx = state.driftVx;
                    state.vy = state.driftVy;
                }
            }

            let centerX = viewportCenterX + (state.card.offsetLeft + width / 2 + state.x - viewportCenterX) * processZoom;
            let centerY = viewportCenterY + (state.card.offsetTop + height / 2 + state.y - viewportCenterY) * processZoom;
            const hoverTarget = state.card.matches(":hover") ? 1.2 : 1;
            state.hoverScale += (hoverTarget - state.hoverScale) * Math.min(1, deltaTime * 8);
            const scale = (.88 + .2 * (.5 + .5 * Math.sin(now / 1850 + state.phase))) * processZoom * state.hoverScale;
            if (centerX - width * scale / 2 < 0) {
                const correction = width * scale / 2 - centerX;
                state.x += correction / processZoom;
                centerX += correction;
                state.vx = Math.abs(state.vx);
            } else if (centerX + width * scale / 2 > window.innerWidth) {
                const correction = window.innerWidth - width * scale / 2 - centerX;
                state.x += correction / processZoom;
                centerX += correction;
                state.vx = -Math.abs(state.vx);
            }
            if (centerY - height * scale / 2 < 0) {
                const correction = height * scale / 2 - centerY;
                state.y += correction / processZoom;
                centerY += correction;
                state.vy = Math.abs(state.vy);
            } else if (centerY + height * scale / 2 > window.innerHeight) {
                const correction = window.innerHeight - height * scale / 2 - centerY;
                state.y += correction / processZoom;
                centerY += correction;
                state.vy = -Math.abs(state.vy);
            }

            state.card.style.translate = `${centerX - (state.card.offsetLeft + width / 2)}px ${centerY - (state.card.offsetTop + height / 2)}px`;
            state.card.style.scale = scale.toFixed(3);
        });
        previousFrame = now;
    } else {
        if (touchPhoneQuery.matches && motionStates.length) clearScrollMotion();
        previousFrame = 0;
    }
    window.requestAnimationFrame(animateFloatingCards);
};
window.requestAnimationFrame(animateFloatingCards);

galleryWindow?.addEventListener("pointerdown", (event) => {
    if (document.body.dataset.view !== "scroll" || event.button !== 0) return;
    const card = event.target instanceof Element ? event.target.closest("button.work-image") : null;
    if (card || !motionStates.length) return;

    document.body.classList.add("process-color-flash");
    window.clearTimeout(processColorFlashTimer);
    processColorFlashTimer = window.setTimeout(() => {
        document.body.classList.remove("process-color-flash");
    }, 1500);

    motionStates.forEach((state) => {
        const centerX = window.innerWidth / 2
            + (state.card.offsetLeft + state.card.offsetWidth / 2 + state.x - window.innerWidth / 2) * processZoom;
        const centerY = window.innerHeight / 2
            + (state.card.offsetTop + state.card.offsetHeight / 2 + state.y - window.innerHeight / 2) * processZoom;
        const deltaX = centerX - event.clientX;
        const deltaY = centerY - event.clientY;
        const distance = Math.max(40, Math.hypot(deltaX, deltaY));
        const impulse = 420 + Math.random() * 340;
        state.vx += (deltaX / distance) * impulse;
        state.vy += (deltaY / distance) * impulse;
        state.scattering = true;
    });
});

galleryWindow?.addEventListener("wheel", (event) => {
    if (document.body.dataset.view !== "scroll" || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    const factor = event.deltaY > 0 ? .86 : 1.16;
    processZoomTarget = Math.max(.42, Math.min(2.1, processZoomTarget * factor));
}, { passive: false });

const syncInfoLink = () => {
    if (!infoLink) return;
    const destination = new URL("info.html", window.location.href);
    destination.searchParams.set("view", document.body.dataset.view);
    infoLink.dataset.destination = destination.href;
};

const syncWorkLink = () => {
    if (!navWorkLink) return;
    navWorkLink.dataset.destination = document.body.dataset.view === "scroll"
        ? "index.html?view=overview#work"
        : "#work";
};

const updateGridProjectTitlePosition = () => {
    if (!hoveredProjectCard || !gridProjectTitle || !galleryArea || !galleryWindow) return;
    const cardBounds = hoveredProjectCard.getBoundingClientRect();
    const areaBounds = galleryArea.getBoundingClientRect();
    const galleryBounds = galleryWindow.getBoundingClientRect();
    gridProjectTitle.style.left = `${cardBounds.left + cardBounds.width / 2 - areaBounds.left}px`;
    gridProjectTitle.style.top = `${galleryBounds.bottom - areaBounds.top + 4}px`;
};

const followGridProjectTitlePosition = () => {
    gridTitlePositionFrame = 0;
    if (!hoveredProjectCard) return;
    updateGridProjectTitlePosition();
    gridTitlePositionFrame = window.requestAnimationFrame(followGridProjectTitlePosition);
};

const hideGridProjectTitle = () => {
    hoveredProjectCard = null;
    if (gridTitlePositionFrame) {
        window.cancelAnimationFrame(gridTitlePositionFrame);
        gridTitlePositionFrame = 0;
    }
    gridProjectTitle?.classList.remove("is-visible");
    gridProjectTitle?.setAttribute("aria-hidden", "true");
};

galleryTrack?.addEventListener("pointerover", (event) => {
    if (document.body.dataset.view !== "overview" || event.pointerType === "touch") return;
    const card = event.target instanceof Element ? event.target.closest("button.work-image[data-project-id]") : null;
    const previousCard = event.relatedTarget instanceof Element
        ? event.relatedTarget.closest("button.work-image[data-project-id]")
        : null;
    if (!card || previousCard === card || card.classList.contains("loop-copy")) return;

    hoveredProjectCard = card;
    gridProjectTitleText.textContent = projectTitles[projectIndexFor(card)] || "";
    gridProjectTitle.classList.add("is-visible");
    gridProjectTitle.setAttribute("aria-hidden", "false");
    updateGridProjectTitlePosition();
    if (!gridTitlePositionFrame) {
        gridTitlePositionFrame = window.requestAnimationFrame(followGridProjectTitlePosition);
    }
});

galleryTrack?.addEventListener("pointerout", (event) => {
    const card = event.target instanceof Element ? event.target.closest("button.work-image[data-project-id]") : null;
    const nextCard = event.relatedTarget instanceof Element
        ? event.relatedTarget.closest("button.work-image[data-project-id]")
        : null;
    if (card && nextCard !== card) hideGridProjectTitle();
});

const resetOverviewTransform = () => {
    if (!galleryTrack) return;
    galleryTrack.classList.remove("is-pointer-dragging", "is-pointer-returning");
    galleryTrack.style.removeProperty("--grid-drag-rotate-x");
    galleryTrack.style.removeProperty("--grid-drag-rotate-y");
    galleryTrack.style.removeProperty("--grid-drag-rotate-z");
    galleryTrack.style.removeProperty("--grid-perspective");
};

const setView = (view) => {
    hideGridProjectTitle();
    draggedGallery = null;
    resetOverviewTransform();
    document.body.dataset.view = view;
    setProcessPreviewImages(view);
    setMasterPreviewPlayback(view);
    updateProcessInstruction(view);
    layoutButtons.forEach((button) => {
        const isSelected = button.dataset.viewChoice === view;
        button.classList.toggle("is-active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });
    syncInfoLink();
    syncWorkLink();
    if (view === "scroll") window.requestAnimationFrame(resetScrollMotion);
    else clearScrollMotion();
    window.scrollTo({ top: 0, behavior: "smooth" });
};

galleryArea?.addEventListener("pointerdown", (event) => {
    if (document.body.dataset.view !== "overview" || event.pointerType === "touch" || event.button !== 0) return;
    const bounds = galleryWindow.getBoundingClientRect();
    const marginX = window.innerWidth * .12;
    const marginY = window.innerHeight * .1;
    if (event.clientX < bounds.left - marginX || event.clientX > bounds.right + marginX
        || event.clientY < bounds.top - marginY || event.clientY > bounds.bottom + marginY) return;

    const card = event.target instanceof Element ? event.target.closest("button.work-image[data-project-id]") : null;
    const captureTarget = card || galleryArea;
    const restingPerspective = parseFloat(getComputedStyle(galleryTrack).getPropertyValue("--grid-perspective")) || 900;
    draggedGallery = { captureTarget, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, restingPerspective, moved: false };
    galleryTrack.classList.remove("is-pointer-returning");
    captureTarget.setPointerCapture(event.pointerId);
});

galleryArea?.addEventListener("pointermove", (event) => {
    if (!draggedGallery || event.pointerId !== draggedGallery.pointerId) return;
    const deltaX = event.clientX - draggedGallery.startX;
    const deltaY = event.clientY - draggedGallery.startY;
    if (Math.abs(deltaX) + Math.abs(deltaY) > 4) draggedGallery.moved = true;
    if (!draggedGallery.moved) return;

    galleryTrack.classList.add("is-pointer-dragging");
    const rotateY = Math.max(-24, Math.min(24, deltaX * .14));
    const rotateX = Math.max(-22, Math.min(22, -deltaY * .13));
    const rotateZ = Math.max(-12, Math.min(12, deltaX * .07));
    const perspective = Math.max(draggedGallery.restingPerspective * .7, draggedGallery.restingPerspective - Math.hypot(deltaX, deltaY) * .4);
    galleryTrack.style.setProperty("--grid-drag-rotate-x", `${rotateX}deg`);
    galleryTrack.style.setProperty("--grid-drag-rotate-y", `${rotateY}deg`);
    galleryTrack.style.setProperty("--grid-drag-rotate-z", `${rotateZ}deg`);
    galleryTrack.style.setProperty("--grid-perspective", `${perspective}px`);
});

const finishGalleryDrag = (event) => {
    if (!draggedGallery || event.pointerId !== draggedGallery.pointerId) return;
    const { moved } = draggedGallery;
    draggedGallery = null;
    if (!moved) return;

    galleryTrack.classList.remove("is-pointer-dragging");
    galleryTrack.classList.add("is-pointer-returning");
    galleryTrack.style.setProperty("--grid-drag-rotate-x", "0deg");
    galleryTrack.style.setProperty("--grid-drag-rotate-y", "0deg");
    galleryTrack.style.setProperty("--grid-drag-rotate-z", "0deg");
    galleryTrack.style.removeProperty("--grid-perspective");
    window.setTimeout(resetOverviewTransform, 1100);
    suppressProjectClick = true;
    window.setTimeout(() => { suppressProjectClick = false; }, 350);
};

galleryArea?.addEventListener("pointerup", finishGalleryDrag);
galleryArea?.addEventListener("pointercancel", finishGalleryDrag);

galleryTrack?.addEventListener("click", (event) => {
    const projectButton = event.target instanceof Element
        ? event.target.closest("button.work-image[data-project-id]")
        : null;
    if (!projectButton) return;
    if (suppressProjectClick) {
        event.preventDefault();
        return;
    }
    const isProcessView = document.body.dataset.view === "scroll";
    const projectUrl = new URL(isProcessView ? "process-flow.html" : "project.html", window.location.href);
    projectUrl.searchParams.set("id", projectButton.dataset.projectId);
    if (isProcessView) {
        projectUrl.searchParams.set("image", projectButton.dataset.projectImageIndex || "0");
    }
    window.location.assign(projectUrl.href);
});

layoutButtons.forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.viewChoice));
});

const requestedView = new URLSearchParams(window.location.search).get("view");
if (requestedView === "overview" || requestedView === "scroll") {
    document.body.dataset.view = requestedView;
    setProcessPreviewImages(requestedView);
    layoutButtons.forEach((button) => {
        const isSelected = button.dataset.viewChoice === requestedView;
        button.classList.toggle("is-active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });
}
setMasterPreviewPlayback();
document.addEventListener("visibilitychange", () => setMasterPreviewPlayback());
updateProcessInstruction(document.body.dataset.view);

window.addEventListener("resize", () => {
    updateGridProjectTitlePosition();
    if (touchPhoneQuery.matches || processInstruction?.textContent !== "click anywhere and scroll") {
        updateProcessInstruction(document.body.dataset.view);
    }
    if (document.body.dataset.view === "scroll") window.requestAnimationFrame(resetScrollMotion);
});

syncInfoLink();
syncWorkLink();


