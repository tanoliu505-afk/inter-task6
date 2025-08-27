
const blogPosts = [
    {
        id: 1,
        title: "Getting Started with React Hooks",
        excerpt: "Learn how to use React Hooks to simplify your functional components and manage state effectively.",
        category: "React",
        date: "May 15, 2023",
        image: "https://plus.unsplash.com/premium_photo-1661877737564-3dfd7282efcb?q=80&w=900&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 2,
        title: "CSS Grid vs Flexbox: When to Use What",
        excerpt: "A comprehensive guide to understanding the differences between CSS Grid and Flexbox and when to use each.",
        category: "CSS",
        date: "May 12, 2023",
        image: "https://images.unsplash.com/photo-1634634465913-5bb5600942f2?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 3,
        title: "JavaScript ES2023 New Features",
        excerpt: "Explore the latest JavaScript features introduced in ES2023 and how they can improve your code.",
        category: "JavaScript",
        date: "May 10, 2023",
        image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 4,
        title: "Building Responsive Layouts with CSS",
        excerpt: "Learn the best practices for creating responsive web designs that work on all device sizes.",
        category: "Web Design",
        date: "May 8, 2023",
        image: "https://images.unsplash.com/photo-1524666643752-b381eb00effb?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 5,
        title: "Introduction to Node.js for Beginners",
        excerpt: "A beginner-friendly guide to getting started with Node.js and building your first server.",
        category: "Node.js",
        date: "May 5, 2023",
        image: "https://images.unsplash.com/photo-1619410283995-43d9134e7656?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 6,
        title: "Optimizing Website Performance",
        excerpt: "Discover techniques to improve your website's loading speed and overall performance.",
        category: "Performance",
        date: "May 3, 2023",
        image: "https://plus.unsplash.com/premium_photo-1683288662019-c92caea8276d?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 7,
        title: "Vue.js Composition API Tutorial",
        excerpt: "Learn how to use the Composition API in Vue.js 3 to organize your code better.",
        category: "Vue.js",
        date: "May 1, 2023",
        image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 8,
        title: "Web Accessibility Best Practices",
        excerpt: "Make your websites accessible to everyone by following these accessibility guidelines.",
        category: "Accessibility",
        date: "April 28, 2023",
        image: "https://images.unsplash.com/photo-1576864333223-db90dadfb975?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];

// Categories data
const categories = [
    { name: "React", count: 5 },
    { name: "JavaScript", count: 8 },
    { name: "CSS", count: 7 },
    { name: "Web Design", count: 4 },
    { name: "Node.js", count: 3 },
    { name: "Performance", count: 2 },
    { name: "Vue.js", count: 3 },
    { name: "Accessibility", count: 2 }
];


const postGrid = document.getElementById('postGrid');
const categoriesList = document.getElementById('categoriesList');
const recentPostsList = document.getElementById('recentPostsList');
const searchToggle = document.getElementById('searchToggle');
const searchBar = document.getElementById('searchBar');
const closeSearch = document.getElementById('closeSearch');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const nav = document.querySelector('.nav');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderPosts(blogPosts);
    renderCategories();
    renderRecentPosts();
    initEventListeners();
    
    // Add animation to post cards
    setTimeout(() => {
        const postCards = document.querySelectorAll('.post-card');
        postCards.forEach((card, index) => {
            card.classList.add('fade-in');
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }, 300);
});

// Render posts to the grid
function renderPosts(posts) {
    postGrid.innerHTML = '';
    
    posts.slice(0, 6).forEach(post => {
        const postCard = document.createElement('article');
        postCard.className = 'post-card';
        postCard.innerHTML = `
            <div class="post-thumbnail">
                <img src="${post.image}" alt="${post.title}">
            </div>
            <div class="post-content">
                <div class="post-meta">
                    <span class="post-category">${post.category}</span>
                    <span class="post-date">${post.date}</span>
                </div>
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <a href="#" class="post-link">Read More →</a>
            </div>
        `;
        postGrid.appendChild(postCard);
    });
}

// Render categories to the sidebar
function renderCategories() {
    categoriesList.innerHTML = '';
    
    categories.forEach(category => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <a href="#">
                ${category.name}
                <span>${category.count}</span>
            </a>
        `;
        categoriesList.appendChild(listItem);
    });
}

// Render recent posts to the sidebar
function renderRecentPosts() {
    recentPostsList.innerHTML = '';
    
    blogPosts.slice(0, 5).forEach(post => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <a href="#">${post.title}</a>
        `;
        recentPostsList.appendChild(listItem);
    });
}

// Initialize event listeners
function initEventListeners() {
    // Search toggle
    searchToggle.addEventListener('click', () => {
        searchBar.classList.toggle('active');
        if (searchBar.classList.contains('active')) {
            searchBar.querySelector('input').focus();
        }
    });
    
    // Close search
    closeSearch.addEventListener('click', () => {
        searchBar.classList.remove('active');
    });
    
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        nav.classList.toggle('active');
    });
    
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
   
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (nav.classList.contains('active')) {
                    mobileMenuBtn.classList.remove('active');
                    nav.classList.remove('active');
                }
            }
        });
    });
    
    // Category filter simulation
    categoriesList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const categoryName = this.textContent.trim();
            const filteredPosts = blogPosts.filter(post => 
                post.category === categoryName
            );
            
            // Update UI to show filtered posts
            if (filteredPosts.length > 0) {
                renderPosts(filteredPosts);
                
                // Add animation to filtered posts
                setTimeout(() => {
                    const postCards = document.querySelectorAll('.post-card');
                    postCards.forEach((card, index) => {
                        card.classList.add('fade-in');
                        card.style.animationDelay = `${index * 0.1}s`;
                    });
                }, 300);
            }
        });
    });
    
    // Search functionality simulation
    const searchInputs = document.querySelectorAll('input[type="text"]');
    searchInputs.forEach(input => {
        input.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            
            if (searchTerm.length > 2) {
                const filteredPosts = blogPosts.filter(post => 
                    post.title.toLowerCase().includes(searchTerm) ||
                    post.excerpt.toLowerCase().includes(searchTerm) ||
                    post.category.toLowerCase().includes(searchTerm)
                );
                
                renderPosts(filteredPosts);
            } else if (this.value === '') {
                renderPosts(blogPosts);
            }
        });
    });
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    }
}


const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.textContent = '☀️';
}
document.getElementById('year').innerHTML=new Date().getFullYear();