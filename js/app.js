// procederemos a cargar los selecs de index.php con los datos de bodega, moneda y sucursal


// generamos variables que apunten a los ids de index.php
document.addEventListener('DOMContentLoaded', () => {
    const selectBodega = document.getElementById('bodega');
    const selectSucursal = document.getElementById('sucursal');
    const selectMoneda = document.getElementById('moneda');

    // generamos la funcion que cree una etiqueta option dentro de index.php, que contendra el valor y texto sacados de la db
    const crearOpcion = (value, text) => {
        const opcion = document.createElement('option');
        opcion.value = value;
        opcion.textContent = text;
        return opcion;
    };

    // generamos una funcion para setear en vacio los selects del formulario
    const setearSelect = (selectElemento, placeholder) => {
        // deja vacio el select donde se va a insertar
        selectElemento.innerHTML = '';
        selectElemento.appendChild(crearOpcion('', placeholder));
    };

    // funcion generada para obtener la peticion, y convertirelo el resultado en json con una pequeña validacion if
    const fetchJSON = async (url) => {
        const resultado = await fetch(url);
        if (!resultado.ok) throw new Error(resultado.status);
        return resultado.json();
    };


    // funcion encargada de llenar los selects de bodega, usando el endpoint de api/get_bodegas.php
    const cargarBodegas = async () => {
        // se almacena el dato dentro de la variable selectBodega y un placeholder
        setearSelect(selectBodega, '');
        // en caso de que este todo ok, se mostrara los datos en las etiquetas option, en caso de que el endpoint no funcione, mostrara error
        try {
            const datos = await fetchJSON('api/get_bodegas.php');
            if (!datos.ok) throw new Error("no hay respuesta de get_bodegas.php");
            datos.data.forEach(b => selectBodega.appendChild(crearOpcion(b.id_bodega, b.nombre)));
            // si hay un error, mostrara una ventana emergente
        } catch (error) {
            alert('No fue posible cargar las bodegas.\n' + error.message);
        }
    };

    // funcion encargada de llenar los selects de Sucursal, usando el endpoint de api/get_sucursales
    const cargarSucursales = async (id_bodega) => {
        // se almacena el dato dentro de la variable selectBodega y un placeholder
        setearSelect(selectSucursal, '');
        // si el id esta vacio, no retornamos nada
        if (!id_bodega) {
            return;
        }
        // en caso de que este todo ok, se mostrara los datos en las etiquetas option, en caso de que el endpoint no funcione, mostrara error
        try {
            // insertamos encodeURIComponent para que no hayan problemas en la url
            const datos = await fetchJSON("api/get_sucursales.php?id_bodega=" + encodeURIComponent(id_bodega));
            if (!datos.ok) throw Error("no hay respuesta de get_sucursales.php");
            datos.data.forEach(s => selectSucursal.appendChild(crearOpcion(s.id_sucursal, s.nombre)));
        } catch (error) {
            // si hay un error, mostrara una ventana emergente
            alert('No fue posible cargar las sucursales.\n' + error.message);
        }
    };

    // funcion encargada de llenar los selects de monedas, usando el endpoint de api/get_monedas.php
    const cargarMonedas = async () => {
        // se almacena el dato dentro de la variable selectBodega y un placeholder
        setearSelect(selectMoneda, "");
        try {
            const datos = await fetchJSON('api/get_monedas.php');
            if (!datos.ok) throw Error("no hay respuesta de get_monedas.php");
            datos.data.forEach(m => selectMoneda.appendChild(crearOpcion(m.id_moneda, m.nombre)));
        } catch (error) {
            //  si hay un error, mostrara una ventana emergente
            alert('No fue posible cargar las monedas.\n' + error.message);
        }
    };

    // funcion que permite que la sucursal dependa dinámicamente de la bodega seleccionada.
    selectBodega.addEventListener('change', (e) => {
        const idBodega = e.target.value;
        cargarSucursales(idBodega);
    });

    // aparecen los datos de bodega y moneda automaticamente
    (async () => {
        setearSelect(selectSucursal, "");
        await Promise.all([
            cargarBodegas(),
            cargarMonedas(),
            cargarSucursales()
        ]);
    })();
}); 
