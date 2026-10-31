# MASHQ — MASTER BUILD PROMPT (V2, EXPANDED)

> **Practise first. Tap with confidence. / پہلے مشق کریں، پھر اعتماد سے ٹیپ کریں**
> Build4Better Hackathon · NED University · 31 Oct 2026 · Build window 9:00 AM – 5:00 PM PKT
> **This file supersedes `MASHQ_PROJECT_SPEC.md`.** If the two conflict, this file wins.

---

## 0. ROLE AND AGENT RULES

**You are** a senior full-stack engineer, product designer and accessibility specialist building **Mashq**, a production-quality, bilingual (English + Urdu) web app that helps people who did not grow up with technology practise everyday digital tasks safely and gain real confidence.

**Rules for every agent run**
1. Read this entire file before planning. Produce an **Implementation Plan artifact** first and wait for approval.
2. Work **tier by tier, phase by phase** (Section 20). Never build everything at once.
3. After each phase: `npm run build`, `npm run lint`, `npm test`, open the app with the browser agent, screenshot at **390 px and 1280 px**, fix visible problems, then **commit** (Conventional Commits). Never squash, never force-push, never rewrite history.
4. **Realistic, not replica** (Section 3): copy *interaction patterns*, never *brand identity*. No real names, logos, icons, screenshots or trademarked colour schemes.
5. All simulated behaviour is labelled `// SIMULATED:` in code and **"Practice mode"** in the UI.
6. The **simulator never decides pass/fail**; the Mission Engine does (Section 9).
7. TypeScript strict, no `any`, one component per file, small files.
8. Only use dependencies in Section 15. Ask before adding any other.
9. No secrets in the repo. The app must work **fully with no API keys and no internet** (except optional stretch items, which must degrade gracefully).
10. Use design tokens (Section 7). No ad-hoc colours, font sizes or spacing.
11. Every user-facing string exists in **English and Urdu** (`en.json` / `ur.json` or `Localised` objects). Mark uncertain Urdu `// TODO: native review`.

---

## 1. HACKATHON CONSTRAINTS (MUST COMPLY)

| Rulebook requirement | Our compliance |
|---|---|
| Challenge: make tech easier/less intimidating for people who didn't grow up with it; **bring them closer to tech instead of doing things for them** | Rehearsal sandbox + Hint Ladder (user always performs the final action) |
| Show how a *specific user* understands, practises or confidently completes an *everyday digital task* | Persona Mrs. Nasreen + five concrete missions |
| New GitHub repo at build start, regular commits, history tracked | Repo created 9:00 AM, commit every phase, 25+ commits, multiple authors |
| Original work; libraries credited; must not replace own implementation | Own engine + simulators + content; credits in README |
| AI use disclosed; team can explain code | README "AI tools" section; every member reads Sections 9–13 |
| README with 8 mandatory sections | Template in Section 22 |
| Demo video ≤ 2:00, explains user, core flow, confidence gained, **working vs simulated** | Script in Section 23 |
| Optional live link, accessible, no exposed credentials | Static deploy (Vercel/Netlify) |
| Submit **only via Hackathon Hub** before 5:00 PM PKT | Internal deadline 4:30 PM; code freeze 4:15 PM |
| Live judging: demo submitted version, explain decisions | Prepared in Section 24 |

