"use strict";
// Future versions of Hyper may add additional config options,
// which will not automatically be merged into this file.
// See https://hyper.is#cfg for all currently supported options.

// ---- Color schemes: change THEME and save; Hyper updates instantly ----
// Coder + eye-friendly: 'catppuccin', 'storm', 'rosepine', 'github', 'hacker'
// Warm/soft: 'everforest', 'gruvbox', 'kanagawa'   Bold: 'tokyo', 'dracula', 'matrix', 'synthwave', 'soft'
const THEME = 'catppuccin';
const OPACITY = 0.96; // lower = more see-through, higher = more solid

const rgba = (hex, a) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};
const scheme = (bg, fg, cursor, black, red, green, yellow, blue, magenta, cyan, white,
                lBlack, lRed, lGreen, lYellow, lBlue, lMagenta, lCyan, lWhite) => ({
    backgroundColor: rgba(bg, OPACITY),
    foregroundColor: fg,
    cursorColor: cursor,
    colors: {
        black, red, green, yellow, blue, magenta, cyan, white,
        lightBlack: lBlack, lightRed: lRed, lightGreen: lGreen, lightYellow: lYellow,
        lightBlue: lBlue, lightMagenta: lMagenta, lightCyan: lCyan, lightWhite: lWhite,
    },
});
const SCHEMES = {
    tokyo: scheme('#1A1B26', '#C0CAF5', '#BB9AF7',
        '#15161E', '#F7768E', '#9ECE6A', '#E0AF68', '#7AA2F7', '#BB9AF7', '#7DCFFF', '#A9B1D6',
        '#565F89', '#FF99AA', '#B9F27C', '#FFCB85', '#9DBBFF', '#D4B8FF', '#A4DEFF', '#C0CAF5'),
    dracula: scheme('#282A36', '#F8F8F2', '#FF79C6',
        '#21222C', '#FF5555', '#50FA7B', '#F1FA8C', '#BD93F9', '#FF79C6', '#8BE9FD', '#F8F8F2',
        '#6272A4', '#FF6E6E', '#69FF94', '#FFFFA5', '#D6ACFF', '#FF92DF', '#A4FFFF', '#FFFFFF'),
    matrix: scheme('#0A0F0A', '#B8F5C0', '#39FF14',
        '#0A0F0A', '#FF5F56', '#39D353', '#D7E34A', '#3FB8AF', '#8BE9A0', '#4EE6B0', '#B8F5C0',
        '#4F7A55', '#FF8A80', '#7CFC8A', '#EEFF7A', '#6EE7DF', '#B6F5C4', '#8AFFD6', '#E6FFE9'),
    synthwave: scheme('#1A1028', '#F2E6FF', '#FF2E97',
        '#140B1F', '#FE4450', '#72F1B8', '#FEDE5D', '#36C5F0', '#FF2E97', '#03EDF9', '#E0D0F5',
        '#7A6A9A', '#FF7A85', '#A0FFD5', '#FFF08A', '#7FDBFF', '#FF7AC2', '#7DF9FF', '#FFFFFF'),
    soft: scheme('#0C0C0E', '#EAEAEA', 'rgba(248,28,229,0.8)',
        '#1C1C1E', '#E5534B', '#57C26A', '#E0B341', '#5B9CF0', '#E05A8A', '#5CC4E0', '#D0D0D0',
        '#8A8A8A', '#FF7B72', '#7EE787', '#F2CC60', '#79C0FF', '#FF8FB8', '#8DDDF5', '#FFFFFF'),

    // ---- Eye-friendly: warm, muted, no pure black or pure white ----
    // Everforest Dark (sainnhe/everforest): soft green-grey, designed to protect eyes
    everforest: scheme('#2D353B', '#D3C6AA', '#A7C080',
        '#475258', '#E67E80', '#A7C080', '#DBBC7F', '#7FBBB3', '#D699B6', '#83C092', '#D3C6AA',
        '#859289', '#E67E80', '#A7C080', '#DBBC7F', '#7FBBB3', '#D699B6', '#83C092', '#D3C6AA'),
    // Gruvbox Dark (morhetz/gruvbox): warm retro browns, a bit more contrast
    gruvbox: scheme('#282828', '#EBDBB2', '#FE8019',
        '#3C3836', '#CC241D', '#98971A', '#D79921', '#458588', '#B16286', '#689D6A', '#A89984',
        '#928374', '#FB4934', '#B8BB26', '#FABD2F', '#83A598', '#D3869B', '#8EC07C', '#EBDBB2'),
    // Kanagawa Wave (rebelot/kanagawa.nvim): deep ink-blue with muted, painterly colors
    kanagawa: scheme('#1F1F28', '#DCD7BA', '#C8C093',
        '#16161D', '#C34043', '#76946A', '#C0A36E', '#7E9CD8', '#957FB8', '#6A9589', '#C8C093',
        '#727169', '#E82424', '#98BB6C', '#E6C384', '#7FB4CA', '#938AA9', '#7AA89F', '#DCD7BA'),

    // ---- Coder look + easy on the eyes ----
    // Catppuccin Mocha (catppuccin/catppuccin): soothing pastels, hugely popular with devs
    catppuccin: scheme('#1E1E2E', '#CDD6F4', '#F5E0DC',
        '#45475A', '#F38BA8', '#A6E3A1', '#F9E2AF', '#89B4FA', '#F5C2E7', '#94E2D5', '#BAC2DE',
        '#585B70', '#F38BA8', '#A6E3A1', '#F9E2AF', '#89B4FA', '#F5C2E7', '#94E2D5', '#A6ADC8'),
    // Tokyo Night Storm (folke/tokyonight.nvim): the Tokyo look, lighter navy, lower contrast
    storm: scheme('#24283B', '#C0CAF5', '#7AA2F7',
        '#1D202F', '#F7768E', '#9ECE6A', '#E0AF68', '#7AA2F7', '#BB9AF7', '#7DCFFF', '#A9B1D6',
        '#414868', '#F7768E', '#9ECE6A', '#E0AF68', '#7AA2F7', '#BB9AF7', '#7DCFFF', '#C0CAF5'),
    // Rose Pine (rose-pine/rose-pine-theme): dark purple-black, muted rose and gold
    rosepine: scheme('#191724', '#E0DEF4', '#EBBCBA',
        '#26233A', '#EB6F92', '#31748F', '#F6C177', '#9CCFD8', '#C4A7E7', '#EBBCBA', '#E0DEF4',
        '#6E6A86', '#EB6F92', '#31748F', '#F6C177', '#9CCFD8', '#C4A7E7', '#EBBCBA', '#E0DEF4'),
    // GitHub Dark Dimmed (primer/github-vscode-theme): GitHub's own low-glare dark grey
    github: scheme('#22272E', '#ADBAC7', '#539BF5',
        '#545D68', '#F47067', '#57AB5A', '#C69026', '#539BF5', '#B083F0', '#39C5CF', '#909DAB',
        '#636E7B', '#FF938A', '#6BC46D', '#DAAA3F', '#6CB6FF', '#DCBDFB', '#56D4DD', '#CDD9E5'),
    // Soft Hacker: the green terminal vibe, but muted green on dark green-grey (not neon)
    hacker: scheme('#121A16', '#9FE0B0', '#5FD38D',
        '#1C2621', '#E07A7A', '#6FCF97', '#D9C27A', '#6FB3B8', '#9FCBA8', '#7FD4C1', '#B8E6C4',
        '#4E6B5A', '#F09A9A', '#8FE0AE', '#E8D38F', '#8FCBD0', '#B9DEC2', '#9FE6D6', '#D6F5DE'),
};

module.exports = {
    config: {
        // Verminal theme overrides (Verminal ignores the top-level colors below)
        verminal: Object.assign({
            fontFamily: '"JetBrainsMono Nerd Font Mono", Menlo, monospace',
            fontSize: 13,
            minimal: true,
        }, SCHEMES[THEME]),
        // choose either `'stable'` for receiving highly polished,
        // or `'canary'` for less polished but more frequent updates
        updateChannel: 'stable',
        // default font size in pixels for all tabs
        fontSize: 12,
        // font family with optional fallbacks
        fontFamily: 'Menlo, "DejaVu Sans Mono", Consolas, "Lucida Console", monospace',
        // default font weight: 'normal' or 'bold'
        fontWeight: 'normal',
        // font weight for bold characters: 'normal' or 'bold'
        fontWeightBold: 'bold',
        // line height as a relative unit
        lineHeight: 1.2,
        // letter spacing as a relative unit
        letterSpacing: 0,
        // terminal cursor background color and opacity (hex, rgb, hsl, hsv, hwb or cmyk)
        cursorColor: 'rgba(248,28,229,0.8)',
        // terminal text color under BLOCK cursor
        cursorAccentColor: '#000',
        // `'BEAM'` for |, `'UNDERLINE'` for _, `'BLOCK'` for █
        cursorShape: 'BEAM',
        // set to `true` (without backticks and without quotes) for blinking cursor
        cursorBlink: false,
        // color of the text
        foregroundColor: '#fff',
        // terminal background color
        // opacity is only supported on macOS
        backgroundColor: '#000',
        // terminal selection color
        selectionColor: 'rgba(248,28,229,0.3)',
        // border color (window, tabs)
        borderColor: '#333',
        // custom CSS to embed in the main window
        css: '',
        // custom CSS to embed in the terminal window
        termCSS: '',
        // set custom startup directory (must be an absolute path)
        workingDirectory: '',
        // if you're using a Linux setup which show native menus, set to false
        // default: `true` on Linux, `true` on Windows, ignored on macOS
        showHamburgerMenu: '',
        // set to `false` (without backticks and without quotes) if you want to hide the minimize, maximize and close buttons
        // additionally, set to `'left'` if you want them on the left, like in Ubuntu
        // default: `true` (without backticks and without quotes) on Windows and Linux, ignored on macOS
        showWindowControls: '',
        // custom padding (CSS format, i.e.: `top right bottom left`)
        padding: '18px 20px',
        // the full list. if you're going to provide the full color palette,
        // including the 6 x 6 color cubes and the grayscale map, just provide
        // an array here instead of a color map object
        colors: {
            black: '#000000',
            red: '#C51E14',
            green: '#1DC121',
            yellow: '#C7C329',
            blue: '#0A2FC4',
            magenta: '#C839C5',
            cyan: '#20C5C6',
            white: '#C7C7C7',
            lightBlack: '#686868',
            lightRed: '#FD6F6B',
            lightGreen: '#67F86F',
            lightYellow: '#FFFA72',
            lightBlue: '#6A76FB',
            lightMagenta: '#FD7CFC',
            lightCyan: '#68FDFE',
            lightWhite: '#FFFFFF',
            limeGreen: '#32CD32',
            lightCoral: '#F08080',
        },
        // the shell to run when spawning a new session (i.e. /usr/local/bin/fish)
        // if left empty, your system's login shell will be used by default
        //
        // Windows
        // - Make sure to use a full path if the binary name doesn't work
        // - Remove `--login` in shellArgs
        //
        // Windows Subsystem for Linux (WSL) - previously Bash on Windows
        // - Example: `C:\\Windows\\System32\\wsl.exe`
        //
        // Git-bash on Windows
        // - Example: `C:\\Program Files\\Git\\bin\\bash.exe`
        //
        // PowerShell on Windows
        // - Example: `C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe`
        //
        // Cygwin
        // - Example: `C:\\cygwin64\\bin\\bash.exe`
        shell: '',
        // for setting shell arguments (i.e. for using interactive shellArgs: `['-i']`)
        // by default `['--login']` will be used
        shellArgs: ['--login'],
        // for environment variables
        env: {},
        // Supported Options:
        //  1. 'SOUND' -> Enables the bell as a sound
        //  2. false: turns off the bell
        bell: 'SOUND',
        // An absolute file path to a sound file on the machine.
        // bellSoundURL: '/path/to/sound/file',
        // if `true` (without backticks and without quotes), selected text will automatically be copied to the clipboard
        copyOnSelect: false,
        // if `true` (without backticks and without quotes), hyper will be set as the default protocol client for SSH
        defaultSSHApp: true,
        // if `true` (without backticks and without quotes), on right click selected text will be copied or pasted if no
        // selection is present (`true` by default on Windows and disables the context menu feature)
        quickEdit: false,
        // choose either `'vertical'`, if you want the column mode when Option key is hold during selection (Default)
        // or `'force'`, if you want to force selection regardless of whether the terminal is in mouse events mode
        // (inside tmux or vim with mouse mode enabled for example).
        macOptionSelectionMode: 'vertical',
        // Whether to use the WebGL renderer. Set it to false to use canvas-based
        // rendering (slower, but supports transparent backgrounds)
        webGLRenderer: true,
        // keypress required for weblink activation: [ctrl|alt|meta|shift]
        // todo: does not pick up config changes automatically, need to restart terminal :/
        webLinksActivationKey: '',
        // if `false` (without backticks and without quotes), Hyper will use ligatures provided by some fonts
        disableLigatures: true,
        // set to true to disable auto updates
        disableAutoUpdates: false,
        // set to true to enable screen reading apps (like NVDA) to read the contents of the terminal
        screenReaderMode: false,
        // set to true to preserve working directory when creating splits or tabs
        preserveCWD: true,
        // for advanced config flags please refer to https://hyper.is/#cfg
    },
    // a list of plugins to fetch and install from npm
    // format: [@org/]project[#version]
    // examples:
    //   `hyperpower`
    //   `@company/project`
    //   `project#1.0.1`
    plugins: ["verminal", "hyper-tabs-enhanced"],
    // in development, you can create a directory under
    // `~/.hyper_plugins/local/` and include it here
    // to load it and avoid it being `npm install`ed
    localPlugins: [],
    keymaps: {
    // Example
    // 'window:devtools': 'cmd+alt+o',
    },
};
//# sourceMappingURL=config-default.js.map