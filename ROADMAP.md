# Portfolio Roadmap

**Direction:** a professional developer portfolio that tells the story of how I got into software, framed in a G1 Transformers style (chrome name, red/blue/gold palette, angled panels, the Ark backdrop).
**Rule:** personal touches stay only when they're part of the story. Content comes first. The theme lives in a few signature places: the chrome name, the hero backdrop, Optimus, the Autobot logo and the Transformers story.
**Stack:** plain HTML/CSS/JS with [GSAP](https://gsap.com/) + ScrollTrigger from a CDN. There's no build step, so GitHub Pages serves the repo as-is.

Rules that apply everywhere:
- The page works and reads fine with JavaScript off. Animations are added on top.
- `prefers-reduced-motion` turns off all motion.
- Only animate `transform` and `opacity`.
- No phone number or other private details on the public site.

---

## Done
- [x] Layout: fixed nav with a mobile menu, shared across four pages.
- [x] Content from the 2026 résumé: education, experience, project details, skills and coursework.
- [x] **Journey timeline:** Counter-Strike 1.6 → first PC → Sansotei → first Java program → York Lassonde → web projects → next co-op.
- [x] Projects as short case studies: what it is, "The spark" (why I built it), key points, stack, code link.
- [x] Grease Trap (Oct 2025 Halloween game jam, Godot, itch.io link, spark) added to Projects and the Journey.
- [x] "Beyond the Code" hobbies section that explains the theme.
- [x] Hero: availability badge (Winter 2028 co-op), clear role line, contact links.
- [x] Optimus in the hero floats and turns to face the cursor (`js/character.js`).
- [x] Animations: staggered hero intro, sections revealed on scroll, and a timeline line that draws as you scroll (`js/reveal.js`).
- [x] Typography: Russo One (chrome) for the name only, Inter for everything else.
- [x] Minimal visual pass: Ark backdrop behind the hero only, plain headings with a red bar, rounded cards with thin borders, red as the single accent.
- [x] Removed the Decepticon faction swap, transition bumper, reticle and blaster fire.

## Co-op course checklist
- [x] Multi-page site (Home, About Me, Career, Projects) with one shared theme, fonts and colours.
- [x] Clear menu with descriptive labels; the current page is marked.
- [x] Footer on every page: name, professional email, date last updated. **Update the date on every change.**
- [x] Every internal link and anchor tested automatically; external links listed for a manual click.
- [x] About Me: 3–5 sentence bio, program and expected graduation (2028–2029), career goals, LinkedIn link.
- [x] About Me: Why Me video, self-hosted with captions (`assets/video/`).
- [x] Career: education with expected graduation and training; experience with responsibilities, skills used and a result.
- [x] Career: IT Service Desk Analyst (Town of Aurora, co-op) and Sansotei, each with responsibilities, skills, a result and competency tags.
- [x] Career: résumé PDF embedded with Download and Open buttons (`assets/docs/`).
- [x] Tags: 1–3 Lassonde competencies plus a caption on the Why Me video, all four projects and the PC build.

## Section 3 checklist (due Fri Dec 4)
- [x] Six pages in the menu: Home, About Me, Career, Projects, Goals, Contact.
- [x] Purpose statement on Home, next to the Why Me video.
- [x] A reflection (what I did / what I learned / how it connects to my goals) on every artifact.
- [x] Critiques on Pokémon Team Analyzer and Grease Trap.
- [x] Contact page.
- [x] Goals page: SMART goals, EQ reflection (Module 7), My Vision as an Engineer (Module 8).
- [x] Goals page: progress update on each of the six SMART goals.
- [x] Curated self-assessments: the two EQ quizzes, with a reflection.
- [x] Act on Peer Review 2 feedback: Goals page with dated, measurable goals and progress.
- [ ] Optional reviewer items: Poker code link or screenshot, VisualOS screenshot or demo link.

## Final ePortfolio (due Fri Dec 11)
- [x] Work Portfolio page: co-op work samples (service desk, root-cause log, automation opportunity), each with competency tags and a reflection, kept general for confidentiality.
- [x] Menu shows all required pages: Home, About Me, Career, Goals, Work Portfolio, Projects, Contact.
- [x] Act on Peer Review 3 feedback: "On this page" menus on long pages; removed raw EQ scores from Goals.
- [x] Proofread (spell check and spacing check across all pages), every link tested, phone layout checked at 360 to 430px.
- [ ] Open the live site in a private/incognito window before posting.

## Next
- [ ] Project screenshots or short GIFs for Pokemon Team Analyzer and VisualOS.
- [ ] Live demo links once the projects are deployed.
- [ ] Social preview image (`og:image`) and a new favicon.
- [ ] Shrink `assets/img/autobot.png` (245 KB).
- [ ] Lighthouse pass: aim for 90+ on performance and accessibility.
- [ ] Test on a real phone, Safari and Firefox.
- [ ] Update the README with a screenshot and a link to the live site.
