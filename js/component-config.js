/**
 * Component Configuration
 * 컴포넌트 설정 및 메뉴 구조를 관리하는 설정 파일
 */

// 메뉴 구조 정의
const MENU_STRUCTURE = {
    company: {
        title: '회사소개',
        mainUrl: 'company/greeting.html',
        subMenus: [
            { title: 'CEO인사말', url: 'company/greeting3609.html?anchor=content' },
            { title: '기업개요', url: 'company/overview3609.html?anchor=content' },
            { title: '연혁', url: 'company/history3609.html?anchor=content' },
            { title: '사업장소개', url: 'company/office_korea3609.html?anchor=content' },
            { title: 'CI', url: 'company/ci3609.html?anchor=content' }
        ]
    },
    product: {
        title: '제품소개',
        mainUrl: 'product/receipt_rx.html',
        subMenus: [
            { title: 'IT', url: 'product/receipt_rx3609.html?anchor=content' },
            { title: 'Automotive', url: 'product/power_control3609.html?anchor=content' },
            { title: 'Home Appliance', url: 'product/ki_standard3609.html?anchor=content' }
        ]
    },
    ir: {
        title: 'IR',
        mainUrl: 'ir/financial_info.html',
        subMenus: [
            { title: '재무정보', url: 'ir/financial_info3609.html?anchor=content' },
            { title: '공시정보', url: 'ir/public_info3609.html?anchor=content' },
            { title: 'IR자료실', url: 'ir/ir3609.html?anchor=content' }
        ]
    },
    pr: {
        title: 'PR',
        mainUrl: 'pr/news.html',
        subMenus: [
            { title: '뉴스', url: 'pr/news3609.html?anchor=content' },
            { title: '홍보갤러리', url: 'pr/gallery3609.html?anchor=content' }
        ]
    },
    recruit: {
        title: '채용정보',
        mainUrl: 'recruit/guide.html',
        subMenus: [
            { title: '인사제도', url: 'recruit/guide3609.html?anchor=content' },
            { title: '채용절차', url: 'recruit/process3609.html?anchor=content' },
            { title: '채용공고', url: 'recruit/recruit3609.html?anchor=content' }
        ]
    },
    ethical: {
        title: '윤리경영',
        mainUrl: 'ethical/ethical.html',
        subMenus: [
            { title: '임직원 행동지침', url: 'ethical/ethical3609.html?anchor=content' },
            { title: '신고서 작성', url: 'ethical/declaration_write3609.html?anchor=content' },
            { title: '신고서 확인', url: 'ethical/declaration_check3609.html?anchor=content' },
            { title: '분쟁 광물 관리 정책', url: 'ethical/mineral3609.html?anchor=content' },
            { title: '실천사항', url: 'ethical/practice3609.html?anchor=content' }
        ]
    },
    customer: {
        title: '고객센터',
        mainUrl: 'customer/inquiry.html',
        subMenus: [
            { title: '문의하기', url: 'customer/inquiry3609.html?anchor=content' }
        ]
    }
};

// 회사 정보 설정
const COMPANY_INFO = {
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
};

// 패밀리 사이트 설정
const FAMILY_SITES = [
    {
        name: '켐트로닉스',
        url: 'http://chemtronics.co.kr/kr/index.php'
    },
    {
        name: '자율주행사업',
        url: 'http://chemtronics-automateddriving.co.kr/'
    },
    {
        name: '비욘드아이',
        url: 'http://www.beyondi.co.kr/kr/index.php'
    }
];

// 언어 설정
const LANGUAGES = [
    {
        code: 'ko',
        name: 'KR',
        url: 'index.html'
    },
    {
        code: 'en',
        name: 'EN',
        url: 'https://www.ewits.co.kr/en/'
    }
];

// 사이트맵 설정
const SITEMAP_CONFIG = {
    title: 'IT에서 MOBILITY까지',
    subtitle: '최고의 기술과 가치를 제공하는 전력전송 리딩기업',
    contactButton: {
        text: 'INQUIRE',
        url: 'customer/index.html'
    }
};

// 컴포넌트 기본 설정
const COMPONENT_CONFIG = {
    // 헤더 설정
    header: {
        logo: {
            ori: 'images/common/logo.png',
            color: 'images/common/logo_c.png',
            alt: '위츠'
        },
        languages: LANGUAGES,
        menuStructure: MENU_STRUCTURE
    },
    
    // 푸터 설정
    footer: {
        companyInfo: COMPANY_INFO,
        familySites: FAMILY_SITES,
        privacyUrl: 'privacy/index.html',
        contactUrl: 'customer/index.html'
    },
    
    // 사이트맵 설정
    sitemap: SITEMAP_CONFIG,
    
    // 마우스 포인터 설정
    mousePointer: {
        viewMore: {
            image: 'images/common/mouse_pointer_bg.png',
            alt: 'view more'
        },
        inquiry: {
            image: 'images/common/mouse_pointer_bg2.png',
            alt: 'Online Inquiry'
        }
    }
};

// 전역으로 설정 객체 노출
window.COMPONENT_CONFIG = COMPONENT_CONFIG;
window.MENU_STRUCTURE = MENU_STRUCTURE;
