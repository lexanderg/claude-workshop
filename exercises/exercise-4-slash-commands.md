# Exercise 4: Custom Slash Commands [Intermediate]

**Time**: 8 minutes

## Objective

Create custom slash commands that provide reusable prompt templates for common development tasks.

---

## Background

Slash commands in Claude Code are reusable prompt templates stored as markdown files. When you type `/project:command-name` in Claude Code, it expands the template and executes it.

Commands are stored in:
- `.claude/commands/` -- project-level commands (shared via git)
- `~/.claude/commands/` -- personal global commands

Each command is a markdown file where:
- The filename becomes the command name (e.g., `review.md` -> `/project:review`)
- The file content is the prompt template
- You can use `$ARGUMENTS` as a placeholder for user input

---

## Step 1: Create a Code Review Command

```bash
cd ~/claude-workshop/devtool
mkdir -p .claude/commands
```

In Claude Code:

```
Create a file .claude/commands/review.md with this content:

Review the following file for bugs, style issues, and potential improvements. Follow the project's CLAUDE.md conventions. Be concise -- list issues as bullet points with line numbers.

File to review: $ARGUMENTS
```

---

## Step 2: Test the Review Command

Restart Claude Code and use the command:

```
/project:review src/cli.js
```

Claude will expand the template, substituting `$ARGUMENTS` with `src/cli.js`, and perform a code review following your prompt template.

---

## Step 3: Create a Test Generator Command

Create another command that generates tests:

```
Create a file .claude/commands/test.md with this content:

Read the file $ARGUMENTS and generate unit tests for it using the Node.js built-in test runner (node:test). Follow these rules:
- Import from node:test and node:assert
- Test both happy paths and edge cases
- Name test files as [original-name].test.js in the tests/ directory
- Keep tests focused and independent
```

Test it:

```
/project:test src/cli.js
```

---

## Step 4: Create a Command with No Arguments

Not all commands need `$ARGUMENTS`. Create a status command:

```
Create a file .claude/commands/status.md with this content:

Give me a quick project status report:
1. List all source files and their line counts
2. Check if there are any TODO or FIXME comments in the code
3. Run the tests and report results
4. Summarize what the project does and its current state
```

Use it:

```
/project:status
```

---

## Step 5: Create a Refactor Command

```
Create a file .claude/commands/refactor.md with this content:

Analyze $ARGUMENTS for refactoring opportunities:
- Identify duplicated code
- Suggest function extractions
- Check for overly complex functions (more than 20 lines)
- Propose improvements but do NOT make changes yet -- just list recommendations

Present as a numbered list with brief explanations.
```

---

## Checkpoint

You have completed this exercise if:

- [ ] `.claude/commands/` directory contains at least 3 command files
- [ ] `/project:review <file>` performs a code review
- [ ] `/project:test <file>` generates tests
- [ ] `/project:status` gives a project overview
- [ ] You understand the `$ARGUMENTS` placeholder

---

## Command Patterns Reference

| Pattern | Example File | Usage |
|---------|-------------|-------|
| With args | `review.md` with `$ARGUMENTS` | `/project:review src/cli.js` |
| No args | `status.md` | `/project:status` |
| Multi-step | `deploy.md` with multiple instructions | `/project:deploy staging` |

### Tips for Good Commands

1. **Be specific** -- vague prompts give vague results
2. **Reference CLAUDE.md** -- say "follow project conventions" to leverage your config
3. **One purpose per command** -- keep commands focused
4. **Include output format** -- tell Claude how to present results (bullets, table, etc.)

---

## Bonus: Personal Global Commands

Create a command available in ALL your projects:

```bash
mkdir -p ~/.claude/commands
```

```
Create ~/.claude/commands/explain.md with:

Explain the following code or concept in simple terms, as if teaching a junior developer. Use analogies where helpful. Keep it under 10 sentences.

Topic: $ARGUMENTS
```

This command works everywhere, not just in this project.

---

**Next**: [Exercise 5 - Agent Teams](exercise-5-agent-teams.md)
