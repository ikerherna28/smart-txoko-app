document.addEventListener('DOMContentLoaded', () => {
    // 1. Validar Usuario Admin
    const userJson = localStorage.getItem('txoko_user');
    if (!userJson) {
        window.location.href = 'login.html';
        return;
    }
    const user = JSON.parse(userJson);
    if (user.rol !== 'admin') {
        alert('Acceso Denegado. Redirigiendo al TPV...');
        window.location.href = 'tpv.html';
        return;
    }
    document.getElementById('admin-name').textContent = user.nombre;

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebarNav = document.getElementById('sidebar-nav');
    const sidebarFooter = document.getElementById('sidebar-footer');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            sidebarNav.classList.toggle('hidden');
            sidebarFooter.classList.toggle('hidden');
        });
    }

    // Navegación (Default a Productos)
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.view-section');
    const titleEl = document.getElementById('current-view-title');

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            navButtons.forEach(b => {
                b.classList.remove('bg-txoko-primary', 'text-white', 'shadow-lg');
                b.classList.add('text-slate-400');
            });
            btn.classList.add('bg-txoko-primary', 'text-white', 'shadow-lg');
            btn.classList.remove('text-slate-400');

            const target = btn.getAttribute('data-target');
            sections.forEach(sec => sec.classList.add('hidden'));
            document.getElementById(target).classList.remove('hidden');
            
            titleEl.textContent = btn.getAttribute('data-title');

            if (target === 'view-products') loadProducts();
            if (target === 'view-users') loadUsers();
            if (target === 'view-history') loadHistory();
            if (target === 'view-stats') loadStats();
            
            // Auto close mobile menu after clicking a section
            if (window.innerWidth < 768) {
                sidebarNav.classList.add('hidden');
                sidebarFooter.classList.add('hidden');
            }
        });
    });

    // --- LOGICA DE USUARIOS Y DEUDAS ---
    let allUsers = [];
    function loadUsers() {
        fetch('/api/admin/socios')
            .then(res => res.json())
            .then(users => {
                allUsers = users;
                renderUsers(users);
            });
    }

    function renderUsers(users) {
        const list = document.getElementById('admin-users-list');
        list.innerHTML = '';
        users.forEach(u => {
            const saldoCls = u.saldo_actual < 0 ? 'text-red-500' : 'text-green-600';
            const div = document.createElement('div');
            div.className = "bg-white border border-slate-100 rounded-2xl p-4 md:p-6 flex flex-col md:grid md:grid-cols-5 gap-4 md:gap-6 hover:shadow-md transition-shadow items-start md:items-center";
            div.innerHTML = `
                <div class="text-xl md:text-2xl text-slate-400">#${u.numero_socio}</div>
                <div class="col-span-1 md:col-span-2 text-xl md:text-2xl text-slate-800">${u.nombre}</div>
                <div class="text-left md:text-right text-2xl md:text-3xl ${saldoCls}">${parseFloat(u.saldo_actual).toFixed(2)}€</div>
                <div class="text-left md:text-right flex gap-2 justify-start md:justify-end w-full md:w-auto mt-2 md:mt-0">
                    <button class="btn-recharge bg-green-50 text-green-600 px-4 py-2 rounded-xl hover:bg-green-100 transition-colors flex-1 md:flex-none" data-id="${u.id}" title="Recargar">💰</button>
                    <button class="btn-edit-user bg-blue-50 text-blue-600 px-4 py-2 rounded-xl hover:bg-blue-100 transition-colors flex-1 md:flex-none" data-id="${u.id}" title="Editar">✏️</button>
                    <button class="btn-delete-user bg-red-50 text-red-600 px-4 py-2 rounded-xl hover:bg-red-100 transition-colors flex-1 md:flex-none" data-id="${u.id}" title="Borrar">🗑️</button>
                </div>
            `;
            list.appendChild(div);
            div.querySelector('.btn-recharge').addEventListener('click', () => openUserModal('recharge', u));
            div.querySelector('.btn-edit-user').addEventListener('click', () => openUserModal('edit', u));
            div.querySelector('.btn-delete-user').addEventListener('click', () => deleteUser(u.id));
        });
    }

    function deleteUser(id) {
        if (confirm('¿Seguro que quieres borrar este socio? ¡Esta acción no se puede deshacer!')) {
            fetch(`/api/admin/socios/${id}`, { method: 'DELETE' })
            .then(res => res.json())
            .then(data => {
                if (data.success) loadUsers();
            });
        }
    }

    document.getElementById('search-user').addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allUsers.filter(u => u.nombre.toLowerCase().includes(term) || u.numero_socio.toString().includes(term));
        renderUsers(filtered);
    });

    // --- LOGICA DE PRODUCTOS (CRUD) ---
    const modal = document.getElementById('product-modal');
    const modalContent = document.getElementById('product-modal-content');
    let allProducts = [];
    
    function loadProducts() {
        fetch('/api/products')
            .then(res => res.json())
            .then(products => {
                allProducts = products;
                renderProducts(products);
            });
    }

    function renderProducts(products) {
        const list = document.getElementById('admin-products-list');
        list.innerHTML = '';
        products.forEach(p => {
            const div = document.createElement('div');
            div.className = "flex flex-col md:grid md:grid-cols-6 gap-4 md:gap-6 px-4 md:px-6 py-4 border-b border-slate-100 items-start md:items-center text-lg md:text-xl text-slate-700 hover:bg-slate-50 transition-colors";
            div.innerHTML = `
                <div class="col-span-1 md:col-span-2 text-slate-900 text-xl md:text-2xl flex items-center gap-4 md:gap-6 w-full">
                    <img src="${p.imagen_url || 'assets/img/SmartTxoko_logo-SF.png'}" onerror="this.onerror=null; this.src='assets/img/SmartTxoko_logo-SF.png'; this.classList.remove('object-cover'); this.classList.add('object-contain', 'p-2', 'opacity-50');" class="w-12 h-12 md:w-16 md:h-16 rounded-xl object-cover shadow-sm border border-slate-200">
                    ${p.nombre}
                </div>
                <div><span class="bg-slate-200 px-3 md:px-4 py-1 md:py-2 rounded-xl text-xs md:text-sm uppercase tracking-widest">${p.categoria}</span></div>
                <div class="text-txoko-primary text-xl md:text-2xl font-black">${parseFloat(p.precio).toFixed(2)}€</div>
                <div class="${p.stock < p.stock_minimo ? 'text-red-500 font-black' : 'text-green-500 font-bold'} text-xl md:text-2xl">Stock: ${p.stock}</div>
                <div class="text-left md:text-right flex gap-2 md:gap-3 justify-start md:justify-end w-full md:w-auto mt-2 md:mt-0">
                    <button class="btn-edit flex-1 md:flex-none bg-blue-50 text-blue-600 px-4 py-2 md:py-3 rounded-xl hover:bg-blue-100 transition-colors text-sm md:text-base font-bold tracking-widest" data-id="${p.id}">EDITAR</button>
                    <button class="btn-delete flex-1 md:flex-none bg-red-50 text-red-600 px-4 py-2 md:py-3 rounded-xl hover:bg-red-100 transition-colors text-sm md:text-base font-bold tracking-widest" data-id="${p.id}">BORRAR</button>
                </div>
            `;
            list.appendChild(div);

            div.querySelector('.btn-edit').addEventListener('click', () => openModalProduct(p));
            div.querySelector('.btn-delete').addEventListener('click', () => deleteProduct(p.id));
        });
    }

    // Buscador y filtro de productos
    function filterProducts() {
        const term = document.getElementById('search-product').value.toLowerCase();
        const category = document.getElementById('filter-category').value;
        const filtered = allProducts.filter(p => {
            const matchSearch = p.nombre.toLowerCase().includes(term) || p.categoria.toLowerCase().includes(term);
            const matchCategory = category === 'Todas' || p.categoria === category;
            return matchSearch && matchCategory;
        });
        renderProducts(filtered);
    }
    document.getElementById('search-product').addEventListener('input', filterProducts);
    document.getElementById('filter-category').addEventListener('change', filterProducts);

    // Subida de imagen a Base64
    document.getElementById('prod-imagen-file').addEventListener('change', function() {
        const file = this.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('prod-imagen').value = e.target.result;
        };
        reader.readAsDataURL(file);
    });

    document.getElementById('btn-add-product').addEventListener('click', () => openModalProduct());
    
    function openModalProduct(product = null) {
        if (product) {
            document.getElementById('product-modal-title').textContent = 'EDITAR BEBIDA';
            document.getElementById('prod-id').value = product.id;
            document.getElementById('prod-nombre').value = product.nombre;
            document.getElementById('prod-imagen').value = product.imagen_url || '';
            document.getElementById('prod-precio').value = product.precio;
            document.getElementById('prod-stock').value = product.stock;
            document.getElementById('prod-categoria').value = product.categoria;
        } else {
            document.getElementById('product-modal-title').textContent = 'NUEVA BEBIDA';
            document.getElementById('prod-id').value = '';
            document.getElementById('prod-nombre').value = '';
            document.getElementById('prod-imagen').value = '';
            document.getElementById('prod-precio').value = '';
            document.getElementById('prod-stock').value = '';
        }
        
        modal.classList.remove('hidden');
        setTimeout(() => modalContent.classList.remove('scale-95'), 10);
    }

    document.getElementById('btn-cancel-product').addEventListener('click', () => {
        modalContent.classList.add('scale-95');
        setTimeout(() => modal.classList.add('hidden'), 200);
    });

    document.getElementById('btn-save-product').addEventListener('click', () => {
        const u = JSON.parse(localStorage.getItem('txoko_user'));
        if (u && u.is_demo) {
            alert(currentLang === 'es' ? "Modo Demo: No puedes modificar el inventario real." : "Demo Modua: Ezin duzu inbentario erreala aldatu.");
            return;
        }

        const id = document.getElementById('prod-id').value;
        const data = {
            nombre: document.getElementById('prod-nombre').value,
            imagen_url: document.getElementById('prod-imagen').value,
            precio: parseFloat(document.getElementById('prod-precio').value),
            stock: parseInt(document.getElementById('prod-stock').value),
            categoria: document.getElementById('prod-categoria').value
        };

        const method = id ? 'PUT' : 'POST';
        const url = id ? `/api/admin/products/${id}` : `/api/admin/products`;

        fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        .then(res => res.json())
        .then(resData => {
            if (resData.success) {
                modalContent.classList.add('scale-95');
                setTimeout(() => modal.classList.add('hidden'), 200);
                loadProducts();
            }
        });
    });

    function deleteProduct(id) {
        if (confirm('¿Seguro que quieres borrar este producto?')) {
            fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
            .then(res => res.json())
            .then(data => {
                if (data.success) loadProducts();
            });
        }
    }

    // --- LOGICA MODAL SOCIOS ---
    const userModal = document.getElementById('user-modal');
    const userModalContent = document.getElementById('user-modal-content');
    const userCreateFields = document.getElementById('user-create-fields');
    const userRechargeFields = document.getElementById('user-recharge-fields');
    let userModalMode = 'create';

    document.getElementById('btn-add-user').addEventListener('click', () => openUserModal('create'));

    function openUserModal(mode, user = null) {
        userModalMode = mode;
        if (mode === 'create') {
            document.getElementById('user-modal-title').textContent = 'AÑADIR NUEVO SOCIO';
            userCreateFields.classList.remove('hidden');
            userRechargeFields.classList.add('hidden');
            document.getElementById('user-id').value = '';
            document.getElementById('user-nombre').value = '';
            document.getElementById('user-num').value = '';
            document.getElementById('user-pin').value = '';
        } else if (mode === 'edit') {
            document.getElementById('user-modal-title').textContent = 'EDITAR SOCIO';
            userCreateFields.classList.remove('hidden');
            userRechargeFields.classList.add('hidden');
            document.getElementById('user-id').value = user.id;
            document.getElementById('user-nombre').value = user.nombre;
            document.getElementById('user-num').value = user.numero_socio;
            document.getElementById('user-pin').value = ''; // No mostrar pin existente
        } else {
            document.getElementById('user-modal-title').textContent = 'RECARGAR SALDO';
            userCreateFields.classList.add('hidden');
            userRechargeFields.classList.remove('hidden');
            document.getElementById('user-id').value = user.id;
            document.getElementById('recharge-user-name').textContent = user.nombre;
            document.getElementById('user-recharge-amount').value = '';
        }
        userModal.classList.remove('hidden');
        setTimeout(() => userModalContent.classList.remove('scale-95'), 10);
    }

    document.getElementById('btn-cancel-user').addEventListener('click', () => {
        userModalContent.classList.add('scale-95');
        setTimeout(() => userModal.classList.add('hidden'), 200);
    });

    document.getElementById('btn-save-user').addEventListener('click', () => {
        const u = JSON.parse(localStorage.getItem('txoko_user'));
        if (u && u.is_demo) {
            alert(currentLang === 'es' ? "Modo Demo: No puedes modificar los socios reales." : "Demo Modua: Ezin dituzu bazkide errealak aldatu.");
            return;
        }

        if (userModalMode === 'create' || userModalMode === 'edit') {
            const id = document.getElementById('user-id').value;
            const data = {
                nombre: document.getElementById('user-nombre').value,
                numero_socio: document.getElementById('user-num').value,
                pin: document.getElementById('user-pin').value
            };
            
            const method = id ? 'PUT' : 'POST';
            const url = id ? `/api/admin/socios/${id}` : '/api/admin/socios';

            fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            }).then(res => res.json()).then(data => {
                if (data.success) {
                    userModalContent.classList.add('scale-95');
                    setTimeout(() => userModal.classList.add('hidden'), 200);
                    loadUsers();
                } else {
                    alert('Error al procesar el socio.');
                }
            });
        } else {
            const id = document.getElementById('user-id').value;
            const cantidad = parseFloat(document.getElementById('user-recharge-amount').value);
            if(isNaN(cantidad) || cantidad <= 0) return alert('Importe inválido');
            fetch(`/api/admin/socios/${id}/recargar`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cantidad })
            }).then(res => res.json()).then(data => {
                if (data.success) {
                    userModalContent.classList.add('scale-95');
                    setTimeout(() => userModal.classList.add('hidden'), 200);
                    loadUsers();
                }
            });
        }
    });

    // --- LOGICA DE HISTORIAL GLOBAL ---
    let allHistory = [];
    function loadHistory() {
        fetch('/api/orders/all')
            .then(res => res.json())
            .then(orders => {
                allHistory = orders;
                renderHistory(orders);
            });
    }

    function renderHistory(orders) {
        const list = document.getElementById('admin-history-list');
        list.innerHTML = '';
        if(orders.length === 0) {
            list.innerHTML = '<div class="p-8 text-center text-slate-400 font-bold">No hay movimientos registrados.</div>';
            return;
        }

        orders.forEach(o => {
            const d = new Date(o.fecha);
            const dateStr = d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            const pMetodo = o.metodo_pago === 'saldo' ? '<span class="text-blue-600 bg-blue-50 px-2 py-1 rounded text-xs uppercase tracking-wider font-bold">Saldo</span>' : '<span class="text-green-600 bg-green-50 px-2 py-1 rounded text-xs uppercase tracking-wider font-bold">Efectivo</span>';

            const itemsHtml = o.items.map(i => `<div>• ${i.cantidad}x ${i.nombre}</div>`).join('');

            const div = document.createElement('div');
            div.className = "flex flex-col md:grid md:grid-cols-6 gap-2 md:gap-6 p-4 border border-slate-100 rounded-2xl bg-white hover:shadow-md transition-shadow items-start md:items-center";
            div.innerHTML = `
                <div class="text-slate-500 text-xs md:text-sm font-semibold">${dateStr}</div>
                <div class="col-span-1 md:col-span-2 flex flex-col">
                    <span class="text-base md:text-lg font-bold text-slate-800">${o.socio_nombre}</span>
                    <span class="text-xs md:text-sm text-slate-400">Socio #${o.numero_socio}</span>
                </div>
                <div class="col-span-1 md:col-span-2 text-xs md:text-sm font-medium text-slate-600 space-y-1">
                    ${itemsHtml}
                </div>
                <div class="text-left md:text-right flex md:flex-col items-start md:items-end justify-between w-full md:w-auto gap-1 md:pr-4 mt-2 md:mt-0 border-t md:border-0 border-slate-100 pt-2 md:pt-0">
                    <span class="text-xl md:text-2xl font-black text-slate-900">${o.total.toFixed(2)}€</span>
                    ${pMetodo}
                </div>
            `;
            list.appendChild(div);
        });
    }

    document.getElementById('search-history').addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allHistory.filter(o => 
            o.socio_nombre.toLowerCase().includes(term) || 
            o.numero_socio.toString().includes(term)
        );
        renderHistory(filtered);
    });

    document.getElementById('btn-export-all-history').addEventListener('click', () => {
        window.location.href = '/api/orders/all/pdf';
    });

    // --- LOGICA DE ESTADÍSTICAS Y RECOMENDACIONES ---
    function loadStats() {
        fetch('/api/admin/stats')
            .then(res => res.json())
            .then(stats => {
                document.getElementById('stat-ingresos').textContent = parseFloat(stats.ingresos || 0).toFixed(2) + '€';
                document.getElementById('stat-deudas').textContent = parseFloat(stats.deuda || 0).toFixed(2) + '€';
                document.getElementById('stat-pedidos').textContent = stats.pedidos || 0;
            });

        // Generar recomendaciones basadas en productos
        fetch('/api/products')
            .then(res => res.json())
            .then(products => {
                const recContainer = document.getElementById('stat-recommendations');
                recContainer.innerHTML = '';
                let hasAlerts = false;

                products.forEach(p => {
                    // Check stock bajo
                    if (p.stock <= 10) {
                        hasAlerts = true;
                        recContainer.innerHTML += `
                            <div class="bg-red-50 border border-red-100 rounded-xl p-4 flex gap-4 items-center">
                                <div class="w-12 h-12 bg-red-100 text-red-500 rounded-full flex items-center justify-center font-bold text-xl">!</div>
                                <div>
                                    <h4 class="font-bold text-red-700">Stock Crítico: ${p.nombre}</h4>
                                    <p class="text-red-500 text-sm">Solo quedan ${p.stock} unidades disponibles.</p>
                                </div>
                            </div>
                        `;
                    }
                });

                if (!hasAlerts) {
                    recContainer.innerHTML = `
                        <div class="bg-green-50 border border-green-100 rounded-xl p-4 flex gap-4 items-center">
                            <div class="w-12 h-12 bg-green-100 text-green-500 rounded-full flex items-center justify-center font-bold text-xl">✓</div>
                            <div>
                                <h4 class="font-bold text-green-700">Inventario Saludable</h4>
                                <p class="text-green-500 text-sm">No hay productos con stock crítico (menos de 10 uds).</p>
                            </div>
                        </div>
                    `;
                }

                recContainer.innerHTML += `
                    <div class="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-4 items-center mt-4">
                        <div class="w-12 h-12 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center font-bold text-xl">i</div>
                        <div>
                            <h4 class="font-bold text-blue-700">Oportunidad Comercial</h4>
                            <p class="text-blue-500 text-sm">Se recomienda lanzar promociones de productos estacionales para aumentar ingresos en un 15%.</p>
                        </div>
                    </div>
                `;
            });
    }

    // Init
    loadProducts();
});
