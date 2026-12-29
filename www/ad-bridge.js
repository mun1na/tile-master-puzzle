(function () {
  const DEFAULT_STATE = {
    stars: 0,
    unlockedLevels: [1],
    theme: "obsidian"
  };

  function readState() {
    try {
      const raw = localStorage.getItem("tmp_state_v1");
      return raw ? Object.assign({}, DEFAULT_STATE, JSON.parse(raw)) : Object.assign({}, DEFAULT_STATE);
    } catch (_) {
      return Object.assign({}, DEFAULT_STATE);
    }
  }

  function writeState(state) {
    try {
      localStorage.setItem("tmp_state_v1", JSON.stringify(state));
    } catch (_) {}
  }

  window.AdBridge = {
    getState: readState,
    saveState: writeState,
    showRewarded: function (placement, onReward) {
      const state = readState();
      const rewardStars = placement === "level_complete" ? 3 : 1;
      state.stars = (state.stars || 0) + rewardStars;
      writeState(state);

      if (typeof onReward === "function") {
        onReward({ placement, rewardStars, state });
      }
      return Promise.resolve({ ok: true, placement, rewardStars });
    }
  };
})();
