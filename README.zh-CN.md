# dsh-skadi-presets

[English](README.md) · **简体中文**

[![Release](https://img.shields.io/github/v/tag/citydirector/dsh-skadi-presets?label=release)](https://github.com/citydirector/dsh-skadi-presets/tags) [![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

DeepSeek Harness 的两个斯卡蒂预设：`skadi`（基于官方 standard 模板）和 `skadi-ptc`（基于官方 ptc 模板）。只换了人设，其余与官方一致。可以单独使用；运行时套组在 [dsh-skadi](https://github.com/citydirector/dsh-skadi)。

## 内容

- `cordis.patch.yml`：两个预设。
- `persona-prefix.txt`、`persona-suffix.txt`：人设原文；末尾重复前三条硬约束。
- `ab-wenyan.patch.yml`：A/B 变体，另加 `skadi-wenyan`、`skadi-ptc-wenyan`。只改一句：闲聊和问答时思维链用文言，工程内容仍用白话。要测时把它追加到 profile 的补丁或用 `--patch`，再在会话里选对应预设。

机器相关的内容（目录、工具路由）不在预设里：写进用户级 AGENTS.md（由 agent-instructions 注入），或 `dsh-skadi` 套组的本机说明。

## 安装

```sh
dsh plugin --profile desktop add github:citydirector/dsh-skadi-presets#v0.1.1
```

把 `desktop` 换成你使用的 profile，然后重载 DSH。

## 相关项目

[DSH-build](https://github.com/citydirector/DSH-build) · [Skadi 套组](https://github.com/citydirector/dsh-skadi) · [PowerShell 插件](https://github.com/citydirector/dsh-pwsh-plugin) · [远程访问](https://github.com/citydirector/dsh-remote-access-proxy) · [DeepInfra 代理](https://github.com/citydirector/deepinfra-fusion-proxy) · [循环救援](https://github.com/citydirector/dsh-loop-rescue) · [UI Locate](https://github.com/citydirector/ui-locate-mcp) · [会话管理](https://github.com/citydirector/dsh-session-manager)

## 许可证

[MIT](LICENSE)
