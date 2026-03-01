document.querySelector(".categories-drop-down").addEventListener("click", () => {
    document.querySelector(".category-options").classList.toggle("display");
})

document.querySelector(".category-options").addEventListener("click", (e) => {
    localStorage.setItem("category_selected", e.target.textContent);
    window.location.href = "product.html";
})

document.querySelector(".home").addEventListener("click", () => {
    window.location.href = "home.html";
})
document.querySelector(".about-us").addEventListener("click", () => {
    window.location.href = "about-us.html";
})
document.querySelector(".chatbot-nav").addEventListener("click", () => {
    window.location.href = "chatbot.html";
})
document.querySelector(".cart").addEventListener("click", () => {
    window.location.href = "cart.html";
})
document.querySelector(".logo").addEventListener("click", () => {
    window.location.href = "about-us.html";
})

if (document.querySelector(".product-card-container")) {
    setTimeout(() => {
        const cart_button = document.querySelectorAll(".add-to-cart-button");
        let fadeOutTimeout;
        let hideTimeout;

        cart_button.forEach((element) => {
            element.addEventListener("click", (e) => {
                const notification = document.querySelector(".notification")
                const product_name = e.target.closest(".product-card").querySelector(".product-name").innerHTML;
                products_to_purchase = JSON.parse(localStorage.getItem("cart_products")) || [];
                if (!products_to_purchase.includes(product_name)) {
                    products_to_purchase.push(product_name);

                    const clickedElement = e.target.closest(".product-card");
                    const clonedElement = clickedElement.cloneNode(true);
                    const ballRect = clickedElement.getBoundingClientRect();
                    clonedElement.style.position = "fixed";
                    clonedElement.style.left = `${ballRect.left}px`;
                    clonedElement.style.top = `${ballRect.top}px`;
                    clonedElement.style.width = `${ballRect.width}px`;
                    clonedElement.style.height = `${ballRect.height}px`;
                    clonedElement.style.zIndex = "1000";
                    clickedElement.parentNode.insertBefore(clonedElement, clickedElement.nextSibling);
                    const deltaX = window.innerWidth - ballRect.right;
                    const deltaY = 0 - ballRect.top;

                    requestAnimationFrame(() => {
                        if (document.querySelector(".product-page")) {
                            clonedElement.style.transform = `translate(${500}px, ${-300}px) scale(0.3)`;

                        } else {
                            clonedElement.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.3)`;

                        }
                        clonedElement.style.transition = "transform 1s ease, opacity 1s ease";
                        clonedElement.style.opacity = "0";
                    });
                    clonedElement.addEventListener("transitionend", () => {
                        clonedElement.remove();
                    });
                }

                else {
                    notification.style.display = "block";
                    notification.style.opacity = "1";
                    clearTimeout(fadeOutTimeout);
                    clearTimeout(hideTimeout);
                    notification.style.transition = "none";
                    fadeOutTimeout = setTimeout(() => {
                        notification.style.transition = "opacity 2s ease";
                        notification.style.opacity = "0";
                    }, 1000);

                    hideTimeout = setTimeout(() => {
                        notification.style.display = "none";
                        notification.style.opacity = "1";
                    }, 3000);

                }
                localStorage.setItem("cart_products", JSON.stringify(products_to_purchase));
            })
        })
    }, 500);
}
document.addEventListener('click', () => {
    if ((localStorage.getItem("cart_products"))) {
        const cart_count = document.querySelector(".cart-count");
        const products_in_cart = JSON.parse(localStorage.getItem("cart_products"))
        cart_count.innerHTML = products_in_cart.length;
        cart_count.style.display = "block";
        if (cart_count.innerHTML === "0") {
            cart_count.style.display = "none";
        }
    }
});
if ((localStorage.getItem("cart_products"))) {
    const cart_count = document.querySelector(".cart-count");
    const products_in_cart = JSON.parse(localStorage.getItem("cart_products"))
    cart_count.innerHTML = products_in_cart.length;
    cart_count.style.display = "block";
    if (cart_count.innerHTML === "0") {
        cart_count.style.display = "none";
    }
}

document.querySelectorAll('.close-faq').forEach((element) => {
    element.addEventListener('click', (e) => {
        const answer = e.target.closest(".question-display").querySelector(".faq-answer");
        answer.classList.toggle("show");
        e.target.classList.toggle("rotate");
    })
});