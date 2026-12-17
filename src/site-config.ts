import type { ImageMetadata } from "astro";
import avatar from "./assets/avatar.jpg";
import yanTangAvatar from "./assets/partners/yan-tang.png";
import codexAvatar from "./assets/partners/codex.png";

export const DOMAIN = "gianmarcocavallo.com";

type Partner = {
  name: string;
  url: string;
  avatar?: ImageMetadata;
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
    publicationName: "Yusheng Li",
    shortName: "Eason",
    jobTitle: "Algorithm Engineer",
    avatar,
  },
  location: {
    countryName: "China",
    countryCode: "CN",
    timezone: "Asia/Shanghai",
  },
  links: {
    github: "https://github.com/lyshengtr",
    email: "lyshengtr@gmail.com",
    netease: "https://music.163.com/#/artist?id=53318726",
    bilibili: "https://space.bilibili.com/686983142/upload/video",
    x: "https://x.com/lyshengtr",
  },
  /* avatar: image under src/assets/. Omit to show the name's initial. */
  partners: [
    {
      name: "Yan Tang",
      url: "https://ehehe.cn",
      email: "tangyan@tongji.edu.cn",
      avatar: yanTangAvatar,
    },
    {
      name: "Codex",
      url: "https://github.com/codex",
      email: "eason.agent@dotmail.com",
      avatar: codexAvatar,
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
