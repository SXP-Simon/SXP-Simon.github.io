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
      "向日葵追寻太阳，是在花开之前；一旦开花了，便再也不会追着太阳。",
      "如初春雪、暮春樱、夏晚荷、秋寒叶——这曲，是为一切不合时宜者而作。",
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
      "世界又如何，补偿又如何，高岛又如何，诅咒与死亡又如何。",
      "我想拥抱她，只想拥抱橘希实香——除此之外，都无所谓。",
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
      "化学用来击溃眼前的恶意，文学用来守住镜中不曾崩塌的自我。",
      "橘希实香与高岛柘榴在荒诞的日常里并肩而立——所以，才能继续战斗。",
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
      "诗人、剑客、哲学家，也是空气动力学的先驱——口袋里永远藏着寄给梦中情人的信。",
      "烟、天台与轻飘飘的衣服，水上由岐站在世界的界限边，把假戏唱成了真。",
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
      "横跨天河的织女、牛郎与天津四连成夏季大三角，列车载着乔万尼与康帕内拉驶向天空的终境。",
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
    caption: "「在这片长长的天空下，到此就要告别了。」",
    chapters: ["sunflower-night"],
  },
  {
    id: "flower-bed",
    frame: "flower-bed",
    caption: "「向日葵一旦开花了，就再也不会追着太阳了。」",
    chapters: ["sunflower-night"],
  },
  {
    id: "night-piano",
    frame: "night-piano",
    caption: "「这曲《梦幻的鱼》，为一切不合时宜者而作。」",
    chapters: ["sunflower-night", "cyrano"],
  },
  {
    id: "embrace",
    frame: "embrace",
    caption: "「没有太阳，有一点点星光，活着就足够了吧。」",
    chapters: ["sunflower-night"],
  },
  {
    id: "sunflower-roof",
    frame: "sunflower-roof",
    caption: "「夜晚的向日葵，存在的理由又是什么呢？」",
    chapters: ["sunflower-night", "bungaku"],
  },
  {
    id: "last-warmth",
    frame: "last-warmth",
    caption: "「即便只是布景般残缺的梦，与你共度的仍是素晴らしき日々。」",
    chapters: ["sunflower-night"],
  },
  {
    id: "sunflowers",
    frame: "sunflowers",
    caption: "「天空会被漫天不安的言语填满。」",
    chapters: ["embrace"],
  },
  {
    id: "star-score",
    frame: "star-score",
    caption: "「真正注视过我的，只有救世主大人而已。」",
    chapters: ["embrace"],
  },
  {
    id: "classroom-floor",
    frame: "classroom-floor",
    caption: "「什么都不剩又如何——世界亦然，我亦然，希实香亦然。」",
    chapters: ["embrace"],
  },
  {
    id: "firelight",
    frame: "firelight",
    caption: "「临死前，即便那只是刹那的世界，我仍感受到了她生的温暖。」",
    chapters: ["embrace"],
  },
  {
    id: "paper-birds",
    frame: "paper-birds",
    caption: "「那既不是生也不是死，仅仅是极致与终焉——终之空。」",
    chapters: ["embrace"],
  },
  {
    id: "reading-room",
    frame: "reading-room",
    caption: "「凭文学是无法打败敌人的，但文学是不会输的。」",
    chapters: ["bungaku"],
  },
  {
    id: "on-paper",
    frame: "on-paper",
    caption: "「文学不是为了胜利的学问，而是为了立于不败之地的学问。」",
    chapters: ["bungaku"],
  },
  {
    id: "school-sky",
    frame: "school-sky",
    caption: "「因为不会输，所以我才能继续战斗下去。」",
    chapters: ["bungaku"],
  },
  {
    id: "blue-sky",
    frame: "blue-sky",
    caption: "「好女人要有的是，烟、天台，还有轻飘飘的衣服。」",
    chapters: ["cyrano"],
  },
  {
    id: "edge-of-sight",
    frame: "edge-of-sight",
    caption: "「我有一样毫无皱纹毫无斑点的东西——我冠上的羽毛。」",
    chapters: ["cyrano"],
  },
  {
    id: "dusk-roof",
    frame: "dusk-roof",
    caption: "「世界的界限在哪里呢？在尽头的再尽头吗？」",
    chapters: ["cyrano"],
  },
  {
    id: "two-windows",
    frame: "two-windows",
    caption: "「康帕内拉，不管走到多远，我们都一起去吧。」",
    chapters: ["galactic-railroad"],
  },
  {
    id: "white-wings",
    frame: "white-wings",
    caption: "「我将乘着银河铁道的列车，去往天空的终境。」",
    chapters: ["galactic-railroad"],
  },
  {
    id: "train-stars",
    frame: "train-stars",
    caption: "「当夏季大三角闪耀之时，世界将与天空相遇。」",
    chapters: ["galactic-railroad"],
  },
  {
    id: "train-sleep",
    frame: "train-sleep",
    caption: "「无论多么幸福的时光都会终结，但人啊，幸福に生きよ！」",
    chapters: ["galactic-railroad"],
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
