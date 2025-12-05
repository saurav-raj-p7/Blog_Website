# VLog - Modern Tech Blog

A stunning, modern blog website featuring articles on technology, design, development, and AI/ML. Built with vanilla HTML, CSS, and JavaScript, VLog showcases a beautiful dark theme with glassmorphism effects, smooth animations, and a fully responsive design.

![VLog Preview](https://img.shields.io/badge/Status-Active-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 🎨 Design
- **Modern Dark Theme** - Eye-friendly dark color scheme with vibrant gradient accents
- **Glassmorphism UI** - Beautiful frosted glass effects with backdrop blur
- **Responsive Layout** - Fully responsive design that works on all devices
- **Smooth Animations** - Elegant hover effects and transitions throughout
- **Premium Typography** - Using Inter font for a clean, professional look

### 🔍 Functionality
- **Dynamic Blog Grid** - Automatically renders blog posts from JavaScript data
- **Category Filtering** - Filter articles by Technology, Design, Development, or AI & ML
- **Real-time Search** - Search articles by title, excerpt, or category with debouncing
- **Individual Post Pages** - Dedicated pages for each blog article with full content
- **Related Posts** - Shows related articles based on category
- **Mobile Navigation** - Responsive hamburger menu for mobile devices
- **Smooth Scrolling** - Smooth anchor link navigation

### ♿ Accessibility
- **Keyboard Navigation** - Full keyboard support with visible focus indicators
- **Screen Reader Support** - Semantic HTML and ARIA labels
- **Responsive Images** - Lazy loading with fallback gradients
- **SEO Optimized** - Proper meta tags and semantic structure

## 🚀 Quick Start

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, but recommended for best experience)

### Installation

1. **Clone or Download** the repository:
   ```bash
   git clone <your-repo-url>
   cd vlog
   ```

2. **Open the project**:
   - Simply open `index.html` in your web browser, or
   - Use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. **Access the site**:
   - Direct file: `file:///path/to/vlog/index.html`
   - Local server: `http://localhost:8000`

## 📁 Project Structure

```
vlog/
│
├── index.html          # Main homepage with blog grid
├── post.html           # Individual blog post template
├── style.css           # All styles and animations
├── script.js           # Blog data and functionality
│
├── blog-1.jpg          # Blog post images
├── blog-2.jpg
├── blog-3.jpg
├── blog-4.jpg
├── blog-5.jpg
├── blog-6.jpg
│
└── README.md           # This file
```

## 🎯 Usage

### Adding New Blog Posts

Edit the `blogPosts` array in `script.js`:

```javascript
{
    id: 7,
    title: "Your Blog Title",
    excerpt: "A brief description of your article",
    content: `
        <p>Your full article content in HTML format.</p>
        <p>You can use multiple paragraphs.</p>
    `,
    category: "technology", // or "design", "development", "ai"
    author: "Author Name",
    date: "Dec 5, 2025",
    readTime: "5 min read",
    image: "blog-7.jpg"
}
```

### Customizing Colors

All colors are defined as CSS custom properties in `style.css`:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --dark-bg: #0f0f23;
    --dark-card: #1a1a2e;
    /* ... more variables */
}
```

### Adding Categories

1. Add a new filter button in `index.html`:
   ```html
   <button class="filter-btn" data-category="yourcategory">Your Category</button>
   ```

2. Use the category in your blog posts in `script.js`

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties, Grid, Flexbox
- **JavaScript (ES6+)** - Dynamic content rendering and interactivity
- **Google Fonts** - Inter font family
- **CSS Grid & Flexbox** - Responsive layouts
- **Intersection Observer API** - Scroll animations

## 🎨 Design Features

### Color Palette
- **Primary Gradient**: Purple to violet (`#667eea` → `#764ba2`)
- **Secondary Gradient**: Pink to red (`#f093fb` → `#f5576c`)
- **Accent Gradient**: Blue to cyan (`#4facfe` → `#00f2fe`)
- **Dark Background**: Deep navy (`#0f0f23`)
- **Card Background**: Dark purple (`#1a1a2e`)

### Key Design Elements
- Glassmorphism effects with backdrop blur
- Gradient text for headings
- Smooth hover transformations
- Responsive grid layouts
- Mobile-first approach

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 481px - 768px
- **Mobile**: ≤ 480px

## 🔧 Customization Guide

### Change the Logo
Edit line 26 in `index.html`:
```html
<a href="index.html" class="logo">YourLogo</a>
```

### Modify Hero Section
Edit lines 42-48 in `index.html`:
```html
<h1>Your Heading</h1>
<p>Your description</p>
```

### Update Social Links
Edit lines 79-84 in `index.html` with your social media URLs

## 🐛 Known Issues & Fixes

### Blog Cards Not Visible on Reload
**Fixed**: Removed CSS animations that caused visibility issues. Cards now display immediately on page load.

### Images Not Loading
Ensure all image files (`blog-1.jpg` through `blog-6.jpg`) are in the same directory as your HTML files.

## 🚀 Performance Optimizations

- **Lazy Loading**: Images load only when needed
- **Debounced Search**: Prevents excessive filtering operations
- **CSS Animations**: Hardware-accelerated transforms
- **Minimal Dependencies**: No external libraries required

## 📄 License

This project is open source and available for personal and commercial use.

## 👤 Author

**Prashant Purwar**

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📝 Future Enhancements

- [ ] Add pagination for blog posts
- [ ] Implement dark/light theme toggle
- [ ] Add comment system
- [ ] Include social sharing buttons
- [ ] Add RSS feed
- [ ] Implement blog post tags
- [ ] Add reading progress indicator
- [ ] Include code syntax highlighting

## 💡 Tips

1. **Images**: Use high-quality images (1200x800px recommended) for best results
2. **Content**: Keep excerpts under 150 characters for optimal display
3. **Categories**: Stick to 4-6 categories for clean filtering
4. **Performance**: Optimize images before adding them to the project

## 🙏 Acknowledgments

- Google Fonts for the Inter typeface
- Inspiration from modern blog designs
- CSS Tricks for glassmorphism techniques

---

**Made with ❤️ and modern web technologies**
