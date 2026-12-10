# Chamundi Comforts

Website for Chamundi Comforts, a hotel opposite the KSRTC bus stand in Hassan, Karnataka.

Live: https://sumanachary99.github.io/chamundi-comforts/

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
```

Every push to `main` builds and deploys to GitHub Pages (`.github/workflows`).

## Change the content

Nearly everything the hotel will want to edit is in two files:

- `src/config/site.js`: phone numbers, address, check-in times, rooms, amenities, nearby places, gallery.
- `src/config/googleReviews.js`: the Google rating and the quoted reviews.

Bookings go through WhatsApp and phone. The enquiry form sends nothing to a server: it opens WhatsApp with the guest's dates filled in.

## Add a photo

1. Save two WebP files in `src/assets/photos/`: `name.webp` (long edge 1600px) and `name-sm.webp` (800px).
2. Add its width and height to `src/config/photoMeta.json` under `photos/name`.
3. List it in `GALLERY` in `src/config/site.js`.

## Move to chamundicomforts.com

1. In `vite.config.js`, change the default `base` to `/`.
2. Add `public/CNAME` containing `chamundicomforts.com`.
3. Point the domain's DNS at GitHub Pages and set the custom domain in the repository's Pages settings.

## Originals

`originals/` holds the full-size photographs the hotel supplied, untouched. The site itself serves the WebP copies in `src/assets/photos/`, which are made from these at the same pixel size.

## Photo credits

Hotel photographs and film belong to Chamundi Comforts. Photographs of nearby places are from Wikimedia Commons under the licences listed in `PHOTO_CREDITS` in `src/config/site.js`.
