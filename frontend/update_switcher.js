const fs = require('fs');
const path = require('path');

const files = ['index.html', 'login.html', 'admin.html', 'tpv.html', 'mesas.html'];
const oldSwitcherRegex = /<div class="fixed top-4 right-4 z-\[200\] flex gap-2\">[\s\S]*?<\/div>/;

const newSwitcher = `
    <!-- Language Switcher -->
    <div class="fixed top-4 right-4 z-[200] flex gap-2">
        <button class="lang-btn px-3 py-1.5 rounded bg-black/50 backdrop-blur-md text-white border border-brand-primary/50 hover:bg-brand-primary transition-colors shadow-lg font-bold flex items-center gap-2" data-lang="es">
            <span>🇪🇸</span> ES
        </button>
        <button class="lang-btn px-3 py-1.5 rounded bg-black/50 backdrop-blur-md text-white border border-brand-primary/50 hover:bg-brand-primary transition-colors shadow-lg font-bold flex items-center gap-2" data-lang="eu">
            <svg class="w-4 h-3 rounded-sm" viewBox="0 0 100 66" xmlns="http://www.w3.org/2000/svg">
                <rect width="100" height="66" fill="#d32131"/>
                <path d="M0,0 L100,66 M100,0 L0,66" stroke="#1d864b" stroke-width="12"/>
                <path d="M0,33 L100,33 M50,0 L50,66" stroke="#ffffff" stroke-width="12"/>
            </svg>
            EU
        </button>
    </div>
`;

files.forEach(f => {
    const filePath = path.join(__dirname, f);
    if(fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        if(oldSwitcherRegex.test(content)) {
            content = content.replace(oldSwitcherRegex, newSwitcher.trim());
            fs.writeFileSync(filePath, content);
        }
    }
});
console.log("Switcher updated with flags.");
