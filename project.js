const params = new URLSearchParams(window.location.search);
const projectId = params.get("id") || "project-01";
const projectNumber = Math.max(1, Number(projectId.replace("project-", "")) || 1);
const day24Images = ["01", "05", "02", "03", "06", "07", "09", "08", "12"]
    .map((image) => `images/24h-${image}.webp`)
    .concat("images/24h-spread-701.webp");
const {
    day24ProcessImages,
    blickwechselProcessImages,
    hkxpProcessImages,
    londonProcessImages,
    masterProcessImages,
    masterProcessVideos,
    masterProcessSequence,
    parisProcessImages,
    honProcessImages,
    schnittundformProcessImages,
    bookImages
} = window.portfolioProcessGalleryData;
const cornerShopImages = [
    "repro-550.webp", "repro-555.webp", "repro-602.webp", "repro-599.webp", "repro-554.webp",
    "repro-603.webp", "repro-581.webp", "repro-609.webp", "repro-601.webp", "london-spread-105-106.webp"
].map((image) => `images/just-around-the-corner/${image}`);
const hkxpImages = [
    "images/hkxp/repro-666.webp",
    "images/hkxp/repro-663.webp",
    "images/hkxp/repro-668.webp",
    "images/hkxp/hkxp-spread-700.webp"
];
const parisAutopsieImages = [
    "repro-545.webp", "repro-546.webp", "repro-617.webp", "repro-624.webp", "repro-626.webp",
    "repro-625.webp", "repro-635.webp", "repro-634.webp"
].map((image) => `images/paris-autopsie/${image}`)
    .concat("images/paris-autopsie/paris-spread-699.webp");
const newspaperImages = ["images/zeitung/repro-562.webp"];
const newspaperSpreads = [
    "images/zeitung/spreads/blickwechsel-01.webp",
    "images/zeitung/spreads/blickwechsel-02.webp",
    "images/zeitung/spreads/blickwechsel-03.webp",
    "images/zeitung/spreads/blickwechsel-04.webp"
];
const masterProjectImages = [
    "images/master/ausstellungsplakat.webp",
    "images/master/hslu-wettbewerb-plakat-im-schaukasten.webp"
];
const honImages = [
    "images/hon/hon-type-specimen.webp",
    "images/hon/font-design-2025-display.webp",
    "images/hon/font-design-2025-glyphs.webp"
];
const schnittundformImages = [
    "images/schnittundform/repro-707.webp",
    "images/schnittundform/repro-711.webp",
    "images/schnittundform/repro-713.webp",
    "images/schnittundform/repro-718.webp",
    "images/schnittundform/repro-720.webp",
    "images/schnittundform/repro-721.webp"
];
const projectCatalog = [
    {
        id: "project-01",
        title: "24 H",
        shortTitle: "24H",
        images: day24Images,
        description: [
            "Fourteen people and 24 hours. Each person was assigned a specific time slot to help tell the story of a full day. They wrote a story about an event taking place during their assigned time and brought it to life through photography. The book presents all the stories and photographs in chronological order. I chose a clear layout that separates each kind of text, including dialogue and narration. To make the stories easy to navigate, each section opens with a poster page showing its title. This gives the layout an organised, clear feel."
        ]
    },
    {
        id: "project-02",
        title: "Just Around the Corner",
        shortTitle: "LONDON",
        images: cornerShopImages,
        description: [
            "Twenty-eight graphic design students, one city: twenty each focused on a single corner shop, while the other eight were asked to visit every corner shop and briefly document what was happening there. Each person experienced London in their own way, through different conversations, sounds and sights. At the heart of the project is an image sequence that runs throughout the book. Arranged chronologically, it traces a long street, bringing every corner shop into view. As they turn the pages, readers are invited to step into the streets of London themselves."
        ]
    },
    {
        id: "project-03",
        title: "Bücher",
        shortTitle: "BOOKS",
        images: bookImages,
        description: [
            "I learned the craft of bookbinding and hand-bound all of these layout books myself. I've also created several other books. Combining digital design with analogue processes is important to me and brings an engaging contrast to my work."
        ]
    },
    {
        id: "project-04",
        title: "HKXP",
        shortTitle: "HKXP",
        images: hkxpImages,
        description: [
            "This brochure is an information booklet in which five students explain the typographic line system through graphics. In my visualisation, lines and columns take centre stage, forming a visible grid for the text. On the central poster page, I visualised the lines using HKXP. On the pages before and after it, the grid is built from the lines and columns described above. The first page uses the grid of a sans-serif typeface, while the last uses that of a serif typeface."
        ]
    },
    {
        id: "project-05",
        title: "Paris Autopsie",
        shortTitle: "PARIS",
        images: parisAutopsieImages,
        description: [
            "Paris is full of crowds, luxury boutiques and traffic, but not every part of the city is clean. In some neighbourhoods, you will not find a single cigarette butt; in others, rubbish bags overflow and waste piles up in the streets. This waste also includes personal belongings that people no longer need. Inspired by Marcel Duchamp’s “Fountain”, my book presents only these discarded objects, repositioned in a new setting to explore whether and how their value changes. The glass on the cover resembles a display case in which the objects are exhibited."
        ]
    },
    {
        id: "project-06",
        title: "Zeitung",
        shortTitle: "BLICKWECHSEL",
        images: newspaperImages,
        spreads: newspaperSpreads,
        media: {
            openingPhotos: [
                {
                    src: "images/zeitung/media/blickwechsel-plakatfoto-schwarz.webp",
                    alt: "Person hält das schwarz-weisse Blickwechsel-Plakat."
                },
                {
                    src: "images/zeitung/media/blickwechsel-plakatfoto-pflanzen.webp",
                    alt: "Person hält das Blickwechsel-Plakat mit Pflanzenmotiv."
                }
            ],
            photo: "images/zeitung/media/blickwechsel-plakat-im-schaukasten.webp",
            poster: "images/zeitung/media/blickwechsel-plakatentwurf.webp",
            video: "images/zeitung/media/blickwechsel-screen-gun.mp4"
        },
        description: [
            "This poster is provocative: it confronts viewers directly with the silhouette of a pistol. Wrapped in plants, the weapon refers to the current state of the world, where many countries are focused on war rather than environmental protection. The gun’s silhouette stands in sharp contrast to the mass of flowers and plants draped over it. The wordplay LIVE EVIL, in which only the E in LIVE is reversed, reinforces the message typographically. The poster is a cry against violence and the destruction of further habitats. It stands up for the environment and calls on others to do the same."
        ]
    },
    {
        id: "project-07",
        title: "Neue Idee 6",
        shortTitle: "MASTER",
        images: masterProjectImages,
        media: {
            videos: [
                { src: "media/master/10-mak26-ausstellung-animation.mp4", type: "video/mp4", poster: "images/master/ausstellungsplakat.webp", width: 1080, height: 1920, alt: "Finale Master-Abschlusskonzert-Animation für die Ausstellung 2027." }
            ]
        },
        description: [
            "This poster was designed as an entry piece for a competition organised by HSLU for its music graduation concert. The slogan “MASTER ABSCHLUSSKONZERTE” is pushed forward like a bass note, then pulled back, echoing the movement of sound. A green bass-inspired form accompanies the scene, shifting and swelling in the rhythm of the music. The objects move like a speaker membrane, adding energy and momentum to the composition. Together, the typography and motion create a dynamic visual identity for the concert."
        ]
    },
    {
        id: "project-08",
        title: "Hon",
        shortTitle: "TYPO",
        images: honImages,
        description: [
            "Inspired by the interior of an old MacBook, I developed an original typeface. I took the laptop apart, recreated each layer in Adobe Illustrator, and began experimenting with its shapes and details. By distorting different objects, I created new forms and used them to design an initial version of the typeface. After many revisions, the final version took shape. At first glance, its connection to a MacBook is not obvious; it only becomes clear when you follow the design process and see where the letterforms came from."
        ]
    },
    {
        id: "project-09",
        title: "Schnitt und Form",
        shortTitle: "SCHNITTUNDFORM",
        images: schnittundformImages,
        galleryImages: schnittundformImages.slice(1).filter((image) => image !== "images/schnittundform/repro-713.webp"),
        description: [
            "Schnittundform was my first commission for a hair salon. The brief included a new logo and typeface, as well as receipts and other business documents. The comb symbol was inspired by a traditional Japanese comb, which I adapted and developed into a new form. The project also included lettering for the entrance door and a window film featuring the logo, creating a cohesive visual identity for the salon."
        ]
    }
];
const fallbackProject = {
    id: `project-${String(projectNumber).padStart(2, "0")}`,
    title: `Projekt ${String(projectNumber).padStart(2, "0")}`,
    shortTitle: `PROJEKT ${String(projectNumber).padStart(2, "0")}`,
    images: ["images/store-spread.webp", "images/pavement-texture.webp"]
};
const currentProject = projectCatalog[projectNumber - 1] || fallbackProject;
const projectImages = currentProject.images;
const projectTitle = currentProject.title;
const gallery = document.querySelector("[data-project-gallery]");
const descriptionTarget = document.querySelector("[data-project-description]");
const workLink = document.querySelector(".project-work-link");
const processLink = document.querySelector(".project-process-link");
const processFlow = document.body.classList.contains("process-flow-page");
const requestedImage = Math.max(0, Number.parseInt(params.get("image") || "0", 10) || 0);
const columnCount = () => window.matchMedia("(max-width: 420px)").matches
    ? 1
    : window.matchMedia("(max-width: 760px)").matches ? 2 : 3;

document.title = processFlow ? "PROCESS — Lovis Steiger" : `${projectTitle} — Lovis Steiger`;

if (workLink) {
    const destination = new URL("index.html", window.location.href);
    destination.searchParams.set("view", processFlow ? "scroll" : "overview");
    if (!processFlow) destination.hash = "work";
    workLink.dataset.destination = destination.href;
}

if (processLink) {
    const destination = new URL("process-flow.html", window.location.href);
    destination.searchParams.set("id", currentProject.id);
    destination.searchParams.set("image", "0");
    processLink.dataset.destination = destination.href;
}

if (!processFlow) {
    const landscapeProjectIds = ["project-01", "project-02", "project-03", "project-04", "project-05"];
    const hasLandscapeGallery = landscapeProjectIds.includes(currentProject.id);
    if (hasLandscapeGallery) gallery?.classList.add("project-gallery--landscape");
    if (currentProject.id === "project-02") gallery?.classList.add("project-gallery--london");
    if (currentProject.id === "project-06") gallery?.classList.add("project-gallery--newspaper");
    if (currentProject.id === "project-07") gallery?.classList.add("project-gallery--master");

    const cover = document.querySelector("[data-project-cover]");
    const hero = cover?.closest(".project-hero");
    if (cover) {
        const revealCover = () => hero?.classList.add("is-ready");
        cover.addEventListener("load", revealCover, { once: true });
        cover.src = projectImages[0];
        cover.alt = `Titelbild zu ${projectTitle}`;
        if (cover.complete && cover.naturalWidth) revealCover();
    }

    const galleryItems = currentProject.spreads || currentProject.galleryImages || projectImages.slice(1);
    const galleryImageCount = galleryItems.length;
    const closeUpFinalProjects = ["project-01", "project-04", "project-05"];

    galleryItems.forEach((item, index) => {
        const step = document.createElement("article");
        step.className = "project-image-step";
        const imageSource = typeof item === "string" ? item : item.src;
        const isCloseUp = imageSource.endsWith("london-spread-105-106.webp")
            || (closeUpFinalProjects.includes(currentProject.id) && index === galleryImageCount - 1);
        if (isCloseUp) step.classList.add("is-close-up");
        if (currentProject.id === "project-05" && index === galleryImageCount - 1) {
            step.classList.add("is-extra-close-up");
        }
        if (currentProject.id === "project-07") step.classList.add("master-feature-media");
        const isSpread = currentProject.id === "project-06";
        if (isSpread) {
            step.classList.add("is-spread", "is-full-width");
        }

        const frame = document.createElement("figure");
        frame.className = "project-image-frame";

        if (isSpread) {
            const image = document.createElement("img");
            image.className = "project-spread-composite";
            image.src = item;
            image.alt = `${projectTitle}, Doppelseite ${index + 1}`;
            image.loading = "lazy";
            frame.append(image);
        } else {
            const image = document.createElement("img");
            image.src = item;
            image.alt = `${projectTitle}, Projektansicht ${index + 2} von ${projectImages.length}`;
            image.loading = index === 0 ? "eager" : "lazy";
            frame.append(image);
        }

        step.append(frame);
        gallery.append(step);
    });

    if (currentProject.media) {
        const appendMediaStep = (content, stepClass = "", galleryRole = "") => {
            const step = document.createElement("article");
            step.className = "project-image-step";
            if (stepClass) step.classList.add(stepClass);
            if (galleryRole) step.dataset.galleryRole = galleryRole;
            const frame = document.createElement("figure");
            frame.className = "project-image-frame";
            frame.append(content);
            step.append(frame);
            gallery.append(step);
        };

        currentProject.media.openingPhotos?.forEach(({ src, alt }) => {
            const image = document.createElement("img");
            image.src = src;
            image.alt = alt;
            image.loading = "lazy";
            appendMediaStep(image, "is-opening-photo");
        });

        if (currentProject.media.poster) {
            const poster = document.createElement("img");
            poster.src = currentProject.media.poster;
            poster.alt = "Plakatentwurf";
            poster.loading = "lazy";
            appendMediaStep(poster, "", "poster");
        }

        if (currentProject.media.videos?.length) {
            const autoplayObserver = "IntersectionObserver" in window
                ? new IntersectionObserver((entries) => {
                    entries.forEach(({ target, isIntersecting }) => {
                        if (isIntersecting) {
                            const source = target.querySelector("source");
                            if (!source.hasAttribute("src")) {
                                source.src = source.dataset.src;
                                target.load();
                            }
                            target.play().catch(() => {});
                        } else target.pause();
                    });
                }, { threshold: 0.35 })
                : null;

            currentProject.media.videos.forEach((clip) => {
                const video = document.createElement("video");
                video.muted = true;
                video.loop = true;
                video.controls = false;
                video.playsInline = true;
                video.preload = "none";
                video.width = clip.width;
                video.height = clip.height;
                video.poster = clip.poster;
                video.setAttribute("muted", "");
                video.setAttribute("playsinline", "");
                video.setAttribute("aria-label", clip.alt);
                const videoSource = document.createElement("source");
                videoSource.dataset.src = clip.src;
                videoSource.type = clip.type;
                video.append(videoSource);
                appendMediaStep(video, currentProject.id === "project-07" ? "master-feature-media" : "");
                if (autoplayObserver) autoplayObserver.observe(video);
                else {
                    videoSource.src = clip.src;
                    video.autoplay = true;
                    video.load();
                    video.play().catch(() => {});
                }
            });
        }

        if (currentProject.media.video) {
            const video = document.createElement("video");
            video.autoplay = true;
            video.controls = true;
            video.muted = true;
            video.playsInline = true;
            video.preload = "auto";
            video.setAttribute("aria-label", "Screen Gun");
            const videoSource = document.createElement("source");
            videoSource.src = currentProject.media.video;
            videoSource.type = "video/mp4";
            video.append(videoSource);
            appendMediaStep(video, "is-centered-video", "movie");
        }

        if (currentProject.media.photo) {
            const photo = document.createElement("img");
            photo.src = currentProject.media.photo;
            photo.alt = "Blickwechsel-Plakat in einem Schaukasten an einer Hausfassade.";
            photo.loading = "lazy";
            appendMediaStep(photo, "", "mockup");
        }
    }

    if (currentProject.id === "project-06") {
        const openingPhotos = [...gallery.querySelectorAll(".project-image-step.is-opening-photo")];
        const spreads = [...gallery.querySelectorAll(".project-image-step.is-spread")];
        const endingMedia = ["poster", "mockup", "movie"]
            .map((role) => gallery.querySelector(`.project-image-step[data-gallery-role="${role}"]`))
            .filter(Boolean);
        gallery.replaceChildren(...openingPhotos, ...spreads, ...endingMedia);
    }

    const gallerySteps = [...gallery.children].filter((child) => child.classList.contains("project-image-step"));
    const gallerySpreads = [];
    for (let index = 0; index < gallerySteps.length;) {
        const firstStep = gallerySteps[index];
        const isStandalone = firstStep.classList.contains("is-full-width")
            || firstStep.classList.contains("master-feature-media");
        const items = [];
        if (isStandalone) {
            items.push(firstStep);
            index += 1;
        } else {
            while (index < gallerySteps.length && items.length < 5) {
                const step = gallerySteps[index];
                if (items.length && (step.classList.contains("is-full-width") || step.classList.contains("master-feature-media"))) break;
                items.push(step);
                index += 1;
                if (step.classList.contains("is-full-width") || step.classList.contains("master-feature-media")) break;
            }
        }

        const spread = document.createElement("div");
        spread.className = "project-gallery-spread";
        spread.dataset.spreadCount = String(items.length);
        items.forEach((step, itemIndex) => {
            if (items.length === 5) {
                step.classList.add(["is-spread-large-left", "is-spread-large-middle", "is-spread-small-top", "is-spread-small-bottom", "is-spread-large-right"][itemIndex]);
            } else if (items.length === 4) {
                step.classList.add(["is-spread-large-left", "is-spread-large-middle", "is-spread-small-top", "is-spread-small-bottom"][itemIndex]);
            } else if (items.length === 3) {
                step.classList.add(["is-spread-large-left", "is-spread-large-middle", "is-spread-large-right"][itemIndex]);
            } else if (items.length === 2) {
                step.classList.add(itemIndex === 0 ? "is-spread-pair-left" : "is-spread-pair-right");
            } else {
                step.classList.add("is-spread-single");
            }
            spread.append(step);
        });
        gallerySpreads.push(spread);
    }
    gallery.replaceChildren(...gallerySpreads);

    const stackedImagePairs = [...gallery.querySelectorAll(".project-gallery-spread")]
        .map((spread) => ({
            top: spread.querySelector(".is-spread-small-top"),
            bottom: spread.querySelector(".is-spread-small-bottom")
        }))
        .filter(({ top, bottom }) => top && bottom);
    const alignStackedImageEdges = () => {
        stackedImagePairs.forEach(({ top, bottom }) => {
            const topMedia = top.querySelector("img, video");
            const bottomMedia = bottom.querySelector("img, video");
            if (!topMedia || !bottomMedia) return;

            const mediaRatio = (media) => {
                const width = media instanceof HTMLVideoElement ? media.videoWidth : media.naturalWidth;
                const height = media instanceof HTMLVideoElement ? media.videoHeight : media.naturalHeight;
                return width && height ? width / height : 0;
            };
            const topRatio = mediaRatio(topMedia);
            const bottomRatio = mediaRatio(bottomMedia);
            if (!topRatio || !bottomRatio) return;

            const imageHeight = Math.min(topMedia.getBoundingClientRect().height, bottomMedia.getBoundingClientRect().height);
            const sharedWidth = Math.min(topRatio, bottomRatio) * imageHeight;
            [top, bottom].forEach((step) => {
                const frame = step.querySelector(".project-image-frame");
                const media = step.querySelector("img, video");
                step.style.width = `${sharedWidth}px`;
                frame.style.width = `${sharedWidth}px`;
                frame.style.height = "100%";
                frame.style.overflow = "hidden";
                media.style.width = "100%";
                media.style.height = "100%";
                media.style.objectFit = "cover";
            });
        });
    };
    gallery.querySelectorAll("img").forEach((image) => image.addEventListener("load", alignStackedImageEdges));
    gallery.querySelectorAll("video").forEach((video) => video.addEventListener("loadedmetadata", alignStackedImageEdges));
    window.requestAnimationFrame(alignStackedImageEdges);
    window.addEventListener("resize", alignStackedImageEdges, { passive: true });

    if (currentProject.description) {
        document.body.classList.add("has-project-description");
        currentProject.description.forEach((paragraph) => {
            const text = document.createElement("p");
            text.lang = "en";
            text.textContent = paragraph;
            descriptionTarget?.append(text);
        });
    }

    const fitProjectDescription = () => {
        if (!descriptionTarget?.children.length) return;
        descriptionTarget.style.removeProperty("flex-basis");
        descriptionTarget.style.removeProperty("width");
        if (getComputedStyle(descriptionTarget).display === "none") return;

        let width = descriptionTarget.getBoundingClientRect().width;
        const widthStep = Math.max(32, window.innerWidth * 0.04);
        const maxWidth = Math.max(width, window.innerWidth * 6);
        while (descriptionTarget.scrollHeight > descriptionTarget.clientHeight + 1 && width < maxWidth) {
            width = Math.min(width + widthStep, maxWidth);
            descriptionTarget.style.flexBasis = `${width}px`;
            descriptionTarget.style.width = `${width}px`;
        }
    };
    let descriptionFitFrame = 0;
    const scheduleDescriptionFit = () => {
        window.cancelAnimationFrame(descriptionFitFrame);
        descriptionFitFrame = window.requestAnimationFrame(fitProjectDescription);
    };
    scheduleDescriptionFit();
    document.fonts?.ready.then(scheduleDescriptionFit);
    window.addEventListener("resize", scheduleDescriptionFit, { passive: true });

    const projectScroller = document.querySelector("body.project-detail-page:not(.process-flow-page) main");
    if (projectScroller) {
        projectScroller.tabIndex = 0;
        projectScroller.addEventListener("wheel", (event) => {
            if (event.target.closest("video, input, textarea, select, [contenteditable='true']")) return;
            if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
            event.preventDefault();
            const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerWidth : 1;
            projectScroller.scrollLeft += event.deltaY * multiplier;
        }, { passive: false });
        projectScroller.addEventListener("keydown", (event) => {
            if (event.target.closest("video, input, textarea, select, [contenteditable='true']")) return;
            if (event.key === "Home" || event.key === "End") {
                event.preventDefault();
                projectScroller.scrollTo({
                    left: event.key === "Home" ? 0 : projectScroller.scrollWidth,
                    behavior: "smooth"
                });
                return;
            }
            const direction = event.key === "ArrowRight" || event.key === "PageDown" ? 1
                : event.key === "ArrowLeft" || event.key === "PageUp" ? -1 : 0;
            if (!direction) return;
            event.preventDefault();
            projectScroller.scrollBy({ left: direction * window.innerWidth * 0.82, behavior: "smooth" });
        });
    }
} else {
    const processList = document.querySelector("[data-process-projects]");
    const selectedProjectIndex = projectCatalog.findIndex((project) => project.id === currentProject.id);
    const processVideoObserver = "IntersectionObserver" in window
        ? new IntersectionObserver((entries) => {
            entries.forEach(({ target, isIntersecting }) => {
                const source = target.querySelector("source");
                if (isIntersecting) {
                    if (!source.hasAttribute("src")) {
                        source.src = source.dataset.src;
                        target.load();
                    }
                    target.play().catch(() => {});
                } else target.pause();
            });
        }, { threshold: 0.3 })
        : null;
    let selectedMedia = null;
    const projectSections = projectCatalog.map((project, index) => {
        const section = document.createElement("section");
        section.className = "process-project";
        section.dataset.projectId = project.id;
        section.setAttribute("aria-label", `${String(index + 1).padStart(2, "0")}: ${project.shortTitle}`);

        const note = document.createElement("a");
        note.className = "process-project-note";
        note.textContent = `${String(index + 1).padStart(2, "0")}  ·  ${project.shortTitle}`;
        const projectDestination = new URL("project.html", window.location.href);
        projectDestination.searchParams.set("id", project.id);
        note.dataset.destination = projectDestination.href;
        note.setAttribute("role", "link");
        note.tabIndex = 0;
        section.append(note);

        const allProcessItems = project.id === "project-01"
            ? day24ProcessImages
            : project.id === "project-02" ? londonProcessImages
                : project.id === "project-04" ? hkxpProcessImages
                    : project.id === "project-06" ? blickwechselProcessImages
                        : project.id === "project-07" ? masterProcessSequence
                            : project.id === "project-05" ? parisProcessImages
                                : project.id === "project-08" ? honProcessImages
                                    : project.id === "project-09" ? schnittundformProcessImages : project.images;
        const processItemIndexes = new Map();
        const processItems = [];
        allProcessItems.forEach((entry) => {
            const source = typeof entry === "string"
                ? entry
                : entry.kind === "video" ? entry.poster || entry.src : entry.src;
            if (!source) return;

            if (!processItemIndexes.has(source)) {
                processItemIndexes.set(source, processItems.length);
                processItems.push(entry);
                return;
            }

            const existingIndex = processItemIndexes.get(source);
            const existingEntry = processItems[existingIndex];
            if (entry.kind === "video" && existingEntry.kind !== "video") {
                processItems[existingIndex] = entry;
            }
        });
        processItems.forEach((entry, imageIndex) => {
            const isVideo = typeof entry === "object" && entry.kind === "video";
            const media = document.createElement(isVideo ? "video" : "img");
            const mediaFrame = document.createElement("figure");
            mediaFrame.className = "process-project-media-frame";
            media.className = "process-project-media";
            const alt = typeof entry === "string"
                ? `${project.title}, Bild ${imageIndex + 1} von ${processItems.length}`
                : `${project.title}, Prozessbild ${imageIndex + 1}: ${entry.alt}`;

            if (isVideo) {
                media.muted = true;
                media.loop = true;
                media.playsInline = true;
                media.preload = "none";
                media.poster = entry.poster;
                if (entry.width) media.width = entry.width;
                if (entry.height) media.height = entry.height;
                media.setAttribute("muted", "");
                media.setAttribute("playsinline", "");
                media.setAttribute("aria-label", alt);
                const source = document.createElement("source");
                source.dataset.src = entry.src;
                source.type = entry.mimeType;
                media.append(source);
                if (processVideoObserver) processVideoObserver.observe(media);
                else {
                    source.src = entry.src;
                    media.controls = true;
                    media.load();
                }
            } else {
                media.src = typeof entry === "string" ? entry : entry.src;
                media.alt = alt;
                media.loading = index < selectedProjectIndex
                    || (index === selectedProjectIndex && imageIndex <= requestedImage)
                    ? "eager"
                    : "lazy";
            }
            media.dataset.imageIndex = String(imageIndex);
            mediaFrame.addEventListener("pointermove", (event) => {
                if (event.pointerType === "touch") return;
                const bounds = mediaFrame.getBoundingClientRect();
                const x = Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100));
                const y = Math.max(0, Math.min(100, (event.clientY - bounds.top) / bounds.height * 100));
                mediaFrame.style.setProperty("--process-hover-x", `${x.toFixed(2)}%`);
                mediaFrame.style.setProperty("--process-hover-y", `${y.toFixed(2)}%`);
            });
            mediaFrame.addEventListener("pointerleave", () => {
                mediaFrame.style.removeProperty("--process-hover-x");
                mediaFrame.style.removeProperty("--process-hover-y");
            });
            mediaFrame.append(media);

            if (index === selectedProjectIndex && imageIndex === Math.min(requestedImage, processItems.length - 1)) {
                media.dataset.selected = "true";
                selectedMedia = mediaFrame;
            }
            section.append(mediaFrame);
        });
        processList.append(section);
        return section;
    });

    const arrangeProcessProjects = () => {
        const columns = columnCount();
        projectSections.forEach((section) => {
            const note = section.querySelector(".process-project-note");
            const images = [...section.querySelectorAll(".process-project-media-frame")];
            note.style.gridRow = "1";

            if (columns === 3) {
                note.style.gridColumn = "1";
                images.forEach((image, index) => {
                    const row = Math.floor(index / 2) + 1;
                    const position = index % 2;
                    const snakeColumns = [[2, 3], [3, 1], [1, 2]];
                    const column = snakeColumns[(row - 1) % snakeColumns.length][position];
                    image.style.gridColumn = String(column);
                    image.style.gridRow = String(row);
                });
                return;
            }

            note.style.gridColumn = "1 / -1";
            images.forEach((image, index) => {
                if (columns === 2) {
                    const row = Math.floor(index / 2) + 2;
                    const position = index % 2;
                    const column = row % 2 === 0 ? position + 1 : 2 - position;
                    image.style.gridColumn = String(column);
                    image.style.gridRow = String(row);
                } else {
                    image.style.gridColumn = "1";
                    image.style.gridRow = String(index + 2);
                }
            });
        });
    };

    arrangeProcessProjects();
    window.addEventListener("resize", arrangeProcessProjects);

    if (selectedMedia) {
        requestAnimationFrame(() => selectedMedia.scrollIntoView({ behavior: "smooth", block: "center" }));
    }

    let scrollZoomFrame = 0;
    const updateProcessFlowZoom = () => {
        scrollZoomFrame = 0;
        const centerY = window.innerHeight / 2;
        const range = window.innerHeight * 1.1;
        document.querySelectorAll(".process-project-media-frame").forEach((frame) => {
            const bounds = frame.getBoundingClientRect();
            const proximity = Math.max(0, 1 - Math.abs(bounds.top + bounds.height / 2 - centerY) / range);
            frame.style.setProperty("--process-scroll-scale", (0.82 + proximity * 0.2).toFixed(3));
            frame.style.setProperty("--process-scroll-opacity", (0.5 + proximity * 0.5).toFixed(3));
        });
    };
    const scheduleProcessFlowZoom = () => {
        if (!scrollZoomFrame) scrollZoomFrame = requestAnimationFrame(updateProcessFlowZoom);
    };
    window.addEventListener("scroll", scheduleProcessFlowZoom, { passive: true });
    window.addEventListener("resize", scheduleProcessFlowZoom);
    scheduleProcessFlowZoom();
}
