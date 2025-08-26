import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export const projects = [
  {
    title: "Gamified Challenges",
    description:
      "Saving money becomes fun with streaks, levels, and achievements",
  },
  {
    title: "Smart Nudges",
    description: "Skip 1 coffee = Save ₹200 → Grow to ₹5,000 in 5 years",
  },
  {
    title: "Rewards & Offers",
    description: "Complete challenges, earn points, get real discounts",
  },
  {
    title: "Privacy First",
    description: "All data processed securely on-device",
  },
];

export const HoverEffect = () => {
  let [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-full px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4">
        {projects.map((project, idx) => (
          <div
            key={project?.title}
            className="relative group  block p-2 h-full w-full "
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <AnimatePresence>
              {hoveredIndex === idx && (
                <motion.span
                  className="absolute inset-0 h-full w-full bg-slate-800/[0.8] block  rounded-3xl"
                  layoutId="hoverBackground" // required for the background to follow
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: { duration: 0.15 },
                  }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.15, delay: 0.2 },
                  }}
                />
              )}
            </AnimatePresence>
            <div className=" rounded-2xl h-full w-full p-4 overflow-hidden bg-gradient-to-br from-slate-800 to-slate-800/[0.2] border border-transparent group-hover:border-slate-700 relative z-50">
              <div className="relative z-50">
                <div className="p-4">
                  <h4 className="text-zinc-100 font-bold tracking-wide mt-4">
                    {project.title}
                  </h4>
                  <p className="mt-8 text-zinc-400 tracking-wide leading-relaxed text-sm">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
