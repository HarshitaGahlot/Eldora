
import { supabase } from "./config/supabase-config.js";

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // GET HTML ELEMENTS
    // =====================================

    const patientButton = document.getElementById("patientButton");
    const caregiverButton = document.getElementById("caregiverButton");

    const loginOverlay = document.getElementById("loginOverlay");
    const closeLogin = document.getElementById("closeLogin");

    const loginTitle = document.getElementById("loginTitle");
    const loginType = document.getElementById("loginType");
    const loginDescription = document.getElementById("loginDescription");

    const loginForm = document.getElementById("loginForm");

    const nameField = document.getElementById("nameField");
    const fullNameInput = document.getElementById("fullName");

    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    const authSubmit = document.getElementById("authSubmit");
    const authMessage = document.getElementById("authMessage");
    const toggleAuth = document.getElementById("toggleAuth");

    const languageSelector = document.getElementById("languageSelector");


    // =====================================
    // VARIABLES
    // =====================================

    let currentRole = null;
    let isSignup = false;
    let previousButton = null;


    // =====================================
    // DISPLAY AUTHENTICATION MESSAGE
    // =====================================

    function showMessage(message, isError = false) {

        authMessage.textContent = message;

        authMessage.style.color = isError ? "#B42318" : "#287A50";

    }


    // =====================================
    // RESET AUTHENTICATION FORM
    // =====================================

    function resetAuthForm() {

        loginForm.reset();

        isSignup = false;

        nameField.hidden = true;

        fullNameInput.required = false;

        passwordInput.autocomplete = "current-password";

        authSubmit.textContent = "Login";

        toggleAuth.textContent = "Create an account";

        showMessage("");

    }


    // =====================================
    // OPEN LOGIN POPUP
    // =====================================

    function openLogin(role, button) {

        previousButton = button;

        currentRole = role;

        resetAuthForm();

        loginOverlay.hidden = false;

        document.body.style.overflow = "hidden";

        if (role === "patient") {

            loginType.textContent = "PATIENT LOGIN";

            loginTitle.textContent = "Welcome back!";

            loginDescription.textContent =
                "Your friendly companion is here. Please enter your details to continue.";

        } else {

            loginType.textContent = "CAREGIVER LOGIN";

            loginTitle.textContent = "Welcome, Caregiver!";

            loginDescription.textContent =
                "Stay connected and continue supporting your loved one.";

        }

        emailInput.focus();

    }


    // =====================================
    // CLOSE LOGIN POPUP
    // =====================================

    function closeLoginPopup() {

        loginOverlay.hidden = true;

        document.body.style.overflow = "";

        resetAuthForm();

        if (previousButton) {

            previousButton.focus();

        }

    }


    // =====================================
    // PATIENT BUTTON
    // =====================================

    patientButton.addEventListener("click", () => {

        openLogin("patient", patientButton);

    });


    // =====================================
    // CAREGIVER BUTTON
    // =====================================

    caregiverButton.addEventListener("click", () => {

        openLogin("caregiver", caregiverButton);

    });


    // =====================================
    // CLOSE BUTTON
    // =====================================

    closeLogin.addEventListener("click", () => {

        closeLoginPopup();

    });


    // =====================================
    // CLICK OUTSIDE POPUP
    // =====================================

    loginOverlay.addEventListener("click", (event) => {

        if (event.target === loginOverlay) {

            closeLoginPopup();

        }

    });


    // =====================================
    // ESCAPE KEY
    // =====================================

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && !loginOverlay.hidden) {

            closeLoginPopup();

        }

    });


    // =====================================
    // SWITCH BETWEEN LOGIN AND SIGNUP
    // =====================================

    toggleAuth.addEventListener("click", () => {

        isSignup = !isSignup;

        showMessage("");

        if (isSignup) {

            nameField.hidden = false;

            fullNameInput.required = true;

            passwordInput.autocomplete = "new-password";

            authSubmit.textContent = "Create Account";

            toggleAuth.textContent = "Login instead";

            loginTitle.textContent = "Create your account";

            loginDescription.textContent =
                "Let's get started with your Eldora journey.";

        } else {

            nameField.hidden = true;

            fullNameInput.required = false;

            passwordInput.autocomplete = "current-password";

            authSubmit.textContent = "Login";

            toggleAuth.textContent = "Create an account";

            loginTitle.textContent = "Welcome back!";

            loginDescription.textContent =
                "Please enter your details to continue.";

        }

    });


    // =====================================
    // AUTHENTICATION FORM
    // =====================================

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email = emailInput.value.trim();

        const password = passwordInput.value;

        const fullName = fullNameInput.value.trim();

        if (!currentRole) {

            showMessage("Please select Patient or Caregiver.", true);

            return;

        }

        if (isSignup && !fullName) {

            showMessage("Please enter your full name.", true);

            return;

        }

        authSubmit.disabled = true;

        authSubmit.textContent = "Please wait...";

        showMessage("");


        try {

            // =====================================
            // SIGN UP
            // =====================================

            if (isSignup) {

                const { data, error } = await supabase.auth.signUp({

                    email: email,

                    password: password,

                    options: {

                        emailRedirectTo: window.location.origin,

                        data: {

                            full_name: fullName,

                            role: currentRole,

                            preferred_language: languageSelector.value

                        }

                    }

                });


                if (error) {

                    throw error;

                }


                if (data.session) {

                    showMessage(
                        "Your account has been created successfully! Your profile is ready."
                    );

                } else {

                    showMessage(
                        "Account created! Please check your email and confirm your address before logging in."
                    );

                }

            }


            // =====================================
            // LOGIN
            // =====================================

            else {

                const { data, error } = await supabase.auth.signInWithPassword({

                    email: email,

                    password: password

                });


                if (error) {

                    throw error;

                }


                // CHECK USER ROLE

                const { data: profile, error: profileError } = await supabase

                    .from("profiles")

                    .select("id, full_name, role, preferred_language")

                    .eq("id", data.user.id)

                    .single();


                if (profileError || !profile) {

                    await supabase.auth.signOut();

                    throw new Error(
                        "Your profile could not be found. Please contact support."
                    );

                }


                if (profile.role !== currentRole) {

                    await supabase.auth.signOut();

                    throw new Error(
                        "This account belongs to a different user type. Please select the correct login option."
                    );

                }


                showMessage(
    "Welcome back, " + profile.full_name + "! Login successful."
);

console.log("Logged-in user:", profile);

// Redirect according to user role
if (profile.role === "patient") {
    window.location.href = "patient-dashboard.html";
}
else if (profile.role === "caregiver") {
    window.location.href = "caregiver-dashboard.html";
}

            }

        }


        catch (error) {

            console.error("Authentication error:", error);

            showMessage(error.message, true);

        }


        finally {

            authSubmit.disabled = false;

            authSubmit.textContent = isSignup
                ? "Create Account"
                : "Login";

        }

    });


    // =====================================
    // LANGUAGE PREFERENCE
    // =====================================

    const savedLanguage = localStorage.getItem("eldora-language");

    if (savedLanguage) {

        const languageExists = Array.from(

            languageSelector.options

        ).some(option => option.value === savedLanguage);

        if (languageExists) {

            languageSelector.value = savedLanguage;

        }

    }


    languageSelector.addEventListener("change", () => {

        localStorage.setItem(

            "eldora-language",

            languageSelector.value

        );

    });


});
