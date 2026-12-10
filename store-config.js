/**
 * ============================================================
 *  PAW ÉDITION — Store Configuration (100% English Global Store)
 * ============================================================
 *  Edit ONLY the 3 fields below before deploying to Netlify:
 *  1. paypalMeBaseUrl -> your PayPal.me link (e.g. 'https://paypal.me/pawedition')
 *  2. supportEmail    -> your brand email (e.g. 'hello@pawedition.com')
 *  3. instagramUrl / tiktokUrl -> your social profiles
 */

window.PAW_STORE_CONFIG = {
  brandName: 'PAW ÉDITION',
  brandSubtitle: 'Bespoke Editorial Pet Portraits & Art Prints',

  // Paste your PayPal.me link here (free PayPal Business or Personal account)
  // Example: 'https://paypal.me/pawedition'
  // The checkout automatically appends the exact order amount (e.g. /69USD)
  paypalMeBaseUrl: '',

  // Your support email (receives order inquiries & FormSubmit orders)
  supportEmail: 'ariellevi108@gmail.com',
  formSubmitToken: '',

  // Social links
  instagramUrl: 'https://instagram.com/',
  tiktokUrl: 'https://tiktok.com/',

  deliveryEstimate: 'Free digital proof in 24h • Local printing & 3–5 day delivery (US / EU / UK)',

  products: [
    {
      id: 'framed',
      badge: 'Most Popular',
      name: 'Framed Gallery Print (12×16")',
      desc: '250gsm archival cotton matte paper mounted in a solid oak, matte black, or brushed brass frame. Ready to hang.',
      priceUsd: 69,
      compareUsd: 89,
      needsShipping: true,
      hasFrameChoice: true,
      hasSizeChoice: false,
      image: './assets/hero-magazine-frame.jpg'
    },
    {
      id: 'digital',
      badge: 'Instant • 24h',
      name: '4K Print-Ready Digital Edition',
      desc: 'Ultra-crisp 300 DPI print master for any frame size plus a custom phone lockscreen. Delivered in 24 hours.',
      priceUsd: 19,
      compareUsd: 29,
      needsShipping: false,
      hasFrameChoice: false,
      hasSizeChoice: false,
      image: './assets/before-after-showcase.jpg'
    },
    {
      id: 'canvas',
      badge: 'Museum Canvas',
      name: 'Stretched Gallery Canvas (16×20")',
      desc: 'Hand-stretched museum-grade cotton canvas over solid pine wood bars with crisp gallery wrap edges.',
      priceUsd: 84,
      compareUsd: 109,
      needsShipping: true,
      hasFrameChoice: false,
      hasSizeChoice: false,
      image: './assets/style-royal-cat.jpg'
    },
    {
      id: 'hoodie',
      badge: 'Limited Drop',
      name: 'Heavyweight Boxy Hoodie (350 GSM)',
      desc: '350 GSM heavyweight off-white cotton streetwear hoodie featuring your pet’s custom monochrome editorial back print.',
      priceUsd: 78,
      compareUsd: 98,
      needsShipping: true,
      hasFrameChoice: false,
      hasSizeChoice: true,
      image: './assets/product-hoodie.jpg'
    }
  ],

  upsells: [
    {
      id: 'wallpaper',
      name: '4K Phone Lockscreen + Instagram Story Pack',
      priceUsd: 8
    },
    {
      id: 'second_pet',
      name: 'Add a 2nd Pet to the Same Cover',
      priceUsd: 14
    },
    {
      id: 'express',
      name: 'VIP Express — First Digital Proof in 6 Hours',
      priceUsd: 10
    }
  ]
};
