"use client"

import { ShoppingBag, Search, Menu, X, ArrowLeft, Filter, XCircle } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { Slider } from "@/components/ui/slider"

// 상품 타입 정의
type Product = {
  id: number
  name: string
  price: number
  image: string
  category: string
  color: string
  sizes: string[]
  isNew: boolean
}

// 신상품 데이터
const newProducts: Product[] = [
  {
    id: 1,
    name: "엘레강트 플리츠 스커트",
    price: 129000,
    image: "/women-fashion-item-.jpg",
    category: "의류",
    color: "베이지",
    sizes: ["S", "M", "L"],
    isNew: true,
  },
  {
    id: 2,
    name: "클래식 트렌치 코트",
    price: 289000,
    image: "/women-clothing-collection.png",
    category: "의류",
    color: "블랙",
    sizes: ["S", "M", "L", "XL"],
    isNew: true,
  },
  {
    id: 3,
    name: "프리미엄 가죽 핸드백",
    price: 189000,
    image: "/women-accessories-luxury.jpg",
    category: "악세사리",
    color: "브라운",
    sizes: ["ONE"],
    isNew: true,
  },
  {
    id: 4,
    name: "모던 힐 샌들",
    price: 149000,
    image: "/women-shoes-elegant-collection.jpg",
    category: "신발",
    color: "화이트",
    sizes: ["230", "235", "240", "245"],
    isNew: true,
  },
  {
    id: 5,
    name: "시그니처 실크 블라우스",
    price: 159000,
    image: "/summer-collection-fashion-women.jpg",
    category: "의류",
    color: "화이트",
    sizes: ["S", "M", "L"],
    isNew: true,
  },
  {
    id: 6,
    name: "미니멀리스트 원피스",
    price: 199000,
    image: "/elegant-fashion-collection-for-women.jpg",
    category: "의류",
    color: "네이비",
    sizes: ["S", "M", "L"],
    isNew: true,
  },
  {
    id: 7,
    name: "럭셔리 펄 네크리스",
    price: 89000,
    image: "/women-accessories-luxury.jpg",
    category: "악세사리",
    color: "실버",
    sizes: ["ONE"],
    isNew: true,
  },
  {
    id: 8,
    name: "클래식 로퍼",
    price: 179000,
    image: "/women-shoes-elegant-collection.jpg",
    category: "신발",
    color: "블랙",
    sizes: ["230", "235", "240", "245"],
    isNew: true,
  },
]

// 색상 옵션
const colors = ["베이지", "블랙", "브라운", "화이트", "네이비", "실버"]
const colorMap: Record<string, string> = {
  베이지: "#D4A574",
  블랙: "#1a1a1a",
  브라운: "#8B4513",
  화이트: "#FFFFFF",
  네이비: "#001F3F",
  실버: "#C0C0C0",
}

export default function NewProductsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  
  // 상품 가격 범위 계산
  const minPrice = Math.min(...newProducts.map((p) => p.price))
  const maxPrice = Math.max(...newProducts.map((p) => p.price))
  const priceStep = 10000
  
  // 필터 상태
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState<number[]>([minPrice, maxPrice])
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])

  const categories = ["전체", "의류", "악세사리", "신발"]
  
  // 모든 사이즈 추출
  const allSizes = Array.from(
    new Set(newProducts.flatMap((product) => product.sizes))
  ).sort()

  // 필터링된 상품
  const filteredProducts = newProducts.filter((product) => {
    // 카테고리 필터
    if (selectedCategory && selectedCategory !== "전체" && product.category !== selectedCategory) {
      return false
    }
    
    // 가격 필터 - 범위 내에 있는지 확인
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false
    }
    
    // 색상 필터
    if (selectedColors.length > 0 && !selectedColors.includes(product.color)) {
      return false
    }
    
    // 사이즈 필터
    if (selectedSizes.length > 0 && !selectedSizes.some((size) => product.sizes.includes(size))) {
      return false
    }
    
    return true
  })

  // 필터 초기화
  const resetFilters = () => {
    setSelectedCategory(null)
    setPriceRange([minPrice, maxPrice])
    setSelectedColors([])
    setSelectedSizes([])
  }

  // 활성 필터 개수 계산
  const activeFilterCount =
    (selectedCategory && selectedCategory !== "전체" ? 1 : 0) +
    (priceRange[0] !== minPrice || priceRange[1] !== maxPrice ? 1 : 0) +
    selectedColors.length +
    selectedSizes.length

  // 색상 토글
  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    )
  }

  // 사이즈 토글
  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    )
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* 헤더 네비게이션 */}
      <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* 로고 */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center">
                <span className="text-white text-sm font-bold">V</span>
              </div>
              <h1 className="text-xl font-serif font-bold text-black">Versé</h1>
            </Link>

            {/* 데스크톱 네비게이션 */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-sm font-medium text-black hover:text-neutral-600 transition">
                쇼핑
              </Link>
              <Link href="/new" className="text-sm font-medium text-black hover:text-neutral-600 transition">
                신상품
              </Link>
              <a href="#" className="text-sm font-medium text-black hover:text-neutral-600 transition">
                소개
              </a>
              <a href="#" className="text-sm font-medium text-black hover:text-neutral-600 transition">
                문의
              </a>
            </nav>

            {/* 오른쪽 아이콘 */}
            <div className="flex items-center gap-4">
              <Search className="w-5 h-5 text-black cursor-pointer hover:text-neutral-600 transition" />
              <ShoppingBag className="w-5 h-5 text-black cursor-pointer hover:text-neutral-600 transition relative">
                <span className="absolute -top-2 -right-2 bg-gold w-4 h-4 rounded-full text-xs flex items-center justify-center text-white font-bold">
                  0
                </span>
              </ShoppingBag>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-black hover:text-neutral-600 transition"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* 모바일 네비게이션 */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-neutral-200 pt-4 flex flex-col gap-4">
              <Link href="/" className="text-sm font-medium text-black hover:text-neutral-600 transition">
                쇼핑
              </Link>
              <Link href="/new" className="text-sm font-medium text-black hover:text-neutral-600 transition">
                신상품
              </Link>
              <a href="#" className="text-sm font-medium text-black hover:text-neutral-600 transition">
                소개
              </a>
              <a href="#" className="text-sm font-medium text-black hover:text-neutral-600 transition">
                문의
              </a>
            </nav>
          )}
        </div>
      </header>

      {/* 페이지 헤더 */}
      <section className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-black transition mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            홈으로 돌아가기
          </Link>
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-black mb-2">신상품</h1>
            <p className="text-neutral-600">새로 추가된 신선한 피스를 만나보세요</p>
          </div>
        </div>
      </section>

      {/* 필터 및 카테고리 바 */}
      <section className="bg-white border-b border-neutral-200 sticky top-[73px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 py-4">
            {/* 카테고리 필터 */}
            <div className="flex items-center gap-4 overflow-x-auto flex-1">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category === "전체" ? null : category)}
                  className={`px-6 py-2 text-sm font-medium whitespace-nowrap transition rounded-lg ${
                    (selectedCategory === null && category === "전체") ||
                    selectedCategory === category
                      ? "bg-black text-white"
                      : "bg-neutral-100 text-black hover:bg-neutral-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            
            {/* 필터 버튼 */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-black bg-neutral-100 hover:bg-neutral-200 transition rounded-lg relative"
            >
              <Filter className="w-4 h-4" />
              필터
              {activeFilterCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 필터 사이드바 */}
      {isFilterOpen && (
        <>
          {/* 오버레이 */}
          <div
            className="fixed inset-0 bg-black/50 z-50 md:hidden"
            onClick={() => setIsFilterOpen(false)}
          />
          
          {/* 필터 패널 */}
          <div className="fixed top-[73px] right-0 h-[calc(100vh-73px)] w-full md:w-96 bg-white border-l border-neutral-200 z-50 overflow-y-auto">
            <div className="p-6">
              {/* 헤더 */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-serif font-bold text-black">필터</h2>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="text-neutral-600 hover:text-black transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 필터 초기화 */}
              {activeFilterCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="flex items-center gap-2 text-sm text-neutral-600 hover:text-black transition mb-6"
                >
                  <XCircle className="w-4 h-4" />
                  필터 초기화
                </button>
              )}

              {/* 가격 필터 */}
              <div className="mb-8">
                <h3 className="text-sm font-medium text-black mb-4">가격대</h3>
                <div className="space-y-4">
                  <Slider
                    value={priceRange}
                    onValueChange={(newValue) => {
                      setPriceRange(newValue)
                    }}
                    min={Math.max(0, minPrice - priceStep)}
                    max={maxPrice + priceStep}
                    step={priceStep}
                    className="w-full"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-600 font-medium">₩{priceRange[0].toLocaleString()}</span>
                    <span className="text-neutral-400">~</span>
                    <span className="text-neutral-600 font-medium">₩{priceRange[1].toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-neutral-500 text-center">
                    {filteredProducts.length}개의 상품이 선택된 가격 범위에 있습니다
                  </p>
                </div>
              </div>

              {/* 색상 필터 */}
              <div className="mb-8">
                <h3 className="text-sm font-medium text-black mb-4">색상</h3>
                <div className="flex flex-wrap gap-3">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => toggleColor(color)}
                      className={`relative flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition ${
                        selectedColors.includes(color)
                          ? "border-black bg-neutral-50"
                          : "border-neutral-200 hover:border-neutral-300"
                      }`}
                    >
                      <div
                        className="w-5 h-5 rounded-full border border-neutral-300"
                        style={{ backgroundColor: colorMap[color] }}
                      />
                      <span className="text-sm text-black">{color}</span>
                      {selectedColors.includes(color) && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-black rounded-full flex items-center justify-center">
                          <X className="w-2.5 h-2.5 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* 사이즈 필터 */}
              <div className="mb-8">
                <h3 className="text-sm font-medium text-black mb-4">사이즈</h3>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`px-4 py-2 text-sm font-medium rounded-lg border-2 transition ${
                        selectedSizes.includes(size)
                          ? "border-black bg-black text-white"
                          : "border-neutral-200 text-black hover:border-neutral-300"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* 적용 버튼 (모바일) */}
              <div className="md:hidden pt-6 border-t border-neutral-200">
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-neutral-800 transition"
                >
                  필터 적용
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* 신상품 그리드 */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* 결과 헤더 */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-neutral-600">
                총 <span className="font-medium text-black">{filteredProducts.length}개</span>의 상품
              </p>
            </div>
            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-2 text-sm text-neutral-600 hover:text-black transition"
              >
                <XCircle className="w-4 h-4" />
                필터 초기화
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group">
                  <div className="aspect-square bg-neutral-200 rounded-lg overflow-hidden mb-4 relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    {product.isNew && (
                      <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-xs font-medium text-black">
                        신상
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition"></div>
                  </div>
                  <div className="mb-1 flex items-center gap-2">
                    <span className="text-xs text-neutral-600">{product.category}</span>
                    <span className="text-xs text-neutral-400">•</span>
                    <span className="text-xs text-neutral-600">{product.color}</span>
                  </div>
                  <h4 className="text-base font-medium text-black mb-2">{product.name}</h4>
                  <div className="flex items-center justify-between">
                    <p className="text-neutral-900 text-lg font-medium">
                      ₩{product.price.toLocaleString()}
                    </p>
                    <button className="text-black hover:text-neutral-600 transition">
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-neutral-600 text-lg mb-2">선택한 필터 조건에 맞는 상품이 없습니다.</p>
              <button
                onClick={resetFilters}
                className="text-sm text-black hover:text-neutral-600 transition underline"
              >
                필터 초기화하기
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-black rounded-sm flex items-center justify-center">
                  <span className="text-white text-xs font-bold">V</span>
                </div>
                <h4 className="font-serif font-bold text-black">Versé</h4>
              </div>
              <p className="text-neutral-600 text-sm">우아함과 현대적 스타일의 만남.</p>
            </div>
            <div>
              <h4 className="font-medium text-black mb-4 text-sm">쇼핑</h4>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li>
                  <Link href="/new" className="hover:text-black transition">
                    신상품
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition">
                    인기상품
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition">
                    컬렉션
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-black mb-4 text-sm">고객지원</h4>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li>
                  <a href="#" className="hover:text-black transition">
                    문의하기
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition">
                    배송정보
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition">
                    반품
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-black mb-4 text-sm">법률</h4>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li>
                  <a href="#" className="hover:text-black transition">
                    개인정보 보호정책
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition">
                    이용약관
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-200 pt-8">
            <p className="text-center text-neutral-600 text-sm">&copy; 2025 Versé. 모든 권리 보유.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

