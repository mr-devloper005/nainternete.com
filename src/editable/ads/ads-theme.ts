import type { AdSkin } from '@/lib/ads/ad-frame'

export const adSkin: AdSkin = {
  radius: '0.6vw',
  border: '1px solid #d8d2cd',
  shadow: 'none',
  background: '#ffffff',
  labelClassName: 'bg-[#080808] text-[#f2f0eb]',
}

export const adSkinBySlot: Partial<Record<string, AdSkin>> = {
  sidebar: { radius: '0.6vw', background: '#ffffff' },
  feed: { radius: '0.6vw', background: '#eeeeee' },
  footer: { radius: '0.6vw', background: '#080808', border: '1px solid rgba(255,255,255,0.14)', labelClassName: 'bg-[#00bc00] text-[#080808]' },
  header: { radius: '0.6vw', background: '#ffffff' },
  popup: { radius: '0.6vw' },
  rail: { radius: '0.6vw' },
  feature: { radius: '0.6vw' },
  interstitial: { radius: '0.6vw', shadow: '0 24px 80px rgba(8,8,8,0.36)' },
  anchor: { radius: '0.6vw', shadow: '0 12px 34px rgba(8,8,8,0.18)' },
}

export function skinFor(slot: string): AdSkin {
  return { ...adSkin, ...(adSkinBySlot[slot] ?? {}) }
}
