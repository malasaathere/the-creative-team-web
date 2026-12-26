import { siteConcepts } from "@/content/home";
import { cn, vars } from "@/lib/utils";
import { Media } from "../ui/Media";

/** Four concept sites fanned over a large outlined "websites". Hover lifts one out of the stack. */
export function WebsiteFan() {
  return (
    <div className="relative mt-6 h-[230px] lg:mt-9 lg:h-[470px]">
      <svg aria-hidden="true" viewBox="0 0 1130 300" className="absolute -top-9 left-0 hidden w-full lg:block">
        <text
          x="565"
          y="225"
          textAnchor="middle"
          textLength="1090"
          lengthAdjust="spacingAndGlyphs"
          fontSize="250"
          fontWeight="700"
          fill="#FFFFFF"
          stroke="#AEB5C1"
          strokeWidth="2.8"
          paintOrder="stroke"
          className="font-display"
        >
          websites
        </text>
      </svg>
      <div className="fan">
        <Card left={0} top={34} tilt={-6} className="on-dark bg-bg">
          <div className="absolute inset-0 opacity-75">
            <Media media={siteConcepts.event} sizes="330px" />
          </div>
          <div className="absolute right-4.5 bottom-4 left-4.5">
            <p className="font-display text-2xl leading-none font-bold tracking-[-0.04em]">
              One night.
              <br />
              Every light on.
            </p>
            <p className="mt-2 text-xs">Event site concept</p>
          </div>
        </Card>
        <Card left={205} top={4} tilt={3} className="bg-[#F1EFF0]">
          <div className="absolute inset-y-0 right-0 w-[52%]">
            <Media media={siteConcepts.wedding} sizes="180px" />
          </div>
          <div className="absolute top-4.5 bottom-4 left-4.5 flex w-[130px] flex-col justify-between">
            <p className="font-serif text-[31px] leading-none font-medium italic">We said yes</p>
            <p className="text-xs">Wedding site concept</p>
          </div>
        </Card>
        <Card left={408} top={44} tilt={-3} className="bg-[#0066DB] text-white">
          <p className="absolute top-4.5 left-4.5 font-display text-[28px] leading-none font-bold tracking-[-0.04em]">
            Boxes worth
            <br />
            keeping.
          </p>
          <div className="absolute bottom-0 left-4.5 h-28 w-[170px] overflow-hidden rounded-t-[10px]">
            <Media media={siteConcepts.shop} sizes="170px" />
          </div>
          <p className="absolute right-4.5 bottom-4 text-xs">Shop concept</p>
        </Card>
        <Card left={610} top={10} tilt={6} className="bg-card">
          <Media media={siteConcepts.portfolio} sizes="330px" />
          <div className="absolute inset-x-4.5 top-4 flex items-start justify-between">
            <p className="font-display text-2xl leading-none font-semibold tracking-[-0.03em]">
              Built
              <br />
              to last
            </p>
            <p className="text-xs">Portfolio concept</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Card({ left, top, tilt, className, children }: { left: number; top: number; tilt: number; className: string; children: React.ReactNode }) {
  return (
    <div className={cn("fan-card", className)} style={{ left, top, ...vars({ "--tilt": `${tilt}deg` }) }}>
      {children}
    </div>
  );
}
