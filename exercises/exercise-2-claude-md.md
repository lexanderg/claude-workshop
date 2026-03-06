# Exercise 2: CLAUDE.md Configuration [Beginner/Intermediate]

**Time**: 10 minutes

## Objective

Create and configure a CLAUDE.md file that gives Claude Code persistent project context, coding standards, and constraints.

---

## Background

CLAUDE.md is a special markdown file that Claude Code reads automatically when starting a session. It acts as persistent instructions -- like a README for your AI assistant. You can place it:

- In the project root (`./CLAUDE.md`) -- project-level instructions
- In your home directory (`~/.claude/CLAUDE.md`) -- global instructions for all projects
- In subdirectories -- scoped instructions for that part of the codebase

---

## Step 1: Create a Basic CLAUDE.md

Start Claude Code in the project directory and ask it to help you create one:

```bash
cd ~/claude-workshop/devtool
claude
```

Type this prompt:

```
Create a CLAUDE.md file for this project. Include:
- Project description (CLI dev tool)
- Tech stack (Node.js, no TypeScript)
- Coding style: use ES modules, prefer const over let, use descriptive variable names
- Testing: we use the built-in Node.js test runner (node --test)
- Rule: never add external dependencies without asking first
```

---

## Step 2: Review the Generated CLAUDE.md

Open the created file and review it:

```bash
# In Claude Code:
Read the CLAUDE.md file and explain each section
```

The file should contain sections like:
- Project overview
- Tech stack and conventions
- Rules and constraints

---

## Step 3: Test That CLAUDE.md Works

Exit Claude Code (`/exit`) and restart it:

```bash
claude
```

Now ask:

```
What testing framework does this project use?
```

Claude should answer based on your CLAUDE.md (Node.js built-in test runner), even though you didn't mention it in this conversation. This proves the CLAUDE.md context is loaded automatically.

---

## Step 4: Add a Constraint and Test It

Edit your CLAUDE.md to add this rule:

```
## Rules
- NEVER use console.log for debugging. Use the project's logger utility (src/logger.js) instead.
- All CLI commands must include a --help flag with usage information.
```

Now restart Claude Code and ask:

```
Add a "stats" command that shows system information (OS, Node version, memory usage)
```

Watch whether Claude follows your CLAUDE.md rules:
- Does it use `console.log` or the logger?
- Does it include `--help` support?

If Claude doesn't follow a rule, you can refine your CLAUDE.md wording to be more explicit.

---

## Step 5: Multi-Level CLAUDE.md (Optional)

Create a subdirectory-level CLAUDE.md:

```bash
mkdir -p src/commands
```

In Claude Code:

```
Create a CLAUDE.md inside src/commands/ that says: "Each command file must export a default function that takes (args, logger) parameters. Include a DESCRIPTION constant for the help system."
```

This demonstrates scoped instructions -- commands in `src/commands/` get these extra rules on top of the project-level CLAUDE.md.

---

## Checkpoint

You have completed this exercise if:

- [ ] A `CLAUDE.md` file exists in the project root
- [ ] It contains project description, coding conventions, and rules
- [ ] Restarting Claude Code shows it picks up CLAUDE.md context automatically
- [ ] Claude follows the rules defined in CLAUDE.md when generating code

---

## Key Takeaways

| Concept | Details |
|---------|---------|
| Location | Project root, `~/.claude/`, or any subdirectory |
| Loaded | Automatically at session start |
| Purpose | Persistent context, rules, coding standards |
| Scope | Subdirectory CLAUDE.md adds to (not replaces) parent |
| Best practice | Be specific and explicit about rules |

---

**Next**: [Exercise 3 - Hooks Setup](exercise-3-hooks.md)
