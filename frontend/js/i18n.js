const translations = {
    es: {
        // Landing (index.html)
        "landing_title": "Smart Txoko | La Revolución en Sociedades Gastronómicas",
        "landing_nav_about": "Qué es",
        "landing_nav_features": "Características",
        "landing_nav_author": "El Proyecto",
        "landing_nav_demo_btn": "Probar Demo",
        "landing_hero_badge": "El futuro de las Sociedades Gastronómicas",
        "landing_hero_title1": "Gestión inteligente para",
        "landing_hero_title2": "tu Txoko moderno",
        "landing_hero_desc": "Digitaliza las reservas, el inventario y las cuentas de los socios con un sistema integral. Disponible en aplicación de escritorio, panel web y móvil. Diseñado para la industria, pensado para las personas.",
        "landing_btn_demo": "Entrar a la Aplicación",
        "landing_about_title": "¿Qué es Smart Txoko?",
        "landing_about_p1": "Smart Txoko es una solución integral de software concebida específicamente para modernizar la gestión de las Sociedades Gastronómicas (Txokos).",
        "landing_about_p2": "Tradicionalmente, el control de gastos, el inventario de bebidas y las reservas de mesas se han llevado a cabo mediante libretas de papel y sistemas manuales, lo que a menudo resulta en descuadres económicos y problemas de organización.",
        "landing_about_quote": "\"Nuestra misión es sustituir el papel por una plataforma digital centralizada, multi-dispositivo y fácil de usar para todos los socios, sin importar su nivel tecnológico.\"",
        "landing_features_title": "¿Cómo funciona?",
        "landing_features_desc": "Un flujo de trabajo diseñado para ser intuitivo, rápido y a prueba de errores.",
        "landing_feat1_title": "Identificación de Socio",
        "landing_feat1_desc": "Cada socio accede a la aplicación mediante su Número de Socio y un PIN de seguridad único. Esto garantiza que todos los gastos se asignen correctamente.",
        "landing_feat2_title": "Consumo en el TPV",
        "landing_feat2_desc": "A través de un TPV táctil, el socio selecciona las bebidas o productos consumidos. Puede pagar descontando de su saldo virtual o en efectivo metálico.",
        "landing_feat3_title": "Gestión y Reservas",
        "landing_feat3_desc": "El sistema registra el movimiento, actualiza el stock, y permite a los administradores generar PDF contables. Además, incluye un mapa interactivo para reservar mesas.",
        
        "landing_author_title": "Información del Proyecto",
        "landing_author_subtitle": "Trabajo de Fin de Grado",
        "landing_info_author_label": "Desarrollado por:",
        "landing_info_center_label": "Centro Educativo:",
        "landing_info_course_label": "Ciclo Formativo:",
        "landing_info_course_val": "Desarrollo de Aplicaciones Multiplataforma (DAM)",
        "landing_info_year_label": "Curso Académico:",
        "landing_info_group_label": "Grupo:",
        "landing_btn_eval": "Evaluar Aplicación",
        "landing_footer": "© 2026 Smart Txoko. TFG Desarrollado por Iker Hernandez Navas. Tolosaldea LHI.",
        "landing_arch_title": "Sincronización Total",
        "landing_arch_desc": "Un único servidor. Conexión en tiempo real desde cualquier dispositivo.",
        "landing_arch_mobile_title": "APP Móvil",
        "landing_arch_mobile_desc": "Socios haciendo pedidos<br>en su propia mesa.",
        "landing_arch_server_desc": "Servidor Central. Recibe peticiones vía REST API y actualiza el stock en tiempo real.",
        "landing_arch_pc_title": "Terminal (PC)",
        "landing_arch_pc_desc": "Administrador controlando<br>gastos e inventario.",
        "landing_arch_box_title": "¿Por qué este proyecto marca la diferencia?",
        "landing_arch_box_desc": "Smart Txoko elimina la dependencia de libretas y cuentas manuales, conectando a todos los socios a una única base de datos a través de una red local. No requiere conexión a Internet externa, garantizando <strong>máxima privacidad, cero latencia y funcionamiento ininterrumpido</strong>.",
        "tpv_checkout": "Procesar Pago",

        // Login (login.html)
        "login_welcome": "¡Bienvenido a tu Txoko!",
        "login_subtitle": "Terminal de Gestión Avanzada para Sociedades Gastronómicas.",
        "login_socio_label": "Socio",
        "login_socio_placeholder": "Ej: 14",
        "login_pin_label": "PIN",
        "login_btn_enter": "Iniciar Sesión",
        "login_admin_mode": "Modo Administración",
        "login_demo_title": "Credenciales de Prueba (Demo)",
        
        // General Nav
        "nav_terminal": "Terminal",
        "nav_tables": "Mesas",
        "nav_history": "Historial",
        "nav_admin": "Admin",
        "nav_help": "Ayuda",
        "nav_logout": "Salir",
        "balance": "Saldo:",
        "socio": "Socio",
        
        // TPV (tpv.html)
        "cat_all": "Todos",
        "cat_beers": "Cervezas",
        "cat_wines": "Vinos",
        "cat_sodas": "Refrescos",
        "cat_coffees": "Cafés",
        "cat_liquors": "Licores",
        "cart_title": "Cuenta Actual",
        "cart_empty": "Vaciar",
        "cart_total": "Total a Pagar",
        "btn_pay": "Procesar Pago",
        "cart_empty_msg": "Selecciona productos para añadirlos",
        "modal_pay_title": "Selecciona Método de Pago",
        "modal_pay_saldo": "Saldo de Socio",
        "modal_pay_cash": "Efectivo Físico",
        "modal_cash_title": "Aviso de Pago Físico",
        "modal_cash_desc": "Por favor, deposita <span class='text-txoko-primary font-bold text-2xl md:text-3xl' id='cash-total-display'>0.00€</span> exactos en la caja de seguridad.",
        "modal_cash_confirm": "Confirmar Depósito",
        "modal_cash_sub": "He dejado el dinero en la caja",
        "btn_back": "Volver",
        "modal_success_title": "¡Pago Completado!",
        "modal_success_desc": "Transacción realizada con éxito. Que aproveche.",
        "modal_hist_title": "Historial de Compras",
        "guide_title": "Guía de Uso",
        "guide_desc": "1. <b>Toca</b> los productos en la cuadrícula para añadirlos a tu cuenta.<br><br>2. Utiliza las <b>categorías</b> de la barra superior para filtrar bebidas.<br><br>3. Cuando hayas terminado, toca en <b>Procesar Pago</b> en la columna derecha.",
        "guide_close": "Toca en cualquier sitio para cerrar",

        // Mesas (mesas.html)
        "tables_title": "SISTEMA DE RESERVAS",
        "tables_diners": "Comensales Previstos",
        "tables_btn_search": "Buscar Mesa Libre",
        "tables_btn_back": "Volver al TPV",
        "tables_map_title": "MAPA DE MESAS",
        "tables_map_sub": "Mostrando disponibilidad para hoy",
        "tables_free": "Libre",
        "tables_occupied": "Ocupada",
        "tables_kitchen": "COCINA<br>BARRA",
        "tables_restricted": "ZONA RESTRINGIDA",
        "tables_modal_cap": "Cap. y pers.",
        "tables_modal_date": "Fecha seleccionada",
        "tables_btn_confirm": "Confirmar Reserva",
        "tables_btn_cancel": "Anular Reserva",

        // Admin (admin.html)
        "admin_title": "Panel de Administración",
        "admin_nav_products": "Inventario",
        "admin_nav_users": "Socios y Saldos",
        "admin_nav_history": "Historial Global",
        "admin_nav_stats": "Métricas y Análisis",
        "admin_sec_products": "Gestión de Productos",
        "admin_sec_users": "Gestión de Socios",
        "admin_sec_history": "Historial de Pedidos",
        "admin_sec_stats": "Estadísticas y Sugerencias",
        "admin_btn_add_prod": "AÑADIR BEBIDA",
        "admin_search_prod": "Buscar producto...",
        "admin_filter_all": "Todas las Categorías",
        "admin_btn_add_user": "AÑADIR SOCIO",
        "admin_search_user": "Buscar socio (nombre o ID)...",
        "admin_search_hist": "Buscar por nombre de socio...",
        "admin_btn_export": "EXPORTAR PDF COMPLETO",
        "admin_stats_inc": "Ingresos Totales",
        "admin_stats_debt": "Deuda Acumulada",
        "admin_stats_orders": "Pedidos Realizados",
        "admin_stats_rec": "Recomendaciones del Sistema"
    },
    eu: {
        // Landing (index.html)
        "landing_title": "Smart Txoko | Gastronomia Elkarteen Iraultza",
        "landing_nav_about": "Zer da",
        "landing_nav_features": "Ezaugarriak",
        "landing_nav_author": "Proiektua",
        "landing_nav_demo_btn": "Demoa Probatu",
        "landing_hero_badge": "Gastronomia elkarteen etorkizuna",
        "landing_hero_title1": "Kudeaketa adimenduna zure",
        "landing_hero_title2": "Txoko modernoarentzat",
        "landing_hero_desc": "Digitalizatu bazkideen erreserbak, inbentarioa eta kontuak sistema integral batekin. Mahaigaineko, web eta mugikorretarako eskuragarri. Industriarako diseinatua, pertsonentzat pentsatua.",
        "landing_btn_demo": "Aplikaziora Sartu",
        "landing_about_title": "Zer da Smart Txoko?",
        "landing_about_p1": "Smart Txoko, Gastronomia Elkarteen (Txokoak) kudeaketa modernizatzeko bereziki pentsatutako software soluzio integrala da.",
        "landing_about_p2": "Tradizionalki, gastuen kontrola, edarien inbentarioa eta mahaien erreserbak paperezko koaderno eta eskuzko sistemen bidez egin dira, sarritan desoreka ekonomikoak eta antolaketa arazoak eraginez.",
        "landing_about_quote": "\"Gure misioa papera plataforma digital zentralizatu, gailu-anitz eta erabiltzeko erraz batekin ordezkatzea da, bazkide guztientzat aproposa euren maila teknologikoa edozein dela ere.\"",
        "landing_features_title": "Nola funtzionatzen du?",
        "landing_features_desc": "Intuitiboa, azkarra eta akatsen aurkakoa izateko diseinatutako lan-fluxua.",
        "landing_feat1_title": "Bazkidearen Identifikazioa",
        "landing_feat1_desc": "Bazkide bakoitza aplikaziora sartzen da bere Bazkide Zenbakiaren eta segurtasun PIN esklusibo baten bidez. Horrela, gastu guztiak zuzen esleitzen direla bermatzen da.",
        "landing_feat2_title": "Kontsumoa TPV-an",
        "landing_feat2_desc": "TPV taktil baten bidez, bazkideak kontsumitutako edariak edo produktuak aukeratzen ditu. Bere saldo birtualetik kenduta edo eskudirutan ordaindu dezake.",
        "landing_feat3_title": "Kudeaketa eta Erreserbak",
        "landing_feat3_desc": "Sistemak mugimendua erregistratzen du, stocka eguneratzen du eta administratzaileei PDF kontableak sortzeko aukera ematen die. Horrez gain, mahaiak erreserbatzeko mapa interaktiboa barne hartzen du.",
        
        "landing_author_title": "Proiektuaren Informazioa",
        "landing_author_subtitle": "Gradu Amaierako Lana (TFG)",
        "landing_info_author_label": "Garatzailea:",
        "landing_info_center_label": "Ikastetxea:",
        "landing_info_course_label": "Heziketa Zikloa:",
        "landing_info_course_val": "Plataforma Anitzeko Aplikazioen Garapena (DAM)",
        "landing_info_year_label": "Ikasturtea:",
        "landing_info_group_label": "Taldea:",
        "landing_btn_eval": "Aplikazioa Ebaluatu",
        "landing_footer": "© 2026 Smart Txoko. Iker Hernandez Navasek garatutako TFG. Tolosaldea LHI.",
        "landing_arch_title": "Erabateko Sinkronizazioa",
        "landing_arch_desc": "Zerbitzari bakarra. Denbora errealeko konexioa edozein gailutatik.",
        "landing_arch_mobile_title": "APP Mugikorra",
        "landing_arch_mobile_desc": "Bazkideak eskaerak egiten<br>beren mahaitik.",
        "landing_arch_server_desc": "Zerbitzari Zentrala. REST API bidez eskaerak jaso eta inbentarioa eguneratzen du.",
        "landing_arch_pc_title": "Terminala (PC)",
        "landing_arch_pc_desc": "Administratzailea gastuak<br>eta inbentarioa kontrolatzen.",
        "landing_arch_box_title": "Zergatik da proiektu hau berezia?",
        "landing_arch_box_desc": "Smart Txokok paperezko libretak eta eskuzko kontuak baztertzen ditu, bazkide guztiak datu-base bakar batera konektatuz sare lokal baten bidez. Ez du kanpoko Internet konexiorik behar, <strong>pribatutasun osoa, latentziarik eza eta funtzionamendu jarraitua</strong> bermatuz.",

        // Login (login.html)
        "login_welcome": "Ongi etorri zure Txokora!",
        "login_subtitle": "Gastronomia Elkarteetarako Kudeaketa Terminal Aurreratua.",
        "login_socio_label": "Bazkidea",
        "login_socio_placeholder": "Adib: 14",
        "login_pin_label": "PIN Kodea",
        "login_btn_enter": "Saioa Hasi",
        "login_admin_mode": "Administrazio Modua",
        "login_demo_title": "Probako Kredentzialak (Demoa)",
        
        // General Nav
        "nav_terminal": "Terminala",
        "nav_tables": "Mahaiak",
        "nav_history": "Historia",
        "nav_admin": "Admin",
        "nav_help": "Laguntza",
        "nav_logout": "Irten",
        "balance": "Saldoa:",
        "socio": "Bazkidea",
        
        // TPV (tpv.html)
        "cat_all": "Guztiak",
        "cat_beers": "Garagardoak",
        "cat_wines": "Ardoak",
        "cat_sodas": "Freskagarriak",
        "cat_coffees": "Kafeak",
        "cat_liquors": "Likoreak",
        "cart_title": "Uneko Kontua",
        "cart_empty": "Hustu",
        "cart_total": "Ordaintzeko Guztira",
        "btn_pay": "Ordainketa Prozesatu",
        "cart_empty_msg": "Aukeratu produktuak gehitzeko",
        "modal_pay_title": "Hautatu Ordainketa Metodoa",
        "modal_pay_saldo": "Bazkide Saldoa",
        "modal_pay_cash": "Eskudirua",
        "modal_cash_title": "Eskudiruzko Ordainketa Abisua",
        "modal_cash_desc": "Mesedez, sartu zehazki <span class='text-txoko-primary font-bold text-2xl md:text-3xl' id='cash-total-display'>0.00€</span> segurtasun kutxan.",
        "modal_cash_confirm": "Gordailua Berretsi",
        "modal_cash_sub": "Dirua kutxan utzi dut",
        "btn_back": "Itzuli",
        "modal_success_title": "Ordainketa Burututa!",
        "modal_success_desc": "Transakzioa arrakastaz egin da. On egin.",
        "modal_hist_title": "Erosketen Historia",
        "guide_title": "Erabilera Gida",
        "guide_desc": "1. <b>Ukitu</b> sareko produktuak zure kontura gehitzeko.<br><br>2. Erabili goiko barrako <b>kategoriak</b> edariak iragazteko.<br><br>3. Amaitutakoan, ukitu eskuineko zutabean <b>Ordainketa Prozesatu</b>.",
        "guide_close": "Ukitu edonon ixteko",

        // Mesas (mesas.html)
        "tables_title": "ERRESERBA SISTEMA",
        "tables_diners": "Aurreikusitako Bazkaltiarrak",
        "tables_btn_search": "Mahai Librea Bilatu",
        "tables_btn_back": "TPV-ra Itzuli",
        "tables_map_title": "MAHAIEN MAPA",
        "tables_map_sub": "Gaurko erabilgarritasuna erakusten",
        "tables_free": "Libre",
        "tables_occupied": "Okupatuta",
        "tables_kitchen": "SUKALDEA<br>BARRA",
        "tables_restricted": "GUNE MUGATUA",
        "tables_modal_cap": "Eduk. eta perts.",
        "tables_modal_date": "Hautatutako data",
        "tables_btn_confirm": "Erreserba Berretsi",
        "tables_btn_cancel": "Erreserba Ezeztatu",

        // Admin (admin.html)
        "admin_title": "Administrazio Panela",
        "admin_nav_products": "Inbentarioa",
        "admin_nav_users": "Bazkideak eta Saldoak",
        "admin_nav_history": "Historia Globala",
        "admin_nav_stats": "Metrikak eta Analisiak",
        "admin_sec_products": "Produktuen Kudeaketa",
        "admin_sec_users": "Bazkideen Kudeaketa",
        "admin_sec_history": "Eskaeren Historia",
        "admin_sec_stats": "Estatistikak eta Iradokizunak",
        "admin_btn_add_prod": "EDARIA GEHITU",
        "admin_search_prod": "Bilatu produktua...",
        "admin_filter_all": "Kategoria Guztiak",
        "admin_btn_add_user": "BAZKIDEA GEHITU",
        "admin_search_user": "Bilatu bazkidea (izena edo ID)...",
        "admin_search_hist": "Bilatu bazkidearen izenaren arabera...",
        "admin_btn_export": "PDF OSOA ESPORTATU",
        "admin_stats_inc": "Sarrera Guztiak",
        "admin_stats_debt": "Pilatutako Zorra",
        "admin_stats_orders": "Egindako Eskaerak",
        "admin_stats_rec": "Sistemaren Gomendioak"
    }
};

let currentLang = localStorage.getItem('txoko_lang') || 'es';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('txoko_lang', lang);
    updateTexts();
    
    // Disparar evento para que otras pantallas se actualicen si es necesario
    window.dispatchEvent(new Event('languageChanged'));
}

function updateTexts() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) {
            if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                el.placeholder = translations[currentLang][key];
            } else {
                el.innerHTML = translations[currentLang][key];
            }
        }
    });

    // Update specific document title dynamically
    if (document.title.includes('Smart Txoko')) {
        const key = document.querySelector('title').getAttribute('data-i18n');
        if (key && translations[currentLang][key]) {
            document.title = translations[currentLang][key];
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateTexts();
    // Assign language buttons
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.currentTarget.getAttribute('data-lang');
            // Update active state of buttons visually
            langButtons.forEach(b => {
                b.classList.remove('bg-brand-primary');
                b.classList.add('bg-black/50');
            });
            e.currentTarget.classList.remove('bg-black/50');
            e.currentTarget.classList.add('bg-brand-primary');
            setLanguage(lang);
        });
    });
    
    // Set initial active state
    const currentBtn = document.querySelector(`.lang-btn[data-lang="${currentLang}"]`);
    if(currentBtn) {
        currentBtn.classList.remove('bg-black/50');
        currentBtn.classList.add('bg-brand-primary');
    }
});
