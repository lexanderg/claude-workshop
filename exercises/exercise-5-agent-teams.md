# Exercise 5: Agent Teams [Advanced]

**Time**: 9 minutes

## Objective

Use Claude Code's multi-agent capabilities to coordinate parallel work -- having multiple Claude instances collaborate on different parts of a task.

---

## Background

Claude Code can spawn sub-agents to work on tasks in parallel. This is useful for:

- Splitting large tasks into independent subtasks
- Researching multiple files or concepts simultaneously
- Running different analysis passes concurrently
- Building features that span multiple files

In Claude Code, sub-agents are invoked via the `Agent` tool. When you describe a complex task, Claude can decide to delegate parts of it to specialized sub-agents, each with their own context and focus.

You can also run multiple Claude Code instances manually in separate terminals for a team-of-agents workflow.

---

## Step 1: Observe Agent Delegation

Start Claude Code and give it a task that benefits from parallel work:

```bash
cd ~/claude-workshop/devtool
claude
```

```
I want to add three new commands to the CLI simultaneously:
1. A "count" command that counts lines, words, and characters in a given file
2. A "search" command that searches for a text pattern across all project files
3. A "tree" command that displays the project directory structure as a tree

Create all three commands, plus tests for each one. Follow the CLAUDE.md conventions.
```

Watch how Claude approaches this -- with a sufficiently complex task, it may use sub-agents to work on the commands in parallel.

---

## Step 2: Manual Multi-Agent Workflow

Open **three terminal windows** side by side. In each one, start Claude Code:

**Terminal 1 -- Feature Agent:**
```bash
cd ~/claude-workshop/devtool
claude

# Then type:
Add a "config" command that reads/writes a .devtoolrc JSON config file. Support "config get <key>", "config set <key> <value>", and "config list". Follow CLAUDE.md conventions.
```

**Terminal 2 -- Test Agent:**
```bash
cd ~/claude-workshop/devtool
claude

# Then type:
Read all the command files in src/commands/ and write comprehensive tests for each one in the tests/ directory. Use the Node.js built-in test runner.
```

**Terminal 3 -- Docs Agent:**
```bash
cd ~/claude-workshop/devtool
claude

# Then type:
Read all the source files and generate a comprehensive README.md for this project. Include: project description, installation instructions, list of all available CLI commands with usage examples, and development setup.
```

Let all three run simultaneously. Each agent works independently on its task.

---

## Step 3: Resolve Conflicts

After all agents finish, check for conflicts:

```bash
# In any terminal with Claude Code:
Check for any conflicts or inconsistencies between recently modified files. If the README references commands that don't exist, or tests reference functions that changed, fix them.
```

This demonstrates a key aspect of agent teams: you need a coordination step to reconcile parallel work.

---

## Step 4: Use /project Commands with Agents

Combine what you learned in Exercise 4 with agent workflows. In Claude Code:

```
Run /project:review on every .js file in src/ and give me a summary of the top 5 issues across the whole project
```

Claude will review multiple files (potentially using sub-agents) and synthesize the results.

---

## Step 5: Create a Multi-Agent Slash Command

Create a command that orchestrates a multi-step workflow:

```
Create .claude/commands/full-review.md with this content:

Perform a comprehensive project review:

1. First, read all source files and identify any bugs or issues
2. Then, check that all commands have corresponding tests
3. Then, verify the README.md is up-to-date with all commands
4. Finally, provide a summary report with:
   - Total files and lines of code
   - Test coverage gaps
   - Documentation gaps
   - Top 3 recommended improvements

Present the report in a clean markdown format.
```

Run it:

```
/project:full-review
```

---

## Checkpoint

You have completed this exercise if:

- [ ] You gave Claude a multi-part task and observed how it handles parallel work
- [ ] You ran multiple Claude Code instances in separate terminals
- [ ] You reconciled the output from parallel agents
- [ ] You created a multi-step slash command
- [ ] You understand when agent teams are useful vs. overkill

---

## When to Use Agent Teams

| Scenario | Approach |
|----------|----------|
| Small, focused change | Single Claude instance |
| Multiple independent features | Multiple terminals |
| Complex task with subtasks | Let Claude use sub-agents |
| Research + implementation | One agent researches, another implements |
| Code + tests + docs | Three parallel agents |

### Best Practices

1. **Independent tasks work best** -- agents that need to edit the same file will conflict
2. **Use CLAUDE.md as shared context** -- all agents read it, ensuring consistency
3. **Reconcile after parallel work** -- always do a merge/review step
4. **Start simple** -- don't use multi-agent for tasks a single agent handles well
5. **Hooks apply to all agents** -- your safety hooks protect every instance

---

## Bonus: Headless Agent Mode

Claude Code can run non-interactively for automation:

```bash
# Run a single task and exit
claude -p "List all TODO comments in this project"

# Pipe output to a file
claude -p "Generate a changelog from git log" > CHANGELOG.md
```

This is useful for CI/CD pipelines and automated workflows.

---

## Workshop Complete!

You have now covered all five core Claude Code capabilities:

1. **Basic usage** -- prompting, file reading, code generation
2. **CLAUDE.md** -- persistent project context and rules
3. **Hooks** -- automated actions on tool events
4. **Slash commands** -- reusable prompt templates
5. **Agent teams** -- parallel multi-agent workflows

These tools compose together: your CLAUDE.md guides all agents, hooks enforce standards across all sessions, and slash commands standardize common workflows.
