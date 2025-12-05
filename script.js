const blogPosts = [
    {
        id: 1,
        title: "The Future of Web Development in 2025",
        excerpt: "Explore the cutting-edge technologies and frameworks that are shaping the future of web development.",
        content: `
            <p>The web development landscape is evolving at an unprecedented pace. As we move through 2025, several key trends are emerging that will define how we build and interact with web applications.</p>
            
            <p>One of the most significant shifts is the rise of AI-powered development tools. These tools are not just autocomplete on steroids; they're intelligent assistants that understand context, suggest optimal solutions, and even generate entire components based on natural language descriptions.</p>
            
            <p>Another major trend is the continued evolution of JavaScript frameworks. While React, Vue, and Angular remain popular, newer frameworks like Solid.js and Qwik are gaining traction by offering better performance and developer experience. The focus is shifting from just building fast applications to building applications that are fast by default.</p>
            
            <p>WebAssembly is also coming into its own, enabling developers to run high-performance code in the browser. This opens up possibilities for complex applications like video editors, 3D modeling tools, and even games to run entirely in the browser without sacrificing performance.</p>
            
            <p>The future of web development is bright, with innovations in performance, developer experience, and capabilities. As developers, staying curious and adaptable will be key to thriving in this dynamic landscape.</p>
        `,
        category: "technology",
        author: "Sarah Chen",
        date: "Dec 1, 2025",
        readTime: "5 min read",
        image: "blog-1.jpg"
    },
    {
        id: 2,
        title: "Mastering Modern CSS: Grid and Flexbox",
        excerpt: "Learn how to create responsive layouts with CSS Grid and Flexbox, the two most powerful layout systems.",
        content: `
            <p>CSS has come a long way from the days of float-based layouts and table hacks. Today, we have two incredibly powerful layout systems at our disposal: CSS Grid and Flexbox. Understanding when and how to use each is crucial for modern web development.</p>
            
            <p>Flexbox excels at one-dimensional layouts. Whether you're arranging items in a row or a column, Flexbox provides intuitive controls for alignment, spacing, and distribution. It's perfect for navigation bars, card layouts, and any scenario where you need to arrange items along a single axis.</p>
            
            <p>CSS Grid, on the other hand, is designed for two-dimensional layouts. It allows you to create complex grid structures with precise control over both rows and columns. Grid is ideal for page layouts, image galleries, and any design that requires items to align in both directions.</p>
            
            <p>The real power comes from combining both. Use Grid for your overall page structure and Flexbox for the components within each grid cell. This approach gives you maximum flexibility and control over your layouts.</p>
            
            <p>Modern CSS also includes features like CSS Custom Properties (variables), which make it easier to maintain consistent designs and create dynamic themes. The combination of these tools enables developers to create stunning, responsive designs with less code and better maintainability.</p>
        `,
        category: "design",
        author: "Mike Johnson",
        date: "Nov 28, 2025",
        readTime: "7 min read",
        image: "blog-2.jpg"
    },
    {
        id: 3,
        title: "Building Scalable APIs with Node.js",
        excerpt: "Best practices for designing and implementing RESTful APIs that can handle millions of requests.",
        content: `
            <p>Building a scalable API is about more than just writing code that works. It's about creating a system that can grow with your application, handle increasing loads, and remain maintainable over time.</p>
            
            <p>The foundation of a scalable API starts with good architecture. Following RESTful principles ensures your API is intuitive and predictable. Use proper HTTP methods (GET, POST, PUT, DELETE), meaningful status codes, and consistent naming conventions for your endpoints.</p>
            
            <p>Performance optimization is crucial. Implement caching strategies using Redis or similar tools to reduce database load. Use database indexing wisely, and consider implementing pagination for endpoints that return large datasets. Connection pooling can significantly improve database performance under high load.</p>
            
            <p>Security should never be an afterthought. Implement proper authentication and authorization using JWT tokens or OAuth. Always validate and sanitize input data to prevent injection attacks. Use HTTPS in production and implement rate limiting to prevent abuse.</p>
            
            <p>Monitoring and logging are essential for maintaining a production API. Tools like PM2, New Relic, or custom logging solutions help you identify bottlenecks and issues before they become critical. Set up alerts for unusual patterns or errors.</p>
            
            <p>Finally, document your API thoroughly. Good documentation makes it easier for other developers to use your API and reduces support overhead. Tools like Swagger or Postman can help you create interactive, up-to-date documentation.</p>
        `,
        category: "development",
        author: "Alex Rivera",
        date: "Nov 25, 2025",
        readTime: "8 min read",
        image: "blog-3.jpg"
    },
    {
        id: 4,
        title: "AI and Machine Learning in Web Apps",
        excerpt: "Integrating AI capabilities into your web applications to create smarter, more personalized experiences.",
        content: `
            <p>Artificial Intelligence and Machine Learning are no longer confined to research labs and tech giants. Today's web developers have access to powerful AI tools and APIs that can be integrated into web applications with relative ease.</p>
            
            <p>One of the most accessible entry points is using pre-trained models through APIs. Services like OpenAI's GPT models, Google's Vision API, and AWS Rekognition allow you to add sophisticated AI capabilities without needing deep ML expertise. You can implement features like natural language processing, image recognition, and sentiment analysis with just a few API calls.</p>
            
            <p>For more control, TensorFlow.js brings machine learning directly to the browser. You can run pre-trained models or even train models client-side. This opens up possibilities for privacy-preserving AI applications where sensitive data never leaves the user's device.</p>
            
            <p>Personalization is one of the most valuable applications of AI in web apps. By analyzing user behavior and preferences, you can create adaptive interfaces that improve over time. Recommendation systems, content filtering, and predictive search are all powered by machine learning algorithms.</p>
            
            <p>However, with great power comes great responsibility. When implementing AI features, consider the ethical implications. Be transparent about data usage, provide opt-out options, and ensure your AI systems don't perpetuate biases. The goal is to enhance user experience while respecting privacy and fairness.</p>
        `,
        category: "ai",
        author: "Dr. Emily Watson",
        date: "Nov 22, 2025",
        readTime: "6 min read",
        image: "blog-4.jpg"
    },
    {
        id: 5,
        title: "Design Systems: Building Consistent UIs",
        excerpt: "Creating and maintaining design systems that scale across teams and products.",
        content: `
            <p>A design system is more than just a style guide or component library. It's a comprehensive set of standards, documentation, and tools that enables teams to design and build consistent user interfaces at scale.</p>
            
            <p>The foundation of any design system is its design tokens. These are the atomic values like colors, typography scales, spacing units, and animation timings that define your brand's visual language. By centralizing these values, you ensure consistency across all your products and make it easy to implement design changes globally.</p>
            
            <p>Component libraries are the building blocks of your design system. Well-designed components are reusable, accessible, and flexible enough to handle various use cases without becoming overly complex. Document each component thoroughly, including usage guidelines, accessibility considerations, and code examples.</p>
            
            <p>Governance is crucial for maintaining a design system over time. Establish clear processes for proposing changes, reviewing contributions, and deprecating outdated patterns. Regular audits help ensure the system stays relevant and doesn't become bloated with unused components.</p>
            
            <p>Tools like Figma, Storybook, and design token managers help bridge the gap between design and development. They enable designers and developers to work from a single source of truth, reducing miscommunication and speeding up the development process.</p>
            
            <p>Remember, a design system is never truly finished. It should evolve with your product and organization, continuously improving based on user feedback and changing needs.</p>
        `,
        category: "design",
        author: "Jordan Lee",
        date: "Nov 20, 2025",
        readTime: "7 min read",
        image: "blog-5.jpg"
    },
    {
        id: 6,
        title: "Performance Optimization Techniques",
        excerpt: "Advanced strategies to make your web applications blazingly fast and responsive.",
        content: `
            <p>Performance is not just a technical concern—it's a user experience issue that directly impacts engagement, conversion rates, and user satisfaction. Even small improvements in load time can have significant effects on your metrics.</p>
            
            <p>Start with the basics: optimize your images. Use modern formats like WebP or AVIF, implement lazy loading for images below the fold, and serve responsive images that match the user's viewport size. Images often account for the majority of page weight, so this alone can yield dramatic improvements.</p>
            
            <p>Code splitting is essential for modern web applications. Instead of shipping one massive JavaScript bundle, break your code into smaller chunks that can be loaded on demand. This reduces initial load time and ensures users only download the code they actually need.</p>
            
            <p>Leverage browser caching and CDNs to reduce server load and improve response times for users around the world. Set appropriate cache headers for static assets, and use a CDN to serve content from servers geographically close to your users.</p>
            
            <p>Measure everything. Use tools like Lighthouse, WebPageTest, and Chrome DevTools to identify bottlenecks. Set up real user monitoring to understand how your site performs for actual users in various conditions. Performance budgets help prevent regressions by setting clear limits on metrics like bundle size and load time.</p>
            
            <p>Finally, remember that perceived performance is just as important as actual performance. Techniques like skeleton screens, optimistic UI updates, and progressive enhancement can make your application feel faster even while data is loading.</p>
        `,
        category: "development",
        author: "Chris Martinez",
        date: "Nov 18, 2025",
        readTime: "9 min read",
        image: "blog-6.jpg"
    }
];

let currentFilter = 'all';
let searchQuery = '';
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}


// RENDER FUNCTIONS


function renderBlogPosts(posts, blogGrid) {
    if (!blogGrid) return;

    if (posts.length === 0) {
        blogGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
                <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">No articles found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }

    blogGrid.innerHTML = posts.map(post => `
        <article class="blog-card blog-card-visible" onclick="navigateToPost(${post.id})">
            <img 
                src="${post.image}" 
                alt="${post.title}" 
                class="blog-card-image"
                loading="lazy"
                onerror="this.style.background='linear-gradient(135deg, #667eea 0%, #764ba2 100%)'; this.style.display='flex'; this.style.alignItems='center'; this.style.justifyContent='center';"
            >
            <div class="blog-card-content">
                <span class="blog-card-category">${post.category}</span>
                <h3 class="blog-card-title">${post.title}</h3>
                <p class="blog-card-excerpt">${post.excerpt}</p>
                <div class="blog-card-meta">
                    <span>${post.date}</span>
                    <span class="read-more">Read More →</span>
                </div>
            </div>
        </article>
    `).join('');
}

function filterPosts(blogGrid) {
    let filteredPosts = blogPosts;

    // Apply category filter
    if (currentFilter !== 'all') {
        filteredPosts = filteredPosts.filter(post => post.category === currentFilter);
    }

    // Apply search filter
    if (searchQuery) {
        filteredPosts = filteredPosts.filter(post =>
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.category.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    renderBlogPosts(filteredPosts, blogGrid);

    // Update search status for screen readers
    const statusEl = document.getElementById('searchStatus');
    if (statusEl) {
        statusEl.textContent = `${filteredPosts.length} article${filteredPosts.length !== 1 ? 's' : ''} found`;
    }
}


// EVENT HANDLERS

function navigateToPost(postId) {
    window.location.href = `post.html?id=${postId}`;
}

// INDIVIDUAL POST PAGE


function loadPost() {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = parseInt(urlParams.get('id'));

    const post = blogPosts.find(p => p.id === postId);

    if (!post) {
        document.getElementById('postTitle').textContent = 'Article Not Found';
        document.getElementById('postBody').innerHTML = '<p>Sorry, this article could not be found.</p>';
        return;
    }

    // Update page title
    document.title = `${post.title} - VLog`;

    // Populate post content
    document.getElementById('postTitle').textContent = post.title;
    document.getElementById('postDate').textContent = post.date;
    document.getElementById('postAuthor').textContent = post.author;
    document.getElementById('postReadTime').textContent = post.readTime;
    document.getElementById('postImage').src = post.image;
    document.getElementById('postImage').alt = post.title;
    document.getElementById('postBody').innerHTML = post.content;

    // Load related posts (same category, excluding current post)
    const relatedPosts = blogPosts
        .filter(p => p.category === post.category && p.id !== post.id)
        .slice(0, 3);

    const relatedPostsContainer = document.getElementById('relatedPosts');
    if (relatedPostsContainer && relatedPosts.length > 0) {
        relatedPostsContainer.innerHTML = relatedPosts.map(p => `
            <article class="blog-card" onclick="navigateToPost(${p.id})">
                <img 
                    src="${p.image}" 
                    alt="${p.title}" 
                    class="blog-card-image"
                    loading="lazy"
                >
                <div class="blog-card-content">
                    <span class="blog-card-category">${p.category}</span>
                    <h3 class="blog-card-title">${p.title}</h3>
                    <p class="blog-card-excerpt">${p.excerpt}</p>
                    <div class="blog-card-meta">
                        <span>${p.date}</span>
                        <span class="read-more">Read More →</span>
                    </div>
                </div>
            </article>
        `).join('');
    } else if (relatedPostsContainer) {
        relatedPostsContainer.parentElement.style.display = 'none';
    }
}

// ===================================
// SCROLL ANIMATIONS
// ===================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.blog-card').forEach(card => {
        observer.observe(card);
    });
}

// ===================================
// INITIALIZATION
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Get DOM elements
    const blogGrid = document.getElementById('blogGrid');
    const searchInput = document.getElementById('searchInput');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');

    // Check if we're on the blog index or post page
    if (blogGrid) {
        // Index page - render blog posts
        renderBlogPosts(blogPosts, blogGrid);

        // Setup filter buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active state
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Update filter and render
                currentFilter = button.dataset.category;
                filterPosts(blogGrid);
            });
        });

        // Setup search input with debouncing
        if (searchInput) {
            const debouncedSearch = debounce((value) => {
                searchQuery = value;
                filterPosts(blogGrid);
            }, 300);

            searchInput.addEventListener('input', (e) => {
                debouncedSearch(e.target.value);
            });
        }

        // Initialize scroll animations after a short delay to ensure cards are rendered
        setTimeout(() => {
            initScrollAnimations();
        }, 100);

    } else if (document.getElementById('postContent')) {
        // Post page
        loadPost();
    }

    // Mobile menu toggle (works on both pages)
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

