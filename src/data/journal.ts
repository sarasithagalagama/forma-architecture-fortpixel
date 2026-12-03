import { JournalArticle } from '@/types';

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'quiet-power-of-natural-materials',
    title: 'The Quiet Power of Natural Materials',
    category: 'Materiality',
    readingTime: '4 min read',
    date: 'Autumn 2026',
    excerpt:
      'Why honed stone, raw oak, and mineral plaster age with grace—and how tactile honesty shapes the emotional tone of a room.',
    coverImage: '/images/journal/natural-materials.webp',
    coverAlt: 'Tactile composition of travertine, raw oak, and limewash plaster in soft sunlight',
    pullQuote:
      'Synthetic surfaces look best on the day they are installed; natural materials become more themselves with every passing year.',
    content: [
      'When we enter a room, our eyes register form and light first, but our bodies immediately sense materiality. The coolness of honed limestone underfoot, the subtle grain of quarter-sawn oak, the chalky depth of hand-troweled limewash—these tactile qualities anchor us in the physical world.',
      'In contemporary architecture, there is often a temptation to over-specify: to layer polished metals, high-gloss lacquers, and stark synthetic surfaces. Yet spaces that endure emotionally tend to rely on a far quieter vocabulary.',
      'Natural materials carry inherent variation. No two slabs of travertine share the exact same veining; no two coats of mineral plaster catch afternoon light identically. This subtle imperfection is precisely what gives a minimalist interior warmth and humanity.',
      'Designing with natural materials also requires patience. It means accepting that raw brass will patinate, that unbleached linen will soften, and that timber will deepen in tone. Rather than fighting time, thoughtful architecture invites time in.',
    ],
  },
  {
    slug: 'designing-around-natural-light',
    title: 'Designing Around Natural Light',
    category: 'Atmosphere',
    readingTime: '5 min read',
    date: 'Summer 2026',
    excerpt:
      'Light is not merely illumination—it is an architectural material that defines volume, rhythm, and the passage of time.',
    coverImage: '/images/journal/natural-light.webp',
    coverAlt: 'Golden afternoon sunlight casting architectural shadows across a quiet limestone interior',
    pullQuote:
      'A room without shifting light is static; a room shaped for daylight is alive from dawn until dusk.',
    content: [
      'Before we draw a single wall or select a piece of furniture, we study how light moves across a site. Where does the morning sun enter? How high does it climb at midday? Where do the long, amber shadows of late afternoon fall?',
      'Too often, modern buildings treat daylight as a quantity to be maximized through undifferentiated glass walls. In practice, uncontrolled glare flattens a space and disconnects it from comfort.',
      'True architectural lighting—whether through a deep-set window reveal, a clerestory slot, or a slatted timber screen—sculpts light and shadow together. Darkness is just as essential as brightness; it is the contrast between the two that gives a room depth and serenity.',
      'When daylight is choreographed with care, artificial lighting becomes secondary—a gentle evening layer that respects the quietness of the architecture.',
    ],
  },
  {
    slug: 'what-makes-a-space-feel-timeless',
    title: 'What Makes a Space Feel Timeless?',
    category: 'Philosophy',
    readingTime: '4 min read',
    date: 'Spring 2026',
    excerpt:
      'Looking beyond passing trends to the enduring principles of proportion, restraint, and human scale.',
    coverImage: '/images/journal/timeless-space.webp',
    coverAlt: 'Curved limewashed plaster staircase in soft natural light',
    pullQuote:
      'Timelessness is rarely about nostalgia; it is the result of clarity, proportion, and knowing when to stop.',
    content: [
      'Every era has its stylistic signatures, yet certain spaces—whether a centuries-old Mediterranean courtyard or a mid-century timber pavilion—feel effortlessly contemporary decades after they were built.',
      'What unites them is rarely ornament. Instead, they share a deep respect for proportion, honest construction, and human scale. Doorways feel generous without being monumental; ceilings lift where gathering happens and lower where intimacy is desired.',
      'Timeless design also resists the urge to shout. By avoiding novelty for its own sake, a space becomes a calm backdrop for the life unfolding within it.',
      'Ultimately, a space feels timeless when it is rooted in its place and built with materials that honour their natural state.',
    ],
  },
  {
    slug: 'art-of-indoor-outdoor-living',
    title: 'The Art of Indoor-Outdoor Living',
    category: 'Spatial Design',
    readingTime: '5 min read',
    date: 'Winter 2026',
    excerpt:
      'Dissolving the threshold between shelter and landscape through courtyards, continuous stone planes, and passive climate design.',
    coverImage: '/images/journal/indoor-outdoor.webp',
    coverAlt: 'The Courtyard House exterior in warm concrete and limestone framed by tropical foliage',
    pullQuote:
      'The most memorable rooms are often neither fully inside nor fully outside—they exist in the generous threshold between.',
    content: [
      'Indoor-outdoor living is frequently reduced to a wide sliding glass door. While glazing is part of the equation, genuine spatial continuity requires much more.',
      'It begins with the ground plane: extending the same honed limestone or timber decking from the living room out onto a shaded terrace immediately blurs the boundary. Continuing ceiling soffits past the glass line reinforces that sense of shelter.',
      'Courtyards offer one of the oldest and most effective ways to bring nature into the heart of a building. By wrapping rooms around a planted void, even an urban site gains privacy, cross-ventilation, and a daily connection to sky and greenery.',
      'When architecture and landscape are conceived as a single gesture, the home expands far beyond its walls.',
    ],
  },
];

export function getJournalBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
