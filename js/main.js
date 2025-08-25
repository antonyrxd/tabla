$(document).ready(function () {

    // Evento al hacer clic en el botón "Agregar"
    $("#btnAgregar").click(function () {
        const nombre = $("#nombre").val().trim();
        const cedula = $("#cedula").val().trim();
        const correo = $("#correo").val().trim();
        const direccion = $("#direccion").val().trim();

        // Validación: asegúrate de que todos los campos estén llenos
        if (!nombre || !cedula || !correo || !direccion) {
            alert("Por favor, llena todos los campos.");
            return;
        }

        // Crear la nueva fila con los datos ingresados
        const nuevaFila = `
            <tr>
                <td>${nombre}</td>
                <td>${cedula}</td>
                <td>${correo}</td>
                <td>${direccion}</td>
                <td>
                    <button class="btn btn-danger btn-sm btnEliminar">
                        <i class="bi bi-trash"></i> Eliminar
                    </button>
                </td>
            </tr>
        `;

        // Agregar la nueva fila a la tabla
        $("#tablaDatos").append(nuevaFila);

        // Limpiar los campos del formulario
        $("#nombre, #cedula, #correo, #direccion").val("");
    });

    // Evento para eliminar una fila al hacer clic en "Eliminar"
    $(document).on("click", ".btnEliminar", function () {
        $(this).closest("tr").fadeOut(300, function () {
            $(this).remove();
        });
    });

});
