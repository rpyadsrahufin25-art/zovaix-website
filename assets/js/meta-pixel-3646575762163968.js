/* ZOVAIX Meta Pixel for zovaix.com Final (dataset 3646575762163968). */
(function (window, document) {
  if (window.fbq) return;

  var fbq = window.fbq = function () {
    fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
  };
  if (!window._fbq) window._fbq = fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];

  var pixelScript = document.createElement('script');
  pixelScript.async = true;
  pixelScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
  pixelScript.onload = function () { window.dispatchEvent(new Event('zovaix:pixel-ready')); };
  pixelScript.onerror = function () { window.dispatchEvent(new Event('zovaix:pixel-blocked')); };
  var firstScript = document.getElementsByTagName('script')[0];
  if (firstScript && firstScript.parentNode) firstScript.parentNode.insertBefore(pixelScript, firstScript);

  fbq('init', '3646575762163968');
  fbq('track', 'PageView');

  function clean(value, max) {
    return String(value || '').replace(/\s+/g, ' ').trim().slice(0, max || 120);
  }

  function trackButtonClick(event) {
    var element = event.currentTarget;
    var label = clean(element.getAttribute('aria-label') || element.innerText || element.textContent, 120);
    var destination = element.tagName === 'A' ? clean(element.href, 300) : '';
    fbq('trackCustom', 'ButtonClick', {
      button_name: label || 'unnamed_button',
      button_id: clean(element.id, 80),
      button_class: clean(element.className, 160),
      destination_url: destination,
      page_path: clean(window.location.pathname, 200)
    });

    if (/wa\.me\//i.test(destination) || /whatsapp/i.test(label)) {
      fbq('track', 'Contact');
    }
  }

  function bindButtonTracking() {
    var selector = 'button, [role="button"], a[class*="btn"], a[class*="cta"], a[href*="wa.me/"], a[href^="mailto:"], a[href="#start"], a[href="#project"]';
    document.querySelectorAll(selector).forEach(function (element) {
      if (element.dataset.zovaixMetaTracked === '1') return;
      element.dataset.zovaixMetaTracked = '1';
      element.addEventListener('click', trackButtonClick, { passive: true });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindButtonTracking, { once: true });
  } else {
    bindButtonTracking();
  }
})(window, document);
