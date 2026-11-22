
import Link from "next/link";
import {
  ArrowRight,
  Download,
  Award,
  GitBranch,
  Database,
  ShieldCheck,
} from "lucide-react";

import Infinity from "@/components/Infinity";
import SkillsGrid from "@/components/SkillsGrid";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/data";

const highlights = [
  {
    value: "4+",
    label: "Years in DevOps",
    Icon: Award,
    color: "highlight-blue",
  },
  {
    value: "CI/CD",
    label: "Pipeline automation",
    Icon: GitBranch,
    color: "highlight-purple",
  },
  {
    value: "12c → 19c",
    label: "Oracle migration",
    Icon: Database,
    color: "highlight-green",
  },
  {
    value: "DevSecOps",
    label: "Security integrated",
    Icon: ShieldCheck,
    color: "highlight-orange",
  },
];

export default function HomePage() {
  return (
    <div className="home-page">
      {/* =====================================
          HERO SECTION
      ===================================== */}
      <section className="hero-section pt-10 md:pt-14">
        <div className="grid lg:grid-cols-[1.12fr_0.88fr] gap-8 items-center">
          <Reveal>
            <div className="hero-content">
              {/* Welcome badge removed */}

              <p className="hero-intro">
                Hi, I&apos;m
              </p>

              <h1 className="hero-name mt-1">
                Niranjan Ramesh
              </h1>

              <h2 className="hero-role mt-3">
                DevOps &amp; DevSecOps Engineer
              </h2>

              <p className="hero-description mt-6">
                Driving reliable, secure and faster software
                delivery through CI/CD automation,
                containerization, infrastructure orchestration
                and DevSecOps practices.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  href="/skills"
                  className="hero-primary-button"
                >
                  Take a Look Inside
                  <ArrowRight size={20} />
                </Link>

                <Link
                  href="/resume"
                  className="hero-secondary-button"
                >
                  <Download size={20} />
                  Download Resume
                </Link>
              </div>
            </div>
          </Reveal>

          {/* =====================================
              INFINITY GRAPHIC
          ===================================== */}
          <Reveal className="w-full">
            <div className="hero-infinity">
              <Infinity />
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================
          CAREER HIGHLIGHTS
      ===================================== */}
      <Reveal>
        <section
          className="career-highlights mt-12"
          aria-label="Career highlights"
        >
          {highlights.map((item) => (
            <div
              key={item.value}
              className="career-highlight"
            >
              <item.Icon
                size={36}
                className={item.color}
                strokeWidth={2}
              />

              <div>
                <div className="career-highlight-value">
                  {item.value}
                </div>

                <div className="career-highlight-label">
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </section>
      </Reveal>

      {/* =====================================
          TECHNICAL SKILLS PREVIEW
      ===================================== */}
      <section className="home-skills mt-16">
        <SkillsGrid preview />
      </section>

      {/* =====================================
          FEATURED PROJECTS
      ===================================== */}
      <section className="home-projects mt-16">
        <Reveal>
          <div className="text-center mb-10">
            <h2 className="section-title">
              Featured Projects
            </h2>

            <div className="section-underline" />

            <p className="section-description mt-4">
              Selected DevOps, automation and infrastructure
              initiatives.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.slice(0, 3).map((project) => (
            <Reveal key={project.title}>
              <article className="glass project-card rounded-2xl p-6 h-full">
                <span className="project-category text-xs uppercase tracking-widest">
                  {project.tag}
                </span>

                <h3 className="project-title text-xl font-bold mt-3">
                  {project.title}
                </h3>

                <p className="project-description mt-4 leading-7">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="project-tool rounded-full border px-3 py-1 text-xs"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="text-center mt-9">
          <Link
            href="/projects"
            className="hero-secondary-button inline-flex"
          >
            View All Projects
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
