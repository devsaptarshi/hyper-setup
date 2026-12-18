#!/bin/bash
# Sets up Hyper + Tokyo Night terminal on a new Apple Silicon Mac.
# Usage:  bash ~/hyper-setup/install.sh
set -e

DIR="$(cd "$(dirname "$0")" && pwd)"
STAMP="$(date +%Y%m%d-%H%M%S)"

say() { printf "\n\033[1;34m==> %s\033[0m\n" "$1"; }

# 1. Must be a native Apple Silicon shell (not Rosetta)
if [ "$(uname -m)" != "arm64" ]; then
  echo "This shell is running as $(uname -m)."
  echo "Run this from the built-in Terminal app on an Apple Silicon Mac (not under Rosetta)."
  exit 1
fi

# 2. Homebrew
if ! command -v brew >/dev/null && [ ! -x /opt/homebrew/bin/brew ]; then
  say "Installing Homebrew (asks for your Mac password)"
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
fi
eval "$(/opt/homebrew/bin/brew shellenv)"
if ! grep -qs 'brew shellenv' ~/.zprofile; then
  echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
fi

# 3. Apps, font and tools
say "Installing Hyper, the Nerd Font and CLI tools"
brew bundle --file="$DIR/Brewfile"

# 4. Config files (existing ones are backed up first)
backup() { [ -e "$1" ] && cp "$1" "$1.bak-$STAMP" && echo "  backed up $1 -> $1.bak-$STAMP"; return 0; }

say "Copying config files"
backup ~/.hyper.js;               cp "$DIR/config/hyper.js" ~/.hyper.js
backup ~/.zshrc;                  cp "$DIR/config/zshrc" ~/.zshrc
mkdir -p ~/.config
backup ~/.config/starship.toml;   cp "$DIR/config/starship.toml" ~/.config/starship.toml

# 5. bat Tokyo Night theme
BAT_THEMES="$(bat --config-dir)/themes"
mkdir -p "$BAT_THEMES"
cp "$DIR/config/tokyonight_night.tmTheme" "$BAT_THEMES/"
bat cache --build >/dev/null

say "Done!"
cat <<'EOF'
Next:
  1. Open Hyper from Applications. On first launch it downloads its plugins
     (verminal, hyper-tabs-enhanced, hyperpower); give it ~30 seconds.
  2. Quit Hyper with Cmd+Q and open it again so the theme, blur and font load.
  3. Check: run `uname -m` in Hyper. It should print arm64.
EOF
