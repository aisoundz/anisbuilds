/* MailerLite's standard embed for the newsletter form (keeps its spam check). */
window.ml = window.ml || function () { (window.ml.q = window.ml.q || []).push(arguments); };
{ const s = document.createElement('script'); s.async = true; s.src = 'https://assets.mailerlite.com/js/universal.js'; document.head.append(s); }
ml('account', '2549193');

/* Once the form goes through, the whole section says what to do next, instead of still asking them to sign up. */
{
  const news = document.getElementById('news'), box = news.querySelector('.signup'), left = news.querySelector('.l');
  const check = () => {
    const ok = box.querySelector('.ml-form-successBody');
    if (!ok || !ok.offsetHeight) return;
    watch.disconnect();
    left.setAttribute('role', 'status');
    left.innerHTML = '<h2>Check your email.</h2><p>Tap the link in it to confirm, and you\'re in.</p><p>Don\'t see it? Look in your spam folder. If you already get emails from me, you\'re all set.</p>';
    news.classList.add('done');
    news.scrollIntoView({ block: 'nearest' });
  };
  const watch = new MutationObserver(check);
  watch.observe(box, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
}
