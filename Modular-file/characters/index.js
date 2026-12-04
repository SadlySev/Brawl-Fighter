import { BASE_ANIM_DEFS } from '../config.js';
import { CHARACTER as KAI } from './kai.js';
import { CHARACTER as IGNIS } from './ignis.js';
import { CHARACTER as BRASS, ANIMATION_OVERRIDES as BRASS_ANIMATIONS, drawExtraAnimationFrames as drawBrassFrames } from './brass.js';
import { CHARACTER as KITE, ANIMATION_OVERRIDES as KITE_ANIMATIONS, drawExtraAnimationFrames as drawKiteFrames } from './kite.js';

export const CHARACTER_DATA = { KAI, IGNIS, BRASS, KITE };
export const CHARACTER_IDS = Object.keys(CHARACTER_DATA);
export const ANIM_DEFS = { ...BASE_ANIM_DEFS, ...BRASS_ANIMATIONS, ...KITE_ANIMATIONS };

export const CHARACTER_ART = {
    KAI: { drawExtraAnimationFrames() {} },
    IGNIS: { drawExtraAnimationFrames() {} },
    BRASS: { drawExtraAnimationFrames: drawBrassFrames },
    KITE: { drawExtraAnimationFrames: drawKiteFrames }
};
