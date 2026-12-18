# Hyper terminal setup (Catppuccin Mocha)

One-command setup for a new Apple Silicon Mac. Eye-friendly colors with a coder look: no pure black or white, near-solid background, steady cursor.

## Install

In the built-in **Terminal** app on the new Mac:

1. Install Homebrew (asks for your Mac password; also installs git):
   ```
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   eval "$(/opt/homebrew/bin/brew shellenv)"
   ```
2. Download this repo:
   ```
   git clone https://github.com/devsaptarshi/hyper-setup.git ~/hyper-setup
   ```
3. Run the installer:
   ```
   bash ~/hyper-setup/install.sh
   ```
4. Open Hyper, wait ~30 seconds for plugins, then quit (Cmd+Q) and reopen.

No GitHub? Copy the `hyper-setup` folder over by AirDrop or USB and start at step 3.

Existing config files on the new Mac are backed up with a `.bak-<date>` suffix before being replaced.

## What's inside

| File | Goes to | What it does |
|---|---|---|
| `Brewfile` | - | Hyper, JetBrains Mono Nerd Font, starship, eza, zsh plugins, fzf, zoxide, bat, ripgrep, fd, lazygit, tldr, fastfetch, btop |
| `config/hyper.js` | `~/.hyper.js` | 13 color schemes (Catppuccin active), opacity, font, padding, cursor, plugins |
| `config/zshrc` | `~/.zshrc` | Aliases, history, fzf/zoxide/bat setup, autosuggestions, highlighting |
| `config/starship.toml` | `~/.config/starship.toml` | Minimal prompt; colors follow the active scheme |
| `config/tokyonight_night.tmTheme` | bat themes folder | Optional Tokyo Night theme for bat (bat follows the active scheme by default) |

## Quick tweaks

In `~/.hyper.js`, near the top:
- `const THEME = 'catppuccin';` - coder + eye-friendly: `'storm'`, `'rosepine'`, `'github'`, `'hacker'`; warm: `'everforest'`, `'gruvbox'`, `'kanagawa'`; bold: `'tokyo'`, `'dracula'`, `'matrix'`, `'synthwave'`, `'soft'`
- `const OPACITY = 0.96;` - lower is more see-through

## Keeping it up to date

If you change your setup on this Mac, run this to refresh the repo:

```
cp ~/.hyper.js ~/hyper-setup/config/hyper.js
cp ~/.zshrc ~/hyper-setup/config/zshrc
cp ~/.config/starship.toml ~/hyper-setup/config/starship.toml
cd ~/hyper-setup && git add -A && git commit -m "Update setup" && git push
```
