let cartCount = 0;

function addToCart() {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;

    // Hiện thông báo
    let message = document.getElementById("message");
    message.style.display = "block";

    setTimeout(() => {
        message.style.display = "none";
    }, 1500);

    // Thêm sản phẩm vào giỏ
    let item = document.createElement("li");
    item.innerText = "Áo thun - 150.000đ";
    document.getElementById("cart-items").appendChild(item);
}

function openCart() {
    document.getElementById("cart").style.display = "block";
}

function closeCart() {
    document.getElementById("cart").style.display = "none";
}

let slides = document.querySelectorAll(".slide");
let index = 0;

function autoSlide() {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}

setInterval(autoSlide, 3000); // 3 giây đổi ảnh


setInterval(autoSlide, 3000); // 3 giây đổi ảnh

let slides = document.querySelectorAll(".slide");
let index = 0;

function autoSlide() {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}

setInterval(autoSlide, 3000);

    // Thêm sản phẩm vào giỏ
    let item = document.createElement("li");
    item.innerText = "Áo thun - 150.000đ";
    document.getElementById("cart-items").appendChild(item);
}

function openCart() {
    document.getElementById("cart").style.display = "block";
}

function closeCart() {
    document.getElementById("cart").style.display = "none";
}
