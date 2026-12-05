import { BALANCE_CONFIG, PHYSICS, FRAME_W, FRAME_H, SPRITE_FRAMES, FRAME_SEC, BASE_SIDE_DIST, BASE_TOP_DIST, SIDE_MARGIN, STAGE_DECK_Y, REF_VIEW_W, REF_VIEW_H } from './config.js';
import { CHARACTER_DATA, CHARACTER_ART, ANIM_DEFS } from './characters/index.js';

/**
         * ============================================================================
         * AETHER FIGHTER: DUEL EDITION v2.4 — DISTINCT FIGHTER COMBOS
         * ============================================================================
         * 1. VEX true combos: D-Ground -> U-Ground; final N-Ground hit -> S-Ground.
         * 2. TESLA true combos: S-Ground -> D-Ground; low N-Air -> U-Air.
         * 3. String Combos (1F - 20F Escape Window):
         *    - Defender exits hitstun before the next hit lands and can escape using
         *      JUMP, DODGE (Spot/Air/Backdash), or FAST FALL.
         *    - Live HUD Combo Banner & Floating Callouts display exact frame gap (0F vs XF)
         *      and confirm when a defender escapes via Jump, Dodge, or Fast Fall!
         */
        export function startGame() {
            'use strict';

            // ------------------------------------------------------------------------
            // 1. CANVAS, CLOCKTOWER ARENA & DYNAMIC 2-PLAYER CAMERA
            // ------------------------------------------------------------------------
            const canvas = document.getElementById('gameCanvas');
            const ctx = canvas.getContext('2d');



            const SIDE_BORDER_DIST = Math.round(BASE_SIDE_DIST * BALANCE_CONFIG.sideBorderMultiplier);
            const TOP_BORDER_DIST = Math.round(BASE_TOP_DIST * BALANCE_CONFIG.topBorderMultiplier);

            const STAGE_CENTER_X = SIDE_MARGIN + SIDE_BORDER_DIST;
            const WORLD_W = STAGE_CENTER_X * 2;
            const WORLD_H = STAGE_DECK_Y + BALANCE_CONFIG.bottomBorderOffset + 80;

            const BLAST_ZONE = {
                left: STAGE_CENTER_X - SIDE_BORDER_DIST,
                right: STAGE_CENTER_X + SIDE_BORDER_DIST,
                top: STAGE_DECK_Y - TOP_BORDER_DIST,
                bottom: STAGE_DECK_Y + BALANCE_CONFIG.bottomBorderOffset
            };

            let viewScale = 1;

            const camera = {
                x: STAGE_CENTER_X - REF_VIEW_W * 0.5,
                y: STAGE_DECK_Y - 95 - REF_VIEW_H * 0.5,
                zoom: 1,
                shakeTimer: 0,
                shakeIntensity: 0
            };

            function resizeCanvas() {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                const scaleX = canvas.width / REF_VIEW_W;
                const scaleY = canvas.height / REF_VIEW_H;
                viewScale = Math.max(scaleX, scaleY);
            }

            window.addEventListener('resize', resizeCanvas);
            resizeCanvas();

            // ------------------------------------------------------------------------
            // 2. PROCEDURAL 32x32 PIXEL-ART SPRITE SHEETS + P2 ALTS
            // ------------------------------------------------------------------------






            function buildFighterSpriteSheet(charId, isAltPalette = false) {
                const sheet = document.createElement('canvas');
                sheet.width = FRAME_W * SPRITE_FRAMES;
                sheet.height = FRAME_H;
                const sctx = sheet.getContext('2d');
                sctx.imageSmoothingEnabled = false;

                const characterVisual = CHARACTER_DATA[charId].visual;
                const PAL = characterVisual.palette(isAltPalette);

                function px(f, x, y, w, h, color) {
                    sctx.fillStyle = color;
                    sctx.fillRect(f * FRAME_W + Math.round(x), Math.round(y), Math.round(w), Math.round(h));
                }

                function drawCharacterPose(f, opts = {}) {
                    const {
                        bobY = 0,
                        leanX = 0,
                        blink = false,
                        revealEyes = false,
                        capeWave = 0,
                        capeLift = 0,
                        leftArm = { x: 10, y: 15, w: 3, h: 6 },
                        rightArm = { x: 19, y: 15, w: 3, h: 6 },
                        leftLeg = { x: 12, y: 22, w: 3, h: 7, bootY: 27 },
                        rightLeg = { x: 17, y: 22, w: 3, h: 7, bootY: 27 },
                        swordPose = null,
                        cannonPose = 'SIDE',
                        blasterPose = 'SIDE'
                    } = opts;

                    const hx = 11 + leanX;
                    const hy = 3 + bobY;
                    const tx = 11 + Math.round(leanX * 0.6);
                    const ty = 13 + bobY;

                    const tailY = ty + 1 + capeLift;
                    if (characterVisual.capeStyle !== 'none') {
                        if (characterVisual.capeStyle === 'short') {
                            px(f, tx - 4, tailY + capeWave, 5, 3, PAL.capeDark);
                            px(f, tx - 8, tailY + 1 - capeWave, 5, 3, PAL.cape);
                            px(f, tx - 10, tailY + 2 + capeWave, 3, 2, PAL.capeDark);
                        } else {
                            px(f, tx - 4, tailY + capeWave, 6, 8, PAL.capeDark);
                            px(f, tx - 7, tailY + 2 - capeWave, 5, 8, PAL.cape);
                        }
                    }

                    px(f, leftArm.x, leftArm.y + bobY, leftArm.w, leftArm.h, PAL.armorDark);
                    px(f, leftArm.x, leftArm.y + leftArm.h - 2 + bobY, leftArm.w, 2, PAL.gauntlet);

                    px(f, leftLeg.x, leftLeg.y, leftLeg.w, leftLeg.h, PAL.pants);
                    px(f, leftLeg.x - 1, leftLeg.bootY, leftLeg.w + 2, 3, PAL.boots);
                    px(f, rightLeg.x, rightLeg.y, rightLeg.w, rightLeg.h, PAL.pants);
                    px(f, rightLeg.x - 1, rightLeg.bootY, rightLeg.w + 2, 3, PAL.trim);

                    px(f, tx, ty, 10, 9, PAL.armor);
                    px(f, tx, ty, 2, 9, PAL.armorDark);
                    px(f, tx, ty + 7, 10, 2, PAL.trim);
                    if (characterVisual.decorated) {
                        px(f, tx + 3, ty + 2, 5, 3, PAL.trim);
                        px(f, tx - 1, ty, 3, 3, PAL.trim);
                    }

                    px(f, tx - 1, ty - 1, 12, 3, PAL.cape);

                    px(f, hx, hy, 10, 9, PAL.skin);
                    px(f, hx, hy + 7, 10, 2, PAL.skinShade);
                    px(f, hx - 1, hy - 1, 12, 4, PAL.hair);
                    px(f, hx - 1, hy + 2, 3, characterVisual.hairHeight, PAL.hair);
                    px(f, hx + 2, hy - 2, 7, 2, PAL.hairHi);
                    if (characterVisual.spikedHair) {
                        px(f, hx - 2, hy - 4, 3, 4, PAL.hair);
                        px(f, hx + 1, hy - 6, 3, 5, PAL.hair);
                        px(f, hx + 5, hy - 5, 4, 4, PAL.hairHi);
                    }
                    if (characterVisual.decorated) {
                        px(f, hx + 1, hy - 3, 2, 3, PAL.trim);
                        px(f, hx, hy - 4, 2, 2, PAL.fxCore);
                    }

                    if (characterVisual.blindfold && !revealEyes) {
                        px(f, hx - 1, hy + 3, 12, 4, PAL.blindfold);
                        px(f, hx - 2, hy + 4, 2, 2, PAL.blindfold);
                    } else if (blink) {
                        px(f, hx + 6, hy + 5, 3, 1, PAL.outline);
                    } else {
                        px(f, hx + 6, hy + 4, 2, 3, '#ffffff');
                        px(f, hx + 7, hy + 4, 2, 3, PAL.eye);
                        if (characterVisual.blindfold) {
                            px(f, hx + 6, hy + 4, 3, 1, PAL.fxCore);
                        }
                    }

                    px(f, rightArm.x, rightArm.y + bobY, rightArm.w, rightArm.h, PAL.armor);
                    px(f, rightArm.x, rightArm.y + rightArm.h - 2 + bobY, rightArm.w, 2, PAL.gauntlet);

                    characterVisual.drawEquipment(px, f, bobY, swordPose, cannonPose, blasterPose, PAL, opts);
                }

                // IDLE (0..3)
                drawCharacterPose(0, { bobY: 0, capeWave: 0 });
                drawCharacterPose(1, { bobY: 1, capeWave: 1 });
                drawCharacterPose(2, { bobY: 1, capeWave: 0, blink: true });
                drawCharacterPose(3, { bobY: 0, capeWave: -1 });

                // RUN (4..7)
                drawCharacterPose(4, {
                    bobY: 1, leanX: 2, capeWave: 1, capeLift: -1,
                    leftArm: { x: 18, y: 14, w: 3, h: 5 }, rightArm: { x: 9, y: 15, w: 3, h: 5 },
                    leftLeg: { x: 17, y: 21, w: 3, h: 6, bootY: 26 }, rightLeg: { x: 10, y: 22, w: 3, h: 6, bootY: 27 }
                });
                drawCharacterPose(5, {
                    bobY: -1, leanX: 2, capeWave: -1, capeLift: -2,
                    leftArm: { x: 10, y: 14, w: 3, h: 5 }, rightArm: { x: 18, y: 13, w: 3, h: 5 },
                    leftLeg: { x: 10, y: 21, w: 3, h: 5, bootY: 25 }, rightLeg: { x: 18, y: 20, w: 3, h: 6, bootY: 25 }
                });
                drawCharacterPose(6, {
                    bobY: 1, leanX: 2, capeWave: 0, capeLift: -1,
                    leftArm: { x: 9, y: 15, w: 3, h: 5 }, rightArm: { x: 18, y: 14, w: 3, h: 5 },
                    leftLeg: { x: 10, y: 22, w: 3, h: 6, bootY: 27 }, rightLeg: { x: 17, y: 21, w: 3, h: 6, bootY: 26 }
                });
                drawCharacterPose(7, {
                    bobY: -1, leanX: 2, capeWave: 1, capeLift: -2,
                    leftArm: { x: 18, y: 13, w: 3, h: 5 }, rightArm: { x: 10, y: 14, w: 3, h: 5 },
                    leftLeg: { x: 18, y: 20, w: 3, h: 6, bootY: 25 }, rightLeg: { x: 10, y: 21, w: 3, h: 5, bootY: 25 }
                });

                // SPRINT (8..9)
                drawCharacterPose(8, {
                    bobY: 2, leanX: 4, capeWave: 1, capeLift: -2,
                    leftArm: { x: 6, y: 14, w: 6, h: 3 }, rightArm: { x: 5, y: 16, w: 6, h: 3 },
                    leftLeg: { x: 19, y: 21, w: 4, h: 5, bootY: 25 }, rightLeg: { x: 8, y: 22, w: 4, h: 6, bootY: 27 }
                });
                drawCharacterPose(9, {
                    bobY: 1, leanX: 4, capeWave: -1, capeLift: -2,
                    leftArm: { x: 5, y: 14, w: 6, h: 3 }, rightArm: { x: 6, y: 16, w: 6, h: 3 },
                    leftLeg: { x: 8, y: 22, w: 4, h: 6, bootY: 27 }, rightLeg: { x: 19, y: 21, w: 4, h: 5, bootY: 25 }
                });

                // DASH (10..11)
                drawCharacterPose(10, {
                    bobY: 2, leanX: 4, capeLift: -2,
                    leftArm: { x: 7, y: 15, w: 5, h: 3 }, rightArm: { x: 20, y: 14, w: 6, h: 3 },
                    leftLeg: { x: 7, y: 21, w: 5, h: 4, bootY: 23 }, rightLeg: { x: 18, y: 22, w: 5, h: 5, bootY: 25 }
                });
                px(10, 2, 12, 6, 1, PAL.fxGlow);
                drawCharacterPose(11, {
                    bobY: 1, leanX: 3, capeLift: -1,
                    leftArm: { x: 8, y: 15, w: 4, h: 3 }, rightArm: { x: 19, y: 14, w: 5, h: 3 }
                });

                // DODGE (12..13)
                drawCharacterPose(12, { bobY: 2, leanX: -1, blink: true });
                px(12, 6, 5, 2, 20, PAL.fxCore);
                px(12, 23, 5, 2, 20, PAL.fxGlow);
                drawCharacterPose(13, { bobY: 1, leanX: 1 });
                px(13, 8, 3, 16, 1, PAL.fxCore);

                // JUMP (14..15)
                drawCharacterPose(14, {
                    bobY: -1, leanX: 1, capeLift: 2,
                    leftArm: { x: 18, y: 11, w: 3, h: 5 }, rightArm: { x: 10, y: 12, w: 3, h: 5 },
                    rightLeg: { x: 17, y: 19, w: 3, h: 5, bootY: 23 }
                });
                drawCharacterPose(15, {
                    bobY: -2, leanX: 1, capeLift: 3,
                    leftArm: { x: 19, y: 10, w: 3, h: 5 }, rightArm: { x: 10, y: 11, w: 3, h: 5 },
                    rightLeg: { x: 17, y: 18, w: 3, h: 5, bootY: 22 }
                });

                // FALL (16..17)
                drawCharacterPose(16, {
                    bobY: 0, leanX: -1, capeLift: -4,
                    leftArm: { x: 8, y: 12, w: 3, h: 5 }, rightArm: { x: 20, y: 12, w: 3, h: 5 }
                });
                drawCharacterPose(17, {
                    bobY: 1, leanX: -1, capeLift: -5,
                    leftArm: { x: 8, y: 11, w: 3, h: 5 }, rightArm: { x: 20, y: 11, w: 3, h: 5 }
                });

                // FAST_FALL (18..19)
                drawCharacterPose(18, {
                    bobY: 1, leanX: 1, capeLift: -6,
                    leftArm: { x: 9, y: 9, w: 3, h: 6 }, rightArm: { x: 19, y: 9, w: 3, h: 6 }
                });
                px(18, 6, 4, 1, 8, PAL.fxGlow);
                drawCharacterPose(19, {
                    bobY: 2, leanX: 1, capeLift: -6,
                    leftArm: { x: 9, y: 8, w: 3, h: 6 }, rightArm: { x: 19, y: 8, w: 3, h: 6 }
                });
                px(19, 24, 8, 1, 8, PAL.fxCore);

                // WALL_SLIDE (20..21)
                drawCharacterPose(20, {
                    bobY: 0, leanX: 2, capeLift: -3,
                    rightArm: { x: 20, y: 8, w: 3, h: 7 }, rightLeg: { x: 18, y: 19, w: 3, h: 6, bootY: 24 }
                });
                drawCharacterPose(21, {
                    bobY: 1, leanX: 2, capeLift: -4,
                    rightArm: { x: 20, y: 9, w: 3, h: 7 }, rightLeg: { x: 18, y: 20, w: 3, h: 6, bootY: 25 }
                });

                // ATK_SIDE (22..24)
                drawCharacterPose(22, {
                    bobY: 1, leanX: -1,
                    rightArm: { x: 16, y: 14, w: 5, h: 4 },
                    swordPose: 'FORWARD'
                });
                drawCharacterPose(23, {
                    bobY: 1, leanX: 3, capeLift: -1,
                    leftArm: { x: 8, y: 14, w: 3, h: 5 },
                    rightArm: { x: 20, y: 12, w: 8, h: 4 },
                    rightLeg: { x: 19, y: 20, w: 6, h: 5, bootY: 24 },
                    swordPose: 'FORWARD'
                });
                px(23, 25, 11, 6, 6, PAL.fxGlow);
                px(23, 27, 12, 4, 4, PAL.fxCore);
                drawCharacterPose(24, {
                    bobY: 0, leanX: 2,
                    rightArm: { x: 19, y: 13, w: 6, h: 4 },
                    swordPose: 'FORWARD'
                });

                // ATK_UP (25..26)
                drawCharacterPose(25, {
                    bobY: -2, leanX: 1, capeLift: 2,
                    rightArm: { x: 18, y: 3, w: 4, h: 11 },
                    swordPose: 'UP'
                });
                px(25, 12, 1, 14, 5, PAL.fxGlow);
                px(25, 14, 2, 10, 3, PAL.fxCore);
                drawCharacterPose(26, {
                    bobY: -1, leanX: 0,
                    rightArm: { x: 18, y: 6, w: 3, h: 8 },
                    swordPose: 'UP'
                });

                // ATK_DOWN (27..28)
                drawCharacterPose(27, {
                    bobY: 3, leanX: 2,
                    leftLeg: { x: 10, y: 24, w: 4, h: 5, bootY: 28 },
                    rightLeg: { x: 19, y: 25, w: 8, h: 3, bootY: 26 },
                    swordPose: 'DOWN'
                });
                px(27, 18, 24, 12, 5, PAL.fxGlow);
                px(27, 20, 25, 9, 3, PAL.fxCore);
                drawCharacterPose(28, { bobY: 2, leanX: 1, swordPose: 'DOWN' });

                // SPECIAL (29..30)
                drawCharacterPose(29, {
                    bobY: 1, leanX: -1, blink: true,
                    leftArm: { x: 8, y: 12, w: 4, h: 4 },
                    rightArm: { x: 20, y: 12, w: 4, h: 4 },
                    swordPose: 'UP'
                });
                px(29, 4, 8, 24, 2, PAL.fxGlow);
                drawCharacterPose(30, {
                    bobY: 0, leanX: 2,
                    leftArm: { x: 8, y: 13, w: 4, h: 4 },
                    rightArm: { x: 20, y: 11, w: 7, h: 4 },
                    swordPose: 'FORWARD'
                });
                px(30, 3, 6, 26, 3, PAL.fxCore);

                // HITSTUN (31)
                drawCharacterPose(31, {
                    bobY: 2, leanX: -3, blink: true, capeLift: 2,
                    leftArm: { x: 7, y: 11, w: 3, h: 5 },
                    rightArm: { x: 21, y: 12, w: 3, h: 5 },
                    leftLeg: { x: 9, y: 21, w: 4, h: 5, bootY: 24 },
                    rightLeg: { x: 18, y: 20, w: 4, h: 5, bootY: 23 }
                });

                CHARACTER_ART[charId].drawExtraAnimationFrames(drawCharacterPose, px, PAL);


                return sheet;
            }

            const SPRITE_SHEETS = {
                KAI_P1: buildFighterSpriteSheet('KAI', false),
                KAI_P2: buildFighterSpriteSheet('KAI', true),
                IGNIS_P1: buildFighterSpriteSheet('IGNIS', false),
                IGNIS_P2: buildFighterSpriteSheet('IGNIS', true),
                BRASS_P1: buildFighterSpriteSheet('BRASS', false),
                BRASS_P2: buildFighterSpriteSheet('BRASS', true),
                KITE_P1: buildFighterSpriteSheet('KITE', false),
                KITE_P2: buildFighterSpriteSheet('KITE', true),
                GOJO_P1: buildFighterSpriteSheet('GOJO', false),
                GOJO_P2: buildFighterSpriteSheet('GOJO', true),
                SUKUNA_P1: buildFighterSpriteSheet('SUKUNA', false),
                SUKUNA_P2: buildFighterSpriteSheet('SUKUNA', true)
            };

            // ------------------------------------------------------------------------
            // 3. CHARACTER MOVESETS (DISTINCT PRESSURE AND SPACE-CONTROL ROUTES)
            // ------------------------------------------------------------------------



            const CHARACTER_IDS = Object.keys(CHARACTER_DATA);


            function cycleCharacterChoice(currentChoice, direction) {
                const currentIndex = CHARACTER_IDS.indexOf(currentChoice);
                const nextIndex = (currentIndex + direction + CHARACTER_IDS.length) % CHARACTER_IDS.length;
                return CHARACTER_IDS[nextIndex];
            }

            function getMoveHitboxColor(fighter, move) {
                if (move.tier === 'SPECIAL') {
                    return move.specialColor || '#fbbf24';
                }
                return fighter.playerIndex === 1 ? '#38bdf8' : '#fbbf24';
            }

            // ------------------------------------------------------------------------
            // 4. STAGE GEOMETRY, ATMOSPHERE & VFX OBJECT POOLS
            // ------------------------------------------------------------------------
            const MAIN_STAGE = {
                type: 'clocktower',
                x: STAGE_CENTER_X - 420,
                y: STAGE_DECK_Y,
                w: 840,
                h: 210,
                wallTop: STAGE_DECK_Y + 12,
                wallBottom: STAGE_DECK_Y + 185
            };

            const platforms = [
                MAIN_STAGE,
                { type: 'ledge', x: STAGE_CENTER_X - 310, y: STAGE_DECK_Y - 125, w: 185, h: 18 },
                { type: 'ledge', x: STAGE_CENTER_X + 125, y: STAGE_DECK_Y - 125, w: 185, h: 18 }
            ];

            const braziers = [
                { x: MAIN_STAGE.x + 56, y: STAGE_DECK_Y },
                { x: MAIN_STAGE.x + MAIN_STAGE.w - 56, y: STAGE_DECK_Y }
            ];

            const roofTypes = ['flat', 'spire', 'dome', 'pitched', 'clocktower'];
            const farSkyline = [];
            for (let x = -40; x < WORLD_W + 80; x += 95) {
                farSkyline.push({
                    x,
                    w: 78 + ((x * 17) % 36),
                    h: 170 + ((x * 31) % 190),
                    roof: roofTypes[Math.abs(Math.floor(x / 95)) % roofTypes.length]
                });
            }

            const nearSkyline = [];
            for (let x = -60; x < WORLD_W + 100; x += 120) {
                nearSkyline.push({
                    x,
                    w: 96 + ((x * 23) % 44),
                    h: 220 + ((x * 43) % 240),
                    roof: roofTypes[Math.abs(Math.floor(x / 120) + 2) % roofTypes.length]
                });
            }

            const smokePlumes = Array.from({ length: 18 }, (_, i) => ({
                x: (i * 165) % WORLD_W,
                y: 220 + (i % 6) * 210,
                radius: 140 + (i % 4) * 55,
                speedX: 12 + (i % 4) * 5,
                speedY: -6 - (i % 3) * 3,
                tone: i % 3
            }));

            const embers = Array.from({ length: 55 }, () => ({
                x: Math.random() * WORLD_W,
                y: Math.random() * WORLD_H,
                speedY: -28 - Math.random() * 48,
                phase: Math.random() * Math.PI * 2,
                swayFreq: 1.5 + Math.random() * 2.2,
                swayAmp: 12 + Math.random() * 22,
                size: 2 + Math.floor(Math.random() * 2.5),
                bright: Math.random() > 0.45
            }));

            let particles = [];
            let afterimages = [];
            let blastExplosions = [];
            let techPopups = [];
            let projectiles = [];
            let stageHazards = [];
            let simTimeSec = 0;

            function spawnDust(x, y, count = 8, color = 'rgba(255, 255, 255, 0.75)') {
                for (let i = 0; i < count; i++) {
                    const angle = Math.random() * Math.PI * 2;
                    const speed = 35 + Math.random() * 155;
                    const maxLife = 0.22 + Math.random() * 0.26;
                    particles.push({
                        x,
                        y,
                        vx: Math.cos(angle) * speed,
                        vy: Math.sin(angle) * speed - 35,
                        size: 2 + Math.random() * 3.4,
                        life: maxLife,
                        maxLife,
                        color
                    });
                }
            }

            function spawnRangedShots(f, move) {
                const shot = move.rangedShot;
                const count = shot.count || 1;
                for (let i = 0; i < count; i++) {
                    const spread = (i - (count - 1) * 0.5) * (shot.spreadDeg || 0);
                    const angle = ((shot.trajectoryDeg || 0) + spread) * Math.PI / 180;
                    const vx = f.facing * Math.cos(angle) * shot.speed;
                    const vy = Math.sin(angle) * shot.speed;
                    const vertical = Math.abs(vy) > Math.abs(vx);
                    const w = shot.width || (vertical ? 10 : 24);
                    const h = shot.height || (vertical ? 24 : 10);

                    projectiles.push({
                        ownerIndex: f.playerIndex,
                        name: shot.name || 'BLASTER_BOLT',
                        behavior: 'LINEAR',
                        x: vertical
                            ? f.x + f.w * 0.5 - w * 0.5
                            : (f.facing === 1 ? f.x + f.w : f.x - w),
                        y: f.y + f.h * 0.42 - h * 0.5,
                        w,
                        h,
                        vx,
                        vy,
                        gravity: 0,
                        range: shot.range || 165,
                        travelled: 0,
                        facing: f.facing,
                        damage: move.damage,
                        baseKB: move.baseKB,
                        kbScale: move.kbScale,
                        angleDeg: move.angleDeg,
                        hitstunFrames: move.hitstunFrames,
                        hitstopFrames: move.hitstopFrames,
                        shake: move.shake,
                        reversePull: shot.reversePull || move.reversePull || false,
                        color: shot.color || '#a7f3d0',
                        life: shot.life || 1.4
                    });
                }

                if (move.tier === 'SPECIAL') {
                    triggerCallout(f, `${move.name}!`, move.specialColor || '#5eead4');
                }
                spawnDust(f.x + f.w * 0.5 + f.facing * 12, f.y + f.h * 0.42, 4, shot.color || '#a7f3d0');
            }

            function spawnBlastZoneKO(x, y) {
                const angleToCenter = Math.atan2(STAGE_DECK_Y - y, STAGE_CENTER_X - x);
                blastExplosions.push({
                    x,
                    y,
                    angle: angleToCenter,
                    life: 0.55,
                    maxLife: 0.55
                });
                spawnDust(x, y, 30, '#fb923c');
                camera.shakeTimer = 0.35;
                camera.shakeIntensity = 14;
            }

            // ------------------------------------------------------------------------
            // 5. SHARED PHYSICS CONSTANTS & 2-PLAYER FIGHTER FACTORY
            // ------------------------------------------------------------------------


            const gameState = {
                phase: 'SELECT',
                mode: 'STOCK',
                showHitboxes: true,
                p1Choice: 'KAI',
                p2Choice: 'IGNIS',
                p1Locked: true,
                p2Locked: true
            };

            function createFighter(playerIndex, charId, spawnX, facing) {
                const charData = CHARACTER_DATA[charId];
                return {
                    playerIndex,
                    charId,
                    charData,
                    spriteSheet: SPRITE_SHEETS[`${charId}_P${playerIndex}`],
                    spawnX,
                    x: spawnX,
                    y: STAGE_DECK_Y - 56,
                    w: 36,
                    h: 56,
                    vx: 0,
                    vy: 0,
                    facing,
                    grounded: true,
                    onWall: 0,

                    // Damage, Stocks & Combat State
                    damagePercent: 0,
                    stocks: 3,
                    kos: 0,
                    hitstunTimer: 0,
                    hitstopTimer: 0,
                    knockbackMomentum: false,
                    groundBounceOnLanding: false,
                    invulnRespawnTimer: 0,
                    flashTimer: 0,
                    smokeTimer: 0,

                    // True Combo & Escape-Window String Tracking
                    comboCount: 0,
                    comboDamage: 0,
                    comboIsTrue: true,
                    comboLastGapFrames: 0,
                    comboDisplayTimer: 0,
                    stringFromPlayer: 0,
                    hitstunExitedAt: null,
                    escapedStringAction: null,
                    escapedStringTimer: 0,

                    // Jumps & Air Up-Specials
                    airJumpsRemaining: 2,
                    airUpSpecialsRemaining: BALANCE_CONFIG.maxAirUpSpecials,

                    didJumpBeforeLand: false,
                    jumpMomentumTimer: 0,
                    landingRecoveryTimer: 0,
                    downAirSpecialRecoveryTimer: 0,

                    // Movement & Dodge Timers
                    dropThroughTimer: 0,
                    softDropGraceTimer: 0,
                    downHoldTime: 0,
                    coyoteTimer: 0,
                    jumpBufferTimer: 0,
                    airTime: 0,
                    isSprinting: false,
                    dashTimer: 0,
                    dashType: null,
                    dashDirX: facing,
                    backdashLockoutTimer: 0,
                    dashJumpWindowTimer: 0,
                    isDashJumpAirborne: false,
                    isFastFalling: false,
                    afterimageTimer: 0,
                    postAttackGravityTimer: 0,

                    // Dodge, Chase Dodge & Gravity Cancel
                    dodgeTimer: 0,
                    dodgeType: null,
                    dodgeDirX: 0,
                    dodgeDirY: 0,
                    dodgeCooldownTimer: 0,
                    airDodgeElapsed: 0,
                    dodgeWasAerial: false,
                    gcSpotWindowTimer: 0,
                    gcDirWindowTimer: 0,
                    gravityCancelTimer: 0,
                    chaseDodgeWindowTimer: 0,
                    chaseDodgesRemaining: 0,

                    // Attack & Special Move Frame Lifecycle
                    currentMove: null,
                    attackSequenceId: 0,
                    chaseDodgeGrantedAttackId: -1,
                    attackElapsed: 0,
                    attackTotalDur: 0,
                    attackHitApplied: false,
                    multiHitStepsDone: new Set(),
                    parryTriggered: false,
                    specialActionTriggered: false,

                    // Directional Input State
                    input: {
                        up: false,
                        down: false,
                        left: false,
                        right: false,
                        dodgeHeld: false
                    },
                    lastTapLeftTime: 0,
                    lastTapRightTime: 0,

                    // Animation & Visual Squash
                    state: 'IDLE',
                    frameIndex: 0,
                    frameTimer: 0,
                    squashX: 1,
                    squashY: 1,
                    lastCallout: 'READY'
                };
            }

            let fighters = [
                createFighter(1, 'KAI', STAGE_CENTER_X - 180, 1),
                createFighter(2, 'IGNIS', STAGE_CENTER_X + 144, -1)
            ];

            function triggerCallout(fighter, label, color = '#38bdf8') {
                fighter.lastCallout = label;
                techPopups.push({
                    text: `P${fighter.playerIndex}: ${label}`,
                    x: fighter.x + fighter.w * 0.5,
                    y: fighter.y - 24,
                    vy: -44,
                    life: 0.95,
                    maxLife: 0.95,
                    color
                });
            }

            function recordStringEscapeAction(defender, actionName) {
                // Only triggers if defender was in an active string window after exiting hitstun
                if (
                    defender.stringFromPlayer !== 0 &&
                    defender.hitstunTimer <= 0 &&
                    defender.hitstunExitedAt !== null &&
                    !defender.escapedStringAction
                ) {
                    const gapSinceHitstun = (simTimeSec - defender.hitstunExitedAt) / FRAME_SEC;
                    if (gapSinceHitstun <= BALANCE_CONFIG.maxStringGapFrames) {
                        defender.escapedStringAction = actionName;
                        defender.escapedStringTimer = BALANCE_CONFIG.escapeConfirmFrames * FRAME_SEC;
                    }
                }
            }

            function setFighterState(f, newState) {
                if (f.state !== newState) {
                    f.state = newState;
                    f.frameIndex = 0;
                    f.frameTimer = 0;
                }
            }

            function respawnFighter(f, withInvuln = true) {
                f.x = f.spawnX;
                f.y = STAGE_DECK_Y - 110;
                f.vx = 0;
                f.vy = 0;
                f.facing = f.playerIndex === 1 ? 1 : -1;
                f.grounded = false;
                f.onWall = 0;
                f.damagePercent = 0;
                f.hitstunTimer = 0;
                f.hitstopTimer = 0;
                f.knockbackMomentum = false;
                f.groundBounceOnLanding = false;
                f.downAirSpecialRecoveryTimer = 0;
                f.stringFromPlayer = 0;
                f.hitstunExitedAt = null;
                f.escapedStringAction = null;
                f.airJumpsRemaining = 2;
                f.airUpSpecialsRemaining = BALANCE_CONFIG.maxAirUpSpecials;
                f.isSprinting = false;
                f.dashTimer = 0;
                f.dodgeTimer = 0;
                f.dodgeCooldownTimer = 0;
                f.gravityCancelTimer = 0;
                f.postAttackGravityTimer = 0;
                f.chaseDodgesRemaining = 0;
                f.chaseDodgeWindowTimer = 0;
                f.chaseDodgeGrantedAttackId = -1;
                f.currentMove = null;
                f.attackElapsed = 0;
                f.attackTotalDur = 0;
                f.invulnRespawnTimer = withInvuln ? 1.6 : 0;
                setFighterState(f, 'FALL');
                spawnDust(f.x + f.w * 0.5, f.y + f.h * 0.5, 22, f.playerIndex === 1 ? '#38bdf8' : '#fb7185');
            }

            function startMatch() {
                fighters = [
                    createFighter(1, gameState.p1Choice, STAGE_CENTER_X - 180, 1),
                    createFighter(2, gameState.p2Choice, STAGE_CENTER_X + 144, -1)
                ];
                particles = [];
                afterimages = [];
                blastExplosions = [];
                techPopups = [];
                projectiles = [];
                stageHazards = [];
                simTimeSec = 0;

                gameState.phase = 'FIGHT';
                document.getElementById('char-select-overlay').style.display = 'none';
                document.getElementById('victory-overlay').style.display = 'none';
                document.getElementById('hud-mode-badge').textContent =
                    gameState.mode === 'STOCK' ? '3-STOCK DUEL' : 'ENDLESS SPARRING';

                camera.zoom = 1;
                const effectiveScale = viewScale * camera.zoom;
                camera.x = STAGE_CENTER_X - (canvas.width / effectiveScale) * 0.5;
                camera.y = STAGE_DECK_Y - 95 - (canvas.height / effectiveScale) * 0.5;

                triggerCallout(fighters[0], 'FIGHT!', '#38bdf8');
                triggerCallout(fighters[1], 'FIGHT!', '#fb7185');
                updateMatchHUD();
            }

            // ------------------------------------------------------------------------
            // 6. DIRECTIONAL ATTACKS, UNIQUE SPECIAL TECHS & BALANCE ENFORCEMENT
            // ------------------------------------------------------------------------
            function getDirectionalInput(f) {
                if (f.input.down && !f.input.up) return 'DOWN';
                if (f.input.up && !f.input.down) return 'UP';
                if ((f.input.left && !f.input.right) || (f.input.right && !f.input.left)) return 'SIDE';
                return 'NEUTRAL';
            }

            function spawnDomainEyes(f, color) {
                stageHazards.push({
                    ownerIndex: f.playerIndex,
                    type: 'DOMAIN_EYES',
                    x: f.x,
                    y: f.y,
                    w: f.w,
                    h: f.h,
                    delay: 0,
                    color,
                    life: 1.5,
                    maxLife: 1.5,
                    hitApplied: true
                });
            }

            function executeMove(f, moveKey, isGravityCancel = false) {
                const move = f.charData.moves[moveKey];
                if (!move) return;
                if (moveKey === 'SPEC_DOWN_AIR' && f.downAirSpecialRecoveryTimer > 0) {
                    triggerCallout(f, 'DOWN AIR SPECIAL RECOVERING', '#94a3b8');
                    return;
                }

                let upSigChargeUsed = 0;
                if (moveKey === 'SPEC_UP') {
                    if (f.airUpSpecialsRemaining <= 0) {
                        triggerCallout(f, `NO UP-SIG (0/${BALANCE_CONFIG.maxAirUpSpecials})`, '#ef4444');
                        spawnDust(f.x + f.w * 0.5, f.y + f.h * 0.5, 10, '#94a3b8');
                        return;
                    }
                    upSigChargeUsed = f.airUpSpecialsRemaining === BALANCE_CONFIG.maxAirUpSpecials ? 1 : 2;
                    f.airUpSpecialsRemaining -= 1;
                    triggerCallout(
                        f,
                        `${move.name} (${f.airUpSpecialsRemaining}/${BALANCE_CONFIG.maxAirUpSpecials} LEFT)`,
                        move.specialColor || '#2dd4bf'
                    );
                }

                if (
                    move.specialTech === 'STASIS_DISC' ||
                    move.specialTech === 'MAG_ORB' ||
                    move.specialTech === 'BRASS_CANNONBALL'
                ) {
    const activeProjectiles = projectiles.filter(p => p.ownerIndex === f.playerIndex).length;
    const projectileLimit = move.specialTech === 'STASIS_DISC' ? 3 : 1;
    if (activeProjectiles >= projectileLimit) {
        triggerCallout(f, `PROJECTILE ACTIVE (MAX ${projectileLimit})`, '#94a3b8');
        spawnDust(f.x + f.w * 0.5 + f.facing * 14, f.y + 20, 6, '#38bdf8');
        return;
    }
}

                f.dashTimer = 0;
                f.onWall = 0;
                f.currentMove = move;
                f.attackSequenceId += 1;
                f.attackElapsed = 0;
                f.attackTotalDur = (move.startupFrames + move.activeFrames + move.cooldownFrames) * FRAME_SEC;
                f.attackHitApplied = false;
                f.multiHitStepsDone.clear();
                f.parryTriggered = false;
                f.specialActionTriggered = false;
                if (
                    move.specialTech === 'GOJO_UNLIMITED_VOID' ||
                    move.specialTech === 'SUKUNA_MALEVOLENT_SHRINE'
                ) {
                    spawnDomainEyes(f, move.specialColor);
                }
                f.postAttackGravityTimer = 0;
                setFighterState(f, move.anim);

                if (f.jumpMomentumTimer > 0) {
                    f.vy = 0;
                    f.jumpMomentumTimer = 0;
                }
                if (!f.grounded && !move.airLunge && f.vy < 0) f.vy = 0;

                if (moveKey === 'SPEC_UP' && (!isGravityCancel || BALANCE_CONFIG.gcAllowsUpSpecLift)) {
                    if (isGravityCancel) f.gravityCancelTimer = 0;
                    const upVy = upSigChargeUsed === 1 ? BALANCE_CONFIG.upSpec1stVy : BALANCE_CONFIG.upSpec2ndVy;
                    const upVx = upSigChargeUsed === 1 ? BALANCE_CONFIG.upSpec1stVx : BALANCE_CONFIG.upSpec2ndVx;
                    f.vx = f.facing * upVx;
                    f.vy = upVy;
                    f.grounded = false;
                } else if (isGravityCancel) {
                    f.vx = 0;
                    f.vy = 0;
                } else {
                    if (move.lungeX !== 0 && move.specialTech !== 'RAIL_TETHER') {
    f.vx = f.facing * move.lungeX;
}
if (move.lungeY !== 0) {
    if (!f.grounded && move.lungeY > 0) {
        f.vx = (move.specialTech === 'WARP_DIVE' || move.specialTech === 'ORBITAL_SLAM') ? 0 : f.vx;
        f.vy = move.lungeY;
    }
}
                }

                f.squashX = move.dirTag === 'UP' ? 0.84 : 1.16;
                f.squashY = move.dirTag === 'UP' ? 1.18 : 0.86;
            }

            function handleAttackOrSpecialInput(f, tier) {
                if (gameState.phase !== 'FIGHT') return;
                if (f.hitstunTimer > 0 || f.hitstopTimer > 0) return;
                if (f.currentMove !== null) return;
                if (f.landingRecoveryTimer > 0 || f.backdashLockoutTimer > 0) return;

                const isChaseCancel = f.dodgeTimer > 0 && f.dodgeType === 'CHASE';
                if (isChaseCancel) {
                    f.dodgeTimer = 0;
                    f.dodgeType = null;
                    triggerCallout(f, 'CHASE CANCEL!', '#fde047');
                }

                let isGravityCancel = false;
                if (!f.grounded && f.onWall === 0 && !isChaseCancel) {
                    if (f.gcSpotWindowTimer > 0 || f.gcDirWindowTimer > 0) {
                        isGravityCancel = true;
                        f.dodgeTimer = 0;
                        f.dodgeType = null;
                        f.gcSpotWindowTimer = 0;
                        f.gcDirWindowTimer = 0;
                        f.gravityCancelTimer = 0.42;
                        f.vx = 0;
                        f.vy = 0;
                        f.dodgeCooldownTimer = PHYSICS.dodgeAirCooldown;
                        triggerCallout(f, 'GRAVITY CANCEL!', '#2dd4bf');
                        spawnDust(f.x + f.w * 0.5, f.y + f.h, 14, '#2dd4bf');
                    }
                }

                if (f.dodgeTimer > 0 && !isGravityCancel && !isChaseCancel) return;

                if (f.input.left && !f.input.right) f.facing = -1;
                if (f.input.right && !f.input.left) f.facing = 1;

                const dir = getDirectionalInput(f);
                const isGroundedContext = f.grounded || isGravityCancel;

                if (tier === 'ATTACK') {
                    let moveKey = isGroundedContext ? 'N_GROUND' : 'N_AIR';
                    if (dir === 'SIDE') moveKey = isGroundedContext ? 'S_GROUND' : 'S_AIR';
                    else if (dir === 'UP') moveKey = isGroundedContext ? 'U_GROUND' : 'U_AIR';
                    else if (dir === 'DOWN') moveKey = isGroundedContext ? 'D_GROUND' : 'D_AIR';
                    executeMove(f, moveKey, isGravityCancel);
                } else {
                    let specKey;
                    if (isGroundedContext) {
                        specKey = 'SPEC_NEUTRAL';
                        if (dir === 'SIDE') specKey = 'SPEC_SIDE';
                        else if (dir === 'UP') specKey = 'SPEC_UP';
                        else if (dir === 'DOWN') specKey = 'SPEC_DOWN_GROUND';
                    } else {
                        specKey = (dir === 'DOWN') ? 'SPEC_DOWN_AIR' : 'SPEC_UP';
                    }
                    executeMove(f, specKey, isGravityCancel);
                }
            }

            function handleJumpPress(f) {
                if (gameState.phase !== 'FIGHT') return;
                if (f.hitstunTimer > 0 || f.currentMove !== null) return;
                if (f.landingRecoveryTimer > 0 || f.backdashLockoutTimer > 0) return;

                const standingOnLedge = platforms.some(
                    p => p.type === 'ledge' &&
                        Math.abs((f.y + f.h) - p.y) < 5 &&
                        f.x + f.w > p.x + 6 &&
                        f.x < p.x + p.w - 6
                );
                if (f.input.down && f.grounded && standingOnLedge) {
                    f.dropThroughTimer = 0.32;
                    f.softDropGraceTimer = 0.22;
                    f.grounded = false;
                    f.y += 6;
                    recordStringEscapeAction(f, 'FAST FALL');
                    triggerCallout(f, 'LEDGE DROP', '#38bdf8');
                    return;
                }

                f.jumpBufferTimer = PHYSICS.jumpBufferMax;
            }

            function handleJumpRelease(f) {
                if (f.vy < -240 && f.currentMove === null && f.dodgeTimer <= 0 && !f.isDashJumpAirborne) {
                    f.vy *= 0.56;
                }
            }

            function handleDodgeOrDash(f) {
                if (gameState.phase !== 'FIGHT') return;
                const hasChaseDodge = f.chaseDodgeWindowTimer > 0 &&
                    f.chaseDodgesRemaining > 0 &&
                    f.dodgeCooldownTimer <= 0;
                if (f.hitstunTimer > 0 || (!hasChaseDodge && f.currentMove !== null)) return;
                if (!hasChaseDodge && (f.landingRecoveryTimer > 0 || f.onWall !== 0)) return;

                const sideDir = (f.input.right ? 1 : 0) - (f.input.left ? 1 : 0);
                const vertDir = (f.input.down ? 1 : 0) - (f.input.up ? 1 : 0);

                // A. Chase Dodge
                if (hasChaseDodge) {
                    let dx = sideDir === 0 && vertDir === 0 ? f.facing : sideDir;
                    let dy = vertDir;
                    const len = Math.hypot(dx, dy) || 1;
                    dx /= len;
                    dy /= len;

                    f.currentMove = null;
                    f.attackElapsed = 0;
                    f.attackTotalDur = 0;
                    f.landingRecoveryTimer = 0;
                    f.dodgeTimer = PHYSICS.chaseDodgeDur;
                    f.dodgeType = 'CHASE';
                    f.dodgeDirX = dx;
                    f.dodgeDirY = dy;
                    f.chaseDodgesRemaining = 0;
                    f.chaseDodgeWindowTimer = 0;
                    f.airDodgeElapsed = 0;
                    f.isFastFalling = false;
                    if (sideDir !== 0) f.facing = sideDir;
                    if (dy < -0.1) f.grounded = false;
                    f.dodgeWasAerial = !f.grounded;
                    f.dodgeCooldownTimer = f.dodgeWasAerial
                        ? PHYSICS.dodgeAirCooldown
                        : PHYSICS.dodgeGroundCooldown;

                    f.vx = dx * PHYSICS.chaseDodgeSpeed;
                    f.vy = dy * PHYSICS.chaseDodgeSpeed * 0.88;
                    setFighterState(f, 'DODGE');
                    recordStringEscapeAction(f, 'DODGE');
                    triggerCallout(f, 'CHASE DODGE!', '#fde047');
                    spawnDust(f.x + f.w * 0.5, f.y + f.h * 0.5, 14, '#fde047');
                    return;
                }

                // B. Grounded Forward Dash / Backdash / Spot Dodge
                if (f.grounded) {
                    if (sideDir !== 0) {
                        const isForward = sideDir === f.facing;
                        if (!isForward) {
                            if (f.dashTimer > 0 && f.dashType === 'BACK') return;
                            f.dashTimer = PHYSICS.backdashDuration;
                            f.dashType = 'BACK';
                            f.dashDirX = sideDir;
                            f.backdashLockoutTimer = PHYSICS.backdashLockout;
                            f.isSprinting = false;
                            f.vx = sideDir * PHYSICS.backdashSpeed;
                            f.squashX = 1.24;
                            f.squashY = 0.80;
                            setFighterState(f, 'DASH');
                            recordStringEscapeAction(f, 'BACKDASH');
                            spawnDust(f.x + f.w * 0.5, f.y + f.h, 9, '#67e8f9');
                            return;
                        } else {
                            f.dashTimer = PHYSICS.forwardDashDuration;
                            f.dashType = 'FORWARD';
                            f.dashDirX = sideDir;
                            f.dashJumpWindowTimer = 0.40;
                            f.isSprinting = true;
                            f.vx = sideDir * PHYSICS.forwardDashSpeed;
                            f.squashX = 1.28;
                            f.squashY = 0.76;
                            setFighterState(f, 'DASH');
                            recordStringEscapeAction(f, 'DASH');
                            spawnDust(f.x + f.w * 0.5, f.y + f.h, 11, '#38bdf8');
                            return;
                        }
                    } else {
                        if (f.dodgeCooldownTimer > 0 || f.dodgeTimer > 0) return;
                        f.dodgeTimer = PHYSICS.spotDodgeGroundDur;
                        f.dodgeType = 'SPOT_GROUND';
                        f.dodgeDirX = 0;
                        f.dodgeDirY = 0;
                        f.dodgeCooldownTimer = PHYSICS.dodgeGroundCooldown;
                        f.dodgeWasAerial = false;
                        f.vx = 0;
                        setFighterState(f, 'DODGE');
                        recordStringEscapeAction(f, 'DODGE');
                        triggerCallout(f, 'SPOT DODGE', '#ffffff');
                        return;
                    }
                }

                // C. Airborne Spot Dodge or 8-Way Air Dodge
                if (!f.grounded) {
                    if (f.dodgeCooldownTimer > 0 || f.dodgeTimer > 0) return;
                    f.dodgeCooldownTimer = PHYSICS.dodgeAirCooldown;
                    f.dodgeWasAerial = true;
                    f.airDodgeElapsed = 0;
                    f.isFastFalling = false;
                    recordStringEscapeAction(f, 'DODGE');

                    if (sideDir === 0 && vertDir === 0) {
                        f.dodgeTimer = PHYSICS.spotDodgeAirDur;
                        f.dodgeType = 'SPOT_AIR';
                        f.dodgeDirX = 0;
                        f.dodgeDirY = 0;
                        f.gcSpotWindowTimer = 0.28;
                        f.vx = 0;
                        f.vy = 0;
                        setFighterState(f, 'DODGE');
                        triggerCallout(f, 'AIR DODGE (GC)', '#ffffff');
                    } else {
                        const len = Math.hypot(sideDir, vertDir);
                        const dx = sideDir / len;
                        const dy = vertDir / len;
                        if (sideDir !== 0) f.facing = sideDir;

                        f.dodgeTimer = PHYSICS.airDodgeDirDur;
                        f.dodgeType = 'AIR_DIR';
                        f.dodgeDirX = dx;
                        f.dodgeDirY = dy;
                        f.gcDirWindowTimer = 0.065;
                        f.vx = dx * PHYSICS.airDodgeSpeed;
                        f.vy = dy * PHYSICS.airDodgeSpeed * 0.88;
                        setFighterState(f, 'DODGE');
                        triggerCallout(f, '8-WAY AIR DODGE', '#67e8f9');
                        spawnDust(f.x + f.w * 0.5, f.y + f.h * 0.5, 10, '#ffffff');
                    }
                }
            }

            // ------------------------------------------------------------------------
            // 7. STRICT P1 & P2 KEYBOARD BINDINGS + CHARACTER SELECT NAVIGATION
            // ------------------------------------------------------------------------
            const DOUBLE_TAP_MS = 220;
            const PREVENT_DEFAULT_CODES = new Set([
                'KeyO', 'KeyL', 'KeyK', 'Semicolon',
                'Space', 'BracketLeft', 'BracketRight', 'Backslash'
            ]);

            window.addEventListener('keydown', (e) => {
                if (PREVENT_DEFAULT_CODES.has(e.code)) {
                    e.preventDefault();
                }

                if (gameState.phase === 'SELECT') {
                    if (!e.repeat) {
                        if (e.code === 'KeyA' || e.code === 'KeyD') {
                            gameState.p1Choice = cycleCharacterChoice(gameState.p1Choice, e.code === 'KeyD' ? 1 : -1);
                            gameState.p1Locked = false;
                            refreshSelectUI();
                        }
                        if (e.code === 'KeyC') {
                            gameState.p1Locked = !gameState.p1Locked;
                            refreshSelectUI();
                        }

                        if (e.code === 'KeyK' || e.code === 'Semicolon') {
                            gameState.p2Choice = cycleCharacterChoice(gameState.p2Choice, e.code === 'Semicolon' ? 1 : -1);
                            gameState.p2Locked = false;
                            refreshSelectUI();
                        }
                        if (e.code === 'BracketLeft' || e.code === 'ShiftRight') {
                            gameState.p2Locked = !gameState.p2Locked;
                            refreshSelectUI();
                        }

                        if (e.code === 'Space') {
                            if (!gameState.p1Locked) {
                                gameState.p1Locked = true;
                                refreshSelectUI();
                            } else if (gameState.p1Locked && gameState.p2Locked) {
                                startMatch();
                            }
                        }

                        if (e.code === 'ShiftRight') {
                            gameState.p1Locked = true;
                            gameState.p2Locked = true;
                            startMatch();
                        }
                    }
                    return;
                }

                if (gameState.phase === 'VICTORY') {
                    if (!e.repeat && (e.code === 'KeyL' || e.code === 'KeyE' || e.code === 'KeyR')) {
                        startMatch();
                    }
                    return;
                }

                const now = performance.now();
                const p1 = fighters[0];
                const p2 = fighters[1];

                // ======================== PLAYER 1 CONTROLS ========================
                if (e.code === 'KeyA') {
                    if (!e.repeat) {
                        if (now - p1.lastTapLeftTime < DOUBLE_TAP_MS) p1.isSprinting = true;
                        p1.lastTapLeftTime = now;
                    }
                    p1.input.left = true;
                }
                if (e.code === 'KeyD') {
                    if (!e.repeat) {
                        if (now - p1.lastTapRightTime < DOUBLE_TAP_MS) p1.isSprinting = true;
                        p1.lastTapRightTime = now;
                    }
                    p1.input.right = true;
                }
                if (e.code === 'KeyW') {
                    p1.input.up = true;
                }
                if (e.code === 'KeyS') {
                    if (!e.repeat) {
                        p1.input.down = true;
                        if (!p1.grounded && p1.hitstunTimer <= 0 && p1.dodgeTimer <= 0 && p1.currentMove === null && p1.vy >= -40) {
                            p1.isFastFalling = true;
                            p1.vy = Math.max(p1.vy, 280);
                            recordStringEscapeAction(p1, 'FAST FALL');
                        }
                    }
                }
                if (e.code === 'Space') {
                    if (!e.repeat) handleJumpPress(p1);
                }
                if (e.code === 'KeyC') {
                    if (!e.repeat) handleAttackOrSpecialInput(p1, 'ATTACK');
                }
                if (e.code === 'KeyV') {
                    if (!e.repeat) handleAttackOrSpecialInput(p1, 'SPECIAL');
                }
                if (e.code === 'KeyB') {
                    if (!e.repeat) {
                        p1.input.dodgeHeld = true;
                        handleDodgeOrDash(p1);
                    }
                }

                // ======================== PLAYER 2 CONTROLS ========================
                if (e.code === 'KeyK') {
                    if (!e.repeat) {
                        if (now - p2.lastTapLeftTime < DOUBLE_TAP_MS) p2.isSprinting = true;
                        p2.lastTapLeftTime = now;
                    }
                    p2.input.left = true;
                }
                if (e.code === 'Semicolon') {
                    if (!e.repeat) {
                        if (now - p2.lastTapRightTime < DOUBLE_TAP_MS) p2.isSprinting = true;
                        p2.lastTapRightTime = now;
                    }
                    p2.input.right = true;
                }
                if (e.code === 'KeyO') {
                    p2.input.up = true;
                }
                if (e.code === 'KeyL') {
                    if (!e.repeat) {
                        p2.input.down = true;
                        if (!p2.grounded && p2.hitstunTimer <= 0 && p2.dodgeTimer <= 0 && p2.currentMove === null && p2.vy >= -40) {
                            p2.isFastFalling = true;
                            p2.vy = Math.max(p2.vy, 280);
                            recordStringEscapeAction(p2, 'FAST FALL');
                        }
                    }
                }
                if (e.code === 'ShiftRight') {
                    if (!e.repeat) handleJumpPress(p2);
                }
                if (e.code === 'BracketLeft') {
                    if (!e.repeat) handleAttackOrSpecialInput(p2, 'ATTACK');
                }
                if (e.code === 'BracketRight') {
                    if (!e.repeat) handleAttackOrSpecialInput(p2, 'SPECIAL');
                }
                if (e.code === 'Backslash') {
                    if (!e.repeat) {
                        p2.input.dodgeHeld = true;
                        handleDodgeOrDash(p2);
                    }
                }

                // Utility Hotkeys
                if (!e.repeat && e.code === 'KeyR') startMatch();
                if (!e.repeat && e.code === 'KeyH') toggleHitboxes();
                if (!e.repeat && e.code === 'KeyT' && gameState.mode === 'ENDLESS') {
                    fighters[0].damagePercent = 0;
                    fighters[1].damagePercent = 0;
                }
            });

            window.addEventListener('keyup', (e) => {
                const p1 = fighters[0];
                const p2 = fighters[1];

                if (e.code === 'KeyA') { p1.input.left = false; if (!p1.input.right) p1.isSprinting = false; }
                if (e.code === 'KeyD') { p1.input.right = false; if (!p1.input.left) p1.isSprinting = false; }
                if (e.code === 'KeyW') { p1.input.up = false; }
                if (e.code === 'KeyS') { p1.input.down = false; p1.downHoldTime = 0; p1.isFastFalling = false; }
                if (e.code === 'Space') { handleJumpRelease(p1); }
                if (e.code === 'KeyB') { p1.input.dodgeHeld = false; }

                if (e.code === 'KeyK') { p2.input.left = false; if (!p2.input.right) p2.isSprinting = false; }
                if (e.code === 'Semicolon') { p2.input.right = false; if (!p2.input.left) p2.isSprinting = false; }
                if (e.code === 'KeyO') { p2.input.up = false; }
                if (e.code === 'KeyL') { p2.input.down = false; p2.downHoldTime = 0; p2.isFastFalling = false; }
                if (e.code === 'ShiftRight') { handleJumpRelease(p2); }
                if (e.code === 'Backslash') { p2.input.dodgeHeld = false; }
            });

            // ------------------------------------------------------------------------
            // 8. HITBOX COMBAT RESOLUTION, TRUE/STRING COMBOS & KNOCKBACK STUN
            // ------------------------------------------------------------------------
            function rectsOverlap(a, b) {
                return a.x < b.x + b.w &&
                       a.x + a.w > b.x &&
                       a.y < b.y + b.h &&
                       a.y + a.h > b.y;
            }

            function getActiveHitboxData(f) {
                const move = f.currentMove;
                if (!move) return null;

                const elapsedFrames = f.attackElapsed / FRAME_SEC;
                const startupEnd = move.startupFrames;
                const activeEnd = move.startupFrames + move.activeFrames;
                const color = getMoveHitboxColor(f, move);

                if (elapsedFrames < startupEnd) {
                    return { phase: 'STARTUP', box: move.hitbox(f), move, color, stepData: null };
                }

                if (elapsedFrames <= activeEnd) {
                    if (move.hitWindows) {
                        for (let i = 0; i < move.hitWindows.length; i++) {
                            const hw = move.hitWindows[i];
                            if (elapsedFrames >= hw.startF && elapsedFrames <= hw.endF) {
                                return { phase: 'ACTIVE', box: move.hitbox(f), move, color, stepIndex: i, stepData: hw };
                            }
                        }
                        return { phase: 'ACTIVE', box: move.hitbox(f), move, color, isBetweenMultiHits: true, stepData: null };
                    }
                    return { phase: 'ACTIVE', box: move.hitbox(f), move, color, stepIndex: 0, stepData: null };
                }

                return { phase: 'COOLDOWN', box: null, move, color, stepData: null };
            }

            function triggerKaiParryCounter(defender, attacker) {
                defender.parryTriggered = true;
                defender.hitstopTimer = 7 * FRAME_SEC;
                attacker.hitstopTimer = 7 * FRAME_SEC;
                triggerCallout(defender, 'AETHER COUNTER PARRY!', '#818cf8');
                spawnDust(defender.x + defender.w * 0.5, defender.y + defender.h * 0.5, 24, '#818cf8');

                stageHazards.push({
                    ownerIndex: defender.playerIndex,
                    type: 'COUNTER_BLAST',
                    x: defender.x - 46,
                    y: defender.y - 32,
                    w: defender.w + 92,
                    h: defender.h + 60,
                    delay: 0,
                    damage: 18.0,
                    baseKB: 340,
                    kbScale: 4.6,
                    angleDeg: 42,
                    hitstopFrames: 7,
                    shake: 11,
                    color: '#818cf8',
                    life: 0.18,
                    maxLife: 0.18,
                    hitApplied: false
                });
            }

            function applyAttackHit(attacker, defender, move, stepData = null) {
                const dmg = stepData ? stepData.damage : move.damage;
                const baseKB = stepData ? stepData.baseKB : move.baseKB;
                const kbScale = stepData ? stepData.kbScale : move.kbScale;
                const wasTargetGrounded = defender.grounded;
                const rawAngleDeg = stepData
                    ? stepData.angleDeg
                    : (wasTargetGrounded && move.groundedAngleDeg !== undefined ? move.groundedAngleDeg : move.angleDeg);
                const hitstopFrames = stepData ? stepData.hitstopFrames : move.hitstopFrames;
                const shake = stepData ? stepData.shake : move.shake;
                const hbColor = getMoveHitboxColor(attacker, move);

                // Check if defender is in Kai's active Parry Stance!
                if (defender.currentMove && defender.currentMove.specialTech === 'PARRY_STANCE') {
                    const defHb = getActiveHitboxData(defender);
                    if (defHb && defHb.phase === 'ACTIVE' && !defender.parryTriggered) {
                        triggerKaiParryCounter(defender, attacker);
                        return;
                    }
                }
              

                // Evaluate True Combo (0F gap) vs String Combo (1F - maxStringGapFrames gap)
                const isStillInHitstun = defender.hitstunTimer > 0 && defender.stringFromPlayer === attacker.playerIndex;
                const framesSinceHitstunExit = (
                    !isStillInHitstun &&
                    defender.stringFromPlayer === attacker.playerIndex &&
                    defender.hitstunExitedAt !== null
                ) ? Math.max(1, Math.round((simTimeSec - defender.hitstunExitedAt) / FRAME_SEC)) : 999;

                if (isStillInHitstun) {
                    attacker.comboCount += 1;
                    attacker.comboDamage = Math.round((attacker.comboDamage + dmg) * 10) / 10;
                    attacker.comboLastGapFrames = 0;
                    attacker.comboDisplayTimer = 1.4;
                } else if (framesSinceHitstunExit <= BALANCE_CONFIG.maxStringGapFrames) {
                    attacker.comboCount += 1;
                    attacker.comboDamage = Math.round((attacker.comboDamage + dmg) * 10) / 10;
                    attacker.comboIsTrue = false;
                    attacker.comboLastGapFrames = framesSinceHitstunExit;
                    attacker.comboDisplayTimer = 1.4;
                } else {
                    attacker.comboCount = 1;
                    attacker.comboDamage = Math.round(dmg * 10) / 10;
                    attacker.comboIsTrue = true;
                    attacker.comboLastGapFrames = 0;
                    attacker.comboDisplayTimer = 0.9;
                }

                // Reset defender string-escape tracking for the new hit
                defender.stringFromPlayer = attacker.playerIndex;
                defender.hitstunExitedAt = null;
                defender.escapedStringAction = null;
                defender.escapedStringTimer = 0;

                // Check Super Armor on defender (Ignis Magma Lance Charge)
                const hasSuperArmor = defender.currentMove && defender.currentMove.superArmor &&
                    getActiveHitboxData(defender)?.phase === 'ACTIVE' && dmg < 19;

                if (hasSuperArmor) {
                    defender.damagePercent = Math.round((defender.damagePercent + dmg * 0.5) * 10) / 10;
                    defender.flashTimer = 0.16;
                    attacker.hitstopTimer = 4 * FRAME_SEC;
                    defender.hitstopTimer = 4 * FRAME_SEC;
                    triggerCallout(defender, 'SUPER ARMOR!', '#fb923c');
                    spawnDust(defender.x + defender.w * 0.5, defender.y + defender.h * 0.5, 14, '#fb923c');
                    return;
                }

                if (
                    attacker.currentMove !== move ||
                    attacker.chaseDodgeGrantedAttackId !== attacker.attackSequenceId
                ) {
                    if (attacker.currentMove === move) {
                        attacker.chaseDodgeGrantedAttackId = attacker.attackSequenceId;
                    }
                    attacker.chaseDodgeWindowTimer = 0.5;
                    attacker.chaseDodgesRemaining = 1;
                }

                // Apply Damage %
                defender.damagePercent = Math.round((defender.damagePercent + dmg) * 10) / 10;

                // Cancel defender's current move into Knockback Stun
                defender.currentMove = null;
                defender.dashTimer = 0;
                defender.postAttackGravityTimer = 0;

                // Attacker hop bounce on aerial D-Air hit
                if (move.bounceOnHit && !attacker.grounded) {
                    attacker.vy = -290;
                }

                if (move.stopOnHit) {
                    attacker.currentMove = null;
                    attacker.attackElapsed = 0;
                    attacker.attackTotalDur = 0;
                    attacker.vx = 0;
                    attacker.vy = 0;
                    attacker.postAttackGravityTimer = attacker.grounded ? 0 : PHYSICS.postAttackGravityRampDuration;
                }

                // Calculate Knockback Velocity & Stun Duration
                const totalKB = baseKB + defender.damagePercent * kbScale;
                const rad = (rawAngleDeg * Math.PI) / 180;
                const isVertical = Math.abs(rawAngleDeg) >= 80;
                const dirX = isVertical ? attacker.facing * 0.16 : attacker.facing;
                const pullSign = (stepData?.reversePull || move.reversePull) ? -1 : 1;
              
                defender.vx = Math.cos(rad) * totalKB * dirX * pullSign;
                defender.vy = -Math.sin(rad) * totalKB;
                defender.knockbackMomentum = true;
                defender.groundBounceOnLanding = Boolean(move.groundBounceOnLanding);
                defender.grounded = false;
                defender.facing = -attacker.facing;

                // Knockback stun duration: uses explicit hitstunFrames when defined for exact True/String frame data!
                const explicitStunFrames = stepData?.hitstunFrames ?? move.hitstunFrames;
                if (explicitStunFrames !== undefined) {
                    // Slight decay above trueComboMaxPct so true combos cleanly transition into escapeable strings at higher %
                    const maxTruePct = move.trueComboMaxPct ?? 999;
                    const overPct = Math.max(0, defender.damagePercent - maxTruePct);
                    const decayFrames = Math.floor(overPct / 12);
                    const finalStunFrames = Math.max(10, explicitStunFrames - decayFrames);
                    defender.hitstunTimer = finalStunFrames * FRAME_SEC;
                } else {
                    const baseStun = move.dirTag === 'DOWN' && move.tier === 'NORMAL' ? 0.34 : 0.24;
                    defender.hitstunTimer = Math.min(0.85, baseStun + defender.damagePercent * 0.0024);
                }

                if (move.stopOnHit) {
                    attacker.downAirSpecialRecoveryTimer = 0.5;
                }

                defender.flashTimer = 0.22;
                defender.squashX = 1.32;
                defender.squashY = 0.72;
                setFighterState(defender, 'HITSTUN');

                // Apply Hitstop (Freeze Frames) to both fighters
                const freezeSec = hitstopFrames * FRAME_SEC;
                attacker.hitstopTimer = freezeSec;
                defender.hitstopTimer = freezeSec;

                camera.shakeTimer = 0.15;
                camera.shakeIntensity = shake;

                if (attacker.comboCount >= 2) {
                    if (attacker.comboIsTrue) {
                        triggerCallout(attacker, `TRUE COMBO! (${attacker.comboCount}-HIT • 0F GAP)`, '#10b981');
                    } else {
                        triggerCallout(attacker, `STRING! (${attacker.comboCount}-HIT • ${attacker.comboLastGapFrames}F ESCAPE)`, '#38bdf8');
                    }
                } else {
                    triggerCallout(attacker, move.name, hbColor);
                }

                spawnDust(
                    defender.x + defender.w * 0.5,
                    defender.y + defender.h * 0.45,
                    move.tier === 'SPECIAL' ? 22 : 14,
                    hbColor
                );
            }

            // ------------------------------------------------------------------------
            // 9. MAIN SIMULATION UPDATE (BOTH FIGHTERS, PROJECTILES & HAZARDS)
            // ------------------------------------------------------------------------
            function getPostAttackGravityScale(fighter) {
                const progress = 1 - fighter.postAttackGravityTimer / PHYSICS.postAttackGravityRampDuration;
                return PHYSICS.postAttackGravityMinScale +
                    (1 - PHYSICS.postAttackGravityMinScale) * progress;
            }

            function applyHorizontalKnockbackDrag(fighter, dt) {
                const drag = fighter.grounded ? 1550 : 240;
                if (Math.abs(fighter.vx) <= drag * dt) {
                    fighter.vx = 0;
                    return true;
                }
                fighter.vx -= Math.sign(fighter.vx) * drag * dt;
                return false;
            }

            function applyGroundBounce(fighter, surfaceY) {
                const minBounceSpeed = fighter.groundBounceOnLanding ? 320 : 0;
                fighter.vy = -Math.max(fighter.vy * 0.58, minBounceSpeed);
                fighter.groundBounceOnLanding = false;
                fighter.grounded = false;
                spawnDust(fighter.x + fighter.w * 0.5, surfaceY, 12, '#fb923c');
            }

            function updateFighter(f, opponent, dt) {
                if (f.hitstopTimer > 0) {
                    f.hitstopTimer = Math.max(0, f.hitstopTimer - dt);
                    return;
                }

                const wasGrounded = f.grounded;
                const wasInHitstun = f.hitstunTimer > 0;

                // Decrement timers
                if (f.hitstunTimer > 0) f.hitstunTimer = Math.max(0, f.hitstunTimer - dt);
                if (f.invulnRespawnTimer > 0) f.invulnRespawnTimer = Math.max(0, f.invulnRespawnTimer - dt);
                if (f.jumpMomentumTimer > 0) f.jumpMomentumTimer = Math.max(0, f.jumpMomentumTimer - dt);
                if (f.postAttackGravityTimer > 0) {
                    f.postAttackGravityTimer = Math.max(0, f.postAttackGravityTimer - dt);
                }
                if (f.flashTimer > 0) f.flashTimer = Math.max(0, f.flashTimer - dt);
                if (f.dropThroughTimer > 0) f.dropThroughTimer = Math.max(0, f.dropThroughTimer - dt);
                if (f.softDropGraceTimer > 0) f.softDropGraceTimer = Math.max(0, f.softDropGraceTimer - dt);
                if (f.landingRecoveryTimer > 0) f.landingRecoveryTimer = Math.max(0, f.landingRecoveryTimer - dt);
                if (f.downAirSpecialRecoveryTimer > 0) {
                    f.downAirSpecialRecoveryTimer = Math.max(0, f.downAirSpecialRecoveryTimer - dt);
                }
                if (f.backdashLockoutTimer > 0) f.backdashLockoutTimer = Math.max(0, f.backdashLockoutTimer - dt);
                if (f.dashJumpWindowTimer > 0) f.dashJumpWindowTimer = Math.max(0, f.dashJumpWindowTimer - dt);
                if (f.dodgeCooldownTimer > 0) f.dodgeCooldownTimer = Math.max(0, f.dodgeCooldownTimer - dt);
                if (f.gcSpotWindowTimer > 0) f.gcSpotWindowTimer = Math.max(0, f.gcSpotWindowTimer - dt);
                if (f.gcDirWindowTimer > 0) f.gcDirWindowTimer = Math.max(0, f.gcDirWindowTimer - dt);
                if (f.gravityCancelTimer > 0) f.gravityCancelTimer = Math.max(0, f.gravityCancelTimer - dt);
                if (f.chaseDodgeWindowTimer > 0) f.chaseDodgeWindowTimer = Math.max(0, f.chaseDodgeWindowTimer - dt);

                if (f.comboDisplayTimer > 0) {
                    f.comboDisplayTimer = Math.max(0, f.comboDisplayTimer - dt);
                    if (f.comboDisplayTimer === 0) {
                        f.comboCount = 0;
                        f.comboDamage = 0;
                    }
                }

                // Mark exact timestamp when defender exits hitstun (opening the String Escape Window!)
                if (wasInHitstun && f.hitstunTimer === 0 && f.stringFromPlayer !== 0) {
                    f.hitstunExitedAt = simTimeSec;
                }

                // Confirm String Escape if defender used Jump, Dodge, or Fast Fall and evaded for escapeConfirmFrames!
                if (f.escapedStringAction && f.escapedStringTimer > 0) {
                    f.escapedStringTimer = Math.max(0, f.escapedStringTimer - dt);
                    if (f.escapedStringTimer === 0) {
                        triggerCallout(f, `ESCAPED! (${f.escapedStringAction})`, '#fbbf24');
                        f.escapedStringAction = null;
                        f.stringFromPlayer = 0;
                        f.hitstunExitedAt = null;
                    }
                } else if (
                    f.stringFromPlayer !== 0 &&
                    f.hitstunTimer === 0 &&
                    f.hitstunExitedAt !== null &&
                    (simTimeSec - f.hitstunExitedAt) / FRAME_SEC > BALANCE_CONFIG.maxStringGapFrames
                ) {
                    f.stringFromPlayer = 0;
                    f.hitstunExitedAt = null;
                }

                if (f.input.down) f.downHoldTime += dt;
                else f.downHoldTime = 0;

                const moveDir = (f.input.right ? 1 : 0) - (f.input.left ? 1 : 0);

                // A. KNOCKBACK STUN (HITSTUN) STATE
                if (f.hitstunTimer > 0) {
                    applyHorizontalKnockbackDrag(f, dt);

                    if (!f.grounded) {
                        f.vy = Math.min(PHYSICS.maxFallSpeed, f.vy + PHYSICS.gravity * dt);
                    }

                    const speed = Math.hypot(f.vx, f.vy);
                    if (speed > 310) {
                        f.smokeTimer -= dt;
                        if (f.smokeTimer <= 0) {
                            f.smokeTimer = 0.028;
                            spawnDust(
                                f.x + f.w * 0.5,
                                f.y + f.h * 0.5,
                                2,
                                f.damagePercent >= 130 ? '#fb7185' : '#cbd5e1'
                            );
                        }
                    }
                }
                // B. ACTIVE DODGE / CHASE DODGE
                else if (f.dodgeTimer > 0) {
                    f.dodgeTimer = Math.max(0, f.dodgeTimer - dt);
                    f.airDodgeElapsed += dt;

                    if (f.dodgeType === 'CHASE') {
                        f.vx = f.dodgeDirX * PHYSICS.chaseDodgeSpeed;
                        f.vy = f.dodgeDirY * PHYSICS.chaseDodgeSpeed * 0.88;
                    } else if (f.dodgeType === 'AIR_DIR') {
                        f.vx = f.dodgeDirX * PHYSICS.airDodgeSpeed;
                        f.vy = f.dodgeDirY * PHYSICS.airDodgeSpeed * 0.88;
                    } else {
                        f.vx = 0;
                        if (f.dodgeType === 'SPOT_AIR') f.vy = 0;
                    }

                    f.afterimageTimer -= dt;
                    if (f.afterimageTimer <= 0) {
                        f.afterimageTimer = 0.026;
                        afterimages.push({
                            sheet: f.spriteSheet,
                            x: f.x + f.w * 0.5,
                            y: f.y + f.h + 2,
                            facing: f.facing,
                            frame: ANIM_DEFS[f.state].frames[f.frameIndex],
                            life: 0.16,
                            maxLife: 0.16
                        });
                    }

                    if (f.dodgeTimer === 0) {
                        f.vx = 0;
                        f.vy = 0;
                        f.dodgeType = null;
                    }
                }
                // C. ACTIVE FORWARD DASH OR BACKDASH
                else if (f.dashTimer > 0) {
                    f.dashTimer = Math.max(0, f.dashTimer - dt);
                    const holdingOpposite = moveDir !== 0 && moveDir !== f.dashDirX;
                    const mult = holdingOpposite ? 0.55 : 1.0;
                    f.vx = f.dashDirX * (f.dashType === 'FORWARD' ? PHYSICS.forwardDashSpeed : PHYSICS.backdashSpeed) * mult;

                    f.afterimageTimer -= dt;
                    if (f.afterimageTimer <= 0) {
                        f.afterimageTimer = 0.025;
                        afterimages.push({
                            sheet: f.spriteSheet,
                            x: f.x + f.w * 0.5,
                            y: f.y + f.h + 2,
                            facing: f.facing,
                            frame: ANIM_DEFS[f.state].frames[f.frameIndex],
                            life: 0.15,
                            maxLife: 0.15
                        });
                    }

                    if (f.dashTimer === 0) {
                        if (f.dashType === 'FORWARD') {
                            f.isSprinting = moveDir === f.dashDirX;
                            f.vx = f.dashDirX * f.charData.sprintSpeed;
                        } else {
                            f.isSprinting = false;
                            f.vx = f.dashDirX * f.charData.runSpeed;
                        }
                        f.dashType = null;
                    }
                }
                // D. NORMAL MOVEMENT, JUMPS, SPECIAL PHYSICS & GRAVITY
                else {
                    if (moveDir === 0) f.isSprinting = false;

                    if (f.currentMove) {
                        const move = f.currentMove;
                        const elapsedF = f.attackElapsed / FRAME_SEC;

                        // VEX: Chrono Shuriken (shoots forward then hovers in time-stasis)
if (move.specialTech === 'STASIS_DISC' && !f.specialActionTriggered && elapsedF >= move.startupFrames) {
    f.specialActionTriggered = true;
    projectiles.push({
        ownerIndex: f.playerIndex, behavior: 'HOVER',
        x: f.facing === 1 ? f.x + f.w + 4 : f.x - 32, y: f.y + 14, w: 28, h: 24,
        vx: f.facing * 760, vy: 0, facing: f.facing,
        damage: 8.0, baseKB: 205, kbScale: 1.7, angleDeg: 35, hitstunFrames: 14,
        hitstopFrames: 4, shake: 5.0, color: '#c084fc', life: 1.875
    });
    triggerCallout(f, 'CHRONO SHURIKEN!', '#c084fc');
}

// BRASS: a heavy, gravity-driven cannonball with a small upward arc.
if (move.specialTech === 'BRASS_CANNONBALL' && !f.specialActionTriggered && elapsedF >= move.startupFrames) {
    f.specialActionTriggered = true;
    projectiles.push({
        ownerIndex: f.playerIndex, name: 'CANNONBALL', behavior: 'BALLISTIC',
        x: f.facing === 1 ? f.x + f.w + 4 : f.x - 34, y: f.y + 13, w: 30, h: 26,
        vx: f.facing * 620, vy: -80, gravity: 720, facing: f.facing,
        damage: 9.0, baseKB: 190, kbScale: 1.8, angleDeg: 32, hitstunFrames: 15,
        hitstopFrames: 5, shake: 6.0, color: '#fb923c', life: 1.6
    });
    triggerCallout(f, 'CANNONBALL!', '#fb923c');
}

// VEX: Phase Slash (warps forward without changing direction and knocks foes forward)
if (move.specialTech === 'PHASE_SLASH') {
    if (elapsedF >= move.startupFrames && !f.specialActionTriggered) {
        f.specialActionTriggered = true;
        const distX = (opponent.x + opponent.w * 0.5) - (f.x + f.w * 0.5);
        if (Math.sign(distX) === f.facing && Math.abs(distX) < 240) {
            const frontX = opponent.x + (f.facing === 1 ? -f.w - 4 : opponent.w + 4);
            if ((frontX - f.x) * f.facing > 0) {
                f.x = frontX;
            }
        } else {
            f.x += f.facing * 160;
        }
        triggerCallout(f, 'PHASE SLASH!', '#2dd4bf');
        f.vx = f.facing * 75;
        spawnDust(f.x + f.w * 0.5, f.y + f.h * 0.5, 16, '#2dd4bf');
    } else if (elapsedF < move.startupFrames) {
        f.vx = 0;
    }
}

// VEX: Stasis Field Dome
if (move.specialTech === 'STASIS_ZONE' && !f.specialActionTriggered && elapsedF >= move.startupFrames) {
    f.specialActionTriggered = true;
    stageHazards.push({
        ownerIndex: f.playerIndex, type: 'STASIS_ZONE',
        x: f.x - 34, y: f.y - 6, w: f.w + 68, h: f.h + 8, delay: 0,
        damage: 6.0, baseKB: 40, kbScale: 0.2, angleDeg: 80, hitstunFrames: 17,
        hitstopFrames: 4, shake: 4.5, color: '#2dd4bf', life: 0.35, maxLife: 0.35, hitApplied: false
    });
    triggerCallout(f, 'STASIS FIELD!', '#2dd4bf');
}

// TESLA: Magnetic Pulse Orb (reverse-pulls hit targets into a Railgun Grapple string)
if (move.specialTech === 'MAG_ORB' && !f.specialActionTriggered && elapsedF >= move.startupFrames) {
    f.specialActionTriggered = true;
    projectiles.push({
        ownerIndex: f.playerIndex, reversePull: true,
        x: f.facing === 1 ? f.x + f.w + 4 : f.x - 32, y: f.y + 12, w: 30, h: 26,
        vx: f.facing * 640, vy: 0, facing: f.facing,
        damage: 8.5, baseKB: 205, kbScale: 1.5, angleDeg: 25, hitstunFrames: 16,
        hitstopFrames: 5, shake: 6.0, color: '#38bdf8', life: 1.2
    });
    triggerCallout(f, 'MAGNETIC ORB!', '#38bdf8');
}
// TESLA: Railgun Grapple dash
if (move.specialTech === 'RAIL_TETHER') {
    f.vx = elapsedF < move.startupFrames ? -f.facing * 45 : f.facing * move.lungeX;
}
// TESLA: Gravity Well Mine (delayed upward launcher trap)
if (move.specialTech === 'GRAV_MINE' && !f.specialActionTriggered && elapsedF >= move.startupFrames) {
    f.specialActionTriggered = true;
    stageHazards.push({
        ownerIndex: f.playerIndex, type: 'GRAV_MINE',
        x: f.x + f.facing * 42 - 12, y: f.y + f.h - 44, w: 60, h: 44, delay: 0.14,
        damage: 12.5, baseKB: 295, kbScale: 3.4, angleDeg: 88, hitstunFrames: 18,
        hitstopFrames: 5, shake: 7.5, color: '#38bdf8', life: 0.45, maxLife: 0.45, hitApplied: false
    });
    triggerCallout(f, 'GRAVITY MINE!', '#38bdf8');
}

if (move.specialTech === 'SUKUNA_CURSED_RUSH' && !f.specialActionTriggered && elapsedF >= move.startupFrames) {
    f.specialActionTriggered = true;
    const startX = f.x;
    const targetCenter = opponent.x + opponent.w * 0.5;
    const fighterCenter = f.x + f.w * 0.5;
    const inFront = Math.sign(targetCenter - fighterCenter) === f.facing && Math.abs(targetCenter - fighterCenter) < 360;
    f.x = Math.max(
        BLAST_ZONE.left + 12,
        Math.min(
            inFront ? opponent.x + f.facing * 32 : f.x + f.facing * 140,
            BLAST_ZONE.right - f.w - 12
        )
    );
    f.facing = targetCenter >= f.x + f.w * 0.5 ? 1 : -1;
    spawnDust(startX + f.w * 0.5, f.y + f.h * 0.5, 12, '#dc2626');
    spawnDust(f.x + f.w * 0.5, f.y + f.h * 0.5, 16, '#f87171');
    triggerCallout(f, 'CURSED RUSH!', '#dc2626');
}

if (move.specialTech === 'SUKUNA_MALEVOLENT_SHRINE' && !f.specialActionTriggered && elapsedF >= move.startupFrames) {
    f.specialActionTriggered = true;
    const domainW = 340;
    const domainH = 230;
    stageHazards.push({
        ownerIndex: f.playerIndex,
        type: 'SUKUNA_SHRINE_DOMAIN',
        x: f.x + f.w * 0.5 - domainW * 0.5,
        y: f.y + f.h - domainH + 20,
        w: domainW,
        h: domainH,
        delay: 0,
        color: '#dc2626',
        life: 1.05,
        maxLife: 1.05,
        hitApplied: true
    });

    for (let i = 0; i < 5; i++) {
        stageHazards.push({
            ownerIndex: f.playerIndex,
            type: 'SUKUNA_SHRINE_CLEAVE',
            name: move.name,
            x: opponent.x - 18 + (i % 3) * 9,
            y: opponent.y - 20 + (i % 2) * 12,
            w: 76,
            h: 48,
            delay: 0.1 + i * 0.12,
            damage: move.damage,
            baseKB: move.baseKB,
            kbScale: move.kbScale,
            angleDeg: move.angleDeg,
            hitstunFrames: move.hitstunFrames,
            hitstopFrames: move.hitstopFrames,
            shake: move.shake,
            color: move.specialColor,
            life: 0.14,
            maxLife: 0.14,
            hitApplied: false
        });
    }

    triggerCallout(f, 'MALEVOLENT SHRINE!', move.specialColor);
    spawnDust(opponent.x + opponent.w * 0.5, opponent.y + opponent.h * 0.5, 28, '#dc2626');
}

if (move.specialTech === 'SUKUNA_MAHORAGA_ADAPT' && !f.specialActionTriggered && elapsedF >= move.startupFrames) {
    f.specialActionTriggered = true;
    stageHazards.push({
        ownerIndex: f.playerIndex,
        type: 'SUKUNA_DHARMA_WHEEL',
        x: f.x + f.w * 0.5 - 28,
        y: f.y - 52,
        w: 56,
        h: 56,
        delay: 0,
        color: '#facc15',
        life: 1.1,
        maxLife: 1.1,
        hitApplied: true
    });
    spawnDust(f.x + f.w * 0.5, f.y - 24, 18, '#fde047');
    triggerCallout(f, 'MAHORAGA ADAPT!', move.specialColor);
}

if (move.specialTech === 'GOJO_UNLIMITED_VOID' && !f.specialActionTriggered && elapsedF >= move.startupFrames) {
    f.specialActionTriggered = true;
    const zoneW = 220;
    const zoneH = 150;
    stageHazards.push({
        ownerIndex: f.playerIndex,
        type: 'GOJO_UNLIMITED_VOID',
        name: move.name,
        x: opponent.x + opponent.w * 0.5 - zoneW * 0.5,
        y: opponent.y + opponent.h * 0.5 - zoneH * 0.5,
        w: zoneW,
        h: zoneH,
        delay: 0,
        damage: move.damage,
        baseKB: move.baseKB,
        kbScale: move.kbScale,
        angleDeg: move.angleDeg,
        hitstunFrames: move.hitstunFrames,
        hitstopFrames: move.hitstopFrames,
        shake: move.shake,
        color: move.specialColor,
        life: 0.10,
        maxLife: 0.10,
        hitApplied: false
    });
    triggerCallout(f, 'UNLIMITED VOID!', move.specialColor);
    spawnDust(opponent.x + opponent.w * 0.5, opponent.y + opponent.h * 0.5, 24, '#bae6fd');
}

// BRASS: recoil backward during the fuse, then blast forward through the target.
if (move.specialTech === 'BRASS_BACKBLAST') {
    if (elapsedF < move.startupFrames) {
        f.vx = -f.facing * 55;
    } else if (!f.specialActionTriggered) {
        f.specialActionTriggered = true;
        f.vx = f.facing * 420;
        spawnDust(f.x - f.facing * 16, f.y + f.h * 0.5, 15, '#fb923c');
        triggerCallout(f, 'BACKBLAST CHARGE!', '#fb923c');
    }
}

if (move.rangedShot && !f.specialActionTriggered && elapsedF >= move.startupFrames) {
    f.specialActionTriggered = true;
    spawnRangedShots(f, move);
}

// VEX & TESLA: Fast-Fall Dive Specials
if (move.specialTech === 'WARP_DIVE' || move.specialTech === 'ORBITAL_SLAM') {
    f.vx = 0;
    f.vy = elapsedF < move.startupFrames ? 0 : move.lungeY;
}
                    } else {
                        if (moveDir !== 0 && f.landingRecoveryTimer <= 0) {
                            f.knockbackMomentum = false;
                            if (f.onWall === 0) f.facing = moveDir;
                            const maxSpd = (f.isSprinting || f.isDashJumpAirborne)
                                ? f.charData.sprintSpeed
                                : (f.grounded ? f.charData.runSpeed : f.charData.airSpeed);
                            f.vx = moveDir * maxSpd;
                        } else if (f.onWall === 0 || f.knockbackMomentum) {
                            if (f.knockbackMomentum) {
                                if (applyHorizontalKnockbackDrag(f, dt)) f.knockbackMomentum = false;
                            } else {
                                f.vx = 0;
                            }
                        }
                    }

                    if (f.grounded) {
                        f.coyoteTimer = PHYSICS.coyoteTimeMax;
                        f.airTime = 0;
                    } else {
                        f.coyoteTimer = Math.max(0, f.coyoteTimer - dt);
                        f.airTime += dt;
                    }

                    if (f.jumpBufferTimer > 0) {
                        f.jumpBufferTimer = Math.max(0, f.jumpBufferTimer - dt);
                    }

                    // Jump Execution: 1 Ground Jump + 2 Mid-Air Double Jumps (Also valid String Escape!)
                    if (f.jumpBufferTimer > 0 && f.currentMove === null && f.landingRecoveryTimer <= 0) {
                        if (f.coyoteTimer > 0) {
                            if (f.dashJumpWindowTimer > 0) {
                                f.vy = PHYSICS.dashJumpForce;
                                f.vx = f.facing * f.charData.sprintSpeed;
                                f.isDashJumpAirborne = true;
                                f.isSprinting = true;
                                f.dashJumpWindowTimer = 0;
                                triggerCallout(f, 'DASH JUMP!', '#fbbf24');
                            } else {
                                f.vy = f.charData.jumpForce;
                                if (moveDir !== 0) {
                                    f.vx = moveDir * (f.isSprinting ? f.charData.sprintSpeed : f.charData.runSpeed);
                                }
                            }
                            f.grounded = false;
                            f.didJumpBeforeLand = true;
                            f.jumpMomentumTimer = FRAME_SEC;
                            f.coyoteTimer = 0;
                            f.jumpBufferTimer = 0;
                            f.squashX = 0.78;
                            f.squashY = 1.24;
                            recordStringEscapeAction(f, 'JUMP');
                            spawnDust(f.x + f.w * 0.5, f.y + f.h, 9, 'rgba(251, 191, 36, 0.85)');
                        } else if (f.onWall !== 0) {
                            const kickDir = -f.onWall;
                            f.facing = kickDir;
                            f.vx = kickDir * PHYSICS.wallJumpForceX;
                            f.vy = PHYSICS.wallJumpForceY;
                            f.onWall = 0;
                            f.didJumpBeforeLand = true;
                            f.jumpMomentumTimer = FRAME_SEC;
                            f.jumpBufferTimer = 0;
                            f.squashX = 0.76;
                            f.squashY = 1.26;
                            recordStringEscapeAction(f, 'JUMP');
                            triggerCallout(f, 'WALL JUMP!', '#c4b5fd');
                            spawnDust(f.x + f.w * 0.5, f.y + f.h * 0.5, 11, '#c4b5fd');
                        } else if (f.airJumpsRemaining > 0) {
                            const jumpNum = 3 - f.airJumpsRemaining;
                            f.vy = f.charData.doubleJumpForce;
                            f.airJumpsRemaining -= 1;
                            f.didJumpBeforeLand = true;
                            f.jumpMomentumTimer = FRAME_SEC;
                            f.jumpBufferTimer = 0;
                            f.isFastFalling = false;
                            if (moveDir !== 0) {
                                f.vx = moveDir * (f.isSprinting || f.isDashJumpAirborne ? f.charData.sprintSpeed : f.charData.airSpeed);
                            }
                            f.squashX = 0.76;
                            f.squashY = 1.26;
                            recordStringEscapeAction(f, 'JUMP');
                            triggerCallout(f, `AIR JUMP ${jumpNum - 1}/2`, '#38bdf8');
                            spawnDust(f.x + f.w * 0.5, f.y + f.h, 12, '#38bdf8');
                        }
                    }

                    // Gravity
                    if (f.gravityCancelTimer > 0) {
                        f.vx = 0;
                        f.vy = 0;
                    } else if (f.currentMove !== null && f.currentMove.airLunge) {
                        // Move controls its own velocity
                    } else if (f.onWall !== 0 && f.vy >= 0) {
                        const gravityScale = getPostAttackGravityScale(f);
                        f.vy = Math.min(PHYSICS.wallSlideMaxSpeed, f.vy + PHYSICS.gravity * 0.45 * gravityScale * dt);
                    } else if (!f.grounded) {
                        const isFF = f.isFastFalling || f.input.down;
                        const grav = isFF ? PHYSICS.fastFallGravity : PHYSICS.gravity;
                        const maxSpd = isFF ? PHYSICS.maxFastFallSpeed : PHYSICS.maxFallSpeed;
                        f.vy = Math.min(maxSpd, f.vy + grav * getPostAttackGravityScale(f) * dt);
                    }
                }

                // E. INTEGRATE POSITION & RESOLVE STAGE COLLISIONS
                const prevTop = f.y;
                const prevBottom = f.y + f.h;
                const prevLeft = f.x;
                const prevRight = f.x + f.w;

                f.x += f.vx * dt;
                f.y += f.vy * dt;
                f.grounded = false;
                f.onWall = 0;

                for (const p of platforms) {
                    const withinX = f.x + f.w > p.x + 6 && f.x < p.x + p.w - 6;

                    if (p.type === 'clocktower') {
                        if (withinX && f.vy >= 0 && prevBottom <= p.y + 18 && f.y + f.h >= p.y) {
                            f.y = p.y - f.h;
                            if (f.groundBounceOnLanding || (f.vy > 360 && f.hitstunTimer > 0)) {
                                applyGroundBounce(f, p.y);
                            } else {
                                f.vy = 0;
                                f.grounded = true;
                            }
                        } else if (withinX && f.vy < 0 && prevTop >= p.y + p.h - 24 && f.y <= p.y + p.h) {
                            f.y = p.y + p.h;
                            f.vy = 0;
                            spawnDust(f.x + f.w * 0.5, p.y + p.h, 8, '#fbbf24');
                        } else if (f.y + f.h > p.wallTop && f.y < p.wallBottom) {
                            if (prevRight <= p.x + 14 && f.x + f.w >= p.x) {
                                f.x = p.x - f.w;
                                if (f.hitstunTimer > 0.1) {
                                    f.vx = -Math.abs(f.vx) * 0.55;
                                } else {
                                    f.vx = 0;
                                    f.onWall = 1;
                                    f.facing = 1;
                                    f.airJumpsRemaining = 2;
                                    f.airUpSpecialsRemaining = BALANCE_CONFIG.maxAirUpSpecials;
                                }
                            } else if (prevLeft >= p.x + p.w - 14 && f.x <= p.x + p.w) {
                                f.x = p.x + p.w;
                                if (f.hitstunTimer > 0.1) {
                                    f.vx = Math.abs(f.vx) * 0.55;
                                } else {
                                    f.vx = 0;
                                    f.onWall = -1;
                                    f.facing = -1;
                                    f.airJumpsRemaining = 2;
                                    f.airUpSpecialsRemaining = BALANCE_CONFIG.maxAirUpSpecials;
                                }
                            }
                        }
                    } else if (p.type === 'ledge') {
                        if (
                            withinX &&
                            f.vy >= 0 &&
                            prevBottom <= p.y + 16 &&
                            f.y + f.h >= p.y &&
                            f.dropThroughTimer <= 0 &&
                            (f.hitstunTimer <= 0.12 || f.groundBounceOnLanding)
                        ) {
                            f.y = p.y - f.h;
                            if (f.groundBounceOnLanding) {
                                applyGroundBounce(f, p.y);
                            } else {
                                f.vy = 0;
                                f.grounded = true;
                            }
                            f.dropThroughTimer = 0;
                        }
                    }
                }

                // Landing Touchdown Events (Includes Aerial Landing Cancel into brief Landing Lag!)
                if (!wasGrounded && f.grounded) {
                    f.airJumpsRemaining = 2;
                    f.airUpSpecialsRemaining = BALANCE_CONFIG.maxAirUpSpecials;
                    f.isDashJumpAirborne = false;
                    f.isFastFalling = false;

                    if (f.currentMove?.specialTech === 'METEOR_DROP') {
                        f.currentMove = null;
                        stageHazards.push({
                            ownerIndex: f.playerIndex,
                            type: 'METEOR_WAVE',
                            x: f.x - 58,
                            y: f.y + f.h - 28,
                            w: f.w + 116,
                            h: 30,
                            delay: 0,
                            damage: 14.0,
                            baseKB: 295,
                            kbScale: 3.8,
                            angleDeg: 58,
                            hitstopFrames: 6,
                            shake: 9.5,
                            color: '#2dd4bf',
                            life: 0.18,
                            maxLife: 0.18,
                            hitApplied: false
                        });
                        triggerCallout(f, 'METEOR SHOCKWAVE!', '#2dd4bf');
                        spawnDust(f.x + f.w * 0.5, f.y + f.h, 20, '#2dd4bf');
                    } else if (f.currentMove?.specialTech === 'VOLCANIC_ANVIL') {
                        f.currentMove = null;
                        stageHazards.push({
                            ownerIndex: f.playerIndex,
                            type: 'METEOR_WAVE',
                            x: f.x - 62,
                            y: f.y + f.h - 32,
                            w: f.w + 124,
                            h: 34,
                            delay: 0,
                            damage: 15.0,
                            baseKB: 310,
                            kbScale: 4.1,
                            angleDeg: 62,
                            hitstopFrames: 6,
                            shake: 10.5,
                            color: '#f43f5e',
                            life: 0.18,
                            maxLife: 0.18,
                            hitApplied: false
                        });
                        triggerCallout(f, 'ANVIL ERUPTION!', '#f43f5e');
                        spawnDust(f.x + f.w * 0.5, f.y + f.h, 22, '#f43f5e');
                    } else if (f.currentMove !== null && f.currentMove.landingLagFrames !== undefined) {
                        // Aerial Landing Cancel: cancels remaining aerial frames into crisp landing lag for aerial-to-ground combos!
                        f.landingRecoveryTimer = f.currentMove.landingLagFrames * FRAME_SEC;
                        f.currentMove = null;
                        f.attackElapsed = 0;
                        f.attackTotalDur = 0;
                        f.didJumpBeforeLand = false;
                    } else if (f.didJumpBeforeLand) {
                        f.landingRecoveryTimer = 0.05;
                        f.didJumpBeforeLand = false;
                    }

                    if (f.dodgeWasAerial && f.dodgeCooldownTimer > 0) {
                        if (f.airDodgeElapsed >= PHYSICS.dodgeLandResetThreshold) {
                            f.dodgeCooldownTimer = 0;
                        } else {
                            f.dodgeCooldownTimer = Math.min(f.dodgeCooldownTimer, PHYSICS.dodgeLandResetThreshold);
                        }
                        f.dodgeWasAerial = false;
                    }

                    f.squashX = 1.24;
                    f.squashY = 0.78;
                    spawnDust(f.x + f.w * 0.5, f.y + f.h, 8, 'rgba(253, 224, 71, 0.75)');
                }

                f.squashX += (1 - f.squashX) * Math.min(1, dt * 16);
                f.squashY += (1 - f.squashY) * Math.min(1, dt * 16);

                // F. ADVANCE ATTACK / SPECIAL FRAME LIFECYCLE
                if (f.currentMove !== null) {
                    f.attackElapsed += dt;
                    if (f.attackElapsed >= f.attackTotalDur) {
                        f.currentMove = null;
                        f.attackElapsed = 0;
                        f.attackTotalDur = 0;
                        if (!f.grounded) {
                            f.postAttackGravityTimer = PHYSICS.postAttackGravityRampDuration;
                        }
                    }
                }

                // G. UPDATE ANIMATION STATE MACHINE
                if (f.hitstunTimer > 0) {
                    setFighterState(f, 'HITSTUN');
                } else if (f.currentMove !== null) {
                    setFighterState(f, f.currentMove.anim);
                } else if (f.dodgeTimer > 0) {
                    setFighterState(f, 'DODGE');
                } else if (f.dashTimer > 0) {
                    setFighterState(f, 'DASH');
                } else if (f.onWall !== 0 && !f.grounded) {
                    setFighterState(f, 'WALL_SLIDE');
                } else if (!f.grounded) {
                    if (f.vy < 0) setFighterState(f, 'JUMP');
                    else setFighterState(f, f.isFastFalling || f.input.down ? 'FAST_FALL' : 'FALL');
                } else if (Math.abs(f.vx) > 22) {
                    setFighterState(f, f.isSprinting || Math.abs(f.vx) > f.charData.runSpeed + 40 ? 'SPRINT' : 'RUN');
                } else {
                    setFighterState(f, 'IDLE');
                }

                const anim = ANIM_DEFS[f.state];
                f.frameTimer += dt;
                const frameDur = 1 / anim.fps;
                if (f.frameTimer >= frameDur) {
                    f.frameTimer -= frameDur;
                    if (anim.loop) {
                        f.frameIndex = (f.frameIndex + 1) % anim.frames.length;
                    } else {
                        f.frameIndex = Math.min(anim.frames.length - 1, f.frameIndex + 1);
                    }
                }

                // H. BLAST ZONE KO CHECK
                if (
                    f.x < BLAST_ZONE.left ||
                    f.x + f.w > BLAST_ZONE.right ||
                    f.y < BLAST_ZONE.top ||
                    f.y > BLAST_ZONE.bottom
                ) {
                    spawnBlastZoneKO(f.x + f.w * 0.5, f.y + f.h * 0.5);
                    opponent.kos += 1;

                    if (gameState.mode === 'STOCK') {
                        f.stocks -= 1;
                        if (f.stocks <= 0) {
                            f.stocks = 0;
                            gameState.phase = 'VICTORY';
                            const winner = opponent;
                            document.getElementById('victory-title').textContent = `PLAYER ${winner.playerIndex} WINS!`;
                            document.getElementById('victory-sub').textContent =
                                `${winner.charData.name} (${winner.charData.title}) defeats ${f.charData.name} with ${winner.stocks} stock${winner.stocks === 1 ? '' : 's'} remaining!`;
                            document.getElementById('victory-overlay').style.display = 'flex';
                            updateMatchHUD();
                            return;
                        }
                    }
                    respawnFighter(f, true);
                }
            }

            function resolveCombatCollisions(dt) {
                const p1 = fighters[0];
                const p2 = fighters[1];

                const hb1 = getActiveHitboxData(p1);
                const hb2 = getActiveHitboxData(p2);

                // 1. Check Simultaneous Melee Hitbox Clash
                if (
                    hb1 && hb1.phase === 'ACTIVE' && !hb1.isBetweenMultiHits && !hb1.move.projectileOnly && hb1.move.specialTech !== 'PARRY_STANCE' &&
                    hb2 && hb2.phase === 'ACTIVE' && !hb2.isBetweenMultiHits && !hb2.move.projectileOnly && hb2.move.specialTech !== 'PARRY_STANCE' &&
                    !p1.attackHitApplied && !p2.attackHitApplied &&
                    rectsOverlap(hb1.box, hb2.box)
                ) {
                    p1.attackHitApplied = true;
                    p2.attackHitApplied = true;
                    p1.vx = -p1.facing * 240;
                    p2.vx = -p2.facing * 240;
                    p1.hitstopTimer = 6 * FRAME_SEC;
                    p2.hitstopTimer = 6 * FRAME_SEC;
                    camera.shakeTimer = 0.16;
                    camera.shakeIntensity = 9;
                    const midX = (hb1.box.x + hb1.box.w * 0.5 + hb2.box.x + hb2.box.w * 0.5) * 0.5;
                    const midY = (hb1.box.y + hb1.box.h * 0.5 + hb2.box.y + hb2.box.h * 0.5) * 0.5;
                    spawnDust(midX, midY, 24, '#fef08a');
                    triggerCallout(p1, 'HITBOX CLASH!', '#fef08a');
                    triggerCallout(p2, 'HITBOX CLASH!', '#fef08a');
                } else {
                    // 2. Check P1 Hitbox -> P2
                    if (hb1 && hb1.phase === 'ACTIVE' && !hb1.isBetweenMultiHits && !hb1.move.projectileOnly && hb1.move.specialTech !== 'PARRY_STANCE') {
                        const alreadyHitThisStep = hb1.stepData
                            ? p1.multiHitStepsDone.has(hb1.stepIndex)
                            : p1.attackHitApplied;

                        const p2Invuln = p2.dodgeTimer > 0 || p2.invulnRespawnTimer > 0;
                        if (!alreadyHitThisStep && rectsOverlap(hb1.box, p2)) {
                            if (p2Invuln) {
                                // Defender successfully dodged an active follow-up hitbox!
                                if (p2.dodgeTimer > 0 && p2.stringFromPlayer === p1.playerIndex) {
                                    triggerCallout(p2, 'ESCAPED! (DODGE)', '#fbbf24');
                                    p2.stringFromPlayer = 0;
                                    p2.escapedStringAction = null;
                                }
                            } else {
                                if (hb1.stepData) p1.multiHitStepsDone.add(hb1.stepIndex);
                                else p1.attackHitApplied = true;
                                applyAttackHit(p1, p2, hb1.move, hb1.stepData);
                            }
                        }
                    }

                    // 3. Check P2 Hitbox -> P1
                    if (hb2 && hb2.phase === 'ACTIVE' && !hb2.isBetweenMultiHits && !hb2.move.projectileOnly && hb2.move.specialTech !== 'PARRY_STANCE') {
                        const alreadyHitThisStep = hb2.stepData
                            ? p2.multiHitStepsDone.has(hb2.stepIndex)
                            : p2.attackHitApplied;

                        const p1Invuln = p1.dodgeTimer > 0 || p1.invulnRespawnTimer > 0;
                        if (!alreadyHitThisStep && rectsOverlap(hb2.box, p1)) {
                            if (p1Invuln) {
                                if (p1.dodgeTimer > 0 && p1.stringFromPlayer === p2.playerIndex) {
                                    triggerCallout(p1, 'ESCAPED! (DODGE)', '#fbbf24');
                                    p1.stringFromPlayer = 0;
                                    p1.escapedStringAction = null;
                                }
                            } else {
                                if (hb2.stepData) p2.multiHitStepsDone.add(hb2.stepIndex);
                                else p2.attackHitApplied = true;
                                applyAttackHit(p2, p1, hb2.move, hb2.stepData);
                            }
                        }
                    }
                }

                // 4. Update Active Projectiles (Kai's Aether Ki Orbs)
                for (let i = projectiles.length - 1; i >= 0; i--) {
                    const proj = projectiles[i];
                    const travelStep = Math.hypot(proj.vx, proj.vy) * dt;
                    const travelScale = proj.range !== undefined && travelStep > 0
                        ? Math.max(0, Math.min(1, (proj.range - proj.travelled) / travelStep))
                        : 1;
                    if (proj.travelled !== undefined) proj.travelled += travelStep * travelScale;
                    proj.x += proj.vx * dt * travelScale;
                    if (proj.behavior === "HOVER") {
                      proj.vx *= Math.pow(0.03, dt);
                    }
                    if (proj.behavior === 'BALLISTIC') {
                        proj.vy = Math.min(PHYSICS.maxFallSpeed, proj.vy + proj.gravity * dt);
                    }
                    proj.y += proj.vy * dt * travelScale;
                    proj.life -= dt;

                    if (Math.random() < 0.5) {
                        spawnDust(proj.x + proj.w * 0.5, proj.y + proj.h * 0.5, 1, proj.color);
                    }

                    const owner = fighters[proj.ownerIndex - 1];
                    const target = fighters[proj.ownerIndex === 1 ? 1 : 0];
                    const targetInvuln = target.dodgeTimer > 0 || target.invulnRespawnTimer > 0;

                    if (!targetInvuln && rectsOverlap(proj, target)) {
                        if (target.currentMove && target.currentMove.specialTech === 'PARRY_STANCE') {
                            const defHb = getActiveHitboxData(target);
                            if (defHb && defHb.phase === 'ACTIVE' && !target.parryTriggered) {
                                triggerKaiParryCounter(target, owner);
                                projectiles.splice(i, 1);
                                continue;
                            }
                        }

                        applyAttackHit(owner, target, {
                            name: proj.name || (proj.reversePull ? 'MAGNETIC PULSE ORB' : 'CHRONO SHURIKEN'),
                            tier: 'SPECIAL',
                            dirTag: 'FRONT',
                            specialColor: proj.color,
                            damage: proj.damage,
                            baseKB: proj.baseKB,
                            kbScale: proj.kbScale,
                            angleDeg: proj.angleDeg,
                            hitstunFrames: proj.hitstunFrames,
                            hitstopFrames: proj.hitstopFrames,
                            shake: proj.shake,
                            reversePull: proj.reversePull || false
                        });
                        if (proj.name === 'SUKUNA_FUGA') {
                            stageHazards.push({
                                ownerIndex: proj.ownerIndex,
                                type: 'SUKUNA_FUGA_PILLAR',
                                name: 'DIVINE FLAME: FUGA',
                                x: target.x - 20,
                                y: target.y + target.h - 105,
                                w: target.w + 40,
                                h: 105,
                                delay: 0.06,
                                damage: 5.5,
                                baseKB: 135,
                                kbScale: 1.2,
                                angleDeg: 76,
                                hitstunFrames: 15,
                                hitstopFrames: 5,
                                shake: 7.0,
                                color: '#f97316',
                                life: 0.24,
                                maxLife: 0.24,
                                hitApplied: false
                            });
                        }
                        spawnDust(proj.x + proj.w * 0.5, proj.y + proj.h * 0.5, 16, proj.color);
                        projectiles.splice(i, 1);
                        continue;
                    }

                    if (
                        proj.life <= 0 ||
                        proj.x < BLAST_ZONE.left ||
                        proj.x > BLAST_ZONE.right ||
                        (proj.range !== undefined && proj.travelled >= proj.range)
                    ) {
                        projectiles.splice(i, 1);
                    }
                }

                // 5. Update Stage Hazards (Ignis's Twin Magma Pillars & Counter/Meteor Shockwaves)
                for (let i = stageHazards.length - 1; i >= 0; i--) {
                    const haz = stageHazards[i];
                    if (haz.delay > 0) {
                        haz.delay -= dt;
                        continue;
                    }

                    haz.life -= dt;
                    if (haz.type !== 'DOMAIN_EYES' && Math.random() < 0.45) {
                        spawnDust(haz.x + Math.random() * haz.w, haz.y + haz.h * 0.7, 1, haz.color);
                    }

                    const owner = fighters[haz.ownerIndex - 1];
                    const target = fighters[haz.ownerIndex === 1 ? 1 : 0];
                    const targetInvuln = target.dodgeTimer > 0 || target.invulnRespawnTimer > 0;

                    if (!haz.hitApplied && !targetInvuln && rectsOverlap(haz, target)) {
                        haz.hitApplied = true;
                        applyAttackHit(owner, target, {
                            name: haz.name || (haz.type === 'MAGMA_PILLAR' ? 'MAGMA PILLAR' : 'AETHER SHOCKWAVE'),
                            tier: 'SPECIAL',
                            dirTag: 'UP',
                            specialColor: haz.color,
                            damage: haz.damage,
                            baseKB: haz.baseKB,
                            kbScale: haz.kbScale,
                            angleDeg: haz.angleDeg,
                            hitstunFrames: haz.hitstunFrames,
                            hitstopFrames: haz.hitstopFrames,
                            shake: haz.shake
                        });
                    }

                    if (haz.life <= 0) {
                        stageHazards.splice(i, 1);
                    }
                }
            }

            function updateSimulation(dt) {
                simTimeSec += dt;

                for (const plume of smokePlumes) {
                    plume.x += plume.speedX * dt;
                    plume.y += plume.speedY * dt;
                    if (plume.x - plume.radius > WORLD_W + 120) plume.x = -plume.radius - 100;
                    if (plume.y + plume.radius < -120) plume.y = WORLD_H + plume.radius + 80;
                }
                for (const emb of embers) {
                    emb.y += emb.speedY * dt;
                    emb.phase += emb.swayFreq * dt;
                    if (emb.y < -20) {
                        emb.y = WORLD_H + 15;
                        emb.x = Math.random() * WORLD_W;
                    }
                }

                if (gameState.phase === 'FIGHT') {
                    updateFighter(fighters[0], fighters[1], dt);
                    updateFighter(fighters[1], fighters[0], dt);
                    resolveCombatCollisions(dt);
                }

                for (let i = particles.length - 1; i >= 0; i--) {
                    const pt = particles[i];
                    pt.vy += 420 * dt;
                    pt.x += pt.vx * dt;
                    pt.y += pt.vy * dt;
                    pt.life -= dt;
                    if (pt.life <= 0) particles.splice(i, 1);
                }
                for (let i = afterimages.length - 1; i >= 0; i--) {
                    afterimages[i].life -= dt;
                    if (afterimages[i].life <= 0) afterimages.splice(i, 1);
                }
                for (let i = blastExplosions.length - 1; i >= 0; i--) {
                    blastExplosions[i].life -= dt;
                    if (blastExplosions[i].life <= 0) blastExplosions.splice(i, 1);
                }
                for (let i = techPopups.length - 1; i >= 0; i--) {
                    techPopups[i].y += techPopups[i].vy * dt;
                    techPopups[i].life -= dt;
                    if (techPopups[i].life <= 0) techPopups.splice(i, 1);
                }

                // Dynamic 2-Player Camera Framing
                const p1 = fighters[0];
                const p2 = fighters[1];

                const p1CenterX = p1.x + p1.w * 0.5;
                const p2CenterX = p2.x + p2.w * 0.5;
                const p1BottomY = p1.y + p1.h;
                const p2BottomY = p2.y + p2.h;

                const lowestY = Math.max(p1BottomY, p2BottomY);
                const highestY = Math.min(p1.y, p2.y);
                const isPlayerUnderStage = lowestY > STAGE_DECK_Y;

                const spanX = Math.abs(p1CenterX - p2CenterX) + 520;
                const spanY = (Math.max(lowestY, STAGE_DECK_Y + 80) - Math.min(highestY, STAGE_DECK_Y - 180)) + 340;
                const neededZoom = Math.min(REF_VIEW_W / spanX, REF_VIEW_H / spanY);
                const targetZoom = Math.max(
                    BALANCE_CONFIG.minCameraZoom,
                    Math.min(BALANCE_CONFIG.maxCameraZoom, neededZoom)
                );
                camera.zoom += (targetZoom - camera.zoom) * Math.min(1, dt * BALANCE_CONFIG.cameraLerpSpeed);

                const effectiveScale = viewScale * camera.zoom;
                const visibleW = canvas.width / effectiveScale;
                const visibleH = canvas.height / effectiveScale;

                const midX = (p1CenterX + p2CenterX) * 0.5;
                const focusX = STAGE_CENTER_X + (midX - STAGE_CENTER_X) * 0.65;

                const midY = (p1.y + p1.h * 0.5 + p2.y + p2.h * 0.5) * 0.5;
                const anchorY = STAGE_DECK_Y - 95;
                let focusY = anchorY + (midY - anchorY) * 0.55;

                if (isPlayerUnderStage) {
                    const underDepth = lowestY - STAGE_DECK_Y;
                    focusY += underDepth * BALANCE_CONFIG.underStageTrackWeight * 0.5;
                    const minFocusForLowest = (lowestY + 120) - visibleH * 0.5;
                    focusY = Math.max(focusY, minFocusForLowest);
                }

                const targetCamX = Math.max(0, Math.min(WORLD_W - visibleW, focusX - visibleW * 0.5));
                const targetCamY = Math.max(0, Math.min(WORLD_H - visibleH, focusY - visibleH * 0.5));

                camera.x += (targetCamX - camera.x) * Math.min(1, dt * BALANCE_CONFIG.cameraLerpSpeed);
                camera.y += (targetCamY - camera.y) * Math.min(1, dt * BALANCE_CONFIG.cameraLerpSpeed);

                if (camera.shakeTimer > 0) {
                    camera.shakeTimer = Math.max(0, camera.shakeTimer - dt);
                }
            }

            // ------------------------------------------------------------------------
            // 10. HUD & CHARACTER SELECT UI UPDATES
            // ------------------------------------------------------------------------
            function getDamageColor(dmg) {
                let r = 255, g = 255, b = 255;
                if (dmg < 50) {
                    b = Math.round(255 - 255 * (dmg / 50));
                } else if (dmg < 100) {
                    g = Math.round(255 - 102 * ((dmg - 50) / 50));
                    b = 0;
                } else if (dmg < 150) {
                    g = Math.round(153 - 153 * ((dmg - 100) / 50));
                    b = 0;
                } else if (dmg < 200) {
                    r = Math.round(255 - 64 * ((dmg - 150) / 50));
                    g = 0;
                    b = 0;
                } else {
                    r = 165;
                    g = 0;
                    b = 0;
                }
                return `rgb(${r}, ${g}, ${b})`;
            }

            function getFighterFramePhase(f) {
                if (f.hitstunTimer > 0) return 'STUNNED';
                if (f.dodgeTimer > 0) return 'DODGE';
                if (f.currentMove !== null) {
                    const hb = getActiveHitboxData(f);
                    if (hb) return hb.phase;
                }
                return 'READY';
            }

            function updateMatchHUD() {
                for (let idx = 0; idx < 2; idx++) {
                    const f = fighters[idx];
                    const pNum = idx + 1;

                    document.getElementById(`p${pNum}-char-name`).textContent = f.charData.name;
                    const dmgEl = document.getElementById(`p${pNum}-damage`);
                    dmgEl.textContent = `${f.damagePercent.toFixed(1)}%`;
                    dmgEl.style.color = getDamageColor(f.damagePercent);

                    const phase = getFighterFramePhase(f);
                    const phaseEl = document.getElementById(`p${pNum}-phase`);
                    phaseEl.textContent = phase;
                    phaseEl.className = `phase-pill ${phase}`;

                    document.getElementById(`p${pNum}-ko-stat`).textContent = `KOs: ${f.kos}`;
                    document.getElementById(`p${pNum}-tech-label`).textContent = f.lastCallout;
                    document.getElementById(`p${pNum}-state-label`).textContent = f.state;

                    // Live Combo & Escape-Window Banner
                    const bannerEl = document.getElementById(`p${pNum}-combo-banner`);
                    if (f.comboCount >= 2 && f.comboDisplayTimer > 0) {
                        bannerEl.className = `combo-banner visible ${f.comboIsTrue ? 'true-combo' : 'string-combo'}`;
                        const titleEl = document.getElementById(`p${pNum}-combo-title`);
                        const dmgComboEl = document.getElementById(`p${pNum}-combo-dmg`);
                        const subComboEl = document.getElementById(`p${pNum}-combo-sub`);

                        if (f.comboIsTrue) {
                            titleEl.textContent = `${f.comboCount}-HIT TRUE COMBO`;
                            titleEl.style.color = '#6ee7b7';
                            subComboEl.textContent = `0F ESCAPE WINDOW • CONFIRMED HIT`;
                        } else {
                            titleEl.textContent = `${f.comboCount}-HIT STRING COMBO`;
                            titleEl.style.color = '#7dd3fc';
                            subComboEl.textContent = `${f.comboLastGapFrames}F GAP • JUMP / DODGE / FAST-FALL ESCAPABLE`;
                        }
                        dmgComboEl.textContent = `${f.comboDamage.toFixed(1)}% DMG`;
                    } else {
                        bannerEl.className = 'combo-banner';
                    }

                    // Stocks display
                    const stocksContainer = document.getElementById(`p${pNum}-stocks`);
                    if (gameState.mode === 'STOCK') {
                        let html = '';
                        for (let s = 0; s < 3; s++) {
                            const active = s < f.stocks ? `active p${pNum}` : 'lost';
                            html += `<span class="stock-pip ${active}"></span>`;
                        }
                        stocksContainer.innerHTML = html;
                    } else {
                        stocksContainer.innerHTML = `<span style="font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; color: #94a3b8;">∞</span>`;
                    }

                    // Jump pips
                    const totalJumpsLeft = (f.grounded ? 1 : 0) + f.airJumpsRemaining;
                    const jumpPipsEl = document.getElementById(`p${pNum}-jump-pips`);
                    let pipsHtml = '';
                    for (let j = 0; j < 3; j++) {
                        pipsHtml += `<span class="jump-dot ${j < totalJumpsLeft ? 'ready' : ''}"></span>`;
                    }
                    jumpPipsEl.innerHTML = pipsHtml;

                    // Air Up-Sig pips
                    const upSigEl = document.getElementById(`p${pNum}-upsig-pips`);
                    let upHtml = '';
                    for (let u = 0; u < BALANCE_CONFIG.maxAirUpSpecials; u++) {
                        upHtml += `<span class="upsig-dot ${u < f.airUpSpecialsRemaining ? 'ready' : ''}"></span>`;
                    }
                    upSigEl.innerHTML = upHtml;

                    // Dodge bar
                    const maxCd = f.dodgeWasAerial ? PHYSICS.dodgeAirCooldown : PHYSICS.dodgeGroundCooldown;
                    const readyPct = f.dodgeCooldownTimer <= 0
                        ? 100
                        : Math.max(0, Math.min(100, (1 - f.dodgeCooldownTimer / maxCd) * 100));
                    document.getElementById(`p${pNum}-dodge-fill`).style.width = `${readyPct}%`;
                }
            }

            function refreshSelectUI() {
                for (const cId of CHARACTER_IDS) {
                    document.getElementById(`card-${cId}`).className = 'roster-card';
                }

                if (gameState.p1Choice === gameState.p2Choice) {
                    document.getElementById(`card-${gameState.p1Choice}`).classList.add('selected-both');
                } else {
                    document.getElementById(`card-${gameState.p1Choice}`).classList.add('selected-p1');
                    document.getElementById(`card-${gameState.p2Choice}`).classList.add('selected-p2');
                }

                for (const cId of CHARACTER_IDS) {
    const dispName = CHARACTER_DATA[cId].name;
    const p1Btn = document.getElementById(`p1-pick-${cId}`);
    const p2Btn = document.getElementById(`p2-pick-${cId}`);
    if (gameState.p1Choice === cId) {
        p1Btn.classList.add('active');
        p1Btn.textContent = gameState.p1Locked ? `P1: ${dispName} (Locked)` : `P1: ${dispName} (Click to Lock)`;
    } else {
        p1Btn.classList.remove('active');
        p1Btn.textContent = `Select for P1`;
    }

    if (gameState.p2Choice === cId) {
        p2Btn.classList.add('active');
        p2Btn.textContent = gameState.p2Locked ? `P2: ${dispName} (Locked)` : `P2: ${dispName} (Click to Lock)`;
    } else {
        p2Btn.classList.remove('active');
        p2Btn.textContent = `Select for P2`;
    }
}

document.getElementById('select-p1-status').textContent = CHARACTER_DATA[gameState.p1Choice].name;
document.getElementById('select-p2-status').textContent = CHARACTER_DATA[gameState.p2Choice].name;

                const p1LockPill = document.getElementById('select-p1-lock-pill');
                p1LockPill.textContent = gameState.p1Locked ? 'LOCKED IN' : 'SELECTING';
                p1LockPill.className = `lock-pill ${gameState.p1Locked ? 'locked' : 'browsing'}`;

                const p2LockPill = document.getElementById('select-p2-lock-pill');
                p2LockPill.textContent = gameState.p2Locked ? 'LOCKED IN' : 'SELECTING';
                p2LockPill.className = `lock-pill ${gameState.p2Locked ? 'locked' : 'browsing'}`;

                document.getElementById('mode-stock-btn').classList.toggle('active', gameState.mode === 'STOCK');
                document.getElementById('mode-endless-btn').classList.toggle('active', gameState.mode === 'ENDLESS');
            }

            function toggleHitboxes() {
                gameState.showHitboxes = !gameState.showHitboxes;
                const btn = document.getElementById('toggle-hitbox-btn');
                btn.textContent = `Hitboxes: ${gameState.showHitboxes ? 'ON' : 'OFF'}`;
                btn.classList.toggle('active-toggle', gameState.showHitboxes);
            }

            for (const cId of CHARACTER_IDS) {
                document.getElementById(`p1-pick-${cId}`).addEventListener('click', () => {
                    gameState.p1Choice = cId;
                    gameState.p1Locked = true;
                    refreshSelectUI();
                });
                document.getElementById(`p2-pick-${cId}`).addEventListener('click', () => {
                    gameState.p2Choice = cId;
                    gameState.p2Locked = true;
                    refreshSelectUI();
                });
            }

            document.getElementById('mode-stock-btn').addEventListener('click', () => { gameState.mode = 'STOCK'; refreshSelectUI(); });
            document.getElementById('mode-endless-btn').addEventListener('click', () => { gameState.mode = 'ENDLESS'; refreshSelectUI(); });
            document.getElementById('start-duel-btn').addEventListener('click', () => {
                gameState.p1Locked = true;
                gameState.p2Locked = true;
                startMatch();
            });

            document.getElementById('open-select-btn').addEventListener('click', () => {
                gameState.phase = 'SELECT';
                document.getElementById('victory-overlay').style.display = 'none';
                document.getElementById('char-select-overlay').style.display = 'flex';
                refreshSelectUI();
            });
            document.getElementById('reset-match-btn').addEventListener('click', startMatch);
            document.getElementById('toggle-hitbox-btn').addEventListener('click', toggleHitboxes);
            document.getElementById('rematch-btn').addEventListener('click', startMatch);
            document.getElementById('victory-select-btn').addEventListener('click', () => {
                gameState.phase = 'SELECT';
                document.getElementById('victory-overlay').style.display = 'none';
                document.getElementById('char-select-overlay').style.display = 'flex';
                refreshSelectUI();
            });

            function renderSelectPreviews(timeSec) {
                if (gameState.phase !== 'SELECT') return;
                const idleFrame = Math.floor(timeSec * 6) % 4;
                for (const charId of CHARACTER_IDS) {
                    const pCanvas = document.getElementById(`preview-${charId}`);
                    if (!pCanvas) continue;
                    const pCtx = pCanvas.getContext('2d');
                    pCtx.imageSmoothingEnabled = false;
                    pCtx.clearRect(0, 0, 32, 32);
                    pCtx.drawImage(
                        SPRITE_SHEETS[`${charId}_P1`],
                        idleFrame * FRAME_W, 0, FRAME_W, FRAME_H,
                        0, 0, 32, 32
                    );
                }
            }

            // ------------------------------------------------------------------------
            // 11. WORLD, STAGE, FIGHTER & VISIBLE COLORED HITBOX RENDERING
            // ------------------------------------------------------------------------
            function hexToRgba(hex, alpha) {
                const clean = hex.replace('#', '');
                const num = parseInt(clean, 16);
                const r = (num >> 16) & 255;
                const g = (num >> 8) & 255;
                const b = num & 255;
                return `rgba(${r}, ${g}, ${b}, ${alpha})`;
            }

            function renderWorld(timeSec) {
                ctx.fillStyle = '#1c120c';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                const shakeX = camera.shakeTimer > 0 ? (Math.random() - 0.5) * camera.shakeIntensity * 2 : 0;
                const shakeY = camera.shakeTimer > 0 ? (Math.random() - 0.5) * camera.shakeIntensity * 2 : 0;

                ctx.save();
                const effectiveScale = viewScale * camera.zoom;
                ctx.scale(effectiveScale, effectiveScale);
                ctx.translate(-camera.x + shakeX, -camera.y + shakeY);

                // 1. Warm Sepia & Smoky Amber Sky Gradient
                const skyGrad = ctx.createLinearGradient(0, 0, 0, WORLD_H);
                skyGrad.addColorStop(0, '#efe1c6');
                skyGrad.addColorStop(0.35, '#d8be98');
                skyGrad.addColorStop(0.65, '#a47755');
                skyGrad.addColorStop(0.86, '#6b3822');
                skyGrad.addColorStop(1, '#2b130a');
                ctx.fillStyle = skyGrad;
                ctx.fillRect(0, 0, WORLD_W, WORLD_H);

                // 2. Layered Smoke Plumes
                for (const plume of smokePlumes) {
                    const grad = ctx.createRadialGradient(
                        plume.x, plume.y, plume.radius * 0.12,
                        plume.x, plume.y, plume.radius
                    );
                    grad.addColorStop(0, plume.tone === 0 ? 'rgba(130, 112, 98, 0.30)' : 'rgba(96, 76, 65, 0.34)');
                    grad.addColorStop(1, 'rgba(155, 134, 116, 0)');
                    ctx.fillStyle = grad;
                    ctx.beginPath();
                    ctx.arc(plume.x, plume.y, plume.radius, 0, Math.PI * 2);
                    ctx.fill();
                }

                // 3. Distant & Near Burning City Skylines
                drawSkylineLayer(farSkyline, '#7c533c', '#9c6849', 1560);
                drawSkylineLayer(nearSkyline, '#3a1b10', '#542616', WORLD_H);

                // Dashed Blast-Zone Perimeter
                ctx.save();
                ctx.strokeStyle = 'rgba(251, 146, 60, 0.24)';
                ctx.lineWidth = 2;
                ctx.setLineDash([12, 10]);
                ctx.strokeRect(
                    BLAST_ZONE.left,
                    BLAST_ZONE.top,
                    BLAST_ZONE.right - BLAST_ZONE.left,
                    BLAST_ZONE.bottom - BLAST_ZONE.top
                );
                ctx.restore();

                // 4. Floating Clocktower Main Deck & Pass-Through Stone Ledges
                for (const p of platforms) {
                    if (p.type === 'ledge') drawFloatingStoneLedge(p);
                    else if (p.type === 'clocktower') drawFloatingClocktowerStage(p, timeSec);
                }

                // 5. Runic Fire Braziers
                for (const br of braziers) {
                    drawRunicBrazier(br, timeSec);
                }

                // 6. Ambient Embers
                for (const emb of embers) {
                    const ex = emb.x + Math.sin(emb.phase) * emb.swayAmp;
                    ctx.fillStyle = emb.bright ? 'rgba(254, 215, 102, 0.85)' : 'rgba(249, 115, 22, 0.65)';
                    ctx.fillRect(ex, emb.y, emb.size, emb.size);
                }

                // 7. Afterimage Ghosts
                for (const ai of afterimages) {
                    ctx.save();
                    ctx.imageSmoothingEnabled = false;
                    ctx.globalAlpha = (ai.life / ai.maxLife) * 0.48;
                    ctx.translate(ai.x, ai.y);
                    ctx.scale(ai.facing, 1);
                    ctx.drawImage(
                        ai.sheet,
                        ai.frame * FRAME_W, 0, FRAME_W, FRAME_H,
                        -32, -64, 64, 64
                    );
                    ctx.restore();
                }

                // 8. Dust & Impact Particles
                for (const pt of particles) {
                    ctx.save();
                    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
                    ctx.fillStyle = pt.color;
                    ctx.beginPath();
                    ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }

                // 9. Stage Hazards
                for (const haz of stageHazards) {
                    if (haz.delay > 0) {
                        ctx.save();
                        ctx.strokeStyle = '#fb923c';
                        ctx.lineWidth = 3;
                        ctx.setLineDash([5, 4]);
                        ctx.strokeRect(haz.x, haz.y + haz.h - 10, haz.w, 10);
                        ctx.restore();
                        continue;
                    }

                    ctx.save();
                    const alpha = Math.min(1, (haz.life / haz.maxLife) * 1.4);
                    ctx.globalAlpha = alpha;

                    if (haz.type === 'MAGMA_PILLAR') {
                        const pGrad = ctx.createLinearGradient(0, haz.y + haz.h, 0, haz.y);
                        pGrad.addColorStop(0, '#fef08a');
                        pGrad.addColorStop(0.45, '#fb923c');
                        pGrad.addColorStop(1, '#e11d48');
                        ctx.fillStyle = pGrad;
                        ctx.beginPath();
                        ctx.roundRect(haz.x + 4, haz.y, haz.w - 8, haz.h, [12, 12, 2, 2]);
                        ctx.fill();
                    }

                    if (haz.type === 'SUKUNA_FUGA_PILLAR') {
                        const flameGrad = ctx.createLinearGradient(0, haz.y + haz.h, 0, haz.y);
                        flameGrad.addColorStop(0, '#fef08a');
                        flameGrad.addColorStop(0.35, '#f97316');
                        flameGrad.addColorStop(1, 'rgba(127, 29, 29, 0.12)');
                        ctx.fillStyle = flameGrad;
                        ctx.beginPath();
                        ctx.roundRect(haz.x + 5, haz.y, haz.w - 10, haz.h, [14, 14, 2, 2]);
                        ctx.fill();
                    }

                    if (haz.type === 'SUKUNA_SHRINE_DOMAIN') {
                        const centerX = haz.x + haz.w * 0.5;
                        const centerY = haz.y + haz.h * 0.5;
                        const pulse = 0.96 + Math.sin(simTimeSec * 12) * 0.04;
                        ctx.fillStyle = 'rgba(69, 10, 10, 0.32)';
                        ctx.strokeStyle = '#dc2626';
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.ellipse(centerX, centerY, haz.w * 0.5 * pulse, haz.h * 0.5 * pulse, 0, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();
                        ctx.save();
                        ctx.translate(centerX, haz.y + haz.h - 18);
                        ctx.fillStyle = '#171016';
                        ctx.strokeStyle = '#f87171';
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.moveTo(-29, 0);
                        ctx.lineTo(-24, -45);
                        ctx.lineTo(-34, -61);
                        ctx.lineTo(-15, -52);
                        ctx.lineTo(0, -72);
                        ctx.lineTo(15, -52);
                        ctx.lineTo(34, -61);
                        ctx.lineTo(24, -45);
                        ctx.lineTo(29, 0);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();
                        ctx.fillStyle = '#dc2626';
                        ctx.fillRect(-3, -54, 6, 4);
                        ctx.fillRect(-15, -48, 4, 3);
                        ctx.fillRect(11, -48, 4, 3);
                        ctx.restore();
                    }

                    if (haz.type === 'SUKUNA_SHRINE_CLEAVE') {
                        const fade = haz.life / haz.maxLife;
                        const centerX = haz.x + haz.w * 0.5;
                        const centerY = haz.y + haz.h * 0.5;
                        ctx.save();
                        ctx.translate(centerX, centerY);
                        ctx.rotate((simTimeSec * 7 + centerX * 0.03) % Math.PI);
                        ctx.globalAlpha *= fade;
                        ctx.shadowColor = '#dc2626';
                        ctx.shadowBlur = 12;
                        ctx.strokeStyle = '#dc2626';
                        ctx.lineWidth = 5;
                        ctx.beginPath();
                        ctx.moveTo(-haz.w * 0.5, 0);
                        ctx.lineTo(haz.w * 0.5, 0);
                        ctx.stroke();
                        ctx.strokeStyle = '#fff7ed';
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.moveTo(-haz.w * 0.42, 0);
                        ctx.lineTo(haz.w * 0.42, 0);
                        ctx.stroke();
                        ctx.restore();
                    }

                    if (haz.type === 'SUKUNA_DHARMA_WHEEL') {
                        ctx.save();
                        ctx.translate(haz.x + haz.w * 0.5, haz.y + haz.h * 0.5);
                        ctx.rotate(simTimeSec * 2.8);
                        ctx.strokeStyle = '#facc15';
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.arc(0, 0, haz.w * 0.42, 0, Math.PI * 2);
                        ctx.stroke();
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.arc(0, 0, haz.w * 0.18, 0, Math.PI * 2);
                        ctx.stroke();
                        for (let spoke = 0; spoke < 8; spoke++) {
                            const angle = spoke * Math.PI / 4;
                            ctx.beginPath();
                            ctx.moveTo(Math.cos(angle) * haz.w * 0.18, Math.sin(angle) * haz.h * 0.18);
                            ctx.lineTo(Math.cos(angle) * haz.w * 0.42, Math.sin(angle) * haz.h * 0.42);
                            ctx.stroke();
                        }
                        ctx.fillStyle = '#fff7ed';
                        ctx.beginPath();
                        ctx.arc(0, 0, 3, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.restore();
                    }

                    if (haz.type === 'GOJO_UNLIMITED_VOID') {
                        const progress = 1 - haz.life / haz.maxLife;
                        const radiusScale = 0.72 + progress * 0.28;
                        const centerX = haz.x + haz.w * 0.5;
                        const centerY = haz.y + haz.h * 0.5;
                        ctx.fillStyle = 'rgba(8, 47, 73, 0.48)';
                        ctx.strokeStyle = '#38bdf8';
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.ellipse(centerX, centerY, haz.w * 0.5 * radiusScale, haz.h * 0.5 * radiusScale, 0, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();
                        ctx.strokeStyle = '#c084fc';
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.ellipse(centerX, centerY, haz.w * 0.34 * radiusScale, haz.h * 0.34 * radiusScale, 0, 0, Math.PI * 2);
                        ctx.stroke();
                    }

                    if (haz.type === 'DOMAIN_EYES') {
                        const owner = fighters[haz.ownerIndex - 1];
                        const centerX = owner.x + owner.w * 0.5;
                        const centerY = owner.y + 13 + Math.sin(simTimeSec * 7) * 2;
                        const pulse = 0.82 + Math.sin(simTimeSec * 12) * 0.12;
                        ctx.globalAlpha *= pulse;

                        for (const side of [-1, 1]) {
                            ctx.save();
                            ctx.translate(centerX + side * 36 * 6, centerY);
                            ctx.scale(6, 6);
                            ctx.shadowColor = haz.color;
                            ctx.shadowBlur = 28;
                            ctx.fillStyle = hexToRgba(haz.color, 0.65);
                            ctx.strokeStyle = haz.color;
                            ctx.lineWidth = 2.4;
                            ctx.beginPath();
                            ctx.moveTo(-21, 0);
                            ctx.quadraticCurveTo(0, -15, 21, 0);
                            ctx.quadraticCurveTo(0, 15, -21, 0);
                            ctx.closePath();
                            ctx.fill();
                            ctx.stroke();

                            ctx.shadowBlur = 0;
                            ctx.fillStyle = '#f8fafc';
                            ctx.beginPath();
                            ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = haz.color;
                            ctx.beginPath();
                            ctx.arc(0, 0, 4.4, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = '#0f172a';
                            ctx.beginPath();
                            ctx.ellipse(0, 0, 2, 3.8, 0, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = '#ffffff';
                            ctx.fillRect(-2.8, -3.2, 2, 2);
                            ctx.restore();
                        }
                    }

                    if (
                        gameState.showHitboxes &&
                        haz.type !== 'GOJO_UNLIMITED_VOID' &&
                        haz.type !== 'SUKUNA_SHRINE_DOMAIN' &&
                        haz.type !== 'SUKUNA_DHARMA_WHEEL' &&
                        haz.type !== 'DOMAIN_EYES'
                    ) {
                        ctx.fillStyle = hexToRgba(haz.color, 0.34);
                        ctx.strokeStyle = haz.color;
                        ctx.lineWidth = 2.5;
                        ctx.fillRect(haz.x, haz.y, haz.w, haz.h);
                        ctx.strokeRect(haz.x, haz.y, haz.w, haz.h);
                    }
                    ctx.restore();
                }

                // 10. Projectiles
                for (const proj of projectiles) {
                    ctx.save();
                    const cx = proj.x + proj.w * 0.5;
                    const cy = proj.y + proj.h * 0.5;

                    if (proj.name === 'CANNONBALL') {
                        ctx.fillStyle = '#292018';
                        ctx.strokeStyle = '#fdba74';
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.arc(cx, cy, 13, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();
                        ctx.fillStyle = '#fff7ed';
                        ctx.beginPath();
                        ctx.arc(cx - 4, cy - 4, 3, 0, Math.PI * 2);
                        ctx.fill();
                    } else if (proj.name === 'BLASTER_BOLT') {
                        ctx.translate(cx, cy);
                        ctx.rotate(Math.atan2(proj.vy, proj.vx));
                        ctx.shadowColor = proj.color;
                        ctx.shadowBlur = 12;
                        ctx.fillStyle = proj.color;
                        ctx.beginPath();
                        ctx.ellipse(0, 0, 12, 4, 0, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.shadowBlur = 0;
                        ctx.fillStyle = '#ecfeff';
                        ctx.beginPath();
                        ctx.ellipse(3, 0, 6, 1.5, 0, 0, Math.PI * 2);
                        ctx.fill();
                    } else if (proj.name === 'GOJO_CHANTED_RED') {
                        ctx.translate(cx, cy);
                        ctx.rotate(Math.atan2(proj.vy, proj.vx));
                        ctx.shadowColor = proj.color;
                        ctx.shadowBlur = 18;
                        ctx.strokeStyle = proj.color;
                        ctx.lineWidth = 8;
                        ctx.beginPath();
                        ctx.moveTo(-20, 0);
                        ctx.lineTo(20, 0);
                        ctx.stroke();
                        ctx.strokeStyle = '#fff7ed';
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.moveTo(-14, 0);
                        ctx.lineTo(17, 0);
                        ctx.stroke();
                    } else if (proj.name === 'SUKUNA_DISMANTLE') {
                        ctx.translate(cx, cy);
                        ctx.rotate(Math.atan2(proj.vy, proj.vx));
                        ctx.shadowColor = '#dc2626';
                        ctx.shadowBlur = 12;
                        ctx.strokeStyle = '#dc2626';
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.arc(0, 0, 14, -0.75, 0.75);
                        ctx.stroke();
                        ctx.strokeStyle = '#fff7ed';
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.arc(0, 0, 12, -0.6, 0.6);
                        ctx.stroke();
                    } else if (proj.name === 'SUKUNA_FUGA') {
                        ctx.translate(cx, cy);
                        ctx.rotate(Math.atan2(proj.vy, proj.vx));
                        ctx.shadowColor = '#f97316';
                        ctx.shadowBlur = 16;
                        ctx.fillStyle = '#f97316';
                        ctx.beginPath();
                        ctx.moveTo(-18, -4);
                        ctx.lineTo(8, -4);
                        ctx.lineTo(18, 0);
                        ctx.lineTo(8, 4);
                        ctx.lineTo(-18, 4);
                        ctx.closePath();
                        ctx.fill();
                        ctx.fillStyle = '#fef08a';
                        ctx.fillRect(-12, -1, 21, 2);
                    } else if (proj.name === 'SUKUNA_WORLD_SLASH') {
                        ctx.translate(cx, cy);
                        ctx.rotate(Math.atan2(proj.vy, proj.vx));
                        ctx.shadowColor = '#ef4444';
                        ctx.shadowBlur = 16;
                        ctx.strokeStyle = '#ef4444';
                        ctx.lineWidth = 5;
                        ctx.beginPath();
                        ctx.moveTo(-26, 4);
                        ctx.lineTo(-14, -4);
                        ctx.lineTo(-5, 3);
                        ctx.lineTo(5, -6);
                        ctx.lineTo(14, 2);
                        ctx.lineTo(26, -3);
                        ctx.stroke();
                        ctx.strokeStyle = '#ffffff';
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.moveTo(-24, 4);
                        ctx.lineTo(-13, -3);
                        ctx.lineTo(-5, 4);
                        ctx.lineTo(5, -5);
                        ctx.lineTo(14, 3);
                        ctx.lineTo(24, -2);
                        ctx.stroke();
                    } else {
                        const radius = proj.name === 'GOJO_HOLLOW_PURPLE'
                            ? 24
                            : Math.max(12, Math.min(22, Math.min(proj.w, proj.h) * 0.5));
                        const orbGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, radius);
                        orbGrad.addColorStop(0, '#ffffff');
                        orbGrad.addColorStop(0.5, proj.color);
                        orbGrad.addColorStop(1, hexToRgba(proj.color, 0));
                        ctx.fillStyle = orbGrad;
                        ctx.beginPath();
                        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
                        ctx.fill();
                        if (proj.name === 'GOJO_HOLLOW_PURPLE') {
                            ctx.strokeStyle = '#e9d5ff';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(cx, cy, radius * 0.7, 0, Math.PI * 2);
                            ctx.stroke();
                        }
                    }

                    if (gameState.showHitboxes) {
                        ctx.fillStyle = hexToRgba(proj.color, 0.34);
                        ctx.strokeStyle = proj.color;
                        ctx.lineWidth = 2;
                        ctx.fillRect(proj.x, proj.y, proj.w, proj.h);
                        ctx.strokeRect(proj.x, proj.y, proj.w, proj.h);
                    }
                    ctx.restore();
                }

                // 11. Render Both Fighters
                for (const f of fighters) {
                    drawFighterEntity(f, timeSec);
                }

                // 12. Floating Tech, Combo & Escape Callouts
                for (const pop of techPopups) {
                    ctx.save();
                    ctx.globalAlpha = Math.min(1, (pop.life / pop.maxLife) * 1.4);
                    ctx.font = '800 11px "JetBrains Mono", monospace';
                    ctx.textAlign = 'center';
                    const tw = ctx.measureText(pop.text).width + 12;
                    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
                    ctx.strokeStyle = pop.color;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.roundRect(pop.x - tw * 0.5, pop.y - 11, tw, 16, 4);
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = pop.color;
                    ctx.fillText(pop.text, pop.x, pop.y);
                    ctx.restore();
                }

                // 13. Blast-Zone KO Beams
                for (const be of blastExplosions) {
                    const prog = 1 - be.life / be.maxLife;
                    ctx.save();
                    ctx.translate(be.x, be.y);
                    ctx.rotate(be.angle);
                    ctx.globalAlpha = Math.max(0, 1 - prog);

                    const beamGrad = ctx.createLinearGradient(0, 0, 320, 0);
                    beamGrad.addColorStop(0, '#ffffff');
                    beamGrad.addColorStop(0.35, '#fb923c');
                    beamGrad.addColorStop(1, 'rgba(244, 63, 94, 0)');
                    ctx.fillStyle = beamGrad;
                    ctx.beginPath();
                    ctx.moveTo(0, -45 * (1 - prog * 0.5));
                    ctx.lineTo(320, -10);
                    ctx.lineTo(320, 10);
                    ctx.lineTo(0, 45 * (1 - prog * 0.5));
                    ctx.closePath();
                    ctx.fill();
                    ctx.restore();
                }

                ctx.restore();

                drawOffscreenIndicator(fighters[0]);
                drawOffscreenIndicator(fighters[1]);
            }

            function drawFighterEntity(f, timeSec) {
                const anim = ANIM_DEFS[f.state];
                const globalFrame = anim.frames[f.frameIndex];
                const pCenterX = f.x + f.w * 0.5;
                const pCenterY = f.y + f.h * 0.5;

                if (f.grounded) {
                    ctx.fillStyle = 'rgba(28, 16, 10, 0.45)';
                    ctx.beginPath();
                    ctx.ellipse(pCenterX, f.y + f.h, 16 * f.squashX, 4, 0, 0, Math.PI * 2);
                    ctx.fill();
                }

                // Visual indicator ring when defender exits hitstun and has an active String Escape Window!
                if (
                    f.hitstunTimer <= 0 &&
                    f.stringFromPlayer !== 0 &&
                    f.hitstunExitedAt !== null &&
                    (simTimeSec - f.hitstunExitedAt) / FRAME_SEC <= BALANCE_CONFIG.maxStringGapFrames
                ) {
                    ctx.save();
                    ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
                    ctx.lineWidth = 1.8;
                    ctx.setLineDash([4, 4]);
                    ctx.beginPath();
                    ctx.arc(pCenterX, pCenterY, 28, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.restore();
                }

                if (f.gravityCancelTimer > 0) {
                    ctx.save();
                    ctx.strokeStyle = '#2dd4bf';
                    ctx.fillStyle = 'rgba(45, 212, 191, 0.28)';
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.ellipse(pCenterX, f.y + f.h + 2, 26, 6, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                    ctx.restore();
                }

                if (f.dodgeTimer > 0) {
                    ctx.save();
                    ctx.strokeStyle = f.dodgeType === 'CHASE' ? '#fde047' : '#ffffff';
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.arc(pCenterX, pCenterY, 31 + Math.sin(timeSec * 40) * 3, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.restore();
                }

                ctx.save();
                ctx.imageSmoothingEnabled = false;
                const renderW = 64 * f.squashX;
                const renderH = 64 * f.squashY;
                const bottomY = f.y + f.h + 2;

                ctx.translate(pCenterX, bottomY);
                if (f.hitstunTimer > 0.16 && !f.grounded) {
                    ctx.translate(0, -f.h * 0.5);
                    ctx.rotate(timeSec * 14 * Math.sign(f.vx || 1));
                    ctx.translate(0, f.h * 0.5);
                }
                ctx.scale(f.facing, 1);

                if (f.dodgeTimer > 0 || f.invulnRespawnTimer > 0) {
                    ctx.globalAlpha = 0.65 + Math.sin(timeSec * 55) * 0.25;
                }

                ctx.drawImage(
                    f.spriteSheet,
                    globalFrame * FRAME_W, 0, FRAME_W, FRAME_H,
                    -renderW * 0.5, -renderH, renderW, renderH
                );
                ctx.restore();

                if (gameState.showHitboxes && f.currentMove !== null && !f.currentMove.projectileOnly) {
                    const hbData = getActiveHitboxData(f);
                    if (hbData && hbData.box) {
                        const b = hbData.box;
                        const col = hbData.color;

                        ctx.save();
                        if (hbData.phase === 'STARTUP') {
                            ctx.strokeStyle = hexToRgba(col, 0.78);
                            ctx.fillStyle = hexToRgba(col, 0.08);
                            ctx.lineWidth = 1.8;
                            ctx.setLineDash([5, 4]);
                            ctx.fillRect(b.x, b.y, b.w, b.h);
                            ctx.strokeRect(b.x, b.y, b.w, b.h);

                            ctx.setLineDash([]);
                            ctx.font = '800 9px "JetBrains Mono", monospace';
                            ctx.fillStyle = col;
                            ctx.textAlign = 'center';
                            ctx.fillText('STARTUP', b.x + b.w * 0.5, b.y - 4);
                        } else if (hbData.phase === 'ACTIVE') {
                            const alpha = hbData.isBetweenMultiHits ? 0.16 : 0.36;
                            ctx.fillStyle = hexToRgba(col, alpha);
                            ctx.strokeStyle = col;
                            ctx.lineWidth = 2.6;
                            ctx.beginPath();
                            ctx.roundRect(b.x, b.y, b.w, b.h, 5);
                            ctx.fill();
                            ctx.stroke();

                            ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
                            ctx.lineWidth = 1;
                            ctx.strokeRect(b.x + 2, b.y + 2, Math.max(0, b.w - 4), Math.max(0, b.h - 4));

                            ctx.font = '800 9px "JetBrains Mono", monospace';
                            ctx.fillStyle = '#ffffff';
                            ctx.textAlign = 'center';
                            ctx.fillText('ACTIVE', b.x + b.w * 0.5, b.y - 4);
                        }
                        ctx.restore();
                    }
                }

                const badgeColor = f.playerIndex === 1 ? '#38bdf8' : '#fb7185';
                const dmgColor = getDamageColor(f.damagePercent);
                const tagText = `P${f.playerIndex} ${Math.round(f.damagePercent)}%`;

                ctx.save();
                ctx.font = '800 11px "JetBrains Mono", monospace';
                ctx.textAlign = 'center';
                const pillW = ctx.measureText(tagText).width + 12;
                ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
                ctx.strokeStyle = badgeColor;
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.roundRect(pCenterX - pillW * 0.5, f.y - 24, pillW, 17, 5);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = dmgColor;
                ctx.fillText(tagText, pCenterX, f.y - 11.5);
                ctx.restore();
            }

            function drawOffscreenIndicator(f) {
                const effectiveScale = viewScale * camera.zoom;
                const screenX = (f.x + f.w * 0.5 - camera.x) * effectiveScale;
                const screenY = (f.y + f.h * 0.5 - camera.y) * effectiveScale;

                if (screenX >= 0 && screenX <= canvas.width && screenY >= 0 && screenY <= canvas.height) {
                    return;
                }

                const pad = 42;
                const ix = Math.max(pad, Math.min(canvas.width - pad, screenX));
                const iy = Math.max(pad + 64, Math.min(canvas.height - pad, screenY));
                const ringCol = f.playerIndex === 1 ? '#38bdf8' : '#fb7185';

                ctx.save();
                ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
                ctx.strokeStyle = ringCol;
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.arc(ix, iy, 24, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.font = '800 10px "JetBrains Mono", monospace';
                ctx.fillStyle = ringCol;
                ctx.textAlign = 'center';
                ctx.fillText(`P${f.playerIndex}`, ix, iy - 2);
                ctx.fillStyle = getDamageColor(f.damagePercent);
                ctx.fillText(`${Math.round(f.damagePercent)}%`, ix, iy + 10);
                ctx.restore();
            }

            function drawSkylineLayer(buildings, fillColor, rimColor, baseY) {
                ctx.save();
                for (let i = 0; i < buildings.length; i++) {
                    const b = buildings[i];
                    const topY = baseY - b.h;
                    const cx = b.x + b.w * 0.5;

                    ctx.fillStyle = fillColor;
                    ctx.fillRect(b.x, topY, b.w, b.h);
                    ctx.fillStyle = rimColor;
                    ctx.fillRect(b.x, topY, b.w, 3);

                    ctx.fillStyle = fillColor;
                    if (b.roof === 'spire') {
                        ctx.beginPath();
                        ctx.moveTo(b.x + b.w * 0.2, topY);
                        ctx.lineTo(cx, topY - 48);
                        ctx.lineTo(b.x + b.w * 0.8, topY);
                        ctx.closePath();
                        ctx.fill();
                    } else if (b.roof === 'dome') {
                        ctx.beginPath();
                        ctx.arc(cx, topY, b.w * 0.36, Math.PI, 0);
                        ctx.closePath();
                        ctx.fill();
                    } else if (b.roof === 'pitched') {
                        ctx.beginPath();
                        ctx.moveTo(b.x - 3, topY);
                        ctx.lineTo(cx, topY - 26);
                        ctx.lineTo(b.x + b.w + 3, topY);
                        ctx.closePath();
                        ctx.fill();
                    }
                }
                ctx.restore();
            }

            function drawFloatingStoneLedge(p) {
                ctx.save();
                ctx.fillStyle = '#3b2316';
                ctx.beginPath();
                ctx.moveTo(p.x + 4, p.y + 8);
                ctx.lineTo(p.x + p.w - 4, p.y + 8);
                ctx.lineTo(p.x + p.w - 16, p.y + p.h);
                ctx.lineTo(p.x + 16, p.y + p.h);
                ctx.closePath();
                ctx.fill();

                ctx.fillStyle = '#cfb28e';
                ctx.beginPath();
                ctx.roundRect(p.x, p.y, p.w, 9, [4, 4, 2, 2]);
                ctx.fill();

                ctx.fillStyle = '#f3e5cc';
                ctx.fillRect(p.x + 2, p.y, p.w - 4, 2.5);
                ctx.restore();
            }

            function drawFloatingClocktowerStage(p, timeSec) {
                ctx.save();
                const cx = p.x + p.w * 0.5;
                const topY = p.y;

                const underGlow = ctx.createRadialGradient(
                    cx, topY + p.h - 16, 45,
                    cx, topY + p.h - 16, p.w * 0.62
                );
                underGlow.addColorStop(0, 'rgba(251, 146, 60, 0.5)');
                underGlow.addColorStop(0.55, 'rgba(234, 88, 12, 0.22)');
                underGlow.addColorStop(1, 'rgba(234, 88, 12, 0)');
                ctx.fillStyle = underGlow;
                ctx.fillRect(p.x - 50, topY + 20, p.w + 100, p.h + 80);

                ctx.fillStyle = '#24140d';
                ctx.beginPath();
                ctx.moveTo(p.x, topY + 10);
                ctx.lineTo(p.x + p.w, topY + 10);
                ctx.lineTo(p.x + p.w, topY + p.h - 32);
                ctx.lineTo(cx + 240, topY + p.h - 8);
                ctx.lineTo(cx, topY + p.h + 4);
                ctx.lineTo(cx - 240, topY + p.h - 8);
                ctx.lineTo(p.x, topY + p.h - 32);
                ctx.closePath();
                ctx.fill();

                ctx.strokeStyle = '#f59e0b';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(p.x, topY + p.h - 32);
                ctx.lineTo(cx - 240, topY + p.h - 8);
                ctx.lineTo(cx, topY + p.h + 4);
                ctx.lineTo(cx + 240, topY + p.h - 8);
                ctx.lineTo(p.x + p.w, topY + p.h - 32);
                ctx.stroke();

                for (const offset of [-300, -165, 165, 300]) {
                    const ax = cx + offset;
                    ctx.fillStyle = '#120906';
                    ctx.beginPath();
                    ctx.arc(ax, topY + 96, 34, Math.PI, 0);
                    ctx.lineTo(ax + 34, topY + 156);
                    ctx.lineTo(ax - 34, topY + 156);
                    ctx.closePath();
                    ctx.fill();
                }

                const clockY = topY + 106;
                const clockR = 54;
                ctx.fillStyle = '#3b2416';
                ctx.beginPath();
                ctx.arc(cx, clockY, clockR + 9, 0, Math.PI * 2);
                ctx.fill();

                const dialGrad = ctx.createRadialGradient(cx, clockY, 6, cx, clockY, clockR);
                dialGrad.addColorStop(0, '#fef3c7');
                dialGrad.addColorStop(0.75, '#d6b485');
                dialGrad.addColorStop(1, '#926c44');
                ctx.fillStyle = dialGrad;
                ctx.beginPath();
                ctx.arc(cx, clockY, clockR, 0, Math.PI * 2);
                ctx.fill();

                const minuteAngle = timeSec * 0.35 - Math.PI * 0.5;
                const hourAngle = timeSec * 0.03 - Math.PI * 0.5;
                ctx.strokeStyle = '#1c100a';
                ctx.lineWidth = 4;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(cx, clockY);
                ctx.lineTo(cx + Math.cos(hourAngle) * (clockR * 0.52), clockY + Math.sin(hourAngle) * (clockR * 0.52));
                ctx.stroke();

                ctx.lineWidth = 2.4;
                ctx.beginPath();
                ctx.moveTo(cx, clockY);
                ctx.lineTo(cx + Math.cos(minuteAngle) * (clockR * 0.78), clockY + Math.sin(minuteAngle) * (clockR * 0.78));
                ctx.stroke();

                ctx.fillStyle = '#cfb28e';
                ctx.beginPath();
                ctx.roundRect(p.x - 4, topY, p.w + 8, 13, [5, 5, 2, 2]);
                ctx.fill();
                ctx.fillStyle = '#f5e7ce';
                ctx.fillRect(p.x, topY, p.w, 3.5);
                ctx.restore();
            }

            function drawRunicBrazier(br, timeSec) {
                ctx.save();
                const bx = br.x;
                const by = br.y;

                ctx.fillStyle = '#334155';
                ctx.beginPath();
                ctx.moveTo(bx - 12, by);
                ctx.lineTo(bx + 12, by);
                ctx.lineTo(bx + 7, by - 14);
                ctx.lineTo(bx - 7, by - 14);
                ctx.closePath();
                ctx.fill();

                const flicker = Math.sin(timeSec * 18 + bx) * 3;
                ctx.fillStyle = '#38bdf8';
                ctx.beginPath();
                ctx.moveTo(bx - 11, by - 24);
                ctx.quadraticCurveTo(bx - 12, by - 40, bx + flicker * 0.5, by - 50 - flicker);
                ctx.quadraticCurveTo(bx + 12, by - 40, bx + 11, by - 24);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
            }

            // ------------------------------------------------------------------------
            // 12. MAIN ANIMATION LOOP
            // ------------------------------------------------------------------------
            let lastTimestamp = 0;

            function gameLoop(timestamp) {
                if (!lastTimestamp) lastTimestamp = timestamp;
                const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
                lastTimestamp = timestamp;
                const timeSec = timestamp / 1000;

                updateSimulation(dt);
                renderWorld(timeSec);

                if (gameState.phase === 'SELECT') {
                    renderSelectPreviews(timeSec);
                } else {
                    updateMatchHUD();
                }

                requestAnimationFrame(gameLoop);
            }

            window.addEventListener('load', () => {
                refreshSelectUI();
                updateMatchHUD();
                requestAnimationFrame(gameLoop);
            });

          window.AetherEngine = {
                get fighters() { return fighters; },
                get gameState() { return gameState; },
                get projectiles() { return projectiles; },
                get stageHazards() { return stageHazards; },
                platforms,
                MAIN_STAGE,
                BLAST_ZONE,
                BALANCE_CONFIG,
                FRAME_SEC,
                getActiveHitboxData
            };
}
