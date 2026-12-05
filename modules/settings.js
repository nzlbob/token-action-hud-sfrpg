import { CORE_MODULE, MODULE } from './constants.js'

const CORE_DEFAULT_LEFT_POSITION = 250
const HUD_POSITION_FLAG = 'position'

async function applyHudLeftPosition (left, force = false) {
    const hud = game.tokenActionHud
    if (!hud) return

    const position = game.user.getFlag(CORE_MODULE.ID, HUD_POSITION_FLAG)
    if (position?.left === left) return

    const usesCoreDefault = position?.left == null || position.left === CORE_DEFAULT_LEFT_POSITION
    if (!force && !usesCoreDefault) return

    await game.user.setFlag(CORE_MODULE.ID, HUD_POSITION_FLAG, {
        ...position,
        left
    })
    if (!hud.element) return
    hud.setPosition()
}

Hooks.on('tokenActionHudCoreHudUpdated', () => {
    const left = game.settings.get(MODULE.ID, 'hudLeftPosition')
    applyHudLeftPosition(left)
})

export function register (updateFunc) {
    game.settings.register(MODULE.ID, 'hudLeftPosition', {
        name: game.i18n.localize(
            'tokenActionHud.sfrpg.settings.hudLeftPosition.name'
        ),
        hint: game.i18n.localize(
            'tokenActionHud.sfrpg.settings.hudLeftPosition.hint'
        ),
        scope: 'client',
        config: true,
        type: Number,
        default: CORE_DEFAULT_LEFT_POSITION,
        onChange: (value) => {
            applyHudLeftPosition(value, true)
        }
    })

    game.settings.register(MODULE.ID, 'calculateAttackPenalty', {
        name: game.i18n.localize(
            'tokenActionHud.pf2e.settings.calculateAttackPenalty.name'
        ),
        hint: game.i18n.localize(
            'tokenActionHud.pf2e.settings.calculateAttackPenalty.hint'
        ),
        scope: 'client',
        config: true,
        type: Boolean,
        default: true,
        onChange: (value) => {
            updateFunc(value)
        }
    })

    game.settings.register(MODULE.ID, 'colorSkills', {
        name: game.i18n.localize(
            'tokenActionHud.pf2e.settings.colorSkills.name'
        ),
        hint: game.i18n.localize(
            'tokenActionHud.pf2e.settings.colorSkills.hint'
        ),
        scope: 'client',
        config: true,
        type: Boolean,
        default: true,
        onChange: (value) => {
            updateFunc(value)
        }
    })
}
