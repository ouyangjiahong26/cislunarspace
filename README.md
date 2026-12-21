English | [简体中文](README.zh-CN.md)

<div align="center">

# Cislunar Space Guide

A knowledge base covering the core concepts, orbital mechanics, and engineering practice of cislunar space

[Read online](https://cislunarspace.cn/en/) | [Source code](https://github.com/ouyangjiahong26/cislunarspace) | [Report an issue](https://github.com/ouyangjiahong26/cislunarspace/issues)

</div>

## About the Project

Cislunar space generally refers to the space beyond geostationary orbit out to the lunar surface, including far-Earth space, the Earth-Moon transfer region, and lunar space. Unlike low Earth orbit, spacecraft in this region are simultaneously affected by the gravity of the Earth, the Moon, and the Sun, so their orbits cannot be described by the two-body Kepler model alone. Libration points, resonant orbits, and low-energy transfer corridors are therefore central objects of mission design. Understanding this dynamical environment is the foundation of lunar exploration programs, crewed lunar landing, and deep-space logistics.

The site is aimed at students, researchers, and engineers who want a systematic understanding of the field. It starts with spatial scope and environmental characteristics, then moves progressively into orbit families, transfer design, and engineering practice, and provides terminology, data, and algorithm tools for reference.

This project maintains the cislunarspace.cn main site as an open-source repository. Both the knowledge base content and the site code live in this repository.

## Content Organization

The recommended study order progresses from introductory to advanced material:

| Section | Content | Entry |
| --- | --- | --- |
| What Is Cislunar Space | Spatial scope, environmental characteristics, and strategic value | [Read](https://cislunarspace.cn/en/what-is-cislunarspace/) |
| Background | Fundamental derivations in mechanics, mathematics, and optimal control | [Read](https://cislunarspace.cn/en/background/) |
| Cislunar Orbits | Three-body dynamics, NRHO, DRO, Halo orbits, and transfer corridors | [Read](https://cislunarspace.cn/en/cislunar-orbits/) |
| Research Frontiers and Engineering | Research directions, academic institutions, journals and conferences, and major missions | [Read](https://cislunarspace.cn/en/research-frontiers/) |

Beyond the main track, the site provides two reference entry points:

- Glossary: Chinese-English entries covering dynamics, orbits, navigation, and other categories, located in [`web/glossary/`](web/glossary/) and [`web/en/glossary/`](web/en/glossary/).
- Resources and Tools: an index of ephemerides, gravity field models, datasets, and algorithm libraries, see [Resources and Tools](https://cislunarspace.cn/en/resources-tools/).

The site also provides an AI Q&A entry based on the full knowledge base, see [AI Assistant](https://cislunarspace.cn/en/ai-chat).

## Repository Structure

| Path | Purpose |
| --- | --- |
| [`web/`](web/) | VuePress site, theme, build scripts, and knowledge base content |
| [`.github/`](.github/) | Issue and PR templates, GitHub Actions workflows |
| [`admin/`](admin/) | Local content manager |
| [`docs/`](docs/) | Architecture decisions, internal collaboration conventions, and audit records |
| [`scripts/`](scripts/) | Content validation and maintenance scripts |

For local development and check commands, see the [development guide](docs/internal/develop.md). For domain vocabulary and taxonomy conventions, see [`GLOSSARY.md`](GLOSSARY.md). For architecture decisions, see [`docs/adr/`](docs/adr/).

## Contributing

Contributions through Issues and Pull Requests are welcome. This repository follows a proposal-first workflow: open an Issue proposal before writing code, and wait for a maintainer response before starting. Small changes, such as typos or obvious bugs with a single clear fix, may be submitted directly as a PR.

For the contribution process, templates, labels, and progress board, see [CONTRIBUTING.md](CONTRIBUTING.md). When using AI to generate an Issue or PR, add the marker required by [`AGENTS.md`](AGENTS.md). For body and commit message conventions, see the Body Writing Conventions section of `CONTRIBUTING.md`.

README and CONTRIBUTING are maintained in English and Simplified Chinese. Translations into other languages are welcome as PRs, and the maintainers only keep the English and Chinese versions in sync.

The site provides Chinese and English versions, with Chinese at the root path and English under `/en/`. The repository does not maintain translations of the site into other languages; users who want them can translate on their own.

## License

This project is open source under the [Apache License 2.0](LICENSE).
