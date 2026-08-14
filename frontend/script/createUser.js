const registerForm = document.querySelector("#register-form");
const fullnameInput = document.querySelector("#fullname");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");

registerForm.addEventListener("submit", async (e)=>{
    e.preventDefault();
    console.log("Form Sumitted");
    
    const newUser = {
        fullname : fullnameInput.value,
        email : emailInput.value.toLowerCase(),
        password : passwordInput.value,
    };
    console.log(newUser);

    //! SEND NEWUSER TO DATABASE
    await fetch("http://localhost:5000/users", {
        method : "POST",
        body : JSON.stringify(newUser),
        headers : {
            "content-type" : "application/json"
        }
    })

    //! NAVGATE TO ALL USER PAGE
    window.location.href = "AllUsers.html"
    
});


