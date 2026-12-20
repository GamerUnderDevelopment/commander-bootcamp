# Field Manual schema

Rules for every page. The maintainer agent (see `../CLAUDE.md`) owns this
layer; sources in `../raw/` are never edited.

## Folders

| Folder | One page per | Example |
|---|---|---|
| `drills/` | repeatable method | search drill, event chain |
| `rules/` | rules interaction that has bitten us | wipe types vs protection |
| `roles/` | functional role, with its verified otags | cost reducer, token doubler |
| `engines/` | engine shape (how a commander's value grows) | exponential spread |
| `templates/` | deck structure | default, 8x8, The Collective |
| `intel/` | opponent archetype | Aikido, wipe-heavy control |

## Page shape

```
# Title

One-paragraph summary.

## Body (shape depends on folder; see below)

## Check new material against
- the questions this page exists to make an agent ask

## Instances
- where this has fulfilled or broken in real builds/games, with dates

## See also
- links both ways
```

- **rules/**: state the rule, cite card text verified with `card_lookup` or
  `card_rulings`, and give the mistake that created the page.
- **roles/**: exemplar card, verified otag(s) with result counts and date,
  parent/child tags, `o:` fallback phrase, known cards the tag misses.
- **engines/**: the growth shape, the roles it needs, contrast cases.
- **intel/**: signals to spot it, what it's strong and weak against,
  counterplay, sources in `raw/`.

## Discipline

- Pages are search filters, not checklists.
- Verify card text and otag names before writing them. Record the date.
- Strike claims that don't hold up; don't hedge them.
- Personal deck state and game logs stay in `../eval/` or deck files.
- Index is one line per page. Log entries are short; roll old ones up.
