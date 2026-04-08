// Buy button
function buyPhone(phone) {
    alert("You selected " + phone);
}

// Form validation
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        e.preventDefault();
        document.getElementById("error").innerText = "Please fill all fields!";
    }
});