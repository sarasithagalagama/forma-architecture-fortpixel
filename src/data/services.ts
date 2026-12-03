import { ServiceItem } from '@/types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'architectural-design',
    number: '01',
    title: 'Architectural Design',
    shortDescription:
      'Site-responsive residential and commercial architecture shaped by light, climate, and enduring natural materials.',
    fullDescription:
      'We approach architecture as the thoughtful choreography of space, proportion, and environment. From initial site analysis to conceptual form-making, our architectural studies prioritize passive comfort, structural clarity, and a quiet relationship with the surrounding landscape.',
    deliverables: [
      'Residential concepts',
      'Spatial organization',
      'Architectural form',
      'Material exploration',
      'Conceptual visualization',
    ],
    image: '/images/services/architectural-design.webp',
    imageAlt: 'Contemporary concrete and limestone architectural volume in soft daylight',
    relatedProjectSlugs: ['the-courtyard-house', 'between-shores'],
  },
  {
    id: 'interior-design',
    number: '02',
    title: 'Interior Design',
    shortDescription:
      'Calm, tactile interiors where natural stone, timber, and linen create spaces of understated luxury.',
    fullDescription:
      'Our interior direction focuses on how a space feels to inhabit day after day. We curate cohesive material palettes, bespoke joinery, and considered lighting concepts that honour the architecture while bringing warmth and human scale to every room.',
    deliverables: [
      'Residential interiors',
      'Furniture and material direction',
      'Lighting concepts',
      'Colour and texture',
      'Spatial atmosphere',
    ],
    image: '/images/services/interior-design.webp',
    imageAlt: 'Minimalist residential interior with linen seating and natural oak joinery',
    relatedProjectSlugs: ['still-residence', 'origin-cafe'],
  },
  {
    id: 'commercial-hospitality',
    number: '03',
    title: 'Commercial & Hospitality Design',
    shortDescription:
      'Distinctive workplaces, cafés, and boutique retreats designed around human experience and brand identity.',
    fullDescription:
      'Commercial and hospitality spaces should leave a lasting emotional impression. We design environments—from intimate specialty cafés to creative studios and retreats—that translate a brand’s ethos into tactile, memorable spatial journeys.',
    deliverables: [
      'Retail environments',
      'Hospitality concepts',
      'Restaurants and cafés',
      'Workplaces',
      'Customer experience',
    ],
    image: '/images/services/commercial-hospitality.webp',
    imageAlt: 'Contemporary hospitality interior with natural oak joinery and soft daylight',
    relatedProjectSlugs: ['the-collective', 'earth-and-horizon', 'origin-cafe'],
  },
  {
    id: 'spatial-planning',
    number: '04',
    title: 'Spatial Planning & Concept Development',
    shortDescription:
      'Early-stage spatial strategy, feasibility, and visual storytelling to establish a clear architectural direction.',
    fullDescription:
      'Every successful project begins with a clear spatial thesis. We work closely with clients in the earliest stages to test layouts, establish moodboards, and develop architectural visualizations that align vision, function, and atmosphere.',
    deliverables: [
      'Space planning',
      'Concept development',
      'Design exploration',
      'Moodboards',
      'Architectural visualization',
    ],
    image: '/images/services/spatial-planning.webp',
    imageAlt: 'Sunlit architectural corridor with limestone floors and soft shadows',
    relatedProjectSlugs: ['the-courtyard-house', 'the-collective'],
  },
];
