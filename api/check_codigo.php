<?php
// solicitamos que la respuesta este en formato json para mejor comprension
header('Content-Type: application/json; charset=utf-8');
// importamos el contenido de conexion.php
require __DIR__ . '/conexion.php';

// se toma el codigo de la url
$codigo = isset($_GET['codigo']) ? trim($_GET['codigo']) : '';
// si el codigo esta vacio, mandamos una respuesta de que no existe
if ($codigo === '') {
    echo json_encode(['ok' => true, 'exists' => false]);
    exit;
}

// generamos la consulta
$consulta = $pdo->prepare('select 1 from productos where codigo = ? limit 1');
$consulta->execute([$codigo]);
// respondemos verdadero si existe, si no es asi, sera un false
echo json_encode(['ok'=> true,'exists'=> (bool) $consulta->fetchColumn()]);