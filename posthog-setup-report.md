<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into the DevEvent Next.js App Router project.

## Changes made

- **`instrumentation-client.ts`** (new) — Initializes PostHog client-side using the `instrumentation-client` approach for Next.js 15.3+. Enables exception capture and debug mode in development. Uses a reverse proxy via `/ingest`.
- **`next.config.ts`** — Added reverse proxy rewrites to route PostHog requests through `/ingest`, reducing tracking blocker interference. Added `skipTrailingSlashRedirect: true`.
- **`.env.local`** — Added `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST` environment variables.
- **`app/components/ExploreBtn.tsx`** — Added `posthog.capture('explore_events_clicked')` in the existing `onClick` handler.
- **`app/components/EventCard.tsx`** — Converted to `'use client'`, added `posthog.capture('event_card_clicked', { title, slug, location, date })` on link click.
- **`app/components/Navbar.tsx`** — Converted to `'use client'`, added `posthog.capture('nav_link_clicked', { label, href })` on each navigation link.

## Tracked events

| Event Name | Description | File |
|---|---|---|
| `explore_events_clicked` | User clicks the 'Explore Events' button on the homepage hero section | `app/components/ExploreBtn.tsx` |
| `event_card_clicked` | User clicks on an event card to view event details (captures title, slug, location, date) | `app/components/EventCard.tsx` |
| `nav_link_clicked` | User clicks a navigation link in the top navbar (captures label and href) | `app/components/Navbar.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- **Dashboard — Analytics basics**: https://us.posthog.com/project/386296/dashboard/1480053
- **Explore Events Button Clicks** (daily trend): https://us.posthog.com/project/386296/insights/jl1wVg8U
- **Event Discovery Funnel** (explore → event card click): https://us.posthog.com/project/386296/insights/7Em2j4bG
- **Most Clicked Events** (breakdown by event title): https://us.posthog.com/project/386296/insights/MfRH5RfF
- **Navigation Link Clicks by Destination** (breakdown by label): https://us.posthog.com/project/386296/insights/AT7VTNNd
- **Daily Active Users** (unique users per tracked action): https://us.posthog.com/project/386296/insights/6TclRyk6

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
