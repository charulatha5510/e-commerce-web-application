// Check login

const user = JSON.parse(localStorage.getItem("loggedInUser"));

if (!user) {
    window.location.href = "index.html";
} else {
    document.getElementById("welcomeUser").textContent =
        "Welcome, " + user.name;
}

// Product storage

let products = JSON.parse(localStorage.getItem("products")) || [];

const productForm = document.getElementById("productForm");


// Display Products

function displayProducts() {

    const list = document.getElementById("productList");

    list.innerHTML = "";

    products.forEach((product, index) => {

        const row = document.createElement("tr");

        const values = [
            index + 1,
            product.name,
            product.category,
            "₹" + product.price,
            product.stock
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.onclick = () => editProduct(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => deleteProduct(index);

        actions.append(editBtn, deleteBtn);
        row.appendChild(actions);

        list.appendChild(row);
    });
}


// Add or Update Product

productForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("editId").value;

    const product = {
        name: document.getElementById("productName").value.trim(),
        category: document.getElementById("category").value.trim(),
        price: Number(document.getElementById("price").value),
        stock: Number(document.getElementById("stock").value)
    };

    if (!product.name || !product.category ||
        !Number.isFinite(product.price) || product.price <= 0 ||
        !Number.isInteger(product.stock) || product.stock < 0) {

        alert("Please enter valid product details.");
        return;
    }

    if (id !== "") {

        products[Number(id)] = product;

        alert("Product updated successfully!");

    } else {

        products.push(product);

        alert("Product added successfully!");
    }

    localStorage.setItem("products", JSON.stringify(products));

    productForm.reset();

    document.getElementById("editId").value = "";
    document.getElementById("formTitle").textContent = "Add New Product";
    document.getElementById("submitBtn").textContent = "Add Product";

    displayProducts();

});


// Edit Product

function editProduct(index) {

    const product = products[index];

    document.getElementById("editId").value = index;
    document.getElementById("productName").value = product.name;
    document.getElementById("category").value = product.category;
    document.getElementById("price").value = product.price;
    document.getElementById("stock").value = product.stock;

    document.getElementById("formTitle").textContent = "Edit Product";
    document.getElementById("submitBtn").textContent = "Update Product";

}


// Delete Product

function deleteProduct(index) {

    if (confirm("Are you sure you want to delete this product?")) {

        products.splice(index, 1);

        localStorage.setItem("products", JSON.stringify(products));

        displayProducts();

        alert("Product deleted successfully!");
    }
}


// Logout

document.getElementById("logoutBtn").addEventListener("click", function() {
    localStorage.removeItem("loggedInUser");
});


// Initial Display

displayProducts();