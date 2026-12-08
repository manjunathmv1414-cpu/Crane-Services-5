import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EQUIPMENT_HOTSPOTS, IMAGES } from '../data/siteData';
import { useRouter } from '../lib/router';
import { EditorialImage } from './Graphics';

export function EquipmentHotspotStage({ showHeader = true }: { showHeader?: boolean }) {
  const { navigate } = useRouter();
  const [activeId, setActiveId] = useState<string>(EQUIPMENT_HOTSPOTS[0].id);
  const active = EQUIPMENT_HOTSPOTS.find((h) => h.id === activeId) ?? EQUIPMENT_HOTSPOTS[0];

  return (
    <section className="relative bg-[#E7E0D4] py-20 lg:py-28 overflow-hidden border-t border-[#D4C09C]/70">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {showHeader && (
          <div className="grid lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-16">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#7C6E4C] mb-3">
                04 · THE EQUIPMENT PERSPECTIVE
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] text-[#462D4A]">
                Visualise the Lift Before Mobilisation
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#4A412D] leading-relaxed">
                Select any structural point around the crane to examine how boom geometry, rigging arrangement, counterweight balance, and site positioning work together on every lift.
              </p>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Interactive 3D Blueprint Stage */}
          <div className="lg:col-span-8 relative bg-[#E7E0D4] border border-[#B69E6E]/55 bg-blueprint-light p-3 sm:p-5">
            {/* Corner Technical Framing Marks */}
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#7C6E4C] pb-3 border-b border-[#D4C09C]/70 mb-3">
              <span>INTERACTIVE LIFT SCHEMATIC · SELECT A NODE</span>
              <span className="hidden sm:inline">ELEVATION VIEW · ILLUSTRATIVE</span>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E7E0D4]">
              <EditorialImage
                src={IMAGES.equipment3D}
                alt="3D architectural studio visualization of an all-terrain mobile telescopic crane with deployed outriggers on a warm ivory backdrop"
                className="w-full h-full"
                imgClassName="object-cover"
              />

              {/* Subtle Champagne-Gold Measurement Overlay SVG */}
              <svg
                viewBox="0 0 1000 562"
                className="pointer-events-none absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                {/* Horizontal ground datum line */}
                <line x1="40" y1="495" x2="960" y2="495" stroke="#B69E6E" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="6 4" />
                {/* Plumb axis line at hook */}
                <line x1="228" y1="88" x2="228" y2="495" stroke="#755179" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 4" />
                {/* Active node crosshair */}
                <line
                  x1={active.x * 10}
                  y1={0}
                  x2={active.x * 10}
                  y2={562}
                  stroke="#B69E6E"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
                <line
                  x1={0}
                  y1={active.y * 5.62}
                  x2={1000}
                  y2={active.y * 5.62}
                  stroke="#B69E6E"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
              </svg>

              {/* Interactive Hotspots */}
              {EQUIPMENT_HOTSPOTS.map((spot) => {
                const isActive = spot.id === active.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-pressed={isActive}
                    aria-label={`${spot.number}. ${spot.label}`}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 transition-transform duration-200 cursor-pointer ${
                      isActive ? 'z-20 scale-105' : 'z-10 hover:scale-105'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center font-mono-tech text-xs font-medium border transition-colors ${
                        isActive
                          ? 'bg-[#755179] text-[#F2EDE5] border-[#D4C09C] shadow-[0_8px_22px_rgba(70,45,74,0.38)]'
                          : 'bg-[#F2EDE5]/95 text-[#462D4A] border-[#B69E6E] hover:bg-[#755179] hover:text-[#F2EDE5]'
                      }`}
                    >
                      {spot.number}
                    </span>
                    <span
                      className={`hidden md:inline-block px-2.5 py-1 text-[11px] font-semibold tracking-wide whitespace-nowrap border transition-opacity ${
                        isActive
                          ? 'bg-[#462D4A] text-[#F2EDE5] border-[#B69E6E]'
                          : 'bg-[#F2EDE5]/92 text-[#27211C] border-[#D4C09C] opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {spot.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick Selector Strip Below Diagram */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2">
              {EQUIPMENT_HOTSPOTS.map((spot) => {
                const isActive = spot.id === active.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    className={`text-left px-3 py-2.5 border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#755179] text-[#F2EDE5] border-[#755179]'
                        : 'bg-[#F2EDE5] text-[#27211C] border-[#D4C09C] hover:border-[#B69E6E]'
                    }`}
                  >
                    <span
                      className={`block font-mono-tech text-[10px] ${
                        isActive ? 'text-[#D4C09C]' : 'text-[#7C6E4C]'
                      }`}
                    >
                      {spot.number}
                    </span>
                    <span className="block text-xs font-semibold truncate mt-0.5">
                      {spot.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Technical Readout & Equipment Selection Panel */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[#F2EDE5] border border-[#D4C09C] p-7 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-baseline justify-between border-b border-[#D4C09C] pb-4">
                <span className="font-mono-tech text-xs tracking-[0.14em] text-[#7C6E4C]">
                  NODE {active.number} · {active.label.toUpperCase()}
                </span>
                <span className="font-display text-3xl text-[#B69E6E] leading-none">
                  {active.number}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-[1.75rem] text-[#462D4A] leading-snug mb-3">
                  {active.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#27211C]/85 leading-relaxed">
                  {active.summary}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#D4C09C]/80">
                <div>
                  <p className="font-mono-tech text-[11px] tracking-[0.12em] text-[#7C6E4C] mb-1">
                    EQUIPMENT SELECTION BASIS
                  </p>
                  <p className="text-sm text-[#4A412D] leading-relaxed">
                    {active.engineeringNote}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[11px] tracking-[0.12em] text-[#7C6E4C] mb-1">
                    SITE CONSIDERATION
                  </p>
                  <p className="text-sm text-[#4A412D] leading-relaxed">
                    {active.siteFactor}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D4C09C] space-y-4">
              <p className="text-xs text-[#7C6E4C] leading-relaxed">
                Exact crane configurations, operating capacities, and lifting arrangements are confirmed directly against your verified load weights, working radius, and site conditions.
              </p>
              <button
                type="button"
                onClick={() => navigate('/quote')}
                className="w-full inline-flex items-center justify-between bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] px-5 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Discuss Equipment Requirements</span>
                <ArrowRight className="w-4 h-4 text-[#D4C09C]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
