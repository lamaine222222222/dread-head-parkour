(() => {
  "use strict";

  const autoResolve = () => Promise.resolve();
  const autoResolveTrue = () => Promise.resolve(true);
  const doNothing = () => {};

  window.PokiSDK = {
    init: autoResolve,
    initWithVideoHB: autoResolve,
    commercialBreak: autoResolve,
    rewardedBreak: autoResolveTrue,
    displayAd: (el, size, onDone, onShown) => {
      if (onShown) onShown(true);
      if (onDone) onDone();
    },
    destroyAd: doNothing,
    getLeaderboard: autoResolve,
    shareableURL: () => Promise.reject(),
    getURLParam: () => "",
    getLanguage: () => (navigator.language || "en").toLowerCase().split("-")[0],
    getDeviceInfo: () => ({ category: "desktop" }),
    isAdBlocked: () => false,
    getUser: autoResolve,
    getToken: autoResolve,
    login: autoResolve,
    generateScreenshot: autoResolve,
    getLeaderboardTop: autoResolve,
    getLeaderboardMe: autoResolve,
    measure: doNothing
  };

  [
    "captureError", "customEvent", "gameInteractive", "gameLoadingFinished",
    "gameLoadingProgress", "gameLoadingStart", "gameplayStart", "gameplayStop",
    "happyTime", "logError", "muteAd", "roundEnd", "roundStart", "sendHighscore",
    "setDebug", "setDebugTouchOverlayController", "setLogging", "setPlayerAge",
    "setPlaytestCanvas", "enableEventTracking", "openExternalLink",
    "updateGameAndReload", "playtestSetCanvas", "playtestCaptureHtmlOnce",
    "playtestCaptureHtmlForce", "playtestCaptureHtmlOn", "playtestCaptureHtmlOff",
    "movePill", "showLeaderboard"
  ].forEach((method) => {
    window.PokiSDK[method] = doNothing;
  });
})();
