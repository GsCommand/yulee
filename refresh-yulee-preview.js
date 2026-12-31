'use strict';
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'public');
const data={
  "index.html": [
    "driveways-72",
    "See the difference proper preparation makes",
    "Compare a completed Nassau County driveway project. Clean joints, surface preparation and compatible sealing are what protect the finished appearance.",
    "Start with the driveway, patio or pool deck you use most; confirm material and previous sealer before choosing a finish.",
    "/yulee-driveway-paver-sealing.html",
    "Explore driveway sealing"
  ],
  "about.html": [
    "pool-decks-71",
    "Meet HydroSeal through our work",
    "A documented Fernandina Beach pool deck shows the kind of surface-specific preparation we perform.",
    "Ask about the written scope, Trident certification and applicable two-year workmanship and adhesion warranty.",
    "/warranty.html",
    "Review our warranty"
  ],
  "faq.html": [
    "driveways-59",
    "Questions to ask before work begins",
    "A completed curved entry demonstrates that each surface and joint condition deserves its own assessment.",
    "Send photos of the surface, damaged joints and prior coating so we can distinguish cleaning, resealing and restoration.",
    "/learning-center.html",
    "Browse homeowner guides"
  ],
  "amelia-island-paver-sealing.html": [
    "pool-decks-57",
    "Protecting coastal outdoor surfaces",
    "This completed coastal travertine project in St. Johns County illustrates the type of wet-area care that applies to similar Amelia Island properties.",
    "Salt exposure, irrigation and drainage influence surface preparation and sealer selection; we evaluate each property individually.",
    "/yulee-travertine-sealing.html",
    "Explore natural-stone sealing"
  ],
  "fernandina-beach-paver-sealing.html": [
    "driveways-72",
    "A real Fernandina Beach transformation",
    "See a completed driveway and lower apron from our documented Fernandina Beach project.",
    "Ask us to assess prior sealer, joint loss and access before setting a written scope for your property.",
    "/yulee-driveway-paver-sealing.html",
    "Explore driveway restoration"
  ],
  "wildlight-paver-sealing.html": [
    "driveways-52",
    "Plan protection for a new-home entry",
    "A completed Del Webb community project in Ponte Vedra Beach shows a comparable paver driveway transformation, not a Wildlight job.",
    "For Wildlight homes, confirm when pavers were installed, whether the builder applied a coating and if any joint settlement needs evaluation.",
    "/learning-center/wildlight-new-home-paver-maintenance.html",
    "Read Wildlight maintenance guidance"
  ],
  "yulee-driveway-paver-sealing.html": [
    "driveways-72",
    "Driveway preparation in practice",
    "This actual Fernandina Beach driveway demonstrates the result of cleaning, joint-sand restoration and sealing.",
    "Photograph the apron, parking area and front walkway. Identify any rocking pavers or coating haze before estimating.",
    "/learning-center/nassau-county-paver-joint-sand-loss.html",
    "Understand joint-sand loss"
  ],
  "yulee-pool-deck-paver-sealing.html": [
    "pool-decks-71",
    "Pool deck and coping transformation",
    "See the real Fernandina Beach paver pool project, which included coping and planter tops.",
    "Confirm deck material, coping detail, drainage and access around the pool before we specify the preparation and cure plan.",
    "/yulee-travertine-sealing.html",
    "Compare natural-stone service"
  ],
  "yulee-travertine-sealing.html": [
    "pool-decks-65",
    "Natural stone: a real project",
    "This Jacksonville travertine pool deck shows an actual cleaning and sealing result.",
    "A stone test panel helps establish appearance and compatibility; ask about porosity, existing coating and the manufacturer’s requirements.",
    "/learning-center/amelia-island-coastal-paver-protection.html",
    "Read coastal stone guidance"
  ],
  "pressure-washing.html": [
    "driveways-83",
    "Concrete cleaning, not a sealing claim",
    "This Jacksonville Beach driveway comparison is documented as driveway washing, rather than a paver-sealing project.",
    "Provide concrete square footage, oil or irrigation marks and adjacent paver areas so the cleaning scope is quoted accurately.",
    "/yulee-house-washing.html",
    "Explore exterior washing"
  ],
  "yulee-house-washing.html": [
    "washing",
    "Real exterior cleaning example",
    "This documented Spring Hill exterior shed siding wash demonstrates our exterior-cleaning work. It is not a Yulee house project.",
    "Siding, painted finishes and oxidation require individual inspection; confirm surface type and existing damage before work.",
    "/pressure-washing.html",
    "Explore concrete cleaning"
  ],
  "paver-stripping-restoration.html": [
    "driveways-57",
    "Inspect before choosing restoration",
    "Our completed coastal driveway and courtyard illustrates the appearance of a professional paver result. The project is not presented as a stripping job.",
    "Cloudiness, peeling or slick film need diagnosis; stripping is quoted only when the existing coating requires removal.",
    "/learning-center/paver-sealer-failure-guide.html",
    "Identify sealer failure"
  ],
  "warranty.html": [
    "pool-decks-63",
    "What the written warranty protects",
    "This Orange Park pool deck project is an example of our work, not a warranty claim.",
    "Keep the written scope and care instructions. Report suspected workmanship or adhesion issues with photographs and the project details; written eligibility and exclusions apply.",
    "/learning-center/paver-sealing-warranty-comparison.html",
    "Compare warranty terms"
  ],
  "learning-center.html": [
    "patios-69",
    "Learn from completed projects",
    "Actual before-and-after photographs connect homeowner questions to real outdoor surfaces.",
    "Select a guide on cost, joint sand, coating failure or maintenance, then choose the relevant service for a property-specific assessment.",
    "/learning-center/yulee-paver-sealing-projects.html",
    "Explore project examples"
  ],
  "learning-center/amelia-island-coastal-paver-protection.html": [
    "pool-decks-57",
    "Coastal stone in practice",
    "This oceanfront St. Johns County travertine deck is a documented comparable coastal project.",
    "Inspect drainage, mineral deposits and surface porosity before considering a sealer; coastal exposure does not determine the product on its own.",
    "/yulee-travertine-sealing.html",
    "Natural stone service"
  ],
  "learning-center/del-webb-wildlight-paver-maintenance.html": [
    "patios-52",
    "Care for outdoor living spaces",
    "This completed Del Webb project in Ponte Vedra Beach shows a seating wall and fire pit, not a Wildlight job.",
    "Plan access and furniture placement, and identify joint loss or coating wear before requesting maintenance.",
    "/wildlight-paver-sealing.html",
    "Wildlight service information"
  ],
  "learning-center/nassau-county-paver-joint-sand-loss.html": [
    "driveways-75",
    "Look closely at the joints",
    "This Nocatee walkway is an actual completed paver project; it illustrates the value of an even joint finish.",
    "Photograph low joints after rain and note whether material washes out repeatedly. Widespread movement or drainage problems need inspection.",
    "/yulee-driveway-paver-sealing.html",
    "Driveway and joint restoration"
  ],
  "learning-center/new-paver-sealing-timing.html": [
    "driveways-59",
    "First-time sealing starts with assessment",
    "This completed Nocatee front entry is an example of the finished surface, not a claim about installation age.",
    "Ask your builder about paver material, prior treatment and installation date; sealing readiness depends on surface and weather conditions.",
    "/wildlight-paver-sealing.html",
    "Review new-home service options"
  ],
  "learning-center/paver-sealer-failure-guide.html": [
    "driveways-78",
    "Distinguish wear from coating failure",
    "A completed Orange Park driveway illustrates the appearance of properly prepared pavers; this comparison is not labeled a failed-sealer removal.",
    "Inspect white haze, peeling edges, tackiness and moisture patterns separately. Avoid applying another coat until the cause is known.",
    "/paver-stripping-restoration.html",
    "Discuss stripping and restoration"
  ],
  "learning-center/paver-sealing-warranty-comparison.html": [
    "pool-decks-71",
    "Compare the scope, not only the warranty length",
    "This documented Fernandina Beach pool deck included coping and planter tops.",
    "Compare written coverage, exclusions, maintenance expectations and the claims process before hiring.",
    "/warranty.html",
    "Read HydroSeal’s written warranty"
  ],
  "learning-center/wildlight-new-home-paver-maintenance.html": [
    "patios-75",
    "Keep new outdoor pavers in good condition",
    "This Nocatee rear patio shows a real comparable residential paver project.",
    "Monitor joints after heavy rain, check irrigation overspray and avoid aggressive cleaning that may disturb the joints.",
    "/wildlight-paver-sealing.html",
    "Explore Wildlight sealing"
  ],
  "learning-center/yulee-paver-maintenance-calendar.html": [
    "patios-69",
    "Make surface checks part of your routine",
    "This Julington Creek patio is a completed HydroSeal project.",
    "After heavy rain, inspect drainage and joints; periodically check organic buildup and coating changes. Use the guide’s calendar to track maintenance.",
    "/yulee-pool-deck-paver-sealing.html",
    "Explore patio and pool deck sealing"
  ],
  "learning-center/yulee-paver-sealing-cost-2027.html": [
    "driveways-72",
    "What goes into a project-specific quote",
    "This Fernandina Beach driveway includes a lower apron and porch area in the documented scope.",
    "Measure all areas and identify any repairs or old sealer. The calculator is a starting estimate; final pricing is confirmed after inspection.",
    "/#calculator",
    "Calculate a starting estimate"
  ],
  "learning-center/yulee-paver-sealing-projects.html": [
    "pool-decks-71",
    "Explore a documented Nassau County project",
    "This Fernandina Beach pool deck is one of our actual project comparisons; view the full portfolio for additional surfaces.",
    "Compare similar materials, surface condition and scope rather than expecting identical results across properties.",
    "/yulee-pool-deck-paver-sealing.html",
    "Explore pool deck sealing"
  ]
};
const photos={
  "driveways-72": {
    "location": "Fernandina Beach",
    "title": "Paver driveway, lower drive &amp; porch",
    "label": "Driveway and lower apron",
    "imgs": [
      {
        "src": "/assets/portfolio/p72-b-img-2393-8eb98a76.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Driveway and lower apron"
      },
      {
        "src": "/assets/portfolio/p72-a-img-2414-1dfad3db.webp",
        "width": 937,
        "height": 1250,
        "alt": "After — Driveway and lower apron"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/driveways#driveways-project-72"
  },
  "driveways-57": {
    "location": "St. Johns County",
    "title": "Coastal paver driveway &amp; courtyard",
    "label": "Coastal driveway and courtyard",
    "imgs": [
      {
        "src": "/assets/portfolio/p57-b-img-0635-6bd68747.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Coastal driveway and courtyard"
      },
      {
        "src": "/assets/portfolio/p57-a-img-0772-a09ecc9b.webp",
        "width": 950,
        "height": 1250,
        "alt": "After — Coastal driveway and courtyard"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/driveways#driveways-project-57"
  },
  "driveways-52": {
    "location": "Ponte Vedra Beach · Del Webb",
    "title": "Paver driveway, porch &amp; walkways",
    "label": "Driveway paving",
    "imgs": [
      {
        "src": "/assets/portfolio/p52-b-img-0330-7ad94cfc.webp",
        "width": 1250,
        "height": 1018,
        "alt": "Before — Driveway paving"
      },
      {
        "src": "/assets/portfolio/p52-a-img-0366-310671df.webp",
        "width": 1250,
        "height": 727,
        "alt": "After — Driveway paving"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/driveways#driveways-project-52"
  },
  "driveways-83": {
    "location": "Jacksonville Beach",
    "title": "Driveway deep cleaning",
    "label": "Driveway wash · pre-cleaning setup",
    "imgs": [
      {
        "src": "/assets/portfolio/p83-b-img-2526-d4729bfa.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Driveway wash · pre-cleaning setup"
      },
      {
        "src": "/assets/portfolio/p83-a-img-2561-0e7ed19a.webp",
        "width": 937,
        "height": 1250,
        "alt": "After — Driveway wash · pre-cleaning setup"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/driveways#driveways-project-83"
  },
  "driveways-75": {
    "location": "Nocatee",
    "title": "Concrete driveway &amp; sealed paver borders",
    "label": "Front paver walkway",
    "imgs": [
      {
        "src": "/assets/portfolio/p75-b-img-2601-67482f7d.webp",
        "width": 615,
        "height": 820,
        "alt": "Before — Front paver walkway"
      },
      {
        "src": "/assets/portfolio/p75-a-img-2637-2ff43a06.webp",
        "width": 615,
        "height": 820,
        "alt": "After — Front paver walkway"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/driveways#driveways-project-75"
  },
  "driveways-59": {
    "location": "Nocatee",
    "title": "Paver driveway &amp; curved entry",
    "label": "Curved front entry",
    "imgs": [
      {
        "src": "/assets/portfolio/p59-b-img-1116-e8b81047.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Curved front entry"
      },
      {
        "src": "/assets/portfolio/p59-a-img-1146-823cee7d.webp",
        "width": 937,
        "height": 1250,
        "alt": "After — Curved front entry"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/driveways#driveways-project-59"
  },
  "driveways-78": {
    "location": "Orange Park",
    "title": "Wide paver driveway &amp; front entry",
    "label": "Long driveway",
    "imgs": [
      {
        "src": "/assets/portfolio/p78-b-img-2842-ccff7a3a.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Long driveway"
      },
      {
        "src": "/assets/portfolio/p78-a-img-2853-ce877e01.webp",
        "width": 937,
        "height": 1250,
        "alt": "After — Long driveway"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/driveways#driveways-project-78"
  },
  "pool-decks-71": {
    "location": "Fernandina Beach",
    "title": "Pool deck, coping &amp; planter tops",
    "label": "Pool deck paving",
    "imgs": [
      {
        "src": "/assets/portfolio/p71-b-img-2432-ca18a09e.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Pool deck paving"
      },
      {
        "src": "/assets/portfolio/p71-a-img-2464-be27f001.webp",
        "width": 937,
        "height": 1250,
        "alt": "After — Pool deck paving"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/pool-decks#pool-decks-project-71"
  },
  "pool-decks-57": {
    "location": "St. Johns County",
    "title": "Oceanfront travertine pool deck &amp; walkways",
    "label": "Oceanfront pool deck · travertine",
    "imgs": [
      {
        "src": "/assets/portfolio/p57-b-img-0677-148133ec.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Oceanfront pool deck · travertine"
      },
      {
        "src": "/assets/portfolio/p57-a-img-0691-f77ba181.webp",
        "width": 937,
        "height": 1250,
        "alt": "After — Oceanfront pool deck · travertine"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/pool-decks#pool-decks-project-57"
  },
  "pool-decks-65": {
    "location": "Jacksonville",
    "title": "Travertine pool deck &amp; patio",
    "label": "Travertine pool deck",
    "imgs": [
      {
        "src": "/assets/portfolio/p65-b-img-1930-533711a8.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Travertine pool deck"
      },
      {
        "src": "/assets/portfolio/p65-a-img-1950-a3527819.webp",
        "width": 937,
        "height": 1250,
        "alt": "After — Travertine pool deck"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/pool-decks#pool-decks-project-65"
  },
  "pool-decks-63": {
    "location": "Orange Park",
    "title": "Pool deck &amp; spa coping restoration",
    "label": "Pool deck and spa",
    "imgs": [
      {
        "src": "/assets/portfolio/p63-b-img-1396-fbd749db.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Pool deck and spa"
      },
      {
        "src": "/assets/portfolio/p63-a-img-1418-bff1ec32.webp",
        "width": 937,
        "height": 1250,
        "alt": "After — Pool deck and spa"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/pool-decks#pool-decks-project-63"
  },
  "patios-72": {
    "location": "Fernandina Beach",
    "title": "Front walkway, porch &amp; driveway",
    "label": "Front entry",
    "imgs": [
      {
        "src": "/assets/portfolio/p72-b-img-2398-3614d838.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Front entry"
      },
      {
        "src": "/assets/portfolio/p72-a-img-2415-9b416f47.webp",
        "width": 909,
        "height": 1250,
        "alt": "After — Front entry"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/patios-walkways#patios-project-72"
  },
  "patios-52": {
    "location": "Ponte Vedra Beach · Del Webb",
    "title": "Walkways, fire pit &amp; paver seating wall",
    "label": "Fire pit and seating wall",
    "imgs": [
      {
        "src": "/assets/portfolio/p52-b-6before-b8081abf.webp",
        "width": 1250,
        "height": 544,
        "alt": "Before — Fire pit and seating wall"
      },
      {
        "src": "/assets/portfolio/p52-a-6after-825110d2.webp",
        "width": 1250,
        "height": 718,
        "alt": "After — Fire pit and seating wall"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/patios-walkways#patios-project-52"
  },
  "patios-69": {
    "location": "Jacksonville · Julington Creek",
    "title": "Back patio &amp; paver pillars",
    "label": "Back patio",
    "imgs": [
      {
        "src": "/assets/portfolio/p69-b-img-1906-944b3977.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Back patio"
      },
      {
        "src": "/assets/portfolio/p69-a-img-1911-29d3270c.webp",
        "width": 937,
        "height": 1250,
        "alt": "After — Back patio"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/patios-walkways#patios-project-69"
  },
  "patios-78": {
    "location": "Orange Park",
    "title": "Back patio &amp; seating wall",
    "label": "Rear patio",
    "imgs": [
      {
        "src": "/assets/portfolio/p78-b-img-2837-e090f66b.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Rear patio"
      },
      {
        "src": "/assets/portfolio/p78-a-img-2862-9a70da70.webp",
        "width": 937,
        "height": 1250,
        "alt": "After — Rear patio"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/patios-walkways#patios-project-78"
  },
  "patios-75": {
    "location": "Nocatee",
    "title": "Front walkway, rear patio &amp; landscape borders",
    "label": "Back paver patio",
    "imgs": [
      {
        "src": "/assets/portfolio/p75-b-img-2620-fcc2966b.webp",
        "width": 937,
        "height": 1250,
        "alt": "Before — Back paver patio"
      },
      {
        "src": "/assets/portfolio/p75-a-img-2658-69ceb908.webp",
        "width": 937,
        "height": 1250,
        "alt": "After — Back paver patio"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/patios-walkways#patios-project-75"
  },
  "washing": {
    "location": "Spring Hill",
    "title": "Exterior shed siding washing",
    "label": "Exterior shed siding",
    "imgs": [
      {
        "src": "/assets/portfolio/pfence-b-img-0384-8f02271b.webp",
        "width": 615,
        "height": 820,
        "alt": "Before — Exterior shed siding"
      },
      {
        "src": "/assets/portfolio/pfence-a-img-0420-a7a21538.webp",
        "width": 615,
        "height": 820,
        "alt": "After — Exterior shed siding"
      }
    ],
    "url": "https://hydrosealpavers.com/portfolio/driveways"
  }
};
const css="\n.hs-local-project{box-sizing:border-box;width:min(1160px,calc(100% - 32px));margin:clamp(32px,5vw,70px) auto;border:1px solid #dae5ed;border-radius:24px;overflow:hidden;color:#20394e;background:#f3f7fa;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:clamp(16px,3vw,36px);padding:clamp(18px,3.5vw,40px);align-items:center;text-align:left}\n.hs-local-project *{box-sizing:border-box;min-width:0}.hs-local-project .hs-project-kicker{color:#075782!important;font-size:12px!important;font-weight:800;letter-spacing:.12em;text-transform:uppercase;margin:0 0 10px!important}.hs-local-project h2{color:#0b2d4a!important;font-size:clamp(25px,3vw,38px)!important;line-height:1.15!important;letter-spacing:-.02em;margin:0 0 14px!important}.hs-local-project p{color:#344c60!important;font-size:16px!important;line-height:1.65!important;margin:0 0 14px!important}.hs-local-project .hs-project-tip{border-left:3px solid #1878a9;padding-left:14px}.hs-local-project .hs-project-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.hs-local-project .hs-project-actions a{font-size:14px;font-weight:800;line-height:1.35;text-decoration:underline;color:#075782!important;display:inline-flex;align-items:center;min-height:44px}.hs-local-project .hs-project-actions .hs-project-quote{background:#075782;color:#fff!important;text-decoration:none;padding:12px 18px;border-radius:8px}\n.hs-project-photos{margin:0}.hs-project-pair{display:grid;grid-template-columns:1fr 1fr;gap:8px}.hs-project-pair figure{margin:0;position:relative;background:#e6eef3;border-radius:12px;overflow:hidden}.hs-project-pair img{display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:contain;background:#e6eef3}.hs-project-pair figcaption{position:absolute;top:10px;left:10px;background:#082d45;color:#fff;padding:5px 10px;border-radius:5px;font-weight:800;font-size:12px}.hs-project-photos>figcaption{font-size:13px;line-height:1.45;margin:10px 0 0;color:#344c60}.hs-project-photos>figcaption a{color:#075782!important;font-weight:700;text-decoration:underline}\n.driveway-real-work,.pool-secondary-band{width:100%!important;max-width:100%!important;left:auto!important;right:auto!important;margin-left:0!important;margin-right:0!important;position:relative!important}.site-floating-quote__button,.site-floating-quote__button:hover,.driveway-real-work__button,.driveway-real-work__button:hover{background:#075782!important;color:#fff!important}.yulee-customer-stars,.pool-static-review .stars{color:#966000!important}.yulee-customer-review strong,.pool-static-review strong{color:#465a6c!important}\n.hs-quote-dialog{box-sizing:border-box;width:min(560px,calc(100% - 24px));max-height:min(92dvh,820px);overflow:auto;padding:24px;border:1px solid #dbe5ed;border-radius:20px;color:#0b2d4a;background:#fff;box-shadow:0 24px 90px #07284260;font:16px/1.45 Arial,sans-serif;z-index:10001}.hs-quote-dialog::backdrop{background:#082b43ad}.hs-quote-dialog h2{margin:0 30px 8px 0;font-size:26px;color:#0b2d4a}.hs-quote-dialog p{margin:0 0 12px;color:#344c60}.hs-quote-dialog label{display:block;font-size:14px;font-weight:700;color:#20394e;margin:12px 0 4px}.hs-quote-dialog input,.hs-quote-dialog select,.hs-quote-dialog textarea{box-sizing:border-box;width:100%;max-width:100%;padding:10px 12px;min-height:44px;border:1px solid #a5b4c1;background:white;color:#20394e;border-radius:8px;font:inherit}.hs-quote-dialog .hs-quote-fields{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.hs-quote-dialog .hs-quote-close{position:absolute;top:12px;right:12px;border:0;background:#e8f0f5;color:#0b2d4a;border-radius:50%;width:38px;height:38px;font-size:22px;cursor:pointer}.hs-quote-dialog .hs-quote-send{border:0;border-radius:9px;background:#075782;color:white;font-weight:800;font-size:16px;padding:13px 18px;width:100%;margin-top:16px;min-height:44px;cursor:pointer}.hs-quote-dialog .hs-quote-send[disabled]{opacity:.65;cursor:wait}.hs-quote-dialog .hs-quote-status{margin-top:10px;color:#344c60}.hs-quote-dialog .hs-quote-trap{position:absolute;left:-9999px}.hs-quote-dialog a{color:#075782!important}.hs-quote-dialog :focus-visible,.hs-local-project a:focus-visible{outline:3px solid #0b6e9f;outline-offset:3px}\n@media(max-width:760px){.hs-local-project{grid-template-columns:1fr;border-radius:16px}.hs-project-pair img{aspect-ratio:3/4}.hs-quote-dialog{padding:18px}.hs-quote-dialog .hs-quote-fields{grid-template-columns:1fr}}@media print{.hs-local-project .hs-project-actions,.hs-quote-dialog{display:none!important}}\n\n/* Mobile QA: keep all four trust cards and every pricing column visible without horizontal scrolling. */\n@media(max-width:600px){body.yulee-home .y-home-feature-wrap .y-home-feature-strip{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;width:100%!important;overflow:visible!important;white-space:normal!important;padding:8px!important}body.yulee-home .y-home-feature-wrap .y-home-feature-strip>.y-home-feature{min-width:0!important;width:auto!important;max-width:100%!important;height:auto!important;padding:13px 10px!important;flex:none!important}body.yulee-home .y-home-feature-wrap .y-home-feature h3{font-size:15px!important;line-height:1.15!important;overflow-wrap:anywhere;letter-spacing:0!important}body.yulee-home .y-home-feature-wrap .y-home-feature p{font-size:12px!important;line-height:1.4!important}body.travertine-driveway-clone .price-table-wrap{max-width:100%!important;min-width:0!important;overflow:visible!important}body.travertine-driveway-clone .price-table{width:100%!important;min-width:0!important;max-width:100%!important;table-layout:fixed!important}body.travertine-driveway-clone .price-table th,body.travertine-driveway-clone .price-table td{white-space:normal!important;overflow-wrap:anywhere!important;padding:10px 8px!important;font-size:13px!important;line-height:1.35!important}body.travertine-driveway-clone .price-table th:first-child,body.travertine-driveway-clone .price-table td:first-child{width:58%!important}body.travertine-driveway-clone .price-table th:last-child,body.travertine-driveway-clone .price-table td:last-child{width:42%!important}}\n@media(max-width:350px){body.yulee-home .y-home-feature-wrap .y-home-feature-strip{grid-template-columns:1fr!important}}\n";
const esc=s=>String(s).replace(/&amp;/g,'&').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const protectedFields=h=>JSON.stringify({title:h.match(/<title\b[^>]*>[\s\S]*?<\/title>/gi),meta:h.match(/<meta\b[^>]*>/gi),canonical:h.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi),h1:h.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi),header:h.match(/<header\b[^>]*>[\s\S]*?<\/header>/gi),nav:h.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi),schema:h.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi)});
const sitemap=fs.readFileSync(path.join(dir,'sitemap.xml'),'utf8');
const urls=[...sitemap.matchAll(/<loc>(https:\/\/www\.yuleepaversealing\.com\/?[^<]*)<\/loc>/g)].map(x=>new URL(x[1]).pathname).map(x=>x==='/'?'index.html':x.slice(1));
if(urls.length!==24||new Set(urls).size!==24||urls.some(n=>!data[n]))throw Error('Unexpected sitemap routes: '+JSON.stringify(urls));
fs.writeFileSync(path.join(dir,'hs-local-refresh.css'),css);
for(const name of urls){
 const file=path.join(dir,name);let h=fs.readFileSync(file,'utf8');const before=protectedFields(h);const originalScripts=h.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi);
 if(h.includes('hs-local-project'))throw Error('Unexpected duplicate redesign: '+name);
 const [id,title,description,tip,href,label]=data[name],p=photos[id];
 const images=p.imgs.map((i,k)=>'<figure><img src="https://hydrosealpavers.com'+esc(i.src)+'" width="'+i.width+'" height="'+i.height+'" loading="lazy" decoding="async" alt="'+esc(i.alt)+'"><figcaption>'+(k?'After':'Before')+'</figcaption></figure>').join('');
 const section='<section class="hs-local-project" aria-labelledby="hs-local-project-title"><div><p class="hs-project-kicker">Real HydroSeal work</p><h2 id="hs-local-project-title">'+esc(title)+'</h2><p>'+esc(description)+'</p><p class="hs-project-tip">'+esc(tip)+'</p><div class="hs-project-actions"><a class="hs-project-quote" href="https://hydrosealpavers.com/get-a-quote">Request a quote</a><a href="'+esc(href)+'">'+esc(label)+'</a></div></div><figure class="hs-project-photos"><div class="hs-project-pair">'+images+'</div><figcaption>'+esc(p.title)+' · '+esc(p.location)+' · <a href="'+esc(p.url)+'">View full project</a></figcaption></figure></section>';
 const markers=[/<section\b[^>]*class="hs-photo-quote"[^>]*>/i,/<section\b[^>]*class="[^"]*\bfaq-section\b[^"]*"[^>]*>/i,/<\/main>/i];
 const marker=markers.find(x=>x.test(h));if(!marker)throw Error('No content insertion point: '+name);
 h=h.replace(marker,m=>section+'\n'+m);
 h=h.replace('</head>','<link rel="stylesheet" href="/hs-local-refresh.css">\n</head>');
 if(JSON.stringify(h.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi))!==JSON.stringify(originalScripts))throw Error('Original scripts changed: '+name);
 if(name==='yulee-pool-deck-paver-sealing.html'){h=h.replace('</head>',"<style id=\"hs-pool-bottom-layout\">\nbody.pool-driveway-clone .hs-local-project{width:min(1180px,calc(100% - 24px));margin:clamp(28px,4vw,48px) auto;align-items:center}\nbody.pool-driveway-clone .faq-section{padding-bottom:clamp(32px,5vw,64px)}\nbody.pool-driveway-clone .faq-section .section-heading{max-width:980px}\nbody.pool-driveway-clone .social-icons{padding:4px clamp(12px,4vw,48px)}\nbody.pool-driveway-clone .site-floating-quote.hs-pool-lower-hide{opacity:0!important;visibility:hidden!important;pointer-events:none!important}\n@media(max-width:760px){body.pool-driveway-clone .hs-local-project{width:calc(100% - 24px);margin:28px auto}body.pool-driveway-clone .faq-section{padding-bottom:32px}body.pool-driveway-clone .site-footer{padding-bottom:24px}}\n\nbody.pool-driveway-clone .service-article .pool-secondary-band{box-sizing:border-box!important;width:100%!important;max-width:100%!important;position:static!important;left:auto!important;right:auto!important;margin:0 auto!important;padding:0!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:18px!important;align-items:stretch!important}\nbody.pool-driveway-clone .service-article .pool-secondary-band>.article-card{box-sizing:border-box!important;min-width:0!important;max-width:none!important;display:flex!important;flex-direction:column!important;background:#f3f8fa!important;border:1px solid #cadae4!important;border-top:4px solid #168f88!important;border-radius:20px!important;padding:clamp(20px,3vw,36px)!important;box-shadow:none!important;margin:0!important}\nbody.pool-driveway-clone .service-article .pool-secondary-band>.article-card:nth-child(2){border-top-color:#157da6!important;box-shadow:none!important}\nbody.pool-driveway-clone .service-article .pool-secondary-band .eyebrow{font-size:12px!important;line-height:1.4!important;letter-spacing:.1em!important;font-weight:800!important;color:#075782!important;margin:0 0 12px!important}\nbody.pool-driveway-clone .service-article .pool-secondary-band h2{font-size:clamp(25px,2.4vw,34px)!important;line-height:1.18!important;letter-spacing:-.025em!important;color:#0b2d4a!important;margin:0 0 16px!important;overflow-wrap:break-word!important}\nbody.pool-driveway-clone .service-article .pool-secondary-band h3{font-size:18px!important;line-height:1.35!important;color:#0b2d4a!important;margin:20px 0 8px!important}\nbody.pool-driveway-clone .service-article .pool-secondary-band p:not(.eyebrow){color:#30495d!important;font-size:16px!important;line-height:1.65!important;margin:0!important}\n@media(min-width:761px) and (max-width:900px){body.pool-driveway-clone .service-article .pool-secondary-band{width:calc(100% - 40px)!important}}\n@media(max-width:760px){body.pool-driveway-clone .service-article .pool-secondary-band{grid-template-columns:1fr!important;gap:14px!important;margin:0 auto!important}body.pool-driveway-clone .service-article .pool-secondary-band>.article-card{padding:20px!important;border-radius:16px!important}body.pool-driveway-clone .service-article .pool-secondary-band h2{font-size:25px!important}}\n</style>"+'\n</head>');h=h.replace('</body>',"<script id=\"hs-pool-bottom-layout-script\">\n(function(){var box=document.querySelector('.site-floating-quote'),start=document.querySelector('.lc-inline-resources')||document.querySelector('.hs-local-project');var band=document.querySelector('.pool-secondary-band');if(!box||!start)return;function update(){var r=band&&band.getBoundingClientRect(),bandVisible=r&&r.top<window.innerHeight-80&&r.bottom>80;box.classList.toggle('hs-pool-lower-hide',start.getBoundingClientRect().top<window.innerHeight-80||!!bandVisible);}update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update,{passive:true});window.addEventListener('load',update,{once:true});})();\n</script>"+'\n</body>');}
 if(protectedFields(h)!==before)throw Error('Protected header, navigation, title, meta, H1 or schema changed: '+name);
 fs.writeFileSync(file,h);
}
if(fs.readFileSync(path.join(dir,'sitemap.xml'),'utf8')!==sitemap)throw Error('Sitemap was modified');
console.log('Verified 24 refreshed pages; exact title, metadata, canonical, H1, header/nav and schema unchanged; original sitemap unchanged.');
