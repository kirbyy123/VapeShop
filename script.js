function checkLogin() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    const msg = document.getElementById('login-msg');

    if (user === "kirby" && pass === "vaper") {
        msg.style.color = "#2ed573";
        msg.innerHTML = "Login Successful! Welcome, Kirby.";
    } else {
        msg.style.color = "#ff4757";
        msg.innerHTML = "Wrong Password or Username. Try again.";
    }
}

let cart = [];
let totalAmount = 0;

function addToCart(name, price) {
    // 1. Idagdag sa listahan
    cart.push({ name: name, price: price });
    
    // 2. Dagdagan ang total price
    totalAmount += price;
    
    // 3. I-update ang itsura ng resibo sa screen
    updateReceipt();
    
    // 4. Alert gaya ng request mo
    alert("Added to cart: " + name);
}

function updateReceipt() {
    const list = document.getElementById('receipt-list');
    const totalDisplay = document.getElementById('total-price');
    
    // Linisin muna yung listahan para hindi paulit-ulit
    list.innerHTML = "";
    
    // Isulat ang bawat item na nasa cart
    cart.forEach((item) => {
        const itemRow = document.createElement('p');
        itemRow.style.borderBottom = "1px solid #333";
        itemRow.style.padding = "5px 0";
        itemRow.innerHTML = `<span>${item.name}</span> <span style="float: right;">₱${item.price}</span>`;
        list.appendChild(itemRow);
    });
    
    // Ipakita ang bagong total
    totalDisplay.innerText = totalAmount;
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Pick a flavor first.");
    } else {
        alert("Thanks for purchasing!");
        
        // I-reset ang shop pagkatapos bumili
        cart = [];
        totalAmount = 0;
        updateReceipt();
        
        // I-clear ang "No items" text replacement
        document.getElementById('receipt-list').innerHTML = '<p style="color: #888; text-align: center;">No items added yet.</p>';
    }
}

// Netong login function mo
function checkLogin() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    const msg = document.getElementById('login-msg');

    if (user === "kirby" && pass === "vaper") {
        msg.style.color = "#2ed573";
        msg.innerHTML = "Login Successful! Welcome, Kirby.";
    } else {
        msg.style.color = "#ff4757";
        msg.innerHTML = "Wrong Password or Username. Try again.";
    }
}