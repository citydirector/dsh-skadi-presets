# dsh-skadi-presets

[English](README.md) · **简体中文**

[![Release](https://img.shields.io/github/v/tag/citydirector/dsh-skadi-presets?label=release)](https://github.com/citydirector/dsh-skadi-presets/tags) [![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

`skadi` 和 `skadi-ptc` 分别沿用 DeepSeek Harness 的普通模式和 PTC 工具列表，使用中文人设。两个预设均禁用插件市场，可独立于 [Skadi 运行时套组](https://github.com/citydirector/dsh-skadi)使用。

## 内容

- `cordis.patch.yml`：两个预设。
- `persona-prefix.txt`、`persona-suffix.txt`：人设原文；末尾重复前三条硬约束。

机器相关的内容（目录、工具路由）不在预设里：写进用户级 AGENTS.md（由 agent-instructions 注入），或 `dsh-skadi` 套组的本机说明。

## 选择版本

DSH `>=0.4.1-alpha.1 <0.5.0-0` 使用 `v0.2.0`。该版本需要宿主提供 `@deepseek-ai/dsh-tool-cua`。

DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.0 <=0.4.0-rc.1` 继续使用 `v0.1.6`，安装时将下方命令的标签换为 `v0.1.6`。两个范围均不匹配时，请先升级宿主。

## 安装

```sh
dsh plugin --profile desktop add github:citydirector/dsh-skadi-presets#v0.2.0
```

将 `desktop` 换成目标配置名。迁移前先备份自定义配置。若配置中已内嵌 `skadi` 或 `skadi-ptc`，先合并自定义项，确保每个 ID 只定义一次。保留其他预设及其依赖。已单独保存的插件列表也要同步补齐新条目。

重载 DSH，分别新建会话。启用原生电脑操作后，普通模式提供 `cua_run_code`，PTC 模式在 `run_code` 内提供 `tools.cua`。两个预设都包含 `cordis_inspect`。详见[上游迁移指南](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.4.1-alpha.1/docs/upgrade-guide/v0.4.1-alpha.1/cua-preset-tools/guide.zh.md)。

## 相关项目

[DSH-build](https://github.com/citydirector/DSH-build) · [Skadi 套组](https://github.com/citydirector/dsh-skadi) · [PowerShell 插件](https://github.com/citydirector/dsh-pwsh-plugin) · [远程访问](https://github.com/citydirector/dsh-remote-access-proxy) · [DeepInfra 代理](https://github.com/citydirector/deepinfra-fusion-proxy) · [循环救援](https://github.com/citydirector/dsh-loop-rescue) · [UI Locate](https://github.com/citydirector/ui-locate-mcp) · [会话管理](https://github.com/citydirector/dsh-sessionctl)

## 许可证

[MIT](LICENSE)
