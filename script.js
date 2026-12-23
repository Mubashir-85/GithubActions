// Sample User Data

let users = [
    {
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        role: "Admin",
        status: "Active"
    },
    {
        name: "Priya Patel",
        email: "priya@gmail.com",
        role: "Manager",
        status: "Active"
    },
    {
        name: "Amit Kumar",
        email: "amit@gmail.com",
        role: "User",
        status: "Pending"
    },
    {
        name: "Sneha Singh",
        email: "sneha@gmail.com",
        role: "Manager",
        status: "Active"
    },
    {
        name: "Arjun Verma",
        email: "arjun@gmail.com",
        role: "User",
        status: "Pending"
    }
];


// Navigation

const menuItems = document.querySelectorAll(".menu li[data-page]");

function navigate(pageName) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active-page");
    });

    document.getElementById(pageName).classList.add("active-page");

    menuItems.forEach(item => {
        item.classList.remove("active");
    });

    document.querySelector(`[data-page="${pageName}"]`)
        .classList.add("active");

    document.getElementById("pageTitle").textContent =
        pageName.charAt(0).toUpperCase() + pageName.slice(1);

    document.getElementById("sidebar").classList.remove("open");
}

menuItems.forEach(item => {

    item.addEventListener("click", () => {
        navigate(item.dataset.page);
    });

});


// Mobile Sidebar

document.getElementById("menuToggle").addEventListener("click", () => {

    document.getElementById("sidebar").classList.toggle("open");

});


// Render Users

function renderUsers() {

    const usersTable = document.getElementById("usersTable");
    const recentUsers = document.getElementById("recentUsers");

    usersTable.innerHTML = "";
    recentUsers.innerHTML = "";

    users.forEach((user, index) => {

        const statusClass = user.status === "Active"
            ? "active-status"
            : "pending-status";

        const row = `
            <tr>
                <td>${escapeHTML(user.name)}</td>
                <td>${escapeHTML(user.email)}</td>
                <td>${escapeHTML(user.role)}</td>
                <td>
                    <span class="status ${statusClass}">
                        ${user.status}
                    </span>
                </td>
                <td>
                    <button class="delete-btn"
                        onclick="deleteUser(${index})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;

        usersTable.innerHTML += row;

        if (index < 4) {

            recentUsers.innerHTML += row;

        }

    });

    document.getElementById("totalUsers").textContent =
        (2450 + users.length - 5).toLocaleString();

}


// Basic HTML escaping for user-entered values

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

}


// Add User Modal

const modal = document.getElementById("userModal");

document.getElementById("addUserBtn").addEventListener("click", () => {

    modal.classList.add("show");

});

document.getElementById("closeModal").addEventListener("click", () => {

    modal.classList.remove("show");

});

modal.addEventListener("click", event => {

    if (event.target === modal) {
        modal.classList.remove("show");
    }

});


// Add User

document.getElementById("userForm").addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("userName").value.trim();

    const email = document.getElementById("userEmail").value.trim();

    const role = document.getElementById("userRole").value;

    if (users.some(user => user.email.toLowerCase() === email.toLowerCase())) {

        showToast("Email already exists!");

        return;

    }

    users.unshift({

        name,
        email,
        role,
        status: "Active"

    });

    renderUsers();

    document.getElementById("userForm").reset();

    modal.classList.remove("show");

    showToast("User added successfully!");

});


// Delete User

function deleteUser(index) {

    if (confirm("Are you sure you want to delete this user?")) {

        users.splice(index, 1);

        renderUsers();

        showToast("User deleted successfully!");

    }

}


// Search Users

document.getElementById("searchUser").addEventListener("input", event => {

    const search = event.target.value.toLowerCase();

    document.querySelectorAll("#usersTable tr").forEach(row => {

        row.style.display = row.textContent.toLowerCase().includes(search)
            ? ""
            : "none";

    });

});


// Dark Mode

document.getElementById("themeToggle").addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = document.querySelector("#themeToggle i");

    icon.classList.toggle("fa-moon");
    icon.classList.toggle("fa-sun");

});


// Notifications

document.getElementById("notificationBtn").addEventListener("click", () => {

    showToast("You have 3 new notifications!");

});


// Logout

document.getElementById("logoutBtn").addEventListener("click", () => {

    if (confirm("Are you sure you want to logout?")) {

        showToast("Logged out (demo only)");

    }

});


// Toast Notification

let toastTimer;

function showToast(message) {

    const toast = document.getElementById("toast");

    document.getElementById("toastMessage").textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


// Transactions

const transactions = [

    ["#TRX001", "Rahul Sharma", "$450", "22 Dec 2026", "Completed"],

    ["#TRX002", "Priya Patel", "$780", "21 Dec 2026", "Pending"],

    ["#TRX003", "Amit Kumar", "$320", "20 Dec 2026", "Completed"],

    ["#TRX004", "Sneha Singh", "$950", "19 Dec 2026", "Completed"]

];

document.getElementById("transactionsTable").innerHTML =

    transactions.map(transaction => `

        <tr>

            <td>${transaction[0]}</td>

            <td>${transaction[1]}</td>

            <td>${transaction[2]}</td>

            <td>${transaction[3]}</td>

            <td>

                <span class="status ${
                    transaction[4] === "Completed"
                    ? "active-status"
                    : "pending-status"
                }">

                    ${transaction[4]}

                </span>

            </td>

        </tr>

    `).join("");


// Revenue Chart

const revenueChart = new Chart(

    document.getElementById("revenueChart"),

    {

        type: "line",

        data: {

            labels: [
                "Jan", "Feb", "Mar", "Apr",
                "May", "Jun", "Jul", "Aug",
                "Sep", "Oct", "Nov", "Dec"
            ],

            datasets: [{

                label: "Revenue",

                data: [
                    12000, 19000, 15000, 25000,
                    22000, 30000, 27000, 35000,
                    32000, 40000, 38000, 46000
                ],

                borderColor: "#6558e8",

                backgroundColor: "rgba(101,88,232,0.1)",

                fill: true,

                tension: 0.4,

                pointRadius: 3

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: false
                }

            },

            scales: {

                y: {
                    beginAtZero: true
                }

            }

        }

    }

);


// Chart Period

document.getElementById("chartPeriod").addEventListener("change", event => {

    if (event.target.value === "six") {

        revenueChart.data.labels = [
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ];

        revenueChart.data.datasets[0].data = [
            27000, 35000, 32000, 40000, 38000, 46000
        ];

    } else {

        revenueChart.data.labels = [
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ];

        revenueChart.data.datasets[0].data = [
            12000, 19000, 15000, 25000, 22000, 30000,
            27000, 35000, 32000, 40000, 38000, 46000
        ];

    }

    revenueChart.update();

});


// User Distribution Chart

new Chart(document.getElementById("userChart"), {

    type: "doughnut",

    data: {

        labels: ["Admin", "Manager", "User"],

        datasets: [{

            data: [25, 35, 40],

            backgroundColor: [
                "#6558e8",
                "#31b98a",
                "#f3a34d"
            ],

            borderWidth: 0

        }]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {
                position: "bottom"
            }

        }

    }

});


// Analytics Chart

new Chart(document.getElementById("analyticsChart"), {

    type: "bar",

    data: {

        labels: [
            "Jan", "Feb", "Mar", "Apr",
            "May", "Jun", "Jul"
        ],

        datasets: [{

            label: "Revenue",

            data: [
                12000, 19000, 15000, 25000,
                22000, 30000, 27000
            ],

            backgroundColor: "#6558e8",

            borderRadius: 6

        }]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false

    }

});


// Initial Render

renderUsers();
