# Repo Hunt

![Repo Hunt banner](assets/repo-hunt-banner.svg)

Repo Hunt is an AI agent skill for finding trustworthy GitHub repositories, open-source packages, libraries, frameworks, SDKs, and developer tools. It helps Claude Code, Codex, Cursor, and other coding agents compare repositories by fit, maintenance, adoption integrity, quality, license risk, and community evidence instead of ranking by stars alone.

Use it when you need to choose the best package for a project, compare open-source alternatives, validate whether a popular GitHub repository is actually maintained, or find company-friendly options with clear license warnings.

## Why Repo Hunt

Most repository searches overvalue popularity. Stars, trending lists, and package downloads are useful signals, but they can be stale, noisy, inflated, or disconnected from real production usage.

Repo Hunt uses a lightweight adversarial workflow:

- **Scout** finds candidate repositories from GitHub, package registries, docs, and web results.
- **Challenger** pressure-tests the shortlist for stale maintenance, poor fit, weak governance, license risk, suspicious popularity signals, and missed alternatives.
- **Curator** reconciles the evidence into ranked recommendations with caveats and confidence.

## Example Prompts

```text
/repo-hunt best React data table library
/repo-hunt Python CLI framework with strong docs
/repo-hunt local vector database for offline RAG --depth deep
/repo-hunt open-source auth service for a SaaS product --license commercial-friendly
/repo-hunt compare npm request validation packages
```

## Scoring Model

Repo Hunt scores candidates across five evidence categories:

| Category | Weight | What It Checks |
| --- | ---: | --- |
| Fit | 35 | Matches the user need, API shape, supported use cases, docs, examples, and project scope |
| Maintenance/support | 25 | Recent commits, releases, issue response, PR activity, and maintainer presence |
| Adoption/community | 15 | Stars, forks, watchers, contributors, dependents, downloads, topic visibility, and popularity integrity |
| Project quality | 15 | Docs, tests, CI, examples, security posture, release process, and license file |
| External validation | 10 | Credible mentions from users, Hacker News, Reddit, blogs, and ecosystem reputation |

License is handled separately as a warning or gate, not hidden inside the numeric score.

## Popularity Integrity

Repo Hunt treats stars and downloads as weak evidence unless they are corroborated by other signals:

- Healthy fork-to-star and watcher-to-star ratios.
- Real contributors beyond the maintainers.
- Active releases, issues, pull requests, and support discussions.
- Package dependents or credible downstream users.
- Community discussion that matches the claimed popularity.

When a repository has a high star count but weak engagement signals, Repo Hunt downgrades adoption confidence and explains what evidence would clear the concern. It flags suspicious popularity as a risk signal, not an accusation, unless there is direct evidence of manipulation.

## License Filtering

```text
/repo-hunt <query> [--license warn|commercial-friendly|permissive|strict]
```

- `warn`: report license status and risks without filtering.
- `commercial-friendly`: prefer permissive options and warn strongly on restrictions.
- `permissive`: prefer MIT, Apache-2.0, BSD, ISC, and similar licenses.
- `strict`: exclude candidates that do not satisfy the stated license requirement or whose license cannot be determined.

Repo Hunt does not provide legal advice. Company adoption still needs normal legal or compliance review.

## Install

### No-clone skill install

Install Repo Hunt into Claude Code, Codex, Cursor, or all three without cloning the repo:

```bash
npx repo-hunt install --platform claude
npx repo-hunt install --platform codex
npx repo-hunt install --platform cursor
npx repo-hunt install --platform all
```

Use `--force` to replace an existing installed copy:

```bash
npx repo-hunt install --platform all --force
```

The installer writes the skill to user-level agent skill directories:

| Platform | Destination |
| --- | --- |
| Claude Code | `~/.claude/skills/repo-hunt` |
| Codex | `~/.agents/skills/repo-hunt` |
| Cursor | `~/.cursor/skills/repo-hunt` |

### Claude Code plugin marketplace

After this repo is registered as a Claude Code marketplace, install the namespaced plugin skill:

```text
/plugin marketplace add heyjello/repo-hunt
/plugin install repo-hunt@repo-hunt
```

The skill is then available as `/repo-hunt:repo-hunt`.

### OpenAI Codex plugin marketplace

Register this repo as a Codex marketplace:

```bash
codex plugin marketplace add heyjello/repo-hunt
```

Then open the plugin browser and install `repo-hunt`:

```text
/plugins
```

### Cursor GitHub import or plugin

Cursor can import agent skills from GitHub repository links:

1. Open **Cursor Settings -> Rules**.
2. In **Project Rules**, choose **Add Rule**.
3. Select **Remote Rule (Github)**.
4. Enter `https://github.com/heyjello/repo-hunt`.

This repo also includes `.cursor-plugin/plugin.json` so it can be submitted to the Cursor plugin marketplace or imported into a team marketplace.

### Direct clone fallback

If you want a local editable copy instead of a package or marketplace install:

```bash
git clone https://github.com/heyjello/repo-hunt.git ~/.agents/skills/repo-hunt
```

The runtime skill is in `SKILL.md`, with supporting references in `references/`.

## Compatibility

Repo Hunt is designed to work as a portable agent skill:

- Claude Code
- Codex
- Cursor
- Other environments that can read a `SKILL.md` instruction file

When separate subagents are unavailable, run Scout, Challenger, and Curator sequentially in one model context.

## Evaluation Cases

The repository includes pressure cases in `evals/repo-hunt-pressure-cases.md` to test common failure modes:

- Ranking by stars alone.
- Ignoring company license risk.
- Missing stronger alternatives.
- Overtrusting package downloads.
- Failing to lower confidence when evidence is thin.
- Treating suspicious popularity as a proven fake-star accusation.

## Keywords

GitHub repository search, repository ranking, open-source package comparison, AI agent skill, Claude Code skill, Codex skill, Cursor skill, developer tools, package recommendation, license compliance, open-source evaluation, fake stars, popularity integrity.
