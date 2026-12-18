# Structuring Long-Form YouTube Scripts for High Audience Retention (Cấu trúc kịch bản YouTube dài tối ưu tỷ lệ giữ chân khán giả)

> **Category / Danh mục:** SEO, Content & Copywriting | **Repository:** `vbc-official/seo-youtube-longform-retention-script` | **License:** MIT

- **EN:** Architects 6-to-20-minute YouTube video scripts engineered for click-through rate, strong 30-second intro retention, open-loop pacing, and seamless mid-roll value delivery.
- **VI:** **Cấu trúc kịch bản YouTube dài tối ưu tỷ lệ giữ chân khán giả** - Thiết kế kịch bản video YouTube 6-20 phút tối ưu tỷ lệ nhấp (CTR), giữ chân mạnh mẽ trong 30 giây đầu, dẫn dắt vòng lặp mở và trao giá trị liền mạch xuyên suốt video.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Structuring Long-Form YouTube Scripts for High Audience Retention** (**Cấu trúc kịch bản YouTube dài tối ưu tỷ lệ giữ chân khán giả**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Scripting long-form tutorials, deep-dive breakdowns, software reviews, or thought-leadership essays for YouTube.
- Fixing steep retention drop-offs in the first 30-60 seconds of existing channel videos.
- Aligning video packaging (Title + Thumbnail concept) with the opening 45 seconds of the script.
- Turning written guides into engaging, visually paced YouTube episodes.

**Sample Prompts (EN / VI):**
- *"Use `seo-youtube-longform-retention-script` to execute Structuring Long-Form YouTube Scripts for High Audience Retention for my current project."*
- *"Áp dụng skill `seo-youtube-longform-retention-script` (Cấu trúc kịch bản YouTube dài tối ưu tỷ lệ giữ chân khán giả) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Structuring Long-Form YouTube Scripts for High Audience Retention."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Package before you script: Title, Thumbnail concept, and the first 30 seconds must form one unbroken promise.
- Validate the click in the first 15 seconds, establish stakes/curiosity, and skip lengthy channel intros or logo stings.
- Use open loops and mini-payoffs between chapters so viewers always have a reason to watch the next segment.
- Write for the ear and the eye: indicate B-roll, screen recordings, motion graphics, and tonal shifts directly in the script.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Video Topic & Target Runtime** | Core subject, target length (for example, 8-12 minutes), and viewer skill level. |
| **Title & Thumbnail Concept** | Working title (<= 55 chars) and visual thumbnail premise so the intro matches expectations. |
| **Key Chapters & Proof** | 3-5 main teaching points, demos, benchmarks, or stories to cover. |
| **Conversion / Channel Goal** | Desired viewer action (next video binge, lead magnet, SaaS trial, or newsletter). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Video Topic & Target Runtime": "<Core subject, target length (for example, 8-12 m>",
  "Title & Thumbnail Concept": "<Working title (<= 55 chars) and visual thumbnail>",
  "Key Chapters & Proof": "<3-5 main teaching points, demos, benchmarks, or >",
  "Conversion / Channel Goal": "<Desired viewer action (next video binge, lead ma>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Lock Packaging (Title + Thumbnail + Hook Alignment)
  - Refine 3 high-curiosity, honest Title + Thumbnail pairs where text on thumbnail (<= 4 words) complements rather than repeats the title.
  - Confirm the video's first sentence directly pays off the thumbnail/title promise.

### Step 2: Write the 30-Second Retention Intro
  - Draft a 3-part intro: Click Confirmation (0-10s), Stakes/Problem Setup (10-20s), and Roadmap/Open Loop (20-35s).
  - Strip out 'Subscribe and hit the bell' pleas from the opening minute.

### Step 3: Sequence Chapters with Open-Loop Transitions
  - Structure 3-5 chapters using Setup -> Demonstration/Example -> Takeaway -> Bridge to Next Chapter.
  - Place a subtle 'payoff + next curiosity hook' at each chapter boundary to flatten mid-video drop-offs.

### Step 4: Annotate Visuals, B-Roll, and Pacing Cues
  - Tag every section with `[SCREEN DEMO]`, `[B-ROLL]`, `[GRAPHIC]`, or `[A-CAM]` cues so the editor keeps visual momentum high.
  - Insert natural, non-jarring product or sponsor integrations tied to the viewer's current problem.

### Step 5: End with a Binge-Worthy Outro Bridge
  - Deliver the final summary and immediately pivot into a specific next video recommendation ('If you want X next, watch this video on screen...').
  - Avoid long goodbye signals ('So that's all for today...') that trigger premature viewer exits before end-screens appear.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Packaging Rule: Thumbnail text <= 4 words; Title <= 55 characters; zero duplicate phrasing between them.
- Intro Budget: Keep the hook/intro <= 35-45 seconds (~80-110 words) before entering Chapter 1.
- Outro Bridge: Pivot directly from final insight into the End-Screen video pitch in <= 15 seconds.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Taking 90 seconds of backstory or channel promos before starting the promised topic.
- [!] Saying 'In conclusion...' 45 seconds before the end, causing viewers to click away before the CTA.
- [!] Recording 10 minutes of static talking-head footage with no screen demos or visual resets.

### Verification Checklist
- [ ] 3 Title + Thumbnail concept pairs with packaging rationale.
- [ ] Full retention-structured script with timecoded Intro, Chapters, Open-Loop Bridges, and Outro.
- [ ] Embedded `[B-ROLL]`, `[DEMO]`, and `[GRAPHIC]` editor cues.
- [ ] YouTube chapters list and pinned-comment CTA copy.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/seo-youtube-longform-retention-script.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\seo-youtube-longform-retention-script` (Windows) or `~/.gemini/config/plugins/seo-youtube-longform-retention-script` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/seo-youtube-longform-retention-script/` into `.agents/skills/seo-youtube-longform-retention-script` or `.claude/skills/seo-youtube-longform-retention-script`.

### Repository Layout / Cấu trúc tệp
```text
seo-youtube-longform-retention-script/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/seo-youtube-longform-retention-script/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
