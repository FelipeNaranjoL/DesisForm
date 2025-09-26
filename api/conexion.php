<?php   

// variables para la conexion con la base de datos de productos_db dentro de phpmyadmin
// ip por defecto de phpmyadmin
$host = '127.0.0.1';
// nombre de la base de datos
$db = "productos_db";
// usuario
$user = "root";
// contraeña
$pass = "";
// formato
$charset = 'utf8mb4';

// conexion
$dns = "mysql:host=$host;dbname=$db;charset=$charset";

// procedemos a hacer la conexion dentro de un bloque try catch

try {
    // realizamos la conexion
$pdo = new PDO($dns, $user, $pass);
} catch (\PDOException $e) {
    // en caso de error, nos dira el detalle
    http_response_code(500);
    echo json_encode((['ok' =>false, 'error' => "error al conectar con la bd"]));
    exit();
}