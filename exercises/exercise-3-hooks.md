# Exercise 3: Hooks Setup [Intermediate]

**Time**: 10 minutes

## Objective

Configure Claude Code hooks to automatically run actions when Claude performs certain operations -- like auto-formatting code after edits or blocking dangerous commands.

---

## Background

Hooks are event-driven automations that run when Claude Code performs tool calls. They are defined in your project's `.claude/settings.json` file. Hooks can:

- Run **before** a tool call (to validate or block it)
- Run **after** a tool call (to post-process results)
- Match specific tools (e.g., only file edits, only bash commands)

Common use cases:
- Auto-format code after Claude edits a file
- Lint checks after changes
- Block dangerous shell commands
- Log all file modifications

---

## Step 1: Create the Settings Directory

```bash
cd ~/claude-workshop/devtool
mkdir -p .claude
```

---

## Step 2: Create a Post-Edit Formatting Hook

Create `.claude/settings.json` with a hook that runs Prettier (or a simple formatter) after Claude edits any JavaScript file.

First, let's set up a basic formatter in the project. In Claude Code:

```
Add a "format" npm script to package.json that runs: node --check src/**/*.js && echo "Syntax OK"
```

Now create the hooks configuration. In Claude Code:

```
Create .claude/settings.json with a hook configuration that:
1. After any file edit (Write or Edit tool), if the file ends in .js, runs "npm run format"
2. Prints the output so I can see if formatting passed
```

The settings file should look something like this:

```json
{
  "hooks": {
    "afterToolUse": [
      {
        "matcher": "Write|Edit",
        "command": "npm run format",
        "showOutput": true
      }
    ]
  }
}
```

---

## Step 3: Test the Hook

Restart Claude Code (hooks are loaded at startup):

```bash
claude
```

Ask Claude to make a code change:

```
Add a "version" command that reads the version from package.json and prints it
```

After Claude edits a file, you should see the format check run automatically. Watch the output -- it confirms the hook is firing.

---

## Step 4: Create a Safety Hook

Add a pre-execution hook that blocks dangerous bash commands. Edit `.claude/settings.json`:

```
Update .claude/settings.json to add a beforeToolUse hook that:
- Matches the Bash tool
- Blocks commands containing "rm -rf", "sudo", or "> /dev/"
- Shows a warning message when blocked
```

Example configuration:

```json
{
  "hooks": {
    "afterToolUse": [
      {
        "matcher": "Write|Edit",
        "command": "npm run format",
        "showOutput": true
      }
    ],
    "beforeToolUse": [
      {
        "matcher": "Bash",
        "command": "echo \"$CLAUDE_TOOL_INPUT\" | grep -qE '(rm -rf|sudo|> /dev/)' && echo 'BLOCKED: Dangerous command detected' && exit 1 || exit 0",
        "showOutput": true
      }
    ]
  }
}
```

---

## Step 5: Test the Safety Hook

Restart Claude Code and try:

```
Run the command: rm -rf /tmp/test-directory
```

The hook should block this command before it executes.

Now try a safe command:

```
Run: ls -la src/
```

This should execute normally.

---

## Checkpoint

You have completed this exercise if:

- [ ] `.claude/settings.json` exists with hook configuration
- [ ] The post-edit hook runs automatically after Claude modifies a .js file
- [ ] The safety hook blocks dangerous bash commands
- [ ] Safe commands still execute normally

---

## Hook Reference

| Hook Type | When It Runs | Use Cases |
|-----------|-------------|-----------|
| `beforeToolUse` | Before a tool executes | Validation, blocking, confirmation |
| `afterToolUse` | After a tool completes | Formatting, linting, logging |

| Environment Variable | Contains |
|---------------------|----------|
| `CLAUDE_TOOL_NAME` | Name of the tool being called |
| `CLAUDE_TOOL_INPUT` | JSON input to the tool |
| `CLAUDE_FILE_PATH` | Path of file being edited (for file tools) |

---

## Bonus (if time permits)

Create a hook that appends every file modification to a changelog:

```
Add a hook that after any Write or Edit, appends a timestamped line to .claude/changelog.log with the filename that was modified
```

---

**Next**: [Exercise 4 - Custom Slash Commands](exercise-4-slash-commands.md)
