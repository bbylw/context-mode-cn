// 轻量导航元数据（不包含正文），供页脚等首屏组件使用，避免把全部文档正文打进初始包。
// 由内容页的 slug/group/title 同步生成；一致性由 nav-meta.test.ts 校验。
export interface NavMetaPage {
  slug: string;
  group: string;
  title: string;
}

export const NAV_META: NavMetaPage[] = [
  {
    slug: 'overview',
    group: '快速开始',
    title: 'Context Mode 是什么',
  },
  {
    slug: 'try-it',
    group: '快速开始',
    title: '试一试：粘贴即见效',
  },
  {
    slug: 'how-it-works-overview',
    group: '快速开始',
    title: '工作原理总览',
  },
  {
    slug: 'engine-install',
    group: 'Engine 插件',
    title: '安装插件（11 款智能体）',
  },
  {
    slug: 'engine-first-session',
    group: 'Engine 插件',
    title: '第一次会话',
  },
  {
    slug: 'engine-tools',
    group: 'Engine 插件',
    title: '九个 ctx 工具参考',
  },
  {
    slug: 'engine-how-it-works',
    group: 'Engine 插件',
    title: '工作原理深入',
  },
  {
    slug: 'engine-sandbox',
    group: 'Engine 插件',
    title: '沙箱与运行时',
  },
  {
    slug: 'engine-search',
    group: 'Engine 插件',
    title: '搜索与索引',
  },
  {
    slug: 'engine-long-sessions',
    group: 'Engine 插件',
    title: '长会话与压缩恢复',
  },
  {
    slug: 'engine-agents',
    group: 'Engine 插件',
    title: '11 款智能体接入总览',
  },
  {
    slug: 'engine-doctor',
    group: 'Engine 插件',
    title: 'Doctor：检查与修复',
  },
  {
    slug: 'engine-privacy',
    group: 'Engine 插件',
    title: '隐私：数据不出本机',
  },
  {
    slug: 'engine-security',
    group: 'Engine 插件',
    title: '安全：你的权限说了算',
  },
  {
    slug: 'engine-benchmarks',
    group: 'Engine 插件',
    title: '基准测试（可复现）',
  },
  {
    slug: 'engine-vs-gateway',
    group: 'Engine 插件',
    title: 'Engine 与 Gateway 如何配合',
  },
  {
    slug: 'gateway-quick-start',
    group: 'Gateway 网关',
    title: '网关快速开始',
  },
  {
    slug: 'gateway-how-saving-works',
    group: 'Gateway 网关',
    title: '节省原理：网关如何少花钱',
  },
  {
    slug: 'gateway-recall',
    group: 'Gateway 网关',
    title: 'Recall：长会话永不压缩',
  },
  {
    slug: 'gateway-memory',
    group: 'Gateway 网关',
    title: 'Memory：带双时钟的记忆',
  },
  {
    slug: 'gateway-protect',
    group: 'Gateway 网关',
    title: 'Protect：工具调用防火墙',
  },
  {
    slug: 'gateway-search',
    group: 'Gateway 网关',
    title: '搜索：找回任何一次输出',
  },
  {
    slug: 'gateway-skills',
    group: 'Gateway 网关',
    title: 'Skills：一次添加，处处可用',
  },
  {
    slug: 'gateway-session-resume',
    group: 'Gateway 网关',
    title: '会话恢复：换台机器接着干',
  },
  {
    slug: 'gateway-active-context',
    group: 'Gateway 网关',
    title: '活跃上下文：200K / 500K / 1M',
  },
  {
    slug: 'gateway-instructions',
    group: 'Gateway 网关',
    title: 'Instructions：全局指令',
  },
  {
    slug: 'gateway-prompt-caching',
    group: 'Gateway 网关',
    title: '提示词缓存',
  },
  {
    slug: 'gateway-plans',
    group: 'Gateway 网关',
    title: '套餐与限额',
  },
  {
    slug: 'gateway-benchmarks',
    group: 'Gateway 网关',
    title: '网关基准测试',
  },
  {
    slug: 'gateway-ci',
    group: 'Gateway 网关',
    title: '无头 CI：两行接入',
  },
  {
    slug: 'gateway-cli',
    group: 'Gateway 网关',
    title: '网关 CLI 参考',
  },
  {
    slug: 'gateway-landscape',
    group: 'Gateway 网关',
    title: '选型地图：同类工具对比',
  },
  {
    slug: 'engine-for-agents',
    group: '参考与评测',
    title: '给 AI 的说明（事实口径）',
  },
  {
    slug: 'license',
    group: '参考与评测',
    title: '许可证与社区',
  },
];
