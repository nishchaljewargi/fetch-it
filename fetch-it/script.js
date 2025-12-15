// This code only runs if we are on the login page
document.addEventListener('DOMContentLoaded', () => {
    
    // Get the buttons and forms
    const showLoginBtn = document.getElementById('show-login-btn');
    const showSignupBtn = document.getElementById('show-signup-btn');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    // Check if the elements exist before adding listeners
    if (showLoginBtn && showSignupBtn && loginForm && signupForm) {

        // Event listener for "Show Login" button
        showLoginBtn.addEventListener('click', () => {
            loginForm.style.display = 'block';
            signupForm.style.display = 'none';
            
            showLoginBtn.classList.add('active');
            showSignupBtn.classList.remove('active');
        });

        // Event listener for "Show Sign Up" button
        showSignupBtn.addEventListener('click', () => {
            loginForm.style.display = 'none';
            signupForm.style.display = 'block';

            showLoginBtn.classList.remove('active');
            showSignupBtn.classList.add('active');
        });
    }
});