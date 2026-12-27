import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart2,
  BookOpen,
  Code2,
  ExternalLink,
  Laptop,
} from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import {
  REVEAL_ANIMATE,
  REVEAL_INITIAL,
  REVEAL_VIEWPORT,
  revealTransition,
} from '../lib/motion';
import { GithubIcon } from './BrandIcons';

interface ProjectsSectionProps {
  onOpenCatalogue: () => void;
}

export function ProjectCard({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const [hoveredTag, setHoveredTag] = useState<string | null>(null);
  const Icon = project.icon === 'barChart' ? BarChart2 : Code2;

  return (
    <article className="glass-card group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/35 hover:shadow-xl hover:shadow-purple-500/10">
      {/* Preview Image */}
      <div className={compact ? 'p-3 pb-0' : 'p-4 pb-0'}>
        <div
          className={`relative w-full overflow-hidden rounded-xl bg-slate-900/90 ${
            compact ? 'h-36 sm:h-40' : 'h-48 sm:h-52'
          }`}
        >
          {!imgError ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950/60 to-purple-950/60 text-slate-400">
              <Icon className="h-10 w-10 text-purple-400/80" />
              <span className="mt-2 text-xs font-medium text-slate-400">
                {project.category}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className={`flex flex-1 flex-col ${compact ? 'p-4 pt-3.5' : 'p-6 pt-5'}`}>
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/15 text-purple-400">
            <Icon className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-purple-300">
                {project.title}
              </h3>
              <span className="text-[11px] font-medium text-slate-400">{project.duration}</span>
            </div>
            <p className="text-xs font-medium text-purple-400">{project.category}</p>
          </div>
        </div>

        {/* Metrics Pill */}
        <div className="mt-4">
          <span className="font-mono inline-block cursor-default rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium text-cyan-300 transition-all duration-200 hover:scale-105 hover:border-cyan-400/60 hover:bg-cyan-500/20 hover:text-white hover:shadow-[0_0_16px_rgba(6,182,212,0.35)] active:scale-95">
            {project.metrics}
          </span>
        </div>

        {!compact && (
          <p className="mt-3.5 flex-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {project.description}
          </p>
        )}

        {/* Tech Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => {
            const isHovered = hoveredTag === tag;
            const isDimmed = hoveredTag !== null && !isHovered;

            return (
              <span
                key={tag}
                onMouseEnter={() => setHoveredTag(tag)}
                onMouseLeave={() => setHoveredTag(null)}
                className={`inline-flex cursor-default items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-all duration-200 ${
                  isHovered
                    ? 'scale-105 border-cyan-400/60 bg-cyan-500/20 text-white shadow-[0_0_16px_rgba(6,182,212,0.35)]'
                    : isDimmed
                      ? 'border-cyan-500/10 bg-cyan-500/[0.03] text-cyan-200/60 opacity-45'
                      : 'border-cyan-500/20 bg-cyan-500/5 text-cyan-200'
                }`}
              >
                {tag}
              </span>
            );
          })}
        </div>

        {/* Action Buttons */}
        {(project.githubUrl || project.demoUrl) && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-all duration-200 hover:scale-105 hover:border-blue-400/60 hover:bg-blue-500/15 hover:text-white hover:shadow-[0_0_16px_rgba(59,130,246,0.35)] active:scale-95"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/50 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition-all duration-200 hover:scale-105 hover:border-emerald-400/75 hover:bg-emerald-500/20 hover:text-white hover:shadow-[0_0_16px_rgba(16,185,129,0.35)] active:scale-95"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Demo</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function ProjectsSection({ onOpenCatalogue }: ProjectsSectionProps) {
  return (
    <section id="projects" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={REVEAL_INITIAL}
          whileInView={REVEAL_ANIMATE}
          viewport={REVEAL_VIEWPORT}
          transition={revealTransition(0)}
          className="text-center"
        >
          <div className="inline-flex items-center justify-center gap-3">
            <Laptop className="h-8 w-8 text-blue-400 sm:h-9 sm:w-9" />
            <h2 className="font-display bg-gradient-to-r from-blue-400 via-sky-400 to-cyan-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
              Featured Projects
            </h2>
          </div>
        </motion.div>

        {/* 3-Card Single Row on Desktop */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={REVEAL_INITIAL}
              whileInView={REVEAL_ANIMATE}
              viewport={REVEAL_VIEWPORT}
              transition={revealTransition(idx)}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        {/* Explore More Projects CTA */}
        <motion.div
          initial={REVEAL_INITIAL}
          whileInView={REVEAL_ANIMATE}
          viewport={REVEAL_VIEWPORT}
          transition={revealTransition(0)}
          className="glass-card mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl p-6 text-center sm:flex-row sm:text-left"
        >
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              Explore More Projects
            </h3>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Check out my complete project catalogue featuring 15+ data science projects, including
              deep learning models, data pipelines, and business intelligence solutions.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCatalogue}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-300 transition-all duration-200 hover:scale-105 hover:border-emerald-400/75 hover:bg-emerald-500/20 hover:text-white hover:shadow-[0_0_18px_rgba(16,185,129,0.35)] active:scale-95"
          >
            <BookOpen className="h-4 w-4" />
            <span>View Project Catalogue</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
