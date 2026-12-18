# Best-seller photos

Drop image files in this folder and they appear on /products on the next
`npm run deploy`. Nothing else to edit — no code, no list to update.

## Filenames

Lowercase the product name and turn every run of non-letters/numbers into a
single hyphen. `.png`, `.jpg` and `.webp` all work.

Run `node build/catalog.mjs` and it prints exactly which filenames are still
missing, so you never have to work a slug out by hand. As of 2026-09-05:

    foger-switch-pro-pod.png       <- Foger Switch Pro Pod        (#1 seller)
    vaporesso-xros-pod.png         <- Vaporesso XROS Pod
    smok-rpm-coil.png              <- SMOK RPM Coil
    lyf-100ml.png                  <- LYF 100mL
    lost-mary-nera-bri-pod.png     <- Lost Mary Nera BRI Pod
    off-stamp-cube-pod.png         <- Off Stamp Cube Pod
    geek-bar-pulse-x2.png          <- Geek Bar Pulse X2
    geek-bar-pulse-2.png           <- Geek Bar Pulse 2
    off-stamp-grape-blue-razz-ice.png
    lost-mary-mt35k-turbo.png
    lost-mary-nera-70k-kit.png

A file that is not on disk simply renders no image — there is no placeholder.
Twelve photos among twelve rows looks finished; twelve grey boxes looks
abandoned. So add them in any order, one at a time, and the page always looks
deliberate.

## Where the photos may come from

**Do not** pull images off Google Images, a manufacturer's site, or another
shop's storefront. Product photography is owned by whoever shot it, and
republishing it on a store you sell from is infringement. Brands and stock
agencies do send demand letters over exactly this.

Two routes that are fine:

1. **Your distributor's dealer assets.** Wholesalers generally publish a media
   kit or image feed for their stockists, and several of these brands run
   retailer portals. Ask your rep for the product image pack — it is licensed
   for exactly this use, and it is usually a single zip.

2. **Shoot them yourself, which is better anyway.** Unique photos of your actual
   shelf beat manufacturer renders that appear on five hundred other vape sites,
   and this site's whole voice is "the real lineup, honestly listed" — stock
   renders quietly undercut that.

## Shooting them on a phone, in about half an hour

- One surface, one background, near a window. Turn the overhead fluorescents
  off; mixed lighting is what makes phone photos look cheap.
- Same distance and angle for all twelve so the row reads as a set.
- Square crop. They render at 44x44 on the page, so export around 400x400 —
  bigger is wasted bytes.
- Keep them under ~80KB each. `.webp` at quality 80 is plenty.
- Product upright, filling most of the frame, nothing else in shot.

The `_headers` rule caches this folder for a year, so photos cost nothing on
repeat visits. Rename the file if you reshoot one — the URL is what is cached.
