export const DOMAIN = "gianmarcocavallo.com";

type Partner = {
  name: string;
  url: string;
  avatar: string;
  email?: string;
  note?: { label: string; url: string };
};

export const SITE = {
  site: {
    domain: DOMAIN,
    url: `https://${DOMAIN}/`,
  },
  author: {
    firstName: "Eason",
    lastName: "Leigh",
    fullName: "Eason Leigh",
    shortName: "Eason",
    jobTitle: "Algorithm Engineer",
  },
  location: {
    countryName: "China",
    countryCode: "CN",
    timezone: "Asia/Shanghai",
  },
  links: {
    github: "https://github.com/lyshengtr",
    repo: "https://github.com/Ladvace/astro-bento-portfolio",
    medium: "https://ladvace.medium.com/",
    dribbble: "https://dribbble.com/Ladvace_Jace",
    behance: "https://www.behance.net/Ladvace",
    email: `contact@${DOMAIN}`,
  },
  /* avatar: path under public/, e.g. "/partners/codex.png". Empty = initial. */
  partners: [
    {
      name: "Yan Tang",
      url: "https://ehehe.cn",
      email: "tangyan@tongji.edu.cn",
      avatar: "/partners/yan-tang.png",
    },
    {
      name: "Codex",
      url: "https://github.com/codex",
      note: { label: "OpenAI's coding agent", url: "https://openai.com/codex" },
      avatar: "/partners/codex.png",
    },
  ] as Partner[],
  visitedCountries: [
    "France",
    "China",
    "Italy",
    "Sri Lanka",
    "Uzbekistan",
    "Turkey",
    "Greece",
    "Malta",
    "Hungary",
    "Portugal",
    "Morocco",
    "Spain",
    "Netherlands",
    "Belgium",
  ],
  works: {
    detailPages: false, // case study page per work at /works/<id>
    descriptions: false,
  },
};
