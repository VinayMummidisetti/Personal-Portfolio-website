import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Search, X } from 'lucide-react';
import { CATALOGUE_PROJECTS } from '../data/portfolioData';
import { ProjectCard } from './ProjectsSection';

interface CatalogueModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CatalogueModal({ isOpen, onClose }: CatalogueModalProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filtered = normalizedQuery
    ? CATALOGUE_PROJECTS.filter(
        (project) =>
          project.title.toLowerCase().includes(normalizedQuery) ||
          project.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery)),
      )
    : CATALOGUE_PROJECTS;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-[24px] border border-white/12 bg-[#080d18]/95 shadow-2xl backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/15 text-emerald-400">
                  <BookOpen className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Project Catalogue
                  </h3>
                  <p className="text-xs text-slate-400">
                    Browse end-to-end data science &amp; machine learning solutions
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                aria-label="Close project catalogue"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Search Bar (Project Titles & Skills) */}
            <div className="border-b border-white/[0.06] px-6 py-3">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects by title or skill..."
                  aria-label="Search projects by title or skill"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2.5 pr-10 pl-10 text-sm text-white placeholder-slate-400 transition-all duration-200 hover:border-white/20 focus:border-cyan-400/65 focus:bg-white/[0.07] focus:shadow-[0_0_0_3px_rgba(34,211,238,0.12)] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable Grid Wrapper */}
            <div className="min-h-0 flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {filtered.length > 0 ? (
                  filtered.map((project) => (
                    <ProjectCard key={project.id} project={project} compact />
                  ))
                ) : (
                  <div className="col-span-full py-12 text-center">
                    <p className="text-sm font-medium text-slate-300">
                      No projects found matching &ldquo;{searchQuery}&rdquo;
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Try searching another project title or skill.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
