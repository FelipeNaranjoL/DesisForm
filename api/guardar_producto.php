<?php
// solicitamos que la respuesta este en formato json para mejor comprension
header('Content-Type: application/json; charset=utf-8');
// importamos el contenido de conexion.php
require __DIR__ . '/conexion.php';

// generamos las variables para almacenar los datos
$codigo = trim($_POST['codigo'] ?? '');
$nombre = trim($_POST['nombre'] ?? '');
$id_bodega = (int) ($_POST['bodega'] ?? 0);
$id_sucursal = (int) ($_POST['sucursal'] ?? 0);
$id_moneda = (int) ($_POST['moneda'] ?? 0);
$precio = trim($_POST['precio'] ?? '');
$descripcion = trim($_POST['descripcion'] ?? '');
$materiales = $_POST['material'] ?? [];

// si no cumplen las validaciones, dara error
if ($codigo === '' || $nombre === '' || $id_bodega <= 0 || $id_sucursal <= 0 || $id_moneda <= 0 || $descripcion === '' || count($materiales) < 2) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Datos incompletos o inválidos']);
    exit;
}
// si no cumplen las validaciones, dara error
if (!preg_match('/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/', $precio)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Precio inválido']);
    exit;
}
// validamos que no exista un codigo repetido
// generamos la consulta
$consulta = $pdo->prepare("SELECT 1 FROM productos WHERE codigo=? LIMIT 1");
$consulta->execute([$codigo]);
if ($consulta->fetchColumn()) {
    echo json_encode(['ok' => false, 'error' => 'Código duplicado']);
    exit;
}

try {
    // realizamos la inserta de datos del formulario
    $pdo->beginTransaction();
    $inserta = $pdo->prepare("INSERT INTO productos (codigo,nombre,id_bodega,id_sucursal,id_moneda,precio,descripcion) VALUES (?,?,?,?,?,?,?)");
    $inserta->execute([$codigo, $nombre, $id_bodega, $id_sucursal, $id_moneda, $precio, $descripcion]);
    $id_producto = (int) $pdo->lastInsertId();
    // realizamos la inserta de datos asociados
    $insertaAc = $pdo->prepare("INSERT INTO producto_material (id_producto,id_material) VALUES (?,?)");
    foreach ($materiales as $m) {
        $id_m = (int) $m;
        if ($id_m > 0) {
            $insertaAc->execute([$id_producto, $id_m]);
        }
    }
    // confirmamos los cambios y enviamos
    $pdo->commit();
    echo json_encode(['ok' => true, 'id_producto' => $id_producto]);
} catch (Throwable $e) {
    // en caso de error, notificamos
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Error al guardar']);
}