<?php
session_start();

// Default users
$default_users = [
    'admin' => ['pass' => 'admin123', 'role' => 'admin'],
    'guest' => ['pass' => 'guest123', 'role' => 'user']
];

// Load users from JSON file (if exists)
$users_file = __DIR__ . '/users.json';
if (file_exists($users_file)) {
    $users = json_decode(file_get_contents($users_file), true);
} else {
    $users = $default_users;
}

// Handle login via AJAX
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action'])) {
    header('Content-Type: application/json');
    
    if ($_POST['action'] === 'login') {
        $username = trim($_POST['username'] ?? '');
        $password = trim($_POST['password'] ?? '');
        
        if (isset($users[$username]) && $users[$username]['pass'] === $password) {
            $_SESSION['user'] = $username;
            $_SESSION['role'] = $users[$username]['role'];
            echo json_encode(['success' => true, 'role' => $users[$username]['role']]);
        } else {
            echo json_encode(['success' => false, 'error' => 'Invalid credentials']);
        }
        exit;
    }
    
    if ($_POST['action'] === 'signup') {
        $username = trim($_POST['username'] ?? '');
        $password = trim($_POST['password'] ?? '');
        $confirm_password = trim($_POST['confirm_password'] ?? '');
        $email = trim($_POST['email'] ?? '');
        $phone = trim($_POST['phone'] ?? '');
        
        if (empty($username) || empty($password) || empty($confirm_password) || empty($email) || empty($phone)) {
            echo json_encode(['success' => false, 'error' => 'All fields required']);
            exit;
        }
        
        if ($password !== $confirm_password) {
            echo json_encode(['success' => false, 'error' => 'Passwords do not match']);
            exit;
        }
        
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            echo json_encode(['success' => false, 'error' => 'Invalid email address']);
            exit;
        }
        
        if (isset($users[$username])) {
            echo json_encode(['success' => false, 'error' => 'Username already exists']);
            exit;
        }
        
        // Add new user with 'user' role and contact info
        $users[$username] = ['pass' => $password, 'role' => 'user', 'email' => $email, 'phone' => $phone];
        file_put_contents($users_file, json_encode($users, JSON_PRETTY_PRINT));
        
        // Auto-login after signup
        $_SESSION['user'] = $username;
        $_SESSION['role'] = 'user';
        echo json_encode(['success' => true, 'role' => 'user']);
        exit;
    }
    
    if ($_POST['action'] === 'logout') {
        session_destroy();
        echo json_encode(['success' => true]);
        exit;
    }
}

$is_logged_in = isset($_SESSION['user']);
$user_role = $_SESSION['role'] ?? null;
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BLACK BOX CINEMA | Premium Cinema</title>
    <link rel="stylesheet" href="cinema.css">
</head>
<body>

    <section id="login-screen" <?php echo $is_logged_in ? 'style="display:none;"' : ''; ?>>
        <div class="modal-content">
            <h2 style="color: white;">BLACK BOX CINEMA</h2>
            
            <!-- Login Form -->
            <div id="login-form-wrapper">
                <input type="text" id="username" placeholder="Username" class="login-input" autocomplete="username">
                <input type="password" id="password" placeholder="Password" class="login-input" autocomplete="current-password">
                <button class="btn-confirm" onclick="handleLogin()">Login</button>
                <p id="login-error" style="color: #e50914; display: none; margin-top: 10px;"></p>
                <p style="color: #aaa; margin-top: 15px; font-size: 0.9rem;">Don't have an account? <a href="#" onclick="toggleSignup(); return false;" style="color: #e50914; cursor: pointer;">Sign up</a></p>
            </div>
            
            <!-- Sign-up Form -->
            <div id="signup-form-wrapper" style="display: none;">
                <input type="text" id="signup-username" placeholder="Choose a username" class="login-input" autocomplete="username">
                <input type="email" id="signup-email" placeholder="Email address" class="login-input" autocomplete="email">
                <input type="tel" id="signup-phone" placeholder="Phone number" class="login-input" autocomplete="tel">
                <input type="password" id="signup-password" placeholder="Password" class="login-input" autocomplete="new-password">
                <input type="password" id="signup-confirm" placeholder="Confirm password" class="login-input" autocomplete="new-password">
                <button class="btn-confirm" onclick="handleSignup()">Sign Up</button>
                <p id="signup-error" style="color: #e50914; display: none; margin-top: 10px;"></p>
                <p style="color: #aaa; margin-top: 15px; font-size: 0.9rem;">Already have an account? <a href="#" onclick="toggleSignup(); return false;" style="color: #e50914; cursor: pointer;">Login</a></p>
            </div>
        </div>
    </section>

    <div id="main-app" <?php echo !$is_logged_in ? 'style="display:none;"' : ''; ?>>
        <nav>
            <h1>BLACK BOX</h1>
            <div class="nav-controls">
                <button id="admin-nav-btn" onclick="openAdmin()" class="btn-admin-nav <?php echo $user_role !== 'admin' ? 'hidden' : ''; ?>">Admin Portal</button>
                <button onclick="logout()" class="btn-cancel">Logout</button>
            </div>
        </nav>

        <section id="admin-modal" class="overlay hidden">
            <div class="modal-content admin-box">
                <h2 id="movie-form-title">Movie Manager</h2>
                <form id="movie-form">
                    <input type="text" id="m-title" placeholder="Movie Title" required>
                    <input type="text" id="m-date" placeholder="Date (e.g. Oct 28)" required>
                    <input type="text" id="m-times" placeholder="Times (comma separated: 14:00, 19:00)" required>
                    <input type="text" id="m-poster" placeholder="Poster Image URL" required>
                    <textarea id="m-desc" placeholder="Short description" rows="3" style="width:100%; padding:10px; margin:5px 0; background:#333; border:1px solid #444; color:white; border-radius:5px;" required></textarea>
                    <input type="number" id="m-price" placeholder="Base Price" required>
                    <button type="submit" id="movie-save-btn" class="btn-confirm">Save Movie</button>
                    <button type="button" id="movie-cancel-btn" class="btn-cancel" style="display:none;" onclick="cancelEdit()">Cancel Edit</button>
                </form>
                <hr>
                <div id="admin-list"></div> 
                <button class="btn-cancel" onclick="closeAdmin()">Exit Admin</button>
            </div>
        </section>

        <main id="movie-grid"></main>

        <div id="modal-overlay" class="overlay hidden">
            <section id="booking-container" class="hidden">
                <div class="modal-content">
                    <h2 id="selected-movie-title"></h2>
                    <div class="screen">SCREEN</div>
                    <div id="seat-map"></div>
                    <p>Total: $<span id="total-price">0</span></p>
                    <button class="btn-confirm" onclick="confirmBooking()">Confirm Selection</button>
                    <button class="btn-cancel" onclick="closeModals()">Cancel</button>
                </div>
            </section>

            <section id="receipt-modal" class="hidden">
                <div class="modal-content receipt-card">
                    <div class="receipt-header">
                        <h3>BOOKING CONFIRMED</h3>
                        <p id="r-id" class="id-badge"></p>
                    </div>
                    <div class="receipt-body">
                        <p><strong>Movie:</strong> <span id="r-movie"></span></p>
                        <p><strong>Seats:</strong> <span id="r-seats"></span></p>
                        <p><strong>Date:</strong> <span id="r-date"></span></p>
                        <hr>
                        <p class="total-line"><strong>Paid:</strong> $<span id="r-total"></span></p>
                    </div>
                    <button class="btn-confirm" onclick="closeModals()">Back to Movies</button>
                </div>
            </section>
        </div>
    </div>

    <script>
        const IS_LOGGED_IN = <?php echo json_encode($is_logged_in); ?>;
        const USER_ROLE = <?php echo json_encode($user_role); ?>;
    </script>
    <script src="cinema.js"></script>
</body>
</html>
