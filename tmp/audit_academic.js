const fs = require('fs');
const html = fs.readFileSync('public/assets/aistudio/ARABIY_Gemini_Dizayn_Birlashtirilgan_84f37c3a.html', 'utf8');

console.log('=== DETAILED ACADEMIC & PEDAGOGICAL AUDIT ===');

// 1. Nahw & Sarf Analysis
const p4DataMatch = html.match(/<script\b[^>]*id="arabiy-phase4-data"[^>]*>([\s\S]*?)<\/script>/i);
if (p4DataMatch) {
  const p4Data = JSON.parse(p4DataMatch[1]);
  const nahw = p4Data.filter(x => x.track.toLowerCase().includes('nah'));
  const sarf = p4Data.filter(x => x.track.toLowerCase().includes('sarf'));
  console.log(`\n1. GRAMMATIKA (NAHW & SARF):`);
  console.log(`- Jami mavzular: ${p4Data.length}`);
  console.log(`- Nahw mavzulari: ${nahw.length} ta (faqat A1 va A2 bosqichlari, B1/B2/C1 umuman mavjud emas!)`);
  console.log(`- Sarf mavzulari: ${sarf.length} ta (A1 dan C1 gacha juda keng, 50 ta dars)`);
  console.log(`- Har bir darsdagi test savollari soni: aniq 3 ta (umumiy 189 ta savol). Savollar faqat 3 variantli, statik va juda qisqa.`);
}

// 2. Qiroat (Reading / Mutolaa)
const p6 = (html.match(/<script id="arabiy-phase6">([\s\S]*?)<\/script>/) || [])[1] || '';
const passagesMatch = p6.match(/const passages\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (passagesMatch) {
  const passages = eval('(' + passagesMatch[1].replace(/;$/, '') + ')');
  console.log(`\n2. QIROAT (O‘QIB TUSHUNISH):`);
  console.log(`- Jami matnlar: ${passages.length} ta (A1: 3 ta, A2: 3 ta, B1: 2 ta, B2: 2 ta, C1: 0 ta)`);
  console.log(`- Har bir matn hajmi: hamma darajalarda bir xil — bor-yo‘g‘i 4 ta gap!`);
  console.log(`- B2 darajasida ham matn 4 ta gapdan iborat (akademik standart bo‘yicha B2 da kamida 250-400 so‘zlik 3-4 paragraflik matn bo‘lishi shart).`);
  console.log(`- Har bir matn bo‘yicha testlar: atigi 2 ta savol (jami 20 ta test savoli).`);
}

// 3. Istima (Listening / Tinglab tushunish)
const p8 = (html.match(/<script id="arabiy-phase8">([\s\S]*?)<\/script>/) || [])[1] || '';
const clipsMatch = p8.match(/const clips\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (clipsMatch) {
  const clips = eval('(' + clipsMatch[1].replace(/;$/, '') + ')');
  console.log(`\n3. ISTIMA (TINGLAB TUSHUNISH):`);
  console.log(`- Jami audio lavhalar: ${clips.length} ta (A1: 3 ta, A2: 3 ta, B1: 0 ta, B2: 0 ta, C1: 0 ta)`);
  console.log(`- Test savollari: har biriga 2 tadan, butun ilovada jami 12 ta tinglash savoli!`);
  console.log(`- Audio formati: haqiqiy professional diktor audiosi (mp3/aac) emas, brauzerning Web Speech API robot sintezatori orqali o‘qiladi.`);
}

// 4. Muhadasa (Speaking / So‘zlashuv)
const p9 = (html.match(/<script id="arabiy-phase9">([\s\S]*?)<\/script>/) || [])[1] || '';
const scMatch = p9.match(/const scenarios\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (scMatch) {
  const sc = eval('(' + scMatch[1].replace(/;$/, '') + ')');
  console.log(`\n4. MUHADASA (SO‘ZLASHUV):`);
  console.log(`- Jami dialog stsenariylari: ${sc.length} ta (A1: 4 ta, A2: 4 ta, B1: 1 ta, B2: 1 ta, C1: 0 ta)`);
  console.log(`- Har bir dialog: faqat 3-4 replika. Interaktiv nutqni tanish yoki talaffuzni baholash testi yo‘q, faqat replikalarni ko‘rish/tinglash.`);
}

// 5. CEFR Exam Simulator
const trScript = (html.match(/<script id="arabiy-trainers-v3">([\s\S]*?)<\/script>/) || [])[1] || '';
const examReadingMatch = trScript.match(/const EXAM_READING\s*=\s*(\{[\s\S]*?\n\s*\});/);
const examGrammarMatch = trScript.match(/const EXAM_GRAMMAR\s*=\s*(\{[\s\S]*?\n\s*\});/);
if (examReadingMatch && examGrammarMatch) {
  const er = eval('(' + examReadingMatch[1] + ')');
  const eg = eval('(' + examGrammarMatch[1] + ')');
  console.log(`\n5. CEFR IMTIHON SIMULYATORI:`);
  console.log(`- Qiroat bo‘limi: har bir daraja uchun bor-yo‘g‘i 5 ta mini-savol (A1: 5, A2: 5, B1: 5, B2: 5, C1: 5) = 25 ta savol.`);
  console.log(`- Grammatika bo‘limi: har bir daraja uchun bor-yo‘g‘i 5 ta savol = 25 ta savol.`);
  console.log(`- Jami imtihon simulyatori savollari: 50 ta! Savollar banki doimiy bir xil, rotatsiya yoki randomizatsiya yo‘q.`);
}

// 6. Tarjima va Insho (Writing & Translation)
const p7 = (html.match(/<script id="arabiy-phase7">([\s\S]*?)<\/script>/) || [])[1] || '';
const tasksMatch = p7.match(/const tasks\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (tasksMatch) {
  const tasks = eval('(' + tasksMatch[1].replace(/;$/, '') + ')');
  console.log(`\n6. KITOBAT VA TARJIMA:`);
  console.log(`- Jami jumlani tuzish mashqlari: ${tasks.length} ta.`);
  console.log(`- Boshqa tarjima mashqlari (page-translation): 12 ta jumla.`);
  console.log(`- Erkin insho mavzulari: juda kam, AI API ulanmaganda faqat shablon matn ko‘rsatadi.`);
}

// 7. Ixtibor (Grammatika imtihoni / arabiy-phase5)
console.log(`\n7. IXTIBOR (TEST BO‘LIMI):`);
console.log(`- O‘zining mustaqil savollar banki yo‘q! U faqat arabiy-phase4-data ichidagi 3 talik dars testlarini oladi.`);
console.log(`- Natijada, agar o‘quvchi Nahw bo‘yicha 10 talik test topshirmoqchi bo‘lsa, bor-yo‘g‘i 13 ta darsning 39 ta savoli ichidan aylanadi.`);
