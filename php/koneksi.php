<?php
$host = 'localhost';
$user = 'root';
$pass = '';
$db = 'data_rs';

$koneksi=mysqli_connect($host, $user, $pass);
if($koneksi){
    $buka = mysqli_select_db($koneksi, $db);
    echo "Database Success";
    if(!$buka){
        echo "Database Failed";
    }
}
else{
    echo "mysql failed";
}
?>