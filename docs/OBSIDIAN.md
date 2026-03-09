# Obsidian Vault Setup

## Overview

vibe-seo includes an Obsidian vault template for managing your content workflow.

## Setup

1. Copy the vault template to your Obsidian vault location:
   ```bash
   cp -r obsidian-vault/ ~/Obsidian/my-project/
   ```

2. Open the folder in Obsidian

3. Install recommended plugins:
   - **Kanban** — Task board management
   - **Calendar** — Daily log navigation

4. Update the vault path in `CLAUDE.md`

## Vault Structure

| Folder | Purpose |
|--------|---------|
| 01-Inbox | Quick capture for ideas |
| 02-Projects | Larger project notes |
| 03-Blog | Draft and published post tracking |
| 04-Technical-Notes | Technical knowledge base |
| 05-SEO | Keyword research, link maps, strategy |
| 06-Meetings | Meeting notes |
| 07-Daily-Log | Daily activity logs |
| 08-Reports | Weekly/monthly reports |
| Templates | Reusable templates |

## Templates

### Daily Log Template
Use for daily session logging. Create files at `07-Daily-Log/YYYY/MM/YYYY-MM-DD.md`.

### Blog Post Template
Use when planning a new blog post. Includes SEO checklist.

### Weekly SEO Report Template
Use for weekly performance tracking.

## Integration with Claude Code

The `/daily-log` skill automatically creates and updates daily log files in the vault. Configure the vault path in `CLAUDE.md`.
