
import Link from "next/link";

import {
  ArrowRight,
  Download,
  ShieldCheck,
  Database,
  Workflow,
  Award,
} from "lucide-react";

import SkillsGrid from "@/components/SkillsGrid";
import InfinityGraphic from "@/components/Infinity";
import Reveal from "@/components/Reveal";

import { highlights, projects } from "@/lib/data";

export default function Home() {
  const icons = [
    Award,
    Workflow,
    Database,
    ShieldCheck,
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="
          grid lg:grid-cols-2
          items-center gap-8
          pt-16 pb-10
          min-h-[430px]
        "
      >
        {/* LEFT: INTRODUCTION */}
        <Reveal>
          <div className="text-xl font-semibold mb-1">
            Hi, I&apos;m
          </div>

          <h1
            className="
              text-5xl md:text-6xl
              font-extrabold tracking-tight
            "
          >
            Niranjan{" "}
            <span className="text-cyan-400">
              Ramesh
            </span>
          </h1>

          <h2
            className="
              text-2xl md:text-3xl
              font-extrabold gradient-text mt-3
            "
          >
            DevOps &amp; DevSecOps Engineer
          </h2>

          <p
            className="
              text-lg text-slate-200
              border-l-4 border-cyan-400
              pl-4 mt-6 max-w-xl
            "
          >
            Driving reliable, secure and faster
            software delivery through CI/CD
            automation, containerization,
            infrastructure orchestration and
            DevSecOps practices.
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap gap-3 mt-7">
            <Link
              href="/skills"
              className="
                btn-primary
                transition-all duration-300
                hover:scale-105
                hover:shadow-[0_0_25px_rgba(34,211,238,0.4)]
              "
            >
              Take a Look Inside
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/resume"
              className="
                btn-secondary
                transition-all duration-300
                hover:scale-105
              "
            >
              <Download size={18} />
              Download Resume
            </Link>
          </div>
        </Reveal>

        {/* RIGHT: ANIMATED DEVOPS INFINITY */}
        <Reveal>
          <div
            className="
              relative mx-auto
              w-full max-w-[780px]
              transition-transform duration-500
              hover:scale-[1.03]
            "
          >
            <InfinityGraphic />
          </div>
        </Reveal>
      </section>

      {/* CAREER HIGHLIGHTS */}
      <Reveal>
        <div
          className="
            glass rounded-2xl
            grid grid-cols-2 lg:grid-cols-4
            gap-3 p-5
          "
        >
          {highlights.map((h, i) => {
            const Icon = icons[i % icons.length];

            return (
              <div
                key={h.label}
                className="
                  flex items-center gap-3 p-3
                  rounded-xl
                  transition-all duration-300
                  hover:bg-cyan-400/10
                  hover:-translate-y-1
                "
              >
                <Icon
                  size={30}
                  className="text-cyan-400 shrink-0"
                />

                <div>
                  <b className="text-lg">
                    {h.value}
                  </b>

                  <div className="text-xs text-slate-300">
                    {h.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>

      {/* TECHNICAL SKILLS */}
      <SkillsGrid preview />

      {/* FEATURED PROJECTS */}
      <section className="py-10">
        <Reveal>
          <h2 className="section-title text-center">
            Featured{" "}
            <span className="text-cyan-400">
              Projects
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-5 mt-8">
            {projects.slice(0, 3).map((p) => (
              <div
                className="
                  glass card-hover
                  rounded-2xl p-6
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:border-cyan-400/50
                  hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]
                "
                key={p.title}
              >
                <div
                  className="
                    text-cyan-400 text-xs
                    uppercase tracking-widest
                  "
                >
                  {p.tag}
                </div>

                <h3 className="text-xl font-bold mt-3">
                  {p.title}
                </h3>

                <p className="text-slate-300 text-sm mt-3">
                  {p.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/projects"
              className="
                btn-secondary
                transition-all duration-300
                hover:scale-105
              "
            >
              View all projects
              <ArrowRight size={17} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
