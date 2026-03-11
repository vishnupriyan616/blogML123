// app.js - Logical 3D Interactive Blog Logic

document.addEventListener('DOMContentLoaded', () => {
    // === DOM Elements ===
    const app = document.getElementById('app');

    // Search elements
    const searchTrigger = document.getElementById('search-trigger');
    const searchOverlay = document.getElementById('search-overlay');
    const closeSearch = document.getElementById('close-search');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    // === Search Functionality ===
    searchTrigger.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        searchInput.focus();
        document.body.style.overflow = 'hidden';
    });

    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
        document.body.style.overflow = 'auto';
    });

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length < 2) {
            searchResults.innerHTML = '';
            return;
        }

        const filtered = articles.filter(article =>
            article.title.toLowerCase().includes(query) ||
            article.description.toLowerCase().includes(query)
        );

        if (filtered.length > 0) {
            searchResults.innerHTML = filtered.map(item => `
                <div class="search-result-item">
                    <a href="#article/${item.id}" onclick="document.getElementById('close-search').click()">${item.title}</a>
                </div>
            `).join('');
        } else {
            searchResults.innerHTML = '<p style="color: rgba(255,255,255,0.5); margin-top: 20px;">No articles found.</p>';
        }
    });

    // === 3D Carousel Logic Setup ===
    // This is called after the home view is generated
    const initCarousel = () => {
        const slides = document.querySelectorAll('.carousel-slide');
        const prevBtn = document.getElementById('c-prev');
        const nextBtn = document.getElementById('c-next');

        if (!slides.length) return;

        let currentIndex = 0;

        const updateCarousel = () => {
            slides.forEach((slide, index) => {
                slide.className = 'carousel-slide'; // reset

                if (index === currentIndex) {
                    slide.classList.add('active');
                } else if (index === currentIndex - 1 || (currentIndex === 0 && index === slides.length - 1)) {
                    slide.classList.add('prev');
                } else if (index === currentIndex + 1 || (currentIndex === slides.length - 1 && index === 0)) {
                    slide.classList.add('next');
                } else {
                    slide.classList.add('hidden');
                }
            });
        };

        // Initialize state
        updateCarousel();

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex === 0) ? slides.length - 1 : currentIndex - 1;
                updateCarousel();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
                updateCarousel();
            });
        }

        // Add click events to slides to navigate or open article
        slides.forEach((slide, index) => {
            slide.addEventListener('click', () => {
                if (slide.classList.contains('active')) {
                    // Navigate to article
                    const id = slide.getAttribute('data-id');
                    window.location.hash = `#article/${id}`;
                } else {
                    // Bring to front
                    currentIndex = index;
                    updateCarousel();
                }
            });
        });
    };

    // === Data Rendering Methods ===

    const renderHome = () => {
        // We use the first 4 articles for the 3D Carousel
        const carouselArticles = articles.slice(0, 4);

        const html = `
            <div class="glow-bg"></div>
            
            <section class="hero-section fade-in">
                <div class="container">
                    <div class="hero-text">
                        <h1>Logical <span>AI Insights</span> for the Modern Bank.</h1>
                        <p>Discover real-world applications of conversational AI securely scaling digital banking and automating wealth management directly.</p>
                        <a href="#blog" class="btn btn-primary">Browse All Articles</a>
                    </div>
                    
                    <!-- 3D Feature Carousel -->
                    <div class="carousel-container">
                        ${carouselArticles.map((art, idx) => `
                            <div class="carousel-slide" data-id="${art.id}">
                                <div class="c-img-wrapper">
                                    <img src="${art.imageUrl}" alt="${art.title}">
                                </div>
                                <div class="c-content">
                                    <span class="c-category">${art.category}</span>
                                    <h3 class="c-title">${art.title}</h3>
                                    <p class="c-desc">${art.description.substring(0, 80)}...</p>
                                    <span style="color:var(--accent-light); font-weight: 500; font-size:0.9rem; margin-top: 15px;">Read Article &rarr;</span>
                                </div>
                            </div>
                        `).join('')}
                        
                        <div class="carousel-controls">
                            <button class="c-btn" id="c-prev"><i class="fas fa-chevron-left"></i></button>
                            <button class="c-btn" id="c-next"><i class="fas fa-chevron-right"></i></button>
                        </div>
                    </div>
                </div>
            </section>

            <section class="page-section" style="background: rgba(255,255,255,0.01);">
                <div class="container">
                    <div class="section-title fade-in">
                        <h2>Banking Frameworks</h2>
                        <p>How banking institutions apply artificial intelligence safely and dynamically today.</p>
                    </div>
                    
                    <!-- 3D Interactive Hover Panels -->
                    <div class="panel-grid fade-in">
                        ${[
                { i: 'fa-bolt', t: 'Instant Resolution', d: 'Automating Tier-1 support with 95% accuracy using trained LLM endpoints.' },
                { i: 'fa-shield-halved', t: 'Automated Compliance', d: 'Applying machine learning directly to audit logs to flag anomalous actions.' },
                { i: 'fa-chart-network', t: 'Robo-Advising', d: 'Utilizing AI to autonomously balance wealth management pipelines live.' }
            ].map(feature => `
                            <!-- Using Vanilla-Tilt via data attributes -->
                            <div class="panel-card logic-tilt" data-tilt data-tilt-max="15" data-tilt-speed="400" data-tilt-glare="true" data-tilt-max-glare="0.2">
                                <div class="p-icon"><i class="fas ${feature.i}"></i></div>
                                <div class="p-content">
                                    <h3>${feature.t}</h3>
                                    <p>${feature.d}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
        `;
        return html;
    };

    const renderBlog = () => {
        const renderGrid = (filter) => {
            const list = filter === 'All' ? articles : articles.filter(a => a.category === filter);
            return list.map(art => `
                <div class="article-card logic-tilt fade-in" data-tilt data-tilt-max="10" data-tilt-speed="400" data-tilt-glare="true" data-tilt-max-glare="0.1">
                    <div class="a-img-box">
                        <img src="${art.imageUrl}" alt="${art.title}">
                    </div>
                    <div class="a-details">
                        <div class="a-meta">
                            <span class="a-cat">${art.category}</span>
                            <span>${art.date}</span>
                        </div>
                        <h3>${art.title}</h3>
                        <p>${art.description.substring(0, 100)}...</p>
                        <a href="#article/${art.id}" class="a-link">Read Full Outline <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
            `).join('');
        };

        const generateFilters = () => {
            const filterCategories = ['All', ...categories];
            return filterCategories.map(cat => `
                <button class="filter-btn" data-filter="${cat}">${cat}</button>
            `).join('');
        };

        return `
            <div class="glow-bg" style="top: -200px; left: -200px;"></div>
            <div class="container page-section fade-in">
                <div class="section-title">
                    <h2>Latest Articles</h2>
                    <p>Analytical perspectives on integrating ML infrastructure within the fintech space.</p>
                </div>
                
                <div class="blog-filters" id="blog-filters">
                    ${generateFilters()}
                </div>
                
                <div class="panel-grid" id="blog-grid-container">
                    ${renderGrid('All')}
                </div>
            </div>
        `;
    };

    const initBlogFilters = () => {
        const filterContainer = document.getElementById('blog-filters');
        const gridContainer = document.getElementById('blog-grid-container');

        if (filterContainer && gridContainer) {
            // set active on first
            const buttons = filterContainer.querySelectorAll('.filter-btn');
            if (buttons.length > 0) buttons[0].classList.add('active');

            buttons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    buttons.forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');

                    const filter = e.target.getAttribute('data-filter');

                    const list = filter === 'All' ? articles : articles.filter(a => a.category === filter);

                    gridContainer.innerHTML = list.map(art => `
                        <div class="article-card logic-tilt fade-in" data-tilt data-tilt-max="10" data-tilt-speed="400" data-tilt-glare="true" data-tilt-max-glare="0.1">
                            <div class="a-img-box">
                                <img src="${art.imageUrl}" alt="${art.title}">
                            </div>
                            <div class="a-details">
                                <div class="a-meta">
                                    <span class="a-cat">${art.category}</span>
                                    <span>${art.date}</span>
                                </div>
                                <h3>${art.title}</h3>
                                <p>${art.description.substring(0, 100)}...</p>
                                <a href="#article/${art.id}" class="a-link">Read Full Outline <i class="fas fa-arrow-right"></i></a>
                            </div>
                        </div>
                    `).join('');

                    // Reinitialize tilt for newly injected elements
                    VanillaTilt.init(document.querySelectorAll(".logic-tilt"));
                });
            });
        }
    };

    const renderArticle = (id) => {
        const article = articles.find(a => a.id === id);
        if (!article) return `<div class="container page-section"><h2>404 - Not Found</h2></div>`;

        return `
            <article class="single-article page-section fade-in">
                <div class="art-header">
                    <span class="art-badge">${article.category}</span>
                    <h1>${article.title}</h1>
                    <div class="art-meta">
                        <span><i class="fas fa-user" style="color:var(--accent-light);"></i> ${article.author}</span>
                        <span><i class="fas fa-calendar" style="color:var(--accent-light);"></i> ${article.date}</span>
                    </div>
                </div>
                
                <div class="art-hero">
                    <img src="${article.imageUrl}" alt="${article.title}">
                </div>
                
                <div class="art-content">
                    ${article.content}
                </div>
                
                <div style="margin-top: 60px; text-align: center;">
                    <a href="#blog" class="btn btn-primary">&larr; Back to Blog</a>
                </div>
            </article>
        `;
    };

    const renderContact = () => `
        <div class="container page-section fade-in">
            <div class="section-title">
                <h2>Contact Architecture</h2>
                <p>Reach out to discuss systemic AI implementations in standard banking.</p>
            </div>
            
            <div class="glass-box" style="max-width: 700px; margin: 0 auto;">
                <form>
                    <div class="form-group">
                        <label>Business Name</label>
                        <input type="text" class="form-control" placeholder="Company Inc.">
                    </div>
                    <div class="form-group">
                        <label>System Email</label>
                        <input type="email" class="form-control" placeholder="admin@domain.com">
                    </div>
                    <div class="form-group">
                        <label>Implementation Inquiry</label>
                        <textarea class="form-control" rows="5" placeholder="Define your requirements..."></textarea>
                    </div>
                    <button type="button" class="btn btn-solid" style="width: 100%;">Initialize Request</button>
                </form>
            </div>
        </div>
    `;

    const renderAbout = () => `
        <div class="container page-section fade-in">
            <div class="section-title">
                <h2>System Overview</h2>
                <p>Decoding exactly how natural language layers optimize financial operations.</p>
            </div>
            <div class="glass-box">
                <h3 style="margin-bottom: 20px; font-family: var(--font-heading); font-size: 1.8rem; color: var(--text-white);">The Purpose of FinAIPulse</h3>
                <p style="margin-bottom: 20px; font-size: 1.1rem; color: var(--text-light);">We strip away the hype surrounding generalized AI to focus purely on programmatic, logical implementations in banking workflows. Conversational UI is rapidly replacing legacy portal systems, enabling drastically reduced operational costs and highly granular financial wellness checks for users.</p>
                <p style="font-size: 1.1rem; color: var(--text-light);">Our articles breakdown structural design choices, compliance boundaries, and security architectures needed to scale these next-generation fintech interfaces.</p>
            </div>
        </div>
    `;

    // === Core Router ===
    const router = () => {
        const hash = window.location.hash.slice(1) || 'home';

        if (hash.startsWith('article/')) {
            const id = hash.split('/')[1];
            app.innerHTML = renderArticle(id);
        } else {
            switch (hash) {
                case 'home':
                    app.innerHTML = renderHome();
                    initCarousel();
                    break;
                case 'blog':
                    app.innerHTML = renderBlog();
                    initBlogFilters();
                    break;
                case 'about':
                    app.innerHTML = renderAbout();
                    break;
                case 'contact':
                    app.innerHTML = renderContact();
                    break;
                default:
                    app.innerHTML = renderHome();
                    initCarousel();
            }
        }

        // Initialize any Tilt layouts dynamically parsed into the DOM
        if (typeof VanillaTilt !== 'undefined') {
            VanillaTilt.init(document.querySelectorAll(".logic-tilt"));
        }

        // Update Nav Menu UI
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${hash.split('/')[0]}"]`);
        if (activeLink) activeLink.classList.add('active');

        // Scroll to top cleanly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', router);
    router();
});
