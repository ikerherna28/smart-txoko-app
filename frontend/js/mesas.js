document.addEventListener('DOMContentLoaded', () => {
    const userJson = localStorage.getItem('txoko_user');
    if (!userJson) {
        window.location.href = 'login.html';
        return;
    }
    const user = JSON.parse(userJson);

    const roomMap = document.getElementById('room-map');
    const peopleCountDisplay = document.getElementById('people-count');
    let peopleCount = 2;
    let mesas = [];
    let currentSelectedMesa = null;
    let selectedDate = new Date();

    const calMonthYear = document.getElementById('cal-month-year');
    const calGrid = document.getElementById('cal-grid');
    const mapDateSubtitle = document.getElementById('map-date-subtitle');
    let calCurrentMonth = new Date();

    const modal = document.getElementById('table-modal');
    const modalContent = document.getElementById('table-modal-content');
    const modalNum = document.getElementById('modal-table-name');
    const modalCap = document.getElementById('modal-table-cap');
    const modalDateInfo = document.getElementById('modal-date-info');
    const btnOccupy = document.getElementById('btn-occupy');
    const btnFree = document.getElementById('btn-free');

    // ==========================================
    // 1. Calendario
    // ==========================================
    function renderCalendar() {
        calGrid.innerHTML = '';
        const year = calCurrentMonth.getFullYear();
        const month = calCurrentMonth.getMonth();
        
        const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
        calMonthYear.textContent = `${monthNames[month]} ${year}`;

        let firstDayIndex = new Date(year, month, 1).getDay();
        if (firstDayIndex === 0) firstDayIndex = 7;

        const daysInMonth = new Date(year, month + 1, 0).getDate();

        for(let i = 1; i < firstDayIndex; i++) {
            const div = document.createElement('div');
            calGrid.appendChild(div);
        }

        const today = new Date();
        today.setHours(0,0,0,0);

        for(let i = 1; i <= daysInMonth; i++) {
            const cellDate = new Date(year, month, i);
            const div = document.createElement('div');
            div.textContent = i;
            div.className = 'cal-day';
            
            if (cellDate < today) {
                div.classList.add('disabled');
            } else {
                if (cellDate.getTime() === today.getTime()) {
                    div.classList.add('today');
                }
                
                if (cellDate.getTime() === selectedDate.getTime()) {
                    div.classList.add('selected');
                }
                
                // Demo: Simulate some days with existing reservations (e.g., days multiple of 4 or 9)
                if ((i % 4 === 0 || i % 9 === 0) && cellDate.getTime() !== today.getTime() && cellDate.getTime() !== selectedDate.getTime() && localStorage.getItem('is_demo') === 'true') {
                    div.classList.add('has-reservation');
                }

                div.addEventListener('click', () => {
                    selectedDate = cellDate;
                    updateDateSubtitles();
                    renderCalendar(); 
                    loadMesasForDate(); 
                });
            }
            calGrid.appendChild(div);
        }
    }

    function updateDateSubtitles() {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const dateStr = selectedDate.toLocaleDateString('es-ES', options);
        mapDateSubtitle.textContent = `Disponibilidad para: ${dateStr}`;
        modalDateInfo.textContent = selectedDate.toLocaleDateString('es-ES');
    }

    document.getElementById('cal-prev').addEventListener('click', () => {
        calCurrentMonth.setMonth(calCurrentMonth.getMonth() - 1);
        renderCalendar();
    });
    
    document.getElementById('cal-next').addEventListener('click', () => {
        calCurrentMonth.setMonth(calCurrentMonth.getMonth() + 1);
        renderCalendar();
    });

    // ==========================================
    // 2. Plano 2D Dinámico (Generador de hasta 20 mesas)
    // ==========================================
    // 12 mesas con distancias amplias y distintos tipos para parecer un plano real
    const layoutConfig = {
        // Fila 1: Cuadradas de 4
        1: { t: 12, l: 5, w: 80, h: 80, cap: 4, type: 'rect' },
        2: { t: 12, l: 20, w: 80, h: 80, cap: 4, type: 'rect' },
        3: { t: 12, l: 35, w: 80, h: 80, cap: 4, type: 'rect' },
        4: { t: 12, l: 48, w: 80, h: 80, cap: 4, type: 'rect' }, // Moved left to avoid kitchen
        // Redondas pequeñas de 2 (Cerca de barra pero sin chocar)
        9: { t: 45, l: 75, w: 60, h: 60, cap: 2, type: 'round' },
        10: { t: 65, l: 75, w: 60, h: 60, cap: 2, type: 'round' },
        // Rectangulares medianas de 6
        5: { t: 38, l: 5, w: 120, h: 80, cap: 6, type: 'rect' },
        6: { t: 38, l: 28, w: 120, h: 80, cap: 6, type: 'rect' },
        // Rectangulares grandes de 8
        7: { t: 65, l: 5, w: 160, h: 80, cap: 8, type: 'rect' },
        8: { t: 65, l: 32, w: 160, h: 80, cap: 8, type: 'rect' },
        // Mesas largas banquetes (10 y 12)
        11: { t: 88, l: 5, w: 200, h: 80, cap: 10, type: 'rect' },
        12: { t: 88, l: 40, w: 240, h: 80, cap: 12, type: 'rect' },
    };

    function loadMesasForDate() {
        const dateStr = selectedDate.toISOString().split('T')[0];
        fetch(`/api/mesas?date=${dateStr}`)
            .then(res => res.json())
            .then(data => {
                mesas = data;
                renderMesas();
            })
            .catch(err => console.error("Error loading mesas:", err));
    }

    function renderMesas(suggestedId = null) {
        const elements = roomMap.querySelectorAll('.mesa-container');
        elements.forEach(el => el.remove());
        
        mesas.forEach(m => {
            const config = layoutConfig[m.numero];
            if (!config) return;

            const container = document.createElement('div');
            container.className = 'mesa-container absolute flex items-center justify-center transition-all duration-300';
            container.style.top = config.t + '%';
            container.style.left = config.l + '%';
            container.style.width = config.w + 'px';
            container.style.height = config.h + 'px';

            const table = document.createElement('div');
            let classes = 'table-obj w-full h-full rounded-lg flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95 z-10 font-tk text-xl';
            
            if (m.estado === 'ocupada') classes += ' table-occupied';
            if (suggestedId && m.id === suggestedId) classes += ' table-suggested z-20';
            
            table.className = classes;
            table.textContent = m.numero;
            
            if (config.type === 'round') table.classList.add('table-round');
            
            table.addEventListener('click', () => {
                if(navigator.vibrate) navigator.vibrate(40);
                openModal(m);
            });

            container.appendChild(table);

            // Generar sillas
            const chairCount = m.capacidad;
            
            if (config.type === 'round') {
                const radius = (config.w / 2) + 12; // 12px separation
                for(let i=0; i<chairCount; i++) {
                    const angle = (i / chairCount) * 2 * Math.PI;
                    const cx = (config.w / 2) + radius * Math.cos(angle);
                    const cy = (config.h / 2) + radius * Math.sin(angle);
                    const chair = document.createElement('div');
                    chair.className = 'chair';
                    chair.style.left = `${cx - 9}px`; // center (18px/2)
                    chair.style.top = `${cy - 9}px`;
                    container.appendChild(chair);
                }
            } else {
                const topChairs = Math.ceil(chairCount / 2);
                const bottomChairs = Math.floor(chairCount / 2);

                for(let i=0; i<topChairs; i++) {
                    const chair = document.createElement('div');
                    chair.className = 'chair';
                    chair.style.top = '-22px';
                    chair.style.left = `${(100 / topChairs) * i + (50 / topChairs)}%`;
                    chair.style.transform = 'translateX(-50%)';
                    container.appendChild(chair);
                }

                for(let i=0; i<bottomChairs; i++) {
                    const chair = document.createElement('div');
                    chair.className = 'chair';
                    chair.style.bottom = '-22px';
                    chair.style.left = `${(100 / bottomChairs) * i + (50 / bottomChairs)}%`;
                    chair.style.transform = 'translateX(-50%)';
                    container.appendChild(chair);
                }
            }

            roomMap.appendChild(container);
        });
    }

    // ==========================================
    // 3. UI y Modal
    // ==========================================
    document.getElementById('btn-minus-people').addEventListener('click', () => {
        if(navigator.vibrate) navigator.vibrate(20);
        if (peopleCount > 1) peopleCount--;
        peopleCountDisplay.textContent = peopleCount;
        renderMesas();
    });

    document.getElementById('btn-plus-people').addEventListener('click', () => {
        if(navigator.vibrate) navigator.vibrate(20);
        if (peopleCount < 30) peopleCount++;
        peopleCountDisplay.textContent = peopleCount;
        renderMesas();
    });

    document.getElementById('btn-suggest').addEventListener('click', () => {
        if(navigator.vibrate) navigator.vibrate(50);
        const libres = mesas.filter(m => m.estado === 'libre' && m.capacidad >= peopleCount);
        if (libres.length === 0) {
            alert(`No hay mesas disponibles para ${peopleCount} personas el ${selectedDate.toLocaleDateString()}`);
            return;
        }
        libres.sort((a, b) => a.capacidad - b.capacidad);
        renderMesas(libres[0].id);
    });

    function openModal(mesa) {
        currentSelectedMesa = mesa;
        modalNum.textContent = `MESA ${mesa.numero}`;
        modalCap.textContent = `Capacidad: ${mesa.capacidad} pax`;

        if (mesa.estado === 'libre') {
            btnOccupy.classList.remove('hidden');
            btnFree.classList.add('hidden');
        } else {
            btnOccupy.classList.add('hidden');
            btnFree.classList.remove('hidden');
        }
        
        modal.classList.remove('hidden');
        setTimeout(() => modalContent.classList.remove('scale-95', 'opacity-0'), 10);
    }

    function closeModal() {
        modalContent.classList.add('scale-95');
        setTimeout(() => {
            modal.classList.add('hidden');
            currentSelectedMesa = null;
        }, 150);
    }

    document.getElementById('btn-close-modal').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // ==========================================
    // 4. Integración API
    // ==========================================
    btnOccupy.addEventListener('click', () => {
        if (!currentSelectedMesa) return;
        
        // Formato para la BD
        const dateStr = selectedDate.toISOString().split('T')[0];
        
        fetch('/api/reservas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                mesa_id: currentSelectedMesa.id,
                usuario_id: user.id,
                fecha: dateStr,
                comensales: peopleCount
            })
        })
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                alert(data.error);
                closeModal();
                loadMesasForDate();
            } else {
                btnOccupy.textContent = "¡RESERVA CONFIRMADA!";
                btnOccupy.classList.replace('bg-txoko-primary', 'bg-green-600');
                btnOccupy.classList.replace('hover:bg-orange-600', 'hover:bg-green-700');
                setTimeout(() => {
                    window.location.href = 'tpv.html';
                }, 800);
            }
        })
        .catch(err => console.error("Error al reservar:", err));
    });

    btnFree.addEventListener('click', () => {
        if (!currentSelectedMesa) return;
        const dateStr = selectedDate.toISOString().split('T')[0];
        
        fetch('/api/reservas', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                mesa_id: currentSelectedMesa.id,
                fecha: dateStr
            })
        })
        .then(res => res.json())
        .then(data => {
            if (data.error) alert(data.error);
            closeModal();
            loadMesasForDate();
        })
        .catch(err => console.error("Error al anular reserva:", err));
    });

    // Arranque
    selectedDate.setHours(0,0,0,0);
    updateDateSubtitles();
    renderCalendar();
    loadMesasForDate();
});
