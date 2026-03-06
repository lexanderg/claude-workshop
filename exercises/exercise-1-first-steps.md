# Exercise 1: First Steps with Claude Code [Beginner]

**Time**: 8 minutes

## Objective

Install Claude Code, authenticate, and have your first conversation with an AI coding assistant in the terminal.

---

## Step 1: Start Claude Code in the Project

Open your terminal and navigate to the workshop project:

```bash
cd ~/claude-workshop/devtool
claude
```

You should see the Claude Code interface with a prompt waiting for input.

> **Windows users**: Make sure you are using WSL or Git Bash, not PowerShell directly.

---

## Step 2: Your First Prompt

Type the following prompt:

```
Explain what this project does by reading the package.json and source files.
```

Watch how Claude Code:
- Reads files from your project automatically
- Summarizes what it finds
- Asks for permission before performing actions

---

## Step 3: Ask Claude to Make a Change

Try this prompt:

```
Add a "hello" command to the CLI that prints "Hello from DevTool!" when the user runs "devtool hello"
```

Observe:
- Claude reads existing code to understand the structure
- It proposes file edits
- You approve or reject each change

---

## Step 4: Test the Change

After Claude makes the changes, test them:

```bash
# In a separate terminal (keep Claude Code running)
cd ~/claude-workshop/devtool
node src/cli.js hello
```

You should see: `Hello from DevTool!`

---

## Step 5: Explore Basic Commands

Try these inside Claude Code:

| Command   | What it does                    |
|-----------|---------------------------------|
| `/help`   | Show available commands         |
| `/clear`  | Clear conversation history      |
| `/exit`   | Exit Claude Code                |
| Ctrl+C    | Cancel current operation        |

---

## Checkpoint

You have completed this exercise if:

- [ ] Claude Code is running in your terminal
- [ ] You successfully asked Claude to explain the project
- [ ] Claude made a code change and you tested it
- [ ] You know how to use `/help` and `/exit`

---

## Bonus (if time permits)

Ask Claude:
```
Add input validation to the hello command so it accepts an optional --name flag, like "devtool hello --name Alice" which prints "Hello, Alice!"
```

This demonstrates Claude's ability to build on previous changes.

---

**Next**: [Exercise 2 - CLAUDE.md Configuration](exercise-2-claude-md.md)
