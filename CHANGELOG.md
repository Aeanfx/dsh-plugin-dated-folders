# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

- Nothing yet.

## [0.1.0] - 2026-08-14

### Added

- Initial release: `dated-folders:policy` system-prompt section (order 55)
- Default rule: generated files go into `YYYY-MM-DD_<描述>` folders (description ≤ 10 bytes)
- `section` config to override the rule text per deployment
- Publishable npm package (`dsh-plugin-*` community naming), MIT license
