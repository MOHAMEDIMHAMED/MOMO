
// Data initialization
let movies = JSON.parse(localStorage.getItem('myMovies')) || [
    { id: 1, title: "Interstellar", price: 10, date: "Jan 30, 2026", times: ["14:00", "17:30"], poster: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", description: "A team of astronauts travel through a wormhole near Saturn in search of a new home for humanity. An epic journey through space and time." },
    { id: 2, title: "The Dark Knight", price: 12, date: "Jan 30, 2026", times: ["13:00", "18:00"], poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg", description: "Batman faces off against the Joker, a criminal mastermind who wants to plunge Gotham City into anarchy. A dark and intense thriller." },
    { id: 3, title: "Inception", price: 11, date: "Jan 30, 2026", times: ["15:00", "20:00"], poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg", description: "A skilled thief who steals corporate secrets through dream-sharing technology must plant an idea in someone's mind. Mind-bending sci-fi." },
    { id: 4, title: "Parasite", price: 9, date: "Jan 30, 2026", times: ["16:00", "19:30"], poster: "https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_.jpg", description: "A poor family schemes their way into employment at a wealthy household. A dark comedy about class warfare and deception." },
    { id: 5, title: "The Matrix", price: 10, date: "Jan 30, 2026", times: ["14:30", "21:00"], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfSjSWOCaw5dnDL2GT1zFd9RMCgUGw5Q2Cfg&s", description: "A computer hacker discovers that his reality is a simulation controlled by machines. A groundbreaking sci-fi action film." },
    { id: 6, title: "Pulp Fiction", price: 10, date: "Jan 30, 2026", times: ["17:00", "22:00"], poster: "https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg", description: "Multiple interconnected stories of LA criminals, gangsters, and boxers unfold in a non-linear narrative. A cult classic crime film." },
    { id: 7, title: "Avengers: Endgame", price: 13, date: "Jan 30, 2026", times: ["13:30", "18:30"], poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_QL75_UX190_CR0,0,190,281_.jpg", description: "The Avengers assemble to undo Thanos' devastating actions and restore balance to the universe. The epic conclusion of the saga." },
    { id: 8, title: "Spirited Away", price: 9, date: "Jan 30, 2026", times: ["12:00", "16:30"], poster: "https://m.media-amazon.com/images/M/MV5BNTEyNmEwOWUtYzkyOC00ZTQ4LTllZmUtMjk0Y2YwOGUzYjRiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", description: "A girl wanders into a bathhouse operated by witches and must navigate this magical world to save her parents. A beautiful animated masterpiece." },
    { id: 9, title: "The Shawshank Redemption", price: 11, date: "Jan 30, 2026", times: ["15:30", "20:30"], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4HfK8vvdtiNty9d6Gu0Da_BHCGJWlbl2M-Q&s", description: "Two imprisoned men bond over decades, finding solace and eventual redemption through acts of common decency. A timeless masterpiece." },
    { id: 10, title: "The Godfather", price: 12, date: "Jan 30, 2026", times: ["14:00", "19:00"], poster: "https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", description: "The aging patriarch of an organized crime dynasty transfers control to his reluctant youngest son. The greatest film ever made." },
    
];
let currentPrice = 0;

// --- LOGIN LOGIC (PHP Backend) ---
function toggleSignup() {
    const loginWrapper = document.getElementById('login-form-wrapper');
    const signupWrapper = document.getElementById('signup-form-wrapper');
    if (loginWrapper.style.display === 'none') {
        loginWrapper.style.display = 'block';
        signupWrapper.style.display = 'none';
    } else {
        loginWrapper.style.display = 'none';
        signupWrapper.style.display = 'block';
    }
}

function handleLogin() {
    // Trim whitespace to avoid "space" typos
    const userVal = document.getElementById('username').value.trim();
    const passVal = document.getElementById('password').value.trim();
    const errorMsg = document.getElementById('login-error');

    // Hide previous error (if any) and send login request to PHP backend
    if (errorMsg) errorMsg.style.display = 'none';
    const formData = new FormData();
    formData.append('action', 'login');
    formData.append('username', userVal);
    formData.append('password', passVal);

    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // update client-side globals so UI reflects logged-in state
            window.IS_LOGGED_IN = true;
            window.USER_ROLE = data.role;
            startApp(data.role);
        } else {
            if (errorMsg) {
                errorMsg.style.display = "block";
                errorMsg.innerText = data.error || 'Invalid credentials';
            }
        }
    })
    .catch(error => {
        console.error('Login error:', error);
        if (errorMsg) {
            errorMsg.style.display = "block";
            errorMsg.innerText = 'Login failed. Try again.';
        }
    });
}

function handleSignup() {
    const userVal = document.getElementById('signup-username').value.trim();
    const emailVal = document.getElementById('signup-email').value.trim();
    const phoneVal = document.getElementById('signup-phone').value.trim();
    const passVal = document.getElementById('signup-password').value.trim();
    const confirmVal = document.getElementById('signup-confirm').value.trim();
    const errorMsg = document.getElementById('signup-error');

    if (errorMsg) errorMsg.style.display = 'none';

    // Basic validation
    if (!userVal || !emailVal || !phoneVal || !passVal || !confirmVal) {
        if (errorMsg) {
            errorMsg.style.display = 'block';
            errorMsg.innerText = 'All fields required';
        }
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
        if (errorMsg) {
            errorMsg.style.display = 'block';
            errorMsg.innerText = 'Invalid email address';
        }
        return;
    }

    if (passVal !== confirmVal) {
        if (errorMsg) {
            errorMsg.style.display = 'block';
            errorMsg.innerText = 'Passwords do not match';
        }
        return;
    }

    const formData = new FormData();
    formData.append('action', 'signup');
    formData.append('username', userVal);
    formData.append('email', emailVal);
    formData.append('phone', phoneVal);
    formData.append('password', passVal);
    formData.append('confirm_password', confirmVal);

    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Auto-login after signup
            window.IS_LOGGED_IN = true;
            window.USER_ROLE = data.role;
            startApp(data.role);
        } else {
            if (errorMsg) {
                errorMsg.style.display = 'block';
                errorMsg.innerText = data.error || 'Sign up failed';
            }
        }
    })
    .catch(error => {
        console.error('Signup error:', error);
        if (errorMsg) {
            errorMsg.style.display = 'block';
            errorMsg.innerText = 'Sign up failed. Try again.';
        }
    });
}

function logout() {
    // Send logout request to PHP backend
    const formData = new FormData();
    formData.append('action', 'logout');

    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            location.reload();
        }
    })
    .catch(error => {
        console.error('Logout error:', error);
        location.reload();
    });
}

// --- ADMIN FUNCTIONS ---
function openAdmin() {
    document.getElementById('admin-modal').classList.remove('hidden');
    renderAdminList();
}

function closeAdmin() {
    document.getElementById('admin-modal').classList.add('hidden');
}

// We wrap this in a check to ensure the form exists before adding listener
if(document.getElementById('movie-form')) {
    document.getElementById('movie-form').onsubmit = function(e) {
        e.preventDefault();
        const movieData = {
            title: document.getElementById('m-title').value,
            date: document.getElementById('m-date').value,
            times: document.getElementById('m-times').value.split(',').map(t => t.trim()),
            poster: document.getElementById('m-poster').value,
            description: document.getElementById('m-desc').value,
            price: parseInt(document.getElementById('m-price').value)
        };

        if (editingMovieId) {
            movies = movies.map(m => m.id === editingMovieId ? { ...m, ...movieData } : m);
            editingMovieId = null;
            document.getElementById('movie-form-title').innerText = 'Movie Manager';
            document.getElementById('movie-save-btn').innerText = 'Save Movie';
            document.getElementById('movie-cancel-btn').style.display = 'none';
        } else {
            const newMovie = { id: Date.now(), ...movieData };
            movies.push(newMovie);
        }

        saveAndRefresh();
        this.reset();
    };
}

function deleteMovie(id) {
    movies = movies.filter(m => m.id !== id);
    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('myMovies', JSON.stringify(movies));
    displayMovies();
    renderAdminList();
}

let editingMovieId = null;

function renderAdminList() {
    const list = document.getElementById('admin-list');
    list.innerHTML = movies.map(m => `
        <div class="admin-item">
            <span>${m.title} <small style="color:#bbb; margin-left:8px;">- ${m.date} ${m.times.join(', ')}</small></span>
            <div>
                <button class="btn-admin-nav" onclick="editMovie(${m.id})">Edit</button>
                <button class="btn-delete" onclick="deleteMovie(${m.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function editMovie(id) {
    const movie = movies.find(m => m.id === id);
    if (!movie) return;

    // Populate form
    document.getElementById('m-title').value = movie.title || '';
    document.getElementById('m-date').value = movie.date || '';
    document.getElementById('m-times').value = movie.times ? movie.times.join(', ') : '';
    document.getElementById('m-poster').value = movie.poster || '';
    document.getElementById('m-desc').value = movie.description || '';
    document.getElementById('m-price').value = movie.price || '';

    editingMovieId = id;
    document.getElementById('movie-form-title').innerText = 'Edit Movie';
    document.getElementById('movie-save-btn').innerText = 'Update Movie';
    document.getElementById('movie-cancel-btn').style.display = 'inline-block';

    // Open admin modal
    document.getElementById('admin-modal').classList.remove('hidden');
}

function cancelEdit() {
    editingMovieId = null;
    document.getElementById('movie-form').reset();
    document.getElementById('movie-form-title').innerText = 'Movie Manager';
    document.getElementById('movie-save-btn').innerText = 'Save Movie';
    document.getElementById('movie-cancel-btn').style.display = 'none';
}


// --- MOVIE DISPLAY & BOOKING ---
function showMovieDescription(title, description) {
    // Create a temporary description modal inside the overlay so the booking DOM stays intact
    removeDescription(); // ensure no duplicate

    const overlay = document.getElementById('modal-overlay');
    if (!overlay) return;

    const temp = document.createElement('div');
    temp.id = 'description-temp';
    temp.className = 'modal-content';
    temp.innerHTML = `\n        <h2>${title}</h2>\n        <p style="color: #ccc; line-height: 1.6; text-align: left; margin: 20px 0;">${description}</p>\n        <button class="btn-confirm" id="desc-close-btn">Back</button>`;

    overlay.appendChild(temp);
    const closeBtn = document.getElementById('desc-close-btn');
    if (closeBtn) closeBtn.onclick = removeDescription;

    overlay.classList.remove('hidden');
}

function removeDescription() {
    const overlay = document.getElementById('modal-overlay');
    const temp = document.getElementById('description-temp');
    if (temp && temp.parentNode) temp.parentNode.removeChild(temp);

    // If no other modal (booking or receipt) is visible, hide the overlay
    const booking = document.getElementById('booking-container');
    const receipt = document.getElementById('receipt-modal');
    const bookingVisible = booking && !booking.classList.contains('hidden');
    const receiptVisible = receipt && !receipt.classList.contains('hidden');

    if (overlay && !bookingVisible && !receiptVisible) {
        overlay.classList.add('hidden');
    }
}

function displayMovies() {
    const grid = document.getElementById('movie-grid');
    if(!grid) return; // Safety check
    
    grid.innerHTML = movies.map(m => `
        <div class="movie-card">
            <img src="${m.poster}" style="cursor: pointer;" onclick="showMovieDescription(decodeURIComponent('${encodeURIComponent(m.title)}'), decodeURIComponent('${encodeURIComponent(m.description)}'))">
            <div class="movie-info">
                <h3>${m.title}</h3>
                <span class="movie-date">📅 ${m.date}</span>
                <div class="showtimes">
                    ${m.times.map(t => `<span class="time-badge">${t}</span>`).join('')}
                </div>
                <p><strong>$${m.price}</strong> <small>(+$5 weekends)</small></p>
                <button class="btn-confirm" style="width:100%" onclick="openBooking(decodeURIComponent('${encodeURIComponent(m.title)}'), ${m.price})">Book Tickets</button>
            </div>
        </div>
    `).join('');
}

function openBooking(title, price) {
    const day = new Date().getDay();
    const isWeekend = (day === 0 || day === 6);
    currentPrice = isWeekend ? price + 5 : price;
    
    document.getElementById('selected-movie-title').innerText = `${title} ($${currentPrice})`;
    document.getElementById('modal-overlay').classList.remove('hidden');
    document.getElementById('booking-container').classList.remove('hidden');
    generateSeats();
}

function generateSeats() {
    const map = document.getElementById('seat-map');
    map.innerHTML = '';
    for (let i = 1; i <= 40; i++) {
        const seat = document.createElement('div');
        seat.className = 'seat';
        seat.innerText = i;
        if (Math.random() > 0.9) seat.classList.add('occupied');
        seat.onclick = () => {
            if (!seat.classList.contains('occupied')) {
                seat.classList.toggle('selected');
                const count = document.querySelectorAll('.seat.selected').length;
                document.getElementById('total-price').innerText = count * currentPrice;
            }
        };
        map.appendChild(seat);
    }
}

function confirmBooking() {
    const selected = document.querySelectorAll('.seat.selected');
    if (selected.length === 0) return alert("Select a seat first!");

    const movie = document.getElementById('selected-movie-title').innerText.split(' ($')[0];
    const seats = Array.from(selected).map(s => s.innerText).join(", ");
    const total = document.getElementById('total-price').innerText;

    document.getElementById('r-id').innerText = "TXN-" + Math.random().toString(36).substr(2, 7).toUpperCase();
    document.getElementById('r-movie').innerText = movie;
    document.getElementById('r-seats').innerText = seats;
    document.getElementById('r-date').innerText = new Date().toLocaleDateString();
    document.getElementById('r-total').innerText = total;

    document.getElementById('booking-container').classList.add('hidden');
    document.getElementById('receipt-modal').classList.remove('hidden');
}

function closeModals() {
    // Remove any temp description modal
    removeDescription();

    const overlay = document.getElementById('modal-overlay');
    if (overlay) overlay.classList.add('hidden');

    const booking = document.getElementById('booking-container');
    if (booking) booking.classList.add('hidden');

    const receipt = document.getElementById('receipt-modal');
    if (receipt) receipt.classList.add('hidden');

    const total = document.getElementById('total-price');
    if (total) total.innerText = "0";
}

// App initializer
function startApp(role) {
    const loginScreen = document.getElementById('login-screen');
    const mainApp = document.getElementById('main-app');

    if (loginScreen) loginScreen.style.display = 'none';
    if (mainApp) mainApp.style.display = 'block';

    // Show admin controls when role === 'admin'
    if (role === 'admin') {
        const adminBtn = document.getElementById('admin-nav-btn');
        if (adminBtn) adminBtn.classList.remove('hidden');
    }

    // Render UI
    displayMovies();
    renderAdminList();
}

// Auto-initialize when page loads and PHP has set the globals
document.addEventListener('DOMContentLoaded', function() {
    if (typeof IS_LOGGED_IN !== 'undefined' && IS_LOGGED_IN) {
        startApp(typeof USER_ROLE !== 'undefined' ? USER_ROLE : null);
    }

    // Add Enter-to-login support for username/password fields
    const u = document.getElementById('username');
    const p = document.getElementById('password');
    [u, p].forEach(el => {
        if (!el) return;
        el.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleLogin();
            }
        });
    });
    // Ensure login screen is visible when NOT logged in (override server inline styles)
    const loginScreen = document.getElementById('login-screen');
    const mainApp = document.getElementById('main-app');
    if (typeof IS_LOGGED_IN === 'undefined' || !IS_LOGGED_IN) {
        if (loginScreen) loginScreen.style.display = 'flex';
        if (mainApp) mainApp.style.display = 'none';
    }
});