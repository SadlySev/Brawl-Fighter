export const BALANCE_CONFIG = {
    maxAirUpSpecials: 3,
    upSpec1stVy: -400,
    upSpec1stVx: 150,
    upSpec2ndVy: -350,
    upSpec2ndVx: 125,
    gcAllowsUpSpecLift: true,
    topBorderMultiplier: 1,
    sideBorderMultiplier: 1.1,
    bottomBorderOffset: 660,
    underStageTrackWeight: 0.85,
    minCameraZoom: 0.68,
    maxCameraZoom: 1.0,
    cameraLerpSpeed: 5.5,
    maxStringGapFrames: 20,
    escapeConfirmFrames: 11
};

export const PHYSICS = {
    gravity: 1000,
    fastFallGravity: 2900,
    postAttackGravityRampDuration: 0.6,
    postAttackGravityMinScale: 0.2,
    maxFallSpeed: 540,
    maxFastFallSpeed: 880,
    wallSlideMaxSpeed: 100,
    dashJumpForce: -610,
    wallJumpForceY: -700,
    wallJumpForceX: 430,
    coyoteTimeMax: 0.11,
    jumpBufferMax: 0.12,
    forwardDashSpeed: 760,
    forwardDashDuration: 0.05,
    backdashSpeed: 550,
    backdashDuration: 0.14,
    backdashLockout: 0.11,
    spotDodgeGroundDur: 0.36,
    spotDodgeAirDur: 0.32,
    airDodgeDirDur: 0.20,
    chaseDodgeDur: 0.30,
    chaseDodgeSpeed: 630,
    airDodgeSpeed: 630,
    dodgeGroundCooldown: 0.95,
    dodgeAirCooldown: 2.3,
    dodgeLandResetThreshold: 1.15
};

export const BASE_SIDE_DIST = 1150;
export const BASE_TOP_DIST = 1060;
export const SIDE_MARGIN = 300;
export const STAGE_DECK_Y = 1120;
export const REF_VIEW_W = 1760;
export const REF_VIEW_H = 980;
export const FRAME_W = 32;
export const FRAME_H = 32;
export const SPRITE_FRAMES = 56;
export const FPS = 60;
export const FRAME_SEC = 1 / FPS;

export const BASE_ANIM_DEFS = {
                IDLE:       { frames: [0, 1, 2, 3], fps: 6, loop: true },
                RUN:        { frames: [4, 5, 6, 7], fps: 14, loop: true },
                SPRINT:     { frames: [8, 9], fps: 18, loop: true },
                DASH:       { frames: [10, 11], fps: 16, loop: false },
                DODGE:      { frames: [12, 13], fps: 14, loop: true },
                JUMP:       { frames: [14, 15], fps: 12, loop: false },
                FALL:       { frames: [16, 17], fps: 10, loop: true },
                FAST_FALL:  { frames: [18, 19], fps: 15, loop: true },
                WALL_SLIDE: { frames: [20, 21], fps: 10, loop: true },
                ATK_SIDE:   { frames: [22, 23, 24], fps: 16, loop: false },
                ATK_UP:     { frames: [25, 26], fps: 15, loop: false },
                ATK_DOWN:   { frames: [27, 28], fps: 15, loop: false },
                SPECIAL:    { frames: [29, 30], fps: 14, loop: false },
                HITSTUN:    { frames: [31], fps: 8, loop: true },
            };
