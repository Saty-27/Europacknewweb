# Europack QR card — design export

The `/qr-code-viewer` page, lifted out of the app so it can be read or reused
elsewhere. These are **copies**, taken after the final redesign. The live
files are the ones the site actually serves:

| copy here | live file |
|---|---|
| `page.tsx` | `client/src/app/qr-code-viewer/page.tsx` |
| `layout.tsx` | `client/src/app/qr-code-viewer/layout.tsx` |
| `components/SocialIcon.tsx` | `client/src/components/qr/SocialIcon.tsx` |
| `components/VideoLightbox.tsx` | `client/src/components/qr/VideoLightbox.tsx` |
| `lib/qrProfile.ts` | `client/src/lib/qrProfile.ts` |

Editing anything in this folder changes nothing on the site.

## What it needs to run

- **Next.js App Router** and **React**, with Tailwind for the utility classes.
- `lucide-react` for the icons.
- `socket.io-client` for live updates.
- Two components from the main app that were **not** copied here, because
  they belong to the site rather than to this page:
  - `@/components/public/EnquiryModal` — the site's own quote form, used so
    enquiries reach the same admin inbox as every other one.
  - `@/lib/api` — `API_URL` and `fetchAPI`.
- The API this reads: `GET /api/qr/:slug` and `GET /api/qr/:slug/version`.

## The design

Brand values, used consistently:

| | |
|---|---|
| Orange | `#F15A24` |
| Navy | `#101827` |
| Background | `#F8F9FB` |
| Secondary text | `#788395` |
| Border | `#E8EBEF` |

**The hero is one layered composition, not stacked blocks.** That distinction
is the whole design, and it is easy to undo by accident:

1. the photograph covers the entire container, the logo included;
2. a white gradient over the top fades into it across five stops, so there is
   no hard edge between the branding and the picture;
3. logo and headline sit on that faded area;
4. two orange wings rise from the left and right edges;
5. a white wave closes the bottom.

The wings and the wave are in **one SVG** on purpose. Split into two, they
drift out of register as the width changes. Their shape is what stops the
orange reading as a strip: the path starts at the top of a 132-unit band at
both edges and sinks to within 20 units of the bottom in the middle, so the
orange is tall at the sides and nearly absent in the centre.

The contact panel is lifted `-mt-5` over the hero with a rounded top, so the
two meet rather than the panel starting below the orange.

## Responsive notes

Checked at 375, 390, 414 and 430px — no horizontal overflow at any of them.

Two measurements worth keeping if you rework the layout:

- Channels are **two rows of four and three**, not seven in one. Seven
  across a phone leaves roughly 45px a tile, which forces 8px labels and
  still reads as a cramped strip. The row is `flex-wrap` rather than a
  4-column grid so the second row of three sits centred, not hanging left.
- Channel marks are the platforms' own filled glyph shapes. Generic outline
  pictograms do not read as the brand at 24px — a speech bubble is not
  WhatsApp. Website and Email are stroked, since neither has a brand mark.
- "Connect & Enquire" beside both buttons needs about **515px** of text
  before padding. Forcing it onto one row at phone width pushes "Request
  Quote" off the screen.

## Content

Nothing here is hard-coded. Links, videos, products, the logo and the
presentations switch all come from the QR profile and are edited at
`/qr-code-maker`. The presentation library is **off by default** and scoped
to a single folder, because the library holds customer decks.
