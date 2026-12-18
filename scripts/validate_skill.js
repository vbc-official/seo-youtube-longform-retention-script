#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "318",
  "slug": "seo-youtube-longform-retention-script",
  "title": "Structuring Long-Form YouTube Scripts for High Audience Retention",
  "description": "Architects 6-to-20-minute YouTube video scripts engineered for click-through rate, strong 30-second intro retention, open-loop pacing, and seamless mid-roll value delivery.",
  "category": "SEO, Content & Copywriting",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Video Topic & Target Runtime",
      "detail": "Core subject, target length (for example, 8-12 minutes), and viewer skill level."
    },
    {
      "field": "Title & Thumbnail Concept",
      "detail": "Working title (<= 55 chars) and visual thumbnail premise so the intro matches expectations."
    },
    {
      "field": "Key Chapters & Proof",
      "detail": "3-5 main teaching points, demos, benchmarks, or stories to cover."
    },
    {
      "field": "Conversion / Channel Goal",
      "detail": "Desired viewer action (next video binge, lead magnet, SaaS trial, or newsletter)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Lock Packaging (Title + Thumbnail + Hook Alignment)",
      "actions": [
        "Refine 3 high-curiosity, honest Title + Thumbnail pairs where text on thumbnail (<= 4 words) complements rather than repeats the title.",
        "Confirm the video's first sentence directly pays off the thumbnail/title promise."
      ]
    },
    {
      "stepTitle": "Write the 30-Second Retention Intro",
      "actions": [
        "Draft a 3-part intro: Click Confirmation (0-10s), Stakes/Problem Setup (10-20s), and Roadmap/Open Loop (20-35s).",
        "Strip out 'Subscribe and hit the bell' pleas from the opening minute."
      ]
    },
    {
      "stepTitle": "Sequence Chapters with Open-Loop Transitions",
      "actions": [
        "Structure 3-5 chapters using Setup -> Demonstration/Example -> Takeaway -> Bridge to Next Chapter.",
        "Place a subtle 'payoff + next curiosity hook' at each chapter boundary to flatten mid-video drop-offs."
      ]
    },
    {
      "stepTitle": "Annotate Visuals, B-Roll, and Pacing Cues",
      "actions": [
        "Tag every section with `[SCREEN DEMO]`, `[B-ROLL]`, `[GRAPHIC]`, or `[A-CAM]` cues so the editor keeps visual momentum high.",
        "Insert natural, non-jarring product or sponsor integrations tied to the viewer's current problem."
      ]
    },
    {
      "stepTitle": "End with a Binge-Worthy Outro Bridge",
      "actions": [
        "Deliver the final summary and immediately pivot into a specific next video recommendation ('If you want X next, watch this video on screen...').",
        "Avoid long goodbye signals ('So that's all for today...') that trigger premature viewer exits before end-screens appear."
      ]
    }
  ],
  "rules": [
    "Packaging Rule: Thumbnail text <= 4 words; Title <= 55 characters; zero duplicate phrasing between them.",
    "Intro Budget: Keep the hook/intro <= 35-45 seconds (~80-110 words) before entering Chapter 1.",
    "Outro Bridge: Pivot directly from final insight into the End-Screen video pitch in <= 15 seconds."
  ],
  "pitfalls": [
    "Taking 90 seconds of backstory or channel promos before starting the promised topic.",
    "Saying 'In conclusion...' 45 seconds before the end, causing viewers to click away before the CTA.",
    "Recording 10 minutes of static talking-head footage with no screen demos or visual resets."
  ],
  "checklist": [
    "3 Title + Thumbnail concept pairs with packaging rationale.",
    "Full retention-structured script with timecoded Intro, Chapters, Open-Loop Bridges, and Outro.",
    "Embedded `[B-ROLL]`, `[DEMO]`, and `[GRAPHIC]` editor cues.",
    "YouTube chapters list and pinned-comment CTA copy."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
