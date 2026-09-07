// background.js
function checkForUpdates() {
  if (chrome.runtime.requestUpdateCheck) {
    chrome.runtime.requestUpdateCheck((status, details) => {
      if (status === "update_available") {
        console.log(`Update available! Version: ${details.version}`);

        // Option A: Force an immediate reload to apply the update
         chrome.runtime.reload();
      } else if (status === "no_update") {
        console.log("Extension is up to date.");
      } else if (status === "throttled") {
        console.log("Update checks are throttled. Try again later.");
      }
    });
  }
}


chrome.runtime.onInstalled.addListener(() => {
  checkForUpdates();
  console.log("Nori V Cam: Extension installed.");
  chrome.storage.local.get(['config'], (result) => {
      if (!result.config) {
          chrome.storage.local.set({
              config: {
                  scale: 1.2,
                  panX: 0,
                  panY: 0,
                  rotation: 0,
                  flipH: false,
                  flipV: false,
                  brightness: 100,
                  contrast: 100,
                  saturation: 100,
                  grayscale: 0,
                  sepia: 0,
                  hueRotate: 0,
                  filterPreset: "normal",
                  autoEnhance: false,
                  backgroundBlur: false,
                  backgroundBlurStrength: 50,
                  ringLight: false,
                  ringLightColor: "#fff4e6",
                  ringLightIntensity: 50,
                  ringLightStyle: "gradient",
                  texts: [],
                  images: []
              }
          });
      }
  });
});
