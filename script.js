// انتظر حتى يتم تحميل كل شيء
document.addEventListener('DOMContentLoaded', function() {
    
    // قم بتشغيل مكتبة الأنيميشن
    AOS.init({
        duration: 800, // مدة الأنيميشن (بالمللي ثانية)
        once: true,    // الأنيميشن يحدث مرة واحدة فقط
        offset: 50,    // يبدأ الأنيميشن قبل الوصول للقسم بـ 50 بكسل
    });

});