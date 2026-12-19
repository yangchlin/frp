### 服务端插件

frp 服务端插件旨在无需修改 Golang 代码即可扩展 frp 的能力。

外部服务端应运行在单独的进程中，接收来自 frps 的 RPC 调用。
在 frps 执行某些操作之前，它会发送 RPC 请求通知外部 RPC 服务端，并根据其响应采取相应动作。

### RPC 请求

RPC 请求基于 HTTP 上的 JSON。

当服务端插件接受一个操作请求时，它可以返回三种不同的响应：

* 拒绝操作并返回原因。
* 允许操作并保留原始内容。
* 允许操作并返回修改后的内容。

### 接口

可以在 frps 中为每个管理插件配置 HTTP 路径。在此示例中，我们假设其为 `/handler`。

发往 RPC 服务端的请求如下所示：

```
POST /handler?version=0.1.0&op=Login
{
    "version": "0.1.0",
    "op": "Login",
    "content": {
        ... // 操作信息
    }
}

Request Header:
X-Frp-Reqid: for tracing
```

响应可以是以下任意一种形式：

* 非 200 HTTP 响应状态码（这会自动告知 frps 请求应当失败）

* 拒绝操作：

```
{
    "reject": true,
    "reject_reason": "invalid user"
}
```

* 允许操作并保留原始内容：

```
{
    "reject": false,
    "unchange": true
}
```

* 允许操作并修改内容

```
{
    "unchange": "false",
    "content": {
        ... // 替换后的内容
    }
}
```

### 操作

当前支持 `Login`、`NewProxy`、`CloseProxy`、`Ping`、`NewWorkConn` 和 `NewUserConn` 操作。

#### Login

客户端登录操作

```
{
    "content": {
        "version": <string>,
        "hostname": <string>,
        "os": <string>,
        "arch": <string>,
        "user": <string>,
        "timestamp": <int64>,
        "privilege_key": <string>,
        "run_id": <string>,
        "pool_count": <int>,
        "metas": map<string>string,
        "client_address": <string>
    }
}
```

#### NewProxy

创建新代理

```
{
    "content": {
        "user": {
            "user": <string>,
            "metas": map<string>string
            "run_id": <string>
        },
        "proxy_name": <string>,
        "proxy_type": <string>,
        "use_encryption": <bool>,
        "use_compression": <bool>,
        "bandwidth_limit": <string>,
        "bandwidth_limit_mode": <string>,
        "group": <string>,
        "group_key": <string>,

        // 仅限 tcp 和 udp
        "remote_port": <int>,

        // 仅限 http 和 https
        "custom_domains": []<string>,
        "subdomain": <string>,
        "locations": []<string>,
        "http_user": <string>,
        "http_pwd": <string>,
        "host_header_rewrite": <string>,
        "headers": map<string>string,

        // 仅限 stcp
        "sk": <string>,

        // 仅限 tcpmux
        "multiplexer": <string>

        "metas": map<string>string
    }
}
```

#### CloseProxy

关闭之前创建的代理。

请注意，每个被关闭的代理都会发送一个请求，如果单个客户端绑定了过多的代理，请**不要**使用此
功能，因为这可能会耗尽服务端的资源。

```
{
    "content": {
        "user": {
            "user": <string>,
            "metas": map<string>string
            "run_id": <string>
        },
        "proxy_name": <string>
    }
}
```

#### Ping

来自 frpc 的心跳

```
{
    "content": {
        "user": {
            "user": <string>,
            "metas": map<string>string
            "run_id": <string>
        },
        "timestamp": <int64>,
        "privilege_key": <string>
    }
}
```

#### NewWorkConn

收到来自 frpc 的新工作连接（在 `run_id` 与现有 frp 连接匹配后发送 RPC）

```
{
    "content": {
        "user": {
            "user": <string>,
            "metas": map<string>string
            "run_id": <string>
        },
        "run_id": <string>
        "timestamp": <int64>,
        "privilege_key": <string>
    }
}
```

#### NewUserConn

收到来自代理的新用户连接（支持 `tcp`、`stcp`、`https` 和 `tcpmux`）。

```
{
    "content": {
        "user": {
            "user": <string>,
            "metas": map<string>string
            "run_id": <string>
        },
        "proxy_name": <string>,
        "proxy_type": <string>,
        "remote_addr": <string>
    }
}
```

### 服务端插件配置

```toml
# frps.toml
bindPort = 7000

[[httpPlugins]]
name = "user-manager"
addr = "127.0.0.1:9000"
path = "/handler"
ops = ["Login"]

[[httpPlugins]]
name = "port-manager"
addr = "127.0.0.1:9001"
path = "/handler"
ops = ["NewProxy"]
```

- addr：外部 RPC 服务监听的地址。默认为 http。如需 https，请指定协议：`addr = "https://127.0.0.1:9001"`。
- path：POST 请求的 http 请求 URL 路径。
- ops：插件需要处理的操作（例如 "Login"、"NewProxy" 等）。
- tlsVerify：当协议为 https 时，默认会进行验证。如需跳过验证，请将此值设为 false。

### 元数据

每条 RPC 请求中都会将元数据发送给服务端插件。

元数据条目有两种类型 —— 全局的，以及每个代理配置下的。
全局元数据条目将在 `Login` 中以 `metas` 键发送，在任何其他 RPC 请求中以 `user.metas` 发送。
每个代理配置下的元数据条目仅会在 `NewProxy` 操作中、以 `metas` 键发送。

以下是元数据条目的示例：

```toml
# frpc.toml
serverAddr = "127.0.0.1"
serverPort = 7000
user = "fake"
metadatas.token = "fake"
metadatas.version = "1.0.0"

[[proxies]]
name = "ssh"
type = "tcp"
localPort = 22
remotePort = 6000
metadatas.id = "123"
```
