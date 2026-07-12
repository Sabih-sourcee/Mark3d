import { Capability, Industry, Printer, CaseStudy, ProofStat } from "./types";

export const capabilities: Capability[] = [
  {
    number: "01",
    title: "Metal Printing",
    description: "Precision sintering for 17-4 PH Stainless Steel, Tool Steels, and Inconel 625 components."
  },
  {
    number: "02",
    title: "Composite Printing",
    description: "Continuous Carbon Fiber reinforcement for parts with the strength of 6061 aluminum."
  },
  {
    number: "03",
    title: "Materials Library",
    description: "Advanced polymers including Onyx, Onyx ESD, and UL 94 V-0 Flame Retardant filaments."
  },
  {
    number: "04",
    title: "Eiger Software",
    description: "The world's most advanced additive manufacturing software for fleet management and simulation."
  },
  {
    number: "05",
    title: "Consultancy",
    description: "DFAM experts helping you identify parts for optimization and supply chain resilience."
  },
  {
    number: "06",
    title: "Training",
    description: "Markforged certified technical courses for operators, engineers, and manufacturing leaders."
  }
];

export const industries: Record<string, Industry> = {
  aerospace: {
    title: "Aerospace Grade Precision",
    description: "Reduce part weight by up to 60% without sacrificing structural integrity. Our Carbon Fiber reinforced parts are currently flying on commercial and military aircraft.",
    features: [
      "FAA FLAME RETARDANT MATERIALS",
      "PRECISION MACHINING REPLACEMENT"
    ],
    image: "https://lh3.googleusercontent.com/aida/AP1WRLsbbtm-MGunib3KzjUIysvhHZo90wD4llIdT2f-fBCwIF5E-Jxz5HI2G0orK1OMZra1UpT25YzA0EkgrI8muS3zTjhsyRZZAhcGwrHnMp12XJAWWzaiLEp-kA-cy95308Qbi6-ZMsB01aAEV-asoC8gRxi7fbHrYV9r0SiJ8NkduscQxcbgMdgJzwTTYGw42c1KtVj_qmhUpNlrY056RPjWUwE7ZY_wWYB6FkkZtrHumSFTnK7XlvrnDkg",
    imageAlt: "Industrial aerospace component printed with carbon fiber"
  },
  automotive: {
    title: "Automotive Rapid Tooling",
    description: "Cut production downtime with on-demand printed jigs, fixtures, and end-of-arm tooling. Achieve manufacturing agility that traditional machining can't match.",
    features: [
      "ON-DEMAND JIGS & FIXTURES",
      "WEIGHT-REDUCED END-EFFECTORS"
    ],
    image: "https://lh3.googleusercontent.com/aida/AP1WRLsdjwDdSwmnw9CcOXFRnFepefRc4Em0V2MJNUlL8IcppHrFQ3kRcBWujCwoRp0AAqX3G8_YJkgEeEHXeb3D9bgZHtaoMVmYBwpr5ZOhvQb7BTYOJ3bt9K4TR2MWCzC9gJAZe6Bt2VdJEa-5-IW9s8S3Tk-h6i6UFii6lEWvhF8SUCJb9FBeUiHy0OIUOKxJj0gnDLC3zMS5aqiy-FbuizH0Z7AI7WYZagqS8Amew-1iT-h4oMjw0OWimR0",
    imageAlt: "Automotive assembly line fixture"
  },
  "oil-gas": {
    title: "Rugged Offshore Reliability",
    description: "Print high-strength metal components in hours instead of months. Our materials are chemical and corrosion resistant, perfect for the harshest environments.",
    features: [
      "CHEMICAL & CORROSION RESISTANT",
      "OFFSHORE SPARE PARTS"
    ],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXc2yc5czSGGHwBhrGPfaacizA3h7HBMCpgLZWITMmAwja7Oc2HXgdqSE3LE6ZQIc62PkjgAmpfQ6t0wRQDX0SWRCt9FAGyT3jIKtygHg28xJsuHdefmADjOA4GkH_9pD113RZMlRYFfBrS2IkPWztnUcuWGl9WtWsbQS9RD8RY5kZ6yIGlyfhIFUVLl6Hz0OlMyBjjJX-oTuHTdwqS63y6zA4Ii0m51t4DlVuJI0H-IbJ9cGYUzpz",
    imageAlt: "Metal valve component for offshore energy"
  },
  manufacturing: {
    title: "The Digital Factory",
    description: "Digitize your inventory and print spare parts where you need them. Reduce warehouse overhead and eliminate the risk of obsolete hardware.",
    features: [
      "DIGITAL INVENTORY REDUCTION",
      "REDUCED WAREHOUSE OVERHEAD"
    ],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkm7vElJ8qaDofp8vGmzgxOZ6AOscFPzBLMjJupT4Sg0Ywk5mAtesJzFEMf2QCXSwSTE6i3OqPdbFuxh73auuTmKvSKeiEMpxJf5bOIyG3LgOP7PEoj4CHmoSr6--ltOv_uqSonXbHTxi_pYU470M_0m2d4luAV1ALFnSx2GkdBNk1T374fIsxGLd4kOcoR0UPg9OICmUXtZjjf-ygoZ-t4Q6Jp-vqwb0RreY5rqWu2g6zSzqC2ocL",
    imageAlt: "Modern production floor with 3D printers"
  },
  defense: {
    title: "Mission Critical Deployment",
    description: "Tough, lightweight parts for the most demanding field operations. Our printers are deployable in remote locations to ensure mission success.",
    features: [
      "DEPLOYABLE FIELD SYSTEMS",
      "TACTICAL EQUIPMENT GRADE"
    ],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFOKM_1OZ_XjB4X6YYV0di5pFLK-f5vKQAK3V5_eSHBHrXb7PpfEBRc5MaMmNb-d16MSTRfe0PdZZAWFLyRiElv45w44wmW_FaT6o6Zc2xYQ-UsojXCU234QUG3hlnBUB5HuHG_qINnRICObtZLdCa71zdfaaUujlf_LKvNLKQMzYjXFanJMCXuwFXwbGlywelODT7vmeaPkwFpVLfcf2uVIcUnC4X-Lp3PviGsjjZmjDOQaIwPwQ_",
    imageAlt: "Tactical equipment components"
  }
};

export const printers: Printer[] = [
  {
    name: "FX10",
    tagline: "NEXT-GEN PRODUCTION",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB55CM__OJ0EhKz6czSnRzFt1HSfu4esEzO3RIW7S5dupjk4RZT53DfGCfA8X9HuF9yQGZB_prwgMe7Gn27sm4XVpUl3Q8JwSD5ssHtbX-qpN2RxLhtnDVEB8oweJMkxlDXTUm5bcPSO9UgndoLQQJaOXCE1l2yVug25FBQkXkjYdyJByYqtc9hqIQYK8lpmHTPhKlE3OfwYIMMObFdthJkof2DiMfL8RXPLna6FI01UKgDkpZdvFc0",
    imageAlt: "FX10 industrial 3D printer in a dark studio setting",
    specs: [
      { label: "BUILD VOL", value: "375 x 300 x 300 mm" },
      { label: "SPEED", value: "2x X7 Faster" }
    ]
  },
  {
    name: "FX20",
    tagline: "ULTRA-PERFORMANCE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsuIDWJCevkEv_bQm0hw6qnJgJa2xtPY4ey3lHHBsuT32a_uIJwVkLyICCxlF1Rv5JHe1BAxkTDouNyy-vFCh2KdUHk7Fi4QLqilBBu-xQn91IAGwPpD1RAcnbyU6EfxF0GFWyBHJwFqTUlNUwUMAnEeCnXVVDJBomEJq4WWmt6IB6WwpMUcUtoei0z6NvFDYegOQ3GmhczHdqL1p2ZBAy6tyrp82yA2KExUSUsKE_vvAsDeqUUZlS",
    imageAlt: "Large-format FX20 3D printer for high-temperature materials",
    specs: [
      { label: "TEMP", value: "200°C Chamber" },
      { label: "MATERIALS", value: "ULTEM™ 9085" }
    ]
  },
  {
    name: "Metal X",
    tagline: "ATOMIC DIFFUSION",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBELqzwKyutm0qfd3wgFL98TPd9zpWu88f3fAHY3d3b9dUmYovQXaLcGjhuSyfFJfNEWysnuKOD-KTYujTUp1dpzQMA9ooZriPn3LEbdU4AAW5FQbP71w5HXe-KVq3rigLZrgFczWksz5T71_NMgJshrE6VQoNTEcR93EQnoSwnasvlp71ElprwU9Sn0MYF0CRRUOi32dpndATyymu0KlLrpQDR9udqKYIxp4WB03FpBhBESJRXYtlM",
    imageAlt: "Metal X system for industrial grade metal part production",
    specs: [
      { label: "ALLOYS", value: "Tool Steel, Inconel" },
      { label: "RESOLUTION", value: "50 Micron" }
    ]
  }
];

export const caseStudies: CaseStudy[] = [
  {
    episode: "EP.01",
    date: "2024.08.12",
    title: "Automated Gripper Optimization",
    description: "Redesigning end-of-arm tooling for a Tier 1 automotive supplier, resulting in a 40% weight reduction."
  },
  {
    episode: "EP.02",
    date: "2024.07.05",
    title: "Custom Tooling for Oil & Gas",
    description: "Deploying Metal X systems to remote offshore platforms to print obsolete spare parts on-demand."
  }
];

export const proofStats: ProofStat[] = [
  {
    target: 95,
    suffix: "%",
    label: "LEAD TIME REDUCTION"
  },
  {
    target: 1500,
    suffix: "+",
    label: "SUCCESSFUL DEPLOYMENTS"
  },
  {
    target: 82,
    suffix: "%",
    label: "COST SAVINGS PER PART"
  }
];
