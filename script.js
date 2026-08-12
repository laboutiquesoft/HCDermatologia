
        // Inicializar Iconos Lucide
        lucide.createIcons();

        // Cálculo Automático de Edad
        function calculateAge() {
            const dob = document.getElementById('dob').value;
            if (!dob) return;
            const birthDate = new Date(dob);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            document.getElementById('age').value = age >= 0 ? `${age} años` : 'Inválida';
        }

        // Cálculo Automático de IMC
        function calculateBMI() {
            const weight = parseFloat(document.getElementById('weight').value);
            const heightCm = parseFloat(document.getElementById('height').value);
            
            if (weight > 0 && heightCm > 0) {
                const heightM = heightCm / 100;
                const bmi = (weight / (heightM * heightM)).toFixed(1);
                document.getElementById('bmi').value = bmi;
            } else {
                document.getElementById('bmi').value = '';
            }
        }

        // Toggle Protector Solar
        function toggleSunscreenFields() {
            const value = document.getElementById('sunscreenSelect').value;
            const fields = ['sunscreenBrand', 'sunscreenFps', 'sunscreenFreq'];
            fields.forEach(id => {
                const el = document.getElementById(id);
                if (value === 'Sí') {
                    el.classList.remove('hidden');
                } else {
                    el.classList.add('hidden');
                }
            });
        }

        // Agregar fila a Medicamentos
        function addMedicineRow() {
            const table = document.getElementById('medicineTable').getElementsByTagName('tbody')[0];
            const newRow = table.insertRow();
            newRow.innerHTML = `
                <td class="p-2"><input type="text" class="w-full border border-gray-300 rounded p-1.5 text-xs"></td>
                <td class="p-2"><input type="text" class="w-full border border-gray-300 rounded p-1.5 text-xs"></td>
                <td class="p-2"><input type="text" class="w-full border border-gray-300 rounded p-1.5 text-xs"></td>
                <td class="p-2"><input type="text" class="w-full border border-gray-300 rounded p-1.5 text-xs"></td>
                <td class="p-2 text-center"><button type="button" onclick="removeRow(this)" class="text-red-600 hover:text-red-800"><i data-lucide="trash-2" class="w-4 h-4"></i></button></td>
            `;
            lucide.createIcons();
        }

        // Eliminar fila de Medicamentos
        function removeRow(button) {
            const row = button.closest('tr');
            row.remove();
        }

        // ============================================================
        // SCRIPT - PROCEDIMIENTOS
        // ============================================================
      
        /* Inicializar iconos */
        lucide.createIcons();

        /* ========================================================= */
        /* CUPS - DEMO DE BÚSQUEDA */
        /* ========================================================= */
        const cupsData = [
            {
                codigo: "890201",
                descripcion: "Consulta de primera vez por medicina especializada"
            },
            {
                codigo: "890301",
                descripcion: "Consulta de control o seguimiento por medicina especializada"
            },
            {
                codigo: "861101",
                descripcion: "Biopsia de piel, tejido celular subcutáneo y/o mucosa"
            },
            {
                codigo: "861102",
                descripcion: "Biopsia de piel y tejido celular subcutáneo"
            },
            {
                codigo: "862101",
                descripcion: "Resección de lesión superficial de piel"
            },
            {
                codigo: "862102",
                descripcion: "Resección de lesión de piel por procedimiento quirúrgico"
            },
            {
                codigo: "869101",
                descripcion: "Procedimiento dermatológico"
            }
        ];

        const cupsSearch = document.getElementById("cupsSearch");
        const cupsResults = document.getElementById("cupsResults");

        const selectedCups = document.getElementById("selectedCups");
        const selectedCupsCode = document.getElementById("selectedCupsCode");
        const selectedCupsDescription = document.getElementById("selectedCupsDescription");

        cupsSearch.addEventListener("input", function () {
            const search = this.value
                .toLowerCase()
                .trim();
            if (!search) {
                cupsResults.classList.add("hidden");
                return;
            }

            const results = cupsData.filter(item =>
                item.codigo.toLowerCase().includes(search) ||
                item.descripcion.toLowerCase().includes(search)
            );
            cupsResults.innerHTML = "";

            if (results.length === 0) {
                cupsResults.innerHTML = `
                    <div class="px-4 py-4 text-sm text-gray-500">
                        No se encontraron procedimientos.
                    </div>
                `;
            } else {

                results.forEach(item => {
                    const button = document.createElement("button");
                    button.type = "button";
                    button.className =
                        "w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-0 transition";

                    button.innerHTML = `
                        <div class="flex items-start gap-3">

                            <div class="mt-0.5">
                                <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100">
                                    <i data-lucide="stethoscope" class="w-4 h-4 text-gray-700"></i>
                                </span>
                            </div>

                            <div>
                                <div class="text-sm font-bold text-black">
                                    ${item.codigo}
                                </div>

                                <div class="text-xs text-gray-500 mt-0.5">
                                    ${item.descripcion}
                                </div>
                            </div>

                        </div>
                    `;
                    button.addEventListener("click", function () {
                        selectCups(item);
                    });
                    cupsResults.appendChild(button);
                });
            }
            cupsResults.classList.remove("hidden");
            lucide.createIcons();
        });

        function selectCups(item) {
            cupsSearch.value = "";
            cupsResults.classList.add("hidden");
            selectedCupsCode.textContent = item.codigo;
            selectedCupsDescription.textContent = item.descripcion;
            selectedCups.classList.remove("hidden");
            lucide.createIcons();
        }

        function clearCups() {
            selectedCups.classList.add("hidden");
            selectedCupsCode.textContent = "";
            selectedCupsDescription.textContent = "";
            cupsSearch.value = "";
            cupsSearch.focus();
        }

        /* Cerrar resultados al hacer clic fuera */

        document.addEventListener("click", function (event) {
            if (
                !cupsSearch.contains(event.target) &&
                !cupsResults.contains(event.target)
            ) {
                cupsResults.classList.add("hidden");
            }
        });

        /* ========================================================= */
        /* FORMULARIO */
        /* ========================================================= */
        document.getElementById("procedureForm").addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Procedimiento listo para guardar.");
        });

        /* =========================================================
       DATOS DE EJEMPLO
       Posteriormente estos datos pueden venir de Google Sheets
       ========================================================= */
    const recursos = {
        equipos: [
            { id: "EQ001", nombre: "Electrobisturí" },
            { id: "EQ002", nombre: "Lámpara de procedimiento" },
            { id: "EQ003", nombre: "Monitor de signos vitales" },
            { id: "EQ004", nombre: "Dermatoscopio" },
            { id: "EQ005", nombre: "Balanza digital" }
        ],
        instrumental: [
            { id: "INS001", nombre: "Pinza Adson con dientes" },
            { id: "INS002", nombre: "Pinza Adson sin dientes" },
            { id: "INS003", nombre: "Tijera Mayo" },
            { id: "INS004", nombre: "Tijera Metzenbaum" },
            { id: "INS005", nombre: "Mango de bisturí No. 3" }
        ],
        dispositivos: [
            { id: "DM001", nombre: "Jeringa 10 mL" },
            { id: "DM002", nombre: "Aguja hipodérmica 25 G" },
            { id: "DM003", nombre: "Guantes de procedimiento" },
            { id: "DM004", nombre: "Gasas estériles" },
            { id: "DM005", nombre: "Apósito estéril" }
        ],
        medicamentos: [
            { id: "MED001", nombre: "Lidocaína 2%" },
            { id: "MED002", nombre: "Lidocaína con epinefrina" },
            { id: "MED003", nombre: "Ácido hialurónico" },
            { id: "MED004", nombre: "Toxina botulínica" },
            { id: "MED005", nombre: "Clorhexidina" }
        ]

    };

    /* =========================================================
       ELEMENTOS SELECCIONADOS
       ========================================================= */
    const seleccionados = {
        equipos: [],
        instrumental: [],
        dispositivos: [],
        medicamentos: []
    };

    /* =========================================================
       CONFIGURACIÓN DE CADA BUSCADOR
       ========================================================= */
    const buscadores = [

        {
            tipo: "equipos",
            input: "searchEquipos",
            resultados: "resultadosEquipos",
            contenedor: "equiposSeleccionados",
            vacio: "equiposVacio"
        },
        {
            tipo: "instrumental",
            input: "searchInstrumental",
            resultados: "resultadosInstrumental",
            contenedor: "instrumentalSeleccionado",
            vacio: "instrumentalVacio"
        },
        {
            tipo: "dispositivos",
            input: "searchDispositivos",
            resultados: "resultadosDispositivos",
            contenedor: "dispositivosSeleccionados",
            vacio: "dispositivosVacio"
        },
        {
            tipo: "medicamentos",
            input: "searchMedicamentos",
            resultados: "resultadosMedicamentos",
            contenedor: "medicamentosSeleccionados",
            vacio: "medicamentosVacio"
        }
    ];

    /* =========================================================
       INICIALIZAR BUSCADORES
       ========================================================= */
    buscadores.forEach(config => {
        const input = document.getElementById(config.input);
        const resultados = document.getElementById(config.resultados);

        input.addEventListener("input", function () {

            const texto = this.value
                .toLowerCase()
                .trim();

            resultados.innerHTML = "";

            if (!texto) {
                resultados.classList.add("hidden");
                return;
            }

            const coincidencias = recursos[config.tipo].filter(item =>
                item.id.toLowerCase().includes(texto) ||
                item.nombre.toLowerCase().includes(texto)
            );

            if (coincidencias.length === 0) {
                resultados.innerHTML = `
                    <div class="px-4 py-4 text-xs text-gray-500">
                        No se encontraron resultados.
                    </div>
                `;
            } else {

                coincidencias.forEach(item => {

                    const seleccionado = seleccionados[config.tipo]
                        .some(elemento => elemento.id === item.id);
                    const button = document.createElement("button");

                    button.type = "button";

                    button.className =
                        "w-full text-left px-3 py-2.5 hover:bg-gray-50 border-b border-gray-100 last:border-0 transition";

                    button.innerHTML = `
                        <div class="flex items-center justify-between gap-3">
                            <div>
                                <p class="text-xs font-bold text-black">
                                    ${item.nombre}
                                </p>

                                <p class="text-[10px] text-gray-400 mt-0.5">
                                    Código: ${item.id}
                                </p>
                            </div>
                            ${
                                seleccionado
                                ? `
                                    <span class="text-[10px] font-semibold text-emerald-600">
                                        Seleccionado
                                    </span>
                                  `
                                : `
                                    <i data-lucide="plus-circle"
                                       class="w-4 h-4 text-gray-400">
                                    </i>
                                  `
                            }
                        </div>
                    `;

                    button.addEventListener("click", () => {
                        if (!seleccionado) {
                            agregarRecurso(
                                config,
                                item
                            );
                        }
                    });
                    resultados.appendChild(button);
                });
            }
            resultados.classList.remove("hidden");
            lucide.createIcons();
        });
    });


    /* =========================================================
       AGREGAR RECURSO
       ========================================================= */
    function agregarRecurso(config, item) {
        seleccionados[config.tipo].push(item);
        document.getElementById(config.input).value = "";
        document
            .getElementById(config.resultados)
            .classList.add("hidden");
        renderSeleccionados(config);
    }

    /* =========================================================
       MOSTRAR SELECCIONADOS
       ========================================================= */
    function renderSeleccionados(config) {
        const contenedor =
            document.getElementById(config.contenedor);

        const vacio =
            document.getElementById(config.vacio);

        contenedor
            .querySelectorAll(".recurso-item")
            .forEach(elemento => elemento.remove());
        if (seleccionados[config.tipo].length === 0) {
            vacio.classList.remove("hidden");
            return;
        }

        vacio.classList.add("hidden");

        seleccionados[config.tipo].forEach(item => {
            const elemento = document.createElement("div");
            elemento.className =
                "recurso-item flex items-center justify-between gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2";
            elemento.innerHTML = `
                <div class="min-w-0">
                    <p class="text-xs font-semibold text-gray-800 truncate">
                        ${item.nombre}
                    </p>
                    <p class="text-[9px] text-gray-400">
                        ${item.id}
                    </p>
                </div>
                <button
                    type="button"
                    class="shrink-0 text-gray-400 hover:text-red-600 transition"
                    onclick="eliminarRecurso('${config.tipo}', '${item.id}')">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
            `;
            contenedor.appendChild(elemento);
        });
        lucide.createIcons();
    }

    /* =========================================================
       ELIMINAR RECURSO
       ========================================================= */
    function eliminarRecurso(tipo, id) {
        seleccionados[tipo] =
            seleccionados[tipo].filter(item => item.id !== id);
        const config =
            buscadores.find(item => item.tipo === tipo);
        renderSeleccionados(config);
    }

    /* =========================================================
       CERRAR RESULTADOS AL HACER CLIC AFUERA
       ========================================================= */
    document.addEventListener("click", function (event) {
        buscadores.forEach(config => {
            const input =
                document.getElementById(config.input);
            const resultados =
                document.getElementById(config.resultados);
            if (
                !input.contains(event.target) &&
                !resultados.contains(event.target)
            ) {
                resultados.classList.add("hidden");

            }
        });
    });

    

        
