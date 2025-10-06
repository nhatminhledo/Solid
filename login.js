(function () {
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
    var errorCode = getURLParameter('errorCode');
    var errorMessage = getURLParameter('message');
    if (errorCode && errorMessage) {
      var messageText = errorCode + ' - ' + decodeURIComponent((errorMessage + '').replace(/\+/g, '%20'));
      var errorEl = document.getElementById('error');
      if (errorEl) {
        errorEl.innerText = messageText;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
