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
  {"id":"prod-43","name":"Citrus Woods Eau de Toilette 100ml","brand":"Engage","category":"fragrance","price":799,"originalPrice":959,"discount":"17% OFF","rating":4.5,"reviewsCount":1971,"tag":"Trending","image":"https://images.unsplash.com/photo-1608248597359-71c19b0d1935?auto=format&fit=crop&w=600&q=80","description":"A carefully selected fragrance essential from Engage, designed for easy everyday beauty and grooming routines."},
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
  {"id":"prod-55","name":"Lavender Hand and Body Wash","brand":"Dove","category":"bath-body","price":649,"originalPrice":779,"discount":"17% OFF","rating":4.8,"reviewsCount":3615,"tag":"Popular","image":"https://images.unsplash.com/photo-1608248597359-71c19b0d1935?auto=format&fit=crop&w=600&q=80","description":"A carefully selected bath-body essential from Dove, designed for easy everyday beauty and grooming routines."},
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
  {"id":"prod-67","name":"Dual-Sided Compact Mirror","brand":"Miniso","category":"beauty-tools","price":299,"originalPrice":399,"discount":"25% OFF","rating":4.4,"reviewsCount":1059,"tag":"Trending","image":"https://images.unsplash.com/photo-1608248597359-71c19b0d1935?auto=format&fit=crop&w=600&q=80","description":"A carefully selected beauty-tools essential from Miniso, designed for easy everyday beauty and grooming routines."},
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
  {"id":"prod-79","name":"Beard Wash and Conditioner","brand":"Beardo","category":"mens-grooming","price":599,"originalPrice":719,"discount":"17% OFF","rating":4.6,"reviewsCount":2703,"tag":"Glow Pick","image":"https://images.unsplash.com/photo-1608248597359-71c19b0d1935?auto=format&fit=crop&w=600&q=80","description":"A carefully selected mens-grooming essential from Beardo, designed for easy everyday beauty and grooming routines."},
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

function normalizeProductCatalog(list) {
  return list.map((product, index) => {
    const stock = Number.isFinite(Number(product.stock))
      ? Math.max(0, Number(product.stock))
      : 8 + ((index * 7) % 43);
    const restoredImage = originalProductImages.get(product.id) || product.image;
    const hasOriginalImage = originalProductImages.has(product.id);

    return {
      ...product,
      stock,
      image: restoredImage,
      imageUrls: [restoredImage],
      imagePath: hasOriginalImage ? restoredImage : product.imagePath,
      imageStatus: hasOriginalImage ? 'reference-photo' : product.imageStatus,
      imageIsPlaceholder: hasOriginalImage ? false : product.imageIsPlaceholder
    };
  });
}

productsData = normalizeProductCatalog(productsData);
