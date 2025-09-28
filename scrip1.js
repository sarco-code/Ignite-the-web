// Formani yuborish
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validatsiya
    if (validateForm()) {
        // Loading holatini ko'rsatish
        const submitBtn = document.querySelector('.submit-btn');
        const btnText = submitBtn.querySelector('.btn-text');
        const spinner = submitBtn.querySelector('.loading-spinner');
        
        btnText.style.display = 'none';
        spinner.style.display = 'block';
        submitBtn.disabled = true;
        
        // Simulyatsiya: 2 soniya kutish
        setTimeout(() => {
            // Muvaffaqiyat modali ko'rsatish
            document.getElementById('successModal').classList.add('active');
            
            // Formani reset qilish
            this.reset();
            
            // Loading holatini yashirish
            btnText.style.display = 'block';
            spinner.style.display = 'none';
            submitBtn.disabled = false;
        }, 2000);
    }
});

// Formani validatsiya qilish
function validateForm() {
    let isValid = true;
    
    // Ism familya validatsiyasi
    const fullName = document.getElementById('fullName');
    const nameError = document.getElementById('nameError');
    if (fullName.value.trim().length < 2) {
        nameError.textContent = 'Ism familya kamida 2 ta belgidan iborat bo\'lishi kerak';
        fullName.classList.add('error');
        isValid = false;
    } else {
        nameError.textContent = '';
        fullName.classList.remove('error');
    }
    
    // Email validatsiyasi
    const email = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        emailError.textContent = 'Iltimos, to\'g\'ri email manzil kiriting';
        email.classList.add('error');
        isValid = false;
    } else {
        emailError.textContent = '';
        email.classList.remove('error');
    }
    
    // Parol validatsiyasi
    const password = document.getElementById('password');
    const passwordError = document.getElementById('passwordError');
    if (password.value.length < 8) {
        passwordError.textContent = 'Parol kamida 8 ta belgidan iborat bo\'lishi kerak';
        password.classList.add('error');
        isValid = false;
    } else {
        passwordError.textContent = '';
        password.classList.remove('error');
    }
    
    // Parolni tasdiqlash - BU QISMI TUZATILDI
    const confirmPassword = document.getElementById('confirmPassword');
    const confirmError = document.getElementById('confirmError');
    
    // Avval parol maydoni bo'sh emasligini tekshiramiz
    if (password.value.length === 0) {
        confirmError.textContent = 'Avval parol kiriting';
        confirmPassword.classList.add('error');
        isValid = false;
    }
    // Keyin parollar mos kelishini tekshiramiz
    else if (password.value !== confirmPassword.value) {
        confirmError.textContent = 'Parollar mos kelmadi!';
        confirmPassword.classList.add('error');
        isValid = false;
    } else {
        confirmError.textContent = '';
        confirmPassword.classList.remove('error');
    }
    
    // Shartlar validatsiyasi
    const terms = document.getElementById('terms');
    const termsError = document.getElementById('termsError');
    if (!terms.checked) {
        termsError.textContent = 'Foydalanish shartlari bilan rozilik bildirishingiz kerak';
        isValid = false;
    } else {
        termsError.textContent = '';
    }
    
    return isValid;
}

// Real-time validatsiya - BU QISMI YANGILANDI
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', function() {
        // Xatoliklarni real-time tozalash
        const errorElement = this.parentElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = '';
        }
        this.classList.remove('error');
        
        // Parolni tasdiqlashni real-time tekshirish
        if (this.id === 'password' || this.id === 'confirmPassword') {
            checkPasswordMatch();
        }
    });
});

// Parollarni solishtirish funksiyasi - YANGI FUNKSIYA
function checkPasswordMatch() {
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const confirmError = document.getElementById('confirmError');
    
    // Agar ikkala maydon ham to'ldirilgan bo'lsa
    if (password.value && confirmPassword.value) {
        if (password.value !== confirmPassword.value) {
            confirmError.textContent = 'Parollar mos kelmadi!';
            confirmPassword.classList.add('error');
        } else {
            confirmError.textContent = '';
            confirmPassword.classList.remove('error');
        }
    }
}

// Parolni ko'rsatish/yashirish funksiyalari - YANGI FUNKSIYALAR
function togglePasswordVisibility(fieldId) {
    const passwordField = document.getElementById(fieldId);
    const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordField.setAttribute('type', type);
}

// Modalni yopish
function closeModal() {
    // Aslida bu sahifadan chiqish yoki orqaga qaytish bo'ladi
    alert('Registratsiya bekor qilindi');
}

// Muvaffaqiyat modalini yopish
function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('active');
    // Aslida bu yerda foydalanuvchini boshqa sahifaga yo'naltirish mumkin
    alert('Ro\'yxatdan muvaffaqiyatli o\'tdingiz!');
}

// Ijtimoiy tarmoq tugmalari
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const platform = this.classList.contains('google-btn') ? 'Google' : 'Facebook';
        alert(`${platform} orqali ro'yxatdan o'tish hozircha mavjud emas`);
    });
});

// Enter tugmasi bilan yuborish
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.querySelector('.submit-btn').click();
    }
});