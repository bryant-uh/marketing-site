# UniHop Business — Claude Code

This is UniHop's B2B marketing site. Stack: Next.js 15, TypeScript, Tailwind, MDX for city/industry pages.

## Skill files

UniHop's AI skills and brand reference files live in the sibling `../unihop-ai-resources` repo. A SessionStart hook pulls the latest version automatically at the start of each session — you're always reading from the current committed state.

**Before writing any web content, images, or brand copy, read these files:**

| Task | Read first |
|---|---|
| City or industry pages | `../unihop-ai-resources/skills/unihop-web-content/SKILL.md` |
| Hero images / logo processing | `../unihop-ai-resources/skills/unihop-image-finder/SKILL.md` |
| Brand voice & tone | `../unihop-ai-resources/shared/brand_voice.md` |
| Visual style & colors | `../unihop-ai-resources/shared/design-system/visual_style.md` |
| Copywriting accuracy rules | `../unihop-ai-resources/skills/unihop-web-content/references/copywriting_guidelines.md` |
| SEO / AEO guidance | `../unihop-ai-resources/skills/unihop-web-content/references/seo_aeo_guide.md` |

Do not rely on cached skill instructions. Always read from the paths above.

## Content structure

- **City pages:** `content/cities/{slug}.mdx` — served at `/delivery/{slug}`
- **Industry pages:** `content/industries/{slug}.mdx`
- **Hero images (cities):** `public/images/cities/{slug}.webp`
- **Hero images (industries):** `public/images/industries/{slug}-hero.webp` and `{slug}-thumb.webp`

City MDX frontmatter uses `ctaType: signup` (not `ctaText`/`ctaLink`). Always check an existing city page before writing a new one — Denver and Austin are good references.

## Key rules (non-negotiable)

- Never say "our drivers" — drivers are independent contractors. Say "the drivers" or "a driver."
- Never embed pricing outside the pricing page — describe the structure and link to `/pricing`.
- Delivery styles (not types): Standard, Hybrid, Special Handling, Oversize.
- B2B copy: "drivers" or "delivery professionals." B2C: "Hoppers" is fine.
- Don't claim a UniHop fleet, local offices, or community ties in city pages.
- Orders accepted 24/7/365. Human dispatch monitoring is 5 AM–midnight — lead with 24/7, not dispatch hours.

## Setup requirement for team members

Both repos must be cloned as siblings:
```
your-projects/
├── unihop-business/       ← this repo
└── unihop-ai-resources/   ← skills repo (clone from github.com/unihopllc/unihop-ai-resources)
```

The SessionStart hook in `.claude/settings.json` pulls `unihop-ai-resources` automatically.
