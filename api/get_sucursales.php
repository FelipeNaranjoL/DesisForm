<?php
// solicitamos que la respuesta este en formato json para mejor comprension
header('Content-Type: application/json; charset=utf-8');

// importamos el contenido de conexion.php
require __DIR__ . '/conexion.php';

// usamos el id de la bodega para insertarlo luego en la url para verificar que realmente funciona y muestra el contenido que esta en la db
$id_bodega = isset($_GET['id_bodega']) ? (int)$_GET['id_bodega'] : 0;

// generamos la consulta sql
$consulta = $pdo->prepare("SELECT id_sucursal, nombre FROM sucursales WHERE id_bodega = ? ORDER BY nombre");
$consulta->execute([$id_bodega]);
// retornamos el resultado en formato json, tambien generamos una manera de ver si la conexion salio bien o no y traemos todos los resultados
echo json_encode(['ok' => true,'data' => $consulta->fetchAll()]);
