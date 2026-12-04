(function () {
  'use strict';
  var formId = '6afcf6d9153024bb79b568ec';
  var storageKey = 'cbv_interest_vote_v1';
  var events = Object.freeze({
    cardboard: 'interest_vote_cardboard',
    acrylic: 'interest_vote_acrylic',
    stickers: 'interest_vote_stickers',
    locations: 'interest_vote_locations'
  });
  var panel = document.getElementById('interest-vote');
  var status = document.getElementById('interest-vote-status');
  if (!panel || !status) return;
  var choices = panel.querySelector('fieldset');
  if (!choices) return;
  var voted = false;

  function alreadyVoted() {
    if (voted) return true;
    try { return window.localStorage.getItem(storageKey) === '1'; } catch (_) { return false; }
  }

  function showThanks(moveFocus) {
    choices.hidden = true;
    status.textContent = 'Thanks! Your vote helps us plan what to bring back.';
    if (moveFocus) status.focus();
  }

  window.addEventListener('omnisendForms', function (event) {
    var detail = event && event.detail;
    // Omnisend's documented submit event follows the primary conversion.
    if (!detail || !detail.form || detail.form.id !== formId ||
        (detail.type || detail.eventName) !== 'submit') return;
    panel.hidden = false;
    if (alreadyVoted()) showThanks(false);
  });

  panel.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-cbv-vote]');
    if (!button || !panel.contains(button) || panel.hidden || alreadyVoted()) return;
    var choice = button.getAttribute('data-cbv-vote');
    if (!Object.prototype.hasOwnProperty.call(events, choice)) return;
    if (typeof window.gtag !== 'function') {
      status.textContent = 'We couldn’t record your vote. Your worksheet is still available above.';
      return;
    }
    // Send only the aggregate choice event, never form details or identifiers.
    voted = true;
    try { window.gtag('event', events[choice]); } catch (_) {
      voted = false;
      status.textContent = 'We couldn’t record your vote. Your worksheet is still available above.';
      return;
    }
    try { window.localStorage.setItem(storageKey, '1'); } catch (_) { /* page-memory fallback */ }
    showThanks(true);
  });
}());
