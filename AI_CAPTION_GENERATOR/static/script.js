
const topicInput = document.getElementById("topic");
const styleSelect = document.getElementById("style");
const customStyleInput = document.getElementById("customStyle");
const generateBtn = document.getElementById("generateBtn");
const results = document.getElementById("results");
const captionCount = document.getElementById("captionCount");
const imageInput = document.getElementById("image");
const imagePreview = document.getElementById("imagePreview");
const imageHint = document.getElementById("imageHint");
const removeImageBtn = document.getElementById("removeImageBtn");
const dropZone = document.getElementById("dropZone");
const platformSelect = document.getElementById("platform");
const languageSelect = document.getElementById("language");
const customPlatformInput = document.getElementById("customPlatform");
const customLanguageInput = document.getElementById("customLanguage");
const extrasToggle = document.getElementById("extrasToggle");
const generatedTab = document.getElementById("generatedTab");
const favoritesTab = document.getElementById("favoritesTab");
const generatedPanel = document.getElementById("generatedPanel");
const favoritesPanel = document.getElementById("favoritesPanel");
const favoritesList = document.getElementById("favoritesList");
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

let previewUrl = null;
let moreBtn = null;
let lastStyle = "";
let lastTopic = "";
let lastCount = 3;
let lastPlatform = "Instagram";
let lastLanguage = "English";
let generatedCaptions = [];

function getFavorites() {
    try {
        const favorites = JSON.parse(localStorage.getItem("captionBloomFavorites") || "[]");
        return Array.isArray(favorites) ? favorites : [];
    } catch {
        return [];
    }
}

function saveFavorites(favorites) {
    try {
        localStorage.setItem("captionBloomFavorites", JSON.stringify(favorites));
        return true;
    } catch {
        return false;
    }
}

function showTab(tabName) {
    const showGenerated = tabName === "generated";
    generatedPanel.hidden = !showGenerated;
    favoritesPanel.hidden = showGenerated;
    generatedTab.classList.toggle("active", showGenerated);
    favoritesTab.classList.toggle("active", !showGenerated);
    generatedTab.setAttribute("aria-selected", String(showGenerated));
    favoritesTab.setAttribute("aria-selected", String(!showGenerated));
    if (!showGenerated) renderFavorites();
}

function showResultMessage(message) {
    results.replaceChildren();
    const heading = document.createElement("h2");
    heading.textContent = message;
    results.appendChild(heading);
}

function renderFavorites() {
    const favorites = getFavorites();
    favoritesList.replaceChildren();

    if (favorites.length === 0) {
        const empty = document.createElement("p");
        empty.className = "favorites-empty";
        empty.textContent = "No saved captions yet.";
        favoritesList.appendChild(empty);
        return;
    }

    favorites.forEach(function (caption) {
        const card = document.createElement("article");
        card.className = "caption-card favourite-card";

        const text = document.createElement("p");
        text.textContent = caption;

        const copyButton = document.createElement("button");
        copyButton.type = "button";
        copyButton.textContent = "Copy";
        copyButton.addEventListener("click", async function () {
            try {
                await navigator.clipboard.writeText(caption);
                copyButton.textContent = "Copied ✓";
                setTimeout(function () {
                    copyButton.textContent = "Copy";
                }, 1000);
            } catch {
                copyButton.textContent = "Copy unavailable";
            }
        });

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-favourite";
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", function () {
            const updated = getFavorites().filter(function (item) {
                return item !== caption;
            });
            saveFavorites(updated);
            renderFavorites();
        });

        card.appendChild(text);
        card.appendChild(copyButton);
        card.appendChild(removeButton);
        favoritesList.appendChild(card);
    });
}

generatedTab.addEventListener("click", function () {
    showTab("generated");
});

favoritesTab.addEventListener("click", function () {
    showTab("favorites");
});

renderFavorites();
showTab("generated");

window.addEventListener("storage", function (event) {
    if (event.key === "captionBloomFavorites") {
        renderFavorites();
    }
});

platformSelect.addEventListener("change", function () {
    const isOther = platformSelect.value === "Other";
    customPlatformInput.hidden = !isOther;
    if (isOther) customPlatformInput.focus();
});

languageSelect.addEventListener("change", function () {
    const isOther = languageSelect.value === "Other";
    customLanguageInput.hidden = !isOther;
    if (isOther) customLanguageInput.focus();
});

function setSelectedImage(file) {
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
        imageInput.value = "";
        imagePreview.hidden = true;
        removeImageBtn.hidden = true;
        imageHint.textContent = "Please choose a JPG, PNG or WEBP image.";
        return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
        imageInput.value = "";
        imagePreview.hidden = true;
        removeImageBtn.hidden = true;
        imageHint.textContent = "The image must be 5 MB or smaller.";
        return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(file);
    imagePreview.src = previewUrl;
    imagePreview.hidden = false;
    removeImageBtn.hidden = false;
    imageHint.textContent = file.name + " · Ready to upload";
}

styleSelect.addEventListener("change", function () {
    const isCustom = styleSelect.value === "Custom";
    customStyleInput.hidden = !isCustom;
    if (isCustom) {
        customStyleInput.focus();
    }
});

imageInput.addEventListener("change", function () {
    if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        previewUrl = null;
    }

    const file = imageInput.files[0];
    if (!file) {
        imagePreview.hidden = true;
        removeImageBtn.hidden = true;
        imageHint.textContent = "Describe your moment, or just upload a picture!";
        return;
    }

    setSelectedImage(file);
});

dropZone.addEventListener("dragover", function (event) {
    event.preventDefault();
    dropZone.classList.add("dragover");
});

dropZone.addEventListener("dragleave", function () {
    dropZone.classList.remove("dragover");
});

dropZone.addEventListener("drop", function (event) {
    event.preventDefault();
    dropZone.classList.remove("dragover");
    const file = event.dataTransfer.files[0];
    if (!file) return;
    const transfer = new DataTransfer();
    transfer.items.add(file);
    imageInput.files = transfer.files;
    setSelectedImage(file);
});

removeImageBtn.addEventListener("click", function () {
    if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        previewUrl = null;
    }
    imageInput.value = "";
    imagePreview.removeAttribute("src");
    imagePreview.hidden = true;
    removeImageBtn.hidden = true;
    imageHint.textContent = "Describe your moment, or just upload a picture!";
});

generateBtn.addEventListener("click", async function () {
    const topic = topicInput.value.trim();
    const customStyle = customStyleInput.value.trim();
    let style = styleSelect.value;
    const image = imageInput.files[0];
    const count = Number(captionCount.value);
    let platform = platformSelect.value;
    let language = languageSelect.value;

    if (platform === "Other") {
        platform = customPlatformInput.value.trim();
        if (!platform) {
            showResultMessage("Please type a platform 🌸");
            customPlatformInput.focus();
            return;
        }
    }

    if (language === "Other") {
        language = customLanguageInput.value.trim();
        if (!language) {
            showResultMessage("Please type a language 🌸");
            customLanguageInput.focus();
            return;
        }
    }

    if (style === "Custom") {
        if (!customStyle) {
            showResultMessage("Please describe your custom style ✍️");
            customStyleInput.focus();
            return;
        }
        style = customStyle;
    }

    if (!Number.isInteger(count) || count < 1 || count > 10) {
        showResultMessage("Please enter a caption number from 1 to 10 🔢");
        captionCount.focus();
        return;
    }

    if (!topic && !image) {
        showResultMessage("Add a topic or picture first 🌷");
        return;
    }

    lastStyle = style;
    lastTopic = topic;
    lastCount = count;
    lastPlatform = platform;
    lastLanguage = language;
    await requestCaptions(false);
});

async function requestCaptions(addMore) {
    generateBtn.disabled = true;
    if (moreBtn) moreBtn.disabled = true;
    generateBtn.textContent = "Blooming... 🌸";
    if (moreBtn) moreBtn.textContent = "Blooming... 🌸";
    if (!addMore) {
        showResultMessage("Gemini is thinking... 💗");
    }

    try {
        const formData = new FormData();
        formData.append("topic", lastTopic);
        formData.append("style", lastStyle);
        formData.append("count", String(lastCount));
        formData.append("platform", lastPlatform);
        formData.append("language", lastLanguage);
        formData.append("extras", extrasToggle.checked ? "true" : "false");
        const image = imageInput.files[0];
        if (image) {
            formData.append("image", image);
        }

        const response = await fetch("/api/captions", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Could not generate captions.");
        }

        if (!addMore) results.replaceChildren();

        if (!addMore) {
            const heading = document.createElement("h2");
            heading.textContent = "Your AI captions 💗";
            results.appendChild(heading);

            const copyAllBtn = document.createElement("button");
            copyAllBtn.type = "button";
            copyAllBtn.className = "copy-all";
            copyAllBtn.textContent = "Copy all";
            copyAllBtn.addEventListener("click", async function () {
                try {
                    await navigator.clipboard.writeText(generatedCaptions.join("\n\n"));
                    copyAllBtn.textContent = "Copied ✓";
                    setTimeout(function () {
                        copyAllBtn.textContent = "Copy all";
                    }, 1000);
                } catch {
                    copyAllBtn.textContent = "Copy unavailable";
                }
            });
            results.appendChild(copyAllBtn);
        }

        if (!addMore) generatedCaptions = [];
        data.captions.forEach(function (caption) {
            generatedCaptions.push(caption);
            const card = document.createElement("div");
            card.className = "caption-card";

            const text = document.createElement("p");
            text.textContent = caption;

            const copyBtn = document.createElement("button");
            copyBtn.textContent = "Copy";

            copyBtn.addEventListener("click", async function () {
                try {
                    await navigator.clipboard.writeText(caption);
                    copyBtn.textContent = "Copied ✓";
                    setTimeout(function () {
                        copyBtn.textContent = "Copy";
                    }, 1000);
                } catch {
                    copyBtn.textContent = "Copy unavailable";
                }
            });

            const favouriteBtn = document.createElement("button");
            favouriteBtn.type = "button";
            favouriteBtn.className = "favourite";
            favouriteBtn.textContent = "Save ❤️";
            favouriteBtn.addEventListener("click", function () {
                const favourites = getFavorites();
                const normalizedCaption = caption.trim();
                if (!favourites.includes(normalizedCaption)) {
                    favourites.push(normalizedCaption);
                    const saved = saveFavorites(favourites);
                    if (!saved) {
                        favouriteBtn.textContent = "Unable to save";
                        return;
                    }
                    renderFavorites();
                }
                favouriteBtn.textContent = "Saved ❤️";
                setTimeout(function () {
                    favouriteBtn.textContent = "Save ❤️";
                }, 1000);
            });

            card.appendChild(text);
            card.appendChild(copyBtn);
            card.appendChild(favouriteBtn);
            results.appendChild(card);
        });

        if (moreBtn) moreBtn.remove();
        moreBtn = document.createElement("button");
        moreBtn.type = "button";
        moreBtn.textContent = "Generate more captions ✨";
        moreBtn.addEventListener("click", function () {
            requestCaptions(true);
        });
        results.appendChild(moreBtn);
    } catch (error) {
        if (!addMore) results.replaceChildren();

        const message = document.createElement("p");
        message.textContent = error.message;
        results.appendChild(message);
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = "Generate Captions ✨";
        if (moreBtn) {
            moreBtn.disabled = false;
            moreBtn.textContent = "Generate more captions ✨";
        }
    }
}
