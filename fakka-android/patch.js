// يظبط مشروع أندرويد بعد ما Capacitor يعمله: الأيقونة، الألوان، الكيبورد، ورقم النسخة
const fs = require('fs'), path = require('path');
const run = process.argv[2] || '1';
const app = path.join(__dirname, 'android', 'app'), res = path.join(app, 'src', 'main', 'res');
// الأيقونات
fs.cpSync(path.join(__dirname, 'res'), res, { recursive: true });
fs.writeFileSync(path.join(res, 'values', 'ic_launcher_background.xml'),
  '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#121316</color>\n</resources>\n');
// شاشة الفتح: خلفية غامقة والعملة في النص
for (const d of fs.readdirSync(res)) {
  const f = path.join(res, d, 'splash.png'); if (fs.existsSync(f)) fs.rmSync(f);
}
fs.mkdirSync(path.join(res, 'drawable'), { recursive: true });
fs.writeFileSync(path.join(res, 'drawable', 'splash.xml'),
  '<?xml version="1.0" encoding="utf-8"?>\n<layer-list xmlns:android="http://schemas.android.com/apk/res/android">\n  <item><color android:color="#121316"/></item>\n  <item android:gravity="center" android:width="160dp" android:height="160dp" android:drawable="@mipmap/ic_launcher_foreground"/>\n</layer-list>\n');
// الكيبورد يزق الشاشة لفوق بدل ما يغطي خانة الكتابة
const mf = path.join(app, 'src', 'main', 'AndroidManifest.xml');
let m = fs.readFileSync(mf, 'utf8');
if (!m.includes('windowSoftInputMode')) m = m.replace('<activity', '<activity\n            android:windowSoftInputMode="adjustResize"');
fs.writeFileSync(mf, m);
// رقم النسخة عشان كل نسخة جديدة تتثبت فوق القديمة من غير ما بياناتك تضيع
const bg = path.join(app, 'build.gradle');
let g = fs.readFileSync(bg, 'utf8');
g = g.replace(/versionCode \d+/, `versionCode ${run}`).replace(/versionName "[^"]*"/, `versionName "1.${run}"`);
fs.writeFileSync(bg, g);
console.log('patched, version', run);
