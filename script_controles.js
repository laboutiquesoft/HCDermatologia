    lucide.createIcons();

    let controles = [];
    function mostrarFormularioControl() {
        const formulario =
            document.getElementById("formularioControl");
        formulario.classList.remove("hidden");
        formulario.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
        document
            .getElementById("controlFecha")
            .focus();
    }
    /* =========================================================
       CANCELAR
       ========================================================= */
    function cancelarControl() {
        limpiarFormulario();
        document
            .getElementById("formularioControl")
            .classList.add("hidden");
    }

    /* =========================================================
       GUARDAR CONTROL
       ========================================================= */
    function guardarControl() {
        const fecha =
            document.getElementById("controlFecha").value;

        const hora =
            document.getElementById("controlHora").value;

        const especialista =
            document.getElementById("controlEspecialista").value.trim();

        const descripcion =
            document.getElementById("controlDescripcion").value.trim();

        const recomendaciones =
            document.getElementById("controlRecomendaciones").value.trim();

        /* Validación */
        if (!fecha) {
            alert("Seleccione la fecha del control.");
            return;
        }

        if (!hora) {
            alert("Seleccione la hora del control.");
            return;
        }
        if (!especialista) {
            alert("Ingrese el especialista.");
            return;
        }
        if (!descripcion) {
            alert("Ingrese la descripción del control.");
            return;
        }

        /* Crear objeto */
        const control = {
            id: Date.now(),
            fecha: fecha,
            hora: hora,
            especialista: especialista,
            descripcion: descripcion,
            recomendaciones: recomendaciones
        };

        /* Agregar al array */
        controles.push(control);
        /* Renderizar */
        renderizarControles();
        /* Limpiar */
        limpiarFormulario();
        /* Ocultar formulario */
        document
            .getElementById("formularioControl")
            .classList.add("hidden");
    }

    /* =========================================================
       RENDERIZAR CONTROLES
       ========================================================= */
    function renderizarControles() {
        const contenedor =
            document.getElementById("listaControles");
        const vacio =
            document.getElementById("controlesVacio");

        /* Eliminar tarjetas anteriores */
        contenedor
            .querySelectorAll(".control-card")
            .forEach(elemento => elemento.remove());

        /* Sin controles */
        if (controles.length === 0) {
            vacio.classList.remove("hidden");
            return;
        }
        vacio.classList.add("hidden");

        /* Mostrar del más reciente al más antiguo */
        [...controles]
            .reverse()
            .forEach(control => {

                const tarjeta =
                    document.createElement("article");

                tarjeta.className =
                    "control-card bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden";

                tarjeta.innerHTML = `
                    <!-- Encabezado -->
                    <div class="bg-gray-50 border-b border-gray-200 px-5 py-4">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div class="flex items-center gap-3">
                                <div class="w-9 h-9 rounded-lg bg-black text-white flex items-center justify-center">
                                    <i data-lucide="clipboard-check" class="w-4 h-4"></i>
                                </div>
                                <div>
                                    <p class="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                        Control
                                    </p>
                                    <p class="text-sm font-bold text-black">
                                        ${formatearFecha(control.fecha)}
                                    </p>
                                </div>
                            </div>
                            <div class="flex items-center gap-4 text-xs text-gray-500">
                                <span class="inline-flex items-center gap-1.5">
                                    <i data-lucide="clock" class="w-3.5 h-3.5"></i>
                                    ${control.hora}
                                </span>
                                <span class="inline-flex items-center gap-1.5">
                                    <i data-lucide="user-round" class="w-3.5 h-3.5"></i>
                                    ${escapeHTML(control.especialista)}
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- Contenido -->
                    <div class="p-5 space-y-5">
                        <!-- Descripción -->
                        <div>
                            <p class="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                                Descripción del Control
                            </p>

                            <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
                                <p class="text-sm text-gray-700 whitespace-pre-line">
                                    ${escapeHTML(control.descripcion)}
                                </p>
                            </div>
                        </div>

                        <!-- Recomendaciones -->
                        <div>
                            <p class="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                                Recomendaciones
                            </p>
                            <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
                                <p class="text-sm text-gray-700 whitespace-pre-line">
                                    ${
                                        control.recomendaciones
                                        ? escapeHTML(control.recomendaciones)
                                        : '<span class="text-gray-400 italic">Sin recomendaciones registradas.</span>'
                                    }
                                </p>
                            </div>
                        </div>

                        <!-- Acciones -->
                        <div class="flex justify-end gap-2 pt-3 border-t border-gray-100">
                            <button
                                type="button"
                                onclick="eliminarControl(${control.id})"
                                class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition">

                                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                                Eliminar
                            </button>
                        </div>
                    </div>
                `;
                contenedor.appendChild(tarjeta);
            });
        lucide.createIcons();
    }

    /* =========================================================
       ELIMINAR CONTROL
       ========================================================= */
    function eliminarControl(id) {
        const confirmar =
            confirm("¿Está seguro de eliminar este control?");
        if (!confirmar) {
            return;
        }
        controles =
            controles.filter(control => control.id !== id);
        renderizarControles();
    }

    /* =========================================================
       LIMPIAR FORMULARIO
       ========================================================= */
    function limpiarFormulario() {
        document.getElementById("controlFecha").value = "";
        document.getElementById("controlHora").value = "";
        document.getElementById("controlEspecialista").value = "";
        document.getElementById("controlDescripcion").value = "";
        document.getElementById("controlRecomendaciones").value = "";
    }

    /* =========================================================
       FORMATEAR FECHA
       ========================================================= */
    function formatearFecha(fecha) {
        if (!fecha) {
            return "";
        }
        const partes = fecha.split("-");
        if (partes.length !== 3) {
            return fecha;
        }
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }

    /* =========================================================
       SEGURIDAD - ESCAPAR HTML
       ========================================================= */
    function escapeHTML(texto) {
        const div =
            document.createElement("div");
        div.textContent =
            texto ?? "";
        return div.innerHTML;

    }