const product_card_container = document.querySelector(".product-card-container");
const category_card_container = document.querySelector(".category-card-container");
let categories_data = [];
let products_data = [];
let second_image = false;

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

fetchData("category-card").then(categories => {
    categories_data = categories;
    const container = document.querySelector(".category-card-container");
    categories.forEach(category => {
        const category_card = document.createElement("div");
        category_card.className = "category-card";
        category_card.style.backgroundImage = `url(${category.image})`;
        const category_card_title = document.createElement("h2");
        category_card_title.className = "category-card-title";
        category_card_title.textContent = category.title;
        category_card.appendChild(category_card_title);
        container.appendChild(category_card);
    });
});

fetchData("products").then(categories => {
    products_data = categories;
    const container = document.querySelector(".product-card-container");
    categories.forEach(product => {
        const product_card = document.createElement("div");
        product_card.className = "product-card";
        product_card.innerHTML =
            `<div class="image-container flex">
                <div class="product-image" style="background-image: url(${product.image1})"></div>
            </div>
            <div class= "product-detail">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <h4 class="product-quantity">
                    <label><input type="radio" name=${product.name} value="50"> 50ml</label>
                    <label><input type="radio" name=${product.name} value="75" checked> 75ml</label>
                    <label><input type="radio" name=${product.name} value="100"> 100ml</label>
                </h4>

                <span class="product-price"><span class="original-price">Rs. ${Math.floor((parseInt((product.price).replace("Rs. ", "")) / 0.8) / 100) * 100}</span><span class="actual-price"> ${product.price}</span></span>
                <span class="product-buy">
                    <button class="see-more-button mb-3">See More</button>
                    <button class="add-to-cart-button mb-3">Add to Cart <i class="fa-solid fa-cart-shopping"></i></button>
                </span>
            </div>`
        container.appendChild(product_card);
        if (product.category == "Premium") {
            let price_original = product_card.querySelector(".original-price");
            if (price_original) {
                price_original.innerHTML = ""
            }
            const premium_tag = document.createElement("span");
            premium_tag.className = "premium-tag";
            premium_tag.textContent = "Premium";
            product_image=product_card.querySelector(".product-image");
            product_image.appendChild(premium_tag);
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

    if (e.target.classList.contains("see-more-button")) {
        const product_card = e.target.closest(".product-card");
        product_card.classList.toggle("see-more");

        const product_name = product_card.querySelector(".product-name").textContent;
        products_data.forEach(product => {
            if (product.name === product_name) {
                const product_image = document.createElement("div");
                product_image.className = "product-image";
                product_image.classList.add("product-image2");
                product_image.style.backgroundImage = `url(${product.image2})`;
                const existingChild = product_card.querySelector(".product-image");
                const product_description = product_card.querySelector(".product-description");

                if (product_card.querySelector(".product-image2")){
                    product_card.querySelector(".product-image2").remove();
                    product_description.innerHTML = product.description;
                    e.target.innerHTML = "See More";
                }
                else{
                    product_card.querySelector(".image-container").appendChild(product_image);
                    product_description.innerHTML = product.detail;
                    e.target.innerHTML = "Minimize";
                    product_card.querySelector(".product-description").style.width="100%"; 
                }
            }
        })
    }
});

document.querySelector(".category-options").addEventListener("click", (e) => {
    localStorage.setItem("category_selected", e.target.textContent);
    const category_selected = localStorage.getItem("category_selected");
    window.location.href = "product.html";
})

setTimeout(() => {
    category_card_container.querySelectorAll(".category-card").forEach((element) => {
        element.addEventListener("click", (e) => {            

            const category_title = e.target.querySelector(".category-card-title");
            localStorage.setItem("category_selected", category_title.textContent);
            const category_selected = localStorage.getItem("category_selected");
            window.location.href = "product.html";
    })
    })
}, 500);

window.addEventListener("load", () => {
    if ((sessionStorage.getItem("navigateToMiddle") === "true")) {
        sessionStorage.removeItem("navigateToMiddle");
        setTimeout(() => {
            product_card_container.scrollIntoView({behavior: "smooth", block: "nearest"});
        }, 100)
    }
})

document.querySelector(".chat-button").addEventListener("click", () => {
    window.location.href = "chatbot.html";
})
let chtabot = document.querySelector(".chatbot-container").querySelector("h2");
let chatbot_intro = chtabot.innerHTML;
if (window.matchMedia("(max-width: 450px)").matches) {

    chtabot.innerHTML = "Meet <b>AromaBot</b> – your fragrance expert, ready to assist you in finding the scent that defines you!";
}
else{
    chtabot.innerHTML = chatbot_intro;
}