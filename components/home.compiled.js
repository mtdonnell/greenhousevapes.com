// Home page — "warm & local" redesign
const {
  useState: useStateHome
} = React;

/* ----------------------------- HERO ----------------------------- */
function Hero() {
  // vapor wisps
  const wisps = [{
    left: "-26px",
    vd: "4.2s",
    delay: "0s",
    drift: "-30px"
  }, {
    left: "-10px",
    vd: "5s",
    delay: "0.8s",
    drift: "20px"
  }, {
    left: "6px",
    vd: "3.8s",
    delay: "1.4s",
    drift: "-12px"
  }, {
    left: "20px",
    vd: "4.6s",
    delay: "0.4s",
    drift: "26px"
  }, {
    left: "34px",
    vd: "5.4s",
    delay: "2s",
    drift: "-8px"
  }, {
    left: "-2px",
    vd: "4s",
    delay: "2.6s",
    drift: "14px"
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "hero-wrap grain",
    style: {
      paddingTop: "clamp(56px, 12vw, 76px)",
      paddingBottom: "clamp(48px, 9vw, 64px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      position: "relative",
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-grid2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      marginBottom: 22
    }
  }, "Vape and smoke shop in Festus and De Soto, Missouri"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18.5,
      color: "var(--fg-2)",
      maxWidth: 500,
      marginBottom: 30,
      lineHeight: 1.55
    }
  }, "Two stocked storefronts run by people who actually live here. Every major brand, honest advice, a punch card that pays off, and we'll meet or beat any price in town."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      flexWrap: "wrap",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn btn-primary btn-lift",
    href: routeHref("locations")
  }, "Find your nearest shop"), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-ghost",
    href: "#finder"
  }, "Not sure what to get?")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 26,
      marginTop: 40,
      flexWrap: "wrap",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(HeroTrust, {
    n: "13 yrs",
    l: "locally owned"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1,
      height: 30,
      background: "var(--line)"
    }
  }), /*#__PURE__*/React.createElement(HeroTrust, {
    n: "2",
    l: "MO storefronts"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1,
      height: 30,
      background: "var(--line)"
    }
  }), /*#__PURE__*/React.createElement(HeroTrust, {
    n: String(new Set(window.__CATALOG__.order.flatMap(r => window.__CATALOG__.pages[r].brands.map(b => b.name))).size),
    l: "brands and lines"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "iguana-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "iguana-stage"
  }, /*#__PURE__*/React.createElement("div", {
    className: "iguana-disc"
  }), /*#__PURE__*/React.createElement("img", {
    className: "iguana-art",
    src: "/assets/brand/logo-hero.png",
    width: "720",
    height: "720",
    alt: "Greenhouse Vapes logo \u2014 vape shop in Festus and De Soto, Missouri",
    fetchPriority: "high"
  }))))));
}
function HeroTrust({
  n,
  l
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--serif)",
      fontSize: 30,
      fontWeight: 600,
      color: "var(--fg)",
      lineHeight: 1,
      letterSpacing: "-0.02em",
      fontVariationSettings: '"opsz" 144'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      marginTop: 5
    }
  }, l));
}

/* --------------------------- ASSURANCES ---------------------------
   Replaces a scrolling marquee. A ticker draws the eye, says four things
   badly, and reads as template furniture; a still, evenly-set row reads as
   a business stating facts. Stillness is the upscale cue here.
   Each item is a claim plus the detail that makes it credible.
------------------------------------------------------------------- */
function Assurances() {
  const items = [{
    label: "Price-match promise",
    detail: "Bring any local price. We meet or beat it."
  }, {
    label: "Thirteen years local",
    detail: "Serving Jefferson County since 2013."
  }, {
    label: "Two stocked shops",
    detail: "Festus and De Soto, open seven days."
  }, {
    label: "Staff who vape",
    detail: "Honest guidance, never an upsell."
  }];
  return /*#__PURE__*/React.createElement("section", {
    "aria-label": "Why shop with us",
    style: {
      borderTop: "1px solid var(--line-soft)",
      borderBottom: "1px solid var(--line-soft)",
      background: "var(--bg-2)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("ul", {
    className: "assurances"
  }, items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it.label
  }, /*#__PURE__*/React.createElement("span", {
    className: "as-label"
  }, it.label), /*#__PURE__*/React.createElement("span", {
    className: "as-detail"
  }, it.detail))))));
}

/* ----------------------------- FINDER SECTION ----------------------------- */
function FinderSection() {
  return /*#__PURE__*/React.createElement("section", {
    id: "finder",
    className: "grain",
    style: {
      background: "var(--warm-bg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      position: "relative",
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "0.85fr 1.15fr",
      gap: 48,
      alignItems: "center"
    },
    className: "finder-layout"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", {
    style: {
      marginBottom: 18
    }
  }, "Not sure what to get?"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--fg-2)",
      fontSize: 16.5,
      maxWidth: 380
    }
  }, "Three quick taps and we'll point you at the right category and a few brands to ask for. Then come in and we will sort out the rest at the counter.")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 1
  }, /*#__PURE__*/React.createElement(VapeFinder, null)))));
}

/* ----------------------------- EXPLORER (paper) ----------------------------- */
function ExplorerSection() {
  // Was a 23-card BrandExplorer grid. At phone width that grid collapses to a
  // single column of 150px cards - roughly 3,500px of scroll before you reach
  // anything else. The full catalogue now lives on /products; the homepage
  // shows the shape of it and gets out of the way.
  // Driven by window.__CATALOG__ (components/catalog.index.js), the same data the
  // department pages render from. Hand-writing it here is how this block came to
  // claim "~180 flavors" and "7 brands" long after both stopped being true.
  const catalog = window.__CATALOG__;
  const summary = catalog.order.map(r => {
    const p = catalog.pages[r];
    return {
      cat: p.nav,
      url: p.url,
      count: p.count + " items",
      brands: p.brands.slice(0, 5).map(b => b.name).join(" · ")
    };
  });
  return /*#__PURE__*/React.createElement("section", {
    className: "paper grain"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      position: "relative",
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", null, "What we carry")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 1,
    as: "p"
  }, catalog.total.toLocaleString(), " items across both shops, restocked weekly. Searching \"Geek Bar Festus\" or \"Vaporesso De Soto\"? You're in the right place.")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 1
  }, /*#__PURE__*/React.createElement("ul", {
    className: "shelf-summary"
  }, summary.map(s => /*#__PURE__*/React.createElement("li", {
    key: s.cat
  }, /*#__PURE__*/React.createElement("a", {
    className: "ss-link",
    href: s.url
  }, /*#__PURE__*/React.createElement("div", {
    className: "ss-cat"
  }, s.cat), /*#__PURE__*/React.createElement("div", {
    className: "ss-count"
  }, s.count), /*#__PURE__*/React.createElement("div", {
    className: "ss-brands"
  }, s.brands))))), /*#__PURE__*/React.createElement("div", {
    className: "shelf-cta"
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn btn-primary",
    href: routeHref("products")
  }, "See the full lineup")))));
}

/* ----------------------------- PROMISE + NOTES ----------------------------- */
function PromiseSection() {
  const promises = [{
    k: "Meet or beat any price",
    b: "Show us a competitor's price on the same product. We match it or go lower — no fine print."
  }, {
    k: "Staff that actually vapes",
    b: "No scripts. Real recommendations from people who use what they sell."
  }, {
    k: "Always stocked",
    b: "Two full stores. If we don't have it, we'll order it."
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "grain",
    style: {
      background: "var(--warm-bg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      position: "relative",
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", null, "Why people shop here"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: 18,
      marginBottom: 36
    }
  }, promises.map((p, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: p.k,
    delay: i + 1
  }, /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 30,
      height: "100%"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 20,
      marginBottom: 12
    }
  }, p.k), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--fg-2)",
      fontSize: 14.5
    }
  }, p.b))))), /*#__PURE__*/React.createElement(ReviewLinks, null)));
}

/* ----------------------------- LOCATIONS ----------------------------- */
function LocationsPreview() {
  const locs = [{
    name: "Festus",
    page: "festus",
    addr: "38 E Main St, Festus, MO",
    mapQ: "Greenhouse Vapes, 38 E Main St, Festus, MO 63028",
    hours: "Sun–Thu · 10a–8p",
    hours2: "Fri–Sat · 10a–9p"
  }, {
    name: "De Soto",
    page: "desoto",
    addr: "418 S Main St, De Soto, MO",
    mapQ: "Greenhouse Vapes, 418 S Main St, De Soto, MO 63020",
    hours: "Sun–Thu · 10a–8p",
    hours2: "Fri–Sat · 10a–9p"
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "paper grain"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      position: "relative",
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", null, "Festus and De Soto")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 1,
    as: "p"
  }, "Both stores carry the full lineup, seven days a week \u2014 an easy stop whether you're coming from Festus, De Soto, Crystal City, Hillsboro, Pevely, or Arnold.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 20
    },
    className: "locs-grid"
  }, locs.map((l, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: l.name,
    delay: i + 1
  }, /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden",
      background: "var(--warm-bg-2)",
      height: "100%"
    }
  }, /*#__PURE__*/React.createElement(StoreMap, {
    query: l.mapQ,
    label: l.name + ", MO",
    height: 200
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 10,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      color: "var(--fg)"
    }
  }, l.name, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--fg-3)",
      fontSize: 18
    }
  }, "\xB7 MO")), /*#__PURE__*/React.createElement(StoreStatusTag, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16,
      paddingTop: 18,
      borderTop: "1px solid var(--line-soft)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      marginBottom: 6
    }
  }, "Address"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: "var(--fg-2)"
    }
  }, l.addr)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      marginBottom: 6
    }
  }, "Hours"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: "var(--fg-2)"
    }
  }, l.hours), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: "var(--fg-3)"
    }
  }, l.hours2))), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-ghost btn-lift",
    style: {
      marginTop: 22
    },
    href: routeHref(l.page)
  }, "Hours & directions"))))))));
}

/* ----------------------------- REWARDS PUNCH CARD ----------------------------- */
function RewardsTeaser() {
  const [filled, setFilled] = useStateHome(3);
  return /*#__PURE__*/React.createElement("section", {
    className: "grain",
    style: {
      background: "var(--warm-bg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      position: "relative",
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--leaf-deep)",
      borderRadius: "var(--radius-lg)",
      padding: "clamp(36px, 5vw, 72px)",
      position: "relative",
      overflow: "hidden",
      border: "1px solid color-mix(in oklch, var(--leaf-vivid) 40%, transparent)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "repeating-linear-gradient(60deg, color-mix(in oklch, var(--leaf-vivid) 16%, transparent) 0 1px, transparent 1px 34px)",
      opacity: 0.5
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "grid",
      gridTemplateColumns: "1.1fr 0.9fr",
      gap: 44,
      alignItems: "center"
    },
    className: "rewards-layout"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: "oklch(0.98 0.02 130)",
      marginBottom: 16
    }
  }, "Six visits. One reward. No app."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "color-mix(in oklch, white 82%, transparent)",
      fontSize: 17,
      marginBottom: 28,
      maxWidth: 460
    }
  }, "Grab a punch card at the counter. Earn a stamp each visit \u2014 your sixth comes with a discount. Stamps count at both shops."), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-lift",
    style: {
      background: "oklch(0.98 0.02 130)",
      color: "var(--leaf-deep)"
    },
    href: routeHref("rewards")
  }, "How rewards work")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 1
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "oklch(0.99 0.01 120 / 0.12)",
      border: "1px dashed oklch(0.98 0.04 130 / 0.5)",
      borderRadius: "var(--radius)",
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      color: "oklch(0.96 0.04 130)",
      marginBottom: 14
    }
  }, "Tap a stamp to try it"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(6, 1fr)",
      gap: 10
    }
  }, [0, 1, 2, 3, 4, 5].map(i => {
    const on = i < filled,
      reward = i === 5;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      onClick: () => setFilled(i === filled ? i : i + 1),
      style: {
        aspectRatio: "1",
        borderRadius: "50%",
        border: reward ? "2px solid oklch(0.98 0.04 130)" : "1.5px solid oklch(0.98 0.04 130 / 0.5)",
        background: on ? reward ? "oklch(0.98 0.04 130)" : "oklch(0.98 0.04 130 / 0.85)" : "transparent",
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
        transition: "all 0.2s",
        color: "var(--leaf-deep)",
        fontWeight: 700
      },
      "aria-label": "Stamp " + (i + 1)
    }, on ? reward ? "★" : "✓" : /*#__PURE__*/React.createElement("span", {
      style: {
        color: "oklch(0.98 0.04 130 / 0.5)",
        fontSize: 11
      }
    }, i + 1));
  })), /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      color: "oklch(0.96 0.04 130 / 0.8)",
      marginTop: 16,
      textAlign: "center",
      fontSize: 10
    }
  }, "Five stamps, then a discount on the sixth visit")))))));
}

/* --------------------------- HOT SELLERS ---------------------------
   Merchandising, not reference. The department pages answer "do you carry
   X"; this answers "what should I get", which is the question someone
   landing on the home page actually has.

   It renders ONLY the best sellers that have a real photo on disk, and not
   at all below MIN_CARDS. A grid is less forgiving than a list: two photos
   beside four empty boxes reads as broken, where two photos and nothing
   else reads as deliberate. So the section appears on its own as photos
   are added, and until then the home page is exactly as it was.

   Add photos in images/products/ - see HOW-TO-ADD-PHOTOS.md there.
------------------------------------------------------------------- */
const MIN_CARDS = 3;
const MAX_CARDS = 6;
function HotSellers() {
  const catalog = window.__CATALOG__;
  const cards = (catalog.bestSellers || []).filter(b => b.image).slice(0, MAX_CARDS);
  if (cards.length < MIN_CARDS) return null;
  return /*#__PURE__*/React.createElement("section", {
    className: "paper grain"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      position: "relative",
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", null, "Best sellers")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 1,
    as: "p"
  }, "Ranked by what people actually bought over the last three months \u2014 not by what we were paid to feature. In stock at both shops.")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 1
  }, /*#__PURE__*/React.createElement("ul", {
    className: "hot-grid"
  }, cards.map(b => /*#__PURE__*/React.createElement("li", {
    key: b.name
  }, /*#__PURE__*/React.createElement("a", {
    className: "hot-card",
    href: catalog.pages[b.page].url
  }, /*#__PURE__*/React.createElement("span", {
    className: "hot-shot"
  }, /*#__PURE__*/React.createElement("img", {
    src: b.image,
    alt: b.name,
    loading: "lazy",
    decoding: "async"
  })), /*#__PURE__*/React.createElement("span", {
    className: "hot-body"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hot-name"
  }, b.name), b.note && /*#__PURE__*/React.createElement("span", {
    className: "hot-note"
  }, b.note), /*#__PURE__*/React.createElement("span", {
    className: "hot-dept mono"
  }, b.label)))))), /*#__PURE__*/React.createElement("div", {
    className: "shelf-cta"
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn btn-primary",
    href: routeHref("products")
  }, "See the full lineup")))));
}

/* Real review profiles, not quotes. The three "testimonials" that used to sit
   here were written for the page ("composed from the kind of feedback we hear
   at the counter") and attributed to customers who do not exist. */
function ReviewLinks() {
  const r = window.__CATALOG__ && window.__CATALOG__.reviews || {};
  const links = [["Festus on Google", "https://maps.google.com/?cid=7741601878876322475"], ["De Soto on Google", "https://maps.google.com/?cid=11029700138430397119"], ["Festus on Yelp", (r.festus || {}).yelp], ["De Soto on Yelp", (r.desoto || {}).yelp]].filter(l => l[1]);
  return /*#__PURE__*/React.createElement("div", {
    className: "review-links"
  }, /*#__PURE__*/React.createElement("h3", null, "Read what customers say"), /*#__PURE__*/React.createElement("p", null, "We would rather you read real reviews than take our word for it."), /*#__PURE__*/React.createElement("div", {
    className: "review-row"
  }, links.map(([label, url]) => /*#__PURE__*/React.createElement("a", {
    key: label,
    className: "btn btn-ghost",
    href: url,
    target: "_blank",
    rel: "noopener"
  }, label))));
}
function Home() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(Assurances, null), /*#__PURE__*/React.createElement(HotSellers, null), /*#__PURE__*/React.createElement(FinderSection, null), /*#__PURE__*/React.createElement(ExplorerSection, null), /*#__PURE__*/React.createElement(PromiseSection, null), /*#__PURE__*/React.createElement(LocationsPreview, null), /*#__PURE__*/React.createElement(RewardsTeaser, null));
}
Object.assign(window, {
  Home
});
