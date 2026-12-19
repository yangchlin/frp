# 工作流说明

| 文件 | 显示名称 | 触发方式 | 作用 | 日常是否使用 |
|---|---|---|---|---|
| `build-binaries.yml` | 构建全部平台并发布 Release | 手动 | 编译全部平台安装包，生成 SHA256 校验文件，上传 Artifact，并创建或更新 GitHub Release | **常用** |
| `golangci-lint.yml` | 代码检查（golangci-lint） | 推送到 master/dev、提交 PR | 运行 Go 代码检查，并测试、构建 Web 前端 | 自动运行，不用手动点 |
| `stale.yml` | 自动关闭长期无活动的 Issue 和 PR | 每天定时 | 标记并关闭长期没有活动的 Issue 和 PR | 自动运行，不用手动点 |
| `build-and-push-image.yml` | 构建并推送 Docker 镜像（DockerHub + GHCR） | 手动 | 构建 frpc/frps 的 Docker 镜像并推送 | 一般不用 |
| `goreleaser.yml` | 上游官方发布流程（GoReleaser，一般不用） | 手动 | frp 上游官方的 GoReleaser 发布流程 | 不用，本仓库用 `build-binaries.yml` |

## 发布中文版二进制

1. 打开仓库的 **Actions** 页面
2. 选择 **构建全部平台并发布 Release**
3. 点击 **Run workflow**，不需要填写参数
4. 完成后会自动创建或更新 Release：`v<版本号>-cn`（当前为 `v0.72.1-cn`）
5. 在 Release 页面或本次运行的 Artifacts 里下载全部平台压缩包

如果要发布 Release，需要先在：

**Settings → Actions → General → Workflow permissions**

中开启 **Read and write permissions**。

## Docker 镜像工作流

`build-and-push-image.yml` 是从 frp 上游保留的 Docker 镜像发布流程，需要配置以下 Secrets：

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_PASSWORD`
- `GPR_TOKEN`

它以前会在每次发布 Release 时自动运行，因为没有配置这些密钥而报错：

`Error: Username and password required`

这个报错只影响 Docker 镜像推送，不影响 `build-binaries.yml` 生成的二进制和 Release 压缩包。现在该工作流已改为仅手动触发，发布 Release 时不会再自动运行。

另外，该文件里的镜像名仍然写着上游的 `fatedier/*`；如果确实要在自己的账号下推送镜像，需要改成自己的 DockerHub / GitHub 用户名。
