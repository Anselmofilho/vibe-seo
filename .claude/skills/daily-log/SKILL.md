# Daily Log

## Trigger
Activate with: "daily-log", "log", "update log", "daily update"

## Description
Updates the daily log in the Obsidian vault with activities, decisions, and progress from the current session.

## Process
1. Determine today's date (YYYY-MM-DD)
2. Read the Obsidian vault path from CLAUDE.md
3. Check if today's log file exists at: {vault}/07-Daily-Log/YYYY/MM/YYYY-MM-DD.md
4. If not, create it from the daily log template
5. Append session activities under appropriate sections

## Log Structure
```
# Daily Log -- YYYY-MM-DD

## Activities
- [ ] Activity description

## Decisions
- Decision and rationale

## Notes
- Any relevant observations

## Next Steps
- What to do next
```

## Rules
- Always ask the user before logging
- Group activities by type (content, technical, SEO, etc.)
- Include links to created/modified files
- Keep entries concise but informative
