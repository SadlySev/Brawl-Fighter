// Fighter definition template: stats, move data, visual palette, and animation overrides.
export function drawEquipment(px, f, bobY, swordPose, cannonPose, blasterPose, PAL) {
}

export const CHARACTER = {
        id: 'KAI',
        name: 'VEX',
        title: 'The Chrono Assassin',
        runSpeed: 380,
        sprintSpeed: 580,
        airSpeed: 370,
        jumpForce: -720,
        doubleJumpForce: -680,
        moves: {
            N_GROUND: {
                name: 'TWIN CHRONO DAGGER',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'ATK_SIDE',
                startupFrames: 3, activeFrames: 8, cooldownFrames: 4,
                lungeX: 45, lungeY: 0, trueComboMaxPct: 55,
                hitWindows: [
                    { startF: 3, endF: 5, damage: 3.5, baseKB: 60, kbScale: 0.2, angleDeg: 20, hitstopFrames: 2, shake: 2.5, hitstunFrames: 9 },
                    { startF: 7, endF: 10, damage: 5.0, baseKB: 115, kbScale: 1.5, angleDeg: 28, hitstopFrames: 4, shake: 4.5, hitstunFrames: 18 }
                ],
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 4 : f.x - 52 + 4, y: f.y + 8, w: 52, h: 36 })
            },
            S_GROUND: {
                name: 'RIFT LUNGE SLASH',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'ATK_SIDE',
                startupFrames: 4, activeFrames: 5, cooldownFrames: 6,
                lungeX: 125, lungeY: 0,
                damage: 10.5, baseKB: 195, kbScale: 2.4, angleDeg: 30,
                hitstunFrames: 15, hitstopFrames: 5, shake: 6.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 6 : f.x - 68 + 6, y: f.y + 6, w: 68, h: 40 })
            },
            U_GROUND: {
                name: 'SKY FANG UPPER',
                tier: 'NORMAL', dirTag: 'UP', anim: 'ATK_UP',
                startupFrames: 4, activeFrames: 5, cooldownFrames: 7,
                lungeX: 20, lungeY: 0,
                damage: 9.5, baseKB: 230, kbScale: 2.6, angleDeg: 86,
                hitstunFrames: 16, hitstopFrames: 5, shake: 6.0,
                hitbox: (f) => ({ x: f.x - 10, y: f.y - 46, w: f.w + 20, h: 52 })
            },
            D_GROUND: {
                name: 'CHRONO TRIP SWEEP',
                tier: 'NORMAL', dirTag: 'DOWN', anim: 'ATK_DOWN',
                startupFrames: 3, activeFrames: 4, cooldownFrames: 4,
                lungeX: 105, lungeY: 0,
                damage: 6.5, baseKB: 230, kbScale: 1.2, angleDeg: 75,
                // TRUE COMBO: D-Ground -> U-Ground (3F + 11F recovery + 4F startup).
                hitstunFrames: 18, trueComboMaxPct: 55,
                hitstopFrames: 4, shake: 5.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + 2 : f.x - 28, y: f.y + f.h - 20, w: f.w + 26, h: 22 })
            },
            N_AIR: {
                name: 'VOID CYCLONE',
                tier: 'NORMAL', dirTag: 'AROUND', anim: 'ATK_SIDE',
                startupFrames: 4, activeFrames: 6, cooldownFrames: 5, landingLagFrames: 3,
                lungeX: 15, lungeY: 0,
                damage: 8.5, baseKB: 150, kbScale: 1.8, angleDeg: 36,
                hitstunFrames: 12, hitstopFrames: 4, shake: 4.5,
                hitbox: (f) => ({ x: f.x - 18, y: f.y - 8, w: f.w + 36, h: f.h + 16 })
            },
            S_AIR: {
                name: 'WARP CRESCENT',
                tier: 'NORMAL', dirTag: 'FRONT', anim: 'ATK_SIDE',
                startupFrames: 4, activeFrames: 5, cooldownFrames: 6, landingLagFrames: 5,
                lungeX: 100, lungeY: 0,
                damage: 11.5, baseKB: 210, kbScale: 2.8, angleDeg: 32,
                hitstunFrames: 14, hitstopFrames: 5, shake: 6.5,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 4 : f.x - 62 + 4, y: f.y + 4, w: 62, h: 42 })
            },
            U_AIR: {
                name: 'APEX FLIP SCISSOR',
                tier: 'NORMAL', dirTag: 'UP', anim: 'ATK_UP',
                startupFrames: 8, activeFrames: 12, cooldownFrames: 5, landingLagFrames: 6,
                lungeX: 15, lungeY: 50,
                damage: 9.5, baseKB: 300, kbScale: 1.4, angleDeg: 82,
                hitstunFrames: 13, hitstopFrames: 4, shake: 5.0,
                hitbox: (f) => ({ x: f.x - 10, y: f.y - 44, w: f.w + 40, h: 30 })
            },
            D_AIR: {
                name: 'PHASE DRILL KICK',
                tier: 'NORMAL', dirTag: 'DOWN', anim: 'ATK_DOWN',
                startupFrames: 5, activeFrames: 10, cooldownFrames: 8, landingLagFrames: 5,
                lungeX: 280, lungeY: 320, airLunge: true, bounceOnHit: true,
                damage: 9.5, baseKB: 190, kbScale: 2.2, angleDeg: -55, groundedAngleDeg: 50,
                hitstunFrames: 13, hitstopFrames: 5, shake: 6.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + 2 : f.x - 20, y: f.y + f.h - 20, w: f.w + 18, h: 34 })
            },
            SPEC_NEUTRAL: {
                name: 'CHRONO SHURIKEN',
                tier: 'SPECIAL', specialTech: 'STASIS_DISC', dirTag: 'FRONT', anim: 'SPECIAL',
                startupFrames: 7, activeFrames: 6, cooldownFrames: 11, specialColor: '#c084fc',
                lungeX: -20, lungeY: 0,
                damage: 8.0, baseKB: 205, kbScale: 1.7, angleDeg: 35,
                hitstunFrames: 14, hitstopFrames: 4, shake: 5.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w : f.x - 34, y: f.y + 14, w: 34, h: 26 })
            },
            SPEC_SIDE: {
                name: 'PHASE SLASH',
                tier: 'SPECIAL', specialTech: 'PHASE_SLASH', dirTag: 'FRONT', anim: 'DASH',
                startupFrames: 5, activeFrames: 6, cooldownFrames: 8, specialColor: '#2dd4bf',
                lungeX: 0, lungeY: 0,
                damage: 11.0, baseKB: 320, kbScale: 2.2, angleDeg: 25,
                hitstunFrames: 15, hitstopFrames: 5, shake: 7.0,
                hitbox: (f) => ({ x: f.facing === 1 ? f.x + f.w - 8 : f.x - 64 + 8, y: f.y + 4, w: 64, h: f.h - 6 })
            },
            SPEC_UP: {
                name: 'TEMPORAL VORTEX LIFT',
                tier: 'SPECIAL', specialTech: 'TEMPORAL_LIFT', dirTag: 'UP', anim: 'ATK_UP',
                startupFrames: 4, activeFrames: 14, cooldownFrames: 8, specialColor: '#c084fc',
                lungeX: 60, lungeY: -390, airLunge: true,
                hitWindows: [
                    { startF: 4, endF: 6, damage: 3.0, baseKB: 100, kbScale: 0.3, angleDeg: 86, hitstopFrames: 2, shake: 3.0, hitstunFrames: 10 },
                    { startF: 9, endF: 11, damage: 3.0, baseKB: 100, kbScale: 0.3, angleDeg: 86, hitstopFrames: 2, shake: 3.0, hitstunFrames: 10 },
                    { startF: 14, endF: 18, damage: 7.0, baseKB: 270, kbScale: 3.8, angleDeg: 82, hitstopFrames: 6, shake: 8.5 }
                ],
                hitbox: (f) => ({ x: f.x - 14, y: f.y - 42, w: f.w + 28, h: 56 })
            },
            SPEC_DOWN_GROUND: {
                name: 'STASIS FIELD',
                tier: 'SPECIAL', specialTech: 'STASIS_ZONE', dirTag: 'AROUND', anim: 'SPECIAL',
                startupFrames: 6, activeFrames: 8, cooldownFrames: 10, specialColor: '#2dd4bf',
                lungeX: 0, lungeY: 0, damage: 6.0, baseKB: 40, kbScale: 0.2, angleDeg: 80,
                hitstunFrames: 17, hitstopFrames: 4, shake: 4.5,
                hitbox: (f) => ({ x: f.x - 24, y: f.y + 8, w: f.w + 48, h: f.h - 8 })
            },
            SPEC_DOWN_AIR: {
                name: 'WARP DIVE AMBUSH',
                tier: 'SPECIAL', specialTech: 'WARP_DIVE', dirTag: 'DOWN', anim: 'ATK_DOWN',
                startupFrames: 7, activeFrames: 24, cooldownFrames: 13, specialColor: '#c084fc',
                lungeX: 0, lungeY: 760, airLunge: true,
                damage: 15.0, baseKB: 285, kbScale: 3.6, angleDeg: -90, stopOnHit: true, groundBounceOnLanding: true,
                hitstopFrames: 7, shake: 9.5,
                hitbox: (f) => ({ x: f.x - 10, y: f.y + f.h - 18, w: f.w + 20, h: 34 })
            }
        }
    ,

    visual: {
        kind: 'kai',
        capeStyle: 'short', decorated: false, hairHeight: 5,
        drawEquipment,
        palette(isAltPalette) { return {
                outline: '#090d16', hair: isAltPalette ? '#f8fafc' : '#e2e8f0', hairHi: '#ffffff',
                skin: '#fed7aa', skinShade: '#fdba74', eye: isAltPalette ? '#2dd4bf' : '#c084fc',
                cape: isAltPalette ? '#0d9488' : '#7e22ce', capeDark: isAltPalette ? '#115e59' : '#581c87',
                armor: isAltPalette ? '#1e293b' : '#311042', armorDark: '#0f172a', trim: '#2dd4bf',
                pants: '#0f172a', boots: '#334155', gauntlet: '#c084fc', fxCore: '#ffffff',
                fxGlow: isAltPalette ? '#2dd4bf' : '#c084fc', fxEdge: '#7e22ce'
            }; }
    }
};
