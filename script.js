let cart = [];
let total = 0;
let registeredUser = null;
let isRegistered = false;

function showSection(id){
    let sections = document.querySelectorAll("section");
    sections.forEach(function(sec){
        sec.style.display = "none";
    });
    document.getElementById(id).style.display = "block";
}

function showPage(pageId) {
    document.querySelectorAll("section").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

function addToCart(name, price) {
    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    updateCart();
    showPage('cart'); 
}

function updateCart() {
    let cartList = document.getElementById("cartList");
    let total = 0;
    cartList.innerHTML = "";

    if (cart.length === 0) {
        cartList.innerHTML = "ไม่มีสินค้าในตะกร้า";
        document.getElementById("total").innerText = "รวม: 0 บาท";
        return;
    }
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        cartList.innerHTML += `
            <div>
                ${item.name} - ${item.price} บาท 
                <button onclick="increase(${index})">+</button>
                <span> ${item.quantity} </span>
                <button onclick="decrease(${index})">-</button>
                <button onclick="removeItem(${index})">ลบ</button>
            </div>
        `;
    });
    document.getElementById("total").innerText = "รวม: " + total + " บาท";
}

function increase(index) {
    cart[index].quantity++;
    updateCart();
}

function decrease(index) {
    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCart();
}

function goToPayment() {
    showPage('payment');
}

function removeItem(index){
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCart();
}

function clearCart(){
    cart = [];
    total = 0;
    updateCart();
}

function register(){
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if(u && p){
        registeredUser = {u,p};
        isRegistered = true;
        document.getElementById("userMessage").textContent = "สมัครสำเร็จ";
    }
}

function login(){
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if (registeredUser && u === registeredUser.u && p === registeredUser.p){
        document.getElementById("userMessage").textContent = "เข้าสู่ระบบสำเร็จ";
        showPage('home'); 
    } else {
        document.getElementById("userMessage").textContent = "ข้อมูลผิด";
    }
}

function checkPaymentMethod(){
    let method = document.getElementById("paymentMethod").value;
    let slip = document.getElementById("transferSlip");

    if(method === "transfer"){
        slip.style.display = "block";
    } else {
        slip.style.display = "none";
    }
}

function confirmPayment(){
    let method = document.getElementById("paymentMethod").value;
    let fileInput = document.getElementById("slipInput");
    let message = document.getElementById("userMessage");

    message.textContent = "";
    message.style.color = "red";

    if(method === ""){
        message.textContent = "กรุณาเลือกวิธีชำระเงินก่อน";
        return;
    }

    if(method === "transfer" && fileInput.files.length === 0){
        message.textContent = "กรุณาแนบสลิปก่อนชำระเงิน";
        return;
    }

    alert("ชำระเงินเรียบร้อยแล้ว");
    cart = [];
    updateCart();
    document.getElementById("slipInput").value = "";
    showPage('home');
}

updateCart();