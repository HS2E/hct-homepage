/**
 * Component Loader
 * 동적으로 HTML 컴포넌트를 로드하고 관리하는 유틸리티
 */
class ComponentLoader {
    constructor() {
        this.components = new Map();
        this.loadedComponents = new Set();
    }

    /**
     * 컴포넌트를 로드합니다
     * @param {string} componentName - 컴포넌트 이름
     * @param {string} targetSelector - 삽입할 대상 선택자
     * @param {Object} options - 옵션 객체
     */
    async loadComponent(componentName, targetSelector, options = {}) {
        try {
            // 이미 로드된 컴포넌트인지 확인
            if (this.loadedComponents.has(componentName)) {
                console.log(`Component ${componentName} is already loaded`);
                return;
            }

            // 컴포넌트 파일 경로
            const componentPath = `components/${componentName}.html`;
            
            // 컴포넌트 HTML 로드
            const response = await fetch(componentPath);
            if (!response.ok) {
                throw new Error(`Failed to load component: ${componentName}`);
            }
            
            let html = await response.text();
            
            // 옵션에 따른 템플릿 변수 치환
            if (options.variables) {
                html = this.replaceTemplateVariables(html, options.variables);
            }
            
            // 대상 요소에 삽입
            const targetElement = document.querySelector(targetSelector);
            if (!targetElement) {
                throw new Error(`Target element not found: ${targetSelector}`);
            }
            
            targetElement.innerHTML = html;
            
            // 로드된 컴포넌트 기록
            this.loadedComponents.add(componentName);
            this.components.set(componentName, {
                target: targetSelector,
                options: options
            });
            
            // 컴포넌트 로드 후 콜백 실행
            if (options.onLoad) {
                options.onLoad();
            }
            
            console.log(`Component ${componentName} loaded successfully`);
            
        } catch (error) {
            console.error(`Error loading component ${componentName}:`, error);
        }
    }

    /**
     * 템플릿 변수를 치환합니다
     * @param {string} html - HTML 문자열
     * @param {Object} variables - 치환할 변수들
     * @returns {string} 치환된 HTML
     */
    replaceTemplateVariables(html, variables) {
        return html.replace(/\{\{(\w+)\}\}/g, (match, key) => {
            return variables[key] || match;
        });
    }

    /**
     * 여러 컴포넌트를 순차적으로 로드합니다
     * @param {Array} components - 컴포넌트 배열
     */
    async loadComponents(components) {
        for (const component of components) {
            await this.loadComponent(
                component.name,
                component.target,
                component.options
            );
        }
    }

    /**
     * 컴포넌트를 다시 로드합니다
     * @param {string} componentName - 컴포넌트 이름
     */
    async reloadComponent(componentName) {
        const component = this.components.get(componentName);
        if (component) {
            this.loadedComponents.delete(componentName);
            await this.loadComponent(componentName, component.target, component.options);
        }
    }

    /**
     * 모든 컴포넌트를 다시 로드합니다
     */
    async reloadAllComponents() {
        const components = Array.from(this.components.entries());
        this.loadedComponents.clear();
        
        for (const [name, config] of components) {
            await this.loadComponent(name, config.target, config.options);
        }
    }

    /**
     * 컴포넌트가 로드되었는지 확인합니다
     * @param {string} componentName - 컴포넌트 이름
     * @returns {boolean} 로드 여부
     */
    isComponentLoaded(componentName) {
        return this.loadedComponents.has(componentName);
    }

    /**
     * 로드된 모든 컴포넌트 목록을 반환합니다
     * @returns {Array} 컴포넌트 목록
     */
    getLoadedComponents() {
        return Array.from(this.loadedComponents);
    }
}

// 전역 인스턴스 생성
window.componentLoader = new ComponentLoader();

// 페이지 로드 시 기본 컴포넌트들 로드
document.addEventListener('DOMContentLoaded', async function() {
    // 기본 컴포넌트들 로드
    await window.componentLoader.loadComponents([
        {
            name: 'accessibility',
            target: 'body',
            options: {
                onLoad: function() {
                    // 접근성 컴포넌트 로드 후 실행할 코드
                }
            }
        },
        {
            name: 'header',
            target: '#header-placeholder',
            options: {
                onLoad: function() {
                    // 헤더 컴포넌트 로드 후 실행할 코드
                    console.log('Header component loaded');
                }
            }
        },
        {
            name: 'footer',
            target: '#footer-placeholder',
            options: {
                onLoad: function() {
                    // 푸터 컴포넌트 로드 후 실행할 코드
                    console.log('Footer component loaded');
                }
            }
        },
        {
            name: 'sitemap',
            target: '#sitemap-placeholder',
            options: {
                onLoad: function() {
                    // 사이트맵 컴포넌트 로드 후 실행할 코드
                    console.log('Sitemap component loaded');
                }
            }
        },
        {
            name: 'mouse-pointer',
            target: '#mouse-pointer-placeholder',
            options: {
                onLoad: function() {
                    // 마우스 포인터 컴포넌트 로드 후 실행할 코드
                    console.log('Mouse pointer component loaded');
                }
            }
        }
    ]);
});
