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
