// lib/i18n/index.ts
import { fr } from "./fr"

type Dict = typeof fr

function get(obj: any, path: string) {
  return path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj)
}

export function t(key: string, fallback?: string) {
  const value = get(fr, key)
  if (typeof value === "string") return value
  return fallback ?? key
}

// NEW: interpolation {var}
export function tf(key: string, vars?: Record<string, string | number>, fallback?: string) {
  const value = t(key, fallback)
  if (!vars) return value
  return value.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`))
}

export type I18nDict = Dict