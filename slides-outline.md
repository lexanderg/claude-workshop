# Claude Code Workshop -- Slide Deck Outline

> Total slides: ~55 | Estimated presentation time: ~75 min (remaining 45 min is hands-on)
> Tool: Google Slides, Keynote, or reveal.js recommended
> Theme: Dark background, monospace code font, high contrast

---

## SECTION 1: Welcome & Orientation (Slides 1-8, ~10 min)

### Slide 1 -- Title Slide
- **Title**: "Claude Code Workshop: From Zero to AI-Powered Development"
- **Subtitle**: "2 Hours to Transform Your Workflow"
- **Visual**: Claude Code logo + terminal illustration
- **Speaker Notes**: Welcome everyone. Have them open their terminals while you speak.

### Slide 2 -- Audience Poll
- **Title**: "Who's in the Room?"
- **Bullets**:
  - Raise hand: used any AI coding tool?
  - Raise hand: used Claude (chat or API)?
  - Raise hand: used Claude Code (terminal)?
- **Speaker Notes**: This calibrates the room. Typically 80% have used AI tools, 40% Claude, 10% Claude Code. Adjust depth accordingly.

### Slide 3 -- What is Claude Code?
- **Title**: "Claude Code: Your AI Teammate in the Terminal"
- **Bullets**:
  - Not autocomplete -- a full agent that reads, writes, and runs code
  - Lives in your terminal, works with your existing tools
  - Understands your entire project, not just the current file
  - Configurable: teach it your standards, workflows, and preferences
- **Visual**: Split screen -- left: traditional autocomplete, right: Claude Code terminal session
- **Speaker Notes**: Emphasize the shift from "AI suggests" to "AI does." Claude Code can run tests, commit code, refactor across files.

### Slide 4 -- How It Works (Architecture)
- **Title**: "Under the Hood"
- **Bullets**:
  - You type natural language in terminal
  - Claude reads your files, understands context
  - Proposes changes, asks for permission
  - Executes: edits files, runs commands, creates commits
  - You stay in control at every step
- **Visual**: Flow diagram: User -> Claude Code -> [Read/Edit/Bash/Search tools] -> Your Project
- **Speaker Notes**: Key point: the permission model. Claude always asks before making changes. You approve or deny each action.

### Slide 5 -- Why Claude Code?
- **Title**: "Why Not Just Use ChatGPT / Copilot / Cursor?"
- **Bullets**:
  - Terminal-native: works with any editor, any stack, any OS
  - Agentic: multi-step reasoning, not one-shot suggestions
  - Project-aware: CLAUDE.md gives persistent, team-shared context
  - Extensible: hooks, commands, agent teams
  - No vendor lock-in to an IDE
- **Speaker Notes**: Not bashing other tools -- each has its place. Claude Code shines for complex, multi-file, agentic tasks.

### Slide 6 -- What You'll Build Today
- **Title**: "Today's Mission"
- **Bullets**:
  - Install and configure Claude Code
  - Write a CLAUDE.md that makes Claude understand YOUR project
  - Set up hooks for automated quality checks
  - Create custom slash commands for your workflow
  - See multi-agent orchestration in action
  - Build a hands-on project using everything above
- **Visual**: Checklist with empty checkboxes (will "check" as we progress)
- **Speaker Notes**: By the end, you'll have a fully configured AI dev environment you can use on Monday.

### Slide 7 -- Workshop Roadmap
- **Title**: "The Journey"
- **Visual**: Horizontal timeline with 5 stages:
  - INSTALL (0:10-0:25) -> CONFIGURE (0:25-0:45) -> USE (0:45-1:10) -> CUSTOMIZE (1:10-1:30) -> BUILD (1:30-2:10)
- **Bullets**:
  - Progressive difficulty: everyone starts together
  - "Level Up" challenges for those who want more
  - Assistants are here to help -- raise your hand anytime
- **Speaker Notes**: Reassure beginners. Excite experts with the advanced content coming.

### Slide 8 -- Ground Rules
- **Title**: "How This Works"
- **Bullets**:
  - Follow along on your machine -- this is hands-on
  - Green sticky note = I'm good, Red sticky note = I need help
  - Questions anytime, or post to shared doc: [URL]
  - WiFi: [network] / Password: [password]
  - If stuck: assistants first, then we'll address in group
- **Speaker Notes**: Distribute sticky notes if available. Set up the shared Q&A doc.

---

## SECTION 2: Installation & First Run (Slides 9-14, ~5 min presentation + 10 min hands-on)

### Slide 9 -- Section Header
- **Title**: "Step 1: Installation"
- **Visual**: Terminal prompt icon
- **Difficulty badge**: [Beginner]
- **Time**: ~15 min

### Slide 10 -- Install Command
- **Title**: "One Command to Install"
- **Code block**:
  ```bash
  npm install -g @anthropic-ai/claude-code
  ```
- **Bullets**:
  - Requires Node.js >= 18 (you verified this in setup)
  - macOS: may need `sudo` for global install
  - Windows: use PowerShell as Admin, or WSL2 (recommended)
- **Speaker Notes**: Run this live. Show the output. If it fails, common fix is `sudo` on macOS or running PowerShell as admin on Windows.

### Slide 11 -- Authentication
- **Title**: "Connecting to Claude"
- **Bullets**:
  - Run `claude` -- first run triggers auth flow
  - Option A: Claude Pro/Max subscription (included with plan)
  - Option B: API key (`claude config set apiKey sk-...`)
  - Option C: Workshop key (on your printed card)
- **Visual**: Screenshot of auth flow
- **Speaker Notes**: For today, we've prepared workshop keys. In your real work, Claude Pro/Max subscription gives you Claude Code access included. No separate API subscription needed.

### Slide 12 -- First Interaction
- **Title**: "Hello, Claude"
- **Code block**:
  ```
  $ claude
  > What files are in this project and what do they do?
  ```
- **Bullets**:
  - Claude reads your project files
  - Asks permission before any action
  - Permission levels: Allow Once, Allow Session, Always Allow
- **Visual**: Screenshot of Claude Code responding with file listing
- **Speaker Notes**: Demo this live. Show the permission prompt. Explain the three levels.

### Slide 13 -- Non-Interactive Mode
- **Title**: "Quick Tip: One-Shot Mode"
- **Code block**:
  ```bash
  # Ask a question without entering interactive mode
  claude -p "explain the main function in index.js"

  # Pipe input
  git diff | claude -p "review this diff"
  ```
- **Speaker Notes**: Experts love this. Great for scripting and CI integration.

### Slide 14 -- Hands-On Time
- **Title**: "Your Turn: Install & First Chat"
- **Bullets**:
  - Install Claude Code
  - Authenticate with your workshop key
  - Ask Claude: "What is this project about?"
  - Try approving a permission request
  - CHECKPOINT: You see the Claude Code prompt and got a response
- **Visual**: Checklist format
- **Time**: 10 minutes
- **Speaker Notes**: Walk around. Most issues will be auth-related. Have backup keys ready.

---

## SECTION 3: CLAUDE.md (Slides 15-24, ~12 min presentation + 8 min hands-on)

### Slide 15 -- Section Header
- **Title**: "Step 2: CLAUDE.md -- Your AI's Instruction Manual"
- **Difficulty badge**: [Beginner] to [Intermediate]
- **Time**: ~20 min

### Slide 16 -- The Problem
- **Title**: "Without CLAUDE.md"
- **Bullets**:
  - Claude doesn't know your coding style
  - Doesn't know your build commands
  - Doesn't know your architecture decisions
  - Every session starts from scratch
  - Different team members get inconsistent results
- **Visual**: Confused robot emoji (or illustration)
- **Speaker Notes**: Relatable problem. Every team has conventions that aren't in the code itself.

### Slide 17 -- The Solution
- **Title**: "With CLAUDE.md"
- **Bullets**:
  - Persistent instructions loaded every session
  - Shared with your team via git
  - Claude follows YOUR rules, YOUR style, YOUR workflow
  - Think: "onboarding docs for your AI teammate"
- **Visual**: Happy robot with a handbook
- **Speaker Notes**: This is the single most impactful feature. 5 minutes of writing saves hours of corrections.

### Slide 18 -- The Hierarchy
- **Title**: "Three Levels of CLAUDE.md"
- **Visual**: Layered diagram (bottom to top):
  1. `~/.claude/CLAUDE.md` -- Global (your personal preferences)
  2. `./CLAUDE.md` -- Project root (team-shared, committed to git)
  3. `./src/CLAUDE.md` -- Subdirectory (component-specific)
- **Bullets**:
  - All levels merge together
  - More specific overrides more general
  - Project-level is the most important for teams
- **Speaker Notes**: Show the path for each. Global is personal ("I prefer single quotes"). Project is team ("We use Vitest, not Jest"). Subdirectory is specialized ("This folder follows the repository pattern").

### Slide 19 -- Good vs. Bad Instructions
- **Title**: "Writing Effective Instructions"
- **Two columns**:
  - BAD: "Write good code" / "Be careful" / "Use best practices"
  - GOOD: "Use single quotes, 2-space indent, no semicolons" / "Run `npm test` before any commit" / "API routes go in src/routes/, business logic in src/services/"
- **Speaker Notes**: Specific, actionable, scoped. Claude can't follow vague instructions any better than a new hire can.

### Slide 20 -- Anatomy of a Great CLAUDE.md
- **Title**: "Template"
- **Code block**:
  ```markdown
  # Project: My App

  ## Tech Stack
  - TypeScript, React 19, Vite, Vitest

  ## Commands
  - Dev: `npm run dev`
  - Test: `npm test`
  - Lint: `npm run lint`

  ## Code Style
  - Functional components only (no classes)
  - Use named exports
  - Max file length: 200 lines

  ## Architecture
  - src/components/ -- React components
  - src/hooks/ -- Custom hooks
  - src/services/ -- API calls

  ## Rules
  - NEVER modify package.json without asking
  - Always add tests for new functions
  - Use descriptive variable names (no abbreviations)
  ```
- **Speaker Notes**: Walk through each section. This takes 5 minutes to write and saves hours.

### Slide 21 -- Real-World Examples
- **Title**: "CLAUDE.md in the Wild"
- **Bullets**:
  - Monorepo: "When working in packages/api, always run tests from that directory"
  - Legacy project: "This codebase uses jQuery. Do not introduce React."
  - Team conventions: "We use conventional commits: feat:, fix:, docs:"
  - Security: "Never expose environment variables in client-side code"
- **Speaker Notes**: These are real examples from production teams. The security rule is critical.

### Slide 22 -- Live Demo
- **Title**: "Demo: Creating a CLAUDE.md"
- **[DEMO PLACEHOLDER]**
- **Steps**:
  1. Open starter project in terminal
  2. Create CLAUDE.md with project-specific rules
  3. Ask Claude to add a feature -- observe it follows the rules
  4. Break a rule intentionally -- show Claude enforcing it
- **Speaker Notes**: 4-minute live demo. Have it pre-typed in a snippet for speed.

### Slide 23 -- Hands-On Time
- **Title**: "Your Turn: Write Your CLAUDE.md"
- **Bullets**:
  - Open the starter project
  - Create `CLAUDE.md` at the root
  - Fill in: tech stack, commands, code style, rules
  - Test it: ask Claude to create a file and verify it follows your rules
  - CHECKPOINT: Claude's output matches your CLAUDE.md instructions
- **Time**: 8 minutes
- **Speaker Notes**: Circulate and check CLAUDE.md files. Common mistake: being too vague. Help them be specific.

### Slide 24 -- Pair Share
- **Title**: "Compare Notes"
- **Bullets**:
  - Turn to your neighbor
  - Compare CLAUDE.md files
  - What did they include that you missed?
  - 2 minutes
- **Speaker Notes**: This surfaces ideas people missed and builds community.

---

## SECTION 4: Hooks (Slides 25-32, ~10 min presentation + 5 min hands-on)

### Slide 25 -- Section Header
- **Title**: "Step 3: Hooks -- Automated Reactions"
- **Difficulty badge**: [Intermediate]
- **Time**: ~15 min

### Slide 26 -- What Are Hooks?
- **Title**: "Shell Commands That Fire Automatically"
- **Bullets**:
  - `PreToolUse` -- Before Claude uses a tool (can block it)
  - `PostToolUse` -- After a tool completes (react to changes)
  - `Notification` -- When Claude sends a notification
  - `Stop` -- When Claude finishes its turn
- **Visual**: Event flow diagram: Claude Action -> Hook fires -> Continue or Block
- **Speaker Notes**: Think of git hooks, but for AI actions. PreToolUse is like a pre-commit hook.

### Slide 27 -- Where Hooks Live
- **Title**: "Configuration"
- **Code block**:
  ```
  .claude/settings.json     (project-level, commit to git)
  ~/.claude/settings.json   (global, personal)
  ```
- **Bullets**:
  - JSON format in settings file under `"hooks"` key
  - Each hook has a matcher (which tool) and a command (what to run)
  - PreToolUse hooks return JSON: allow, block, or modify
- **Speaker Notes**: Show the file path. Project-level hooks are shared with the team.

### Slide 28 -- Hook Anatomy
- **Title**: "Anatomy of a Hook"
- **Code block**:
  ```json
  {
    "hooks": {
      "PostToolUse": [
        {
          "matcher": "Write|Edit",
          "command": "npx eslint --fix $CLAUDE_FILE_PATH"
        }
      ],
      "PreToolUse": [
        {
          "matcher": "Bash",
          "command": "/path/to/safety-check.sh"
        }
      ]
    }
  }
  ```
- **Bullets**:
  - `matcher`: regex against tool name (Write, Edit, Bash, Read, Glob, Grep...)
  - `command`: any shell command. Receives context via environment variables.
  - `$CLAUDE_FILE_PATH`: the file being operated on
  - Hook input: JSON on stdin with tool details
- **Speaker Notes**: Explain each part. The matcher uses regex, so `Write|Edit` matches either.

### Slide 29 -- Blocking Hooks
- **Title**: "PreToolUse: The Safety Net"
- **Code block**:
  ```bash
  #!/bin/bash
  # safety-check.sh -- block dangerous commands
  INPUT=$(cat -)
  COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command // empty')

  if echo "$COMMAND" | grep -qE 'rm -rf|DROP TABLE|format'; then
    echo '{"decision": "block", "reason": "Dangerous command blocked by hook"}'
  else
    echo '{"decision": "allow"}'
  fi
  ```
- **Speaker Notes**: This is powerful for teams. Prevent accidental destructive operations. The hook sees the full command before it runs.

### Slide 30 -- Practical Hook Ideas
- **Title**: "Hooks You'll Actually Use"
- **Bullets**:
  - Auto-format: Run Prettier/ESLint after every file edit
  - Security scan: Block commits with secrets or API keys
  - Notification: Desktop alert when long task completes
  - Logging: Record all Claude actions for audit
  - Test runner: Auto-run related tests after file changes
- **Speaker Notes**: Start with auto-format -- it's the highest-value, lowest-risk hook.

### Slide 31 -- Live Demo
- **Title**: "Demo: Hooks in Action"
- **[DEMO PLACEHOLDER]**
- **Steps**:
  1. Add PostToolUse lint hook to settings.json
  2. Ask Claude to create a file with style issues
  3. Watch hook auto-fix the style
  4. Add PreToolUse safety hook
  5. Ask Claude to run a "dangerous" command -- watch it get blocked
- **Speaker Notes**: 5-minute demo. Pre-prepare the hook scripts.

### Slide 32 -- Hands-On Time
- **Title**: "Your Turn: Add a Hook"
- **Bullets**:
  - Create `.claude/settings.json` in your project
  - Add the PostToolUse ESLint hook (code on previous slide)
  - Test it: ask Claude to write a file, verify auto-lint fires
  - CHECKPOINT: You see ESLint output after Claude edits a file
- **Time**: 5 minutes
- **Speaker Notes**: Have the JSON snippet ready to paste. Common issue: file path for settings.json.

---

## SECTION 5: Slash Commands (Slides 33-38, ~7 min presentation + 3 min hands-on)

### Slide 33 -- Section Header
- **Title**: "Step 4: Slash Commands -- Your Custom Toolkit"
- **Difficulty badge**: [Intermediate]
- **Time**: ~10 min

### Slide 34 -- What Are Slash Commands?
- **Title**: "Custom Commands for Repeatable Workflows"
- **Bullets**:
  - Markdown files in `.claude/commands/` (project) or `~/.claude/commands/` (global)
  - Invoke with `/command-name` in Claude Code
  - Template with `$ARGUMENTS` placeholder
  - Built-in examples: `/init`, `/compact`, `/review`
- **Visual**: File tree showing `.claude/commands/review.md`
- **Speaker Notes**: Think of them as saved prompts with superpowers. Team-shared via git.

### Slide 35 -- Creating a Command
- **Title**: "Example: /review Command"
- **Code block**:
  ```
  File: .claude/commands/review.md
  ---
  Review the following file for:
  1. Bugs and logic errors
  2. Security vulnerabilities (OWASP top 10)
  3. Performance issues
  4. Code style violations per our CLAUDE.md

  File to review: $ARGUMENTS

  Provide findings as a numbered list with severity
  (critical/warning/info) and suggested fixes.
  ```
- **Usage**: `/review src/auth/login.ts`
- **Speaker Notes**: The $ARGUMENTS gets replaced with whatever you type after the command name.

### Slide 36 -- More Command Ideas
- **Title**: "Commands Your Team Will Love"
- **Bullets**:
  - `/test-gen <file>` -- Generate unit tests for a file
  - `/explain <file>` -- Explain code for onboarding
  - `/migrate <description>` -- Generate a database migration
  - `/api-doc <endpoint>` -- Generate API documentation
  - `/security-scan` -- Run security review on recent changes
  - `/changelog` -- Generate changelog from recent commits
- **Speaker Notes**: The best commands encode tribal knowledge. "How does our team do X?" becomes a command.

### Slide 37 -- Live Demo
- **Title**: "Demo: Creating and Using Slash Commands"
- **[DEMO PLACEHOLDER]**
- **Steps**:
  1. Create `.claude/commands/` directory
  2. Write `review.md` command file
  3. Use `/review src/index.ts` in Claude Code
  4. Show the structured review output
- **Speaker Notes**: 4-minute demo. Quick and impactful.

### Slide 38 -- Hands-On Time
- **Title**: "Your Turn: Create a Slash Command"
- **Bullets**:
  - Create `.claude/commands/` in your project
  - Write at least one command (review, test-gen, explain, or your own)
  - Test it with `/your-command <argument>`
  - CHECKPOINT: Your custom command works and produces useful output
- **Time**: 3 minutes
- **Speaker Notes**: Fast exercise. They have the pattern from the demo.

---

## BREAK (Slide 39, ~5 min)

### Slide 39 -- Break
- **Title**: "5-Minute Break"
- **Bullets**:
  - Stretch, grab a drink
  - Caught up? Explore: `claude --help`
  - Falling behind? Grab an assistant
- **Visual**: Coffee cup illustration
- **Speaker Notes**: Use this time to check on anyone struggling. Reset energy for the advanced section.

---

## SECTION 6: Agent Teams (Slides 40-46, ~15 min presentation/demo)

### Slide 40 -- Section Header
- **Title**: "Step 5: Agent Teams -- Multi-Agent Orchestration"
- **Difficulty badge**: [Advanced]
- **Time**: ~15 min

### Slide 41 -- The Scaling Problem
- **Title**: "When One Agent Isn't Enough"
- **Bullets**:
  - Context windows have limits
  - Some tasks have independent parallel subtasks
  - Research and implementation can happen simultaneously
  - Complex refactors touch dozens of files
- **Visual**: Single agent struggling vs. team of agents cooperating
- **Speaker Notes**: This is the frontier. Most people haven't seen this yet, even experts.

### Slide 42 -- How Agent Teams Work
- **Title**: "Orchestration Model"
- **Visual**: Diagram:
  - Lead Agent (coordinator)
    - -> Worker Agent 1 (research)
    - -> Worker Agent 2 (implementation)
    - -> Worker Agent 3 (testing)
  - Communication: TaskCreate, TaskUpdate, SendMessage
- **Bullets**:
  - Lead agent breaks down the problem
  - Creates tasks with dependencies
  - Worker agents execute in parallel
  - Results flow back to lead for integration
- **Speaker Notes**: Think project manager + specialists. The lead doesn't do all the work -- it delegates.

### Slide 43 -- Task System
- **Title**: "Coordination Primitives"
- **Code block**:
  ```
  TaskCreate  -- Define a subtask with description + dependencies
  TaskUpdate  -- Mark tasks in_progress / completed
  TaskList    -- See all tasks and their status
  TaskGet     -- Get full details of a specific task
  SendMessage -- Communicate between agents
  ```
- **Speaker Notes**: These are the built-in tools agents use to coordinate. You don't write this code -- Claude Code manages it when you use the Agent tool.

### Slide 44 -- When to Use Agent Teams
- **Title**: "Use When... / Skip When..."
- **Two columns**:
  - USE: Large refactors (10+ files), research-heavy tasks, parallel independent work, code generation + test generation simultaneously
  - SKIP: Single-file edits, quick questions, small projects, tasks with heavy dependencies (serial work)
- **Speaker Notes**: Don't over-engineer. Most tasks don't need multi-agent. But when they do, it's transformative.

### Slide 45 -- Live Demo
- **Title**: "Demo: Agent Team Refactoring"
- **[DEMO PLACEHOLDER]**
- **Scenario**: "Refactor this Express app: convert 5 route files from callbacks to async/await, update tests, update documentation"
- **What to show**:
  1. Lead agent analyzes the codebase
  2. Creates tasks for each file + tests + docs
  3. Worker agents pick up tasks in parallel
  4. Progress updates in real-time
  5. Lead agent verifies and integrates
- **Speaker Notes**: 8-minute demo. This is the wow moment. Pre-prepare the demo project. Have a recording as backup in case of network issues.

### Slide 46 -- Think-Pair-Share
- **Title**: "Your Turn to Think"
- **Bullets**:
  - Think of a task from YOUR real work that would benefit from agent teams
  - Share with your neighbor (2 minutes)
  - We'll hear 2-3 examples
- **Speaker Notes**: This bridges the abstract to the concrete. Helps them see real applications.

---

## SECTION 7: Hands-On Project (Slides 47-50, ~40 min hands-on)

### Slide 47 -- Section Header
- **Title**: "Mission: Build It"
- **Difficulty badge**: [Beginner] to [Advanced]
- **Time**: ~40 min

### Slide 48 -- Project Overview
- **Title**: "Your Mission"
- **Bullets**:
  - Clone the starter project (instructions on screen)
  - Use Claude Code to build features, configure tools, and ship
  - Three checkpoints -- go as far as you can
  - Assistants are roaming -- ask for help
- **Visual**: Project architecture diagram
- **Speaker Notes**: Read the checkpoint descriptions. Set the timer visible on screen.

### Slide 49 -- Checkpoints
- **Title**: "Checkpoints"
- **Three boxes**:
  - **CP1 [Beginner]** (15 min): Write CLAUDE.md, implement core feature with Claude Code
  - **CP2 [Intermediate]** (10 min): Add hooks (auto-lint), create a slash command
  - **CP3 [Advanced]** (10 min): Multi-file refactor, test generation, agent-style workflow
- **Bullets**:
  - Everyone should reach CP1
  - CP2 is the target for most
  - CP3 is the stretch goal
- **Speaker Notes**: Start the 40-minute timer. Circulate actively. Check in at 15 and 30 minutes.

### Slide 50 -- Progress Board
- **Title**: "Progress"
- **Visual**: Three columns (CP1, CP2, CP3) where names/counts are tracked
- **Speaker Notes**: Update this live as people report completion. Creates momentum and friendly competition.

---

## SECTION 8: Showcase & Wrap-Up (Slides 51-55, ~10 min)

### Slide 51 -- Showcase
- **Title**: "Show & Tell"
- **Bullets**:
  - 2-3 volunteers: 60 seconds each
  - What did you build?
  - What surprised you?
- **Speaker Notes**: Pick volunteers during the hands-on phase. Prioritize diverse experiences (beginner success story + expert discovery).

### Slide 52 -- Key Takeaways
- **Title**: "What You Learned Today"
- **Bullets** (with checkmarks):
  - Install Claude Code and authenticate
  - CLAUDE.md: persistent, team-shared AI instructions
  - Hooks: automated quality checks and safety nets
  - Slash commands: repeatable custom workflows
  - Agent teams: multi-agent orchestration for complex tasks
- **Speaker Notes**: Rapid recap. Point to each as you say it. "You now have a complete AI-powered development toolkit."

### Slide 53 -- Your Homework
- **Title**: "What to Do Monday Morning"
- **Bullets**:
  1. Add a CLAUDE.md to your main project at work
  2. Set up one hook (start with auto-lint)
  3. Create one slash command your team will use
  4. Share your CLAUDE.md with your team -- commit it to git
- **Speaker Notes**: Concrete next steps. The CLAUDE.md is the highest-impact action they can take.

### Slide 54 -- Resources
- **Title**: "Keep Learning"
- **Bullets**:
  - Docs: docs.anthropic.com/claude-code
  - GitHub: github.com/anthropics/claude-code
  - Community: Discord / forum links
  - This workshop repo: [QR code]
  - Example CLAUDE.md files: [QR code]
- **Visual**: Two QR codes side by side
- **Speaker Notes**: The workshop repo has all exercises, solutions, and reference material.

### Slide 55 -- Thank You
- **Title**: "Go Build Amazing Things"
- **Bullets**:
  - Thank you for your time and energy
  - Thanks to the assistants
  - Feedback form: [QR code]
  - Questions? Find me after or email [contact]
- **Visual**: QR code for feedback form
- **Speaker Notes**: End strong. "You now have an AI teammate that knows your codebase, follows your rules, and scales with your ambition. Go use it."

---

## Slide Design Guidelines

### Visual Theme
- **Background**: Dark (charcoal/navy) -- matches terminal aesthetic
- **Text**: White primary, light blue for emphasis, green for code
- **Code font**: JetBrains Mono or Fira Code
- **Body font**: Inter or system sans-serif
- **Max bullets per slide**: 5
- **Max words per bullet**: 12

### Demo Slides
- All demo placeholder slides should have:
  - Large "LIVE DEMO" label
  - Bullet list of steps (for backup if demo fails)
  - Pre-recorded video backup option noted in speaker notes

### Accessibility
- Minimum font size: 24pt for body, 18pt for code
- High contrast ratios (WCAG AA minimum)
- No color-only indicators -- use text labels too
- Code blocks should be syntax-highlighted

### Timing Annotations
| Slide Group | Slides | Time |
|-------------|--------|------|
| Welcome & Orientation | 1-8 | 10 min |
| Installation | 9-14 | 15 min |
| CLAUDE.md | 15-24 | 20 min |
| Hooks | 25-32 | 15 min |
| Slash Commands | 33-38 | 10 min |
| Break | 39 | 5 min |
| Agent Teams | 40-46 | 15 min |
| Hands-On Project | 47-50 | 40 min |
| Wrap-Up | 51-55 | 10 min |
| **Total** | **55** | **120 min** |
