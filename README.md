# GitHub hello example

一个最小 DSH 插件 bundle 示例：注册 `github_hello` 工具，返回一句问候。没有第三方依赖、构建步骤、网络请求或文件写入。

## 功能

- 工具名：`github_hello`
- 参数：`name`（可选字符串，缺省时为 `DSH`）
- 返回：`Hello, <name>! This greeting comes from the DSH GitHub example plugin.`
- 支持 DSH：`^0.4.0-rc.1`

## 安装

在 DSH 的 **插件 → 添加插件** 中输入：

```text
github:SUN4562/didactic-bassoon
```

或在命令行执行：

```sh
dsh plugin --profile desktop add github:SUN4562/didactic-bassoon
```

## 使用

安装并启用后，在对话中让模型调用 `github_hello` 工具，例如：

```text
用 github_hello 工具向 Ada 问好。
```

预期结果为：

```text
Hello, Ada! This greeting comes from the DSH GitHub example plugin.
```

## 文件

- `package.json`：bundle 清单、显示资源导出和 DSH 版本要求
- `cordis.patch.yml`：向 profile 插入 `github-hello-example` 行
- `index.js`：注册 `github_hello` 工具
- `locale/en.json`、`locale/zh.json`：英文和中文的标题、说明
- `icon.svg`：插件图标
