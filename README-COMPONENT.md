# HCT 홈페이지 컴포넌트 시스템

## 개요

이 프로젝트는 하드코딩된 HTML 섹션들을 재사용 가능한 컴포넌트로 분리하여 관리할 수 있도록 구축된 컴포넌트 시스템입니다.

## 컴포넌트 구조

```
components/
├── header.html          # 헤더 컴포넌트
├── footer.html          # 푸터 컴포넌트
├── sitemap.html         # 사이트맵 컴포넌트
├── accessibility.html   # 접근성 컴포넌트
└── mouse-pointer.html   # 마우스 포인터 컴포넌트

js/
├── component-config.js      # 컴포넌트 설정 파일
├── component-generator.js   # 컴포넌트 생성기
└── component-loader.js      # 컴포넌트 로더
```

## 주요 기능

### 1. 컴포넌트 설정 관리 (`component-config.js`)

- 메뉴 구조 정의
- 회사 정보 설정
- 패밀리 사이트 설정
- 언어 설정
- 사이트맵 설정

### 2. 동적 컴포넌트 생성 (`component-generator.js`)

- 설정을 기반으로 HTML 컴포넌트 동적 생성
- 템플릿 변수 치환 기능
- 모든 컴포넌트를 한 번에 생성하는 기능

### 3. 컴포넌트 로더 (`component-loader.js`)

- 비동기 컴포넌트 로딩
- 컴포넌트 캐싱
- 로드 상태 관리
- 컴포넌트 재로드 기능

## 사용법

### 1. 기본 사용법

```html
<!-- 컴포넌트 플레이스홀더 추가 -->
<div id="header-placeholder"></div>
<div id="footer-placeholder"></div>
<div id="sitemap-placeholder"></div>

<!-- 컴포넌트 시스템 스크립트 로드 -->
<script src="js/component-config.js"></script>
<script src="js/component-generator.js"></script>
<script src="js/component-loader.js"></script>
```

### 2. 컴포넌트 수동 로드

```javascript
// 단일 컴포넌트 로드
await window.componentLoader.loadComponent('header', '#header-placeholder');

// 여러 컴포넌트 순차 로드
await window.componentLoader.loadComponents([
    {
        name: 'header',
        target: '#header-placeholder',
        options: {
            onLoad: function() {
                console.log('Header loaded');
            }
        }
    },
    {
        name: 'footer',
        target: '#footer-placeholder'
    }
]);
```

### 3. 동적 컴포넌트 생성

```javascript
// 헤더 컴포넌트 생성
const headerHTML = window.componentGenerator.generateHeader({
    logo: {
        ori: 'custom-logo.png',
        color: 'custom-logo-color.png',
        alt: '커스텀 로고'
    }
});

// 모든 컴포넌트 생성
const allComponents = window.componentGenerator.generateAllComponents({
    header: { /* 헤더 설정 */ },
    footer: { /* 푸터 설정 */ },
    sitemap: { /* 사이트맵 설정 */ }
});
```

### 4. 설정 커스터마이징

```javascript
// 메뉴 구조 수정
window.MENU_STRUCTURE.company.subMenus.push({
    title: '새로운 메뉴',
    url: 'new-menu.html'
});

// 회사 정보 수정
window.COMPONENT_CONFIG.footer.companyInfo.headquarters.address = '새로운 주소';

// 컴포넌트 재로드
await window.componentLoader.reloadComponent('header');
```

## 컴포넌트별 상세 설명

### Header 컴포넌트

- 로고 이미지
- 언어 선택 드롭다운
- 사이트맵 버튼
- GNB 메뉴 (PC/모바일)

**설정 옵션:**
```javascript
{
    logo: {
        ori: 'images/common/logo.png',
        color: 'images/common/logo_c.png',
        alt: '위츠'
    },
    languages: [
        { code: 'ko', name: 'KR', url: 'index.html' },
        { code: 'en', name: 'EN', url: 'https://www.ewits.co.kr/en/' }
    ],
    menuStructure: MENU_STRUCTURE
}
```

### Footer 컴포넌트

- 회사 정보 (본사/연구소)
- 연락처 정보
- 패밀리 사이트
- 개인정보 처리방침 링크

**설정 옵션:**
```javascript
{
    companyInfo: {
        headquarters: {
            title: 'Headquarters Info',
            address: '경기도 용인시 처인구 남사읍 형제로 35',
            tel: {
                general: '070-4499-7514 (일반/채용)',
                ir: '070-4925-5820 (IR/PR)'
            },
            fax: '070-4925-9699',
            email: {
                hr: 'HR@ewits.co.kr (일반/채용)',
                ir: 'wits@ewits.co.kr (IR/PR)'
            }
        },
        researchCenter: {
            title: 'Research Center',
            address: '경기도 수원시 영통구 신원로 55(신동),영통 테크트리 10층, 12층'
        }
    },
    familySites: [
        { name: '켐트로닉스', url: 'http://chemtronics.co.kr/kr/index.php' },
        { name: '자율주행사업', url: 'http://chemtronics-automateddriving.co.kr/' },
        { name: '비욘드아이', url: 'http://www.beyondi.co.kr/kr/index.php' }
    ],
    privacyUrl: 'privacy/index.html',
    contactUrl: 'customer/index.html'
}
```

### Sitemap 컴포넌트

- 사이트맵 제목 및 부제목
- 문의하기 버튼

**설정 옵션:**
```javascript
{
    title: 'IT에서 MOBILITY까지',
    subtitle: '최고의 기술과 가치를 제공하는 전력전송 리딩기업',
    contactButton: {
        text: 'INQUIRE',
        url: 'customer/index.html'
    }
}
```

## 메뉴 구조 관리

메뉴 구조는 `MENU_STRUCTURE` 객체로 관리됩니다:

```javascript
const MENU_STRUCTURE = {
    company: {
        title: '회사소개',
        mainUrl: 'company/greeting.html',
        subMenus: [
            { title: 'CEO인사말', url: 'company/greeting3609.html?anchor=content' },
            { title: '기업개요', url: 'company/overview3609.html?anchor=content' },
            // ...
        ]
    },
    // ...
};
```

## 유틸리티 함수

### ComponentLoader 클래스

- `loadComponent(componentName, targetSelector, options)`: 단일 컴포넌트 로드
- `loadComponents(components)`: 여러 컴포넌트 순차 로드
- `reloadComponent(componentName)`: 컴포넌트 재로드
- `reloadAllComponents()`: 모든 컴포넌트 재로드
- `isComponentLoaded(componentName)`: 컴포넌트 로드 상태 확인
- `getLoadedComponents()`: 로드된 컴포넌트 목록 반환

### ComponentGenerator 클래스

- `generateHeader(config)`: 헤더 HTML 생성
- `generateFooter(config)`: 푸터 HTML 생성
- `generateSitemap(config)`: 사이트맵 HTML 생성
- `generateMousePointer(config)`: 마우스 포인터 HTML 생성
- `generateAccessibility(targetId)`: 접근성 HTML 생성
- `generateAllComponents(configs)`: 모든 컴포넌트 생성

## 브라우저 호환성

- ES6+ 지원 브라우저
- Fetch API 지원
- Promise 지원

## 주의사항

1. 컴포넌트 로딩은 비동기적으로 처리됩니다.
2. 컴포넌트 로드 전에 기존 JavaScript 이벤트 바인딩이 필요할 수 있습니다.
3. 설정 변경 후에는 해당 컴포넌트를 재로드해야 합니다.
4. 모든 경로는 프로젝트 루트 기준으로 설정되어야 합니다.

## 예제 페이지

`index-component.html` 파일에서 컴포넌트 시스템 사용 예제를 확인할 수 있습니다.
