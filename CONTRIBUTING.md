English | [简体中文](CONTRIBUTING.zh-CN.md)

# Contributing Guide

Thank you for your interest in the Cislunar Space Guide (cislunarspace). Contributions are welcome: reporting bugs, proposing features, adding or correcting knowledge content (long-form chapters, glossary entries, references), improving documentation and tests, and submitting code.

This repository follows a proposal-first workflow: open an Issue proposal before writing code, and wait for a maintainer response before starting. Small changes (typos, obvious bugs with a single clear fix) may be submitted directly as a PR. The [Body Writing Conventions](#body-writing-conventions) section below is the single source of truth for the prose of Issue and PR bodies. Workflow rules such as proposal-first, pending decisions, issue creation and the board, and comment conventions are in the `issue / PR / 评论的格式` section of [AGENTS.md](AGENTS.md). Issue categories, the label system, and the progress board are in this document.

Technical discussions focus on the matter at hand, not the person. By submitting, you agree to license your contribution under Apache 2.0, consistent with the repository. For AI-generated issues and PRs: prefix the title with the `[AI Generated]` marker (before the type tag) and state the tool on the first line of the body. Submissions without the correct marker are not accepted, and no further work or implementation is carried out on them.

## Opening an Issue

Before posting, search the site documentation, README, and existing Issues / PRs. If you find an existing thread, comment there instead of opening a new one.

Issues fall into five types. Each has its own template; choose one according to what you want to submit:

| Type | Purpose |
| --- | --- |
| Bug | Record a failure of existing expected behavior |
| Feature | Add or intentionally change observable behavior |
| Idea | An idea not yet committed to implementation but with potential for action |
| Research | Form a conclusion, evidence, or decision |
| Task | Clearly defined work that is neither Feature nor Bug |

Titles start with the type tag, followed by one sentence that states the object and purpose without describing a solution. Issues use `[FEAT]` / `[BUG]` / `[IDEA]` / `[RESEARCH]` / `[TASK]` (matching the chosen template; the template is prefilled). PRs use intent tags `[FEAT]` / `[FIX]` / `[DOC]` / `[TEST]` / `[CLEANUP]` / `[DEP]` (matching the kind). Priority, status, and other metadata do not go in the title; they are carried by board labels.

A title should also be readable at a glance: someone scanning a list should know what the ticket is about from the title alone.

Write the body as a complete narrative for collaborators who do not know the background of this change. Answer the question set embedded in the issue template paragraph by paragraph, and do not put details in collapsed sections. See [Body Writing Conventions](#body-writing-conventions) below for the question set and prose rules.

Questions about usage, exploratory ideas, and general discussion also go through Issues (choose the Idea or Research template); there is no separate discussion area. Points that require a maintainer decision should be listed separately in the body (pending decision). If they are later resolved in a PR, comment the decision on the Issue before merging (decisions are recorded on the Issue, not in the PR description).

## Opening a Pull Request

Create a branch. When your changes are ready, run `npm run lint` and `npm test` locally under `web/`. For changes involving site content or structure, also run `npm run check` (link, citation key, glossary entry frontmatter, category index, home page count, and glossary depth checks; the depth check fails when a Chinese entry body is under 150 characters). Then open a PR on GitHub targeting `master`. External contributors should fork first, while repository collaborators create a branch directly. The PR title carries an intent tag (see the title conventions above) and responds to the Issue title, with `Closes #NN` at the top (merging closes the Issue automatically; for terminal status changes see the progress board section). Fill in the body completely according to the question set embedded in the template and to [Body Writing Conventions](#body-writing-conventions). If the implementation differs from the Issue proposal, explain the reason in a separate paragraph. If the discrepancy cannot be reconciled, change Closes to Refs. One PR handles one thing. The body must pass before waiting for merge: reviewers check whether the body answers all questions and reads well, and authors fix missing parts before merge.

PRs targeting `master` are reviewed by cislunarspace-bot automatically. Passing the lint check is a merge gate, and merging uses squash (merge parameters are in `docs/agents/issue-tracker.md`). After submitting, wait for both lint and bot review: continue waiting for lint when the bot concludes mergeable, fix and push again when it requests changes without waiting for lint, and wait for a maintainer decision and re-review without pushing when the bot defers the decision to a maintainer.

## Translations

README and CONTRIBUTING are maintained in English and Simplified Chinese. The English files are the main files, `README.md` and `CONTRIBUTING.md`, and their Chinese versions are `README.zh-CN.md` and `CONTRIBUTING.zh-CN.md`. The repository maintains only these two languages over the long term. Users are welcome to translate these documents into other languages and submit a PR. Name translation files `README.<locale>.md` and `CONTRIBUTING.<locale>.md` with a BCP 47 locale code, such as `README.ja.md`, and add links in the language list at the top of the main files. Maintainers decide whether to merge each translation and do not promise to keep community translations synchronized with the English and Chinese versions. The website provides only Chinese and English versions; translations of the site into other languages are left to users themselves.

## Progress Board

Issue progress in this repository is tracked with `status::*` labels. The board is a GitHub issue view filtered by label, with columns in the following order:

| Status label | Meaning |
| --- | --- |
| `status::inbox` | New, awaiting triage |
| `status::backlog` | Confirmed, not scheduled |
| `status::ready` | Scheduled, ready to start |
| `status::in-progress` | In implementation |
| `status::in-review` | Awaiting review |
| `status::done` | Done (Issue closed normally) |
| `status::no-action` | No action (Issue closed and no longer followed up) |

Applying a status label to an Issue puts it in the matching view, and changing labels advances it. GitHub does not automatically remove old labels in the same scope, so changing status requires removing the old value and adding the new value in the same edit. Otherwise two status labels remain and label-filtered views become inaccurate. `status::done` and `status::no-action` are terminal states, corresponding to normal closure and no-action closure respectively (GitHub has no close reason field, so the status label carries it). A reopened Issue is switched back to `status::inbox`. Status changes (switching to a terminal state before closing, switching back to inbox on reopen, and switching to in-review when opening a PR) are performed by maintainers; the platform does not update labels automatically. Priority uses `priority::p0` through `priority::p3` labels and is optional. View URLs have the form `https://github.com/ouyangjiahong26/cislunarspace/issues?q=is%3Aissue+is%3Aopen+label%3A%22status%3A%3Ainbox%22`; replace the label name to switch columns.

Sister repositories [e2m2e](https://github.com/ouyangjiahong26/e2m2e) and [transfer-orbit-design](https://github.com/cislunarspace/transfer-orbit-design) are also on GitHub and each advances through its own labels. The shared Project board from ADR 0007 is not restored (see [ADR 0012](docs/adr/0012-migrate-back-to-github.md)); cross-repository work is tracked through each repository's label views.

## Body Writing Conventions

Issues, PRs, comments, and commit messages are written for collaborators to read, not for programs or the author alone. Assume the default reader knows the domain of this repository but not the background of this change: they should be able to understand what happened, why, and what they can do next from the body alone.

The body should answer a fixed set of questions instead of piling up parameters and decision names. A PR body answers: what problem does this change solve, and why is it worth doing; why was this approach chosen, and which alternatives were rejected; what actually changed, explaining the thread of changes in the order a collaborator would read the code; how it was verified, including the commands and tests run and their results; and where the collaborator can continue reading, including key files and follow-up work. An Issue body answers: what is the current state; what is expected; why it matters; and what investigation or ideas already exist. Templates present these questions in interrogative form. Answer them paragraph by paragraph without copying the questions into the body.

Write in plain Chinese declarative sentences, with each paragraph completing one whole idea and paragraphs connected logically. Where a coherent paragraph works, do not split it into subheadings and short sentences. Chains of subheadings with only one or two sentences each give readers fragments instead of understanding. When the content itself is short, state it directly. Do not announce at the start what you will say, and do not summarize at the end what you said.

Use special symbols sparingly. Use backticks only for things that need to be reproduced exactly, such as symbol names, commands, file paths, and code snippets. Do not use bold or quotation marks for narrative emphasis. Keep parentheses for genuine asides only, without nesting, and express ideas that need expansion as clauses. Explain a term in one sentence when it first appears instead of marking it with quotes or bold.

Do not put details in collapsed sections. All human-written text goes in the visible body. Collapsed sections are only for raw machine output, such as long logs, command output, and large data tables.

Keep the commit message title in the single-line Chinese conventional commits format. When writing a body beyond the title, use complete paragraphs that explain what was changed and why, without bullet lists. Small changes may have only a title.

For symbol and punctuation details, follow the writing requirements and implementation notes in [AGENTS.md](AGENTS.md) (no bold, no em dashes, no semicolons, no arrows, full-width punctuation, and curly quotes); this section does not repeat them.

AI-generated comments follow the same prose rules. Length follows the content: keep short matters short. Completeness means logical completeness, not word count.

Reviewers enforce these conventions: they check whether the PR body answers all questions and raise wording issues under the prose rules. Existing open PRs and issues are not retroactively edited for this convention, but open PR authors fix their bodies before merge. The writing conventions have no automated check. Existing hard rules such as title tags and linked Issues continue as before.

## Label System

Labels answer two independent questions: what is the intent of the change (`kind/*`) and which domain is substantively affected (`area/*`). Labeling is the maintainer's responsibility; contributors do not need to handle it.

A PR has exactly one `kind/*` label, recording the dominant intent:

| Label | Meaning |
| --- | --- |
| `kind/feature` | Add or intentionally change behavior |
| `kind/bug-fix` | Fix incorrect behavior |
| `kind/doc` | Documentation is the main intent |
| `kind/testing` | Only tests or test infrastructure are touched |
| `kind/cleanup` | Maintain or simplify without changing behavior (including refactoring) |
| `kind/dependency` | Update dependencies with no other dominant intent |

A PR has at least one `area/*` label, naming the persistent domain substantively affected: `area/content` (knowledge base chapters and tutorials), `area/glossary` (glossary entries), `area/references` (ref.bib and the citation key system), `area/web` (VuePress site, theme, and build pipeline), `area/ai-chat` (AI Q&A surfaces), `area/docs` (engineering documentation: ADR, GLOSSARY, agent conventions), `area/infra` (CI, deployment, and scripts).

The domain list is open: when existing descriptions truly cannot cover a new persistent domain, maintainers create `area/<kebab-case>`. Do not create a domain for a single PR, temporary matter, or individual.

Issues do not use kind labels; their category is carried by the label automatically applied by the template at creation (`type/*`, five types matching the five categories above). `area/*` is optional for Issues. `ready-for-agent`, `ready-for-human`, `needs-triage`, and `needs-info` are triage labels that record who a piece of work is assigned to and who is blocking it; they are orthogonal to the two label axes.
