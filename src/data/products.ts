import type { CategorySlug } from './categories';

export interface GalleryImage {
  src: string;
  alt: string;
  position?: string;
  colorTag?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Men' | 'Women' | 'Accessories';
  categorySlug: CategorySlug;
  subcategory: string;
  image: string;
  imagePosition?: string;
  imageAlt: string;
  galleryImages: GalleryImage[];
  colorImages?: Record<string, string>;
  description: string;
  fabric: string;
  fitNotes: string;
  careInstructions: string[];
  color: string;
  colors: string[];
  sizes: string[];
  inStock: boolean;
  availabilityLabel: string;
  isNewArrival: boolean;
  arrivalOrder: number;
  isFeaturedCollection?: boolean;
}

export const CLOTHING_SIZE_SCALE = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;

export const COLOR_SWATCHES: Record<string, string> = {
  Black: '#111111',
  Charcoal: '#3E3E42',
  Espresso: '#3B2B23',
  Camel: '#B78C5C',
  Beige: '#D9CBB8',
  Cream: '#F2ECE1',
};

export const HERO_BANNER = {
  image: '/src/assets/images/hero_vogue_editorial_1797536449685.jpg',
  imageAlt:
    'Editorial fashion model walking through a sunlit limestone colonnade in an oversized camel wool coat',
  kicker: 'Autumn / Winter Atelier',
  heading: 'Define Your Everyday Style.',
  description:
    'Considered tailoring, pure cashmere, and quiet architectural silhouettes designed to move effortlessly from morning light to evening.',
  ctaLabel: 'Shop Now',
  ctaPath: '/collection',
};

export const FEATURED_COLLECTION_BANNER = {
  image: '/src/assets/images/featured_collection_banner_1797536450572.jpg',
  imageAlt:
    'Two models wearing ivory and obsidian evening tailoring in a sunlit limestone atrium',
  kicker: 'The Monochrome Edit',
  heading: 'Form, Restraint & Modern Tailoring.',
  description:
    'Our signature capsule pairs crisp ivory double-weave wool with deep obsidian suiting—sculpted lines cut for lasting versatility.',
  ctaLabel: 'Explore Collection',
  ctaPath: '/collection',
};

export const PRODUCTS: Product[] = [
  {
    id: 'camel-cashmere-overcoat',
    name: 'Double-Breasted Cashmere Coat',
    price: 680,
    category: 'Women',
    categorySlug: 'women',
    subcategory: 'Outerwear',
    image: '/src/assets/images/product_camel_coat_1797536451746.jpg',
    imagePosition: 'object-center',
    imageAlt:
      'Warm camel double-breasted cashmere overcoat paired with tailored cream wool trousers',
    galleryImages: [
      {
        src: '/src/assets/images/product_camel_coat_1797536451746.jpg',
        alt: 'Double-breasted camel cashmere overcoat studio view',
        position: 'object-center',
        colorTag: 'Camel',
      },
      {
        src: '/src/assets/images/hero_vogue_editorial_1797536449685.jpg',
        alt: 'Beige wool trench silhouette worn in architectural gallery light',
        position: 'object-center',
        colorTag: 'Beige',
      },
      {
        src: '/src/assets/images/product_camel_coat_1797536451746.jpg',
        alt: 'Close-up drape of camel cashmere lapels and horn buttons',
        position: 'object-top',
      },
    ],
    colorImages: {
      Camel: '/src/assets/images/product_camel_coat_1797536451746.jpg',
      Beige: '/src/assets/images/hero_vogue_editorial_1797536449685.jpg',
    },
    description:
      'Cut with generous notch lapels and horn buttons from brushed double-faced camel hair and cashmere. Unlined interior seams offer a fluid drape over knitwear.',
    fabric: '70% Virgin Wool, 30% Mongolian Cashmere',
    fitNotes: 'Relaxed tailored fit intended for layering over knitwear. Take your true size.',
    careInstructions: [
      'Specialist dry clean only',
      'Steam lightly on reverse side',
      'Store on a broad cedar hanger',
    ],
    color: 'Camel',
    colors: ['Camel', 'Beige'],
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
    availabilityLabel: 'In Stock — Ready to Ship',
    isNewArrival: true,
    arrivalOrder: 14,
    isFeaturedCollection: true,
  },
  {
    id: 'ivory-silk-midi-dress',
    name: 'Ivory Draped Silk Midi Dress',
    price: 420,
    category: 'Women',
    categorySlug: 'women',
    subcategory: 'Dresses',
    image: '/src/assets/images/category_women_editorial_1797536452169.jpg',
    imagePosition: 'object-top',
    imageAlt: 'Ivory bias-cut silk midi dress styled with a black fringed cashmere wrap',
    galleryImages: [
      {
        src: '/src/assets/images/category_women_editorial_1797536452169.jpg',
        alt: 'Ivory bias-cut silk midi dress full editorial silhouette',
        position: 'object-top',
        colorTag: 'Cream',
      },
      {
        src: '/src/assets/images/featured_collection_banner_1797536450572.jpg',
        alt: 'Evening monochrome pairing in ivory and obsidian black',
        position: 'object-right',
        colorTag: 'Black',
      },
      {
        src: '/src/assets/images/category_women_editorial_1797536452169.jpg',
        alt: 'Draped silk skirt movement and cashmere wrap detail',
        position: 'object-bottom',
      },
    ],
    colorImages: {
      Cream: '/src/assets/images/category_women_editorial_1797536452169.jpg',
      Black: '/src/assets/images/featured_collection_banner_1797536450572.jpg',
    },
    description:
      'Bias-cut heavy mulberry silk that skims the silhouette with quiet fluidity. Finished with subtle French seams and a soft mock neckline.',
    fabric: '100% 30-Momme Mulberry Silk',
    fitNotes: 'Fluid bias cut drapes closely through the bodice and flares softly below the hip.',
    careInstructions: [
      'Delicate dry clean recommended',
      'Do not wring or tumble dry',
      'Cool iron on reverse with cloth barrier',
    ],
    color: 'Cream',
    colors: ['Cream', 'Black'],
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
    availabilityLabel: 'In Stock — Ready to Ship',
    isNewArrival: true,
    arrivalOrder: 13,
    isFeaturedCollection: true,
  },
  {
    id: 'noir-calfskin-handbag',
    name: 'Noir Box-Calfskin Top-Handle Bag',
    price: 540,
    category: 'Accessories',
    categorySlug: 'accessories',
    subcategory: 'Leather Goods',
    image: '/src/assets/images/category_accessories_editorial_1797536452746.jpg',
    imagePosition: 'object-center',
    imageAlt:
      'Structured black box-calfskin leather handbag with brushed brass clasp on travertine stone',
    galleryImages: [
      {
        src: '/src/assets/images/category_accessories_editorial_1797536452746.jpg',
        alt: 'Structured black box-calfskin top-handle bag on travertine stone',
        position: 'object-center',
        colorTag: 'Black',
      },
      {
        src: '/src/assets/images/product_acc_leather_belt_1797536761455.jpg',
        alt: 'Coordinating black leather hardware and grained calfskin texture',
        position: 'object-center',
      },
    ],
    colorImages: {
      Black: '/src/assets/images/category_accessories_editorial_1797536452746.jpg',
    },
    description:
      'Hand-stitched in small batches from smooth Italian box calfskin with a softly structured gusset, brushed brass clasp, and detachable shoulder strap.',
    fabric: '100% Full-Grain Italian Calfskin',
    fitNotes: 'Dimensions: 25cm W × 19cm H × 9cm D. Includes adjustable shoulder strap.',
    careInstructions: [
      'Wipe clean with a soft dry cotton cloth',
      'Store inside provided flannel dust bag',
      'Avoid prolonged exposure to direct moisture',
    ],
    color: 'Black',
    colors: ['Black'],
    sizes: ['One Size'],
    inStock: true,
    availabilityLabel: 'In Stock — Limited Atelier Batch',
    isNewArrival: true,
    arrivalOrder: 12,
    isFeaturedCollection: true,
  },
  {
    id: 'charcoal-wool-blazer',
    name: 'Unstructured Charcoal Wool Blazer',
    price: 480,
    category: 'Men',
    categorySlug: 'men',
    subcategory: 'Tailoring',
    image: '/src/assets/images/category_men_editorial_1797536451096.jpg',
    imagePosition: 'object-top',
    imageAlt: 'Charcoal grey unstructured wool blazer layered over a cream turtleneck',
    galleryImages: [
      {
        src: '/src/assets/images/category_men_editorial_1797536451096.jpg',
        alt: 'Charcoal wool blazer styled with matching flannel trousers',
        position: 'object-top',
        colorTag: 'Charcoal',
      },
      {
        src: '/src/assets/images/product_men_overcoat_1797536760465.jpg',
        alt: 'Black tailored wool outerwear alternative',
        position: 'object-center',
        colorTag: 'Black',
      },
      {
        src: '/src/assets/images/category_men_editorial_1797536451096.jpg',
        alt: 'Full-length menswear silhouette in charcoal tailoring',
        position: 'object-bottom',
      },
    ],
    colorImages: {
      Charcoal: '/src/assets/images/category_men_editorial_1797536451096.jpg',
      Black: '/src/assets/images/product_men_overcoat_1797536760465.jpg',
    },
    description:
      'Relaxed Italian flannel blazer engineered without heavy shoulder padding for natural movement. Features patch pockets and a clean two-button front.',
    fabric: '100% Super 120s Virgin Wool',
    fitNotes: 'Natural soft shoulder with gentle waist suppression. True to size.',
    careInstructions: [
      'Dry clean only',
      'Brush lightly with garment brush after wear',
      'Rest 24 hours between wears',
    ],
    color: 'Charcoal',
    colors: ['Charcoal', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    availabilityLabel: 'In Stock — Ready to Ship',
    isNewArrival: true,
    arrivalOrder: 11,
    isFeaturedCollection: true,
  },
  {
    id: 'obsidian-tailored-overcoat',
    name: 'Structured Obsidian Wool Overcoat',
    price: 720,
    category: 'Men',
    categorySlug: 'men',
    subcategory: 'Outerwear',
    image: '/src/assets/images/product_men_overcoat_1797536760465.jpg',
    imagePosition: 'object-center',
    imageAlt: 'Structured black virgin wool single-breasted overcoat on hanger against cream wall',
    galleryImages: [
      {
        src: '/src/assets/images/product_men_overcoat_1797536760465.jpg',
        alt: 'Structured black virgin wool overcoat front view',
        position: 'object-center',
        colorTag: 'Black',
      },
      {
        src: '/src/assets/images/category_men_editorial_1797536451096.jpg',
        alt: 'Charcoal wool tailoring worn in studio light',
        position: 'object-top',
        colorTag: 'Charcoal',
      },
    ],
    colorImages: {
      Black: '/src/assets/images/product_men_overcoat_1797536760465.jpg',
      Charcoal: '/src/assets/images/category_men_editorial_1797536451096.jpg',
    },
    description:
      'Tailored single-breasted overcoat cut from dense melton virgin wool with crisp notch lapels, welt chest pocket, and horn buttons.',
    fabric: '100% Heavyweight Melton Wool',
    fitNotes: 'Architectural straight cut designed to sit cleanly over suiting.',
    careInstructions: [
      'Specialist dry clean only',
      'Store in breathable cotton garment cover',
    ],
    color: 'Black',
    colors: ['Black', 'Charcoal'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    availabilityLabel: 'In Stock — Ready to Ship',
    isNewArrival: true,
    arrivalOrder: 10,
    isFeaturedCollection: true,
  },
  {
    id: 'cream-single-breasted-blazer',
    name: 'Tailored Warm Cream Wool Blazer',
    price: 510,
    category: 'Women',
    categorySlug: 'women',
    subcategory: 'Tailoring',
    image: '/src/assets/images/product_women_cream_blazer_1797536759165.jpg',
    imagePosition: 'object-center',
    imageAlt: 'Warm cream single-breasted wool blazer styled over an ivory silk camisole',
    galleryImages: [
      {
        src: '/src/assets/images/product_women_cream_blazer_1797536759165.jpg',
        alt: 'Warm cream single-breasted wool blazer on hanger',
        position: 'object-center',
        colorTag: 'Cream',
      },
      {
        src: '/src/assets/images/featured_collection_banner_1797536450572.jpg',
        alt: 'Cream tailored suiting styled in limestone atrium',
        position: 'object-left',
        colorTag: 'Beige',
      },
    ],
    colorImages: {
      Cream: '/src/assets/images/product_women_cream_blazer_1797536759165.jpg',
      Beige: '/src/assets/images/featured_collection_banner_1797536450572.jpg',
    },
    description:
      'Precision-cut single-breasted blazer in warm cream wool twill with sculpted shoulders, tortoiseshell buttons, and silk habotai lining.',
    fabric: '100% Fine Twill Virgin Wool',
    fitNotes: 'Slightly elongated silhouette with tailored waist darts.',
    careInstructions: [
      'Dry clean only',
      'Press gently with damp cloth',
    ],
    color: 'Cream',
    colors: ['Cream', 'Beige'],
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
    availabilityLabel: 'In Stock — Ready to Ship',
    isNewArrival: true,
    arrivalOrder: 9,
    isFeaturedCollection: true,
  },
  {
    id: 'oatmeal-cashmere-cardigan',
    name: 'Ribbed Oatmeal Cashmere Cardigan',
    price: 395,
    category: 'Women',
    categorySlug: 'women',
    subcategory: 'Knitwear',
    image: '/src/assets/images/product_women_knit_cardigan_1797536761016.jpg',
    imagePosition: 'object-center',
    imageAlt: 'Oatmeal ribbed Mongolian cashmere cardigan folded on a travertine plinth',
    galleryImages: [
      {
        src: '/src/assets/images/product_women_knit_cardigan_1797536761016.jpg',
        alt: 'Oatmeal ribbed cashmere cardigan folded on stone pedestal',
        position: 'object-center',
        colorTag: 'Beige',
      },
      {
        src: '/src/assets/images/product_women_cream_blazer_1797536759165.jpg',
        alt: 'Warm cream complementary tailoring tone',
        position: 'object-center',
        colorTag: 'Cream',
      },
    ],
    colorImages: {
      Beige: '/src/assets/images/product_women_knit_cardigan_1797536761016.jpg',
      Cream: '/src/assets/images/product_women_cream_blazer_1797536759165.jpg',
    },
    description:
      'Plush fisherman-rib cardigan spun from four-ply Inner Mongolian cashmere with mother-of-pearl buttons and relaxed drop shoulders.',
    fabric: '100% Four-Ply Mongolian Cashmere',
    fitNotes: 'Boxy cropped proportion with generous sleeve volume.',
    careInstructions: [
      'Hand wash cold with neutral wool detergent',
      'Dry flat away from direct heat',
      'Fold for storage; do not hang',
    ],
    color: 'Beige',
    colors: ['Beige', 'Cream'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    availabilityLabel: 'In Stock — Ready to Ship',
    isNewArrival: true,
    arrivalOrder: 8,
    isFeaturedCollection: false,
  },
  {
    id: 'espresso-merino-knit-polo',
    name: 'Espresso Fine-Knit Merino Polo',
    price: 265,
    category: 'Men',
    categorySlug: 'men',
    subcategory: 'Knitwear',
    image: '/src/assets/images/product_men_knit_polo_1797536760705.jpg',
    imagePosition: 'object-top',
    imageAlt: 'Dark espresso fine-knit merino wool long-sleeve polo styled with beige trousers',
    galleryImages: [
      {
        src: '/src/assets/images/product_men_knit_polo_1797536760705.jpg',
        alt: 'Espresso fine-knit merino polo paired with tailored beige trousers',
        position: 'object-top',
        colorTag: 'Espresso',
      },
      {
        src: '/src/assets/images/product_men_overcoat_1797536760465.jpg',
        alt: 'Layered black tailoring pairing',
        position: 'object-center',
        colorTag: 'Black',
      },
    ],
    colorImages: {
      Espresso: '/src/assets/images/product_men_knit_polo_1797536760705.jpg',
      Black: '/src/assets/images/product_men_overcoat_1797536760465.jpg',
    },
    description:
      'Long-sleeve knit polo crafted from ultra-fine Zegna Baruffa merino yarn with a structured collar and ribbed cuffs.',
    fabric: '100% Extra-Fine Merino Wool',
    fitNotes: 'Trim modern fit designed to tuck cleanly or wear untucked.',
    careInstructions: [
      'Hand wash cold or delicate wool cycle',
      'Reshape and dry flat',
    ],
    color: 'Espresso',
    colors: ['Espresso', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    availabilityLabel: 'In Stock — Ready to Ship',
    isNewArrival: true,
    arrivalOrder: 7,
    isFeaturedCollection: false,
  },
  {
    id: 'box-calfskin-penny-loafers',
    name: 'Polished Calfskin Penny Loafers',
    price: 460,
    category: 'Accessories',
    categorySlug: 'accessories',
    subcategory: 'Footwear',
    image: '/src/assets/images/product_acc_leather_loafers_1797536761825.jpg',
    imagePosition: 'object-center',
    imageAlt: 'Black polished calfskin penny loafers on a warm beige travertine stone plinth',
    galleryImages: [
      {
        src: '/src/assets/images/product_acc_leather_loafers_1797536761825.jpg',
        alt: 'Black polished calfskin penny loafers side profile',
        position: 'object-center',
        colorTag: 'Black',
      },
      {
        src: '/src/assets/images/product_men_knit_polo_1797536760705.jpg',
        alt: 'Styled full-length with tailored wool trousers',
        position: 'object-bottom',
      },
    ],
    colorImages: {
      Black: '/src/assets/images/product_acc_leather_loafers_1797536761825.jpg',
    },
    description:
      'Goodyear-welted penny loafers crafted from supple French box calfskin with stacked leather soles and hand-burnished edges.',
    fabric: '100% Box Calfskin Upper & Leather Sole',
    fitNotes: 'European sizing. Fits true to standard dress shoe length.',
    careInstructions: [
      'Insert cedar shoe trees after wear',
      'Condition with neutral calfskin cream',
    ],
    color: 'Black',
    colors: ['Black'],
    sizes: ['39', '40', '41', '42', '43'],
    inStock: true,
    availabilityLabel: 'In Stock — Ready to Ship',
    isNewArrival: true,
    arrivalOrder: 6,
    isFeaturedCollection: true,
  },
  {
    id: 'sculpted-buckle-belt-set',
    name: 'Brushed Brass Buckle Calfskin Belt',
    price: 220,
    category: 'Accessories',
    categorySlug: 'accessories',
    subcategory: 'Leather Goods',
    image: '/src/assets/images/product_acc_leather_belt_1797536761455.jpg',
    imagePosition: 'object-center',
    imageAlt: 'Black pebbled calfskin belt with brushed gold buckle beside slim leather cardholder',
    galleryImages: [
      {
        src: '/src/assets/images/product_acc_leather_belt_1797536761455.jpg',
        alt: 'Black pebbled calfskin belt with brushed gold buckle on travertine',
        position: 'object-center',
        colorTag: 'Black',
      },
      {
        src: '/src/assets/images/category_accessories_editorial_1797536452746.jpg',
        alt: 'Coordinated leather goods studio styling',
        position: 'object-center',
      },
    ],
    colorImages: {
      Black: '/src/assets/images/product_acc_leather_belt_1797536761455.jpg',
    },
    description:
      'Tumbled grain calfskin waist belt finished with a solid sand-cast brushed brass horseshoe buckle.',
    fabric: '100% Grained Calfskin & Solid Brass',
    fitNotes: '30mm strap width. Select S (80cm), M (90cm), or L (100cm).',
    careInstructions: [
      'Condition leather periodically',
      'Buff brass hardware with a dry cloth',
    ],
    color: 'Black',
    colors: ['Black'],
    sizes: ['S', 'M', 'L'],
    inStock: true,
    availabilityLabel: 'In Stock — Ready to Ship',
    isNewArrival: false,
    arrivalOrder: 5,
    isFeaturedCollection: false,
  },
  {
    id: 'travertine-belted-trench',
    name: 'Atelier Belted Wool Trench',
    price: 620,
    category: 'Women',
    categorySlug: 'women',
    subcategory: 'Outerwear',
    image: '/src/assets/images/hero_vogue_editorial_1797536449685.jpg',
    imagePosition: 'object-top',
    imageAlt: 'Oversized warm beige wool trench coat worn over black tailored trousers',
    galleryImages: [
      {
        src: '/src/assets/images/hero_vogue_editorial_1797536449685.jpg',
        alt: 'Oversized beige belted wool trench worn in gallery corridor',
        position: 'object-center',
        colorTag: 'Beige',
      },
      {
        src: '/src/assets/images/product_camel_coat_1797536451746.jpg',
        alt: 'Warm camel wool coat alternative silhouette',
        position: 'object-center',
        colorTag: 'Camel',
      },
    ],
    colorImages: {
      Beige: '/src/assets/images/hero_vogue_editorial_1797536449685.jpg',
      Camel: '/src/assets/images/product_camel_coat_1797536451746.jpg',
    },
    description:
      'Longline storm-flap trench crafted in brushed beige wool gabardine with a self-tie waist belt and storm cuffs.',
    fabric: '85% Virgin Wool, 15% Polyamide',
    fitNotes: 'Generous cocoon fit. Size down for a closer shoulder line.',
    careInstructions: [
      'Dry clean only',
      'Remove belt before cleaning',
    ],
    color: 'Beige',
    colors: ['Beige', 'Camel'],
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
    availabilityLabel: 'Low Stock — Few Remaining',
    isNewArrival: false,
    arrivalOrder: 4,
    isFeaturedCollection: true,
  },
  {
    id: 'cream-merino-turtleneck',
    name: 'Cream Fine-Gauge Cashmere Rollneck',
    price: 290,
    category: 'Men',
    categorySlug: 'men',
    subcategory: 'Knitwear',
    image: '/src/assets/images/category_men_editorial_1797536451096.jpg',
    imagePosition: 'object-[50%_28%]',
    imageAlt: 'Warm cream fine-gauge cashmere rollneck sweater worn under charcoal tailoring',
    galleryImages: [
      {
        src: '/src/assets/images/category_men_editorial_1797536451096.jpg',
        alt: 'Warm cream cashmere rollneck worn beneath wool blazer',
        position: 'object-top',
        colorTag: 'Cream',
      },
      {
        src: '/src/assets/images/product_women_knit_cardigan_1797536761016.jpg',
        alt: 'Oatmeal beige cashmere knit texture detail',
        position: 'object-center',
        colorTag: 'Beige',
      },
    ],
    colorImages: {
      Cream: '/src/assets/images/category_men_editorial_1797536451096.jpg',
      Beige: '/src/assets/images/product_women_knit_cardigan_1797536761016.jpg',
    },
    description:
      'Twelve-gauge seamless knit spun from combed Scottish cashmere and extra-fine merino wool for breathable warmth under tailoring.',
    fabric: '70% Extra-Fine Merino, 30% Cashmere',
    fitNotes: 'Close tailored layering fit. Take one size up for a relaxed drape.',
    careInstructions: [
      'Hand wash cold',
      'Dry flat on towel',
    ],
    color: 'Cream',
    colors: ['Cream', 'Beige'],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    availabilityLabel: 'In Stock — Ready to Ship',
    isNewArrival: false,
    arrivalOrder: 3,
    isFeaturedCollection: false,
  },
  {
    id: 'pleated-cream-trousers',
    name: 'Pleated Cream Flannel Trousers',
    price: 310,
    category: 'Men',
    categorySlug: 'men',
    subcategory: 'Trousers',
    image: '/src/assets/images/product_camel_coat_1797536451746.jpg',
    imagePosition: 'object-bottom',
    imageAlt: 'Tailored warm cream wool flannel trousers with crisp front crease',
    galleryImages: [
      {
        src: '/src/assets/images/product_camel_coat_1797536451746.jpg',
        alt: 'Tailored warm cream wool flannel trousers detail',
        position: 'object-bottom',
        colorTag: 'Cream',
      },
      {
        src: '/src/assets/images/product_men_knit_polo_1797536760705.jpg',
        alt: 'Beige tailored wool trousers full-length fit',
        position: 'object-bottom',
        colorTag: 'Beige',
      },
    ],
    colorImages: {
      Cream: '/src/assets/images/product_camel_coat_1797536451746.jpg',
      Beige: '/src/assets/images/product_men_knit_polo_1797536760705.jpg',
    },
    description:
      'High-waisted single-pleat trousers tailored from mid-weight cream flannel with horn button closures and a straight leg.',
    fabric: '100% Brushed Wool Flannel',
    fitNotes: 'Mid-high rise with straight tailored leg and unfinished hem allowance.',
    careInstructions: [
      'Dry clean only',
      'Press along front crease with steam cloth',
    ],
    color: 'Cream',
    colors: ['Cream', 'Beige'],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    availabilityLabel: 'In Stock — Ready to Ship',
    isNewArrival: false,
    arrivalOrder: 2,
    isFeaturedCollection: false,
  },
  {
    id: 'obsidian-silk-scarf-set',
    name: 'Beige Jacquard Silk Square Scarf',
    price: 185,
    category: 'Accessories',
    categorySlug: 'accessories',
    subcategory: 'Silk & Scarves',
    image: '/src/assets/images/category_accessories_editorial_1797536452746.jpg',
    imagePosition: 'object-bottom',
    imageAlt: 'Folded beige tonal jacquard silk scarf alongside tortoiseshell sunglasses',
    galleryImages: [
      {
        src: '/src/assets/images/category_accessories_editorial_1797536452746.jpg',
        alt: 'Folded beige jacquard silk twill scarf on travertine stone',
        position: 'object-bottom',
        colorTag: 'Beige',
      },
      {
        src: '/src/assets/images/category_women_editorial_1797536452169.jpg',
        alt: 'Draped silk and cashmere styling reference',
        position: 'object-top',
        colorTag: 'Cream',
      },
    ],
    colorImages: {
      Beige: '/src/assets/images/category_accessories_editorial_1797536452746.jpg',
      Cream: '/src/assets/images/category_women_editorial_1797536452169.jpg',
    },
    description:
      'Generously proportioned 90cm silk twill square woven with a tonal architectural motif and finished with hand-rolled edges.',
    fabric: '100% Como Silk Twill',
    fitNotes: 'Dimensions: 90cm × 90cm square.',
    careInstructions: [
      'Dry clean only',
      'Do not iron hand-rolled edges flat',
    ],
    color: 'Beige',
    colors: ['Beige', 'Cream'],
    sizes: ['One Size'],
    inStock: true,
    availabilityLabel: 'In Stock — Ready to Ship',
    isNewArrival: false,
    arrivalOrder: 1,
    isFeaturedCollection: false,
  },
];
