document.addEventListener('DOMContentLoaded', () => {
    // 1. Validar que el usuario está logueado
    const userJson = localStorage.getItem('txoko_user');
    if (!userJson) {
        window.location.href = 'login.html';
        return;
    }
    const user = JSON.parse(userJson);
    
    // UI Elements
    document.getElementById('user-name').textContent = user.nombre;
    document.getElementById('user-balance').textContent = parseFloat(user.saldo_actual).toFixed(2);
    
    if (user.rol === 'admin') {
        const btnAdmin = document.getElementById('btn-admin-nav');
        if (btnAdmin) btnAdmin.classList.remove('hidden');
    }
    
    const productsGrid = document.getElementById('products-grid');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');
    const btnPay = document.getElementById('btn-pay');
    
    // State
    let products = [];
    let cart = {}; // product_id -> { producto, cantidad }

    // 2. Obtener productos de la API
    fetch('/api/products')
        .then(res => res.json())
        .then(data => {
            products = data;
            renderProducts();
        });

    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if(navigator.vibrate) navigator.vibrate(20);
            
            // Actualizar vista de botones
            categoryButtons.forEach(b => {
                b.classList.remove('bg-gray-900', 'text-white', 'shadow-md');
                b.classList.add('bg-gray-100', 'text-gray-600', 'border', 'border-gray-200/50');
            });
            btn.classList.add('bg-gray-900', 'text-white', 'shadow-md');
            btn.classList.remove('bg-gray-100', 'text-gray-600', 'border', 'border-gray-200/50');
            
            const cat = btn.getAttribute('data-category');
            renderProducts(cat);
        });
    });

    function renderProducts(category = 'Todos') {
        productsGrid.innerHTML = '';
        const filtered = category === 'Todos' ? products : products.filter(p => p.categoria === category);
        
        filtered.forEach(p => {
            const isOutOfStock = p.stock <= 0;
            const div = document.createElement('div');
            div.className = `bg-white rounded-[20px] shadow-sm border ${isOutOfStock ? 'border-red-200 cursor-not-allowed' : 'border-gray-200 hover:border-txoko-primary hover:shadow-md cursor-pointer active:scale-95 group'} transition-all flex flex-col overflow-hidden`;
            
            div.innerHTML = `
                <div class="h-40 bg-gray-100 relative overflow-hidden">
                    <img src="${p.imagen_url}" onerror="this.onerror=null; this.src='assets/img/SmartTxoko_logo-SF.png'; this.classList.remove('object-cover'); this.classList.add('object-contain', 'p-4', 'opacity-30');" class="w-full h-full object-cover ${isOutOfStock ? 'opacity-40 grayscale' : 'group-hover:scale-105 transition-transform duration-500'}" draggable="false" alt="${p.nombre}">
                    ${isOutOfStock ? `<div class="absolute inset-0 bg-red-900/30 flex items-center justify-center backdrop-blur-[2px]"><span class="bg-red-600 text-white font-black px-4 py-2 rounded-xl text-lg -rotate-12 uppercase tracking-widest shadow-2xl border border-white/30">AGOTADO</span></div>` : `<div class="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>`}
                    <div class="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md text-gray-900 font-black text-sm px-3 py-1.5 rounded-lg shadow-sm">
                        ${parseFloat(p.precio).toFixed(2)}€
                    </div>
                </div>
                <div class="p-4 flex-1 flex flex-col justify-center text-center">
                    <h3 class="text-sm font-bold ${isOutOfStock ? 'text-red-400' : 'text-gray-700 leading-snug group-hover:text-txoko-primary'} transition-colors">${p.nombre}</h3>
                    <p class="text-xs mt-1 ${isOutOfStock ? 'text-red-500 font-bold' : 'text-slate-400 font-medium'}">${isOutOfStock ? '0 disponibles' : p.stock + ' uds.'}</p>
                </div>
            `;
            
            // Añadir al carrito al tocar el producto entero (frictionless)
            div.addEventListener('click', () => {
                if(navigator.vibrate) navigator.vibrate(30);
                if (isOutOfStock) {
                    alert(`[ALERTA ADMIN] El producto "${p.nombre}" está agotado. Debes reponer el stock en Administración.`);
                    return;
                }
                addToCart(p);
            });
            
            productsGrid.appendChild(div);
        });
    }

    function addToCart(p) {
        const cartTotalContainer = document.getElementById('cart-total').parentElement;
        cartTotalContainer.classList.add('scale-110', 'text-orange-500');
        cartTotalContainer.style.transition = 'all 0.15s ease';
        setTimeout(() => cartTotalContainer.classList.remove('scale-110', 'text-orange-500'), 150);

        let currentInCart = cart[p.id] ? cart[p.id].cantidad : 0;
        if (currentInCart + 1 > p.stock) {
            alert(`Stock insuficiente: Solo quedan ${p.stock} unidades de ${p.nombre}.`);
            return;
        }

        if (cart[p.id]) {
            cart[p.id].cantidad += 1;
        } else {
            cart[p.id] = { ...p, cantidad: 1 };
        }
        renderCart();
    }

    function removeFromCart(id) {
        if(navigator.vibrate) navigator.vibrate(30);
        if (cart[id]) {
            cart[id].cantidad -= 1;
            if (cart[id].cantidad <= 0) {
                delete cart[id];
            }
        }
        renderCart();
    }

    function renderCart() {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        let count = 0;

        Object.values(cart).forEach(item => {
            const div = document.createElement('div');
            div.className = 'bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col gap-3 relative overflow-hidden group hover:border-gray-300 transition-colors';
            div.innerHTML = `
                <div class="flex justify-between items-start">
                    <h4 class="text-sm font-bold text-gray-800 pr-4 leading-tight">${item.nombre}</h4>
                    <p class="text-sm font-bold text-txoko-primary">${parseFloat(item.precio * item.cantidad).toFixed(2)}€</p>
                </div>
                <div class="flex items-center justify-between bg-gray-50/80 rounded-xl p-1.5 border border-gray-100">
                    <button class="btn-minus w-8 h-8 flex items-center justify-center bg-white text-gray-600 rounded-lg shadow-sm border border-gray-200 hover:bg-gray-100 active:scale-95 transition-all font-bold">-</button>
                    <span class="text-sm font-bold text-gray-800 w-8 text-center select-none">${item.cantidad}</span>
                    <button class="btn-plus w-8 h-8 flex items-center justify-center bg-txoko-primary text-white rounded-lg shadow-sm hover:bg-orange-600 active:scale-95 transition-all font-bold">+</button>
                </div>
            `;
            
            div.querySelector('.btn-minus').addEventListener('click', () => removeFromCart(item.id));
            div.querySelector('.btn-plus').addEventListener('click', (e) => {
                if(navigator.vibrate) navigator.vibrate(20);
                addToCart(item);
            });

            cartItemsContainer.appendChild(div);
            total += (item.precio * item.cantidad);
            count += item.cantidad;
        });

        if (count === 0) {
            cartItemsContainer.innerHTML = `
                <div class="h-full flex flex-col items-center justify-center text-gray-400">
                    <svg class="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                    <p class="text-sm font-semibold tracking-wide">Selecciona productos para añadirlos</p>
                </div>
            `;
            btnPay.classList.add('opacity-50', 'pointer-events-none');
        } else {
            btnPay.classList.remove('opacity-50', 'pointer-events-none');
        }

        cartTotalEl.textContent = total.toFixed(2);
    }

    // Modal de Pago
    const paymentModal = document.getElementById('payment-modal');
    const cashModal = document.getElementById('cash-modal');
    const successModal = document.getElementById('success-modal');
    let currentTotal = 0;

    btnPay.addEventListener('click', () => {
        if(navigator.vibrate) navigator.vibrate(50);
        
        const u = JSON.parse(localStorage.getItem('txoko_user'));
        if (u && u.is_demo) {
            alert(currentLang === 'es' ? "Funcionalidad Premium Bloqueada: La Demo no permite procesar pagos." : "Funtzio Premium Blokeatua: Demoak ez du ordainketarik onartzen.");
            return;
        }

        currentTotal = parseFloat(cartTotalEl.textContent);
        paymentModal.classList.remove('hidden');
    });

    document.getElementById('btn-cancel-pay').addEventListener('click', () => {
        paymentModal.classList.add('hidden');
    });

    // Vaciar Carrito
    const btnClearCart = document.getElementById('btn-clear-cart');
    btnClearCart.addEventListener('click', () => {
        if(navigator.vibrate) navigator.vibrate(50);
        if(Object.keys(cart).length === 0) return;
        
        // Efecto visual de borrado rápido
        const items = cartItemsContainer.querySelectorAll('div');
        items.forEach(el => el.classList.add('opacity-0', 'scale-95', 'transition-all'));
        
        setTimeout(() => {
            cart = {};
            renderCart();
        }, 150);
    });

    // Flujo Efectivo
    document.getElementById('pay-efectivo').addEventListener('click', () => {
        paymentModal.classList.add('hidden');
        document.getElementById('cash-total-display').textContent = currentTotal.toFixed(2) + '€';
        cashModal.classList.remove('hidden');
    });

    document.getElementById('btn-cancel-cash').addEventListener('click', () => {
        cashModal.classList.add('hidden');
        paymentModal.classList.remove('hidden'); // vuelve atrás
    });

    // Flujo Saldo
    document.getElementById('pay-saldo').addEventListener('click', () => {
        if (parseFloat(user.saldo_actual) < currentTotal) {
            // En vez de alert(), usamos un shake o cambiamos texto para UX
            const btn = document.getElementById('pay-saldo');
            btn.classList.add('bg-red-100', 'border-red-500', 'text-red-700');
            btn.querySelector('span').textContent = 'Saldo Insuficiente';
            setTimeout(() => {
                btn.classList.remove('bg-red-100', 'border-red-500', 'text-red-700');
                btn.querySelector('span').textContent = 'Con mi Saldo';
            }, 2000);
            return;
        }
        processOrder('saldo');
    });

    document.getElementById('confirm-cash').addEventListener('click', () => {
        processOrder('efectivo');
    });

    function processOrder(metodo) {
        const orderData = {
            usuario_id: user.id,
            total: currentTotal,
            metodo_pago: metodo,
            carrito: Object.values(cart)
        };

        fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                // Cerrar modales
                cashModal.classList.add('hidden');
                paymentModal.classList.add('hidden');
                
                // Actualizar saldo visualmente si pagó con saldo
                if (metodo === 'saldo') {
                    user.saldo_actual -= currentTotal;
                    localStorage.setItem('txoko_user', JSON.stringify(user));
                    document.getElementById('user-balance').textContent = parseFloat(user.saldo_actual).toFixed(2);
                }

                // Pantalla de Éxito gigante
                successModal.classList.remove('hidden');
                const successContent = document.getElementById('success-modal-content');
                if(successContent) {
                    setTimeout(() => successContent.classList.remove('scale-95'), 10);
                }
                
                setTimeout(() => {
                    if(successContent) successContent.classList.add('scale-95');
                    setTimeout(() => {
                        cart = {};
                        renderCart();
                        successModal.classList.add('hidden');
                    }, 200);
                }, 2500); // Se cierra solo en 2.5s
            }
        });
    }

    // Modal Ayuda
    const helpBtn = document.getElementById('btn-help');
    const helpOverlay = document.getElementById('help-overlay');
    helpBtn.addEventListener('click', () => {
        if(navigator.vibrate) navigator.vibrate(20);
        helpOverlay.classList.remove('hidden');
    });
    helpOverlay.addEventListener('click', () => {
        helpOverlay.classList.add('hidden');
    });

    // Modal Historial
    const historyModal = document.getElementById('history-modal');
    const historyModalContent = document.getElementById('history-modal-content');
    
    historyBtn.addEventListener('click', () => {
        if(navigator.vibrate) navigator.vibrate(20);
        loadHistory();
        historyModal.classList.remove('hidden');
        setTimeout(() => historyModalContent.classList.remove('scale-95'), 10);
    });
    document.getElementById('btn-close-history').addEventListener('click', () => {
        historyModalContent.classList.add('scale-95');
        setTimeout(() => historyModal.classList.add('hidden'), 200);
    });

    function loadHistory() {
        const historyList = document.getElementById('history-list');
        historyList.innerHTML = '<p class="text-center text-gray-500 text-2xl font-bold py-10">Cargando...</p>';
        
        fetch(`/api/orders/me?user_id=${user.id}`)
            .then(res => res.json())
            .then(orders => {
                if(orders.length === 0) {
                    historyList.innerHTML = '<p class="text-center text-gray-500 text-2xl font-bold py-10">Todavía no has comprado nada.</p>';
                    return;
                }
                historyList.innerHTML = '';
                orders.forEach(o => {
                    const d = new Date(o.fecha);
                    const dateStr = d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                    const div = document.createElement('div');
                    div.className = 'bg-white border border-gray-100 shadow-sm rounded-2xl p-5 flex flex-col gap-3';
                    
                    const pMetodo = o.metodo_pago === 'saldo' ? '<span class="text-blue-600 bg-blue-50 px-2 py-1 rounded text-xs uppercase tracking-wider font-bold">Saldo</span>' : '<span class="text-green-600 bg-green-50 px-2 py-1 rounded text-xs uppercase tracking-wider font-bold">Efectivo</span>';

                    div.innerHTML = `
                        <div class="flex justify-between items-center border-b border-gray-100 pb-3">
                            <span class="text-sm font-semibold text-gray-500">Ticket #${o.id || Math.floor(Math.random()*10000)} - ${dateStr}</span>
                            <span class="text-lg font-black text-gray-900">${o.total.toFixed(2)}€</span>
                        </div>
                        <div class="flex justify-between items-end">
                            <div class="text-sm font-semibold text-gray-700 flex flex-col gap-1">
                                ${o.items.map(i => `<span>• ${i.cantidad}x ${i.nombre}</span>`).join('')}
                            </div>
                            <div class="text-sm flex gap-3 items-center">
                                ${pMetodo}
                                <button onclick='downloadInvoice(${JSON.stringify(o)}, "${user.nombre}")' class="text-txoko-primary hover:text-orange-600 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1 transition-colors border border-orange-200">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                                    Factura PDF
                                </button>
                            </div>
                        </div>
                    `;
                    historyList.appendChild(div);
                });
            });
    }

    // Logout
    const logoutHandler = () => {
        localStorage.removeItem('txoko_user');
        window.location.href = 'login.html';
    };
    document.getElementById('btn-logout').addEventListener('click', logoutHandler);
    const btnLogoutMobile = document.getElementById('btn-logout-mobile');
    if (btnLogoutMobile) btnLogoutMobile.addEventListener('click', logoutHandler);
});

window.downloadInvoice = function(order, userName) {
    const d = new Date(order.fecha);
    const dateStr = d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    // Create hidden div for PDF
    const div = document.createElement('div');
    div.style.padding = '50px';
    div.style.backgroundColor = 'white';
    div.style.color = '#1f2937'; // text-gray-800
    div.style.fontFamily = 'Inter, sans-serif';
    div.style.width = '700px';
    
    let itemsHtml = order.items.map(i => {
        return `<div style="display:flex; justify-content:space-between; margin-bottom:12px; padding-bottom:12px; border-bottom:1px solid #f3f4f6;">
            <span style="font-weight:600; font-size:15px;">${i.cantidad}x ${i.nombre}</span>
            <span style="font-weight:600; font-size:15px; color:#4b5563;">${(i.precio * i.cantidad).toFixed(2)}€</span>
        </div>`;
    }).join('');

    // Convert image to base64 or use absolute URL if needed, but since we're in browser, relative paths usually work for html2canvas if they're on same origin. Let's use an img tag.
    div.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:3px solid #ea580c; padding-bottom:30px; margin-bottom:30px;">
            <div>
                <img src="assets/img/SmartTxoko_logo-SF.png" style="height:60px; margin-bottom:10px;" alt="Logo" crossorigin="anonymous">
                <p style="font-size:14px; color:#6b7280; margin:0; font-weight:500;">Gestión Avanzada de Sociedades Gastronómicas</p>
            </div>
            <div style="text-align:right;">
                <h2 style="font-size:26px; font-weight:900; margin:0; color:#111827; letter-spacing:1px;">FACTURA / TICKET</h2>
                <p style="font-size:16px; color:#ea580c; margin-top:6px; font-weight:bold;">Nº: #${order.id || Math.floor(Math.random()*10000)}</p>
                <p style="font-size:14px; color:#6b7280; margin-top:2px; font-weight:500;">Fecha: ${dateStr}</p>
            </div>
        </div>
        
        <div style="margin-bottom:40px; background-color:#f8fafc; padding:20px; border-radius:12px; border:1px solid #e2e8f0;">
            <table style="width:100%; font-size:15px;">
                <tr>
                    <td style="color:#64748b; font-weight:600; text-transform:uppercase; font-size:12px; padding-bottom:4px;">Socio</td>
                    <td style="color:#64748b; font-weight:600; text-transform:uppercase; font-size:12px; text-align:right; padding-bottom:4px;">Método de Pago</td>
                </tr>
                <tr>
                    <td style="color:#0f172a; font-weight:800; font-size:18px;">${userName}</td>
                    <td style="color:#0f172a; font-weight:800; font-size:18px; text-align:right; text-transform:uppercase;">${order.metodo_pago}</td>
                </tr>
            </table>
        </div>

        <div style="margin-bottom:40px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:15px; font-weight:800; color:#94a3b8; text-transform:uppercase; font-size:13px; border-bottom:2px solid #e2e8f0; padding-bottom:10px;">
                <span>CANT. Y CONCEPTO</span>
                <span>IMPORTE</span>
            </div>
            ${itemsHtml}
        </div>

        <div style="display:flex; justify-content:flex-end; margin-top:30px;">
            <div style="background-color:#fff7ed; padding:20px 40px; border-radius:16px; border:2px solid #fdba74; text-align:right; box-shadow:0 10px 15px -3px rgba(234, 88, 12, 0.1);">
                <span style="font-size:16px; color:#c2410c; font-weight:800; text-transform:uppercase; margin-right:20px; vertical-align:middle;">Total Pagado</span>
                <span style="font-size:36px; font-weight:900; color:#9a3412; vertical-align:middle;">${order.total.toFixed(2)}€</span>
            </div>
        </div>

        <div style="margin-top:60px; text-align:center; color:#94a3b8; font-size:13px; border-top:2px dashed #cbd5e1; padding-top:30px;">
            <p style="margin:0; font-weight:600;">¡Gracias por tu visita!</p>
            <p style="margin:6px 0 0;">Documento generado automáticamente por el sistema <strong>Smart Txoko</strong>.</p>
        </div>
    `;

    document.body.appendChild(div);
    
    // Pequena espera para que la imagen cargue si no esta en cache
    setTimeout(() => {
        html2pdf().from(div).set({
            margin: [10, 10, 10, 10],
            filename: `factura_txoko_${order.id || 'ticket'}.pdf`,
            image: { type: 'jpeg', quality: 1 },
            html2canvas: { scale: 2, useCORS: true, logging: false },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        }).save().then(() => {
            document.body.removeChild(div);
        });
    }, 500);
};

