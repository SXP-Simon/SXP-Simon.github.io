import { gsap } from "gsap";
import { scenes } from "@/data/broadcast";
import type { FrameKey } from "@/data/frames";

import type { DreamLandscape } from "./dream-landscape";

// Background music stays off until the visitor asks for it, and plays quietly.
const MUSIC_VOLUME = 0.22;
const FADE_MS = 1200;

class NightBroadcast extends HTMLElement {
  private verseTimer?: number;
  private waitingControl?: HTMLElement;
  private lastStep = -Infinity;
  private revision = 0;
  private index = 0;
  private line = 0;
  private reading = false;
  private listener?: AbortController;
  private reveal?: gsap.core.Tween;
  private playing = false;
  private fade?: number;
  private get reduced() {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  private element<T extends HTMLElement = HTMLElement>(name: string) {
    return this.querySelector<T>(`[data-${name}]`)!;
  }

  connectedCallback() {
    this.listener = new AbortController();
    const { signal } = this.listener;
    this.addEventListener("click", this.clickControl, { signal });
    this.addEventListener(
      "keydown",
      event => {
        if (
          event.repeat &&
          ["Enter", " ", "ArrowLeft", "ArrowRight"].includes(event.key) &&
          this.element("stage").contains(event.target as Node)
        ) {
          event.preventDefault();
          return;
        }
        if (!this.reading) return;
        if (event.key === "Escape") this.leaveStory();
        if (
          !this.element("stage").contains(event.target as Node) ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey
        )
          return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          this.step(1);
        } else if (event.key === "ArrowLeft" && this.line > 0) {
          event.preventDefault();
          this.step(-1);
        }
      },
      { signal }
    );
    matchMedia("(prefers-reduced-motion: reduce)").addEventListener(
      "change",
      () => {
        if (this.reduced) {
          this.resetMotion();
          if (
            this.reading &&
            this.element("stage").hasAttribute("data-sunflower")
          )
            this.renderLine(true);
        }
      },
      { signal }
    );
    if (!this.reduced) this.revealTitle();

    const sceneParam = new URLSearchParams(window.location.search).get("scene");
    if (sceneParam !== null) {
      const parsed = Number.parseInt(sceneParam, 10);
      if (
        !Number.isNaN(parsed) &&
        parsed >= 0 &&
        parsed < scenes.length &&
        parsed !== 0
      ) {
        this.tune(parsed);
      }
    }
  }

  disconnectedCallback() {
    this.revision++;
    this.setWaiting();
    this.listener?.abort();
    this.resetMotion();
    this.stopAudio();
  }

  private resetMotion() {
    this.reveal?.revert();
    window.clearTimeout(this.verseTimer);
  }

  private revealTitle() {
    this.reveal?.revert();
    this.reveal = gsap.fromTo(
      this.element("heading").children,
      {
        yPercent: 12,
        clipPath: "inset(0 0 94% 0)",
        opacity: 0.25,
      },
      {
        yPercent: 0,
        clipPath: "inset(-10% -10% -10% -10%)",
        opacity: 1,
        duration: 0.52,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity,clipPath",
      }
    );
  }

  private clickControl = (event: MouseEvent) => {
    const button = (event.target as Element).closest<HTMLButtonElement>(
      "button"
    );
    if (!button || !this.contains(button)) return;
    const control = button.dataset;
    if ("chapter" in control) this.selectChapter(Number(control.chapter));
    else if ("tune" in control) {
      this.selectChapter(Number(control.tune));
      const target = this.reading
        ? this.element("next-line")
        : this.element("heading");
      target.focus({ preventScroll: true });
      this.element("stage").scrollIntoView({
        behavior: this.reduced ? "instant" : "smooth",
        block: "start",
      });
    } else if ("read" in control) this.enterStory();
    else if ("close" in control) this.leaveStory();
    else if ("nextLine" in control) this.step(1);
    else if ("back" in control) this.step(-1);
    else if ("audio" in control) void this.toggleAudio();
  };

  private selectChapter(index: number) {
    if (index !== this.index || (this.reading && this.line !== 0))
      this.tune(index);
  }

  private tune(rawIndex: number) {
    this.resetMotion();
    this.index = (rawIndex + scenes.length) % scenes.length;
    this.line = 0;
    const scene = scenes[this.index];
    this.element("stage").toggleAttribute(
      "data-cyrano",
      scene.location === "西哈诺"
    );
    this.element("stage").toggleAttribute(
      "data-literature",
      scene.cover === "reading-room"
    );
    this.element("stage").toggleAttribute(
      "data-finale",
      scene.location === "我只想拥抱她"
    );
    this.querySelectorAll<HTMLButtonElement>(
      "[data-tune], [data-chapter]"
    ).forEach(button =>
      button.setAttribute(
        "aria-pressed",
        String(
          Number(button.dataset.tune ?? button.dataset.chapter) === this.index
        )
      )
    );
    this.element("status").textContent =
      `第 ${this.index + 1} 幕，${scene.label}。`;
    const control = this.querySelector<HTMLElement>(
      `[data-chapter="${this.index}"]`
    )!;
    if (this.reading) {
      this.renderLine(false, control);
    } else {
      void this.presentFrame(scene.cover, control, () => {
        this.element("title-top").textContent = scene.title[0];
        this.element("title-bottom").textContent = scene.title[1];
        if (!this.reduced) this.revealTitle();
      });
    }
  }

  private enterStory() {
    this.resetMotion();
    this.reading = true;
    this.element("stage").toggleAttribute("data-reading", true);
    this.line = 0;
    this.element("copy").hidden = true;
    this.element("story").hidden = false;
    this.element("reading-controls").hidden = false;
    this.renderLine();
    this.element("next-line").focus({ preventScroll: true });
  }

  private leaveStory(index = this.index) {
    this.reading = false;
    this.element("stage").removeAttribute("data-sunflower");
    this.element("stage").removeAttribute("data-reading");
    this.element("story").hidden = true;
    this.element("reading-controls").hidden = true;
    this.element("copy").hidden = false;
    this.tune(index);
    this.element("read").focus({ preventScroll: true });
  }

  private setWaiting(control?: HTMLElement) {
    this.waitingControl?.removeAttribute("data-waiting");
    this.waitingControl = control;
    control?.setAttribute("data-waiting", "");
    this.element("stage").setAttribute("aria-busy", String(!!control));
  }

  private async presentFrame(
    frame: FrameKey,
    control: HTMLElement,
    revealText: (landscape: DreamLandscape) => void
  ) {
    const revision = ++this.revision;
    this.setWaiting(control);
    try {
      await customElements.whenDefined("dream-landscape");
      if (revision !== this.revision) return;
      const landscape =
        this.element("stage").querySelector<DreamLandscape>("dream-landscape")!;
      await landscape.show(frame);
      if (revision === this.revision) revealText(landscape);
    } finally {
      if (revision === this.revision) this.setWaiting();
    }
  }

  private renderLine(settled = false, control = this.element("next-line")) {
    this.resetMotion();
    const scene = scenes[this.index];
    const passage = scene.lines[this.line];
    this.element<HTMLButtonElement>("back").disabled = this.line === 0;
    this.element("next-line").querySelector("span")!.textContent =
      this.line < scene.lines.length - 1
        ? "下一句"
        : this.index === scenes.length - 1
          ? "回到开场"
          : "换一个视角";
    const verse = passage.verse;
    const turn = verse?.turn;
    const hold = turn && !settled && !this.reduced;
    const story = this.element("story");
    this.element("stage").toggleAttribute("data-sunflower", !!verse);
    const frame = turn && !hold ? turn.frame : passage.frame;
    const upcoming = scene.lines
      .slice(this.line + 1)
      .find(line => line.frame !== frame)?.frame;
    void this.presentFrame(frame, control, landscape => {
      landscape.warm(hold ? turn.frame : upcoming);
      story.dataset.frame = passage.frame;
      story.dataset.voice = passage.speaker ?? "";
      this.element("speaker").textContent = passage.speaker ?? "";
      this.element("speaker").hidden = !passage.speaker;
      const line = this.element("line");
      if (verse) {
        story.dataset.placement = verse.placement;
        const phrases = verse.phrases.map((text, i) => {
          const phrase = document.createElement("span");
          phrase.textContent = text;
          phrase.toggleAttribute("data-awaiting", !!hold && i >= turn.after);
          return phrase;
        });
        line.replaceChildren(...phrases);
        if (hold) {
          this.verseTimer = window.setTimeout(() => {
            void this.presentFrame(
              turn.frame,
              this.element("next-line"),
              landscape => {
                landscape.warm(upcoming);
                for (const phrase of phrases)
                  phrase.removeAttribute("data-awaiting");
              }
            );
          }, turn.pause);
        }
        return;
      }
      delete story.dataset.placement;
      line.textContent = passage.text;
      if (!this.reduced) {
        this.reveal?.revert();
        this.reveal = gsap.fromTo(
          this.element("line"),
          { opacity: 0.4, y: 4 },
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
            clearProps: "transform,opacity",
          }
        );
      }
    });
  }

  private step(direction: -1 | 1) {
    const now = performance.now();
    if (!this.reading || this.waitingControl || now - this.lastStep < 240)
      return;
    if (direction === -1 && this.line === 0) return;
    this.lastStep = now;
    const button = this.element(direction === 1 ? "next-line" : "back");
    if (!this.reduced) {
      button
        .querySelector("svg")
        ?.animate(
          [
            { transform: "translateX(0)" },
            { transform: `translateX(${direction * 4}px)` },
            { transform: "translateX(0)" },
          ],
          { duration: 220, easing: "ease-out" }
        );
    }
    if (direction === -1) {
      this.line--;
      this.renderLine(true, button);
      return;
    }
    if (this.line < scenes[this.index].lines.length - 1) {
      this.line++;
      this.renderLine();
    } else if (this.index === scenes.length - 1) {
      this.leaveStory(0);
    } else {
      this.tune(this.index + 1);
    }
  }

  private get music() {
    return this.querySelector<HTMLAudioElement>("[data-music]")!;
  }

  private fadeTo(target: number, done?: () => void) {
    window.cancelAnimationFrame(this.fade ?? 0);
    const music = this.music;
    const from = music.volume;
    const start = performance.now();
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / FADE_MS);
      music.volume = from + (target - from) * t;
      if (t < 1) this.fade = window.requestAnimationFrame(frame);
      else done?.();
    };
    this.fade = window.requestAnimationFrame(frame);
  }

  private async toggleAudio() {
    if (this.playing) {
      this.stopAudio(true);
      return;
    }
    const music = this.music;
    this.playing = true;
    this.audioLabel(true);
    music.volume = 0;
    try {
      await music.play();
      if (this.playing) this.fadeTo(MUSIC_VOLUME);
      else music.pause();
    } catch {
      this.stopAudio();
      this.element("status").textContent = "当前浏览器无法播放背景音乐。";
    }
  }

  private audioLabel(on: boolean) {
    const button = this.element("audio");
    button.setAttribute("aria-pressed", String(on));
    button.setAttribute("aria-label", on ? "暂停背景音乐" : "播放背景音乐");
    button.title = `${button.getAttribute("aria-label")} · 松本文紀《夜の向日葵》`;
  }

  private stopAudio(gently = false) {
    this.playing = false;
    this.audioLabel(false);
    const music = this.music;
    if (!music) return;
    if (gently && !this.reduced && !music.paused)
      this.fadeTo(0, () => {
        if (!this.playing) music.pause();
      });
    else {
      window.cancelAnimationFrame(this.fade ?? 0);
      music.pause();
    }
  }
}

if (!customElements.get("night-broadcast"))
  customElements.define("night-broadcast", NightBroadcast);
