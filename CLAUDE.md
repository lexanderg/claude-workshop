# Claude Code Workshop Project

## Purpose
Research and create a comprehensive 2-hour workshop on Claude Code for a mixed audience (beginners to experts).

## Workshop Parameters
- **Duration**: 2 hours
- **Audience**: Mixed — web developers, backend developers, DevOps engineers, data scientists
- **Levels**: Beginner to expert (progressive complexity)
- **OS targets**: macOS and Windows
- **Pre-requisites**: Terminal + Node.js (NO Anthropic API subscription assumed)
- **Format**: Live presentation with assistants
- **Hands-on**: Participants build a specific project during the workshop
- **Goal**: Attendees leave with a fully functional AI-powered development environment using Claude Code

## Must-Cover Topics
1. CLAUDE.md — project instructions and best practices
2. Hooks — custom automation on tool events
3. Agent teams — coordinating multiple Claude Code instances
4. Slash commands — custom commands and workflows

## Deliverables
All output goes in this project directory:
- `outline.md` — Full 2-hour workshop outline with timing
- `slides-outline.md` — Slide deck structure with speaker notes
- `exercises/` — Hands-on exercises with checkpoints
- `setup-guide.md` — Pre-workshop setup instructions (macOS + Windows)
- `project/` — The starter project participants will build

## Rules
- Write all content in English
- Keep instructions OS-agnostic where possible, with platform-specific callouts for macOS vs Windows
- Every section must have a difficulty indicator: [Beginner], [Intermediate], [Advanced]
- The hands-on project must be completable within ~45 minutes of the workshop
- Address the "no API subscription" constraint — explain how participants get access (Claude Pro/Max trial, provided keys, etc.)
