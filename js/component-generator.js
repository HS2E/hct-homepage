/**
 * Component Generator
 * 설정을 기반으로 컴포넌트를 동적으로 생성하는 유틸리티
 */
class ComponentGenerator {
    constructor() {
        this.config = window.COMPONENT_CONFIG || {};
    }

    /**
     * 헤더 컴포넌트 HTML을 생성합니다
     * @param {Object} config - 헤더 설정
     * @returns {string} 헤더 HTML
     */
    generateHeader(config = {}) {
        const headerConfig = { ...this.config.header, ...config };
        const { logo, languages, menuStructure } = headerConfig;

        return `
            <header id="header" class="top-fixed-object">
                <div class="gnb-overlay-bg"></div>
                <div id="headerInnerWrap">
                    <!-- ****************** 헤더상단 ********************** -->
                    <div id="headerInner" class="area-wide">
                        <h1 class="logo">
                            <a href="index.html" title="to home">
                                <img class="ori" src="${logo.ori}" alt="${logo.alt}" />
                                <img class="color" src="${logo.color}" alt="${logo.alt}" />
                            </a>
                        </h1>
                        <div class="header-util-box">
                            <!-- 외국어선택 -->
                            <div class="header-lang cm-drop-menu-box-JS" data-drop-event="click">
                                <button class="lang-open-btn cm-drop-open-btn-JS"><i class="xi-globus"></i></button>
                                <ul id="headerLangList" class="cm-drop-list-JS">
                                    ${languages.map(lang => `
                                        <li><a href="${lang.url}">${lang.name}</a></li>
                                    `).join('')}
                                </ul>
                            </div>
                            <!-- 사이트맵 -->
                            <button class="sitemap-line-btn cm-sitemap-open-btn" title="Open the sitemap">
                                <span class="line line1"></span><span class="line line2"></span><span class="line line3"></span>
                            </button>
                        </div>
                    </div>
                    <!-- ****************** GNB ********************** -->
                    <!-- GNB PC  -->
                    <nav id="gnb" class="total-menu">
                        <h2 class="blind">Menu</h2>
                        <div id="gnbBg"></div>
                        <ul class="clearfix area">
                            ${this.generateMenuItems(menuStructure)}
                        </ul>
                    </nav>
                </div>
                <!-- GNB Mobile -->
                <button class="nav-open-btn" title="Menu Open">
                    <span class="line line1"></span><span class="line line2"></span><span class="line line3"></span>
                </button>
                <div class="gnb-overlay-bg-m"></div>
                <nav id="gnbM" class="gnb-style-basic">
                    <h2 class="blind">Menu</h2>
                    <div class="gnb-navigation-wrapper">
                        <div class="gnb-navigation-inner">
                            <ul id="navigation" data-menu-clone="true"></ul>
                        </div>
                    </div>
                </nav>
            </header>
        `;
    }

    /**
     * 메뉴 아이템들을 생성합니다
     * @param {Object} menuStructure - 메뉴 구조
     * @returns {string} 메뉴 HTML
     */
    generateMenuItems(menuStructure) {
        const menuKeys = Object.keys(menuStructure);
        return menuKeys.map((key, index) => {
            const menu = menuStructure[key];
            const className = `gnb${index + 1}`;
            
            return `
                <li class="${className}">
                    <a href="${menu.mainUrl}">${menu.title}</a>
                    <div class="gnb-2dep">
                        <ul>
                            ${menu.subMenus.map(subMenu => `
                                <li><a href="${subMenu.url}"><span>${subMenu.title}</span></a></li>
                            `).join('')}
                        </ul>
                    </div>
                </li>
            `;
        }).join('');
    }

    /**
     * 푸터 컴포넌트 HTML을 생성합니다
     * @param {Object} config - 푸터 설정
     * @returns {string} 푸터 HTML
     */
    generateFooter(config = {}) {
        const footerConfig = { ...this.config.footer, ...config };
        const { companyInfo, familySites, privacyUrl, contactUrl } = footerConfig;

        return `
            <footer id="footer">
                <!-- 푸터 상단 -->
                <article id="footerInner" class="area-wide clearfix">
                    <!-- 푸터상단 왼쪽 -->
                    <div class="footer-left-con">
                        <div class="footer-address-info-box">
                            <h5 class="tit">${companyInfo.headquarters.title}</h5>
                            <dl class="footer-address-list">
                                <dt>Address</dt>
                                <dd>${companyInfo.headquarters.address}</dd>
                            </dl>
                            <dl class="footer-address-list">
                                <dt>Tel</dt>
                                <dd>${companyInfo.headquarters.tel.general}<br>${companyInfo.headquarters.tel.ir}</dd>
                            </dl>
                            <dl class="footer-address-list">
                                <dt>Fax</dt>
                                <dd>${companyInfo.headquarters.fax}</dd>
                            </dl>
                            <dl class="footer-address-list">
                                <dt>E-mail</dt>
                                <dd>${companyInfo.headquarters.email.hr} <br />${companyInfo.headquarters.email.ir}</dd>
                            </dl>
                            <div class="footer-copyright pc-ver">&copy; WITS. All rights reserved.</div>
                        </div>
                        <div class="footer-address-info-box">
                            <h5 class="tit">${companyInfo.researchCenter.title}</h5>
                            <p class="footer-address-txt">${companyInfo.researchCenter.address}</p>
                            <ul class="foot-menu clearfix">
                                <li><a href="${privacyUrl}" class="cm-modal-open-btn">개인정보 처리방침 <i class="xi-external-link"></i></a></li>
                            </ul>
                        </div>
                    </div>
                    <!-- 푸터상단 오른쪽 -->
                    <div class="footer-right-con">
                        <a href="${contactUrl}" class="footer-contact-btn">Contact Us <i class="xi-pen"></i></a>
                        <div class="family-site-box cm-drop-menu-box-JS" data-drop-event="click">
                            <button class="family-site-open-btn cm-drop-open-btn-JS">Family Site </button>
                            <ul id="footerFamilyList" class="family-site-list cm-drop-list-JS">
                                ${familySites.map(site => `
                                    <li><a href="${site.url}" target="_blank" title="새창으로열기">${site.name}</a></li>
                                `).join('')}
                            </ul>
                        </div>
                        <div class="footer-copyright m-ver">&copy; WITS. All rights reserved.</div>
                    </div>
                </article>
                <button class="to-top-btn"><em class="blind">TOP</em><i class="xi-arrow-up"></i></button>
            </footer>
        `;
    }

    /**
     * 사이트맵 컴포넌트 HTML을 생성합니다
     * @param {Object} config - 사이트맵 설정
     * @returns {string} 사이트맵 HTML
     */
    generateSitemap(config = {}) {
        const sitemapConfig = { ...this.config.sitemap, ...config };
        const { title, subtitle, contactButton } = sitemapConfig;

        return `
            <section id="siteMapCon08" class="cm-sitemap-wrapper sitemap-toggle-JS">
                <div class="cm-sitemap-container cm-sitemap-container-08">
                    <div class="sitemap-bg cm-sitemap-bg"></div>
                    <div class="cm-sitemap-inner-con">
                        <section class="cm-sitemap-area-con area-box">
                            <div class="sitemap-modal-tit-con-08 cm-modal-tit-con">
                                <div class="sitemap-tit-box">
                                    <h4 class="tit sitemap-effect-y">${title}</h4>
                                    <p class="txt sitemap-effect-y">${subtitle}</p>
                                </div>
                                
                                <div class="sitemap-btn-box sitemap-effect-y">
                                    <a href="${contactButton.url}" class="sitemap-btn-style btn-type02"><span>${contactButton.text} <i class="xi-external-link"></i></span></a>
                                </div>
                            </div>
                            <article class="sitemap-wrapper-style sitemap-wrapper-style08"></article>
                        </section>
                    </div>
                </div>
            </section>
        `;
    }

    /**
     * 마우스 포인터 컴포넌트 HTML을 생성합니다
     * @param {Object} config - 마우스 포인터 설정
     * @returns {string} 마우스 포인터 HTML
     */
    generateMousePointer(config = {}) {
        const pointerConfig = { ...this.config.mousePointer, ...config };
        const { viewMore, inquiry } = pointerConfig;

        return `
            <div class="mouse-pointer">
                <div class="pointer-circle"><img src="${viewMore.image}" alt="${viewMore.alt}"></div>
                <span class="pointer-txt"><i class="xi-arrow-right"></i></span>
                <div class="pointer-circle2"><img src="${inquiry.image}" alt="${inquiry.alt}"></div>
                <span class="pointer-txt2"><i class="xi-border-color"></i></span>
                <div class="drag-circle"></div>
            </div>
        `;
    }

    /**
     * 접근성 컴포넌트 HTML을 생성합니다
     * @param {string} targetId - 이동할 대상 ID
     * @returns {string} 접근성 HTML
     */
    generateAccessibility(targetId = '#mainVisual') {
        return `
            <div class="cm-accessibility">
                <a href="${targetId}">본문바로가기</a>
            </div>
        `;
    }

    /**
     * 모든 컴포넌트를 한 번에 생성합니다
     * @param {Object} configs - 각 컴포넌트별 설정
     * @returns {Object} 생성된 컴포넌트들
     */
    generateAllComponents(configs = {}) {
        return {
            header: this.generateHeader(configs.header),
            footer: this.generateFooter(configs.footer),
            sitemap: this.generateSitemap(configs.sitemap),
            mousePointer: this.generateMousePointer(configs.mousePointer),
            accessibility: this.generateAccessibility(configs.accessibility?.targetId)
        };
    }
}

// 전역 인스턴스 생성
window.componentGenerator = new ComponentGenerator();
