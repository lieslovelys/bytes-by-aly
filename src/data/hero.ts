import { academicAchievement } from './achievements'

export interface HeroFact {
  label: string
  value: string
}

export interface HeroContent {
  greeting: string
  availability: string
  facts: HeroFact[]
  currently: string
}

export const hero: HeroContent = {
  greeting: "Hello, I'm",
  availability: 'Open to entry-level Web Developer roles',
  facts: [
    { label: 'Based in', value: 'Angono, Rizal, Philippines' },
    { label: 'Program', value: 'BS Computer Engineering' },
    { label: 'Campus', value: 'URS Antipolo' },
    { label: 'Graduating', value: '2027' },
  ],
  currently: academicAchievement,
}

// TODO: Update marquee items to match your latest resume
export const marqueeItems: readonly string[] = [
  'Clean Code',
  'Thoughtful Design',
  'Real-World Systems',
  'Always Learning',
  'Open to Entry-Level Roles',
]
