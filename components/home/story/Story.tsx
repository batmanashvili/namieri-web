/* eslint-disable @next/next/no-img-element -- renders are pre-sized WebP layers positioned by engine.ts */
import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { TrackedButton } from "@/components/ui/TrackedButton";
import { PRODUCT_HREF } from "@/content/navigation";
import { availableSizes, findSize, isAvailable, nutritionPer100g } from "@/content/product";
import { storyFont } from "@/lib/fonts";
import { formatPrice } from "@/lib/format";
import { StoryEngine } from "./StoryEngine";
import "@/styles/story.css";

/**
 * The opening of the landing page, told by scrolling: a day of light on the cup,
 * the label up close, then the spoon in the yogurt and the lid. All text is server
 * rendered; engine.ts only moves and draws. With reduced motion each scene is one
 * still screen (see styles/story.css).
 */
export function Story() {
  const t = useTranslations("Home.story");
  const locale = useLocale();
  const tub = findSize("tub-500");
  return (
    <>
      <Scene id="hero" screens={4.4} next={t("next")}>
        <canvas data-part="day" aria-hidden="true" />
        <div data-part="clock" className="story-gold" aria-hidden="true">
          05:00
        </div>
        <Caption from={-1} to={0.07} at="side" first>
          <h1 id="hero-title" className="story-title">
            {t("day.dawn")}
          </h1>
          <p>{t("day.dawnText")}</p>
          <Order section="hero" />
        </Caption>
        <Caption from={0.12} to={0.32} at="side">
          <h2 className="story-title">{t("day.morning")}</h2>
          <p>{t("day.morningText")}</p>
        </Caption>
        <Caption from={0.4} to={0.58} at="side">
          <h2 className="story-title">{t("day.noon")}</h2>
        </Caption>
        <Caption from={0.65} to={0.79} at="side">
          <h2 className="story-title">{t("day.evening")}</h2>
        </Caption>
        <Caption from={0.84} to={2} at="side">
          <h2 className="story-title">{t("day.night")}</h2>
        </Caption>
        <button type="button" data-part="now">
          {t("now")} <span data-part="now-time" />
        </button>
      </Scene>

      <Scene id="label" screens={4.8} next={t("next")}>
        <Sparks />
        <div data-part="turn">
          <i className="story-glow" />
          <i className="story-floor" />
          <i className="story-shadow" />
          <i className="story-contact" />
          <canvas data-part="turn-canvas" width={720} height={720} aria-hidden="true" />
          <img data-part="back" src="/story/back.webp" alt={t("label.alt")} loading="lazy" />
        </div>
        <div data-part="dim" />
        <Caption from={-1} to={0.13} at="top">
          <h2 id="label-title" className="story-title">
            {t("label.back")}
          </h2>
          <p>{t("label.backText")}</p>
        </Caption>
        <Caption from={0.2} to={0.4} at="bottom">
          <h2 className="story-title">{t("label.ingredients")}</h2>
        </Caption>
        <Caption from={0.47} to={0.66} at="bottom">
          <ul className="story-numbers">
            <li>
              <b className="story-gold">
                {nutritionPer100g.proteinG}
                <i>{t("label.grams")}</i>
              </b>
              {t("label.protein")}
            </li>
            <li>
              <b className="story-gold">
                {nutritionPer100g.fatG}
                <i>{t("label.grams")}</i>
              </b>
              {t("label.fat")}
            </li>
            <li>
              <b className="story-gold">{nutritionPer100g.energyKcal}</b>
              {t("label.kcal")}
            </li>
          </ul>
          <p>{t("label.per100")}</p>
        </Caption>
        <Caption from={0.73} to={2} at="top" final>
          <h2 className="story-title">{t("label.front")}</h2>
          <p>{t("label.frontText")}</p>
          {tub && isAvailable(tub) && (
            <span className="story-gold story-price">
              {formatPrice(tub.fallbackPriceGel, locale)}
            </span>
          )}
          <Order section="label" />
        </Caption>
      </Scene>

      <Scene id="spoon" screens={3.3} next={t("next")}>
        <div className="story-halo" />
        <Sparks />
        <div data-part="cup">
          <img data-part="rim" src="/story/rim.webp" alt="" loading="lazy" />
          <canvas data-part="yogurt" width={1280} height={1280} aria-hidden="true" />
          <img data-part="spoon" src="/story/spoon.webp" alt="" loading="lazy" />
          <img data-part="lid" src="/story/lid.webp" alt={t("spoon.alt")} loading="lazy" />
        </div>
        <Caption from={-1} to={0.16} at="top" dark>
          <h2 id="spoon-title" className="story-title">
            {t("spoon.draw")}
          </h2>
          <p>
            <span className="story-mouse">{t("spoon.mouse")}</span>
            <span className="story-touch">{t("spoon.touch")}</span>
          </p>
        </Caption>
        <Caption from={0.46} to={0.66} at="center">
          <h2 className="story-title">{t("spoon.trace")}</h2>
        </Caption>
        <Caption from={0.86} to={2} at="center" final>
          <h2 className="story-title">{t("spoon.rest")}</h2>
          <ul className="story-prices">
            {[...availableSizes].reverse().map((size) => (
              <li key={size.id}>
                {size.label[locale]}
                <b className="story-gold">{formatPrice(size.fallbackPriceGel, locale)}</b>
              </li>
            ))}
          </ul>
          <Order section="spoon" />
        </Caption>
      </Scene>
      <StoryEngine />
    </>
  );
}

function Scene({
  id,
  screens,
  next,
  children,
}: {
  id: "hero" | "label" | "spoon";
  /** Scroll length in screens. */
  screens: number;
  next: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-surface="navy"
      aria-labelledby={`${id}-title`}
      className={`story ${storyFont.variable}`}
    >
      <div data-part="track" style={{ height: `${screens * 100}svh` }}>
        <div data-part="stage">
          {children}
          <button type="button" data-part="next">
            {next} <span aria-hidden="true">↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}

/** Text shown between two points of its scene's scroll (0 to 1). */
function Caption({
  from,
  to,
  at,
  first = false,
  final = false,
  dark = false,
  children,
}: {
  from: number;
  to: number;
  at: "side" | "top" | "bottom" | "center";
  /** Visible before JavaScript runs. */
  first?: boolean;
  /** The one shown with reduced motion. */
  final?: boolean;
  /** Dark text, for the yogurt background. */
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`story-say story-${at}`}
      data-from={from}
      data-to={to}
      data-first={first || undefined}
      data-final={final || undefined}
      data-dark={dark || undefined}
    >
      {children}
    </div>
  );
}

function Order({ section }: { section: string }) {
  const t = useTranslations("Common");
  return (
    <TrackedButton
      href={PRODUCT_HREF}
      event="cta_order_click"
      params={{ section }}
      className="story-order"
    >
      {t("orderNow")}
    </TrackedButton>
  );
}

/** Small drifting gold lights. Fixed pseudo-random values, so server and client match. */
const sparks = Array.from({ length: 46 }, (_, i) => {
  const r = (n: number) => {
    const s = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453;
    return s - Math.floor(s);
  };
  const size = `${(1.4 + 2.2 * r(2)).toFixed(1)}px`;
  return {
    left: `${(100 * r(0)).toFixed(1)}%`,
    top: `${(40 + 58 * r(1)).toFixed(1)}%`,
    width: size,
    height: size,
    animationDuration: `${(7 + 8 * r(3)).toFixed(1)}s`,
    animationDelay: `-${(15 * r(4)).toFixed(1)}s`,
  };
});

function Sparks() {
  return (
    <div className="story-sparks" aria-hidden="true">
      {sparks.map((style, i) => (
        <i key={i} style={style} />
      ))}
    </div>
  );
}
