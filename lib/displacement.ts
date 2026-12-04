/* eslint-disable @typescript-eslint/no-explicit-any -- PixiJS 5's bundled types do not expose the filter internals used here. */
import type * as PixiNamespace from "pixi.js";
import {
  easeInCubic,
  easeInOutQuart,
  easeInOutSine,
  linear,
  tween,
} from "./tween";

type Pixi = typeof PixiNamespace;

/**
 * Port of the original site's PixiJS image effect. The original bundle used
 * PixiJS 5.3.0 and anime.js; the same values, order and easing are kept here.
 */
export class DisplacementImage {
  private P: any;
  readonly container: HTMLElement;
  readonly viewport: HTMLElement;
  readonly imageOriginalWidth: number;
  readonly imageOriginalHeight: number;
  readonly images: string[];
  readonly isSlideshow: boolean;
  readonly app: any;
  readonly sprites: any[];
  readonly noiseMap: any;
  readonly displacementFilter: any;
  readonly scale: any;
  readonly mapDirection: number[][];
  count = 0;
  isActive = false;
  distortion = 2500;
  interval = 0;

  private intervalId: ReturnType<typeof setInterval> | null = null;
  private cancels: Array<() => void> = [];
  private destroyed = false;

  constructor(
    PIXI: Pixi,
    container: HTMLElement,
    viewport: HTMLElement,
    isSlideshow = false
  ) {
    this.P = PIXI;
    this.container = container;
    this.viewport = viewport;
    this.imageOriginalWidth = Number(container.getAttribute("data-width")) || 1;
    this.imageOriginalHeight =
      Number(container.getAttribute("data-height")) || 1;
    this.images = (container.getAttribute("data-images") || "")
      .split(",")
      .filter(Boolean);
    this.isSlideshow = isSlideshow;

    for (let i = this.images.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const image = this.images[i];
      this.images[i] = this.images[j];
      this.images[j] = image;
    }

    const P = this.P;

    this.app = new P.Application({
      width: this.imageOriginalWidth,
      height: this.imageOriginalHeight,
      resolution: 1,
    });

    this.sprites = this.images.map((url) => P.Sprite.from(url));
    this.noiseMap = P.Sprite.from("/images/noise.jpg");
    this.displacementFilter = new P.filters.DisplacementFilter(this.noiseMap);
    this.count = 0;
    this.scale = new P.Point(0, 0);
    this.isActive = false;
    this.displacementFilter.scale = this.scale;
    this.app.stage.filters = [this.displacementFilter];
    this.noiseMap.texture.baseTexture.wrapMode = P.WRAP_MODES.REPEAT;
    this.noiseMap.anchor.x = 0.5;
    this.noiseMap.anchor.y = 0.5;
    this.noiseMap.scale.y = 10;
    this.noiseMap.scale.x = 10;
    this.mapDirection = [
      [-1, -1],
      [-1, 1],
      [1, -1],
    ];

    this.sprites.forEach((sprite) => {
      sprite.anchor.x = 0.5;
      sprite.anchor.y = 0.5;
      sprite.x = this.app.screen.width / 2;
      sprite.y = this.app.screen.height / 2;
      sprite.alpha = 0;
      this.app.stage.addChild(sprite);
    });

    this.sprites[0].alpha = 1;
    this.app.stage.addChild(this.noiseMap);
    this.viewport.appendChild(this.app.view);

    this.distortion = 2500;
    this.interval = Number(container.getAttribute("data-interval")) || 0;
    window.addEventListener("resize", this.resize, false);
    this.resize();
  }

  private run(
    duration: number,
    easing: (t: number) => number,
    onUpdate: (progress: number) => void,
    options: { delay?: number; onComplete?: () => void } = {}
  ) {
    if (this.destroyed) return;
    this.cancels.push(
      tween({
        duration,
        delay: options.delay,
        easing,
        onUpdate,
        onComplete: options.onComplete,
      })
    );
  }

  private randomDirection() {
    return this.mapDirection[Math.floor(Math.random() * this.mapDirection.length)];
  }

  resize = () => {
    if (this.destroyed) return;
    let width = this.container.offsetWidth;
    let height =
      (this.imageOriginalHeight / this.imageOriginalWidth) *
      this.container.offsetWidth;

    if (height < this.container.offsetHeight) {
      height = this.container.offsetHeight;
      width =
        (this.imageOriginalWidth / this.imageOriginalHeight) *
        this.container.offsetHeight;
    }

    this.viewport.style.width = `${width}px`;
    this.viewport.style.height = `${height}px`;
    this.noiseMap.x = this.app.screen.width / 2;
    this.noiseMap.y = this.app.screen.height / 2;
  };

  init() {
    if (this.interval > 0) {
      this.intervalId = setInterval(() => this.transitImage(), this.interval);
    }
    this.initialTransit();
  }

  initialTransit() {
    if (this.destroyed) return;
    const direction = this.randomDirection();

    const startScaleX = this.scale.x;
    const startScaleY = this.scale.y;
    const target = this.distortion / 10;

    this.run(1500, easeInCubic, (progress) => {
      this.scale.x = startScaleX + (target - startScaleX) * progress;
      this.scale.y = startScaleY + (target - startScaleY) * progress;
    });

    const startX = this.noiseMap.x;
    const startY = this.noiseMap.y;

    this.isActive = true;
    this.container.classList.remove("initial");

    this.run(
      3000,
      easeInOutQuart,
      (progress) => {
        this.noiseMap.x = startX + 1500 * direction[0] * progress;
        this.noiseMap.y = startY + 1500 * direction[1] * progress;
      },
      {
        onComplete: () => {
          this.isActive = false;
        },
      }
    );

    if (this.isSlideshow && this.sprites[0]) {
      this.sprites[0].scale.set(1, 1);
      const start = 1;
      this.run(
        this.interval,
        linear,
        (progress) => {
          const value = start + 0.1 * progress;
          this.sprites[0].scale.set(value, value);
        },
        { delay: 1000 }
      );
    }
  }

  transitImage() {
    if (this.destroyed) return;
    const direction = this.randomDirection();

    const startScaleX = this.scale.x;
    const startScaleY = this.scale.y;
    const target = this.distortion / 10;

    this.run(1500, easeInCubic, (progress) => {
      this.scale.x = startScaleX + (target - startScaleX) * progress;
      this.scale.y = startScaleY + (target - startScaleY) * progress;
    });

    const startX = this.noiseMap.x;
    const startY = this.noiseMap.y;

    this.run(
      3000,
      easeInOutQuart,
      (progress) => {
        this.noiseMap.x = startX + 1500 * direction[0] * progress;
        this.noiseMap.y = startY + 1500 * direction[1] * progress;
      },
      {
        onComplete: () => {
          this.isActive = false;
          this.container.classList.remove("animating");
        },
      }
    );

    const current = this.count;
    const next = this.count + 1 >= this.sprites.length ? 0 : this.count + 1;

    this.run(1000, easeInOutSine, (progress) => {
      this.sprites[current].alpha = 1 - progress;
    }, { delay: 1250 });

    this.run(1000, easeInOutSine, (progress) => {
      this.sprites[next].alpha = progress;
    }, { delay: 1250 });

    this.sprites[next].scale.set(1, 1);
    this.run(
      this.interval,
      linear,
      (progress) => {
        const value = 1 + 0.1 * progress;
        this.sprites[next].scale.set(value, value);
      },
      { delay: 1000 }
    );

    this.count = next;
    this.container.classList.add("animating");
  }

  destroy() {
    this.destroyed = true;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.cancels.forEach((cancel) => cancel());
    this.cancels = [];
    window.removeEventListener("resize", this.resize, false);
    try {
      this.app.destroy(true, { children: true });
    } catch {
      // The app can already be gone during a fast refresh.
    }
  }
}
