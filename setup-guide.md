# Claude Code Workshop - Setup Guide

Complete these steps **before** the workshop to ensure everything is ready.

**Estimated time**: 10-15 minutes

---

## Prerequisites

- A terminal application (Terminal on macOS, Windows Terminal or PowerShell on Windows)
- Node.js v18 or later installed ([download](https://nodejs.org/))
- A text editor (VS Code recommended, but any will work)
- Git installed

---

## Step 1: Install Claude Code

### macOS

Open Terminal and run:

```bash
npm install -g @anthropic-ai/claude-code
```

If you get a permissions error, use:

```bash
sudo npm install -g @anthropic-ai/claude-code
```

### Windows

Claude Code requires a Linux-like environment on Windows. You have two options:

#### Option A: WSL (Recommended)

1. Open PowerShell as Administrator and install WSL:

```powershell
wsl --install
```

2. Restart your computer when prompted.

3. Open the Ubuntu terminal (search "Ubuntu" in Start menu) and install Node.js:

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

4. Install Claude Code inside WSL:

```bash
npm install -g @anthropic-ai/claude-code
```

#### Option B: Git Bash

If you already have Git for Windows installed:

1. Open Git Bash
2. Run:

```bash
npm install -g @anthropic-ai/claude-code
```

> **Note**: Some features work better in WSL. If you encounter issues with Git Bash, switch to WSL.

---

## Step 2: Authenticate

Claude Code requires authentication to use Claude. There are several options:

### Option A: Claude Pro or Max Subscription (Recommended for workshop)

If you have a Claude Pro ($20/mo) or Max ($100/mo) subscription:

```bash
claude
```

This opens a browser window. Log in with your Anthropic account. Authentication is automatic.

### Option B: Anthropic API Key

If you have an API key:

```bash
export ANTHROPIC_API_KEY=sk-ant-...
claude
```

On Windows (WSL), add to your `~/.bashrc`:

```bash
echo 'export ANTHROPIC_API_KEY=sk-ant-...' >> ~/.bashrc
source ~/.bashrc
```

### Option C: Workshop-Provided Access

Your workshop facilitator may provide temporary access. Follow the instructions given during the session.

### What if I don't have a subscription?

- Claude Pro starts at $20/month and includes Claude Code usage
- You can sign up at [claude.ai](https://claude.ai) and upgrade to Pro
- A free trial may be available -- check the latest at [claude.ai/pricing](https://claude.ai/pricing)
- During the workshop, the facilitator will help anyone who needs access

---

## Step 3: Verify Installation

Run these commands to verify everything works:

```bash
# Check Claude Code is installed
claude --version

# Check Node.js version (must be 18+)
node --version

# Check npm is available
npm --version

# Check git is available
git --version
```

**Expected output**: Each command should print a version number without errors.

### Quick test

Start Claude Code in a temporary directory:

```bash
mkdir /tmp/claude-test && cd /tmp/claude-test
claude
```

Type a simple prompt like: `What is 2 + 2?`

If you get a response, everything is working. Type `/exit` to quit.

---

## Step 4: Download the Workshop Project

During the workshop, you will be given the project files. To prepare in advance:

```bash
mkdir -p ~/claude-workshop
cd ~/claude-workshop
```

The facilitator will provide the starter project at the beginning of the hands-on session.

---

## Step 5: Editor Setup (Optional)

If using VS Code, install the Claude Code extension for an integrated experience:

1. Open VS Code
2. Go to Extensions (Cmd+Shift+X on macOS, Ctrl+Shift+X on Windows)
3. Search for "Claude Code"
4. Install the official Anthropic extension

This is optional -- you can use Claude Code entirely from the terminal.

---

## Troubleshooting

### "command not found: claude"

Your npm global bin directory is not in your PATH.

**macOS/Linux fix**:
```bash
export PATH="$(npm config get prefix)/bin:$PATH"
```

Add this line to your `~/.bashrc` or `~/.zshrc` to make it permanent.

**Windows (WSL) fix**:
```bash
export PATH="$HOME/.npm-global/bin:$PATH"
```

### "EACCES: permission denied"

**macOS/Linux**:
```bash
sudo npm install -g @anthropic-ai/claude-code
```

Or fix npm permissions permanently:
```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

### Authentication fails / browser doesn't open

If the browser doesn't open automatically:

1. Copy the URL shown in the terminal
2. Paste it into your browser manually
3. Complete the login flow

If running inside WSL and the browser won't open:

```bash
# Set your Windows browser as default
export BROWSER="/mnt/c/Program Files/Google/Chrome/Application/chrome.exe"
```

### "Node.js version too old"

Claude Code requires Node.js 18+. Check your version:

```bash
node --version
```

If below v18, update Node.js:
- **macOS**: `brew install node` or download from [nodejs.org](https://nodejs.org/)
- **Windows/WSL**: `curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt-get install -y nodejs`

### WSL-specific issues

If WSL is very slow or unresponsive:
```bash
# Make sure you're working inside the Linux filesystem, not /mnt/c/
cd ~
```

Working on `/mnt/c/` (Windows filesystem from WSL) is significantly slower.

### Still stuck?

- Check the [Claude Code documentation](https://docs.anthropic.com/en/docs/claude-code)
- Ask for help in the workshop Slack/chat channel
- Raise your hand during the workshop -- assistants are available to help

---

## Checklist

Before the workshop, confirm:

- [ ] `claude --version` prints a version number
- [ ] `node --version` shows v18 or higher
- [ ] `git --version` works
- [ ] You have authentication set up (subscription, API key, or workshop access)
- [ ] You have a terminal you are comfortable with
- [ ] You have a text editor ready (VS Code or other)
