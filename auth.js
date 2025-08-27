// تهيئة Firebase Auth
let auth;
let db;

// Wait for Firebase to load
document.addEventListener('DOMContentLoaded', function() {
    // Check if Firebase is available
    if (typeof firebase !== 'undefined') {
        auth = firebase.auth();
        db = firebase.firestore();
        
        // Check authentication state
        auth.onAuthStateChanged(function(user) {
            if (user) {
                // User is logged in, redirect to homepage
                console.log('User logged in:', user.email);
                // Save user data
                saveUserData(user);
                
                // Redirect after 2 seconds if on login page
                if (window.location.pathname.includes('login.html')) {
                    showSuccessMessage('Login successful! Redirecting...');
                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 2000);
                }
            }
        });
        
        console.log('🔥 Firebase Auth loaded successfully');
    } else {
        console.error('❌ Firebase failed to load');
        showErrorMessage('System error, please reload the page');
    }
    
    // Bind events
    setupEventListeners();
});

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // نموذج تسجيل الدخول
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // نموذج التسجيل
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
}

// معالج تسجيل الدخول
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showErrorMessage('يرجى ملء جميع الحقول');
        return;
    }
    
    showLoading(true);
    
    try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        console.log('تم تسجيل الدخول:', userCredential.user.email);
        showSuccessMessage('تم تسجيل الدخول بنجاح!');
        
        // Firebase Auth سيتولى إعادة التوجيه تلقائياً
    } catch (error) {
        console.error('خطأ في تسجيل الدخول:', error);
        handleAuthError(error);
    } finally {
        showLoading(false);
    }
}

// معالج التسجيل
async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    if (!name || !email || !password) {
        showErrorMessage('يرجى ملء جميع الحقول');
        return;
    }
    
    if (password.length < 6) {
        showErrorMessage('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
        return;
    }
    
    showLoading(true);
    
    try {
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        
        // تحديث الملف الشخصي
        await userCredential.user.updateProfile({
            displayName: name
        });
        
        // إرسال رسالة تحقق للإيميل
        await userCredential.user.sendEmailVerification();
        
        console.log('تم إنشاء الحساب:', userCredential.user.email);
        showSuccessMessage('تم إنشاء الحساب بنجاح! تحقق من بريدك الإلكتروني.');
        
        // حفظ بيانات المستخدم في Firestore
        await saveUserToFirestore(userCredential.user, name);
        
    } catch (error) {
        console.error('خطأ في إنشاء الحساب:', error);
        handleAuthError(error);
    } finally {
        showLoading(false);
    }
}

// تسجيل الدخول بـ Google
async function signInWithGoogle() {
    showLoading(true);
    
    try {
        const provider = new firebase.auth.GoogleAuthProvider();
        provider.addScope('email');
        provider.addScope('profile');
        
        const result = await auth.signInWithPopup(provider);
        console.log('تم تسجيل الدخول بـ Google:', result.user.email);
        
        // حفظ بيانات المستخدم
        await saveUserToFirestore(result.user, result.user.displayName);
        
        showSuccessMessage('تم تسجيل الدخول بـ Google بنجاح!');
        
    } catch (error) {
        console.error('خطأ في تسجيل الدخول بـ Google:', error);
        
        if (error.code === 'auth/popup-closed-by-user') {
            showErrorMessage('تم إلغاء تسجيل الدخول');
        } else {
            handleAuthError(error);
        }
    } finally {
        showLoading(false);
    }
}

// إعادة تعيين كلمة المرور
async function resetPassword() {
    const email = document.getElementById('loginEmail').value;
    
    if (!email) {
        showErrorMessage('يرجى إدخال بريدك الإلكتروني أولاً');
        return;
    }
    
    showLoading(true);
    
    try {
        await auth.sendPasswordResetEmail(email);
        showSuccessMessage('تم إرسال رابط إعادة تعيين كلمة المرور لبريدك الإلكتروني');
    } catch (error) {
        console.error('خطأ في إعادة تعيين كلمة المرور:', error);
        handleAuthError(error);
    } finally {
        showLoading(false);
    }
}

// حفظ بيانات المستخدم في Firestore
async function saveUserToFirestore(user, displayName) {
    if (!db) return;
    
    try {
        const userData = {
            uid: user.uid,
            email: user.email,
            displayName: displayName || user.displayName || '',
            photoURL: user.photoURL || '',
            emailVerified: user.emailVerified,
            lastLoginAt: firebase.firestore.FieldValue.serverTimestamp(),
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            role: 'user', // دور المستخدم العادي
            coursesAccessed: [],
            cpaCompletions: 0
        };\n        
        await db.collection('users').doc(user.uid).set(userData, { merge: true });
        console.log('تم حفظ بيانات المستخدم في Firestore');
        
    } catch (error) {
        console.error('خطأ في حفظ بيانات المستخدم:', error);
    }
}

// حفظ بيانات المستخدم محلياً
function saveUserData(user) {
    const userData = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || '',
        photoURL: user.photoURL || '',
        emailVerified: user.emailVerified
    };
    
    localStorage.setItem('currentUser', JSON.stringify(userData));
}

// التبديل بين التبويبات
function switchTab(tabName) {
    // إزالة الفئة النشطة من جميع الأزرار والنماذج
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    
    // إضافة الفئة النشطة للتبويب المحدد
    event.target.classList.add('active');
    
    if (tabName === 'login') {
        document.getElementById('loginForm').classList.add('active');
    } else {
        document.getElementById('registerForm').classList.add('active');
    }
    
    // مسح الرسائل
    hideMessages();
}

// معالجة أخطاء المصادقة
function handleAuthError(error) {
    let message = 'حدث خطأ غير متوقع';
    
    switch (error.code) {
        case 'auth/user-not-found':
            message = 'لا يوجد حساب بهذا البريد الإلكتروني';
            break;
        case 'auth/wrong-password':
            message = 'كلمة المرور غير صحيحة';
            break;
        case 'auth/email-already-in-use':
            message = 'هذا البريد الإلكتروني مستخدم بالفعل';
            break;
        case 'auth/weak-password':
            message = 'كلمة المرور ضعيفة جداً';
            break;
        case 'auth/invalid-email':
            message = 'البريد الإلكتروني غير صالح';
            break;
        case 'auth/user-disabled':
            message = 'هذا الحساب معطل';
            break;
        case 'auth/too-many-requests':
            message = 'محاولات كثيرة جداً، يرجى المحاولة لاحقاً';
            break;
        case 'auth/network-request-failed':
            message = 'خطأ في الاتصال بالإنترنت';
            break;
        default:
            message = error.message || 'حدث خطأ غير متوقع';
    }
    
    showErrorMessage(message);
}

// إظهار رسالة خطأ
function showErrorMessage(message) {
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    
    successDiv.style.display = 'none';
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    
    // إخفاء الرسالة بعد 5 ثوانٍ
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 5000);
}

// إظهار رسالة نجاح
function showSuccessMessage(message) {
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    
    errorDiv.style.display = 'none';
    successDiv.textContent = message;
    successDiv.style.display = 'block';
    
    // إخفاء الرسالة بعد 5 ثوانٍ
    setTimeout(() => {
        successDiv.style.display = 'none';
    }, 5000);
}

// إخفاء جميع الرسائل
function hideMessages() {
    document.getElementById('errorMessage').style.display = 'none';
    document.getElementById('successMessage').style.display = 'none';
}

// إظهار/إخفاء مؤشر التحميل
function showLoading(show) {
    const loadingDiv = document.getElementById('loading');
    loadingDiv.style.display = show ? 'block' : 'none';
    
    // تعطيل/تفعيل الأزرار
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.disabled = show;
        btn.style.opacity = show ? '0.6' : '1';
    });
}

// التحقق من حالة تسجيل الدخول عند تحميل صفحات أخرى
function checkAuthState() {
    return new Promise((resolve) => {
        if (typeof firebase !== 'undefined' && firebase.auth) {
            const unsubscribe = firebase.auth().onAuthStateChanged(function(user) {
                unsubscribe(); // إلغاء الاشتراك بعد أول فحص
                resolve(user);
            });
        } else {
            resolve(null);
        }
    });
}

// تسجيل الخروج
async function signOut() {
    try {
        await auth.signOut();
        localStorage.removeItem('currentUser');
        console.log('تم تسجيل الخروج بنجاح');
        window.location.href = 'login.html';
    } catch (error) {
        console.error('خطأ في تسجيل الخروج:', error);
    }
}

// تصدير الوظائف للاستخدام العام
window.checkAuthState = checkAuthState;
window.signOut = signOut;
window.switchTab = switchTab;
window.signInWithGoogle = signInWithGoogle;
window.resetPassword = resetPassword;