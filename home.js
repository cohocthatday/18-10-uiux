if (localStorage.getItem("loggedIn") !== "true" || localStorage.getItem("role") !== "user") {
  window.location.href = "login.html";
}

const logoutBtn = document.getElementById("logoutBtn");
const productList = document.getElementById("productList");

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("role");
  window.location.href = "login.html";
});

const products = JSON.parse(localStorage.getItem("products")) || [];

function renderProducts() {
  productList.innerHTML = "";
  if (products.length === 0) {
    productList.innerHTML = "<p>Chưa có sản phẩm nào!</p>";
    return;
  }
  products.forEach(p => {
    productList.innerHTML += `
      <div class="card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>Giá: ${p.price}₫</p>
        <p>${p.description}</p>
      </div>
    `;
  });
}

renderProducts();
