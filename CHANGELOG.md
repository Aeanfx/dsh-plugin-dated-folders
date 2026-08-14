# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

- Nothing yet.

## [0.1.1] - 2026-08-14

### Fixed

- `Config` now defaults to `{}`, so a composition row without an explicit `config:` mounts cleanly (previously the loader passed `undefined` and zod rejected it with "invalid config: expected object, received undefined").
- `apply` now falls back to the built-in rule text when `section` is absent — zod v4's outer `.default({})` does not re-validate inner defaults, so the section text is resolved at apply time with `config.section ?? DEFAULT_SECTION`.

## [0.1.0] - 2026-08-14

### Added

- Initial release: `dated-folders:policy` system-prompt section (order 55)
- Default rule: generated files go into `YYYY-MM-DD_<描述>` folders (description ≤ 10 bytes)
- `section` config to override the rule text per deployment
- Publishable npm package (`dsh-plugin-*` community naming), MIT license

## Acknowledgments

This plugin was fully produced by the DeepSeek Harness AI agent in an interactive session — idea, architecture, code, tests, documentation, and publishing workflow. A human only assisted with operations the agent cannot perform: account creation, web uploads, and interactive two-factor-authenticated `npm login` / `npm publish`. See the README for the full note.