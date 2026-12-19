### SSH 隧道网关

*自 v0.53.0 起新增*

### 概念

SSH 支持反向代理能力 [rfc](https://www.rfc-editor.org/rfc/rfc4254#page-16)。

frp 支持在 frps 侧监听 SSH 端口，使用 SSH -R 协议实现 TCP 协议代理。此模式不依赖 frpc。

SSH 反向隧道代理与通过 frp 代理 SSH 端口是两个不同的概念。SSH 反向隧道代理本质上是在不想使用 frpc 时，通过 SSH 客户端连接 frps 完成的一种基础反向代理。

```toml
# frps.toml
sshTunnelGateway.bindPort = 0
sshTunnelGateway.privateKeyFile = ""
sshTunnelGateway.autoGenPrivateKeyPath = ""
sshTunnelGateway.authorizedKeysFile = ""
```

| 字段 | 类型 | 描述 | 是否必需 |
| :--- | :--- | :--- | :--- |
| bindPort| int | frps 监听的 SSH 服务端端口。| 是 |
| privateKeyFile | string | 默认值为空。SSH 服务端使用的私钥文件。如果为空，frps 将读取 autoGenPrivateKeyPath 路径下的私钥文件。可以复用本地机器上的 /home/user/.ssh/id_rsa 文件，也可以指定自定义路径。| 否 |
| autoGenPrivateKeyPath  | string |默认值为 ./.autogen_ssh_key。如果文件不存在或内容为空，frps 将自动生成 RSA 私钥文件内容并存储到该文件中。|否|
| authorizedKeysFile  | string |默认值为空。如果为空，则不对 SSH 客户端进行认证。如果不为空，则可以实现 SSH 免密登录认证。可以复用本地的 /home/user/.ssh/authorized_keys 文件，也可以指定自定义路径。| 否 |

### 基本用法

#### 服务端 frps

最小配置：

```toml
sshTunnelGateway.bindPort = 2200
```

将上述配置放入 frps.toml 并运行 `./frps -c frps.toml`。它将监听 2200 端口并接受 SSH 反向代理请求。

注意：

1. 使用最小配置时，会在当前工作目录自动创建一个 `.autogen_ssh_key` 私钥文件。frps 的 SSH 服务端将使用该私钥文件进行加密和解密。或者，你也可以复用本地机器上已有的私钥文件，例如 `/home/user/.ssh/id_rsa`。

2. 以最小配置模式运行 frps 时，通过 SSH 连接 frps 不需要认证。强烈建议在 frps 中配置 token，并在 SSH 命令行中指定 token。

#### 客户端 SSH

命令格式为：

```bash
ssh -R :80:{local_ip:port} v0@{frps_address} -p {frps_ssh_listen_port} {tcp|http|https|stcp|tcpmux} --remote_port {real_remote_port} --proxy_name {proxy_name} --token {frp_token}
```

1. `--proxy_name` 是可选的，如果留空，将随机生成一个。
2. 登录 frps 的用户名始终为 "v0"，目前没有实际意义，即 `v0@{frps_address}`。
3. 服务端代理监听的端口由 `--remote_port` 决定。
4. `{tcp|http|https|stcp|tcpmux}` 支持完整的命令参数，可通过 `--help` 获取。例如：`ssh -R :80::8080 v0@127.0.0.1 -p 2200 http --help`。
5. token 是可选的，但出于安全考虑，强烈建议在 frps 中配置 token。

#### TCP 代理

```bash
ssh -R :80:127.0.0.1:8080 v0@{frp_address} -p 2200 tcp --proxy_name "test-tcp" --remote_port 9090
```

这会在 frps 上建立一个监听 9090 端口的代理，并代理本地 8080 端口上的服务。

```bash
frp (via SSH) (Ctrl+C to quit)

User: 
ProxyName: test-tcp
Type: tcp
RemoteAddress: :9090
```

等价于：

```bash
frpc tcp --proxy_name "test-tcp" --local_ip 127.0.0.1 --local_port 8080 --remote_port 9090
```

可通过执行 `--help` 获取更多参数。

#### HTTP 代理

```bash
ssh -R :80:127.0.0.1:8080 v0@{frp address} -p 2200 http --proxy_name "test-http"  --custom_domain test-http.frps.com
```

等价于：
```bash
frpc http --proxy_name "test-http" --custom_domain test-http.frps.com
```

可以使用以下命令访问 HTTP 服务：

curl 'http://test-http.frps.com'

可通过执行 --help 获取更多参数。

#### HTTPS/STCP/TCPMUX 代理

要获取使用说明，请使用以下命令：

```bash
ssh -R :80:127.0.0.1:8080 v0@{frp address} -p 2200 {https|stcp|tcpmux} --help
```

### 高级用法

#### 复用本地机器上的 id_rsa 文件

```toml
# frps.toml
sshTunnelGateway.bindPort = 2200
sshTunnelGateway.privateKeyFile = "/home/user/.ssh/id_rsa"
```

在 SSH 协议握手期间，会交换公钥以进行数据加密。因此，frps 侧的 SSH 服务端需要指定私钥文件，该文件可以复用本地机器上已有的文件。如果 privateKeyFile 字段为空，frps 将自动创建一个 RSA 私钥文件。

#### 指定自动生成的私钥文件路径

```toml
# frps.toml
sshTunnelGateway.bindPort = 2200
sshTunnelGateway.autoGenPrivateKeyPath = "/var/frp/ssh-private-key-file"
```

frps 将自动创建私钥文件并将其存储到指定的路径。

注意：更改 frps 中的私钥文件可能导致 SSH 客户端登录失败。如需成功登录，可以从 `/home/user/.ssh/known_hosts` 文件中删除旧记录。

#### 使用已有的 authorized_keys 文件进行 SSH 公钥认证

```toml
# frps.toml
sshTunnelGateway.bindPort = 2200
sshTunnelGateway.authorizedKeysFile = "/home/user/.ssh/authorized_keys"
```

authorizedKeysFile 是用于 SSH 公钥认证的文件，其中包含用户的公钥信息，每行一个密钥。

如果 authorizedKeysFile 为空，frps 不会对 SSH 客户端执行任何认证。frps 不支持 SSH 用户名和密码认证。

可以复用本地机器上已有的 `authorized_keys` 文件进行客户端认证。

注意：authorizedKeysFile 用于 SSH 登录阶段的用户认证，而 token 用于 frps 认证。这两种认证方式相互独立。先进行 SSH 认证，再进行 frps token 认证。强烈建议至少启用其中一种。如果 authorizedKeysFile 为空，强烈建议在 frps 中启用 token 认证以避免安全风险。

#### 使用自定义 authorized_keys 文件进行 SSH 公钥认证

```toml
# frps.toml
sshTunnelGateway.bindPort = 2200
sshTunnelGateway.authorizedKeysFile = "/var/frps/custom_authorized_keys_file"
```

指定自定义 `authorized_keys` 文件的路径。

注意：更改 authorizedKeysFile 文件可能导致 SSH 认证失败。你可能需要将公钥信息重新添加到 authorizedKeysFile 中。
