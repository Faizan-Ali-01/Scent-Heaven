document.querySelector(".purchase-successful").style.display = "none";
document.querySelector(".checkout-form").style.display = "block";
const product = JSON.parse(localStorage.getItem("checkout_products"));

document.querySelector(".purchase-detail").innerHTML = `
        <div class="final-purchase">
                        <h2>Total Items</h2>
                        <h2>${product.items}</h2>
                    </div>
                    <div class="final-purchase">
                        <h2>Subtotal</h2>
                        <h2>Rs. ${product.subtotal}</h2>
                    </div>
                    <div class="final-purchase">
                        <h2>Shipping fee</h2>
                        <h2>Rs. ${product.shipping}</h2>
                    </div>
                    <div class="final-purchase">
                        <h2>Shipping Time</h2>
                        <h2>5 - 7 Days</h2>
                    </div>
                    <div class="final-purchase text-2xl">
                        <h2><b>Total</b></h2>
                        <h2><b>Rs. ${product.total}</b></h2>
                    </div>`

document.getElementById("payment-method").addEventListener("input", (e) => {
    if (e.target.value.includes("card")) {
        document.getElementById("card-detail").style.display = "block";
    }
    else {
        document.getElementById("card-detail").style.display = "none";
    }
})

document.querySelector(".close").addEventListener("click", () => {
    window.location.href = "cart.html";
})

document.querySelector(".submit").addEventListener("click", function (e) {
    e.preventDefault();
    let isValid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim().replace(/-/g, "");    
    const payment = document.getElementById("payment-method").value.trim();
    const city = document.getElementById("city").value.trim();
    const address = document.getElementById("address").value.trim();

    if (name == "") {
        isValid = false;
        document.getElementById("name-error").style.display = "block";
    }
    else {
        document.getElementById("name-error").style.display = "none";
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!emailRegex.test(email)) {
        isValid = false;
        document.getElementById("email-error").style.display = "block";
    }
    else {
        document.getElementById("name-error").style.display = "none";
    }
    if (!/^\d{11}$/.test(contact)) {
        isValid = false;
        document.getElementById("contact-error").style.display = "block";
    }
    else {
        document.getElementById("contact-error").style.display = "none";
    }
    if (city === "") {
        isValid = false;
        document.getElementById("city-error").style.display = "block";
    }
    else {
        document.getElementById("city-error").style.display = "none";
    }
    if (address === "") {
        isValid = false;
        document.getElementById("address-error").style.display = "block";
    }
    else {
        document.getElementById("address-error").style.display = "none";
    }
    if (payment === "") {
        isValid = false;
        document.getElementById("payment-error").style.display = "block";
    }
    else {
        document.getElementById("payment-error").style.display = "none";
    }
    
    if (payment.includes("card")) {
        
        const card_number = document.getElementById("card-number").value.trim();
        const expiry = document.getElementById("expiry-date").value.trim();
        const cvv = document.getElementById("cvv").value.trim();
        if (card_number === "" || !/^\d+$/.test(card_number)) {
            isValid = false;
            document.getElementById("card-number-error").style.display = "block";
        }        
        else {
            document.getElementById("card-number-error").style.display = "none";
        }
        if (expiry === ""){
            isValid = false;
            document.getElementById("expiry-error").style.display = "block";
        }        
        else {
            document.getElementById("expiry-error").style.display = "none";
        }
        if (cvv === "" || !/^\d+$/.test(card_number)) {
            isValid = false;
            document.getElementById("cvv-error").style.display = "block";
        }        
        else {
            document.getElementById("cvv-error").style.display = "none";
        }
    }
    if (isValid) {
        document.querySelector(".checkout-form").style.display = "none";
        document.querySelector(".purchase-successful").style.display = "block";
        let products = JSON.parse(localStorage.getItem("cart_products"))
        products = [];
        localStorage.setItem("cart_products", JSON.stringify(products))
    }    
})

document.querySelector(".back-to-home").addEventListener("click", () => {
    localStorage.removeItem("products_selected");
    window.location.href = "home.html";
})