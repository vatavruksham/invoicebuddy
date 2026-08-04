# InvoiceBuddy — Image Guide

## Concept
AI Invoice Generator — creates clean, professional invoices from client details and line
items in seconds. Visual language: emerald green + deep navy blue gradients, abstract
document/card motifs, glassmorphism UI accents. No literal brand logos, no readable text
baked into artwork.

## Local Images (generated, compressed, committed to `public/images/`)
| File | Purpose |
|------|---------|
| `images/hero/ai-invoice-studio.jpg` | Home hero — laptop invoice studio with floating AI generation card |
| `images/features/ai-line-items.jpg` | AI Line Items — glowing pen drafting itemized bars on a document |
| `images/features/invoice-templates.jpg` | Invoice Templates — grid of four abstract template layouts |
| `images/features/tax-calculation.jpg` | Automatic Tax Calculation — calculator + percent symbol with coins |
| `images/features/pdf-export.jpg` | One-Click PDF Export — laptop + phone sharing matching export |
| `images/features/client-save.jpg` | Client Save & Reuse — contact card saved into a vault with reuse loop |
| `images/features/payment-notes.jpg` | Payment Notes — document with an attached note and approval check |

All images were generated locally, resized, and compressed to JPEG (29–89 KB range)
before committing — no remote hotlinking in production.

## Regeneration Prompts (Midjourney / DALL-E / SDXL)

### Hero
"Modern fintech UI mockup of an AI invoice generator on a laptop screen, showing a clean
invoice document with header block, table of line items as abstract bars, and a total
summary box. Emerald green and deep navy blue gradients, floating glassmorphism AI card
with a sparkle icon, professional studio lighting --ar 16:9. No readable text or logos."

### Feature Cards
1. **AI Line Items** — "Glowing pen tip generating a stack of horizontal bars on a
   document card, emerald and navy gradient, clean flat vector style --ar 4:3. No text."
2. **Invoice Templates** — "Grid of four abstract invoice template layout cards, emerald
   and navy palette, clean flat vector style --ar 4:3. No text."
3. **Tax Calculation** — "Glowing calculator merged with a percent symbol, floating coin
   shapes, emerald and navy gradient --ar 4:3. No text."
4. **PDF Export** — "Laptop and phone showing a matching abstract invoice with a glowing
   download arrow between them, emerald and navy gradient --ar 4:3. No text."
5. **Client Save** — "Glowing contact card with an avatar silhouette sliding into a vault,
   reuse loop arrow nearby, emerald and navy gradient --ar 4:3. No text."
6. **Payment Notes** — "Document card with an attached sticky note and a glowing checkmark
   badge, emerald and navy gradient --ar 4:3. No text."

## Testimonial & Team Avatars
DiceBear "notionists" style (clean professional line-art), seeded by name:
```
https://api.dicebear.com/7.x/notionists/svg?seed={FullName}
```

## Notes
- No text sentences or marketing copy are baked into any generated artwork.
- Feature and hero images live under `public/images/` — run `node scripts/check-images.mjs`
  to verify all required local images are present before deploying.
