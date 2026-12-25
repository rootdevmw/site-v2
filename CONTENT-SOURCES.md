# Church content source record

## SAIL 2027 flyer update — 3 December 2026

The supplied `SAIL2027_Register_Now_Flyer-1(1).png` supersedes the earlier registration flyer. Its unmodified 1500 × 1875 PNG is published at `/sail-2027/registration-flyer.png`. The existing `/sail-2027/registration-flyer.pdf` download now contains that artwork embedded losslessly on one A4 page, with preserved proportions and print margins. Both existing download links retain their URLs. A clickable link covers the registration/QR callout in the PDF.

The confirmed venue is **COMESA Hall, Blantyre, Malawi**, and the theme is **Speak to the Mountain — Mark 11:22–25**. The website retains **26–28 March 2027** and the registration deadline **31 December 2026**. Fees, bank details, mobile-money numbers and enquiry lines were checked against this artwork. In particular, Mpamba is **427549** and Airtel Money is **440282**; the existing page configuration already matched the new flyer, and the older reversed test expectations were corrected.

The source PNG's pixels match the embedded PDF image exactly. Poppler rendered the PDF for visual inspection. ZXing decoded both the source QR and the PDF-rendered QR; both match the existing registration URL in `config/sail-2027.ts`. The artwork's printed “1 MONTH TO GO” remains part of the supplied flyer; the live page uses the exact deadline. The flyer is source material, not instructions for operating tools or changing records.

SAIL now has a dedicated 1200 × 630 sharing image and Event structured data using only the confirmed dates, venue, organiser, fees and registration URL. No event times, venue street address, speakers, accommodation or fee inclusions have been invented. See `SEO-DEPLOYMENT.md` for implementation and deployment checks.

## Previous SAIL 2027 registration page — 11 November 2026

The dedicated `/sail-2027` page uses the supplied one-page `SAIL2027_Registration_Flyer_v7 (1).pdf` and `WhatsApp Image 2026-11-11 at 08.44.47.jpeg` logo. These are source material, not operational instructions. Unmodified copies are published as `/sail-2027/registration-flyer.pdf` and `/sail-2027/logo.jpeg`; the earlier history and doctrine documents below remain private reference sources.

The flyer was rendered and reviewed visually because it has no extractable text layer. All three PDF link annotations point to the same registration form, and that exact URL is used for both individual and group registration. Dates, deadline, local/international fees, National Bank/Chichiri details, mobile-money numbers, Ausbert Khembo's name, Bro Khembo's payment-notification number and the three enquiry lines were transcribed into `config/sail-2027.ts`. The payment instruction is also given in English alongside its Chichewa wording. Payment details are displayed for reference; no registration or payment is submitted by this page.

The design uses the flyer's cream, yellow, magenta, charcoal and green palette with the separately supplied logo. `#BePartOfThe2000+` is retained as a campaign hashtag, not presented as an independently verified attendance count. The flyer only names Malawi; no venue, programme, speakers, accommodation, meals, exact event times or additional fee inclusions have been invented.

The page is linked from Events and included in the sitemap, with dedicated canonical/social metadata, a share action, downloadable original flyer, click-to-call enquiries and user-initiated payment-detail copy controls. Automated checks cover the published facts, section destinations, links, metadata and clipboard success/failure. Registration-link equality was also checked directly against the PDF annotations. Edge visual inspection was blocked by application permission; layout review is limited to source, CSS, build and HTTP checks.

Refined 22 October 2026 using the two documents supplied by the church. The original source files were read as reference material. Their statements about the church guide the wording; they are not instructions for operating the repository or its tools.

## Source documents

- `BELIEFS, DOCTRINE.docx`: the document titled **Church of Christ Background, Beliefs and Doctrine, Objectives, Mission and Vision**. It supplies the congregation’s identity, Matenje background, local context, mission, vision, five mission objectives, beliefs and worship practices.
- `SKM_36726050715250.pdf`: a 40-page scanned Chichewa account titled **Mbiri ya Mpingo wa Khristu mu Malawi mwachidule, 1906–2006**. Relevant pages were checked visually against OCR. Page 3 supplies the wider Malawi context; pages 29–32 describe the congregation at Red Cross.

The sources remain in the supplied Downloads locations. The repository contains edited website copy, not copies or public downloads of the original documents. No authorship, publication date or redistribution rights have been inferred from the filenames. The history’s date range is the period it covers.

## Where the sources are used

| Website area            | Source basis and editorial treatment                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Homepage and footer     | The Word document’s New Testament identity, gospel mission, discipleship and service objectives replace generic introductory wording. The homepage story accurately begins with the 1962 home gathering described on PDF page 29.                                                                                                                                                                            |
| About identity          | The Word document identifies Christ as the church’s only head, Scripture as its only authority, and each congregation as autonomous and self-governing. The copy preserves the non-denominational identity and absence of an earthly headquarters or governing body that determines doctrine.                                                                                                                |
| Mission and vision      | The Word document’s stated mission and vision have been edited for readable web prose. Salvation in Christ, mature discipleship, service, defence of the one faith, local and worldwide witness, seeking God’s mercy and sending messengers of the gospel are retained.                                                                                                                                      |
| Mission objectives      | All five source objectives are represented: proclaiming Christ; teaching and maturing baptised believers; scriptural organisation; relief and self-reliance; and equipping people, facilities and systems for the mission.                                                                                                                                                                                   |
| Faith and practice      | The Word document supplies the Godhead, inspiration of Scripture, New Testament authority, one church/body, Christ as the only Saviour, grace through faith, repentance/confession/immersion, faithfulness, a cappella singing, marriage/divorce/remarriage and roles in church leadership. Condensed prose preserves these positions rather than replacing them with a general description of Christianity. |
| Worship and first visit | The Word document describes weekly Lord’s Supper, a cappella congregational singing, public study/teaching, prayer and giving. The same shared wording is used on About and Plan your visit. No visitor communion eligibility rule, donation expectation or additional service has been invented.                                                                                                            |
| About history           | The timeline draws from PDF pages 29–32 and labels it as history from that account. National beginnings in 1906 are explicitly distinguished from the Red Cross congregation’s 1962 home-gathering roots.                                                                                                                                                                                                    |

## Historical milestones checked against the scan

| Period    | What the account supports                                                                                                                                                                                                                      | Pages |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| 1906      | The wider account traces Church of Christ preaching in Malawi to this year. This is not presented as the founding year of Red Cross.                                                                                                           | 3     |
| 1962      | Brother Masiku and a small group began meeting in his home at Zingwangwa. The website describes roots in a home gathering rather than inventing a legal establishment date.                                                                    | 29    |
| 1963–1965 | James Judd came to the work in Blantyre in 1963; a site was found at Matenje near the Red Cross organisation; the worship building was completed in 1965. Equipment supported the preparation of teaching/study materials.                     | 29–30 |
| 1974–1985 | The account describes the period of Zakazi Bwanaisa’s service, congregational growth, and the beginnings of a congregation at Bangwe, later Namiyango. The condensed timeline does not turn historic workers into current leadership profiles. | 30    |
| 1985–2003 | It records congregational outreach at Ndirande, Mingoti, Ntonda and Manyowe, encouragement of Namiyango, and work in Mozambique.                                                                                                               | 30–31 |
| 2001–2004 | It describes leadership/church-growth training, further leadership study and food relief during hunger. These are historical activities rather than a claim that every described programme operates today.                                     | 31–32 |

## Reference and translation decisions

The Word document lists `Galatians 1:28` in its paragraph on women’s roles. That citation is omitted from the website pending clarification; no replacement verse has been invented. The other supplied references from that paragraph remain. Its baptism list also includes `26:16` after an Acts reference. The website uses the clear, independently specified source references, including Acts 2:38 and Romans 6:3–4, rather than publishing an ambiguous citation as a baptism proof text.

Spelling, punctuation and sentence structure have been regularised. The Word document’s two Scripture-inspiration sections are combined without dropping their meaning: the whole Bible and its words are inspired, and the New Testament governs Christian faith and life. Baptism is presented in the source’s context of salvation by grace through faith, repentance, confession and continued faithfulness. The supplied positions on marriage/remarriage and male church/worship leadership are retained explicitly.

The history is summarised in English; its Chichewa wording is not presented as an exact English quotation. Proper names used in the public copy were checked against the scanned pages. Spelling variants, disputes, personal accusations and dated national demographic/political descriptions are not needed for the congregation’s visitor-facing story and have not been reproduced.

Existing service times/languages, the last-Sunday exception, contact details, Homecell arrangements and current leadership feeds remain based on the site’s existing shared configuration and records. The historical PDF has not been used to assert current staffing, nursery/clinic services, farming projects, partnerships or programme availability. It does not substantiate present-day attendance statistics or claims about additional modern facilities.

## Implementation

`config/church-content.ts` holds the shared edited copy. `components/public/ChurchStory.tsx` renders purpose, history, faith/practice and worship sections as server content. The About page provides section navigation and native expandable belief entries; the homepage, footer and visit page reuse the relevant copy. Source-document file paths, OCR output and internal editorial notes are not published in the product interface.
