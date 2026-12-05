function gojoHitbox(f, width, height, yOffset = 0) {
    return {
        x: f.facing === 1 ? f.x + f.w - 2 : f.x - width + 2,
        y: f.y + (f.h - height) * 0.5 + yOffset,
        w: width,
        h: height
    };
}

function drawEquipment(px, f, bobY, swordPose, cannonPose, blasterPose, PAL) {
    px(f, 12, 12 + bobY, 8, 3, PAL.trim);
    px(f, 14, 15 + bobY, 4, 2, PAL.outline);

    if (swordPose === 'FORWARD') {
        px(f, 24, 11 + bobY, 7, 5, PAL.fxGlow);
        px(f, 26, 12 + bobY, 4, 3, PAL.fxCore);
    } else if (swordPose === 'UP') {
        px(f, 20, 1 + bobY, 4, 10, PAL.fxGlow);
        px(f, 21, 2 + bobY, 2, 8, PAL.fxCore);
    } else if (swordPose === 'DOWN') {
        px(f, 20, 22 + bobY, 8, 4, PAL.fxGlow);
        px(f, 22, 23 + bobY, 4, 2, PAL.fxCore);
    }
}

export function drawExtraAnimationFrames(drawCharacterPose, px, PAL) {
    drawCharacterPose(32, {
        leanX: 1, swordPose: 'FORWARD',
        rightArm: { x: 18, y: 13, w: 6, h: 4 }
    });
    px(32, 25, 10, 5, 7, PAL.fxGlow);
    drawCharacterPose(33, {
        leanX: 3, swordPose: 'FORWARD',
        rightArm: { x: 20, y: 12, w: 7, h: 4 }
    });
    px(33, 25, 8, 7, 9, PAL.fxCore);
    px(33, 28, 4, 2, 18, PAL.fxGlow);
    drawCharacterPose(34, {
        leanX: 1, swordPose: 'FORWARD',
        rightArm: { x: 18, y: 13, w: 6, h: 4 }
    });
    px(34, 24, 11, 6, 5, PAL.fxEdge);

    drawCharacterPose(35, {
        leanX: 1, revealEyes: true,
        leftArm: { x: 8, y: 13, w: 4, h: 5 },
        rightArm: { x: 18, y: 13, w: 5, h: 4 }
    });
    px(35, 23, 10, 7, 7, PAL.outline);
    drawCharacterPose(36, {
        leanX: 4, revealEyes: true,
        leftArm: { x: 7, y: 14, w: 4, h: 5 },
        rightArm: { x: 19, y: 12, w: 8, h: 4 }
    });
    px(36, 24, 9, 8, 9, PAL.blackFlash);
    px(36, 26, 10, 5, 6, PAL.fxGlow);
    px(36, 23, 7, 2, 4, PAL.outline);
    px(36, 30, 7, 2, 4, PAL.outline);
    drawCharacterPose(37, {
        leanX: 2, revealEyes: true,
        rightArm: { x: 18, y: 13, w: 6, h: 4 }
    });
    px(37, 24, 11, 6, 5, PAL.blackFlash);

    drawCharacterPose(38, {
        bobY: -1, leanX: 1, revealEyes: true, swordPose: 'UP',
        rightArm: { x: 18, y: 5, w: 4, h: 9 }
    });
    px(38, 21, 2, 6, 8, PAL.fxGlow);
    drawCharacterPose(39, {
        bobY: -2, leanX: 2, revealEyes: true, swordPose: 'UP',
        rightArm: { x: 19, y: 3, w: 4, h: 11 }
    });
    px(39, 20, 0, 8, 10, PAL.fxCore);
    px(39, 22, 1, 4, 8, PAL.fxGlow);

    drawCharacterPose(40, {
        leanX: 1, revealEyes: true, swordPose: 'FORWARD',
        rightArm: { x: 18, y: 13, w: 6, h: 4 }
    });
    px(40, 24, 10, 7, 7, PAL.fxGlow);
    drawCharacterPose(41, {
        leanX: 3, revealEyes: true, swordPose: 'FORWARD',
        rightArm: { x: 20, y: 12, w: 7, h: 4 }
    });
    px(41, 22, 8, 9, 10, PAL.fxCore);

    drawCharacterPose(42, {
        bobY: -1, leanX: 1, revealEyes: true, swordPose: 'UP',
        leftArm: { x: 8, y: 12, w: 4, h: 5 },
        rightArm: { x: 18, y: 4, w: 4, h: 10 }
    });
    px(42, 21, 0, 5, 11, PAL.fxGlow);
    drawCharacterPose(43, {
        bobY: -2, leanX: 2, revealEyes: true, swordPose: 'UP',
        rightArm: { x: 19, y: 2, w: 4, h: 12 }
    });
    px(43, 20, 0, 8, 12, PAL.fxCore);
    px(43, 21, 0, 5, 10, PAL.fxGlow);

    drawCharacterPose(44, {
        leanX: 1, revealEyes: true,
        leftArm: { x: 8, y: 13, w: 6, h: 4 },
        rightArm: { x: 18, y: 13, w: 6, h: 4 }
    });
    px(44, 13, 12, 6, 6, PAL.fxGlow);
    px(44, 21, 12, 6, 6, PAL.fxEdge);
    drawCharacterPose(45, {
        leanX: 1, revealEyes: true,
        leftArm: { x: 8, y: 13, w: 6, h: 4 },
        rightArm: { x: 18, y: 13, w: 6, h: 4 }
    });
    px(45, 14, 11, 11, 8, PAL.fxCore);
    px(45, 16, 12, 7, 6, PAL.fxGlow);

    drawCharacterPose(46, {
        leanX: 1, revealEyes: true, swordPose: 'FORWARD',
        rightArm: { x: 18, y: 13, w: 6, h: 4 }
    });
    px(46, 24, 9, 8, 10, PAL.fxEdge);
    drawCharacterPose(47, {
        leanX: 3, revealEyes: true, swordPose: 'FORWARD',
        rightArm: { x: 20, y: 12, w: 7, h: 4 }
    });
    px(47, 22, 7, 12, 13, PAL.fxGlow);
    drawCharacterPose(48, {
        leanX: 1, revealEyes: true,
        rightArm: { x: 18, y: 13, w: 6, h: 4 }
    });
    px(48, 23, 10, 9, 9, PAL.fxCore);

    drawCharacterPose(49, {
        bobY: -1, revealEyes: true,
        leftArm: { x: 8, y: 10, w: 5, h: 7 },
        rightArm: { x: 18, y: 10, w: 5, h: 7 }
    });
    px(49, 5, 5, 3, 21, PAL.fxGlow);
    px(49, 25, 5, 3, 21, PAL.fxGlow);
    drawCharacterPose(50, {
        bobY: -1, revealEyes: true,
        leftArm: { x: 8, y: 9, w: 5, h: 8 },
        rightArm: { x: 18, y: 9, w: 5, h: 8 }
    });
    px(50, 7, 4, 2, 22, PAL.fxCore);
    px(50, 24, 4, 2, 22, PAL.fxCore);
    drawCharacterPose(51, {
        revealEyes: true, swordPose: 'FORWARD',
        rightArm: { x: 18, y: 12, w: 6, h: 5 }
    });
    px(51, 10, 9, 13, 11, PAL.fxGlow);
}

const INFINITY_PALM = {
    name: 'INFINITY PALM',
    tier: 'NORMAL', dirTag: 'FRONT', anim: 'GOJO_INFINITY',
    startupFrames: 5, activeFrames: 4, cooldownFrames: 7,
    lungeX: 55, lungeY: 0,
    damage: 7.0, baseKB: 135, kbScale: 1.6, angleDeg: 28,
    hitstunFrames: 15, hitstopFrames: 4, shake: 5.0,
    hitbox: (f) => gojoHitbox(f, 66, 34, -1)
};

const BLACK_FLASH = {
    name: 'BLACK FLASH',
    tier: 'NORMAL', dirTag: 'FRONT', anim: 'GOJO_BLACK_FLASH',
    startupFrames: 8, activeFrames: 4, cooldownFrames: 10,
    lungeX: 105, lungeY: 0,
    damage: 11.0, baseKB: 220, kbScale: 2.4, angleDeg: 31,
    hitstunFrames: 17, hitstopFrames: 6, shake: 7.5,
    hitbox: (f) => gojoHitbox(f, 76, 38)
};

const LAPSE_BLUE = {
    name: 'LAPSE: BLUE',
    tier: 'NORMAL', dirTag: 'UP', anim: 'GOJO_BLUE',
    startupFrames: 8, activeFrames: 4, cooldownFrames: 9,
    lungeX: 0, lungeY: 0, projectileOnly: true,
    damage: 5.5, baseKB: 115, kbScale: 0.9, angleDeg: 24,
    hitstunFrames: 15, hitstopFrames: 4, shake: 4.5,
    rangedShot: {
        name: 'GOJO_BLUE', speed: 610, trajectoryDeg: -4, gravity: 0,
        range: 390, width: 30, height: 30, reversePull: true, color: '#38bdf8'
    },
    hitbox: (f) => gojoHitbox(f, 30, 30)
};

const REVERSAL_RED = {
    name: 'REVERSAL: RED',
    tier: 'NORMAL', dirTag: 'DOWN', anim: 'GOJO_RED',
    startupFrames: 9, activeFrames: 4, cooldownFrames: 9,
    lungeX: 0, lungeY: 0, projectileOnly: true,
    damage: 8.0, baseKB: 165, kbScale: 1.5, angleDeg: 28,
    hitstunFrames: 15, hitstopFrames: 5, shake: 6.0,
    rangedShot: {
        name: 'GOJO_RED', speed: 760, trajectoryDeg: 0, gravity: 0,
        range: 480, width: 28, height: 28, color: '#f87171'
    },
    hitbox: (f) => gojoHitbox(f, 28, 28)
};

const MAXIMUM_BLUE = {
    name: 'MAXIMUM: BLUE',
    tier: 'SPECIAL', dirTag: 'UP', anim: 'GOJO_MAX_BLUE',
    startupFrames: 11, activeFrames: 5, cooldownFrames: 15, specialColor: '#38bdf8',
    lungeX: 0, lungeY: -420, airLunge: true, projectileOnly: true,
    damage: 11.0, baseKB: 210, kbScale: 2.0, angleDeg: 82,
    hitstunFrames: 18, hitstopFrames: 6, shake: 8.0,
    rangedShot: {
        name: 'GOJO_MAXIMUM_BLUE', speed: 540, trajectoryDeg: 0, gravity: 0,
        range: 510, width: 42, height: 42, reversePull: true, color: '#0284c7'
    },
    hitbox: (f) => gojoHitbox(f, 42, 42)
};

const CHANTED_RED = {
    name: 'CHANTED RED',
    tier: 'SPECIAL', dirTag: 'FRONT', anim: 'GOJO_CHANTED_RED',
    startupFrames: 12, activeFrames: 5, cooldownFrames: 14, specialColor: '#f87171',
    lungeX: 0, lungeY: 0, projectileOnly: true,
    damage: 12.0, baseKB: 230, kbScale: 2.1, angleDeg: 32,
    hitstunFrames: 18, hitstopFrames: 6, shake: 8.0,
    rangedShot: {
        name: 'GOJO_CHANTED_RED', speed: 1040, trajectoryDeg: 0, gravity: 0,
        range: 780, width: 42, height: 14, color: '#ef4444'
    },
    hitbox: (f) => gojoHitbox(f, 42, 14)
};

const HOLLOW_PURPLE = {
    name: 'HOLLOW PURPLE',
    tier: 'SPECIAL', dirTag: 'FRONT', anim: 'GOJO_HOLLOW_PURPLE',
    startupFrames: 16, activeFrames: 5, cooldownFrames: 18, specialColor: '#c084fc',
    lungeX: 0, lungeY: 0, projectileOnly: true,
    damage: 16.0, baseKB: 280, kbScale: 3.2, angleDeg: 35,
    hitstunFrames: 21, hitstopFrames: 8, shake: 11.0,
    rangedShot: {
        name: 'GOJO_HOLLOW_PURPLE', speed: 680, trajectoryDeg: 0, gravity: 0,
        range: 620, width: 48, height: 48, color: '#a855f7'
    },
    hitbox: (f) => gojoHitbox(f, 48, 48)
};

const UNLIMITED_VOID = {
    name: 'UNLIMITED VOID',
    tier: 'SPECIAL', specialTech: 'GOJO_UNLIMITED_VOID', dirTag: 'AROUND',
    anim: 'GOJO_UNLIMITED_VOID',
    startupFrames: 30, activeFrames: 8, cooldownFrames: 22, specialColor: '#38bdf8',
    lungeX: 0, lungeY: 0, projectileOnly: true,
    damage: 13.0, baseKB: 180, kbScale: 1.0, stopOnHit: true, angleDeg: 75,
    hitstunFrames: 20, hitstopFrames: 8, shake: 10.0,
    hitbox: (f) => ({ x: f.x - 100, y: f.y - 42, w: f.w + 200, h: f.h + 84 })
};

export const CHARACTER = {
    id: 'GOJO',
    name: 'GOJO',
    title: 'The Honored One',
    runSpeed: 360,
    sprintSpeed: 550,
    airSpeed: 350,
    jumpForce: -710,
    doubleJumpForce: -670,
    moves: {
        N_GROUND: INFINITY_PALM,
        S_GROUND: BLACK_FLASH,
        U_GROUND: LAPSE_BLUE,
        D_GROUND: REVERSAL_RED,
        N_AIR: { ...INFINITY_PALM, lungeX: 20, landingLagFrames: 3 },
        S_AIR: { ...BLACK_FLASH, lungeX: 65, landingLagFrames: 5 },
        U_AIR: { ...MAXIMUM_BLUE, lungeY: -320, landingLagFrames: 5 },
        D_AIR: { ...CHANTED_RED, lungeY: 100, landingLagFrames: 5 },
        SPEC_NEUTRAL: HOLLOW_PURPLE,
        SPEC_SIDE: CHANTED_RED,
        SPEC_UP: MAXIMUM_BLUE,
        SPEC_DOWN_GROUND: UNLIMITED_VOID,
        SPEC_DOWN_AIR: { ...HOLLOW_PURPLE, lungeY: 480, airLunge: true, stopOnHit: true, landingLagFrames: 8 }
    },
    visual: {
        kind: 'gojo',
        capeStyle: 'none',
        decorated: false,
        hairHeight: 8,
        blindfold: true,
        spikedHair: true,
        drawEquipment,
        palette(isAltPalette) {
            return {
                outline: '#070b15',
                hair: '#f8fafc',
                hairHi: '#ffffff',
                skin: '#fde6d8',
                skinShade: '#f0bfae',
                eye: '#38bdf8',
                blindfold: isAltPalette ? '#334155' : '#090a0f',
                cape: '#111827',
                capeDark: '#0f172a',
                armor: isAltPalette ? '#1e3a8a' : '#111827',
                armorDark: '#070b15',
                trim: isAltPalette ? '#f472b6' : '#38bdf8',
                pants: isAltPalette ? '#172554' : '#0b1020',
                boots: '#090a0f',
                gauntlet: '#1e293b',
                fxCore: '#ffffff',
                fxGlow: isAltPalette ? '#f472b6' : '#38bdf8',
                fxEdge: isAltPalette ? '#9333ea' : '#0284c7',
                blackFlash: isAltPalette ? '#f472b6' : '#dc2626'
            };
        }
    }
};

export const ANIMATION_OVERRIDES = {
    GOJO_INFINITY: { frames: [32, 33, 34], fps: 18, loop: false },
    GOJO_BLACK_FLASH: { frames: [35, 36, 37], fps: 20, loop: false },
    GOJO_BLUE: { frames: [38, 39], fps: 16, loop: false },
    GOJO_RED: { frames: [40, 41], fps: 16, loop: false },
    GOJO_MAX_BLUE: { frames: [42, 43], fps: 15, loop: false },
    GOJO_CHANTED_RED: { frames: [44, 45], fps: 14, loop: false },
    GOJO_HOLLOW_PURPLE: { frames: [46, 47, 48], fps: 13, loop: false },
    GOJO_UNLIMITED_VOID: { frames: [49, 50, 51], fps: 12, loop: false }
};
