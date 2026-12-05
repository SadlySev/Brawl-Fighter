function sukunaHitbox(f, width, height, yOffset = 0) {
    return {
        x: f.facing === 1 ? f.x + f.w - 2 : f.x - width + 2,
        y: f.y + (f.h - height) * 0.5 + yOffset,
        w: width,
        h: height
    };
}

function drawEquipment(px, f, bobY, swordPose, cannonPose, blasterPose, PAL, pose = {}) {
    const leanX = pose.leanX || 0;
    const hx = 11 + leanX;
    const hy = 3 + bobY;
    const tx = 11 + Math.round(leanX * 0.6);
    const ty = 13 + bobY;

    px(f, tx - 1, ty - 1, 3, 10, PAL.lapel);
    px(f, tx + 1, ty + 2, 2, 7, PAL.trim);
    px(f, tx - 1, ty + 7, 12, 3, PAL.obi);
    px(f, tx + 4, ty + 3, 1, 1, PAL.mark);
    px(f, tx + 4, ty + 5, 1, 1, PAL.mark);

    px(f, hx - 3, hy + 2, 8, 1, PAL.mark);
    px(f, hx - 2, hy + 4, 2, 1, PAL.mark);
    px(f, hx + 2, hy + 4, 2, 2, PAL.eye);
    px(f, hx + 3, hy + 6, 2, 1, PAL.mark);
    px(f, hx + 5, hy + 2, 3, 1, PAL.mark);

    if (swordPose === 'FORWARD') {
        px(f, 24, 11 + bobY, 8, 4, PAL.fxGlow);
        px(f, 26, 12 + bobY, 5, 2, PAL.fxCore);
    } else if (swordPose === 'UP') {
        px(f, 20, 1 + bobY, 4, 11, PAL.fxGlow);
        px(f, 21, 2 + bobY, 2, 8, PAL.fxCore);
    } else if (swordPose === 'DOWN') {
        px(f, 19, 22 + bobY, 9, 4, PAL.fxGlow);
        px(f, 21, 23 + bobY, 5, 2, PAL.fxCore);
    }
}

export function drawExtraAnimationFrames(drawCharacterPose, px, PAL) {
    drawCharacterPose(32, {
        leanX: 1, swordPose: 'FORWARD',
        rightArm: { x: 18, y: 13, w: 6, h: 4 }
    });
    px(32, 25, 10, 7, 2, PAL.fxCore);
    px(32, 27, 8, 2, 6, PAL.fxGlow);
    drawCharacterPose(33, {
        leanX: 1, swordPose: 'FORWARD',
        rightArm: { x: 18, y: 12, w: 7, h: 4 }
    });
    px(33, 23, 8, 9, 2, PAL.fxGlow);
    px(33, 25, 6, 3, 6, PAL.fxCore);
    drawCharacterPose(34, {
        leanX: 1, swordPose: 'FORWARD',
        rightArm: { x: 18, y: 13, w: 6, h: 4 }
    });
    px(34, 24, 11, 7, 2, PAL.fxGlow);

    drawCharacterPose(35, {
        leanX: 1, leftArm: { x: 8, y: 13, w: 5, h: 5 },
        rightArm: { x: 18, y: 13, w: 5, h: 5 }
    });
    px(35, 18, 12, 4, 4, PAL.fxGlow);
    drawCharacterPose(36, {
        leanX: 1, leftArm: { x: 7, y: 12, w: 6, h: 5 },
        rightArm: { x: 18, y: 12, w: 6, h: 5 }
    });
    px(36, 4, 8, 24, 1, PAL.fxEdge);
    px(36, 8, 5, 1, 19, PAL.fxGlow);
    px(36, 12, 9, 1, 16, PAL.fxCore);
    px(36, 17, 7, 1, 18, PAL.fxGlow);
    px(36, 21, 9, 1, 16, PAL.fxEdge);
    drawCharacterPose(37, {
        leanX: 1, leftArm: { x: 8, y: 13, w: 5, h: 5 },
        rightArm: { x: 18, y: 13, w: 5, h: 5 }
    });
    px(37, 10, 12, 13, 1, PAL.fxCore);

    drawCharacterPose(38, {
        leanX: 3, capeLift: 2,
        leftArm: { x: 7, y: 12, w: 4, h: 5 },
        rightArm: { x: 19, y: 12, w: 6, h: 4 }
    });
    px(38, 4, 9, 8, 2, PAL.fxGlow);
    drawCharacterPose(39, {
        leanX: 4, capeLift: 4,
        leftArm: { x: 6, y: 12, w: 4, h: 5 },
        rightArm: { x: 21, y: 11, w: 7, h: 4 }
    });
    px(39, 3, 7, 12, 1, PAL.fxCore);
    px(39, 4, 10, 9, 1, PAL.fxGlow);
    drawCharacterPose(40, {
        leanX: 2, capeLift: 1,
        rightArm: { x: 18, y: 13, w: 6, h: 4 }
    });
    px(40, 23, 11, 8, 2, PAL.fxEdge);

    drawCharacterPose(41, {
        leanX: 2,
        rightArm: { x: 18, y: 12, w: 6, h: 5 }
    });
    px(41, 22, 10, 8, 7, PAL.outline);
    drawCharacterPose(42, {
        leanX: 4,
        leftArm: { x: 7, y: 13, w: 4, h: 5 },
        rightArm: { x: 19, y: 11, w: 8, h: 5 }
    });
    px(42, 23, 8, 9, 10, PAL.fxEdge);
    px(42, 25, 9, 6, 7, PAL.fxGlow);
    px(42, 30, 7, 2, 4, PAL.outline);
    drawCharacterPose(43, {
        leanX: 2,
        rightArm: { x: 18, y: 12, w: 6, h: 5 }
    });
    px(43, 22, 10, 8, 6, PAL.fxGlow);

    drawCharacterPose(44, {
        bobY: -1, leanX: 1, swordPose: 'UP',
        leftArm: { x: 7, y: 12, w: 5, h: 5 },
        rightArm: { x: 18, y: 4, w: 5, h: 10 }
    });
    px(44, 21, 1, 5, 9, PAL.fxGlow);
    drawCharacterPose(45, {
        bobY: -2, leanX: 1, swordPose: 'UP',
        leftArm: { x: 7, y: 11, w: 5, h: 5 },
        rightArm: { x: 19, y: 2, w: 5, h: 12 }
    });
    px(45, 20, 0, 7, 12, PAL.fxCore);
    px(45, 22, 1, 4, 9, PAL.fxGlow);
    drawCharacterPose(46, {
        leanX: 2, swordPose: 'FORWARD',
        rightArm: { x: 18, y: 12, w: 7, h: 4 }
    });
    px(46, 23, 9, 9, 9, PAL.fxEdge);

    drawCharacterPose(47, {
        leanX: 1,
        leftArm: { x: 9, y: 11, w: 4, h: 7 },
        rightArm: { x: 18, y: 11, w: 4, h: 7 }
    });
    px(47, 10, 5, 4, 4, PAL.fxGlow);
    px(47, 17, 5, 4, 4, PAL.fxGlow);
    drawCharacterPose(48, {
        leanX: 1,
        leftArm: { x: 9, y: 10, w: 4, h: 8 },
        rightArm: { x: 18, y: 10, w: 4, h: 8 }
    });
    px(48, 11, 3, 10, 2, PAL.fxCore);
    px(48, 12, 1, 8, 2, PAL.fxGlow);
    drawCharacterPose(49, {
        leanX: 1, swordPose: 'FORWARD',
        rightArm: { x: 18, y: 12, w: 6, h: 5 }
    });
    px(49, 5, 8, 3, 18, PAL.fxEdge);
    px(49, 25, 8, 3, 18, PAL.fxGlow);

    drawCharacterPose(50, {
        bobY: -1, leanX: 1,
        leftArm: { x: 9, y: 12, w: 4, h: 6 },
        rightArm: { x: 18, y: 12, w: 4, h: 6 }
    });
    px(50, 12, 0, 8, 1, PAL.wheel);
    drawCharacterPose(51, {
        bobY: -1, leanX: 1,
        leftArm: { x: 8, y: 11, w: 5, h: 7 },
        rightArm: { x: 18, y: 11, w: 5, h: 7 }
    });
    px(51, 10, 1, 12, 2, PAL.wheel);
    px(51, 12, 3, 8, 1, PAL.fxCore);
    drawCharacterPose(52, {
        leanX: 2,
        rightArm: { x: 18, y: 12, w: 6, h: 5 }
    });
    px(52, 24, 8, 5, 13, PAL.wheel);

    drawCharacterPose(53, {
        bobY: -1, leanX: 1,
        leftArm: { x: 8, y: 10, w: 5, h: 7 },
        rightArm: { x: 18, y: 8, w: 5, h: 8 }
    });
    px(53, 19, 4, 5, 10, PAL.fxGlow);
    drawCharacterPose(54, {
        bobY: -2, leanX: 2,
        leftArm: { x: 8, y: 10, w: 5, h: 7 },
        rightArm: { x: 19, y: 4, w: 5, h: 12 }
    });
    px(54, 17, 0, 8, 13, PAL.fxCore);
    px(54, 19, 2, 5, 9, PAL.fxGlow);
    drawCharacterPose(55, {
        leanX: 3, swordPose: 'FORWARD',
        rightArm: { x: 20, y: 11, w: 7, h: 5 }
    });
    px(55, 22, 8, 10, 3, PAL.fxEdge);
    px(55, 24, 9, 8, 1, PAL.fxCore);
}

const DISMANTLE = {
    name: 'DISMANTLE',
    tier: 'NORMAL', dirTag: 'FRONT', anim: 'SUKUNA_DISMANTLE',
    startupFrames: 7, activeFrames: 4, cooldownFrames: 8,
    lungeX: 0, lungeY: 0, projectileOnly: true,
    damage: 4.5, baseKB: 105, kbScale: 1.0, angleDeg: 24,
    hitstunFrames: 13, hitstopFrames: 3, shake: 3.5,
    rangedShot: {
        name: 'SUKUNA_DISMANTLE', speed: 880, trajectoryDeg: 0, gravity: 0,
        range: 760, width: 38, height: 10, count: 3, spreadDeg: 7, color: '#f87171'
    },
    hitbox: (f) => sukunaHitbox(f, 38, 10)
};

const CLEAVE = {
    name: 'CLEAVE',
    tier: 'NORMAL', dirTag: 'FRONT', anim: 'SUKUNA_CLEAVE',
    startupFrames: 6, activeFrames: 12, cooldownFrames: 8,
    lungeX: 30, lungeY: 0,
    hitWindows: [
        { startF: 7, endF: 8, damage: 3.2, baseKB: 55, kbScale: 0.25, angleDeg: 24, hitstopFrames: 2, shake: 2.5, hitstunFrames: 11 },
        { startF: 11, endF: 12, damage: 3.2, baseKB: 55, kbScale: 0.25, angleDeg: 32, hitstopFrames: 2, shake: 2.5, hitstunFrames: 11 },
        { startF: 15, endF: 17, damage: 4.8, baseKB: 125, kbScale: 1.3, angleDeg: 36, hitstopFrames: 4, shake: 5.0, hitstunFrames: 15 }
    ],
    damage: 4.8, baseKB: 125, kbScale: 1.3, angleDeg: 36,
    hitstunFrames: 15, hitstopFrames: 4, shake: 5.0,
    hitbox: (f) => sukunaHitbox(f, 82, 44)
};

const CURSED_RUSH = {
    name: 'CURSED RUSH',
    tier: 'NORMAL', specialTech: 'SUKUNA_CURSED_RUSH', dirTag: 'UP',
    anim: 'SUKUNA_CURSED_RUSH',
    startupFrames: 8, activeFrames: 8, cooldownFrames: 10,
    lungeX: 0, lungeY: 0,
    damage: 9.0, baseKB: 175, kbScale: 1.8, angleDeg: 30,
    hitstunFrames: 16, hitstopFrames: 5, shake: 6.5,
    hitbox: (f) => sukunaHitbox(f, 72, 42)
};

const BLACK_FLASH = {
    name: 'BLACK FLASH',
    tier: 'NORMAL', dirTag: 'DOWN', anim: 'SUKUNA_BLACK_FLASH',
    startupFrames: 10, activeFrames: 5, cooldownFrames: 13,
    lungeX: 75, lungeY: 0,
    damage: 14.0, baseKB: 260, kbScale: 2.8, angleDeg: 32,
    hitstunFrames: 19, hitstopFrames: 7, shake: 9.0,
    hitbox: (f) => sukunaHitbox(f, 78, 42)
};

const DIVINE_FLAME = {
    name: 'DIVINE FLAME: FUGA',
    tier: 'SPECIAL', dirTag: 'UP', anim: 'SUKUNA_FUGA',
    startupFrames: 14, activeFrames: 5, cooldownFrames: 18, specialColor: '#f97316',
    lungeX: 0, lungeY: -300, airLunge: true, projectileOnly: true,
    damage: 6.5, baseKB: 135, kbScale: 1.3, angleDeg: 35,
    hitstunFrames: 15, hitstopFrames: 5, shake: 6.0,
    rangedShot: {
        name: 'SUKUNA_FUGA', speed: 680, trajectoryDeg: -5, gravity: 0,
        range: 590, width: 28, height: 18, color: '#f97316'
    },
    hitbox: (f) => sukunaHitbox(f, 28, 18)
};

const MALEVOLENT_SHRINE = {
    name: 'MALEVOLENT SHRINE',
    tier: 'SPECIAL', specialTech: 'SUKUNA_MALEVOLENT_SHRINE', dirTag: 'AROUND',
    anim: 'SUKUNA_MALEVOLENT_SHRINE',
    startupFrames: 30, activeFrames: 9, cooldownFrames: 22, specialColor: '#dc2626',
    lungeX: 0, lungeY: 0, projectileOnly: true,
    damage: 2.8, baseKB: 75, kbScale: 0.45, angleDeg: 35,
    hitstunFrames: 11, hitstopFrames: 3, shake: 3.5,
    hitbox: (f) => ({ x: f.x - 120, y: f.y - 78, w: f.w + 240, h: f.h + 156 })
};

const MAHORAGA_ADAPT = {
    name: 'MAHORAGA ADAPT',
    tier: 'SPECIAL', specialTech: 'SUKUNA_MAHORAGA_ADAPT', dirTag: 'FRONT',
    anim: 'SUKUNA_MAHORAGA_ADAPT',
    startupFrames: 8, activeFrames: 7, cooldownFrames: 14, specialColor: '#facc15',
    lungeX: 70, lungeY: 0, superArmor: true,
    damage: 10.0, baseKB: 195, kbScale: 2.0, angleDeg: 34,
    hitstunFrames: 16, hitstopFrames: 6, shake: 7.0,
    hitbox: (f) => sukunaHitbox(f, 74, 42)
};

const WORLD_CUTTING_SLASH = {
    name: 'WORLD CUTTING SLASH',
    tier: 'SPECIAL', dirTag: 'FRONT', anim: 'SUKUNA_WORLD_SLASH',
    startupFrames: 17, activeFrames: 5, cooldownFrames: 22, specialColor: '#ef4444',
    lungeX: 0, lungeY: 0, projectileOnly: true,
    damage: 15.0, baseKB: 275, kbScale: 3.2, angleDeg: 32,
    hitstunFrames: 21, hitstopFrames: 8, shake: 11.0,
    rangedShot: {
        name: 'SUKUNA_WORLD_SLASH', speed: 1120, trajectoryDeg: 0, gravity: 0,
        range: 880, width: 52, height: 16, color: '#ef4444'
    },
    hitbox: (f) => sukunaHitbox(f, 52, 16)
};

export const CHARACTER = {
    id: 'SUKUNA',
    name: 'SUKUNA',
    title: 'The King of Curses',
    runSpeed: 345,
    sprintSpeed: 520,
    airSpeed: 330,
    jumpForce: -700,
    doubleJumpForce: -650,
    moves: {
        N_GROUND: DISMANTLE,
        S_GROUND: CLEAVE,
        U_GROUND: CURSED_RUSH,
        D_GROUND: BLACK_FLASH,
        N_AIR: { ...DISMANTLE, startupFrames: 8, landingLagFrames: 3 },
        S_AIR: { ...CURSED_RUSH, landingLagFrames: 5 },
        U_AIR: { ...BLACK_FLASH, lungeX: 25, landingLagFrames: 5 },
        D_AIR: { ...CLEAVE, landingLagFrames: 5 },
        SPEC_NEUTRAL: MAHORAGA_ADAPT,
        SPEC_SIDE: WORLD_CUTTING_SLASH,
        SPEC_UP: DIVINE_FLAME,
        SPEC_DOWN_GROUND: MALEVOLENT_SHRINE,
        SPEC_DOWN_AIR: { ...WORLD_CUTTING_SLASH, lungeY: 430, airLunge: true, stopOnHit: true, landingLagFrames: 8 }
    },
    visual: {
        kind: 'sukuna',
        capeStyle: 'none',
        decorated: false,
        hairHeight: 7,
        spikedHair: true,
        drawEquipment,
        palette(isAltPalette) {
            return {
                outline: '#170b13',
                hair: isAltPalette ? '#fb7185' : '#f472b6',
                hairHi: '#fda4af',
                skin: '#f5c2a8',
                skinShade: '#d99b88',
                eye: '#dc2626',
                cape: '#31202d',
                capeDark: '#1e1420',
                armor: isAltPalette ? '#334155' : '#f1f5f9',
                armorDark: isAltPalette ? '#0f172a' : '#cbd5e1',
                trim: isAltPalette ? '#f87171' : '#27202d',
                pants: isAltPalette ? '#1e293b' : '#27202d',
                boots: '#090a0f',
                gauntlet: isAltPalette ? '#7f1d1d' : '#e2e8f0',
                fxCore: '#fff7ed',
                fxGlow: isAltPalette ? '#f87171' : '#dc2626',
                fxEdge: '#7f1d1d',
                lapel: isAltPalette ? '#7f1d1d' : '#27202d',
                obi: '#090a0f',
                mark: '#18181b',
                wheel: '#facc15'
            };
        }
    }
};

export const ANIMATION_OVERRIDES = {
    SUKUNA_DISMANTLE: { frames: [32, 33, 34], fps: 18, loop: false },
    SUKUNA_CLEAVE: { frames: [35, 36, 37], fps: 18, loop: false },
    SUKUNA_CURSED_RUSH: { frames: [38, 39, 40], fps: 18, loop: false },
    SUKUNA_BLACK_FLASH: { frames: [41, 42, 43], fps: 18, loop: false },
    SUKUNA_FUGA: { frames: [44, 45, 46], fps: 16, loop: false },
    SUKUNA_MALEVOLENT_SHRINE: { frames: [47, 48, 49], fps: 13, loop: false },
    SUKUNA_MAHORAGA_ADAPT: { frames: [50, 51, 52], fps: 15, loop: false },
    SUKUNA_WORLD_SLASH: { frames: [53, 54, 55], fps: 13, loop: false }
};
