// Fighter definition template: stats, move data, visual palette, and animation overrides.
export function drawEquipment(px, f, bobY, swordPose, cannonPose, blasterPose, PAL) {
    if (blasterPose === 'UP') {
        px(f, 19, 13 + bobY, 7, 6, PAL.blasterDark);
        px(f, 21, 9 + bobY, 6, 8, PAL.blaster);
        px(f, 23, 4 + bobY, 7, 8, PAL.blasterDark);
        px(f, 25, 3 + bobY, 4, 5, PAL.blasterTrim);
        px(f, 22, 10 + bobY, 3, 2, PAL.fxGlow);
    } else if (blasterPose === 'DOWN') {
        px(f, 19, 14 + bobY, 7, 6, PAL.blasterDark);
        px(f, 21, 18 + bobY, 6, 7, PAL.blaster);
        px(f, 23, 23 + bobY, 7, 7, PAL.blasterDark);
        px(f, 25, 25 + bobY, 4, 5, PAL.blasterTrim);
        px(f, 22, 20 + bobY, 3, 2, PAL.fxGlow);
    } else {
        px(f, 18, 14 + bobY, 7, 7, PAL.blasterDark);
        px(f, 20, 14 + bobY, 9, 5, PAL.blaster);
        px(f, 27, 13 + bobY, 5, 7, PAL.blasterDark);
        px(f, 29, 14 + bobY, 3, 5, PAL.blasterTrim);
        px(f, 21, 16 + bobY, 5, 1, PAL.fxGlow);
        px(f, 20, 20 + bobY, 4, 3, PAL.blasterDark);
    }
}

export function drawExtraAnimationFrames(drawCharacterPose, px, PAL) {
    drawCharacterPose(45, {
        leanX: 0, capeLift: 1, blasterPose: 'SIDE',
        leftArm: { x: 17, y: 13, w: 5, h: 5 },
        rightArm: { x: 9, y: 12, w: 4, h: 5 }
    });
    px(45, 28, 15, 3, 3, PAL.fxGlow);
    drawCharacterPose(46, {
        leanX: 2, capeLift: 2, blasterPose: 'SIDE',
        leftArm: { x: 18, y: 12, w: 5, h: 5 },
        rightArm: { x: 9, y: 13, w: 4, h: 5 }
    });
    px(46, 27, 11, 5, 9, PAL.fxEdge);
    px(46, 29, 13, 3, 5, PAL.fxCore);
    drawCharacterPose(47, {
        leanX: -1, capeLift: -2, blasterPose: 'SIDE',
        leftArm: { x: 16, y: 13, w: 5, h: 5 },
        rightArm: { x: 10, y: 14, w: 4, h: 5 }
    });
    px(47, 23, 14, 6, 2, PAL.fxGlow);

    drawCharacterPose(48, {
        bobY: -1, leanX: 1, capeLift: 3, blasterPose: 'UP',
        leftArm: { x: 18, y: 8, w: 4, h: 7 },
        rightArm: { x: 9, y: 12, w: 4, h: 5 },
        leftLeg: { x: 10, y: 20, w: 4, h: 5, bootY: 24 },
        rightLeg: { x: 17, y: 19, w: 4, h: 5, bootY: 23 }
    });
    drawCharacterPose(49, {
        bobY: -2, leanX: 1, capeLift: 4, blasterPose: 'UP',
        leftArm: { x: 18, y: 6, w: 4, h: 8 },
        rightArm: { x: 9, y: 11, w: 4, h: 5 },
        leftLeg: { x: 10, y: 19, w: 4, h: 5, bootY: 23 },
        rightLeg: { x: 17, y: 18, w: 4, h: 5, bootY: 22 }
    });
    px(49, 23, 0, 4, 5, PAL.fxGlow);
    px(49, 25, 0, 2, 3, PAL.fxCore);

    drawCharacterPose(50, {
        bobY: 1, leanX: 1, capeLift: -3, blasterPose: 'DOWN',
        leftArm: { x: 18, y: 16, w: 4, h: 6 },
        rightArm: { x: 9, y: 12, w: 4, h: 5 },
        leftLeg: { x: 10, y: 20, w: 4, h: 5, bootY: 24 },
        rightLeg: { x: 17, y: 20, w: 4, h: 5, bootY: 24 }
    });
    drawCharacterPose(51, {
        bobY: 2, leanX: 2, capeLift: -5, blasterPose: 'DOWN',
        leftArm: { x: 19, y: 17, w: 4, h: 6 },
        rightArm: { x: 8, y: 11, w: 4, h: 5 },
        leftLeg: { x: 9, y: 20, w: 4, h: 5, bootY: 24 },
        rightLeg: { x: 17, y: 21, w: 4, h: 5, bootY: 25 }
    });
    px(51, 24, 27, 4, 4, PAL.fxGlow);
}

export const CHARACTER = {
        id: 'KITE',
        name: 'KITE',
        title: 'The Windward Blaster',
        runSpeed: 350,
        sprintSpeed: 535,
        airSpeed: 355,
        jumpForce: -710,
        doubleJumpForce: -665,
        moves: {
            N_GROUND: {
                name: 'PULSE TAP',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'KITE_BLASTER_FIRE',
                startupFrames: 7, activeFrames: 3, cooldownFrames: 6, projectileOnly: true,
                lungeX: 0, lungeY: 0,
                damage: 4.5, baseKB: 0, kbScale: 0, angleDeg: 22,
                hitstunFrames: 0, hitstopFrames: 1, shake: 3.5,
                rangedShot: { speed: 1300, trajectoryDeg: 0, gravity: 0, range: 850, color: '#67e8f9' },
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w : f.x - 28, y: f.y + 13, w: 28, h: 20 })
            },
            S_GROUND: {
                name: 'HEAVY BURST',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'KITE_BLASTER_FIRE',
                startupFrames: 12, activeFrames: 5, cooldownFrames: 15, projectileOnly: false,
                lungeX: 45, lungeY: 0,
                damage: 12.0, baseKB: 200, kbScale: 2.1, angleDeg: 28,
                hitstunFrames: 19, hitstopFrames: 5, shake: 6.0,
                //rangedShot: { speed: 880, trajectoryDeg: -2, gravity: 0, range: 175, color: '#67e8f9' },
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w : f.x - f.w - 30, y: f.y - 17, w: 70, h: 75 })
            },
            U_GROUND: {
                name: 'SKYHOOK',
                tier: 'NORMAL', dirTag: 'UP', anim: 'KITE_BLASTER_UP',
                startupFrames: 4, activeFrames: 5, cooldownFrames: 6,
                lungeX: 0, lungeY: 0,
                damage: 8.0, baseKB: 210, kbScale: 2.2, angleDeg: 84,
                hitstunFrames: 19, trueComboMaxPct: 45, hitstopFrames: 5, shake: 5.5,
                hitbox: (f) => ({ x: f.x - 12, y: f.y - 42, w: f.w + 24, h: 50 })
            },
            D_GROUND: {
                name: 'LOW FLIGHT CUT',
                tier: 'NORMAL', dirTag: 'DOWN', anim: 'ATK_DOWN',
                startupFrames: 3, activeFrames: 4, cooldownFrames: 4,
                lungeX: 42, lungeY: 0,
                damage: 5.5, baseKB: 105, kbScale: 0.7, angleDeg: 28,
                hitstunFrames: 20, trueComboMaxPct: 45, hitstopFrames: 4, shake: 4.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + 2 : f.x - 34, y: f.y + f.h - 18, w: f.w + 30, h: 20 })
            },
            N_AIR: {
                name: 'CLOSE PULSE',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'KITE_BLASTER_FIRE',
                startupFrames: 6, activeFrames: 3, cooldownFrames: 9, landingLagFrames: 5, projectileOnly: true,
                lungeX: 0, lungeY: 0,
                damage: 7.0, baseKB: 145, kbScale: 1.4, angleDeg: 28,
                hitstunFrames: 15, hitstopFrames: 4, shake: 4.5,
                rangedShot: { speed: 780, trajectoryDeg: 3, gravity: 0, range: 130, color: '#67e8f9' },
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w : f.x - 28, y: f.y + 13, w: 28, h: 20 })
            },
            S_AIR: {
                name: 'AIRBURST',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'KITE_BLASTER_FIRE',
                startupFrames: 8, activeFrames: 3, cooldownFrames: 11, landingLagFrames: 6, projectileOnly: true,
                lungeX: 20, lungeY: 0,
                damage: 11.0, baseKB: 215, kbScale: 2.2, angleDeg: 30,
                hitstunFrames: 17, hitstopFrames: 5, shake: 6.5,
                rangedShot: { speed: 850, trajectoryDeg: -4, gravity: 0, range: 160, color: '#67e8f9' },
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w : f.x - 30, y: f.y + 12, w: 30, h: 22 })
            },
            U_AIR: {
                name: 'UPDRAFT PULSE',
                tier: 'NORMAL', dirTag: 'UP', anim: 'KITE_BLASTER_UP',
                startupFrames: 6, activeFrames: 3, cooldownFrames: 10, landingLagFrames: 5, projectileOnly: true,
                lungeX: 0, lungeY: 0,
                damage: 4.0, baseKB: 450, kbScale: 0.0, angleDeg: 82,
                hitstunFrames: 15, hitstopFrames: 5, shake: 5.0,
                rangedShot: { speed: 760, trajectoryDeg: -89, gravity: 0, count: 5, spreadDeg: 17, range: 145, color: '#67e8f9' },
                hitbox: (f) => ({ x: f.x + f.w * 0.5 - 10, y: f.y - 36, w: 20, h: 38 })
            },
            D_AIR: {
                name: 'PLUNGE BURST',
                tier: 'NORMAL', dirTag: 'DOWN', anim: 'KITE_BLASTER_DOWN',
                startupFrames: 7, activeFrames: 4, cooldownFrames: 10, landingLagFrames: 5, projectileOnly: true,
                lungeX: 0, lungeY: 175, airLunge: true,
                damage: 10.5, baseKB: 210, kbScale: 2.2, angleDeg: -72, groundedAngleDeg: 42,
                hitstunFrames: 15, hitstopFrames: 5, shake: 6.0,
                rangedShot: { speed: 760, trajectoryDeg: 72, gravity: 0, range: 125, color: '#67e8f9' },
                hitbox: (f) => ({ x: f.x + f.w * 0.5 - 10, y: f.y + f.h - 10, w: 20, h: 30 })
            },
            SPEC_NEUTRAL: {
                name: 'CLOSE-QUARTER BURST',
                tier: 'SPECIAL', specialTech: 'KITE_VOLLEY', dirTag: 'FRONT', anim: 'KITE_BLASTER_FIRE',
                startupFrames: 10, activeFrames: 4, cooldownFrames: 18, specialColor: '#5eead4', projectileOnly: true,
                lungeX: -12, lungeY: 0,
                damage: 4.5, baseKB: 115, kbScale: 1.0, angleDeg: 24,
                hitstunFrames: 14, hitstopFrames: 4, shake: 5.0,
                rangedShot: { speed: 780, trajectoryDeg: 0, gravity: 0, range: 150, count: 3, spreadDeg: 9, color: '#5eead4' },
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w : f.x - 30, y: f.y + 12, w: 30, h: 24 })
            },
            SPEC_SIDE: {
                name: 'TAILWIND DASH',
                tier: 'SPECIAL', specialTech: 'KITE_TAILWIND', dirTag: 'FRONT', anim: 'KITE_BLASTER_FIRE',
                startupFrames: 5, activeFrames: 5, cooldownFrames: 9, specialColor: '#2dd4bf',
                lungeX: 215, lungeY: 0,
                damage: 10.0, baseKB: 225, kbScale: 2.2, angleDeg: 30,
                hitstunFrames: 15, hitstopFrames: 5, shake: 6.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 2 : f.x - 68 + 2, y: f.y + 5, w: 68, h: f.h - 10 })
            },
            SPEC_UP: {
                name: 'HIGH-BREAK BURST',
                tier: 'SPECIAL', specialTech: 'KITE_SKYWARD', dirTag: 'UP', anim: 'KITE_BLASTER_UP',
                startupFrames: 8, activeFrames: 4, cooldownFrames: 14, specialColor: '#5eead4', projectileOnly: true,
                lungeX: 0, lungeY: -560, airLunge: true,
                damage: 5.5, baseKB: 175, kbScale: 1.8, angleDeg: 84,
                hitstunFrames: 16, hitstopFrames: 6, shake: 7.0,
                rangedShot: { speed: 780, trajectoryDeg: -82, gravity: 0, range: 160, count: 2, spreadDeg: 7, color: '#5eead4' },
                hitbox: (f) => ({ x: f.x - 12, y: f.y - 40, w: f.w + 24, h: 48 })
            },
            SPEC_DOWN_GROUND: {
                name: 'GROUND PULSE',
                tier: 'SPECIAL', specialTech: 'KITE_GROUNDING', dirTag: 'DOWN', anim: 'KITE_BLASTER_DOWN',
                startupFrames: 9, activeFrames: 4, cooldownFrames: 16, specialColor: '#5eead4', projectileOnly: false,
                lungeX: 0, lungeY: 0,
                damage: 6.0, baseKB: 420, kbScale: 1.5, angleDeg: 25,
                hitstunFrames: 17, hitstopFrames: 5, shake: 6.5,
                //rangedShot: { speed: 760, trajectoryDeg: 20, gravity: 0, range: 160, color: '#5eead4' },
                hitbox: (f) => ({ x: f.x - 30, y: f.y + f.h - 15, w: f.w + 65, h: 24 })
            },
            SPEC_DOWN_AIR: {
                name: 'POINT-BLANK DROP',
                tier: 'SPECIAL', specialTech: 'KITE_FALCON_DROP', dirTag: 'DOWN', anim: 'KITE_BLASTER_DOWN',
                startupFrames: 6, activeFrames: 20, cooldownFrames: 13, specialColor: '#5eead4',
                lungeX: 0, lungeY: 700, airLunge: true,
                damage: 14.0, baseKB: 280, kbScale: 3.6, angleDeg: -90, stopOnHit: true, groundBounceOnLanding: true,
                hitstopFrames: 7, shake: 9.0,
                hitbox: (f) => ({ x: f.x - 10, y: f.y + f.h - 16, w: f.w + 20, h: 34 })
            }
        }
    ,

    visual: {
        kind: 'kite',
        capeStyle: 'long', decorated: true, hairHeight: 8,
        drawEquipment,
        palette(isAltPalette) { return {
                outline: '#08191c', hair: isAltPalette ? '#fbcfe8' : '#f1f5f9', hairHi: '#ffffff',
                skin: '#fed7aa', skinShade: '#fb923c', eye: '#2dd4bf',
                cape: isAltPalette ? '#be185d' : '#0f766e', capeDark: isAltPalette ? '#831843' : '#134e4a',
                armor: isAltPalette ? '#475569' : '#164e63', armorDark: '#0f2938',
                trim: isAltPalette ? '#f9a8d4' : '#5eead4', pants: '#0f172a', boots: '#1e293b',
                gauntlet: '#2dd4bf', fxCore: '#ecfeff', fxGlow: isAltPalette ? '#f472b6' : '#67e8f9',
                fxEdge: '#0e7490', blaster: isAltPalette ? '#f472b6' : '#0e7490', blasterDark: '#0f172a',
                blasterTrim: isAltPalette ? '#fbcfe8' : '#99f6e4'
            }; }
    }
};

export const ANIMATION_OVERRIDES = {
                KITE_BLASTER_FIRE:   { frames: [45, 46, 47], fps: 20, loop: false },
                KITE_BLASTER_UP:     { frames: [48, 49], fps: 17, loop: false },
                KITE_BLASTER_DOWN:   { frames: [50, 51], fps: 17, loop: false }
};
