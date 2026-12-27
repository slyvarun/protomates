import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export const routes = [
  {
    path: '/',
    pageId: 'home',
    title: 'FSK Prototyping | Hardware, Projects & Research Papers',
    desc: 'Paid hardware prototyping services, mini & major projects, custom PCBs, and thesis & research paper writing for students, scholars, and startups.',
    canonical: 'https://www.fskps.tech/'
  },
  {
    path: '/about',
    pageId: 'about',
    title: 'About FSK Prototyping Services | Engineering R&D Lab',
    desc: 'Meet FSK Prototyping Services: our engineering lab building hardware prototypes, mini & major projects, and research publications.',
    canonical: 'https://www.fskps.tech/about/'
  },
  {
    path: '/services',
    pageId: 'services',
    title: 'Services: Prototypes, Mini/Major Projects & Thesis',
    desc: 'Turnkey paid hardware prototyping, IEEE mini & major projects, custom PCBs, and Scopus/SCI research paper and thesis writing services.',
    canonical: 'https://www.fskps.tech/services/'
  },
  {
    path: '/hardware-prototyping-services',
    pageId: 'hardware-prototyping-services',
    title: 'Hardware Prototyping Services | Custom PCB & MVP',
    desc: 'Paid hardware prototyping services for startups and labs: custom multi-layer PCBs, embedded firmware, IoT telemetry, 3D CAD casing, and investor-ready MVPs.',
    canonical: 'https://www.fskps.tech/hardware-prototyping-services/'
  },
  {
    path: '/mini-major-projects',
    pageId: 'mini-major-projects',
    title: 'Mini & Major Projects | Hardware, Code & Viva Prep',
    desc: 'Paid mini project and final-year major project building for B.Tech, M.Tech & Diploma students. Working hardware, source code, report, PPT & viva coaching.',
    canonical: 'https://www.fskps.tech/mini-major-projects/'
  },
  {
    path: '/research-paper-thesis-writing',
    pageId: 'research-paper-thesis-writing',
    title: 'Research Paper & Thesis Writing | IEEE & Scopus',
    desc: 'Original research paper writing, PhD & M.Tech thesis writing, LaTeX formatting, and MATLAB/Python simulations for IEEE, Springer, Elsevier & Scopus.',
    canonical: 'https://www.fskps.tech/research-paper-thesis-writing/'
  },
  {
    path: '/contact',
    pageId: 'contact',
    title: 'Project Intake & Quote (<2 Hours) | FSK Prototyping',
    desc: 'Submit your mini/major project topic, base paper, thesis requirement, or startup MVP for a fixed BOM quote and review within 2 hours.',
    canonical: 'https://www.fskps.tech/contact/'
  }
];

export function render(pageId = 'home') {
  return renderToString(<App initialPage={pageId} />)
}
