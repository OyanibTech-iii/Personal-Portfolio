import { motion } from 'framer-motion'
import CtaButton from './CtaButton'
import { spawnHeadingProps, spawnCardProps } from '@/lib/motion'

interface ReactNativeAppsSectionProps {
  onOpenDownloadModal: (project: { title: string; downloadLink: string }) => void
}

interface BaseAppItem {
  title: string
  description: string
  technologies: string[]
  actionLabel: string
}

type AppItem =
  | (BaseAppItem & { actionType: 'download'; downloadLink: string })
  | (BaseAppItem & { actionType: 'repo'; repoLink: string })

export default function ReactNativeAppsSection({ onOpenDownloadModal }: ReactNativeAppsSectionProps) {
  const apps: AppItem[] = [
    {
      title: 'Growfico Mobile',
      description: 'The React Native mobile version of Growfico, designed for on-the-go agriculture management. Features real-time crop monitoring, sustainability tracking, and offline data support.',
      technologies: ['React Native', 'TypeScript', 'Redux', 'Native Modules'],
      actionType: 'download',
      actionLabel: 'Download APK (Release)',
      downloadLink: 'https://github.com/OyanibTech-iii/OyanibTech-iii-APPDEV_B_OYANIB/releases/download/v1.0.0/app-release.apk'
    },
    {
      title: 'zhs4tra — Image Metadata Stripper',
      description: 'A zero-telemetry cybersecurity and OPSEC CLI tool written in 100% safe Rust for Linux and Windows. Removes EXIF, GPS coordinates, camera serials, XMP, IPTC, and ICC metadata via dual pixel re-encoding and lossless chunk stripping, with post-sanitization verification, zero-fill scrubs, filename randomization, and timestamp zeroing.',
      technologies: ['Cybersecurity', 'Rust', 'CLI', 'OPSEC'],
      actionType: 'repo',
      actionLabel: 'View Repository on GitHub',
      repoLink: 'https://github.com/OyanibTech-iii/image-striper'
    }
  ]

  return (
    <section id="mobile-apps" className="mt-20 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center mb-8 sm:mb-12">
          <motion.h2 
            {...spawnHeadingProps(0)}
            className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">React Native & CLI Apps</motion.h2>
          <motion.p 
            {...spawnHeadingProps(0.08)}
            className="mt-3 sm:mt-4 text-neutral-600 dark:text-neutral-400 max-w-2xl text-balance text-sm sm:text-base md:text-lg">
            High-performance mobile applications built with React Native CLI alongside security-focused command-line tools engineered for native efficiency and cross-platform reliability.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {apps.map((app, i) => {
            return (
              <motion.div 
                key={app.title}
                {...spawnCardProps(i)}
                className="group relative flex flex-col rounded-2xl sm:rounded-3xl border border-neutral-200/80 bg-white p-6 sm:p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl dark:border-neutral-800/80 dark:bg-neutral-900/40 backdrop-blur-sm"
              >
                <div className="mb-6 flex flex-wrap gap-2">
                  {app.technologies.map(tech => (
                    <span key={tech} className="inline-flex items-center rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white transition-colors group-hover:text-shamrock-600 dark:group-hover:text-shamrock-400">
                    {app.title}
                  </h3>
                  <p className="mt-2 sm:mt-3 text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed">
                    {app.description}
                  </p>
                </div>

                <div className="mt-8">
                  {app.actionType === 'download' ? (
                    <CtaButton
                      variant="download"
                      fullWidth
                      size="md"
                      onClick={() => onOpenDownloadModal({ title: app.title, downloadLink: app.downloadLink })}
                    >
                      {app.actionLabel}
                    </CtaButton>
                  ) : (
                    <CtaButton
                      href={app.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="visit"
                      fullWidth
                      size="md"
                    >
                      {app.actionLabel}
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
