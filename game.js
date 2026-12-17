const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");
const batteryFill = document.querySelector("#battery-fill");
const batteryLabel = document.querySelector("#battery-label");
const batteryPercentLabel = document.querySelector("#battery-percent");
const batteryBank = document.querySelector(".battery-bank");
const availableEnergyLabel = document.querySelector("#available-energy");
const activeCountLabel = document.querySelector("#active-count");
const activeDrawLabel = document.querySelector("#active-draw");
const conservationCreditsLabel = document.querySelector("#conservation-credits");
const storageNote = document.querySelector("#storage-note");
const systemButtons = document.querySelectorAll(".system-card");
const interactionHint = document.querySelector("#interaction-hint");
const emergencyWarning = document.querySelector("#emergency-warning");
const emergencyMessage = document.querySelector("#emergency-message");
const survivalTimer = document.querySelector("#survival-timer");
const missionBanner = document.querySelector("#mission-banner");
const missionStepBadge = document.querySelector("#mission-step-badge");
const missionChecklist = document.querySelector("#mission-checklist");
const missionInstruction = document.querySelector("#mission-instruction");
const missionProgressWrap = document.querySelector("#mission-progress-wrap");
const survivalHoldLabel = document.querySelector("#survival-hold-label");
const missionProgressFill = document.querySelector("#mission-progress-fill");
const missionProgressBar = document.querySelector(".mission-progress-bar");
const openGuideBtn = document.querySelector("#open-guide-btn");
const resetLevelBtn = document.querySelector("#reset-level-btn");
const briefingOverlay = document.querySelector("#briefing-overlay");
const briefingTabs = document.querySelector("#briefing-tabs");
const briefingDetail = document.querySelector("#briefing-detail");
const briefingPrevBtn = document.querySelector("#briefing-prev-btn");
const briefingSkipBtn = document.querySelector("#briefing-skip-btn");
const briefingNextBtn = document.querySelector("#briefing-next-btn");
const resultOverlay = document.querySelector("#result-overlay");
const resultEyebrow = document.querySelector("#result-eyebrow");
const resultTitle = document.querySelector("#result-title");
const resultSummary = document.querySelector("#result-summary");
const resultStats = document.querySelector("#result-stats");
const resultReplayBtn = document.querySelector("#result-replay-btn");
const resultContinueBtn = document.querySelector("#result-continue-btn");
const resultLevel2Btn = document.querySelector("#result-level2-btn");
const levelLabel = document.querySelector("#level-label");
const sceneEyebrow = document.querySelector("#scene-eyebrow");
const sceneTitle = document.querySelector("#scene-title");
const tutorialCallout = document.querySelector("#tutorial-callout");
const tutorialStep = document.querySelector("#tutorial-step");
const tutorialTitle = document.querySelector("#tutorial-title");
const tutorialBody = document.querySelector("#tutorial-body");
const tutorialCloseBtn = document.querySelector("#tutorial-close-btn");
const environmentPanel = document.querySelector("#environment-panel");
const temperatureIndicator = document.querySelector("#temperature-indicator");
const airIndicator = document.querySelector("#air-indicator");
const challengePanel = document.querySelector("#challenge-panel");
const challengeStatus = document.querySelector("#challenge-status");
const rechargeIndicator = document.querySelector("#recharge-indicator");
const maintenanceIndicator = document.querySelector("#maintenance-indicator");
const failureIndicator = document.querySelector("#failure-indicator");
const rechargeBtn = document.querySelector("#recharge-btn");
const resultLevel3Btn = document.querySelector("#result-level3-btn");
const survivalScoreLabel = document.querySelector("#survival-score-label");
const menuOverlay = document.querySelector("#menu-overlay");
const menuLevel2Btn = document.querySelector("#menu-level2-btn");
const menuLevel3Btn = document.querySelector("#menu-level3-btn");
const menuLevel2Status = document.querySelector("#menu-level2-status");
const menuLevel3Status = document.querySelector("#menu-level3-status");
const menuHighScore = document.querySelector("#menu-high-score");
const pauseOverlay = document.querySelector("#pause-overlay");
const pauseBtn = document.querySelector("#pause-btn");
const pauseResumeBtn = document.querySelector("#pause-resume-btn");
const pauseRestartBtn = document.querySelector("#pause-restart-btn");
const pauseMenuBtn = document.querySelector("#pause-menu-btn");
const resultMenuBtn = document.querySelector("#result-menu-btn");
const strategyPanel = document.querySelector("#strategy-panel");
const efficiencyLabel = document.querySelector("#efficiency-label");
const efficiencyScoreLabel = document.querySelector("#efficiency-score-label");
const predictedDrainLabel = document.querySelector("#predicted-drain-label");
const emergencyReserveLabel = document.querySelector("#emergency-reserve-label");
const powerModeLabel = document.querySelector("#power-mode-label");
const emergencyReserveBtn = document.querySelector("#emergency-reserve-btn");
const powerSavingBtn = document.querySelector("#power-saving-btn");

const WORLD = { width: 960, height: 440 };
const MAX_ENERGY = 100;
const CONSERVATION_INTERVAL = 30;
const LEVEL1_SURVIVAL_GOAL = 30;
const LEVEL2_ENERGY_CAP = 70;
const LEVEL2_STARTING_ENERGY = 66;
const LEVEL2_SURVIVAL_GOAL = 45;
const LEVEL2_RECHARGE_AMOUNT = 8;
const LEVEL3_ENERGY_CAP = 60;
const LEVEL3_STARTING_ENERGY = 48;
const LEVEL3_RESCUE_GOAL = 60;
const SESSION_SCORE_KEY = "haven07-session-high-score";
const POWER_SAVING_DURATION = 15;
let audioContext = null;
const PLAYER = {
  halfWidth: 13,
  topOffset: -34,
  bottomOffset: 16,
  speed: 175,
  collisionInsetX: 5,
  collisionInsetTop: 8,
  collisionInsetBottom: 4,
};
const SYSTEM_ORDER = ["oxygen", "lighting", "security", "heating", "communications"];
const STAGES = {
  ACTIVATE_ESSENTIALS: "activate_essentials",
  DEACTIVATE_UNNECESSARY: "deactivate_unnecessary",
  MAINTAIN_SURVIVAL: "maintain_survival",
  COMPLETE: "complete",
  FAILED: "failed",
  FREEPLAY: "freeplay",
};
const keys = new Set();
const obstacles = [
  { x: 283, y: 96, width: 394, height: 52 },
  { x: 300, y: 158, width: 26, height: 157 },
  { x: 634, y: 158, width: 26, height: 157 },
  { x: 326, y: 315, width: 125, height: 28 },
  { x: 509, y: 315, width: 125, height: 28 },
  { x: 458, y: 159, width: 44, height: 150 },
  { x: 119, y: 154, width: 12, height: 176 },
  { x: 106, y: 291, width: 166, height: 37 },
  { x: 690, y: 183, width: 102, height: 117 },
  { x: 725, y: 264, width: 41, height: 41 },
  { x: 46, y: 270, width: 16, height: 64 },
  { x: 898, y: 270, width: 16, height: 64 },
];
const systemStations = [
  { id: "heating", name: "HEATING SYSTEM", x: 188, y: 352, beaconX: 190, beaconY: 308 },
  { id: "communications", name: "COMMUNICATION SYSTEM", x: 125, y: 139, beaconX: 125, beaconY: 139 },
  { id: "oxygen", name: "OXYGEN GENERATOR", x: 705, y: 282, beaconX: 740, beaconY: 291 },
  { id: "lighting", name: "LIGHTING SYSTEM", x: 680, y: 235, beaconX: 741, beaconY: 236 },
  { id: "security", name: "SECURITY SYSTEM", x: 906, y: 270, beaconX: 906, beaconY: 286 },
];
const SYSTEM_TEMPLATES = {
  oxygen: {
    name: "OXYGEN GENERATOR",
    shortName: "Oxygen",
    icon: "O₂",
    initialActive: false,
    startupCost: 18,
    drainPerMinute: .8,
    essential: true,
    critical: true,
    description: "Produces and circulates breathable air inside Haven 07. If turned off, shelter oxygen rapidly becomes unsafe.",
    guidance: "ESSENTIAL · Activate and keep ONLINE to survive.",
  },
  lighting: {
    name: "LIGHTING SYSTEM",
    shortName: "Lighting",
    icon: "☼",
    initialActive: false,
    startupCost: 14,
    drainPerMinute: .6,
    essential: true,
    critical: false,
    description: "Illuminates shelter corridors and work bays so you can safely navigate and operate systems during the night cycle.",
    guidance: "ESSENTIAL · Activate and keep ONLINE for safe operations.",
  },
  security: {
    name: "SECURITY SYSTEM",
    shortName: "Security",
    icon: "◉",
    initialActive: false,
    startupCost: 30,
    drainPerMinute: 1.2,
    essential: true,
    critical: true,
    description: "Maintains the protective perimeter field around Haven 07 against external night hazards.",
    guidance: "ESSENTIAL · Activate and keep ONLINE to guard the shelter.",
  },
  heating: {
    name: "HEATING SYSTEM",
    shortName: "Heating",
    icon: "♨",
    initialActive: true,
    startupCost: 26,
    drainPerMinute: 2.0,
    essential: false,
    critical: false,
    description: "Warms the shelter in freezing weather, but draws a heavy 2.0 kWh/min. Tonight's temperature is mild—it is currently wasting energy.",
    guidance: "OPTIONAL · Deactivate tonight to recover 26 kWh and stop heavy drain.",
  },
  communications: {
    name: "COMMUNICATION SYSTEM",
    shortName: "Comms",
    icon: "⌖",
    initialActive: false,
    startupCost: 18,
    drainPerMinute: .4,
    essential: false,
    critical: false,
    description: "Powers the long-range radio dish for off-world transmissions. Not required to survive tonight's local cycle.",
    guidance: "OPTIONAL · Leave OFFLINE tonight to conserve reserve energy.",
  },
  temperature: {
    name: "TEMPERATURE CONTROL",
    shortName: "Temperature",
    icon: "T",
    initialActive: false,
    startupCost: 0,
    drainPerMinute: .7,
    essential: false,
    critical: false,
    description: "Zones heating and cooling so the shelter can maintain a safe temperature in the cold snap.",
    guidance: "SECONDARY · Activate with Heating to stabilize climate.",
  },
  ventilation: {
    name: "VENTILATION CONTROL",
    shortName: "Ventilation",
    icon: "V",
    initialActive: false,
    startupCost: 0,
    drainPerMinute: .5,
    essential: false,
    critical: false,
    description: "Circulates fresh air and removes stale air while supporting the oxygen generator.",
    guidance: "SECONDARY · Activate to improve air quality.",
  },
};

function createInitialSystems() {
  const systems = {};
  for (const [id, template] of Object.entries(SYSTEM_TEMPLATES)) {
    systems[id] = { ...template, active: template.initialActive };
  }
  return systems;
}

function loadLevel2Unlock() {
  try {
    return window.localStorage.getItem("haven07-level2-unlocked") === "true";
  } catch {
    return false;
  }
}

function loadLevel3Unlock() {
  try {
    return window.localStorage.getItem("haven07-level3-unlocked") === "true";
  } catch {
    return false;
  }
}

function loadSessionHighScore() {
  try {
    return Number.parseInt(
      window.localStorage.getItem(SESSION_SCORE_KEY) || "0",
      10
    ) || 0;
  } catch {
    return 0;
  }
}

function updateMenuState() {
  menuOverlay.hidden = !game.level.menuOpen;
  menuLevel2Btn.disabled = !game.level.level2Unlocked;
  menuLevel3Btn.disabled = !game.level.level3Unlocked;
  menuLevel2Status.textContent = game.level.level2Unlocked
    ? "Unlocked · Start challenge"
    : "Complete Level 1 to unlock";
  menuLevel3Status.textContent = game.level.level3Unlocked
    ? "Unlocked · Start rescue"
    : "Complete Level 2 to unlock";
  menuHighScore.textContent = game.highestScore.toLocaleString();
}

function openMainMenu() {
  game.level.menuOpen = true;
  game.level.paused = false;
  pauseOverlay.hidden = true;
  resultOverlay.hidden = true;
  updateMenuState();
  updateHud();
}

function resumeGame() {
  game.level.menuOpen = false;
  game.level.paused = false;
  pauseOverlay.hidden = true;
  updateHud();
}

function togglePause() {
  if (game.level.menuOpen ||
      game.level.stage === STAGES.COMPLETE ||
      game.level.stage === STAGES.FAILED) return;
  game.level.paused = !game.level.paused;
  pauseOverlay.hidden = !game.level.paused;
  updateHud();
}

function startSelectedLevel(levelNumber) {
  if (levelNumber === 2 && !game.level.level2Unlocked) return;
  if (levelNumber === 3 && !game.level.level3Unlocked) return;
  game.level.menuOpen = false;
  game.level.paused = false;
  menuOverlay.hidden = true;
  pauseOverlay.hidden = true;
  if (levelNumber === 1) resetLevel1(true);
  if (levelNumber === 2) resetLevel2(true);
  if (levelNumber === 3) resetLevel3(true);
}

const game = {
  lastFrame: 0,
  elapsed: 0,
  visualTime: 0,
  lastTimerSecond: -1,
  lastHudSecond: -1,
  energy: MAX_ENERGY,
  efficientTime: 0,
  conservationCredits: 0,
  survivalScore: 0,
  highestScore: loadSessionHighScore(),
  feedback: "LEVEL 01 · COMPLETE BRIEFING TO BEGIN",
  player: {
    x: 480,
    y: 390,
    facing: 1,
    walkTime: 0,
    moving: false,
    blocked: false,
    interactionTime: 0,
  },
  nearbySystem: null,
  systems: createInitialSystems(),
  environment: { temperature: 4, airQuality: 62 },
  level: {
    stage: STAGES.ACTIVATE_ESSENTIALS,
    briefingOpen: true,
    briefingIndex: 0,
    seenSystems: new Set([SYSTEM_ORDER[0]]),
    hasCompletedBriefing: false,
    survivalHoldTime: 0,
    tutorialDismissed: false,
    level2Unlocked: loadLevel2Unlock(),
    currentLevel: 1,
    level3Unlocked: loadLevel3Unlock(),
    shortageActive: false,
    rechargeAvailable: false,
    rechargeCollected: false,
    maintenanceRequired: false,
    maintenanceComplete: false,
    failureId: null,
    failureUntil: 0,
    efficiencySwitches: 0,
    maintenanceTimer: 0,
    activeEmergency: null,
    nextEmergencyAt: 10,
    emergencyResponseTimer: 0,
    emergencyReserve: 6,
    emergencyReserveUsed: false,
    powerSavingMode: false,
    powerSavingRemaining: 0,
    efficiencyScore: 100,
    correctPriorityActions: 0,
    paused: false,
    menuOpen: true,
  },
};

function resetLevel1(showBriefing = true) {
  levelLabel.textContent = "01";
  game.level.menuOpen = false;
  game.level.paused = false;
  pauseOverlay.hidden = true;
  sceneEyebrow.textContent = "LEVEL 01 · GUIDED ORIENTATION · SECTOR 07";
  sceneTitle.textContent = "Keep the lights alive.";
  environmentPanel.hidden = true;
  challengePanel.hidden = true;
  document.querySelectorAll("[data-system=\"temperature\"], [data-system=\"ventilation\"]")
    .forEach((button) => { button.hidden = true; });
  game.level.currentLevel = 1;
  game.level.activeEmergency = null;
  game.level.emergencyFailure = null;
  game.level.emergencyReserve = 6;
  game.level.emergencyReserveUsed = false;
  game.level.powerSavingMode = false;
  game.level.powerSavingRemaining = 0;
  game.level.efficiencyScore = 100;
  game.level.correctPriorityActions = 0;
  game.elapsed = 0;
  game.lastTimerSecond = -1;
  game.lastHudSecond = -1;
  game.efficientTime = 0;
  game.conservationCredits = 0;
  game.player = {
    x: 480, y: 390, facing: 1, walkTime: 0, moving: false,
    blocked: false, interactionTime: 0,
  };
  game.nearbySystem = null;
  game.systems = createInitialSystems();
  game.environment = { temperature: 18, airQuality: 98 };
  game.energy = MAX_ENERGY - Object.values(game.systems).reduce(
    (used, system) => used + (system.active ? system.startupCost : 0), 0
  );
  game.level.stage = STAGES.ACTIVATE_ESSENTIALS;
  game.level.briefingOpen = showBriefing;
  game.level.briefingIndex = 0;
  game.level.seenSystems = new Set([SYSTEM_ORDER[0]]);
  game.level.hasCompletedBriefing = !showBriefing;
  game.level.survivalHoldTime = 0;
  game.level.tutorialDismissed = false;
  game.feedback = showBriefing
    ? "LEVEL 01 · REVIEW THE FIVE POWER SYSTEMS"
    : "ACTIVATE ESSENTIAL SYSTEMS · OXYGEN, LIGHTING & SECURITY";
  resultOverlay.hidden = true;
  renderBriefing();
  updateLevelProgression();
  updateHud();
  updateSurvivalTimer();
  updateNearbySystem();
  renderTutorialCallout();
}

function resetLevel2(showBriefing = true) {
  levelLabel.textContent = "02";
  game.level.menuOpen = false;
  game.level.paused = false;
  pauseOverlay.hidden = true;
  sceneEyebrow.textContent = "LEVEL 02 · COLD-SNAP MANAGEMENT · SECTOR 07";
  sceneTitle.textContent = "Balance through the storm.";
  environmentPanel.hidden = false;
  challengePanel.hidden = false;
  document.querySelectorAll("[data-system=\"temperature\"], [data-system=\"ventilation\"]")
    .forEach((button) => { button.hidden = false; });
  game.level.currentLevel = 2;
  game.elapsed = 0;
  game.lastTimerSecond = -1;
  game.lastHudSecond = -1;
  game.efficientTime = 0;
  game.conservationCredits = 0;
  game.player = {
    x: 480, y: 390, facing: 1, walkTime: 0, moving: false,
    blocked: false, interactionTime: 0,
  };
  game.nearbySystem = null;
  game.systems = createInitialSystems();
  game.systems.heating.active = false;
  game.systems.heating.startupCost = 0;
  game.systems.heating.drainPerMinute = 1.2;
  game.systems.heating.description =
    "A low-power zone heater that stabilizes Haven 07 during the Level 2 cold snap.";
  game.systems.communications.startupCost = 12;
  game.systems.communications.drainPerMinute = .3;
  game.systems.communications.active = false;
  game.systems.temperature.active = false;
  game.systems.ventilation.active = false;
  game.environment = { temperature: 4, airQuality: 62 };
  game.level.shortageActive = false;
  game.level.rechargeAvailable = false;
  game.level.rechargeCollected = false;
  game.level.activeEmergency = null;
  game.level.emergencyFailure = null;
  game.level.nextEmergencyAt = 10;
  game.level.emergencyResponseTimer = 0;
  game.level.maintenanceRequired = false;
  game.level.maintenanceComplete = false;
  game.level.maintenanceTimer = 0;
  game.level.failureId = null;
  game.level.failureUntil = 0;
  game.level.efficiencySwitches = 0;
  game.level.emergencyReserve = 8;
  game.level.emergencyReserveUsed = false;
  game.level.powerSavingMode = false;
  game.level.powerSavingRemaining = 0;
  game.level.efficiencyScore = 100;
  game.level.correctPriorityActions = 0;
  game.energy = LEVEL2_STARTING_ENERGY;
  game.level.stage = STAGES.ACTIVATE_ESSENTIALS;
  game.level.briefingOpen = showBriefing;
  game.level.briefingIndex = 0;
  game.level.seenSystems = new Set([SYSTEM_ORDER[0]]);
  game.level.hasCompletedBriefing = !showBriefing;
  game.level.survivalHoldTime = 0;
  game.level.tutorialDismissed = false;
  game.feedback = showBriefing
    ? "LEVEL 02 · REVIEW THE COLD-SNAP CONSTRAINTS"
    : "BALANCE ESSENTIALS, HEATING, AND COMMUNICATIONS";
  resultOverlay.hidden = true;
  renderBriefing();
  updateLevelProgression();
  updateHud();
  updateSurvivalTimer();
  updateNearbySystem();
  renderTutorialCallout();
}

function resetLevel3(showBriefing = true) {
  levelLabel.textContent = "03";
  game.level.menuOpen = false;
  game.level.paused = false;
  pauseOverlay.hidden = true;
  sceneEyebrow.textContent = "LEVEL 03 · EMERGENCY RESCUE · SECTOR 07";
  sceneTitle.textContent = "Hold until rescue.";
  environmentPanel.hidden = false;
  challengePanel.hidden = false;
  document.querySelectorAll("[data-system=\"temperature\"], [data-system=\"ventilation\"]")
    .forEach((button) => { button.hidden = false; });

  game.level.currentLevel = 3;
  game.elapsed = 0;
  game.lastTimerSecond = -1;
  game.lastHudSecond = -1;
  game.efficientTime = 0;
  game.conservationCredits = 0;
  game.player = {
    x: 480, y: 390, facing: 1, walkTime: 0, moving: false,
    blocked: false, interactionTime: 0,
  };
  game.nearbySystem = null;
  game.systems = createInitialSystems();
  game.systems.oxygen.startupCost = 14;
  game.systems.oxygen.drainPerMinute = .6;
  game.systems.lighting.startupCost = 10;
  game.systems.lighting.drainPerMinute = .4;
  game.systems.security.startupCost = 24;
  game.systems.security.drainPerMinute = .8;
  game.systems.heating.active = false;
  game.systems.heating.startupCost = 0;
  game.systems.heating.drainPerMinute = 1.0;
  game.systems.communications.active = false;
  game.systems.communications.startupCost = 8;
  game.systems.communications.drainPerMinute = .4;
  game.systems.temperature.active = true;
  game.systems.temperature.drainPerMinute = 1.0;
  game.systems.ventilation.active = false;
  game.systems.ventilation.drainPerMinute = .6;
  game.environment = { temperature: 12, airQuality: 70 };
  game.level.stage = STAGES.MAINTAIN_SURVIVAL;
  game.level.briefingOpen = showBriefing;
  game.level.briefingIndex = 0;
  game.level.seenSystems = new Set([SYSTEM_ORDER[0]]);
  game.level.hasCompletedBriefing = !showBriefing;
  game.level.survivalHoldTime = 0;
  game.level.tutorialDismissed = false;
  game.level.rescueGoal = LEVEL3_RESCUE_GOAL;
  game.level.shortageActive = false;
  game.level.emergencyFailure = null;
  game.level.activeEmergency = null;
  game.level.nextEmergencyAt = 10;
  game.level.rechargeAvailable = false;
  game.level.rechargeCollected = false;
  game.level.emergencyReserve = 12;
  game.level.emergencyReserveUsed = false;
  game.level.powerSavingMode = false;
  game.level.powerSavingRemaining = 0;
  game.level.efficiencyScore = 100;
  game.level.correctPriorityActions = 0;
  game.energy = LEVEL3_STARTING_ENERGY;
  game.feedback = "EMERGENCY · KEEP CRITICAL OPERATIONS ONLINE";

  resultOverlay.hidden = true;
  renderBriefing();
  updateLevelProgression();
  updateHud();
  updateSurvivalTimer();
  updateNearbySystem();
  renderTutorialCallout();
}

const stars = Array.from({ length: 46 }, (_, index) => ({
  x: (index * 197 + 61) % WORLD.width,
  y: (index * 83 + 19) % 205,
  radius: index % 7 === 0 ? 1.5 : 0.8,
  phase: (index % 9) * 0.7,
}));

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
  const bounds = canvas.getBoundingClientRect();
  canvas.width = Math.round(bounds.width * pixelRatio);
  canvas.height = Math.round(bounds.height * pixelRatio);
  context.setTransform(
    canvas.width / WORLD.width, 0, 0, canvas.height / WORLD.height, 0, 0
  );
}

function isSimulationPaused() {
  return (
    game.level.menuOpen ||
    game.level.paused ||
    game.level.briefingOpen ||
    game.level.stage === STAGES.COMPLETE ||
    game.level.stage === STAGES.FAILED
  );
}

function getEssentialsStatus() {
  return SYSTEM_ORDER
    .filter((id) => game.systems[id].essential)
    .map((id) => ({ id, system: game.systems[id] }));
}

function getOptionalStatus() {
  return SYSTEM_ORDER
    .filter((id) => !game.systems[id].essential)
    .map((id) => ({ id, system: game.systems[id] }));
}

function areAllEssentialsOnline() {
  return getEssentialsStatus().every(({ system }) => system.active);
}

function areAllOptionalsOffline() {
  return getOptionalStatus().every(({ system }) => !system.active);
}

function areSurvivalConditionsMet() {
  if (game.level.currentLevel === 3) {
    return game.energy > 0 &&
      game.systems.oxygen.active &&
      game.systems.security.active &&
      game.systems.lighting.active &&
      !game.systems.communications.active &&
      game.environment.temperature >= 14 &&
      game.environment.airQuality >= 85 &&
      game.level.activeEmergency === null &&
      game.level.emergencyFailure === null;
  }
  if (game.level.currentLevel === 2) {
    return game.energy > 0 &&
      areAllEssentialsOnline() &&
      game.systems.heating.active &&
      game.systems.temperature.active &&
      game.systems.ventilation.active &&
      !game.systems.communications.active &&
      game.environment.temperature >= 16 &&
      game.environment.airQuality >= 90 &&
      game.level.maintenanceComplete &&
      game.level.failureId === null;
  }
  return game.energy > 0 && areAllEssentialsOnline() && areAllOptionalsOffline();
}

function getEnergyCap() {
  if (game.level.currentLevel === 3) return LEVEL3_ENERGY_CAP;
  return game.level.currentLevel === 2 ? LEVEL2_ENERGY_CAP : MAX_ENERGY;
}

function formatDuration(totalSeconds) {
  const rounded = Math.floor(totalSeconds);
  const minutes = Math.floor(rounded / 60);
  const seconds = rounded % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function calculateSurvivalScore() {
  const energyCap = getEnergyCap();
  const energyPoints = Math.round(game.energy / energyCap * 500);
  const essentialPoints = areAllEssentialsOnline() ? 300 : 0;

  const optionalActiveCount = Object.values(game.systems)
    .filter((system) => !system.essential && system.active).length;
  const unnecessaryPenalty = optionalActiveCount * 150;
  const emergencyPoints =
    game.level.correctPriorityActions * 50 +
    game.level.efficiencySwitches * 25;
  const efficiencyPoints = calculateEfficiencyScore() * 2;
  const survivalPoints = Math.round(game.level.survivalHoldTime * 10);

  const score = Math.max(0,
    energyPoints +
    essentialPoints +
    emergencyPoints +
    efficiencyPoints +
    survivalPoints -
    unnecessaryPenalty
  );
  game.survivalScore = score;
  if (score > game.highestScore) {
    game.highestScore = score;
    try {
      window.localStorage.setItem(SESSION_SCORE_KEY, String(score));
    } catch {
      // Session memory remains valid if browser storage is unavailable.
    }
  }
  return score;
}

function updateLevelProgression() {
  const { level } = game;
  if (level.stage === STAGES.COMPLETE || level.stage === STAGES.FAILED) return;

  if (game.energy <= 0) {
    level.stage = STAGES.FAILED;
    showResultOverlay(false);
    return;
  }

  if (level.currentLevel === 3) {
    if (!areSurvivalConditionsMet()) {
      level.survivalHoldTime = 0;
      game.feedback = "RESCUE HOLD PAUSED · PRIORITIZE CRITICAL SYSTEMS";
    } else if (level.survivalHoldTime >= LEVEL3_RESCUE_GOAL) {
      level.stage = STAGES.COMPLETE;
      showResultOverlay(true);
      return;
    }
    renderMissionBanner();
    return;
  }

  if (level.currentLevel === 3) {
    const briefingEyebrow = briefingOverlay.querySelector(".overlay-eyebrow");
    const briefingTitle = briefingOverlay.querySelector("#briefing-title");
    const briefingLead = briefingOverlay.querySelector(".overlay-lead");
    briefingEyebrow.textContent = "LEVEL 03 · EMERGENCY RESCUE";
    briefingTitle.textContent = "Redistribute Power Until Rescue";
    briefingLead.innerHTML =
      "You start with <strong>48 / 60 kWh</strong>. Keep Oxygen, Lighting, and Security prioritized. Switch off unnecessary systems, restore failures, and hold for 60 seconds.";
  } else if (level.currentLevel === 2) {
    const climateStable = game.systems.heating.active &&
      game.systems.temperature.active &&
      game.systems.ventilation.active &&
      !game.systems.communications.active &&
      game.environment.temperature >= 16 &&
      game.environment.airQuality >= 90 &&
      game.level.maintenanceComplete &&
      game.level.failureId === null;

    if (level.stage === STAGES.ACTIVATE_ESSENTIALS) {
      if (areAllEssentialsOnline() && climateStable) {
        level.stage = STAGES.MAINTAIN_SURVIVAL;
        level.tutorialDismissed = false;
        game.feedback = "COLD-SNAP BALANCE ACHIEVED · MAINTAIN 45S";
      }
    } else if (level.stage === STAGES.MAINTAIN_SURVIVAL) {
      if (!areSurvivalConditionsMet()) {
        level.survivalHoldTime = 0;
        game.feedback = "SURVIVAL HOLD PAUSED · RESTORE THE BALANCE";
      } else if (level.survivalHoldTime >= LEVEL2_SURVIVAL_GOAL) {
        level.stage = STAGES.COMPLETE;
        showResultOverlay(true);
        return;
      }
    }
    renderMissionBanner();
    return;
  }

  if (level.stage === STAGES.ACTIVATE_ESSENTIALS && areAllEssentialsOnline()) {
    level.stage = areAllOptionalsOffline()
      ? STAGES.MAINTAIN_SURVIVAL
      : STAGES.DEACTIVATE_UNNECESSARY;
    level.tutorialDismissed = false;
    if (level.stage === STAGES.MAINTAIN_SURVIVAL) {
      game.feedback = "CONSERVATION OPTIMAL · MAINTAIN SURVIVAL FOR 30S";
    } else {
      game.feedback = "ESSENTIALS ONLINE · DEACTIVATE UNNECESSARY SYSTEMS";
    }
  } else if (level.stage === STAGES.DEACTIVATE_UNNECESSARY) {
    if (!areAllEssentialsOnline()) {
      level.stage = STAGES.ACTIVATE_ESSENTIALS;
      level.tutorialDismissed = false;
    } else if (areAllOptionalsOffline()) {
      level.stage = STAGES.MAINTAIN_SURVIVAL;
      level.tutorialDismissed = false;
      game.feedback = "CONSERVATION OPTIMAL · MAINTAIN SURVIVAL FOR 30S";
    }
  } else if (level.stage === STAGES.MAINTAIN_SURVIVAL) {
    if (!areAllEssentialsOnline()) {
      level.survivalHoldTime = 0;
      level.stage = STAGES.ACTIVATE_ESSENTIALS;
      game.feedback = "ESSENTIAL SYSTEMS OFFLINE · RESTORE THEM TO RESUME SURVIVAL";
    } else if (!areAllOptionalsOffline()) {
      level.survivalHoldTime = 0;
      level.stage = STAGES.DEACTIVATE_UNNECESSARY;
      game.feedback = "UNNECESSARY SYSTEM ACTIVE · DEACTIVATE IT TO RESUME SURVIVAL";
    } else if (level.survivalHoldTime >= LEVEL1_SURVIVAL_GOAL) {
      level.stage = STAGES.COMPLETE;
      showResultOverlay(true);
      return;
    }
  }

  renderMissionBanner();
}

function renderMissionBanner() {
  const { level } = game;
  const essentials = getEssentialsStatus();
  const optionals = getOptionalStatus();
  const survivalMet = areSurvivalConditionsMet();

  missionBanner.classList.remove("is-complete", "is-warning");
  missionProgressWrap.hidden = level.stage !== STAGES.MAINTAIN_SURVIVAL;

  if (level.currentLevel === 3) {
    if (level.briefingOpen && !level.hasCompletedBriefing) {
      missionStepBadge.textContent = "STEP 1 OF 2 · EMERGENCY BRIEF";
      missionInstruction.textContent =
        "Rescue arrives in 60 seconds. A 60 kWh cap and 48 kWh start require you to prioritize Oxygen, Lighting, and Security.";
      return;
    }
    missionStepBadge.textContent = "RESCUE HOLD · 60 SECONDS";
    const holdSeconds = Math.min(LEVEL3_RESCUE_GOAL, Math.floor(level.survivalHoldTime));
    const percent = Math.min(100, (level.survivalHoldTime / LEVEL3_RESCUE_GOAL) * 100);
    survivalHoldLabel.textContent = `${holdSeconds} / ${LEVEL3_RESCUE_GOAL}s`;
    missionProgressFill.style.width = `${percent.toFixed(1)}%`;
    missionProgressBar.setAttribute("aria-valuenow", String(holdSeconds));
    if (level.activeEmergency) {
      missionBanner.classList.add("is-warning");
      missionStepBadge.textContent = `URGENT · ${level.activeEmergency.label}`;
      missionInstruction.textContent = level.activeEmergency.message;
    }
    missionChecklist.innerHTML =
      `<span class="mission-check-item ${game.systems.oxygen.active && game.systems.security.active ? "is-done" : "is-alert"}">${game.systems.oxygen.active && game.systems.security.active ? "✓" : "!"} Life Support</span>` +
      `<span class="mission-check-item ${game.systems.lighting.active ? "is-done" : "is-alert"}">${game.systems.lighting.active ? "✓" : "!"} Lighting</span>` +
      `<span class="mission-check-item ${game.environment.temperature >= 14 && game.environment.airQuality >= 85 ? "is-done" : "is-alert"}">${game.environment.temperature >= 14 && game.environment.airQuality >= 85 ? "✓" : "!"} Climate/Air</span>` +
      `<span class="mission-check-item ${game.level.emergencyFailure === null ? "is-done" : "is-alert"}">${game.level.emergencyFailure === null ? "✓" : "!"} Systems Stable</span>`;
    if (areSurvivalConditionsMet()) {
      missionInstruction.textContent =
        "Critical operations stable. Redistribute limited power, keep communications off, and hold until rescue.";
    } else {
      missionBanner.classList.add("is-warning");
      missionInstruction.textContent =
        "Rescue hold paused. Restore Oxygen, Lighting, Security, temperature, and air quality; reactivate failed systems.";
    }
    return;
  }

  if (level.currentLevel === 2) {
    if (level.briefingOpen && !level.hasCompletedBriefing) {
      missionStepBadge.textContent = "STEP 1 OF 3 · COLD-SNAP BRIEF";
      missionInstruction.textContent =
        "A cold storm limits the reserve to 70 kWh and starts you with 66 kWh. Balance life support, temperature, ventilation, and communications.";
      return;
    }
    if (level.stage === STAGES.ACTIVATE_ESSENTIALS) {
      missionStepBadge.textContent = "STEP 2 OF 3 · BALANCE SYSTEMS";
      missionChecklist.innerHTML =
        `<span class="mission-check-item ${areAllEssentialsOnline() ? "is-done" : "is-alert"}">${areAllEssentialsOnline() ? "✓" : "!"} Essentials</span>` +
        `<span class="mission-check-item ${game.systems.heating.active ? "is-done" : "is-alert"}">${game.systems.heating.active ? "✓" : "!"} Heating</span>` +
        `<span class="mission-check-item ${game.systems.temperature.active && game.systems.ventilation.active ? "is-done" : "is-alert"}">${game.systems.temperature.active && game.systems.ventilation.active ? "✓" : "!"} Environment</span>` +
        `<span class="mission-check-item ${!game.systems.communications.active ? "is-done" : "is-alert"}">${!game.systems.communications.active ? "✓" : "!"} Comms Off</span>`;
      missionInstruction.textContent =
        "Cold snap: keep Oxygen, Lighting, and Security online; activate Heating, Temperature Control, and Ventilation; leave Communications offline; complete the 3-second maintenance check.";
      return;
    }
    if (level.stage === STAGES.MAINTAIN_SURVIVAL) {
      missionStepBadge.textContent = "STEP 3 OF 3 · MAINTAIN 45S";
      const holdSeconds = Math.min(LEVEL2_SURVIVAL_GOAL, Math.floor(level.survivalHoldTime));
      const percent = Math.min(100, (level.survivalHoldTime / LEVEL2_SURVIVAL_GOAL) * 100);
      survivalHoldLabel.textContent = `${holdSeconds} / ${LEVEL2_SURVIVAL_GOAL}s`;
      missionProgressFill.style.width = `${percent.toFixed(1)}%`;
      missionProgressBar.setAttribute("aria-valuenow", String(holdSeconds));
      missionChecklist.innerHTML =
        `<span class="mission-check-item ${game.systems.lighting.active ? "is-done" : "is-alert"}">${game.systems.lighting.active ? "✓" : "!"} Lighting</span>` +
        `<span class="mission-check-item ${game.systems.heating.active ? "is-done" : "is-alert"}">${game.systems.heating.active ? "✓" : "!"} Temperature</span>` +
        `<span class="mission-check-item ${game.environment.airQuality >= 90 ? "is-done" : "is-alert"}">${game.environment.airQuality >= 90 ? "✓" : "!"} Air Quality</span>` +
        `<span class="mission-check-item ${!game.systems.communications.active ? "is-done" : "is-alert"}">${!game.systems.communications.active ? "✓" : "!"} Low Drain</span>`;
      if (survivalMet) {
        missionInstruction.textContent =
          "Temperature and air quality stable. Maintain essential, Heating, Temperature, and Ventilation systems while Communications stays offline.";
      } else {
        missionBanner.classList.add("is-warning");
        missionInstruction.textContent =
          "Hold paused: restore essentials, activate Temperature Control and Ventilation, and switch Communications off.";
      }
      return;
    }
  }

  if (level.briefingOpen && !level.hasCompletedBriefing) {
    missionStepBadge.textContent = "STEP 1 OF 4 · BRIEFING";
    missionChecklist.innerHTML = SYSTEM_ORDER.map((id) => {
      const seen = level.seenSystems.has(id);
      const sys = game.systems[id];
      return `<span class="mission-check-item ${seen ? "is-done" : ""}">${seen ? "✓" : "○"} ${sys.shortName}</span>`;
    }).join("");
    missionInstruction.textContent =
      "Inspect all five power systems and their functions in the orientation guide to begin Level 1.";
    return;
  }

  if (level.stage === STAGES.ACTIVATE_ESSENTIALS) {
    missionStepBadge.textContent = "STEP 2 OF 4 · ACTIVATE ESSENTIALS";
    missionChecklist.innerHTML = essentials.map(({ system }) => {
      const done = system.active;
      return `<span class="mission-check-item ${done ? "is-done" : ""}">${done ? "✓" : "○"} ${system.shortName}</span>`;
    }).join("");

    const missingEssential = essentials.find(({ system }) => !system.active);
    if (missingEssential && game.energy < missingEssential.system.startupCost) {
      missionBanner.classList.add("is-warning");
      missionInstruction.textContent =
        `Not enough energy for ${missingEssential.system.shortName} (${missingEssential.system.startupCost} kWh). Deactivate an optional system (Heating or Comms) first to recover startup power.`;
    } else {
      missionInstruction.textContent =
        "Activate all 3 essential systems (Oxygen, Lighting, Security). Walk near a teal beacon and press E, or click its card below.";
    }
    return;
  }

  if (level.stage === STAGES.DEACTIVATE_UNNECESSARY) {
    missionStepBadge.textContent = "STEP 3 OF 4 · CONSERVE POWER";
    missionChecklist.innerHTML = optionals.map(({ system }) => {
      const off = !system.active;
      return `<span class="mission-check-item ${off ? "is-done" : "is-alert"}">${off ? "✓" : "!"} ${system.shortName} Off</span>`;
    }).join("");
    missionInstruction.textContent =
      "Heating is burning 2.0 kWh/min unnecessarily! Deactivate all active optional systems to refund their startup energy and cut drain.";
    return;
  }

  if (level.stage === STAGES.MAINTAIN_SURVIVAL) {
    missionStepBadge.textContent = "STEP 4 OF 4 · MAINTAIN SURVIVAL";
    const holdSeconds = Math.min(LEVEL1_SURVIVAL_GOAL, Math.floor(level.survivalHoldTime));
    const percent = Math.min(100, (level.survivalHoldTime / LEVEL1_SURVIVAL_GOAL) * 100);
    survivalHoldLabel.textContent = `${holdSeconds} / ${LEVEL1_SURVIVAL_GOAL}s`;
    missionProgressFill.style.width = `${percent.toFixed(1)}%`;
    missionProgressBar.setAttribute("aria-valuenow", String(holdSeconds));

    if (survivalMet) {
      missionChecklist.innerHTML =
        `<span class="mission-check-item is-done">✓ Essentials Online</span>` +
        `<span class="mission-check-item is-done">✓ Unnecessary Offline</span>`;
      missionInstruction.textContent =
        "Survival conditions stable! Keep essentials ONLINE and unnecessary systems OFFLINE for 30 seconds to complete Level 1.";
    } else {
      missionBanner.classList.add("is-warning");
      const fixes = [];
      essentials.forEach(({ system }) => {
        if (!system.active) fixes.push(`Activate ${system.shortName}`);
      });
      optionals.forEach(({ system }) => {
        if (system.active) fixes.push(`Deactivate ${system.shortName}`);
      });
      missionChecklist.innerHTML =
        `<span class="mission-check-item ${areAllEssentialsOnline() ? "is-done" : "is-alert"}">${areAllEssentialsOnline() ? "✓" : "!"} Essentials</span>` +
        `<span class="mission-check-item ${areAllOptionalsOffline() ? "is-done" : "is-alert"}">${areAllOptionalsOffline() ? "✓" : "!"} Optionals Off</span>`;
      missionInstruction.textContent =
        `Survival hold paused! ${fixes.join(" and ")} to resume the countdown.`;
    }
    return;
  }

  if (level.stage === STAGES.COMPLETE || level.stage === STAGES.FREEPLAY) {
    missionBanner.classList.add("is-complete");
    missionStepBadge.textContent =
      level.currentLevel === 3
        ? "LEVEL 03 · RESCUE COMPLETE"
        : level.currentLevel === 2
          ? (level.stage === STAGES.FREEPLAY ? "LEVEL 02 · FREEPLAY" : "LEVEL 02 · COMPLETE")
          : (level.stage === STAGES.FREEPLAY ? "LEVEL 01 · FREEPLAY" : "LEVEL 01 · COMPLETE");
    missionChecklist.innerHTML =
      level.currentLevel === 3
        ? `<span class="mission-check-item is-done">✓ Rescue Maintained</span><span class="mission-check-item is-done">✓ Critical Power Prioritized</span>`
        : level.currentLevel === 2
        ? `<span class="mission-check-item is-done">✓ Cold-Snap Balanced</span><span class="mission-check-item is-done">✓ 70 kWh Cap Held</span>`
        : `<span class="mission-check-item is-done">✓ Essentials Mastered</span><span class="mission-check-item is-done">✓ Waste Eliminated</span>`;
    missionInstruction.textContent =
      level.currentLevel === 3
        ? "Level 3 complete! Critical operations remained online until rescue arrived."
        : level.currentLevel === 2
        ? "Level 2 objectives complete! Essential operations, Heating, Lighting, and energy cap were maintained."
        : "Level 1 objectives complete! Continue keeping essentials online and unnecessary systems off to earn conservation credits.";
    return;
  }

  if (level.stage === STAGES.FAILED) {
    missionBanner.classList.add("is-warning");
    missionStepBadge.textContent = "LEVEL 01 · BLACKOUT";
    missionChecklist.innerHTML = `<span class="mission-check-item is-alert">! 0.0 kWh Reserve</span>`;
    missionInstruction.textContent =
      "Shelter battery depleted! Reset Level 1 and shut down unnecessary high-drain systems early.";
  }
}

function renderBriefing() {
  const { level } = game;
  briefingOverlay.hidden = !level.briefingOpen;
  if (!level.briefingOpen) return;

  if (level.currentLevel === 2) {
    const briefingEyebrow = briefingOverlay.querySelector(".overlay-eyebrow");
    const briefingTitle = briefingOverlay.querySelector("#briefing-title");
    const briefingLead = briefingOverlay.querySelector(".overlay-lead");
    briefingEyebrow.textContent = "LEVEL 02 · COLD-SNAP MANAGEMENT";
    briefingTitle.textContent = "Balance Power Through the Storm";
    briefingLead.innerHTML =
      "You start with <strong>66 / 70 kWh</strong>. The grid has a strict 70 kWh cap. Activate essential systems, keep Heating on for the cold snap, and leave Communications off.";
  } else {
    const briefingEyebrow = briefingOverlay.querySelector(".overlay-eyebrow");
    const briefingTitle = briefingOverlay.querySelector("#briefing-title");
    const briefingLead = briefingOverlay.querySelector(".overlay-lead");
    briefingEyebrow.textContent = "LEVEL 01 · SYSTEM ORIENTATION";
    briefingTitle.textContent = "Meet Haven 07’s Five Power Systems";
    briefingLead.innerHTML =
      "You start with <strong>74.0 / 100 kWh</strong>—plenty of reserve if you manage it wisely. Every system has a startup cost and a continuous drain. Inspect all five systems below:";
  }

  const activeId = SYSTEM_ORDER[level.briefingIndex];
  level.seenSystems.add(activeId);
  const sys = game.systems[activeId];

  briefingTabs.innerHTML = SYSTEM_ORDER.map((id, index) => {
    const item = game.systems[id];
    const isActive = index === level.briefingIndex;
    const isSeen = level.seenSystems.has(id);
    return `<button class="briefing-tab ${isActive ? "is-active" : ""} ${isSeen ? "is-seen" : ""}" type="button" role="tab" aria-selected="${isActive}" data-brief-index="${index}">${item.icon} ${item.shortName}</button>`;
  }).join("");

  briefingDetail.innerHTML = `
    <div class="briefing-detail-head">
      <div class="briefing-detail-title">
        <span class="briefing-detail-icon" aria-hidden="true">${sys.icon}</span>
        <span>${sys.name}</span>
      </div>
      <span class="briefing-badge ${sys.essential ? "is-essential" : "is-optional"}">${sys.essential ? "ESSENTIAL" : "OPTIONAL"}</span>
    </div>
    <p class="briefing-detail-desc">${sys.description}</p>
    <div class="briefing-detail-meta">
      <span>STARTUP: <strong>${sys.startupCost} kWh</strong></span>
      <span>RUNNING DRAIN: <strong>${sys.drainPerMinute.toFixed(1)} kWh/min</strong></span>
      <span>ROLE: <strong>${sys.guidance}</strong></span>
    </div>
  `;

  briefingPrevBtn.disabled = level.briefingIndex === 0;
  const isLast = level.briefingIndex === SYSTEM_ORDER.length - 1;
  if (level.hasCompletedBriefing) {
    briefingNextBtn.textContent = isLast
      ? `RESUME LEVEL ${level.currentLevel}`
      : "NEXT SYSTEM";
    briefingSkipBtn.textContent = "CLOSE GUIDE";
  } else {
    briefingNextBtn.textContent = isLast
      ? `START LEVEL ${level.currentLevel}`
      : "NEXT SYSTEM";
    briefingSkipBtn.textContent = "SKIP GUIDE";
  }

  renderMissionBanner();
}

function renderTutorialCallout() {
  const { level, systems } = game;
  if (level.briefingOpen || level.tutorialDismissed ||
      level.stage === STAGES.COMPLETE || level.stage === STAGES.FAILED ||
      level.stage === STAGES.FREEPLAY) {
    tutorialCallout.hidden = true;
    return;
  }

  let step = "";
  let title = "";
  let body = "";

  if (level.currentLevel === 3) {
    step = "LEVEL 3 · EMERGENCY";
    title = "Prioritize critical systems";
    if (!systems.oxygen.active) {
      body = "Activate Oxygen first. It supports life and air circulation under the 60 kWh rescue cap.";
    } else if (!systems.lighting.active) {
      body = "Restore Lighting before the time-sensitive failure window. It costs 14 kWh but is required for rescue survival.";
    } else if (!systems.security.active) {
      body = "Activate Security to protect the shelter. Shut off Heating and Communications if reserve pressure rises.";
    } else if (systems.communications.active) {
      body = "Switch off Communications immediately. Use the cards to redistribute limited power to critical systems.";
    } else {
      body = "Monitor the shortage periods and environmental indicators. Hold critical operations stable for 60 seconds.";
    }
  } else if (level.currentLevel === 2) {
    if (level.stage === STAGES.ACTIVATE_ESSENTIALS) {
      if (!systems.oxygen.active) {
        step = "LEVEL 2 · STEP 1";
        title = "Restore Oxygen first";
        body = "Cold-snap reserve is 66 kWh with a strict 70 kWh cap. Oxygen costs 18 kWh; the meter must stay above zero.";
      } else if (!systems.lighting.active) {
        step = "LEVEL 2 · STEP 2";
        title = "Light the storm shelter";
        body = "Lighting costs 14 kWh to start and 0.6 kWh/min to run. Activate it to preserve visibility during the brownout.";
      } else if (!systems.security.active) {
        step = "LEVEL 2 · STEP 3";
        title = "Secure the perimeter";
        body = "Security costs 30 kWh and is essential. Then activate Heating to stabilize the cold environment.";
      } else if (!systems.heating.active) {
        step = "LEVEL 2 · STEP 4";
        title = "Switch on low-power Heating";
        body = "Heating has no startup cost in this storm mode and adds 1.2 kWh/min. It is required to maintain safe temperature.";
      } else if (!systems.temperature.active) {
        step = "LEVEL 2 · STEP 5";
        title = "Activate Temperature Control";
        body = "Temperature Control consumes 0.7 kWh/min. Pair it with Heating to raise the shelter from 4°C toward a safe 18°C.";
      } else if (!systems.ventilation.active) {
        step = "LEVEL 2 · STEP 6";
        title = "Activate Ventilation";
        body = "Ventilation consumes 0.5 kWh/min but raises air quality from 62% to 98%. It is required for the environmental survival hold.";
      } else if (systems.communications.active) {
        step = "LEVEL 2 · STEP 7";
        title = "Switch off Communications";
        body = "The radio is a secondary switch. Turn it off to remove unnecessary drain and enter the 45-second survival hold.";
      }
    } else if (level.stage === STAGES.MAINTAIN_SURVIVAL) {
      step = "LEVEL 2 · STEP 6";
      title = "Watch the 70 kWh battery cap";
      body = "Keep Oxygen, Lighting, Security, and Heating online. Communications must stay offline for the full 45-second hold.";
    }
  } else
  if (level.stage === STAGES.ACTIVATE_ESSENTIALS) {
    if (!systems.oxygen.active) {
      step = "TUTORIAL · STEP 1";
      title = "Start with the Oxygen switch";
      body = "This is your first power switch. It highlights with a teal beacon. Clicking the card or pressing E at the beacon activates it for 18 kWh startup cost.";
    } else if (!systems.lighting.active) {
      step = "TUTORIAL · STEP 2";
      title = "Turn on Lighting";
      body = "The battery bar is your energy reserve. Activating Lighting uses 14 kWh now and adds a small continuous drain of 0.6 kWh/min.";
    } else if (!systems.security.active) {
      step = "TUTORIAL · STEP 3";
      title = "Restore the Security system";
      body = "Security costs 30 kWh to activate and 1.2 kWh/min while online. Keep all essential systems online; the battery depletes when draw exceeds reserve.";
    }
  } else if (level.stage === STAGES.DEACTIVATE_UNNECESSARY) {
    step = "TUTORIAL · STEP 4";
    title = "Switch off Heating";
    body = "Heating is optional tonight. Its switch is highlighted amber: deactivate it to restore 26 kWh startup reserve and stop its 2.0 kWh/min drain.";
  } else if (level.stage === STAGES.MAINTAIN_SURVIVAL) {
    step = "TUTORIAL · STEP 5";
    title = "Watch the battery and hold";
    body = "The footer battery indicator shows reserve percentage. Keep the 3 essentials online, keep optionals off, and maintain the conditions for 30 seconds.";
  }

  tutorialCallout.hidden = !title;
  if (!title) return;
  tutorialStep.textContent = step;
  tutorialTitle.textContent = title;
  tutorialBody.textContent = body;
}

function closeBriefing() {
  game.level.briefingOpen = false;
  game.level.hasCompletedBriefing = true;
  game.level.tutorialDismissed = false;
  if (game.level.stage === STAGES.ACTIVATE_ESSENTIALS && game.elapsed === 0) {
    game.feedback = "ACTIVATE ESSENTIAL SYSTEMS · OXYGEN, LIGHTING & SECURITY";
  }
  renderBriefing();
  updateLevelProgression();
  updateHud();
  renderTutorialCallout();
}

function showResultOverlay(won) {
  resultOverlay.hidden = false;
  game.level.paused = false;
  if (won) {
    resultReplayBtn.textContent =
      game.level.currentLevel === 3 ? "REPLAY LEVEL 3" :
      game.level.currentLevel === 2 ? "REPLAY LEVEL 2" :
      "REPLAY LEVEL 1";
    if (game.level.currentLevel === 1) {
      game.level.level2Unlocked = true;
      try {
        window.localStorage.setItem("haven07-level2-unlocked", "true");
      } catch {
        // Progress remains available for this session if storage is unavailable.
      }
      resultEyebrow.textContent = "LEVEL 01 COMPLETE";
      resultTitle.textContent = "Survival Conditions Maintained";
      resultSummary.textContent =
        "You introduced yourself to Haven 07's grid, activated all essential life-support systems, shut down unnecessary high-drain equipment, and maintained stable survival conditions.";
      resultLevel2Btn.hidden = false;
      resultLevel2Btn.disabled = false;
      resultLevel2Btn.textContent = "ENTER LEVEL 2";
      resultLevel3Btn.hidden = true;
      updateMenuState();
    } else if (game.level.currentLevel === 2) {
      game.level.level3Unlocked = true;
      try {
        window.localStorage.setItem("haven07-level3-unlocked", "true");
      } catch {
        // Progress remains available for this session if storage is unavailable.
      }
      resultEyebrow.textContent = "LEVEL 02 COMPLETE";
      resultTitle.textContent = "Essential Operations Balanced";
      resultSummary.textContent =
        "You balanced Heating, Temperature Control, Ventilation, lighting, and life support while keeping Communications offline and staying within the strict 70 kWh reserve cap.";
      resultLevel2Btn.hidden = true;
      resultLevel3Btn.hidden = false;
      updateMenuState();
    } else {
      resultEyebrow.textContent = "LEVEL 03 COMPLETE";
      resultTitle.textContent = "Rescue Operations Maintained";
      resultSummary.textContent =
        "You prioritized critical life support, restored time-sensitive failures, managed fluctuating temperature and air quality, and held the shelter until rescue.";
      resultLevel2Btn.hidden = true;
      resultLevel3Btn.hidden = true;
    }
    resultContinueBtn.hidden = false;
    const activeCount = Object.values(game.systems).filter((system) => system.active).length;
    const holdGoal = game.level.currentLevel === 3 ? LEVEL3_RESCUE_GOAL :
      game.level.currentLevel === 2 ? LEVEL2_SURVIVAL_GOAL : LEVEL1_SURVIVAL_GOAL;
    const cap = getEnergyCap();
    resultStats.innerHTML = `
      <div class="result-stat"><span>SURVIVAL TIME</span><strong>${formatDuration(game.elapsed)}</strong></div>
      <div class="result-stat"><span>ENERGY REMAINING</span><strong>${game.energy.toFixed(1)} / ${cap} kWh</strong></div>
      <div class="result-stat"><span>ACTIVE SYSTEMS</span><strong>${activeCount} / ${game.level.currentLevel === 2 || game.level.currentLevel === 3 ? 7 : 5} ACTIVE</strong></div>
      <div class="result-stat"><span>CONSERVATION CREDITS</span><strong>+${game.conservationCredits}</strong></div>
      <div class="result-stat"><span>SURVIVAL HOLD</span><strong>${holdGoal} / ${holdGoal}s</strong></div>
      <div class="result-stat"><span>ENERGY EFFICIENCY</span><strong>${calculateEfficiencyScore()}%</strong></div>
      <div class="result-stat"><span>SURVIVAL SCORE</span><strong>${calculateSurvivalScore().toLocaleString()}</strong></div>
      <div class="result-stat"><span>SESSION HIGH SCORE</span><strong>${game.highestScore.toLocaleString()}</strong></div>
    `;
  } else {
    resultReplayBtn.textContent =
      game.level.currentLevel === 3 ? "RETRY LEVEL 3" :
      game.level.currentLevel === 2 ? "RETRY LEVEL 2" :
      "RETRY LEVEL 1";
    resultEyebrow.textContent = "SHELTER BLACKOUT";
    resultTitle.textContent = "Energy Reserve Depleted";
    resultSummary.textContent = game.level.currentLevel === 3
      ? "The rescue reserve reached zero. Keep Oxygen, Lighting, and Security prioritized, restore failures immediately, and shut down Communications."
      : game.level.currentLevel === 2
        ? "The Level 2 cold-snap reserve reached zero. Keep Heating, Oxygen, Lighting, and Security balanced while Communications remains offline."
        : "Haven 07 ran out of battery power before survival stability was reached. Remember to deactivate optional systems like Heating (2.0 kWh/min) to recover startup energy and stop waste.";
    resultContinueBtn.hidden = true;
    resultLevel2Btn.hidden = true;
    resultLevel3Btn.hidden = true;
    const holdGoal = game.level.currentLevel === 3 ? LEVEL3_RESCUE_GOAL :
      game.level.currentLevel === 2 ? LEVEL2_SURVIVAL_GOAL : LEVEL1_SURVIVAL_GOAL;
    resultStats.innerHTML = `
      <div class="result-stat"><span>TIME SURVIVED</span><strong>${formatDuration(game.elapsed)}</strong></div>
      <div class="result-stat"><span>SURVIVAL HOLD</span><strong>${Math.floor(game.level.survivalHoldTime)} / ${holdGoal}s</strong></div>
      <div class="result-stat"><span>SURVIVAL SCORE</span><strong>${calculateSurvivalScore().toLocaleString()}</strong></div>
      <div class="result-stat"><span>SESSION HIGH SCORE</span><strong>${game.highestScore.toLocaleString()}</strong></div>
    `;
  }
  renderMissionBanner();
}

function startLevel3Emergency() {
  const types = ["battery", "oxygen", "temperature", "communications"];
  const type = types[Math.floor(Math.random() * types.length)];
  const emergency = {
    type,
    until: game.elapsed + 9,
    startedAt: game.elapsed,
  };

  if (type === "battery") {
    emergency.label = "SUDDEN BATTERY DRAIN";
    emergency.message = "URGENT: Battery surge detected. Shut down Heating and Communications.";
    game.energy = Math.max(0, game.energy - 8);
  } else if (type === "oxygen") {
    emergency.label = "OXYGEN SYSTEM FAILURE";
    emergency.message = "URGENT: Oxygen generator offline. Reactivate Oxygen immediately.";
    game.systems.oxygen.active = false;
  } else if (type === "temperature") {
    emergency.label = "TEMPERATURE EMERGENCY";
    emergency.message = "URGENT: Thermal spike detected. Activate Heating and Temperature Control.";
  } else {
    emergency.label = "COMMUNICATIONS INTERRUPTED";
    emergency.message = "URGENT: Comms link unstable. Keep Communications offline.";
    game.systems.communications.active = false;
  }

  game.level.activeEmergency = emergency;
  game.level.emergencyResponseTimer = 0;
  game.feedback = emergency.message;
  updateHud();
}

function resolveLevel3Emergency(deltaTime) {
  const emergency = game.level.activeEmergency;
  if (!emergency) return;

  let resolved = false;
  if (emergency.type === "battery") {
    if (!game.systems.heating.active && !game.systems.communications.active) {
      game.level.emergencyResponseTimer += deltaTime;
      if (game.level.emergencyResponseTimer >= 2) resolved = true;
    } else {
      game.level.emergencyResponseTimer = 0;
    }
  } else if (emergency.type === "oxygen") {
    resolved = game.systems.oxygen.active;
  } else if (emergency.type === "temperature") {
    resolved = game.systems.heating.active &&
      game.systems.temperature.active &&
      game.environment.temperature >= 14 &&
      game.environment.temperature <= 24;
  } else if (emergency.type === "communications") {
    if (!game.systems.communications.active) {
      game.level.emergencyResponseTimer += deltaTime;
      if (game.level.emergencyResponseTimer >= 3) resolved = true;
    } else {
      game.systems.communications.active = false;
      game.feedback = "COMMUNICATIONS INTERRUPTED · SWITCH REMAINS OFF";
    }
  }

  if (resolved || game.elapsed >= emergency.until) {
    if (resolved) {
      game.conservationCredits += 2;
      game.feedback = `${emergency.label} · EMERGENCY CONTROLLED · +2 CREDITS`;
    } else {
      game.feedback = `${emergency.label} · RESPONSE WINDOW CLOSED`;
    }
    game.level.activeEmergency = null;
    game.level.emergencyResponseTimer = 0;
    game.level.nextEmergencyAt = game.elapsed + 11 + Math.random() * 8;
  }
}

function update(deltaTime) {
  game.visualTime += deltaTime;
  if (isSimulationPaused()) {
    updateNearbySystem();
    return;
  }

  game.elapsed += deltaTime;
  if (game.level.currentLevel === 3) {
    const elapsed = game.elapsed;
    game.level.shortageActive =
      (elapsed >= 8 && elapsed < 14) ||
      (elapsed >= 24 && elapsed < 31) ||
      (elapsed >= 43 && elapsed < 50);

    if (!game.level.activeEmergency && elapsed >= game.level.nextEmergencyAt) {
      startLevel3Emergency();
    }
    resolveLevel3Emergency(deltaTime);

    const emergency = game.level.activeEmergency;
    const temperatureTarget =
      emergency && emergency.type === "temperature"
        ? (Math.sin(elapsed * 1.7) > 0 ? 28 : 7)
        : (game.systems.heating.active && game.systems.temperature.active ? 18 : 12);
    const airTarget = game.systems.oxygen.active &&
      game.systems.ventilation.active ? 96 : 70;
    game.environment.temperature +=
      (temperatureTarget - game.environment.temperature) * Math.min(1, deltaTime * .22);
    game.environment.airQuality +=
      (airTarget - game.environment.airQuality) * Math.min(1, deltaTime * .18);
  }
  if (game.level.currentLevel === 2) {
    const elapsed = game.elapsed;

    game.level.shortageActive = (elapsed >= 10 && elapsed < 16) ||
      (elapsed >= 29 && elapsed < 35);
    game.level.rechargeAvailable = ((elapsed >= 16 && elapsed < 21) ||
      (elapsed >= 35 && elapsed < 40)) && !game.level.rechargeCollected;

    if (elapsed >= 8 && !game.level.maintenanceComplete) {
      game.level.maintenanceRequired = true;
      if (game.systems.temperature.active && game.systems.ventilation.active) {
        game.level.maintenanceTimer += deltaTime;
        if (game.level.maintenanceTimer >= 3) {
          game.level.maintenanceComplete = true;
          game.level.maintenanceRequired = false;
          game.conservationCredits += 1;
          game.feedback = "MAINTENANCE COMPLETE · +1 EFFICIENCY CREDIT";
        }
      } else {
        game.level.maintenanceTimer = 0;
      }
    }

    if (elapsed >= 22 && elapsed < 28 && game.level.failureId === null) {
      game.level.failureId = "lighting";
      game.systems.lighting.active = false;
      game.feedback = "LIGHTING FAILURE · REACTIVATE IMMEDIATELY";
    }
    if (elapsed >= 28 && game.level.failureId === "lighting") {
      game.level.failureId = null;
      game.feedback = "LIGHTING CIRCUIT RESTORE CHECK COMPLETE";
    }
  }

  const systems = Object.values(game.systems);
  const activeDrain = systems.reduce(
    (total, system) => total + (system.active ? system.drainPerMinute : 0), 0
  );
  if (game.level.powerSavingMode) {
    game.level.powerSavingRemaining -= deltaTime;
    if (game.level.powerSavingRemaining <= 0) {
      game.level.powerSavingMode = false;
      game.level.powerSavingRemaining = 0;
      game.feedback = "POWER-SAVING MODE ENDED";
    }
  }
  const savingMultiplier = game.level.powerSavingMode ? .75 : 1;
  const optionalPenalty = game.level.currentLevel === 3
    ? systems.filter((system) => !system.essential && system.active).length * .6
    : game.level.currentLevel === 2
      ? systems.filter((system) => !system.essential && system.active).length * .35
      : 0;
  const pressureDrain =
    game.level.currentLevel === 2 && game.level.shortageActive ? 1.5 :
    game.level.currentLevel === 3 && game.level.shortageActive ? 2.2 :
    game.level.currentLevel === 3 &&
      game.level.activeEmergency &&
      game.level.activeEmergency.type === "battery" ? 3.5 : 0;
  const adjustedDrain =
    (activeDrain * savingMultiplier) + pressureDrain + optionalPenalty;
  game.energy = Math.max(0, game.energy - adjustedDrain * deltaTime / 60);
  calculateEfficiencyScore();

  if (game.level.currentLevel === 2) {
    const temperatureTarget =
      game.systems.heating.active && game.systems.temperature.active ? 18 : 4;
    const airTarget =
      game.systems.oxygen.active && game.systems.ventilation.active ? 98 : 62;
    const temperatureStep = (temperatureTarget - game.environment.temperature) *
      Math.min(1, deltaTime * .32);
    const airStep = (airTarget - game.environment.airQuality) *
      Math.min(1, deltaTime * .24);
    game.environment.temperature += temperatureStep;
    game.environment.airQuality += airStep;
  }

  const efficient = areSurvivalConditionsMet();
  if (efficient) {
    game.efficientTime += deltaTime;
    if (game.efficientTime >= CONSERVATION_INTERVAL) {
      const creditsEarned = Math.floor(game.efficientTime / CONSERVATION_INTERVAL);
      game.efficientTime %= CONSERVATION_INTERVAL;
      game.conservationCredits += creditsEarned;
      game.feedback = `CONSERVATION BONUS · +${creditsEarned} CREDIT${creditsEarned === 1 ? "" : "S"}`;
    }
    if (game.level.stage === STAGES.MAINTAIN_SURVIVAL) {
      game.level.survivalHoldTime += deltaTime;
    }
  } else {
    game.efficientTime = 0;
    if (game.level.stage === STAGES.MAINTAIN_SURVIVAL) {
      game.level.survivalHoldTime = 0;
    }
  }

  const player = game.player;
  let dx = 0;
  let dy = 0;
  if (keys.has("ArrowLeft") || keys.has("a")) dx -= 1;
  if (keys.has("ArrowRight") || keys.has("d")) dx += 1;
  if (keys.has("ArrowUp") || keys.has("w")) dy -= 1;
  if (keys.has("ArrowDown") || keys.has("s")) dy += 1;

  if (dx || dy) {
    const length = Math.hypot(dx, dy);
    dx = (dx / length) * PLAYER.speed * deltaTime;
    dy = (dy / length) * PLAYER.speed * deltaTime;
    if (dx) player.facing = Math.sign(dx);
  }

  player.moving = false;
  player.blocked = false;
  const canMoveX = dx && canMoveTo(player.x + dx, player.y);
  const canMoveY = dy && canMoveTo(player.x, player.y + dy);
  if (canMoveX) {
    player.x += dx;
    player.moving = true;
  }
  if (canMoveY) {
    player.y += dy;
    player.moving = true;
  }
  if ((dx && !canMoveX) || (dy && !canMoveY)) {
    player.blocked = true;
  }
  if (player.moving) {
    player.walkTime += deltaTime * 10;
  } else {
    player.walkTime += deltaTime * 2;
  }
  if (player.interactionTime > 0) {
    player.interactionTime -= deltaTime;
  }

  updateLevelProgression();
  updateNearbySystem();
}

function canMoveTo(x, y) {
  const left = x - PLAYER.halfWidth + PLAYER.collisionInsetX;
  const right = x + PLAYER.halfWidth - PLAYER.collisionInsetX;
  const top = y + PLAYER.topOffset + PLAYER.collisionInsetTop;
  const bottom = y + PLAYER.bottomOffset - PLAYER.collisionInsetBottom;

  if (
    left < 12 ||
    right > WORLD.width - 12 ||
    top < 20 ||
    bottom > WORLD.height - 8
  ) {
    return false;
  }

  return !obstacles.some((obstacle) =>
    right > obstacle.x &&
    left < obstacle.x + obstacle.width &&
    bottom > obstacle.y &&
    top < obstacle.y + obstacle.height
  );
}

function updateNearbySystem() {
  let nearest = null;
  let nearestDistance = Infinity;
  for (const station of systemStations) {
    const distance = Math.hypot(game.player.x - station.x, game.player.y - station.y);
    if (distance < nearestDistance) {
      nearest = station;
      nearestDistance = distance;
    }
  }

  game.nearbySystem = nearestDistance <= 58 ? nearest : null;
  if (game.player.blocked) {
    interactionHint.innerHTML = "<kbd>!</kbd> COLLISION · ENVIRONMENT BLOCKED";
    interactionHint.hidden = false;
  }
  if (game.nearbySystem && !isSimulationPaused() && !game.player.blocked) {
    const system = game.systems[game.nearbySystem.id];
    const roleTag = system.essential ? "ESSENTIAL" : "OPTIONAL";
    const costTag = system.active ? `+${system.startupCost} kWh` : `-${system.startupCost} kWh`;
    const prompt = `${system.active ? "DEACTIVATE" : "ACTIVATE"} ${game.nearbySystem.name} · ${roleTag} (${costTag})`;
    if (interactionHint.dataset.prompt !== prompt) {
      interactionHint.innerHTML = `<kbd>E</kbd> ${prompt}`;
      interactionHint.dataset.prompt = prompt;
    }
    interactionHint.hidden = false;
  } else if (!game.player.blocked) {
    interactionHint.hidden = true;
  }

  const nearbyId = game.nearbySystem ? game.nearbySystem.id : null;
  systemButtons.forEach((button) => {
    button.classList.toggle("is-nearby", button.dataset.system === nearbyId);
  });
}

function interactWithNearbySystem() {
  if (!game.nearbySystem) return;
  game.player.interactionTime = .55;
  game.feedback = `${game.systems[game.nearbySystem.id].name} · INTERACTION READY`;
  toggleSystem(game.nearbySystem.id);
}

function calculateEfficiencyScore() {
  const essentialsOnline = areAllEssentialsOnline();
  const optionalsActive = Object.values(game.systems)
    .filter((system) => !system.essential)
    .filter((system) => system.active).length;
  const score = 100 - (optionalsActive * 8) -
    (game.level.currentLevel === 3 && game.level.activeEmergency ? 10 : 0);
  game.level.efficiencyScore = essentialsOnline
    ? Math.max(0, score)
    : Math.max(0, score - 20);
  return game.level.efficiencyScore;
}

function toggleSystem(id) {
  if (isSimulationPaused()) return;
  game.player.interactionTime = .55;
  const system = game.systems[id];
  if (!system) {
    game.feedback = "SYSTEM UNAVAILABLE · POWER STATE UNCHANGED";
    updateHud();
    return;
  }

  const systemButton = document.querySelector(`[data-system="${id}"]`);
  if (systemButton) {
    systemButton.classList.remove("is-switching");
    void systemButton.offsetWidth;
    systemButton.classList.add("is-switching");
    window.setTimeout(() => systemButton.classList.remove("is-switching"), 280);
  }

  if (system.active) {
    playSwitchSound(false);
    system.active = false;
    game.energy = Math.min(getEnergyCap(), game.energy + system.startupCost);
    game.feedback = `${system.name} OFFLINE · ${system.startupCost} kWh STARTUP COST RESTORED`;
    if (!system.essential) {
      game.level.correctPriorityActions += 1;
      game.level.efficiencySwitches += 1;
      game.conservationCredits += 1;
      game.feedback = `${system.name} SHUT DOWN · +1 EFFICIENCY CREDIT`;
    }
    if (game.level.currentLevel === 2 && id === "communications") {
      game.level.efficiencySwitches += 1;
      game.conservationCredits += 1;
      game.feedback = "COMMS SHUT DOWN · +1 EFFICIENCY CREDIT";
    }
  } else if (game.energy >= system.startupCost) {
    if (game.level.currentLevel === 3 &&
        game.level.activeEmergency &&
        game.level.activeEmergency.type === "communications" &&
        id === "communications") {
      game.feedback = "COMMUNICATIONS INTERRUPTED · KEEP THE LINK OFF";
      updateHud();
      updateNearbySystem();
      return;
    }
    playSwitchSound(true);
    system.active = true;
    game.energy = Math.max(0, game.energy - system.startupCost);
    game.feedback = `${system.name} ONLINE · ${system.startupCost} kWh STARTUP COST`;
    if (game.level.currentLevel === 3 &&
        id === game.level.emergencyFailure) {
      game.level.emergencyFailure = null;
      game.conservationCredits += 2;
      game.feedback = `${system.name} RESTORED · +2 RESPONSE CREDITS`;
    }
  } else {
    game.feedback = `INSUFFICIENT ENERGY · ${system.name} NEEDS ${system.startupCost} kWh`;
  }

  updateLevelProgression();
  updateHud();
  updateNearbySystem();
  renderTutorialCallout();
}

function normalizeKey(key) {
  return key.length === 1 ? key.toLowerCase() : key;
}

function playSwitchSound(active) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioContext ||= new AudioContextClass();
    if (audioContext.state === "suspended") audioContext.resume();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(active ? 520 : 330, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      active ? 760 : 220,
      audioContext.currentTime + .09
    );
    gain.gain.setValueAtTime(.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.05, audioContext.currentTime + .012);
    gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + .12);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + .13);
  } catch {
    // Audio is optional; gameplay remains unaffected.
  }
}

function drawBackground() {
  const sky = context.createLinearGradient(0, 0, 0, WORLD.height);
  sky.addColorStop(0, "#10262f");
  sky.addColorStop(.58, "#0b1b23");
  sky.addColorStop(1, "#071218");
  context.fillStyle = sky;
  context.fillRect(0, 0, WORLD.width, WORLD.height);

  stars.forEach((star) => {
    const shimmer = .48 + Math.sin(game.visualTime * 1.4 + star.phase) * .22;
    context.globalAlpha = shimmer;
    context.fillStyle = "#b5e6db";
    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fill();
  });
  context.globalAlpha = 1;

  context.fillStyle = "#10242b";
  context.beginPath();
  context.moveTo(0, 265);
  context.lineTo(115, 196);
  context.lineTo(218, 263);
  context.lineTo(350, 181);
  context.lineTo(478, 259);
  context.lineTo(608, 198);
  context.lineTo(766, 265);
  context.lineTo(870, 207);
  context.lineTo(960, 252);
  context.lineTo(960, 390);
  context.lineTo(0, 390);
  context.closePath();
  context.fill();

  context.fillStyle = "#0b1a20";
  context.fillRect(0, 348, WORLD.width, 92);
  context.strokeStyle = "rgba(70, 139, 137, .13)";
  context.lineWidth = 1;
  for (let x = 0; x <= WORLD.width; x += 48) {
    context.beginPath();
    context.moveTo(x, 350);
    context.lineTo(x, WORLD.height);
    context.stroke();
  }
  for (let y = 360; y <= WORLD.height; y += 24) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(WORLD.width, y);
    context.stroke();
  }

  context.fillStyle = "rgba(72, 196, 176, .08)";
  context.fillRect(0, 346, WORLD.width, 2);
}

function drawGlow(x, y, radius, color, strength) {
  const glow = context.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, color);
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  context.globalAlpha = strength;
  context.fillStyle = glow;
  context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  context.globalAlpha = 1;
}

function drawShelter() {
  context.save();
  context.shadowColor = "rgba(42, 153, 150, .13)";
  context.shadowBlur = 22;
  context.fillStyle = "#132b33";
  context.beginPath();
  context.moveTo(283, 142);
  context.lineTo(354, 96);
  context.lineTo(606, 96);
  context.lineTo(677, 142);
  context.lineTo(677, 349);
  context.lineTo(283, 349);
  context.closePath();
  context.fill();
  context.restore();

  context.strokeStyle = "#315158";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(283, 142);
  context.lineTo(354, 96);
  context.lineTo(606, 96);
  context.lineTo(677, 142);
  context.lineTo(677, 349);
  context.lineTo(283, 349);
  context.closePath();
  context.stroke();

  context.fillStyle = "#0d2028";
  context.fillRect(300, 158, 360, 185);
  context.strokeStyle = "#25444a";
  context.lineWidth = 1;
  context.strokeRect(300, 158, 360, 185);

  context.fillStyle = "#1d3c42";
  context.fillRect(326, 177, 115, 112);
  context.fillRect(519, 177, 115, 112);
  context.fillStyle = "#0b1b22";
  context.fillRect(332, 183, 103, 100);
  context.fillRect(525, 183, 103, 100);
  context.strokeStyle = "rgba(111, 213, 201, .34)";
  context.strokeRect(332, 183, 103, 100);
  context.strokeRect(525, 183, 103, 100);

  context.fillStyle = "rgba(73, 185, 176, .12)";
  context.fillRect(337, 188, 94, 90);
  context.fillRect(530, 188, 93, 90);

  context.fillStyle = "#385961";
  context.fillRect(292, 143, 376, 6);
  context.fillStyle = "#64cfc4";
  context.fillRect(311, 145, 24, 2);
  context.fillRect(625, 145, 24, 2);

  context.strokeStyle = "#2b5960";
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(298, 322); context.lineTo(661, 322);
  context.moveTo(312, 339); context.lineTo(648, 339);
  context.stroke();

  context.fillStyle = "#172f35";
  context.fillRect(296, 349, 369, 9);
  context.fillStyle = "#59bdb2";
  context.fillRect(449, 354, 62, 3);
}

function drawCommunicationsSystem() {
  const active = game.systems.communications.active;
  const color = active ? "#7edbd5" : "#536a70";
  drawGlow(125, 137, 58, active ? "rgba(47, 183, 190, .32)" : "rgba(50, 75, 81, .1)", active ? .75 : .3);

  context.strokeStyle = "#49666b";
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(125, 151);
  context.lineTo(125, 329);
  context.stroke();

  context.save();
  context.translate(125, 139);
  context.strokeStyle = color;
  context.lineWidth = 3;
  context.beginPath();
  context.arc(0, 0, 17, Math.PI * 1.15, Math.PI * 1.85);
  context.stroke();
  context.beginPath();
  context.arc(0, 0, 10, Math.PI * 1.2, Math.PI * 1.8);
  context.stroke();
  context.fillStyle = "#203d45";
  context.beginPath();
  context.arc(0, 0, 6, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = color;
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = active ? "#a5fff0" : "#657b80";
  context.beginPath();
  context.arc(0, 0, 2.5, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawHeatingSystem() {
  const active = game.systems.heating.active;
  const heatColor = active ? "#f2a66c" : "#59676b";
  drawGlow(197, 317, 76, active ? "rgba(241, 134, 83, .25)" : "rgba(45, 70, 77, .08)", active ? .85 : .3);
  context.fillStyle = "#142a31";
  context.beginPath();
  context.roundRect(126, 289, 128, 38, 5);
  context.fill();
  context.strokeStyle = active ? "#d48b5e" : "#41575d";
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = active ? "#734d3e" : "#253c43";
  context.fillRect(135, 296, 108, 24);
  context.strokeStyle = heatColor;
  context.lineWidth = 2;
  for (let x = 143; x <= 235; x += 13) {
    context.beginPath();
    context.moveTo(x, 298);
    context.lineTo(x, 318);
    context.stroke();
  }
  context.fillStyle = active ? "#ffd19a" : "#53676b";
  context.beginPath();
  context.arc(249, 308, 3, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#65777a";
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(155, 327); context.lineTo(151, 342);
  context.moveTo(226, 327); context.lineTo(230, 342);
  context.stroke();
}

function drawOxygenGenerator() {
  const active = game.systems.oxygen.active;
  drawGlow(741, 292, 54, active ? "rgba(66, 201, 208, .26)" : "rgba(45, 70, 77, .08)", active ? .75 : .3);
  context.strokeStyle = active ? "#4eb4c2" : "#465b60";
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(681, 320);
  context.lineTo(705, 320);
  context.lineTo(705, 299);
  context.lineTo(718, 299);
  context.moveTo(761, 299);
  context.lineTo(787, 299);
  context.lineTo(787, 319);
  context.lineTo(812, 319);
  context.stroke();
  context.fillStyle = "#142e36";
  context.beginPath();
  context.roundRect(718, 266, 44, 50, 8);
  context.fill();
  context.strokeStyle = active ? "#5ac5c7" : "#465b60";
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = active ? "#72e0d1" : "#53676b";
  context.fillRect(725, 274, 30, 3);
  context.fillStyle = "#bfece3";
  context.font = "700 11px Segoe UI, sans-serif";
  context.textAlign = "center";
  context.fillText("O2", 740, 295);
  context.strokeStyle = active ? "#70d8cb" : "#53676b";
  context.lineWidth = 2;
  context.beginPath();
  context.arc(740, 305, 5, game.visualTime, game.visualTime + Math.PI * 1.6);
  context.stroke();
  if (active) {
    context.fillStyle = "rgba(155, 242, 226, .8)";
    context.beginPath();
    context.arc(728, 258 - (game.visualTime * 8 % 18), 2, 0, Math.PI * 2);
    context.arc(746, 255 - (game.visualTime * 6 % 20), 1.5, 0, Math.PI * 2);
    context.arc(758, 260 - (game.visualTime * 7 % 17), 2, 0, Math.PI * 2);
    context.fill();
  }
}

function drawLightingSystem() {
  const active = game.systems.lighting.active;
  drawGlow(741, 230, 64, active ? "rgba(208, 202, 129, .22)" : "rgba(45, 70, 77, .06)", active ? .7 : .25);
  context.fillStyle = "#172f35";
  context.fillRect(690, 183, 102, 117);
  context.strokeStyle = "#345158";
  context.lineWidth = 2;
  context.strokeRect(690, 183, 102, 117);

  [201, 240, 278].forEach((y) => {
    context.fillStyle = "#253c41";
    context.fillRect(699, y, 84, 8);
    context.fillStyle = active ? "#f1df9b" : "#5c6969";
    context.fillRect(705, y + 2, 72, 3);
    if (active) {
      const beam = context.createLinearGradient(0, y + 9, 0, y + 28);
      beam.addColorStop(0, "rgba(243, 224, 149, .19)");
      beam.addColorStop(1, "rgba(243, 224, 149, 0)");
      context.fillStyle = beam;
      context.fillRect(704, y + 9, 74, 19);
    }
  });
}

function drawSecuritySystem() {
  const active = game.systems.security.active;
  context.save();
  context.strokeStyle = active ? "rgba(86, 201, 220, .34)" : "rgba(77, 104, 111, .14)";
  context.lineWidth = 2;
  context.setLineDash([5, 7]);
  context.beginPath();
  context.ellipse(480, 263, 426, 182, 0, Math.PI, Math.PI * 2);
  context.stroke();
  context.setLineDash([]);
  context.restore();

  [54, 906].forEach((x) => {
    drawGlow(x, 288, 33, active ? "rgba(60, 184, 209, .28)" : "rgba(45, 70, 77, .08)", active ? .75 : .3);
    context.fillStyle = "#203b43";
    context.fillRect(x - 8, 278, 16, 56);
    context.fillStyle = active ? "#61d5df" : "#52686d";
    context.beginPath();
    context.arc(x, 278, 8, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = active ? "rgba(97, 213, 223, .65)" : "#53676b";
    context.fillRect(x - 2, 286, 4, 33);
  });
}

function drawPowerCore() {
  const activeCount = Object.values(game.systems).filter((system) => system.active).length;
  const strength = .35 + activeCount * .13;
  drawGlow(480, 240, 145, `rgba(51, 210, 192, ${Math.min(.3, strength * .28)})`, .9);

  context.fillStyle = "#10252c";
  context.beginPath();
  context.roundRect(453, 159, 54, 173, 13);
  context.fill();
  context.strokeStyle = "#43767a";
  context.lineWidth = 2;
  context.stroke();

  context.fillStyle = "#193941";
  context.beginPath();
  context.roundRect(463, 177, 34, 135, 14);
  context.fill();

  for (let ring = 0; ring < 4; ring += 1) {
    const y = 198 + ring * 31;
    context.strokeStyle = `rgba(104, 230, 207, ${.25 + strength * .27})`;
    context.lineWidth = 2;
    context.beginPath();
    context.ellipse(480, y, 23 + Math.sin(game.visualTime * 1.5 + ring) * 2, 7, 0, 0, Math.PI * 2);
    context.stroke();
  }
  context.fillStyle = "#b6ffe6";
  context.shadowColor = "#54e1c4";
  context.shadowBlur = 18;
  context.beginPath();
  context.arc(480, 241, 11 + Math.sin(game.visualTime * 2) * 1.5, 0, Math.PI * 2);
  context.fill();
  context.shadowBlur = 0;

  context.strokeStyle = "#387179";
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(480, 159); context.lineTo(480, 142);
  context.moveTo(453, 244); context.lineTo(431, 244);
  context.moveTo(507, 244); context.lineTo(529, 244);
  context.moveTo(480, 332); context.lineTo(480, 349);
  context.stroke();
  context.fillStyle = "#77d9ca";
  context.font = "700 8px Segoe UI, sans-serif";
  context.textAlign = "center";
  context.fillText("CORE", 480, 352);
}

function drawBatteryBank(x, percent) {
  context.fillStyle = "#10252b";
  context.strokeStyle = "#31545a";
  context.lineWidth = 1.5;
  context.beginPath();
  context.roundRect(x, 300, 64, 40, 4);
  context.fill();
  context.stroke();
  context.fillStyle = "#31545a";
  context.fillRect(x + 25, 295, 14, 5);

  const count = 5;
  const cellGap = 3;
  const cellWidth = 9;
  const filled = Math.round(percent / 100 * count);
  for (let index = 0; index < count; index += 1) {
    context.fillStyle = index < filled ? "#55cba8" : "#203940";
    context.fillRect(x + 7 + index * (cellWidth + cellGap), 311, cellWidth, 18);
  }
}

function drawDecorations() {
  const ledPositions = [25, 47, 76, 885, 913, 936];
  ledPositions.forEach((x, index) => {
    context.fillStyle = index % 2 ? "#24666b" : "#397d78";
    context.fillRect(x, 366 + (index % 2) * 4, 8, 2);
  });

  context.strokeStyle = "#28454a";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(267, 341); context.lineTo(286, 341); context.lineTo(286, 317);
  context.moveTo(674, 337); context.lineTo(685, 337); context.lineTo(685, 324);
  context.stroke();

  context.fillStyle = "#182f32";
  [32, 67, 879, 927].forEach((x, index) => {
    context.fillRect(x, 326 - (index % 2) * 8, 17, 18 + (index % 2) * 8);
    context.strokeStyle = "#2f5c55";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(x + 3, 326 - (index % 2) * 8);
    context.lineTo(x + 3, 320 - (index % 2) * 8);
    context.moveTo(x + 8, 326 - (index % 2) * 8);
    context.lineTo(x + 8, 316 - (index % 2) * 8);
    context.moveTo(x + 13, 326 - (index % 2) * 8);
    context.lineTo(x + 13, 320 - (index % 2) * 8);
    context.stroke();
  });
}

function drawPlayer() {
  const { player } = game;
  const step = player.moving ? Math.sin(player.walkTime) * 3 : 0;
  const interactionPulse =
    player.interactionTime > 0
      ? 1 + Math.sin(player.interactionTime * 18) * .12
      : 1;
  context.save();
  context.translate(player.x, player.y);
  context.scale(interactionPulse, interactionPulse);
  if (player.blocked) {
    context.strokeStyle = "rgba(244, 165, 102, .7)";
    context.lineWidth = 2;
    context.beginPath();
    context.arc(0, -8, 24 + Math.sin(game.visualTime * 8) * 3, 0, Math.PI * 2);
    context.stroke();
  }
  context.scale(player.facing, 1);

  context.fillStyle = "rgba(0, 0, 0, .45)";
  context.beginPath();
  context.ellipse(0, 16, 13, 4, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#b77e55";
  context.beginPath();
  context.roundRect(-12, -9, 7, 16, 2);
  context.fill();
  context.fillStyle = "#e2a36e";
  context.beginPath();
  context.roundRect(-8, -11 + step, 6, 14, 2);
  context.roundRect(2, -11 - step, 6, 14, 2);
  context.fill();
  context.fillStyle = "#273a43";
  context.fillRect(-9, 1 + step, 7, 13);
  context.fillRect(2, 1 - step, 7, 13);
  context.fillStyle = "#9bd7c4";
  context.fillRect(-10, 12 + step, 9, 3);
  context.fillRect(1, 12 - step, 9, 3);

  context.fillStyle = "#318d88";
  context.beginPath();
  context.roundRect(-10, -20, 20, 18, 5);
  context.fill();
  context.strokeStyle = "#78d8c4";
  context.lineWidth = 1.5;
  context.stroke();
  context.fillStyle = "#18353b";
  context.fillRect(-2, -17, 7, 3);

  context.strokeStyle = "#e5b184";
  context.lineWidth = 3;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(-8, -15); context.lineTo(-12, -7 - step);
  context.moveTo(8, -15); context.lineTo(12, -7 + step);
  context.stroke();

  context.fillStyle = "#c4e7d8";
  context.beginPath();
  context.arc(0, -26, 8, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#294750";
  context.beginPath();
  context.arc(2, -26, 5.5, -Math.PI / 2, Math.PI / 2);
  context.fill();
  context.fillStyle = "#7debd2";
  context.fillRect(4, -28, 2, 4);
  context.restore();
}

function getGuidedTargets() {
  const targets = [];
  const { level } = game;
  if (level.briefingOpen) {
    const id = SYSTEM_ORDER[level.briefingIndex];
    const sys = game.systems[id];
    targets.push({ id, action: sys.essential ? "ESSENTIAL" : "OPTIONAL", tone: sys.essential ? "teal" : "amber" });
    return targets;
  }

  if (level.currentLevel === 3) {
    if (level.activeEmergency) {
      const emergency = level.activeEmergency;
      if (emergency.type === "battery") {
        if (game.systems.heating.active) {
          targets.push({ id: "heating", action: "CUT POWER", tone: "amber" });
        }
        if (game.systems.communications.active) {
          targets.push({ id: "communications", action: "CUT POWER", tone: "amber" });
        }
      } else if (emergency.type === "oxygen") {
        targets.push({ id: "oxygen", action: "REACTIVATE", tone: "teal" });
      } else if (emergency.type === "temperature") {
        if (!game.systems.heating.active) {
          targets.push({ id: "heating", action: "HEAT ON", tone: "teal" });
        }
        if (!game.systems.temperature.active) {
          targets.push({ id: "temperature", action: "TEMP ON", tone: "teal" });
        }
      } else if (emergency.type === "communications") {
        targets.push({ id: "communications", action: "KEEP OFF", tone: "amber" });
      }
      return targets;
    }
    ["oxygen", "lighting", "security"].forEach((id) => {
      if (!game.systems[id].active) {
        targets.push({ id, action: "CRITICAL", tone: "teal" });
      }
    });
    if (game.systems.communications.active) {
      targets.push({ id: "communications", action: "CUT POWER", tone: "amber" });
    }
    if (game.systems.heating.active) {
      targets.push({ id: "heating", action: "CONSERVE", tone: "amber" });
    }
    return targets;
  }

  if (level.currentLevel === 2) {
    if (level.stage === STAGES.ACTIVATE_ESSENTIALS) {
      const firstEssential = ["oxygen", "lighting", "security"].find(
        (id) => !game.systems[id].active
      );
      if (firstEssential) {
        targets.push({ id: firstEssential, action: "ACTIVATE", tone: "teal" });
      } else if (!game.systems.heating.active) {
        targets.push({ id: "heating", action: "HEAT ON", tone: "teal" });
      } else if (!game.systems.temperature.active) {
        targets.push({ id: "temperature", action: "TEMP ON", tone: "teal" });
      } else if (!game.systems.ventilation.active) {
        targets.push({ id: "ventilation", action: "VENT ON", tone: "teal" });
      } else if (game.systems.communications.active) {
        targets.push({ id: "communications", action: "TURN OFF", tone: "amber" });
      }
    } else if (level.stage === STAGES.MAINTAIN_SURVIVAL) {
      SYSTEM_ORDER.forEach((id) => {
        const sys = game.systems[id];
        if (sys.essential && !sys.active) {
          targets.push({ id, action: "ACTIVATE", tone: "teal" });
        } else if (id === "heating" && !sys.active) {
          targets.push({ id, action: "HEAT ON", tone: "teal" });
        } else if (id === "temperature" && !sys.active) {
          targets.push({ id, action: "TEMP ON", tone: "teal" });
        } else if (id === "ventilation" && !sys.active) {
          targets.push({ id, action: "VENT ON", tone: "teal" });
        } else if (id === "communications" && sys.active) {
          targets.push({ id, action: "TURN OFF", tone: "amber" });
        }
      });
    }
    return targets;
  }

  if (level.stage === STAGES.ACTIVATE_ESSENTIALS) {
    const firstTarget = ["oxygen", "lighting", "security"].find(
      (id) => !game.systems[id].active
    );
    if (firstTarget) {
      targets.push({ id: firstTarget, action: "ACTIVATE", tone: "teal" });
    }
  } else if (level.stage === STAGES.DEACTIVATE_UNNECESSARY) {
    SYSTEM_ORDER.forEach((id) => {
      const sys = game.systems[id];
      if (!sys.essential && sys.active) {
        targets.push({ id, action: "TURN OFF", tone: "amber" });
      }
    });
  } else if (level.stage === STAGES.MAINTAIN_SURVIVAL) {
    SYSTEM_ORDER.forEach((id) => {
      const sys = game.systems[id];
      if (sys.essential && !sys.active) {
        targets.push({ id, action: "ACTIVATE", tone: "teal" });
      } else if (!sys.essential && sys.active) {
        targets.push({ id, action: "TURN OFF", tone: "amber" });
      }
    });
  }
  return targets;
}

function drawGuidanceBeacons() {
  const targets = getGuidedTargets();
  if (targets.length === 0) return;

  const pulse = 0.5 + 0.5 * Math.sin(game.visualTime * 4);
  targets.forEach(({ id, action, tone }) => {
    const station = systemStations.find((item) => item.id === id);
    if (!station) return;
    const x = station.beaconX;
    const y = station.beaconY;
    const stroke = tone === "teal" ? "rgba(110, 240, 208," : "rgba(244, 165, 102,";
    const fill = tone === "teal" ? "#9ff6df" : "#ffd2a3";

    context.save();
    context.strokeStyle = `${stroke} ${0.42 + pulse * 0.45})`;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(x, y, 24 + pulse * 7, 0, Math.PI * 2);
    context.stroke();

    context.fillStyle = "rgba(8, 21, 27, .88)";
    context.strokeStyle = `${stroke} .7)`;
    context.lineWidth = 1;
    const labelWidth = 66;
    const labelX = Math.max(12, Math.min(WORLD.width - labelWidth - 12, x - labelWidth / 2));
    const labelY = Math.max(18, y - 42);
    context.beginPath();
    context.roundRect(labelX, labelY, labelWidth, 16, 4);
    context.fill();
    context.stroke();

    context.fillStyle = fill;
    context.font = "800 8px Segoe UI, sans-serif";
    context.textAlign = "center";
    context.fillText(action, labelX + labelWidth / 2, labelY + 11);
    context.restore();
  });
}

function render() {
  context.clearRect(0, 0, WORLD.width, WORLD.height);
  drawBackground();
  drawSecuritySystem();
  drawShelter();
  drawCommunicationsSystem();
  drawHeatingSystem();
  drawLightingSystem();
  drawOxygenGenerator();
  drawPowerCore();
  drawBatteryBank(377, game.energy);
  drawBatteryBank(519, game.energy);
  drawDecorations();
  drawPlayer();
  drawGuidanceBeacons();
}

function updateHud() {
  const energy = game.energy.toFixed(1);
  const energyCap = getEnergyCap();
  const batteryPercent = Math.round(game.energy / energyCap * 100);
  const activeSystems = Object.values(game.systems).filter((system) => system.active);
  const activeDrain = activeSystems.reduce((total, system) => total + system.drainPerMinute, 0);

  batteryFill.style.width = `${batteryPercent}%`;
  batteryFill.classList.toggle("is-low", game.energy < 20);
  batteryLabel.textContent = energy;
  batteryPercentLabel.textContent = `${batteryPercent}%`;
  availableEnergyLabel.textContent = energy;
  batteryLabel.nextElementSibling.textContent = ` / ${energyCap} kWh`;
  availableEnergyLabel.nextElementSibling.textContent = ` / ${energyCap} kWh`;
  batteryBank.setAttribute("aria-valuenow", energy);
  batteryBank.setAttribute("aria-valuemax", String(energyCap));
  if (storageNote.textContent !== game.feedback) storageNote.textContent = game.feedback;
  const systemCount =
    game.level.currentLevel === 2 || game.level.currentLevel === 3 ? 7 : 5;
  activeCountLabel.textContent = `${activeSystems.length} / ${systemCount} ACTIVE`;
  activeDrawLabel.textContent = `${activeDrain.toFixed(1)} kWh/MIN`;
  conservationCreditsLabel.textContent = String(game.conservationCredits);
  const savingMultiplier = game.level.powerSavingMode ? .75 : 1;
  const optionalPenalty = game.level.currentLevel === 3
    ? activeSystems.filter((system) => !system.essential).length * .6
    : game.level.currentLevel === 2
      ? activeSystems.filter((system) => !system.essential).length * .35
      : 0;
  const pressurePreview = game.level.shortageActive
    ? (game.level.currentLevel === 3 ? 2.2 : 1.5)
    : 0;
  const predicted30MinuteDrain =
    ((activeDrain * savingMultiplier) + optionalPenalty + pressurePreview) * .5;
  predictedDrainLabel.textContent = `${predicted30MinuteDrain.toFixed(1)} kWh`;
  emergencyReserveLabel.textContent = game.level.emergencyReserveUsed
    ? "USED"
    : `${game.level.emergencyReserve} kWh`;
  emergencyReserveBtn.disabled =
    game.level.emergencyReserveUsed || game.level.emergencyReserve <= 0;
  powerModeLabel.textContent = game.level.powerSavingMode
    ? `SAVE ${Math.ceil(game.level.powerSavingRemaining)}S`
    : "NORMAL";
  powerSavingBtn.disabled = game.level.powerSavingMode;
  calculateEfficiencyScore();
  const efficiencyText = `EFFICIENCY ${game.level.efficiencyScore}%`;
  efficiencyLabel.textContent = efficiencyText;
  efficiencyScoreLabel.textContent = efficiencyText;
  calculateSurvivalScore();
  survivalScoreLabel.textContent =
    `${game.survivalScore.toLocaleString()} · HIGH ${game.highestScore.toLocaleString()}`;
  environmentPanel.hidden =
    game.level.currentLevel !== 2 && game.level.currentLevel !== 3;
  challengePanel.hidden =
    game.level.currentLevel !== 2 && game.level.currentLevel !== 3;
  if (game.level.currentLevel === 2) {
    challengeStatus.textContent = game.level.shortageActive
      ? "ENERGY SHORTAGE"
      : "MONITORING";
    rechargeIndicator.textContent = game.level.rechargeCollected
      ? "USED"
      : (game.level.rechargeAvailable ? "AVAILABLE" : "STANDBY");
    rechargeBtn.hidden = !game.level.rechargeAvailable;
    rechargeBtn.disabled = game.level.rechargeCollected;
    maintenanceIndicator.textContent = game.level.maintenanceComplete
      ? "COMPLETE"
      : (game.level.maintenanceRequired ? "CHECK REQUIRED" : "NOMINAL");
    failureIndicator.textContent = game.level.failureId
      ? `${game.systems[game.level.failureId].shortName} OFF`
      : "NONE";
  } else if (game.level.currentLevel === 3) {
    if (game.level.activeEmergency) {
      challengeStatus.textContent = `EMERGENCY · ${game.level.activeEmergency.label}`;
      failureIndicator.textContent = "ACTIVE";
    } else {
      challengeStatus.textContent = game.level.shortageActive
        ? "EMERGENCY SHORTAGE"
        : "RESCUE MONITORING";
      failureIndicator.textContent = "NONE";
    }
    rechargeIndicator.textContent = "NO RECHARGE";
    rechargeBtn.hidden = true;
    maintenanceIndicator.textContent = "RESCUE PRIORITY";
  }
  temperatureIndicator.textContent = `${Math.round(game.environment.temperature)}°C`;
  airIndicator.textContent = `${Math.round(game.environment.airQuality)}%`;
  temperatureIndicator.className = game.environment.temperature >= 16 ? "is-stable" : "is-warning";
  airIndicator.className = game.environment.airQuality >= 90 ? "is-stable" : "is-warning";

  const warnings = [];
  if (game.level.currentLevel === 3 && game.level.activeEmergency) {
    warnings.push(game.level.activeEmergency.message);
  }
  if (batteryPercent <= 20) warnings.push(`LOW ENERGY · ${batteryPercent}% REMAINING`);
  const offlineCritical = Object.values(game.systems)
    .filter((system) => system.critical && !system.active)
    .map((system) => `${system.name} OFFLINE`);
  warnings.push(...offlineCritical);
  const warningText = warnings.join(" · ");
  if (emergencyMessage.textContent !== warningText) emergencyMessage.textContent = warningText;
  emergencyWarning.hidden = warnings.length === 0;

  const guided = new Map(getGuidedTargets().map((item) => [item.id, item.tone]));
  systemButtons.forEach((button) => {
    const id = button.dataset.system;
    const system = game.systems[id];
    const active = system.active;
    const guideTone = guided.get(id);
    button.classList.toggle("is-on", active);
    button.classList.toggle("is-critical", system.critical);
    button.classList.toggle("is-guided", guideTone === "teal");
    button.classList.toggle("is-guided-off", guideTone === "amber");
    button.setAttribute("aria-pressed", String(active));
    button.querySelector(".system-state-label").textContent = active ? "ONLINE" : "OFFLINE";
  });
}

function updateSurvivalTimer() {
  const totalSeconds = Math.floor(game.elapsed);
  if (totalSeconds === game.lastTimerSecond) return;
  game.lastTimerSecond = totalSeconds;
  survivalTimer.textContent = formatDuration(totalSeconds);
}

function gameLoop(timestamp) {
  const deltaTime = Math.min((timestamp - game.lastFrame) / 1000 || 0, 0.05);
  game.lastFrame = timestamp;
  update(deltaTime);
  updateSurvivalTimer();
  const currentSecond = Math.floor(game.elapsed);
  if (currentSecond !== game.lastHudSecond) {
    game.lastHudSecond = currentSecond;
    updateHud();
  }
  render();
  window.requestAnimationFrame(gameLoop);
}

function init() {
  window.addEventListener("resize", resizeCanvas);
  updateMenuState();
  document.querySelectorAll("[data-select-level]").forEach((button) => {
    button.addEventListener("click", () => {
      startSelectedLevel(Number(button.dataset.selectLevel));
    });
  });
  pauseBtn.addEventListener("click", togglePause);
  pauseResumeBtn.addEventListener("click", resumeGame);
  pauseMenuBtn.addEventListener("click", openMainMenu);
  pauseRestartBtn.addEventListener("click", () => {
    if (game.level.currentLevel === 1) resetLevel1(false);
    if (game.level.currentLevel === 2) resetLevel2(false);
    if (game.level.currentLevel === 3) resetLevel3(false);
  });
  systemButtons.forEach((button) => {
    button.addEventListener("click", () => {
      toggleSystem(button.dataset.system);
    });
  });

  briefingTabs.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-brief-index]");
    if (!tab) return;
    game.level.briefingIndex = Number(tab.dataset.briefIndex);
    renderBriefing();
    updateHud();
  });

  briefingPrevBtn.addEventListener("click", () => {
    if (game.level.briefingIndex > 0) {
      game.level.briefingIndex -= 1;
      renderBriefing();
      updateHud();
    }
  });

  briefingNextBtn.addEventListener("click", () => {
    if (game.level.briefingIndex < SYSTEM_ORDER.length - 1) {
      game.level.briefingIndex += 1;
      renderBriefing();
      updateHud();
    } else {
      closeBriefing();
    }
  });

  briefingSkipBtn.addEventListener("click", () => {
    closeBriefing();
  });

  openGuideBtn.addEventListener("click", () => {
    if (game.level.stage === STAGES.COMPLETE || game.level.stage === STAGES.FAILED) return;
    game.level.briefingOpen = true;
    game.level.briefingIndex = 0;
    renderBriefing();
    updateHud();
  });

  resetLevelBtn.addEventListener("click", () => {
    if (game.level.currentLevel === 3) resetLevel3(false);
    else if (game.level.currentLevel === 2) resetLevel2(false);
    else resetLevel1(false);
  });

  resultReplayBtn.addEventListener("click", () => {
    if (game.level.currentLevel === 3) {
      resetLevel3(true);
    } else if (game.level.currentLevel === 2) {
      resetLevel2(true);
    } else {
      resetLevel1(false);
    }
  });

  resultContinueBtn.addEventListener("click", () => {
    game.level.stage = STAGES.FREEPLAY;
    resultOverlay.hidden = true;
    if (game.level.currentLevel === 2 || game.level.currentLevel === 3) {
      challengePanel.hidden = true;
    }
    game.feedback = "FREEPLAY MODE · KEEP ESSENTIALS ONLINE TO EARN CREDITS";
    renderMissionBanner();
    updateHud();
    renderTutorialCallout();
  });

  resultMenuBtn.addEventListener("click", openMainMenu);

  resultLevel2Btn.addEventListener("click", () => {
    if (!game.level.level2Unlocked) return;
    resetLevel2(true);
  });

  tutorialCloseBtn.addEventListener("click", () => {
    game.level.tutorialDismissed = true;
    tutorialCallout.hidden = true;
  });

  rechargeBtn.addEventListener("click", () => {
    if (game.level.currentLevel !== 2 ||
        !game.level.rechargeAvailable ||
        game.level.rechargeCollected) return;
    game.energy = Math.min(LEVEL2_ENERGY_CAP, game.energy + LEVEL2_RECHARGE_AMOUNT);
    game.level.rechargeCollected = true;
    game.level.rechargeAvailable = false;
    game.conservationCredits += 1;
    game.feedback = `LIMITED RECHARGE · +${LEVEL2_RECHARGE_AMOUNT} kWh · +1 CREDIT`;
    updateHud();
  });

  emergencyReserveBtn.addEventListener("click", () => {
    if (game.level.emergencyReserveUsed ||
        game.level.emergencyReserve <= 0) return;
    const reserve = game.level.emergencyReserve;
    game.energy = Math.min(getEnergyCap(), game.energy + reserve);
    game.level.emergencyReserveUsed = true;
    game.level.emergencyReserve = 0;
    game.conservationCredits += 1;
    game.feedback = `EMERGENCY RESERVE USED · +${reserve} kWh`;
    updateHud();
  });

  powerSavingBtn.addEventListener("click", () => {
    if (game.level.powerSavingMode) return;
    game.level.powerSavingMode = true;
    game.level.powerSavingRemaining = POWER_SAVING_DURATION;
    game.level.correctPriorityActions += 1;
    game.conservationCredits += 1;
    game.feedback = "POWER-SAVING MODE · 25% LOWER DRAIN · 15S";
    calculateEfficiencyScore();
    updateHud();
  });

  resultLevel3Btn.addEventListener("click", () => {
    if (!game.level.level3Unlocked) return;
    resetLevel3(true);
  });

  const movementKeys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "a", "d", "s", "w"];
  window.addEventListener("keydown", (event) => {
    const key = normalizeKey(event.key);
    if (key === "Escape" && !game.level.menuOpen) {
      if (game.level.paused) {
        event.preventDefault();
        resumeGame();
        return;
      }
      if (!game.level.briefingOpen) {
        event.preventDefault();
        togglePause();
        return;
      }
    }
    if (key === "Escape" && game.level.briefingOpen) {
      event.preventDefault();
      closeBriefing();
      return;
    }
    if (isSimulationPaused()) return;
    const keyboardSystemMap = {
      "1": "oxygen",
      "2": "lighting",
      "3": "security",
      "4": "heating",
      "5": "communications",
      "6": "temperature",
      "7": "ventilation",
    };
    if (keyboardSystemMap[key]) {
      event.preventDefault();
      const systemButton = document.querySelector(
        `[data-system="${keyboardSystemMap[key]}"]`
      );
      if (systemButton && !systemButton.hidden) {
        game.player.interactionTime = .55;
        toggleSystem(keyboardSystemMap[key]);
      }
    } else if (movementKeys.includes(key)) {
      event.preventDefault();
      keys.add(key);
    } else if (key === "e" && !event.repeat) {
      event.preventDefault();
      interactWithNearbySystem();
    }
  });
  window.addEventListener("keyup", (event) => keys.delete(normalizeKey(event.key)));
  window.addEventListener("blur", () => keys.clear());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !game.level.menuOpen &&
        game.level.stage !== STAGES.COMPLETE &&
        game.level.stage !== STAGES.FAILED) {
      keys.clear();
      game.level.paused = true;
      pauseOverlay.hidden = false;
      updateHud();
    }
  });

  resizeCanvas();
  if (game.level.level2Unlocked) {
    resultLevel2Btn.textContent = "ENTER LEVEL 2";
  } else {
    resultLevel2Btn.disabled = true;
  }
  renderBriefing();
  updateLevelProgression();
  updateHud();
  updateSurvivalTimer();
  updateNearbySystem();
  renderTutorialCallout();
  window.requestAnimationFrame(gameLoop);
}

init();
