const registerForm = document.getElementById("register-form");
registerForm.addEventListener("submit", function(event) {
    event.preventDefault() //chan reaload mac dinh
    // Lấy dữ liệu ô input chữ
    const fullName = registerForm.fullName.value.trim();
    const username = registerForm.username.value.trim();
    const email = registerForm.email.value.trim();
    const password = registerForm.password.value.trim();
    // Lấy dữ liệu ô Radio Button được tích chọn
    const selectedGender = document.querySelector('input[name="gender"]:checked');
    const gender = selectedGender ? selectedGender.value : "Chưa chọn";
    console.log(fullName)
})