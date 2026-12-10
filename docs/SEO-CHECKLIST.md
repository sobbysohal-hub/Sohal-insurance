# SEO Checklist

## Ek baar setup

- [ ] Google Search Console aur Bing Webmaster Tools connect karo.
- [ ] Dono tools mein `sitemap.xml` submit karo.
- [ ] Verification tokens `src/config/siteConfig.js` ke `seo.googleVerification` aur `seo.bingVerification` mein paste karo.
- [ ] Google Business Profile mein category **Insurance agency** rakho; real business name, site wala hi name-address-phone, sahi hours, services, photos, website link aur review link add karo.
- [ ] Google Business Profile ke service areas mein Hajipur, Mukerian, Talwara aur Dasuya hi add karo. Pan India ko service area mat banao; uski jaankari website par hi rahe.
- [ ] Instagram aur directories par business name, address aur phone ko website ke saath bilkul same rakho.

## Local SEO keywords

Use the following as candidate search phrases, not as a block of repeated keywords. Keep each page useful and accurate; do not imply an office outside Hajipur. The area page and service pages already describe phone/WhatsApp enquiries for nearby towns.

| Location | Candidate phrases | Best-fit page |
| --- | --- | --- |
| Hajipur | insurance consultant Hajipur; vehicle insurance Hajipur; car insurance Hajipur; health insurance Hajipur; insurance renewal Hajipur | `/`, `/areas-we-serve`, and the matching service page |
| Mukerian | car insurance Mukerian; bike insurance Mukerian; health insurance Mukerian; vehicle insurance enquiry Mukerian; insurance renewal Mukerian | `/areas-we-serve` and the matching service page |
| Talwara | car insurance Talwara; bike insurance Talwara; health insurance Talwara; vehicle insurance enquiry Talwara; insurance renewal Talwara | `/areas-we-serve` and the matching service page |
| Dasuya | car insurance Dasuya; vehicle insurance Dasuya; health insurance Dasuya; business insurance Dasuya; insurance renewal Dasuya | `/areas-we-serve` and the matching service page |

`src/data/keywordDatabase.js` generates broader local candidates across service categories. These are unvalidated ideas, not search-volume or ranking claims. Use Search Console queries to decide which wording deserves useful page copy; avoid creating thin near-duplicate pages just to target each phrase.

## Backlinks (links from other websites)

Backlinks have to be earned or added by the external site owner; adding links on this website does not create backlinks. Build them through genuine local and industry references:

- [ ] Complete and verify the Google Business Profile; use its website link and keep the business name, address and phone consistent.
- [ ] Add a business profile to reputable local business directories and chambers where the business is eligible. Use the same real Hajipur address and contact details.
- [ ] Ask actual insurer/provider partners whether they maintain an authorized-agent or partner directory, and request a listing only if the relationship and authorization are current.
- [ ] Offer a useful, factual insurance explainer to a local publication or community organization and request an editorial website link when appropriate.
- [ ] Review new referring domains periodically in Search Console or a trusted backlink tool; correct inaccurate listings and disavow nothing unless there is a specific, verified need.
- [ ] Do not buy links, use automated link schemes, create fake business listings, or exchange irrelevant links.

## Har mahine search check

Google, Bing, ChatGPT aur Perplexity par ye queries check karo. Har search ka date, question, tool aur result/cited page note karo:

- [ ] insurance agent Hajipur
- [ ] car insurance Mukerian
- [ ] insurance Talwara
- [ ] insurance agent Dasuya
- [ ] insurance help by WhatsApp India

| Date | Question | Tool | Result / cited page |
| --- | --- | --- | --- |
|  |  |  |  |

## Reviews aur privacy

- [ ] Khush customers se honest Google review maango. Review ke liye payment mat karo, aur review ko script ya dictate mat karo.
- [ ] Enquiry ke liye alag business WhatsApp aur business email use karo.
- [ ] Enquiry close hone ke 12 mahine baad purane enquiry chats aur documents delete karo, jab tak law ko zyada samay tak rakhna zaroori na ho.
- [ ] Customers ko sirf enquiry ke liye zaroori documents share karne ko kaho.

## Owner input needed

- [ ] `siteConfig.businessHours` — actual business hours.
- [ ] `siteConfig.ownerBio` — owner ki verified short bio.
- [ ] `siteConfig.amfi.arn` — real AMFI ARN; `ARN-XXXXX` placeholder ko replace karo. Tab tak Mutual Fund page pending/noindex rahega.
- [ ] `siteConfig.serviceAreas.hajipur`, `.mukerian`, `.talwara`, `.dasuya` ke `howToReach`, `landmarks`, `commonEnquiries` aur `visitNotes` — sirf verified details; khaali values ko guess mat karo.
- [ ] `siteConfig.seo.googleVerification` aur `siteConfig.seo.bingVerification` — Search Console aur Bing ke asli verification tokens.
- [ ] `siteConfig.socialLinks.facebook` aur `.youtube` — agar official business profiles hain to unke links.
