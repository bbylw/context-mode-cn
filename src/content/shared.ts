export const ENGINE_BADGE = `> [!NOTE]
> **免费 · 本地 · 私密 · 永久免费**——Context Mode Engine 以 [Elastic License 2.0](https://github.com/mksglu/context-mode/blob/main/LICENSE) 源码可得许可证发布，在家里和工作中都可免费使用。它运行在你的机器上，所有数据保存在 \`~/.context-mode\`，且零遥测。插件需要 Node 24.15.0 或更高版本。`;

export const ENGINE_VS_GATEWAY = `> [!TIP]
> **Engine 与 Gateway 是两个产品，不要混淆。**
>
> - **Context Mode Engine（插件）**——免费、本地运行，位于你的智能体内部，处理工具输出，数据留在你的机器上，零遥测。
> - **Context Mode Gateway（网关）**——可选的托管服务，位于你的智能体与模型 API 之间，把同样的思路扩展到整段对话：Recall 让长会话可检索、Memory 让事实跨会话共享、Protect 做工具调用防火墙。它需要账号与订阅。
>
> 两者可并行使用：Engine 始终免费且本地，Gateway 处理智能体发往模型的请求，各做各的一部分。`;

export interface AgentRow {
  name: string;
  install: string;
  check: string;
  update: string;
  remove: string;
  way: string;
  status: string;
}

export const AGENTS: AgentRow[] = [
  {
    name: 'Claude Code',
    install:
      'claude plugin marketplace add mksglu/context-mode\nclaude plugin install context-mode@context-mode',
    check: '/ctx-doctor',
    update: 'claude plugin update context-mode@context-mode',
    remove: 'context-mode setup --remove --agents claude-code',
    way: '插件包',
    status: '2026-10-26 以 Claude Code 2.1.309 通过 hook 检查',
  },
  {
    name: 'Codex',
    install:
      'codex plugin marketplace add mksglu/context-mode\ncodex plugin add context-mode@context-mode\nnpm i -g context-mode\ncontext-mode setup --agents codex',
    check: '/ctx-doctor',
    update: 'codex plugin marketplace upgrade context-mode',
    remove: 'context-mode setup --remove --agents codex',
    way: '插件包 + 信任 hooks',
    status: '2026-10-26 以 Codex 0.164.0 通过 hook 检查',
  },
  {
    name: 'Gemini CLI',
    install: 'gemini extensions install https://github.com/mksglu/context-mode',
    check: '/ctx-doctor',
    update: 'gemini extensions update context-mode',
    remove: 'context-mode setup --remove --agents gemini\ngemini extensions uninstall context-mode',
    way: '插件包',
    status: '2026-10-26 以 Gemini CLI 0.65.0 通过 hook 检查',
  },
  {
    name: 'Qwen Code',
    install: 'qwen extensions install https://github.com/mksglu/context-mode:context-mode',
    check: '/ctx-doctor',
    update: 'qwen extensions update context-mode',
    remove: 'context-mode setup --remove --agents qwen\nqwen extensions uninstall context-mode',
    way: '插件包',
    status: '2026-10-26 以 Qwen Code 0.26.1 通过 hook 检查',
  },
  {
    name: 'Pi',
    install: 'pi install npm:context-mode',
    check: 'pi list',
    update: 'pi update --extensions',
    remove: 'pi remove npm:context-mode',
    way: '智能体内部插件',
    status: '2026-10-26 以 Pi 0.73.1 通过 hook 检查',
  },
  {
    name: 'OpenCode',
    install: 'opencode plugin add context-mode',
    check: '/ctx-doctor',
    update: 'opencode plugin update',
    remove: 'opencode plugin remove context-mode\ncontext-mode setup --remove --agents opencode',
    way: '智能体内部插件',
    status: '2026-10-26 已检查安装与 hooks（OpenCode 1.19）',
  },
  {
    name: 'OMP',
    install: 'omp plugin install context-mode',
    check: 'omp plugin list',
    update: 'omp plugin upgrade context-mode',
    remove: 'omp plugin uninstall context-mode',
    way: '智能体内部插件',
    status: '2026-11-13 以 OMP 18.20.0 通过检查',
  },
  {
    name: 'Copilot CLI',
    install: 'npm i -g context-mode\ncontext-mode setup --agents copilot-cli',
    check: '/ctx-doctor',
    update: 'context-mode upgrade',
    remove: 'context-mode setup --remove --agents copilot-cli',
    way: 'npm + setup',
    status: '2026-10-26 以 Copilot CLI 1.0.103 通过 hook 检查',
  },
  {
    name: 'Kiro',
    install: 'npm i -g context-mode\ncontext-mode setup --agents kiro',
    check: '/ctx-doctor',
    update: 'context-mode upgrade',
    remove: 'context-mode setup --remove --agents kiro',
    way: 'npm + setup',
    status: '2026-10-26 已在 hook 设置层检查（kiro-cli 2.35.2 加载全部 6 个 hook 条目）',
  },
  {
    name: 'VS Code（Copilot）',
    install: 'npm i -g context-mode\ncontext-mode setup --agents vscode',
    check: '/ctx-doctor',
    update: 'context-mode upgrade',
    remove: 'context-mode setup --remove --agents vscode',
    way: 'npm + setup',
    status: '2026-10-26 已用文档载荷运行 hook 命令检查',
  },
  {
    name: 'ZCode',
    install:
      'zcode plugins marketplace add mksglu/context-mode\nzcode plugins install context-mode@context-mode',
    check: '/ctx-doctor',
    update: 'zcode plugins update context-mode@context-mode',
    remove: 'zcode plugins uninstall context-mode@context-mode',
    way: '插件包',
    status: '2026-10-26 通过 hook 检查',
  },
];
