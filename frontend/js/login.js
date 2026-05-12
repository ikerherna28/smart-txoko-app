document.addEventListener('DOMContentLoaded', () => {
    // Si ya está logueado, ir directo
    if (localStorage.getItem('txoko_user')) {
        const u = JSON.parse(localStorage.getItem('txoko_user'));
        if (u.rol === 'admin') window.location.href = 'admin.html';
        else window.location.href = 'tpv.html';
    }

    const inputSocio = document.getElementById('input-socio');
    const inputPin = document.getElementById('input-pin');
    const form = document.getElementById('login-form');
    const keypadBtns = document.querySelectorAll('.keypad-btn');
    const btnClear = document.getElementById('btn-clear');
    const btnDelete = document.getElementById('btn-delete');
    
    const errorModal = document.getElementById('error-modal');
    const btnCloseError = document.getElementById('btn-close-error');

    let activeInput = inputSocio; // Por defecto empezamos con socio

    // Manejar inputs activos
    inputSocio.addEventListener('focus', () => activeInput = inputSocio);
    inputPin.addEventListener('focus', () => activeInput = inputPin);

    // Teclado virtual
    keypadBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-val');
            if (activeInput === inputPin && activeInput.value.length >= 4) return;
            activeInput.value += val;
        });
    });

    btnClear.addEventListener('click', () => {
        activeInput.value = '';
    });

    btnDelete.addEventListener('click', () => {
        activeInput.value = activeInput.value.slice(0, -1);
    });

    // Enviar formulario
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const socio = inputSocio.value.trim();
        const pin = inputPin.value.trim();

        if(!socio || !pin) return;

        // --- MODO DEMO ESTÁTICO (Sin Base de Datos) ---
        if (socio === '999' && pin === '1234') {
            const demoUser = {
                id: 999,
                numero_socio: 999,
                nombre: 'Usuario Demo',
                saldo_actual: 50.00,
                rol: 'user',
                is_demo: true // Bandera crucial para bloquear funciones
            };
            localStorage.setItem('txoko_user', JSON.stringify(demoUser));
            
            // Efecto visual de entrada
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.5s ease';
            setTimeout(() => { window.location.href = 'tpv.html'; }, 500);
            return;
        }

        // --- MODO ADMIN DEMO ---
        if (socio === '000' && pin === '0000') {
            const adminUser = {
                id: 1,
                numero_socio: 0,
                nombre: 'Admin Principal',
                saldo_actual: 0.00,
                rol: 'admin',
                is_demo: true
            };
            localStorage.setItem('txoko_user', JSON.stringify(adminUser));
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.5s ease';
            setTimeout(() => { window.location.href = 'admin.html'; }, 500);
            return;
        }

        // Llamada a la API real
        fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ numero_socio: socio, pin: pin })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                localStorage.setItem('txoko_user', JSON.stringify(data.user));
                // Redirigir según rol
                if (data.user.rol === 'admin') {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'tpv.html';
                }
            } else {
                showError();
            }
        })
        .catch(err => {
            console.error('Error:', err);
            // Si el backend no está (por ejemplo, alojado estáticamente) y meten algo incorrecto
            showError();
        });
    });

    function showError() {
        errorModal.classList.remove('hidden');
        setTimeout(() => {
            document.getElementById('error-modal-content').classList.remove('scale-95');
        }, 10);
    }

    btnCloseError.addEventListener('click', () => {
        document.getElementById('error-modal-content').classList.add('scale-95');
        setTimeout(() => {
            errorModal.classList.add('hidden');
        }, 200);
    });

    // Botón modo admin rápido (para facilitar)
    document.getElementById('btn-admin-mode').addEventListener('click', () => {
        activeInput = inputSocio;
        inputSocio.value = '000';
        inputPin.value = '';
        activeInput = inputPin;
        inputPin.focus();
    });
});
