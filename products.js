// Mahsulotlar ro'yxati va ma'lumotlari
const productsData = [
  {
    id: 1,
    name: "Apple iPhone 15 Pro Max 256GB Titanium",
    category: "electronics",
    categoryName: "Elektronika",
    price: 15400000,
    oldPrice: 17200000,
    discount: 10,
    rating: 4.9,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1695048133021-39656821213f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Eng so'nggi A17 Pro protsessori, titan korpus va 5x optik zumga ega professional kamera tizimi.",
    colors: ["#505050", "#2b2c2e", "#e3e4e5", "#39424e"],
    sizes: ["128GB", "256GB", "512GB", "1TB"],
    isFeatured: true,
    isFlashSale: true,
    stock: 12
  },
  {
    id: 2,
    name: "Sony WH-1000XM5 Simsiz Quloqchin",
    category: "electronics",
    categoryName: "Elektronika",
    price: 4300000,
    oldPrice: 5100000,
    discount: 15,
    rating: 4.8,
    reviewsCount: 89,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Sohada yetakchi faol shovqinni bekor qilish (ANC) texnologiyasi, 30 soatlik batareya quvvati va kristall tiniq ovoz.",
    colors: ["#111111", "#d4d0c8", "#1c2b39"],
    sizes: ["Standart"],
    isFeatured: true,
    isFlashSale: false,
    stock: 24
  },
  {
    id: 3,
    name: "Nike Air Max 270 Premium Krossovka",
    category: "shoes",
    categoryName: "Poyabzallar",
    price: 1850000,
    oldPrice: 2400000,
    discount: 23,
    rating: 4.7,
    reviewsCount: 64,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Maksimal qulaylik beruvchi katta Air yostiqchasi va nafas oluvchi yuqori sifatli to'r mato.",
    colors: ["#e11d48", "#000000", "#ffffff"],
    sizes: ["40", "41", "42", "43", "44", "45"],
    isFeatured: true,
    isFlashSale: true,
    stock: 18
  },
  {
    id: 4,
    name: "Oversized Streetwear Hoodie Qora",
    category: "clothing",
    categoryName: "Kiyimlar",
    price: 490000,
    oldPrice: 650000,
    discount: 25,
    rating: 4.6,
    reviewsCount: 52,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "100% paxta, ichi momiq va issiq, zamonaviy erkin bichimdagi yoshlar xudisi.",
    colors: ["#1e293b", "#475569", "#f1f5f9"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    isFeatured: false,
    isFlashSale: true,
    stock: 35
  },
  {
    id: 5,
    name: "Rolex Submariner Date Luxury Soat",
    category: "accessories",
    categoryName: "Aksessuarlar",
    price: 28500000,
    oldPrice: 32000000,
    discount: 11,
    rating: 5.0,
    reviewsCount: 38,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Oystersteel po'lati, keramik aylanuvchi gardish va 300 metrgacha suvga chidamli shveysariya mexanizmi.",
    colors: ["#0f766e", "#1e293b", "#d97706"],
    sizes: ["41mm"],
    isFeatured: true,
    isFlashSale: false,
    stock: 5
  },
  {
    id: 6,
    name: "Tom Ford Noir Extreme Parfyum 100ml",
    category: "perfume",
    categoryName: "Parfyumeriya",
    price: 2200000,
    oldPrice: 2750000,
    discount: 20,
    rating: 4.9,
    reviewsCount: 76,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Sharqona, yog'ochli va vanil notalari bilan boyitilgan jozibador va unutilmas uzoq saqlanuvchi ifor.",
    colors: ["#d97706"],
    sizes: ["50ml", "100ml"],
    isFeatured: false,
    isFlashSale: true,
    stock: 14
  },
  {
    id: 7,
    name: "MacBook Pro 16 M3 Max 36GB / 1TB",
    category: "electronics",
    categoryName: "Elektronika",
    price: 36500000,
    oldPrice: 39900000,
    discount: 8,
    rating: 5.0,
    reviewsCount: 110,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Liquid Retina XDR displey, 22 soatgacha batareya quvvati va o'ta qudratli M3 Max chipi.",
    colors: ["#1e293b", "#e2e8f0"],
    sizes: ["512GB", "1TB", "2TB"],
    isFeatured: true,
    isFlashSale: false,
    stock: 8
  },
  {
    id: 8,
    name: "Klassik Charm Erkaklar Kamari & Hamyon To'plami",
    category: "accessories",
    categoryName: "Aksessuarlar",
    price: 350000,
    oldPrice: 500000,
    discount: 30,
    rating: 4.5,
    reviewsCount: 41,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80"
    ],
    description: "100% tabiiy italyan charmidan ishlangan, sovg'abop qutidagi premium to'plam.",
    colors: ["#78350f", "#000000"],
    sizes: ["Standart (115-125sm)"],
    isFeatured: false,
    isFlashSale: true,
    stock: 45
  },
  {
    id: 9,
    name: "Adidas Ultraboost Light Yugurish Poyabzali",
    category: "shoes",
    categoryName: "Poyabzallar",
    price: 1980000,
    oldPrice: 2500000,
    discount: 21,
    rating: 4.8,
    reviewsCount: 93,
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Yengil Boost taglik, harakat energiyasini qaytarish va sport uchun ideal qulaylik.",
    colors: ["#ffffff", "#000000", "#3b82f6"],
    sizes: ["39", "40", "41", "42", "43", "44"],
    isFeatured: true,
    isFlashSale: false,
    stock: 20
  },
  {
    id: 10,
    name: "Zara Slim Fit Premium Erkaklar Kostyum-Shimi",
    category: "clothing",
    categoryName: "Kiyimlar",
    price: 1450000,
    oldPrice: 1900000,
    discount: 24,
    rating: 4.7,
    reviewsCount: 35,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Klassik va zamonaviy uslub uyg'unligi. Bayramlar va ish uchrashuvlari uchun ajoyib tanlov.",
    colors: ["#1e293b", "#334155", "#0f172a"],
    sizes: ["46 (S)", "48 (M)", "50 (L)", "52 (XL)"],
    isFeatured: false,
    isFlashSale: false,
    stock: 15
  },
  {
    id: 11,
    name: "Biker Haqiqiy Charm Erkaklar Kurtkasi",
    category: "clothing",
    categoryName: "Kiyimlar",
    price: 1850000,
    oldPrice: 2300000,
    discount: 19,
    rating: 4.9,
    reviewsCount: 48,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Klassik bayker uslubidagi qora charm kurtka. Metall zamoklar va qulay paxtali ichlik.",
    colors: ["#000000", "#3e2723"],
    sizes: ["M", "L", "XL", "XXL"],
    isFeatured: true,
    isFlashSale: true,
    stock: 11
  },
  {
    id: 12,
    name: "Levi's 501 Original Fit Denim Jinsi Shim",
    category: "clothing",
    categoryName: "Kiyimlar",
    price: 780000,
    oldPrice: 990000,
    discount: 21,
    rating: 4.8,
    reviewsCount: 82,
    image: "https://images.unsplash.com/photo-1542272604-780c96856467?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1542272604-780c96856467?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Klassik to'g'ri bichimli denim jinsi, mustahkam mato va zamonaviy ko'k rang.",
    colors: ["#1e3a8a", "#172554", "#0f172a"],
    sizes: ["30/32", "31/32", "32/32", "33/32", "34/32"],
    isFeatured: false,
    isFlashSale: false,
    stock: 28
  },
  {
    id: 13,
    name: "Tommy Hilfiger Klassik Polo Futbolka",
    category: "clothing",
    categoryName: "Kiyimlar",
    price: 420000,
    oldPrice: 550000,
    discount: 23,
    rating: 4.7,
    reviewsCount: 61,
    image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=800&q=80"
    ],
    description: "100% organik paxta, nafas oluvchi yengil mato va klassik yoqali dizayn.",
    colors: ["#ffffff", "#1e3a8a", "#b91c1c"],
    sizes: ["S", "M", "L", "XL"],
    isFeatured: false,
    isFlashSale: true,
    stock: 40
  },
  {
    id: 14,
    name: "Nafis Ipak Ayollar Oqshom Ko'ylagi",
    category: "clothing",
    categoryName: "Kiyimlar",
    price: 1250000,
    oldPrice: 1600000,
    discount: 22,
    rating: 4.9,
    reviewsCount: 29,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Jozibador va nafis ipak matodan tikilgan, tantanalar va oqshomlar uchun betakror libos.",
    colors: ["#be123c", "#0f172a", "#047857"],
    sizes: ["XS", "S", "M", "L"],
    isFeatured: true,
    isFlashSale: false,
    stock: 14
  },
  {
    id: 15,
    name: "Dior Sauvage Elixir Erkaklar Atiri 60ml",
    category: "perfume",
    categoryName: "Parfyumeriya",
    price: 2600000,
    oldPrice: 3100000,
    discount: 16,
    rating: 4.9,
    reviewsCount: 160,
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Kuchli va sirli ifor konsentratsiyasi. Ziravorlar, lavanda va boy yog'och ohanglari.",
    colors: ["#172554"],
    sizes: ["60ml", "100ml"],
    isFeatured: true,
    isFlashSale: true,
    stock: 9
  },
  {
    id: 16,
    name: "Ray-Ban Aviator Classic Quyosh Ko'zoynagi",
    category: "accessories",
    categoryName: "Aksessuarlar",
    price: 1350000,
    oldPrice: 1650000,
    discount: 18,
    rating: 4.8,
    reviewsCount: 57,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80"
    ],
    description: "100% UV himoya, metall tilla rang rom va ko'zni toliqtirmaydigan qoraytirilgan oyna.",
    colors: ["#eab308", "#000000", "#94a3b8"],
    sizes: ["Standart (58mm)"],
    isFeatured: false,
    isFlashSale: false,
    stock: 22
  }
];

// Promo kodlar bazasi
const promoCodes = {
  "PROMO10": { discountPercent: 10, label: "10% chegirma" },
  "BOMBA20": { discountPercent: 20, label: "20% maxsus chegirma" },
  "SUPER30": { discountPercent: 30, label: "30% super chegirma" },
  "YANGI": { discountPercent: 15, label: "15% xush kelibsiz chegirmasi" }
};
