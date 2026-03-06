import fs from 'fs';
import path from 'path';

const files = ['index.html', 'appointments.html', 'query.html'];

files.forEach(file => {
    const filePath = path.join(process.cwd(), file);
    if (!fs.existsSync(filePath)) return;

    let content = fs.readFileSync(filePath, 'utf8');

    // 1. Fix text colors to be readable (dark)
    content = content.replace(/text-slate-100/g, 'text-slate-900');
    content = content.replace(/text-slate-200/g, 'text-slate-700');
    content = content.replace(/text-slate-300/g, 'text-slate-700');
    content = content.replace(/text-slate-400/g, 'text-slate-600');
    content = content.replace(/text-slate-50/g, 'text-slate-900');
    content = content.replace(/text-slate-500/g, 'text-slate-800');
    // Ensure labels and inputs have dark text
    content = content.replace(/text-slate-800/g, 'text-slate-900'); // make existing 800s 900 for more contrast

    // 2. Remove dark backgrounds on cards/inputs
    content = content.replace(/bg-slate-900\/70/g, 'bg-white/60');
    content = content.replace(/bg-slate-900\/60/g, 'bg-white/50');
    content = content.replace(/bg-slate-900\/80/g, 'bg-white/70');
    content = content.replace(/bg-slate-800\/80/g, 'bg-white/80');
    content = content.replace(/bg-slate-900/g, 'bg-white');
    content = content.replace(/bg-slate-800/g, 'bg-slate-100');

    // 3. Fix borders and accents for light theme
    content = content.replace(/border-white\/10/g, 'border-white/50');
    content = content.replace(/border-slate-700/g, 'border-slate-300');

    // 4. Update the navbar text to be dark
    content = content.replace(/text-white/g, 'text-slate-900');

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
});
