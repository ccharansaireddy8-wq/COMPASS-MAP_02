export interface SwissGuideManifestEntry {
  slug: string;
  title: string;
}

export interface SubcategoryCompendiumEntry {
  clusterId: string;
  subcategoryName: string;
  slug: string;
  title: string;
  subtitle: string;
}

export const SWISS_GUIDE_MANIFEST: Record<string, SwissGuideManifestEntry> = {
  // Cluster A
  'Mathematics and Computing': {
    slug: 'mathematics-and-computing',
    title: 'Mathematics & Computing Careers',
  },
  'Data Science': {
    slug: 'data-science',
    title: 'Data Science Careers',
  },
  // Cluster B
  'Mechanical Engineering': {
    slug: 'mechanical-engineering',
    title: 'Mechanical Engineering Careers',
  },
  // Cluster F — Film, Music & Digital Media
  'Film Industry': {
    slug: 'film-industry',
    title: 'Film Industry Careers',
  },
  'Animation Industry': {
    slug: 'animation-industry',
    title: 'Animation Industry Careers',
  },
  'Music Industry': {
    slug: 'music-industry',
    title: 'Music Industry Careers',
  },
  'Fine Arts': {
    slug: 'fine-arts',
    title: 'Fine Arts Careers',
  },
  'Gaming & Esports': {
    slug: 'gaming-esports',
    title: 'Gaming & Esports Careers',
  },
  'VFX & Post-Production': {
    slug: 'vfx-post-production',
    title: 'VFX & Post-Production Careers',
  },
  'Sound Engineering & Acoustics': {
    slug: 'sound-engineering-acoustics',
    title: 'Sound Engineering & Acoustics Careers',
  },
  'UI/UX & Graphic Design': {
    slug: 'ui-ux-graphic-design',
    title: 'UI/UX & Graphic Design Careers',
  },
  'OTT & Creator Economy': {
    slug: 'ott-creator-economy',
    title: 'OTT & Creator Economy Careers',
  },
  // Cluster F — Fashion, Luxury & Beauty
  'Fashion Sector (Clothing & Design)': {
    slug: 'fashion-sector-clothing-design',
    title: 'Fashion Sector (Clothing & Design)',
  },
  'Beauty and Cosmetics Industry': {
    slug: 'beauty-and-cosmetics-industry',
    title: 'Beauty and Cosmetics Industry',
  },
  'Ornaments (Gems and Jewellery)': {
    slug: 'ornaments-gems-and-jewellery',
    title: 'Ornaments (Gems and Jewellery)',
  },
  'Luxury Retail': {
    slug: 'luxury-retail',
    title: 'Luxury Retail',
  },
  'Gemology & Watchmaking': {
    slug: 'gemology-watchmaking',
    title: 'Gemology & Watchmaking',
  },
  'Perfumery & Fragrance Tech': {
    slug: 'perfumery-fragrance-tech',
    title: 'Perfumery & Fragrance Tech',
  },
  'Sustainable & Slow Fashion': {
    slug: 'sustainable-slow-fashion',
    title: 'Sustainable & Slow Fashion',
  },
  // Cluster F — Fitness, Wellness & Events
  'Gym Industry': {
    slug: 'gym-industry',
    title: 'Gym Industry Careers in India',
  },
  'Event Organizers': {
    slug: 'event-organizers',
    title: 'Event Organizers & Live Production Careers in India',
  },
  'Sports Science & Athletics': {
    slug: 'sports-science-athletics',
    title: 'Sports Science & Athletics Careers in India',
  },
  'Mental Health & Mindfulness': {
    slug: 'mental-health-mindfulness',
    title: 'Mental Health & Mindfulness Careers in India',
  },
  'Nutrition & Dietetics': {
    slug: 'nutrition-dietetics',
    title: 'Nutrition & Dietetics Careers in India',
  },
  'MICE & Wedding Planning': {
    slug: 'mice-wedding-planning',
    title: 'MICE & Destination Wedding Planning Careers in India',
  },
  // Cluster G — AgriTech, Dairy & Aqua
  'Agriculture Sector': {
    slug: 'agriculture-sector',
    title: 'Agriculture Sector Careers',
  },
  'Dairy Industry': {
    slug: 'dairy-industry',
    title: 'Dairy Industry Careers',
  },
  'Aqua Industry': {
    slug: 'aqua-industry',
    title: 'Aqua Industry & Fisheries Careers',
  },
  'Precision Farming & AgriTech': {
    slug: 'precision-farming-agritech',
    title: 'Precision Farming & AgriTech Careers',
  },
  'Horticulture & Floriculture': {
    slug: 'horticulture-floriculture',
    title: 'Horticulture & Floriculture Careers',
  },
  'Forestry & Sericulture': {
    slug: 'forestry-sericulture',
    title: 'Forestry & Sericulture Careers',
  },
  'Veterinary Science & Poultry': {
    slug: 'veterinary-science-poultry',
    title: 'Veterinary Science & Poultry Careers',
  },
  // Cluster G — Food Processing & Hospitality
  'Food Industry': {
    slug: 'food-industry',
    title: 'Food Industry Careers',
  },
  'Hotel Management': {
    slug: 'hotel-management',
    title: 'Hotel Management & Hospitality Careers',
  },
  'Food Technology & Nutraceuticals': {
    slug: 'food-tech-nutraceuticals',
    title: 'Food Technology & Nutraceuticals Careers',
  },
  'Culinary Arts & Cloud Kitchens': {
    slug: 'culinary-arts-cloud-kitchens',
    title: 'Culinary Arts & Cloud Kitchens Careers',
  },
  'Travel & Eco-Tourism': {
    slug: 'travel-eco-tourism',
    title: 'Travel & Eco-Tourism Careers',
  },
  'Cold-Chain Logistics': {
    slug: 'cold-chain-logistics',
    title: 'Cold-Chain Logistics Careers',
  },
};

export const SUBCATEGORY_COMPENDIUMS: Record<string, SubcategoryCompendiumEntry> = {
  'Fitness, Wellness & Events': {
    clusterId: 'F',
    subcategoryName: 'Fitness, Wellness & Events',
    slug: 'compendium-fitness-wellness-events',
    title: 'Fitness, Wellness & Events — 6-Sector Compendium',
    subtitle:
      'Combined 6-sector compendium covering Gym Industry, Event Organizers, Sports Science, Mental Health, Nutrition, and MICE & Wedding Planning.',
  },
  'Food Processing & Hospitality': {
    clusterId: 'G',
    subcategoryName: 'Food Processing & Hospitality',
    slug: 'compendium-food-processing-hospitality',
    title: 'Food Processing & Hospitality — 6-Sector Compendium',
    subtitle:
      'Combined 6-sector compendium covering Food Industry, Hotel Management, Food Tech, Culinary Arts & Cloud Kitchens, Travel & Eco-Tourism, and Cold-Chain Logistics.',
  },
};
