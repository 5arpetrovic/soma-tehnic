# soma-tehnic.rs

One-page sajt za SOMA tehniku (Jelena Jocić). Čist HTML/CSS/JS, bez build koraka i bez spoljnih zavisnosti.

## Deploy (Vercel)
1. Vercel → Add New → Project → importuj ovaj repozitorijum.
2. Framework preset: **Other**, Build command: prazno, Output directory: `.`
3. Settings → Domains → dodaj `soma-tehnic.rs` i `www.soma-tehnic.rs`, pa kod registra domena podesi DNS kako Vercel kaže.

## Pre puštanja uživo – TODO
- `index.html`, sekcija `#kontakt`: telefon (`tel:`), Viber i WhatsApp broj (format `381...` bez nule), e-mail, adresa, radno vreme.
- Kad bude adresa: dodati `address` i `telephone` u JSON-LD (`HealthAndBeautyBusiness`) i u `llms.txt`.
- Jelenina fotografija: `assets/img/jelena.webp` umesto `.photo-ph` bloka.
- Google Search Console: dodati sajt i poslati `sitemap.xml`.

## Bezbednost
- Statički sajt: nema servera, baze, formi ni admin panela koje bi neko mogao da napadne.
- `vercel.json` postavlja stroge zaglavlja: CSP (samo sopstveni resursi), HSTS, zabrana iframe-a (clickjacking), nosniff, Permissions-Policy.
- Fontovi su lokalni (bez Google Fonts) – nema praćenja posetilaca.
- Uključi 2FA na GitHub, Vercel i nalogu kod registra domena – to su jedine tačke preko kojih se sajt može preuzeti.
