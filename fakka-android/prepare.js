// ينسخ ملفات التطبيق من ../fakka لفولدر www اللي Capacitor بيحطه جوه الـ APK
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', 'fakka'), out = path.join(__dirname, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true, filter: f => !/fakka\.apk$|sw\.js$/.test(f) });
console.log('www ready');
