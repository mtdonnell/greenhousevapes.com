// What gets published, and what does not.
//
// data/catalog.md holds names "exactly as they appear at the register" — which is
// right for staff and wrong for an indexed public page. This file is the layer in
// between. It is meant to be read and edited by hand; nothing here is clever, and
// the generator prints every drop it makes so the list can be audited.
//
// Run `node build/catalog.mjs --report` to see exactly what each rule removed.

// ---------------------------------------------------------------------------
// SECTIONS — which of the 14 catalog categories get published, and how they
// combine into pages. Six pages, not fourteen: each one has to carry enough real
// prose to not read as thin content, and every page is a hand-written <head>
// that can drift.
// ---------------------------------------------------------------------------
export const PAGES = [
  {
    route: "disposables",
    file: "products/disposables.html",
    url: "/products/disposables",
    sections: ["Disposables"],
    nav: "Disposables",
    h1: "Disposable vapes in Festus & De Soto",
    title: "Disposable Vapes in Festus & De Soto MO",
    blurb:
      "The biggest part of our shelf and the fastest way to try something new. Geek Bar, Lost Mary, Foger, Off Stamp and Air Bar, restocked every week at both shops.",
    meta:
      "Every disposable vape we stock at Greenhouse Vapes in Festus and De Soto, Missouri: Foger Switch Pro, Geek Bar Pulse 2 and Pulse X2, Lost Mary Nera and MT35K, Off Stamp Cube, Air Bar, iJoy and more. Restocked weekly. 21+, in-store only.",
    intro:
      "Disposables are what most people walk in for, so we keep the wall deep and turn it fast. Everything below has been on the shelf at Festus, De Soto or both. Flavors move quicker than anything else in the store — if you want a specific one held, call and we will put it behind the counter.",
    brands: [
      { name: "Foger", match: /^foger/i, note: "Our best seller", lines: "Switch Pro pods and kits, Bit 35K, replacement pods and batteries" },
      { name: "Geek Bar", match: /^geek bar/i, lines: "Pulse 2 · Pulse X2 · Pulse 15K · MATE kits and pods" },
      { name: "Lost Mary", match: /^lost mary/i, lines: "Nera Fullview 70K · Nera BRI pods · MT35K Turbo · MO20000" },
      { name: "Off Stamp", match: /^off stamp/i, lines: "Cube and Cube pods, SW kits and smart batteries" },
      { name: "Air Bar", match: /^air bar/i, lines: "Box · Lux · Luxe · Max" },
      { name: "iJoy", match: /^ijoy/i, note: "Zero-nicotine option", lines: "XP50K, SI, GB and WI series" },
    ],
  },
  {
    route: "eliquid",
    file: "products/e-liquid.html",
    url: "/products/e-liquid",
    sections: ["E-Liquids"],
    nav: "E-Liquid",
    h1: "E-liquid and salt nic, 30mL to 120mL",
    title: "E-Liquid & Vape Juice in Festus & De Soto MO",
    blurb:
      "Our largest department by a wide margin — freebase and salt, 0mg through 50mg. Bring your device and we will match the strength to it.",
    meta:
      "Vape juice and salt nic at Greenhouse Vapes in Festus and De Soto, Missouri. Twist, Juice Head, Coastal Clouds, Cloud Nurdz, Candy King, MRKT PLCE, Jam and Fruit and Custard Monster, LYF and Free Noms. Freebase and salt, 30mL to 120mL. 21+, in-store only.",
    intro:
      "This is the largest single category in the store — hundreds of bottles across freebase and salt nicotine, from 0mg up to 50mg. If you are moving off disposables, this is where it gets cheaper: bring the device you have and we will match the nicotine strength and the coil to it before you leave.",
    brands: [
      { name: "Twist", match: /twist/i, lines: "The full lemonade and iced range, 60mL and 120mL" },
      { name: "Juice Head", match: /^juice head/i, lines: "30mL salt · 100mL freebase · Extra Freeze" },
      { name: "Coastal Clouds", match: /^coastal clouds/i, note: "Widest flavor range we carry", lines: "30mL salt · 60mL freebase" },
      { name: "Cloud Nurdz", match: /^cloud nurdz/i, lines: "Fruit blends, salts and iced options" },
      { name: "Candy King", match: /^candy king/i, lines: "Belts · Gush · Lemon Drop · Peachy Rings · Pink Squares · Sour Straws · Worms" },
      { name: "MRKT PLCE", match: /^mrkt/i, lines: "30mL salts and 3mg/6mg freebase" },
      { name: "Monster", match: /(jam|fruit|custard) monster/i, lines: "Jam Monster · Fruit Monster · Custard Monster, salt and freebase" },
      { name: "LYF", match: /^lyf/i, note: "Top-five seller by volume", lines: "100mL freebase and 25mg/45mg salts" },
      { name: "Free Noms", match: /^free noms/i, lines: "120mL, 0mg through 6mg" },
    ],
  },
  {
    route: "devices",
    file: "products/devices-and-coils.html",
    url: "/products/devices-and-coils",
    sections: ["Devices", "Coils", "Tanks & RDAs", "Accessories"],
    nav: "Devices & Coils",
    h1: "Devices, pods, coils and tanks",
    title: "Vape Devices, Pods & Coils in Festus & De Soto MO",
    blurb:
      "Refillable setups that cost less over time, and the coils and pods to keep them running — including for devices we did not sell you.",
    meta:
      "Vape devices, pods, coils and tanks at Greenhouse Vapes in Festus and De Soto, Missouri. Vaporesso XROS, GeekVape Aegis, SMOK Novo and Nord, VooPoo Drag and Argus, Uwell Caliburn, FreeMax and Innokin, plus replacement coils and pods for all of them. 21+, in-store only.",
    intro:
      "A refillable setup pays for itself in a couple of months against a disposable habit, and we would rather set you up properly than sell you the same bar every week. Tell us how you vape now and we will pick the device, the coil resistance and the nicotine strength together, then fill it before you leave. We stock coils and pods for every device we sell and most of the ones we do not — if yours is not in the drawer, we will order it at no extra cost.",
    brands: [
      { name: "Vaporesso", match: /xros|luxe|gen |itank|vaporesso/i, note: "Easiest starting point", lines: "XROS 3 / 4 / 5 / Pro / Mini / Nano, Luxe, Gen, iTank and Corex pods" },
      { name: "GeekVape", match: /geekvape|aegis|zeus/i, note: "Built to survive a job site", lines: "Aegis Legend, Hero, Solo and Mini, plus B / M / P / Z series coils" },
      { name: "SMOK", match: /smok|novo|nord|rpm|tfv|prince|baby beast|morph|ipx/i, lines: "Novo, Nord, RPM and Morph devices; RPM, Nord, Novo and TFV coils and tanks" },
      { name: "VooPoo", match: /voopoo|drag|argus|pnp|uforce/i, lines: "Drag and Argus devices, PnP pods and coils" },
      { name: "Uwell", match: /caliburn|crown|valyrian/i, lines: "Caliburn pod systems, Crown and Valyrian tanks" },
      { name: "FreeMax", match: /freemax|fireluke|gemm|maxus/i, lines: "GEMM and Fireluke tanks, Kanthal double-mesh coils" },
      { name: "Aspire & Kanger", match: /aspire|cleito|atlantis|kanger|sub tank|subtank/i, lines: "Cleito, Atlantis and Sub Tank coils — the long-tail replacements" },
      { name: "Batteries & chargers", match: /battery|charger|18650|20700|golisi|intellicharger/i, lines: "IMREN 18650, 20700 singles, Golisi and Nitecore chargers" },
    ],
  },
  {
    route: "glass",
    file: "products/glass-and-smoke-shop.html",
    url: "/products/glass-and-smoke-shop",
    sections: ["Glass", "Pipes Etc"],
    nav: "Glass & Smoke Shop",
    h1: "Glass, pipes and smoke-shop supplies",
    title: "Glass & Smoke Shop in Festus & De Soto MO",
    blurb:
      "A full glass case at both shops, plus the papers, cones, grinders and butane that go with it.",
    meta:
      "Glass and smoke-shop supplies at Greenhouse Vapes in Festus and De Soto, Missouri: water pipes, beakers, bubblers, hand pipes, dab rigs, nectar collectors and silicone, plus RAW, Blazy Susan, Zig-Zag and King Palm papers and cones, grinders, torches and butane. 21+, in-store only.",
    intro:
      "The glass case turns over constantly — most pieces are one-offs, so what is here today is genuinely what is here today. The list below is the shape of what we carry rather than a live inventory; call the shop and we will tell you what is actually in the case, or come look, which is better anyway.",
    brands: [
      { name: "Water pipes", match: /beaker|bong|tube|water pipe|percolator|showerhead|zeppelin/i, lines: "Beakers, straight tubes and percolators, from 8in to 18in" },
      { name: "Hand pipes", match: /spoon|chillum|one hitter|hitters|sherlock|hammer|hand pipe/i, lines: "Spoons, sherlocks, chillums and one-hitters" },
      { name: "Bubblers & rigs", match: /bubbler|rig|recycler|banger|nectar|dab/i, lines: "Bubblers, dab rigs, recyclers, nectar collectors and quartz" },
      { name: "Silicone", match: /silicone|eyce/i, lines: "Near-indestructible beakers, rigs, pipes and hammers" },
      { name: "Papers & cones", match: /raw|blazy|zig-zag|king palm|vibes|element|cone|benji|wrap|swisher/i, lines: "RAW · Blazy Susan · Zig-Zag · King Palm · Vibes · Element" },
      { name: "Grinders & tools", match: /grinder|shredder|torch|butane|cleaner|tips|stash|tray/i, lines: "Grinders, torches, butane, trays, tips and cleaner" },
    ],
  },
  {
    route: "puffco",
    file: "products/puffco.html",
    url: "/products/puffco",
    sections: ["Puffco"],
    nav: "Puffco",
    h1: "Puffco — Peak, Peak Pro, Proxy and Plus",
    title: "Puffco Peak, Pro & Proxy in Festus & De Soto MO",
    blurb:
      "Devices, chambers, atomizers, glass and travel kits — including the replacement parts most shops do not bother stocking.",
    meta:
      "Puffco at Greenhouse Vapes in Festus and De Soto, Missouri. Peak, Peak Pro, Proxy, Plus and Pivot devices, plus replacement chambers, atomizers, 3D chambers, Proxy glass, travel packs and docks. 21+, in-store only.",
    intro:
      "We carry Puffco properly — not one device and a shrug, but the chambers, atomizers, glass attachments and travel kits that keep a Peak or a Proxy going for years. Parts are the half that usually gets skipped, and they are why this shelf is worth a drive.",
    brands: [
      { name: "Peak & Peak Pro", match: /peak/i, lines: "Devices, power docks, ball caps and travel packs" },
      { name: "Proxy", match: /proxy|augy|budsy|cupsy/i, lines: "Proxy devices, bowls, bubs, droplets, travel pipes and glass" },
      { name: "Plus & Pivot", match: /plus|pivot/i, lines: "Plus and Pivot devices with their chambers" },
      { name: "Chambers & atomizers", match: /chamber|atomizer|3d/i, lines: "3D chambers, XL chambers, Pro and Plus atomizers" },
      { name: "Glass & attachments", match: /glass|recycler|bowl|flourish|bloom|indiglow|opal/i, lines: "Pro glass, recyclers, flower bowls and colorways" },
    ],
  },
];

// ---------------------------------------------------------------------------
// REVIEW PROFILES — one per store.
//
// Supplied by the owner as yelp.to share links; resolved to their canonical
// /biz/ URLs and stripped of the share tracking (utm_source=ishare, share_id,
// uid) that rides along on a link shared from the Yelp app. Those params
// identify the account that shared it, and they do not belong in a page's
// structured data.
//
// Emitted into components/catalog.index.js, so the buttons on /locations, the
// per-store pages, and the schema sameAs on every page all read one value.
// An empty string renders nothing rather than a dead button.
// ---------------------------------------------------------------------------
export const REVIEWS = {
  festus: { yelp: "https://www.yelp.com/biz/greenhouse-vapes-festus" },
  desoto: { yelp: "https://www.yelp.com/biz/greenhouse-vapes-de-soto" },
};

// Catalog sections deliberately NOT published, and why. Kept here rather than
// deleted so the reasoning survives.
export const EXCLUDED_SECTIONS = {
  CBD:
    "Removed from the site at the owner's request, 2026-12-17, the same day as kratom.",
  Kratom:
    "Removed from the site at the owner's request, 2026-12-17. The whole register section goes, including the kava and shots filed under it. build/verify.mjs fails the build if the word reaches any shipped file.",
  "Delta-8":
    "data/catalog.md marks these unsellable from 2026-11-12. Unverified legal claim, and either way a page with a two-month shelf life is not worth building.",
  "THC-A":
    "Same 2026-11-12 note. Also the least reliable section in the file — three of its six entries are SMOK Novo devices.",
  Misc:
    "Energy drinks, bottled water and shop T-shirts. Nothing anyone searches for, and it dilutes the categories that matter.",
};

// ---------------------------------------------------------------------------
// SUPPRESSION — register entries that must not appear on a public page.
// Each rule carries its reason; --report prints what each one caught.
// ---------------------------------------------------------------------------
export const SUPPRESS = [
  {
    why: "Placeholder register entries — a bare category word or a numbered slot, meaningless to a customer",
    test: (n) =>
      /^(pipe|pipes|rig|rigs|spoon|sherlock|chillum|one hitter|glass bong|water pipe|tube bong|straight tube|battery|puffco|monster|chubby|candy king|fruit monster|jam monster|candy king salt|lyf salt|510|510 house|30ml salt|pipe ?\d+|pipe \d+|223\. hitters)$/i.test(
        n.trim(),
      ),
  },
  {
    why: "Licensed characters — knockoff glass we should not be advertising by name",
    test: (n) => /rick and morty|rick spoon|run rick|yoshi|weezing|star wars|mario|pokemon|nintendo/i.test(n),
  },
  {
    why: "Manufacturer flavor names that do not belong on a family shop's website",
    test: (n) => /fcuk|butt plug/i.test(n),
  },
  {
    // Quick Fix is synthetic urine and Narc-Alert is a drug test. Both are real
    // products the stores sell; neither is something to advertise on a page
    // aimed at local search. Flip this rule off if that call is wrong.
    why: "Sellable, but not things to put on the website",
    test: (n) => /^(quick fix|narc-alert|mask box|mask single|alchemy jar)$/i.test(n.trim()),
  },
];

// ---------------------------------------------------------------------------
// RECATEGORISE — entries filed under the wrong heading at the register.
// ---------------------------------------------------------------------------
export const RECATEGORISE = {
  "Nord 5": "Devices",
  "XROS 3 Mini": "Devices",
  "Zero S": "Devices",
  "Foger Battery": "Disposables",
  "Off Stamp SW Smart Battery (Blue)": "Disposables",
};

// ---------------------------------------------------------------------------
// BEST SELLERS — the twelve from data/catalog.md, minus anything suppressed.
// Units are a three-month trailing count and are deliberately NOT published as
// numbers; they only set the order.
// ---------------------------------------------------------------------------
export const BEST_SELLER_NOTES = {
  "Foger Switch Pro Pod": "The single best-selling item in both stores.",
  "Vaporesso XROS Pod": "Which is why we never let them run out.",
  "SMOK RPM Coil": "Kept in stock for devices we did not sell you.",
  "LYF 100mL": "The value pick on the juice wall.",
  "Lost Mary Nera BRI Pod": "Fullview 70K refills.",
  "Off Stamp Cube Pod": "Cube and Cube Crystal.",
};
