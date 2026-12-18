import { frames, type FrameKey } from "./frames";

export type ChapterSlug =
  "sunflower-night" | "embrace" | "bungaku" | "cyrano" | "galactic-railroad";

export interface Chapter {
  slug: ChapterSlug;
  sceneIndex: number;
  no: string;
  title: string;
  jp: string;
  en: string;
  accent: string;
  tint: string;
  lead: string;
  body: string[];
  cover: FrameKey;
  hero: FrameKey;
  forceNight?: boolean;
}

export interface Fragment {
  id: string;
  frame: FrameKey;
  caption: string;
  chapters: ChapterSlug[];
}

export const STATION_META = {
  brand: "Helian Nuits",
  title: "素晴らしき日々",
  subtitle: "不連続存在の記録",
  motto: "幸福に生きよ！",
  coordinates: "35.6895N 139.6917E",
  channel: "CH.07 / HELIAN NUITS",
  bgmTitle: "夜の向日葵",
  bgmComposer: "松本文紀",
  bgmPath: "audio/yoru-no-himawari.mp3",
} as const;

export const WHISPERS: readonly string[] = [
  "ねえ、聞こえる？",
  "7月20日、世界は終わる",
  "空に還ろう",
  "わたしは、誰の夢？",
  "うさぎの穴に落ちていく",
  "鏡の中の虫たち",
  "幸福に生きよ！",
  "ここは、空の底",
  "本当のさいわいは一体何だろう",
  "語りえぬものについては、沈黙せねばならない",
  "不連続存在",
  "向日葵の坂道をのぼる",
  "——你也听见了吗？",
  "世界的界限，就是语言的界限",
  "明天也会到来",
  "信号：良好 ▂▃▅▆█",
];

export const CHAPTERS: readonly Chapter[] = [
  {
    slug: "sunflower-night",
    sceneIndex: 0,
    no: "I",
    title: "夜晚的向日葵",
    jp: "夜の向日葵",
    en: "Sunflowers in the Night",
    accent: "#f4c34d",
    tint: "#2b1d3f",
    lead: "向日葵在夜里也朝着天空。",
    body: [
      "白天的向日葵追着太阳，夜里的向日葵在等什么？",
      "这一章收着那些“明明很温柔却让人想哭”的画面：光柱、晚霞、钢琴、从背后的拥抱。没有太阳，有一点点星光，一点点希望，活着，就足够了吧。",
    ],
    cover: "flower-bed",
    hero: "at-sunset",
  },
  {
    slug: "embrace",
    sceneIndex: 4,
    no: "II",
    title: "我只想拥抱她",
    jp: "ただ、彼女を抱きしめたかった",
    en: "I Only Wanted to Hold Her",
    accent: "#ff6a4d",
    tint: "#2a0f14",
    lead: "向着天空坠落，也向着你伸出手。",
    body: [
      "有些故事从屋顶开始，在天空结束。",
      "坠落、裂缝、羽毛、红线。所有的画面都在说同一件事：在世界的边界上，临死前，即便那只是刹那的世界，我仍感受到了她生的温暖。",
    ],
    cover: "sunflowers",
    hero: "firelight",
  },
  {
    slug: "bungaku",
    sceneIndex: 3,
    no: "III",
    title: "文学少女与化学少女",
    jp: "文学少女と化学少女",
    en: "Literature Never Loses",
    accent: "#d9b77a",
    tint: "#241b10",
    lead: "文学不是为了胜利的学问，而是为了立于不败之地的学问。",
    body: [
      "两个少女，两种武器。一个用语言，一个用烧瓶。",
      "教室的地板上摊开了书，光线从窗格斜切下来。今天的实验课题是：如何用语言与意志改变世界的颜色。",
    ],
    cover: "reading-room",
    hero: "school-sky",
  },
  {
    slug: "cyrano",
    sceneIndex: 2,
    no: "IV",
    title: "西哈诺",
    jp: "シラノ",
    en: "Cyrano",
    accent: "#7cc4f2",
    tint: "#0d1d2e",
    lead: "我有一样毫无皱纹毫无斑点的东西——这就是我冠上的羽毛。",
    body: [
      "《大鼻子情圣》里的西哈诺，替别人写了一辈子情书，直到最后都没有说出那是自己的心意。",
      "这一章是关于“代言”与“沉默”的：天台薄烟、燃烧的晚霞、渐渐透明的身影——那些摘去帽尖白羽却依旧骄傲的人。",
    ],
    cover: "blue-sky",
    hero: "dusk-roof",
  },
  {
    slug: "galactic-railroad",
    sceneIndex: 1,
    no: "V",
    title: "银河铁道之夜",
    jp: "銀河鉄道の夜",
    en: "Night on the Galactic Railroad",
    accent: "#9aa8ff",
    tint: "#090b2a",
    lead: "“可是，真正的幸福究竟是什么呢？”",
    body: [
      "宫泽贤治写的那列火车，从夏夜的祭典出发，开往天鹅座、天蝎座和南十字星。",
      "即使你在我一米之外，我见到的也是三纳秒以前的你。我们所眼见的都是过去，而一切，也都会过去。",
    ],
    cover: "two-windows",
    hero: "white-wings",
    forceNight: true,
  },
];

export const FRAGMENTS: readonly Fragment[] = [
  {
    id: "at-sunset",
    frame: "at-sunset",
    caption: "光柱落下的那一刻，我们牵着手。",
    chapters: ["sunflower-night"],
  },
  {
    id: "flower-bed",
    frame: "flower-bed",
    caption: "躺在向日葵里做一个很长的夏天的梦。",
    chapters: ["sunflower-night"],
  },
  {
    id: "night-piano",
    frame: "night-piano",
    caption: "对着银河弹琴，琴声落进水面的星空。",
    chapters: ["sunflower-night", "cyrano"],
  },
  {
    id: "embrace",
    frame: "embrace",
    caption: "从背后抱住你。哪怕世界就要结束。",
    chapters: ["sunflower-night"],
  },
  {
    id: "sunflower-roof",
    frame: "sunflower-roof",
    caption: "屋顶的风翻开了书页。",
    chapters: ["sunflower-night", "bungaku"],
  },
  {
    id: "last-warmth",
    frame: "last-warmth",
    caption: "镜子的两面，最后一点温热。",
    chapters: ["sunflower-night"],
  },
  {
    id: "sunflowers",
    frame: "sunflowers",
    caption: "向着天空坠落。",
    chapters: ["embrace"],
  },
  {
    id: "star-score",
    frame: "star-score",
    caption: "五线谱铺成的铁轨，通往星星。",
    chapters: ["embrace"],
  },
  {
    id: "classroom-floor",
    frame: "classroom-floor",
    caption: "夏日午后，地板很凉，指尖很暖。",
    chapters: ["embrace"],
  },
  {
    id: "firelight",
    frame: "firelight",
    caption: "在裂开的世界里伸出手。",
    chapters: ["embrace"],
  },
  {
    id: "paper-birds",
    frame: "paper-birds",
    caption: "羽毛、红线，与没说出口的话。",
    chapters: ["embrace"],
  },
  {
    id: "reading-room",
    frame: "reading-room",
    caption: "文学少女与化学少女的秘密实验。",
    chapters: ["bungaku"],
  },
  {
    id: "on-paper",
    frame: "on-paper",
    caption: "手牵着手，跳过所有的不安。",
    chapters: ["bungaku"],
  },
  {
    id: "school-sky",
    frame: "school-sky",
    caption: "风很大的那天，天空蓝得过分。",
    chapters: ["bungaku"],
  },
  {
    id: "blue-sky",
    frame: "blue-sky",
    caption: "把烟吐向天空，像在跟谁打暗号。",
    chapters: ["cyrano"],
  },
  {
    id: "edge-of-sight",
    frame: "edge-of-sight",
    caption: "渐渐变白、渐渐透明。",
    chapters: ["cyrano"],
  },
  {
    id: "dusk-roof",
    frame: "dusk-roof",
    caption: "铁丝网外是燃烧的晚霞。",
    chapters: ["cyrano"],
  },
  {
    id: "two-windows",
    frame: "two-windows",
    caption: "Down the Rabbit-Hole —— 列车驶入光里。",
    chapters: ["galactic-railroad"],
  },
  {
    id: "white-wings",
    frame: "white-wings",
    caption: "燕子掠过满月，星轨在旋转。",
    chapters: ["galactic-railroad"],
  },
  {
    id: "train-stars",
    frame: "train-stars",
    caption: "窗外是夏季大三角。",
    chapters: ["galactic-railroad"],
  },
  {
    id: "train-sleep",
    frame: "train-sleep",
    caption: "在摇晃的车厢里，靠着彼此睡着了。",
    chapters: [],
  },
];

export const chapterBySlug = (slug: string) =>
  CHAPTERS.find(chapter => chapter.slug === slug);

export const fragmentsOf = (slug: ChapterSlug) =>
  FRAGMENTS.filter(item => item.chapters.includes(slug));

/** Assign a deterministic atmospheric cover frame & chapter accent for blog posts */
const POST_VISUAL_POOL: { frame: FrameKey; chapter: ChapterSlug }[] = [
  { frame: "dusk-roof", chapter: "cyrano" },
  { frame: "night-piano", chapter: "sunflower-night" },
  { frame: "reading-room", chapter: "bungaku" },
  { frame: "two-windows", chapter: "galactic-railroad" },
  { frame: "school-sky", chapter: "bungaku" },
  { frame: "star-score", chapter: "embrace" },
];

export function resolvePostAtmosphere(
  postId: string,
  tags: string[] = []
): {
  frame: FrameKey;
  artwork: (typeof frames)[FrameKey];
  chapter: Chapter;
  signal: number;
} {
  const joined = `${postId} ${tags.join(" ")}`.toLowerCase();
  let chosen = POST_VISUAL_POOL[0];

  if (
    joined.includes("agent") ||
    joined.includes("架构") ||
    joined.includes("plugin")
  ) {
    chosen = { frame: "reading-room", chapter: "bungaku" };
  } else if (
    joined.includes("antigravity") ||
    joined.includes("google") ||
    joined.includes("风控")
  ) {
    chosen = { frame: "white-wings", chapter: "galactic-railroad" };
  } else if (
    joined.includes("demo") ||
    joined.includes("手册") ||
    joined.includes("排版")
  ) {
    chosen = { frame: "school-sky", chapter: "bungaku" };
  } else if (joined.includes("welcome") || joined.includes("随笔")) {
    chosen = { frame: "flower-bed", chapter: "sunflower-night" };
  } else {
    let hash = 0;
    for (let i = 0; i < postId.length; i++) {
      hash = (hash * 31 + postId.charCodeAt(i)) >>> 0;
    }
    chosen = POST_VISUAL_POOL[hash % POST_VISUAL_POOL.length];
  }

  let sigHash = 0;
  for (let i = 0; i < postId.length; i++) sigHash += postId.charCodeAt(i);
  const signal = 3 + (sigHash % 3); // 3..5 bars

  return {
    frame: chosen.frame,
    artwork: frames[chosen.frame],
    chapter: chapterBySlug(chosen.chapter) ?? CHAPTERS[0],
    signal,
  };
}
