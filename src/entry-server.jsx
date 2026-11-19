import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export const routes = [
  {
    path: '/',
    pageId: 'home',
    title: 'FSK Prototyping Services | Hardware Prototypes, Mini & Major Projects, Research Papers',
    desc: 'FSK provides paid turnkey hardware prototyping services, working mini projects & major projects, custom PCBs, and publication-ready thesis & research paper writing for students, scholars, and startups.',
    canonical: 'https://fskps.tech/'
  },
  {
    path: '/about',
    pageId: 'about',
    title: 'About FSK Prototyping Services | R&D Lab for Projects & Research',
    desc: 'Learn about FSK Genesis, our engineering tenets, lab infrastructure, and why we build physical prototypes, mini & major projects, and research publications for Students, Scholars, and Startups.',
    canonical: 'https://fskps.tech/about/'
  },
  {
    path: '/services',
    pageId: 'services',
    title: 'Services & Proven Work | Hardware Prototypes, Mini/Major Projects & Thesis Writing',
    desc: 'Explore turnkey engineering services: paid hardware prototyping, IEEE mini & major projects, custom PCB fabrication, and Scopus/SCI research paper and thesis writing.',
    canonical: 'https://fskps.tech/services/'
  },
  {
    path: '/contact',
    pageId: 'contact',
    title: 'Project Intake & Feasibility Review (<2 Hours) | FSK Prototyping Services',
    desc: 'Submit your base paper title, mini/major project topic, thesis requirement, or startup MVP. Receive a fixed BOM quote and engineering feasibility review within 2 hours.',
    canonical: 'https://fskps.tech/contact/'
  }
];

export function render(pageId = 'home') {
  return renderToString(<App initialPage={pageId} />)
}
