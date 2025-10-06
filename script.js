/**
 * OIDC Demo Login - JavaScript functionality
 * Handles URL parameter parsing and error display
 */

/**
 * Get URL parameter value by name
 * @param {string} sParam - The parameter name to search for
 * @returns {string|undefined} - The parameter value or undefined if not found
 */
function getURLParameter(sParam) {
    const sPageURL = window.location.search.substring(1);
    const sURLVariables = sPageURL.split('&');
    
    for (let i = 0; i < sURLVariables.length; i++) {
        const sParameterName = sURLVariables[i].split('=');
        if (sParameterName[0] === sParam) {
            return sParameterName[1];
        }
    }
    return undefined;
}

/**
 * Decode URL-encoded string
 * @param {string} str - The string to decode
 * @returns {string} - The decoded string
 */
function decodeURLString(str) {
    return decodeURIComponent((str + '').replace(/\+/g, '%20'));
}

/**
 * Display error message if error parameters are present in URL
 */
function displayErrorMessage() {
    const errorCode = getURLParameter("errorCode");
    const errorMessage = getURLParameter("message");
    const errorElement = document.getElementById("error");
    
    if (errorCode && errorMessage) {
        const decodedMessage = decodeURLString(errorMessage);
        errorElement.textContent = `${errorCode} - ${decodedMessage}`;
        errorElement.classList.add('show');
    }
}

/**
 * Initialize the application
 * Sets up event listeners and displays any error messages
 */
function init() {
    // Display error message if present in URL
    displayErrorMessage();
    
    // Add form validation
    const form = document.querySelector('.login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    form.addEventListener('submit', function(e) {
        // Basic validation
        if (!usernameInput.value.trim()) {
            e.preventDefault();
            showError('Username is required');
            return;
        }
        
        if (!passwordInput.value.trim()) {
            e.preventDefault();
            showError('Password is required');
            return;
        }
    });
    
    // Clear error message when user starts typing
    [usernameInput, passwordInput].forEach(input => {
        input.addEventListener('input', function() {
            hideError();
        });
    });
}

/**
 * Show error message
 * @param {string} message - The error message to display
 */
function showError(message) {
    const errorElement = document.getElementById("error");
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

/**
 * Hide error message
 */
function hideError() {
    const errorElement = document.getElementById("error");
    errorElement.classList.remove('show');
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);