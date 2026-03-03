"use client";
import { Briefcase, MapPin } from "lucide-react";
import Typewriter from "typewriter-effect";
import { NAME } from "@/lib/constants";
import PixelBlast from "../ui/pixelblast";

export function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative p-8 pt-20 lg:pl-32 lg:pr-16"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]">
          <PixelBlast
            variant="diamond"
            pixelSize={3}
            color="#3F8855"
            patternScale={1.5}
            patternDensity={1}
            pixelSizeJitter={0.4}
            enableRipples
            rippleSpeed={0.4}
            rippleThickness={0.12}
            rippleIntensityScale={1.5}
            liquid={false}
            liquidStrength={0.12}
            liquidRadius={1.2}
            liquidWobbleSpeed={5}
            speed={0.5}
            edgeFade={0.25}
            transparent
          />
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto w-full">
        <div className="mb-12 z-10 max-w-auto">
          <p className="font-mono text-sm text-primary mb-4 tracking-widest uppercase">
            Engineering Excellence
          </p>
          <h1 className="text-7xl md:text-9xl font-serif font-bold leading-[0.9] tracking-tight text-foreground">
            {NAME.split(" ")[0]}
            <span className="block text-primary/80 mt-4">
              {NAME.split(" ")[1]}
            </span>
          </h1>
        </div>

        <div className="max-w-2xl">
          <h2 className="text-xl md:text-2xl text-foreground/80 mb-10 leading-relaxed font-sans font-light">
            <span className="font-mono uppercase tracking-tighter mr-2">
              <Typewriter
                options={{
                  strings: [
                    "Crafting digital experiences.",
                    "Engineering elegant solutions.",
                    "From idea to production.",
                    "Always learning. Always building.",
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 75,
                  deleteSpeed: 50,
                }}
              />
            </span>
          </h2>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-xs text-muted-foreground font-mono uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <Briefcase className="size-3 text-primary/80" />
              <span className="font-mono text-xs uppercase tracking-widest text-primary/80">
                Open to Opportunities
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="size-3 text-primary/80" />
              <span className="text-primary/80">Remote / Hybrid</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
