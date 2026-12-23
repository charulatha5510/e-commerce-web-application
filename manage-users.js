// ===============================
// READ - FETCH REGISTERED USERS
// ===============================

async function loadUsers() {
    try {
        const response = await fetch(
            "http://localhost:3000/api/auth/users"
        );

        const data = await response.json();

        const table = document.getElementById("usersTable");

        table.innerHTML = "";

        if (!response.ok) {
            throw new Error(data.message || "Failed to fetch users");
        }

        data.users.forEach(user => {

            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = user.name;

            const emailCell = document.createElement("td");
            emailCell.textContent = user.email;

            const actionCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";

            editButton.addEventListener("click", () => {
                editUser(user._id, user.name, user.email);
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                deleteUser(user._id);
            });

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(nameCell);
            row.appendChild(emailCell);
            row.appendChild(actionCell);

            table.appendChild(row);
        });

    } catch (error) {
        console.log("Error fetching users:", error);
    }
}


// ===============================
// EDIT - LOAD USER DETAILS
// ===============================

function editUser(id, name, email) {

    document.getElementById("userId").value = id;

    document.getElementById("editName").value = name;

    document.getElementById("editEmail").value = email;

}


// ===============================
// UPDATE - UPDATE USER DETAILS
// ===============================

document.getElementById("editForm").addEventListener("submit", async function(e) {

    e.preventDefault();

    const id = document.getElementById("userId").value;

    const name = document.getElementById("editName").value;

    const email = document.getElementById("editEmail").value;

    if (!id) {
        alert("Please select a user to edit.");
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:3000/api/auth/users/${id}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({ name, email })
            }
        );

        const data = await response.json();

        alert(data.message);

        if (response.ok) {

            document.getElementById("editForm").reset();

            loadUsers();
        }

    } catch (error) {

        alert("Update failed!");

        console.log(error);
    }

});


// ===============================
// DELETE - DELETE REGISTERED USER
// ===============================

async function deleteUser(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:3000/api/auth/users/${id}`,
            {
                method: "DELETE"
            }
        );

        const data = await response.json();

        alert(data.message);

        if (response.ok) {

            document.getElementById("editForm").reset();

            loadUsers();
        }

    } catch (error) {

        alert("Delete failed!");

        console.log(error);
    }

}


// ===============================
// LOAD USERS WHEN PAGE OPENS
// ===============================

loadUsers();