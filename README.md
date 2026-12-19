# frp

[![Build Status](https://circleci.com/gh/fatedier/frp.svg?style=shield)](https://circleci.com/gh/fatedier/frp)
[![GitHub release](https://img.shields.io/github/tag/fatedier/frp.svg?label=release)](https://github.com/fatedier/frp/releases)
[![GitHub Releases Stats](https://img.shields.io/github/downloads/fatedier/frp/total.svg?logo=github)](https://somsubhra.github.io/github-release-stats/?username=fatedier&repository=frp)

[README](README.md) | [中文文档](README_zh.md)

## 赞助商 <a id="sponsors"></a>

frp 是一个开源项目，其持续开发完全得益于我们优秀赞助商的支持。如果你想加入他们，请考虑[赞助 frp 的开发](https://github.com/sponsors/fatedier)。

<h3 align="center">金牌赞助商</h3>
<!--gold sponsors start-->
<p align="center">
  <a href="https://github.com/beclab/Olares" target="_blank">
    <img width="420px" src="https://raw.githubusercontent.com/fatedier/frp/dev/doc/pic/sponsor_olares.jpeg">
	<br>
	<b>让你掌控一切的主权云</b>
	<br>
	<sub>一个开源的、自托管的公有云替代方案，专为数据所有权和隐私而打造</sub>
  </a>
</p>

<div align="center">

## Recall.ai - 会议录制 API <a id="recallai---api-for-meeting-recordings"></a>

如果你正在寻找会议录制 API，不妨了解一下 [Recall.ai](https://www.recall.ai/?utm_source=github&utm_medium=sponsorship&utm_campaign=fatedier-frp)，

一个可以录制 Zoom、Google Meet、Microsoft Teams、面对面会议等的 API。

</div>

<p align="center">
  <a href="https://jb.gg/frp" target="_blank">
    <img width="420px" src="https://raw.githubusercontent.com/fatedier/frp/dev/doc/pic/sponsor_jetbrains.jpg">
	<br>
	<b>专为专业 Go 开发者打造的完整 IDE</b>
  </a>
</p>

<!--gold sponsors end-->

## frp 是什么？ <a id="what-is-frp"></a>

frp 是一个快速的反向代理，可让你将位于 NAT 或防火墙之后的本地服务器暴露到互联网。它目前支持 **TCP** 和 **UDP**，以及 **HTTP** 和 **HTTPS** 协议，能够通过域名将请求转发到内部服务。

frp 还提供 P2P 连接模式。

## 目录 <a id="table-of-contents"></a>

<!-- vim-markdown-toc GFM -->

* [开发状态](#development-status)
    * [关于 v2](#about-v2)
* [架构](#architecture)
* [示例用法](#example-usage)
    * [通过 SSH 访问局域网中的计算机](#access-your-computer-in-a-lan-network-via-ssh)
    * [多个 SSH 服务共用同一个端口](#multiple-ssh-services-sharing-the-same-port)
    * [在局域网中通过自定义域名访问内部 Web 服务](#accessing-internal-web-services-with-custom-domains-in-lan)
    * [转发 DNS 查询请求](#forward-dns-query-requests)
    * [转发 Unix 域套接字](#forward-unix-domain-socket)
    * [暴露一个简单的 HTTP 文件服务器](#expose-a-simple-http-file-server)
    * [为本地 HTTP(S) 服务启用 HTTPS](#enable-https-for-a-local-https-service)
    * [私密暴露你的服务](#expose-your-service-privately)
    * [P2P 模式](#p2p-mode)
* [功能特性](#features)
    * [配置文件](#configuration-files)
    * [使用环境变量](#using-environment-variables)
    * [将配置拆分到多个文件](#split-configures-into-different-files)
    * [服务端面板](#server-dashboard)
    * [客户端管理界面](#client-admin-ui)
        * [动态代理管理（Store）](#dynamic-proxy-management-store)
    * [监控](#monitor)
        * [Prometheus](#prometheus)
    * [客户端认证](#authenticating-the-client)
        * [Token 认证](#token-authentication)
        * [OIDC 认证](#oidc-authentication)
    * [加密与压缩](#encryption-and-compression)
        * [TLS](#tls)
    * [热重载 frpc 配置](#hot-reloading-frpc-configuration)
    * [从客户端获取代理状态](#get-proxy-status-from-client)
    * [仅在服务端允许特定端口](#only-allowing-certain-ports-on-the-server)
    * [端口复用](#port-reuse)
    * [带宽限制](#bandwidth-limit)
        * [为每个代理单独设置](#for-each-proxy)
    * [TCP 流多路复用](#tcp-stream-multiplexing)
    * [支持 KCP 协议](#support-kcp-protocol)
    * [支持 QUIC 协议](#support-quic-protocol)
    * [连接池](#connection-pooling)
    * [负载均衡](#load-balancing)
    * [服务健康检查](#service-health-check)
    * [重写 HTTP Host 请求头](#rewriting-the-http-host-header)
    * [设置其他 HTTP 请求头](#setting-other-http-headers)
    * [获取真实 IP](#get-real-ip)
        * [HTTP X-Forwarded-For](#http-x-forwarded-for)
        * [Proxy Protocol](#proxy-protocol)
    * [为 Web 服务启用 HTTP Basic Auth（密码认证）](#require-http-basic-auth-password-for-web-services)
    * [自定义子域名](#custom-subdomain-names)
    * [URL 路由](#url-routing)
    * [TCP 端口复用](#tcp-port-multiplexing)
    * [通过代理连接 frps](#connecting-to-frps-via-proxy)
    * [端口范围映射](#port-range-mapping)
    * [客户端插件](#client-plugins)
    * [服务端管理插件](#server-manage-plugins)
    * [SSH 隧道网关](#ssh-tunnel-gateway)
    * [虚拟网络（VirtualNet）](#virtual-network-virtualnet)
* [特性开关](#feature-gates)
    * [可用的特性开关](#available-feature-gates)
    * [启用特性开关](#enabling-feature-gates)
    * [特性生命周期](#feature-lifecycle)
* [相关项目](#related-projects)
* [贡献指南](#contributing)
* [捐赠](#donation)
    * [GitHub 赞助商](#github-sponsors)
    * [PayPal](#paypal)

<!-- vim-markdown-toc -->

## 开发状态 <a id="development-status"></a>

frp 目前仍在开发中。你可以尝试 `master` 分支中的最新发布版本，或者使用 `dev` 分支来获取当前正在开发的版本。

我们目前正在开发版本 2，并尝试进行一些代码重构和改进。但请注意，它将不兼容版本 1。

我们将在适当的时候从版本 0 过渡到版本 1，届时将只接受 bug 修复和改进，而不是大型功能请求。

### 关于 v2 <a id="about-v2"></a>

v2 版本的复杂度和难度远超预期。我只能在碎片化的时间段内推进它的开发，而不断的打断会严重影响效率。鉴于这种情况，在拥有更多空闲时间进行大版本重构之前，我们将继续对当前版本进行优化和迭代。

v2 背后的理念源于我多年来在云原生领域的经验与思考，尤其是在 K8s 和 ServiceMesh 方面。其核心是一个现代化的四层和七层代理，类似于 envoy。这个代理本身具有高度的可扩展性，不仅能实现内网穿透的功能，还可应用于其他诸多领域。在这个高度可扩展的核心之上，我们希望在实现 frp v1 所有能力的同时，以优雅的方式解决之前无法实现或难以实现的功能。此外，我们还将保持高效的开发和迭代能力。

此外，我设想 frp 本身能够成为一个高度可扩展的系统和平台，就像我们基于 K8s 可以提供一系列扩展能力一样。在 K8s 中，我们可以根据企业需求进行定制开发，利用 CRD、controller 模式、webhook、CSI 和 CNI 等特性。在 frp v1 中，我们引入了服务端插件的概念，实现了一些基本的扩展性。然而，它依赖于简单的 HTTP 协议，并且需要用户自行启动独立进程并进行管理。这种方式远不够灵活便捷，而现实世界的需求千差万别。期望一个由少数人维护的非营利开源项目满足每个人的需求是不现实的。

最后，我们承认当前配置管理、权限校验、证书管理和 API 管理等模块的设计还不够现代化。虽然我们可能会在 v1 版本中进行一些优化，但确保兼容性仍然是一个具有挑战性的问题，需要付出相当多的努力来解决。

我们衷心感谢你对 frp 的支持。

## 架构 <a id="architecture"></a>

<p align="center">
  <img src="/doc/pic/architecture.jpg" alt="架构" width="760">
</p>

## 示例用法 <a id="example-usage"></a>

首先，从 [Release](https://github.com/fatedier/frp/releases) 页面下载适用于你的操作系统和架构的最新程序。

接下来，将 `frps` 二进制文件和服务端配置文件放在拥有公网 IP 地址的服务器 A 上。

最后，将 `frpc` 二进制文件和客户端配置文件放在服务器 B 上，该服务器位于无法从公网直接访问的局域网中。

一些杀毒软件会错误地将 frpc 标记为恶意软件并删除它。这是因为 frp 是一个能够创建反向代理的网络工具。杀毒软件有时会因其能够绕过防火墙端口限制而将反向代理标记为可疑。如果你正在使用杀毒软件，可能需要在杀毒软件设置中将 frpc 加入白名单/排除项，以避免其被误隔离/删除。详情请参阅 [issue 3637](https://github.com/fatedier/frp/issues/3637)。

### 通过 SSH 访问局域网中的计算机 <a id="access-your-computer-in-a-lan-network-via-ssh"></a>

1. 修改服务器 A 上的 `frps.toml`，设置供 frp 客户端连接的 `bindPort`：

  ```toml
  # frps.toml
  bindPort = 7000
  ```

2. 在服务器 A 上启动 `frps`：

  `./frps -c ./frps.toml`

3. 修改服务器 B 上的 `frpc.toml`，将 `serverAddr` 字段设置为你的 frps 服务端的公网 IP 地址：

  ```toml
  # frpc.toml
  serverAddr = "x.x.x.x"
  serverPort = 7000

  [[proxies]]
  name = "ssh"
  type = "tcp"
  localIP = "127.0.0.1"
  localPort = 22
  remotePort = 6000
  ```

注意，`localPort`（在客户端上监听）和 `remotePort`（在服务端上暴露）用于进出 frp 系统的流量，而 `serverPort` 则用于 frps 与 frpc 之间的通信。

4. 在服务器 B 上启动 `frpc`：

  `./frpc -c ./frpc.toml`

5. 若要从另一台机器通过服务器 A 以 SSH 访问服务器 B（假设用户名为 `test`），请使用以下命令：

  `ssh -oPort=6000 test@x.x.x.x`

### 多个 SSH 服务共用同一个端口 <a id="multiple-ssh-services-sharing-the-same-port"></a>

本例使用类型为 tcpmux 的代理，实现通过同一端口暴露多个 SSH 服务。同样地，只要客户端支持 HTTP Connect 代理连接方式，就可以通过这种方式实现端口复用。

1. 在拥有公网 IP 的机器上部署 frps，并修改 frps.toml 文件。以下是一个简化的配置：

  ```toml
  bindPort = 7000
  tcpmuxHTTPConnectPort = 5002
  ```

2. 在内部机器 A 上部署 frpc，使用以下配置：

  ```toml
  serverAddr = "x.x.x.x"
  serverPort = 7000

  [[proxies]]
  name = "ssh1"
  type = "tcpmux"
  multiplexer = "httpconnect"
  customDomains = ["machine-a.example.com"]
  localIP = "127.0.0.1"
  localPort = 22
  ```

3. 在内部机器 B 上部署另一个 frpc，使用以下配置：

  ```toml
  serverAddr = "x.x.x.x"
  serverPort = 7000

  [[proxies]]
  name = "ssh2"
  type = "tcpmux"
  multiplexer = "httpconnect"
  customDomains = ["machine-b.example.com"]
  localIP = "127.0.0.1"
  localPort = 22
  ```

4. 若要使用 SSH ProxyCommand 访问内部机器 A（假设用户名为 “test”）：

  `ssh -o 'proxycommand socat - PROXY:x.x.x.x:%h:%p,proxyport=5002' test@machine-a.example.com`

5. 若要访问内部机器 B，唯一的区别是域名（假设用户名为 “test”）：

  `ssh -o 'proxycommand socat - PROXY:x.x.x.x:%h:%p,proxyport=5002' test@machine-b.example.com`

### 在局域网中通过自定义域名访问内部 Web 服务 <a id="accessing-internal-web-services-with-custom-domains-in-lan"></a>

有时我们需要使用自己的域名，将位于 NAT 网络之后的本地 Web 服务暴露给他人以便测试。

遗憾的是，我们无法将域名解析到本地 IP。不过，我们可以使用 frp 来暴露一个 HTTP(S) 服务。

1. 修改 `frps.toml`，将 vhost 的 HTTP 端口设置为 8080：

  ```toml
  # frps.toml
  bindPort = 7000
  vhostHTTPPort = 8080
  ```

  如果你想配置 https 代理，则需要设置 `vhostHTTPSPort`。

2. 启动 `frps`：

  `./frps -c ./frps.toml`

3. 修改 `frpc.toml`，将 `serverAddr` 设置为远程 frps 服务端的 IP 地址。指定你的 Web 服务的 `localPort`：

  ```toml
  # frpc.toml
  serverAddr = "x.x.x.x"
  serverPort = 7000

  [[proxies]]
  name = "web"
  type = "http"
  localPort = 80
  customDomains = ["www.example.com"]
  ```

4. 启动 `frpc`：

  `./frpc -c ./frpc.toml`

5. 将 `www.example.com` 的 A 记录映射到远程 frps 服务端的公网 IP，或者映射到一个指向你原有域名的 CNAME 记录。

6. 使用 URL `http://www.example.com:8080` 访问你的本地 Web 服务。

### 转发 DNS 查询请求 <a id="forward-dns-query-requests"></a>

1. 修改 `frps.toml`：

  ```toml
  # frps.toml
  bindPort = 7000
  ```

2. 启动 `frps`：

  `./frps -c ./frps.toml`

3. 修改 `frpc.toml`，将 `serverAddr` 设置为远程 frps 服务端的 IP 地址。将 DNS 查询请求转发到 Google Public DNS 服务器 `8.8.8.8:53`：

  ```toml
  # frpc.toml
  serverAddr = "x.x.x.x"
  serverPort = 7000

  [[proxies]]
  name = "dns"
  type = "udp"
  localIP = "8.8.8.8"
  localPort = 53
  remotePort = 6000
  ```

4. 启动 frpc：

  `./frpc -c ./frpc.toml`

5. 使用 `dig` 命令测试 DNS 解析：

  `dig @x.x.x.x -p 6000 www.google.com`

### 转发 Unix 域套接字 <a id="forward-unix-domain-socket"></a>

将 Unix 域套接字（例如 Docker 守护进程套接字）暴露为 TCP。

按上文所述配置 `frps`。

1. 使用以下配置启动 `frpc`：

  ```toml
  # frpc.toml
  serverAddr = "x.x.x.x"
  serverPort = 7000

  [[proxies]]
  name = "unix_domain_socket"
  type = "tcp"
  remotePort = 6000
  [proxies.plugin]
  type = "unix_domain_socket"
  unixPath = "/var/run/docker.sock"
  ```

2. 使用 `curl` 获取 docker 版本以测试该配置：

  `curl http://x.x.x.x:6000/version`

### 暴露一个简单的 HTTP 文件服务器 <a id="expose-a-simple-http-file-server"></a>

暴露一个简单的 HTTP 文件服务器，以便从公网访问存储在局域网中的文件。

按上文所述配置 `frps`，然后：

1. 使用以下配置启动 `frpc`：

  ```toml
  # frpc.toml
  serverAddr = "x.x.x.x"
  serverPort = 7000

  [[proxies]]
  name = "test_static_file"
  type = "tcp"
  remotePort = 6000
  [proxies.plugin]
  type = "static_file"
  localPath = "/tmp/files"
  stripPrefix = "static"
  httpUser = "abc"
  httpPassword = "abc"
  ```

2. 在浏览器中访问 `http://x.x.x.x:6000/static/`，并输入正确的用户名和密码，以查看 `frpc` 所在机器上 `/tmp/files` 中的文件。

### 为本地 HTTP(S) 服务启用 HTTPS <a id="enable-https-for-a-local-https-service"></a>

你可以将该插件替换为 `https2https`，并将 `localAddr` 指向一个 HTTPS 端点。

1. 使用以下配置启动 `frpc`：

  ```toml
  # frpc.toml
  serverAddr = "x.x.x.x"
  serverPort = 7000

  [[proxies]]
  name = "test_https2http"
  type = "https"
  customDomains = ["test.example.com"]

  [proxies.plugin]
  type = "https2http"
  localAddr = "127.0.0.1:80"
  crtPath = "./server.crt"
  keyPath = "./server.key"
  hostHeaderRewrite = "127.0.0.1"
  requestHeaders.set.x-from-where = "frp"
  ```

2. 访问 `https://test.example.com`。

### 私密暴露你的服务 <a id="expose-your-service-privately"></a>

为了降低将某些服务直接暴露到公网所带来的风险，STCP（Secret TCP）模式要求使用预共享密钥，以便其他客户端访问该服务。

按上文所述配置 `frps`。

1. 在机器 B 上使用以下配置启动 `frpc`。本示例用于暴露 SSH 服务（端口 22），请注意用于预共享密钥的 `secretKey` 字段，以及此处已移除 `remotePort` 字段：

  ```toml
  # frpc.toml
  serverAddr = "x.x.x.x"
  serverPort = 7000

  [[proxies]]
  name = "secret_ssh"
  type = "stcp"
  secretKey = "abcdefg"
  localIP = "127.0.0.1"
  localPort = 22
  ```

2. 使用以下配置启动另一个 `frpc`（通常位于另一台机器 C 上），以使用安全密钥（`secretKey` 字段）访问 SSH 服务：

  ```toml
  # frpc.toml
  serverAddr = "x.x.x.x"
  serverPort = 7000

  [[visitors]]
  name = "secret_ssh_visitor"
  type = "stcp"
  serverName = "secret_ssh"
  secretKey = "abcdefg"
  bindAddr = "127.0.0.1"
  bindPort = 6000
  ```

3. 在机器 C 上使用以下命令连接到机器 B 上的 SSH：

  `ssh -oPort=6000 127.0.0.1`

### P2P 模式 <a id="p2p-mode"></a>

**xtcp** 旨在客户端之间直接传输大量数据。仍然需要 frps 服务端，因为这里的 P2P 仅指实际的数据传输。

请注意，它可能无法适用于所有类型的 NAT 设备。如果 xtcp 无法正常工作，你可能需要回退到 stcp。

1. 在机器 B 上启动 `frpc`，并暴露 SSH 端口。请注意已移除 `remotePort` 字段：

  ```toml
  # frpc.toml
  serverAddr = "x.x.x.x"
  serverPort = 7000
  # 如果默认的 stun 服务器不可用，请设置一个新的 stun 服务器。
  # natHoleStunServer = "xxx"

  [[proxies]]
  name = "p2p_ssh"
  type = "xtcp"
  secretKey = "abcdefg"
  localIP = "127.0.0.1"
  localPort = 22
  ```

2. 使用以下配置启动另一个 `frpc`（通常位于另一台机器 C 上），以 P2P 模式连接 SSH：

  ```toml
  # frpc.toml
  serverAddr = "x.x.x.x"
  serverPort = 7000
  # 如果默认的 stun 服务器不可用，请设置一个新的 stun 服务器。
  # natHoleStunServer = "xxx"

  [[visitors]]
  name = "p2p_ssh_visitor"
  type = "xtcp"
  serverName = "p2p_ssh"
  secretKey = "abcdefg"
  bindAddr = "127.0.0.1"
  bindPort = 6000
  # 当需要自动保持隧道持久时，将其设置为 true
  keepTunnelOpen = false
  ```

3. 在机器 C 上使用以下命令连接到机器 B 上的 SSH：

  `ssh -oPort=6000 127.0.0.1`

## 功能特性 <a id="features"></a>

### 配置文件 <a id="configuration-files"></a>

自 v0.52.0 起，我们支持使用 TOML、YAML 和 JSON 进行配置。请注意，INI 已弃用，并将在后续版本中移除。新功能将仅在 TOML、YAML 或 JSON 中提供。希望使用这些新功能的用户应相应地切换配置格式。

阅读完整的示例配置文件，以了解此处未介绍的更多功能。

示例使用 TOML 格式，但你仍然可以使用 YAML 或 JSON。

这些配置文件仅供参考。请不要直接使用这些配置运行程序，因为它可能存在各种问题。

[frps 完整配置文件（服务端）](./conf/frps_full_example.toml)

[frpc 完整配置文件（客户端）](./conf/frpc_full_example.toml)

### 使用环境变量 <a id="using-environment-variables"></a>

可以在配置文件中引用环境变量，使用 Go 的标准格式：

```toml
# frpc.toml
serverAddr = "{{ .Envs.FRP_SERVER_ADDR }}"
serverPort = 7000

[[proxies]]
name = "ssh"
type = "tcp"
localIP = "127.0.0.1"
localPort = 22
remotePort = {{ .Envs.FRP_SSH_REMOTE_PORT }}
```

使用上述配置，可以像这样将变量传递给 `frpc` 程序：

```
export FRP_SERVER_ADDR=x.x.x.x
export FRP_SSH_REMOTE_PORT=6000
./frpc -c ./frpc.toml
```

`frpc` 将使用操作系统环境变量渲染配置文件模板。请记得在引用前加上 `.Envs` 前缀。

### 将配置拆分到多个文件 <a id="split-configures-into-different-files"></a>

你可以将多个代理配置拆分到不同的文件中，并在主文件中引入它们。

```toml
# frpc.toml
serverAddr = "x.x.x.x"
serverPort = 7000
includes = ["./confd/*.toml"]
```

```toml
# ./confd/test.toml

[[proxies]]
name = "ssh"
type = "tcp"
localIP = "127.0.0.1"
localPort = 22
remotePort = 6000
```

### 服务端面板 <a id="server-dashboard"></a>

通过面板查看 frp 的状态和代理的统计信息。

为面板配置一个端口即可启用此功能：

```toml
# 默认值为 127.0.0.1。当你希望从公网访问时，请将其改为 0.0.0.0。
webServer.addr = "0.0.0.0"
webServer.port = 7500
# 面板的用户名和密码均为可选
webServer.user = "admin"
webServer.password = "admin"
```

然后访问 `http://[serverAddr]:7500` 查看面板，用户名和密码均为 `admin`。

此外，你可以使用域名的通配符或普通 SSL 证书来使用 HTTPS 端口：

```toml
webServer.port = 7500
# 面板的用户名和密码均为可选
webServer.user = "admin"
webServer.password = "admin"
webServer.tls.certFile = "server.crt"
webServer.tls.keyFile = "server.key"
```

然后访问 `https://[serverAddr]:7500`，通过安全的 HTTPS 连接查看面板，用户名和密码均为 `admin`。

![面板](/doc/pic/dashboard.png)

### 客户端管理界面 <a id="client-admin-ui"></a>

客户端管理界面可帮助你检查和管理 frpc 的配置与代理。

为管理界面配置一个地址即可启用此功能：

```toml
webServer.addr = "127.0.0.1"
webServer.port = 7400
webServer.user = "admin"
webServer.password = "admin"
```

然后访问 `http://127.0.0.1:7400` 查看管理界面，用户名和密码均为 `admin`。

#### 动态代理管理（Store） <a id="dynamic-proxy-management-store"></a>

你可以在运行时通过 Web UI 或 API 动态创建、更新和删除代理和访问者，而无需重启 frpc。

要启用此功能，请配置 `store.path` 来指定用于持久化配置的文件：

```toml
[store]
path = "./db.json"
```

通过 Store 管理的代理和访问者会保存到磁盘，并在 frpc 重启时自动恢复。它们与配置文件中定义的代理协同工作——名称冲突时，Store 条目优先。

### 监控 <a id="monitor"></a>

启用 Web 服务器后，frps 会将监控数据缓存 7 天。进程重启后缓存将被清除。

frps 和 frpc 都支持单独的 `metricsServer` 监听器，用于健康检查和可选的性能分析，而无需启用面板或管理 API。它默认处于禁用状态（`metricsServer.port = 0`），除非另有配置，否则绑定到 `127.0.0.1`。

`/healthz` 在不进行认证的情况下返回空的 HTTP 200 响应。它检查 HTTP 服务器是否有响应；它不表示 frpc 是否已连接到 frps，也不表示代理是否已就绪。

#### Prometheus

在 `frps.toml` 中配置一个专用监听器：

```toml
metricsServer.addr = "127.0.0.1"
metricsServer.port = 7501
metricsServer.user = "monitor"
metricsServer.password = "change-me"
# 可选的 TLS，独立于 webServer：
# metricsServer.tls.certFile = "metrics.crt"
# metricsServer.tls.keyFile = "metrics.key"
# 除非显式启用，否则性能分析处于禁用状态：
# metricsServer.pprofEnable = true
```

使用这些 Basic Auth 凭据抓取 `http://127.0.0.1:7501/metrics`。这会自动启用 frps 业务指标，即使 `webServer` 已禁用且 `enablePrometheus` 未设置也是如此。凭据和 TLS 独立于 `webServer`；配置凭据后，`/metrics` 和性能分析端点都要求认证。`/healthz` 仍然允许匿名访问。

设置 `metricsServer.pprofEnable = true` 可在此监听器上暴露 `/debug/pprof/` 和性能分析端点。`/debug/pprof/cmdline` 被排除在外。frpc 也会在此监听器上提供 `/metrics`，但仅包含 Go 运行时指标：不包含代理、流量或客户端数据，且在所有平台上都是同一组指标。

`webServer` 上的 `/healthz`、`/metrics` 和 pprof 端点已弃用，但仍然可用。`enablePrometheus = true` 仍会在面板监听器上启用旧版 frps `/metrics` 端点。请将健康检查探针、Prometheus 抓取和性能分析迁移到 `metricsServer`；面板和管理 API 继续使用 `webServer`。

### 客户端认证 <a id="authenticating-the-client"></a>

有 2 种认证方法可用于认证 frpc 与 frps。

你可以通过配置 `frpc.toml` 和 `frps.toml` 中的 `auth.method` 来决定使用哪一种，默认为 token。

配置 `auth.additionalScopes = ["HeartBeats"]` 将使用已配置的认证方法，在 frpc 与 frps 之间的每次心跳上添加并验证认证。

配置 `auth.additionalScopes = ["NewWorkConns"]` 将对 frpc 与 frps 之间的每个新工作连接执行同样的操作。

#### Token 认证 <a id="token-authentication"></a>

当在 `frpc.toml` 和 `frps.toml` 中指定 `auth.method = "token"` 时，将使用基于 token 的认证。

确保在 `frps.toml` 和 `frpc.toml` 中指定相同的 `auth.token`，以便 frpc 通过 frps 的校验

##### Token 来源 <a id="token-source"></a>

frp 支持使用 `tokenSource` 配置从外部来源读取认证 token。目前支持基于文件的 token 来源。

**基于文件的 token 来源：**

```toml
# frpc.toml
auth.method = "token"
auth.tokenSource.type = "file"
auth.tokenSource.file.path = "/path/to/token/file"
```

token 将在启动时从指定的文件读取。这适用于 token 由外部系统管理，或出于安全原因需要与配置文件分开保存的场景。

#### OIDC 认证 <a id="oidc-authentication"></a>

当在 `frpc.toml` 和 `frps.toml` 中指定 `auth.method = "oidc"` 时，将使用基于 OIDC 的认证。

OIDC 是 OpenID Connect 的缩写，所使用的流程称为[客户端凭据授权](https://tools.ietf.org/html/rfc6749#section-4.4)。

要使用此认证类型，请按如下方式配置 `frpc.toml` 和 `frps.toml`：

```toml
# frps.toml
auth.method = "oidc"
auth.oidc.issuer = "https://example-oidc-issuer.com/"
auth.oidc.audience = "https://oidc-audience.com/.default"
```

```toml
# frpc.toml
auth.method = "oidc"
auth.oidc.clientID = "98692467-37de-409a-9fac-bb2585826f18" # 替换为 OIDC 客户端 ID
auth.oidc.clientSecret = "oidc_secret"
auth.oidc.audience = "https://oidc-audience.com/.default"
auth.oidc.tokenEndpointURL = "https://example-oidc-endpoint.com/oauth2/v2.0/token"
```

### 加密与压缩 <a id="encryption-and-compression"></a>

这些功能默认关闭。你可以开启加密和/或压缩：

```toml
# frpc.toml

[[proxies]]
name = "ssh"
type = "tcp"
localPort = 22
remotePort = 6000
transport.useEncryption = true
transport.useCompression = true
```

#### TLS

自 v0.50.0 起，`transport.tls.enable` 和 `transport.tls.disableCustomTLSFirstByte` 的默认值已更改为 true，默认启用 TLS。

对于端口复用，frp 会发送首字节 `0x17` 来建立 TLS 连接。仅当你将 `transport.tls.disableCustomTLSFirstByte` 设置为 false 时，这才会生效。

要**强制** `frps` 仅接受 TLS 连接，请在 `frps.toml` 中配置 `transport.tls.force = true`。**这是可选的。**

**`frpc` 的 TLS 设置：**

```toml
transport.tls.enable = true
transport.tls.certFile = "certificate.crt"
transport.tls.keyFile = "certificate.key"
transport.tls.trustedCaFile = "ca.crt"
```

默认情况下，当 `transport.tls.trustedCaFile` 和 `transport.tls.useSystemCa` 均未设置时，`frpc` 不会验证服务端证书。设置 `transport.tls.useSystemCa = true` 可使用主机的系统 CA 进行验证。如果同时设置了 `trustedCaFile`，其 CA 证书会被添加到系统 CA 池中；仅设置 `trustedCaFile` 时，只信任该文件中的 CA。CA 加载或证书验证失败会导致连接失败，而不会回退到其他信任来源或跳过验证。

`useSystemCa` 仅在 `frpc` 的 `transport.tls` 中受支持，并且要求 `transport.tls.enable = true`，除非 `transport.protocol = "wss"`。使用 `wss` 时，外层 TLS 连接始终启用，验证应用于 TLS 端点，该端点可能是反向代理。在 `frps` 的 `transport.tls` 或任一进程的 `webServer.tls`、`metricsServer.tls` 中设置 `useSystemCa = true` 都属于配置错误。

**`frps` 的 TLS 设置：**

```toml
transport.tls.force = true
transport.tls.certFile = "certificate.crt"
transport.tls.keyFile = "certificate.key"
transport.tls.trustedCaFile = "ca.crt"
```

你将需要**一个根 CA 证书**和**至少一个 SSL/TLS 证书**。它**可以**是自签名的，也可以是常规的（例如 Let's Encrypt 或其他 SSL/TLS 证书提供商颁发的）。

如果你通过 IP 地址而不是主机名使用 `frp`，请确保在生成 SSL/TLS 证书时在主题备用名称（SAN）区域设置相应的 IP 地址。

示例：

* 准备 openssl 配置文件。它在 Linux 系统中位于 `/etc/pki/tls/openssl.cnf`，在 MacOS 中位于 `/System/Library/OpenSSL/openssl.cnf`，你可以将其复制到当前路径，例如 `cp /etc/pki/tls/openssl.cnf ./my-openssl.cnf`。如果不存在，你可以自行构建，例如：
```
cat > my-openssl.cnf << EOF
[ ca ]
default_ca = CA_default
[ CA_default ]
x509_extensions = usr_cert
[ req ]
default_bits        = 2048
default_md          = sha256
default_keyfile     = privkey.pem
distinguished_name  = req_distinguished_name
attributes          = req_attributes
x509_extensions     = v3_ca
string_mask         = utf8only
[ req_distinguished_name ]
[ req_attributes ]
[ usr_cert ]
basicConstraints       = CA:FALSE
nsComment              = "OpenSSL Generated Certificate"
subjectKeyIdentifier   = hash
authorityKeyIdentifier = keyid,issuer
[ v3_ca ]
subjectKeyIdentifier   = hash
authorityKeyIdentifier = keyid:always,issuer
basicConstraints       = CA:true
EOF
```

* 构建 CA 证书：
```
openssl genrsa -out ca.key 2048
openssl req -x509 -new -nodes -key ca.key -subj "/CN=example.ca.com" -days 5000 -out ca.crt
```

* 构建 frps 证书：
```
openssl genrsa -out server.key 2048

openssl req -new -sha256 -key server.key \
    -subj "/C=XX/ST=DEFAULT/L=DEFAULT/O=DEFAULT/CN=server.com" \
    -reqexts SAN \
    -config <(cat my-openssl.cnf <(printf "\n[SAN]\nsubjectAltName=DNS:localhost,IP:127.0.0.1,DNS:example.server.com")) \
    -out server.csr

openssl x509 -req -days 365 -sha256 \
	-in server.csr -CA ca.crt -CAkey ca.key -CAcreateserial \
	-extfile <(printf "subjectAltName=DNS:localhost,IP:127.0.0.1,DNS:example.server.com") \
	-out server.crt
```

* 构建 frpc 证书：
```
openssl genrsa -out client.key 2048
openssl req -new -sha256 -key client.key \
    -subj "/C=XX/ST=DEFAULT/L=DEFAULT/O=DEFAULT/CN=client.com" \
    -reqexts SAN \
    -config <(cat my-openssl.cnf <(printf "\n[SAN]\nsubjectAltName=DNS:client.com,DNS:example.client.com")) \
    -out client.csr

openssl x509 -req -days 365 -sha256 \
    -in client.csr -CA ca.crt -CAkey ca.key -CAcreateserial \
	-extfile <(printf "subjectAltName=DNS:client.com,DNS:example.client.com") \
	-out client.crt
```

### 热重载 frpc 配置 <a id="hot-reloading-frpc-configuration"></a>

启用 HTTP API 需要 `webServer` 字段：

```toml
# frpc.toml
webServer.addr = "127.0.0.1"
webServer.port = 7400
```

然后运行命令 `frpc reload -c ./frpc.toml`，等待约 10 秒，让 `frpc` 创建、更新或移除代理。

对于使用 `https2http` 或 `https2https` 的未变更代理，`frpc reload` 还会重新读取证书和密钥文件，以便外部续期的证书在新的 TLS 握手中生效，而不会中断现有连接。文件内容未变时，证书保持不变。如果任一文件无法读取或证书对无效，代理会保留之前的证书，并在其状态和日志中报告错误；重载仍然成功。重试成功后该错误会被清除。生成的自签名证书保持不变，Store API 更新也不会为未变更的代理刷新证书。

**请注意，除 'start' 外，全局客户端参数不会被修改。**

`start` 是一个全局白名单，在所有来源（配置文件/包含文件/Store）合并后进行评估。如果 `start` 非空，任何未列在其中的代理或访问者都不会启动，包括通过 Store API 创建的条目。

`start` 主要是为了兼容性而保留，通常不建议在新配置中使用。请优先使用每个代理/访问者各自的 `enabled`，除非你明确需要这种全局白名单行为，否则请将 `start` 留空。

你可以在重载前运行命令 `frpc verify -c ./frpc.toml`，检查是否存在配置错误。

### 从客户端获取代理状态 <a id="get-proxy-status-from-client"></a>

使用 `frpc status -c ./frpc.toml` 获取所有代理的状态。启用 HTTP API 需要 `webServer` 字段。

### 仅在服务端允许特定端口 <a id="only-allowing-certain-ports-on-the-server"></a>

`frps.toml` 中的 `allowPorts` 用于避免端口滥用：

```toml
# frps.toml
allowPorts = [
  { start = 2000, end = 3000 },
  { single = 3001 },
  { single = 3003 },
  { start = 4000, end = 50000 }
]
```

### 端口复用 <a id="port-reuse"></a>

frps 中的 `vhostHTTPPort` 和 `vhostHTTPSPort` 可以与 `bindPort` 使用相同的端口。frps 会检测连接使用的协议并相应地处理。

需要注意的是，如果你希望将 `vhostHTTPSPort` 和 `bindPort` 配置为同一端口，需要先将 `transport.tls.disableCustomTLSFirstByte` 设置为 false。

我们希望将来尝试允许使用不同协议的多个代理绑定同一个远程端口。

### 带宽限制 <a id="bandwidth-limit"></a>

#### 为每个代理单独设置 <a id="for-each-proxy"></a>

```toml
# frpc.toml

[[proxies]]
name = "ssh"
type = "tcp"
localPort = 22
remotePort = 6000
transport.bandwidthLimit = "1MB"
```

在每个代理的配置中设置 `transport.bandwidthLimit` 即可启用此功能。支持的单位为 `MB` 和 `KB`。

将 `transport.bandwidthLimitMode` 设置为 `client` 或 `server`，以在客户端或服务端限制带宽。默认为 `client`。

### TCP 流多路复用 <a id="tcp-stream-multiplexing"></a>

frp 自 v0.10.0 起支持 TCP 流多路复用，类似于 HTTP2 多路复用，此时所有到同一 frpc 的逻辑连接都会复用同一条 TCP 连接。

你可以通过修改 `frps.toml` 和 `frpc.toml` 来禁用此功能：

```toml
# frps.toml 和 frpc.toml，必须保持一致
transport.tcpMux = false
```

### 支持 KCP 协议 <a id="support-kcp-protocol"></a>

KCP 是一种快速且可靠的协议，可将平均延迟降低 30% 到 40%，并将最大延迟降低到原来的三分之一，代价是比 TCP 多浪费 10% 到 20% 的带宽。

KCP 模式使用 UDP 作为底层传输。在 frp 中使用 KCP：

1. 在 frps 中启用 KCP：

  ```toml
  # frps.toml
  bindPort = 7000
  # 为 KCP 指定一个 UDP 端口。
  kcpBindPort = 7000
  ```

  `kcpBindPort` 的端口号可以与 `bindPort` 相同，因为 `bindPort` 字段指定的是 TCP 端口。

2. 配置 `frpc.toml` 使用 KCP 连接 frps：

  ```toml
  # frpc.toml
  serverAddr = "x.x.x.x"
  # 与 frps.toml 中的 'kcpBindPort' 相同
  serverPort = 7000
  transport.protocol = "kcp"
  ```

### 支持 QUIC 协议 <a id="support-quic-protocol"></a>

QUIC 是一种构建在 UDP 之上的新型多路复用传输协议。

在 frp 中使用 QUIC：

1. 在 frps 中启用 QUIC：

  ```toml
  # frps.toml
  bindPort = 7000
  # 为 QUIC 指定一个 UDP 端口。
  quicBindPort = 7000
  ```

  `quicBindPort` 的端口号可以与 `bindPort` 相同，因为 `bindPort` 字段指定的是 TCP 端口。

2. 配置 `frpc.toml` 使用 QUIC 连接 frps：

  ```toml
  # frpc.toml
  serverAddr = "x.x.x.x"
  # 与 frps.toml 中的 'quicBindPort' 相同
  serverPort = 7000
  transport.protocol = "quic"
  ```

### 连接池 <a id="connection-pooling"></a>

默认情况下，frps 会在收到用户请求时为后端服务新建一条 frpc 连接。使用连接池后，frps 会保持一定数量的预先建立的连接，从而减少建立连接所需的时间。

此功能适用于大量短连接场景。

1. 在 `frps.toml` 中配置每个代理可使用的连接池数量上限：

  ```toml
  # frps.toml
  transport.maxPoolCount = 5
  ```

2. 启用连接池并指定连接池数量：

  ```toml
  # frpc.toml
  transport.poolCount = 1
  ```

### 负载均衡 <a id="load-balancing"></a>

负载均衡由 `group` 提供支持。

目前此功能仅适用于 `tcp`、`http`、`tcpmux` 类型。

```toml
# frpc.toml

[[proxies]]
name = "test1"
type = "tcp"
localPort = 8080
remotePort = 80
loadBalancer.group = "web"
loadBalancer.groupKey = "123"

[[proxies]]
name = "test2"
type = "tcp"
localPort = 8081
remotePort = 80
loadBalancer.group = "web"
loadBalancer.groupKey = "123"
```

`loadBalancer.groupKey` 用于身份认证。

发往 80 端口的连接会被随机分发到同一组中的代理。

对于 `tcp` 类型，同一组中的 `remotePort` 应当相同。

对于 `http` 类型，同一组中的 `customDomains`、`subdomain`、`locations` 应当相同。

### 服务健康检查 <a id="service-health-check"></a>

健康检查功能可以帮助你在使用负载均衡时实现高可用。

添加 `healthCheck.type = "tcp"` 或 `healthCheck.type = "http"` 即可启用健康检查。

健康检查类型为 **tcp** 时，会对服务端口进行探测（TCPing）：

```toml
# frpc.toml

[[proxies]]
name = "test1"
type = "tcp"
localPort = 22
remotePort = 6000
# 启用 TCP 健康检查
healthCheck.type = "tcp"
# TCPing 超时时间（秒）
healthCheck.timeoutSeconds = 3
# 如果连续 3 次健康检查失败，该代理将被从 frps 中移除
healthCheck.maxFailed = 3
# 每 10 秒进行一次健康检查
healthCheck.intervalSeconds = 10
```

健康检查类型为 **http** 时，会向服务发送一个 HTTP 请求，并期望返回 HTTP 2xx OK 响应：

```toml
# frpc.toml

[[proxies]]
name = "web"
type = "http"
localIP = "127.0.0.1"
localPort = 80
customDomains = ["test.example.com"]
# 启用 HTTP 健康检查
healthCheck.type = "http"
# frpc 将向 '/status' 发送 GET 请求
# 并期望收到 HTTP 2xx OK 响应
healthCheck.path = "/status"
healthCheck.timeoutSeconds = 3
healthCheck.maxFailed = 3
healthCheck.intervalSeconds = 10
```

### 重写 HTTP Host 请求头 <a id="rewriting-the-http-host-header"></a>

默认情况下，frp 不会对隧道的 HTTP 请求做任何修改，因为它是逐字节原样传输的。

不过，对于 Web 服务器和 HTTP 请求而言，你的 Web 服务器可能会依赖 `Host` HTTP 请求头来确定要访问的网站。frp 可以使用 `hostHeaderRewrite` 字段在转发 HTTP 请求时重写 `Host` 请求头：

```toml
# frpc.toml

[[proxies]]
name = "web"
type = "http"
localPort = 80
customDomains = ["test.example.com"]
hostHeaderRewrite = "dev.example.com"
```

当 HTTP 请求到达实际 Web 服务器时，其 `Host` 请求头会被重写为 `Host: dev.example.com`，尽管来自浏览器的请求中可能是 `Host: test.example.com`。

### 设置其他 HTTP 请求头 <a id="setting-other-http-headers"></a>

与 `Host` 类似，使用 `http` 代理类型时，你可以覆盖其他 HTTP 请求和响应头。

```toml
# frpc.toml

[[proxies]]
name = "web"
type = "http"
localPort = 80
customDomains = ["test.example.com"]
hostHeaderRewrite = "dev.example.com"
requestHeaders.set.x-from-where = "frp"
responseHeaders.set.foo = "bar"
```

在此示例中，会在 HTTP 请求中设置请求头 `x-from-where: frp`，并在 HTTP 响应中设置响应头 `foo: bar`。

### 获取真实 IP <a id="get-real-ip"></a>

#### HTTP X-Forwarded-For

此功能适用于 `http` 代理，或启用了 `https2http` 和 `https2https` 插件的代理。

你可以从 HTTP 请求头 `X-Forwarded-For` 中获取用户的真实 IP。

#### Proxy Protocol

frp 支持 Proxy Protocol，用于将用户的真实 IP 发送给本地服务。

以下是 https 服务的示例：

```toml
# frpc.toml

[[proxies]]
name = "web"
type = "https"
localPort = 443
customDomains = ["test.example.com"]

# 目前支持 v1 和 v2
transport.proxyProtocolVersion = "v2"
```

你可以在 nginx 中启用 Proxy Protocol 支持，以通过 HTTP 请求头 `X-Real-IP` 暴露用户的真实 IP，然后在 Web 服务中读取 `X-Real-IP` 请求头来获取真实 IP。

### 为 Web 服务启用 HTTP Basic Auth（密码认证） <a id="require-http-basic-auth-password-for-web-services"></a>

除非用密码保护，否则任何能猜到你的隧道 URL 的人都可以访问你的本地 Web 服务器。

这会对所有请求强制启用 HTTP Basic Auth，使用 frpc 配置文件中指定的用户名和密码。

仅当代理类型为 http 时可启用。

```toml
# frpc.toml

[[proxies]]
name = "web"
type = "http"
localPort = 80
customDomains = ["test.example.com"]
httpUser = "abc"
httpPassword = "abc"
```

在浏览器中访问 `http://test.example.com`，现在会提示你输入用户名和密码。

### 自定义子域名 <a id="custom-subdomain-names"></a>

当多人共用一个 frps 服务器时，为 http 和 https 类型使用 `subdomain` 配置会很方便。

```toml
# frps.toml
subDomainHost = "frps.com"
```

将 `*.frps.com` 解析到 frps 服务器的 IP。这通常称为通配符 DNS 记录。

```toml
# frpc.toml

[[proxies]]
name = "web"
type = "http"
localPort = 80
subdomain = "test"
```

现在你可以在 `test.frps.com` 上访问你的 Web 服务。

注意，如果 `subdomainHost` 不为空，则 `customDomains` 不应是 `subdomainHost` 的子域名。

### URL 路由 <a id="url-routing"></a>

frp 支持通过 URL 路由将 HTTP 请求转发到不同的后端 Web 服务。

`locations` 指定用于路由的 URL 前缀。frps 会优先查找由字面量字符串给出的最具体的匹配前缀，与列出的顺序无关。

```toml
# frpc.toml

[[proxies]]
name = "web01"
type = "http"
localPort = 80
customDomains = ["web.example.com"]
locations = ["/"]

[[proxies]]
name = "web02"
type = "http"
localPort = 81
customDomains = ["web.example.com"]
locations = ["/news", "/about"]
```

URL 前缀为 `/news` 或 `/about` 的 HTTP 请求将被转发到 **web02**，其他请求将被转发到 **web01**。

### TCP 端口复用 <a id="tcp-port-multiplexing"></a>

frp 支持在 frps 的单个端口上接收发往不同代理的 TCP socket，类似于 `vhostHTTPPort` 和 `vhostHTTPSPort`。

目前唯一支持的 TCP 端口复用方式是 `httpconnect`——HTTP CONNECT 隧道。

在 frps 中将 `tcpmuxHTTPConnectPort` 设置为非 0 值时，frps 会监听该端口以处理 HTTP CONNECT 请求。

HTTP CONNECT 请求中的 host 将用于在 frps 中匹配代理。当 `multiplexer = "httpconnect"` 时，可以在 frpc 中通过为 `tcpmux` 代理配置 `customDomains` 和/或 `subdomain` 来配置代理 host。

例如：

```toml
# frps.toml
bindPort = 7000
tcpmuxHTTPConnectPort = 1337
```

```toml
# frpc.toml
serverAddr = "x.x.x.x"
serverPort = 7000

[[proxies]]
name = "proxy1"
type = "tcpmux"
multiplexer = "httpconnect"
customDomains = ["test1"]
localPort = 80

[[proxies]]
name = "proxy2"
type = "tcpmux"
multiplexer = "httpconnect"
customDomains = ["test2"]
localPort = 8080
```

在上述配置中，可以通过类似下面的 HTTP CONNECT 请求头联系 1337 端口上的 frps：

```
CONNECT test1 HTTP/1.1\r\n\r\n
```
该连接将被路由到 `proxy1`。

### 通过代理连接 frps <a id="connecting-to-frps-via-proxy"></a>

如果设置了操作系统环境变量 `HTTP_PROXY`，或者在 frpc.toml 文件中设置了 `transport.proxyURL`，frpc 就可以通过代理连接 frps。

仅在协议为 tcp 时有效。

```toml
# frpc.toml
serverAddr = "x.x.x.x"
serverPort = 7000
transport.proxyURL = "http://user:pwd@192.168.1.128:8080"
```

### 端口范围映射 <a id="port-range-mapping"></a>

*v0.56.0 新增*

我们可以使用 Go 模板的范围语法配合内置的 `parseNumberRangePair` 函数来实现端口范围映射。

下面的示例在运行时将创建 8 个名为 `test-6000, test-6001 ... test-6007` 的代理，每个代理都将远程端口映射到本地端口。

```
{{- range $_, $v := parseNumberRangePair "6000-6006,6007" "6000-6006,6007" }}
[[proxies]]
name = "tcp-{{ $v.First }}"
type = "tcp"
localPort = {{ $v.First }}
remotePort = {{ $v.Second }}
{{- end }}
```

### 客户端插件 <a id="client-plugins"></a>

默认情况下，frpc 只将请求转发到本地的 TCP 或 UDP 端口。

插件用于提供丰富的功能。内置插件包括 `unix_domain_socket`、`http_proxy`、`socks5`、`static_file`、`http2https`、`https2http`、`https2https`，你可以查看[示例用法](#example-usage)。

使用 **http_proxy** 插件：

```toml
# frpc.toml

[[proxies]]
name = "http_proxy"
type = "tcp"
remotePort = 6000
[proxies.plugin]
type = "http_proxy"
httpUser = "abc"
httpPassword = "abc"
```

`httpUser` 和 `httpPassword` 是 `http_proxy` 插件使用的配置参数。

### 服务端管理插件 <a id="server-manage-plugins"></a>

阅读[文档](/doc/server_plugin.md)。

在 [gofrp/plugin](https://github.com/gofrp/plugin) 中查找更多插件。

### SSH 隧道网关 <a id="ssh-tunnel-gateway"></a>

*v0.53.0 新增*

frp 支持在 frps 端监听一个 SSH 端口，并通过 SSH -R 协议实现 TCP 协议代理，无需依赖 frpc。

```toml
# frps.toml
sshTunnelGateway.bindPort = 2200
```

运行 `./frps -c frps.toml` 时，当前工作目录中会自动创建一个名为 `.autogen_ssh_key` 的私钥文件。该生成的私钥文件将由 frps 中的 SSH 服务器使用。

执行以下命令

```bash
ssh -R :80:127.0.0.1:8080 v0@{frp address} -p 2200 tcp --proxy_name "test-tcp" --remote_port 9090
```

会在 frps 上建立一个代理，将本地的 8080 服务转发到 9090 端口。

```bash
frp (via SSH) (Ctrl+C to quit)

User:
ProxyName: test-tcp
Type: tcp
RemoteAddress: :9090
```

这等价于：

```bash
frpc tcp --proxy_name "test-tcp" --local_ip 127.0.0.1 --local_port 8080 --remote_port 9090
```

更多信息请参考此[文档](/doc/ssh_tunnel_gateway.md)。

### 虚拟网络（VirtualNet） <a id="virtual-network-virtualnet"></a>

*v0.62.0 新增的 Alpha 特性*

VirtualNet 特性使 frp 能够通过 TUN 接口在客户端和访问者之间创建并管理虚拟网络连接。这允许在机器之间进行 IP 级路由，将 frp 从简单的端口转发扩展为支持完整的网络连接。

有关配置和使用的详细信息，请参考 [VirtualNet 文档](/doc/virtual_net.md)。

## 特性开关 <a id="feature-gates"></a>

frp 支持通过特性开关来启用或禁用实验性特性。这允许用户在特性被认为稳定之前提前试用新特性。

### 可用的特性开关 <a id="available-feature-gates"></a>

| 名称 | 阶段 | 默认值 | 描述 |
|------|-------|---------|-------------|
| VirtualNet | ALPHA | false | frp 的虚拟网络能力 |

### 启用特性开关 <a id="enabling-feature-gates"></a>

要启用实验性特性，请将特性开关添加到配置中：

```toml
featureGates = { VirtualNet = true }
```

### 特性生命周期 <a id="feature-lifecycle"></a>

特性通常经历三个阶段：
1. **ALPHA**：默认禁用，可能不稳定
2. **BETA**：可能默认启用，更稳定但仍在演进中
3. **GA（Generally Available）**：默认启用，可用于生产环境

## 相关项目 <a id="related-projects"></a>

* [gofrp/plugin](https://github.com/gofrp/plugin) - frp 插件仓库，包含基于 frp 扩展机制实现的多种插件，可满足不同场景的定制需求。
* [gofrp/tiny-frpc](https://github.com/gofrp/tiny-frpc) - 使用 ssh 协议实现的轻量版 frp 客户端（最小仅约 3.5MB），支持一些最常用的特性，适用于资源受限的设备。

## 贡献指南 <a id="contributing"></a>

有兴趣参与吗？我们很乐意帮助你！

* 查看我们的[问题列表](https://github.com/fatedier/frp/issues)，并考虑向 **dev 分支** 发送 Pull Request。
* 如果你想添加新特性，请先创建一个 issue 来描述新特性以及实现思路。提案被接受后，请实现该新特性并以 pull request 的形式提交。
* 抱歉我的英语不好。欢迎改进本文档，哪怕只是修正一些拼写错误。
* 如果你有好的想法，请发送邮件至 fatedier@gmail.com。

**注意：我们更希望你通过 [issues](https://github.com/fatedier/frp/issues) 提出建议，这样其他有同样问题的人可以快速搜索到，我们也无需重复回答。**

## 捐赠 <a id="donation"></a>

如果 frp 对你帮助很大，你可以通过以下方式支持我们：

### GitHub 赞助商 <a id="github-sponsors"></a>

通过 [Github Sponsors](https://github.com/sponsors/fatedier) 支持我们。

你可以将公司的 logo 放在本项目的 README 文件中。

### PayPal

通过 [PayPal](https://www.paypal.me/fatedier) 向我的账户 **fatedier@gmail.com** 捐赠。
