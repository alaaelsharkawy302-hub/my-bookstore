// =====================================================
// 1. BOOKS DATA
// "books" is an array. Each book is an object with properties.
// oldPrice = 0 means the book has no discount.
// =====================================================
const books = [
  {
    id: 1, title: "Clean Code", author: "Robert C. Martin", category: "Programming",
    price: 29.99, oldPrice: 39.99, rating: 5, color: "#2a6f97",
    featured: true, bestseller: true, isNew: false
  },
  {
    id: 2, title: "JavaScript: The Good Parts", author: "Douglas Crockford", category: "Programming",
    price: 19.99, oldPrice: 0, rating: 4, color: "#b8860b",
    featured: false, bestseller: false, isNew: true
  },
  {
    id: 3, title: "The Innovators", author: "Walter Isaacson", category: "Technology",
    price: 24.99, oldPrice: 32.99, rating: 4, color: "#5f0f40",
    featured: true, bestseller: false, isNew: false
  },
  {
    id: 4, title: "Life 3.0", author: "Max Tegmark", category: "Technology",
    price: 18.50, oldPrice: 0, rating: 4, color: "#0b6e4f",
    featured: false, bestseller: false, isNew: true
  },
  {
    id: 5, title: "A Brief History of Time", author: "Stephen Hawking", category: "Science",
    price: 15.99, oldPrice: 21.99, rating: 5, color: "#1d3557",
    featured: true, bestseller: true, isNew: false
  },
  {
    id: 6, title: "Cosmos", author: "Carl Sagan", category: "Science",
    price: 17.25, oldPrice: 0, rating: 5, color: "#3a0ca3",
    featured: false, bestseller: false, isNew: true
  },
  {
    id: 7, title: "1984", author: "George Orwell", category: "Fiction",
    price: 12.99, oldPrice: 16.99, rating: 5, color: "#9d0208",
    featured: false, bestseller: true, isNew: false
  },
  {
    id: 8, title: "The Alchemist", author: "Paulo Coelho", category: "Fiction",
    price: 11.50, oldPrice: 0, rating: 4, color: "#dd6e42",
    featured: true, bestseller: false, isNew: false
  },
  {
    id: 9, title: "Sapiens", author: "Yuval Noah Harari", category: "History",
    price: 22.99, oldPrice: 28.99, rating: 5, color: "#4f772d",
    featured: false, bestseller: true, isNew: false
  },
  {
    id: 10, title: "Guns, Germs, and Steel", author: "Jared Diamond", category: "History",
    price: 20.00, oldPrice: 0, rating: 4, color: "#7f5539",
    featured: false, bestseller: false, isNew: true
  },
  {
    id: 11, title: "Atomic Habits", author: "James Clear", category: "Self Development",
    price: 21.99, oldPrice: 27.99, rating: 5, color: "#e76f00",
    featured: true, bestseller: true, isNew: false
  },
  {
    id: 12, title: "Deep Work", author: "Cal Newport", category: "Self Development",
    price: 16.99, oldPrice: 0, rating: 4, color: "#264653",
    featured: false, bestseller: false, isNew: false
  }
];

// =====================================================
// 2. VARIABLES
// =====================================================

// Variables that change use "let"
let cart = [];                  // the shopping cart (empty at the start)
let currentCategory = "All";    // the selected category
let searchText = "";            // the text typed in the search bar
let discountPercent = 0;        // coupon discount (0 = no coupon)

// HTML elements that never change use "const"
const bookListBox = document.getElementById("book-list");
const featuredBox = document.getElementById("featured-list");
const bestBox = document.getElementById("best-list");
const newBox = document.getElementById("new-list");
const resultText = document.getElementById("result-text");
const noResults = document.getElementById("no-results");

const cartItemsBox = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const subtotalText = document.getElementById("subtotal");
const discountText = document.getElementById("discount-amount");
const shippingText = document.getElementById("shipping");
const totalText = document.getElementById("cart-total");
const checkoutTotal = document.getElementById("checkout-total");

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const categoryButtons = document.querySelectorAll(".category-btn");
const clearButton = document.getElementById("clear-button");

const couponInput = document.getElementById("coupon-input");
const couponButton = document.getElementById("coupon-button");
const couponMessage = document.getElementById("coupon-message");

const checkoutForm = document.getElementById("checkout-form");
const checkoutMessage = document.getElementById("checkout-message");

const newsletterForm = document.getElementById("newsletter-form");
const newsletterMessage = document.getElementById("newsletter-message");

const menuButton = document.getElementById("menu-button");
const navMenu = document.getElementById("nav-menu");
const toast = document.getElementById("toast");

// =====================================================
// 3. HELPER FUNCTIONS
// =====================================================

// Make stars text from a number. Example: 4 gives ★★★★☆
function makeStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars = stars + "★";    // full star
    } else {
      stars = stars + "☆";    // empty star
    }
  }
  return stars;
}

// Show the small message at the bottom of the screen
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(hideToast, 1800);   // call hideToast after 1.8 seconds
}

// Hide the small message
function hideToast() {
  toast.classList.remove("show");
}

// Show a green (success) or red (error) message inside an element
function showMessage(element, text, type) {
  element.textContent = text;
  element.className = "message " + type;   // type is "success" or "error"
}

// Scroll down to the books section
function scrollToBooks() {
  document.getElementById("books").scrollIntoView();
}

// =====================================================
// 4. SHOW THE BOOKS
// =====================================================

// Build ONE book card and return it
function createBookCard(book) {
  const card = document.createElement("div");   // create a new div
  card.className = "book-card";

  // If the book has an old price, show a discount badge
  let badge = "";
  let oldPriceHtml = "";
  if (book.oldPrice > 0) {
    const percent = Math.round((book.oldPrice - book.price) / book.oldPrice * 100);
    badge = '<span class="discount-badge">-' + percent + '%</span>';
    oldPriceHtml = '<span class="old-price">$' + book.oldPrice.toFixed(2) + '</span>';
  }

  // Put the HTML inside the card
  // data-id stores the book id inside the button
  card.innerHTML =
    badge +
    '<div class="book-cover" style="background-color:' + book.color + '">' +
      '<h4>' + book.title + '</h4>' +
      '<p>' + book.author + '</p>' +
    '</div>' +
    '<div class="book-info">' +
      '<span class="book-category">' + book.category + '</span>' +
      '<h3>' + book.title + '</h3>' +
      '<p class="book-author">by ' + book.author + '</p>' +
      '<div class="stars">' + makeStars(book.rating) + '</div>' +
      '<div class="price-row">' +
        '<span class="price">$' + book.price.toFixed(2) + '</span>' +
        oldPriceHtml +
      '</div>' +
      '<button class="add-button" data-id="' + book.id + '">🛒 Add to Cart</button>' +
    '</div>';

  // Connect the Add to Cart button to a function
  const button = card.querySelector(".add-button");
  button.addEventListener("click", addButtonClicked);

  return card;
}

// This function runs when any "Add to Cart" button is clicked
function addButtonClicked() {
  // "this" is the button that was clicked
  const id = Number(this.getAttribute("data-id"));   // read the id and make it a number
  addToCart(id);
}

// Show a list of books inside a box
function showBookList(list, box) {
  box.innerHTML = "";                       // empty the box first
  for (let i = 0; i < list.length; i++) {
    const card = createBookCard(list[i]);
    box.appendChild(card);                  // add the card to the box
  }
}

// Show Featured, Best Sellers, and New Arrivals
function showSpecialLists() {
  const featuredBooks = [];
  const bestBooks = [];
  const newBooks = [];

  for (let i = 0; i < books.length; i++) {
    if (books[i].featured === true) {
      featuredBooks.push(books[i]);
    }
    if (books[i].bestseller === true) {
      bestBooks.push(books[i]);
    }
    if (books[i].isNew === true) {
      newBooks.push(books[i]);
    }
  }

  showBookList(featuredBooks, featuredBox);
  showBookList(bestBooks, bestBox);
  showBookList(newBooks, newBox);
}

// Show the books in "Our Books" (uses the search text and the category)
function showAllBooks() {
  const results = [];
  const text = searchText.toLowerCase();    // small letters, so search ignores case

  for (let i = 0; i < books.length; i++) {
    const book = books[i];

    // Check the category
    let categoryMatch = false;
    if (currentCategory === "All" || book.category === currentCategory) {
      categoryMatch = true;
    }

    // Check the title and the author (indexOf gives -1 if the text is not found)
    let searchMatch = false;
    if (book.title.toLowerCase().indexOf(text) !== -1) {
      searchMatch = true;
    }
    if (book.author.toLowerCase().indexOf(text) !== -1) {
      searchMatch = true;
    }

    // Add the book only if BOTH checks are true
    if (categoryMatch === true && searchMatch === true) {
      results.push(book);
    }
  }

  showBookList(results, bookListBox);
  resultText.textContent = "Showing " + results.length + " book(s) in: " + currentCategory;

  // Show or hide the "no books found" message
  if (results.length === 0) {
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
  }
}

// =====================================================
// 5. SEARCH AND CATEGORY FILTER
// =====================================================

// Make the selected category button look active
function setActiveCategory(name) {
  for (let i = 0; i < categoryButtons.length; i++) {
    if (categoryButtons[i].getAttribute("data-category") === name) {
      categoryButtons[i].classList.add("active");
    } else {
      categoryButtons[i].classList.remove("active");
    }
  }
}

// Runs when a category button is clicked
function categoryClicked() {
  currentCategory = this.getAttribute("data-category");   // "this" is the clicked button
  setActiveCategory(currentCategory);
  showAllBooks();
  scrollToBooks();
}

// Add the click event to every category button
for (let i = 0; i < categoryButtons.length; i++) {
  categoryButtons[i].addEventListener("click", categoryClicked);
}

// Runs when the search form is submitted
function searchSubmitted(event) {
  event.preventDefault();                  // stop the page from reloading
  searchText = searchInput.value.trim();   // trim removes extra spaces
  showAllBooks();
  scrollToBooks();
}
searchForm.addEventListener("submit", searchSubmitted);

// Runs every time the user types a letter
function searchTyped() {
  searchText = searchInput.value.trim();
  showAllBooks();
}
searchInput.addEventListener("input", searchTyped);

// Runs when "Clear filters" is clicked
function clearFilters() {
  searchText = "";
  searchInput.value = "";
  currentCategory = "All";
  setActiveCategory("All");
  showAllBooks();
}
clearButton.addEventListener("click", clearFilters);

// =====================================================
// 6. SHOPPING CART
// Each item in the cart looks like: { book: (book object), quantity: 2 }
// =====================================================

// Find a cart item by the book id. Returns null if not found.
function findCartItem(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].book.id === id) {
      return cart[i];
    }
  }
  return null;
}

// Add a book to the cart
function addToCart(id) {
  const item = findCartItem(id);

  if (item !== null) {
    // The book is already in the cart, so we only add 1 to the quantity
    item.quantity = item.quantity + 1;
  } else {
    // New book: find it in the books array and put it in the cart
    for (let i = 0; i < books.length; i++) {
      if (books[i].id === id) {
        cart.push({ book: books[i], quantity: 1 });
      }
    }
  }

  showCart();
  showToast("✔ Added to cart");
}

// Remove a book from the cart
function removeFromCart(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].book.id === id) {
      cart.splice(i, 1);      // remove 1 item at position i
      break;                  // stop the loop
    }
  }
  showCart();
}

// Increase or decrease the quantity (amount is +1 or -1)
function changeQuantity(id, amount) {
  const item = findCartItem(id);
  if (item === null) {
    return;                   // book not found, so stop the function
  }

  item.quantity = item.quantity + amount;

  if (item.quantity <= 0) {
    removeFromCart(id);       // quantity is 0, so remove the book
  } else {
    showCart();
  }
}

// These three functions run when the buttons inside the cart are clicked
function minusClicked() {
  const id = Number(this.getAttribute("data-id"));
  changeQuantity(id, -1);
}

function plusClicked() {
  const id = Number(this.getAttribute("data-id"));
  changeQuantity(id, 1);
}

function removeClicked() {
  const id = Number(this.getAttribute("data-id"));
  removeFromCart(id);
}

// Build ONE row of the cart
function createCartRow(item) {
  const row = document.createElement("div");
  row.className = "cart-item";

  const lineTotal = item.book.price * item.quantity;   // price x quantity

  row.innerHTML =
    '<div class="mini-cover" style="background-color:' + item.book.color + '"></div>' +
    '<div class="cart-info">' +
      '<h4>' + item.book.title + '</h4>' +
      '<p>' + item.book.author + '</p>' +
      '<p>$' + item.book.price.toFixed(2) + ' each</p>' +
    '</div>' +
    '<div class="quantity-box">' +
      '<button class="minus-button" data-id="' + item.book.id + '">−</button>' +
      '<span>' + item.quantity + '</span>' +
      '<button class="plus-button" data-id="' + item.book.id + '">+</button>' +
    '</div>' +
    '<div class="line-total">$' + lineTotal.toFixed(2) + '</div>' +
    '<button class="remove-button" data-id="' + item.book.id + '">✕</button>';

  // Connect the three buttons to their functions
  row.querySelector(".minus-button").addEventListener("click", minusClicked);
  row.querySelector(".plus-button").addEventListener("click", plusClicked);
  row.querySelector(".remove-button").addEventListener("click", removeClicked);

  return row;
}

// Show the cart and calculate all the prices
function showCart() {
  cartItemsBox.innerHTML = "";       // empty the cart box first

  let subtotal = 0;                  // total price of the books
  let count = 0;                     // number of books

  // If the cart is empty, show a message
  if (cart.length === 0) {
    cartItemsBox.innerHTML = '<div class="empty-cart">🛒<p>Your cart is empty. Add some books!</p></div>';
  }

  // Loop through the cart
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    subtotal = subtotal + item.book.price * item.quantity;
    count = count + item.quantity;
    cartItemsBox.appendChild(createCartRow(item));
  }

  // Calculate the discount
  const discount = subtotal * discountPercent / 100;

  // Shipping is $4.99, but free if the subtotal is $50 or more
  let shipping = 0;
  if (subtotal > 0 && subtotal < 50) {
    shipping = 4.99;
  }

  const total = subtotal - discount + shipping;

  // Show the numbers on the page (toFixed(2) = 2 digits after the dot)
  subtotalText.textContent = subtotal.toFixed(2);
  discountText.textContent = discount.toFixed(2);
  shippingText.textContent = shipping.toFixed(2);
  totalText.textContent = total.toFixed(2);
  checkoutTotal.textContent = total.toFixed(2);
  cartCount.textContent = count;     // the number in the header
}

// =====================================================
// 7. COUPON CODE
// =====================================================
function applyCoupon() {
  const code = couponInput.value.trim().toUpperCase();

  if (code === "BOOKS10") {
    discountPercent = 10;
    showMessage(couponMessage, "✔ Coupon applied: 10% off!", "success");
  } else if (code === "") {
    showMessage(couponMessage, "Please enter a coupon code.", "error");
  } else {
    discountPercent = 0;
    showMessage(couponMessage, "✖ Invalid coupon code.", "error");
  }

  showCart();    // recalculate the prices
}
couponButton.addEventListener("click", applyCoupon);

// =====================================================
// 8. CHECKOUT FORM
// =====================================================
function placeOrder(event) {
  event.preventDefault();

  // The cart must not be empty
  if (cart.length === 0) {
    showMessage(checkoutMessage, "Your cart is empty. Please add some books first.", "error");
    return;
  }

  const customerName = document.getElementById("checkout-name").value;
  showMessage(checkoutMessage, "🎉 Thank you, " + customerName + "! Your order has been placed successfully.", "success");

  // Reset everything
  cart = [];
  discountPercent = 0;
  couponInput.value = "";
  couponMessage.textContent = "";
  checkoutForm.reset();
  showCart();
}
checkoutForm.addEventListener("submit", placeOrder);

// =====================================================
// 9. NEWSLETTER FORM
// =====================================================
function subscribe(event) {
  event.preventDefault();
  showMessage(newsletterMessage, "✔ Thank you for subscribing!", "success");
  newsletterForm.reset();
}
newsletterForm.addEventListener("submit", subscribe);

// =====================================================
// 10. MOBILE MENU
// =====================================================

// Open or close the menu when the ☰ button is clicked
function toggleMenu() {
  if (navMenu.classList.contains("open")) {
    navMenu.classList.remove("open");
  } else {
    navMenu.classList.add("open");
  }
}
menuButton.addEventListener("click", toggleMenu);

// Close the menu after clicking one of its links
function closeMenu() {
  navMenu.classList.remove("open");
}
const navLinks = navMenu.querySelectorAll("a");
for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", closeMenu);
}

// =====================================================
// 11. START THE WEBSITE
// These three functions run when the page opens
// =====================================================
showSpecialLists();
showAllBooks();
showCart();