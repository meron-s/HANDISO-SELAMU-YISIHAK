# CONTENT_AND_ASSET_GUIDE.md

**Project:** Personal website for Dr. Selamu Yisihak Handiso
**Companion files:** `CLIENT_PERSONAL_PROFILE.md` (facts and evidence tags) · `WEBSITE_REQUIREMENTS.md` (design, pages, functionality)
**Audience:** (1) the website-building agent, (2) the client and anyone helping him prepare files
**Version:** 1.0, 11 December 2026

---

## 1. What this guide does

The profile file says **what is true**. The requirements file says **what to build**. This guide says **how to turn the client's raw material into publishable content**:

- how the six asset collections must be organized, named, described and processed;
- the writing style, templates and character limits for every content type;
- how to decide whether something can be published;
- ready-to-use entries seeded from the verified record;
- checklists for the client and the agent.

**Golden rule:** if a statement, number, title, photo or document cannot be traced to evidence, it does not go on the site.

---

## 2. Evidence rules (applies to all content)

### 2.1 Status tags (same as the profile file)

| Tag                      | Meaning                                                        | Publish?                           |
| ------------------------ | -------------------------------------------------------------- | ---------------------------------- |
| ✅ Verified              | Backed by a primary document or an independent credible source | Yes                                |
| 🟡 Client-stated         | Only the client's own material says it                         | Only after written client approval |
| 🔴 Conflict / unverified | Sources disagree, wording is wrong, or it could not be checked | No                                 |
| ❓ Missing               | Needed but not supplied                                        | Leave out; log it                  |

### 2.2 Evidence ranking (strongest first)

1. Original document (certificate, diploma, appointment letter, contract, official program)
2. Official website of the issuing or hosting organization
3. Reputable news outlet or official agency news
4. Journal/publisher page or DOI record
5. Client's own CV, cards, profile text
6. Third-party profile pages that copy the client's text (e.g., GFP) are **not** independent evidence

### 2.3 Quotation and copyright rules

- A direct quote must be **exact**, short (under 15 words), and attributed with outlet and date.
- If the wording is not exact, paraphrase and **remove the quotation marks**.
- Never paste long passages from news articles, papers or other websites. Summarize in your own words and link to the source.
- Do not reproduce book chapters, lyrics or large text blocks from third parties.
- The client's own words (bio, interview answers he supplies) can be used with his approval.

### 2.4 Photos and people

- Publish only photos the client owns or has permission to use.
- Faces of other people (colleagues, trainees, officials) need consent or a clear public-event context. When unsure, crop or use a different image.
- Never publish children's images without explicit guardian consent.
- Do not use AI-generated or stock images as if they were real events. Illustrations must be labeled as such or be clearly decorative.
- The mockup's photographs are **illustrative and must not be reused**.

### 2.5 Privacy and security

- Do not publish a street address, ID numbers, personal phone numbers (until confirmed), passport or national ID scans, or health or financial documents.
- Strip EXIF metadata (GPS, device info) from all images.
- Blur or crop sensitive details on certificates (serial numbers only if the client approves; signatures and stamps only as needed to show authenticity).

---

## 3. Asset folder system

### 3.1 The six collections

| Client folder                   | Slug                             | Contains                                                                                                                | Feeds pages                        |
| ------------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| 01. Professional Profile        | `01-professional-profile`        | Portraits, CV, bio texts, career documents, ID-style photos for the site                                                | Home, About, Experience, Contact   |
| 02. Teaching & Engineering      | `02-teaching-and-engineering`    | Classroom/lab/workshop photos, course outlines, curriculum documents, robotics and CAx project images                   | Experience, Home, Gallery          |
| 03. Conferences & Events        | `03-conferences-and-events`      | Photos, programs, slides (public ones), invitations, speaker badges, event links                                        | Research (Talks & Events), Gallery |
| 04. Certificates                | `04-certificates`                | Training certificates, diplomas, course completion documents                                                            | Achievements, About                |
| 05. Awards & Achievements       | `05-awards-and-achievements`     | Award certificates, medals/trophy photos, competition photos, press clippings                                           | Achievements, Home, Gallery        |
| 06. International Collaboration | `06-international-collaboration` | Photos and documents on partnerships (Luban Workshop, EPIP, Centers of Excellence, GFP and others), MOUs only if public | Impact, Gallery                    |

### 3.2 Recommended directory layout

```
assets-source/                      ← client originals, never edited
  01-professional-profile/
  02-teaching-and-engineering/
  03-conferences-and-events/
  04-certificates/
  05-awards-and-achievements/
  06-international-collaboration/
  _private/                         ← anything NOT for publication (ID, contracts, drafts)
  manifest.csv

assets-processed/                   ← generated, safe to overwrite
  images/{collection}/{id}/{size}.{avif|webp|jpg}
  docs/{id}.pdf
```

### 3.3 File naming convention

`{collection-number}_{yyyy-mm}_{topic}_{place}_{nn}.{ext}`
Lowercase, hyphens within words, underscores between fields, no spaces or special characters.

Examples:

- `05_2021-09_wrcc-first-place-certificate_beijing_01.jpg`
- `04_2021-07_epip-level1-certificate_tianjin_01.jpg`
- `03_2022-06_epip-consortium-conference_tianjin_03.jpg`
- `01_2026-xx_portrait-formal_addis-ababa_01.jpg` (replace `xx` with the real month, or omit)

If the date is unknown, use `undated` and flag it in the manifest.

### 3.4 Image technical specs

| Use                            | Minimum source size  | Aspect ratio | Notes                                                                            |
| ------------------------------ | -------------------- | ------------ | -------------------------------------------------------------------------------- |
| Hero portrait (cut-out)        | 2000 px on long side | portrait 4:5 | Background removed, transparent WebP/PNG; also supply a plain-background version |
| About/podium or event portrait | 1600 px wide         | 4:3 or 3:2   | Real event photo                                                                 |
| Gallery photos                 | 1600 px wide         | any          | Landscape preferred; portrait allowed                                            |
| Certificate scans              | 1600 px on long side | native       | Scan flat, upright, no shadows, full page visible                                |
| Social share image             | 1200 × 630 px        | 1.91:1       | Generated by agent from portrait + name + tagline                                |
| Logos (if permitted)           | SVG or 1000 px PNG   | native       | Written permission first                                                         |

Processing (agent): responsive sizes 480 / 768 / 1200 / 1920 px; AVIF + WebP + JPEG fallback; explicit width and height; lazy-load below the fold; hero image preloaded; target hero file under 150 KB.

### 3.5 Documents and video

- **PDFs:** keep each under 5 MB; text-searchable where possible; public CV must be the corrected version (Section 8).
- **Slides:** publish only if the client confirms they are public and contain no private data; export to PDF.
- **Video:** host on YouTube or Vimeo, embed with privacy-enhanced mode, no autoplay, add title, description, duration and captions/transcript for accessibility.

---

## 4. The manifest (single index of every asset)

Create `manifest.csv` (or `.json`). One row per file. The agent builds it from the folders if the client has none; the client reviews it.

### 4.1 Columns

| Column         | Required    | Rules                                                       |
| -------------- | ----------- | ----------------------------------------------------------- |
| `id`           | yes         | unique slug, e.g., `wrcc-2021-certificate`                  |
| `collection`   | yes         | one of the six slugs                                        |
| `file`         | yes         | path relative to `assets-source`                            |
| `type`         | yes         | `photo`, `certificate`, `document`, `video`, `link`, `logo` |
| `title`        | yes         | public title, ≤ 70 characters                               |
| `caption`      | yes         | one factual sentence, ≤ 140 characters                      |
| `alt`          | yes         | describes what is seen, ≤ 125 characters                    |
| `date`         | if known    | `YYYY-MM-DD` or `YYYY-MM`                                   |
| `place`        | if known    | city, country, or `online`                                  |
| `people_shown` | optional    | names only with consent                                     |
| `credit`       | yes         | photographer or owner                                       |
| `rights_ok`    | yes         | `true`/`false` (false = never published)                    |
| `verified`     | yes         | `true` only with supporting evidence                        |
| `evidence`     | if verified | document name or URL                                        |
| `featured`     | optional    | `home-hero`, `home-about`, `home-gallery`, or empty         |
| `order`        | optional    | integer                                                     |
| `publish`      | yes         | `true`/`false`                                              |
| `notes`        | optional    | open questions for the client                               |

### 4.2 Seed rows (from files already supplied)

```csv
id,collection,file,type,title,caption,alt,date,place,credit,rights_ok,verified,evidence,featured,order,publish,notes
wrcc-2021-certificate,05-awards-and-achievements,05_2021-09_wrcc-first-place-certificate_beijing_01.jpg,certificate,"2021 World Robot Contest Championships: First Place","First place (team award), Industrial Robot Engineering Application and Innovation discipline.","Certificate of first place from the 2021 World Robot Contest Championships, bilingual Chinese and English.",2021-09,"Beijing, China","Client",true,true,"Certificate; official contest news item; China Daily Tianjin 2022",home-gallery,1,true,"Rotate upright. Confirm roles listed (instructors and participants)."
epip-level1-certificate,04-certificates,04_2021-07_epip-level1-certificate_tianjin_01.jpg,certificate,"EPIP Level 1 Training for Key Teachers, Ethiopian Luban Workshop","139 training hours at Tianjin University of Technology and Education, 30 March to 9 July 2021.","Training certificate No. TUTE2021001 listing five modules and 139 total hours.",2021-07-09,"Tianjin, China","Client",true,true,"Certificate TUTE2021001",,2,true,"Crop or approve serial number display."
portrait-formal,01-professional-profile,01_undated_portrait-formal_addis-ababa_01.jpg,photo,"Dr. Selamu Yisihak Handiso","Official portrait.","Portrait of Dr. Selamu Yisihak Handiso in a dark pinstripe suit and white shirt.",,"Addis Ababa, Ethiopia","Client",true,false,,home-hero,1,true,"Need high-resolution original; remove background for hero."
portrait-casual,01-professional-profile,01_undated_portrait-casual_addis-ababa_01.jpg,photo,"Portrait","Secondary portrait.","Portrait of Dr. Selamu Yisihak Handiso in a blue polo shirt.",,"Addis Ababa, Ethiopia","Client",true,false,,,2,true,"Need high-resolution original."
business-card-front,_private,business-card-front.png,document,"Business card (front)","Reference only.","Business card front.",,"","Client",false,false,,,,false,"Contains logos and address. Do not publish."
business-card-back,_private,business-card-back.png,document,"Business card (back)","Reference only.","Business card back.",,"","Client",false,false,,,,false,"Contains home-area address. Do not publish."
```

### 4.3 Intake report (agent output before building)

Produce a short report listing: files per collection; files skipped (private, low rights, duplicates); files missing caption/date/credit; images under 1200 px; items that conflict with the profile file; and a list of questions for the client. Wait for approval.

---

## 5. Writing style guide

### 5.1 Voice

Confident, clear, warm, evidence-led. Short sentences. Active verbs. No hype words ("world-class", "exceptional", "cutting-edge" unless a source says so). Avoid the CV's wording ("known for interesting researcher…").

### 5.2 Names, titles and terms

| Use                                                                                                          | Avoid                                                                           |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Dr. Selamu Yisihak Handiso (or the order the client confirms) on first mention; "Dr. Selamu" afterwards      | Mixed spellings (Yishihak, Yesak) in public text                                |
| Also published as: Handiso Selamu Yisihak · 韩士兰                                                           | Hiding variants; they help search and citation matching                         |
| Tianjin University of Technology and Education (TUTE)                                                        | "Tianjin University of Science and Technology"                                  |
| Luban Workshop (singular) / Luban Workshops (plural)                                                         | "Luban Work Shop"                                                               |
| Engineering Practice Innovation Project (EPIP)                                                               | Other expansions                                                                |
| Technical and vocational education and training (TVET)                                                       | Mixed "TVT/TVET" without explanation (explain "TVT" once if the client uses it) |
| Computer-aided technologies (CAx): CAD, CAE, CAM, CAPP, CIMS = Computer-Integrated Manufacturing Systems     | "Complete Information Management System", "Computer Associates Programming"     |
| World Robot Contest Championships (WRCC)                                                                     | "World Robot Skill Competition"                                                 |
| Center of Excellence for Engineering (CEE) and China-Africa-UNIDO Center of Excellence as **separate** names | Merged name "China-Africa-UNIDO Center of Excellence for Engineering"           |
| "Key teacher and trainer, Ethiopia Luban Workshop"                                                           | "Leader of the Luban Workshops" without evidence                                |

### 5.3 Numbers and dates

- Years of experience: **"17+ years"** until the client confirms a different figure.
- Date format in text: **11 December 2026** or **December 2026**; in data: `2026-12-11`.
- Ethiopian calendar dates: convert to Gregorian for public pages and note the original only if the client wants it.
- Hours, ISBNs and certificate numbers: copy exactly from documents.

### 5.4 Spelling and language

- British or American English: choose one (suggest **British**, as used in the CV and much international TVET writing) and apply consistently.
- Chinese and Amharic: supply translations only from the client or a qualified translator; do not machine-translate names, titles or credentials without review.

### 5.5 Length limits (UI components)

| Component              | Limit            |
| ---------------------- | ---------------- |
| Page H1                | ≤ 60 characters  |
| Card title             | ≤ 60 characters  |
| Card summary           | ≤ 160 characters |
| Caption (gallery)      | ≤ 140 characters |
| Alt text               | ≤ 125 characters |
| Meta title             | ≤ 60 characters  |
| Meta description       | ≤ 155 characters |
| Hero subhead           | ≤ 90 characters  |
| Hero paragraph         | ≤ 220 characters |
| Timeline entry summary | ≤ 220 characters |

---

## 6. Content templates (per collection)

Each template is a structured entry (YAML shown; JSON or Markdown front matter works too). Fields marked `*` are required.

### 6.1 Collection 01: Professional Profile

```yaml
# profile entry (single)
name*: 'Dr. Selamu Yisihak Handiso'
display_name_order*: 'TO CONFIRM' # "Handiso Selamu Yisihak" or "Selamu Yisihak Handiso"
also_published_as: ['Handiso Selamu Yisihak', '韩士兰']
headline*: 'Advancing robotics, intelligent manufacturing and TVET for a skilled Africa'
summary_short*: '≈60 words (see profile file §17.2)'
summary_long*: '≈300 words (see profile file §17.3)'
location*: 'Addis Ababa, Ethiopia'
years_experience*: '17+' # confirm
social: { linkedin: 'https://www.linkedin.com/in/selamu-yisihak-0299b5111' }
cv_pdf*: 'docs/cv-selamu-yisihak-handiso.pdf'
```

```yaml
# timeline entry
role*: 'Chief Executive Officer'
organization*: 'Center of Excellence for Engineering (CEE), Federal TVET Institute'
start*: '2023-09'
end: '2025-09' # or "present"
summary*: '≤ 220 characters, factual verbs.'
status*: 'verified | client-stated'
evidence: 'https://allafrica.com/stories/202504170639.html'
```

```yaml
# education entry
degree*: 'Ph.D.'
field*: 'TO CONFIRM exact title'
institution*: 'Tianjin University of Technology and Education'
start*: '2019-09'
end*: '2023-07'
status*: 'client-stated' # enrollment verified by independent press
```

**Photos needed:** formal portrait (hero), portrait at work (office/lab), one speaking-at-event photo, one casual portrait.

### 6.2 Collection 02: Teaching & Engineering

```yaml
title*: 'Training the trainers: EPIP and Luban Workshop programs'
type*: 'program | course | lab | engineering-project | supervision'
context*: 'Where and for whom (institution, audience)'
role*: 'Key teacher and trainer' # exact role
period*: '2021-03 to 2021-07'
topics*:
  [
    'Sensor technology',
    'Mechatronics',
    'Industrial control',
    'Industrial robot technology',
    'EPIP methodology',
  ]
audience: 'Ethiopian TVET teachers'
outcome: 'Only confirmed results; no invented numbers.'
images: ['02_2021-xx_...']
status*: 'verified | client-stated'
evidence: 'EPIP certificate TUTE2021001'
```

**What to gather:** list of courses/modules he teaches, labs he runs, robot/automation projects, curricula or guides he authored, student or trainee numbers (with proof), teaching photos, short testimonial lines from colleagues (with names and permission).

### 6.3 Collection 03: Conferences & Events

```yaml
event*: '5th Annual Conference of the International Consortium of EPIP'
date*: '2022-06'
location*: 'Tianjin, China'
mode*: 'in-person | online | hybrid'
role*: 'speaker | coordinator | chair | attendee | trainer'
talk_title*: 'EPIP teaching model and its application in education and training'
summary*: 'One sentence on what he presented.'
slides_url: ''
photo: ''
status*: 'client-stated'
evidence: 'Programme, invitation, badge, organizer page'
```

**Seed events (from the CV; all 🟡 until evidence is supplied):**

| Date     | Event                                                                     | Location       | Topic                                                                           |
| -------- | ------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------- |
| Aug 2022 | World Congress on Technical and Vocational Education Development          | Tianjin, China | Teacher development and the EPIP model, including the Luban Workshop system     |
| Jun 2022 | 5th Annual Conference, International Consortium of EPIP                   | Tianjin, China | EPIP model in education and training                                            |
| Jun 2022 | Innovation and Skills 1st International Conference (two presentations)    | Kenya (online) | AI manufacturing professionals for smart industries; robotic systems simulation |
| May 2022 | Africa Day annual international conference (AU Agenda 2063)               | Kenya (online) | Human capital in smart manufacturing and robotics via the EPIP model            |
| Dec 2021 | Conference on Internationalization of Talent Development System           | Tianjin, China | Backbone teacher training for Luban Workshops                                   |
| Jul 2022 | International Exchange Capacity Enhancement Training Course               | Tianjin, China | Two-hour lecture on Luban Workshop construction and research                    |
| Jun 2018 | 1st Ethiopian National Skills, Technology and Action Research Competition | Ethiopia       | Coordinator (chair)                                                             |

**What to gather:** programme PDFs, invitation emails, badges, organizer web pages, photos from the room, slide decks he is happy to publish.

### 6.4 Collection 04: Certificates

```yaml
title*: 'EPIP Level 1 Training for Key Teachers, Ethiopian Luban Workshop'
issuer*: 'Tianjin University of Technology and Education'
date*: '2021-07-09'
credential_id: 'TUTE2021001'
hours: 139
modules:
  [
    'Sensor Technology: 20 h',
    'Mechatronics Technology: 23 h',
    'Industrial Control Technology: 30 h',
    'Industrial Robot Technology: 50 h',
    'EPIP Methodology: 6 h',
    'Assessment: 10 h',
  ]
image*: '04_2021-07_epip-level1-certificate_tianjin_01.jpg'
verified*: true
```

**Certificates the client should supply (if they exist):** Ph.D. diploma and transcript summary (public copy only), M.A. and B.Ed. degree certificates, ISO 9001:2015 certificate, ISO/IEC 17025:2017 certificate, A+ computer certificate, editor or reviewer appointment letters, international welding or other certifications he cites, language certificates. **Do not publish** transcripts or full ID-style documents.

Wording rule: say "completed training in ISO 9001:2015 quality management" rather than "certified manager" unless the certificate actually grants that status.

### 6.5 Collection 05: Awards & Achievements

```yaml
title*: '2021 World Robot Contest Championships: First Place (Team Award)'
organizer*: 'Chinese Institute of Electronics (World Robot Contest)'
category*: 'Robot Application Contest, Industrial Robot Engineering Application and Innovation discipline'
date*: '2021-09'
location*: 'Beijing, China'
team: '中埃筑梦团 (China-Ethiopia team) with Tianjin University of Technology and Education'
role*: 'TO CONFIRM (certificate lists Handiso Selamu Yisihak and Xu Zhenkai; instructors Liu Haipei and Hao Liguo)'
summary*: 'One sentence, no exaggeration.'
image*: '05_2021-09_wrcc-first-place-certificate_beijing_01.jpg'
evidence*:
  [
    'Certificate',
    'https://www.worldrobotconference.com/contest/news/2018.html',
    'https://regional.chinadaily.com.cn/tianjin/lubanws/2022-08/17/c_849878.htm',
  ]
verified*: true
```

Approved wording: **"Part of the Tianjin University of Technology and Education team that took first place in the Industrial Robot Engineering Application and Innovation discipline at the 2021 World Robot Contest Championships in Beijing."**

Do not write "World Champion", "Cup", or "individual gold" unless the client supplies proof.

**Other achievements the client may add (each needs evidence):** letters of recognition, ministerial or institutional awards, honors from Chinese partners, student competition wins he coached, patents, grants.

### 6.6 Collection 06: International Collaboration

```yaml
name*: 'Ethiopia Luban Workshop'
partners*: ['Tianjin University of Technology and Education', 'Ethiopian Technical University']
country*: ['Ethiopia', 'China']
period*: '2021 onward'
description*: 'Two or three factual sentences about the initiative.'
client_role*: 'Key teacher and trainer (EPIP Level 1, 2021)' # exact
outcomes: 'Only documented outcomes.'
images: []
links: ['https://regional.chinadaily.com.cn/tianjin/lubanws/2022-08/15/c_797886.htm']
logo_permission: false
status*: 'verified | client-stated'
```

**Seed collaboration entries:**

| Initiative                                                            | What is verified                                                                                                         | Client role status                               |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------ |
| Ethiopia Luban Workshop                                               | Inaugurated 28 April 2021; built by TUTE and the Ethiopian Technical University in Addis Ababa                           | ✅ trained as key teacher; wider "leadership" ❓ |
| EPIP (Engineering Practice Innovation Project)                        | Teaching model promoted by TUTE and an international consortium; an EPIP research center is mentioned in Ethiopian press | 🟡 "Head, EPIP" title needs a document           |
| Center of Excellence for Engineering (CEE), Federal TVET Institute    | April 2025 press interview names him CEO                                                                                 | ✅ role; certification claims 🟡                 |
| China-Africa-UNIDO Center of Excellence                               | Launched 4 November 2024 at the Federal TVET Institute in Addis Ababa; trilateral China (CIDCA), UNIDO and Ethiopia      | 🟡 client's CEO title unconfirmed                |
| China-Africa (Ethiopia) friendship competition on industrial robotics | Launched with the Luban Workshop anniversary, 2022                                                                       | 🟡 his role                                      |
| GFP International                                                     | Hosts a profile of him                                                                                                   | ❓ relationship unclear                          |
| Kembatoma Action International (USA non-profit)                       | Client lists a Director role                                                                                             | 🟡                                               |
| Ethiopian Association in China                                        | Client lists a presidency, 2020 to May 2023                                                                              | 🟡 (name varies in sources)                      |
| BRICS-TCA / WTL roles                                                 | Acronyms unexplained                                                                                                     | 🔴 do not publish                                |

**Photos needed:** Luban Workshop inauguration/training, partner visits, signing ceremonies (if public), delegation photos with consent, campus and lab shots.

---

## 7. Captions and alt text

### 7.1 Caption formula

**What + where + when (+ who, if consented).** One sentence, no adjectives of praise.

Good: _"Training session on industrial robot programming, Tianjin, July 2021."_
Avoid: _"An amazing, world-class training that changed everything."_

### 7.2 Alt text formula

Describe what a sighted person would see and why it matters, without "image of".

| Type                | Example alt text                                                                                   |
| ------------------- | -------------------------------------------------------------------------------------------------- |
| Portrait            | "Dr. Selamu Yisihak Handiso in a dark suit, smiling at the camera."                                |
| Event               | "Dr. Selamu Yisihak Handiso presenting at a podium during the 2022 EPIP consortium conference."    |
| Certificate         | "First-place certificate from the 2021 World Robot Contest Championships, in Chinese and English." |
| Lab                 | "Industrial robot arm in a training lab with trainees observing."                                  |
| Decorative graphics | Empty alt (`alt=""`) and `aria-hidden="true"`                                                      |

### 7.3 Credits

Always record who took or owns the photo. If unknown, use "Client archive".

---

## 8. The corrected CV (Download CV button)

Do **not** publish the original CV. Build a new two-page PDF from verified and client-approved data:

1. Header: name, title, city, institutional email, LinkedIn (no street address).
2. Profile (≤ 80 words).
3. Experience (reverse chronological, corrected titles and dates).
4. Education (degrees with confirmed titles).
5. Selected achievements (WRCC 2021 team first place; EPIP Level 1 certification).
6. Selected publications (verified IJERT papers with links).
7. Talks and service (approved items).
8. Skills (capability statements, no generic software list).
9. Languages [CONFIRM].

Accessibility: tagged PDF with real text; file name `Selamu-Yisihak-Handiso-CV.pdf`; include version date in the footer.

---

## 9. Claims ledger (use exact approved wording)

| Topic          | **Approved now**                                                                                                               | **Pending (do not publish)**                                          |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| Experience     | "17+ years in education and training" (after client confirms 2009 start)                                                       | "18+ years of leadership"                                             |
| Degree         | "Ph.D., Tianjin University of Technology and Education"                                                                        | Full degree title and field until diploma is checked                  |
| Robotics award | "Team first place, 2021 World Robot Contest Championships (Industrial Robot Engineering Application and Innovation)"           | "World Robot Skill Competition champion", "Cup", individual title     |
| Current role   | "CEO, Center of Excellence for Engineering (CEE), Federal TVET Institute" [verified April 2025; confirm whether still current] | "CEO, China-Africa-UNIDO Center of Excellence"                        |
| Luban/EPIP     | "Completed the 139-hour EPIP Level 1 key-teacher program for the Ethiopian Luban Workshop (2021)"                              | "Leads the Luban Workshops", "Head of EPIP"                           |
| Research       | List of three verified IJERT papers (2020)                                                                                     | "16+ SCI/SSCI/EI articles", IEEE paper, Zenodo 2022 paper             |
| Editorial      | "Associate Editor / Consulting Editor" only after journal pages confirm                                                        | Any "editorial board" claims without masthead                         |
| ISO            | "Training in ISO 9001:2015 and ISO/IEC 17025:2017" (after certificates are seen)                                               | "Internationally certified manager"                                   |
| Welding        | None                                                                                                                           | "Only institute in East Africa certified by IIW" (verify with IIW)    |
| Social impact  | None                                                                                                                           | "Improving lives of disadvantaged children" (needs concrete evidence) |

---

## 10. Workflow: from raw file to published item

1. **Collect** (client): drop files into the six folders; put anything private in `_private`.
2. **Intake** (agent): scan, rename, build manifest, produce intake report.
3. **Triage** (agent): mark `publish=false` for private, low-rights or sensitive items; flag duplicates.
4. **Verify** (agent + client): match each item with evidence; set `verified`; resolve conflicts using Section 9.
5. **Write** (agent): captions, alt text, entries using the templates; apply style rules.
6. **Review** (client): approve text, photos and claims; answer open questions.
7. **Process** (agent): optimize images, generate documents, create structured data.
8. **QA** (agent): run the checklist in Section 11.
9. **Publish** (agent), then archive a snapshot of each external source URL used for verification.
10. **Maintain** (client + agent): add new items by dropping files into the folder, updating the manifest and running the build.

---

## 11. Pre-launch checklists

### 11.1 Content QA

- [ ] Every public claim appears in the claims ledger as "Approved" or has a client-signed approval.
- [ ] No 🔴 items are visible; no `[CONFIRM]` text is visible.
- [ ] Names appear consistently; name variants appear in metadata and the "Also published as" line.
- [ ] All quotes are exact, short, attributed; otherwise paraphrased without quotation marks.
- [ ] Dates are correct and consistent (timeline, events, certificates).
- [ ] External links tested; important sources archived.

### 11.2 Asset QA

- [ ] Every published image has `rights_ok = true`, alt text, caption and credit.
- [ ] No mockup images used; no AI or stock images presented as real.
- [ ] Hero portrait is sharp, correctly cropped, and under the file-size target.
- [ ] Certificates are upright, legible, and cropped or redacted as approved.
- [ ] EXIF data removed; no private documents in the public build.
- [ ] Logos used only with written permission.

### 11.3 Accessibility QA

- [ ] Alt text meaningful; decorative images hidden from screen readers.
- [ ] Videos have captions or transcripts.
- [ ] Text over images meets contrast requirements.

---

## 12. Shot list: assets the client should add (if available)

| Collection | Needed items                                                                                                                                                         |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01         | High-resolution formal portrait; a working portrait in a lab or office; signature-free letterhead-style bio PDF                                                      |
| 02         | Photos of him teaching or demonstrating (robot, CNC, 3D printing, PLC training); lab photos; sample course outlines                                                  |
| 03         | Programs or invitations for each event in Section 6.3; photos at the podium; speaker badges; links to online recordings                                              |
| 04         | Diplomas and certificates listed in Section 6.4 (public copies); ISO certificates; editorial appointment letters                                                     |
| 05         | Any additional award letters, medal or trophy photos, competition photos (team), press clippings with dates                                                          |
| 06         | Luban Workshop and CEE photos; Center of Excellence ceremony photos he appears in; partner letters or public program pages naming his role; written logo permissions |

---

## 13. Quick answers for common situations

| Situation                                        | What to do                                                                   |
| ------------------------------------------------ | ---------------------------------------------------------------------------- |
| A photo has no date or place                     | Use "Client archive" and describe only what is visible; flag in the manifest |
| A certificate is blurry                          | Request a rescan; do not publish a hard-to-read image                        |
| A claim appears only on the CV                   | Mark 🟡; ask the client for evidence; publish only after approval            |
| A source disagrees with the CV                   | Mark 🔴; ask the client; keep out of public pages                            |
| The client wants a bigger title                  | Use the exact title on his appointment document or an official page          |
| A partner logo would look good on the page       | Skip it unless written permission exists; use the partner name as text       |
| The client supplies a long quote from an article | Convert to a short exact fragment or a paraphrase, with a source link        |
| A folder contains personal documents             | Move to `_private`; list in the intake report; never publish                 |

---

_End of document._
