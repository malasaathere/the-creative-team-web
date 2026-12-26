import { vars } from "@/lib/utils";

/** The "en." mark, traced from the studio's logo file, without its blue dot. */
const MARK =
  "M151.85 63.10L151.80 32.25L151.75 32.20L151.75 31.35L151.45 28.80L150.85 26.05L150.25 24.10L149.30 21.70L148.40 19.85L147.35 18L146.35 16.45L144.80 14.35L142.65 11.85L140.60 9.80L138.70 8.15L136.85 6.75L135.05 5.55L133.25 4.50L131.70 3.70L130.05 2.95L128.15 2.20L126.35 1.60L123.70 0.90L121.05 0.40L118.40 0.10L118.30 0L112.60 0L112.45 0.10L110.90 0.25L108.90 0.55L105.55 1.30L102.15 2.40L99.65 3.45L97.65 4.45L95.40 5.75L92.05 8.05L90.65 9.15L88.55 10.95L54.05 42.75L50 46.25L47.25 48.30L45.40 49.50L43.70 50.45L41.15 51.55L39.60 52.05L38.15 52.40L35.65 52.75L33.60 52.80L33.55 52.75L32.70 52.75L31.35 52.60L30 52.35L28.50 51.95L26.25 51.10L23.90 49.85L22.55 48.95L21.65 48.25L19.70 46.45L18.60 45.20L17.80 44.15L16.70 42.40L16.25 41.55L15.50 39.80L14.85 37.60L14.50 35.35L14.45 33L14.75 30.55L15.05 29.30L15.50 27.90L16.30 26.05L17.20 24.45L18.50 22.60L19.60 21.30L21.20 19.70L22.55 18.55L24.45 17.20L25.90 16.35L27.45 15.60L29.60 14.80L31.30 14.35L33.80 13.95L34.40 13.95L34.45 13.90L37.70 13.95L39.45 14.20L41.70 14.75L43.75 15.50L45.60 16.40L47.80 17.80L48.25 18.20L48.25 18.35L30.20 34.40L29.75 34.85L29.75 34.95L30.05 35.25L31.45 36.25L33.50 37.35L35.70 38.15L37.90 38.60L39 38.65L39.05 38.70L40.50 38.70L42.20 38.50L43.50 38.20L44.55 37.85L46.05 37.15L47.25 36.40L48.65 35.25L66.25 18.30L66.45 18L65.90 17L64.55 15L63.40 13.50L61.65 11.50L60.30 10.15L58.85 8.85L56.10 6.75L54.80 5.90L53 4.85L50.90 3.80L49.40 3.15L46.90 2.25L44.80 1.65L42.50 1.15L40.95 0.90L38.60 0.65L37.85 0.65L37.80 0.60L34 0.60L33.95 0.65L32.55 0.70L30.10 1L28.20 1.35L26.15 1.85L23.75 2.60L21.80 3.35L19.80 4.25L17.90 5.25L16.30 6.20L14.10 7.70L12.55 8.90L11.10 10.15L9.20 12L8.10 13.20L6.50 15.15L4.85 17.50L3.95 19L2.75 21.35L2.15 22.75L1.40 24.85L0.85 26.80L0.35 29.30L0.10 31.35L0 31.45L0 36.55L0.10 36.65L0.45 39.30L0.95 41.60L1.35 43L2.05 45L2.70 46.55L3.75 48.65L4.85 50.50L5.95 52.10L7.20 53.70L8.30 54.95L10.05 56.70L10.95 57.50L13.70 59.65L15.60 60.90L17.90 62.20L19.55 63L21.60 63.85L23 64.35L25.20 65L26.90 65.40L28.85 65.75L31.25 66L31.65 66.15L36.70 66.15L36.85 66.05L39.55 65.75L41.95 65.30L44.45 64.65L46.40 64L48.75 63.05L51.10 61.90L53.25 60.65L55.45 59.15L57.05 57.90L58.70 56.45L94.35 23.45L98 20.40L99.70 19.15L101.60 17.90L103.70 16.70L106.05 15.60L108.45 14.75L110.45 14.25L112.75 13.90L114.15 13.85L114.20 13.80L115.85 13.80L115.90 13.85L116.75 13.85L117.75 13.95L120.25 14.40L121.70 14.80L123 15.25L125.35 16.30L127.10 17.30L128.15 18L129.95 19.40L131.70 21.05L132.60 22.05L133.70 23.45L134.60 24.80L135.25 25.95L136.25 28.20L136.65 29.40L137 30.75L137.25 32.15L137.40 33.65L137.45 62.85L137.65 63.50L137.85 63.80L138.25 64.15L138.70 64.35L139.30 64.45L150.45 64.40L150.80 64.30L151.25 64.05L151.60 63.70Z";

/** The same letters as they sit in the full word logo (see Wordmark.tsx). */
const EN =
  "M415.2 88.2A77 77 0 1 0 397.8 181.8L501.9 91.9A54 54 0 0 1 591 132.5V198H618V132.5A80.5 80.5 0 0 0 484.4 72L380.5 162.2A50.4 50.4 0 1 1 379.8 85.6L345.5 109.5C338.5 113.8 331 115.5 323.2 115.8C322.8 127.5 333 137.7 346 137.6C352 137.5 357.5 134 362.5 130Z";

/** The rest of the word, with the order each letter rises in. */
const LETTERS = [
  { order: 1, d: "M142.0 82.4A76.3 76.3 0 1 0 142.0 165.6L119.5 151.0A49.5 49.5 0 1 1 119.5 97.0Z" },
  { order: 0, d: "M169 198V125A75 75 0 0 1 244 50H265L254.5 76H244A48.7 48.7 0 0 0 195.3 124.7V198Z" },
  { order: 0, d: "M676 8H703.4V49.5H744V75.5H703.4V136A34.8 34.8 0 0 0 738.2 171.2H744V198H738A62 62 0 0 1 676 136Z" },
  { order: 1, d: "M767 49.5H794V198H767ZM763 17.3A16.6 16.6 0 1 1 796.2 17.3A16.6 16.6 0 1 1 763 17.3Z" },
  { order: 2, d: "M810 49.5H838.6L880.6 171L923.2 49.5H952L899 198H862Z" },
  {
    order: 3,
    d: "M1112 135H985.4A50.4 50.4 0 0 0 1075.8 153H1106.2A77.5 77.5 0 1 1 1112 124ZM986.2 109.5H1083.2A50.4 50.4 0 0 0 986.2 109.5Z",
  },
];

/** 9 x 5 squares, turned to 5 x 9 on upright screens. They clear in a scattered order. */
const CELLS = Array.from({ length: 45 }, (_, i) => ((i % 9) * 7 + Math.floor(i / 9) * 11) % 13);

/**
 * Runs in <head>, before the first paint: plays the intro once per visit
 * (browser tab), never with reduced motion, and lets a click, key press or
 * scroll skip it. Without JS the intro simply never shows.
 */
export const introScript = `(function(){
var h=document.documentElement;h.classList.add("js");
try{if(matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("intro"))return;sessionStorage.setItem("intro","1")}catch(e){return}
h.classList.add("intro");
var ev=["pointerdown","keydown","wheel","touchmove"],gone=false;
function end(){if(gone)return;gone=true;h.classList.remove("intro","intro-skip");ev.forEach(function(n){removeEventListener(n,skip)});document.removeEventListener("animationend",done)}
function skip(){h.classList.add("intro-skip");setTimeout(end,320)}
function done(e){if(e.animationName==="intro-end")end()}
ev.forEach(function(n){addEventListener(n,skip,{passive:true})});
document.addEventListener("animationend",done);
setTimeout(end,8000);
})()`;

/**
 * Opening animation: the blueprint grid draws, "en." is written in one line,
 * opens into the full word, and its blue dot floods the screen, then clears
 * in squares to show the page. All timing is CSS ("Intro" in globals.css), so
 * it starts with the first paint and doesn't wait for React.
 */
export function Intro() {
  return (
    <div className="intro-stage" aria-hidden="true">
      <div className="intro-scene">
        <div className="intro-grid intro-grid-v" />
        <div className="intro-grid intro-grid-h" />
        <svg viewBox="-6 -4 1125 209" className="intro-word">
          <defs>
            <clipPath id="intro-band">
              <rect x="-10" y="-8" width="1140" height="208" />
            </clipPath>
            <mask id="intro-pen" maskUnits="userSpaceOnUse" x="-10" y="-10" width="180" height="90">
              <path
                className="intro-pen"
                pathLength="1"
                d="M28 34.5C36 38.5 41 36 45 32.4L57.5 20.5A26.3 26.3 0 1 0 51.5 52.5L93.5 14.6A29.3 29.3 0 0 1 144.6 33V70"
                fill="none"
                stroke="#fff"
                strokeWidth="20"
              />
            </mask>
          </defs>
          <g className="intro-cam">
            <g clipPath="url(#intro-band)" fill="#0A0C10">
              {LETTERS.map((l) => (
                <path key={l.d} className="intro-letter" d={l.d} fillRule="evenodd" style={vars({ "--i": l.order })} />
              ))}
            </g>
            <path className="intro-en" d={EN} fill="#0A0C10" />
            <g className="intro-mark" transform="translate(269 46) scale(2.3)">
              <path d={MARK} fill="#0A0C10" mask="url(#intro-pen)" />
            </g>
            <circle className="intro-dot" cx="649" cy="180" r="19.6" fill="#0078FF" />
          </g>
        </svg>
        <div className="intro-flood" />
      </div>
      <div className="intro-cells">
        {CELLS.map((order, i) => (
          <span key={i} style={vars({ "--i": order })} />
        ))}
      </div>
    </div>
  );
}
