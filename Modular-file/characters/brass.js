// Fighter definition template: stats, move data, visual palette, and animation overrides.
export function drawEquipment(px, f, bobY, swordPose, cannonPose, blasterPose, PAL) {
    if (cannonPose === 'UP') {
        px(f, 18, 14 + bobY, 7, 6, PAL.cannonDark);
        px(f, 20, 10 + bobY, 7, 7, PAL.cannon);
        px(f, 23, 6 + bobY, 7, 7, PAL.cannonDark);
        px(f, 25, 4 + bobY, 5, 4, PAL.trim);
        px(f, 22, 11 + bobY, 3, 2, PAL.fxGlow);
    } else if (cannonPose === 'DOWN') {
        px(f, 18, 15 + bobY, 7, 6, PAL.cannonDark);
        px(f, 22, 18 + bobY, 7, 6, PAL.cannon);
        px(f, 25, 23 + bobY, 6, 6, PAL.cannonDark);
        px(f, 27, 25 + bobY, 4, 3, PAL.trim);
        px(f, 23, 20 + bobY, 3, 2, PAL.fxGlow);
    } else {
        px(f, 17, 15 + bobY, 8, 6, PAL.cannonDark);
        px(f, 20, 14 + bobY, 9, 5, PAL.cannon);
        px(f, 27, 13 + bobY, 5, 7, PAL.cannonDark);
        px(f, 28, 14 + bobY, 3, 5, PAL.trim);
        px(f, 21, 16 + bobY, 5, 1, PAL.fxGlow);
    }
}

export function drawExtraAnimationFrames(drawCharacterPose, px, PAL) {
    // Air side: recoil into a forward cannon burst, then carry through.
    drawCharacterPose(32, {
        leanX: 2, capeLift: 3, cannonPose: 'SIDE',
        leftArm: { x: 9, y: 13, w: 4, h: 5 },
        rightArm: { x: 17, y: 13, w: 6, h: 4 },
        leftLeg: { x: 10, y: 21, w: 4, h: 6, bootY: 26 },
        rightLeg: { x: 18, y: 20, w: 4, h: 5, bootY: 24 }
    });
    px(32, 28, 12, 4, 8, PAL.fxEdge);
    px(32, 30, 13, 2, 6, PAL.fxCore);
    drawCharacterPose(33, {
        leanX: 4, capeLift: 4, cannonPose: 'SIDE',
        leftArm: { x: 8, y: 14, w: 4, h: 5 },
        rightArm: { x: 18, y: 12, w: 7, h: 4 },
        leftLeg: { x: 8, y: 21, w: 5, h: 5, bootY: 25 },
        rightLeg: { x: 17, y: 22, w: 5, h: 4, bootY: 24 }
    });
    px(33, 27, 10, 5, 11, PAL.fxGlow);
    px(33, 30, 11, 2, 8, PAL.fxCore);
    drawCharacterPose(34, {
        leanX: -1, capeLift: -4, cannonPose: 'SIDE',
        leftArm: { x: 8, y: 12, w: 4, h: 5 },
        rightArm: { x: 17, y: 14, w: 5, h: 4 },
        leftLeg: { x: 9, y: 21, w: 4, h: 5, bootY: 25 },
        rightLeg: { x: 18, y: 22, w: 4, h: 5, bootY: 26 }
    });
    px(34, 3, 13, 8, 3, PAL.fxEdge);
    px(34, 5, 12, 6, 2, PAL.fxGlow);

    // Air down: tuck in and drive the cannon into a curling impact.
    drawCharacterPose(35, {
        leanX: 1, capeLift: -3, cannonPose: 'DOWN',
        leftArm: { x: 8, y: 12, w: 4, h: 5 },
        rightArm: { x: 19, y: 16, w: 5, h: 5 },
        leftLeg: { x: 10, y: 20, w: 4, h: 5, bootY: 24 },
        rightLeg: { x: 17, y: 19, w: 4, h: 5, bootY: 23 }
    });
    px(35, 24, 25, 6, 5, PAL.fxEdge);
    px(35, 27, 27, 4, 4, PAL.fxGlow);
    drawCharacterPose(36, {
        leanX: 2, capeLift: -5, cannonPose: 'DOWN',
        leftArm: { x: 8, y: 11, w: 4, h: 5 },
        rightArm: { x: 20, y: 17, w: 5, h: 4 },
        leftLeg: { x: 9, y: 19, w: 4, h: 5, bootY: 23 },
        rightLeg: { x: 16, y: 20, w: 5, h: 5, bootY: 24 }
    });
    px(36, 16, 27, 13, 3, PAL.fxGlow);
    px(36, 20, 29, 8, 2, PAL.fxCore);

    // Ground down: low braced stance followed by a floor-skimming blast.
    drawCharacterPose(37, {
        bobY: 2, leanX: 2, capeLift: -1, cannonPose: 'DOWN',
        leftArm: { x: 8, y: 16, w: 5, h: 4 },
        rightArm: { x: 18, y: 16, w: 5, h: 4 },
        leftLeg: { x: 8, y: 23, w: 6, h: 5, bootY: 27 },
        rightLeg: { x: 18, y: 23, w: 6, h: 5, bootY: 27 }
    });
    px(37, 22, 25, 7, 5, PAL.fxGlow);
    drawCharacterPose(38, {
        bobY: 2, leanX: 3, capeLift: -2, cannonPose: 'DOWN',
        leftArm: { x: 8, y: 15, w: 5, h: 4 },
        rightArm: { x: 19, y: 16, w: 5, h: 4 },
        leftLeg: { x: 7, y: 23, w: 6, h: 5, bootY: 27 },
        rightLeg: { x: 19, y: 23, w: 6, h: 5, bootY: 27 }
    });
    px(38, 1, 28, 12, 2, PAL.fxCore);
    px(38, 13, 27, 17, 4, PAL.fxGlow);
    px(38, 21, 29, 8, 2, PAL.fxCore);

    // Neutral light: a quick, close-range muzzle pop.
    drawCharacterPose(39, {
        bobY: 1, leanX: 0, cannonPose: 'SIDE',
        leftArm: { x: 10, y: 14, w: 4, h: 5 },
        rightArm: { x: 18, y: 14, w: 5, h: 4 }
    });
    px(39, 28, 14, 4, 5, PAL.fxEdge);
    drawCharacterPose(40, {
        bobY: 1, leanX: 1, cannonPose: 'SIDE',
        leftArm: { x: 9, y: 14, w: 4, h: 5 },
        rightArm: { x: 19, y: 13, w: 6, h: 4 }
    });
    px(40, 27, 11, 5, 10, PAL.fxGlow);
    px(40, 30, 13, 3, 6, PAL.fxCore);

    // Air up: rise behind a vertical flame-and-smoke recoil.
    drawCharacterPose(41, {
        bobY: -1, leanX: 1, capeLift: 4, cannonPose: 'UP',
        leftArm: { x: 9, y: 12, w: 4, h: 5 },
        rightArm: { x: 18, y: 8, w: 5, h: 6 },
        leftLeg: { x: 10, y: 20, w: 4, h: 5, bootY: 24 },
        rightLeg: { x: 17, y: 19, w: 4, h: 5, bootY: 23 }
    });
    px(41, 25, 1, 4, 6, PAL.fxEdge);
    px(41, 26, 0, 2, 4, PAL.fxCore);
    drawCharacterPose(42, {
        bobY: -2, leanX: 1, capeLift: 5, cannonPose: 'UP',
        leftArm: { x: 8, y: 11, w: 4, h: 5 },
        rightArm: { x: 18, y: 6, w: 5, h: 7 },
        leftLeg: { x: 9, y: 20, w: 4, h: 5, bootY: 24 },
        rightLeg: { x: 17, y: 19, w: 4, h: 5, bootY: 23 }
    });
    px(42, 23, 0, 8, 5, PAL.fxGlow);
    px(42, 25, 0, 4, 3, PAL.fxCore);
    px(42, 27, 5, 3, 4, PAL.fxEdge);

    // Ground side: a deep forward lean with a sustained cannon ram.
    drawCharacterPose(43, {
        bobY: 2, leanX: 2, capeLift: -2, cannonPose: 'SIDE',
        leftArm: { x: 8, y: 14, w: 5, h: 4 },
        rightArm: { x: 18, y: 13, w: 7, h: 4 },
        leftLeg: { x: 7, y: 22, w: 6, h: 5, bootY: 26 },
        rightLeg: { x: 18, y: 22, w: 7, h: 4, bootY: 25 }
    });
    px(43, 28, 12, 4, 7, PAL.fxEdge);
    drawCharacterPose(44, {
        bobY: 1, leanX: 4, capeLift: -3, cannonPose: 'SIDE',
        leftArm: { x: 7, y: 14, w: 5, h: 4 },
        rightArm: { x: 20, y: 12, w: 7, h: 4 },
        leftLeg: { x: 6, y: 22, w: 7, h: 5, bootY: 26 },
        rightLeg: { x: 17, y: 22, w: 8, h: 4, bootY: 25 }
    });
    px(44, 27, 10, 5, 11, PAL.fxGlow);
    px(44, 30, 12, 2, 7, PAL.fxCore);
}

export const CHARACTER = {
        id: 'BRASS',
        name: 'BRASS',
        title: 'The Powderline Artillerist',
        runSpeed: 300,
        sprintSpeed: 470,
        airSpeed: 290,
        jumpForce: -690,
        doubleJumpForce: -640,
        moves: {
            N_GROUND: {
                name: 'MUZZLE TAP',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'BRASS_GROUND_NEUTRAL',
                startupFrames: 4, activeFrames: 5, cooldownFrames: 5,
                lungeX: 35, lungeY: 0,
                damage: 6.5, baseKB: 105, kbScale: 1.0, angleDeg: 25,
                hitstunFrames: 12, hitstopFrames: 3, shake: 4.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 2 : f.x - 50 + 2, y: f.y + 10, w: 50, h: 34 })
            },
            S_GROUND: {
                name: 'RECOIL RAM',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'BRASS_GROUND_SIDE',
                startupFrames: 5, activeFrames: 5, cooldownFrames: 8,
                lungeX: 190, lungeY: 0,
                damage: 10.0, baseKB: 185, kbScale: 2.2, angleDeg: 28,
                hitstunFrames: 18, hitstopFrames: 5, shake: 6.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 4 : f.x - 76 + 4, y: f.y + 8, w: 76, h: 40 })
            },
            U_GROUND: {
                name: 'MUZZLE LIFT',
                tier: 'NORMAL', dirTag: 'UP', anim: 'ATK_UP',
                startupFrames: 5, activeFrames: 5, cooldownFrames: 7,
                lungeX: 0, lungeY: 0,
                damage: 9.0, baseKB: 225, kbScale: 2.4, angleDeg: 84,
                hitstunFrames: 16, hitstopFrames: 5, shake: 6.0,
                hitbox: (f) => ({ x: f.x - 12, y: f.y - 44, w: f.w + 24, h: 52 })
            },
            D_GROUND: {
                name: 'POWDER SWEEP',
                tier: 'NORMAL', dirTag: 'DOWN', anim: 'BRASS_GROUND_DOWN',
                startupFrames: 3, activeFrames: 4, cooldownFrames: 4,
                lungeX: 70, lungeY: 0,
                damage: 6.0, baseKB: 115, kbScale: 0.8, angleDeg: 25,
                hitstunFrames: 20, trueComboMaxPct: 45, hitstopFrames: 4, shake: 4.5,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + 2 : f.x - 28, y: f.y + f.h - 18, w: f.w + 26, h: 20 })
            },
            N_AIR: {
                name: 'GRAPESHOT RING',
                tier: 'NORMAL', dirTag: 'AROUND', anim: 'ATK_SIDE',
                startupFrames: 4, activeFrames: 5, cooldownFrames: 4, landingLagFrames: 3,
                lungeX: 0, lungeY: 0,
                damage: 6.5, baseKB: 125, kbScale: 0.9, angleDeg: 55,
                hitstunFrames: 19, trueComboMaxPct: 40, hitstopFrames: 4, shake: 4.5,
                hitbox: (f) => ({ x: f.x - 20, y: f.y - 10, w: f.w + 40, h: f.h + 20 })
            },
            S_AIR: {
                name: 'AFTERBURN THRUST',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'BRASS_AIR_SIDE',
                startupFrames: 6, activeFrames: 5, cooldownFrames: 7, landingLagFrames: 5,
                lungeX: 75, lungeY: 0,
                damage: 10.0, baseKB: 205, kbScale: 2.3, angleDeg: 32,
                hitstunFrames: 14, hitstopFrames: 5, shake: 6.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 2 : f.x - 62 + 2, y: f.y + 8, w: 62, h: 38 })
            },
            U_AIR: {
                name: 'UPDRAFT POP',
                tier: 'NORMAL', dirTag: 'UP', anim: 'BRASS_AIR_UP',
                startupFrames: 4, activeFrames: 5, cooldownFrames: 5, landingLagFrames: 4,
                lungeX: 0, lungeY: 0,
                damage: 8.0, baseKB: 210, kbScale: 2.2, angleDeg: 84,
                hitstunFrames: 15, hitstopFrames: 5, shake: 5.5,
                hitbox: (f) => ({ x: f.x - 12, y: f.y - 40, w: f.w + 24, h: 48 })
            },
            D_AIR: {
                name: 'FALLING FUSE',
                tier: 'NORMAL', dirTag: 'DOWN', anim: 'BRASS_AIR_DOWN',
                startupFrames: 5, activeFrames: 6, cooldownFrames: 7, landingLagFrames: 4,
                lungeX: 0, lungeY: 0,
                damage: 9.0, baseKB: 185, kbScale: 2.0, angleDeg: -70, groundedAngleDeg: 45,
                hitstunFrames: 13, hitstopFrames: 5, shake: 5.5,
                hitbox: (f) => ({ x: f.x - 10, y: f.y + f.h - 12, w: f.w + 20, h: 32 })
            },
            SPEC_NEUTRAL: {
                name: 'CANNONBALL',
                tier: 'SPECIAL', specialTech: 'BRASS_CANNONBALL', dirTag: 'FRONT', anim: 'SPECIAL',
                startupFrames: 8, activeFrames: 5, cooldownFrames: 13, specialColor: '#fb923c',
                lungeX: -45, lungeY: 0,
                damage: 9.0, baseKB: 190, kbScale: 1.8, angleDeg: 32,
                hitstunFrames: 15, hitstopFrames: 5, shake: 6.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w : f.x - 30, y: f.y + 14, w: 30, h: 24 })
            },
            SPEC_SIDE: {
                name: 'BACKBLAST CHARGE',
                tier: 'SPECIAL', specialTech: 'BRASS_BACKBLAST', dirTag: 'FRONT', anim: 'DASH',
                startupFrames: 4, activeFrames: 6, cooldownFrames: 10, specialColor: '#f97316',
                lungeX: 0, lungeY: 0,
                damage: 11.0, baseKB: 255, kbScale: 2.4, angleDeg: 30,
                hitstunFrames: 15, hitstopFrames: 6, shake: 7.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 4 : f.x - 72 + 4, y: f.y + 6, w: 72, h: f.h - 8 })
            },
            SPEC_UP: {
                name: 'POWDER BOOST',
                tier: 'SPECIAL', specialTech: 'BRASS_POWDER_BOOST', dirTag: 'UP', anim: 'SPECIAL',
                startupFrames: 5, activeFrames: 7, cooldownFrames: 10, specialColor: '#fbbf24',
                lungeX: 0, lungeY: -560, airLunge: true,
                damage: 9.0, baseKB: 260, kbScale: 2.8, angleDeg: 82,
                hitstunFrames: 16, hitstopFrames: 6, shake: 7.0,
                hitbox: (f) => ({ x: f.x - 14, y: f.y - 40, w: f.w + 28, h: 50 })
            },
            SPEC_DOWN_GROUND: {
                name: 'POWDER KEG',
                tier: 'SPECIAL', specialTech: 'BRASS_POWDER_KEG', dirTag: 'AROUND', anim: 'SPECIAL',
                startupFrames: 8, activeFrames: 6, cooldownFrames: 14, specialColor: '#fb923c',
                lungeX: 0, lungeY: 0,
                damage: 12.0, baseKB: 255, kbScale: 2.7, angleDeg: 55,
                hitstunFrames: 16, hitstopFrames: 7, shake: 8.0,
                hitbox: (f) => ({ x: f.x - 28, y: f.y - 8, w: f.w + 56, h: f.h + 16 })
            },
            SPEC_DOWN_AIR: {
                name: 'CANNON DIVE',
                tier: 'SPECIAL', specialTech: 'BRASS_CANNON_DIVE', dirTag: 'DOWN', anim: 'ATK_DOWN',
                startupFrames: 7, activeFrames: 22, cooldownFrames: 14, specialColor: '#fb923c',
                lungeX: 0, lungeY: 730, airLunge: true,
                damage: 15.0, baseKB: 290, kbScale: 3.8, angleDeg: -90, stopOnHit: true, groundBounceOnLanding: true,
                hitstopFrames: 7, shake: 9.5,
                hitbox: (f) => ({ x: f.x - 12, y: f.y + f.h - 18, w: f.w + 24, h: 36 })
            }
        }
    ,

    visual: {
        kind: 'brass',
        capeStyle: 'long', decorated: true, hairHeight: 8,
        drawEquipment,
        palette(isAltPalette) { return {
                outline: '#21130d', hair: isAltPalette ? '#fef3c7' : '#78350f', hairHi: '#fdba74',
                skin: '#fed7aa', skinShade: '#c2410c', eye: '#fef08a',
                cape: isAltPalette ? '#1d4ed8' : '#c2410c', capeDark: isAltPalette ? '#1e3a8a' : '#7c2d12',
                armor: isAltPalette ? '#475569' : '#78350f', armorDark: '#292018',
                trim: isAltPalette ? '#67e8f9' : '#f59e0b', pants: '#292018', boots: '#451a03',
                gauntlet: '#f59e0b', fxCore: '#fff7ed', fxGlow: isAltPalette ? '#67e8f9' : '#fb923c',
                fxEdge: '#c2410c', cannon: isAltPalette ? '#38bdf8' : '#d97706', cannonDark: '#292018'
            }; }
    }
};

export const ANIMATION_OVERRIDES = {
                BRASS_AIR_SIDE:      { frames: [32, 33, 34], fps: 20, loop: false },
                BRASS_AIR_DOWN:      { frames: [35, 36], fps: 16, loop: false },
                BRASS_GROUND_DOWN:   { frames: [37, 38], fps: 16, loop: false },
                BRASS_GROUND_NEUTRAL:{ frames: [39, 40], fps: 18, loop: false },
                BRASS_AIR_UP:        { frames: [41, 42], fps: 17, loop: false },
                BRASS_GROUND_SIDE:   { frames: [43, 44], fps: 18, loop: false },
};
