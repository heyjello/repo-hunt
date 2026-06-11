# Contributing

Repo Hunt is a compact agent skill. Keep changes focused on improving repository search, scoring, evidence quality, portability, or evaluation coverage.

## Guidelines

- Keep `SKILL.md` concise and task-focused.
- Put detailed scoring, search, output, or portability guidance in `references/`.
- Add or update pressure cases in `evals/` when changing behavior.
- Do not add generated workspace notes, local planning docs, or agent-specific adapter folders.
- Do not treat suspicious popularity as proof of manipulation without direct evidence.

## Validation

Before proposing a change, validate the skill structure with Anthropic's skill validator when available:

```bash
python scripts/quick_validate.py path/to/repo-hunt
```

If packaging the skill, package from a clean copy that excludes `.git`.
