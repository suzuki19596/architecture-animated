// ========================================
// ミニマリストローディング
// ========================================
window.addEventListener('load', () => {
    const loader = document.querySelector('.minimal-loader');

    setTimeout(() => {
        loader.classList.add('hidden');
        setTimeout(() => loader.remove(), 800);
    }, 1000);
});

// ========================================
// Intersection Observer設定
// ========================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // パフォーマンス向上
        }
    });
}, observerOptions);

// ========================================
// DOM読み込み完了後の処理
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // リビールアニメーション
    initRevealAnimations();

    // スムーズスクロール
    initSmoothScroll();

    // ヘッダースクロール処理
    initHeaderScroll();

    // フォーム処理
    initFormHandling();

    // パララックス効果（微妙な）
    initSubtleParallax();

    // 画像ホバー効果
    initImageHoverEffects();
});

// ========================================
// リビールアニメーション
// ========================================
function initRevealAnimations() {
    const revealElements = document.querySelectorAll(
        '.reveal-left, .reveal-right, .reveal-fade, .reveal-scale, .reveal-slide'
    );
    revealElements.forEach(el => observer.observe(el));
}

// ========================================
// スムーズスクロール
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 90;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// ヘッダースクロール処理
// ========================================
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const currentScroll = window.pageYOffset;

                if (currentScroll > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }

                ticking = false;
            });

            ticking = true;
        }
    });
}

// ========================================
// フォーム処理
// ========================================
function initFormHandling() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalHTML = submitBtn.innerHTML;

            submitBtn.innerHTML = '<span>送信中...</span>';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = '<span>送信完了</span>';

                setTimeout(() => {
                    alert('お問い合わせありがとうございます。\n担当者より2営業日以内にご連絡いたします。');
                    contactForm.reset();
                    submitBtn.innerHTML = originalHTML;
                    submitBtn.disabled = false;
                }, 1000);
            }, 1500);
        });
    }
}

// ========================================
// 微妙なパララックス効果
// ========================================
function initSubtleParallax() {
    const heroSlide = document.querySelector('.hero-slide');
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;

                // ヒーローセクションの画像に微妙なパララックス
                if (heroSlide && scrolled < window.innerHeight) {
                    const yPos = scrolled * 0.3;
                    heroSlide.style.transform = `translateY(${yPos}px) scale(1.1)`;
                }

                ticking = false;
            });

            ticking = true;
        }
    });
}

// ========================================
// 画像ホバー効果
// ========================================
function initImageHoverEffects() {
    // コンセプト画像のホバー効果
    const conceptImage = document.querySelector('.concept-image');
    if (conceptImage) {
        const img = conceptImage.querySelector('img');

        conceptImage.addEventListener('mouseenter', () => {
            conceptImage.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    }

    // 実績アイテムのスタッガーホバー
    const workItems = document.querySelectorAll('.work-item');
    workItems.forEach((item, index) => {
        item.addEventListener('mouseenter', () => {
            // 隣接する要素に微妙な影響を与える
            if (workItems[index + 1]) {
                workItems[index + 1].style.transform = 'scale(0.98)';
                workItems[index + 1].style.transition = 'transform 0.3s ease';
            }
            if (workItems[index - 1]) {
                workItems[index - 1].style.transform = 'scale(0.98)';
                workItems[index - 1].style.transition = 'transform 0.3s ease';
            }
        });

        item.addEventListener('mouseleave', () => {
            if (workItems[index + 1]) {
                workItems[index + 1].style.transform = '';
            }
            if (workItems[index - 1]) {
                workItems[index - 1].style.transform = '';
            }
        });
    });
}

// ========================================
// 画像遅延読み込み
// ========================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// 遅延読み込み初期化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLazyLoading);
} else {
    initLazyLoading();
}

// ========================================
// スクロール進行インジケーター（ミニマリスト）
// ========================================
function initScrollProgressIndicator() {
    // 細いラインでスクロール進捗を表示
    const progressLine = document.createElement('div');
    progressLine.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 1px;
        background: var(--gold);
        z-index: 10001;
        transition: width 0.1s linear;
    `;
    document.body.appendChild(progressLine);

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
                const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                const scrolled = (winScroll / height) * 100;
                progressLine.style.width = scrolled + '%';
                ticking = false;
            });
            ticking = true;
        }
    });
}

// スクロール進行インジケーター初期化
initScrollProgressIndicator();
