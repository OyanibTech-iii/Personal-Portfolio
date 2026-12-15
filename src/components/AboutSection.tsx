import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MOTION_EASE, MOTION_VIEWPORT } from '@/lib/motion'
import { FaGithub, FaBehance, FaChevronDown, FaChevronUp, FaChevronRight } from 'react-icons/fa'
import { SiTryhackme } from 'react-icons/si'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, Cell, LabelList } from 'recharts'
import { ProgressBarCircle } from "@/components/base/progress-indicators/progress-circles"
import SpecularButton from "@/components/SpecularButton"
import profileImg from '../assets/prof.webp'

import certImg from '../assets/e-cert.webp'
import cert2Img from '../assets/e-cert-2.webp'
import cisspCertImg from '../assets/cissp certification.webp'
import isc2Cert1Img from '../assets/isc2 cert/cc domain 1.webp'
import isc2Cert2Img from '../assets/isc2 cert/cc domain 2.webp'
import isc2Cert3Img from '../assets/isc2 cert/cc domain 3.webp'
import isc2Cert4Img from '../assets/isc2 cert/cc domain 4.webp'
import isc2Cert5Img from '../assets/isc2 cert/cc domain 5.webp'
import hackForGovCertImg from '../assets/hackforgov-certificate.webp'
import opswatCipCertImg from '../assets/introduction_to_cip.webp'
import pythonAiCertImg from '../assets/python-ai-integration-certificate.webp'
import { Button } from './ui/button'
import { ImageWithSkeleton } from './ui/image-with-skeleton'
import { preloadImages } from '@/lib/image-cache'

interface Certificate {
  src: string
  title: string
  issuer: string
  year: string
  url?: string
  description?: string
}

interface AboutSectionProps {
  onOpenCertModal: (cert: Certificate) => void
}

interface ProfileLink {
  id: string
  name: string
  url: string
  baseColor: string
  icon?: React.ComponentType<{ className?: string }>
  iconColor?: string
  imageSrc?: string
}

const DEFAULT_VISIBLE_PROFILE_LINKS = 2

const profileLinks: ProfileLink[] = [
  {
    id: 'behance',
    name: 'pacificooyanibcreate',
    url: 'https://www.behance.net/pacificooyanibcreate',
    baseColor: '#71717a',
    icon: FaBehance,
  },
  {
    id: 'github',
    name: 'OyanibTech-iii',
    url: 'https://github.com/OyanibTech-iii',
    baseColor: '#24292f',
    icon: FaGithub,
  },
  {
    id: 'picoctf',
    name: 'picoCTF (doejohn)',
    url: 'https://learn.cylabacademy.org/users/doejohn',
    baseColor: '#1e293b',
    imageSrc: '/picoCTF.png',
  },
  {
    id: 'codelivly',
    name: 'CodeLivly (zhs4tra)',
    url: 'https://codelivly.com/profile/zhs4tra',
    baseColor: '#1e293b',
    imageSrc: '/codelivly.png',
  },
  {
    id: 'tryhackme',
    name: 'TryHackMe (zhs4tra)',
    url: 'https://tryhackme.com/p/zhs4tra?utm_campaign=social_share&utm_medium=social&utm_content=profile&cardVersion=f1b470bd3b25&utm_source=copy&sharerId=6ade34c570ddb2917938afb8',
    baseColor: '#1e293b',
    icon: SiTryhackme,
    iconColor: 'text-red-500',
  },
]

const skillData = [
  { subject: 'Frontend', A: 95, fullMark: 100 },
  { subject: 'Backend', A: 85, fullMark: 100 },
  { subject: 'UI/UX Design', A: 90, fullMark: 100 },
  { subject: 'Cybersecurity', A: 80, fullMark: 100 },
  { subject: 'Networking', A: 75, fullMark: 100 },
  { subject: 'Mobile Dev', A: 85, fullMark: 100 },
];

const focusData = [
  { name: 'Sys Admin', value: 32 },
  { name: 'Symfony', value: 74 },
  { name: 'Docker', value: 37 },
  { name: 'Laravel', value: 23 },
  { name: 'NextJS React', value: 42.6 },
  { name: 'Python', value: 38 },
];

export default function AboutSection({ onOpenCertModal }: AboutSectionProps) {
  // Default state is hidden
  const [showAccreditations, setShowAccreditations] = useState(false)
  const [showAllIsc2, setShowAllIsc2] = useState(false)
  const [showAllLinks, setShowAllLinks] = useState(false)
  const [scrollDirection, setScrollDirection] = useState<'down' | 'up'>('down')
  const [isFloatingPillVisible, setIsFloatingPillVisible] = useState(false)
  const accreditationsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let lastScrollY = window.scrollY
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const diff = currentScrollY - lastScrollY
      if (Math.abs(diff) > 8) {
        const nextDirection = diff > 0 ? 'down' : 'up'
        setScrollDirection((prev) => (prev !== nextDirection ? nextDirection : prev))
        lastScrollY = currentScrollY
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const certificates = useMemo<Certificate[]>(() => [
    {
      src: opswatCipCertImg,
      title: 'Introduction to Critical Infrastructure Protection (ICIP)',
      issuer: 'OPSWAT Academy',
      year: '2026',
      url: 'https://learn.opswatacademy.com/certificate/4Woypeljpw',
    },
    {
      src: pythonAiCertImg,
      title: 'Python Programming with AI Integration',
      issuer: 'DICT Region VI – ILCDB',
      year: '2026',
      description:
        'Certificate of Attendance for actively participating in "Python Programming with AI Integration," conducted by DICT Region VI through its ICT Literacy and Competency Development Bureau on November 23, 2026 (4 hours, via Zoom Platform). Ref: 2026_IS_1147 • Signed by Gymeo Y. Sollano, OIC, Office of the Regional Director, DICT Region VI.',
    },
    { src: hackForGovCertImg, title: 'HackForGov 5 – Negros Island Region', issuer: 'DICT & CERT-PH', year: '2026' },
    { src: certImg, title: 'Intellectual Property', issuer: 'Mindoro State University', year: '2025' },
    { src: cert2Img, title: 'Internet of Things', issuer: 'Mindoro State University', year: '2025' },
    { src: cisspCertImg, title: 'CISSP Certification', issuer: 'Cisco', year: '2025' },
    { src: isc2Cert1Img, title: 'Domain 1 – Certified in Cybersecurity', issuer: 'ISC2', year: '2026' },
    { src: isc2Cert2Img, title: 'Domain 2 – Certified in Cybersecurity', issuer: 'ISC2', year: '2026' },
    { src: isc2Cert3Img, title: 'Domain 3 – Certified in Cybersecurity', issuer: 'ISC2', year: '2026' },
    { src: isc2Cert4Img, title: 'Domain 4 – Certified in Cybersecurity', issuer: 'ISC2', year: '2026' },
    { src: isc2Cert5Img, title: 'Domain 5 – Certified in Cybersecurity', issuer: 'ISC2', year: '2026' }
  ], [])

  const isc2CertificatesCount = useMemo(
    () => certificates.filter((c) => c.issuer === 'ISC2').length,
    [certificates]
  )

  const displayedCertificates = useMemo(() => {
    if (showAllIsc2) return certificates
    let seenIsc2 = false
    return certificates.filter((c) => {
      if (c.issuer !== 'ISC2') return true
      if (!seenIsc2) {
        seenIsc2 = true
        return true
      }
      return false
    })
  }, [certificates, showAllIsc2])

  const firstIsc2Title = useMemo(
    () => certificates.find((c) => c.issuer === 'ISC2')?.title,
    [certificates]
  )

  // Pre-cache profile and certificate images into browser and memory cache
  const handlePreload = useCallback(() => {
    preloadImages([profileImg, ...certificates.map((c) => c.src)])
  }, [certificates])

  // Preload on idle so images are ready before user clicks
  useEffect(() => {
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const handle = (window as Window & { requestIdleCallback: (cb: () => void) => number }).requestIdleCallback(() => {
        handlePreload()
      })
      return () => {
        if ('cancelIdleCallback' in window) {
          (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(handle)
        }
      }
    } else {
      const timer = setTimeout(handlePreload, 1200)
      return () => clearTimeout(timer)
    }
  }, [handlePreload])

  const handleCollapseAccreditations = (smoothScroll = true) => {
    if (smoothScroll && accreditationsRef.current) {
      const rect = accreditationsRef.current.getBoundingClientRect();
      const isScrolledPast = rect.top < 40;
      if (isScrolledPast) {
        const yOffset = -90;
        const y = rect.top + window.scrollY + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        setTimeout(() => {
          setShowAccreditations(false);
        }, 350);
        return;
      }
    }
    setShowAccreditations(false);
  };

  const toggleAccreditations = () => {
    if (showAccreditations) {
      handleCollapseAccreditations(true);
    } else {
      setShowAccreditations(true);
    }
  };

  useEffect(() => {
    if (!showAccreditations) {
      setIsFloatingPillVisible(false);
      return;
    }

    const checkVisibility = () => {
      if (!accreditationsRef.current) return;
      const rect = accreditationsRef.current.getBoundingClientRect();
      // Show floating pill when top header is scrolled above viewport (top < 50)
      // and user is still within the accreditations section (bottom > 180)
      const isPastHeader = rect.top < 50;
      const isStillInSection = rect.bottom > 180;
      setIsFloatingPillVisible(isPastHeader && isStillInSection);
    };

    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility, { passive: true });
    checkVisibility();
    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };
  }, [showAccreditations]);

  const displayedLinks = showAllLinks ? profileLinks : profileLinks.slice(0, DEFAULT_VISIBLE_PROFILE_LINKS)

  return (
    <section id="about" className="relative isolate overflow-hidden rounded-3xl bg-white/70 p-5 sm:p-8 md:p-12 backdrop-blur-sm transition-colors duration-300 dark:bg-neutral-900/50">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-12 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, x: -24, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: 0.65, ease: MOTION_EASE }}
          className="md:col-span-1 space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={MOTION_VIEWPORT}
            transition={{ duration: 0.6, ease: MOTION_EASE }}
            className="w-full"
          >
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-neutral-200/60 dark:border-neutral-800/60 bg-neutral-100/50 dark:bg-neutral-900/50 shadow-sm">
              <ImageWithSkeleton
                src={profileImg}
                alt="Profile portrait"
                containerClassName="w-full h-full"
                className="w-full h-full object-contain rounded-2xl"
                skeletonClassName="w-full h-full rounded-2xl bg-neutral-200/80 dark:bg-neutral-800/80"
                loading="eager"
              />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: scrollDirection === 'down' ? 18 : -18, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={MOTION_VIEWPORT}
            transition={{ duration: 0.55, delay: 0.1, ease: MOTION_EASE }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {displayedLinks.map((link) => {
              const IconComponent = link.icon
              return (
                <SpecularButton
                  key={link.id}
                  size="sm"
                  radius={18}
                  tintOpacity={0}
                  blur={0}
                  lineColor="#ffffff"
                  baseColor={link.baseColor}
                  intensity={1}
                  shineSize={12}
                  shineFade={40}
                  thickness={1}
                  followMouse
                  proximity={250}
                  autoAnimate={false}
                  onClick={() => window.open(link.url, '_blank', 'noreferrer')}
                  className="cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    {link.imageSrc ? (
                      <img src={link.imageSrc} alt={link.name} className="h-8 w-8 object-contain" />
                    ) : IconComponent ? (
                      <IconComponent className={`h-4 w-4 ${link.iconColor ?? ''}`.trim()} />
                    ) : null}
                    {link.name}
                  </span>
                </SpecularButton>
              )
            })}
            {profileLinks.length > DEFAULT_VISIBLE_PROFILE_LINKS && (
              <SpecularButton
                size="sm"
                radius={18}
                tintOpacity={0}
                blur={0}
                lineColor="#ffffff"
                baseColor="#27272a"
                intensity={1}
                shineSize={12}
                shineFade={40}
                thickness={1}
                followMouse
                proximity={250}
                autoAnimate={false}
                onClick={() => setShowAllLinks((prev) => !prev)}
                className="cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5 font-medium text-xs sm:text-sm">
                  {showAllLinks ? 'See Less' : 'See More'}
                  {showAllLinks ? <FaChevronUp className="h-3 w-3" /> : <FaChevronDown className="h-3 w-3" />}
                </span>
              </SpecularButton>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: scrollDirection === 'down' ? 24 : -24, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            viewport={MOTION_VIEWPORT}
            transition={{
              duration: 0.65,
              delay: 0.18,
              ease: MOTION_EASE,
            }}
            whileHover={{ scale: 1.02 }}
            className="h-64 w-full rounded-2xl bg-neutral-50/60 dark:bg-neutral-950/20 p-2 border border-neutral-200/60 dark:border-neutral-800/60 transition-colors duration-300"
          >
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillData}>
                <PolarGrid stroke="var(--color-shamrock-500)" strokeOpacity={0.6} />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: 'var(--color-muted-foreground)', fontSize: 10, fontWeight: 600 }} 
                />
                <Radar
                  name="Proficiency"
                  dataKey="A"
                  stroke="var(--color-shamrock-500)"
                  fill="var(--color-shamrock-500)"
                  fillOpacity={0.3}
                  isAnimationActive={true}
                  animationDuration={1000}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-background)', 
                    borderRadius: '12px', 
                    border: '1px solid var(--color-border)',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    color: 'var(--color-foreground)'
                  }}
                  itemStyle={{ color: 'var(--color-foreground)' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: 0.65, delay: 0.08, ease: MOTION_EASE }}
          className="md:col-span-2"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">Professional Profile</h2>
          <p className="mt-3 sm:mt-6 max-w-prose text-sm sm:text-base md:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed text-balance text-left">
            I'm a versatile software engineer and cybersecurity enthusiast focused on building secure, fast,
            and visually cohesive digital ecosystems. I specialize in bridging the gap between robust backend 
            logic and delightful user experiences through clean code and modern design systems.
          </p>
          
          <div className="mt-6 sm:mt-8">
            <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white">Bachelor of Information Technology</h3>
            <p className="text-xs sm:text-sm font-medium text-shamrock-600 dark:text-shamrock-400 mt-1">Negros Oriental State University</p>
          </div>

          <div className="mt-8 sm:mt-12 grid gap-6 sm:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              viewport={MOTION_VIEWPORT}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: MOTION_EASE,
              }}
              whileHover={{ y: -4 }}
              className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-neutral-50 dark:bg-neutral-950/30 border border-neutral-200 dark:border-neutral-800 shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <h3 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white mb-6 sm:mb-8 uppercase tracking-widest text-center">Core Competencies</h3>
              <div className="flex flex-wrap justify-center gap-6">
                <ProgressBarCircle size="xs" label="Full-Stack Development" min={0} max={100} value={70} />
                <ProgressBarCircle size="xs" label="Cybersecurity" min={0} max={100} value={30} />
                <ProgressBarCircle size="xs" label="UI/UX Design" min={0} max={100} value={90} />
                <ProgressBarCircle size="xs" label="Machine Learning" min={0} max={100} value={23} />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              viewport={MOTION_VIEWPORT}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: MOTION_EASE,
              }}
              whileHover={{ y: -4 }}
              className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-neutral-50 dark:bg-neutral-950/30 border border-neutral-200 dark:border-neutral-800 shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <h3 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white mb-4 sm:mb-6 uppercase tracking-widest text-center">Current Focus</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart layout="vertical" data={focusData} margin={{ left: 10, right: 30, top: 10, bottom: 10 }}>
                    <XAxis type="number" hide domain={[0, 100]} />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12, fontWeight: 600 }}
                      width={100}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip 
                      cursor={{ fill: 'transparent' }}
                      contentStyle={{ 
                        backgroundColor: 'var(--color-background)', 
                        borderRadius: '8px', 
                        border: '1px solid var(--color-border)',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                        color: 'var(--color-foreground)'
                      }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24} isAnimationActive={true} animationDuration={1000}>
                      {focusData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill="var(--color-shamrock-500)" fillOpacity={0.6 + (index * 0.1)} />
                      ))}
                      <LabelList 
                        dataKey="value" 
                        position="right" 
                        formatter={(value) => `${value}%`} 
                        className="fill-neutral-500 dark:fill-neutral-400 text-[10px] font-bold" 
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      
      <div ref={accreditationsRef} className="mx-auto mt-16 max-w-5xl scroll-mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: 0.55, ease: MOTION_EASE }}
          className="mb-8 flex items-center justify-start"
        >
          <SpecularButton
            size="md"
            radius={20}
            tintOpacity={0}
            blur={0}
            lineColor="#ffffff"
            baseColor="#27272a"
            intensity={1}
            shineSize={14}
            shineFade={40}
            thickness={1}
            followMouse
            proximity={250}
            autoAnimate={false}
            onClick={toggleAccreditations}
            className="cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5 font-bold text-sm sm:text-base">
              <span>Accreditations</span>
              <span className="rounded-full bg-neutral-900/10 px-2 py-0.5 text-xs font-semibold text-neutral-900 border border-neutral-900/15 dark:bg-neutral-100/20 dark:text-neutral-200 dark:border-neutral-400/20">
                {certificates.length}
              </span>
              {showAccreditations ? (
                <FaChevronUp className="h-3.5 w-3.5" />
              ) : (
                <FaChevronRight className="h-3.5 w-3.5" />
              )}
            </span>
          </SpecularButton>
        </motion.div>
        {showAccreditations && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {displayedCertificates.map((c, i) => {
                  const isFirstIsc2 = c.title === firstIsc2Title && isc2CertificatesCount > 1
                  const hiddenIsc2Count = isc2CertificatesCount - 1
                  return (
                    <motion.figure
                      key={c.title}
                      layout
                      initial={{ opacity: 0, y: 20, scale: 0.97, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: 12, scale: 0.96, filter: 'blur(4px)' }}
                      transition={{ delay: Math.min(i, 6) * 0.04, duration: 0.35, ease: MOTION_EASE }}
                      whileHover={{ y: -5 }}
                      className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200/70 bg-white/60 p-4 shadow-sm transition-shadow duration-300 dark:border-neutral-800/70 dark:bg-neutral-900/50"
                    >
                      <ImageWithSkeleton
                        src={c.src}
                        alt={c.title}
                        containerClassName="h-40 w-full rounded-xl mb-4"
                        className="h-full w-full object-cover rounded-xl"
                        loading="lazy"
                      />
                      <figcaption className="flex flex-1 flex-col">
                        <p className="text-sm font-bold text-neutral-900 dark:text-white line-clamp-1">{c.title}</p>
                        <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                          {c.issuer} • {c.year}
                          {isFirstIsc2 && !showAllIsc2 && ` (+${hiddenIsc2Count} more)`}
                        </p>
                        <div className="mt-auto pt-4 flex flex-col gap-2">
                          <Button
                            onClick={() => onOpenCertModal(c)}
                            variant="outline"
                            size="sm"
                            className="w-full rounded-xl hover:bg-shamrock-500 hover:text-white cursor-pointer"
                          >
                            View Credential
                          </Button>
                          {isFirstIsc2 && (
                            <Button
                              onClick={() => setShowAllIsc2((prev) => !prev)}
                              variant="secondary"
                              size="sm"
                              className="w-full rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-semibold cursor-pointer"
                            >
                              <span>
                                {showAllIsc2 ? 'See Less ISC2' : `See More (+${hiddenIsc2Count} ISC2)`}
                              </span>
                              {showAllIsc2 ? (
                                <FaChevronUp className="h-3 w-3" />
                              ) : (
                                <FaChevronDown className="h-3 w-3" />
                              )}
                            </Button>
                          )}
                        </div>
                      </figcaption>
                    </motion.figure>
                  )
                })}
              </AnimatePresence>
            </div>

            {/* Bottom Collapse Button */}
            <div className="flex justify-center pt-2">
              <SpecularButton
                size="sm"
                radius={18}
                tintOpacity={0}
                blur={0}
                lineColor="#ffffff"
                baseColor="#27272a"
                intensity={1}
                shineSize={12}
                shineFade={40}
                thickness={1}
                followMouse
                proximity={250}
                autoAnimate={false}
                onClick={() => handleCollapseAccreditations(true)}
                className="cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 font-medium text-xs sm:text-sm">
                  <span>Hide Accreditations</span>
                  <FaChevronUp className="h-3 w-3" />
                </span>
              </SpecularButton>
            </div>
          </div>
        )}
      </div>

      {/* Floating Mobile Collapse Pill */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showAccreditations && isFloatingPillVisible && (
              <motion.div
                initial={{ opacity: 0, y: 25, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 md:hidden pointer-events-auto"
              >
                <SpecularButton
                  size="sm"
                  radius={24}
                  tintOpacity={0}
                  blur={0}
                  lineColor="#ffffff"
                  baseColor="#18181b"
                  intensity={1.2}
                  shineSize={14}
                  shineFade={35}
                  thickness={1.2}
                  followMouse={false}
                  autoAnimate={true}
                  onClick={() => handleCollapseAccreditations(true)}
                  className="cursor-pointer shadow-2xl"
                >
                  <span className="inline-flex items-center gap-2 font-semibold text-xs py-0.5 px-1">
                    <span>Hide Accreditations</span>
                    <FaChevronUp className="h-3 w-3" />
                  </span>
                </SpecularButton>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}
