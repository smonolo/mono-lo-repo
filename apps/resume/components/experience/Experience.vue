<script setup lang="ts">
import ExperienceCard, {
  type ExperienceCardProps,
} from '~/components/experience/ExperienceCard.vue'

const yearsExperience = new Date().getFullYear() - 2020

const experience: ExperienceCardProps[] = [
  {
    position: 'Senior Software Engineer',
    company: 'Klarna',
    period: 'October 2025 - Present',
    location: 'Via Giuseppe Mazzini, 9, Milan, Italy',
    achievements: [
      'Building and maintaining core services for financial hardship and credit disputes, such as cases involving deceased customers or bankruptcy',
      'Developing and supporting systems for standard disputes, returns, and refunds',
    ],
    skills: [
      'TypeScript',
      'React',
      'React Native',
      'Node.js',
      'AWS',
      'Kafka',
      'AI Tooling',
    ],
    url: 'https://www.klarna.com',
  },
  {
    position: 'Software Engineer',
    company: 'WeRoad',
    period: 'September 2024 - October 2025',
    location: 'Viale Cassala, 30, Milan, Italy',
    achievements: [
      'Developed and maintained an internal platform used by 4000+ travel coordinators and 500+ partners around the world',
      'Contributed to the development of an internal portal used by partners to create and manage tours',
    ],
    skills: [
      'TypeScript',
      'Vue',
      'Nuxt',
      'PHP',
      'Laravel',
      'PostgreSQL',
      'Docker',
      'GCP',
      'RabbitMQ',
    ],
    url: 'https://www.weroad.com',
  },
  {
    position: 'Software Engineer',
    company: 'Kampaay',
    period: 'August 2023 - September 2024',
    location: 'Viale Cassala, 30, Milan, Italy',
    achievements: [
      'Designed and developed a modern and accessible platform used by 150+ businesses across Italy and Sweden',
      'Developed and maintained an in-house internal back office used by 50+ employees across the two countries on a daily basis',
      'Attended technical and product meetings to define roadmaps and 20+ sprints by helping plan 100+ epics and organize workload',
      'Proposed and discussed customer experience and internal efficiency related initiatives to be worked on during sprints',
      'Worked on R&D initiatives including code refactoring, migration to new technologies, gRPC research and AI features',
    ],
    skills: ['TypeScript', 'Vue', 'Nuxt', 'React'],
    url: 'https://www.kampaay.com',
  },
  {
    position: 'Web Engineer',
    company: 'EVNT Games',
    period: 'November 2022 - March 2024',
    location: 'Remote, Europe',
    achievements: [
      'Migrated a Twitch Rivals tournament website to Next.js, improved SEO, created new features and completely changed its design',
      'Built the main marketing website using Next.js, used by customers to view insights and contact the company for business inquiries',
      'Developed a UEFN market related functional website used by 500+ users on a daily basis to view Fortnite maps and creators',
      'Created several private websites used by Twitch and YouTube content creators to display real-time to 5000+ active viewers',
      'Collaborated with external developers to integrate third-party services on gaming related products, such as Overwolf and Tebex',
    ],
    skills: ['TypeScript', 'React', 'Next.js'],
    url: 'https://evnt.games',
  },
  {
    position: 'Web Engineer',
    company: 'Moonsworth',
    period: 'January 2022 - November 2022',
    location: 'Remote, Europe',
    achievements: [
      'Worked with designers and other engineers to release a new major version of a Minecraft launcher used by 100k+ users every day',
      'Developed 2 internal UI component libraries shared across multiple products and published using GitHub Package Registry',
      'Maintained existing marketing websites and migrated the main one from Jekyll to Next.js, improving SEO and performance by 50%',
      'Helped designing new interfaces and layouts on Figma and taking technical decisions along with product managers and designers',
    ],
    skills: ['TypeScript', 'Python', 'Electron', 'React', 'Next.js'],
    url: 'https://www.moonsworth.com',
  },
  {
    position: 'Product Engineer',
    company: 'Top.gg',
    period: 'November 2020 - June 2021',
    location: 'Remote, Europe',
    achievements: [
      'Migrated a Discord bots listing website used by 25k+ users every day from Express to Next.js, improving performance and stability',
      'Collaborated with an external design agency to completely redesign the website, introducing a new design system and library',
      'Maintained an invite-only website that managed auctions based on traffic and previous engagement used by selected users and businesses',
      'Improved existing moderation tools that allowed volunteer and paid staff to review 100+ new Discord bots every day',
    ],
    skills: ['TypeScript', 'Express', 'React', 'Next.js'],
    url: 'https://www.top.gg',
  },
  {
    position: 'Web Engineer',
    company: 'ESL FACEIT Group',
    period: 'March 2020 - December 2021',
    location: 'Remote, Europe',
    achievements: [
      'Joined a small side team of one developer and got familiar with 4 different codebases of products used by 50k+ users every day',
      'Worked on a major release of the popular Minecraft launcher Badlion Client, switching from version 2.0 to 3.0 in about 6 months',
      'Developed internal and content creator related tools to simplify daily tasks and enhance engagement and improve product marketing',
      'Reviewed and implemented user feedback and worked with backend developers to improve existing gRPC infrastructure and automation',
    ],
    skills: ['TypeScript', 'Python', 'Electron', 'React', 'Next.js'],
    url: 'https://www.badlion.net',
  },
]
</script>

<template>
  <SectionBand content-class="px-6 py-8 sm:px-10 sm:py-10">
    <section id="experience" class="space-y-4">
      <div class="flex items-center gap-3">
        <h2 class="text-[18px] font-semibold tracking-tight text-fg">
          Experience
        </h2>
        <span
          class="rounded-[0.5rem] border border-border bg-surface-muted px-2 py-0.5 font-mono text-[12px] font-medium text-fg"
        >
          {{ yearsExperience }} years
        </span>
      </div>

      <ul
        class="divide-y divide-border overflow-hidden rounded-[1rem] border border-border bg-surface"
      >
        <ExperienceCard
          v-for="exp in experience"
          :key="`${exp.company}-${exp.period}`"
          v-bind="exp"
        />
      </ul>
    </section>
  </SectionBand>
</template>
