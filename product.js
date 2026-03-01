const product_card_container = document.querySelector(".product-card-container");
let products_data = [];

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
    let category_selected;
    if (!(localStorage.getItem("category_selected"))) {
        category_selected = "Everyday Wear";
    }
    else{
        category_selected = localStorage.getItem("category_selected");
    }
    localStorage.removeItem("category_selected");
    products_data = categories;
    const container = document.querySelector(".product-card-container");
    container.innerHTML = `<h2 class="sub-heading mt-12 justify-items-center underline font-bold text-2xl">${category_selected}</h2>
    <div class="break-line my-4 w-full h-0.5"></div>`;
    
    categories.forEach(product => {
        if (category_selected === product.category) {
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
                    <label><input type="radio" name=${product.name} value="50"> 50ml</label>
                    <label><input type="radio" name=${product.name} value="75" checked=""> 75ml</label>
                    <label><input type="radio" name=${product.name} value="100"> 100ml</label>
                </h4>
                <div class = "flex justify-between items-center flex-wrap">
                <div class="product-price inline mr-0">
                    <span class="original-price">Rs. ${Math.floor((parseInt((product.price).replace("Rs. ", "")) / 0.8) / 100) * 100}</span>
                    <span class="actual-price">${product.price}</span>
                </div>
                <div class="product-buy mr-8">
                    <button class="add-to-cart-button mb-3">Add to Cart <i class="fa-solid fa-cart-shopping"></i></button>
                </div>
                </div>
            </div>`;

            container.appendChild(product_card);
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
    })
})

product_card_container.addEventListener("click", (e) => {
    if (e.target.tagName === "INPUT") {
        const input = e.target;
        const product_quantity = input.closest(".product-quantity");
        const product_detail = input.closest(".product-detail").previousElementSibling;
        const product_name = (product_quantity.previousElementSibling).previousElementSibling.textContent;
        const product_card = e.target.closest(".product-card");
        const product_price = product_quantity.nextElementSibling;
        const original_price_element = product_price.querySelector(".original-price")
        const actual_price_element = product_price.querySelector(".actual-price")
        let actual_price = "";
        products_data.forEach(product => {
            if (product.name === product_name) {
                actual_price = product.price;
            }
        })
        let price_actual = parseInt(actual_price.replace("Rs. ", ""));

        function changePrice(first, second) {
            new_price = (Math.floor((price_actual / first) / 100) * 100);
            cut_price = (Math.floor((new_price / second) / 100) * 100);
            original_price_element.textContent = ` Rs. ${cut_price}`;
            actual_price_element.textContent = ` Rs. ${new_price}`;
        }
        if (input.value === "50") {
            changePrice("1.2", "0.8");
        }
        else if (input.value === "75") {
            changePrice("1", "0.8");
        }
        else if (input.value === "100") {
            changePrice("0.85", "0.8");
        }
        if (product_card.querySelector(".premium-tag")) {
            original_price_element.textContent = "";
        }
    }
});