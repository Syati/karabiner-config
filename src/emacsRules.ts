import {
    map,
    rule,
    ifVar, toSetVar, ifApp,
} from 'karabiner.ts'
import apps from "./apps";


// Unset variables default to 0 in Karabiner. `defaultEnabled` swaps which stored
// value (0 or 1) means "enabled", so `isEnable` can be true without any prior toggle.
const createMode = (key: string, defaultEnabled = false) => {
    const enabledValue = defaultEnabled ? 0 : 1
    const disabledValue = defaultEnabled ? 1 : 0
    return {
        enable: toSetVar(key, enabledValue),
        disable: toSetVar(key, disabledValue),
        //conditions
        isEnable: ifVar(key, enabledValue),
        isDisable: ifVar(key, disabledValue),
    }
}

const ctrlXMode = createMode('ctrl+x')
const searchMode = createMode('ctrl+s')
const markMode = createMode('ctrl+space')
const emacsMode = createMode('hyper+e', true)

const disableAllMode = [searchMode.disable, markMode.disable, ctrlXMode.disable]

const unlessApps = ifApp([
    apps.emacs,
    apps.jetbrains,
    apps.air,
    apps.terminal,
    apps.ghostty,
    apps.vscode,
    apps.vnc,
    apps.jumpdesktop,
    apps.obsidian, // Obsidian 側は Emacs text editor / Sequence Hotkeys プラグインで処理する
]).unless()


// The keybindings are customized based on the following Emacs keybindings
// https://www.gnu.org/software/emacs/refcards/pdf/refcard.pdf
const emacsRules = [
    rule('[Emacs] Toggle').manipulators([
        map('e', 'Hyper').to(emacsMode.disable).condition(emacsMode.isEnable),
        map('e', 'Hyper').to(emacsMode.enable).condition(emacsMode.isDisable),
    ]),

    rule('[Emacs] For all app', emacsMode.isEnable).manipulators([
        map('c', '⌃').to('q', '⌘').condition(ctrlXMode.isEnable),
    ]),

    rule('[Emacs] Ctrl-x + keys', unlessApps, emacsMode.isEnable).manipulators([
        map('f', '⌃').to('o', '⌘').condition(ctrlXMode.isEnable),
        map('s', '⌃').to('s', '⌘').condition(ctrlXMode.isEnable),
        map('k', '⌃').to('w', '⌘').condition(ctrlXMode.isEnable),
        map('k', '⌃').to('w', '⌘').condition(ctrlXMode.isEnable),

        map('←',null,'⌃').to('tab', ['⇧', '⌃']).condition(ctrlXMode.isEnable),  // backward tab
        map('→',null,'⌃').to('tab', ['⌃']).condition(ctrlXMode.isEnable),       // forward tab
        map('[').to('[', '⌘').condition(ctrlXMode.isEnable),                    // backward page
        map(']').to(']', '⌘').condition(ctrlXMode.isEnable),                    // forward page

        map('x', '⌃').to(ctrlXMode.enable).toDelayedAction(ctrlXMode.disable, ctrlXMode.disable)
    ]),

    rule('[Emacs] Search keys', unlessApps, emacsMode.isEnable).manipulators([
        map('s', '⌃').to('g', '⌘').condition(searchMode.isEnable),
        map('r', '⌃').to('g', ['⇧', '⌘']).condition(searchMode.isEnable),

        map('s', '⌃').to('f', '⌘').to(searchMode.enable).condition(ctrlXMode.isDisable)
    ]),

    rule('[Emacs] Basic keys', unlessApps, emacsMode.isEnable).manipulators([
        map('g', '⌃').to(disableAllMode).to('⎋'),
        map('[', '⌃').to(disableAllMode).to('⎋'),
        map('d', '⌃').to('delete_forward'),
        map('h', '⌃').to('delete_or_backspace'),
        map('w', '⌃').to(markMode.disable).to('x', '⌘'),
        map('w', '⌥').to(markMode.disable).to('c', '⌘'),
        map('y', '⌃').to(markMode.disable).to('v', '⌘'),
        map('/', '⌃').to('z', '⌘'),
        map('k', '⌃').to('→', ['⌘', '⇧']).to('x', '⌘'),

        map('spacebar', '⌃').to(markMode.enable).condition(markMode.isDisable),
        map('spacebar', '⌃').to(markMode.disable).condition(markMode.isEnable),
    ]),

    rule('[Emacs] Move cursors', unlessApps, emacsMode.isEnable).manipulators([
        map('p', '⌃').to('↑', '⇧').condition(markMode.isEnable),
        map('p', '⌃').to('↑'),
        map('n', '⌃').to('↓', '⇧').condition(markMode.isEnable),
        map('n', '⌃').to('↓'),
        map('b', '⌃').to('←', '⇧').condition(markMode.isEnable),
        map('b', '⌃').to('←'),
        map('b', '⌥').to('←', '⌥'),
        map('f', '⌃').to('→', '⇧').condition(markMode.isEnable),
        map('f', '⌃').to('→'),
        map('f', '⌥').to('→', '⌥'),
        map(',', ['⌥', '⇧']).to('↑', '⌘'), // beginning of page
        map('.', ['⌥', '⇧']).to('↓', '⌘'), // end of page
        map('a', '⌃', '⇧').to('←', ['⇧', '⌘']).condition(markMode.isEnable),
        map('a', '⌃', '⇧').to('←', '⌘'),

        map('e', '⌃', '⇧').to('→', ['⇧', '⌘']).condition(markMode.isEnable),
        map('e', '⌃', '⇧').to('→', '⌘'),
        map('v', '⌃', '⇧').to('page_down'),
        map('v', '⌥', '⇧').to('page_up'),
    ]),
]

export default emacsRules
