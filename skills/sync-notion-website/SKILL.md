---
name: sync-notion-website
description: Refresh Sanket Sanath's static website from Notion when asked to sync Exploration trips or places, travel map data, or the Flings list.
---

# Sync Notion into the website

Use the connected Notion workspace to read the requested data source. Fetch its current schema, then query rows with the named properties. Follow `has_more` and `next_cursor` and combine the results before syncing. Keep raw exports in a temporary directory. Review the diff so the public site only receives the requested fields.

## Exploration drawers

| Source | Data source | Export fields |
| --- | --- | --- |
| [Trips](https://app.notion.com/p/42571b125b3d81d29f68d45bfd7443bf) | `collection://42571b12-5b3d-8167-a2a8-000b10f49a2c` | `Name`, `Dates`, `Travel month`, `Places`, `Activities`, `Experiences` |
| [Places](https://app.notion.com/p/72d38ee3d43b472c82a42d1986e58818) | `collection://f5c1ed09-d90e-4f7f-b468-30937895a4aa` | `Name`, `Activities`, `Experiences`, `Attractions` |

Use `query_data_sources` in `rows` mode with `limit: 100` and `filter_properties`. Keep each row's system `url` and the expanded `date:Dates:start` field. Export all rows from both sources so the script can resolve every trip's Places relation. Save each complete response as a JSON object with `results` and `has_more: false`.

From the repository root, generate the snapshot and replace the site file after the generator succeeds.

```sh
node skills/sync-notion-website/scripts/sync-travel-details.cjs /tmp/trips.json /tmp/places.json > /tmp/travel-details-data.js &&
  cp /tmp/travel-details-data.js exploration/travel-details-data.js
```

The generator matches existing website trip IDs by title and month. It uses place page URLs to resolve the Notion relation, preserving its order. For a renamed or ambiguous record, verify its identity in Notion and use the generator's alias tables for confirmed naming differences. Trip Activities and Experiences come directly from the trip row. Place details come directly from the place row. Leave empty properties unfilled and use the page properties as the source of truth when the page body or old site differs.

Review `git diff -- exploration/travel-details-data.js`. Open the Trips and Destinations tabs, check a repeated destination on trips with different dates, and follow a trip's place link. The drawer should show only the populated properties and return to the trip or filtered list when closed.

## Exploration lists and map

For a requested catalog refresh, update `exploration/data.js` separately. Preserve existing trip IDs for deep links. Use Places' `show_on_website_list` and `show_on_website_map` flags for the corresponding surfaces and keep the precision of recorded visit dates. Map areas use hand-drawn boundaries in `VISITED_AREAS`. After updating trips or places, regenerate the drawer snapshot.

## Flings

Use [Interests](https://app.notion.com/p/42571b125b3d816ca509f96066e9ac9a) at `collection://42571b12-5b3d-8148-bb12-000bcc71ae10`. Refresh the rows in `flings/index.html` from `Name`, `Category`, `Status`, and `Timeframe`. Retain the name-first markup and SVG icons and keep timeframe inside each row. `flings/flings.js` reads the rendered rows for filter values. Check that the resulting list and timeframe filter match Notion.
