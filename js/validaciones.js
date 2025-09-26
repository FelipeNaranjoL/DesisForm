// generamos las validaciones 

document.addEventListener('DOMContentLoaded', () => {

    // listado de variables a autilizar para almacenar las validaciones dependiendo del campo
    const form = document.getElementById('formProducto');
    const inputCodigo = document.getElementById('codigo');
    const inputNombre = document.getElementById('nombre');
    const selectBodega = document.getElementById('bodega');
    const selectSucursal = document.getElementById('sucursal');
    const selectMoneda = document.getElementById('moneda');
    const inputPrecio = document.getElementById('precio');
    const inputDescripcion = document.getElementById('descripcion');
    const materialContainer = document.getElementById('materialContainer');

    // validacion de codigo
    const validaCodigo = async (v) => {
        if (v.trim() === '') {
            alert("El código del producto no puede estar en blanco.");
            return false;
        }
        // generamos variables con estas condiciones
        const soloAlfanum = /^[A-Za-z0-9]{5,15}$/.test(v);
        const tieneLetra = /[A-Za-z]/.test(v);
        const tieneNumero = /\d/.test(v);

        if (!soloAlfanum || !tieneLetra || !tieneNumero) {
            // verificamos que cumpla con los requisitos de contenido
            if (!/^[A-Za-z0-9]+$/.test(v)) {
                alert("El código del producto debe contener letras y números");
                return false;
            }
            // verificamos el largo que sea superior a 5 y que no supere los 15 caracteres
            if (v.length < 5 || v.length > 15) {
                alert("El código del producto debe tener entre 5 y 15 caracteres.");
                return false;
            }
            // verificamos que el codigo contenga tanto numeros como letras
            alert("El código del producto debe contener letras y números");
            return false;
        }

        try {
            // generamos la busqueda por codigo para verificar que no se repita con alguno ya registrado en la db
            const respuesta = await fetch('api/check_codigo.php?codigo=' + encodeURIComponent(v));
            if (!respuesta.ok) throw new Error('HTTP ' + respuesta.status);
            const json = await respuesta.json();
            if (json.exists) {
                alert("El código del producto ya está registrado.");
                return false;
            }
        } catch (error) {
            // en caso de que falle algo o la conexion a la db
            alert("No fue posible verificar la unicidad del código. Intente nuevamente.");
            return false;
        }
        return true;
    };

    // validacion de nombre
    const validaNombre = (v) => {
        // verifivamos que el campo no este vacio
        if (v.trim() === '') {
            alert("El nombre del producto no puede estar en blanco.");
            return false;
        }
        // verificamos el largo que sea superior a 2 y que no supere los 50 caracteres
        if (v.length < 2 || v.length > 50) {
            alert("El nombre del producto debe tener entre 2 y 50 caracteres.");
            return false;
        }
        return true;
    };

    // validacion de precio
    const validaPrecio = (v) => {
        // verifivamos que el campo no este vacio
        if (v.trim() === '') {
            alert("El precio del producto no puede estar en blanco.");
            return false;
        }
        // verifivamos el tipo de formato
        if (!/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(v)) {
            alert("El precio del producto debe ser un número positivo con hasta dos decimales.");
            return false;
        }
        return true;
    };

    // validacion de selects
    const validaSelect = (s, msg) => {
        // valida que haya un valor en los select
        if (!s.value) {
            alert(msg);
            return false;
        }
        return true;
    };

    // validacion de materiales
    const validaMateriales = () => {
        // verifica el estado de los checkbox, en especifico, que esten seleccionados
        const verificar = materialContainer.querySelectorAll('input[type="checkbox"]:checked');
        // si no hay por lo menos dos seleccionados, no pasa
        if (verificar.length < 2) {
            alert("Debe seleccionar al menos dos materiales para el producto.");
            return false;
        }
        return true;
    };

    // validacion de descripcion
    const validaDescripcion = (v) => {
        if (v.trim() === '') {
            alert("La descripción del producto no puede estar en blanco.");
            return false;
        }
        if (v.length < 10 || v.length > 1000) {
            alert("La descripción del producto debe tener entre 10 y 1000 caracteres.");
            return false;
        }
        return true;
    };

    // validamos todo y pasamos al formulario
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        // usamos las funciones creadas anteriormente
        if (!(await validaCodigo(inputCodigo.value))) return;
        if (!validaNombre(inputNombre.value)) return;
        if (!validaSelect(selectBodega, "Debe seleccionar una bodega.")) return;
        if (!validaSelect(selectSucursal, "Debe seleccionar una sucursal para la bodega seleccionada.")) return;
        if (!validaSelect(selectMoneda, "Debe seleccionar una moneda para el producto.")) return;
        if (!validaPrecio(inputPrecio.value)) return;
        if (!validaMateriales()) return;
        if (!validaDescripcion(inputDescripcion.value)) return;

        // si pasa las validaciones, continuamos, procedemos a almacenar los valores en las variables
        // declaradas al inicio de este js

        const formData = new FormData();
        formData.append('codigo', inputCodigo.value.trim());
        formData.append('nombre', inputNombre.value.trim());
        formData.append('bodega', selectBodega.value);
        formData.append('sucursal', selectSucursal.value);
        formData.append('moneda', selectMoneda.value);
        formData.append('precio', inputPrecio.value.trim());
        formData.append('descripcion', inputDescripcion.value.trim());
        materialContainer.querySelectorAll('input[type="checkbox"]:checked')
            .forEach(box => formData.append('material[]', box.value));

        try {
            // procedemos a guardar en el endpoint los resultados en formato json
            const respuesta = await fetch('api/guardar_producto.php', {
                method: 'POST',
                body: formData
            });
            const json = await respuesta.json();

            if (json.ok) {
                // generamos la alerta de que todo salio bien
                alert('Producto guardado con éxito (ID: ' + json.id_producto + ').');
                // Reseteamos todo
                form.reset();
                // se deja la sucursal en vacio hasta que se vuelva a elegir una Bodega
                const crearOpcion = (value, text) => { const o = document.createElement('option'); o.value = value; o.textContent = text; return o; };
                selectSucursal.innerHTML = '';
                selectSucursal.appendChild(crearOpcion('', 'Seleccione una Sucursal'));
            } else {
                alert('Error al guardar: ' + (json.error || 'Desconocido'));
            }

        } catch (error) {
            alert('Error de comunicación con el servidor. Intente nuevamente.');
        }
    });
});
