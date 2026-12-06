/**
 * Glow Beauty Store - Product Catalog Data
 * Contains mock beauty, makeup, skincare, and fragrance products
 * styled with Nykaa-inspired brand names, pricing, and ratings.
 */

let productsData = [
  {
    id: "prod-1",
    name: "Velvet Matte Liquid Lipstick - Berry Rose",
    brand: "M.A.C Cosmetics",
    category: "makeup",
    price: 1850,
    originalPrice: 2200,
    discount: "16% OFF",
    rating: 4.8,
    reviewsCount: 1420,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
    description: "Long-lasting, smudge-proof velvet liquid lipstick infused with hydrating vitamin E."
  },
  {
    id: "prod-2",
    name: "Fit Me Matte + Poreless Liquid Foundation",
    brand: "Maybelline New York",
    category: "makeup",
    price: 549,
    originalPrice: 699,
    discount: "21% OFF",
    rating: 4.6,
    reviewsCount: 3890,
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
    description: "Lightweight, breathable liquid formula that refines pores and leaves a natural matte finish."
  },
  {
    id: "prod-3",
    name: "Rose Gold Sunset 18-Shade Eyeshadow Palette",
    brand: "Huda Beauty",
    category: "makeup",
    price: 4350,
    originalPrice: 5375,
    discount: "19% OFF",
    rating: 4.9,
    reviewsCount: 860,
    tag: "Nykaa Luxe",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80",
    description: "Highly pigmented duo-chromes, buttery mattes and dazzling glitters for day-to-night looks."
  },
  {
    id: "prod-4",
    name: "Hyaluronic Acid 2% + B5 Hydration Serum",
    brand: "The Ordinary",
    category: "skincare",
    price: 700,
    originalPrice: 850,
    discount: "18% OFF",
    rating: 4.7,
    reviewsCount: 5210,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    description: "Water-based formulation combining low, medium, and high molecular-weight hyaluronic acid molecules."
  },
  {
    id: "prod-5",
    name: "Eau De Parfum - Bloom Petals 50ml",
    brand: "Gucci",
    category: "fragrance",
    price: 6850,
    originalPrice: 7900,
    discount: "13% OFF",
    rating: 4.9,
    reviewsCount: 412,
    tag: "Luxury",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80",
    description: "An intoxicating blend of tuberose, jasmine bud extract, and Rangoon Creeper for a floral signature."
  },
  {
    id: "prod-6",
    name: "Glow & Dew Multi-Action Cheek & Lip Tint",
    brand: "Glow Botanicals",
    category: "makeup",
    price: 699,
    originalPrice: 999,
    discount: "30% OFF",
    rating: 4.5,
    reviewsCount: 978,
    tag: "New Launch",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
    description: "Creamy, blendable multi-pot tint enriched with beetroot extract and jojoba seed oil."
  },
  {
    id: "prod-7",
    name: "Radiant Rose Hip Seed Cold-Pressed Face Oil",
    brand: "Kama Ayurveda",
    category: "skincare",
    price: 1950,
    originalPrice: 2400,
    discount: "19% OFF",
    rating: 4.8,
    reviewsCount: 654,
    tag: "Ayurvedic",
    image: "https://images.unsplash.com/photo-1783823291897-ca2452efc43f?auto=format&fit=crop&w=600&q=80",
    description: "Pure, virgin organic seed oil that hydrates, revitalizes tone, and smooths fine texture."
  },
  {
    id: "prod-8",
    name: "Voluminous Lash Paradise Waterproof Mascara",
    brand: "L'Oréal Paris",
    category: "makeup",
    price: 799,
    originalPrice: 999,
    discount: "20% OFF",
    rating: 4.6,
    reviewsCount: 2840,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1591360236480-4ed861025fa1?auto=format&fit=crop&w=600&q=80",
    description: "Feathery soft full lash fringe with intense black pigment that stays up to 36 hours."
  },
  {
    id: "prod-9",
    name: "Ceramide & Vitamin C Brightening Gel Cream",
    brand: "Laneige",
    category: "skincare",
    price: 1850,
    originalPrice: 2150,
    discount: "14% OFF",
    rating: 4.7,
    reviewsCount: 1120,
    tag: "K-Beauty",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
    description: "Ultra-hydrating gel cream formulated with micro-hyaluronic acid and brightening vitamin C."
  },
  {
    id: "prod-10",
    name: "On-the-Go Nude Mini Lipstick Trio",
    brand: "Nykaa Cosmetics",
    category: "makeup",
    price: 899,
    originalPrice: 1299,
    discount: "31% OFF",
    rating: 4.6,
    reviewsCount: 3100,
    tag: "Hot Deal",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80",
    description: "Trio of universal nude shades in rich satin-matte finish, travel-friendly packaging."
  },
  {
    id: "prod-11",
    name: "Rosemary & Biotin Hair Strengthening Oil",
    brand: "Forest Essentials",
    category: "haircare",
    price: 1450,
    originalPrice: 1750,
    discount: "17% OFF",
    rating: 4.9,
    reviewsCount: 1980,
    tag: "Clean Beauty",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80",
    description: "Herbal scalp stimulating infusion powered by rosemary leaf extract, bhringraj, and biotin."
  },
  {
    id: "prod-12",
    name: "Dewy Ultra-Light Sunscreen Gel SPF 50+ PA++++",
    brand: "Dot & Key",
    category: "skincare",
    price: 495,
    originalPrice: 595,
    discount: "17% OFF",
    rating: 4.7,
    reviewsCount: 4720,
    tag: "Sun Care",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80",
    description: "Zero white-cast, water-light broad spectrum sunscreen gel infused with cica and hyaluronic acid."
  }
,
  {"id":"prod-13","name":"Soft Matte Liquid Lipstick - Rosewood","brand":"Glow Botanicals","category":"makeup","price":499,"originalPrice":599,"discount":"17% OFF","rating":4.4,"reviewsCount":2061,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80","description":"A carefully selected makeup essential from Glow Botanicals, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-14","name":"Hydra Shine Lip Gloss - Pink Quartz","brand":"Maybelline New York","category":"makeup","price":599,"originalPrice":719,"discount":"17% OFF","rating":4.5,"reviewsCount":2198,"tag":"Trending","image":"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80","description":"A carefully selected makeup essential from Maybelline New York, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-15","name":"Longwear Skin Tint SPF 30","brand":"Nykaa Cosmetics","category":"makeup","price":699,"originalPrice":839,"discount":"17% OFF","rating":4.6,"reviewsCount":2335,"tag":"New Launch","image":"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80","description":"A carefully selected makeup essential from Nykaa Cosmetics, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-16","name":"Precision Brow Definer - Espresso","brand":"Colorbar","category":"makeup","price":799,"originalPrice":959,"discount":"17% OFF","rating":4.7,"reviewsCount":2472,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80","description":"A carefully selected makeup essential from Colorbar, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-17","name":"Velvet Touch Blush - Coral Bloom","brand":"Glow Botanicals","category":"makeup","price":899,"originalPrice":1079,"discount":"17% OFF","rating":4.8,"reviewsCount":2609,"tag":"Popular","image":"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80","description":"A carefully selected makeup essential from Glow Botanicals, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-18","name":"Waterproof Kajal Pencil - Midnight","brand":"Maybelline New York","category":"makeup","price":499,"originalPrice":599,"discount":"17% OFF","rating":4.9,"reviewsCount":2746,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80","description":"A carefully selected makeup essential from Maybelline New York, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-19","name":"Satin Finish Concealer - Warm Beige","brand":"Nykaa Cosmetics","category":"makeup","price":599,"originalPrice":719,"discount":"17% OFF","rating":4.4,"reviewsCount":2883,"tag":"Trending","image":"https://images.unsplash.com/photo-1675860870826-b0065a064e82?auto=format&fit=crop&w=600&q=80","description":"A carefully selected makeup essential from Nykaa Cosmetics, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-20","name":"Luminous Highlighting Powder - Champagne","brand":"Colorbar","category":"makeup","price":699,"originalPrice":839,"discount":"17% OFF","rating":4.5,"reviewsCount":3020,"tag":"New Launch","image":"https://images.unsplash.com/photo-1591360236480-4ed861025fa1?auto=format&fit=crop&w=600&q=80","description":"A carefully selected makeup essential from Colorbar, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-21","name":"Nourishing Lip Balm - Vanilla Rose","brand":"Glow Botanicals","category":"makeup","price":799,"originalPrice":959,"discount":"17% OFF","rating":4.6,"reviewsCount":3157,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80","description":"A carefully selected makeup essential from Glow Botanicals, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-22","name":"Colorstay Nail Enamel - Cherry Red","brand":"Maybelline New York","category":"makeup","price":899,"originalPrice":1079,"discount":"17% OFF","rating":4.7,"reviewsCount":3294,"tag":"Popular","image":"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80","description":"A carefully selected makeup essential from Maybelline New York, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-23","name":"Gentle Foaming Face Cleanser","brand":"Dot & Key","category":"skincare","price":399,"originalPrice":499,"discount":"20% OFF","rating":4.4,"reviewsCount":3431,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80","description":"A carefully selected skincare essential from Dot & Key, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-24","name":"Niacinamide 10% Pore Refining Serum","brand":"The Ordinary","category":"skincare","price":499,"originalPrice":599,"discount":"17% OFF","rating":4.5,"reviewsCount":3568,"tag":"Trending","image":"https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80","description":"A carefully selected skincare essential from The Ordinary, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-25","name":"Daily Barrier Repair Moisturizer","brand":"Plum","category":"skincare","price":599,"originalPrice":719,"discount":"17% OFF","rating":4.6,"reviewsCount":3705,"tag":"New Launch","image":"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80","description":"A carefully selected skincare essential from Plum, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-26","name":"Vitamin C Brightening Face Wash","brand":"Minimalist","category":"skincare","price":699,"originalPrice":839,"discount":"17% OFF","rating":4.7,"reviewsCount":3842,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80","description":"A carefully selected skincare essential from Minimalist, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-27","name":"Overnight Recovery Sleeping Mask","brand":"Dot & Key","category":"skincare","price":799,"originalPrice":959,"discount":"17% OFF","rating":4.8,"reviewsCount":3979,"tag":"Popular","image":"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80","description":"A carefully selected skincare essential from Dot & Key, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-28","name":"Cica Calming Toner","brand":"The Ordinary","category":"skincare","price":399,"originalPrice":499,"discount":"20% OFF","rating":4.9,"reviewsCount":4116,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80","description":"A carefully selected skincare essential from The Ordinary, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-29","name":"Peptide Eye Renewal Cream","brand":"Plum","category":"skincare","price":499,"originalPrice":599,"discount":"17% OFF","rating":4.4,"reviewsCount":4253,"tag":"Trending","image":"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80","description":"A carefully selected skincare essential from Plum, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-30","name":"Aloe Hydration Face Mist","brand":"Minimalist","category":"skincare","price":599,"originalPrice":719,"discount":"17% OFF","rating":4.5,"reviewsCount":4390,"tag":"New Launch","image":"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80","description":"A carefully selected skincare essential from Minimalist, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-31","name":"Argan Smoothening Shampoo","brand":"Loreal Paris","category":"haircare","price":349,"originalPrice":449,"discount":"22% OFF","rating":4.4,"reviewsCount":327,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1762827990160-9f2d35fb0fd5?auto=format&fit=crop&w=600&q=80","description":"A carefully selected haircare essential from Loreal Paris, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-32","name":"Keratin Repair Conditioner","brand":"Mamaearth","category":"haircare","price":449,"originalPrice":549,"discount":"18% OFF","rating":4.5,"reviewsCount":464,"tag":"Trending","image":"https://images.unsplash.com/photo-1591360236480-4ed861025fa1?auto=format&fit=crop&w=600&q=80","description":"A carefully selected haircare essential from Mamaearth, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-33","name":"Rosemary Scalp Care Serum","brand":"Forest Essentials","category":"haircare","price":549,"originalPrice":659,"discount":"17% OFF","rating":4.6,"reviewsCount":601,"tag":"New Launch","image":"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80","description":"A carefully selected haircare essential from Forest Essentials, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-34","name":"Coconut Nourish Hair Mask","brand":"Tresemme","category":"haircare","price":649,"originalPrice":779,"discount":"17% OFF","rating":4.7,"reviewsCount":738,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80","description":"A carefully selected haircare essential from Tresemme, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-35","name":"Heat Protect Styling Spray","brand":"Loreal Paris","category":"haircare","price":749,"originalPrice":899,"discount":"17% OFF","rating":4.8,"reviewsCount":875,"tag":"Popular","image":"https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80","description":"A carefully selected haircare essential from Loreal Paris, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-36","name":"Anti-Frizz Leave-In Cream","brand":"Mamaearth","category":"haircare","price":349,"originalPrice":449,"discount":"22% OFF","rating":4.9,"reviewsCount":1012,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80","description":"A carefully selected haircare essential from Mamaearth, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-37","name":"Curl Defining Hair Butter","brand":"Forest Essentials","category":"haircare","price":449,"originalPrice":549,"discount":"18% OFF","rating":4.4,"reviewsCount":1149,"tag":"Trending","image":"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80","description":"A carefully selected haircare essential from Forest Essentials, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-38","name":"Volumizing Dry Shampoo","brand":"Tresemme","category":"haircare","price":549,"originalPrice":659,"discount":"17% OFF","rating":4.5,"reviewsCount":1286,"tag":"New Launch","image":"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80","description":"A carefully selected haircare essential from Tresemme, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-39","name":"Strengthening Hair Tonic","brand":"Loreal Paris","category":"haircare","price":649,"originalPrice":779,"discount":"17% OFF","rating":4.6,"reviewsCount":1423,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80","description":"A carefully selected haircare essential from Loreal Paris, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-40","name":"Silk Finish Hair Serum","brand":"Mamaearth","category":"haircare","price":749,"originalPrice":899,"discount":"17% OFF","rating":4.7,"reviewsCount":1560,"tag":"Popular","image":"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80","description":"A carefully selected haircare essential from Mamaearth, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-41","name":"Daily Gentle Shampoo","brand":"Forest Essentials","category":"haircare","price":349,"originalPrice":449,"discount":"22% OFF","rating":4.8,"reviewsCount":1697,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80","description":"A carefully selected haircare essential from Forest Essentials, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-42","name":"Eau de Parfum - Midnight Bloom 50ml","brand":"Ajmal","category":"fragrance","price":699,"originalPrice":839,"discount":"17% OFF","rating":4.4,"reviewsCount":1834,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80","description":"A carefully selected fragrance essential from Ajmal, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-43","name":"Citrus Woods Eau de Toilette 100ml","brand":"Engage","category":"fragrance","price":799,"originalPrice":959,"discount":"17% OFF","rating":4.5,"reviewsCount":1971,"tag":"Trending","image":"https://images.unsplash.com/photo-1680503504076-e5c61901c36d?auto=format&fit=crop&w=600&q=80","description":"A carefully selected fragrance essential from Engage, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-44","name":"Rose Garden Perfume Mist 100ml","brand":"Forest Essentials","category":"fragrance","price":899,"originalPrice":1079,"discount":"17% OFF","rating":4.6,"reviewsCount":2108,"tag":"New Launch","image":"https://images.unsplash.com/photo-1591360236480-4ed861025fa1?auto=format&fit=crop&w=600&q=80","description":"A carefully selected fragrance essential from Forest Essentials, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-45","name":"Amber Oud Eau de Parfum 50ml","brand":"Skinn by Titan","category":"fragrance","price":999,"originalPrice":1199,"discount":"17% OFF","rating":4.7,"reviewsCount":2245,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80","description":"A carefully selected fragrance essential from Skinn by Titan, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-46","name":"Fresh Linen Body Spray 150ml","brand":"Ajmal","category":"fragrance","price":1099,"originalPrice":1319,"discount":"17% OFF","rating":4.8,"reviewsCount":2382,"tag":"Popular","image":"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80","description":"A carefully selected fragrance essential from Ajmal, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-47","name":"Jasmine Musk Perfume Oil 10ml","brand":"Engage","category":"fragrance","price":699,"originalPrice":839,"discount":"17% OFF","rating":4.9,"reviewsCount":2519,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80","description":"A carefully selected fragrance essential from Engage, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-48","name":"Vanilla Orchid Eau de Parfum 50ml","brand":"Forest Essentials","category":"fragrance","price":799,"originalPrice":959,"discount":"17% OFF","rating":4.4,"reviewsCount":2656,"tag":"Trending","image":"https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80","description":"A carefully selected fragrance essential from Forest Essentials, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-49","name":"Ocean Breeze Cologne 100ml","brand":"Skinn by Titan","category":"fragrance","price":899,"originalPrice":1079,"discount":"17% OFF","rating":4.5,"reviewsCount":2793,"tag":"New Launch","image":"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80","description":"A carefully selected fragrance essential from Skinn by Titan, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-50","name":"Soft Petals Hair and Body Mist 100ml","brand":"Ajmal","category":"fragrance","price":999,"originalPrice":1199,"discount":"17% OFF","rating":4.6,"reviewsCount":2930,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80","description":"A carefully selected fragrance essential from Ajmal, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-51","name":"Shea Butter Nourishing Body Lotion","brand":"Dove","category":"bath-body","price":249,"originalPrice":349,"discount":"29% OFF","rating":4.4,"reviewsCount":3067,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80","description":"A carefully selected bath-body essential from Dove, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-52","name":"Coffee Sugar Body Polish","brand":"The Body Shop","category":"bath-body","price":349,"originalPrice":449,"discount":"22% OFF","rating":4.5,"reviewsCount":3204,"tag":"Trending","image":"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80","description":"A carefully selected bath-body essential from The Body Shop, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-53","name":"Cocoa Butter Body Cream","brand":"Plum","category":"bath-body","price":449,"originalPrice":549,"discount":"18% OFF","rating":4.6,"reviewsCount":3341,"tag":"New Launch","image":"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80","description":"A carefully selected bath-body essential from Plum, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-54","name":"Refreshing Shower Gel - Citrus","brand":"Nivea","category":"bath-body","price":549,"originalPrice":659,"discount":"17% OFF","rating":4.7,"reviewsCount":3478,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80","description":"A carefully selected bath-body essential from Nivea, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-55","name":"Lavender Hand and Body Wash","brand":"Dove","category":"bath-body","price":649,"originalPrice":779,"discount":"17% OFF","rating":4.8,"reviewsCount":3615,"tag":"Popular","image":"https://images.unsplash.com/photo-1653919142433-0a3bcafced54?auto=format&fit=crop&w=600&q=80","description":"A carefully selected bath-body essential from Dove, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-56","name":"Daily Hydrating Hand Cream","brand":"The Body Shop","category":"bath-body","price":249,"originalPrice":349,"discount":"29% OFF","rating":4.9,"reviewsCount":3752,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1591360236480-4ed861025fa1?auto=format&fit=crop&w=600&q=80","description":"A carefully selected bath-body essential from The Body Shop, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-57","name":"Rosewater Body Mist","brand":"Plum","category":"bath-body","price":349,"originalPrice":449,"discount":"22% OFF","rating":4.4,"reviewsCount":3889,"tag":"Trending","image":"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80","description":"A carefully selected bath-body essential from Plum, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-58","name":"Vitamin E Body Oil","brand":"Nivea","category":"bath-body","price":449,"originalPrice":549,"discount":"18% OFF","rating":4.5,"reviewsCount":4026,"tag":"New Launch","image":"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80","description":"A carefully selected bath-body essential from Nivea, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-59","name":"Gentle Exfoliating Soap Bar","brand":"Dove","category":"bath-body","price":549,"originalPrice":659,"discount":"17% OFF","rating":4.6,"reviewsCount":4163,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80","description":"A carefully selected bath-body essential from Dove, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-60","name":"Deep Moisture Foot Cream","brand":"The Body Shop","category":"bath-body","price":649,"originalPrice":779,"discount":"17% OFF","rating":4.7,"reviewsCount":4300,"tag":"Popular","image":"https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80","description":"A carefully selected bath-body essential from The Body Shop, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-61","name":"Soft Touch Makeup Brush Set","brand":"VEGA","category":"beauty-tools","price":199,"originalPrice":299,"discount":"33% OFF","rating":4.4,"reviewsCount":4437,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80","description":"A carefully selected beauty-tools essential from VEGA, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-62","name":"Precision Eyelash Curler","brand":"Nykaa Cosmetics","category":"beauty-tools","price":299,"originalPrice":399,"discount":"25% OFF","rating":4.5,"reviewsCount":374,"tag":"Trending","image":"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80","description":"A carefully selected beauty-tools essential from Nykaa Cosmetics, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-63","name":"Reusable Makeup Blender Set","brand":"Miniso","category":"beauty-tools","price":399,"originalPrice":499,"discount":"20% OFF","rating":4.6,"reviewsCount":511,"tag":"New Launch","image":"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80","description":"A carefully selected beauty-tools essential from Miniso, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-64","name":"LED Facial Cleansing Brush","brand":"Real Techniques","category":"beauty-tools","price":499,"originalPrice":599,"discount":"17% OFF","rating":4.7,"reviewsCount":648,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80","description":"A carefully selected beauty-tools essential from Real Techniques, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-65","name":"Stainless Steel Gua Sha Tool","brand":"VEGA","category":"beauty-tools","price":599,"originalPrice":719,"discount":"17% OFF","rating":4.8,"reviewsCount":785,"tag":"Popular","image":"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80","description":"A carefully selected beauty-tools essential from VEGA, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-66","name":"Travel Makeup Organizer","brand":"Nykaa Cosmetics","category":"beauty-tools","price":199,"originalPrice":299,"discount":"33% OFF","rating":4.9,"reviewsCount":922,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80","description":"A carefully selected beauty-tools essential from Nykaa Cosmetics, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-67","name":"Dual-Sided Compact Mirror","brand":"Miniso","category":"beauty-tools","price":299,"originalPrice":399,"discount":"25% OFF","rating":4.4,"reviewsCount":1059,"tag":"Trending","image":"https://images.unsplash.com/photo-1737014976491-9d4f2cc243ff?auto=format&fit=crop&w=600&q=80","description":"A carefully selected beauty-tools essential from Miniso, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-68","name":"Gentle Scalp Massage Brush","brand":"Real Techniques","category":"beauty-tools","price":399,"originalPrice":499,"discount":"20% OFF","rating":4.5,"reviewsCount":1196,"tag":"New Launch","image":"https://images.unsplash.com/photo-1591360236480-4ed861025fa1?auto=format&fit=crop&w=600&q=80","description":"A carefully selected beauty-tools essential from Real Techniques, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-69","name":"Nail Care Essential Kit","brand":"VEGA","category":"beauty-tools","price":499,"originalPrice":599,"discount":"17% OFF","rating":4.6,"reviewsCount":1333,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80","description":"A carefully selected beauty-tools essential from VEGA, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-70","name":"Reusable Makeup Remover Pads","brand":"Nykaa Cosmetics","category":"beauty-tools","price":599,"originalPrice":719,"discount":"17% OFF","rating":4.7,"reviewsCount":1470,"tag":"Popular","image":"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80","description":"A carefully selected beauty-tools essential from Nykaa Cosmetics, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-71","name":"Daily Face Wash for Men","brand":"Beardo","category":"mens-grooming","price":299,"originalPrice":399,"discount":"25% OFF","rating":4.4,"reviewsCount":1607,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80","description":"A carefully selected mens-grooming essential from Beardo, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-72","name":"Beard Softening Oil - Cedarwood","brand":"Nivea Men","category":"mens-grooming","price":399,"originalPrice":499,"discount":"20% OFF","rating":4.5,"reviewsCount":1744,"tag":"Trending","image":"https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80","description":"A carefully selected mens-grooming essential from Nivea Men, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-73","name":"Cooling After-Shave Balm","brand":"The Man Company","category":"mens-grooming","price":499,"originalPrice":599,"discount":"17% OFF","rating":4.6,"reviewsCount":1881,"tag":"New Launch","image":"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80","description":"A carefully selected mens-grooming essential from The Man Company, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-74","name":"Matte Finish Hair Clay","brand":"Ustraa","category":"mens-grooming","price":599,"originalPrice":719,"discount":"17% OFF","rating":4.7,"reviewsCount":2018,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80","description":"A carefully selected mens-grooming essential from Ustraa, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-75","name":"Daily Moisturizer SPF 30","brand":"Beardo","category":"mens-grooming","price":699,"originalPrice":839,"discount":"17% OFF","rating":4.8,"reviewsCount":2155,"tag":"Popular","image":"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80","description":"A carefully selected mens-grooming essential from Beardo, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-76","name":"Precision Beard Trimmer","brand":"Nivea Men","category":"mens-grooming","price":299,"originalPrice":399,"discount":"25% OFF","rating":4.9,"reviewsCount":2292,"tag":"Bestseller","image":"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80","description":"A carefully selected mens-grooming essential from Nivea Men, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-77","name":"Charcoal Deep Clean Scrub","brand":"The Man Company","category":"mens-grooming","price":399,"originalPrice":499,"discount":"20% OFF","rating":4.4,"reviewsCount":2429,"tag":"Trending","image":"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80","description":"A carefully selected mens-grooming essential from The Man Company, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-78","name":"Refreshing Deodorant Spray","brand":"Ustraa","category":"mens-grooming","price":499,"originalPrice":599,"discount":"17% OFF","rating":4.5,"reviewsCount":2566,"tag":"New Launch","image":"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80","description":"A carefully selected mens-grooming essential from Ustraa, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-79","name":"Beard Wash and Conditioner","brand":"Beardo","category":"mens-grooming","price":599,"originalPrice":719,"discount":"17% OFF","rating":4.6,"reviewsCount":2703,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1777740732168-8ca9b34c975c?auto=format&fit=crop&w=600&q=80","description":"A carefully selected mens-grooming essential from Beardo, designed for easy everyday beauty and grooming routines."},
  {"id":"prod-80","name":"Gentle Shaving Foam","brand":"Nivea Men","category":"mens-grooming","price":699,"originalPrice":839,"discount":"17% OFF","rating":4.7,"reviewsCount":2840,"tag":"Popular","image":"https://images.unsplash.com/photo-1591360236480-4ed861025fa1?auto=format&fit=crop&w=600&q=80","description":"A carefully selected mens-grooming essential from Nivea Men, designed for easy everyday beauty and grooming routines."}
];

// Demo admin catalog overrides saved in this browser.
const originalProductImages = new Map(productsData.map(product => [product.id, product.image]));

try {
  const savedAdminCatalog = localStorage.getItem('glow_beauty_admin_products');
  if (savedAdminCatalog) {
    const parsedAdminCatalog = JSON.parse(savedAdminCatalog);
    if (Array.isArray(parsedAdminCatalog)) productsData = parsedAdminCatalog;
  }
} catch (error) {
  console.warn('Could not load the demo admin catalog.', error);
}

function makeMissingPhotoCard(product) {
  const safeName = String(product.name || 'Glow Beauty Product')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const expectedPhotoPath = `images/products/${String(product.id || 'product').replace(/[^a-zA-Z0-9_-]/g, '')}.jpg`;
  const safePhotoPath = expectedPhotoPath.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="660" viewBox="0 0 600 660">
      <rect width="600" height="660" fill="#fff0f5"/>
      <rect x="30" y="30" width="540" height="600" rx="28" fill="#ffffff" stroke="#e83a73" stroke-width="3"/>
      <circle cx="300" cy="230" r="96" fill="#ffe3ec"/>
      <path d="M300 155c30 0 55 25 55 55s-25 55-55 55-55-25-55-55 25-55 55-55z" fill="#e83a73" opacity=".18"/>
      <text x="300" y="360" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="#e83a73">PRODUCT PHOTO NEEDED</text>
      <text x="300" y="405" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#654b62">${safeName}</text>
      <text x="300" y="585" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#9b8798">${safePhotoPath}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function makeUniqueProductArtwork(product, index) {
  const fullName = String(product.name || 'Beauty essential').replace(/[&<>]/g, '');
  const name = fullName.slice(0, 26);
  const brand = String(product.brand || 'Glow Beauty').replace(/[&<>]/g, '').slice(0, 20);
  const seed = `${product.id || index}-${name}`;
  let hash = 0;
  for (const character of seed) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  const hue = hash % 360;
  const accent = `hsl(${hue} 66% 52%)`;
  const deep = `hsl(${hue} 48% 28%)`;
  const category = String(product.category || '').toLowerCase();
  const lowerName = fullName.toLowerCase();
  let shape;

  if (lowerName.includes('mirror')) {
    shape = `<ellipse cx="300" cy="315" rx="122" ry="145" fill="#d9dce5"/><ellipse cx="300" cy="295" rx="102" ry="125" fill="#fff" stroke="${accent}" stroke-width="18"/><ellipse cx="300" cy="295" rx="80" ry="102" fill="#e9f4f7"/><path d="M245 370q55 36 110 0" fill="none" stroke="${deep}" stroke-width="8"/>`;
  } else if (/organizer|makeup bag|travel bag|pouch/.test(lowerName)) {
    shape = `<path d="M155 310q0-38 42-38h206q42 0 42 38l-20 170q-4 32-38 32H213q-34 0-38-32z" fill="${accent}"/><path d="M225 276q0-85 75-85t75 85" fill="none" stroke="${deep}" stroke-width="20"/><path d="M160 330h280" stroke="#fff" stroke-width="12"/><rect x="274" y="320" width="52" height="25" rx="10" fill="${deep}"/><circle cx="214" cy="393" r="24" fill="#fff" opacity=".75"/><circle cx="300" cy="415" r="34" fill="#fff" opacity=".55"/><circle cx="385" cy="387" r="22" fill="#fff" opacity=".72"/>`;
  } else if (/remover pad|cotton pad|cleansing pad|wipes/.test(lowerName)) {
    shape = `<rect x="175" y="265" width="250" height="225" rx="28" fill="${deep}"/><rect x="190" y="280" width="220" height="190" rx="22" fill="#fff" opacity=".92"/><ellipse cx="250" cy="345" rx="38" ry="25" fill="#f6e8e8" stroke="${accent}" stroke-width="7"/><ellipse cx="335" cy="345" rx="38" ry="25" fill="#f6e8e8" stroke="${accent}" stroke-width="7"/><ellipse cx="250" cy="410" rx="38" ry="25" fill="#f6e8e8" stroke="${accent}" stroke-width="7"/><ellipse cx="335" cy="410" rx="38" ry="25" fill="#f6e8e8" stroke="${accent}" stroke-width="7"/><path d="M205 260q95-45 190 0" fill="none" stroke="${accent}" stroke-width="12"/>`;
  } else if (/nail|manicure|pedicure|polish/.test(lowerName)) {
    shape = `<rect x="145" y="320" width="310" height="155" rx="28" fill="${deep}"/><rect x="160" y="335" width="280" height="125" rx="20" fill="#fff" opacity=".9"/><rect x="185" y="275" width="48" height="105" rx="12" fill="${accent}"/><rect x="196" y="245" width="26" height="38" rx="5" fill="${deep}"/><rect x="276" y="285" width="48" height="95" rx="12" fill="#e35c79"/><rect x="287" y="255" width="26" height="38" rx="5" fill="${deep}"/><rect x="365" y="300" width="48" height="80" rx="12" fill="#d6a6c8"/><rect x="376" y="270" width="26" height="38" rx="5" fill="${deep}"/><path d="M205 410l30-30 30 30-30 30zM340 410l30-30 30 30-30 30z" fill="${accent}" opacity=".6"/>`;
  } else if (/gua sha|massage stone|jade roller|facial roller/.test(lowerName)) {
    shape = `<path d="M185 352q0-100 82-145 20-12 34 10l19 34 20-34q14-22 34-10 82 45 82 145 0 96-93 145-28 15-43-15l-20-40-20 40q-15 30-43 15-93-49-93-145z" fill="${accent}" stroke="${deep}" stroke-width="12"/><path d="M235 345q60-65 130 0M245 395q55 45 110 0" fill="none" stroke="#fff" stroke-width="12" opacity=".75"/>`;
  } else if (/sponge|beauty blender/.test(lowerName)) {
    shape = `<path d="M300 190q82 0 106 85l45 160q18 65-41 91-55 25-89-27l-21-33-21 33q-34 52-89 27-59-26-41-91l45-160q24-85 106-85z" fill="${accent}"/><ellipse cx="300" cy="320" rx="55" ry="78" fill="#fff" opacity=".2"/><path d="M245 425q55 45 110 0" fill="none" stroke="${deep}" stroke-width="12"/>`;
  } else if (/eyelash curler|curler|tweezer/.test(lowerName)) {
    shape = `<path d="M195 235v185q0 76 83 76h22q83 0 83-76V235" fill="none" stroke="${deep}" stroke-width="24" stroke-linecap="round"/><path d="M183 228h212v38H183z" fill="${accent}"/><path d="M220 460l-30 42M360 460l30 42" stroke="${accent}" stroke-width="18" stroke-linecap="round"/><circle cx="300" cy="284" r="19" fill="#fff"/>`;
  } else if (/face wash|cleanser|sunscreen|squeeze tube/.test(lowerName)) {
    shape = `<path d="M215 225h170l-17 240q-3 35-38 35h-60q-35 0-38-35z" fill="${accent}"/><path d="M215 225h170l-9 72H224z" fill="${deep}"/><path d="M256 500h88v28q0 16-16 16h-56q-16 0-16-16z" fill="#d8c5a6"/><rect x="242" y="333" width="116" height="102" rx="18" fill="#fff" opacity=".9"/><path d="M262 367h76M262 393h62" stroke="${deep}" stroke-width="9" stroke-linecap="round"/>`;
  } else if (/serum|face oil|hair oil|beard oil|dropper/.test(lowerName)) {
    shape = `<rect x="220" y="285" width="160" height="205" rx="35" fill="${accent}"/><rect x="248" y="250" width="104" height="42" rx="8" fill="${deep}"/><rect x="267" y="205" width="66" height="52" rx="10" fill="#28232b"/><path d="M300 205v-65M300 140h45" stroke="#28232b" stroke-width="15" stroke-linecap="round"/><path d="M246 350h108v92H246z" fill="#fff" opacity=".9"/><path d="M263 375h74M263 400h50" stroke="${deep}" stroke-width="8" stroke-linecap="round"/><circle cx="300" cy="428" r="10" fill="${accent}"/>`;
  } else if (/mist|spray|toner/.test(lowerName)) {
    shape = `<rect x="235" y="250" width="130" height="250" rx="35" fill="${accent}"/><rect x="263" y="215" width="74" height="42" rx="8" fill="${deep}"/><path d="M300 215v-28h62v25M345 188h34" fill="none" stroke="${deep}" stroke-width="13" stroke-linecap="round"/><path d="M255 325h90v105h-90z" fill="#fff" opacity=".9"/><path d="M272 353h56M272 378h56M282 403h36" stroke="${deep}" stroke-width="8" stroke-linecap="round"/><circle cx="395" cy="245" r="9" fill="${accent}"/><circle cx="420" cy="205" r="6" fill="${accent}"/>`;
  } else if (/cream|sleeping mask|hair mask|balm|butter|clay|scrub|polish|moisturizer/.test(lowerName)) {
    shape = `<path d="M200 300h200l-14 172q-3 38-40 38h-92q-37 0-40-38z" fill="${accent}"/><path d="M200 300q0-28 28-28h144q28 0 28 28v22H200z" fill="${deep}"/><ellipse cx="300" cy="272" rx="100" ry="22" fill="${deep}"/><rect x="235" y="360" width="130" height="90" rx="14" fill="#fff" opacity=".92"/><path d="M258 389h84M258 414h66" stroke="${deep}" stroke-width="9" stroke-linecap="round"/><circle cx="300" cy="438" r="8" fill="${accent}"/>`;
  } else if (/conditioner/.test(lowerName)) {
    shape = `<path d="M220 250h160l18 205q4 45-40 45h-116q-44 0-40-45z" fill="${accent}"/><path d="M220 250q80-45 160 0l-4 42H224z" fill="${deep}"/><path d="M260 500h80v30q0 15-15 15h-50q-15 0-15-15z" fill="#28232b"/><path d="M250 335q50-45 100 0M250 380q50-45 100 0" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="300" cy="425" r="20" fill="#fff" opacity=".8"/>`;
  } else if (/shampoo|body wash|face wash|cleanser|shower gel|lotion|shaving foam/.test(lowerName)) {
    shape = `<path d="M225 255q0-28 28-28h94q28 0 28 28v210q0 42-42 42h-66q-42 0-42-42z" fill="${accent}"/><rect x="250" y="205" width="100" height="48" rx="12" fill="${deep}"/><path d="M300 205v-28h76" fill="none" stroke="${deep}" stroke-width="14" stroke-linecap="round"/><rect x="242" y="322" width="116" height="100" rx="16" fill="#fff" opacity=".92"/><path d="M263 352h74M263 377h74M277 402h46" stroke="${deep}" stroke-width="8" stroke-linecap="round"/>`;
  } else if (category === 'fragrance' || /perfume|parfum|cologne/.test(lowerName)) {
    shape = `<rect x="220" y="250" width="160" height="230" rx="30" fill="${accent}"/><rect x="245" y="210" width="110" height="48" rx="8" fill="${deep}"/><rect x="265" y="165" width="70" height="50" rx="8" fill="#d8c5a6"/><path d="M245 290h110v135H245z" fill="#fff" opacity=".25"/><circle cx="300" cy="355" r="25" fill="#fff" opacity=".65"/>`;
  } else if (category === 'makeup' && /palette|compact|powder|blush/.test(lowerName)) {
    shape = `<rect x="155" y="238" width="290" height="190" rx="34" fill="${deep}"/><rect x="172" y="252" width="256" height="154" rx="24" fill="${accent}"/><circle cx="230" cy="310" r="31" fill="#f5d8cc"/><circle cx="300" cy="310" r="31" fill="#c97d70"/><circle cx="370" cy="310" r="31" fill="#f4b6a8"/><path d="M197 370h206" stroke="#fff" stroke-width="8"/>`;
  } else if (/brush|gua sha/.test(lowerName)) {
    shape = `<rect x="272" y="195" width="56" height="300" rx="26" fill="${deep}" transform="rotate(18 300 330)"/><path d="M270 210q-55-70-105-36 20 78 93 91zM320 200q44-77 101-54-8 79-83 111z" fill="${accent}"/>`;
  } else if (category === 'haircare' || category === 'bath-body' || category === 'mens-grooming') {
    shape = `<rect x="220" y="230" width="160" height="270" rx="42" fill="${accent}"/><rect x="248" y="197" width="104" height="43" rx="8" fill="${deep}"/><path d="M300 197v-30h77" fill="none" stroke="${deep}" stroke-width="14" stroke-linecap="round"/><rect x="240" y="292" width="120" height="120" rx="18" fill="#fff" opacity=".92"/><path d="M263 330h74M263 354h74M277 378h46" stroke="${deep}" stroke-width="8" stroke-linecap="round"/>`;
  } else if (category === 'makeup' && /lipstick|kajal|brow|mascara/.test(lowerName)) {
    shape = `<rect x="250" y="286" width="100" height="205" rx="20" fill="${deep}"/><rect x="267" y="225" width="66" height="85" rx="14" fill="${accent}"/><rect x="242" y="442" width="116" height="64" rx="12" fill="#25202a"/><path d="M267 225q33-82 66 0z" fill="${accent}"/>`;
  } else {
    shape = `<rect x="225" y="272" width="150" height="212" rx="30" fill="${accent}"/><rect x="268" y="227" width="64" height="51" rx="12" fill="${deep}"/><path d="M300 227v-55M280 172h40" stroke="#28232b" stroke-width="12" stroke-linecap="round"/><rect x="243" y="324" width="114" height="102" rx="16" fill="#fff" opacity=".92"/><circle cx="300" cy="367" r="19" fill="${accent}"/>`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="660" viewBox="0 0 600 660"><defs><linearGradient id="bg" x2="0" y2="1"><stop stop-color="hsl(${hue} 75% 97%)"/><stop offset="1" stop-color="hsl(${(hue + 28) % 360} 56% 88%)"/></linearGradient><filter id="shadow"><feGaussianBlur stdDeviation="15"/></filter></defs><rect width="600" height="660" fill="url(#bg)"/><circle cx="90" cy="130" r="38" fill="${accent}" opacity=".12"/><circle cx="508" cy="205" r="62" fill="${accent}" opacity=".1"/><ellipse cx="300" cy="510" rx="155" ry="20" fill="#51424d" opacity=".2" filter="url(#shadow)"/><path d="M100 520h400" stroke="#fff" stroke-width="8" opacity=".7"/>${shape}<text x="300" y="585" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" letter-spacing="2" fill="${deep}">${brand}</text><text x="300" y="612" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#554b57">${name}</text><text x="300" y="82" text-anchor="middle" font-family="Georgia,serif" font-size="22" fill="${deep}">GLOW BEAUTY</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Free Unsplash photos used when the demo catalog repeats a stock image.
// Keep these as photographs so repeated catalog entries never turn into
// generated bottle illustrations that look like missing product photos.
const productPhotoPools = {
  makeup: [
    'https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1523634118614-82b2685ee3df?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1712637008759-0ccb48880a38?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1569385210018-127685230669?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1687716432528-5c76e34b83c4?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1653784097013-786a8965ea3b?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1631730486547-77184f324d8f?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1764333746618-6285bf70db23?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80'
  ],
  skincare: [
    'https://images.unsplash.com/photo-1764656424627-1fa7e5e7c2ed?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1770732766528-d0e9fd0df233?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1777450793530-99a0e7b7fc53?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1781343219404-3763ac92c6d3?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1772987714654-2df39af2c658?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1777840347880-747242e0db00?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1770880686215-7c53dbcd26b7?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80'
  ],
  fragrance: [
    'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1714218723982-95803a4b23d1?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1563443604599-82c3870eeb7b?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1763631403216-8d193008481e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1709100198813-b43c16cfee95?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1739190940453-20900e9d18fb?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1617943539287-d6fe110ac7ad?auto=format&fit=crop&w=600&q=80'
  ],
  tools: [
    'https://images.unsplash.com/photo-1553380155-da0ccd2e55e0?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1641264024456-4a408fc8f7c5?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1569385210018-127685230669?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80'
  ],
  grooming: [
    'https://images.unsplash.com/photo-1772987714654-2df39af2c658?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1770880686215-7c53dbcd26b7?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1562731789-8324cbe28333?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80'
  ]
};

const categoryPhotoIndexes = Object.fromEntries(Object.keys(productPhotoPools).map(category => [category, 0]));
const seenCatalogPhotos = new Set();

function normalizeProductCatalog(list) {
  return list.map((product, index) => {
    const stock = Number.isFinite(Number(product.stock))
      ? Math.max(0, Number(product.stock))
      : 8 + ((index * 7) % 43);
    const sourceImage = originalProductImages.get(product.id) || product.image;
    const hasOriginalImage = originalProductImages.has(product.id);
    const isRepeatedImage = seenCatalogPhotos.has(sourceImage);
    seenCatalogPhotos.add(sourceImage);
    const category = String(product.category || '').toLowerCase();
    const poolKey = category === 'fragrance'
      ? 'fragrance'
      : category === 'beauty-tools'
        ? 'tools'
        : category === 'mens-grooming' || category === 'haircare' || category === 'bath-body'
          ? 'grooming'
          : category === 'skincare'
            ? 'skincare'
            : 'makeup';
    const pool = productPhotoPools[poolKey];
    const poolIndex = categoryPhotoIndexes[poolKey]++;
    const image = hasOriginalImage && !isRepeatedImage && product.id !== 'prod-79'
      ? sourceImage
      : pool[poolIndex % pool.length];

    return {
      ...product,
      stock,
      image,
      imageUrls: [image],
      fallbackPhotoUrls: pool.filter(photoUrl => photoUrl !== image),
      imagePath: image,
      imageStatus: 'reference-photo',
      imageIsPlaceholder: false
    };
  });
}

productsData = normalizeProductCatalog(productsData);
