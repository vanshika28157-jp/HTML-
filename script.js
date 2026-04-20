function checkPassword() {
    let pass = document.getElementById("password").value;

    if (pass === "amish") {
        document.getElementById("step1").classList.add("hidden");
        document.getElementById("step2").classList.remove("hidden");
    } else {
        alert("Wrong Password");
    }
}

function checkOTP() {
    let otp = document.getElementById("otp").value;

    if (otp === "8058") {
        document.getElementById("step2").classList.add("hidden");
        document.getElementById("step3").classList.remove("hidden");
    } else {
        alert("Invalid OTP");
    }
}

function biometricAuth() {
    alert("Fingerprint Verified!");
    alert("Face scan Verified!");

    document.getElementById("step3").classList.add("hidden");
    document.getElementById("success").classList.remove("hidden");
}