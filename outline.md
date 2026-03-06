# Claude Code Workshop -- Full Outline

> **Duration**: 2 hours (120 minutes)
> **Audience**: Mixed -- web devs, backend devs, DevOps, data scientists (beginner to expert)
> **OS**: macOS + Windows
> **Pre-reqs**: Terminal + Node.js installed (NO Anthropic API subscription required)
> **Format**: Live presentation with assistants circulating the room

---

## Learning Objectives (Overall)

By the end of this workshop, participants will be able to:

1. Install and configure Claude Code on macOS or Windows
2. Write effective CLAUDE.md files to steer AI behavior per-project
3. Create custom slash commands for repeatable workflows
4. Configure hooks to automate actions on tool events
5. Orchestrate multi-agent teams for complex tasks
6. Apply Claude Code to their daily development workflow with confidence

---

## Section 0: Pre-Workshop Setup Check (5 min before start)

**Timing**: -5:00 to 0:00 (while people settle in)

- Assistants circulate to verify:
  - Node.js >= 18 installed (`node --version`)
  - Terminal accessible (macOS Terminal/iTerm2, Windows PowerShell/WSL)
  - `setup-guide.md` steps completed
- Project WiFi credentials on screen
- Slide: "While you wait -- run `node --version` in your terminal"

---

## Section 1: Welcome and Orientation (10 min)

**Timing**: 0:00 -- 0:10
**Difficulty**: [Beginner]
**Format**: Presentation + audience interaction

### Learning Objectives
- Understand what Claude Code is and how it differs from chat-based AI
- Know the workshop roadmap and what they will build

### Content

| Time | Activity |
|------|----------|
| 0:00-0:03 | **Welcome & Introductions** -- Presenter intro, quick show of hands: "Who has used AI coding tools? Who has used Claude Code specifically?" |
| 0:03-0:07 | **What is Claude Code?** -- Terminal-native AI agent, not just autocomplete. Key differentiators: agentic (reads/writes/runs), context-aware (understands your project), configurable (CLAUDE.md, hooks, commands). Live demo: open a terminal, run `claude` in a real project, ask it to explain the codebase. |
| 0:07-0:10 | **Workshop Roadmap** -- Show the 5-stage progression slide: Install -> Configure -> Use -> Customize -> Orchestrate. Introduce the hands-on project they will build. Set expectations: "Beginners will leave confident, experts will discover new techniques." |

### Engagement Techniques
- Show of hands poll at start
- "Park your questions" -- introduce a shared doc or Slack channel for async Q&A

### Transition
> "Let's get Claude Code running on your machines. This should take about 10 minutes -- assistants are here to help if you get stuck."

---

## Section 2: Installation and First Run (15 min)

**Timing**: 0:10 -- 0:25
**Difficulty**: [Beginner]
**Format**: Live demo (5 min) + hands-on (10 min)

### Learning Objectives
- Install Claude Code via npm
- Authenticate and complete first interaction
- Understand the permission model

### Content

| Time | Activity |
|------|----------|
| 0:10-0:12 | **Demo: Installation** -- `npm install -g @anthropic-ai/claude-code`. Show both macOS and Windows (PowerShell) side by side. |
| 0:12-0:14 | **Demo: Authentication** -- Walk through `claude` first run. Explain auth options: Claude Pro/Max subscription (included), API key, or workshop-provided access. Address the "no API subscription" constraint: participants can use Claude Max trial or workshop keys distributed on cards. |
| 0:14-0:15 | **Demo: First interaction** -- Ask Claude to explain a small file. Show permission prompts and how to approve/deny. Explain trust levels briefly. |
| 0:15-0:25 | **Hands-on: Install and Run** -- Participants install Claude Code, authenticate, and have their first conversation. Checkpoint: everyone should see the Claude Code prompt. Assistants help with platform-specific issues. |

### Platform-Specific Notes
- **macOS**: Standard npm global install. May need `sudo` if permissions issues.
- **Windows**: Recommend WSL2 for best experience. PowerShell works but WSL preferred. Assistants carry a 1-page WSL quickstart.

### Level Up (for experts waiting)
> While others install, try: `claude --help` to explore flags. Try `claude -p "what flags do you support?"` for non-interactive mode.

### Transition
> "Now that everyone has Claude Code running, let's learn how to make it truly yours. CLAUDE.md is the single most important feature for teams."

---

## Section 3: CLAUDE.md -- Your AI's Instruction Manual (20 min)

**Timing**: 0:25 -- 0:45
**Difficulty**: [Beginner] to [Intermediate]
**Format**: Presentation (8 min) + live demo (4 min) + hands-on (8 min)

### Learning Objectives
- Understand the CLAUDE.md hierarchy (global, project, local)
- Write effective project-level CLAUDE.md files
- Know what belongs in CLAUDE.md vs. what does not

### Content

| Time | Activity |
|------|----------|
| 0:25-0:28 | **What is CLAUDE.md?** -- Persistent instructions that Claude reads on every session. Analogy: "It's like onboarding docs for your AI teammate." Three levels: `~/.claude/CLAUDE.md` (global personal prefs), `./CLAUDE.md` (project root, shared with team via git), `./src/CLAUDE.md` (subdirectory-specific). |
| 0:28-0:31 | **What makes a good CLAUDE.md?** -- Show examples of good vs. bad instructions. Good: "Run `npm test` before committing. Use Prettier with single quotes. Our API base URL is /api/v2." Bad: "Be smart. Write good code." Explain: specific, actionable, scoped. |
| 0:31-0:33 | **The hierarchy in action** -- Diagram showing how global + project + local merge. Project CLAUDE.md overrides global for that project. Local CLAUDE.md adds context for subdirectories. |
| 0:33-0:37 | **Live Demo** -- Create a CLAUDE.md in the workshop starter project. Add rules: coding style, test commands, architecture notes. Show Claude following the instructions in real-time. |
| 0:37-0:45 | **Hands-on: Write Your CLAUDE.md** -- Participants write a CLAUDE.md for the starter project. Provide a template with sections to fill in. Checkpoint: ask Claude a question and verify it follows your instructions. |

### Template Provided to Participants
```markdown
# Project Instructions

## Tech Stack
- (fill in)

## Commands
- Build: `(fill in)`
- Test: `(fill in)`
- Lint: `(fill in)`

## Code Style
- (fill in)

## Architecture
- (brief description)

## Rules
- (things Claude should always/never do)
```

### Level Up (for experts)
> Try creating a subdirectory CLAUDE.md in `src/` with component-specific instructions. Test that Claude picks it up when you work in that directory.

### Engagement Technique
- **Pair share**: "Turn to your neighbor and compare your CLAUDE.md files. What did they include that you didn't?"

### Transition
> "CLAUDE.md tells Claude what you want. But what if you want Claude to trigger actions automatically? That's where hooks come in."

---

## Section 4: Hooks -- Automated Workflows (15 min)

**Timing**: 0:45 -- 1:00
**Difficulty**: [Intermediate]
**Format**: Presentation (5 min) + live demo (5 min) + hands-on (5 min)

### Learning Objectives
- Understand what hooks are and when they fire
- Configure hooks in `.claude/settings.json`
- Create practical hooks for linting, notifications, and safety checks

### Content

| Time | Activity |
|------|----------|
| 0:45-0:48 | **What are hooks?** -- Shell commands that run automatically when Claude uses specific tools. Event types: `PreToolUse` (before a tool runs), `PostToolUse` (after a tool runs), `Notification` (on Claude notifications), `Stop` (when Claude finishes). Use cases: auto-lint after file edits, block dangerous commands, send notifications, enforce code standards. |
| 0:48-0:50 | **Hook configuration** -- Show `.claude/settings.json` structure. Explain matchers (tool names like `Write`, `Edit`, `Bash`). Show the hook response format: `{ "decision": "allow" }` or `{ "decision": "block", "reason": "..." }`. |
| 0:50-0:55 | **Live Demo: Three hooks** -- (1) PostToolUse hook that runs ESLint after any file edit. (2) PreToolUse hook that blocks `rm -rf /` in Bash. (3) Notification hook that plays a sound when Claude finishes. Show each in action. |
| 0:55-1:00 | **Hands-on: Add a hook** -- Participants add the ESLint PostToolUse hook to their project. Test it by asking Claude to create a file with a deliberate style violation. Checkpoint: see the hook trigger automatically. |

### Hook Example (given to participants)
```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "command": "npx eslint --fix $CLAUDE_FILE_PATH 2>/dev/null; echo '{\"decision\": \"allow\"}'"
      }
    ]
  }
}
```

### Level Up (for experts)
> Create a PreToolUse hook that intercepts Bash commands and blocks any that contain `sudo` or `rm -rf`. Return a JSON response with `"decision": "block"` and a helpful reason message.

### Transition
> "Hooks automate reactions. But what about creating your own Claude commands? That's slash commands."

---

## Section 5: Slash Commands -- Custom Workflows (10 min)

**Timing**: 1:00 -- 1:10
**Difficulty**: [Intermediate]
**Format**: Presentation (3 min) + live demo (4 min) + hands-on (3 min)

### Learning Objectives
- Create project-specific slash commands
- Use slash commands to encode team workflows
- Understand how commands relate to prompts

### Content

| Time | Activity |
|------|----------|
| 1:00-1:03 | **What are slash commands?** -- Custom commands you invoke with `/command-name` in Claude Code. Defined as markdown files in `.claude/commands/` (project-level) or `~/.claude/commands/` (global). They are prompt templates that can include `$ARGUMENTS` placeholder. Built-in commands: `/init`, `/compact`, `/review`, `/pr-comments`, etc. |
| 1:03-1:07 | **Live Demo** -- Create `/review` command: `.claude/commands/review.md` with content "Review the following code for bugs, security issues, and style violations: $ARGUMENTS". Create `/test-gen` command that generates tests for a given file. Show both in action. |
| 1:07-1:10 | **Hands-on: Create a slash command** -- Participants create at least one custom slash command for their project. Suggestions: `/explain`, `/refactor`, `/document`, `/security-check`. Test it. |

### Level Up (for experts)
> Create a multi-step slash command that chains operations: e.g., `/deploy` that runs tests, builds, and generates a changelog. Use detailed prompt engineering in the .md file.

### Transition
> "So far we've worked with a single Claude instance. But what if you could have multiple Claude agents collaborating? Let's explore agent teams."

---

## BREAK (5 min)

**Timing**: 1:10 -- 1:15

- Stretch, refill drinks
- Assistants help anyone who fell behind
- Slide on screen: "Caught up? Try exploring `claude --help` for flags you haven't seen"

---

## Section 6: Agent Teams -- Multi-Agent Orchestration (15 min)

**Timing**: 1:15 -- 1:30
**Difficulty**: [Advanced]
**Format**: Presentation (5 min) + live demo (10 min)

### Learning Objectives
- Understand the concept of multi-agent coordination in Claude Code
- Know when and why to use agent teams
- See a real multi-agent workflow in action

### Content

| Time | Activity |
|------|----------|
| 1:15-1:18 | **Why agent teams?** -- Some tasks are too complex for a single agent context. Examples: large refactors across many files, research + implementation in parallel, code review while coding continues. Concept: a lead agent delegates sub-tasks to specialized worker agents. |
| 1:18-1:22 | **How it works** -- The `Agent` tool / subagent concept. Main agent can spawn sub-agents with specific tasks. Sub-agents work in parallel, report back. Task management with `TaskCreate`, `TaskUpdate`, `TaskList`. Communication via `SendMessage`. Show architecture diagram. |
| 1:22-1:25 | **Live Demo: Agent team in action** -- Show a real example: "Refactor this Express app from callbacks to async/await across 5 files." Watch the lead agent break it into tasks, assign to sub-agents, coordinate results. |
| 1:25-1:28 | **When to use (and when not to)** -- Good: large codebases, parallel independent tasks, research-heavy work. Not needed: single-file changes, simple questions, small projects. Cost and context considerations. |
| 1:28-1:30 | **Q&A on agent teams** -- Open floor for questions. This is the most advanced topic, so give space for curiosity. |

### Engagement Technique
- **Think-pair-share**: "With your neighbor, brainstorm a task from your real work that would benefit from agent teams."

### Transition
> "Now let's put everything together. You have 45 minutes to build a complete project using all the features we've learned."

---

## Section 7: Hands-On Project (40 min)

**Timing**: 1:30 -- 2:10
**Difficulty**: [Beginner] to [Advanced] (progressive checkpoints)
**Format**: Guided hands-on with assistants

### Learning Objectives
- Apply all learned features in a realistic project
- Experience the full Claude Code workflow end-to-end
- Build something they can take home and extend

### Project Overview
Participants build a project using Claude Code, applying CLAUDE.md, hooks, slash commands, and (optionally) agent patterns. The specific project is defined in `/opt/claude-workshop/project/` with starter code and checkpoint instructions.

### Structure

| Time | Checkpoint | Difficulty |
|------|-----------|-----------|
| 1:30-1:35 | **Setup**: Clone starter project, review structure, write CLAUDE.md | [Beginner] |
| 1:35-1:45 | **Checkpoint 1**: Use Claude Code to implement core feature. Practice giving instructions, reviewing changes, using permissions. | [Beginner] |
| 1:45-1:55 | **Checkpoint 2**: Add hooks -- auto-lint on save, pre-commit validation. Create at least one custom slash command. | [Intermediate] |
| 1:55-2:05 | **Checkpoint 3**: Advanced challenges -- multi-file refactor, test generation, or attempt agent-style delegation. | [Advanced] |
| 2:05-2:10 | **Wrap checkpoint**: Ensure everyone has at least Checkpoint 1 complete. Assistants prioritize anyone stuck. | All |

### Pacing Strategy
- Beginners: Focus on Checkpoints 1-2. Assistants sit with them.
- Intermediate: Complete all 3 checkpoints at steady pace.
- Experts: Race through checkpoints, then attempt bonus challenges:
  - Create a complex multi-step slash command
  - Build a hook that integrates with an external tool
  - Set up a mini agent team workflow

### Engagement Techniques
- **Progress board**: Shared screen or whiteboard where participants mark checkpoints completed (creates friendly momentum)
- **Pair programming**: Encourage neighbors to help each other
- **Assistants roam**: 1 assistant per 8-10 participants, prioritize beginners

### Transition
> "Let's come back together. Time to see what everyone built and wrap up."

---

## Section 8: Showcase and Wrap-Up (10 min)

**Timing**: 2:10 -- 2:20
**Difficulty**: [Beginner]
**Format**: Presentation + audience participation

### Content

| Time | Activity |
|------|----------|
| 2:10-2:13 | **Quick showcase** -- 2-3 volunteers share their screen for 60 seconds each. What did they build? What surprised them? Applause. |
| 2:13-2:16 | **Key takeaways** -- Recap the 5 pillars: Install, CLAUDE.md, Hooks, Slash Commands, Agent Teams. "Your homework: add a CLAUDE.md to your real project this week." |
| 2:16-2:18 | **Resources slide** -- Official docs, community Discord, example CLAUDE.md files, the workshop repo they can keep. QR code to resources page. |
| 2:18-2:20 | **Q&A and close** -- Final questions. Thank assistants. Feedback form QR code. "Go build amazing things with your AI teammate." |

---

## Timing Summary

| Section | Duration | Running Total | Format |
|---------|----------|---------------|--------|
| 0. Setup Check | 5 min (pre) | -- | Hands-on |
| 1. Welcome & Orientation | 10 min | 0:10 | Presentation |
| 2. Installation & First Run | 15 min | 0:25 | Demo + Hands-on |
| 3. CLAUDE.md | 20 min | 0:45 | Mixed |
| 4. Hooks | 15 min | 1:00 | Mixed |
| 5. Slash Commands | 10 min | 1:10 | Mixed |
| BREAK | 5 min | 1:15 | -- |
| 6. Agent Teams | 15 min | 1:30 | Presentation + Demo |
| 7. Hands-On Project | 40 min | 2:10 | Hands-on |
| 8. Showcase & Wrap-Up | 10 min | 2:20 | Presentation |
| **TOTAL** | **120 min** | **2:00** | |

> Note: The 5-min pre-workshop setup and the final timing lands at 2:20 wall-clock, but instructional time is 120 min. The pre-workshop check is buffer time as people arrive.

---

## Risk Mitigation

| Risk | Mitigation |
|------|-----------|
| WiFi fails | Have a mobile hotspot backup. Pre-download npm packages on USB drives. |
| Auth issues (API keys) | Distribute backup workshop keys on printed cards. Have 5 spare keys. |
| Windows install problems | Assistants carry WSL2 quickstart guide. Have 2 backup laptops ready. |
| Beginners fall behind | Assistants prioritize beginners. Checkpoints are cumulative, not blocking. |
| Experts get bored | Level Up challenges at every section. Encourage them to help neighbors. |
| Section runs long | CLAUDE.md section is the flex point -- can compress the pair-share. Break can flex 5 min. |

---

## Materials Checklist

- [ ] Slide deck (see `slides-outline.md`)
- [ ] Starter project repo (see `project/`)
- [ ] Exercise files with checkpoints (see `exercises/`)
- [ ] Setup guide for participants (`setup-guide.md`)
- [ ] Printed API key cards (backup auth)
- [ ] Feedback form (Google Form or similar)
- [ ] QR codes: resources page, feedback form, workshop repo
- [ ] Shared Q&A doc link
