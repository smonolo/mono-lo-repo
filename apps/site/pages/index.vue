<script setup lang="ts">
import { activeProjects } from '~/data/projects'

const circles = [
  'w-10 h-10 group-hover:w-2 group-hover:h-2',
  'w-8 h-8 group-hover:w-4 group-hover:h-4',
  'w-6 h-6 group-hover:w-6 group-hover:h-6',
  'w-4 h-4 group-hover:w-8 group-hover:h-8',
  'w-2 h-2 group-hover:w-10 group-hover:h-10',
]

const showResumeSiteWarning = () => {
  alert(
    "Heads up: the resume site doesn't have dark mode. Your eyes might need a moment."
  )
}
</script>

<template>
  <div>
    <SectionBand
      label="intro section"
      content-class="px-6 py-8 sm:px-10 sm:py-10"
    >
      <hgroup class="space-y-2">
        <h1
          class="font-heading text-[32px] leading-tight font-bold tracking-[-0.5px] text-fg"
        >
          Hi there, I'm Stefano.
        </h1>
        <p class="text-[16px] leading-relaxed text-muted">
          I'm a software engineer passionate about technology, gaming, transport,
          and emergency response.
        </p>
      </hgroup>
    </SectionBand>

    <BannerBand
      color="var(--brand)"
      bg-class="bg-brand gap-x-8"
      label="squares"
    >
      <div
        v-for="key in 3"
        :key="key"
        class="h-14 w-14 rounded-[0.5rem] bg-white transition-transform hover:scale-125"
      />
    </BannerBand>

    <SectionBand
      label="work section"
      content-class="space-y-4 px-6 py-8 text-[16px] leading-relaxed text-muted sm:px-10 sm:py-10"
    >
      <p>
        I work as a software engineer at
        <a
          href="https://www.klarna.com/?ref=smnl.dev"
          target="_blank"
          rel="noopener noreferrer"
          class="text-fg hover:text-[#ffa8cd] hover:underline focus-visible:underline"
        >
          Klarna</a
        >, where my main focus is building and maintaining services for
        financial hardship and credit disputes, such as deceased customers and
        bankruptcy. I additionally support systems for standard disputes,
        returns, and refunds.
      </p>
      <p>
        Beyond product engineering, I enjoy working on infrastructure and
        networking, including cloud providers, VMs, containers, and full-stack
        backend services.
      </p>
      <p>
        I use AI regularly in my work and personal projects. It helps me explore
        ideas, work through unfamiliar problems, and take some of the repetition
        out of building software.
      </p>
    </SectionBand>

    <BannerBand
      color="#a855f7"
      bg-class="bg-sm-purple flex-col gap-3"
      label="lines"
    >
      <div
        v-for="(line, index) in [
          {
            width: 'w-36 sm:w-48',
            shift: 'group-hover:-translate-x-4',
            duration: 'duration-300',
          },
          {
            width: 'w-48 sm:w-64',
            shift: 'group-hover:translate-x-2',
            duration: 'duration-500',
          },
          {
            width: 'w-32 sm:w-40',
            shift: 'group-hover:translate-x-6',
            duration: 'duration-700',
          },
        ]"
        :key="index"
        class="flex h-5 items-center gap-3"
        :class="index === 1 ? 'sm:-translate-x-5' : 'sm:translate-x-5'"
      >
        <div
          v-if="index !== 1"
          :class="[line.shift, line.duration]"
          class="bg-canvas h-5 w-5 shrink-0 rounded-[0.25rem] transition-transform"
        />
        <div
          :class="[line.width, line.shift, line.duration]"
          class="h-1 rounded-full bg-white transition-transform"
        />
        <div
          v-if="index === 1"
          :class="[line.shift, line.duration]"
          class="bg-canvas h-5 w-5 shrink-0 rounded-[0.25rem] transition-transform"
        />
      </div>
    </BannerBand>

    <SectionBand
      label="projects section"
      content-class="space-y-4 px-6 py-8 text-[16px] leading-relaxed text-muted sm:px-10 sm:py-10"
    >
      <p>
        Outside work, I spend time on a few projects of my own. They give me
        room to try new ideas, build useful tools, and refine the small details
        that make something enjoyable to use. These are the ones I'm working on
        right now.
      </p>
      <ul
        class="divide-y divide-border overflow-hidden rounded-[1rem] border border-border bg-surface text-[14px]"
      >
        <li
          v-for="project in activeProjects"
          :key="project.name"
          class="flex flex-col gap-1 px-4 py-3 transition-colors hover:bg-surface-hover sm:flex-row sm:items-center sm:justify-between sm:gap-4"
        >
          <span class="min-w-0 sm:truncate">
            <span class="font-medium text-fg">{{ project.name }}</span>
            <span class="text-muted"> — {{ project.description }}</span>
          </span>
          <a
            :href="`https://${project.domain}/?ref=smnl.dev`"
            target="_blank"
            rel="noopener noreferrer"
            class="w-fit shrink-0 font-mono text-[13px] text-fg transition-opacity outline-none hover:underline hover:opacity-80 focus-visible:underline focus-visible:ring-2 focus-visible:ring-border-strong sm:text-right"
          >
            {{ project.domain }}
          </a>
        </li>
      </ul>
      <NuxtLink
        to="/projects"
        class="inline-flex h-9 shrink-0 items-center justify-center rounded-[0.625rem] border border-transparent bg-fg px-3.5 text-[14px] font-medium whitespace-nowrap text-fg-inverse transition-opacity outline-none select-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-border-strong"
      >
        Read more
      </NuxtLink>
    </SectionBand>

    <BannerBand
      color="#f07835"
      bg-class="bg-[#f07835] gap-5"
      label="triangles"
    >
      <svg
        viewBox="0 0 100 100"
        class="h-8 w-8 text-white transition-transform duration-500 group-hover:-translate-y-3 motion-reduce:transition-none"
      >
        <path
          d="M50 12 90 90 10 90Z"
          fill="currentColor"
          stroke="currentColor"
          stroke-linejoin="round"
          stroke-width="14"
        />
      </svg>
      <svg
        viewBox="0 0 100 100"
        class="text-canvas h-16 w-16 transition-transform duration-700 group-hover:translate-y-3 motion-reduce:transition-none"
      >
        <path
          d="M50 12 90 90 10 90Z"
          fill="currentColor"
          stroke="currentColor"
          stroke-linejoin="round"
          stroke-width="14"
        />
      </svg>
      <svg
        viewBox="0 0 100 100"
        class="h-12 w-12 text-white transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none"
      >
        <path
          d="M50 12 90 90 10 90Z"
          fill="currentColor"
          stroke="currentColor"
          stroke-linejoin="round"
          stroke-width="14"
        />
      </svg>
    </BannerBand>

    <SectionBand
      label="volunteering section"
      content-class="space-y-4 px-6 py-8 text-[16px] leading-relaxed text-muted sm:px-10 sm:py-10"
    >
      <p>
        Outside tech, I serve as a volunteer for the
        <a
          href="https://www.regione.lombardia.it/sicurezza-e-protezione-civile/pianificazione-allertamento-e-gestione-emergenze/gestione-delle-emergenze/il-sistema-di-protezione-civile?ref=smnl.dev"
          target="_blank"
          rel="noopener noreferrer"
          class="text-fg hover:text-[#45b777] hover:underline focus-visible:underline"
        >
          Italian Civil Protection in Lombardy</a
        >, with training covering wildfire fighting, flood response, high-risk
        operations, and rescue diving. My hobbies include gaming, getting my
        boating license, and working towards an advanced scuba certification.
      </p>
    </SectionBand>

    <BannerBand
      color="#ffffff"
      bg-class="bg-white gap-x-4"
      label="circles"
    >
      <div
        v-for="(circle, index) in circles"
        :key="index"
        :class="circle"
        class="bg-brand rounded-full transition-[width,height]"
      />
    </BannerBand>

    <SectionBand
      label="resume section"
      content-class="space-y-4 px-6 py-8 text-[16px] leading-relaxed text-muted sm:px-10 sm:py-10"
    >
      <p>
        I've kept this site minimal. If you're looking for my resume and want to
        learn more about my experience, you can find it at
        <a
          href="https://resume.smnl.dev/?ref=smnl.dev"
          target="_blank"
          rel="noopener noreferrer"
          class="text-fg hover:underline focus-visible:underline"
          @click="showResumeSiteWarning"
        >
          resume.smnl.dev</a
        >.
      </p>
      <p>That's it, now you'll find the footer.</p>
    </SectionBand>
  </div>
</template>
