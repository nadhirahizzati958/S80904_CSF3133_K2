// TechZone cart functionality.
document.addEventListener('DOMContentLoaded', function () {
  const cart = [];
  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  const toastElement = document.getElementById('cartToast');
  const toastMessage = document.getElementById('toastMessage');
  const cartToast = bootstrap.Toast.getOrCreateInstance(toastElement, { delay: 2500 });

  // Update the cart badge, item list and total price in the modal.
  function updateCartDisplay() {
    cartCount.textContent = cart.length;
    cartItems.innerHTML = '';

    if (cart.length === 0) {
      const emptyItem = document.createElement('li');
      emptyItem.className = 'list-group-item';
      emptyItem.textContent = 'Your cart is empty.';
      cartItems.appendChild(emptyItem);
    } else {
      cart.forEach(function (item) {
        const listItem = document.createElement('li');
        listItem.className = 'list-group-item d-flex justify-content-between';
        const name = document.createElement('span');
        name.textContent = item.name;
        const price = document.createElement('strong');
        price.textContent = 'RM ' + item.price.toFixed(2);
        listItem.append(name, price);
        cartItems.appendChild(listItem);
      });
    }

    const total = cart.reduce(function (sum, item) {
      return sum + item.price;
    }, 0);
    cartTotal.textContent = 'RM ' + total.toFixed(2);
  }

  // Add the selected product to the cart and show a confirmation toast.
  document.querySelectorAll('.add-to-cart').forEach(function (button) {
    button.addEventListener('click', function () {
      const productName = button.dataset.name;
      const productPrice = Number(button.dataset.price);

      cart.push({ name: productName, price: productPrice });
      updateCartDisplay();

      toastMessage.textContent = productName + ' added to your cart.';
      cartToast.show();
    });
  });

  // Close the mobile navigation menu after a link is selected.
  const navMenu = document.getElementById('storeNav');
  document.querySelectorAll('#storeNav .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth < 992 && navMenu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

  // Set the current year in the footer.
  document.getElementById('storeYear').textContent = new Date().getFullYear();

  updateCartDisplay();
});
