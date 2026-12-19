# 发布流程

## 1. 更新发布说明

编辑项目根目录下的 `Release.md`，写入本版本的变更：

```markdown
## 新特性
* ...

## 改进
* ...

## 修复
* ...
```

该文件由 GoReleaser 用作 GitHub Release 的正文。

## 2. 更新版本号

更新 `pkg/util/version/version.go` 中的版本字符串：

```go
var version = "0.X.0"
```

提交并推送到 `dev`：

```bash
git add pkg/util/version/version.go Release.md
git commit -m "bump version to vX.Y.Z"
git push origin dev
```

## 3. 发布前验证

在本地运行标准的 e2e 测试套件：

```bash
make e2e
```

对于涉及兼容性敏感区域的发布，例如登录、控制
连接、工作连接、访问者、传输或通信协议处理，
还需运行手动的兼容性 e2e 测试套件：

```bash
make e2e-compatibility
make e2e-compatibility-floor
```

`make e2e-compatibility` 会构建当前的 `frps` 和 `frpc`，从 GitHub 解析最近的
稳定发布基线，下载或复用它们的二进制文件，
并用当前二进制文件针对这些历史版本进行测试。最近基线的默认
数量由 `Makefile` 中的
`FRP_COMPAT_BASELINE_COUNT` 控制。

下载的发布二进制文件缓存在：

```text
.cache/e2e-compat/<version>/<os>_<arch>/
```

对于必须完全可复现的发布验证运行，请传入显式的基线
矩阵，而不是使用浮动的最近发布列表：

```bash
FRP_COMPAT_BASELINE_VERSIONS="0.X.0 0.Y.0" make e2e-compatibility
```

在本地迭代时，可使用 `make e2e-compatibility-smoke` 进行快速的单基线检查。
如果 GitHub 发布元数据请求受到速率限制，请设置
`GITHUB_TOKEN` 或使用 `FRP_COMPAT_BASELINE_VERSIONS`。

兼容性下限是一项支持策略决策，不应每个版本都更改。
仅当声明的兼容性窗口发生变化时，才更新
`FRP_COMPAT_FLOOR_VERSION`。

## 4. 合并 dev → master

创建一个从 `dev` 到 `master` 的 PR：

```bash
gh pr create --base master --head dev --title "bump version"
```

等待 CI 通过，然后使用 **merge commit** 方式合并（不要使用 squash）。

## 5. 给发布打标签

```bash
git checkout master
git pull origin master
git tag -a vX.Y.Z -m "bump version"
git push origin vX.Y.Z
```

## 6. 触发 GoReleaser

在 GitHub Actions 中手动触发 `goreleaser` 工作流：

```bash
gh workflow run goreleaser --ref master
```

GoReleaser 将：
1. 运行 `package.sh` 交叉编译所有平台并创建归档文件
2. 使用所有软件包创建 GitHub Release，并以 `Release.md` 作为发布说明

## 关键文件

| 文件 | 用途 |
|------|------|
| `pkg/util/version/version.go` | 版本字符串 |
| `Release.md` | 发布说明（由 GoReleaser 读取） |
| `.goreleaser.yml` | GoReleaser 配置 |
| `package.sh` | 交叉编译与打包脚本 |
| `.github/workflows/goreleaser.yml` | GitHub Actions 工作流（手动触发） |

## 版本号规则

- 次版本发布：`v0.X.0`
- 补丁版本发布：`v0.X.Y`（例如，`v0.62.1`）
