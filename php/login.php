<?php
// login.php

$hostname = "localhost";
$username = "root";
$password = "";
$database = "data_web";

$conn = mysqli_connect($hostname, $username, $password, $database);

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

$enteredUsername = $_POST['username'];
$enteredPassword = $_POST['password'];

// Query untuk memeriksa username dan password di database
$query = "SELECT * FROM login WHERE username='$enteredUsername' AND password='$enteredPassword'";
$result = mysqli_query($conn, $query);

if (mysqli_num_rows($result) > 0) {
    // Login berhasil
    echo "success";
} else {
    // Login gagal
    echo "failure";
}

mysqli_close($conn);
?>
