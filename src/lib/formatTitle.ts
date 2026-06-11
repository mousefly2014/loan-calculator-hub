// src/lib/formatTitle.ts

/** 把 camelCase 转成可读文本 */
export function formatCamelCase(text: string) {
  return text.replace(/([a-z])([A-Z])/g, "$1 $2");
}

/** 把 slug（kebab-case） 转成可读文本 */
export function formatSlug(text: string) {
  return text
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/** 智能统一格式化，支持 slug 和 camelCase */
export function formatTitle(text: string) {
  if (!text) return "";

  // slug 优先处理
  if (text.includes("-")) {
    return text
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  // 默认处理 camelCase
  return text.replace(/([a-z])([A-Z])/g, "$1 $2");
}