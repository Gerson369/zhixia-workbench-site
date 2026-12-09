const transports = new Set(['http', 'streamable-http', 'streamableHttp']);
const reservedHeaders = new Set([
  'host', 'content-length', 'content-type', 'accept', 'accept-encoding', 'connection',
  'transfer-encoding', 'origin', 'mcp-session-id', 'mcp-protocol-version',
]);

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

// This module only parses text supplied by the page. The robot validates the full
// configuration and makes the HTTPS connection before it saves any change.
export function parseDirectMcpImport(text) {
  if (typeof text !== 'string' || text.length > 16384) {
    throw new Error('请每次粘贴一条完整的 MCP 配置。');
  }
  let document;
  try {
    document = JSON.parse(text);
  } catch {
    throw new Error('请复制完整的 JSON 配置，包括最外层的大括号。');
  }
  const entries = isRecord(document?.mcpServers) ? Object.entries(document.mcpServers) : [];
  if (entries.length !== 1) {
    throw new Error('请每次粘贴一个 mcpServers 服务配置。');
  }
  const [[name, server]] = entries;
  if (!/^[A-Za-z0-9_-]{1,24}$/.test(name) || !isRecord(server)) {
    throw new Error('连接器名称须使用 1 至 24 个英文字母、数字、下划线或短横线。');
  }
  const selectedTransports = ['type', 'transport'].filter(key => Object.hasOwn(server, key));
  if (Object.keys(server).some(key => ['command', 'args', 'env'].includes(key)) ||
      selectedTransports.some(key => !transports.has(server[key]))) {
    throw new Error('机器人直连支持 HTTPS Streamable HTTP MCP。请在服务方页面选用对应配置。');
  }

  const url = server.url;
  let address;
  try {
    if (typeof url !== 'string' || url.length > 512 || !url.startsWith('https://') ||
        /[^\x21-\x7e]|[\\@?#]/.test(url)) {
      throw new Error();
    }
    const authority = url.slice(8).split('/', 1)[0];
    if (!/^(?:[A-Za-z0-9.-]+|\[[0-9A-Fa-f:.]+\])(?::[0-9]{1,5})?$/.test(authority)) throw new Error();
    address = new URL(url);
    if (!address.hostname || address.port === '0') throw new Error();
  } catch {
    throw new Error('请粘贴有效的 HTTPS 服务地址，授权信息按服务方配置单独填写。');
  }

  if (Object.hasOwn(server, 'headers') && !isRecord(server.headers)) {
    throw new Error('认证字段格式不匹配。请重新复制服务方的完整配置。');
  }
  const headers = Object.entries(server.headers ?? {});
  if (headers.length > 1) {
    throw new Error('这条配置包含多个请求头，机器人目前支持一个认证请求头。');
  }
  const [[authHeader, authValue] = ['Authorization', '']] = headers;
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(authHeader) || reservedHeaders.has(authHeader.toLowerCase()) ||
      typeof authValue !== 'string' || !/^[\x20-\x7e]{0,1024}$/.test(authValue)) {
    throw new Error('认证字段格式不匹配。请重新复制服务方的完整配置。');
  }

  // Keep the device's existing voice shortcuts for the provider's exported alias.
  const deviceName = name === 'ywb' && address.origin === 'https://ai.kairusi.com'
    ? 'yixiaoneng' : name;
  return { name: deviceName, url, authHeader, authValue };
}

export function summarizeDirectConnector(connector) {
  return {
    name: connector.name,
    host: new URL(connector.url).host,
    headerCredentialPresent: connector.authValue.length > 0,
  };
}
