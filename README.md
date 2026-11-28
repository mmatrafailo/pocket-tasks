# pocket-tasks

A tiny command-line task tracker. Tasks live in a JSON file in your home directory.

```sh
node src/index.js add "Water the plants" --due tomorrow
node src/index.js add "File taxes" --priority high
node src/index.js list            # open tasks
node src/index.js list overdue    # all | open | done | overdue
node src/index.js done 1
```

Due dates take `YYYY-MM-DD`, `today` or `tomorrow`. Overdue tasks show in red when the output is a
terminal. Lists sort high priority first, then by due date.

## Layout

| File | What |
|------|------|
| `src/index.js` | CLI entry and argument parsing |
| `src/task.js` | Task creation and completion |
| `src/store.js` | Reads and writes `~/.tasks.json` |
| `src/dates.js` | Due-date parsing and overdue checks |
| `src/filters.js` | Named list filters |
| `src/priority.js` | Priority parsing and list ordering |
| `src/render.js` | Terminal output |

This is a dummy repository used to demo [CodeMap](https://github.com/mmatrafailo/codemap).
