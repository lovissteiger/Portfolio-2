(() => {
    const gallery = document.querySelector(".sketch-gallery");
    const reel = gallery?.querySelector("[data-sketch-reel]");
    const reelImage = reel?.querySelector("img");
    const gallerySketchSources = [...(gallery?.querySelectorAll(".project-image-step img") || [])]
        .map((image) => image.currentSrc || image.src);
    const newlyAddedSketchNames = new Set([
        "DSC04363scasftvk.jpg",
        "DSC04402scasftvk.jpg",
        "DSC04411scasftvk.jpg",
        "DSC04414scasftvk.jpg",
        "DSC04417scasftvk.jpg"
    ]);
    const isNewSketch = (source) => newlyAddedSketchNames.has(source.split("/").pop());
    const sketchSources = [
        ...gallerySketchSources.filter((source) => !isNewSketch(source)),
        ...gallerySketchSources.filter(isNewSketch)
    ];
    if (!gallery || !reel || !reelImage || !sketchSources.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
        reelImage.src = sketchSources[0];
        reel.classList.add("is-visible");
        return;
    }

    const flashDuration = 500;
    const scrollSpeed = 92;
    const preloadCache = new Map();
    let playbackIndex = 0;
    let scrollAfterCycle = true;
    let idleTimer = 0;
    let autoFrame = 0;
    let autoMode = "";
    let autoScrolling = false;
    let userPaused = false;
    let previousFrameTime = 0;
    let lastProgrammaticScrollAt = 0;

    const getReelTop = () => Math.max(0, window.scrollY + reel.getBoundingClientRect().top);

    const preload = (source) => {
        if (!preloadCache.has(source)) {
            const promise = new Promise((resolve) => {
                const image = new Image();
                let settled = false;
                const finish = (loaded) => {
                    if (settled) return;
                    settled = true;
                    resolve(loaded);
                };
                image.onload = () => finish(true);
                image.onerror = () => finish(false);
                image.src = source;
                if (image.complete) finish(image.naturalWidth > 0);
            });
            preloadCache.set(source, promise);
        }
        return preloadCache.get(source);
    };

    const stopAutoScroll = () => {
        if (autoFrame) window.cancelAnimationFrame(autoFrame);
        autoFrame = 0;
        autoScrolling = false;
        autoMode = "";
        document.documentElement.classList.remove("is-sketch-autoscrolling");
    };

    const startAutoScroll = (mode) => {
        if (userPaused) return;
        stopAutoScroll();
        autoMode = mode;
        autoScrolling = true;
        previousFrameTime = 0;
        document.documentElement.classList.add("is-sketch-autoscrolling");

        const tick = (time) => {
            if (!autoScrolling) return;
            if (!previousFrameTime) previousFrameTime = time;
            const elapsed = Math.min(60, time - previousFrameTime);
            previousFrameTime = time;

            const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
            const target = autoMode === "down" ? maxScroll : getReelTop();
            const remaining = target - window.scrollY;

            if (Math.abs(remaining) <= 1) {
                if (autoMode === "down") {
                    autoMode = "back";
                    previousFrameTime = time;
                    autoFrame = window.requestAnimationFrame(tick);
                    return;
                }
                stopAutoScroll();
                scrollAfterCycle = true;
                return;
            }

            const distance = Math.sign(remaining) * Math.min(Math.abs(remaining), scrollSpeed * elapsed / 1000);
            window.scrollTo(0, window.scrollY + distance);
            lastProgrammaticScrollAt = performance.now();
            autoFrame = window.requestAnimationFrame(tick);
        };

        autoFrame = window.requestAnimationFrame(tick);
    };

    const startPlayback = () => {
        Promise.all(sketchSources.map(preload)).then(() => {
            const showNext = () => {
                const source = sketchSources[playbackIndex];
                reelImage.src = source;
                reel.classList.add("is-visible");
                playbackIndex = (playbackIndex + 1) % sketchSources.length;
                window.setTimeout(() => {
                    if (playbackIndex === 0) {
                        if (scrollAfterCycle && !userPaused) {
                            scrollAfterCycle = false;
                            startAutoScroll("down");
                        }
                    }
                    showNext();
                }, flashDuration);
            };
            showNext();
        });
    };

    const resumeAfterIdle = () => {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        startAutoScroll(window.scrollY >= maxScroll - 2 ? "back" : "down");
    };

    const pauseForUser = () => {
        stopAutoScroll();
        userPaused = true;
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => {
            userPaused = false;
            resumeAfterIdle();
        }, 5000);
    };

    window.addEventListener("wheel", pauseForUser, { passive: true });
    window.addEventListener("touchmove", pauseForUser, { passive: true });
    window.addEventListener("keydown", (event) => {
        if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
            pauseForUser();
        }
    });
    window.addEventListener("scroll", () => {
        if (autoScrolling || performance.now() - lastProgrammaticScrollAt < 180) return;
        pauseForUser();
    }, { passive: true });

    const startWhenReady = () => {
        if (document.documentElement.classList.contains("site-loading")) {
            const loadingObserver = new MutationObserver(() => {
                if (document.documentElement.classList.contains("site-loading")) return;
                loadingObserver.disconnect();
                startPlayback();
            });
            loadingObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
        } else {
            startPlayback();
        }
    };

    startWhenReady();
})();
