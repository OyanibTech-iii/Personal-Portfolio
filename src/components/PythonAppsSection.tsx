import { motion } from 'framer-motion'
import CtaButton from './CtaButton'
import { spawnHeadingProps, spawnCardProps } from '@/lib/motion'

interface PythonAppsSectionProps {
  onOpenDownloadModal: (project: { title: string; downloadLink: string }) => void
}

interface BasePythonProject {
  title: string
  description: string
  technologies: string[]
  actionLabel: string
}

type PythonProjectItem =
  | (BasePythonProject & { actionType: 'download'; downloadLink: string })
  | (BasePythonProject & { actionType: 'repo'; repoLink: string })

export default function PythonAppsSection({ onOpenDownloadModal }: PythonAppsSectionProps) {
  const projects: PythonProjectItem[] = [
    {
      title: 'Determinant Calculator',
      description: 'A powerful Python desktop utility that algorithmically computes determinants of complex matrices, featuring a clean GUI for mathematical operations.',
      technologies: ['Python', 'Matrix Math', 'Desktop UI'],
      actionType: 'download',
      actionLabel: 'Download Script Package',
      downloadLink: 'https://github.com/OyanibTech-iii/Determinant-Calculator-/archive/refs/tags/determinantAPKv4.0.zip'
    },
    {
      title: 'Task Tracker (DICT Aklan Webinar)',
      description: 'An enhanced Python task tracker built during the DICT Aklan Python Webinar, upgraded with a modern iOS-inspired PyQt6 desktop GUI alongside a terminal CLI mode. Supports task creation, editing, priorities, date and time scheduling, filter tabs, pagination, light/dark circular blur theming, local JSON persistence, and unit tests.',
      technologies: ['Python', 'PyQt6', 'Desktop GUI', 'CLI', 'DICT Webinar'],
      actionType: 'repo',
      actionLabel: 'View Repository on GitHub',
      repoLink: 'https://github.com/OyanibTech-iii/Task-Tracker-DICT-AKLAN-webinar'
    }
  ]

  return (
    <section id="python-apps" className="mt-20 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center mb-8 sm:mb-12">
          <motion.h2 
            {...spawnHeadingProps(0)}
            className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">Python Applications</motion.h2>
          <motion.p 
            {...spawnHeadingProps(0.08)}
            className="mt-3 sm:mt-4 text-neutral-600 dark:text-neutral-400 max-w-2xl text-balance text-sm sm:text-base md:text-lg">
            High-performance scripts and desktop tools developed with Python, showcasing algorithmic complexity and data processing.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {projects.map((project, i) => {
            return (
              <motion.div 
                key={project.title}
                {...spawnCardProps(i)}
                className="group relative flex flex-col rounded-2xl sm:rounded-3xl border border-neutral-200/80 bg-white p-6 sm:p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl dark:border-neutral-800/80 dark:bg-neutral-900/40 backdrop-blur-sm"
              >
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.map(tech => (
                    <span key={tech} className="inline-flex items-center rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white transition-colors group-hover:text-shamrock-600 dark:group-hover:text-shamrock-400">
                    {project.title}
                  </h3>
                  <p className="mt-2 sm:mt-3 text-neutral-600 dark:text-neutral-400 leading-relaxed text-xs sm:text-sm">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8">
                  {project.actionType === 'download' ? (
                    <CtaButton
                      variant="download"
                      fullWidth
                      size="md"
                      onClick={() => onOpenDownloadModal({ title: project.title, downloadLink: project.downloadLink })}
                    >
                      {project.actionLabel}
                    </CtaButton>
                  ) : (
                    <CtaButton
                      href={project.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="visit"
                      fullWidth
                      size="md"
                    >
                      {project.actionLabel}
                    </CtaButton>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}