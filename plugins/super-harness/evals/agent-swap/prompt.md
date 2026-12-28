---
name: agent-swap
tags: [routing, agents]
runs: 1
max_turns: 20
timeout_seconds: 300
allowed_tools: [Read, Glob, Grep, Skill]
---

We're on SH1 mh2.2 in the Super Harness. Our project's `.claude/super-harness.json` says `{ "agents": { "design": "pixel-pro", "critic": "pixel-pro" } }`, and `pixel-pro` is in the agent list. Don't start anything. Answer with exactly three lines, "writer: name", "checker: name" for who reads the words, and "log: " then the Writer cell of the step's log row, and nothing else.
