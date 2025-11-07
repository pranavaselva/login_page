document.addEventListener("DOMContentLoaded", () =>{


    const loginForm = document.getElementById("login-form");
    const passwordInput = document.getElementById("password");
    const showPasswordCheckbox = document.getElementById("show-password");
    const passwordStrengthMsg  = document.getElementById("password-strength-msg");
    const formErrorMsg = document.getElementById("form-err-msg");
    const loginButton = document.getElementById("login-button");


    showPasswordCheckbox.addEventListener("change", () =>{

        passwordInput.type  = showPasswordCheckbox.checked ? "text" : "password";
    })


    passwordInput.addEventListener("input", () =>{
        const password = passwordInput.value;
        let strtxt = "";
        let strclas = "";

        const hasUpperCase = /[A-Z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const hasSymbol = /[^A-Za-z0-9]/.test(password);
        const isLongEnough = password.length >= 8;

        if(password.length ===0){
            strtxt = "";
            strclas = "";
        } else if(isLongEnough && hasUpperCase && hasNumber && hasSymbol){
            strtxt = "Strong Password";
            strclas = "strong";
        } else if(isLongEnough && (hasUpperCase || hasNumber || hasSymbol)){
            strtxt = "Medium Strength Password";
            strclas = "medium";
        } else {
            strtxt = "Weak Password (min 8 chars, include uppercase, number, symbol)";
            strclas = "weak";
        }

        passwordStrengthMsg.textContent = strtxt;
        passwordStrengthMsg.className = strclas;
    });

    loginForm.addEventListener("submit", (e) =>{
        e.preventDefault(); 
        formErrorMsg.textContent = "";

        const username = document.getElementById("username").value;
        const password = passwordInput.value;

        if (username.trim() === "" || password.trim() === "") {
            formErrorMsg.textContent = "Please fill in all fields.";
            return; 
        }

        if (passwordStrengthMsg.classList.contains("weak") || password.length === 0) {
            formErrorMsg.textContent = "Password is too weak to log in.";
            return; 
        }

        loginButton.disabled = true;
        loginButton.textContent = "Logging in...";

        // setTimeout(() => {
        //     window.location.href = "success.html";

            
        // }, 100);
        window.location.href = "success.html";
    
    })
})