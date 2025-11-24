# Versé - 프리미엄 여성 패션 쇼핑몰

Next.js 16과 TypeScript로 구축된 현대적인 여성 패션 쇼핑몰 웹사이트입니다.

## 주요 기능

- 🛍️ **신상품 페이지**: 필터링 기능이 있는 신상품 목록
- 🎨 **필터 시스템**: 가격대, 색상, 사이즈, 카테고리별 필터링
- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 완벽 지원
- 🎯 **현대적인 UI**: Tailwind CSS와 Radix UI 기반의 세련된 디자인

## 기술 스택

- **Framework**: Next.js 16.0.3 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.1.9
- **UI Components**: Radix UI + shadcn/ui
- **Package Manager**: pnpm (권장) / npm

## 시작하기

### 필수 요구사항

- Node.js 18 이상
- pnpm 또는 npm

### 설치

```bash
# 의존성 설치
pnpm install
# 또는
npm install --legacy-peer-deps
```

### 개발 서버 실행

```bash
pnpm dev
# 또는
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
pnpm build
# 또는
npm run build
```

## 프로젝트 구조

```
shopingmall/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 메인 페이지
│   ├── new/              # 신상품 페이지
│   │   └── page.tsx
│   └── layout.tsx         # 루트 레이아웃
├── components/            # React 컴포넌트
│   ├── ui/               # UI 컴포넌트 라이브러리
│   └── theme-provider.tsx
├── lib/                  # 유틸리티 함수
├── public/               # 정적 파일
└── styles/               # 스타일 파일
```

## 주요 페이지

### 메인 페이지 (`/`)
- 히어로 섹션
- 카테고리별 쇼핑
- 신상품 미리보기
- 뉴스레터 구독

### 신상품 페이지 (`/new`)
- 신상품 전체 목록
- 고급 필터 시스템:
  - 가격대 슬라이더
  - 색상 필터
  - 사이즈 필터
  - 카테고리 필터
- 필터 초기화 기능

## 필터 기능

신상품 페이지에서 다음 필터를 사용할 수 있습니다:

1. **가격대**: 슬라이더로 가격 범위 설정
2. **색상**: 베이지, 블랙, 브라운, 화이트, 네이비, 실버
3. **사이즈**: 의류(S/M/L/XL), 신발(230-245), 악세사리(ONE)
4. **카테고리**: 전체/의류/악세사리/신발

## 스크립트

- `pnpm dev` - 개발 서버 실행
- `pnpm build` - 프로덕션 빌드
- `pnpm start` - 프로덕션 서버 실행
- `pnpm lint` - ESLint 실행

## 라이선스

이 프로젝트는 개인 프로젝트입니다.

## 개발자

- 프로젝트: Versé 쇼핑몰
- GitHub: [pdb2020-park/shopingmall](https://github.com/pdb2020-park/shopingmall.git)

