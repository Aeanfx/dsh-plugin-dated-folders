import { z } from "zod";

/**
 * dsh-plugin-dated-folders
 *
 * A DeepSeek Harness (DSH) agent-plane plugin that injects the
 * "dated folder" rule into every model request as a system-prompt section.
 *
 * Implementation mirrors the official pattern of `@deepseek-ai/dsh-persona`
 * and `@deepseek-ai/dsh-plan-mode`: a pure consumer row that registers one
 * section through the `systemPrompt` service. It publishes no service, so in
 * an agent preset composition it sits loose (no isolate realm needed) —
 * exactly like `tool-ask-user` in the shipped `standard` preset.
 *
 * Platform: Host (agent plane). The section is folded into every model
 * request, so subagents and workflow workers inherit the rule as well.
 */

/** Cordis plugin name; used as the composition row id and in diagnostics. */
export const name = "dated-folders";

/** Hard dependency: the prompt registry this row contributes to. */
export const inject = ["systemPrompt"];

/**
 * Default rule text injected when no `section` config is provided.
 * Agents read it as a system-prompt policy section, the same way they read
 * the plan-mode policy. Override it per deployment through `config.section`.
 */
export const DEFAULT_SECTION = `文件归档规则（dsh-plugin-dated-folders）：
新生成的文件一律放入按当天日期命名的文件夹，格式为 YYYY-MM-DD_描述（如 2026-08-14_笔记）。
- 描述 ≤ 10 字节（UTF-8；约 3 个汉字或 10 个英文字母），概括当天文件内容/用途
- 路径：<工作目录>/YYYY-MM-DD_描述/<文件名>；当天已存在则复用，否则先创建
- 日期取文件生成的当天
- 适用于 write/edit 工具新建的文件、命令落盘产物、子代理与工作流生成的文件
- 编辑已有文件保持原位；用户明确指定路径时以用户为准
- 完成后在回复中给出文件的完整最终路径`;

/**
 * Runtime config schema: one optional `section` string.
 * The Cordis loader validates plugin config through this schema before
 * `apply` runs, so `z.string().default(...)` fills in the rule when the row
 * declares no `section`.
 */
export const Config = z.object({
	section: z.string().optional(),
}).default({});

/**
 * Register the dated-folder rule section for the mounting scope.
 *
 * `ctx.effect` owns the registration for the plugin fiber's lifetime: the
 * section is removed automatically when the plugin stops, updates, or is
 * removed, so no manual cleanup is needed.
 *
 * @param ctx - an agent scope context.
 * @param config - the validated rule text (`config.section`); falls back to
 * the built-in rule when the row declares no `section`.
 */
export function apply(ctx, config) {
	ctx.effect(() => ctx.systemPrompt.section({
		name: "dated-folders:policy",
		order: 55,
		text: config.section ?? DEFAULT_SECTION,
	}), "dated-folders.section()");
}

export default { name, inject, Config, apply };
