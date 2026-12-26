import { vars } from "@/lib/utils";

/**
 * "en." as in the studio's logo file, and as it sits in the full word logo.
 * Both outlines have the same number of points in the same order, so one
 * shape can slim down into the other.
 */
const MARK =
  "M421.2 89.6L419.1 86.3L416.9 82.9L414.6 79.6L412.1 76.4L409.5 73.4L406.7 70.5L403.7 67.7L400.7 65.1L397.5 62.6L394.2 60.3L390.8 58.2L387.3 56.2L383.6 54.5L380 52.9L376.2 51.5L372.3 50.2L368.5 49.2L364.5 48.4L360.5 47.8L356.5 47.4L352.5 47.2L348.5 47.2L344.5 47.4L340.5 47.9L336.5 48.5L332.6 49.4L328.7 50.4L324.8 51.6L321.1 53.0L317.3 54.5L313.7 56.2L310.1 58.1L306.7 60.1L303.3 62.3L300 64.7L296.9 67.2L293.9 69.9L291 72.7L288.2 75.6L285.6 78.7L283.2 81.9L280.9 85.2L278.8 88.7L276.9 92.2L275.1 95.8L273.6 99.5L272.3 103.3L271.2 107.2L270.3 111.1L269.6 115.1L269.2 119.1L269 123.1L269 127.2L269.3 131.2L269.8 135.1L270.5 139.1L271.5 143.0L272.6 146.9L274.1 150.6L275.7 154.3L277.5 157.9L279.5 161.4L281.8 164.7L284.2 168.0L286.8 171.0L289.5 174.0L292.4 176.8L295.4 179.5L298.6 182.0L301.8 184.3L305.2 186.5L308.7 188.5L312.3 190.3L316 192.0L319.7 193.5L323.5 194.7L327.4 195.8L331.3 196.7L335.3 197.4L339.3 197.9L343.3 198.3L347.3 198.3L351.3 198.3L355.3 197.9L359.3 197.4L363.3 196.7L367.2 195.9L371.1 194.8L374.9 193.5L378.7 192.1L382.4 190.4L386 188.6L389.5 186.7L392.9 184.5L396.2 182.2L399.3 179.7L402.4 177.1L405.1 174.6L407.8 172.1L410.5 169.6L413.2 167.1L415.9 164.6L418.6 162.1L421.4 159.6L424.1 157.1L426.8 154.6L429.5 152.1L432.2 149.6L434.9 147.1L437.6 144.6L440.3 142.2L443 139.7L445.7 137.2L448.4 134.7L451.1 132.2L453.8 129.7L456.6 127.2L459.3 124.7L462 122.2L464.7 119.7L467.4 117.2L470.1 114.7L472.8 112.2L475.6 109.8L478.3 107.3L481 104.9L483.8 102.4L486.6 100.0L489.4 97.6L492.2 95.3L495 92.9L498.2 90.5L501.4 88.2L504.8 86.2L508.3 84.4L511.9 82.8L515.6 81.4L519.3 80.3L523.2 79.4L527.1 78.8L531 78.5L535 78.5L538.9 78.8L542.8 79.3L546.6 80.2L550.4 81.3L554.1 82.8L557.7 84.4L561.1 86.4L564.4 88.6L567.5 91.0L570.3 93.7L573.1 96.6L575.5 99.7L577.7 103.0L579.6 106.4L581.2 110.0L582.5 113.8L583.4 117.6L583.9 121.5L584.1 125.4L584.1 129.4L584.2 133.5L584.2 137.5L584.2 141.5L584.2 145.5L584.2 149.6L584.2 153.6L584.2 157.6L584.2 161.6L584.3 165.7L584.3 169.7L584.3 173.7L584.3 177.7L584.4 181.7L584.4 185.8L584.4 189.8L585.6 193.5L589.8 194.6L594.4 194.6L598.9 194.6L603.5 194.6L608 194.6L612.6 194.6L616.8 193.3L618 189.6L618 185.5L618 181.5L617.9 177.4L617.9 173.3L617.8 169.3L617.8 165.2L617.8 161.1L617.8 157.1L617.8 153.0L617.7 148.9L617.6 144.9L617.6 140.8L617.5 136.7L617.5 132.6L617.5 128.6L617.5 124.5L617.4 120.4L617.1 116.4L616.5 112.5L615.7 108.5L614.7 104.6L613.5 100.8L612.1 97.0L610.5 93.4L608.6 89.8L606.6 86.3L604.5 82.9L602.1 79.6L599.6 76.5L597 73.5L594.2 70.6L591.2 67.9L588.2 65.3L585 62.8L581.7 60.5L578.3 58.4L574.8 56.4L571.2 54.6L567.5 53.0L563.8 51.5L560 50.2L556.1 49.0L552.2 48.1L548.3 47.3L544.3 46.7L540.3 46.3L536.3 46.0L532.3 46.0L528.3 46.2L524.3 46.5L520.3 47.1L516.4 47.7L512.4 48.6L508.6 49.7L504.7 50.9L501 52.3L497.3 53.8L493.6 55.6L490.1 57.5L486.6 59.5L483.3 61.7L480 64.1L476.9 66.6L473.9 69.3L471.1 71.8L468.3 74.3L465.5 76.8L462.8 79.4L460 81.9L457.2 84.4L454.4 87.0L451.7 89.5L448.9 92.0L446.1 94.6L443.3 97.1L440.6 99.6L437.8 102.1L435 104.7L432.2 107.2L429.5 109.7L426.7 112.3L423.9 114.8L421.1 117.3L418.4 119.8L415.6 122.4L412.8 124.9L410 127.4L407.3 130.0L404.5 132.5L401.7 135.0L398.9 137.6L396.2 140.1L393.4 142.6L390.6 145.1L387.8 147.7L385.1 150.2L382.3 152.7L379.5 155.2L376.7 157.6L373.6 159.7L370.5 161.6L367.2 163.2L363.8 164.6L360.3 165.7L356.7 166.5L353 167.0L349.4 167.3L345.7 167.3L342 167.0L338.4 166.4L334.9 165.5L331.4 164.3L328 162.9L324.7 161.2L321.6 159.3L318.6 157.1L315.8 154.7L313.3 152.0L310.9 149.2L308.8 146.2L306.9 143.1L305.3 139.7L304.1 136.3L303.1 132.7L302.5 129.1L302.3 125.4L302.4 121.8L302.9 118.1L303.6 114.5L304.7 111.0L306.1 107.6L307.7 104.3L309.6 101.2L311.8 98.2L314.1 95.3L316.7 92.7L319.4 90.2L322.3 88.0L325.3 85.9L328.5 84.0L331.8 82.5L335.3 81.1L338.8 80.0L342.4 79.2L346 78.7L349.7 78.5L353.3 78.5L357 78.9L360.6 79.6L364.2 80.5L367.6 81.7L371 83.2L374.2 85.0L377.3 87.0L380.1 89.3L377.5 91.7L374.8 94.1L372.1 96.4L369.3 98.8L366.6 101.1L363.9 103.5L361.2 105.8L358.4 108.2L355.7 110.5L353 112.8L350.2 115.2L347.4 117.4L344.6 119.7L341.8 122.0L339 124.2L336.3 126.5L339.4 129.1L342.9 131.2L346.5 132.9L350.3 134.3L354.3 135.1L358.3 135.5L362.3 135.5L366.4 135.0L370.3 134.1L374.1 132.7L377.7 130.8L381 128.6L384.2 126.0L386.6 123.8L388.9 121.6L391.3 119.3L393.7 117.1L396.1 114.9L398.5 112.7L400.9 110.4L403.3 108.2L405.7 106.0L408.1 103.8L410.5 101.5L412.9 99.3L415.3 97.1L417.7 94.9L420 92.6Z";
const EN =
  "M415.2 88.2L413.3 84.8L411.2 81.4L409 78.2L406.5 75.1L404 72.1L401.3 69.3L398.4 66.6L395.4 64.1L392.3 61.7L389 59.4L385.7 57.4L382.3 55.5L378.7 53.8L375.1 52.2L371.4 50.9L367.6 49.8L363.8 48.8L360 48.0L356.1 47.5L352.2 47.1L348.2 46.9L344.3 47.0L340.4 47.2L336.5 47.7L332.6 48.3L328.8 49.1L325 50.2L321.2 51.4L317.6 52.8L314 54.4L310.5 56.1L307.1 58.1L303.8 60.2L300.6 62.5L297.5 65.0L294.5 67.6L291.7 70.3L289.1 73.2L286.6 76.2L284.2 79.4L282 82.6L280 86.0L278.1 89.5L276.5 93.0L275 96.7L273.7 100.4L272.6 104.1L271.7 108.0L271 111.8L270.4 115.7L270.1 119.6L270 123.6L270.1 127.5L270.4 131.4L270.8 135.3L271.5 139.2L272.4 143.0L273.5 146.8L274.7 150.5L276.2 154.2L277.8 157.7L279.6 161.2L281.6 164.6L283.8 167.9L286.1 171.1L288.6 174.1L291.2 177.0L294 179.8L296.9 182.4L300 184.9L303.1 187.2L306.4 189.4L309.8 191.4L313.3 193.2L316.9 194.8L320.5 196.3L324.3 197.5L328.1 198.6L331.9 199.4L335.8 200.1L339.7 200.6L343.6 200.9L347.5 200.9L351.4 200.8L355.4 200.5L359.2 200.0L363.1 199.2L366.9 198.3L370.7 197.2L374.4 195.9L378 194.4L381.6 192.7L385.1 190.9L388.4 188.8L391.7 186.6L394.8 184.3L397.8 181.8L400.9 179.1L404 176.5L407 173.8L410.1 171.2L413.2 168.5L416.2 165.9L419.3 163.2L422.3 160.6L425.4 158.0L428.5 155.3L431.5 152.7L434.6 150.0L437.7 147.4L440.7 144.7L443.8 142.1L446.8 139.4L449.9 136.8L453 134.2L456 131.5L459.1 128.9L462.2 126.2L465.2 123.6L468.3 120.9L471.3 118.3L474.4 115.6L477.5 113.0L480.5 110.4L483.6 107.7L486.7 105.1L489.7 102.4L492.8 99.8L495.8 97.1L498.9 94.5L502 91.8L505.2 89.3L508.6 87.0L512.1 85.0L515.8 83.3L519.6 81.8L523.5 80.6L527.5 79.8L531.6 79.2L535.6 79.0L539.7 79.0L543.8 79.4L547.8 80.0L551.8 81.0L555.6 82.3L559.4 83.8L563.1 85.6L566.6 87.7L569.9 90.1L573 92.7L576 95.5L578.7 98.6L581.2 101.8L583.4 105.3L585.3 108.8L587 112.6L588.4 116.4L589.5 120.3L590.3 124.3L590.8 128.4L591 132.5L591 136.3L591 140.2L591 144.0L591 147.9L591 151.7L591 155.6L591 159.4L591 163.3L591 167.2L591 171.0L591 174.9L591 178.7L591 182.6L591 186.4L591 190.3L591 194.2L591 198.0L594.9 198.0L598.7 198.0L602.6 198.0L606.4 198.0L610.3 198.0L614.1 198.0L618 198.0L618 194.4L618 190.7L618 187.1L618 183.4L618 179.8L618 176.2L618 172.5L618 168.9L618 165.2L618 161.6L618 157.9L618 154.3L618 150.7L618 147.0L618 143.4L618 139.7L618 136.1L618 132.5L617.9 128.5L617.6 124.6L617.1 120.7L616.5 116.9L615.6 113.0L614.6 109.2L613.3 105.5L611.9 101.9L610.4 98.3L608.6 94.8L606.7 91.3L604.6 88.0L602.3 84.8L599.9 81.7L597.4 78.7L594.7 75.9L591.9 73.1L588.9 70.6L585.8 68.1L582.6 65.8L579.3 63.7L575.9 61.8L572.4 60.0L568.9 58.4L565.2 56.9L561.5 55.7L557.7 54.6L553.9 53.7L550 53.0L546.1 52.5L542.2 52.1L538.3 52.0L534.4 52.1L530.5 52.3L526.6 52.7L522.7 53.4L518.9 54.2L515.1 55.2L511.3 56.4L507.6 57.7L504 59.3L500.5 61.0L497.1 62.9L493.7 64.9L490.5 67.2L487.4 69.5L484.3 72.0L481.3 74.7L478.2 77.4L475.2 80.0L472.1 82.7L469.1 85.3L466 88.0L463 90.6L459.9 93.3L456.8 95.9L453.8 98.6L450.7 101.2L447.7 103.9L444.6 106.5L441.6 109.2L438.5 111.8L435.5 114.5L432.4 117.1L429.3 119.8L426.3 122.5L423.2 125.1L420.2 127.8L417.1 130.4L414.1 133.1L411 135.7L407.9 138.4L404.9 141.0L401.8 143.7L398.8 146.3L395.7 149.0L392.7 151.6L389.6 154.3L386.6 156.9L383.5 159.6L380.4 162.2L377.3 164.8L374 167.0L370.5 169.0L366.8 170.7L363 172.1L359.2 173.2L355.2 174.0L351.2 174.5L347.2 174.6L343.2 174.4L339.2 173.9L335.2 173.1L331.4 172.0L327.6 170.6L324 168.8L320.5 166.8L317.2 164.5L314 162.0L311.1 159.2L308.5 156.2L306 153.0L303.9 149.6L302 146.1L300.4 142.4L299.1 138.5L298.1 134.6L297.4 130.7L297.1 126.7L297 122.6L297.3 118.6L297.9 114.6L298.8 110.7L300 106.9L301.6 103.2L303.4 99.6L305.5 96.1L307.9 92.9L310.5 89.8L313.4 87.0L316.5 84.4L319.7 82.1L323.2 80.0L326.8 78.2L330.5 76.7L334.4 75.5L338.3 74.6L342.3 74.1L346.3 73.8L350.3 73.9L354.3 74.3L358.3 75.0L362.2 76.0L366 77.3L369.7 79.0L373.2 80.9L376.6 83.1L379.8 85.6L376.4 87.9L373.1 90.3L369.8 92.6L366.4 94.9L363.1 97.3L359.7 99.6L356.4 101.9L353 104.3L349.7 106.6L346.3 108.9L342.8 111.0L339.1 112.7L335.3 114.0L331.3 114.9L327.3 115.5L323.2 115.8L323.5 119.9L324.7 123.9L326.6 127.5L329.2 130.7L332.3 133.4L335.9 135.4L339.7 136.8L343.8 137.5L347.9 137.5L351.9 136.5L355.6 134.7L359.1 132.5L362.4 130.1L365.7 127.5L369 124.8L372.3 122.2L375.6 119.6L378.9 117.0L382.2 114.4L385.5 111.8L388.8 109.1L392.1 106.5L395.4 103.9L398.7 101.3L402 98.7L405.3 96.1L408.6 93.4L411.9 90.8Z";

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

/**
 * Runs in <head>, before the first paint. Plays the intro on the first page
 * of a visit (browser tab) and whenever the home page is refreshed, never
 * with reduced motion, and lets a click, key press or scroll skip it.
 * Without JS the intro simply never shows.
 *
 * The blue boxes are one canvas rather than 45 animated elements, and their
 * clock moves at most 40 ms per frame: a busy browser (Safari showed this)
 * slows them down instead of skipping them.
 */
export const introScript = `(function(){
var h=document.documentElement;h.classList.add("js");
try{
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var nav=performance.getEntriesByType("navigation")[0],home=location.pathname.replace(/\\/$/,"")==="${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}";
if(sessionStorage.getItem("intro")&&!(home&&nav&&nav.type==="reload"))return;
sessionStorage.setItem("intro","1")}catch(e){return}
h.classList.add("intro");
var ev=["pointerdown","keydown","wheel","touchmove"],gone=false,open=false;
function end(){if(gone)return;gone=true;h.classList.remove("intro","intro-skip","intro-open");ev.forEach(function(n){removeEventListener(n,skip)});document.removeEventListener("animationend",flooded);document.removeEventListener("animationstart",morph)}
function skip(){if(open)return;h.classList.add("intro-skip");setTimeout(end,320)}
function morph(e){if(e.animationName==="intro-cam"){var m=document.getElementById("intro-morph");if(m&&m.beginElement)m.beginElement()}}
function flooded(e){if(e.animationName==="intro-flood"&&!open&&!gone&&!h.classList.contains("intro-skip")){open=true;boxes()}}
function boxes(){
var c=document.getElementById("intro-boxes"),x=c&&c.getContext("2d");if(!x)return end();
var w=innerWidth,v=innerHeight,r=Math.min(devicePixelRatio||1,2),wide=w>=v,nx=wide?9:5,ny=wide?5:9,bw=w/nx,bh=v/ny,t=0,last=0;
c.width=w*r;c.height=v*r;x.scale(r,r);x.fillStyle="#0078ff";
function draw(){x.clearRect(0,0,w,v);var left=0;
for(var i=0;i<45;i++){var p=(t-60-((i%9)*7+Math.floor(i/9)*11)%13*42)/360;if(p>=1)continue;left++;
var k=p<=0?0:1-Math.pow(1-p,2.3),z=1-.8*k,o=p<=0?.6:0;x.globalAlpha=1-k;
x.fillRect((i%nx+.5-z/2)*bw-o,(Math.floor(i/nx)+.5-z/2)*bh-o,bw*z+2*o,bh*z+2*o)}
return left}
function step(n){if(gone)return;t+=last?Math.min(n-last,40):0;last=n;if(draw())requestAnimationFrame(step);else end()}
draw();h.classList.add("intro-open");requestAnimationFrame(step)}
ev.forEach(function(n){addEventListener(n,skip,{passive:true})});
document.addEventListener("animationstart",morph);
document.addEventListener("animationend",flooded);
setTimeout(end,12000);
})()`;

/**
 * Opening animation: the blueprint grid draws, "en." is written in one line,
 * opens into the full word, and its blue dot floods the screen, then clears
 * in boxes to show the page. The logo part is CSS ("Intro" in globals.css) and
 * the boxes are drawn by introScript, so nothing waits for React.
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
            <mask id="intro-pen" maskUnits="userSpaceOnUse" x="240" y="10" width="420" height="220">
              <path
                className="intro-pen"
                pathLength="1"
                transform="translate(269 46) scale(2.3)"
                d="M28 34.5C36 38.5 41 36 45 32.4L57.5 20.5A26.3 26.3 0 1 0 51.5 52.5L93.5 14.6A29.3 29.3 0 0 1 144.6 33V70"
                fill="none"
                stroke="#fff"
                strokeWidth="20"
              />
              {/* Once written, the whole shape shows, so nothing clips it as it slims */}
              <rect className="intro-written" x="240" y="10" width="420" height="220" fill="#fff" />
            </mask>
          </defs>
          <g className="intro-cam">
            <g clipPath="url(#intro-band)" fill="#0A0C10">
              {LETTERS.map((l) => (
                <path key={l.d} className="intro-letter" d={l.d} fillRule="evenodd" style={vars({ "--i": l.order })} />
              ))}
            </g>
            <path d={MARK} fill="#0A0C10" mask="url(#intro-pen)">
              {/* Started by introScript, together with the camera */}
              <animate
                id="intro-morph"
                attributeName="d"
                values={`${MARK};${EN}`}
                begin="indefinite"
                dur="0.75s"
                calcMode="spline"
                keyTimes="0;1"
                keySplines="0.65 0 0.2 1"
                fill="freeze"
              />
            </path>
            <circle className="intro-dot" cx="649" cy="180" r="19.6" fill="#0078FF" />
          </g>
        </svg>
        <div className="intro-flood" />
      </div>
      <canvas id="intro-boxes" className="intro-boxes" />
    </div>
  );
}
