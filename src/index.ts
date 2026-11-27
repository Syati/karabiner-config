import {
    map,
    rule,
    writeToProfile,
    ifApp,
    ifDevice,
    ifKeyboardType
} from 'karabiner.ts'
import apps from "./apps";
import emacsRules from "./emacsRules";
import { symbolMode, f14ToCmdAltCtrlRule, f13ToHyperRule, cmdTab } from "./common";


writeToProfile('personal', [
    //symbolMode,
    f14ToCmdAltCtrlRule,
    f13ToHyperRule,
    //cmdTab,

    rule('[Jetbrains] Basic keys', ifApp(apps.jetbrains)).manipulators([
        map('g', '⌃').to('⎋'),
    ]),

    rule('[Ghostty] Basic keys', ifApp(apps.ghostty)).manipulators([
        map('g', '⌃').to('⎋'),
    ]),


    // Emacs text editor の keyboard-quit はエディタ内でしか効かないため、
    // C-g をそのまま送った後に Escape も送り、モーダル（Quick switcher 等）も閉じられるようにする
    rule('[Obsidian] Basic keys', ifApp(apps.obsidian)).manipulators([
        map('g', '⌃').to('g', '⌃').to('⎋'),
    ]),

    rule('[Figma] Basic keys', ifApp(apps.figma)).manipulators([
        map('t', '⌃').to('/', '⌘'),
    ]),

    rule('[Notion] Basic keys', ifApp(apps.notion)).manipulators([
        map('t', '⌃').to('k', '⌘'),
    ]),

    ...emacsRules
])
