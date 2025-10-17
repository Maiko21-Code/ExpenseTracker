<?php
include 'db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    if (isset($_POST['email']) && isset($_POST['password'])) {
        $email = trim($_POST['email']);
        $password = trim($_POST['password']);

        if (!empty($email) && !empty($password)) {
            // 🔍 Check if email already exists
            $check_stmt = $conn->prepare("SELECT email FROM expense_track WHERE email = ?");
            $check_stmt->bind_param("s", $email);
            $check_stmt->execute();
            $check_stmt->store_result();

            if ($check_stmt->num_rows > 0) {
                echo "Error: This email is already registered. <a href='index.php'>Login here</a>";
            } else {
                // 🔒 Hash password for security
                $hashed_password = password_hash($password, PASSWORD_DEFAULT);

                // ✅ Insert new user
                $stmt = $conn->prepare("INSERT INTO expense_track (email, password) VALUES (?, ?)");
                $stmt->bind_param("ss", $email, $hashed_password);

                if ($stmt->execute()) {
                    // ✅ Redirect to index.php after successful signup
                    header("Location: index.php");
                    exit();
                } else {
                    echo "Error: " . $stmt->error;
                }
                $stmt->close();
            }
            $check_stmt->close();
        } else {
            echo "Error: Email or Password cannot be empty!";
        }
    } else {
        echo "Error: Email or Password not received!";
    }
}

$conn->close();
?>
