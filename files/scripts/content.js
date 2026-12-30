// content.js - Runs in Isolated World
// Bridge between Page (Main World) and Extension (Storage/Background)

const EXT_BASE_URL = chrome.runtime.getURL("");

function postExtBaseUrl() {
    window.postMessage({
        type: "NORI_VCAM_EXT_BASE",
        payload: EXT_BASE_URL
    }, "*");
}

// Push extension base URL immediately so MAIN-world scripts (e.g. bgblur.js)
// can resolve extension resources without chrome.runtime.getURL.
postExtBaseUrl();

// 1. Listen for messages from Injected Script
window.addEventListener("message", (event) => {
    if (event.source !== window || !event.data) return;

    if (event.data.type === "NORI_VCAM_GET_EXT_BASE") {
        postExtBaseUrl();
    }

    if (event.data.type === "NORI_VCAM_GET_CONFIG") {
        chrome.storage.local.get(['config'], (result) => {
            const config = result.config || {};
            window.postMessage({
                type: "NORI_VCAM_CONFIG",
                payload: config
            }, "*");
        });
    }
});

// 2. Listen for Storage Changes
chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'local' && changes.config) {
        window.postMessage({
            type: "NORI_VCAM_CONFIG",
            payload: changes.config.newValue
        }, "*");
    }
});

// 3. Initial Push
chrome.storage.local.get(['config'], (result) => {
    if (result.config) {
        setTimeout(() => {
            window.postMessage({
                type: "NORI_VCAM_CONFIG",
                payload: result.config
            }, "*");
        }, 100);
    }
});
