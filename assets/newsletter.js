(function () {
  var MAILTO = "mailto:skylinesundries@gmail.com?subject=Subscribe";
  var action = (window.SKYLINE_NEWSLETTER_ACTION || "").trim();
  var forms = document.querySelectorAll("[data-newsletter-form]");
  if (!forms.length) return;

  function mailtoFor(email) {
    var body = "Please subscribe this address to Skyline Sundries issues:\n\n" + email;
    return MAILTO + "&body=" + encodeURIComponent(body);
  }

  forms.forEach(function (form) {
    var emailInput = form.querySelector('input[type="email"]');
    var note = form.parentNode.querySelector("[data-newsletter-note]");

    if (action) {
      form.setAttribute("action", action);
      form.setAttribute("method", "post");
      if (note) {
        note.textContent = "We send a short note when a new issue is published. You can unsubscribe at any time.";
      }
      return;
    }

    form.setAttribute("action", MAILTO);
    form.setAttribute("method", "get");
    if (note) {
      note.innerHTML =
        'Until the mailing list is connected, Subscribe opens an email to <a href="' +
        MAILTO +
        '">skylinesundries@gmail.com</a> with the subject Subscribe.';
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = emailInput ? emailInput.value.trim() : "";
      if (!email) {
        if (emailInput) emailInput.reportValidity();
        return;
      }
      window.location.href = mailtoFor(email);
    });
  });
})();
