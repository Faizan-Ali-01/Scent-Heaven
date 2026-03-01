const product_card_container = document.querySelector(".product-card-container");
let products_data = [];
let product = "";

function updateCheckout() {
    let total_items = 0;
    let total_products = [];
    let subtotal = 0;
    let shipping = 150;
    let total = 0;
    let products_selected = JSON.parse(localStorage.getItem("cart_products"));

    const items = document.querySelectorAll(".product-card").forEach((element) => {

        const items = parseInt(element.querySelector(".quantity").innerHTML)


        const Subtotal = parseInt(element.querySelector(".actual-price").innerHTML.replace("Rs. ", ""));
        total_items += items;
        products = products_selected;
        total_products = products.filter((item, index) => products.indexOf(item) === index);

        parseInt(Subtotal)
        subtotal += Subtotal;
        if (total_items > 10) {
            shipping = 250;
        }
        else if (total_items > 5) {
            shipping = 200;
        }
        total = subtotal + shipping;
    })

    let final_products = {
        "items": total_items,
        "subtotal": subtotal,
        "shipping": shipping,
        "total": total
    };

    localStorage.setItem("checkout_products", JSON.stringify(final_products))

    const checkout = document.querySelector(".checkout")
    checkout.innerHTML = `
        <div class="checkout-detail ml-4">
            <div class="items-count">Total Items : <b class = "text-base">${total_items}</b></div>
            <div class="products-count">Total Products : <b class = "text-base">${total_products.length}</b></div>
        </div>
        <div>
        <div class="shipping-cahrges">Shipping : <span class="text-xs">Rs. <b class = "text-base">${shipping}</b></span></div>
            <div class="sub-total">Subtotal : <span class="text-xs">Rs. <b class = "text-base">${subtotal}</b></span></div>
        </div>
        <div class="Total text-2xl self-end mb-3">Total : <span class="text-base">Rs.</span> <b class = "text-2xl">${total}</b></div>
        <button class="checkout-button py-5 mr-6 px-6 text-xl bg-red-800">Proceed to checkout</button>`
}

async function fetchData(path) {
    try {
        const response = await fetch(`./${path}.json`)
        if (!response.ok) {
            throw new Error("Error fetching data");
        }
        const categories = await response.json();
        return categories;
    }
    catch (error) {
        alert(`An error occured${error}`);
        return [];
    }
}

fetchData("products").then(categories => {
    products_data = categories;
    let products_selected = JSON.parse(localStorage.getItem("cart_products"));
    categories.forEach(product => {
        products_selected.forEach(element => {
            if (element === product.name) {
                const product_card = document.createElement("div");
                product_card.className = "product-card";
                product_card.style.width = "90%";
                product_card.innerHTML = `
                <div class = "image-container flex">
                    <div class="product-image image1" style="background-image: url(${product.image1});"></div>
                    <div class="product-image image2" style="background-image: url(${product.image2});"></div>
                </div>
                <div class="product-detail">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description" style="width: 100%;">${product.detail}</p>
                <h4 class="product-quantity">
                <label><input class="ml 50ml" type="radio" name=${product.name} value="50"> 50ml</label>
                    <label><input class="ml 75ml" type="radio" name=${product.name} value="75" checked=""> 75ml</label>
                    <label><input class="ml 100ml" type="radio" name=${product.name} value="100"> 100ml</label>
                    </h4>
                    <div id="quantity">Quantity 
                    <button class="quantity-decrease quantity-button ml">-</button>
                    <span class="quantity">1</span>
                    <button class="quantity-increase quantity-button ml">+</button>
                    </div>
                    <div class = "buy-portion flex justify-between items-center">
                        <span class="product-price mr-0">
                            <span class="original-price">Rs. ${Math.floor((parseInt((product.price).replace("Rs. ", "")) / 0.8) / 100) * 100}</span>
                            <span class="actual-price inline-block">${product.price}</span>
                        </span>
                        <span class="product-buy mr-5">
                        <button class="buy-now-button mb-2">Buy Now</button>
                        <button class="remove-button mb-2">Remove Item</button>
                        </span>
                    </div>
                    </div>`;
                product_card_container.appendChild(product_card);
                if (product.category == "Premium") {
                    let price_original = product_card.querySelector(".original-price");
                    if (price_original) {
                        price_original.innerHTML = ""
                    }
                    const premium_tag = document.createElement("span");
                    premium_tag.className = "premium-tag";
                    premium_tag.textContent = "Premium";

                    const productImages = product_card.querySelectorAll(".product-image");
                    const premiumTagClone = premium_tag.cloneNode(true);

                    productImages.forEach(productImage => {
                        productImage.appendChild(premiumTagClone.cloneNode(true));
                    });
                }
            }
        });
        updateCheckout();
    })
    if (products_selected == 0) {
        product_card_container.innerHTML = `<div class="no-items h-full mt-32 w-full flex flex-col justify-center items-center">
        <h3>There are no items in the cart yet</h3>
        <button class="add-items">ADD ITEMS</button>
    </div>`
    }
})

setTimeout(() => {
    document.querySelectorAll(".ml").forEach((element => {
        element.addEventListener("click", (e) => {
            let products_selected = JSON.parse(localStorage.getItem("cart_products"));
            let actual = "";
            let number = "";
            const product_card = e.target.closest(".product-card");
            actual_price_element = product_card.querySelector(".actual-price");
            original_price_element = product_card.querySelector(".original-price");
            const product_name = product_card.querySelector(".product-name").innerHTML;

            products_data.forEach(product => {
                if (product.name === product_name) {
                    actual = parseInt(product.price.replace("Rs. ", ""));
                }
            })
            if (product_card.querySelector(".quantity")) {
                let quantity = product_card.querySelector(".quantity");
                number = parseInt(quantity.textContent);
                if (e.target.textContent === "+") {
                    number += 1;
                }
                else if (e.target.textContent === "-") {
                    if (number > 1) {
                        number -= 1;
                    }
                }
                function changePrice(first, second) {
                    new_price = (Math.floor((actual / first) / 100) * 100);
                    cut_price = (Math.floor((new_price / second) / 100) * 100);
                    original_price_element.textContent = ` Rs. ${cut_price}`;
                    actual_price_element.textContent = ` Rs. ${new_price}`;
                }
                quantity.textContent = number;
            }
            const ml = product_card.querySelector(`input:checked`);

            actual = actual * number;
            if (ml.value === "50") {
                changePrice("1.24", "0.8");
            }
            else if (ml.value === "75") {
                changePrice("1", "0.8");
            }
            else if (ml.value === "100") {
                changePrice("0.88", "0.8");
            }
            if (product_card.querySelector(".premium-tag")) {
                original_price_element.textContent = "";
            }
            updateCheckout();
        })
    }))

    document.querySelectorAll(".remove-button").forEach((element => {
        element.addEventListener("click", (e) => {
            product = e.target.closest(".product-card");
            document.querySelector(".confirmation").style.display = "inline";

        })
    }))
}, 500);

setTimeout(() => {
    if (document.querySelector(".add-items")) {
        document.querySelector(".add-items").addEventListener("click", () => {
            sessionStorage.setItem("navigateToMiddle", "true");
            window.location.href = "home.html#middle";
        })
    }
}, 500);

document.querySelector(".sure").addEventListener("click", (e) => {
    let products_selected = JSON.parse(localStorage.getItem("cart_products"));
    localStorage.setItem("cart_products", JSON.stringify(products_selected))
    const product_name = product.querySelector(".product-name").textContent;
    let index = products_selected.indexOf(product_name);
    products_selected.splice(index, 1);
    localStorage.setItem("cart_products", JSON.stringify(products_selected));
    product.remove();
    updateCheckout();
    document.querySelector(".confirmation").style.display = "none";
    if (products_selected.length == 0) {
        product_card_container.innerHTML = `<div class="no-items h-full mt-40 w-full flex flex-col justify-center items-center">
            <h3>There are no items in the cart yet</h3>
            <button class="add-items">ADD ITEMS</button>
            </div>`;
        document.querySelector(".add-items").addEventListener("click", () => {
            sessionStorage.setItem("navigateToMiddle", "true");
            window.location.href = "home.html#middle";
        })
    }
})
document.querySelector(".cancel").addEventListener("click", (e) => {
    document.querySelector(".confirmation").style.display = "none";
});

setTimeout(() => {

    document.querySelector(".checkout-button").addEventListener("click", () => {
        window.location.href = "checkout.html"
    })

    document.querySelectorAll(".buy-now-button").forEach((e) => {
        e.addEventListener("click", () => {
            window.location.href = "checkout.html"
        })
    })
}, 500)