<?php
// Koneksi ke database
$host = "localhost";
$username = "root";
$password = "";
$database = "data_web";

$koneksi = new mysqli($host, $username, $password, $database);

if ($koneksi->connect_error) {
    die("Koneksi gagal: " . $koneksi->connect_error);
}

$username = $_POST['username'];
$password = $_POST['password'];

$query = "INSERT INTO login (username, password) VALUES ('$username', '$password')";
$result = $koneksi->query($query);

if ($result) {
    $response = array('success' => true);
} else {
    $response = array('success' => false);
}

$koneksi->close();

header('Content-Type: application/json');
echo json_encode($response);
?>