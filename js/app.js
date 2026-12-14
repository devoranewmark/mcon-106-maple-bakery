const form = document.querySelector('form');
form.addEventListener('submit', function(event) {
    event.preventDefault();
   // const nameInput = document.getElementById('username').value.trim();
    const emailInput = document.querySelector('#email').value.trim();
    if (emailInput === '') {
        showError('Please enter your email.');
    }
    else if (!emailInput.includes('@')) {
        showError('Please include an @ in your email.');
    } else {
        showSuccess('Thank you! We have received your catering request.');
    }
});

function showError(text) {
    const msg = document.getElementById('form-message');
    msg.textContent = text;
    msg.className = 'error';
}
function showSuccess(text) {
    const msg = document.getElementById('form-message');
    msg.textContent = text;
    msg.className = 'success';
}

async function loadUsers(){
    const chefs = document.getElementById('chefs-list')
    chefs.textContent = "Loading our guest pastry chefs...";
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error("Request failed");
        const chefs = await response.json();
        render(chefs);
    } catch (err) {
        chefs.textContent = "We're having trouble loading our chef roster right now. Please check back soon!";
    }
}


function render(users) {
    document.getElementById("chefs-list").innerHTML = users
        .map((u) => `<li>${u.name} — ${u.role}</li>`)
        .join("");
    container.innerHTML = chefs.map(chef => `<div class="card"><h4>${chef.name}</h4></div>`).join('');
}
