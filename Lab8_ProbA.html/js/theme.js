// Set the current year in the footer.
document.addEventListener('DOMContentLoaded', function () {
  const yearElement = document.getElementById('footerYear');
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  // Close the mobile navigation menu after a navigation link is selected.
  const navMenu = document.getElementById('mainNav');
  document.querySelectorAll('#mainNav .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth < 992 && navMenu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

  // Highlight the navigation link for the section currently being viewed.
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('#mainNav .nav-link');
  window.addEventListener('scroll', function () {
    let currentId = 'home';
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 130) currentId = section.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
  });

  // Validate the booking form and display a success alert when valid.
  const bookingForm = document.getElementById('bookingForm');
  bookingForm.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();
    bookingForm.classList.add('was-validated');
    if (bookingForm.checkValidity()) {
      document.getElementById('bookingSuccess').classList.remove('d-none');
      bookingForm.reset();
      bookingForm.classList.remove('was-validated');
    } else {
      document.getElementById('bookingSuccess').classList.add('d-none');
    }
  });

  // Show a welcome toast when the page is opened.
  const toastElement = document.getElementById('welcomeToast');
  if (toastElement) bootstrap.Toast.getOrCreateInstance(toastElement, { delay: 4000 }).show();
});
