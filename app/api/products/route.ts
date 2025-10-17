import { NextRequest, NextResponse } from 'next/server'

const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 199.00,
    category: "Electronics",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTf3dAvl-Xh-eI0h8abetRNXqzdEBn9svRrKEMlMsUOhnXaFA5J182uYmhr2lqM2UjVNWNwdKTHlunfZAoYSJlvXZRvN0b3",
    description: "High-quality wireless headphones with noise cancellation."
  },
  {
    id: 2,
    title: "Running Shoes",
    price: 259.00,
    category: "Sports",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQeBLsTCNo6U3C9_B4cfgNoQ6a3AmBcdUQ2Vmic_PW5GTNu3l3Jd4ZwyJfj72fRugaUHE5WcJDQtOYJf2mAuu5-6MMMn7T_CLijW6Traju2G75OXt1ls7dG-Aw",
    description: "Lightweight running shoes for everyday use."
  },
  {
    id: 3,
    title: "Smart Watch",
    price: 1999.00,
    category: "Electronics",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTTl2dJdo4cxqxaaomFE3bpFRta-W1rxSWm2lRe9UPX3V0fc2Mx6k3Rj93Z_R6fR996Yn1snVdp4ykwOTJ_SI2kS9ahaeSFq_IRHcSj0OaeDTF4r3t2UHiAow",
    description: "Feature-rich smartwatch with health monitoring."
  },
  {
    id: 4,
    title: "Yoga Mat",
    price: 999.00,
    category: "Sports",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTi2EM26JKKWC_98qKmxM9kBxy1gJsSMKkfd-R7cvMcn7ZKidPN30TxIjGkg3yDH30loB3jOMKmK7Z1Crh213s-cPddaQ7H70UTyD7LJ_O-GcQc2qnOJeUk5g",
    description: "Non-slip yoga mat for comfortable exercises."
  },
  {
    id: 5,
    title: "Coffee Maker",
    price: 799.00,
    category: "Home",
    image: "data:image/jpeg;base64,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",
    description: "Automatic coffee maker for fresh brews."
  },
  {
    id: 6,
    title: "Desk Lamp",
    price: 399.00,
    category: "Home",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRJY_5tmTpuLRzdTeontU-wLowfh3FohQ_YeNeNblBTENN4cHS4aj5VlSuQkjweHgTegNhwFlZyTVuEYrMTuckiDakavRemaMLDDRzsJgFp",
    description: "LED desk lamp with adjustable brightness."
  },
  {
    id: 7,
    title: "Mouse",
    price: 299.00,
    category: "Electronics",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSWKH_Eq2yRNoeZHvR6CVuH83D2IDHxh3hlIm7rcQcLqKZ7kOtv1Z-WM0Ei0qO9ri9QaFxSDTCflTWqbeITj02TKES881a0MF3pGzk6-5XD",
    description: "Asus Marshmallow Md100 Mouse."
  },
  {
    id: 8,
    title: "Water Bottle",
    price: 99.00,
    category: "Home",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTr4tKPsPxypiMp27bGgSJQ46age7B1aefoOYF2JV2UhhPMjT1OKqnceRf9R3Szz3ftdvY7KfXuGAQnhgzVOJu-Jq8L6hIy7ExlvD8vR65lhRDKSI19qCP1Xg",
    description: "Milton Aura 500 Thermosteel Flask."
  },
  {
    id: 9,
    title: "Cap",
    price: 199.00,
    category: "Sports",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRqrTj7aTjj3XILpMKdvOSZ4VjcFnBzXkuAD-N9rAnOFXLqJ0aNxOGxN2JeEdfDThNezP55c11FMqrD7CJUynO3AtB3P7YnTH5j3E9ad8nbiEu-9MglOh32cA",
    description: "Nike Dri-FIT Club Unstructured Metal Swoosh Cap."
  },
  {
    id: 10,
    title: "Dishwasher",
    price: 89.00,
    category: "Home",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRwUhM6omZ_lzH-kruen0OsQRr-Lo-3YD2-Qzn9FoZrVqdk7ohftPPczymPHrvCo0l5BlmSRfuRz_S5Gc61eP5KMycxIvKUELPXiMNuqYH1ZNYqvLKLKBowxw ",
    description: "Vim Gel"
  },
  {
    id: 11,
    title: "Knife",
    price: 99.00,
    category: "Home",
    image: "https://rukminim2.flixcart.com/image/480/480/xif0q/kitchen-knife/m/j/x/1-nh025b-2-25-machado-original-imah69357sknhfpk.jpeg?q=90",
    description: "Machado 1 Pc Stainless Steel Knife."
  }
  , {
    id: 12,
    title: "Keyboard",
    price: 399.00,
    category: "Electronics",
    image: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/peripherals/input-devices/dell/keyboards/aw420k/media-gallery/keyboard-aw420k-xkb-05-bk-gallery-01.psd?fmt=png-alpha&pscan=auto&scl=1&hei=476&wid=1645&qlt=100,1&resMode=sharp2&size=1645,476&chrss=full",
    description: "Alienware Tenkeyless Gaming Keyboard - AW420K."
  },
  {
    id: 13,
    title: "Speakers",
    price: 399.00,
    category: "Electronics",
    image: "https://mobilla.in/cdn/shop/collections/Mrock_101-1_533x.jpg?v=1702109941",
    description: "Portable Speakers In India | Best Bluetooth Speakers."
  },
  {
    id: 14,
    title: "Desk Lamp",
    price: 399.00,
    category: "Home",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRJY_5tmTpuLRzdTeontU-wLowfh3FohQ_YeNeNblBTENN4cHS4aj5VlSuQkjweHgTegNhwFlZyTVuEYrMTuckiDakavRemaMLDDRzsJgFp",
    description: "LED desk lamp with adjustable brightness."
  }
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const search = searchParams.get('search')

  let filteredProducts = products

  if (category && category !== 'all') {
    filteredProducts = filteredProducts.filter(product =>
      product.category.toLowerCase() === category.toLowerCase()
    )
  }

  if (search) {
    filteredProducts = filteredProducts.filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase())
    )
  }

  return NextResponse.json(filteredProducts)
}