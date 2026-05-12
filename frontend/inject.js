const fs = require('fs');
const path = require('path');

const files = ['index.html', 'login.html', 'admin.html', 'tpv.html', 'mesas.html'];

files.forEach(f => {
    const filePath = path.join(__dirname, f);
    if (!fs.existsSync(filePath)) return;
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // 1. Inyectar script
    if (!content.includes('js/i18n.js')) {
        content = content.replace('</body>', '    <script src="js/i18n.js"></script>\n</body>');
    }
    
    // 2. Inyectar switcher (Language Switcher)
    if (!content.includes('lang-btn')) {
        const switcher = `
    <!-- Language Switcher -->
    <div class="fixed top-4 right-4 z-[200] flex gap-2">
        <button class="lang-btn px-3 py-1 rounded bg-black/30 backdrop-blur-md text-white border border-white/10 hover:bg-black/50 transition-colors shadow-lg" data-lang="es">ES</button>
        <button class="lang-btn px-3 py-1 rounded bg-black/30 backdrop-blur-md text-white border border-white/10 hover:bg-black/50 transition-colors shadow-lg" data-lang="eu">EU</button>
    </div>
        `;
        content = content.replace(/(<body[^>]*>)/i, '$1\n' + switcher);
    }
    
    fs.writeFileSync(filePath, content);
});

console.log("Inyección completada.");
