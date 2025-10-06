
import { clsx } from 'clsx'

export function cn(...args: any[]) {
  return clsx(args)
}
export function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .substring(0, 80)
}
