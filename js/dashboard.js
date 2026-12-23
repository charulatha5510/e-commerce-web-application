// Check logged-in user

const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!currentUser) {
    window.location.href = "index.html";
} else {
    document.getElementById("welcomeUser").textContent =
        "Welcome, " + currentUser.name;
}

// Sample recent orders

const orders = [
    { id: "#101", customer: "Arun", product: "Laptop", amount: "₹35,000", status: "Delivered" },
    { id: "#102", customer: "Priya", product: "Headphones", amount: "₹2,000", status: "Pending" },
    { id: "#103", customer: "Rahul", product: "Keyboard", amount: "₹1,500", status: "Shipped" },
    { id: "#104", customer: "Divya", product: "Mouse", amount: "₹800", status: "Delivered" }
];

const ordersTable = document.getElementById("recentOrders");

ordersTable.innerHTML = orders.map(order => `
    <tr>
        <td>${order.id}</td>
        <td>${order.customer}</td>
        <td>${order.product}</td>
        <td>${order.amount}</td>
        <td>${order.status}</td>
    </tr>
`).join("");

// Logout

document.getElementById("logoutBtn").addEventListener("click", function() {
    localStorage.removeItem("loggedInUser");
});