export type Project = {
  name: string
  description: string
  details: string
  domain: string
  githubUrl?: string
}

export const activeProjects: Project[] = [
  {
    name: 'OpenAIB',
    description: 'Independent tools for wildfire response',
    details:
      'The brand behind AIB Camera and AIB SITAC: a field camera and a shared tactical map for wildfire response. Independent and unofficial, not affiliated with public agencies.',
    domain: 'aib.smnl.dev',
    githubUrl: 'https://github.com/smonolo/aib-site',
  },
  {
    name: 'AIB SITAC',
    description: 'Tactical situation map for wildfires',
    details:
      'Part of OpenAIB. An unofficial shared tactical map for wildfire response: timestamped marks, link-based rooms, and a scrubbable timeline. Built for operators; open to anyone.',
    domain: 'aib.smnl.dev/sitac',
    githubUrl: 'https://github.com/smonolo/aib-sitac',
  },
  {
    name: 'AIB Camera',
    description: 'Field camera for wildfire photos',
    details:
      'Part of OpenAIB. An independent mobile field camera that burns date, time, GPS, and place into each photo. Offline-first, no account, open to anyone documenting wildfires.',
    domain: 'aib.smnl.dev/camera',
    githubUrl: 'https://github.com/smonolo/aib-camera',
  },
  {
    name: 'GVPCBG',
    description: 'Civil protection association site',
    details:
      'Institutional website for SAFETY TEAM OdV (GVPCBG), volunteer civil protection in Busto Garolfo: photo gallery, news, and announcements editable in Sanity Studio.',
    domain: 'gvpcbg.smnl.dev',
    githubUrl: 'https://github.com/smonolo/gvpcbg',
  },
  {
    name: 'Rails',
    description: 'Web-based railway simulator',
    details:
      'A browser-based railway simulator focused on train movement and a clear, interactive interface.',
    domain: 'rails.smnl.dev',
    githubUrl: 'https://github.com/smonolo/rails',
  },
  {
    name: 'MFD',
    description: 'Physical display-style dashboard',
    details:
      'A dashboard styled as a physical multi-function display, with bezel controls and system views.',
    domain: 'mfd.smnl.dev',
    githubUrl: 'https://github.com/smonolo/mono-lo-repo/tree/main/apps/mfd',
  },
  {
    name: 'MXC',
    description: 'FiveM resources and tools',
    details:
      'FiveM resources and tools, alongside the storefront and feedback sites I built for MXC.',
    domain: 'markz3d.com',
  },
]
