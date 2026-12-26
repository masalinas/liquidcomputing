export type LightboxMediaKind = 'image' | 'mermaid';

export function wrapLightboxIndex(index: number, delta: number, total: number): number {
  if (total <= 0) return -1;
  const normalized = ((index + delta) % total + total) % total;
  return normalized;
}

export function formatLightboxCounter(index: number, total: number): string {
  if (total <= 1 || index < 0 || index >= total) return '';
  return `${index + 1} / ${total}`;
}

export function resolveLightboxCaption(
  kind: LightboxMediaKind,
  rawCaption?: string | null,
): string {
  const cleaned = rawCaption?.trim() ?? '';
  if (cleaned.length > 0) return cleaned;
  return kind === 'mermaid' ? 'Diagram' : '';
}
