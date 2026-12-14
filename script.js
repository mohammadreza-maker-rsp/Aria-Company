// فرم تماس
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
// دریافت اطلاعات فرم
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const userMessage = document.getElementById("userMessage");
[userName, userEmail, userMessage].forEach(field => {
    field.addEventListener("input", function() {
        formMessage.textContent = "";
    });
});
// بررسی فرم هنگام ارسال
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (
        userName.value.trim() === "" ||
        userEmail.value.trim() === "" ||
        userMessage.value.trim() === ""
    ) {
        formMessage.textContent = "لطفاً تمام کادرها را پر کنید!";
        formMessage.style.color = "red";
        return;
    }

    formMessage.textContent = "پیام شما با موفقیت ثبت شد!";
    formMessage.style.color = "green";

    contactForm.reset();
});
// دکمه بازگشت به بالای صفحه
const backToTop = document.getElementById("backToTop");
// دکمه بازگشت به بالای صفحه
backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});