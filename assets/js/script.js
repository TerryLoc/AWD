const menuToggle = document.getElementById('menuToggle');
const navigation = document.getElementById('main-nav');

function closeMenu() {
  navigation.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
}

menuToggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

navigation
  .querySelectorAll('a')
  .forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuToggle.focus();
  }
});

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (
    !link || event.defaultPrevented || event.button !== 0 ||
    event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
  ) return;

  const target = document.getElementById(link.getAttribute('href').slice(1));
  if (!target) return;

  event.preventDefault();
  if (window.location.hash) {
    history.replaceState(history.state, '', window.location.pathname + window.location.search);
  }
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  target.scrollIntoView();
});

document.getElementById('copyright-year').textContent =
  new Date().getFullYear();

const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitButton = form.querySelector('button[type="submit"]');

if (window.emailjs) {
  emailjs.init({ publicKey: 'wzad26RSFb6_6GvHE' });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  if (!window.emailjs) {
    formStatus.textContent =
      'The enquiry service could not load. Please try again later.';
    return;
  }

  const params = Object.fromEntries(new FormData(form).entries());
  submitButton.disabled = true;
  formStatus.textContent = 'Sending your enquiry...';

  try {
    await emailjs.send('service_rqxlod4', 'template_kahq808', params);
    form.reset();
    formStatus.textContent =
      "Thanks for getting in touch. I'll be in touch soon.";
    emailjs
      .send('service_rqxlod4', 'template_hdwppmj', params)
      .catch((error) => {
        console.error('Auto-reply could not be sent:', error);
      });
  } catch (error) {
    console.error('Enquiry could not be sent:', error);
    formStatus.textContent =
      'Your enquiry could not be sent. Please try again later.';
  } finally {
    submitButton.disabled = false;
  }
});
