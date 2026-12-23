// Check login

const user = JSON.parse(localStorage.getItem("loggedInUser"));

if (!user) {
    window.location.href = "index.html";
} else {
    document.getElementById("welcomeUser").textContent =
        "Welcome, " + user.name;
}


// Sample Orders

let orders = JSON.parse(localStorage.getItem("orders"));

if (!orders) {

    orders = [
        {
            id: 101,
            customer: "Arun",
            product: "Laptop",
            amount: 35000,
            date: "2026-12-15",
            status: "Delivered"
        },
        {
            id: 102,
            customer: "Priya",
            product: "Headphones",
            amount: 2000,
            date: "2026-12-15",
            status: "Pending"
        },
        {
            id: 103,
            customer: "Rahul",
            product: "Keyboard",
            amount: 1500,
            date: "2026-12-16",
            status: "Shipped"
        },
        {
            id: 104,
            customer: "Divya",
            product: "Mouse",
            amount: 800,
            date: "2026-12-16",
            status: "Pending"
        }
    ];

    localStorage.setItem("orders", JSON.stringify(orders));
}


// Display Orders

function displayOrders() {

    const orderList = document.getElementById("orderList");

    orderList.innerHTML = "";

    orders.forEach((order, index) => {

        const row = document.createElement("tr");

        const values = [
            "#ORD-" + order.id,
            order.customer,
            order.product,
            "₹" + order.amount,
            order.date
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const statusCell = document.createElement("td");

        const select = document.createElement("select");

        select.className = "order-status";

        ["Pending", "Shipped", "Delivered", "Cancelled"].forEach(status => {

            const option = document.createElement("option");

            option.value = status;
            option.textContent = status;

            if (order.status === status) {
                option.selected = true;
            }

            select.appendChild(option);

        });

        // Update Order Status

        select.addEventListener("change", function() {

            orders[index].status = select.value;

            localStorage.setItem("orders", JSON.stringify(orders));

            alert("Order status updated!");

        });

        statusCell.appendChild(select);

        row.appendChild(statusCell);

        orderList.appendChild(row);

    });

}


// Logout

document.getElementById("logoutBtn").addEventListener("click", function() {

    localStorage.removeItem("loggedInUser");

});


// Initial Display

displayOrders();