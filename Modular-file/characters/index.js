import { BASE_ANIM_DEFS } from '../config.js';
import { CHARACTER as KAI } from './kai.js';
import { CHARACTER as IGNIS } from './ignis.js';
import { CHARACTER as BRASS, ANIMATION_OVERRIDES as BRASS_ANIMATIONS, drawExtraAnimationFrames as drawBrassFrames } from './brass.js';
import { CHARACTER as KITE, ANIMATION_OVERRIDES as KITE_ANIMATIONS, drawExtraAnimationFrames as drawKiteFrames } from './kite.js';
import { CHARACTER as GOJO, ANIMATION_OVERRIDES as GOJO_ANIMATIONS, drawExtraAnimationFrames as drawGojoFrames } from './gojo.js';
import { CHARACTER as SUKUNA, ANIMATION_OVERRIDES as SUKUNA_ANIMATIONS, drawExtraAnimationFrames as drawSukunaFrames } from './sukuna.js';

export const CHARACTER_DATA = { KAI, IGNIS, BRASS, KITE, GOJO, SUKUNA };
export const CHARACTER_IDS = Object.keys(CHARACTER_DATA);
export const ANIM_DEFS = { ...BASE_ANIM_DEFS, ...BRASS_ANIMATIONS, ...KITE_ANIMATIONS, ...GOJO_ANIMATIONS, ...SUKUNA_ANIMATIONS };

export const CHARACTER_ART = {
    KAI: { drawExtraAnimationFrames() {} },
    IGNIS: { drawExtraAnimationFrames() {} },
    BRASS: { drawExtraAnimationFrames: drawBrassFrames },
    KITE: { drawExtraAnimationFrames: drawKiteFrames },
    GOJO: { drawExtraAnimationFrames: drawGojoFrames },
    SUKUNA: { drawExtraAnimationFrames: drawSukunaFrames }
};
