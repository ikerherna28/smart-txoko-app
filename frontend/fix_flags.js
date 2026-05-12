const fs = require('fs');
const path = require('path');

const files = ['index.html', 'login.html', 'admin.html', 'tpv.html', 'mesas.html'];
const oldSwitcherRegex = /<!-- Language Switcher -->[\s\S]*?<\/div>/;

// Also look for it without the comment just in case
const backupRegex = /<div class="fixed top-4 right-4 z-\[200\] flex gap-2\">[\s\S]*?<\/div>/;

const newSwitcher = `
    <!-- Language Switcher -->
    <div class="fixed top-4 right-4 z-[200] flex gap-2">
        <button class="lang-btn px-3 py-1.5 rounded bg-black/50 backdrop-blur-md text-white border border-brand-primary/50 hover:bg-brand-primary transition-colors shadow-lg font-bold flex items-center gap-2" data-lang="es">
            <svg class="w-5 h-3.5 rounded-[2px] overflow-hidden shadow-sm" viewBox="0 0 100 66" xmlns="http://www.w3.org/2000/svg">
                <rect width="100" height="16.5" fill="#AA151B"/>
                <rect y="16.5" width="100" height="33" fill="#F1BF00"/>
                <rect y="49.5" width="100" height="16.5" fill="#AA151B"/>
            </svg>
            ES
        </button>
        <button class="lang-btn px-3 py-1.5 rounded bg-black/50 backdrop-blur-md text-white border border-brand-primary/50 hover:bg-brand-primary transition-colors shadow-lg font-bold flex items-center gap-2" data-lang="eu">
            <svg class="w-5 h-3.5 rounded-[2px] overflow-hidden shadow-sm" viewBox="0 0 100 66" xmlns="http://www.w3.org/2000/svg">
                <rect width="100" height="66" fill="#d32131"/>
                <path d="M0,0 L100,66 M100,0 L0,66" stroke="#1d864b" stroke-width="14"/>
                <path d="M0,33 L100,33 M50,0 L50,66" stroke="#ffffff" stroke-width="14"/>
            </svg>
            EU
        </button>
    </div>
`;

files.forEach(f => {
    const filePath = path.join(__dirname, f);
    if(fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Remove duplicate language switchers if they somehow got injected
        // First, count occurrences
        let matchCount = (content.match(/<div class="fixed top-4 right-4 z-\[200\] flex gap-2\">/g) || []).length;
        
        if (matchCount > 0) {
            if (content.includes('<!-- Language Switcher -->')) {
                content = content.replace(oldSwitcherRegex, newSwitcher.trim());
            } else {
                content = content.replace(backupRegex, newSwitcher.trim());
            }
            
            // If there were duplicates due to my previous script, aggressively clean them out
            while ((content.match(/<div class="fixed top-4 right-4 z-\[200\] flex gap-2\">/g) || []).length > 1) {
                const lastIdx = content.lastIndexOf('<div class="fixed top-4 right-4 z-[200] flex gap-2">');
                const endDiv = content.indexOf('</div>', lastIdx) + 6;
                content = content.substring(0, lastIdx) + content.substring(endDiv);
            }
            
            fs.writeFileSync(filePath, content);
        }
    }
});
console.log("Flags updated with SVGs globally.");
