<?php
// solicitamos que la respuesta este en formato json para mejor comprension
header('Content-Type: application/json; charset=utf-8');

// importamos el contenido de conexion.php
require __DIR__ . '/conexion.php';

// generamos la consulta sql
$consulta = $pdo->query("SELECT id_moneda, nombre FROM monedas ORDER BY nombre");
// retornamos el resultado en formato json, tambien generamos una manera de ver si la conexion salio bien o no y traemos todos los resultados
echo json_encode(['ok' => true,'data' => $consulta->fetchAll()]);
