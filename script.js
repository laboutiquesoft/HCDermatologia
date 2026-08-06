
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

        
