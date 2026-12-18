// About, Locations, Rewards, FAQ, Contact

function About() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    style: {
      paddingBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 860
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      marginBottom: 28
    }
  }, "About Greenhouse Vapes"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 19,
      color: "var(--fg-2)",
      lineHeight: 1.6,
      maxWidth: 720
    }
  }, "Greenhouse Vapes opened in 2013 in Hillsboro with a simple idea: build a vape shop that treated people like neighbors, stocked the good stuff, and didn't try to upsell you on things you didn't need. Thirteen years later, we're still running on that idea \u2014 now in De Soto and Festus.")))), /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 720,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 48
    }
  }, /*#__PURE__*/React.createElement(AboutChapter, {
    year: "2013",
    title: "Opened in Hillsboro.",
    body: "We started with one small storefront, a tight selection, and the belief that a friendly shop beats a flashy one. Word got around Jefferson County fast \u2014 turns out people really do appreciate being treated well."
  }), /*#__PURE__*/React.createElement(AboutChapter, {
    year: "Next",
    title: "Expanded to De Soto.",
    body: "Customers kept asking for a shop closer to Main Street De Soto \u2014 same prices, same staff energy, same lineup. So we built it, and it\u2019s been our anchor ever since."
  }), /*#__PURE__*/React.createElement(AboutChapter, {
    year: "Now",
    title: "Festus joined the family.",
    body: "Our newest storefront. Same full lineup, same meet-or-beat pricing, same people who actually know the products. Hillsboro has since closed \u2014 these are the two shops today."
  }), /*#__PURE__*/React.createElement(AboutChapter, {
    year: "Always",
    title: "Meet-or-beat pricing.",
    body: "Bring in a competitor's price on any product we carry. We'll match it or beat it \u2014 no forms, no haggling. That's the deal."
  }))))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--line-soft)",
      paddingTop: 64,
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: 40
    }
  }, /*#__PURE__*/React.createElement(Stat2, {
    n: "13",
    label: "Years serving Jefferson County"
  }), /*#__PURE__*/React.createElement(Stat2, {
    n: "2",
    label: "Storefronts \xB7 Festus + De Soto"
  }), /*#__PURE__*/React.createElement(Stat2, {
    n: String(new Set(catalogIndex().order.flatMap(r => catalogIndex().pages[r].brands.map(b => b.name))).size),
    label: "Brands carried across every category"
  }), /*#__PURE__*/React.createElement(Stat2, {
    n: catalogIndex().total.toLocaleString(),
    label: "Products across both shops"
  })))));
}
function AboutChapter({
  year,
  title,
  body
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "100px 1fr",
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      color: "var(--leaf)",
      paddingTop: 6
    }
  }, year), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginBottom: 10
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--fg-2)",
      fontSize: 16
    }
  }, body)));
}
function Stat2({
  n,
  label
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--serif)",
      fontSize: 72,
      fontWeight: 400,
      color: "var(--leaf)",
      lineHeight: 1,
      letterSpacing: "-0.04em",
      fontVariationSettings: '"opsz" 144, "SOFT" 30'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      marginTop: 14,
      maxWidth: 180
    }
  }, label));
}

// -------------------- LOCATIONS --------------------

/* ----------------------------- REVIEW LINKS -----------------------------
   The Yelp URLs live in build/catalog-curation.mjs and arrive here through
   window.__CATALOG__.reviews, so the buttons below and the sameAs entries in
   every page's Store schema cannot disagree.

   A store with no URL renders nothing rather than a dead button, which is what
   /locations and both store pages showed while the links were still unknown.
------------------------------------------------------------------------- */
function YelpLink({
  store,
  className = "btn btn-ghost"
}) {
  const reviews = window.__CATALOG__ && window.__CATALOG__.reviews || {};
  const url = (reviews[store] || {}).yelp;
  if (!url) return null;
  return /*#__PURE__*/React.createElement("a", {
    className: className,
    href: url,
    target: "_blank",
    rel: "noopener"
  }, "Reviews on Yelp");
}
function Locations() {
  const locs = [{
    city: "Festus",
    page: "festus",
    addr: "38 E Main St, Festus, MO 63028",
    mapQ: "Greenhouse Vapes, 38 E Main St, Festus, MO 63028",
    phone: "(636) 638-2111",
    hours: [["Sunday", "10:00a – 8:00p"], ["Monday", "10:00a – 8:00p"], ["Tuesday", "10:00a – 8:00p"], ["Wednesday", "10:00a – 8:00p"], ["Thursday", "10:00a – 8:00p"], ["Friday", "10:00a – 9:00p"], ["Saturday", "10:00a – 9:00p"]],
    seo: "Festus vape shop · Jefferson County, MO"
  }, {
    city: "De Soto",
    page: "desoto",
    addr: "418 S Main St, De Soto, MO 63020",
    mapQ: "Greenhouse Vapes, 418 S Main St, De Soto, MO 63020",
    phone: "(636) 638-2111",
    hours: [["Sunday", "10:00a – 8:00p"], ["Monday", "10:00a – 8:00p"], ["Tuesday", "10:00a – 8:00p"], ["Wednesday", "10:00a – 8:00p"], ["Thursday", "10:00a – 8:00p"], ["Friday", "10:00a – 9:00p"], ["Saturday", "10:00a – 9:00p"]],
    seo: "De Soto vape shop · Jefferson County, MO"
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    style: {
      paddingBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 860
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      marginBottom: 28
    }
  }, "Greenhouse Vapes locations and hours"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: "var(--fg-2)",
      maxWidth: 620
    }
  }, "Both stores are fully stocked and staffed. Whether you're in Festus, De Soto, Hillsboro, Crystal City, or anywhere in Jefferson County \u2014 one of our shops is a short drive.")))), /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: 40
    }
  }, locs.map(l => /*#__PURE__*/React.createElement(LocationCard, {
    key: l.city,
    loc: l
  }))))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: "48px 40px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginBottom: 18,
      maxWidth: 720,
      margin: "0 auto 18px"
    }
  }, "Driving from Hillsboro, Crystal City, Herculaneum, Arnold, Imperial, or Pevely?"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--fg-2)",
      maxWidth: 560,
      margin: "0 auto"
    }
  }, "We're the closest locally-owned vape shop to most of Jefferson County \u2014 usually a 10\u201320 minute drive. Give us a call before you head out and we'll confirm stock.")))));
}
function LocationCard({
  loc
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.1fr 1fr"
    },
    className: "loc-card-grid"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "44px 44px",
      borderRight: "1px solid var(--line-soft)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 14,
      marginBottom: 12,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 48
    }
  }, loc.city), /*#__PURE__*/React.createElement(StoreStatusTag, null)), /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      color: "var(--fg-3)",
      marginBottom: 28
    }
  }, loc.seo), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 24,
      paddingTop: 24,
      borderTop: "1px solid var(--line-soft)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      marginBottom: 6
    }
  }, "Address"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15
    }
  }, loc.addr)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      marginBottom: 6
    }
  }, "Phone"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15
    }
  }, loc.phone))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 28,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn btn-primary",
    href: "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(loc.mapQ),
    target: "_blank",
    rel: "noopener"
  }, "Get directions"), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-ghost",
    href: "tel:" + loc.phone
  }, "Call store"), /*#__PURE__*/React.createElement(YelpLink, {
    store: loc.page
  }), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-ghost",
    href: routeHref(loc.page)
  }, "Store details & hours"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "32px 40px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      marginBottom: 18
    }
  }, "Hours"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, loc.hours.map(([d, h]) => /*#__PURE__*/React.createElement("div", {
    key: d,
    style: {
      display: "flex",
      justifyContent: "space-between",
      padding: "10px 0",
      borderBottom: "1px solid var(--line-soft)",
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--fg-2)"
    }
  }, d), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      color: "var(--fg)",
      fontSize: 13
    }
  }, h))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 40
    }
  }, /*#__PURE__*/React.createElement(StoreMap, {
    query: loc.mapQ,
    label: loc.city + ", MO",
    height: 220,
    rounded: true
  })))));
}

// -------------------- REWARDS --------------------

function Rewards() {
  const steps = [{
    n: "01",
    title: "Pick up a card.",
    body: "Ask the cashier for a Greenhouse punch card on your next visit. Free, no sign-up form, no app to download."
  }, {
    n: "02",
    title: "Get a stamp each visit.",
    body: "One stamp per qualifying purchase at either location. Keep the card in your wallet and bring it with you."
  }, {
    n: "03",
    title: "Sixth visit = discount.",
    body: "Fill up five stamps, and your sixth visit earns you a discount at the register. Then we start a fresh card."
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    style: {
      paddingBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 860
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      marginBottom: 28
    }
  }, "Punch card rewards"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: "var(--fg-2)",
      maxWidth: 620
    }
  }, "Our punch card rewards you for doing what you were going to do anyway \u2014 stop by Greenhouse. Five stamps on the card, and your sixth visit comes with a discount at the register."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn btn-primary",
    href: routeHref("locations")
  }, "Pick up a card at either store"))))), /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 20,
      paddingBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement(PunchCardVisual, null))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, "How it works")), /*#__PURE__*/React.createElement("p", null, "No app to download, no phone number to give out, no email list to dodge. Just a card, a stamp, and a reward.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: 24
    }
  }, steps.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.n,
    className: "card",
    style: {
      padding: 36
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      color: "var(--leaf)",
      marginBottom: 24
    }
  }, s.n), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 24,
      marginBottom: 12
    }
  }, s.title), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--fg-2)",
      fontSize: 15
    }
  }, s.body)))))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: "48px 40px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: 32
    }
  }, /*#__PURE__*/React.createElement(RewardFact, {
    n: "5",
    l: "Stamps to fill a card"
  }), /*#__PURE__*/React.createElement(RewardFact, {
    n: "6th",
    l: "Visit earns the discount"
  }), /*#__PURE__*/React.createElement(RewardFact, {
    n: "2",
    l: "Locations \xB7 stamps count at both"
  }), /*#__PURE__*/React.createElement(RewardFact, {
    n: "$0",
    l: "Cost to join"
  }))))));
}
function PunchCardVisual() {
  const [filled, setFilled] = React.useState(3);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.3fr 1fr",
      gap: 48,
      alignItems: "center"
    },
    className: "rewards-visual-grid"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "linear-gradient(135deg, var(--bg-3), var(--bg-2))",
      border: "1.5px dashed color-mix(in oklch, var(--leaf) 45%, transparent)",
      borderRadius: "var(--radius-lg)",
      padding: "40px 44px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: 28,
      flexWrap: "wrap",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "logomark-text",
    style: {
      fontSize: 22
    }
  }, "Greenhouse", /*#__PURE__*/React.createElement("span", null, ".")), /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      marginTop: 4,
      color: "var(--fg-3)"
    }
  }, "Loyalty card \xB7 festus + de soto"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(6, 1fr)",
      gap: 14
    }
  }, [0, 1, 2, 3, 4, 5].map(i => {
    const isFilled = i < filled;
    const isReward = i === 5;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      onClick: () => setFilled(i === filled ? i : i + 1),
      style: {
        aspectRatio: "1",
        borderRadius: "50%",
        border: isReward ? "2px solid var(--leaf)" : "1.5px solid var(--line)",
        background: isFilled ? isReward ? "var(--leaf)" : "color-mix(in oklch, var(--leaf) 85%, transparent)" : "transparent",
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
        transition: "all 0.2s",
        position: "relative"
      },
      "aria-label": "Stamp " + (i + 1)
    }, isFilled ? isReward ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 22,
        color: "var(--bg)"
      }
    }, "\u2605") : /*#__PURE__*/React.createElement("svg", {
      width: "55%",
      height: "55%",
      viewBox: "0 0 24 24",
      fill: "none"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M12 2 C7 6, 4 12, 12 22 C20 12, 17 6, 12 2 Z",
      fill: "var(--bg)"
    })) : /*#__PURE__*/React.createElement("span", {
      className: "mono",
      style: {
        fontSize: 10,
        color: "var(--fg-3)"
      }
    }, i + 1), isReward && !isFilled && /*#__PURE__*/React.createElement("div", {
      className: "mono",
      style: {
        position: "absolute",
        top: "-22px",
        left: "50%",
        transform: "translateX(-50%)",
        color: "var(--leaf)",
        fontSize: 9,
        whiteSpace: "nowrap"
      }
    }, "Reward"));
  })), /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      marginTop: 22,
      color: "var(--fg-3)",
      textAlign: "center"
    }
  }, "Tap a stamp to preview")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginBottom: 16,
      fontSize: 26
    }
  }, "Five stamps, then the sixth visit is on us."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--fg-2)",
      fontSize: 15.5
    }
  }, "That's the whole program. One stamp per visit, five visits to fill the card, discount on the sixth. Stamps earned at either store count toward the same card.")));
}
function RewardFact({
  n,
  l
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--serif)",
      fontSize: 48,
      color: "var(--leaf)",
      lineHeight: 1,
      letterSpacing: "-0.03em",
      fontVariationSettings: '"opsz" 144'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      marginTop: 10
    }
  }, l));
}

// -------------------- FAQ --------------------

function FAQ() {
  const [open, setOpen] = React.useState(0);
  const faqs = [{
    q: "What's the legal age to buy vape products in Missouri?",
    a: "You must be 21 or older to purchase any nicotine-containing vape product in Missouri. We card everyone under 35 without exception — bring a valid government-issued ID."
  }, {
    q: "Do you really price-match other vape shops?",
    a: "Yes. If another Jefferson County vape shop (or an online retailer) is selling an identical product for less, show us — in person, on your phone, anything — and we'll match or beat that price. No paperwork, no delays."
  }, {
    q: "What brands of disposables do you stock?",
    a: "Our regular rotation includes Foger Switch Pro, Geek Bar (Pulse 2 25K, Pulse X2 50K and MATE 60K), Lost Mary (Nera 70K and MT35K Turbo), Off Stamp X-Cube, and iJoy. Individual flavor availability changes weekly as new drops land. Call either store and we'll tell you exactly what's on the shelf right now."
  }, {
    q: "Do you carry coils and pods for devices I bought elsewhere?",
    a: "Almost always. We keep coils and pods for every device we sell plus most popular devices we don't — Vaporesso, GeekVape, SMOK, OXVA, VooPoo, FreeMax, and more. If we don't have your coil in stock, we'll order it."
  }, {
    q: "How does the Greenhouse rewards program work?",
    a: "We run an old-school punch card. Ask the cashier for one on your next visit — no app, no sign-up. Each qualifying purchase earns a stamp. Fill five stamps, and your sixth visit comes with a discount at the register. Stamps count at both our Festus and De Soto locations."
  }, {
    q: "Which Greenhouse location is closer to me?",
    a: "If you're coming from Crystal City, Herculaneum, Pevely, or Arnold, Festus is likely closer. From Hillsboro, Cedar Hill, or points south, De Soto is usually the easier drive. Both carry the full lineup."
  }, {
    q: "Do you sell online or ship products?",
    a: "Not currently. We're an in-store-only shop, which lets us keep prices lower and give you actual face-to-face recommendations. Both stores are open seven days a week."
  }, {
    q: "Can I trade in my old device?",
    a: "We don't do formal trade-ins, but staff will happily give you honest advice on whether your current device is worth keeping or if an upgrade makes sense. No pressure either way."
  }, {
    q: "Are you hiring?",
    a: "Occasionally. We hire people who already vape and love talking about it. If that's you, swing by either store and introduce yourself."
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    style: {
      paddingBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 820
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      marginBottom: 28
    }
  }, "Frequently asked questions"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: "var(--fg-2)",
      maxWidth: 620
    }
  }, "Pulled from the real conversations happening at our counter. If yours isn't here, give us a call or stop in \u2014 we love answering questions.")))), /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 860,
      margin: "0 auto"
    }
  }, faqs.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      borderTop: i === 0 ? "1px solid var(--line-soft)" : undefined,
      borderBottom: "1px solid var(--line-soft)"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(open === i ? -1 : i),
    style: {
      width: "100%",
      textAlign: "left",
      padding: "28px 0",
      display: "flex",
      justifyContent: "space-between",
      gap: 24,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--serif)",
      fontSize: 22,
      fontWeight: 500,
      letterSpacing: "-0.02em",
      color: "var(--fg)",
      fontVariationSettings: '"opsz" 72'
    }
  }, f.q)), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: "50%",
      border: "1px solid var(--line)",
      display: "grid",
      placeItems: "center",
      flexShrink: 0,
      color: "var(--leaf)",
      transform: open === i ? "rotate(45deg)" : "rotate(0)",
      transition: "transform 0.3s ease"
    }
  }, "+")), /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: open === i ? 400 : 0,
      overflow: "hidden",
      transition: "max-height 0.4s ease, padding 0.3s ease",
      paddingBottom: open === i ? 32 : 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 640,
      color: "var(--fg-2)",
      fontSize: 16.5,
      lineHeight: 1.65
    }
  }, f.a))))))));
}

// -------------------- CONTACT --------------------

function Contact() {
  const [sent, setSent] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState("");
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    style: {
      paddingBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 860
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      marginBottom: 28
    }
  }, "Contact Greenhouse Vapes"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: "var(--fg-2)",
      maxWidth: 620
    }
  }, "The fastest way to reach us is to call either store directly. We'll also respond to messages here \u2014 usually within a business day.")))), /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.1fr",
      gap: 40,
      alignItems: "start"
    },
    className: "contact-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 40
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginBottom: 24
    }
  }, "Reach the shop"), /*#__PURE__*/React.createElement(ContactRow, {
    label: "Festus store",
    value: "(636) 638-2111",
    href: "tel:6366382111"
  }), /*#__PURE__*/React.createElement(ContactRow, {
    label: "De Soto store",
    value: "(636) 638-2111",
    href: "tel:6366382111"
  }), /*#__PURE__*/React.createElement(ContactRow, {
    label: "Email",
    value: "support@greenhousevapes.com",
    href: "mailto:support@greenhousevapes.com"
  }), /*#__PURE__*/React.createElement(ContactRow, {
    label: "Instagram",
    value: "@thegreenhousevapes",
    href: "https://www.instagram.com/thegreenhousevapes/"
  }), /*#__PURE__*/React.createElement(ContactRow, {
    label: "Facebook",
    value: "Greenhouse Vapes",
    href: "https://www.facebook.com/greenhousevapes",
    last: true
  })), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 40
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "40px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 56,
      borderRadius: "50%",
      background: "color-mix(in oklch, var(--leaf) 20%, transparent)",
      display: "grid",
      placeItems: "center",
      margin: "0 auto 20px"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12 L10 17 L19 7",
    stroke: "var(--leaf)",
    strokeWidth: "2.5",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), /*#__PURE__*/React.createElement("h3", {
    style: {
      marginBottom: 10
    }
  }, "Message sent."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--fg-2)"
    }
  }, "We'll get back to you within one business day.")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: async e => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      setError("");
      setSending(true);
      try {
        const r = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: fd.get("name") || "",
            contact: fd.get("contact") || "",
            store: fd.get("store") || "",
            message: fd.get("message") || "",
            company: fd.get("company") || ""
          })
        });
        if (!r.ok) throw new Error(String(r.status));
        setSent(true);
      } catch (err) {
        setError("That didn't go through. Please call the shop at (636) 638-2111, or email support@greenhousevapes.com.");
      } finally {
        setSending(false);
      }
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginBottom: 24
    }
  }, "Send us a note"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    name: "company",
    tabIndex: -1,
    autoComplete: "off",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      left: "-9999px",
      width: 1,
      height: 1,
      opacity: 0
    }
  }), error && /*#__PURE__*/React.createElement("p", {
    role: "alert",
    style: {
      color: "var(--danger)",
      fontSize: 14,
      marginBottom: 16
    }
  }, error), /*#__PURE__*/React.createElement(Field, {
    label: "Your name",
    name: "name",
    required: true,
    placeholder: "Jane Smith"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Email or phone",
    name: "contact",
    required: true,
    placeholder: "jane@example.com"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Which store?",
    name: "store",
    select: true,
    options: ["Either / doesn't matter", "Festus", "De Soto"]
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Message",
    name: "message",
    required: true,
    textarea: true,
    placeholder: "What's up?"
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "btn btn-primary",
    disabled: sending,
    style: {
      width: "100%",
      justifyContent: "center",
      marginTop: 8,
      opacity: sending ? 0.6 : 1
    }
  }, sending ? "Sending…" : "Send message")))))));
}
function ContactRow({
  label,
  value,
  href,
  last
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 0",
      borderBottom: last ? "none" : "1px solid var(--line-soft)",
      transition: "color 0.15s"
    },
    onMouseEnter: e => {
      e.currentTarget.querySelector(".v").style.color = "var(--leaf)";
    },
    onMouseLeave: e => {
      e.currentTarget.querySelector(".v").style.color = "var(--fg)";
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "v",
    style: {
      fontFamily: "var(--serif)",
      fontSize: 20,
      fontVariationSettings: '"opsz" 72',
      transition: "color 0.15s"
    }
  }, value));
}
function Field({
  label,
  name,
  placeholder,
  textarea,
  select,
  options,
  required
}) {
  const baseStyle = {
    width: "100%",
    background: "var(--bg)",
    border: "1px solid var(--line-soft)",
    borderRadius: "var(--radius-sm)",
    color: "var(--fg)",
    padding: "12px 14px",
    fontSize: 14.5,
    fontFamily: "var(--sans)",
    transition: "border-color 0.15s",
    outline: "none"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      display: "block",
      fontSize: 13,
      color: "var(--fg-2)",
      marginBottom: 8
    }
  }, label), textarea ? /*#__PURE__*/React.createElement("textarea", {
    rows: 4,
    name: name,
    required: required,
    placeholder: placeholder,
    style: baseStyle,
    onFocus: e => e.currentTarget.style.borderColor = "var(--leaf)",
    onBlur: e => e.currentTarget.style.borderColor = "var(--line-soft)"
  }) : select ? /*#__PURE__*/React.createElement("select", {
    name: name,
    style: baseStyle,
    onFocus: e => e.currentTarget.style.borderColor = "var(--leaf)",
    onBlur: e => e.currentTarget.style.borderColor = "var(--line-soft)"
  }, options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o
  }, o))) : /*#__PURE__*/React.createElement("input", {
    type: "text",
    name: name,
    required: required,
    placeholder: placeholder,
    style: baseStyle,
    onFocus: e => e.currentTarget.style.borderColor = "var(--leaf)",
    onBlur: e => e.currentTarget.style.borderColor = "var(--line-soft)"
  }));
}
Object.assign(window, {
  About,
  Locations,
  Rewards,
  FAQ,
  Contact
});

/* ----------------------------- PRODUCTS -----------------------------
   /products is a hub; the six pages under it are where the depth lives.

   None of the product names below are typed by hand. They come from
   data/catalog.md (the register export) through build/catalog-curation.mjs
   (what is publishable) into components/catalog.*.js, which set
   window.__CATALOG__ and window.__CATALOG_ITEMS__.

   Two consequences worth knowing before editing this file:

   1. To change what a page says about a brand, edit build/catalog-curation.mjs
      and re-run `node build/catalog.mjs` - not this file. Brand counts are
      derived, so a page can never advertise a brand the shelf no longer has.

   2. catalog.index.js must load BEFORE pages.compiled.js, in the browser and
      in the prerender vm. These throw rather than render empty, so a missed
      script tag fails the build instead of silently shipping a blank page.
--------------------------------------------------------------------- */

function catalogIndex() {
  const c = typeof window !== "undefined" && window.__CATALOG__;
  if (!c || !c.pages) {
    throw new Error("catalog.index.js did not load before pages.compiled.js");
  }
  return c;
}
function catalogPageData(route) {
  const page = catalogIndex().pages[route];
  if (!page) throw new Error(`no catalog page "${route}" - is it in build/catalog-curation.mjs?`);
  return page;
}

// The item list is split one file per page so the e-liquid wall does not ride
// along on every other page. If the wrong file loaded, show the page without
// the full list rather than blowing up: the brand blocks above it are the part
// that carries the page.
function catalogItems(route) {
  const d = typeof window !== "undefined" && window.__CATALOG_ITEMS__;
  return d && d.route === route && Array.isArray(d.items) ? d.items : [];
}

/* A client-side filter over an already-rendered list. No fetch, so no
   connect-src in the CSP, and with JS off (or before hydration) every name is
   still in the HTML for crawlers. */
function ProductList({
  items,
  noun
}) {
  const [q, setQ] = React.useState("");
  const needle = q.trim().toLowerCase();
  const shown = needle ? items.filter(n => n.toLowerCase().includes(needle)) : items;
  return /*#__PURE__*/React.createElement("div", {
    className: "plist-wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "plist-head"
  }, /*#__PURE__*/React.createElement("label", {
    className: "plist-search"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sr-only"
  }, "Search ", noun), /*#__PURE__*/React.createElement("input", {
    type: "search",
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: `Search ${items.length} ${noun} — flavor, brand, size…`,
    autoComplete: "off"
  })), /*#__PURE__*/React.createElement("div", {
    className: "plist-count mono"
  }, needle ? `${shown.length} of ${items.length}` : `${items.length} ${noun}`)), shown.length === 0 ? /*#__PURE__*/React.createElement("p", {
    className: "plist-empty"
  }, "Nothing matches \u201C", q, "\u201D. We special-order most things at no extra cost \u2014", " ", /*#__PURE__*/React.createElement("a", {
    href: "tel:6366382111"
  }, "call (636) 638-2111"), " and ask.") : /*#__PURE__*/React.createElement("ul", {
    className: "plist"
  }, shown.map(n => /*#__PURE__*/React.createElement("li", {
    key: n
  }, n))));
}
function CatalogCrossLinks({
  current
}) {
  const idx = catalogIndex();
  const others = idx.order.filter(r => r !== current);
  return /*#__PURE__*/React.createElement("div", {
    className: "xlinks"
  }, /*#__PURE__*/React.createElement("h2", null, "More of what we carry"), /*#__PURE__*/React.createElement("div", {
    className: "xlink-row"
  }, others.map(r => {
    const p = idx.pages[r];
    return /*#__PURE__*/React.createElement("a", {
      key: r,
      className: "xlink",
      href: p.url
    }, /*#__PURE__*/React.createElement("span", {
      className: "xlink-name"
    }, p.nav), /*#__PURE__*/React.createElement("span", {
      className: "xlink-count mono"
    }, p.count, " items"));
  })));
}
function CatalogFoot() {
  return /*#__PURE__*/React.createElement("div", {
    className: "cat-foot"
  }, /*#__PURE__*/React.createElement("p", null, "Stock changes daily and flavors move fastest of all, so call ahead if you want something specific held. Don't see it? We special-order most things at no extra cost. Call ", " ", /*#__PURE__*/React.createElement("a", {
    href: "tel:6366382111"
  }, "(636) 638-2111"), " or", " ", /*#__PURE__*/React.createElement("a", {
    href: routeHref("contact")
  }, "send us a note"), "."));
}

/* One component behind all six category pages. Everything that differs between
   them - copy, brands, items - is data. */
function CatalogPage({
  route
}) {
  const page = catalogPageData(route);
  const items = catalogItems(route);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    style: {
      paddingBottom: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 860
    }
  }, /*#__PURE__*/React.createElement("nav", {
    className: "crumbs mono",
    "aria-label": "Breadcrumb"
  }, /*#__PURE__*/React.createElement("a", {
    href: routeHref("products")
  }, "Products"), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, " / "), /*#__PURE__*/React.createElement("span", null, page.nav)), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "18px 0 24px"
    }
  }, page.h1), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: "var(--fg-2)",
      maxWidth: 680,
      lineHeight: 1.6
    }
  }, page.blurb), /*#__PURE__*/React.createElement("div", {
    className: "statline mono"
  }, /*#__PURE__*/React.createElement("span", null, page.count, " products"), /*#__PURE__*/React.createElement("span", null, "Festus & De Soto"), /*#__PURE__*/React.createElement("span", null, "Restocked weekly"), /*#__PURE__*/React.createElement("span", null, "21+ \xB7 in-store only"))))), /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 720,
      color: "var(--fg-2)",
      lineHeight: 1.7,
      marginBottom: 8
    }
  }, page.intro), /*#__PURE__*/React.createElement("div", {
    className: "cat-block"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cat-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Brands we stock"), /*#__PURE__*/React.createElement("p", null, "Counts are how many distinct items we list under each \u2014 sizes, strengths and flavors included.")), /*#__PURE__*/React.createElement("ul", {
    className: "cat-list"
  }, page.brands.map(b => /*#__PURE__*/React.createElement("li", {
    key: b.name
  }, /*#__PURE__*/React.createElement("div", {
    className: "cat-brand"
  }, b.name, b.note && /*#__PURE__*/React.createElement("span", {
    className: "cat-note"
  }, b.note)), /*#__PURE__*/React.createElement("div", {
    className: "cat-lines"
  }, b.lines, /*#__PURE__*/React.createElement("span", {
    className: "cat-count mono"
  }, b.count)))))), /*#__PURE__*/React.createElement("div", {
    className: "cat-block"
  }, /*#__PURE__*/React.createElement("details", {
    className: "plist-details"
  }, /*#__PURE__*/React.createElement("summary", null, /*#__PURE__*/React.createElement("span", {
    className: "plist-sum-title"
  }, "Every ", page.count, " items we stock"), /*#__PURE__*/React.createElement("span", {
    className: "plist-sum-hint mono"
  }, "Search the full list")), /*#__PURE__*/React.createElement("div", {
    className: "plist-body"
  }, /*#__PURE__*/React.createElement("p", {
    className: "plist-intro"
  }, "As it reads at the register. Start typing to narrow it \u2014 or just call and ask, which is usually faster."), /*#__PURE__*/React.createElement(ProductList, {
    items: items,
    noun: "items"
  })))), /*#__PURE__*/React.createElement(CatalogCrossLinks, {
    current: route
  }), /*#__PURE__*/React.createElement(CatalogFoot, null))));
}
function Products() {
  const idx = catalogIndex();
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    style: {
      paddingBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 860
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      marginBottom: 28
    }
  }, "Products we carry in Festus and De Soto"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: "var(--fg-2)",
      maxWidth: 660,
      lineHeight: 1.6
    }
  }, idx.total.toLocaleString(), " products across ", idx.order.length === 5 ? "five" : idx.order.length, " departments, at Festus and De Soto, restocked every week. This is the actual shelf \u2014 not a supplier catalog we copied. Availability moves fast, so call if you want something specific held.")))), /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 0,
      paddingBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dept-grid"
  }, idx.order.map(r => {
    const p = idx.pages[r];
    return /*#__PURE__*/React.createElement("a", {
      key: r,
      className: "dept",
      href: p.url
    }, /*#__PURE__*/React.createElement("div", {
      className: "dept-top"
    }, /*#__PURE__*/React.createElement("h2", null, p.nav), /*#__PURE__*/React.createElement("span", {
      className: "dept-count mono"
    }, p.count)), /*#__PURE__*/React.createElement("p", null, p.blurb), /*#__PURE__*/React.createElement("span", {
      className: "dept-go"
    }, "Browse ", p.nav));
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cat-block"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cat-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Best sellers"), /*#__PURE__*/React.createElement("p", null, "Ranked by what left the shelf over the last three months, not by what we were paid to feature. If you are new to us, start here.")), /*#__PURE__*/React.createElement("ol", {
    className: "best-list"
  }, idx.bestSellers.map((b, i) => /*#__PURE__*/React.createElement("li", {
    key: b.name
  }, /*#__PURE__*/React.createElement("span", {
    className: "best-rank mono"
  }, String(i + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("span", {
    className: "best-name"
  }, b.image && /*#__PURE__*/React.createElement("img", {
    className: "best-thumb",
    src: b.image,
    alt: "",
    width: "44",
    height: "44",
    loading: "lazy",
    decoding: "async"
  }), b.name), /*#__PURE__*/React.createElement("span", {
    className: "best-note"
  }, b.note), /*#__PURE__*/React.createElement("a", {
    className: "best-cat",
    href: idx.pages[b.page].url
  }, b.label))))), /*#__PURE__*/React.createElement(CatalogFoot, null))));
}

// Six thin wrappers so each route resolves to a named component, the way
// prerender.mjs and app.compiled.js both expect.
function CatDisposables() {
  return /*#__PURE__*/React.createElement(CatalogPage, {
    route: "disposables"
  });
}
function CatEliquid() {
  return /*#__PURE__*/React.createElement(CatalogPage, {
    route: "eliquid"
  });
}
function CatDevices() {
  return /*#__PURE__*/React.createElement(CatalogPage, {
    route: "devices"
  });
}
function CatGlass() {
  return /*#__PURE__*/React.createElement(CatalogPage, {
    route: "glass"
  });
}
function CatPuffco() {
  return /*#__PURE__*/React.createElement(CatalogPage, {
    route: "puffco"
  });
}
Object.assign(window, {
  Products,
  CatDisposables,
  CatEliquid,
  CatDevices,
  CatGlass,
  CatPuffco
});

/* ------------------------- SINGLE-STORE PAGES -------------------------
   "vape shop festus" is a different query from the county-level one the
   site already ranks for, and a page covering both stores competes weakly
   for either. These give each shop its own URL, H1, hours, schema and
   service area. Everything here is verified: addresses, phone and hours
   come from the existing Locations data, and no landmark or direction is
   claimed that has not been confirmed.
---------------------------------------------------------------------- */
const STORES = {
  festus: {
    city: "Festus",
    zip: "63028",
    street: "38 E Main St",
    addr: "38 E Main St, Festus, MO 63028",
    mapQ: "Greenhouse Vapes, 38 E Main St, Festus, MO 63028",
    phone: "(636) 638-2111",
    tel: "6366382111",
    serves: ["Crystal City", "Herculaneum", "Pevely", "Imperial", "Arnold"],
    onsite: "CoinFlip Bitcoin ATM",
    onsiteNote: "There's a CoinFlip Bitcoin ATM inside the Festus shop — buy or sell during regular store hours.",
    blurb: "Our Festus storefront sits on East Main Street in the middle of town, carrying the full lineup — disposables, refillable kits, coils and pods, e-liquid and a full glass case."
  },
  desoto: {
    city: "De Soto",
    zip: "63020",
    street: "418 S Main St",
    addr: "418 S Main St, De Soto, MO 63020",
    mapQ: "Greenhouse Vapes, 418 S Main St, De Soto, MO 63020",
    phone: "(636) 638-2111",
    tel: "6366382111",
    serves: ["Hillsboro", "Cedar Hill", "Victoria", "Blackwell"],
    blurb: "Our De Soto shop is on South Main Street and has been our anchor store for years. Same full lineup as Festus, same meet-or-beat pricing, same punch card."
  }
};
const STORE_HOURS = [["Sunday", "10:00a – 8:00p"], ["Monday", "10:00a – 8:00p"], ["Tuesday", "10:00a – 8:00p"], ["Wednesday", "10:00a – 8:00p"], ["Thursday", "10:00a – 8:00p"], ["Friday", "10:00a – 9:00p"], ["Saturday", "10:00a – 9:00p"]];
function StorePage({
  store
}) {
  const s = STORES[store];
  const mapSrc = "https://www.google.com/maps?q=" + encodeURIComponent(s.mapQ) + "&z=16&output=embed";
  const dirHref = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(s.mapQ);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    style: {
      paddingBottom: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 820
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      marginBottom: 24
    }
  }, "Vape shop in ", s.city, ", MO."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: "var(--fg-2)",
      maxWidth: 640
    }
  }, s.blurb), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      flexWrap: "wrap",
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn btn-primary",
    href: dirHref,
    target: "_blank",
    rel: "noopener"
  }, "Get directions"), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-ghost",
    href: "tel:" + s.tel
  }, "Call ", s.phone), /*#__PURE__*/React.createElement(YelpLink, {
    store: store
  }))))), /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "store-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card store-facts"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 12,
      flexWrap: "wrap",
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 32,
      margin: 0
    }
  }, s.city), /*#__PURE__*/React.createElement(StoreStatusTag, null)), /*#__PURE__*/React.createElement("dl", {
    className: "store-dl"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Address"), /*#__PURE__*/React.createElement("dd", null, s.street, /*#__PURE__*/React.createElement("br", null), s.city, ", MO ", s.zip)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Phone"), /*#__PURE__*/React.createElement("dd", null, /*#__PURE__*/React.createElement("a", {
    href: "tel:" + s.tel
  }, s.phone))), s.onsite && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "On site"), /*#__PURE__*/React.createElement("dd", null, s.onsite))), /*#__PURE__*/React.createElement("h3", {
    className: "store-sub"
  }, "Hours"), /*#__PURE__*/React.createElement("table", {
    className: "store-hours"
  }, /*#__PURE__*/React.createElement("tbody", null, STORE_HOURS.map(([d, h]) => /*#__PURE__*/React.createElement("tr", {
    key: d
  }, /*#__PURE__*/React.createElement("th", {
    scope: "row"
  }, d), /*#__PURE__*/React.createElement("td", null, h)))))), /*#__PURE__*/React.createElement("div", {
    className: "card store-map"
  }, /*#__PURE__*/React.createElement("iframe", {
    title: "Map of Greenhouse Vapes in " + s.city + ", MO",
    src: mapSrc,
    loading: "lazy",
    referrerPolicy: "no-referrer-when-downgrade"
  }))), s.onsiteNote && /*#__PURE__*/React.createElement("div", {
    className: "store-onsite"
  }, /*#__PURE__*/React.createElement("h2", null, "Also at this location"), /*#__PURE__*/React.createElement("p", null, s.onsiteNote)), /*#__PURE__*/React.createElement("div", {
    className: "store-serves"
  }, /*#__PURE__*/React.createElement("h2", null, "Also an easy drive from"), /*#__PURE__*/React.createElement("p", null, s.serves.join(" · "), " \u2014 and anywhere else in Jefferson County. Call ahead and we'll hold something for you."), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-ghost",
    href: routeHref("products")
  }, "See what we carry")))));
}
function Festus() {
  return /*#__PURE__*/React.createElement(StorePage, {
    store: "festus"
  });
}
function DeSoto() {
  return /*#__PURE__*/React.createElement(StorePage, {
    store: "desoto"
  });
}
Object.assign(window, {
  Festus,
  DeSoto
});
