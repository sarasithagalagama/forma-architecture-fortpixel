import { Project } from '@/types';

export const PROJECTS: Project[] = [
  {
    slug: 'the-courtyard-house',
    number: '01',
    title: 'The Courtyard House',
    category: 'Residential',
    categoryLabel: 'Residential Architecture',
    typology: 'Private Residence',
    designFocus: 'Passive cooling, indoor-outdoor living, tropical materiality',
    spatialConcept: 'A perimeter of living pavilions organized around a central water courtyard',
    status: 'Concept Study',
    summary:
      'A contemporary tropical residence organized around a central courtyard, bringing greenery, natural light and outdoor living into the home.',
    statement:
      'Architecture that breathes with its climate, turning the threshold between shelter and garden into the heart of daily life.',
    narrative: {
      concept:
        'The Courtyard House is conceived as a quiet sanctuary where the boundary between interior rooms and tropical vegetation dissolves. Rather than facing outward toward neighboring plots, the residence turns inward around a tranquil planted courtyard and reflecting pool.',
      environment:
        'Designed for a warm, humid climate, deep overhanging eaves, cross-ventilation corridors, and shaded verandas reduce solar heat gain while inviting natural breezes through every living space.',
      planning:
        'Public pavilions—living, dining, and kitchen—occupy the ground plane with direct access to the courtyard, while private sleeping quarters sit slightly elevated to capture canopy views and evening air.',
      materials:
        'Board-formed warm concrete, honed limestone pavers, natural European oak, and hand-troweled lime plaster age gracefully in humidity, developing a rich patina over time.',
      light:
        'Filtered daylight enters through slatted timber screens and double-height clerestories, casting shifting geometric shadows across textured stone walls.',
    },
    coverImage: '/images/projects/courtyard-house/cover.webp',
    coverAlt: 'The Courtyard House exterior in warm concrete and limestone framed by tropical foliage',
    coverAspect: 'portrait',
    heroImage: '/images/projects/courtyard-house/cover.webp',
    gallery: [
      {
        src: '/images/projects/courtyard-house/cover.webp',
        alt: 'Exterior facade of The Courtyard House',
        caption: '01 / Warm concrete and limestone volume framed by native tropical planting.',
        aspect: 'portrait',
      },
      {
        src: '/images/hero/philosophy-light.webp',
        alt: 'Sunlit limestone gallery corridor',
        caption: '02 / Afternoon light filtering across honed limestone thresholds.',
        aspect: 'landscape',
      },
      {
        src: '/images/studio/gallery-01.webp',
        alt: 'Curved limewashed plaster staircase',
        caption: '03 / Sculptural plaster circulation connecting the ground and upper levels.',
        aspect: 'portrait',
      },
    ],
    materials: [
      { name: 'Warm Concrete', description: 'Board-formed structural walls with subtle timber grain.', swatch: '#AA9784' },
      { name: 'Honed Limestone', description: 'Cool underfoot paving extending from interior to courtyard.', swatch: '#D6C5B1' },
      { name: 'Natural Oak', description: 'Warm timber soffits, joinery, and slatted screens.', swatch: '#796854' },
      { name: 'Limewash Plaster', description: 'Breathable mineral finish with soft tonal variation.', swatch: '#F3EFE9' },
    ],
  },
  {
    slug: 'still-residence',
    number: '02',
    title: 'Still Residence',
    category: 'Interiors',
    categoryLabel: 'Residential Interiors',
    typology: 'Apartment Interior',
    designFocus: 'Tactile minimalism, soft sculptural forms, daylight choreography',
    spatialConcept: 'A calm sequence of monochrome rooms anchored by monolithic stone',
    status: 'Concept Study',
    summary:
      'A calm, minimalist residence exploring soft forms, understated materials and the emotional qualities of natural light.',
    statement:
      'Designed as a quiet counterpoint to urban pace—where every surface invites touch and every room holds space for stillness.',
    narrative: {
      concept:
        'Still Residence strips away visual noise to foreground proportion, material honesty, and the gentle movement of daylight. Curved plaster corners soften the geometry of the rooms, creating a continuous, enveloping atmosphere.',
      environment:
        'Positioned within an existing urban structure, the interior reimagines the floorplate to maximize natural light penetration from the south-facing facade.',
      planning:
        'A central travertine volume houses concealed storage and kitchen functions, allowing the living and dining areas to remain open, uncluttered, and fluid.',
      materials:
        'Unfilled honed travertine, raw Belgian linen, brushed bronze hardware, and quarter-sawn white oak establish a restrained, warm-toned palette.',
      light:
        'Sheer linen drapery diffuses direct sun into a soft, painterly glow that shifts from crisp ivory in the morning to warm amber at dusk.',
    },
    coverImage: '/images/projects/still-residence/cover.webp',
    coverAlt: 'Still Residence minimalist living room with travertine, linen, and oak',
    coverAspect: 'portrait',
    heroImage: '/images/projects/still-residence/cover.webp',
    gallery: [
      {
        src: '/images/projects/still-residence/cover.webp',
        alt: 'Still Residence living room',
        caption: '01 / Low-slung linen seating paired with monolithic travertine.',
        aspect: 'portrait',
      },
      {
        src: '/images/studio/gallery-02.webp',
        alt: 'Sculptural travertine basin',
        caption: '02 / Carved travertine basin with aged brass fixtures.',
        aspect: 'portrait',
      },
      {
        src: '/images/studio/gallery-03.webp',
        alt: 'Tactile material composition',
        caption: '03 / Restraint in stone, timber, and woven linen.',
        aspect: 'square',
      },
    ],
    materials: [
      { name: 'Honed Travertine', description: 'Porous natural stone for islands, plinths, and basins.', swatch: '#D6C5B1' },
      { name: 'Raw Linen', description: 'Upholstery and drapery in unbleached natural flax.', swatch: '#F3EFE9' },
      { name: 'White Oak', description: 'Matte-oiled cabinetry and wide-plank flooring.', swatch: '#AA9784' },
      { name: 'Brushed Metal', description: 'Understated architectural hardware in aged bronze.', swatch: '#484936' },
    ],
  },
  {
    slug: 'the-collective',
    number: '03',
    title: 'The Collective',
    category: 'Commercial',
    categoryLabel: 'Commercial Architecture',
    typology: 'Creative Workplace',
    designFocus: 'Architectural clarity, acoustic calm, collaborative daylighting',
    spatialConcept: 'Flexible studio floorplates anchored by a central stone and timber core',
    status: 'Concept Study',
    summary:
      'A contemporary creative workplace balancing collaborative spaces, architectural clarity and natural materials.',
    statement:
      'A workplace conceived with the warmth and permanence of a gallery, fostering focus, exchange, and creative longevity.',
    narrative: {
      concept:
        'The Collective challenges the sterile glass-and-drywall office paradigm. By introducing warm board-formed concrete, generous timber soffits, and tactile stone, the building offers a grounded environment for creative work.',
      environment:
        'Deep floor-to-ceiling glazing brings abundant north light deep into the studios while external concrete overhangs mitigate glare.',
      planning:
        'The ground floor hosts a public gallery and stone reception; upper levels alternate between open collaborative oak tables and acoustically isolated timber-slatted meeting rooms.',
      materials:
        'Exposed warm concrete, blackened steel framing, acoustic white oak, and bush-hammered stone.',
      light:
        'Even, diffused daylight minimizes screen glare while warm architectural linear lighting supports late-evening studio sessions.',
    },
    coverImage: '/images/projects/the-collective/cover.webp',
    coverAlt: 'The Collective contemporary workplace exterior in warm concrete and glass',
    coverAspect: 'landscape',
    heroImage: '/images/projects/the-collective/cover.webp',
    gallery: [
      {
        src: '/images/projects/the-collective/cover.webp',
        alt: 'The Collective exterior',
        caption: '01 / Cantilevered warm concrete volumes and blackened steel glazing.',
        aspect: 'landscape',
      },
      {
        src: '/images/studio/studio-intro.webp',
        alt: 'Collaborative oak studio table',
        caption: '02 / Long natural oak worktables bathed in side daylight.',
        aspect: 'landscape',
      },
    ],
    materials: [
      { name: 'Exposed Concrete', description: 'Warm-toned architectural concrete structure.', swatch: '#AA9784' },
      { name: 'Blackened Steel', description: 'Slender window mullions and stair balustrades.', swatch: '#26241F' },
      { name: 'Acoustic Oak', description: 'Slatted timber ceilings and bespoke worktables.', swatch: '#796854' },
    ],
  },
  {
    slug: 'earth-and-horizon',
    number: '04',
    title: 'Earth & Horizon',
    category: 'Hospitality',
    categoryLabel: 'Hospitality Design',
    typology: 'Boutique Retreat',
    designFocus: 'Landscape integration, earth-toned materiality, sensory calm',
    spatialConcept: 'Low-slung stone pavilions following the natural contours of the terrain',
    status: 'Concept Study',
    summary:
      'An intimate boutique hospitality retreat shaped by landscape, warm earthy materials and an uninterrupted relationship with nature.',
    statement:
      'Architecture that recedes into the horizon, allowing guests to experience the quiet rhythm of wind, stone, and sky.',
    narrative: {
      concept:
        'Earth & Horizon is designed as a series of low, grounded pavilions that emerge from the surrounding arid landscape rather than imposing upon it.',
      environment:
        'Native drought-tolerant grasses and local stone retaining walls stitch the buildings into the hillside, framing uninterrupted views of the horizon.',
      planning:
        'Guest suites are arranged for complete privacy, each with a shaded timber terrace and sunken lounge oriented toward the sunset.',
      materials:
        'Locally quarried fieldstone, pigmented warm concrete, weathered timber, and raw linen.',
      light:
        'Deeply recessed openings frame the landscape like living paintings while protecting interiors from harsh midday sun.',
    },
    coverImage: '/images/projects/earth-and-horizon/cover.webp',
    coverAlt: 'Earth & Horizon boutique hospitality retreat nestled in arid landscape',
    coverAspect: 'portrait',
    heroImage: '/images/projects/earth-and-horizon/cover.webp',
    gallery: [
      {
        src: '/images/projects/earth-and-horizon/cover.webp',
        alt: 'Earth & Horizon arrival',
        caption: '01 / Low-slung stone and concrete pavilions integrated into the terrain.',
        aspect: 'portrait',
      },
      {
        src: '/images/hero/contact-stone.webp',
        alt: 'Travertine plinth and linen drapery',
        caption: '02 / Tactile guest suite details in carved stone and linen.',
        aspect: 'landscape',
      },
    ],
    materials: [
      { name: 'Fieldstone', description: 'Dry-stacked local stone anchoring the pavilions.', swatch: '#796854' },
      { name: 'Pigmented Concrete', description: 'Earth-toned concrete matching the surrounding soil.', swatch: '#AA9784' },
      { name: 'Weathered Timber', description: 'Shaded pergolas and exterior decking.', swatch: '#484936' },
    ],
  },
  {
    slug: 'origin-cafe',
    number: '05',
    title: 'Origin Café',
    category: 'Commercial',
    categoryLabel: 'Commercial Interiors',
    typology: 'Specialty Café',
    designFocus: 'Japandi spatial simplicity, crafted joinery, ritualistic atmosphere',
    spatialConcept: 'A quiet, timber-lined room centered around a monolithic stone coffee bar',
    status: 'Concept Study',
    summary:
      'A contemporary café inspired by Japanese and Scandinavian spatial simplicity, natural timber and crafted details.',
    statement:
      'An everyday ritual elevated through honest timber joinery, soft plaster, and unhurried morning light.',
    narrative: {
      concept:
        'Origin Café celebrates the quiet ceremony of morning coffee. Drawing from Japanese and Scandinavian craft traditions, the space balances precision with warmth.',
      environment:
        'A restrained street facade opens into a serene, acoustically calm interior that feels worlds away from the surrounding city.',
      planning:
        'A sculptural stone and oak counter anchors the center of the room, flanked by built-in bench seating that encourages lingering.',
      materials:
        'Quarter-sawn white oak, hand-troweled limewash, honed stone, and custom stoneware ceramics.',
      light:
        'Soft morning light washes across the plaster walls, complemented by warm, low-glare ceramic sconces.',
    },
    coverImage: '/images/projects/origin-cafe/cover.webp',
    coverAlt: 'Origin Cafe interior with natural oak joinery and limewashed plaster',
    coverAspect: 'portrait',
    heroImage: '/images/projects/origin-cafe/cover.webp',
    gallery: [
      {
        src: '/images/projects/origin-cafe/cover.webp',
        alt: 'Origin Cafe main interior',
        caption: '01 / Natural oak joinery and limewashed plaster in soft daylight.',
        aspect: 'portrait',
      },
      {
        src: '/images/journal/natural-materials.webp',
        alt: 'Travertine, oak, and plaster detail',
        caption: '02 / Material study: honed stone, raw oak, and mineral plaster.',
        aspect: 'landscape',
      },
    ],
    materials: [
      { name: 'White Oak', description: 'Custom bench seating, shelving, and counter framing.', swatch: '#AA9784' },
      { name: 'Limewash', description: 'Soft, matte mineral wall finish.', swatch: '#F3EFE9' },
      { name: 'Stoneware', description: 'Handcrafted ceramic vessels and lighting sconces.', swatch: '#D6C5B1' },
    ],
  },
  {
    slug: 'between-shores',
    number: '06',
    title: 'Between Shores',
    category: 'Residential',
    categoryLabel: 'Residential Architecture',
    typology: 'Coastal Residence',
    designFocus: 'Horizon framing, coastal resilience, indoor-outdoor continuity',
    spatialConcept: 'A linear limestone residence bridging coastal dunes and ocean horizon',
    status: 'Concept Study',
    summary:
      'A contemporary coastal residence designed around horizon views, soft natural light and indoor-outdoor living.',
    statement:
      'Shaped by salt air and horizon lines—a coastal home of quiet permanence and effortless openness.',
    narrative: {
      concept:
        'Between Shores sits lightly above native coastal dunes, using a restrained palette of limestone and warm concrete to weather the marine climate.',
      environment:
        'Protected courtyard pockets allow outdoor living even in brisk coastal winds, while ocean-facing glazing opens completely on calm days.',
      planning:
        'A long limestone spine organizes the residence, leading visitors from the sheltered arrival court straight toward the framed ocean horizon.',
      materials:
        'Honed coastal limestone, marine-grade timber, warm concrete, and breathable linen.',
      light:
        'Reflected light off the water fills the ceilings with subtle movement throughout the day.',
    },
    coverImage: '/images/projects/between-shores/cover.webp',
    coverAlt: 'Between Shores coastal residence in warm concrete and limestone',
    coverAspect: 'landscape',
    heroImage: '/images/projects/between-shores/cover.webp',
    gallery: [
      {
        src: '/images/projects/between-shores/cover.webp',
        alt: 'Between Shores exterior',
        caption: '01 / Board-formed concrete and limestone framed by native coastal grasses.',
        aspect: 'landscape',
      },
      {
        src: '/images/hero/hero-desktop.webp',
        alt: 'Ocean-facing living room',
        caption: '02 / Calm interior palette echoing sand, stone, and coastal light.',
        aspect: 'landscape',
      },
    ],
    materials: [
      { name: 'Coastal Limestone', description: 'Durable, textured stone for walls and terraces.', swatch: '#D6C5B1' },
      { name: 'Warm Concrete', description: 'Monolithic structural planes resistant to salt air.', swatch: '#AA9784' },
      { name: 'Natural Timber', description: 'Warmth and tactility across ceilings and window frames.', swatch: '#796854' },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
