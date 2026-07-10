const events = document.querySelectorAll('.event');
const totalDisplay = document.getElementById('total');
const form = document.getElementById('regForm');
const summary = document.getElementById('summary');

// Calculate total fee dynamically
events.forEach(event => {
    event.addEventListener('change', calculateTotal);
});

function calculateTotal() {
    let total = 0;
    events.forEach(event => {
        if (event.checked) {
            total += parseInt(event.value);
        }
    });
    totalDisplay.textContent = total;
}

// Form validation and submission
form.addEventListener('submit', function(e) {
    e.preventDefault();

    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let mobile = document.getElementById('mobile').value.trim();
    let branch = document.getElementById('branch').value;
    let year = document.getElementById('year').value;

    if (name === "" || email === "" || mobile === "" || branch === "" || year === "") {
        alert("Please fill all fields!");
        return;
    }

    if (!/^\d{10}$/.test(mobile)) {
        alert("Enter valid 10-digit mobile number!");
        return;
    }

    let selectedEvents = [];
    events.forEach(event => {
        if (event.checked) {
            selectedEvents.push(event.parentElement.textContent);
        }
    });

    if (selectedEvents.length === 0) {
        alert("Please select at least one event!");
        return;
    }

    // Show summary
    summary.classList.remove('hidden');
    summary.innerHTML = `
        <h2>Registration Successful 🎉</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mobile:</strong> ${mobile}</p>
        <p><strong>Branch:</strong> ${branch}</p>
        <p><strong>Year:</strong> ${year}</p>
        <p><strong>Events:</strong> ${selectedEvents.join(", ")}</p>
        <p><strong>Total Fee:</strong> ₹${totalDisplay.textContent}</p>
    `;

    form.reset();
    totalDisplay.textContent = "0";
});