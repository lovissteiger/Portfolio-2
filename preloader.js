(() => {
    const page = document.documentElement;
    if (!page.classList.contains("site-loading")) return;

    const loader = document.querySelector("[data-site-preloader]");
    const circle = loader?.querySelector(".site-preloader__circle");

    const finishLoadingScreen = () => {
        window.clearTimeout(window.__siteLoaderFallback);
        try { sessionStorage.setItem("lovis-portfolio-loader-shown", "true"); } catch {}
        page.classList.remove("site-loading");
    };

    if (!loader || !circle) {
        finishLoadingScreen();
        return;
    }

    const updateProgress = (progress) => {
        const value = Math.max(0, Math.min(100, Math.round(progress)));
        loader.setAttribute("aria-valuenow", String(value));
        circle.style.setProperty("--loader-angle", `${value * 3.6}deg`);
    };

    const waitForImage = (image) => new Promise((resolve) => {
        let settled = false;
        const finish = async () => {
            if (settled) return;
            settled = true;
            image.removeEventListener("load", finish);
            image.removeEventListener("error", finish);
            if (image.naturalWidth > 0 && typeof image.decode === "function") {
                try { await image.decode(); } catch {}
            }
            resolve();
        };

        if (image.loading === "lazy") image.loading = "eager";
        image.addEventListener("load", finish, { once: true });
        image.addEventListener("error", finish, { once: true });
        if (image.complete) finish();
    });

    const loadPageAssets = async () => {
        const groups = new Map();
        document.querySelectorAll("img").forEach((image) => {
            if (image.loading === "lazy") image.loading = "eager";
            const url = image.currentSrc || image.src;
            if (!url || url.startsWith("data:")) return;
            if (!groups.has(url)) groups.set(url, []);
            groups.get(url).push(image);
        });

        document.querySelectorAll("video[poster]").forEach((video) => {
            const url = video.poster;
            if (!url || groups.has(url)) return;
            const image = new Image();
            image.loading = "eager";
            image.src = url;
            groups.set(url, [image]);
        });

        const jobs = [...groups.values()].map((images) => () => Promise.all(images.map(waitForImage)));
        jobs.push(() => document.fonts?.ready || Promise.resolve());
        let completed = 0;
        updateProgress(0);
        await Promise.all(jobs.map(async (job) => {
            await job();
            completed += 1;
            updateProgress((completed / jobs.length) * 100);
        }));
        updateProgress(100);
        await new Promise((resolve) => window.setTimeout(resolve, 80));
        finishLoadingScreen();
    };

    loadPageAssets().catch(finishLoadingScreen);
})();
