// Fighter definition template: stats, move data, visual palette, and animation overrides.
export function drawEquipment(px, f, bobY, swordPose, cannonPose, blasterPose, PAL) {
    if (swordPose === 'FORWARD') {
        px(f, 22, 13 + bobY, 9, 3, PAL.fxGlow);
        px(f, 24, 14 + bobY, 7, 1, PAL.fxCore);
    } else if (swordPose === 'UP') {
        px(f, 18, 1 + bobY, 3, 11, PAL.fxGlow);
        px(f, 19, 2 + bobY, 1, 9, PAL.fxCore);
    } else if (swordPose === 'DOWN') {
        px(f, 17, 22 + bobY, 8, 4, PAL.fxGlow);
        px(f, 19, 23 + bobY, 5, 2, PAL.fxCore);
    } else {
        px(f, 20, 17 + bobY, 5, 2, PAL.trim);
        px(f, 24, 16 + bobY, 4, 2, PAL.fxGlow);
    }
}

export const CHARACTER = {
        id: 'IGNIS',
        name: 'TESLA',
        title: 'The Arc-Magnet Vanguard',
        runSpeed: 325,
        sprintSpeed: 510,
        airSpeed: 320,
        jumpForce: -700,
        doubleJumpForce: -660,
        moves: {
            N_GROUND: {
                name: 'VOLT JAB',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'ATK_SIDE',
                startupFrames: 4, activeFrames: 4, cooldownFrames: 6,
                lungeX: 60, lungeY: 0,
                damage: 7.5, baseKB: 145, kbScale: 1.8, angleDeg: 28,
                hitstunFrames: 13, hitstopFrames: 4, shake: 5.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 4 : f.x - 62 + 4, y: f.y + 8, w: 62, h: 38 })
            },
            S_GROUND: {
                name: 'ARC SHOVE GAUNTLET',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'ATK_SIDE',
                startupFrames: 4, activeFrames: 4, cooldownFrames: 5,
                lungeX: 130, lungeY: 0,
                damage: 9.0, baseKB: 155, kbScale: 1.8, angleDeg: 24,
                // TRUE COMBO: S-Ground -> D-Ground (4F + 13F recovery + 4F startup).
                hitstunFrames: 18, trueComboMaxPct: 50,
                hitstopFrames: 5, shake: 6.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 4 : f.x - 72 + 4, y: f.y + 10, w: 72, h: 36 })
            },
            U_GROUND: {
                name: 'VOLT UPPERCUT',
                tier: 'NORMAL', dirTag: 'UP', anim: 'ATK_UP',
                startupFrames: 4, activeFrames: 5, cooldownFrames: 7,
                lungeX: 20, lungeY: 0,
                damage: 12.0, baseKB: 300, kbScale: 2.8, angleDeg: 85,
                hitstunFrames: 16, hitstopFrames: 5, shake: 7.0,
                hitbox: (f) => ({ x: f.x - 14, y: f.y - 48, w: f.w + 28, h: 54 })
            },
            D_GROUND: {
                name: 'MAG-SWEEP',
                tier: 'NORMAL', dirTag: 'DOWN', anim: 'ATK_DOWN',
                startupFrames: 4, activeFrames: 4, cooldownFrames: 6,
                lungeX: 75, lungeY: 0,
                damage: 8.5, baseKB: 265, kbScale: 2.0, angleDeg: 82,
                hitstunFrames: 16, hitstopFrames: 5, shake: 6.0,
                hitbox: (f) => ({ x: f.x - 24, y: f.y + f.h - 22, w: f.w + 48, h: 24 })
            },
            N_AIR: {
                name: 'STATIC AURA RING',
                tier: 'NORMAL', dirTag: 'AROUND', anim: 'ATK_SIDE',
                startupFrames: 3, activeFrames: 5, cooldownFrames: 3, landingLagFrames: 3,
                lungeX: 20, lungeY: 0,
                damage: 7.5, baseKB: 155, kbScale: 1.7, angleDeg: 40,
                // TRUE COMBO: low N-Air -> U-Air (3F + 11F recovery + 4F startup).
                hitstunFrames: 18, trueComboMaxPct: 40,
                hitstopFrames: 4, shake: 5.5,
                hitbox: (f) => ({ x: f.x - 22, y: f.y - 14, w: f.w + 44, h: f.h + 24 })
            },
            S_AIR: {
                name: 'TESLA RAIL SLAM',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'ATK_SIDE',
                startupFrames: 6, activeFrames: 6, cooldownFrames: 8, landingLagFrames: 5,
                lungeX: 145, lungeY: 0,
                damage: 13.0, baseKB: 260, kbScale: 3.2, angleDeg: 28,
                hitstunFrames: 15, hitstopFrames: 6, shake: 8.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 4 : f.x - 70 + 4, y: f.y + 4, w: 70, h: 46 })
            },
            U_AIR: {
                name: 'ARC HALO',
                tier: 'NORMAL', dirTag: 'UP', anim: 'ATK_UP',
                startupFrames: 4, activeFrames: 5, cooldownFrames: 5, landingLagFrames: 4,
                lungeX: 10, lungeY: 0,
                damage: 10.5, baseKB: 250, kbScale: 2.8, angleDeg: 85,
                hitstunFrames: 15, hitstopFrames: 5, shake: 7.0,
                hitbox: (f) => ({ x: f.x - 16, y: f.y - 46, w: f.w + 32, h: 52 })
            },
            D_AIR: {
                name: 'MAGNETIC METEOR',
                tier: 'NORMAL', dirTag: 'DOWN', anim: 'ATK_DOWN',
                startupFrames: 6, activeFrames: 8, cooldownFrames: 10, landingLagFrames: 5,
                lungeX: 55, lungeY: 200, airLunge: true, bounceOnHit: true,
                damage: 11.0, baseKB: 240, kbScale: 3.0, angleDeg: -80, groundedAngleDeg: 80,
                hitstunFrames: 14, hitstopFrames: 5, shake: 7.5,
                hitbox: (f) => ({ x: f.x - 10, y: f.y + f.h - 12, w: f.w + 20, h: 42 })
            },
            SPEC_NEUTRAL: {
                name: 'MAGNETIC PULSE ORB',
                tier: 'SPECIAL', specialTech: 'MAG_ORB', dirTag: 'FRONT', anim: 'SPECIAL',
                startupFrames: 8, activeFrames: 6, cooldownFrames: 12, specialColor: '#38bdf8',
                lungeX: -15, lungeY: 0, reversePull: true, // Yanks enemy toward Tesla!
                damage: 8.5, baseKB: 205, kbScale: 1.5, angleDeg: 25,
                hitstunFrames: 16, hitstopFrames: 5, shake: 6.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w : f.x - 36, y: f.y + 12, w: 36, h: 28 })
            },
            SPEC_SIDE: {
                name: 'RAILGUN GRAPPLE',
                tier: 'SPECIAL', specialTech: 'RAIL_TETHER', dirTag: 'FRONT', anim: 'ATK_SIDE',
                startupFrames: 7, activeFrames: 7, cooldownFrames: 9, superArmor: true, specialColor: '#facc15',
                lungeX: 320, lungeY: 0, reversePull: true,
                damage: 12.5, baseKB: 220, kbScale: 2.0, angleDeg: 32,
                hitstunFrames: 16, hitstopFrames: 6, shake: 8.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 6 : f.x - 96 + 6, y: f.y + 8, w: 96, h: 36 })
            },
            SPEC_UP: {
                name: 'THUNDER COIL LAUNCH',
                tier: 'SPECIAL', specialTech: 'COIL_UPPER', dirTag: 'UP', anim: 'SPECIAL',
                startupFrames: 5, activeFrames: 13, cooldownFrames: 8, superArmor: true, specialColor: '#facc15',
                lungeX: 220, lungeY: -670, airLunge: true,
                damage: 16.0, baseKB: 320, kbScale: 4.0, angleDeg: 82,
                hitstunFrames: 18,
                hitstopFrames: 7, shake: 10.0,
                hitbox: (f) => ({ x: f.x - 18, y: f.y - 38, w: f.w + 36, h: f.h + 44 })
            },
            SPEC_DOWN_GROUND: {
                name: 'SOLAR FLARE NOVA',
                            tier: 'SPECIAL',
                            specialTech: 'SOLAR_NOVA',
                            dirTag: 'AROUND',
                            anim: 'SPECIAL',
                            startupFrames: 9,
                            activeFrames: 8,
                            cooldownFrames: 18,
                            specialColor: '#f43f5e',
                            lungeX: 0,
                            lungeY: 0,
                            damage: 15.0,
                            baseKB: 300,
                            kbScale: 3.2,
                            angleDeg: 45,
                            hitstopFrames: 8,
                            shake: 11.5,
                            hitbox: (f) => ({
                                x: f.x - 56,
                                y: f.y - 44,
                                w: f.w + 112,
                                h: f.h + 84
                            })
            },
            SPEC_DOWN_AIR: {
                name: 'ORBITAL SLAM',
                tier: 'SPECIAL', specialTech: 'ORBITAL_SLAM', dirTag: 'DOWN', anim: 'ATK_DOWN',
                startupFrames: 7, activeFrames: 26, cooldownFrames: 14, specialColor: '#facc15',
                lungeX: 0, lungeY: 780, airLunge: true,
                damage: 17.0, baseKB: 320, kbScale: 4.2, angleDeg: -90, stopOnHit: true, groundBounceOnLanding: true,
                hitstopFrames: 8, shake: 11.5,
                hitbox: (f) => ({ x: f.x - 14, y: f.y + f.h - 16, w: f.w + 28, h: 38 })
            }
        }
    ,

    visual: {
        kind: 'ignis',
        capeStyle: 'long', decorated: true, hairHeight: 8,
        drawEquipment,
        palette(isAltPalette) { return {
                outline: '#0a1120', hair: isAltPalette ? '#fda4af' : '#38bdf8', hairHi: '#e0f2fe',
                skin: '#fed7aa', skinShade: '#fdba74', eye: '#fde047',
                cape: isAltPalette ? '#e11d48' : '#0284c7', capeDark: isAltPalette ? '#9f1239' : '#0369a1',
                armor: isAltPalette ? '#334155' : '#1e3a8a', armorDark: '#172554', trim: '#facc15',
                pants: '#0f172a', boots: '#1e293b', gauntlet: '#facc15', fxCore: '#fef08a',
                fxGlow: isAltPalette ? '#fb7185' : '#38bdf8', fxEdge: '#0284c7'
            }; }
    }
};
