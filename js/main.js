document.addEventListener("DOMContentLoaded", () => {
  // ================== mobile menu ==================
  const burgerBtn = document.getElementById("burger-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      mobileMenu.classList.toggle("hidden");
    });

    mobileMenu.addEventListener("click", (e) => {
      const menuContent = mobileMenu.querySelector(".overlay");
      if (menuContent && !menuContent.contains(e.target)) {
        mobileMenu.classList.add("hidden");
      }
    });
  }

  // ================== account modal ==================
  const openModalDesktop = document.getElementById("open-modal");
  const openModalMobile = document.getElementById("open-modal-mobile");
  const modal = document.getElementById("account-modal");
  const closeModal = document.getElementById("close-modal");

  function showModal() {
    if (modal) modal.classList.remove("hidden");
  }

  if (openModalDesktop && modal) {
    openModalDesktop.addEventListener("click", (e) => {
      e.stopPropagation();
      showModal();
    });
  }

  if (openModalMobile && modal && mobileMenu) {
    openModalMobile.addEventListener("click", (e) => {
      e.stopPropagation();
      mobileMenu.classList.add("hidden");
      showModal();
    });
  }

  if (closeModal && modal) {
    closeModal.addEventListener("click", () => {
      modal.classList.add("hidden");
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.add("hidden");
      }
    });
  }

  // ================== hero slider ==================
  if (document.querySelector(".mySwiper")) {
    const swiper = new Swiper(".mySwiper", {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 24,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets: true,
      },
      autoplay: { delay: 3000, disableOnInteraction: false },
      speed: 600,
    });
  }

  // ================== category slider ==================
  if (document.querySelector(".categSwiper")) {
    const categSswiper = new Swiper(".categSwiper", {
      loop: true,
      spaceBetween: 24,
      speed: 600,
      slidesPerGroup: 1,
      autoplay: { delay: 3000, disableOnInteraction: false },
      breakpoints: {
        0: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 5 },
      },
    });
  }

  // ================== add to cart animation ==================
  const cartIcon = document.getElementById("cart-icon");
  if (cartIcon) {
    document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ball = document.createElement("div");
        ball.classList.add("flying-ball");
        document.body.appendChild(ball);

        const btnRect = btn.getBoundingClientRect();
        const cartRect = cartIcon.getBoundingClientRect();

        const startX = btnRect.left + btnRect.width / 2;
        const startY = btnRect.top + btnRect.height / 2;
        const endX = cartRect.left + cartRect.width / 2;
        const endY = cartRect.top + cartRect.height / 2;

        ball.style.left = `${startX}px`;
        ball.style.top = `${startY}px`;

        // Force reflow
        ball.offsetWidth;

        requestAnimationFrame(() => {
          const translateX = endX - startX;
          const translateY = endY - startY;
          ball.style.transform = `translate(${translateX}px, ${translateY}px) scale(.7)`;
        });

        setTimeout(() => {
          ball.remove();
        }, 700);
      });
    });
  }

  // ================== product details modal ==================
  const productModal = document.getElementById("product-modal");
  const closeProductModal = document.getElementById("close-product-modal");
  const modalContent = document.getElementById("modal-content");

  if (productModal) {
    document.querySelectorAll(".product-detail-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        productModal.classList.remove("hidden");
      });
    });

    if (closeProductModal) {
      closeProductModal.addEventListener("click", () => {
        productModal.classList.add("hidden");
      });
    }

    productModal.addEventListener("click", (e) => {
      if (
        modalContent &&
        !modalContent.contains(e.target) &&
        e.target !== closeProductModal
      ) {
        productModal.classList.add("hidden");
      }
    });
  }

  // ================== product slider ==================
  if (document.querySelector(".productSwiper")) {
    const productSwiper = new Swiper(".productSwiper", {
      slidesPerView: 4,
      spaceBetween: 10,
    });
  }

  // ================== change product image ==================
  const mainImage = document.getElementById("Product-img");
  const thumbs = document.querySelectorAll(".product-thumb");
  if (mainImage && thumbs.length > 0) {
    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        mainImage.src = thumb.src;
      });
    });
  }

  // ================== category accordion ==================
  document.querySelectorAll(".accordion-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const body = btn.nextElementSibling;
      if (body) {
        body.classList.toggle("hidden");
        body.classList.toggle("flex");
      }
    });
  });
  // slider-price
  const minInput = document.getElementById("price-input-min");
  const maxInput = document.getElementById("price-input-max");
  const minValue = document.getElementById("price-min-value");
  const maxValue = document.getElementById("price-max-value");
  const highlight = document.getElementById("price-range-highlight");

  if (minInput && maxInput && minValue && maxValue && highlight) {
    const minGap = 5; // Minimum distance between min and max

    function updateRange() {
      const min = parseInt(minInput.value);
      const max = parseInt(maxInput.value);

      // Update displayed numbers
      minValue.textContent = min;
      maxValue.textContent = max;

      // Update the highlight bar
      highlight.style.left = (min / minInput.max) * 100 + "%";
      highlight.style.right = 100 - (max / maxInput.max) * 100 + "%";
    }

    // When min slider moves
    minInput.addEventListener("input", () => {
      if (parseInt(minInput.value) > parseInt(maxInput.value) - minGap) {
        minInput.value = parseInt(maxInput.value) - minGap;
      }
      updateRange();
    });

    // When max slider moves
    maxInput.addEventListener("input", () => {
      if (parseInt(maxInput.value) < parseInt(minInput.value) + minGap) {
        maxInput.value = parseInt(minInput.value) + minGap;
      }
      updateRange();
    });

    // 🔥 Important fix: bring the active slider to the front
    minInput.addEventListener("mousedown", () => {
      minInput.style.zIndex = 30;
      maxInput.style.zIndex = 20;
    });

    maxInput.addEventListener("mousedown", () => {
      maxInput.style.zIndex = 30;
      minInput.style.zIndex = 20;
    });

    // Initial update
    updateRange();
  }

  // filter btn
  let filterBtn = document.getElementById("filter-btn");
  if (filterBtn) {
    filterBtn.addEventListener("click", () => {
      document.getElementById("filters").classList.toggle("max-md:hidden");
    });
  }

  // add to cart logic

  // Load cart from localStorage or empty array
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Select all add-to-cart buttons
  const addToCartBtns = document.querySelectorAll(".add-to-cart-btn");

  if (addToCartBtns.length > 0) {
    addToCartBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const productCard = btn.closest(".product-card");
        if (!productCard) return;

        const title = productCard.querySelector("h3")?.innerText || "Unknown";
        const price =
          productCard.querySelector("p.text-orange-500")?.innerText || "$0";
        const imgSrc = productCard.querySelector("img")?.src || "";

        const existingProduct = cart.find((item) => item.title === title);

        if (existingProduct) {
          existingProduct.quantity += 1;
        } else {
          cart.push({
            title,
            price,
            img: imgSrc,
            quantity: 1,
          });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });
    });
  }

  // function to render cart
  function renderCart() {
    const cartContainer = document.getElementById("cart-container");
      const cartCount = document.getElementById("cart-count");


      if (cartCount) {
        let totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.innerText = totalQuantity;
      }
     if (!cartContainer) return; 
    cartContainer.innerHTML = "";

    cart.forEach((product, index) => {
      const productCard = document.createElement("div");
      productCard.className =
        "relative bg-white bg-[url('../images/light-patten.svg')] bg-cover bg-center p-6 rounded-[4rem] flex flex-col items-center gap-4";

      productCard.innerHTML = `
      <!-- remove button -->
      <button class="remove absolute top-6 end-6  bg-gray-400 text-white size-6  rounded-full flex items-center justify-center hover:bg-red-600 transition-all duration-300">
        &times;
      </button>

      <!-- img -->
      <img src="${product.img}" alt="${product.title}" class="size-[200px] object-contain mx-auto" />
      
      <!-- content -->
      <div class="text-center space-y-2">
        <h3 class="text-2xl font-bold">${product.title}</h3>
        <p class="text-orange-500 font-bold text-2xl">${product.price}</p>
      </div>
      
      <!-- quantity -->
      <div class="flex items-center justify-center gap-2">
        <button class="increase bg-orange-500 text-white size-8 rounded-full hover:bg-orange-600 transition-all">+</button>
        <p class="quantity">${product.quantity}</p>
        <button class="decrease bg-orange-500 text-white size-8 rounded-full hover:bg-orange-600 transition-all">-</button>
      </div>
    `;

      // increase
      productCard.querySelector(".increase").addEventListener("click", () => {
        cart[index].quantity += 1;
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });

      // decrease
      productCard.querySelector(".decrease").addEventListener("click", () => {
        if (cart[index].quantity > 1) {
          cart[index].quantity -= 1;
        } 
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });

      // remove (❌ button)
      productCard.querySelector(".remove").addEventListener("click", () => {
        cart.splice(index, 1); // remove product
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });

      cartContainer.appendChild(productCard);
    });
  }

  // render cart on load
  renderCart();
});
