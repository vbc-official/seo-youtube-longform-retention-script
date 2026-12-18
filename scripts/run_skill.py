#!/usr/bin/env python3
"""Python runner and input validator for seo-youtube-longform-retention-script."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
