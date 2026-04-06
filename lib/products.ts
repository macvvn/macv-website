export type Product = {
  id: string
  name: string
  category: "softgoods" | "hardgoods"
  subcategory: string
  slug: string
  description: string
  minOrderQty: number
  leadTime: string
  materials: string[]
  tags: string[]
  image?: string
  images?: string[]
}

export const products: Product[] = [
  // ─── SOFTGOODS › APPAREL ───────────────────────────────────────────────────
  {
    id: "sg-app-001",
    name: "T-Shirt",
    category: "softgoods",
    subcategory: "Apparel",
    slug: "t-shirt",
    image: "/tshirt.png",
    images: ["/tshirt.png", "/macv - tshirt image.png"],
    description:
      "Our custom-branded t-shirts are available in a full range of weights, cuts, and sustainable fabric options to suit any brand positioning. Screen print, embroidery, and heat-transfer decoration methods are supported with precise color matching.",
    minOrderQty: 50,
    leadTime: "30-45 days",
    materials: ["100% Cotton", "Cotton/Polyester Blend", "Organic Cotton", "Bamboo Blend"],
    tags: ["apparel", "branded", "unisex", "screen-print", "embroidery"],
  },
  {
    id: "sg-app-002",
    name: "Polo",
    category: "softgoods",
    subcategory: "Apparel",
    slug: "polo",
    image: "/polo.png",
    images: ["/polo.png", "/women-polo-merchandise.png"],
    description:
      "Corporate-grade polo shirts engineered for longevity, featuring reinforced collar construction and colourfast piqué knit fabric. Available in a broad colour palette with custom embroidery on chest, sleeve, or back yoke.",
    minOrderQty: 50,
    leadTime: "30-45 days",
    materials: ["Piqué Cotton", "Cotton/Polyester Piqué", "Performance Polyester"],
    tags: ["apparel", "corporate", "polo", "embroidery", "workwear"],
  },
  {
    id: "sg-app-003",
    name: "Hoodie",
    category: "softgoods",
    subcategory: "Apparel",
    slug: "hoodie",
    image: "/macv-hoodie.png",
    images: ["/macv-hoodie.png", "/hoodie-merchandise.png", "/hoodie-sketch.png"],
    description:
      "Premium fleece-back hoodies built for high-impact brand visibility through oversized graphics or tonal embroidery placements. Double-needle stitching throughout ensures durability across repeated wash cycles.",
    minOrderQty: 50,
    leadTime: "30-45 days",
    materials: ["Cotton Fleece", "Cotton/Polyester Fleece", "French Terry"],
    tags: ["apparel", "fleece", "casual", "screen-print", "embroidery"],
  },
  {
    id: "sg-app-004",
    name: "Outerwear",
    category: "softgoods",
    subcategory: "Apparel",
    slug: "outerwear",
    image: "/macv-overwear.png",
    images: ["/macv-overwear.png", "/macv-jacket.jpg"],
    description:
      "Custom outerwear programs covering bombers, coaches jackets, and technical shells with brand-specific lining, hardware, and woven label packages. Full pattern development and size-set sampling included in standard lead time.",
    minOrderQty: 100,
    leadTime: "45-60 days",
    materials: ["Nylon Shell", "Polyester Twill", "Softshell", "Waxed Canvas"],
    tags: ["apparel", "outerwear", "jacket", "technical", "premium"],
  },
  {
    id: "sg-app-005",
    name: "Dressing Gown",
    category: "softgoods",
    subcategory: "Apparel",
    slug: "dressing-gown",
    image: "/macv-dressing-gown.png",
    description:
      "Luxury-grade custom dressing gowns designed for hospitality, wellness, and gifting programs, with embroidered monograms or woven badges available as standard options. Offered in waffle, terry, and velour constructions to match brand tier.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Terry Cotton", "Waffle Cotton", "Velour", "Microfibre"],
    tags: ["apparel", "hospitality", "luxury", "gifting", "embroidery"],
  },
  {
    id: "sg-app-006",
    name: "Knitting Sweater",
    category: "softgoods",
    subcategory: "Apparel",
    slug: "knitting-sweater",
    image: "/macv-knitting-sweater .png",
    description:
      "Fully fashioned knitwear produced on modern flat-bed machines, accommodating intarsia, jacquard, and cable patterns with integrated brand graphics. Custom gauge, yarn weight, and fibre composition options available for every price-point.",
    minOrderQty: 100,
    leadTime: "45-60 days",
    materials: ["Merino Wool", "Lambswool", "Cotton Knit", "Acrylic/Wool Blend"],
    tags: ["apparel", "knitwear", "seasonal", "jacquard", "premium"],
  },

  // ─── SOFTGOODS › BACKPACK ─────────────────────────────────────────────────
  {
    id: "sg-bp-001",
    name: "School Backpack",
    category: "softgoods",
    subcategory: "Backpack",
    slug: "school-backpack",
    image: "/macv-school-backpack.png",
    description:
      "Durable school backpacks constructed with reinforced base panels and ergonomic shoulder straps, ideal for student brand activations and back-to-school corporate gifting. Screen-printed or embroidered branding is placed on the main compartment panel.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["600D Polyester", "Ripstop Nylon", "Canvas"],
    tags: ["backpack", "student", "gifting", "branding", "ergonomic"],
  },
  {
    id: "sg-bp-002",
    name: "Member Backpack",
    category: "softgoods",
    subcategory: "Backpack",
    slug: "member-backpack",
    image: "/macv-member-backpack.png",
    description:
      "Premium slim-profile member backpacks featuring dedicated laptop sleeves, organiser pockets, and full-perimeter zipper access for a refined professional aesthetic. Available with debossed leather patch or woven badge branding.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Ballistic Nylon", "RPET Fabric", "Waxed Canvas"],
    tags: ["backpack", "professional", "laptop", "premium", "woven-badge"],
  },
  {
    id: "sg-bp-003",
    name: "Foldable Backpack",
    category: "softgoods",
    subcategory: "Backpack",
    slug: "foldable-backpack",
    image: "/macv-foldable-backpack.png",
    description:
      "Lightweight packable backpacks that fold into an integrated pouch, making them a practical and high-visibility giveaway item for events and retail activations. Full-panel sublimation printing enables photographic-quality brand artwork.",
    minOrderQty: 200,
    leadTime: "30-45 days",
    materials: ["190T Nylon", "210D Polyester", "Recycled rPET"],
    tags: ["backpack", "packable", "lightweight", "event", "sublimation"],
  },

  // ─── SOFTGOODS › BAG ──────────────────────────────────────────────────────
  {
    id: "sg-bag-001",
    name: "Tote Bag",
    category: "softgoods",
    subcategory: "Bag",
    slug: "tote-bag",
    image: "/macv-totebags.png",
    images: ["/macv-totebags.png", "/macv-tote-bag.png"],
    description:
      "Classic open-top tote bags produced in natural canvas, recycled cotton, or non-woven polypropylene with bold one- or two-colour screen-print branding. A versatile and sustainability-forward merchandise staple for retail, events, and gifting.",
    minOrderQty: 200,
    leadTime: "30-45 days",
    materials: ["Natural Canvas", "Recycled Cotton", "Non-Woven PP", "Jute"],
    tags: ["bag", "tote", "eco", "retail", "event"],
  },
  {
    id: "sg-bag-002",
    name: "Sports Bag",
    category: "softgoods",
    subcategory: "Bag",
    slug: "sports-bag",
    image: "/macv-sports-bag.png",
    description:
      "High-capacity sports duffel bags with ventilated shoe compartments, water-bottle pockets, and reinforced grab handles suitable for athletic brand programs. Branding is applied via screen print, heat transfer, or embroidery depending on material selection.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["600D Polyester", "Ripstop Nylon", "PVC-Coated Fabric"],
    tags: ["bag", "sports", "duffel", "athletic", "gym"],
  },
  {
    id: "sg-bag-003",
    name: "Toiletry Bag",
    category: "softgoods",
    subcategory: "Bag",
    slug: "toiletry-bag",
    image: "/toiletry-bag macv-toiletry-bag.png",
    description:
      "Lined toiletry pouches with water-resistant interiors and sturdy zip closures, designed for hospitality, travel retail, and wellness brand programs. Interior print, external embroidery, or debossed leather patch branding options available.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Waxed Canvas", "Nylon", "Vegan Leather", "Ripstop"],
    tags: ["bag", "toiletry", "travel", "hospitality", "wellness"],
  },
  {
    id: "sg-bag-004",
    name: "Cross Body Bag",
    category: "softgoods",
    subcategory: "Bag",
    slug: "cross-body-bag",
    image: "/crossbody-bag.jpeg",
    images: ["/crossbody-bag.jpeg", "/macv-crossbodybag.png"],
    description:
      "Compact cross-body bags with adjustable straps and multiple zip pockets, ideal for lifestyle brand merchandise programs targeting urban and travel audiences. Available in a full range of colourways with woven label or embroidered logo application.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Canvas", "Nylon", "Vegan Leather", "Recycled Fabric"],
    tags: ["bag", "crossbody", "lifestyle", "urban", "travel"],
  },
  {
    id: "sg-bag-005",
    name: "Shoulder Bag",
    category: "softgoods",
    subcategory: "Bag",
    slug: "shoulder-bag",
    image: "/shoulder-bag-merchandise.png",
    images: ["/shoulder-bag-merchandise.png", "/macv-shoulder-bags.png"],
    description:
      "Structured shoulder bags with magnetic snap closures and interior organisers, positioned for premium brand gifting and fashion-forward merchandise collections. Debossed or laser-engraved hardware and custom lining prints elevate the unboxing experience.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Canvas", "Vegan Leather", "Recycled PET", "Cotton Twill"],
    tags: ["bag", "shoulder", "premium", "gifting", "fashion"],
  },
  {
    id: "sg-bag-006",
    name: "Cooler Bag",
    category: "softgoods",
    subcategory: "Bag",
    slug: "cooler-bag",
    image: "/Cooler_bag-removebg-preview.png",
    images: ["/Cooler_bag-removebg-preview.png"],
    description:
      "Insulated cooler bags with food-grade PEVA lining and leak-proof sealed zippers, perfect for food & beverage brand activations and summer promotional campaigns. External branding panels accommodate large-format screen print or heat-transfer artwork.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["600D Polyester", "PEVA Lining", "Non-Woven PP"],
    tags: ["bag", "cooler", "insulated", "food-beverage", "outdoor"],
  },
  {
    id: "sg-bag-007",
    name: "Wine Bag",
    category: "softgoods",
    subcategory: "Bag",
    slug: "wine-bag",
    image: "/wine-bag.jpg",
    images: ["/wine-bag.jpg", "/macv-wine-bag.jpg"],
    description:
      "Single and double-bottle wine carriers with padded dividers and reinforced handles, crafted for premium gifting, hospitality, and corporate entertainment programs. Foil stamp or screen-print branding on jute, canvas, or non-woven materials.",
    minOrderQty: 200,
    leadTime: "30-45 days",
    materials: ["Jute", "Natural Canvas", "Non-Woven PP", "Cotton"],
    tags: ["bag", "wine", "gifting", "hospitality", "corporate"],
  },

  // ─── SOFTGOODS › HEADWEAR ─────────────────────────────────────────────────
  {
    id: "sg-hw-001",
    name: "Cap",
    category: "softgoods",
    subcategory: "Headwear",
    slug: "cap",
    image: "/cap-merchanise.jpg",
    images: ["/cap-merchanise.jpg", "/macv-cap.jpg", "/macv-vietnam-cap.jpg"],
    description:
      "Structured and unstructured 5- and 6-panel caps produced in a full range of colourways with front-panel embroidery, woven patch, or 3D puff decoration options. Custom woven sweatbands, snap-back or flex-fit closures, and under-brim prints available.",
    minOrderQty: 50,
    leadTime: "30-45 days",
    materials: ["Cotton Twill", "Canvas", "Wool Blend", "Performance Polyester"],
    tags: ["headwear", "cap", "embroidery", "3d-puff", "branded"],
  },
  {
    id: "sg-hw-002",
    name: "Bucket Hat",
    category: "softgoods",
    subcategory: "Headwear",
    slug: "bucket-hat",
    image: "/bucket-hat.png",
    images: ["/bucket-hat.png", "/macv-bucket-hat.jpg"],
    description:
      "Reversible and single-fabric bucket hats suitable for outdoor brand activations, streetwear collections, and summer promotional programs. All-over sublimation, embroidery, or screen print on brim and crown panels.",
    minOrderQty: 50,
    leadTime: "30-45 days",
    materials: ["Cotton Canvas", "Nylon", "Recycled Fabric", "Denim"],
    tags: ["headwear", "bucket-hat", "summer", "outdoor", "sublimation"],
  },

  // ─── SOFTGOODS › BEANIE ───────────────────────────────────────────────────
  {
    id: "sg-bn-001",
    name: "Beanie with Pompom",
    category: "softgoods",
    subcategory: "Beanie",
    slug: "beanie-with-pompom",
    image: "/macv-vietnam-beanie.png",
    images: ["/macv-vietnam-beanie.png", "/beanie-macv-merchandising.png"],
    description:
      "Knitted cuffed beanies with removable or fixed faux-fur or yarn pompoms, designed for seasonal gifting programs and outdoor lifestyle brand merchandise. Jacquard brand intarsia and custom woven labels are standard branding methods.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Acrylic Knit", "Merino Wool", "Cotton Knit", "Fleece Lining"],
    tags: ["beanie", "winter", "pompom", "seasonal", "gifting"],
  },
  {
    id: "sg-bn-002",
    name: "Skull Beanie",
    category: "softgoods",
    subcategory: "Beanie",
    slug: "skull-beanie",
    image: "/skull-beanie.png",
    images: ["/skull-beanie.png", "/macv-skull-beanie.jpg"],
    description:
      "Slim-fit skull beanies in fine-gauge knit construction, offering a sleek and modern silhouette for streetwear and lifestyle brand programs. Woven label, embroidery patch, or custom knit jacquard branding placement options available.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Fine-Gauge Acrylic", "Merino Wool", "Cotton/Acrylic Blend"],
    tags: ["beanie", "skull", "streetwear", "lifestyle", "winter"],
  },

  // ─── SOFTGOODS › SCARF ────────────────────────────────────────────────────
  {
    id: "sg-sc-001",
    name: "Winter Scarf",
    category: "softgoods",
    subcategory: "Scarf",
    slug: "winter-scarf",
    image: "/merchandising-winter-scarf.jpg",
    images: ["/merchandising-winter-scarf.jpg", "/macv-winter-scarf.jpg"],
    description:
      "Woven and knitted winter scarves in a wide range of fibres, from standard acrylic to luxury merino and cashmere blends, suited to premium gifting and retail programs. Custom fringe lengths, woven borders, and all-over jacquard patterns with brand graphics.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Acrylic Knit", "Merino Wool", "Cashmere Blend", "Lambswool"],
    tags: ["scarf", "winter", "knitwear", "gifting", "luxury"],
  },
  {
    id: "sg-sc-002",
    name: "Summer Scarf",
    category: "softgoods",
    subcategory: "Scarf",
    slug: "summer-scarf",
    image: "/summer-scarf.webp",
    images: ["/summer-scarf.webp", "/macv-sumer-scarf.jpg"],
    description:
      "Lightweight woven and printed scarves in cotton, silk, and modal fabrics, ideal for fashion brands, hospitality programs, and seasonal gifting collections. Digital print or screen print with custom edge-roll finishing available.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Cotton Voile", "Modal", "Silk", "Bamboo Viscose"],
    tags: ["scarf", "summer", "lightweight", "fashion", "digital-print"],
  },

  // ─── SOFTGOODS › TOWELS ───────────────────────────────────────────────────
  {
    id: "sg-tw-001",
    name: "Sports Towel",
    category: "softgoods",
    subcategory: "Towels",
    slug: "sports-towel",
    image: "/sport-towel.jpg",
    images: ["/sport-towel.jpg", "/sport-tower-merchandise.jpg"],
    description:
      "Quick-dry microfibre sports towels with mesh carry pouches, engineered for gym, sports, and wellness brand merchandise programs. Sublimation, screen print, or woven border branding with anti-bacterial treatment options available.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Microfibre", "Quick-Dry Polyester"],
    tags: ["towel", "sports", "gym", "microfibre", "quick-dry"],
  },
  {
    id: "sg-tw-002",
    name: "Cotton Towel",
    category: "softgoods",
    subcategory: "Towels",
    slug: "cotton-towel",
    image: "/macv-cotton-towel.jpg",
    images: ["/macv-cotton-towel.jpg", "/macv-cotton-towel.webp"],
    description:
      "Ring-spun and combed cotton terry towels in bath, hand, and face sizes, produced for hospitality, spa, and premium gifting brand programs. Embroidered logos or jacquard woven borders deliver a refined, permanent branding solution.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["100% Cotton Terry", "Organic Cotton", "Egyptian Cotton"],
    tags: ["towel", "cotton", "hospitality", "spa", "luxury"],
  },

  // ─── SOFTGOODS › RAIN COAT ────────────────────────────────────────────────
  {
    id: "sg-rc-001",
    name: "Rain Coat",
    category: "softgoods",
    subcategory: "Rain Coat",
    slug: "rain-coat",
    image: "/rain-coat.jpg",
    images: ["/rain-coat.jpg", "/rain-coat-macv.jpg"],
    description:
      "Waterproof and wind-resistant rain coats with taped seams, packable hoods, and DWR-treated shell fabrics suitable for outdoor events and technical lifestyle brand programs. Custom colourways, lining prints, and full branding packages available.",
    minOrderQty: 100,
    leadTime: "45-60 days",
    materials: ["Nylon with DWR", "Polyester Shell", "Recycled rPET"],
    tags: ["outerwear", "rain-coat", "waterproof", "outdoor", "technical"],
  },

  // ─── SOFTGOODS › UMBRELLA ─────────────────────────────────────────────────
  {
    id: "sg-um-001",
    name: "Umbrella",
    category: "softgoods",
    subcategory: "Umbrella",
    slug: "umbrella",
    image: "/macv-umbrella.jpg",
    images: ["/macv-umbrella.jpg", "/umbrella-merchandise.webp"],
    description:
      "Auto-open compact and full-size golf umbrellas with fibreglass frames, windproof canopy construction, and full-panel digital print or screen print branding. Available with wooden, rubberised, or branded handle options.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Pongee Polyester", "190T Nylon", "Fibreglass Frame"],
    tags: ["umbrella", "corporate", "event", "print", "windproof"],
  },

  // ─── SOFTGOODS › PLUSH TOY ────────────────────────────────────────────────
  {
    id: "sg-pt-001",
    name: "Plush Toy",
    category: "softgoods",
    subcategory: "Plush Toy",
    slug: "plush-toy",
    image: "/plush-toy-macv.avif",
    images: ["/plush-toy-macv.avif", "/plush-toy.avif"],
    description:
      "Custom-designed plush toys and mascots produced to brand specifications, meeting EN71 and ASTM F963 toy safety standards for US and EU markets. Embroidered details, woven labels, and swing tag branding packages included as standard.",
    minOrderQty: 200,
    leadTime: "45-60 days",
    materials: ["PP Cotton Fill", "Short-Pile Plush", "Safety Eyes/Nose Hardware"],
    tags: ["plush", "toy", "mascot", "gifting", "EN71", "ASTM"],
  },

  // ─── SOFTGOODS › PILLOW CASE ──────────────────────────────────────────────
  {
    id: "sg-pc-001",
    name: "Pillow Case",
    category: "softgoods",
    subcategory: "Pillow Case",
    slug: "pillow-case",
    image: "/pillow-case.jpg",
    images: ["/pillow-case.jpg", "/pillow-case-macv.webp"],
    description:
      "Custom-printed pillow cases in percale and sateen cotton weaves, ideal for hospitality, home-lifestyle brand collections, and luxury gifting programs. Digital direct-to-fabric printing enables photographic-quality artwork reproduction.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["200TC Cotton Percale", "300TC Cotton Sateen", "Linen Blend"],
    tags: ["pillow", "home", "hospitality", "digital-print", "lifestyle"],
  },

  // ─── SOFTGOODS › SOCKS ────────────────────────────────────────────────────
  {
    id: "sg-sk-001",
    name: "Socks",
    category: "softgoods",
    subcategory: "Socks",
    slug: "socks",
    image: "/socks-macv.webp",
    images: ["/socks-macv.webp", "/socks-merchandise.webp"],
    description:
      "Custom knitted crew, ankle, and no-show socks with fully integrated jacquard brand graphics produced on modern computerised knitting machines. Available in combed cotton, merino, and recycled yarn blends with custom packaging options.",
    minOrderQty: 200,
    leadTime: "30-45 days",
    materials: ["Combed Cotton", "Merino Wool", "Recycled Cotton", "Bamboo Blend"],
    tags: ["socks", "jacquard", "lifestyle", "branded", "gifting"],
  },

  // ─── SOFTGOODS › PATCHES ──────────────────────────────────────────────────
  {
    id: "sg-wp-001",
    name: "Woven Patch",
    category: "softgoods",
    subcategory: "Woven Patch",
    slug: "woven-patch",
    image: "/Woven_patch-removebg-preview.png",
    images: ["/Woven_patch-removebg-preview.png"],
    description:
      "High-definition woven patches produced on shuttle looms, replicating fine-line brand artwork with exceptional colour fidelity and tactile texture. Merrow border, laser-cut, and iron-on backing options available for apparel and accessories application.",
    minOrderQty: 200,
    leadTime: "30-45 days",
    materials: ["Polyester Yarn", "Cotton Yarn", "Metallic Thread"],
    tags: ["patch", "woven", "branding", "apparel", "accessories"],
  },
  {
    id: "sg-ep-001",
    name: "Embroidery Patch",
    category: "softgoods",
    subcategory: "Embroidery Patch",
    slug: "embroidery-patch",
    image: "/embroidery-patch.jpg",
    images: ["/embroidery-patch.jpg", "/embroidery-patch-macv.jpg"],
    description:
      "Precision-digitised embroidery patches crafted on modern multi-head embroidery machines with up to 15 thread colours and 3D raised puff fill options. Sew-on, iron-on, and Velcro backing types available for flexible application across product categories.",
    minOrderQty: 200,
    leadTime: "30-45 days",
    materials: ["Embroidery Thread", "Twill Backing", "Iron-On Adhesive"],
    tags: ["patch", "embroidery", "branding", "3d-puff", "apparel"],
  },

  // ─── SOFTGOODS › PET PRODUCT ──────────────────────────────────────────────
  {
    id: "sg-pp-001",
    name: "Dog Walking Street Bag",
    category: "softgoods",
    subcategory: "Pet Product",
    slug: "dog-walking-street-bag",
    image: "/Dog_Street_s_Bag-removebg-preview.png",
    images: ["/Dog_Street_s_Bag-removebg-preview.png"],
    description:
      "Functional multi-pocket dog walking bags with integrated waste bag dispenser, treat pouches, and cross-body carry options for pet lifestyle brand programs. Screen print or embroidery branding on outer panel with durable, easy-clean fabric construction.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["600D Polyester", "Waxed Canvas", "Recycled Nylon"],
    tags: ["pet", "dog", "bag", "lifestyle", "functional"],
  },
  {
    id: "sg-pp-002",
    name: "Pet Bandana",
    category: "softgoods",
    subcategory: "Pet Product",
    slug: "pet-bandana",
    image: "/pet-bandana.jpg",
    images: ["/pet-bandana.jpg", "/pet-bandana-merchandise.jpg"],
    description:
      "Soft cotton and bamboo blend pet bandanas available in slide-on collar and tie styles, produced for pet lifestyle brands, subscription boxes, and promotional giveaways. Screen print or digital print branding with custom packaging available.",
    minOrderQty: 200,
    leadTime: "30-45 days",
    materials: ["Cotton Muslin", "Bamboo Cotton", "Organic Cotton"],
    tags: ["pet", "bandana", "dog", "gifting", "lifestyle"],
  },

  // ─── SOFTGOODS › SUBLIMATION ──────────────────────────────────────────────
  {
    id: "sg-sub-001",
    name: "Sublimation Products",
    category: "softgoods",
    subcategory: "Sublimation",
    slug: "sublimation-products",
    image: "/Sublimation Reversible T-shirt.png",
    images: [
      "/Sublimation Reversible T-shirt.png",
      "/Sublimation Polo.png",
      "/Sublimation T-shirt.jpg",
      "/Sublimation Singlet.png",
      "/Sublimation Cape-flag.png",
    ],
    description:
      "Full-colour all-over sublimation printing on a wide range of garments and accessories including t-shirts, polos, singlets, reversible tees, and cape flags. Sublimation delivers vibrant, dye-infused colour with no hand feel — ideal for sports, events, and lifestyle brand programs requiring photographic or gradient artwork.",
    minOrderQty: 50,
    leadTime: "30-45 days",
    materials: ["100% Polyester", "Polyester Blend", "Performance Fabric"],
    tags: ["sublimation", "all-over-print", "sports", "apparel", "event"],
  },

  // ─── HARDGOODS › WOODEN DÉCOR ────────────────────────────────────────────
  {
    id: "hg-wd-001",
    name: "Basic Wooden Décor Product",
    category: "hardgoods",
    subcategory: "Wooden Décor",
    slug: "basic-wooden-decor-product",
    image: "/wood-decor-merchandise.jpg",
    images: ["/wood-decor-merchandise.jpg", "/wood-decor.jpg"],
    description:
      "Handcrafted wooden décor items including keyrings, coasters, photo frames, and desk organisers with laser engraving or screen print brand decoration. Produced from sustainably sourced pine, MDF, and plywood with natural oil or lacquer finishes.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Pine Wood", "MDF", "Plywood", "Natural Oil Finish"],
    tags: ["wood", "decor", "laser-engraving", "gifting", "desk"],
  },

  // ─── HARDGOODS › BAMBOO ───────────────────────────────────────────────────
  {
    id: "hg-bw-001",
    name: "Bamboo Wooden Product",
    category: "hardgoods",
    subcategory: "Bamboo",
    slug: "bamboo-wooden-product",
    image: "/bamboo-wooden-merchandise.jpg",
    images: ["/bamboo-wooden-merchandise.jpg", "/bamboo-wooden.jpg"],
    description:
      "Eco-credential bamboo merchandise including cutting boards, travel cutlery sets, notebooks with bamboo covers, and desk accessories with precision laser-engraved branding. Bamboo is certified sustainable and appeals to environmentally-positioned brand programs.",
    minOrderQty: 100,
    leadTime: "30-45 days",
    materials: ["Moso Bamboo", "Bamboo Fibre Composite"],
    tags: ["bamboo", "eco", "sustainable", "laser-engraving", "gifting"],
  },

  // ─── HARDGOODS › PAPER › PACKAGING ───────────────────────────────────────
  {
    id: "hg-pp-001",
    name: "Packaging",
    category: "hardgoods",
    subcategory: "Paper",
    slug: "packaging",
    image: "/packaging-macv.webp",
    images: ["/packaging-macv.webp", "/packaging-merchandise.jpg"],
    description:
      "Custom brand packaging solutions including rigid gift boxes, folding cartons, mailer boxes, and tissue paper with full CMYK or Pantone-matched offset print. Structural design, dieline development, and sampling are included in the production workflow.",
    minOrderQty: 200,
    leadTime: "30-45 days",
    materials: ["Kraft Board", "Coated Artboard", "Recycled Greyboard", "Corrugated Board"],
    tags: ["packaging", "box", "gifting", "offset-print", "structural"],
  },

  // ─── HARDGOODS › PAPER › HANGTAG ─────────────────────────────────────────
  {
    id: "hg-ht-001",
    name: "Hangtag",
    category: "hardgoods",
    subcategory: "Paper",
    slug: "hangtag",
    image: "/macv-handtag.webp",
    images: ["/macv-handtag.webp", "/hang-tag.jpg"],
    description:
      "Premium hangtags produced on 350–400gsm board stocks with offset, digital, or letterpress print and a wide range of finishing options including foil stamp, emboss, and spot UV. Custom die-cutting, eyelet fitting, and cord or ribbon attachment available.",
    minOrderQty: 500,
    leadTime: "30-45 days",
    materials: ["350gsm Artboard", "Kraft Board", "Recycled Board", "Uncoated Board"],
    tags: ["hangtag", "paper", "branding", "foil", "emboss"],
  },

  // ─── HARDGOODS › PAPER › PRICE TAG ───────────────────────────────────────
  {
    id: "hg-prt-001",
    name: "Price Tag",
    category: "hardgoods",
    subcategory: "Paper",
    slug: "price-tag",
    image: "/price-tag.jpg",
    images: ["/price-tag.jpg", "/macv-price-tag.jpg"],
    description:
      "Custom-printed price tags in a range of board weights and sizes, with barcode, variable data, and sequential numbering capabilities for retail and wholesale merchandise programs. Adhesive, string, and heat-seal attachment options supported.",
    minOrderQty: 500,
    leadTime: "30-45 days",
    materials: ["Coated Board", "Uncoated Board", "Thermal Paper"],
    tags: ["price-tag", "retail", "paper", "variable-data", "barcode"],
  },

  // ─── HARDGOODS › PAPER › FLYER ────────────────────────────────────────────
  {
    id: "hg-fl-001",
    name: "Flyer",
    category: "hardgoods",
    subcategory: "Paper",
    slug: "flyer",
    image: "/flyer-printing.jpg",
    images: ["/flyer-printing.jpg", "/flyer-merchandising.jpg"],
    description:
      "High-impact promotional flyers produced via offset or digital print on a range of coated and uncoated stocks from 100gsm to 350gsm, with options for single- or double-sided print. Matt, gloss, and soft-touch laminate finishing options available.",
    minOrderQty: 500,
    leadTime: "30-45 days",
    materials: ["Gloss Coated Paper", "Uncoated Paper", "Silk Paper"],
    tags: ["flyer", "print", "marketing", "offset", "event"],
  },

  // ─── HARDGOODS › PEN ─────────────────────────────────────────────────────
  {
    id: "hg-pn-001",
    name: "Pen",
    category: "hardgoods",
    subcategory: "Pen",
    slug: "pen",
    image: "/pen-merchandise.avif",
    images: ["/pen-merchandise.avif", "/pen-macv.jpg"],
    description:
      "Custom branded ballpoint, rollerball, and gel pens available in metal and eco-friendly bamboo or recycled plastic barrel constructions for corporate gifting and desk merchandise programs. Laser engraving, screen print, and barrel wrap decoration supported.",
    minOrderQty: 200,
    leadTime: "30-45 days",
    materials: ["Aluminium Barrel", "Bamboo Barrel", "Recycled Plastic", "Brass"],
    tags: ["pen", "stationery", "corporate", "gifting", "laser-engraving"],
  },
]

// ─── EXPORTED UTILITIES ─────────────────────────────────────────────────────

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getProductsBySubcategory(subcategory: string): Product[] {
  return products.filter((p) => p.subcategory === subcategory)
}

export const softgoodsSubcategories: string[] = [
  ...new Set(products.filter((p) => p.category === "softgoods").map((p) => p.subcategory)),
]

export const hardgoodsSubcategories: string[] = [
  ...new Set(products.filter((p) => p.category === "hardgoods").map((p) => p.subcategory)),
]
