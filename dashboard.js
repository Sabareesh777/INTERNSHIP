
// SELECT HTML ELEMENTS

let form = document.querySelector("#loginForm");

let loginPage = document.getElementById("loginPage");

let dashboard = document.getElementById("dashboard");

let errorMessage = document.getElementById("errorMessage");


// SAMPLE TASKS ARRAY

let tasks = [
    "Complete JavaScript basics",
    "Practise DOM manipulation",
    "Learn HTML and CSS",
    "Build a dashboard"
];


// FORM SUBMISSION

form.addEventListener("submit", function(event) {

    // Stop page refreshing
    event.preventDefault();

    // GET INPUT VALUES

    let name = document.getElementById("fullName").value.trim();

    let email = document.getElementById("email").value.trim();

    let phone = document.getElementById("phone").value.trim();

    let password = document.getElementById("password").value;

    let confirmPassword = document.getElementById("confirmPassword").value;

    let dob = document.getElementById("dob").value;

    let gender = document.getElementById("gender").value;

    let country = document.getElementById("country").value.trim();

    let city = document.getElementById("city").value.trim();

    let address = document.getElementById("address").value.trim();

    let postalCode = document.getElementById("postalCode").value.trim();

    let terms = document.getElementById("terms").checked;


    // CHECK REQUIRED FIELDS

    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        password === "" ||
        confirmPassword === "" ||
        dob === "" ||
        gender === "" ||
        country === "" ||
        city === "" ||
        address === "" ||
        postalCode === ""
    ) {
        errorMessage.textContent = "Please fill in all fields.";
        return;
    }


    // CHECK EMAIL

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        errorMessage.textContent = "Please enter a valid email address.";
        return;
    }


    // CHECK PHONE NUMBER

    let phoneDigits = phone.replace(/\D/g, "");

    if (phoneDigits.length !== 10) {
        errorMessage.textContent = "Phone number must contain 10 digits.";
        return;
    }


    // CHECK PASSWORD

    if (password !== confirmPassword) {
        errorMessage.textContent = "Passwords do not match.";
        return;
    }


    // CHECK TERMS

    if (terms === false) {
        errorMessage.textContent = "Please accept the terms and conditions.";
        return;
    }


    // CREATE USER OBJECT

    const user = {
        name: name,
        email: email,
        phone: phone,
        dob: dob,
        gender: gender,
        country: country,
        city: city,
        address: address,
        postalCode: postalCode
    };


    // SHOW DASHBOARD

    errorMessage.textContent = "";

    loginPage.classList.add("hidden");

    dashboard.classList.remove("hidden");


    // DISPLAY WELCOME MESSAGE

    document.getElementById("welcomeMessage").textContent =
        "Welcome, " + user.name + "!";


    // DISPLAY PROFILE DETAILS

    document.getElementById("profileName").textContent =
        "Name: " + user.name;

    document.getElementById("profileEmail").textContent =
        "Email: " + user.email;

    document.getElementById("profilePhone").textContent =
        "Phone: " + user.phone;


    // DISPLAY TASKS USING A LOOP

    let taskList = document.getElementById("taskList");

    taskList.textContent = "";

    for (let i = 0; i < tasks.length; i++) {

        let listItem = document.createElement("li");

        listItem.textContent = tasks[i];

        taskList.appendChild(listItem);

    }

});


// LOGOUT FUNCTION

let logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("submit", function() {

    // Hide dashboard
    dashboard.classList.add("hidden");

    // Show login page
    loginPage.classList.remove("hidden");

    // Clear form fields
    form.reset();

    // Clear error message
    errorMessage.textContent = "";

});
