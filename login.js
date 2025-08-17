function validateform(){
    let user = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if (user ===""|| pass === ""){
        alert("both fields need to be field in");
        return false;
    }
    return true;
}