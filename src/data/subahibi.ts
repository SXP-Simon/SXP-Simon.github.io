import { frames, type FrameKey } from "./frames";

export type ChapterSlug =
  "sunflower-night" | "embrace" | "bungaku" | "cyrano" | "galactic-railroad";

export interface Chapter {
  slug: ChapterSlug;
  sceneIndex: number;
  no: string;
  title: string;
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
  brand: "HelianNuits",
  bgmTitle: "夜晚的向日葵",
  bgmComposer: "松本文纪",
  bgmPath: "audio/yoru-no-himawari.mp3",
} as const;

export const CHAPTERS: readonly Chapter[] = [
  {
    slug: "sunflower-night",
    sceneIndex: 0,
    no: "I",
    title: "夜晚的向日葵",
    accent: "#f4c34d",
    tint: "#2b1d3f",
    lead: "没有太阳，有一点点星光，活着就足够了。",
    body: [
      "白天的向日葵追着太阳，夜里的向日葵在等什么？",
      "这一章收着光柱、晚霞、钢琴与从背后环住的拥抱。",
    ],
    cover: "flower-bed",
    hero: "at-sunset",
  },
  {
    slug: "embrace",
    sceneIndex: 4,
    no: "II",
    title: "我只想拥抱她",
    accent: "#ff6a4d",
    tint: "#2f1116",
    lead: "临死前，即便那只是刹那的世界，我仍感受到了她生的温暖。",
    body: [
      "世界又如何，诅咒又如何，一切都消失了又如何。",
      "在橙红色的光里向橘希实香伸出手——我只是想拥抱她，除此之外，都无所谓。",
    ],
    cover: "firelight",
    hero: "firelight",
  },
  {
    slug: "bungaku",
    sceneIndex: 3,
    no: "III",
    title: "文学少女与化学少女",
    accent: "#e0be7c",
    tint: "#281e10",
    lead: "文学不是为了胜利的学问，而是为了立于不败之地的学问。",
    body: [
      "两个少女，两种武器：一个用语言，一个用烧瓶。",
      "书页在教室地板上摊开，斜阳从窗格透进来。",
    ],
    cover: "reading-room",
    hero: "school-sky",
  },
  {
    slug: "cyrano",
    sceneIndex: 2,
    no: "IV",
    title: "西哈诺",
    accent: "#7cc4f2",
    tint: "#0e2236",
    lead: "我有一样毫无皱纹毫无斑点的东西——冠上的羽毛。",
    body: [
      "替别人写了一辈子情书，直到最后也没有说出那是自己的心意。",
      "天台的薄烟、晚霞与渐渐透明的身影。",
    ],
    cover: "blue-sky",
    hero: "dusk-roof",
  },
  {
    slug: "galactic-railroad",
    sceneIndex: 1,
    no: "V",
    title: "银河铁道之夜",
    accent: "#9aa8ff",
    tint: "#0c1033",
    lead: "我们所眼见的都是过去，而一切也都会过去。",
    body: [
      "夏夜祭典出发的夜行列车，窗外是连成一片的星座。",
      "即使你在我一米之外，我见到的也是三纳秒以前的你。",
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
    caption: "夕照下交叠的双手",
    chapters: ["sunflower-night"],
  },
  {
    id: "flower-bed",
    frame: "flower-bed",
    caption: "金色花丛间的长梦",
    chapters: ["sunflower-night"],
  },
  {
    id: "night-piano",
    frame: "night-piano",
    caption: "水面星空与钢琴",
    chapters: ["sunflower-night", "cyrano"],
  },
  {
    id: "embrace",
    frame: "embrace",
    caption: "暮光里的拥抱",
    chapters: ["sunflower-night"],
  },
  {
    id: "sunflower-roof",
    frame: "sunflower-roof",
    caption: "屋顶栏杆旁的风",
    chapters: ["sunflower-night", "bungaku"],
  },
  {
    id: "last-warmth",
    frame: "last-warmth",
    caption: "暗处最后的温热",
    chapters: ["sunflower-night"],
  },
  {
    id: "sunflowers",
    frame: "sunflowers",
    caption: "夕照中向着天空坠落",
    chapters: ["embrace"],
  },
  {
    id: "star-score",
    frame: "star-score",
    caption: "星空中的五线谱",
    chapters: ["embrace"],
  },
  {
    id: "classroom-floor",
    frame: "classroom-floor",
    caption: "午后教室地板上的指尖",
    chapters: ["embrace"],
  },
  {
    id: "firelight",
    frame: "firelight",
    caption: "橙红光影里伸出的手",
    chapters: ["embrace"],
  },
  {
    id: "paper-birds",
    frame: "paper-birds",
    caption: "羽翼与未说出口的话",
    chapters: ["embrace"],
  },
  {
    id: "reading-room",
    frame: "reading-room",
    caption: "堆满书籍的房间与光束",
    chapters: ["bungaku"],
  },
  {
    id: "on-paper",
    frame: "on-paper",
    caption: "纸面上的笔触与影子",
    chapters: ["bungaku"],
  },
  {
    id: "school-sky",
    frame: "school-sky",
    caption: "明净蓝天下的校服身影",
    chapters: ["bungaku"],
  },
  {
    id: "blue-sky",
    frame: "blue-sky",
    caption: "吹向蓝天白云的发丝",
    chapters: ["cyrano"],
  },
  {
    id: "edge-of-sight",
    frame: "edge-of-sight",
    caption: "留白中渐渐透明的身影",
    chapters: ["cyrano"],
  },
  {
    id: "dusk-roof",
    frame: "dusk-roof",
    caption: "暮色天台与铁丝网",
    chapters: ["cyrano"],
  },
  {
    id: "two-windows",
    frame: "two-windows",
    caption: "上下两扇车窗",
    chapters: ["galactic-railroad"],
  },
  {
    id: "white-wings",
    frame: "white-wings",
    caption: "穿过星轨的白鸟",
    chapters: ["galactic-railroad"],
  },
  {
    id: "train-stars",
    frame: "train-stars",
    caption: "暗处侧脸与窗外星座",
    chapters: ["galactic-railroad"],
  },
  {
    id: "train-sleep",
    frame: "train-sleep",
    caption: "摇晃车厢里的小憩",
    chapters: [],
  },
];

export const chapterBySlug = (slug: string) =>
  CHAPTERS.find(chapter => chapter.slug === slug);

export const fragmentsOf = (slug: ChapterSlug) =>
  FRAGMENTS.filter(item => item.chapters.includes(slug));

const POST_VISUAL_POOL: { frame: FrameKey; chapter: ChapterSlug }[] = [
  { frame: "dusk-roof", chapter: "cyrano" },
  { frame: "night-piano", chapter: "sunflower-night" },
  { frame: "reading-room", chapter: "bungaku" },
  { frame: "star-score", chapter: "embrace" },
  { frame: "flower-bed", chapter: "sunflower-night" },
  { frame: "classroom-floor", chapter: "embrace" },
];

export function resolvePostAtmosphere(
  postId: string,
  tags: string[] = []
): {
  frame: FrameKey;
  artwork: (typeof frames)[FrameKey];
  chapter: Chapter;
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
    chosen = { frame: "dusk-roof", chapter: "cyrano" };
  } else if (
    joined.includes("demo") ||
    joined.includes("手册") ||
    joined.includes("排版")
  ) {
    chosen = { frame: "star-score", chapter: "embrace" };
  } else if (joined.includes("welcome") || joined.includes("随笔")) {
    chosen = { frame: "flower-bed", chapter: "sunflower-night" };
  } else {
    let hash = 0;
    for (let i = 0; i < postId.length; i++) {
      hash = (hash * 31 + postId.charCodeAt(i)) >>> 0;
    }
    chosen = POST_VISUAL_POOL[hash % POST_VISUAL_POOL.length];
  }

  return {
    frame: chosen.frame,
    artwork: frames[chosen.frame],
    chapter: chapterBySlug(chosen.chapter) ?? CHAPTERS[0],
  };
}
