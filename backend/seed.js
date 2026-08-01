const slugify = require("slugify");
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const sampleProducts = [
  {
    name: "Amethyst Silk Saree",
    brand: "Weaves of India",
    description:
      "Pure mulberry silk saree in purple and gold, woven with a delicate zari border. A timeless festive staple.",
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
        url: "https://images.unsplash.com/photo-1641699862936-be9f49b1c38d?w=800&q=80",
        publicId: ""
      }
    ]
  },

  {
    name: "Ivory Wrap Dress",
    brand: "Studio Bloom",
    description:
      "A flowing sleeveless dress in soft ivory, cut for easy movement and finished with a delicate floral trim.",
    price: 3299,
    discountPrice: 2399,
    category: "Women",
    subCategory: "Dresses",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Ivory"],
    stock: 30,
    tags: ["new", "trending"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1612847760086-f481d7b93de2?w=800&q=80",
        publicId: ""
      }
    ]
  },

  {
    name: "Blush Tee & Shorts Set",
    brand: "Studio Bloom",
    description:
      "A matching loungewear set in soft blush and white cotton jersey.",
    price: 1899,
    discountPrice: 1399,
    category: "Women",
    subCategory: "Co-ords",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Blush Pink", "White"],
    stock: 30,
    tags: ["new", "loungewear"],
    isFeatured: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1529635457390-aa69ba54d77d?w=800&q=80",
        publicId: ""
      }
    ]
  },

  {
    name: "Classic Oxford Shirt",
    brand: "Hartley & Co.",
    description:
      "A tailored cotton oxford shirt with mother-of-pearl buttons.",
    price: 2199,
    discountPrice: 1699,
    category: "Men",
    subCategory: "Shirts",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black"],
    stock: 40,
    tags: ["formal", "essentials"],
    isFeatured: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=800&q=80",
        publicId: ""
      }
    ]
  },

  {
    name: "Brown Utility Jacket",
    brand: "Northline",
    description:
      "A lightweight brown jacket with patch pockets and a relaxed fit.",
    price: 4599,
    discountPrice: 3299,
    category: "Men",
    subCategory: "Jackets",
    sizes: ["M", "L", "XL"],
    colors: ["Brown"],
    stock: 18,
    tags: ["new", "winter"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?w=800&q=80",
        publicId: ""
      }
    ]
  },

  {
    name: "Ivory Embroidered Flats",
    brand: "Marchetti",
    description:
      "Hand-embroidered flat shoes in ivory with delicate detailing.",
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
        url: "https://images.unsplash.com/photo-1777980336081-5c5c2fbd0441?w=800&q=80",
        publicId: ""
      }
    ]
  },

  {
    name: "Cloudstep Running Sneakers",
    brand: "Northline",
    description:
      "Breathable knit sneakers with responsive cushioned sole.",
    price: 3999,
    discountPrice: 2999,
    category: "Footwear",
    subCategory: "Sneakers",
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["White", "Black"],
    stock: 35,
    tags: ["trending", "sport"],
    isFeatured: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1588775692389-3e164cb8a576?w=800&q=80",
        publicId: ""
      }
    ]
  },

  {
    name: "Festive Kurta for Little Ones",
    brand: "Little Anokhi",
    description:
      "A soft breathable kurta set for kids in festive tones.",
    price: 1499,
    discountPrice: 1099,
    category: "Kids",
    subCategory: "Ethnic Wear",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: ["Yellow", "Red"],
    stock: 20,
    tags: ["festive", "kids"],
    isFeatured: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1525373761544-a828e4bb1674?w=800&q=80",
        publicId: ""
      }
    ]
  },

  {
    name: "Blush Quilted Purse",
    brand: "Maison Rose",
    description:
      "A soft quilted purse in blush pink with floral detailing.",
    price: 3499,
    discountPrice: 2599,
    category: "Accessories",
    subCategory: "Bags",
    sizes: ["One Size"],
    colors: ["Blush Pink"],
    stock: 24,
    tags: ["new", "accessories"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1634419446253-a1da206cf824?w=800&q=80",
        publicId: ""
      }
    ]
  },

  {
    name: "Velvet Matte Lipstick Duo",
    brand: "Nectar & Bloom",
    description:
      "Two long-wear matte lipsticks lightweight and hydrating.",
    price: 1299,
    discountPrice: 899,
    category: "Beauty",
    subCategory: "Makeup",
    sizes: ["One Size"],
    colors: ["Red", "Rose"],
    stock: 60,
    tags: ["bestseller", "beauty"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80",
        publicId: ""
      }
    ]
  }
];


const seedProducts = async () => {
  try {

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Product.deleteMany({});
    console.log("Old products deleted");

    const productsWithSlug = sampleProducts.map((product, index) => ({
  ...product,
  slug: slugify(`${product.name}-${index}`, {
    lower: true,
    strict: true
  })
}));

await Product.insertMany(productsWithSlug);

    console.log("Products seeded successfully");

    process.exit();

  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};


seedProducts();