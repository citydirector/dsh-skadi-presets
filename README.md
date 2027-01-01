# dsh-skadi-presets

**English** · [简体中文](README.zh-CN.md)

[![Release](https://img.shields.io/github/v/tag/citydirector/dsh-skadi-presets?label=release)](https://github.com/citydirector/dsh-skadi-presets/tags) [![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

`skadi` and `skadi-ptc` use the standard and PTC tool lists from DeepSeek Harness with a Chinese persona. Both presets keep the plugin market disabled and work independently of the optional [Skadi runtime suite](https://github.com/citydirector/dsh-skadi).

## Contents

- `cordis.patch.yml`: the two presets.
- `persona-prefix.txt`, `persona-suffix.txt`: the persona text; the suffix repeats the first three hard rules.

Machine-specific content (directories, tool routing) is not in the presets. Put it in the user-level AGENTS.md (injected by agent-instructions) or in the machine notes of the `dsh-skadi` suite.

## Choose a version

Use `v0.2.0` with DSH `>=0.4.1-alpha.1 <0.5.0-0`. This release requires the host to provide `@deepseek-ai/dsh-tool-cua`.

For DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.0 <=0.4.0-rc.1`, keep `v0.1.6`. Pin that tag in the command below. Upgrade the host first if neither range matches.

## Install

```sh
dsh plugin --profile desktop add github:citydirector/dsh-skadi-presets#v0.2.0
```

Replace `desktop` with the target profile. Back up any customizations before migrating. If the profile defines `skadi` or `skadi-ptc` inline, reconcile those rows with the bundle so each ID has a single definition. Keep unrelated presets and their dependencies. A saved override of the plugin list also needs the new rows.

Reload DSH and create a new session for each preset. With native computer use enabled, `skadi` exposes `cua_run_code` and `skadi-ptc` exposes `tools.cua` inside `run_code`. Both include `cordis_inspect`. See the [upstream migration guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.4.1-alpha.1/docs/upgrade-guide/v0.4.1-alpha.1/cua-preset-tools/guide.md).

## Related projects

[DSH-build](https://github.com/citydirector/DSH-build) · [Skadi suite](https://github.com/citydirector/dsh-skadi) · [PowerShell plugin](https://github.com/citydirector/dsh-pwsh-plugin) · [Remote access](https://github.com/citydirector/dsh-remote-access-proxy) · [DeepInfra proxy](https://github.com/citydirector/deepinfra-fusion-proxy) · [Loop rescue](https://github.com/citydirector/dsh-loop-rescue) · [UI Locate](https://github.com/citydirector/ui-locate-mcp) · [Session manager](https://github.com/citydirector/dsh-sessionctl)

## License

[MIT](LICENSE)
