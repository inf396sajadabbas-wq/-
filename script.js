// 1. دالة زر الترحيب في الصفحة الرئيسية
function welcomeMessage() {
    alert("أهلاً بكم في الموقع الرسمي لثانوية بابل الأهلية للبنين!");
}

// 2. تشغيل نموذج تسجيل الاستفسارات
document.getElementById("contactForm").addEventListener("submit", function(event) {
    // منع الصفحة من التحديث عند الضغط على إرسال
    event.preventDefault();

    // أخذ اسم الطالب من الحقل
    const studentName = document.getElementById("studentName").value;

    // إظهار رسالة تأكيد للطالب
    alert("شكراً لك يا " + studentName + "، تم استلام رسالتك بنجاح وسنتواصل معك قريباً.");

    // تفريغ الحقول بعد الإرسال
    this.reset();
});