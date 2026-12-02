# Lessons

## Git attribution
- **Rule:** Never add a `Co-Authored-By: Claude` trailer to commits or a "Generated with Claude Code" footer to PRs in this repo. The user doesn't want Claude listed as a contributor on GitHub.
- **Check before pushing:** `git log --format=%B <range>` must show no Claude co-author line. Reword any unpushed commit that has one.
