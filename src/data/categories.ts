export type CategorySlug = 'men' | 'women' | 'accessories';

export interface CategoryInfo {
  id: CategorySlug;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  path: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'men',
    name: 'Men',
    subtitle: 'Architectural Tailoring',
    description:
      'Unstructured wool blazers, fine merino knitwear, and pleated trousers crafted for effortless daily structure.',
    image: '/src/assets/images/category_men_editorial_1797536451096.jpg',
    imageAlt: 'Male model wearing a charcoal wool blazer over a warm cream cashmere turtleneck',
    path: '/men',
  },
  {
    id: 'women',
    name: 'Women',
    subtitle: 'Fluid Silhouettes',
    description:
      'Double-faced cashmere outerwear, draped silk dresses, and tailored neutrals designed for enduring poise.',
    image: '/src/assets/images/category_women_editorial_1797536452169.jpg',
    imageAlt: 'Female model wearing an ivory silk midi dress and black cashmere shawl',
    path: '/women',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    subtitle: 'Leather & Finishing Touches',
    description:
      'Box-calfskin handbags, Italian acetate eyewear, and hand-rolled silk scarves in muted seasonal tones.',
    image: '/src/assets/images/category_accessories_editorial_1797536452746.jpg',
    imageAlt: 'Structured black leather handbag, tortoiseshell sunglasses, and beige silk scarf on travertine stone',
    path: '/accessories',
  },
];
