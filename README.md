# Hyper terminal setup (Tokyo Night)

One-command setup for a new Apple Silicon Mac.

## Install

1. Copy this `hyper-setup` folder to the new Mac's home folder (AirDrop, USB, iCloud Drive or a private GitHub repo).
2. Open the built-in **Terminal** app and run:

   ```
   bash ~/hyper-setup/install.sh
   ```
3. Open Hyper, wait ~30 seconds for plugins, then quit (Cmd+Q) and reopen.

Existing config files on the new Mac are backed up with a `.bak-<date>` suffix before being replaced.

## What's inside

| File | Goes to | What it does |
|---|---|---|
| `Brewfile` | - | Hyper, JetBrains Mono Nerd Font, starship, eza, zsh plugins, fzf, zoxide, bat, ripgrep, fd, lazygit, tldr, fastfetch, btop |
| `config/hyper.js` | `~/.hyper.js` | Tokyo Night (plus 4 other schemes), opacity, font, padding, cursor, plugins |
| `config/zshrc` | `~/.zshrc` | Aliases, history, fzf/zoxide/bat setup, autosuggestions, highlighting |
| `config/starship.toml` | `~/.config/starship.toml` | Minimal prompt |
| `config/tokyonight_night.tmTheme` | bat themes folder | Tokyo Night colors for `cat`/bat |

## Quick tweaks

In `~/.hyper.js`, near the top:
- `const THEME = 'tokyo';` - also `'dracula'`, `'matrix'`, `'synthwave'`, `'soft'`
- `const OPACITY = 0.90;` - lower is more see-through

## Keeping it up to date

If you change your setup on this Mac, run this to refresh the folder:

```
cp ~/.hyper.js ~/hyper-setup/config/hyper.js
cp ~/.zshrc ~/hyper-setup/config/zshrc
cp ~/.config/starship.toml ~/hyper-setup/config/starship.toml
```
