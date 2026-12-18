# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`mcp-learning` is an early-stage learning repo for MCP (Model Context Protocol). It currently contains only a single Node.js starter script; there is no build step, linter, test framework, or dependencies yet.

## Layout

- `hello/` — standalone Node.js package (`package.json`, CommonJS, no dependencies).
  - `hello.js` — prints a greeting. Note `package.json` `"main"` points to `index.js`, which does not exist.
- `.gitignore` — ignores `node_modules` and `dist`.

## Commands

```
node hello/hello.js      # run the starter script
```

`npm test` in `hello/` is the npm placeholder and always fails; no tests exist.

## Git

- Default branch: `main`, remote `origin` → https://github.com/aqilrazakhan/mcp-learning.git
