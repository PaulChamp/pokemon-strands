
// import { createClient } from
//     "https://esm.sh/@supabase/supabase-js@2";

// // Replace these with your Supabase project values.
// const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
// const SUPABASE_KEY = "YOUR_SUPABASE_PUBLISHABLE_KEY";

// const supabase = createClient(
//     SUPABASE_URL,
//     SUPABASE_KEY
// );

// const form = document.getElementById("account-form");
// const emailInput = document.getElementById("email");
// const passwordInput = document.getElementById("password");

// const title = document.getElementById("account-title");
// const submitButton = document.getElementById("account-submit");
// const switchButton = document.getElementById("account-switch");
// const switchText = document.getElementById("account-switch-text");

// const message = document.getElementById("account-message");
// const signedInPanel = document.getElementById("signed-in-panel");
// const signedInEmail = document.getElementById("signed-in-email");
// const logoutButton = document.getElementById("logout-button");

// let accountMode = "login";

// // Switch between login and registration.
// function setAccountMode(mode) {
//     accountMode = mode;

//     const registering = mode === "register";

//     title.textContent = registering
//         ? "Create Account"
//         : "Log In";

//     submitButton.textContent = registering
//         ? "Create Account"
//         : "Log In";

//     switchText.textContent = registering
//         ? "Already have an account?"
//         : "Don't have an account?";

//     switchButton.textContent = registering
//         ? "Log In"
//         : "Create Account";

//     passwordInput.autocomplete = registering
//         ? "new-password"
//         : "current-password";

//     message.textContent = "";
// }

// switchButton.addEventListener("click", () => {
//     setAccountMode(
//         accountMode === "login" ? "register" : "login"
//     );
// });

// // Update the interface based on login status.
// function updateAccountUI(user) {
//     const signedIn = Boolean(user);

//     form.hidden = signedIn;
//     switchButton.hidden = signedIn;
//     switchText.hidden = signedIn;
//     signedInPanel.hidden = !signedIn;

//     signedInEmail.textContent = user?.email || "";

//     if (signedIn) {
//         message.textContent = "";
//     }
// }

// // Handle account creation and login.
// form.addEventListener("submit", async (event) => {
//     event.preventDefault();

//     const email = emailInput.value.trim();
//     const password = passwordInput.value;

//     submitButton.disabled = true;
//     message.textContent = "Please wait...";

//     try {
//         if (accountMode === "register") {
//             const { data, error } = await supabase.auth.signUp({
//                 email,
//                 password,
//                 options: {
//                     emailRedirectTo: new URL(
//                         "account.html",
//                         window.location.href
//                     ).href
//                 }
//             });

//             if (error) throw error;

//             if (data.session) {
//                 updateAccountUI(data.user);
//             } else {
//                 message.textContent =
//                     "Check your email for a confirmation link. " +
//                     "Once confirmed, return here to log in.";
//             }

//         } else {
//             const { data, error } =
//                 await supabase.auth.signInWithPassword({
//                     email,
//                     password
//                 });

//             if (error) throw error;

//             updateAccountUI(data.user);
//         }

//     } catch (error) {
//         message.textContent = error.message;
//     } finally {
//         submitButton.disabled = false;
//     }
// });

// // Log out.
// logoutButton.addEventListener("click", async () => {
//     const { error } = await supabase.auth.signOut();

//     if (error) {
//         message.textContent = error.message;
//         return;
//     }

//     updateAccountUI(null);
//     passwordInput.value = "";
//     message.textContent = "Logged out successfully.";
// });

// // Restore the login session when the page loads.
// async function initializeAccount() {
//     const { data, error } = await supabase.auth.getUser();

//     if (error && error.name !== "AuthSessionMissingError") {
//         console.warn("Account session:", error.message);
//     }

//     updateAccountUI(data?.user || null);
// }

// initializeAccount();

// // Keep the interface synchronized with auth changes.
// supabase.auth.onAuthStateChange((_event, session) => {
//     updateAccountUI(session?.user || null);
// });

// // Back button.
// document.getElementById("back-to-index")
//     ?.addEventListener("click", () => {
//         window.location.href = "index.html";
//     });

/* =========================================================
   BACK BUTTON
========================================================= */
const backButton = document.getElementById("back-to-index");
backButton.addEventListener(
    "click",
    () => {

        window.location.href =
            "index.html";

    }
);