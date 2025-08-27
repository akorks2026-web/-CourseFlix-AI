// Courses Page Script
let allCourses = [];
let filteredCourses = [];
let currentPage = 1;
const coursesPerPage = 6;
let currentFilters = {
    search: '',
    category: 'all',
    difficulty: 'all',
    duration: 'all'
};

// Course categories
const categories = [
    { id: 'ai', name: 'Artificial Intelligence', icon: 'fas fa-robot' },
    { id: 'marketing', name: 'Digital Marketing', icon: 'fas fa-bullhorn' },
    { id: 'development', name: 'Programming & Development', icon: 'fas fa-code' },
    { id: 'design', name: 'Design', icon: 'fas fa-palette' },
    { id: 'business', name: 'Business & Entrepreneurship', icon: 'fas fa-briefcase' },
    { id: 'data', name: 'Data Science', icon: 'fas fa-chart-bar' }
];

// Default courses data
const defaultCourses = [
    {
        id: 'chatgpt-marketing',
        title: 'Complete ChatGPT Marketing Course',
        description: 'Learn AI-powered marketing strategies and enhance your business using ChatGPT automation techniques.',
        category: 'ai',
        difficulty: 'intermediate',
        duration: 12,
        students: 15240,
        icon: 'fas fa-robot',
        tag: 'trending'
    },
    {
        id: 'ai-content-creation',
        title: 'AI Content Creation Bootcamp',
        description: 'Create amazing content using AI tools and become a content creation powerhouse in any field.',
        category: 'ai',
        difficulty: 'beginner',
        duration: 8,
        students: 8930,
        icon: 'fas fa-pen-fancy',
        tag: 'new'
    },
    {
        id: 'full-stack-development',
        title: 'Full Stack Web Development 2024',
        description: 'Build modern web applications from scratch using the latest technologies and best practices.',
        category: 'development',
        difficulty: 'advanced',
        duration: 25,
        students: 22150,
        icon: 'fas fa-laptop-code',
        tag: 'hot'
    },
    {
        id: 'digital-marketing',
        title: 'Complete Digital Marketing Strategy',
        description: 'Master SEO, social media, email marketing, and PPC to dominate the digital landscape.',
        category: 'marketing',
        difficulty: 'intermediate',
        duration: 18,
        students: 31890,
        icon: 'fas fa-bullhorn',
        tag: 'trending'
    },
    {
        id: 'data-science',
        title: 'Data Science & Machine Learning',
        description: 'Learn Python, statistics, and machine learning algorithms to become a data science professional.',
        category: 'data',
        difficulty: 'advanced',
        duration: 30,
        students: 19450,
        icon: 'fas fa-chart-bar',
        tag: 'new'
    },
    {
        id: 'entrepreneurship',
        title: 'Complete Modern Entrepreneurship Course',
        description: 'Build, launch, and scale your startup using proven strategies from successful entrepreneurs.',
        category: 'business',
        difficulty: 'intermediate',
        duration: 15,
        students: 12760,
        icon: 'fas fa-lightbulb',
        tag: 'hot'
    },
    {
        id: 'ui-ux-design',
        title: 'UI/UX Design & User Experience',
        description: 'Learn modern design principles and create exceptional user experiences for websites and apps.',
        category: 'design',
        difficulty: 'beginner',
        duration: 14,
        students: 9500,
        icon: 'fas fa-palette',
        tag: 'new'
    },
    {
        id: 'react-development',
        title: 'React Application Development',
        description: 'Build interactive and advanced web applications using React library and latest technologies.',
        category: 'development',
        difficulty: 'intermediate',
        duration: 20,
        students: 18300,
        icon: 'fab fa-react',
        tag: 'trending'
    },
    {
        id: 'social-media-marketing',
        title: 'Social Media Marketing Mastery',
        description: 'Master the art of marketing on Facebook, Instagram, Twitter, and LinkedIn to build a strong brand.',
        category: 'marketing',
        difficulty: 'beginner',
        duration: 10,
        students: 25600,
        icon: 'fas fa-share-alt',
        tag: 'hot'
    },
    {
        id: 'python-programming',
        title: 'Python Programming: Beginner to Professional',
        description: 'Learn Python from basics to advanced level with hands-on practical projects.',
        category: 'development',
        difficulty: 'beginner',
        duration: 16,
        students: 32100,
        icon: 'fab fa-python',
        tag: 'trending'
    },
    {
        id: 'blockchain-basics',
        title: 'Blockchain & Cryptocurrency Fundamentals',
        description: 'Understand blockchain technology and learn how to invest in cryptocurrencies smartly.',
        category: 'business',
        difficulty: 'intermediate',
        duration: 12,
        students: 7800,
        icon: 'fas fa-link',
        tag: 'new'
    },
    {
        id: 'mobile-app-development',
        title: 'Mobile App Development',
        description: 'Build mobile applications for Android and iOS using React Native and Flutter.',
        category: 'development',
        difficulty: 'advanced',
        duration: 28,
        students: 14200,
        icon: 'fas fa-mobile-alt',
        tag: 'hot'
    }
];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication state
    checkUserAuthState();
    
    // Load courses from admin panel or use defaults
    loadCourses();
    
    // Setup event listeners
    setupEventListeners();
    
    // Load categories
    loadCategories();
    
    // Initial render
    filterAndRenderCourses();
});

// Check user authentication state
async function checkUserAuthState() {
    try {
        const user = await checkAuthState();
        updateUserInterface(user);
    } catch (error) {
        console.log('No user logged in');
        updateUserInterface(null);
    }
}

// Update user interface based on auth state
function updateUserInterface(user) {
    const userMenu = document.getElementById('userMenu');
    const guestMenu = document.getElementById('guestMenu');
    
    if (user) {
        // User is logged in
        document.getElementById('userName').textContent = user.displayName || user.email;
        document.getElementById('userAvatar').src = user.photoURL || 'https://via.placeholder.com/32x32/007BFF/FFFFFF?text=' + (user.displayName ? user.displayName.charAt(0) : 'U');
        
        userMenu.style.display = 'flex';
        guestMenu.style.display = 'none';
    } else {
        // User is not logged in
        userMenu.style.display = 'none';
        guestMenu.style.display = 'flex';
    }
}

// Load courses from storage or admin panel
function loadCourses() {
    try {
        // Try to load from admin panel
        const adminCourses = localStorage.getItem('adminCourses');
        if (adminCourses) {
            const parsedCourses = JSON.parse(adminCourses);
            if (parsedCourses.length > 0) {
                allCourses = parsedCourses.map(course => ({
                    id: course.id || generateId(),
                    title: course.title,
                    description: course.description,
                    category: course.category || 'ai',
                    difficulty: course.difficulty || 'beginner',
                    duration: parseInt(course.duration) || 10,
                    students: parseInt(course.students) || Math.floor(Math.random() * 20000) + 1000,
                    icon: course.icon || 'fas fa-book',
                    tag: course.tag || 'new'
                }));
            } else {
                allCourses = defaultCourses;
            }
        } else {
            allCourses = defaultCourses;
        }
    } catch (error) {
        console.error('Error loading courses:', error);
        allCourses = defaultCourses;
    }
}

// Load categories dynamically
function loadCategories() {
    const categoryFilters = document.getElementById('categoryFilters');
    
    // Clear existing categories except "All"
    const existingCategories = categoryFilters.querySelectorAll('[data-category]:not([data-category="all"])');
    existingCategories.forEach(cat => cat.remove());
    
    // Add categories
    categories.forEach(category => {
        const categoryEl = document.createElement('div');
        categoryEl.className = 'filter-option';
        categoryEl.setAttribute('data-category', category.id);
        categoryEl.innerHTML = `<i class="${category.icon}"></i> ${category.name}`;
        categoryFilters.appendChild(categoryEl);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', debounce(handleSearch, 300));
    
    // Filter options
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('filter-option')) {
            handleFilterClick(e.target);
        }
    });
    
    // Course cards
    document.addEventListener('click', function(e) {
        if (e.target.closest('.course-card')) {
            handleCourseClick(e.target.closest('.course-card'));
        }
    });
}

// Handle search
function handleSearch(e) {
    currentFilters.search = e.target.value.toLowerCase();
    currentPage = 1;
    filterAndRenderCourses();
}

// Handle filter clicks
function handleFilterClick(element) {
    const filterType = element.closest('.filter-options').id;
    const filterValue = element.getAttribute('data-category') || 
                       element.getAttribute('data-difficulty') || 
                       element.getAttribute('data-duration');
    
    // Remove active class from siblings
    element.parentElement.querySelectorAll('.filter-option').forEach(opt => {
        opt.classList.remove('active');
    });
    
    // Add active class to clicked option
    element.classList.add('active');
    
    // Update filters
    if (filterType === 'categoryFilters') {
        currentFilters.category = filterValue;
    } else if (filterType === 'difficultyFilters') {
        currentFilters.difficulty = filterValue;
    } else if (filterType === 'durationFilters') {
        currentFilters.duration = filterValue;
    }
    
    currentPage = 1;
    filterAndRenderCourses();
}

// Filter and render courses
function filterAndRenderCourses() {
    // Show loading
    document.getElementById('loadingIndicator').style.display = 'flex';
    document.getElementById('coursesGrid').style.display = 'none';
    document.getElementById('noResults').style.display = 'none';
    
    setTimeout(() => {
        // Apply filters
        filteredCourses = allCourses.filter(course => {
            // Search filter
            if (currentFilters.search && 
                !course.title.toLowerCase().includes(currentFilters.search) &&
                !course.description.toLowerCase().includes(currentFilters.search)) {
                return false;
            }
            
            // Category filter
            if (currentFilters.category !== 'all' && course.category !== currentFilters.category) {
                return false;
            }
            
            // Difficulty filter
            if (currentFilters.difficulty !== 'all' && course.difficulty !== currentFilters.difficulty) {
                return false;
            }
            
            // Duration filter
            if (currentFilters.duration !== 'all') {
                if (currentFilters.duration === 'short' && course.duration >= 5) return false;
                if (currentFilters.duration === 'medium' && (course.duration < 5 || course.duration > 15)) return false;
                if (currentFilters.duration === 'long' && course.duration <= 15) return false;
            }
            
            return true;
        });
        
        // Update results count
        updateResultsCount();
        
        // Render courses
        renderCourses();
        
        // Setup pagination
        setupPagination();
        
        // Hide loading
        document.getElementById('loadingIndicator').style.display = 'none';
        
        if (filteredCourses.length > 0) {
            document.getElementById('coursesGrid').style.display = 'grid';
            document.getElementById('noResults').style.display = 'none';
        } else {
            document.getElementById('coursesGrid').style.display = 'none';
            document.getElementById('noResults').style.display = 'block';
        }
    }, 500);
}

// Update results count
function updateResultsCount() {
    const resultsCount = document.getElementById('resultsCount');
    resultsCount.innerHTML = `<i class="fas fa-book"></i> تم العثور على ${filteredCourses.length} كورس`;
}

// Render courses
function renderCourses() {
    const coursesGrid = document.getElementById('coursesGrid');
    const startIndex = (currentPage - 1) * coursesPerPage;
    const endIndex = startIndex + coursesPerPage;
    const currentCourses = filteredCourses.slice(startIndex, endIndex);
    
    coursesGrid.innerHTML = '';
    
    currentCourses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}

// Create course card element
function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.setAttribute('data-course', course.id);
    
    const category = categories.find(cat => cat.id === course.category);
    const categoryName = category ? category.name : 'عام';
    
    card.innerHTML = `
        <div class="course-image">
            <i class="${course.icon}"></i>
            <span class="course-tag ${course.tag}">${getTagText(course.tag)}</span>
        </div>
        <div class="course-content">
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="course-meta">
                <span><i class="fas fa-clock"></i> ${course.duration} ساعة</span>
                <span><i class="fas fa-users"></i> ${course.students.toLocaleString()} طالب</span>
            </div>
            <div class="course-category">${categoryName}</div>
        </div>
    `;
    
    return card;
}

// Get tag text in Arabic
function getTagText(tag) {
    const tagTexts = {
        'trending': 'رائج',
        'new': 'جديد',
        'hot': 'ساخن'
    };
    return tagTexts[tag] || 'جديد';
}

// Setup pagination
function setupPagination() {
    const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);
    const pagination = document.getElementById('pagination');
    const pageNumbers = document.getElementById('pageNumbers');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (totalPages <= 1) {
        pagination.style.display = 'none';
        return;
    }
    
    pagination.style.display = 'flex';
    
    // Update navigation buttons
    prevBtn.classList.toggle('disabled', currentPage === 1);
    nextBtn.classList.toggle('disabled', currentPage === totalPages);
    
    // Generate page numbers
    pageNumbers.innerHTML = '';
    
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            const pageBtn = document.createElement('button');
            pageBtn.className = `pagination-btn ${i === currentPage ? 'active' : ''}`;
            pageBtn.textContent = i;
            pageBtn.onclick = () => goToPage(i);
            pageNumbers.appendChild(pageBtn);
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            const ellipsis = document.createElement('span');
            ellipsis.textContent = '...';
            ellipsis.style.color = '#888';
            pageNumbers.appendChild(ellipsis);
        }
    }
}

// Change page
function changePage(direction) {
    const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);
    const newPage = currentPage + direction;
    
    if (newPage >= 1 && newPage <= totalPages) {
        goToPage(newPage);
    }
}

// Go to specific page
function goToPage(page) {
    currentPage = page;
    renderCourses();
    setupPagination();
    
    // Scroll to top of courses
    document.querySelector('.courses-container').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Handle course click
function handleCourseClick(courseCard) {
    const courseId = courseCard.getAttribute('data-course');
    const course = allCourses.find(c => c.id === courseId);
    
    if (course) {
        // Check if CPA already completed for this course
        const cpaCompleted = JSON.parse(localStorage.getItem('cpaCompletions') || '{}');
        
        if (cpaCompleted[courseId]) {
            // Redirect to actual course content
            showCourseContent(course);
            return;
        }
        
        // Show CPA modal
        showCpaModal(course);
    }
}

// Show CPA modal
function showCpaModal(course) {
    const modal = document.getElementById('courseModal');
    const modalTitle = document.getElementById('modalTitle');
    
    modalTitle.textContent = course.title;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('courseModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Show course content (after CPA completion)
function showCourseContent(course) {
    alert(`أهلاً بك في كورس: ${course.title}`);
    // Here you can redirect to actual course content
}

// Reset filters
function resetFilters() {
    currentFilters = {
        search: '',
        category: 'all',
        difficulty: 'all',
        duration: 'all'
    };
    currentPage = 1;
    
    // Reset UI
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.filter-option').forEach(opt => {
        opt.classList.remove('active');
    });
    document.querySelectorAll('.filter-option[data-category="all"], .filter-option[data-difficulty="all"], .filter-option[data-duration="all"]').forEach(opt => {
        opt.classList.add('active');
    });
    
    filterAndRenderCourses();
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Modal event listeners
document.addEventListener('click', function(e) {
    const modal = document.getElementById('courseModal');
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Touch and scroll improvements
document.addEventListener('touchstart', function() {}, {passive: true});
document.addEventListener('touchend', function() {}, {passive: true});
document.addEventListener('touchmove', function() {}, {passive: true});

// Smooth scrolling for all internal links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});