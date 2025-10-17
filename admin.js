if (localStorage.getItem("loggedIn") !== "true" || localStorage.getItem("role") !== "admin") {
    window.location.href = "login.html";
}

const logoutBtn = document.getElementById("logoutBtn");
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("role");
    window.location.href = "login.html";
});

const userTableBody = document.querySelector("#userTable tbody");
const userForm = document.getElementById("userForm");
let users = JSON.parse(localStorage.getItem("users")) || [];
let editUserIndex = null;

function renderUsers() {
    userTableBody.innerHTML = "";
    users.forEach((u, i) => {
        userTableBody.innerHTML += `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.role}</td>
        <td>
          <button class="edit-btn" onclick="editUser(${i})">Sửa</button>
          <button class="delete-btn" onclick="deleteUser(${i})">Xóa</button>
        </td>
      </tr>`;
    });
}

window.editUser = (i) => {
    const u = users[i];
    document.getElementById("name").value = u.name;
    document.getElementById("email").value = u.email;
    document.getElementById("role").value = u.role;
    editUserIndex = i;
};

window.deleteUser = (i) => {
    if (confirm("Xóa người dùng này?")) {
        users.splice(i, 1);
        localStorage.setItem("users", JSON.stringify(users));
        renderUsers();
    }
};

userForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const role = document.getElementById("role").value.trim();

    if (editUserIndex !== null) {
        users[editUserIndex] = { name, email, role };
        editUserIndex = null;
    } else {
        users.push({ name, email, role });
    }

    localStorage.setItem("users", JSON.stringify(users));
    userForm.reset();
    renderUsers();
});

const productTableBody = document.querySelector("#productTable tbody");
const productForm = document.getElementById("productForm");
let products = JSON.parse(localStorage.getItem("products")) || [];
let editProductIndex = null;

function renderProducts() {
    productTableBody.innerHTML = "";
    products.forEach((p, i) => {
        productTableBody.innerHTML += `
      <tr>
        <td>${p.name}</td>
        <td>${p.price}</td>
        <td>${p.description}</td>
        <td><img src="${p.image}" width="60"></td>
        <td>
          <button class="edit-btn" onclick="editProduct(${i})">Sửa</button>
          <button class="delete-btn" onclick="deleteProduct(${i})">Xóa</button>
        </td>
      </tr>`;
    });
}

window.editProduct = (i) => {
    const p = products[i];
    document.getElementById("pname").value = p.name;
    document.getElementById("pprice").value = p.price;
    document.getElementById("pdesc").value = p.description;
    document.getElementById("pimage").value = p.image;
    editProductIndex = i;
};

window.deleteProduct = (i) => {
    if (confirm("Xóa sản phẩm này?")) {
        products.splice(i, 1);
        localStorage.setItem("products", JSON.stringify(products));
        renderProducts();
    }
};

productForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("pname").value.trim();
    const price = document.getElementById("pprice").value.trim();
    const description = document.getElementById("pdesc").value.trim();
    const image = document.getElementById("pimage").value.trim();

    if (editProductIndex !== null) {
        products[editProductIndex] = { name, price, description, image };
        editProductIndex = null;
    } else {
        products.push({ name, price, description, image });
    }

    localStorage.setItem("products", JSON.stringify(products));
    productForm.reset();
    renderProducts();
});

renderUsers();
renderProducts();
