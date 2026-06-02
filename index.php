<?php
// Include database connection
include 'db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitize inputs
    $name    = mysqli_real_escape_string($conn, $_POST['name']);
    $email   = mysqli_real_escape_string($conn, $_POST['email']);
    $tickets = (int)$_POST['tickets'];
    $time    = mysqli_real_escape_string($conn, $_POST['time']);

    // Basic validation
    if (empty($name) || empty($email) || $tickets <= 0 || empty($time)) {
        echo "Please fill in all fields correctly.";
        exit;
    }

    // Insert query
    $sql = "INSERT INTO bookings (name, email, tickets, show_time)
            VALUES ('$name', '$email', '$tickets', '$time')";

    if (mysqli_query($conn, $sql)) {
        echo "Booking saved successfully!";
    } else {
        echo "Error: " . mysqli_error($conn);
    }
}
?>
