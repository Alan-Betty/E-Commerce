const products = [
  {
    id: 1, name: "Premium Cotton Crew Neck T-Shirt", price: 899, originalPrice: 1299,
    category: "Western",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80"
    ],
    rating: 4.7, reviews: 542, badge: "Best Seller",
    description: "Ultra-soft 100% combed cotton t-shirt with perfect fit. Pre-shrunk fabric, reinforced seams, and a classic crew neckline. Essential wardrobe staple.",
    colors: ["Black", "White", "Navy Blue", "Olive Green", "Burgundy", "Charcoal Grey"], 
    colorImages: {
      "Black": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "White": "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
      "Navy Blue": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "Olive Green": "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
      "Burgundy": "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80",
      "Charcoal Grey": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 2, name: "V-Neck Slim Fit T-Shirt", price: 799, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80"
    ],
    rating: 4.6, reviews: 387, badge: null,
    description: "Sleek V-neck t-shirt in breathable cotton blend. Slim fit cut for a modern silhouette. Perfect for layering or wearing solo.",
    colors: ["White", "Light Grey", "Navy", "Forest Green", "Wine Red"],
    colorImages: {
      "White": "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
      "Light Grey": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80",
      "Navy": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "Forest Green": "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
      "Wine Red": "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 3, name: "Graphic Print T-Shirt - Street Style", price: 1099, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80"
    ],
    rating: 4.5, reviews: 298, badge: "New",
    description: "Bold graphic print t-shirt with contemporary urban design. Premium quality print that won't fade or crack. Statement piece for casual wear.",
    colors: ["Black Print", "White Print", "Grey Print", "Navy Print"],
    colorImages: {
      "Black Print": "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
      "White Print": "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
      "Grey Print": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80",
      "Navy Print": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 4, name: "Polo T-Shirt - Classic Fit", price: 1499, originalPrice: 1999,
    category: "Western",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80",
      "https://images.unsplash.com/photo-1627225925683-d168c05a1db0?w=600&q=80"
    ],
    rating: 4.8, reviews: 425, badge: "Sale",
    description: "Timeless polo t-shirt in pique cotton fabric. Two-button placket, ribbed collar and cuffs. Smart-casual essential for work and weekends.",
    colors: ["Navy Blue", "White", "Black", "Sage Green", "Dusty Pink", "Sky Blue"],
    colorImages: {
      "Navy Blue": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "White": "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
      "Black": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "Sage Green": "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
      "Dusty Pink": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80",
      "Sky Blue": "https://images.unsplash.com/photo-1627225925683-d168c05a1db0?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 5, name: "Henley Long Sleeve T-Shirt", price: 1299, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80"
    ],
    rating: 4.7, reviews: 312, badge: null,
    description: "Classic henley with three-button placket and long sleeves. Soft cotton-modal blend for comfort. Perfect transition piece for all seasons.",
    colors: ["Heather Grey", "Navy", "Black", "Olive", "Burgundy"],
    colorImages: {
      "Heather Grey": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
      "Navy": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "Black": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "Olive": "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
      "Burgundy": "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 6, name: "Striped Crew Neck T-Shirt", price: 999, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1627225925683-d168c05a1db0?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1627225925683-d168c05a1db0?w=600&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80",
      "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80"
    ],
    rating: 4.5, reviews: 267, badge: "New",
    description: "Nautical-inspired striped t-shirt in soft jersey cotton. Horizontal stripes add visual interest. Pairs perfectly with jeans or chinos.",
    colors: ["Navy/White Stripe", "Black/Grey Stripe", "Red/White Stripe", "Green/White Stripe"],
    colorImages: {
      "Navy/White Stripe": "https://images.unsplash.com/photo-1627225925683-d168c05a1db0?w=600&q=80",
      "Black/Grey Stripe": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "Red/White Stripe": "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80",
      "Green/White Stripe": "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 7, name: "Pocket T-Shirt - Casual Fit", price: 899, originalPrice: 1199,
    category: "Western",
    image: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80"
    ],
    rating: 4.6, reviews: 398, badge: "Sale",
    description: "Relaxed fit t-shirt with chest pocket detail. Heavyweight cotton construction. Classic American style for everyday wear.",
    colors: ["White", "Black", "Grey", "Khaki", "Navy", "Rust Orange"],
    colorImages: {
      "White": "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600&q=80",
      "Black": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "Grey": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80",
      "Khaki": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
      "Navy": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "Rust Orange": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 8, name: "Raglan Sleeve Baseball T-Shirt", price: 1099, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80",
      "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80"
    ],
    rating: 4.5, reviews: 223, badge: null,
    description: "Sporty raglan sleeve t-shirt with contrast color sleeves. Athletic fit in soft cotton blend. Retro baseball style meets modern comfort.",
    colors: ["White/Black", "White/Navy", "Grey/Burgundy", "White/Forest Green"],
    colorImages: {
      "White/Black": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80",
      "White/Navy": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "Grey/Burgundy": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80",
      "White/Forest Green": "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 9, name: "Oxford Cotton Formal Shirt", price: 2299, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
      "https://images.unsplash.com/photo-1627225925683-d168c05a1db0?w=600&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80",
      "https://images.unsplash.com/photo-1603252109360-909baaf261c7?w=600&q=80",
      "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80"
    ],
    rating: 4.8, reviews: 456, badge: "Best Seller",
    description: "Premium Oxford cotton shirt with button-down collar. Wrinkle-resistant finish, mother-of-pearl buttons. Perfect for office or formal occasions.",
    colors: ["White", "Light Blue", "Pink", "Lavender", "Mint Green"],
    colorImages: {
      "White": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
      "Light Blue": "https://images.unsplash.com/photo-1627225925683-d168c05a1db0?w=600&q=80",
      "Pink": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80",
      "Lavender": "https://images.unsplash.com/photo-1603252109360-909baaf261c7?w=600&q=80",
      "Mint Green": "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 10, name: "Linen Casual Shirt", price: 1999, originalPrice: 2799,
    category: "Western",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
      "https://images.unsplash.com/photo-1627225925683-d168c05a1db0?w=600&q=80",
      "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80"
    ],
    rating: 4.7, reviews: 334, badge: "Sale",
    description: "Breathable pure linen shirt for hot weather. Relaxed fit with natural texture. Perfect for beach vacations or summer casual wear.",
    colors: ["White", "Beige", "Sky Blue", "Sage Green", "Coral"],
    colorImages: {
      "White": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
      "Beige": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
      "Sky Blue": "https://images.unsplash.com/photo-1627225925683-d168c05a1db0?w=600&q=80",
      "Sage Green": "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
      "Coral": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 11, name: "Denim Chambray Shirt", price: 1799, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1598032895397-b9c259f93122?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1598032895397-b9c259f93122?w=600&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80"
    ],
    rating: 4.6, reviews: 289, badge: null,
    description: "Classic chambray denim shirt with Western-style yoke and snap buttons. Soft-washed for comfort. Versatile piece for any casual outfit.",
    colors: ["Light Denim", "Dark Denim", "Black Denim", "Grey Denim"],
    colorImages: {
      "Light Denim": "https://images.unsplash.com/photo-1598032895397-b9c259f93122?w=600&q=80",
      "Dark Denim": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "Black Denim": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "Grey Denim": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 12, name: "Flannel Check Shirt", price: 1699, originalPrice: 2299,
    category: "Western",
    image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80"
    ],
    rating: 4.7, reviews: 412, badge: "Sale",
    description: "Cozy brushed cotton flannel shirt with classic check pattern. Warm and comfortable for cooler weather. Ideal for layering or wearing solo.",
    colors: ["Red Check", "Blue Check", "Black Check", "Green Check", "Grey Check"],
    colorImages: {
      "Red Check": "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80",
      "Blue Check": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "Black Check": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "Green Check": "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
      "Grey Check": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 13, name: "Slim Fit Dress Shirt", price: 2499, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1603252109360-909baaf261c7?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1603252109360-909baaf261c7?w=600&q=80",
      "https://images.unsplash.com/photo-1627225925683-d168c05a1db0?w=600&q=80",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80"
    ],
    rating: 4.8, reviews: 378, badge: "Best Seller",
    description: "Tailored slim fit dress shirt in premium non-iron fabric. Cutaway collar, French cuffs. Executive style for important meetings and events.",
    colors: ["White", "Light Blue", "Charcoal Grey", "Navy Blue", "Pink"],
    colorImages: {
      "White": "https://images.unsplash.com/photo-1603252109360-909baaf261c7?w=600&q=80",
      "Light Blue": "https://images.unsplash.com/photo-1627225925683-d168c05a1db0?w=600&q=80",
      "Charcoal Grey": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80",
      "Navy Blue": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "Pink": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80"
    },
    inStock: true,
  },
  {
    id: 14, name: "Hawaiian Print Shirt", price: 1599, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=600&q=80"],
    rating: 4.4, reviews: 198, badge: "New",
    description: "Vibrant Hawaiian print shirt with tropical motifs. Relaxed fit, camp collar. Perfect vacation shirt for resort wear and beach parties.",
    colors: ["Blue Floral", "Black Floral", "Pink Floral", "Green Palm"], inStock: true,
  },
  {
    id: 15, name: "Band Collar Kurta Shirt", price: 1899, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=600&q=80"],
    rating: 4.6, reviews: 267, badge: null,
    description: "Modern kurta-style shirt with Mandarin collar and hidden placket. Indo-western fusion design. Great for festive casual occasions.",
    colors: ["White", "Cream", "Light Blue", "Peach", "Mint"], inStock: true,
  },
  {
    id: 16, name: "Muscle Fit T-Shirt", price: 999, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80"],
    rating: 4.5, reviews: 342, badge: "New",
    description: "Athletic muscle fit t-shirt with tapered cut to highlight physique. Stretchy cotton-elastane blend. Perfect for gym or casual athletic wear.",
    colors: ["Black", "White", "Navy", "Grey", "Army Green"], inStock: true,
  },
  {
    id: 17, name: "Oversized Graphic T-Shirt", price: 1199, originalPrice: 1599,
    category: "Western",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80"],
    rating: 4.6, reviews: 289, badge: "Sale",
    description: "Trendy oversized fit graphic t-shirt with contemporary art print. Drop shoulder design. Street-style essential for the fashion-forward.",
    colors: ["Black", "Sand", "Ash Grey", "Slate Blue"], inStock: true,
  },
  {
    id: 18, name: "Long Sleeve Thermal T-Shirt", price: 1399, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80"],
    rating: 4.7, reviews: 256, badge: null,
    description: "Warm thermal t-shirt with waffle knit texture. Excellent insulation, soft brushed interior. Essential winter base layer or standalone piece.",
    colors: ["Black", "Charcoal", "Navy", "Olive"], inStock: true,
  },
  {
    id: 19, name: "Anarkali Suit Set - Festive Edition", price: 5499, originalPrice: 7200,
    category: "Ethnic Wear",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80"],
    rating: 4.8, reviews: 421, badge: "Best Seller",
    description: "Flowing Anarkali suit in chanderi silk fabric with intricate zari border. Includes matching dupatta and churidar. Perfect for weddings and festive occasions.",
    colors: ["Emerald Green", "Royal Blue", "Marigold Yellow", "Blush Pink"], inStock: true,
  },
  {
    id: 20, name: "Cotton Mirror-Work Kurti", price: 2199, originalPrice: null,
    category: "Ethnic Wear",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80"],
    rating: 4.6, reviews: 287, badge: null,
    description: "Vibrant kurti featuring traditional Gujarati mirror-work embroidery on 100% cotton fabric. A-line cut with side slits for ease of movement.",
    colors: ["Turquoise", "Fuchsia", "Saffron", "Navy"], inStock: true,
  },
  {
    id: 21, name: "Khadi Cotton Kurta - Handspun", price: 1899, originalPrice: null,
    category: "Ethnic Wear",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80"],
    rating: 4.7, reviews: 189, badge: null,
    description: "Authentic handspun khadi cotton kurta from Gujarat. Breathable, planet-friendly, and perfect for Indian summers. Pairs beautifully with churidar or palazzo pants.",
    colors: ["Off White", "Indigo", "Olive", "Sand"], inStock: true,
  },
  {
    id: 22, name: "Lehenga Choli - Bridal Collection", price: 12999, originalPrice: 18000,
    category: "Ethnic Wear",
    image: "https://images.unsplash.com/photo-1617627143233-f81e4a63b23d?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1617627143233-f81e4a63b23d?w=600&q=80"],
    rating: 4.9, reviews: 142, badge: "New",
    description: "Stunning bridal lehenga choli in heavy silk with intricate zardozi embroidery. Includes full-length lehenga, matching blouse and dupatta. A dream for every bride.",
    colors: ["Bridal Red", "Dusty Rose", "Royal Maroon"], inStock: true,
  },
  {
    id: 23, name: "Wide-Leg Palazzo Pants", price: 1399, originalPrice: 1899,
    category: "Western",
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80"],
    rating: 4.4, reviews: 318, badge: null,
    description: "Ultra-comfortable high-waist palazzo pants in breathable rayon fabric. Elastic waistband, flowy silhouette. Pairs with crop tops, kurtis, or fitted tees.",
    colors: ["Black", "Ivory", "Rust", "Sage Green"], inStock: true,
  },
  {
    id: 24, name: "Crop Top & Skirt Co-ord Set", price: 2799, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80"],
    rating: 4.6, reviews: 334, badge: "Best Seller",
    description: "Trendy co-ord set featuring a fitted crop top and a high-waist A-line skirt in premium cotton-blend fabric. A must-have for every modern wardrobe.",
    colors: ["Nude", "Lilac", "Olive", "Black"], inStock: true,
  },
  {
    id: 25, name: "Saree - Kanjivaram Silk", price: 9999, originalPrice: 13500,
    category: "Ethnic Wear",
    image: "https://images.unsplash.com/photo-1610189351021-ef57b16f9454?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1610189351021-ef57b16f9454?w=600&q=80"],
    rating: 4.8, reviews: 203, badge: "Best Seller",
    description: "Authentic handwoven Kanjivaram silk saree from Tamil Nadu with rich zari border and pallu. A symbol of grace and South Indian craftsmanship.",
    colors: ["Peacock Blue", "Deep Maroon", "Forest Green", "Gold"], inStock: true,
  },
  {
    id: 26, name: "Straight-Cut Salwar Kameez", price: 3299, originalPrice: null,
    category: "Ethnic Wear",
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80"],
    rating: 4.5, reviews: 156, badge: null,
    description: "Classic straight-cut salwar kameez in premium cotton with subtle Lucknawi chikankari embroidery. Elegant, comfortable, and versatile for office or casual wear.",
    colors: ["Powder Blue", "Mint Green", "Peach", "White"], inStock: true,
  },
  {
    id: 27, name: "Performance Athletic T-Shirt", price: 1299, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80"],
    rating: 4.8, reviews: 445, badge: "New",
    description: "Moisture-wicking performance t-shirt with anti-odor technology. Quick-dry polyester blend. Perfect for workouts, running, and active lifestyles.",
    colors: ["Black", "Navy", "Charcoal", "Royal Blue", "Neon Green"], inStock: true,
  },
  {
    id: 28, name: "Classic White Linen Shirt", price: 2199, originalPrice: null,
    category: "Western",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80"],
    rating: 4.7, reviews: 389, badge: null,
    description: "Crisp pure linen shirt in timeless white. Perfect drape and breathability. Essential summer wardrobe piece for elegant casual occasions.",
    colors: ["White", "Cream", "Light Grey", "Pale Blue"], inStock: true,
  },
  {
    id: 29, name: "Kashmiri Hand-Embroidered Shawl", price: 8999, originalPrice: null,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1580301762395-21ce6d555d3e?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1580301762395-21ce6d555d3e?w=600&q=80"],
    rating: 4.9, reviews: 67, badge: "New",
    description: "Exquisite pashmina shawl with traditional Kashmiri sozni embroidery. Each piece takes artisans 3-6 months to complete. A timeless heirloom.",
    colors: ["Ivory", "Deep Red", "Royal Blue"], inStock: true,
  },
  {
    id: 30, name: "Embroidered Silk Dupatta", price: 3499, originalPrice: 4999,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80"],
    rating: 4.9, reviews: 88, badge: "Sale",
    description: "Pure silk dupatta with hand-embroidered phulkari motifs from Punjab. Gold and silver threadwork on a rich base. Elevates any ethnic ensemble.",
    colors: ["Magenta", "Teal", "Ivory", "Burgundy"], inStock: true,
  },
];

export const categories = [
  { name: "Ethnic Wear", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80", count: products.filter((p) => p.category === "Ethnic Wear").length },
  { name: "Western", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80", count: products.filter((p) => p.category === "Western").length },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1580301762395-21ce6d555d3e?w=600&q=80", count: products.filter((p) => p.category === "Accessories").length },
];

export const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(price);

export default products;
