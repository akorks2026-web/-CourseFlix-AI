// بيانات وهمية للتجربة
let coursesData = [
    {
        id: 'chatgpt-marketing',
        name: 'إتقان التسويق بـ ChatGPT',
        category: 'AI',
        duration: 12,
        students: 15240,
        status: 'active',
        icon: 'fas fa-robot',
        description: 'تعلم استراتيجيات التسويق المدعومة بالذكاء الاصطناعي',
        cpaLink: ''
    },
    {
        id: 'ai-content-creation',
        name: 'معسكر إنشاء المحتوى بالذكاء الاصطناعي',
        category: 'AI',
        duration: 8,
        students: 8930,
        status: 'active',
        icon: 'fas fa-pen-fancy',
        description: 'إنشاء محتوى مذهل باستخدام أدوات الذكاء الاصطناعي',
        cpaLink: ''
    },
    {
        id: 'full-stack-development',
        name: 'تطوير الويب الكامل 2024',
        category: 'Development',
        duration: 25,
        students: 22150,
        status: 'active',
        icon: 'fas fa-laptop-code',
        description: 'بناء تطبيقات ويب حديثة من الصفر',
        cpaLink: ''
    },
    {
        id: 'digital-marketing',
        name: 'استراتيجية التسويق الرقمي الشاملة',
        category: 'Marketing',
        duration: 18,
        students: 31890,
        status: 'active',
        icon: 'fas fa-bullhorn',
        description: 'إتقان SEO ووسائل التواصل الاجتماعي والتسويق عبر البريد الإلكتروني',
        cpaLink: ''
    },
    {
        id: 'data-science',
        name: 'علوم البيانات والتعلم الآلي',
        category: 'AI',
        duration: 30,
        students: 19450,
        status: 'active',
        icon: 'fas fa-chart-bar',
        description: 'تعلم Python والإحصاء وخوارزميات التعلم الآلي',
        cpaLink: ''
    },
    {
        id: 'entrepreneurship',
        name: 'ماستر كلاس ريادة الأعمال الحديثة',
        category: 'Business',
        duration: 15,
        students: 12760,
        status: 'active',
        icon: 'fas fa-lightbulb',
        description: 'بناء وإطلاق وتوسيع نطاق شركتك الناشئة',
        cpaLink: ''
    }
];

let testimonialsData = [
    {
        id: 1,
        name: 'أحمد محمد',
        rating: 5,
        text: 'كورس رائع جداً! تعلمت الكثير عن التسويق بالذكاء الاصطناعي وحققت نتائج مذهلة.',
        course: 'chatgpt-marketing',
        date: '2024-01-15'
    },
    {
        id: 2,
        name: 'سارة أحمد',
        rating: 5,
        text: 'أفضل كورس تطوير ويب أخذته على الإطلاق. الشرح واضح والأمثلة عملية جداً.',
        course: 'full-stack-development',
        date: '2024-01-10'
    },
    {
        id: 3,
        name: 'محمد علي',
        rating: 4,
        text: 'محتوى ممتاز وتطبيقات عملية. ساعدني في بدء مشروعي الخاص.',
        course: 'entrepreneurship',
        date: '2024-01-08'
    }
];

// بيانات CPA
let cpaSettings = {
    defaultLink: '',
    verificationText: 'أكمل التحقق البشري للوصول للكورس',
    protectionEnabled: true,
    blockRightClick: true,
    trackAttempts: true,
    maxAttempts: 3
};

// قائمة عروض CPA
let cpaOffers = [
    {
        id: 'cpa-1',
        name: 'عرض CPAGrip الرئيسي',
        network: 'cpagrip',
        url: '',
        payout: 2.5,
        countries: 'الكل',
        description: 'عرض التحقق البشري الرئيسي',
        active: true,
        dateAdded: '2024-01-01'
    }
];

// قائمة الإعلانات
let advertisements = [
    {
        id: 'ad-1',
        name: 'بانر جوجل الرئيسي',
        type: 'banner',
        width: 728,
        height: 90,
        code: '<!-- كود الإعلان هنا -->',
        url: '',
        network: 'google',
        priority: 'high',
        active: true,
        position: 'header',
        dateAdded: '2024-01-01'
    }
];

// بيانات فئات الكورسات
let categoriesData = [
    {
        id: 'ai',
        name: 'الذكاء الاصطناعي',
        icon: 'fas fa-robot',
        description: 'كورسات متخصصة في تقنيات الذكاء الاصطناعي',
        active: true,
        coursesCount: 0,
        color: '#007BFF',
        dateAdded: '2024-01-01'
    },
    {
        id: 'marketing',
        name: 'التسويق الرقمي',
        icon: 'fas fa-bullhorn',
        description: 'استراتيجيات وتقنيات التسويق الحديثة',
        active: true,
        coursesCount: 0,
        color: '#28a745',
        dateAdded: '2024-01-01'
    },
    {
        id: 'development',
        name: 'البرمجة والتطوير',
        icon: 'fas fa-code',
        description: 'تعلم لغات البرمجة وتطوير التطبيقات',
        active: true,
        coursesCount: 0,
        color: '#ffc107',
        dateAdded: '2024-01-01'
    },
    {
        id: 'design',
        name: 'التصميم',
        icon: 'fas fa-palette',
        description: 'دورات تصميم واجهات المستخدم والجرافيك',
        active: true,
        coursesCount: 0,
        color: '#e83e8c',
        dateAdded: '2024-01-01'
    },
    {
        id: 'business',
        name: 'الأعمال وريادة الأعمال',
        icon: 'fas fa-briefcase',
        description: 'مهارات إدارة الأعمال وبناء الشركات',
        active: true,
        coursesCount: 0,
        color: '#6c757d',
        dateAdded: '2024-01-01'
    },
    {
        id: 'data',
        name: 'علم البيانات',
        icon: 'fas fa-chart-bar',
        description: 'تحليل البيانات والتعلم الآلي',
        active: true,
        coursesCount: 0,
        color: '#17a2b8',
        dateAdded: '2024-01-01'
    }
];

// تحميل إعدادات CPA من localStorage
function loadCpaSettings() {
    const saved = localStorage.getItem('cpaSettings');
    if (saved) {
        cpaSettings = { ...cpaSettings, ...JSON.parse(saved) };
    }
}

let analyticsData = {
    visitors: {
        today: 1247,
        week: 8935,
        month: 34567
    },
    conversions: {
        rate: 15.3,
        total: 189
    },
    cpaCompletions: {
        today: 23,
        week: 156,
        month: 678
    }
};

// متغيرات عامة لـ Firebase
let auth, db;
let currentUser = null;
let isAdmin = false;

// وظائف تسجيل الدخول
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة Firebase
    if (typeof firebase !== 'undefined') {
        auth = firebase.auth();
        db = firebase.firestore();
        
        // مراقبة حالة تسجيل الدخول
        auth.onAuthStateChanged(async (user) => {
            if (user) {
                currentUser = user;
                console.log('تم تسجيل الدخول:', user.email);
                
                // التحقق من صلاحيات المدير
                const isUserAdmin = await checkAdminPermissions(user.uid);
                if (isUserAdmin) {
                    isAdmin = true;
                    showAdminPanel();
                    // تحميل البيانات الأولية
                    loadCpaSettings();
                    loadStoredData();
                    loadCoursesFromStorage();
                    loadDashboardData();
                    loadCoursesTable();
                    loadTestimonials();
                    initializeCharts();
                    loadCpaSection();
                    updateCpaGrid();
                    updateAdsSection();
                    updateAdPositions();
                } else {
                    showErrorMessage('ليس لديك صلاحيات المدير! سيتم توجيهك للصفحة الرئيسية.');
                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 3000);
                }
            } else {
                currentUser = null;
                isAdmin = false;
                showLoginPage();
            }
        });
        
        console.log('🔥 Firebase تم تحميله بنجاح في لوحة الإدارة');
    } else {
        console.error('❌ فشل في تحميل Firebase');
        showErrorMessage('خطأ في تحميل النظام، يرجى إعادة تحميل الصفحة');
        // استخدام النظام القديم كبديل
        const isLoggedIn = localStorage.getItem('adminLoggedIn');
        if (isLoggedIn === 'true') {
            showAdminPanel();
            loadDashboardData();
        } else {
            showLoginPage();
        }
    }

    // معالج تسجيل الدخول
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleAdminLogin);
    }

    // معالج القائمة الجانبية
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.dataset.section;
            showSection(section);
            
            // إزالة الفئة النشطة من جميع العناصر
            navItems.forEach(nav => nav.classList.remove('active'));
            // إضافة الفئة النشطة للعنصر المحدد
            this.classList.add('active');
        });
    });

    // معالج إضافة كورس جديد
    document.getElementById('addCourseForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addNewCourse(new FormData(this));
    });

    // معالج إضانى رأي جديد
    document.getElementById('addTestimonialForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addNewTestimonial(new FormData(this));
    });
    
    // معالج CPA والإعدادات
    setupCpaHandlers();

    // تحميل البيانات الأولية
    if (isLoggedIn === 'true') {
        loadCpaSettings();
        loadStoredData();
        loadCoursesFromStorage();
        loadDashboardData();
        loadCoursesTable();
        loadTestimonials();
        initializeCharts();
        loadCpaSection();
        updateCpaGrid();
        updateAdsSection();
        updateAdPositions();
    }
});

// إظهار صفحة تسجيل الدخول
function showLoginPage() {
    document.getElementById('loginPage').style.display = 'flex';
    document.getElementById('adminPanel').style.display = 'none';
}

// إظهار لوحة التحكم
function showAdminPanel() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
}

// تسجيل الخروج
function logout() {
    if (auth && currentUser) {
        auth.signOut().then(() => {
            console.log('تم تسجيل الخروج بنجاح');
            currentUser = null;
            isAdmin = false;
            showLoginPage();
        }).catch((error) => {
            console.error('خطأ في تسجيل الخروج:', error);
            // استخدام الطريقة القديمة كبديل
            localStorage.removeItem('adminLoggedIn');
            showLoginPage();
        });
    } else {
        localStorage.removeItem('adminLoggedIn');
        showLoginPage();
    }
}

// فحص صلاحيات المدير
async function checkAdminPermissions(userId) {
    try {
        console.log('🔍 فحص صلاحيات المدير للمستخدم:', userId);
        const userDoc = await db.collection('users').doc(userId).get();
        
        if (userDoc.exists) {
            const userData = userDoc.data();
            console.log('📄 بيانات المستخدم:', userData);
            
            if (userData.role === 'admin') {
                console.log('✅ المستخدم لديه صلاحيات المدير');
                return true;
            } else {
                console.log('❌ المستخدم ليس مدير. الدور الحالي:', userData.role);
                showErrorMessage(`المستخدم ${userData.email || 'غير معروف'} ليس لديه صلاحيات المدير. الدور الحالي: ${userData.role || 'غير محدد'}`);
                return false;
            }
        } else {
            console.log('❌ لا يوجد مستند مستخدم في Firestore');
            showErrorMessage('لم يتم العثور على بيانات المستخدم في قاعدة البيانات. تأكد من إنشاء حساب المدير بشكل صحيح.');
            return false;
        }
    } catch (error) {
        console.error('❌ خطأ في فحص صلاحيات المدير:', error);
        showErrorMessage('خطأ في الاتصال بقاعدة البيانات: ' + error.message);
        return false;
    }
}

// معالج تسجيل دخول المدير
async function handleAdminLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('adminUsername').value; // يمكن أن يكون بريد إلكتروني
    const password = document.getElementById('adminPassword').value;
    
    if (!email || !password) {
        showErrorMessage('يرجى ملء جميع الحقول');
        return;
    }
    
    showLoading(true);
    
    try {
        // محاولة تسجيل الدخول باستخدام Firebase
        if (auth) {
            const userCredential = await auth.signInWithEmailAndPassword(email, password);
            console.log('تم تسجيل دخول المدير:', userCredential.user.email);
            showSuccessMessage('تم تسجيل الدخول بنجاح!');
            // Firebase Auth سيتولى إعادة التوجيه تلقائياً
        } else {
            // استخدام النظام القديم كبديل
            if (email === 'admin' && password === 'admin123') {
                localStorage.setItem('adminLoggedIn', 'true');
                showAdminPanel();
                loadDashboardData();
                showSuccessMessage('تم تسجيل الدخول بنجاح!');
            } else {
                showErrorMessage('بيانات الدخول غير صحيحة!');
            }
        }
        
    } catch (error) {
        console.error('خطأ في تسجيل دخول المدير:', error);
        handleAuthError(error);
    } finally {
        showLoading(false);
    }
}

// معالجة أخطاء المصادقة
function handleAuthError(error) {
    let errorMessage = 'خطأ غير معروف';
    
    switch (error.code) {
        case 'auth/user-not-found':
            errorMessage = 'لم يتم العثور على مستخدم بهذا البريد الإلكتروني';
            break;
        case 'auth/wrong-password':
            errorMessage = 'كلمة المرور غير صحيحة';
            break;
        case 'auth/invalid-email':
            errorMessage = 'بريد إلكتروني غير صحيح';
            break;
        case 'auth/too-many-requests':
            errorMessage = 'محاولات كثيرة. يرجى المحاولة لاحقاً';
            break;
        default:
            errorMessage = error.message || 'خطأ في تسجيل الدخول';
    }
    
    showErrorMessage(errorMessage);
}

// عرض رسالة خطأ
function showErrorMessage(message) {
    // البحث عن عنصر رسائل الخطأ أو إنشاؤه
    let errorElement = document.getElementById('errorMessage');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.id = 'errorMessage';
        errorElement.className = 'error-message';
        errorElement.style.cssText = `
            background: rgba(220, 53, 69, 0.2);
            color: #ff6b6b;
            padding: 15px;
            border-radius: 8px;
            margin: 10px 0;
            text-align: center;
            border: 1px solid rgba(220, 53, 69, 0.3);
        `;
        
        // إضافة العنصر قبل نموذج تسجيل الدخول
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.parentNode.insertBefore(errorElement, loginForm);
        } else {
            document.body.appendChild(errorElement);
        }
    }
    
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    
    // إخفاء الرسالة بعد 5 ثوانٍ
    setTimeout(() => {
        errorElement.style.display = 'none';
    }, 5000);
}

// عرض رسالة نجاح
function showSuccessMessage(message) {
    let successElement = document.getElementById('successMessage');
    if (!successElement) {
        successElement = document.createElement('div');
        successElement.id = 'successMessage';
        successElement.className = 'success-message';
        successElement.style.cssText = `
            background: rgba(40, 167, 69, 0.2);
            color: #28a745;
            padding: 15px;
            border-radius: 8px;
            margin: 10px 0;
            text-align: center;
            border: 1px solid rgba(40, 167, 69, 0.3);
        `;
        
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.parentNode.insertBefore(successElement, loginForm);
        } else {
            document.body.appendChild(successElement);
        }
    }
    
    successElement.textContent = message;
    successElement.style.display = 'block';
    
    setTimeout(() => {
        successElement.style.display = 'none';
    }, 3000);
}

// عرض حالة التحميل
function showLoading(show) {
    let loadingElement = document.getElementById('loadingSpinner');
    if (!loadingElement) {
        loadingElement = document.createElement('div');
        loadingElement.id = 'loadingSpinner';
        loadingElement.className = 'loading-spinner';
        loadingElement.style.cssText = `
            display: none;
            text-align: center;
            margin: 20px 0;
            color: #007BFF;
        `;
        loadingElement.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحميل...';
        
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.parentNode.insertBefore(loadingElement, loginForm);
        }
    }
    
    loadingElement.style.display = show ? 'block' : 'none';
}

// إظهار قسم معين
function showSection(sectionName) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    document.getElementById(sectionName).classList.add('active');
    
    // تحميل البيانات حسب القسم
    switch(sectionName) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'courses':
            loadCoursesTable();
            break;
        case 'categories':
            loadCategoriesSection();
            break;
        case 'translations':
            loadTranslationSection();
            break;
        case 'testimonials':
            loadTestimonials();
            break;
        case 'analytics':
            loadAnalytics();
            break;
    }
}

// تحميل بيانات لوحة المعلومات
function loadDashboardData() {
    // تحديث الإحصائيات
    document.getElementById('totalVisitors').textContent = formatNumber(analyticsData.visitors.today);
    document.getElementById('totalCourses').textContent = coursesData.length;
    document.getElementById('totalCompletions').textContent = analyticsData.cpaCompletions.today;
    document.getElementById('conversionRate').textContent = analyticsData.conversions.rate + '%';

    // تحديث عداد الزوار بشكل تدريجي
    animateCounter('totalVisitors', 0, analyticsData.visitors.today, 2000);
}

// تحميل جدول الكورسات
function loadCoursesTable() {
    const tbody = document.querySelector('#coursesTable tbody');
    tbody.innerHTML = '';

    coursesData.forEach(course => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="course-icon-cell">
                    <i class="${course.icon}" style="font-size: 2rem; color: #007BFF;"></i>
                </div>
            </td>
            <td>
                <div class="course-name-cell">
                    <strong>${course.name}</strong>
                    <p style="color: #888; font-size: 0.9rem;">${course.description}</p>
                </div>
            </td>
            <td><span class="category-badge">${course.category}</span></td>
            <td>${course.duration} ساعة</td>
            <td>${formatNumber(course.students)}</td>
            <td><span class="status-badge status-${course.status}">${course.status === 'active' ? 'نشط' : 'غير نشط'}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-small btn-primary" onclick="editCourse('${course.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-small btn-secondary" onclick="deleteCourse('${course.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// تحميل آراء الطلاب
function loadTestimonials() {
    const container = document.getElementById('testimonialsGrid');
    container.innerHTML = '';

    testimonialsData.forEach(testimonial => {
        const course = coursesData.find(c => c.id === testimonial.course);
        const testimonialCard = document.createElement('div');
        testimonialCard.className = 'testimonial-card';
        testimonialCard.innerHTML = `
            <div class="testimonial-header">
                <div>
                    <strong>${testimonial.name}</strong>
                    <div class="testimonial-rating">
                        ${generateStars(testimonial.rating)}
                    </div>
                </div>
                <button class="btn btn-small btn-secondary" onclick="deleteTestimonial(${testimonial.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
            <p style="color: #b0b0b0; margin: 1rem 0;">${testimonial.text}</p>
            <small style="color: #888;">الكورس: ${course ? course.name : 'غير محدد'}</small>
        `;
        container.appendChild(testimonialCard);
    });
}

// إضافة كورس جديد
function addNewCourse(formData) {
    const newCourse = {
        id: 'course-' + Date.now(),
        name: formData.get('courseName'),
        category: formData.get('courseCategory'),
        duration: parseInt(formData.get('courseDuration')),
        students: parseInt(formData.get('courseStudents')) || 0,
        status: 'active',
        icon: formData.get('courseIcon'),
        description: formData.get('courseDescription'),
        cpaLink: formData.get('courseCpaLink') || '',
        downloadLink: formData.get('courseDownloadLink') || '',
        dateAdded: new Date().toISOString().split('T')[0]
    };

    coursesData.push(newCourse);
    
    // حفظ في localStorage
    localStorage.setItem('coursesData', JSON.stringify(coursesData));
    
    // تحديث الجدول
    loadCoursesTable();
    
    // إغلاق النافذة المنبثقة
    closeModal('addCourseModal');
    document.getElementById('addCourseForm').reset();
    
    // تحديث عدد الكورسات في لوحة المعلومات
    document.getElementById('totalCourses').textContent = coursesData.length;
    
    // تحديث الموقع الرئيسي
    syncWithMainSite();
    
    showNotification('تم إضافة الكورس بنجاح وتحديث الموقع!', 'success');
}

// إضافة رأي جديد
function addNewTestimonial(formData) {
    const newTestimonial = {
        id: Date.now(),
        name: formData.get('studentName'),
        rating: parseInt(formData.get('rating')),
        text: formData.get('testimonialText'),
        course: formData.get('courseId'),
        date: new Date().toISOString().split('T')[0]
    };

    testimonialsData.push(newTestimonial);
    loadTestimonials();
    closeModal('addTestimonialModal');
    document.getElementById('addTestimonialForm').reset();
    
    showNotification('تم إضافة الرأي بنجاح!', 'success');
}

// فتح النوافذ المنبثقة
function openAddCourseModal() {
    document.getElementById('addCourseModal').style.display = 'block';
}

function openAddTestimonialModal() {
    document.getElementById('addTestimonialModal').style.display = 'block';
}

function openAddCpaModal() {
    const modal = document.getElementById('addCpaModal');
    if (!modal) {
        createAddCpaModal();
    }
    document.getElementById('addCpaModal').style.display = 'block';
}

function openAddAdModal() {
    const modal = document.getElementById('addAdModal');
    if (!modal) {
        createAddAdModal();
    }
    document.getElementById('addAdModal').style.display = 'block';
}

// إغلاق النوافذ المنبثقة
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// تعديل كورس
function editCourse(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (course) {
        // ملء النموذج بالبيانات الحالية
        document.querySelector('[name="courseName"]').value = course.name;
        document.querySelector('[name="courseCategory"]').value = course.category;
        document.querySelector('[name="courseDescription"]').value = course.description;
        document.querySelector('[name="courseDuration"]').value = course.duration;
        document.querySelector('[name="courseStudents"]').value = course.students;
        document.querySelector('[name="courseIcon"]').value = course.icon;
        document.querySelector('[name="courseCpaLink"]').value = course.cpaLink || '';
        document.querySelector('[name="courseDownloadLink"]').value = course.downloadLink || '';
        
        // تغيير عنوان النافذة المنبثقة
        document.querySelector('#addCourseModal .modal-header h3').textContent = 'تعديل الكورس';
        
        // تغيير نص الزر
        const submitBtn = document.querySelector('#addCourseForm button[type="submit"]');
        submitBtn.textContent = 'حفظ التعديلات';
        submitBtn.onclick = function(e) {
            e.preventDefault();
            updateCourse(courseId, new FormData(document.getElementById('addCourseForm')));
        };
        
        // فتح النافذة المنبثقة
        document.getElementById('addCourseModal').style.display = 'block';
    }
}

// تحديث كورس موجود
function updateCourse(courseId, formData) {
    const courseIndex = coursesData.findIndex(c => c.id === courseId);
    if (courseIndex !== -1) {
        coursesData[courseIndex] = {
            ...coursesData[courseIndex],
            name: formData.get('courseName'),
            category: formData.get('courseCategory'),
            duration: parseInt(formData.get('courseDuration')),
            students: parseInt(formData.get('courseStudents')),
            icon: formData.get('courseIcon'),
            description: formData.get('courseDescription'),
            cpaLink: formData.get('courseCpaLink') || '',
            downloadLink: formData.get('courseDownloadLink') || ''
        };
        
        // حفظ التغييرات
        localStorage.setItem('coursesData', JSON.stringify(coursesData));
        
        // إعادة تحميل الجدول
        loadCoursesTable();
        
        // إغلاق النافذة المنبثقة
        closeModal('addCourseModal');
        
        // إعادة تعيين النموذج
        resetCourseForm();
        
        // تحديث الموقع الرئيسي
        syncWithMainSite();
        
        showNotification('تم تحديث الكورس بنجاح!', 'success');
    }
}

// حذف كورس
function deleteCourse(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (course && confirm(`هل أنت متأكد من حذف الكورس "${course.name}"؟\nهذا الإجراء لا يمكن التراجع عنه.`)) {
        // حذف من المصفوفة
        coursesData = coursesData.filter(c => c.id !== courseId);
        
        // حفظ التغييرات
        localStorage.setItem('coursesData', JSON.stringify(coursesData));
        
        // إعادة تحميل الجدول
        loadCoursesTable();
        
        // تحديث العداد
        document.getElementById('totalCourses').textContent = coursesData.length;
        
        // حذف من الموقع الرئيسي
        syncWithMainSite();
        
        showNotification('تم حذف الكورس نهائياً!', 'success');
    }
}

// حذف رأي
function deleteTestimonial(testimonialId) {
    if (confirm('هل أنت متأكد من حذف هذا الرأي؟')) {
        testimonialsData = testimonialsData.filter(t => t.id !== testimonialId);
        loadTestimonials();
        showNotification('تم حذف الرأي بنجاح!', 'success');
    }
}

// مشاهدة الموقع
function viewSite() {
    window.open('index.html', '_blank');
}

// وظائف مساعدة
function formatNumber(num) {
    return num.toLocaleString('ar-SA');
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

function animateCounter(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(function() {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = formatNumber(Math.floor(current));
    }, 16);
}

function showNotification(message, type = 'info') {
    // إنشاء إشعار
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // إضافة أنماط الإشعار
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007BFF'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // إزالة الإشعار بعد 3 ثوانٍ
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// تهيئة الرسوم البيانية
function initializeCharts() {
    // رسم بياني لزوار الموقع
    const visitorsCtx = document.getElementById('visitorsChart');
    if (visitorsCtx) {
        new Chart(visitorsCtx, {
            type: 'line',
            data: {
                labels: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
                datasets: [{
                    label: 'الزوار',
                    data: [1200, 1900, 3000, 2500, 2200, 3000, 1247],
                    borderColor: '#007BFF',
                    backgroundColor: 'rgba(0, 123, 255, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        labels: {
                            color: '#ffffff'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }
}

// تحديث الإحصائيات كل 30 ثانية
setInterval(() => {
    if (document.getElementById('adminPanel').style.display !== 'none') {
        // تحديث عشوائي للإحصائيات
        analyticsData.visitors.today += Math.floor(Math.random() * 10);
        analyticsData.cpaCompletions.today += Math.floor(Math.random() * 2);
        
        loadDashboardData();
    }
}, 30000);

// إضافة أنماط CSS للإشعارات
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from { transform: translateX(-100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(-100%); opacity: 0; }
    }
    .category-badge {
        background: rgba(0, 123, 255, 0.2);
        color: #007BFF;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
    }
    .action-buttons {
        display: flex;
        gap: 5px;
    }
    .course-icon-cell, .course-name-cell {
        display: flex;
        align-items: center;
        gap: 10px;
    }
`;
document.head.appendChild(notificationStyles);

// إغلاق النوافذ المنبثقة عند النقر خارجها
window.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// تحديث البيانات من ملف index.html
function syncWithMainSite() {
    // حفظ بيانات الكورسات في localStorage ليتم استخدامها في الموقع الرئيسي
    localStorage.setItem('coursesData', JSON.stringify(coursesData));
    localStorage.setItem('categoriesData', JSON.stringify(categoriesData));
    localStorage.setItem('testimonialsData', JSON.stringify(testimonialsData));
    localStorage.setItem('lastUpdate', new Date().toISOString());
    
    // تحديث الإحصائيات
    analyticsData.visitors.today += Math.floor(Math.random() * 5);
    analyticsData.cpaCompletions.today += Math.floor(Math.random() * 2);
    
    console.log('تم تحديث بيانات الموقع الرئيسي');
}

// إعادة تعيين نموذج الكورس
function resetCourseForm() {
    // إعادة تعيين عنوان النافذة
    document.querySelector('#addCourseModal .modal-header h3').textContent = 'إضافة كورس جديد';
    
    // إعادة تعيين نص الزر
    const submitBtn = document.querySelector('#addCourseForm button[type="submit"]');
    submitBtn.textContent = 'إضافة الكورس';
    submitBtn.onclick = null; // إزالة event listener المخصص
    
    // مسح النموذج
    document.getElementById('addCourseForm').reset();
}

// تحميل الكورسات من التخزين المحلي
function loadCoursesFromStorage() {
    const savedCourses = localStorage.getItem('coursesData');
    if (savedCourses) {
        coursesData = JSON.parse(savedCourses);
        console.log(`تم تحميل ${coursesData.length} كورس من التخزين المحلي`);
    }
}

// إعداد CPA handlers
function setupCpaHandlers() {
    // تحديث الرابط الرئيسي
    const cpaUrlInput = document.querySelector('.cpa-url');
    const updateCpaBtn = document.querySelector('.cpa-actions .btn-primary');
    
    if (updateCpaBtn) {
        updateCpaBtn.addEventListener('click', function() {
            const newLink = cpaUrlInput.value;
            if (newLink && isValidUrl(newLink)) {
                cpaSettings.defaultLink = newLink;
                localStorage.setItem('cpaSettings', JSON.stringify(cpaSettings));
                showNotification('تم تحديث رابط CPA بنجاح!', 'success');
                
                // تحديث الموقع الرئيسي
                syncWithMainSite();
            } else {
                showNotification('يرجى إدخال رابط صحيح', 'error');
            }
        });
    }
    
    // إعدادات الحماية
    const protectionCheckboxes = document.querySelectorAll('.protection-settings input[type="checkbox"]');
    protectionCheckboxes.forEach((checkbox, index) => {
        checkbox.addEventListener('change', function() {
            switch(index) {
                case 0:
                    cpaSettings.protectionEnabled = this.checked;
                    break;
                case 1:
                    cpaSettings.blockRightClick = this.checked;
                    break;
                case 2:
                    cpaSettings.trackAttempts = this.checked;
                    break;
            }
            localStorage.setItem('cpaSettings', JSON.stringify(cpaSettings));
            showNotification('تم حفظ إعدادات الحماية', 'success');
        });
    });
}

// وظائف تحكم CPA
function updateCpaOffer(offerId) {
    const offer = cpaOffers.find(o => o.id === offerId);
    const urlInput = document.querySelector(`input[data-id="${offerId}"]`);
    
    if (offer && urlInput) {
        offer.url = urlInput.value;
        localStorage.setItem('cpaOffers', JSON.stringify(cpaOffers));
        syncWithMainSite();
        showNotification(`تم تحديث عرض "${offer.name}" بنجاح!`, 'success');
    }
}

function toggleCpaOffer(offerId) {
    const offer = cpaOffers.find(o => o.id === offerId);
    if (offer) {
        offer.active = !offer.active;
        localStorage.setItem('cpaOffers', JSON.stringify(cpaOffers));
        updateCpaGrid();
        syncWithMainSite();
        showNotification(`تم ${offer.active ? 'تفعيل' : 'إيقاف'} عرض "${offer.name}"`, 'success');
    }
}

function deleteCpaOffer(offerId) {
    const offer = cpaOffers.find(o => o.id === offerId);
    if (offer && confirm(`هل أنت متأكد من حذف عرض "${offer.name}"؟`)) {
        cpaOffers = cpaOffers.filter(o => o.id !== offerId);
        localStorage.setItem('cpaOffers', JSON.stringify(cpaOffers));
        updateCpaGrid();
        syncWithMainSite();
        showNotification(`تم حذف عرض "${offer.name}" نهائياً`, 'success');
    }
}

// وظائف تحكم الإعلانات
function editAd(adId) {
    const ad = advertisements.find(a => a.id === adId);
    if (ad) {
        // فتح نموذج التعديل مع بيانات الإعلان
        showNotification(`فتح نموذج تعديل الإعلان "${ad.name}"`, 'info');
        // يمكن إضافة نموذج تعديل منفصل هنا
    }
}

function toggleAd(adId) {
    const ad = advertisements.find(a => a.id === adId);
    if (ad) {
        ad.active = !ad.active;
        localStorage.setItem('advertisements', JSON.stringify(advertisements));
        updateAdsSection();
        updateAdPositions();
        syncWithMainSite();
        showNotification(`تم ${ad.active ? 'تفعيل' : 'إيقاف'} إعلان "${ad.name}"`, 'success');
    }
}

function deleteAd(adId) {
    const ad = advertisements.find(a => a.id === adId);
    if (ad && confirm(`هل أنت متأكد من حذف إعلان "${ad.name}"؟`)) {
        advertisements = advertisements.filter(a => a.id !== adId);
        localStorage.setItem('advertisements', JSON.stringify(advertisements));
        updateAdsSection();
        updateAdPositions();
        syncWithMainSite();
        showNotification(`تم حذف إعلان "${ad.name}" نهائياً`, 'success');
    }
}

// حفظ موضع إعلان
function saveAdPosition(positionName, adId) {
    const ad = advertisements.find(a => a.id === adId);
    if (ad) {
        // إزالة الموضع من إعلانات أخرى
        advertisements.forEach(a => {
            if (a.position === positionName && a.id !== adId) {
                a.position = 'unassigned';
            }
        });
        
        ad.position = positionName;
        localStorage.setItem('advertisements', JSON.stringify(advertisements));
        syncWithMainSite();
        showNotification(`تم وضع إعلان "${ad.name}" في موضع ${positionName}`, 'success');
    }
}

// تحميل البيانات عند بدء التشغيل
function loadStoredData() {
    // تحميل عروض CPA
    const savedCpaOffers = localStorage.getItem('cpaOffers');
    if (savedCpaOffers) {
        cpaOffers = JSON.parse(savedCpaOffers);
    }
    
    // تحميل الإعلانات
    const savedAds = localStorage.getItem('advertisements');
    if (savedAds) {
        advertisements = JSON.parse(savedAds);
    }
}

// معالج حفظ موضع الإعلان
function saveAdPositionHandler(button, positionName) {
    const select = button.previousElementSibling;
    const adId = select.value;
    
    if (adId) {
        saveAdPosition(positionName, adId);
    } else {
        showNotification('يرجى اختيار إعلان أولاً', 'error');
    }
}

// تحميل قسم CPA
function loadCpaSection() {
    // ملء الرابط المحفوظ
    const cpaUrlInput = document.querySelector('.cpa-url');
    if (cpaUrlInput) {
        cpaUrlInput.value = cpaSettings.defaultLink || '';
    }
    
    // إعداد الإحصائيات
    const dailyCompletions = document.getElementById('dailyCompletions');
    const bypassAttempts = document.getElementById('bypassAttempts');
    const blockedUsers = document.getElementById('blockedUsers');
    
    if (dailyCompletions) dailyCompletions.textContent = analyticsData.cpaCompletions.today;
    if (bypassAttempts) bypassAttempts.textContent = localStorage.getItem('bypassAttempts') || '0';
    if (blockedUsers) blockedUsers.textContent = localStorage.getItem('blockedUsers') || '0';
}

// إدارة الترجمة - Translation Management
let currentTranslations = {
    ar: {},
    en: {}
};

let selectedCategory = 'nav'; // الفئة المحددة حالياً

// تحميل ملفات الترجمة
function loadTranslationFiles() {
    try {
        // تحميل الترجمة العربية
        if (typeof translations_ar !== 'undefined') {
            currentTranslations.ar = translations_ar;
        }
        // تحميل الترجمة الإنجليزية
        if (typeof translations_en !== 'undefined') {
            currentTranslations.en = translations_en;
        }
        console.log('تم تحميل ملفات الترجمة بنجاح');
    } catch (error) {
        console.error('خطأ في تحميل ملفات الترجمة:', error);
        // إنشاء هيكل أساسي للترجمة
        currentTranslations = {
            ar: {
                nav: {},
                hero: {},
                courses: {},
                auth: {},
                footer: {}
            },
            en: {
                nav: {},
                hero: {},
                courses: {},
                auth: {},
                footer: {}
            }
        };
    }
}

// تحميل قسم إدارة الترجمة
function loadTranslationSection() {
    loadTranslationFiles();
    updateCategorySelector();
    updateTranslationInterface();
    showTranslationPreview();
}

// تحديث قائمة الفئات
function updateCategorySelector() {
    const categorySelect = document.getElementById('translationCategory');
    if (!categorySelect) return;
    
    const categories = [
        { value: 'nav', label: 'التنقل (Navigation)' },
        { value: 'hero', label: 'القسم الرئيسي (Hero Section)' },
        { value: 'courses', label: 'الكورسات (Courses)' },
        { value: 'auth', label: 'تسجيل الدخول (Authentication)' },
        { value: 'footer', label: 'التذييل (Footer)' },
        { value: 'trust', label: 'شريط الثقة (Trust Bar)' },
        { value: 'howItWorks', label: 'كيف يعمل (How It Works)' },
        { value: 'tags', label: 'العلامات (Tags)' }
    ];
    
    categorySelect.innerHTML = '';
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.value;
        option.textContent = cat.label;
        option.selected = cat.value === selectedCategory;
        categorySelect.appendChild(option);
    });
    
    categorySelect.addEventListener('change', function() {
        selectedCategory = this.value;
        updateTranslationInterface();
    });
}

// تحديث واجهة الترجمة
function updateTranslationInterface() {
    const arContainer = document.getElementById('arabicTranslations');
    const enContainer = document.getElementById('englishTranslations');
    
    if (!arContainer || !enContainer) return;
    
    const categoryData = {
        ar: currentTranslations.ar[selectedCategory] || {},
        en: currentTranslations.en[selectedCategory] || {}
    };
    
    // مسح المحتوى السابق
    arContainer.innerHTML = '';
    enContainer.innerHTML = '';
    
    // جمع جميع المفاتيح
    const allKeys = new Set([
        ...Object.keys(categoryData.ar),
        ...Object.keys(categoryData.en)
    ]);
    
    if (allKeys.size === 0) {
        // إضافة نموذج افتراضي
        addTranslationField('', '', '');
    } else {
        // إضافة الحقول الموجودة
        allKeys.forEach(key => {
            addTranslationField(key, categoryData.ar[key] || '', categoryData.en[key] || '');
        });
    }
}

// إضافة حقل ترجمة
function addTranslationField(key = '', arText = '', enText = '') {
    const arContainer = document.getElementById('arabicTranslations');
    const enContainer = document.getElementById('englishTranslations');
    
    if (!arContainer || !enContainer) return;
    
    const fieldId = 'field_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    
    // الحقل العربي
    const arField = document.createElement('div');
    arField.className = 'translation-field';
    arField.innerHTML = `
        <div class="field-header">
            <input type="text" class="translation-key" value="${key}" placeholder="اسم المفتاح (مثل: title)" data-field-id="${fieldId}">
            <button type="button" class="btn btn-small btn-secondary" onclick="removeTranslationField('${fieldId}')">
                <i class="fas fa-trash"></i>
            </button>
        </div>
        <textarea class="translation-text arabic-text" placeholder="النص العربي" data-field-id="${fieldId}" data-lang="ar">${arText}</textarea>
    `;
    
    // الحقل الإنجليزي
    const enField = document.createElement('div');
    enField.className = 'translation-field';
    enField.innerHTML = `
        <div class="field-header">
            <input type="text" class="translation-key" value="${key}" placeholder="Key name (e.g: title)" data-field-id="${fieldId}" readonly>
            <div class="field-actions">
                <span class="field-status">🔗</span>
            </div>
        </div>
        <textarea class="translation-text english-text" placeholder="English text" data-field-id="${fieldId}" data-lang="en">${enText}</textarea>
    `;
    
    arContainer.appendChild(arField);
    enContainer.appendChild(enField);
    
    // إضافة event listeners
    setupFieldEventListeners(fieldId);
}

// إعداد event listeners للحقول
function setupFieldEventListeners(fieldId) {
    const keyInputs = document.querySelectorAll(`input[data-field-id="${fieldId}"]`);
    const textareas = document.querySelectorAll(`textarea[data-field-id="${fieldId}"]`);
    
    // تزامن مفاتيح الترجمة
    keyInputs.forEach((input, index) => {
        if (index === 0) { // فقط الحقل العربي قابل للتعديل
            input.addEventListener('input', function() {
                keyInputs.forEach(keyInput => {
                    keyInput.value = this.value;
                });
                updateTranslationPreview();
            });
        }
    });
    
    // تحديث المعاينة عند تغيير النص
    textareas.forEach(textarea => {
        textarea.addEventListener('input', updateTranslationPreview);
    });
}

// إزالة حقل الترجمة
function removeTranslationField(fieldId) {
    const fields = document.querySelectorAll(`[data-field-id="${fieldId}"]`);
    fields.forEach(field => {
        const parentField = field.closest('.translation-field');
        if (parentField) {
            parentField.remove();
        }
    });
    updateTranslationPreview();
}

// إضافة حقل ترجمة جديد
function addNewTranslationField() {
    addTranslationField();
    // التمرير إلى الحقل الجديد
    setTimeout(() => {
        const newFields = document.querySelectorAll('.translation-field');
        const lastField = newFields[newFields.length - 1];
        if (lastField) {
            lastField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            const keyInput = lastField.querySelector('.translation-key');
            if (keyInput) keyInput.focus();
        }
    }, 100);
}

// حفظ الترجمات
function saveTranslations() {
    try {
        // جمع البيانات من النموذج
        const arFields = document.querySelectorAll('#arabicTranslations .translation-field');
        const enFields = document.querySelectorAll('#englishTranslations .translation-field');
        
        const newTranslations = { ar: {}, en: {} };
        
        arFields.forEach((field, index) => {
            const keyInput = field.querySelector('.translation-key');
            const textarea = field.querySelector('.translation-text');
            
            if (keyInput && textarea && keyInput.value.trim()) {
                const key = keyInput.value.trim();
                newTranslations.ar[key] = textarea.value;
                
                // الحصول على النص الإنجليزي المقابل
                const enField = enFields[index];
                if (enField) {
                    const enTextarea = enField.querySelector('.translation-text');
                    if (enTextarea) {
                        newTranslations.en[key] = enTextarea.value;
                    }
                }
            }
        });
        
        // تحديث البيانات
        if (!currentTranslations.ar[selectedCategory]) {
            currentTranslations.ar[selectedCategory] = {};
        }
        if (!currentTranslations.en[selectedCategory]) {
            currentTranslations.en[selectedCategory] = {};
        }
        
        currentTranslations.ar[selectedCategory] = newTranslations.ar;
        currentTranslations.en[selectedCategory] = newTranslations.en;
        
        // إنشاء ملفات الترجمة المحدثة
        generateTranslationFiles();
        
        showNotification('تم حفظ الترجمات بنجاح! ✨', 'success');
        updateTranslationPreview();
        
    } catch (error) {
        console.error('خطأ في حفظ الترجمات:', error);
        showNotification('حدث خطأ أثناء حفظ الترجمات', 'error');
    }
}

// إنشاء ملفات الترجمة
function generateTranslationFiles() {
    try {
        // ملف الترجمة العربية
        const arContent = `const translations_ar = ${JSON.stringify(currentTranslations.ar, null, 2)};`;
        
        // ملف الترجمة الإنجليزية
        const enContent = `const translations_en = ${JSON.stringify(currentTranslations.en, null, 2)};`;
        
        // حفظ في localStorage للتطبيق الفوري
        localStorage.setItem('translations_ar', JSON.stringify(currentTranslations.ar));
        localStorage.setItem('translations_en', JSON.stringify(currentTranslations.en));
        
        // تحديث النافذة الحالية
        window.translations_ar = currentTranslations.ar;
        window.translations_en = currentTranslations.en;
        
        console.log('تم إنشاء ملفات الترجمة بنجاح');
        
        // إشعار للمطور لنسخ المحتوى يدوياً
        showTranslationFilesModal(arContent, enContent);
        
    } catch (error) {
        console.error('خطأ في إنشاء ملفات الترجمة:', error);
    }
}

// عرض نافذة ملفات الترجمة
function showTranslationFilesModal(arContent, enContent) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'translationFilesModal';
    modal.style.display = 'block';
    
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 90%; width: 1200px; max-height: 90vh; overflow-y: auto;">
            <div class="modal-header">
                <h3><i class="fas fa-file-code"></i> ملفات الترجمة المحدثة</h3>
                <button class="modal-close" onclick="closeModal('translationFilesModal')">&times;</button>
            </div>
            <div class="modal-body">
                <div class="translation-files-container">
                    <div class="file-section">
                        <h4>ملف الترجمة العربية (translations-ar.js)</h4>
                        <div class="file-actions">
                            <button class="btn btn-small btn-primary" onclick="copyToClipboard('arFileContent')">
                                <i class="fas fa-copy"></i> نسخ المحتوى
                            </button>
                            <button class="btn btn-small btn-secondary" onclick="downloadFile('translations-ar.js', document.getElementById('arFileContent').textContent)">
                                <i class="fas fa-download"></i> تحميل الملف
                            </button>
                        </div>
                        <pre id="arFileContent" class="file-content">${arContent}</pre>
                    </div>
                    
                    <div class="file-section">
                        <h4>ملف الترجمة الإنجليزية (translations-en.js)</h4>
                        <div class="file-actions">
                            <button class="btn btn-small btn-primary" onclick="copyToClipboard('enFileContent')">
                                <i class="fas fa-copy"></i> نسخ المحتوى
                            </button>
                            <button class="btn btn-small btn-secondary" onclick="downloadFile('translations-en.js', document.getElementById('enFileContent').textContent)">
                                <i class="fas fa-download"></i> تحميل الملف
                            </button>
                        </div>
                        <pre id="enFileContent" class="file-content">${enContent}</pre>
                    </div>
                </div>
                
                <div class="update-instructions">
                    <h4><i class="fas fa-info-circle"></i> تعليمات التحديث</h4>
                    <ol>
                        <li>انسخ محتوى ملف الترجمة العربية واستبدل محتوى ملف <code>translations-ar.js</code></li>
                        <li>انسخ محتوى ملف الترجمة الإنجليزية واستبدل محتوى ملف <code>translations-en.js</code></li>
                        <li>ارفع الملفات المحدثة إلى الخادم</li>
                        <li>سيتم تطبيق التغييرات تلقائياً على الموقع</li>
                    </ol>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// نسخ المحتوى إلى الحافظة
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const text = element.textContent;
        navigator.clipboard.writeText(text).then(() => {
            showNotification('تم نسخ المحتوى إلى الحافظة', 'success');
        }).catch(err => {
            console.error('خطأ في النسخ:', err);
            // طريقة بديلة للنسخ
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showNotification('تم نسخ المحتوى إلى الحافظة', 'success');
        });
    }
}

// تحميل الملف
function downloadFile(filename, content) {
    const blob = new Blob([content], { type: 'text/javascript' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    showNotification(`تم تحميل ملف ${filename}`, 'success');
}

// عرض معاينة الترجمة
function updateTranslationPreview() {
    const previewContainer = document.getElementById('translationPreview');
    if (!previewContainer) return;
    
    const arFields = document.querySelectorAll('#arabicTranslations .translation-field');
    let previewHTML = '<div class="preview-section">';
    
    previewHTML += `<h4><i class="fas fa-eye"></i> معاينة الترجمات - ${selectedCategory}</h4>`;
    
    if (arFields.length === 0) {
        previewHTML += '<p class="no-translations">لا توجد ترجمات في هذه الفئة بعد</p>';
    } else {
        previewHTML += '<div class="preview-grid">';
        
        arFields.forEach((field, index) => {
            const keyInput = field.querySelector('.translation-key');
            const arTextarea = field.querySelector('.translation-text');
            
            if (keyInput && arTextarea && keyInput.value.trim()) {
                const key = keyInput.value.trim();
                const arText = arTextarea.value || '(فارغ)';
                
                // العثور على النص الإنجليزي المقابل
                const enFields = document.querySelectorAll('#englishTranslations .translation-field');
                const enField = enFields[index];
                let enText = '(فارغ)';
                
                if (enField) {
                    const enTextarea = enField.querySelector('.translation-text');
                    if (enTextarea && enTextarea.value) {
                        enText = enTextarea.value;
                    }
                }
                
                previewHTML += `
                    <div class="preview-item">
                        <div class="preview-key">${key}</div>
                        <div class="preview-languages">
                            <div class="preview-ar">
                                <span class="lang-label">🇸🇦 العربية:</span>
                                <span class="text-content">${arText}</span>
                            </div>
                            <div class="preview-en">
                                <span class="lang-label">🇺🇸 English:</span>
                                <span class="text-content">${enText}</span>
                            </div>
                        </div>
                    </div>
                `;
            }
        });
        
        previewHTML += '</div>';
    }
    
    previewHTML += '</div>';
    previewContainer.innerHTML = previewHTML;
}

// عرض معاينة الترجمة الأولية
function showTranslationPreview() {
    updateTranslationPreview();
}

// استيراد ترجمات من ملف
function importTranslations() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.js,.json';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                try {
                    let content = event.target.result;
                    
                    // إذا كان ملف .js، استخراج JSON
                    if (file.name.endsWith('.js')) {
                        const match = content.match(/const\s+translations_[a-z]{2}\s*=\s*({[\s\S]*});?/);
                        if (match) {
                            content = match[1];
                        }
                    }
                    
                    const importedData = JSON.parse(content);
                    
                    // دمج البيانات المستوردة
                    if (file.name.includes('ar') || file.name.includes('arabic')) {
                        currentTranslations.ar = { ...currentTranslations.ar, ...importedData };
                    } else if (file.name.includes('en') || file.name.includes('english')) {
                        currentTranslations.en = { ...currentTranslations.en, ...importedData };
                    } else {
                        // محاولة تحديد اللغة تلقائياً
                        if (confirm('لم يتم تحديد اللغة. هل تريد استيراد هذا كملف ترجمة عربية؟')) {
                            currentTranslations.ar = { ...currentTranslations.ar, ...importedData };
                        } else {
                            currentTranslations.en = { ...currentTranslations.en, ...importedData };
                        }
                    }
                    
                    updateTranslationInterface();
                    showNotification('تم استيراد الترجمات بنجاح!', 'success');
                    
                } catch (error) {
                    console.error('خطأ في استيراد الملف:', error);
                    showNotification('خطأ في قراءة الملف. تأكد من صحة التنسيق.', 'error');
                }
            };
            reader.readAsText(file);
        }
    };
    input.click();
}

// تصدير الترجمات الحالية
function exportTranslations() {
    const category = selectedCategory;
    const data = {
        ar: currentTranslations.ar[category] || {},
        en: currentTranslations.en[category] || {}
    };
    
    const content = JSON.stringify(data, null, 2);
    downloadFile(`translations-${category}.json`, content);
}

// إعادة تعيين الترجمات
function resetTranslations() {
    if (confirm('هل أنت متأكد من إعادة تعيين جميع ترجمات هذه الفئة؟ سيتم حذف جميع التغييرات غير المحفوظة.')) {
        currentTranslations.ar[selectedCategory] = {};
        currentTranslations.en[selectedCategory] = {};
        updateTranslationInterface();
        showNotification('تم إعادة تعيين الترجمات', 'info');
    }
}

// تحقق من صحة الرابط
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// حفظ إعدادات الموقع
function saveWebsiteSettings() {
    const titleInput = document.querySelector('input[value="CourseFlix AI"]');
    const descInput = document.querySelector('textarea');
    const defaultCpaInput = document.querySelector('input[placeholder="https://..."]');
    const verificationTextInput = document.querySelector('input[value="Complete human verification to access"]');
    
    if (titleInput) {
        localStorage.setItem('siteTitle', titleInput.value);
    }
    
    if (descInput) {
        localStorage.setItem('siteDescription', descInput.value);
    }
    
    if (defaultCpaInput) {
        cpaSettings.defaultLink = defaultCpaInput.value;
    }
    
    if (verificationTextInput) {
        cpaSettings.verificationText = verificationTextInput.value;
    }
    
    localStorage.setItem('cpaSettings', JSON.stringify(cpaSettings));
    syncWithMainSite();
    showNotification('تم حفظ جميع الإعدادات!', 'success');
}

// ربط نماذج الإعدادات بالوظائف
setInterval(() => {
    const settingsForms = document.querySelectorAll('.settings-form');
    settingsForms.forEach(form => {
        if (!form.hasAttribute('data-setup')) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                saveWebsiteSettings();
            });
            form.setAttribute('data-setup', 'true');
        }
    });
}, 1000);

// إنشاء نافذة إضافة CPA جديد
function createAddCpaModal() {
    const modalHTML = `
    <div id="addCpaModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h3>إضافة رابط CPA جديد</h3>
                <span class="close" onclick="closeModal('addCpaModal')">&times;</span>
            </div>
            <div class="modal-body">
                <form id="addCpaForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label>اسم العرض</label>
                            <input type="text" name="cpaName" required placeholder="مثال: عرض CPAGrip الرئيسي">
                        </div>
                        <div class="form-group">
                            <label>نوع الشبكة</label>
                            <select name="cpaNetwork">
                                <option value="cpagrip">CPAGrip</option>
                                <option value="cpabuild">CPABuild</option>
                                <option value="adworksmedia">AdWorkMedia</option>
                                <option value="cpaleads">CPALeads</option>
                                <option value="other">أخرى</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>رابط CPA</label>
                        <input type="url" name="cpaUrl" required placeholder="https://...">
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>الدفع لكل تحويل ($)</label>
                            <input type="number" name="cpaPayout" step="0.01" min="0" placeholder="2.50">
                        </div>
                        <div class="form-group">
                            <label>البلدان المستهدفة</label>
                            <input type="text" name="cpaCountries" placeholder="الكل، أو US,UK,CA">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>وصف العرض</label>
                        <textarea name="cpaDescription" rows="3" placeholder="وصف مختصر للعرض..."></textarea>
                    </div>
                    <div class="form-group">
                        <label>
                            <input type="checkbox" name="cpaActive" checked>
                            تفعيل هذا العرض فوراً
                        </label>
                    </div>
                    <button type="submit" class="btn btn-primary">إضافة العرض</button>
                </form>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // ربط النموذج
    document.getElementById('addCpaForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addNewCpaOffer(new FormData(this));
    });
}

// إنشاء نافذة إضافة إعلان جديد
function createAddAdModal() {
    const modalHTML = `
    <div id="addAdModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h3>إضافة إعلان جديد</h3>
                <span class="close" onclick="closeModal('addAdModal')">&times;</span>
            </div>
            <div class="modal-body">
                <form id="addAdForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label>اسم الإعلان</label>
                            <input type="text" name="adName" required placeholder="مثال: بانر جوجل الرئيسي">
                        </div>
                        <div class="form-group">
                            <label>نوع الإعلان</label>
                            <select name="adType">
                                <option value="banner">بانر</option>
                                <option value="popup">نافذة منبثقة</option>
                                <option value="inline">إعلان مدمج</option>
                                <option value="video">إعلان فيديو</option>
                                <option value="native">إعلان طبيعي</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>العرض (px)</label>
                            <input type="number" name="adWidth" placeholder="728">
                        </div>
                        <div class="form-group">
                            <label>الارتفاع (px)</label>
                            <input type="number" name="adHeight" placeholder="90">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>كود الإعلان</label>
                        <textarea name="adCode" rows="6" required placeholder="ضع كود الإعلان HTML/JavaScript هنا..."></textarea>
                    </div>
                    <div class="form-group">
                        <label>رابط الإعلان (اختياري)</label>
                        <input type="url" name="adUrl" placeholder="https://...">
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>الشبكة الإعلانية</label>
                            <select name="adNetwork">
                                <option value="google">Google AdSense</option>
                                <option value="media">Media.net</option>
                                <option value="propeller">PropellerAds</option>
                                <option value="popads">PopAds</option>
                                <option value="custom">مخصص</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>الأولوية</label>
                            <select name="adPriority">
                                <option value="high">عالية</option>
                                <option value="medium" selected>متوسطة</option>
                                <option value="low">منخفضة</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>
                            <input type="checkbox" name="adActive" checked>
                            تفعيل هذا الإعلان فوراً
                        </label>
                    </div>
                    <button type="submit" class="btn btn-primary">إضافة الإعلان</button>
                </form>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // ربط النموذج
    document.getElementById('addAdForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addNewAdvertisement(new FormData(this));
    });
}

// إضافة عرض CPA جديد
function addNewCpaOffer(formData) {
    const newOffer = {
        id: 'cpa-' + Date.now(),
        name: formData.get('cpaName'),
        network: formData.get('cpaNetwork'),
        url: formData.get('cpaUrl'),
        payout: parseFloat(formData.get('cpaPayout')) || 0,
        countries: formData.get('cpaCountries') || 'الكل',
        description: formData.get('cpaDescription') || '',
        active: formData.get('cpaActive') === 'on',
        dateAdded: new Date().toISOString().split('T')[0],
        clicks: 0,
        conversions: 0
    };
    
    cpaOffers.push(newOffer);
    
    // حفظ في localStorage
    localStorage.setItem('cpaOffers', JSON.stringify(cpaOffers));
    
    // إغلاق النافذة وإعادة تعيين النموذج
    closeModal('addCpaModal');
    document.getElementById('addCpaForm').reset();
    
    // تحديث عرض عروض CPA
    loadCpaSection();
    updateCpaGrid();
    
    // تحديث الموقع الرئيسي
    syncWithMainSite();
    
    showNotification(`تم إضافة عرض CPA "${newOffer.name}" بنجاح!`, 'success');
}

// إضافة إعلان جديد
function addNewAdvertisement(formData) {
    const newAd = {
        id: 'ad-' + Date.now(),
        name: formData.get('adName'),
        type: formData.get('adType'),
        width: parseInt(formData.get('adWidth')) || 0,
        height: parseInt(formData.get('adHeight')) || 0,
        code: formData.get('adCode'),
        url: formData.get('adUrl') || '',
        network: formData.get('adNetwork'),
        priority: formData.get('adPriority'),
        active: formData.get('adActive') === 'on',
        position: 'unassigned',
        dateAdded: new Date().toISOString().split('T')[0],
        impressions: 0,
        clicks: 0
    };
    
    advertisements.push(newAd);
    
    // حفظ في localStorage
    localStorage.setItem('advertisements', JSON.stringify(advertisements));
    
    // إغلاق النافذة وإعادة تعيين النموذج
    closeModal('addAdModal');
    document.getElementById('addAdForm').reset();
    
    // تحديث عرض الإعلانات
    updateAdsSection();
    updateAdPositions();
    
    // تحديث الموقع الرئيسي
    syncWithMainSite();
    
    showNotification(`تم إضافة الإعلان "${newAd.name}" بنجاح!`, 'success');
}

// تحديث شبكة CPA
function updateCpaGrid() {
    const cpaGrid = document.querySelector('.cpa-grid');
    if (!cpaGrid) return;
    
    // مسح المحتوى الحالي
    cpaGrid.innerHTML = '';
    
    // إضافة عروض CPA
    cpaOffers.forEach(offer => {
        const cpaCard = document.createElement('div');
        cpaCard.className = 'cpa-card';
        cpaCard.innerHTML = `
            <div class="cpa-header">
                <h3>${offer.name}</h3>
                <span class="status ${offer.active ? 'active' : 'inactive'}">${offer.active ? 'نشط' : 'غير نشط'}</span>
            </div>
            <div class="cpa-details">
                <p><strong>الشبكة:</strong> ${offer.network.toUpperCase()}</p>
                <p><strong>الدفع:</strong> $${offer.payout} للتحويل</p>
                <p><strong>البلدان:</strong> ${offer.countries}</p>
                <p><strong>التحويلات:</strong> <span class="highlight-stat">${offer.conversions || 0}</span></p>
                <input type="url" class="cpa-url" value="${offer.url}" data-id="${offer.id}" placeholder="رابط CPA">
            </div>
            <div class="cpa-actions">
                <button class="btn btn-small btn-primary" onclick="updateCpaOffer('${offer.id}')">تحديث</button>
                <button class="btn btn-small btn-secondary" onclick="toggleCpaOffer('${offer.id}')">${offer.active ? 'إيقاف' : 'تفعيل'}</button>
                <button class="btn btn-small btn-danger" onclick="deleteCpaOffer('${offer.id}')">حذف</button>
            </div>
        `;
        cpaGrid.appendChild(cpaCard);
    });
    
    // إضافة بطاقة نظام الحماية
    const protectionCard = `
        <div class="cpa-card">
            <div class="cpa-header">
                <h3>نظام الحماية</h3>
                <span class="status active">نشط</span>
            </div>
            <div class="cpa-details">
                <p><strong>محاولات التجاهل:</strong> <span id="bypassAttempts">${localStorage.getItem('bypassAttempts') || '0'}</span></p>
                <p><strong>المحظورين:</strong> <span id="blockedUsers">${localStorage.getItem('blockedUsers') || '0'}</span></p>
                <p><strong>معدل النجاح:</strong> 89.3%</p>
                <div class="protection-settings">
                    <label>
                        <input type="checkbox" checked> حماية من أدوات المطورين
                    </label>
                    <label>
                        <input type="checkbox" checked> حماية من النقر الأيمن
                    </label>
                    <label>
                        <input type="checkbox" checked> تتبع محاولات التجاهل
                    </label>
                </div>
            </div>
            <div class="cpa-actions">
                <button class="btn btn-small btn-primary">حفظ الإعدادات</button>
            </div>
        </div>
    `;
    
    cpaGrid.insertAdjacentHTML('beforeend', protectionCard);
}

// تحديث قسم الإعلانات
function updateAdsSection() {
    const adsLayout = document.querySelector('.ads-layout');
    if (!adsLayout) return;
    
    // إضافة قائمة الإعلانات
    const adsList = `
        <div class="ads-list">
            <h3>الإعلانات المتاحة</h3>
            <div class="ads-grid">
                ${advertisements.map(ad => `
                    <div class="ad-card">
                        <div class="ad-header">
                            <h4>${ad.name}</h4>
                            <span class="status ${ad.active ? 'active' : 'inactive'}">${ad.active ? 'نشط' : 'غير نشط'}</span>
                        </div>
                        <div class="ad-details">
                            <p><strong>النوع:</strong> ${ad.type}</p>
                            <p><strong>الحجم:</strong> ${ad.width} x ${ad.height}</p>
                            <p><strong>الشبكة:</strong> ${ad.network}</p>
                            <p><strong>الموضع:</strong> ${ad.position || 'غير محدد'}</p>
                        </div>
                        <div class="ad-actions">
                            <button class="btn btn-small btn-primary" onclick="editAd('${ad.id}')">تعديل</button>
                            <button class="btn btn-small btn-secondary" onclick="toggleAd('${ad.id}')">${ad.active ? 'إيقاف' : 'تفعيل'}</button>
                            <button class="btn btn-small btn-danger" onclick="deleteAd('${ad.id}')">حذف</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    // إضافة قبل مواضع الإعلانات
    const positionsDiv = adsLayout.querySelector('.ad-positions');
    if (positionsDiv && !adsLayout.querySelector('.ads-list')) {
        positionsDiv.insertAdjacentHTML('beforebegin', adsList);
    }
}

// تحديث مواضع الإعلانات
function updateAdPositions() {
    const selects = document.querySelectorAll('.ad-select');
    selects.forEach(select => {
        // مسح الخيارات الحالية
        select.innerHTML = '<option value="">اختر إعلان</option>';
        
        // إضافة الإعلانات النشطة
        advertisements.filter(ad => ad.active).forEach(ad => {
            const option = document.createElement('option');
            option.value = ad.id;
            option.textContent = ad.name;
            select.appendChild(option);
        });
    });
}

// ===========================================
// إدارة فئات الكورسات
// ===========================================

// تحميل قسم الفئات
function loadCategoriesSection() {
    updateCategoriesGrid();
    updateCoursesCount();
}

// تحديث شبكة الفئات
function updateCategoriesGrid() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return;
    
    categoriesGrid.innerHTML = '';
    
    categoriesData.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        categoryCard.innerHTML = `
            <div class="category-header" style="background: ${category.color}">
                <div class="category-icon">
                    <i class="${category.icon}"></i>
                </div>
                <h3>${category.name}</h3>
                <span class="status ${category.active ? 'active' : 'inactive'}">${category.active ? 'نشط' : 'غير نشط'}</span>
            </div>
            <div class="category-body">
                <p class="category-description">${category.description}</p>
                <div class="category-stats">
                    <div class="stat">
                        <i class="fas fa-book"></i>
                        <span>${category.coursesCount || 0} كورس</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-calendar"></i>
                        <span>${category.dateAdded}</span>
                    </div>
                </div>
            </div>
            <div class="category-actions">
                <button class="btn btn-small btn-primary" onclick="editCategory('${category.id}')">
                    <i class="fas fa-edit"></i> تعديل
                </button>
                <button class="btn btn-small btn-secondary" onclick="toggleCategory('${category.id}')">
                    <i class="fas fa-${category.active ? 'pause' : 'play'}"></i> ${category.active ? 'إيقاف' : 'تفعيل'}
                </button>
                <button class="btn btn-small btn-danger" onclick="deleteCategory('${category.id}')">
                    <i class="fas fa-trash"></i> حذف
                </button>
            </div>
        `;
        categoriesGrid.appendChild(categoryCard);
    });
}

// تحديث عدد الكورسات لكل فئة
function updateCoursesCount() {
    categoriesData.forEach(category => {
        const count = coursesData.filter(course => 
            course.category.toLowerCase() === category.id.toLowerCase() || 
            course.category.toLowerCase() === category.name.toLowerCase()
        ).length;
        category.coursesCount = count;
    });
}

// فتح نافذة إضافة فئة جديدة
function openAddCategoryModal() {
    const modalHTML = `
        <div id="addCategoryModal" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>إضافة فئة جديدة</h3>
                    <span class="close" onclick="closeModal('addCategoryModal')">&times;</span>
                </div>
                <div class="modal-body">
                    <form id="addCategoryForm">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="categoryName">اسم الفئة *</label>
                                <input type="text" id="categoryName" name="categoryName" required>
                            </div>
                            <div class="form-group">
                                <label for="categoryIcon">الأيقونة *</label>
                                <select id="categoryIcon" name="categoryIcon" required>
                                    <option value="">اختر أيقونة</option>
                                    <option value="fas fa-robot">🤖 ذكاء اصطناعي</option>
                                    <option value="fas fa-bullhorn">📢 تسويق</option>
                                    <option value="fas fa-code">💻 برمجة</option>
                                    <option value="fas fa-palette">🎨 تصميم</option>
                                    <option value="fas fa-briefcase">💼 أعمال</option>
                                    <option value="fas fa-chart-bar">📊 بيانات</option>
                                    <option value="fas fa-camera">📷 تصوير</option>
                                    <option value="fas fa-music">🎵 موسيقى</option>
                                    <option value="fas fa-language">🗣️ لغات</option>
                                    <option value="fas fa-graduation-cap">🎓 تعليم</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="categoryDescription">الوصف</label>
                            <textarea id="categoryDescription" name="categoryDescription" rows="3" placeholder="وصف مختصر للفئة..."></textarea>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="categoryColor">اللون</label>
                                <input type="color" id="categoryColor" name="categoryColor" value="#007BFF">
                            </div>
                            <div class="form-group">
                                <label>
                                    <input type="checkbox" name="categoryActive" checked> فئة نشطة
                                </label>
                            </div>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" onclick="closeModal('addCategoryModal')">إلغاء</button>
                            <button type="submit" class="btn btn-primary">إضافة الفئة</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    document.getElementById('addCategoryModal').style.display = 'block';
    
    // معالج النموذج
    document.getElementById('addCategoryForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addNewCategory(new FormData(this));
    });
}

// إضافة فئة جديدة
function addNewCategory(formData) {
    const newCategory = {
        id: generateCategoryId(formData.get('categoryName')),
        name: formData.get('categoryName'),
        icon: formData.get('categoryIcon'),
        description: formData.get('categoryDescription') || '',
        active: formData.get('categoryActive') === 'on',
        coursesCount: 0,
        color: formData.get('categoryColor') || '#007BFF',
        dateAdded: new Date().toISOString().split('T')[0]
    };
    
    categoriesData.push(newCategory);
    
    // حفظ في localStorage
    localStorage.setItem('categoriesData', JSON.stringify(categoriesData));
    
    // إغلاق النافذة وإعادة تعيين النموذج
    closeModal('addCategoryModal');
    document.getElementById('addCategoryForm').reset();
    
    // تحديث العرض
    updateCategoriesGrid();
    
    // تحديث الموقع الرئيسي
    syncWithMainSite();
    
    showNotification(`تم إضافة الفئة "${newCategory.name}" بنجاح!`, 'success');
}

// تعديل فئة
function editCategory(categoryId) {
    const category = categoriesData.find(cat => cat.id === categoryId);
    if (!category) return;
    
    const modalHTML = `
        <div id="editCategoryModal" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>تعديل الفئة: ${category.name}</h3>
                    <span class="close" onclick="closeModal('editCategoryModal')">&times;</span>
                </div>
                <div class="modal-body">
                    <form id="editCategoryForm">
                        <input type="hidden" name="categoryId" value="${category.id}">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="editCategoryName">اسم الفئة *</label>
                                <input type="text" id="editCategoryName" name="categoryName" value="${category.name}" required>
                            </div>
                            <div class="form-group">
                                <label for="editCategoryIcon">الأيقونة *</label>
                                <select id="editCategoryIcon" name="categoryIcon" required>
                                    <option value="fas fa-robot" ${category.icon === 'fas fa-robot' ? 'selected' : ''}>🤖 ذكاء اصطناعي</option>
                                    <option value="fas fa-bullhorn" ${category.icon === 'fas fa-bullhorn' ? 'selected' : ''}>📢 تسويق</option>
                                    <option value="fas fa-code" ${category.icon === 'fas fa-code' ? 'selected' : ''}>💻 برمجة</option>
                                    <option value="fas fa-palette" ${category.icon === 'fas fa-palette' ? 'selected' : ''}>🎨 تصميم</option>
                                    <option value="fas fa-briefcase" ${category.icon === 'fas fa-briefcase' ? 'selected' : ''}>💼 أعمال</option>
                                    <option value="fas fa-chart-bar" ${category.icon === 'fas fa-chart-bar' ? 'selected' : ''}>📊 بيانات</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="editCategoryDescription">الوصف</label>
                            <textarea id="editCategoryDescription" name="categoryDescription" rows="3">${category.description}</textarea>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="editCategoryColor">اللون</label>
                                <input type="color" id="editCategoryColor" name="categoryColor" value="${category.color}">
                            </div>
                            <div class="form-group">
                                <label>
                                    <input type="checkbox" name="categoryActive" ${category.active ? 'checked' : ''}> فئة نشطة
                                </label>
                            </div>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" onclick="closeModal('editCategoryModal')">إلغاء</button>
                            <button type="submit" class="btn btn-primary">حفظ التغييرات</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    document.getElementById('editCategoryModal').style.display = 'block';
    
    // معالج النموذج
    document.getElementById('editCategoryForm').addEventListener('submit', function(e) {
        e.preventDefault();
        updateCategory(new FormData(this));
    });
}

// تحديث فئة
function updateCategory(formData) {
    const categoryId = formData.get('categoryId');
    const categoryIndex = categoriesData.findIndex(cat => cat.id === categoryId);
    
    if (categoryIndex === -1) return;
    
    categoriesData[categoryIndex] = {
        ...categoriesData[categoryIndex],
        name: formData.get('categoryName'),
        icon: formData.get('categoryIcon'),
        description: formData.get('categoryDescription') || '',
        active: formData.get('categoryActive') === 'on',
        color: formData.get('categoryColor') || '#007BFF'
    };
    
    // حفظ في localStorage
    localStorage.setItem('categoriesData', JSON.stringify(categoriesData));
    
    // إغلاق النافذة
    closeModal('editCategoryModal');
    
    // تحديث العرض
    updateCategoriesGrid();
    
    // تحديث الموقع الرئيسي
    syncWithMainSite();
    
    showNotification(`تم تحديث الفئة بنجاح!`, 'success');
}

// تفعيل/إيقاف فئة
function toggleCategory(categoryId) {
    const categoryIndex = categoriesData.findIndex(cat => cat.id === categoryId);
    if (categoryIndex === -1) return;
    
    categoriesData[categoryIndex].active = !categoriesData[categoryIndex].active;
    
    // حفظ في localStorage
    localStorage.setItem('categoriesData', JSON.stringify(categoriesData));
    
    // تحديث العرض
    updateCategoriesGrid();
    
    // تحديث الموقع الرئيسي
    syncWithMainSite();
    
    const status = categoriesData[categoryIndex].active ? 'تم تفعيل' : 'تم إيقاف';
    showNotification(`${status} الفئة بنجاح!`, 'info');
}

// حذف فئة
function deleteCategory(categoryId) {
    const category = categoriesData.find(cat => cat.id === categoryId);
    if (!category) return;
    
    // التحقق من وجود كورسات في هذه الفئة
    const coursesInCategory = coursesData.filter(course => 
        course.category.toLowerCase() === category.id.toLowerCase() || 
        course.category.toLowerCase() === category.name.toLowerCase()
    ).length;
    
    if (coursesInCategory > 0) {
        if (!confirm(`هذه الفئة تحتوي على ${coursesInCategory} كورس. هل أنت متأكد من الحذف؟`)) {
            return;
        }
    } else {
        if (!confirm(`هل أنت متأكد من حذف الفئة "${category.name}"؟`)) {
            return;
        }
    }
    
    // حذف الفئة
    const categoryIndex = categoriesData.findIndex(cat => cat.id === categoryId);
    categoriesData.splice(categoryIndex, 1);
    
    // حفظ في localStorage
    localStorage.setItem('categoriesData', JSON.stringify(categoriesData));
    
    // تحديث العرض
    updateCategoriesGrid();
    
    // تحديث الموقع الرئيسي
    syncWithMainSite();
    
    showNotification(`تم حذف الفئة "${category.name}" بنجاح!`, 'success');
}

// توليد معرف فئة
function generateCategoryId(name) {
    return name.toLowerCase()
        .replace(/[أإآ]/g, 'ا')
        .replace(/[ة]/g, 'ه')
        .replace(/[ى]/g, 'ي')
        .replace(/\s+/g, '-')
        .replace(/[^a-zA-Z0-9\u0600-\u06FF-]/g, '')
        .substring(0, 20);
}