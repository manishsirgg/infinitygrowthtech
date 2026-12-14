'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const containerId = 'GTM-TNH25GQ3';
const preferenceKey = 'igt-analytics-consent-v1';
type Consent = 'granted' | 'denied';
type TagWindow = Window & { dataLayer?: unknown[]; igtTagStarted?: boolean };
const publicPage = (path: string) => !/^\/(admin|portal|api|_next)(\/|$)/i.test(path);
function consentCommand(command: 'default' | 'update', choice: Consent) {
  const w = window as TagWindow;
  w.dataLayer = w.dataLayer || [];
  function gtag(..._args: unknown[]) { w.dataLayer!.push(arguments); }
  gtag('consent', command, { analytics_storage: choice, ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
}
function loadTag() {
  const w = window as TagWindow;
  if (w.igtTagStarted) return;
  consentCommand('default', 'denied');
  consentCommand('update', 'granted');
  w.dataLayer!.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  w.igtTagStarted = true;
  const script = document.createElement('script');
  script.id = 'igt-google-tag';
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtm.js?id=' + containerId;
  document.head.appendChild(script);
}
export function GoogleTagConsent() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  useEffect(() => {
    try {
      const stored = localStorage.getItem(preferenceKey);
      if (stored === 'granted' || stored === 'denied') setChoice(stored);
    } catch { /* storage unavailable; ask again */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    if (!publicPage(pathname)) {
      if ((window as TagWindow).igtTagStarted) {
        consentCommand('update', 'denied');
        window.location.reload();
      }
      return;
    }
    if (choice === 'granted') loadTag();
  }, [ready, pathname, choice]);
  function choose(value: Consent) {
    const loaded = (window as TagWindow).igtTagStarted;
    try { localStorage.setItem(preferenceKey, value); } catch { /* session choice still applies */ }
    setChoice(value);
    setSettingsOpen(false);
    if (value === 'denied' && loaded) {
      consentCommand('update', 'denied');
      // Clear the Google Analytics first-party cookies accessible to this host.
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.split('=')[0].trim();
        if (/^_ga(?:_|$)/.test(name)) {
          for (const domain of ['', '; Domain=' + location.hostname, '; Domain=.infinitygrowthtech.com']) {
            document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax; Secure' + domain;
          }
        }
      }
      window.location.reload();
    }
  }
  if (!ready || !publicPage(pathname)) return null;
  return <>
    {choice !== null && !settingsOpen && <button type="button" onClick={()=>setSettingsOpen(true)} className="fixed bottom-3 left-3 z-[45] rounded-md border border-white/20 bg-[#10171c] px-3 py-2 text-xs font-semibold text-white shadow-lg">Cookie settings</button>}
    {(choice === null || settingsOpen) && <section aria-label="Website analytics preferences" className="fixed bottom-3 left-3 right-3 z-[60] mx-auto max-w-2xl rounded-xl border border-white/20 bg-[#10171c] p-4 text-white shadow-2xl sm:p-5">
      <h2 className="font-bold">Your privacy choices</h2>
      <p className="mt-2 text-sm leading-6 text-[#c0ccd1]">We use essential technologies to operate and secure our website. Optional Google Analytics helps us understand website usage. Advertising tracking is not enabled by this choice. <Link href="/cookie-policy" className="text-[#4ade80] underline">Cookie policy</Link></p>
      <div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={()=>choose('denied')} className="rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold">Reject optional</button><button type="button" onClick={()=>choose('granted')} className="rounded-lg bg-[#4ade80] px-4 py-2 text-sm font-bold text-[#070a0d]">Allow analytics</button>{settingsOpen && <button type="button" onClick={()=>setSettingsOpen(false)} className="px-3 py-2 text-sm">Close</button>}</div>
    </section>}
  </>;
}
