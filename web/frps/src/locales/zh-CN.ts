const zhCN: Record<string, string> = {
  // Page title
  'frp server': 'frp 服务端',

  // Header & navigation
  Server: '服务端',
  Overview: '概览',
  Clients: '客户端',
  Proxies: '代理',
  'Toggle menu': '切换菜单',

  // Common
  Refresh: '刷新',
  Enabled: '已启用',
  Disabled: '已禁用',
  Online: '在线',
  Offline: '离线',
  Today: '今天',
  Now: '当前',
  Port: '端口',
  'no limit': '无限制',
<<<<<<< Updated upstream
=======
  IP: 'IP',
>>>>>>> Stashed changes

  // Server overview
  'Connected clients': '已连接客户端',
  'Active proxies': '活跃代理',
  Connections: '连接数',
  'Current connections': '当前连接数',
  Traffic: '流量',
  'Total today': '今日总计',
  'Network Traffic': '网络流量',
  Inbound: '入站',
  Outbound: '出站',
  'Proxy Types': '代理类型',
  'No active proxies': '无活跃代理',
  'Server Configuration': '服务端配置',
  'Bind Port': '绑定端口',
  'KCP Port': 'KCP 端口',
  'QUIC Port': 'QUIC 端口',
  'HTTP Port': 'HTTP 端口',
  'HTTPS Port': 'HTTPS 端口',
  'TCPMux Port': 'TCPMux 端口',
  'Subdomain Host': '子域名主机',
  'Max Pool Count': '最大连接池数量',
  'Max Ports/Client': '每客户端最大端口数',
  'Allow Ports': '允许端口',
  'TLS Force': '强制 TLS',
  'Heartbeat Timeout': '心跳超时',
  'Get server info from frps failed!': '获取 frps 服务端信息失败！',

  // Clients list
  'Manage connected clients and their status': '管理已连接的客户端及其状态',
  'Search clients...': '搜索客户端...',
  'No clients found': '未找到客户端',
  'Failed to fetch clients: {error}': '获取客户端失败：{error}',

  // Client detail
  'Run ID': '运行 ID',
  Protocol: '协议',
  'First Connected': '首次连接',
  Connected: '已连接',
  Disconnected: '已断开',
  'Search proxies...': '搜索代理...',
  'Loading...': '加载中...',
  'No proxies match "{query}"': '没有匹配 "{query}" 的代理',
  'No proxies found': '未找到代理',
  'Client not found': '未找到客户端',
  "The client doesn't exist or has been removed.": '该客户端不存在或已被移除。',
  'Back to Clients': '返回客户端列表',
  'Failed to fetch client: {error}': '获取客户端失败：{error}',
  'Failed to fetch proxies: {error}': '获取代理失败：{error}',

  // Proxies list
  'View and manage all proxy configurations': '查看并管理所有代理配置',
  'Clear Offline': '清除离线代理',
  'Are you sure you want to clear all offline proxies?':
    '确定要清除所有离线代理吗？',
  Clear: '清除',
  'Successfully cleared offline proxies': '已成功清除离线代理',
  'Failed to clear offline proxies: {error}': '清除离线代理失败：{error}',

  // Proxy detail
  'Last Started': '上次启动',
  'Last Closed': '上次关闭',
  Configuration: '配置',
  Encryption: '加密',
  Compression: '压缩',
  'Custom Domains': '自定义域名',
  Subdomain: '子域名',
  Locations: '路径',
  'Host Rewrite': '主机重写',
  Multiplexer: '多路复用器',
  'Route By HTTP User': '按 HTTP 用户路由',
  'Traffic Statistics': '流量统计',
  'Proxy not found': '未找到代理',
  "The proxy doesn't exist or has been removed.": '该代理不存在或已被移除。',
  'Back to Proxies': '返回代理列表',
  'Failed to fetch proxy: {error}': '获取代理失败：{error}',

  // Proxy card
  'Port:': '端口：',
  'Connections:': '连接数：',
  'Client:': '客户端：',

  // Traffic
  'In: {value}': '入站：{value}',
  'Out: {value}': '出站：{value}',
  'Traffic In': '入站流量',
  'Traffic Out': '出站流量',
  'No traffic data': '暂无流量数据',
  'Get traffic info failed! {error}': '获取流量信息失败！{error}',

  // Relative time
  '{count} years ago': '{count} 年前',
  '{count} months ago': '{count} 个月前',
  '{count} days ago': '{count} 天前',
  '{count} hours ago': '{count} 小时前',
  '{count} minutes ago': '{count} 分钟前',
  '{count} seconds ago': '{count} 秒前',

  // Client protocol badge
  'Protocol {protocol}': '协议 {protocol}',

  // API errors
  'Invalid API v2 response': '无效的 API v2 响应',
  'Unsupported proxy spec: {spec}': '不支持的代理类型：{spec}',
}

export default zhCN
