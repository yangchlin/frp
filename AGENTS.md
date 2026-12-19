# AGENTS.md

## 开发命令

### 构建
- `make build` - 构建 frps 和 frpc 两个二进制文件
- `make frps` - 仅构建服务端二进制文件
- `make frpc` - 仅构建客户端二进制文件
- `make all` - 构建全部内容并执行格式化

### 测试
- `make test` - 运行单元测试
- `make e2e` - 运行端到端测试
- `make e2e-trace` - 运行带 trace 日志的端到端测试
- `make alltest` - 运行所有测试，包括 vet、单元测试和端到端测试

### 代码质量
- `make fmt` - 运行 go fmt
- `make fmt-more` - 运行 gofumpt 进行更严格的格式化
- `make gci` - 运行 gci 导入整理
- `make vet` - 运行 go vet
- `golangci-lint run` - 运行全面的代码检查（配置位于 .golangci.yml）

### 资源
- `make web` - 构建 Web 仪表盘（frps 和 frpc）

### 清理
- `make clean` - 删除已构建的二进制文件和临时文件

## 测试

- 使用 Ginkgo/Gomega 框架的端到端测试
- 模拟服务器位于 `/test/e2e/mock/`
- 运行：`make e2e` 或 `make alltest`

## Agent 操作手册

Agent 的操作流程位于 `doc/agents/`：
- `doc/agents/release.md` - 发布流程
