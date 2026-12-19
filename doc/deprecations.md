# 废弃说明

本文档记录已废弃但仍在发布、计划移除的特性与 API。维护者应在每次发布前审阅此列表，以判断是否有条目已到移除时间。

关于这些支持窗口所依赖的版本兼容性策略，请参阅最新的 `Release.md`。

## 当前保留的废弃项

### `webServer` 上的可观测性端点

- **废弃起始版本：** v0.72.0（随 `metricsServer` 的加入而废弃）。
- **目标移除版本：** v0.80.0 或更晚。v0.71.x 是最后一个不含 `metricsServer` 的版本系列，其支持持续到 v0.80.0 发布，因此 v0.79.x 是最后一个必须保留这些端点的版本。
- **替代方案：** `metricsServer`。将健康探测指向其 `/healthz`，将指标抓取指向其 `/metrics`（frps 在此暴露业务指标，无需 `enablePrometheus`），并使用 `metricsServer.pprofEnable` 启用性能分析。
- **废弃项：** frps 和 frpc 中 `webServer` 上的 `/healthz`；frps `webServer` 上的 `/metrics` 以及控制它的顶层 `enablePrometheus`；frps 和 frpc 中 `webServer` 上的 pprof 处理器和 `webServer.pprofEnable`。
- **代码引用：**
  - `server/api_router.go` —— `/healthz`，以及设置了 `enablePrometheus` 时的 `/metrics`。
  - `client/api_router.go` —— `/healthz`。
  - `pkg/util/http/server.go` —— 设置了 `webServer.pprofEnable` 时注册的 pprof 处理器。
  - `server/service.go` —— 启动时的废弃警告和 `metricsCollectors`。
  - `client/service.go` —— 启动时的废弃警告。
  - `pkg/config/v1/server.go` —— `EnablePrometheus`；`pkg/config/v1/common.go` —— `WebServerConfig.PprofEnable`。
- **说明：** 移除该特性会一并删除启动警告，以及 `README.md` 和两个 `conf/*_full_example.toml` 文件中的废弃说明。届时 `webServer` 仅提供仪表盘和管理 API。

### 通信协议 v1

- **废弃起始版本：** v0.70.0（计划中，届时 v2 成为默认协议）。
- **目标移除版本：** v0.78.0 或更晚。v0.69.0（最后一个默认使用 v1 的版本）的支持持续到 v0.78.0 发布，因此 v0.77.0 是最后一个必须保留 v1 支持的版本。
- **替代方案：** 通信协议 v2（frpc 中的 `transport.wireProtocol = "v2"`）。
- **代码引用：** `pkg/msg/` 下的 v1 消息类型和编解码器，以及 `client/` 和 `server/` 中的协议协商路径。
- **说明：** 移除 v1 还将放弃对任何不协商 v2 的 frpc/frps 的兼容性。

### INI 配置格式

- **废弃起始版本：** 早于本文档；启动警告已存在多个版本。
- **目标移除版本：** 待定。
- **替代方案：** YAML / JSON / TOML。
- **代码引用：**
  - `cmd/frpc/sub/root.go` —— frpc 启动警告。
  - `cmd/frps/root.go` —— frps 启动警告。
  - `pkg/config/legacy/` —— 旧版 INI 解析器；与警告一起移除。

### 不带 `runID` 的访问者连接

- **废弃起始版本：** v0.50.0（随 `runID` 的引入而废弃）。
- **目标移除版本：** 待定。
- **替代方案：** 要求每条访问者连接都携带 `runID`。
- **代码引用：**
  - `server/service.go` —— `RegisterVisitorConn` 出于向后兼容性仍接受空的 `runID`。
- **说明：** 移除后将破坏 v0.50.0 之前发布的 frpc 客户端。应安排在可以接受放弃 v0.50.0 之前 frpc 的版本中移除。

## 已移除

_暂无。_
