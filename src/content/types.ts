export interface DocPage {
  /** 路由 slug，如 engine-install（文档内用 /docs/engine-install 访问） */
  slug: string;
  /** 所属分组 */
  group: '快速开始' | 'Engine 插件' | 'Gateway 网关' | '参考与评测';
  title: string;
  /** 一句话导语，出现在页首与目录中 */
  desc: string;
  /** 上游英文原页（便于溯源） */
  source?: string;
  /** 是否在侧边栏中置顶展示 */
  featured?: boolean;
  body: string;
}

export interface DocGroup {
  name: DocPage['group'];
  pages: DocPage[];
}
