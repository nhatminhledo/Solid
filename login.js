function getURLParameter(sParam) {
    var sPageURL = window.location.search.substring(1);
    var sURLVariables = sPageURL.split('&');
    for (var i = 0; i < sURLVariables.length; i++) {
        var sParameterName = sURLVariables[i].split('=');
        if (sParameterName[0] == sParam) {
            return sParameterName[1];
        }
    }
}

function init() {
    var errorCode = getURLParameter("errorCode");
    var errorMessage = getURLParameter("message");
    if (errorCode && errorMessage) {
        var errorElement = document.getElementById("error");
        errorElement.innerText = errorCode + " - " + decodeURIComponent((errorMessage + '').replace(/\+/g, '%20'));
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    init();
});