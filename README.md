# soma-tehnic.com

One-page sajt za SOMA tehniku (Jelena Jocić). Čist HTML/CSS/JS, bez build koraka i bez spoljnih zavisnosti.

## Deploy (Vercel)
1. Vercel → Add New → Project → importuj ovaj repozitorijum.
2. Framework preset: **Other**, Build command: prazno, Output directory: `.`
3. Settings → Domains → dodaj `soma-tehnic.com` i `www.soma-tehnic.com`, pa kod registra domena podesi DNS kako Vercel kaže.

## Pre puštanja uživo – TODO
- Google Search Console: dodati sajt i poslati `sitemap.xml`.

## Bezbednost
- Statički sajt: nema servera, baze, formi ni admin panela koje bi neko mogao da napadne.
- `vercel.json` postavlja stroge zaglavlja: CSP (samo sopstveni resursi), HSTS, zabrana iframe-a (clickjacking), nosniff, Permissions-Policy.
- Fontovi su lokalni (bez Google Fonts) – nema praćenja posetilaca.
- Uključi 2FA na GitHub, Vercel i nalogu kod registra domena – to su jedine tačke preko kojih se sajt može preuzeti.
