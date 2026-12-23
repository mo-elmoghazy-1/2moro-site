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
// أيقونة الإشعار الصغيرة: لازم تبقى بيضا بس (عملة فوق موجة)
fs.writeFileSync(path.join(res, 'drawable', 'ic_stat_fakka.xml'),
  '<?xml version="1.0" encoding="utf-8"?>\n<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24">\n' +
  '  <path android:fillColor="#FFFFFFFF" android:fillType="evenOdd" android:pathData="M12,3.5a5,5 0,1 1,0 10a5,5 0,1 1,0 -10zM12,6a2.5,2.5 0,1 0,0 5a2.5,2.5 0,1 0,0 -5z"/>\n' +
  '  <path android:fillColor="#FFFFFFFF" android:pathData="M2,16.5Q7,14 12,16.5T22,16.5V21H2Z"/>\n</vector>\n');
// الكيبورد يزق الشاشة لفوق بدل ما يغطي خانة الكتابة
const mf = path.join(app, 'src', 'main', 'AndroidManifest.xml');
let m = fs.readFileSync(mf, 'utf8');
if (!m.includes('windowSoftInputMode')) m = m.replace('<activity', '<activity\n            android:windowSoftInputMode="adjustResize"');
fs.writeFileSync(mf, m);
// إضافة صغيرة بتاعتنا: استثناء توفير البطارية وصفحة التشغيل التلقائي عشان التذكير يوصل
const javaDir = path.join(app, 'src', 'main', 'java', 'com', 'elmoghazy', 'fakka');
fs.copyFileSync(path.join(__dirname, 'native', 'FakkaPowerPlugin.java'), path.join(javaDir, 'FakkaPowerPlugin.java'));
fs.writeFileSync(path.join(javaDir, 'MainActivity.java'),
  'package com.elmoghazy.fakka;\n\nimport android.os.Bundle;\nimport com.getcapacitor.BridgeActivity;\n\npublic class MainActivity extends BridgeActivity {\n    @Override\n    public void onCreate(Bundle savedInstanceState) {\n        registerPlugin(FakkaPowerPlugin.class);\n        super.onCreate(savedInstanceState);\n    }\n}\n');
m = fs.readFileSync(mf, 'utf8');
if (!m.includes('REQUEST_IGNORE_BATTERY_OPTIMIZATIONS')) m = m.replace('</manifest>', '    <uses-permission android:name="android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS" />\n</manifest>');
fs.writeFileSync(mf, m);
// رقم النسخة عشان كل نسخة جديدة تتثبت فوق القديمة من غير ما بياناتك تضيع
const bg = path.join(app, 'build.gradle');
let g = fs.readFileSync(bg, 'utf8');
g = g.replace(/versionCode \d+/, `versionCode ${run}`).replace(/versionName "[^"]*"/, `versionName "1.${run}"`);
fs.writeFileSync(bg, g);
// أندرويد 7 وأحدث (التوقيع v2)
const vg = path.join(__dirname, 'android', 'variables.gradle');
fs.writeFileSync(vg, fs.readFileSync(vg, 'utf8').replace(/minSdkVersion = \d+/, 'minSdkVersion = 24'));
// رقم النسخة جوه الأبليكيشن عشان يعرف لو فيه نسخة أحدث على الموقع
fs.writeFileSync(path.join(app, 'src', 'main', 'assets', 'public', 'version.js'), `window.FAKKA_BUILD = ${Number(run) || 0};\n`);
console.log('patched, version', run);
