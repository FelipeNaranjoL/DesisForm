-- dentro de phhmyadmin, damos click en la ventana de "sql" e insertamos la siguiente sentencia
-- se genera la sentencia para crear la bd, en caso de que ya exista una bd con el mismo nombre, no se generara para evitar conflictos
create database if not exists productos_db;

-- indicamos que vamos a trabajar dentro de esta base de datos
USE productos_db;

-- empezamos a generar las tablas a trabajar
-- eliminaremos las tablas en caso de que ya existan para evitar la redundancia de datos o problemas con los mismos
DROP TABLE IF EXISTS producto_material;

DROP TABLE IF EXISTS productos;

DROP TABLE IF EXISTS sucursales;

DROP TABLE IF EXISTS bodegas;

DROP TABLE IF EXISTS monedas;

DROP TABLE IF EXISTS materiales;

-- generamos las tablas
-- bodegas
create table
    bodegas (
        id_bodega int AUTO_INCREMENT PRIMARY KEY,
        nombre varchar(80) not null,
        -- nos aseguramos de que exista un solo nombre por bodega, osea un solo "bodega norte" o "bodega central", etc
        UNIQUE KEY uq_bodega_nombre (nombre)
    );

-- sucursales
create table
    sucursales (
        id_sucursal INT AUTO_INCREMENT PRIMARY KEY,
        id_bodega int not null,
        nombre varchar(80) not null,
        -- clave foranea que conecta bodega con sucursal
        CONSTRAINT fk_sucursal_bodega FOREIGN KEY (id_bodega) REFERENCES bodegas (id_bodega),
        -- nos aseguramos de que exista una sola sucursal por bodega, osea un solo "bodega norte -> sucursal meiggs"
        UNIQUE KEY uq_sucursal_bodega_nombre (id_bodega, nombre)
    );

-- monedas
create table
    monedas (
        id_moneda int AUTO_INCREMENT PRIMARY KEY,
        nombre varchar(50) not null,
        -- nos aseguramos de que exista un solo nombre por moneda, osea un solo "euro", "dolar", etc
        UNIQUE KEY uq_nombre_moneda (nombre)
    );

-- materiales
create table
    materiales (
        id_material int AUTO_INCREMENT PRIMARY KEY,
        nombre varchar(30) not null,
        -- nos aseguramos de que exista un solo nombre por material, osea un solo "madera", "vidrio", etc
        UNIQUE KEY uq_material_nombre (nombre)
    );

-- productos
CREATE TABLE
    productos (
        id_producto INT AUTO_INCREMENT PRIMARY KEY,
        codigo VARCHAR(15) NOT NULL,
        nombre VARCHAR(50) NOT NULL,
        id_bodega INT NOT NULL,
        id_sucursal INT NOT NULL,
        id_moneda INT NOT NULL,
        precio DECIMAL(10, 2) UNSIGNED NOT NULL, -- UNSIGNED evita valores negativos
        descripcion VARCHAR(1000) NOT NULL,
        -- nos aseguramos de que existan productos con codigos unicos, osea, si existe zapatos con codigo ZA0025, solo existira esa entidad
        CONSTRAINT uq_producto_codigo UNIQUE (codigo),
        -- creamos fk para asegurarnos de que exista de manera correcta los atributos en las tablas previamente creadas
        CONSTRAINT fk_producto_bodega FOREIGN KEY (id_bodega) REFERENCES bodegas (id_bodega),
        CONSTRAINT fk_producto_sucursal FOREIGN KEY (id_sucursal) REFERENCES sucursales (id_sucursal),
        CONSTRAINT fk_producto_moneda FOREIGN KEY (id_moneda) REFERENCES monedas (id_moneda)
    );

-- producto_material
CREATE TABLE
    producto_material (
        id_producto INT NOT NULL,
        id_material INT NOT NULL,
        PRIMARY KEY (id_producto, id_material),
        -- creamos fk para asegurarnos de que exista de manera correcta los atributos en las tablas previamente creadas
        CONSTRAINT fk_pm_producto FOREIGN KEY (id_producto) REFERENCES productos (id_producto),
        CONSTRAINT fk_pm_material FOREIGN KEY (id_material) REFERENCES materiales (id_material)
    );

-- inserta de datos
-- datos de bodega
INSERT INTO
    bodegas (nombre)
VALUES
    ('Bodega Central'),
    ('Bodega Norte'),
    ('Bodega Sur');

-- datos de sucursales
INSERT INTO
    sucursales (id_bodega, nombre)
VALUES
    (1, 'Sucursal Santiago'),
    (1, 'Sucursal Maipú'),
    (2, 'Sucursal Iquique'),
    (2, 'Sucursal Antofagasta'),
    (3, 'Sucursal Valdivia'),
    (3, 'Sucursal Puerto Montt');

-- datos de monedas
INSERT INTO
    monedas (nombre)
VALUES
    ('Peso Chileno'),
    ('Dólar Estadounidense'),
    ('Euro');

-- datos de materiales
INSERT INTO
    materiales (nombre)
VALUES
    ('Plástico'),
    ('Metal'),
    ('Madera'),
    ('Vidrio'),
    ('Textil');