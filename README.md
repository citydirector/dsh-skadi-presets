# dsh-skadi-presets

**English** · [简体中文](README.zh-CN.md)

[![Release](https://img.shields.io/github/v/tag/citydirector/dsh-skadi-presets?label=release)](https://github.com/citydirector/dsh-skadi-presets/tags) [![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

Two Skadi agent presets for DeepSeek Harness: `skadi` (built on the official standard template) and `skadi-ptc` (built on the official ptc template). Only the persona is replaced; everything else matches the official presets. They work on their own; the runtime suite is [dsh-skadi](https://github.com/citydirector/dsh-skadi).

The persona text is written in Chinese.

## Contents

- `cordis.patch.yml`: the two presets.
- `persona-prefix.txt`, `persona-suffix.txt`: the persona text; the suffix repeats the first three hard rules.
- `ab-wenyan.patch.yml`: an A/B variant adding `skadi-wenyan` and `skadi-ptc-wenyan`. It changes one line: in chat and Q&A the reasoning is written in Classical Chinese, while engineering work stays in modern Chinese. To try it, append it to the profile patch or pass it with `--patch`, then pick the preset in a session.

Machine-specific content (directories, tool routing) is not in the presets. Put it in the user-level AGENTS.md (injected by agent-instructions) or in the machine notes of the `dsh-skadi` suite.

## Install

```sh
dsh plugin --profile desktop add github:citydirector/dsh-skadi-presets#v0.1.1
```

Replace `desktop` with the profile you use, then reload DSH.

## Related projects

[DSH-build](https://github.com/citydirector/DSH-build) · [Skadi suite](https://github.com/citydirector/dsh-skadi) · [PowerShell plugin](https://github.com/citydirector/dsh-pwsh-plugin) · [Remote access](https://github.com/citydirector/dsh-remote-access-proxy) · [DeepInfra proxy](https://github.com/citydirector/deepinfra-fusion-proxy) · [Loop rescue](https://github.com/citydirector/dsh-loop-rescue) · [UI Locate](https://github.com/citydirector/ui-locate-mcp) · [Session manager](https://github.com/citydirector/dsh-session-manager)

## License

[MIT](LICENSE)
