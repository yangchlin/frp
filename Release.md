<<<<<<< Updated upstream
## Fixes

* Fixed frps sending duplicate work connection requests on pool misses during bursts, which could overflow the pool and log `work connection pool is full, discarding` errors.
* Fixed HTTP gzip compression (`static_file` plugin and dashboard static assets) mishandling error, empty, `HEAD`, `Range` (`206`), pre-compressed, and hijacked responses by deferring compression until the first non-empty write and honoring `Accept-Encoding` and `Vary`.
* Fixed frpc QUIC connection failures caused by dual-stack UDP sockets.
=======
## 改进

* 使用二进制编解码器转发 UDP 数据包时，降低了 CPU 和内存开销。

## 修复

* 修复了 frps 中的端口分配竞态问题：当代理重用其保留端口时，两个代理可能被分配到同一个端口。
* 当服务初始化失败时，frps 现在会释放已经打开的监听器。
* 修复了 tcpmux 和 HTTP 虚拟主机监听器在 muxer 启动失败时未关闭其底层监听器的问题，并让 WebSocket 监听器在关闭时释放其底层监听器。
* 修复了旧版服务端配置中的 `pprof_enable` 在未启用 dashboard TLS 时被忽略的问题。
* xtcp 现在仅接受来自 NAT 打洞过程中获取的对端地址的 QUIC 连接。
* 修复了 frps 在等待空闲连接的首字节时会延迟新的 WebSocket 和 KCP 客户端连接的问题。
* 修复了未匹配任何路由的 HTTP vhost 请求被转发到反向代理的问题；现在这些请求会直接收到 404 响应。
* frps 现在会关闭在登录前打开超过两个流、或在 30 秒内未完成登录的多路复用连接，并限制其发送登录前错误回复的耗时。
* 修复了 tcpmux httpconnect 代理在 `httpUser` 为空时忽略 `httpPassword` 而导致不执行任何认证的问题；现在配置任一字段都会启用认证。
* 将 yamux 更新至 v0.3.1，该版本会拒绝会导致流的发送窗口溢出的窗口更新。
* 修复了直接创建打洞会话时未执行 xtcp visitor `allowUsers` 的问题。
>>>>>>> Stashed changes
