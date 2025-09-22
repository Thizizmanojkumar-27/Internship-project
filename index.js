    function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let errorMsg = document.getElementById("error-msg");

    errorMsg.innerHTML = "";
    if (name === "") {
        errorMsg.innerHTML = "Please enter your name!";
        return false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        errorMsg.innerHTML = "Enter a valid email address!";
        return false;
    }

    // If everything is valid
    alert("FORM SUBMITTED SUCCESSFULLY");
    return true;
}