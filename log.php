<?php
include 'db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Debugging: Print received POST data
    echo "<pre>";
    print_r($_POST);
    echo "</pre>";

    // Check if email and password exist
    if (isset($_POST['email']) && isset($_POST['password'])) {
        $email = trim($_POST['email']);
        $password = trim($_POST['password']);

        if (!empty($email) && !empty($password)) {
            $stmt = $conn->prepare("SELECT password FROM expense_track WHERE email = ?");
            $stmt->bind_param("s", $email);
            $stmt->execute();
            $stmt->store_result();
            $stmt->bind_result($hashed_password);

            if ($stmt->num_rows > 0) {
                $stmt->fetch();
                if (password_verify($password, $hashed_password)) {
                    echo "Login successful! Welcome, " . htmlspecialchars($email);
                    // Redirect to index.php
                    header("Location: src/html/main.php");
                    exit();
                } else {
                    echo "Incorrect password!";
                }
            } else {
                echo "No account found with that email.";
            }

            $stmt->close();
        } else {
            echo "Error: Email or Password cannot be empty!";
        }
    } else {
        echo "Error: Email or Password not received!";
    }
} else {
    echo "Invalid request method!";
}

$conn->close();
?>
