# Hyper terminal setup (Tokyo Night)

One-command setup for a new Apple Silicon Mac.

## Install

In the built-in **Terminal** app on the new Mac:

1. Install Homebrew (asks for your Mac password; also installs git):
   ```
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   eval "$(/opt/homebrew/bin/brew shellenv)"
   ```
2. Sign in to GitHub and download this repo (it's private):
   ```
   brew install gh
   gh auth login --web --git-protocol https
   gh repo clone devsaptarshi/hyper-setup ~/hyper-setup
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
| `config/hyper.js` | `~/.hyper.js` | Tokyo Night (plus 4 other schemes), opacity, font, padding, cursor, plugins |
| `config/zshrc` | `~/.zshrc` | Aliases, history, fzf/zoxide/bat setup, autosuggestions, highlighting |
| `config/starship.toml` | `~/.config/starship.toml` | Minimal prompt |
| `config/tokyonight_night.tmTheme` | bat themes folder | Tokyo Night colors for `cat`/bat |

## Quick tweaks

In `~/.hyper.js`, near the top:
- `const THEME = 'tokyo';` - also `'dracula'`, `'matrix'`, `'synthwave'`, `'soft'`
- `const OPACITY = 0.90;` - lower is more see-through

## Keeping it up to date

If you change your setup on this Mac, run this to refresh the repo:

```
cp ~/.hyper.js ~/hyper-setup/config/hyper.js
cp ~/.zshrc ~/hyper-setup/config/zshrc
cp ~/.config/starship.toml ~/hyper-setup/config/starship.toml
cd ~/hyper-setup && git add -A && git commit -m "Update setup" && git push
```
