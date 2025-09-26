<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Formulario de Producto</title>
    <link rel="stylesheet" href="css/styles.css">
</head>

<body>
    <!-- contenedor principal del formulario de productos -->
    <div class="container">
        <h1>Formulario de Producto</h1>
        <!-- inicio de formulario -->
        <form method ="POST" id="formProducto">
            <!-- contenedor de codigo y nombre,se puede reutilizar el div de row para el resto del formulario -->
            <div class="row">
                <div class="container-data">
                    <label for="codigo">Código</label>
                    <input type="text" name="codigo" id="codigo" placeholder="Inserte código de producto">
                </div>
                <div class="container-data">
                    <label for="nombre">Nombre</label>
                    <input type="text" name="nombre" id="nombre" placeholder="Inserte nombre del producto">
                </div>
            </div>
            <!-- contenedor de bodega y sucursal,se puede reutilizar el div de row para el resto del formulario -->
            <div class="row">
                <div class="container-data">
                    <label for="bodega">Bodega</label>
                    <select id="bodega" name="bodega">
                        <option value=""></option>
                    </select>
                </div>
                <div class="container-data">
                    <label for="sucursal">Sucursal</label>
                    <select id="sucursal" name="sucursal">
                        <option value=""></option>
                    </select>
                </div>
            </div>
            <!-- contenedor de moneda y precio,se puede reutilizar el div de row para el resto del formulario -->
            <div class="row">
                <div class="container-data">
                    <label for="moneda">Moneda</label>
                    <select id="moneda" name="moneda">
                        <option value=""></option>
                    </select>
                </div>
                <div class="container-data">
                    <label for="precio">Precio</label>
                    <input type="text" name="precio" id="precio" placeholder="Inserte precio del producto">
                </div>
            </div>
            <!-- contenedor de checkbox -->
            <div class="container-data">
                <label>Material del Producto</label>
                <!-- listado de materiales de los productos -->
                <div id="materialContainer" class="checkbox">
                    <label><input type="checkbox" name="material" value="1">Plástico</label>
                    <label><input type="checkbox" name="material" value="2">Metal</label>
                    <label><input type="checkbox" name="material" value="3">Madera</label>
                    <label><input type="checkbox" name="material" value="4">Vidrio</label>
                    <label><input type="checkbox" name="material" value="5">Textil</label>
                </div>
            </div>
            <!-- contenedor de Descripción -->
            <div class="container-data">
                <label for="descripcion">Descripción</label>
                <textarea name="descripcion" id="descripcion" rows="3"
                    placeholder="Ingrese descripción del producto"></textarea>
            </div>
            <!-- contenedor de boton -->
            <div class="boton-guardar">
                <button type="submit" id="guardar">Guardar Producto</button>
            </div>
        </form>
    </div>

    <!-- documentos js -->
    <script src="js/app.js"></script>
    <script src="js/validaciones.js"></script>
</body>

</html>