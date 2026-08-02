const sampleProducts = [
  {
    name: "Amethyst Silk Saree",
    brand: "Weaves of India",
    description: "Pure mulberry silk saree in purple and gold, woven with a delicate zari border.",
    price: 6999,
    discountPrice: 5299,
    category: "Women",
    subCategory: "Sarees",
    sizes: ["Free Size"],
    colors: ["Purple", "Gold"],
    stock: 14,
    tags: ["festive", "wedding"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900",
        publicId: ""
      }
    ]
  },

  {
    name: "Ivory Wrap Dress",
    brand: "Studio Bloom",
    description: "Flowing sleeveless wrap dress.",
    price: 3299,
    discountPrice: 2399,
    category: "Women",
    subCategory: "Dresses",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Ivory"],
    stock: 30,
    tags: ["new"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900",
        publicId: ""
      }
    ]
  },

  {
    name: "Blush Tee & Shorts Set",
    brand: "Studio Bloom",
    description: "Soft cotton loungewear.",
    price: 1899,
    discountPrice: 1399,
    category: "Women",
    subCategory: "Co-ords",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Pink"],
    stock: 30,
    tags: ["loungewear"],
    isFeatured: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900",
        publicId: ""
      }
    ]
  },

  {
    name: "Classic Oxford Shirt",
    brand: "Hartley & Co.",
    description: "Premium cotton oxford shirt.",
    price: 2199,
    discountPrice: 1699,
    category: "Men",
    subCategory: "Shirts",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White"],
    stock: 40,
    tags: ["formal"],
    isFeatured: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=900",
        publicId: ""
      }
    ]
  },

  {
    name: "Brown Utility Jacket",
    brand: "Northline",
    description: "Relaxed utility jacket.",
    price: 4599,
    discountPrice: 3299,
    category: "Men",
    subCategory: "Jackets",
    sizes: ["M", "L", "XL"],
    colors: ["Brown"],
    stock: 18,
    tags: ["winter"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=900",
        publicId: ""
      }
    ]
  },

  {
    name: "Ivory Embroidered Flats",
    brand: "Marchetti",
    description: "Comfortable embroidered flats.",
    price: 2799,
    discountPrice: 1999,
    category: "Footwear",
    subCategory: "Flats",
    sizes: ["5", "6", "7", "8", "9"],
    colors: ["Ivory"],
    stock: 26,
    tags: ["bestseller"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
        publicId: ""
      }
    ]
  },

  {
    name: "Cloudstep Running Sneakers",
    brand: "Northline",
    description: "Lightweight knit sneakers.",
    price: 3999,
    discountPrice: 2999,
    category: "Footwear",
    subCategory: "Sneakers",
    sizes: ["6", "7", "8", "9", "10"],
    colors: ["White"],
    stock: 35,
    tags: ["sport"],
    isFeatured: false,
    images: [
      {
        // NOTE: original file reused the flats photo above by mistake.
        // Swap this for a real sneaker image whenever you get a chance.
        url: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900",
        publicId: ""
      }
    ]
  },

  {
    name: "Festive Kurta for Little Ones",
    brand: "Little Anokhi",
    description: "Kids festive kurta.",
    price: 1499,
    discountPrice: 1099,
    category: "Kids",
    subCategory: "Ethnic Wear",
    sizes: ["2-3Y", "4-5Y", "6-7Y"],
    colors: ["Yellow"],
    stock: 20,
    tags: ["kids"],
    isFeatured: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=900",
        publicId: ""
      }
    ]
  },

  {
    name: "Blush Quilted Purse",
    brand: "Maison Rose",
    description: "Elegant blush handbag.",
    price: 3499,
    discountPrice: 2599,
    category: "Accessories",
    subCategory: "Bags",
    sizes: ["One Size"],
    colors: ["Pink"],
    stock: 24,
    tags: ["bags"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900",
        publicId: ""
      }
    ]
  },

  {
    name: "Velvet Matte Lipstick Duo",
    brand: "Nectar & Bloom",
    description: "Long lasting matte lipstick.",
    price: 1299,
    discountPrice: 899,
    category: "Beauty",
    subCategory: "Makeup",
    sizes: ["One Size"],
    colors: ["Red"],
    stock: 60,
    tags: ["beauty"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900",
        publicId: ""
      }
    ]
  }
];

module.exports = sampleProducts;