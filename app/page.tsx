"use client"

import { ShoppingBag, Search, Menu, X } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function ShoppingMall() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-cream">
      {/* 헤더 네비게이션 */}
      <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* 로고 */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center">
                <span className="text-white text-sm font-bold">V</span>
              </div>
              <h1 className="text-xl font-serif font-bold text-black">Versé</h1>
            </div>

            {/* 데스크톱 네비게이션 */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-medium text-black hover:text-neutral-600 transition">
                쇼핑
              </a>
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
              <a href="#" className="text-sm font-medium text-black hover:text-neutral-600 transition">
                쇼핑
              </a>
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

      {/* 히어로 섹션 */}
      <section className="bg-gradient-to-b from-cream via-white to-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-black mb-6 text-balance leading-tight">
              우아함과 현대적 스타일의 만남
            </h2>
            <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
              현대 여성을 위해 엄선된 컬렉션. 프리미엄 품질, 타이밍 있는 우아함, 그리고 손쉬운 세련됨.
            </p>
            <button className="bg-black text-white px-12 py-3 text-sm font-medium hover:bg-neutral-800 transition">
              컬렉션 보기
            </button>
          </div>

          {/* 히어로 이미지 */}
          <div className="aspect-video bg-neutral-200 rounded-lg overflow-hidden">
            <img
              src="/elegant-fashion-collection-for-women.jpg"
              alt="추천 컬렉션"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 카테고리 섹션 */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-black mb-4">카테고리별 쇼핑</h3>
            <p className="text-neutral-600">신중히 준비된 컬렉션을 발견하세요</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 카테고리 카드 1 */}
            <div className="group cursor-pointer">
              <div className="aspect-square bg-neutral-100 rounded-lg overflow-hidden mb-4 relative">
                <img
                  src="/women-clothing-collection.png"
                  alt="의류"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition"></div>
              </div>
              <h4 className="text-lg font-medium text-black mb-2">의류</h4>
              <p className="text-neutral-600 text-sm">타이밍 있는 피스 발견하기</p>
            </div>

            {/* 카테고리 카드 2 */}
            <div className="group cursor-pointer">
              <div className="aspect-square bg-neutral-100 rounded-lg overflow-hidden mb-4 relative">
                <img
                  src="/women-accessories-luxury.jpg"
                  alt="악세사리"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition"></div>
              </div>
              <h4 className="text-lg font-medium text-black mb-2">악세사리</h4>
              <p className="text-neutral-600 text-sm">룩을 완성하세요</p>
            </div>

            {/* 카테고리 카드 3 */}
            <div className="group cursor-pointer">
              <div className="aspect-square bg-neutral-100 rounded-lg overflow-hidden mb-4 relative">
                <img
                  src="/women-shoes-elegant-collection.jpg"
                  alt="신발"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition"></div>
              </div>
              <h4 className="text-lg font-medium text-black mb-2">신발</h4>
              <p className="text-neutral-600 text-sm">스타일한 발걸음</p>
            </div>
          </div>
        </div>
      </section>

      {/* 신상품 섹션 */}
      <section className="bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-black mb-2">신상품</h3>
              <p className="text-neutral-600">새로 추가된 신선한 피스</p>
            </div>
            <Link href="/new" className="text-sm font-medium text-black hover:text-neutral-600 transition">
              모두 보기 →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="group">
                <div className="aspect-square bg-neutral-200 rounded-lg overflow-hidden mb-4 relative">
                  <img
                    src={`/women-fashion-item-.jpg?height=400&width=400&query=women+fashion+item+${item}`}
                    alt={`제품 ${item}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-xs font-medium text-black">
                    신상
                  </div>
                </div>
                <h4 className="text-sm font-medium text-black mb-2">상품명</h4>
                <div className="flex items-center justify-between">
                  <p className="text-neutral-600 text-sm">₩89,000</p>
                  <button className="text-black hover:text-neutral-600 transition">
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 특별 섹션 */}
      <section className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl md:text-5xl font-serif font-bold mb-4 leading-tight">여름 컬렉션</h3>
              <p className="text-neutral-300 mb-8 text-lg leading-relaxed">
                우리의 새로운 여름 컬렉션으로 우아함의 정수를 경험하세요. 품질과 스타일을 소중히 여기는 현대 여성을 위해
                디자인되었습니다.
              </p>
              <button className="bg-white text-black px-12 py-3 text-sm font-medium hover:bg-neutral-100 transition">
                지금 쇼핑하기
              </button>
            </div>
            <div className="aspect-square bg-neutral-800 rounded-lg overflow-hidden">
              <img
                src="/summer-collection-fashion-women.jpg"
                alt="여름 컬렉션"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 뉴스레터 섹션 */}
      <section className="bg-cream">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h3 className="text-3xl font-serif font-bold text-black mb-4">업데이트 받기</h3>
          <p className="text-neutral-600 mb-8">뉴스레터를 구독하고 특별 할인과 신상품 미리보기를 받아보세요</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="이메일을 입력하세요"
              className="flex-1 px-4 py-3 bg-white border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-black"
            />
            <button className="bg-black text-white px-8 py-3 text-sm font-medium hover:bg-neutral-800 transition rounded-lg">
              구독하기
            </button>
          </div>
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
                  <a href="#" className="hover:text-black transition">
                    신상품
                  </a>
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
