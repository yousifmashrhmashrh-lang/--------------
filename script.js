// ===== جلب العناصر من HTML =====
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

// ===== متغير لتخزين العملية الحالية =====
let currentInput = '';   // النص الظاهر حالياً

// ===== دالة تحديث الشاشة =====
function updateDisplay() {
    display.textContent = currentInput || '0';
}

// ===== حلقة على كل الأزرار لربط حدث النقر =====
buttons.forEach(button => {
    button.addEventListener('click', () => {

        const value = button.dataset.value; // القيمة المخزنة في data-value

        // 1) زر AC: تصفير كامل
        if (value === 'AC') {
            currentInput = '';
        }

        // 2) زر DEL: حذف آخر حرف
        else if (value === 'DEL') {
            currentInput = currentInput.slice(0, -1);
        }

        // 3) زر = : حساب النتيجة
        else if (value === '=') {
            try {
                // استبدال رموز العرض برموز JS
                currentInput = String(eval(currentInput));
            } catch {
                currentInput = 'خطأ';
            }
        }

        // 4) أي زر آخر: إضافته للشاشة
        else {
            // منع بدء العملية بعامل حسابي (إلا السالب)
            if (currentInput === '' && ['+', '*', '/', '%', '.'].includes(value)) return;
            currentInput += value;
        }

        // تحديث الشاشة بعد كل ضغطة
        updateDisplay();
    });
});

// عرض 0 عند بدء التشغيل
updateDisplay();