// ------------------------------------------
// MULTI-USER REGISTRATION
// ------------------------------------------
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let user = document.getElementById("regUser").value.trim();
        let pass = document.getElementById("regPass").value.trim();
        let pass2 = document.getElementById("regPass2").value.trim();
        let regError = document.getElementById("regError");

        if (pass !== pass2) {
            regError.textContent = "Passwords do not match!";
            return;
        }

        // Load existing users
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Check if username already exists
        if (users.some(u => u.username === user)) {
            regError.textContent = "Username already exists!";
            return;
        }

        // Add new user
        users.push({ username: user, password: pass });

        // Save back to localStorage
        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration successful!");
        window.location.href = "login.html";
    });
}




/// ------------------------------------------
// MULTI-USER LOGIN
// ------------------------------------------
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let user = document.getElementById("loginUser").value.trim();
        let pass = document.getElementById("loginPass").value.trim();
        let loginError = document.getElementById("loginError");

        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Check if user exists
        const found = users.find(u => u.username === user && u.password === pass);

        if (found) {
            localStorage.setItem("loggedInUser", user);
            alert("Login successful!");
            window.location.href = "dashboard.html";
        } else {
            loginError.textContent = "Invalid username or password!";
        }
    });
}




// ------------------------------------------
// DASHBOARD PAGE LOGIC
// ------------------------------------------

// Protect dashboard from unauthorized access
if (window.location.pathname.includes("dashboard.html")) {
    const currentUser = localStorage.getItem("loggedInUser");

    if (!currentUser) {
        // User is not logged in
        window.location.href = "login.html";
    } else {
        // Show username dynamically
        const userNameElement = document.getElementById("userName");
        if (userNameElement) {
            userNameElement.textContent = currentUser;
        }
    }
}


// ------------------------------------------
// LOGOUT FUNCTION (Used in dashboard page)
// ------------------------------------------

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}


// ------------------------------------------
// PROFILE PAGE LOGIC
// ------------------------------------------

if (window.location.pathname.includes("profile.html")) {

    let currentUser = localStorage.getItem("username");
    let currentPass = localStorage.getItem("password");

    document.getElementById("profileUser").textContent = currentUser;
    document.getElementById("profilePass").textContent = currentPass;
}

function updateProfile() {
    let newUser = document.getElementById("newUser").value.trim();
    let newPass = document.getElementById("newPass").value.trim();
    let msg = document.getElementById("profileMsg");

    if (newUser.length < 3 || newPass.length < 5) {
        msg.textContent = "Username or Password too short!";
        return;
    }

    localStorage.setItem("username", newUser);
    localStorage.setItem("password", newPass);
    localStorage.setItem("loggedInUser", newUser);

    msg.style.color = "green";
    msg.textContent = "Profile updated successfully!";
}


// ------------------------------------------
// NOTES PAGE LOGIC
// ------------------------------------------

if (window.location.pathname.includes("notes.html")) {
    loadNotes();
}

function getNotesKey() {
    return "notes_" + localStorage.getItem("loggedInUser");
}

function addNote() {
    let noteInput = document.getElementById("noteInput");
    let note = noteInput.value.trim();

    if (note === "") return;

    let notes = JSON.parse(localStorage.getItem(getNotesKey())) || [];
    notes.push(note);

    localStorage.setItem(getNotesKey(), JSON.stringify(notes));

    noteInput.value = "";
    loadNotes();
}

function loadNotes() {
    let notesList = document.getElementById("notesList");
    let notes = JSON.parse(localStorage.getItem(getNotesKey())) || [];

    notesList.innerHTML = "";

    notes.forEach((note, index) => {
        notesList.innerHTML += `
            <li class="note-item">
                ${note}
                <span class="delete-btn" onclick="deleteNote(${index})">Delete</span>
            </li>
        `;
    });
}

function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem(getNotesKey())) || [];
    notes.splice(index, 1);
    localStorage.setItem(getNotesKey(), JSON.stringify(notes));
    loadNotes();
}

