import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
