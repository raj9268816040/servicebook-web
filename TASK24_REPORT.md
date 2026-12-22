# TASK24 report

Branch: `task24-pricing` (local commit only, no deploy, no push).

## Files changed
- `public/index.html` – meta description, JSON-LD offers (Free 0 / Plus 149 / Pro 199, monthly), hero fine-print, new 3-plan pricing section (Free/Plus/Pro cards with monthly/quarterly/annual prices, effective per-month and savings), plan-compare table (inline SVG ticks/crosses), payment (UPI), coupon, referral cards, FAQ (plans, trial, payment, coupon, referral, Madad/Support), download-section line, Madad note.
- `public/assets/plans.css` (new, linked as `plans.css?v=1`) – 3-column grid, stacks at <=900px; extra padding tweaks at <=420px (checked by CSS only, not in a browser).
- `public/refund.html`, `public/terms.html` – see below. Also fixed a stray duplicate `</main>` in refund.html.
- Not touched: `_headers`, styles.css, home.css, help.css, JS, sitemap, privacy.

All files < 600 lines (index 294). Tag balance checked by script on the 3 HTML files: OK. No Razorpay/card/netbanking/auto-renew claims; no new external URLs.

## Savings shown (computed)
Plus 3m 399 vs 447 (~11%, ~Rs133/mo); Plus yr 1499 vs 1788 (~16%, ~Rs125/mo); Pro 3m 499 vs 597 (~16%, ~Rs166/mo); Pro yr 1799 vs 2388 (~25%, ~Rs150/mo).

## Refund / terms sentences rewritten (needs owner review)
refund.html (date changed to 23 December 2026):
1. "Free plan (customer add karna aur invoice banana) hamesha free hai. Naye account ko 15 din ka free trial milta hai, ... jisme Plus ke features chalu rehte hain..."
2. "Paid plans: Plus (...) aur Pro (...). Payment abhi UPI se hota hai ...; payment ke baad screenshot ya UTR bhejein, plan 1 din ke andar chalu hota hai. Har payment sirf chuni hui avadhi ke liye hota hai, isliye alag se "cancel" karne ki zarurat nahi. Avadhi khatam hone par account Free ho jata hai: purana data dikhta rahta hai aur kabhi delete nahi hota, par locked features ke liye edit/naya add band ho jata hai." (replaces the Rs199/month + "read-only" text)
3. "Ek baar chalu hue plan ki avadhi (mahina/3 mahine/saal) ka paisa wapas nahi hota." (was: "...chalu hue mahine ka plan wapas nahi hota.")
4. "...refund usi tareeke se (UPI) 5 se 7 working days mein..." (removed "card")
5. Wallet: "...wallet bonus sirf ... subscription kharidne mein kaam aata hai. Ye cash mein nahi badla jata aur nikala nahi ja sakta."
Kept unchanged (pre-existing, owner must confirm): double-payment / plan-not-activated full refund, 7-day complaint window, 5-7 working-days refund timeline. I added no new guarantee.

terms.html: "Free trial aur plan" paragraph replaced with "Plans aur free trial" (Free/Plus/Pro description, 15-day trial, data never deleted, price/payment shown in Price section and app). No Rs199 remains.

## Assumptions
- No GST/tax wording anywhere (unknown).
- Pre-existing "read-only after plan ends" wording replaced by the "edit/new add locked" rule from the brief.
- Per-month values are rounded ("lagbhag").
- Annual/quarterly plans are described as one-time payments for the period (no auto-renew claim); the "no separate cancel needed" sentence was kept from the old text and is consistent with manual UPI payment.
- `_headers` has no CSP, so pre-existing inline `style=` attributes (3 in index.html, not mine) were left alone; none added.
- Hero "Seedha install · 15 din free" and Madad video 3 title ("15 din ka free trial") left as they are still true.
- Old `.pricing-card` CSS in styles.css is now unused (left to avoid touching existing CSS).
- Not visually tested in a browser (no network/browser step); layout verified by CSS review only.

## Needs owner review
- Refund/cancellation sentences above (esp. 3 and the kept refund bullets).
- Whether the annual/quarterly "per month" approximations and ~% savings wording are acceptable.
- Whether JSON-LD should list quarterly/annual offers (only monthly listed).
