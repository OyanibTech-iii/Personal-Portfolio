import { motion } from 'framer-motion'
import { ExternalLink, Globe, Maximize2 } from 'lucide-react'
import CtaButton from './CtaButton'
import { ImageWithSkeleton } from './ui/image-with-skeleton'
import { spawnHeadingProps, spawnCardProps } from '@/lib/motion'
import type { ContributionProject, DeviceModalItem } from '@/types/portfolio'
import internNorsuImg from '../assets/contribution/intern-norsu.PNG'
import smsStudentPortalImg from '../assets/contribution/sms-student-portal.PNG'

interface ContributionProjectsSectionProps {
  onOpenDeviceModal?: (item: DeviceModalItem) => void
}

const contributionProjects: ContributionProject[] = [
  {
    id: 'norsu-intern',
    title: 'NORSU Internship Lifecycle Management',
    organization: 'NORSU & Student Software Developers',
    role: 'Frontend Developer & UI/UX Designer',
    domain: 'intern.norsu.online',
    link: 'https://intern.norsu.online',
    image: internNorsuImg,
    imageAlt: 'NORSU Internship Lifecycle Management platform preview featuring the student software developers',
    description:
      'A real-world university software platform built in collaboration with Negros Oriental State University (NORSU) and a team of fellow student software developers. Enables interns and supervisors to track rendered hours against required totals in real time and view every milestone from application to completion in a unified timeline.',
    highlights: [
      'Designed the responsive UI architecture, visual hierarchy, and end-to-end user experience for interns and supervisors.',
      'Built modular frontend views for real-time hour tracking and unified internship milestone timelines.',
      'Collaborated with NORSU stakeholders and student backend developers to eliminate manual computation errors.',
    ],
    tags: ['Frontend Development', 'UI/UX Design', 'Software Developers'],
  },
  {
    id: 'norsu-sms',
    title: 'NORSU Student Hub (SMS)',
    organization: 'NORSU & Student Software Developers',
    role: 'Frontend Developer & UI/UX Designer',
    domain: 'sms.norsu.online',
    link: 'https://sms.norsu.online',
    image: smsStudentPortalImg,
    imageAlt: 'NORSU Student Hub portal preview featuring the student software developers',
    description:
      'A production campus student management platform developed by students, for students in collaboration with NORSU. Bridges complex administrative workflows with everyday digital campus needs—covering student registration, announcements, portal navigation, and campus services.',
    highlights: [
      'Designed the student-facing design system, landing layout, and streamlined portal navigation flows.',
      'Implemented accessible, responsive frontend interfaces adhering to modern web usability standards.',
      'Worked alongside fellow student frontend and backend developers to ship a unified university portal.',
    ],
    tags: ['Frontend Development', 'UI/UX Design', 'Student Portal'],
  },
]

export default function ContributionProjectsSection({
  onOpenDeviceModal,
}: ContributionProjectsSectionProps) {
  return (
    <section id="contributions" className="mt-20 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center mb-8 sm:mb-12">
          <motion.p
            {...spawnHeadingProps(0)}
            className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400"
          >
            Real-World Software Engineering
          </motion.p>
          <motion.h2
            {...spawnHeadingProps(0.04)}
            className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white"
          >
            Contribution Projects
          </motion.h2>
          <motion.p
            {...spawnHeadingProps(0.08)}
            className="mt-3 sm:mt-4 text-neutral-600 dark:text-neutral-400 max-w-2xl text-balance text-sm sm:text-base md:text-lg"
          >
            Production platforms built in collaboration with Negros Oriental State University (NORSU) and my fellow student software developers, where I serve as a Frontend Developer and UI/UX Designer.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {contributionProjects.map((project, index) => (
            <motion.article
              key={project.id}
              {...spawnCardProps(index)}
              className="group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-neutral-200/80 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl dark:border-neutral-800/80 dark:bg-neutral-900/40 backdrop-blur-sm"
            >
              {/* Monochrome Browser Chrome Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-neutral-200/80 bg-neutral-50/80 px-4 py-3 dark:border-neutral-800/80 dark:bg-neutral-900/80">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                </div>

                <div className="flex min-w-0 items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1 font-mono text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-neutral-500" />
                  <span className="truncate">{project.domain}</span>
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} in a new tab`}
                  title={`Open ${project.domain}`}
                  className="rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-200/60 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {/* Project Preview Stage */}
              <button
                type="button"
                onClick={() =>
                  onOpenDeviceModal?.({
                    src: project.image,
                    title: project.title,
                    desc: `${project.role} — ${project.description}`,
                    link: project.link,
                    externalText: `Visit ${project.domain}`,
                    hideDetails: true,
                  })
                }
                aria-label={`Inspect full preview of ${project.title}`}
                className="group/preview relative aspect-[16/9] w-full overflow-hidden border-b border-neutral-200/80 bg-neutral-100 text-left focus:outline-none dark:border-neutral-800/80 dark:bg-neutral-950"
              >
                <ImageWithSkeleton
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/preview:scale-[1.03]"
                  containerClassName="h-full w-full"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-300 group-hover/preview:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                    <Maximize2 className="h-3.5 w-3.5" />
                    Inspect Preview
                  </span>
                </div>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                {/* Title, Role & Description */}
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900 transition-colors group-hover:text-shamrock-600 dark:text-white dark:group-hover:text-shamrock-400">
                    {project.title}
                  </h3>

                  {/* Role & Collaboration Metadata */}
                  <div className="mt-2 flex flex-col gap-0.5 text-xs">
                    <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                      {project.role}
                    </span>
                    <span className="text-neutral-500 dark:text-neutral-400">
                      {project.organization}
                    </span>
                  </div>

                  <p className="mt-3 sm:mt-4 text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {project.description}
                  </p>

                  {/* Key Contributions */}
                  <div className="mt-5 border-t border-neutral-100 pt-4 dark:border-neutral-800/80">
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Key Contributions
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5 leading-relaxed">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA Action */}
                <div className="mt-6">
                  <CtaButton
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    fullWidth
                    variant="visit"
                    size="md"
                  >
                    Visit {project.domain}
                  </CtaButton>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
