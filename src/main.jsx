import React, { useEffect, useState, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { Home, BookOpen, Palette, ChevronRight, Flame, Check, Play, X, Smartphone, Globe, Leaf, Zap, Sparkles, RotateCcw, PenLine, Shuffle, Trophy, Target, BookMarked, Briefcase, Plane, MessageCircle, ClipboardCheck } from 'lucide-react'
import './style.css'

const modules = [
 {id:'kana',title:'Hiragana & Katakana',jp:'あ・ア',desc:'Huruf dasar · Latihan · Hafalan · Kuis',icon:'あ',step:1,lessons:12,color:'peach'},
 {id:'kotoba',title:'Kotoba',jp:'言葉',desc:'Minna no Nihongo · 50 bab',icon:'言',step:2,lessons:50,color:'cream'},
 {id:'bunpou',title:'Bunpou',jp:'文法',desc:'Tata bahasa · 65 bab',icon:'文',step:3,lessons:65,color:'pink'},
 {id:'kanji',title:'Kanji',jp:'漢字',desc:'Irodori · JLPT · Umum',icon:'漢',step:4,lessons:610,color:'cream'},
 {id:'kaiwa',title:'Kaiwa',jp:'会話',desc:'Percakapan sehari-hari · 163 frasa',icon:'話',step:5,lessons:163,color:'pink'},
 {id:'review',title:'Ulangan & Pemantapan',jp:'復習',desc:'Kana · Kotoba · Bunpou · Kanji · Kaiwa',icon:'復',step:6,lessons:20,color:'gold'},
 {id:'jft',title:'JFT-Basic',jp:'試験',desc:'Simulasi ujian · 50 soal acak · 60 menit',icon:'試',step:7,lessons:50,color:'pink'},
 {id:'ssw',title:'SSW Tokutei Ginou',jp:'特定技能',desc:'6 bidang · Kotoba & Kanji · Latihan · Simulasi',icon:'特',step:8,lessons:40,color:'cream'},
 {id:'mensetsu',title:'Mensetsu Job',jp:'面接',desc:'Wawancara kerja online · CV · matching job · materi',icon:'面',step:9,lessons:50,color:'gold'},
 {id:'japan',title:'Persiapan ke Jepang',jp:'日本へ',desc:'Panduan tes · alur berangkat · berkas · dana · koper · bandara',icon:'旅',step:10,lessons:33,color:'pink'}
]
const lessonData = {
 kana:[['Vokal Hiragana','あ・い・う・え・お','あ (a), い (i), う (u), え (e), お (o)'],['Vokal Katakana','ア・イ・ウ・エ・オ','ア (a), イ (i), ウ (u), エ (e), オ (o)'],['Baris K','か・き・く・け・こ','か (ka), き (ki), く (ku), け (ke), こ (ko)']],
 kotoba:[['Salam sehari-hari','あいさつ','おはよう = selamat pagi · こんにちは = halo · ありがとう = terima kasih'],['Perkenalan','自己紹介','名前 (なまえ) = nama · 国 (くに) = negara · 学生 (がくせい) = pelajar']],
 bunpou:[['Pola ～です','Kalimat sopan','わたしは学生です。= Saya adalah pelajar.'],['Partikel は','Penanda topik','わたしはアニです。= Saya Ani.']],
 kanji:[['Kanji 日・月・火','Kanji dasar','日 = hari/matahari · 月 = bulan · 火 = api']],
 kaiwa:[['Perkenalan diri','自己紹介','A: お名前は何ですか。 B: アニです。']],
 review:[['Ulangan dasar','復習','Ulangi kosakata, pola kalimat, dan huruf yang sudah dipelajari.']],
 jft:[['Memahami instruksi','試験対策','Baca instruksi soal dengan teliti sebelum memilih jawaban.']],
 ssw:[['Pengenalan Tokutei Ginou','特定技能','Pelajari kosakata bidang kerja dan ungkapan di tempat kerja.']],
 mensetsu:[['Perkenalan saat wawancara','面接','はじめまして。よろしくお願いします。 = Salam kenal, mohon kerja samanya.']],
 japan:[['Dokumen dasar','準備','Siapkan paspor, dokumen pendidikan, dan berkas sesuai persyaratan resmi.']]
}
const questions=[{q:'Apa bunyi karakter 「あ」?',opts:['a','i','u','e'],a:'a',why:'あ dibaca “a”, salah satu vokal dasar Hiragana.'},{q:'Apa arti 「ありがとう」?',opts:['Maaf','Terima kasih','Selamat pagi','Sampai jumpa'],a:'Terima kasih',why:'ありがとう (arigatou) berarti terima kasih.'},{q:'Pilih Katakana untuk bunyi “ka”.',opts:['か','カ','あ','ア'],a:'カ',why:'カ adalah Katakana untuk “ka”.'}]
function App(){
 const [page,setPage]=useState('home'),[active,setActive]=useState('kana'),[theme,setTheme]=useState(localStorage.getItem('sj-theme')||'autumn'),[quality,setQuality]=useState(localStorage.getItem('sj-quality')||'medium')
 const [setup,setSetup]=useState(()=>!localStorage.getItem('sj-setup')),[setupMode,setSetupMode]=useState('install'),[showTheme,setShowTheme]=useState(false)
 const [soundEnabled,setSoundEnabled]=useState(()=>localStorage.getItem('sj-sound-enabled')!=='false')
 const [soundVolume,setSoundVolume]=useState(()=>Number(localStorage.getItem('sj-sound-volume')??35))
 const [done,setDone]=useState(()=>JSON.parse(localStorage.getItem('sj-done')||'[]')),[notice,setNotice]=useState('')
 const [quizIndex,setQuizIndex]=useState(0),[score,setScore]=useState(0),[chosen,setChosen]=useState(''),[finished,setFinished]=useState(false),[writing,setWriting]=useState(''),[wordOrder,setWordOrder]=useState([]),[activityName,setActivityName]=useState('Database')
 useEffect(()=>localStorage.setItem('sj-done',JSON.stringify(done)),[done])
 useEffect(()=>{localStorage.setItem('sj-theme',theme);document.documentElement.dataset.theme=theme},[theme])
 useEffect(()=>localStorage.setItem('sj-quality',quality),[quality])
 useEffect(()=>{localStorage.setItem('sj-sound-enabled',String(soundEnabled))},[soundEnabled])
 useEffect(()=>{localStorage.setItem('sj-sound-volume',String(soundVolume))},[soundVolume])
 // Procedural glass-chime UI sounds: generated locally with Web Audio; no external audio files.
 useEffect(()=>{
   let audioContext
   const playClick=()=>{
     if(!soundEnabled || soundVolume<=0) return
     try{
       const AudioCtx=window.AudioContext||window.webkitAudioContext
       if(!AudioCtx) return
       audioContext ||= new AudioCtx()
       if(audioContext.state==='suspended') audioContext.resume()
       const now=audioContext.currentTime
       const master=audioContext.createGain()
       master.gain.setValueAtTime(0.0001,now)
       master.gain.exponentialRampToValueAtTime(Math.max(.0001,(soundVolume/100)*.045),now+.012)
       master.gain.exponentialRampToValueAtTime(.0001,now+.24)
       master.connect(audioContext.destination)
       ;[880,1320].forEach((freq,i)=>{
         const osc=audioContext.createOscillator(), gain=audioContext.createGain()
         osc.type='sine';osc.frequency.setValueAtTime(freq,now+i*.035)
         gain.gain.setValueAtTime(.0001,now)
         gain.gain.exponentialRampToValueAtTime(i===0?.8:.36,now+.012+i*.035)
         gain.gain.exponentialRampToValueAtTime(.0001,now+.19+i*.035)
         osc.connect(gain);gain.connect(master);osc.start(now+i*.035);osc.stop(now+.22+i*.035)
       })
     }catch(e){/* Audio is optional; the app remains usable if unavailable. */}
   }
   const handleClick=e=>{
     const button=e.target.closest('button,[role="button"]')
     if(!button || button.disabled || button.dataset.silent==='true') return
     playClick()
   }
   document.addEventListener('click',handleClick,true)
   return ()=>{document.removeEventListener('click',handleClick,true);if(audioContext)audioContext.close()}
 },[soundEnabled,soundVolume])
 const total=modules.reduce((n,m)=>n+(studyContent[m.id]?.length||0),0),progress=Math.round(done.length/total*100)
 const openModule=id=>{setActive(id);setPage('module')}
 const markDone=(key)=>{setDone(old=>old.includes(key)?old:[...old,key]);setNotice('Materi ditandai selesai!');setTimeout(()=>setNotice(''),2000)}
 const startQuiz=()=>{setQuizIndex(0);setScore(0);setChosen('');setFinished(false);setPage('quiz')}
 const answer=opt=>{if(chosen)return;setChosen(opt);if(opt===questions[quizIndex].a)setScore(s=>s+1)}
 const next=()=>{if(quizIndex===questions.length-1)setFinished(true);else{setQuizIndex(i=>i+1);setChosen('')}}
 const current=modules.find(m=>m.id===active)
 return <div className={`app page-${page} ${quality==='low'?'low-motion':''}`}>
  <div className="falling-leaves" aria-hidden="true">{Array.from({length:quality==='low'?0:24},(_,i)=><i key={i} style={{'--i':i}}>🍁</i>)}</div><div className="landscape-bg" aria-hidden="true"><i/><i/><i/></div>
  <header className="brand-top"><div className="mini-brand"><span>桜</span><b>Sakurajapan</b><small>日本語 · Belajar bahasa Jepang</small></div><div className="top-actions"><button className="top-sound" aria-label="Pengaturan suara" onClick={()=>setShowTheme(true)}>{soundEnabled?"♫":"♪"} Suara</button><button className="top-theme" onClick={()=>setShowTheme(true)}>✿ Tema</button></div></header>
  <main className="frame">
   {page==='home'&&<><section className="welcome glass"><div className="tiny-label">✿ BELAJAR MANDIRI</div><h1>Sakurajapan</h1><p>Belajar bahasa Jepang, selangkah demi selangkah.</p><div className="quick-tags">{['Hiragana','Kotoba','Bunpou','Kanji','Kaiwa','Ulangan','JFT-Basic'].map(x=><span key={x}>✿ {x}</span>)}</div></section>
    <section className="continue-grid"><div className="continue-card glass"><small>Lanjutkan belajar · Bab 1</small><div className="action-row"><button onClick={()=>openModule('kana')}><BookOpen/> Belajar</button><button onClick={startQuiz}><PenLine/> Kuis</button></div><button className="start-row" onClick={()=>openModule('kana')}>Mulai belajar <ChevronRight/></button></div><div className="progress-card glass"><div className="ring" style={{'--pct':`${progress}%`}}><b>{progress}%</b></div><div className="progress-lines"><p>Kata dihafal <b>{done.length} / {total}</b></p><p>Bab selesai <b>{done.length} / {total}</b></p><p>Bab tersedia <b>{total}</b></p></div></div></section>
    <section className="home-learning">
     <div className="section-title"><span>PILIH PEMBELAJARAN</span><small>10 langkah belajar</small></div>
     <div className="module-grid">{modules.map(m=><ModuleCard key={m.id} m={m} done={done.filter(x=>x.startsWith(m.id+'-')).length} onClick={()=>openModule(m.id)}/>)}</div>
    </section>
   </>}
   {page==='chapters'&&<ChapterPage modules={modules} done={done} studyContent={studyContent} onOpen={openModule} progress={progress}/> }
   {page==='database'&&<KanaDatabase onBack={()=>setPage('module')} /> }
   {page==='module'&&<ModuleDetail active={current} done={done} progress={progress} onDatabase={()=>setPage('database')} onBack={()=>setPage('chapters')} onLesson={()=>{setActivityName('Jalur Belajar');setPage('activity')}} onQuiz={startQuiz} onWriting={()=>setPage('writing')} onArrange={()=>setPage('arrange')} onActivity={name=>{setActivityName(name);setPage('activity')}} onProgress={()=>setPage('progress')} onNotice={setNotice} />}
   {page==='activity'&&<ActivityPage module={current} activityName={activityName} onBack={()=>setPage('module')} onDone={key=>markDone(`${active}-${key}`)} done={done}/> }
   {page==='lesson'&&<LessonPage item={(lessonData[active]||[])[quizIndex]} index={quizIndex} done={done.includes(`${active}-${quizIndex}`)} onBack={()=>setPage('module')} onDone={()=>markDone(`${active}-${quizIndex}`)}/>}
   {page==='practice'&&<section className="simple-panel"><h2>Ruang latihan</h2><p>Asah kemampuanmu melalui latihan singkat.</p><button className="start-wide" onClick={startQuiz}>Mulai kuis <ChevronRight/></button><button className="start-wide secondary" onClick={()=>setPage('writing')}>Latihan menulis</button><button className="start-wide secondary" onClick={()=>setPage('arrange')}>Susun kalimat</button></section>}
   {page==='quiz'&&<QuizPage index={quizIndex} score={score} chosen={chosen} finished={finished} onAnswer={answer} onNext={next} onRestart={startQuiz} onHome={()=>setPage('home')}/>}
   {page==='writing'&&<WritingPractice onBack={()=>setPage('module')} onComplete={(msg)=>{setNotice(msg);}} />}
   {page==='arrange'&&<section className="simple-panel"><h2>Susun kalimat</h2><p>“Saya adalah pelajar.”</p><div className="word-bank">{wordOrder.map((w,i)=><button key={i} onClick={()=>setWordOrder(a=>a.filter((_,j)=>j!==i))}>{w} ×</button>)}</div><div className="word-bank">{['わたしは','学生','です'].filter(w=>!wordOrder.includes(w)).map(w=><button key={w} onClick={()=>setWordOrder(a=>[...a,w])}>{w}</button>)}</div><button className="start-wide" onClick={()=>setNotice(wordOrder.join('')==='わたしは学生です'?'Benar!':'Urutkan kembali.')}>Periksa jawaban</button></section>}
   {page==='progress'&&<section className="simple-panel"><h2>Progres belajar</h2><div className="ring large-ring" style={{'--pct':`${progress}%`}}><b>{progress}%</b></div><p>{done.length} materi selesai dari {total} materi contoh yang tersedia.</p></section>}
  </main>
  {(page==='home'||page==='chapters')&&<nav className="bottom-nav"><button className={page==='home'?'selected':''} onClick={()=>setPage('home')}><Home/><span>Beranda</span></button><button className={page==='chapters'?'selected':''} onClick={()=>setPage('chapters')}><BookOpen/><span>Bab</span></button><button onClick={()=>setShowTheme(true)}><Palette/><span>Tema</span></button></nav>}
  {showTheme&&<div className="modal-backdrop" onClick={()=>setShowTheme(false)}><section className="theme-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowTheme(false)}><X/></button><h3>Pilih tema</h3><div className="theme-options"><button className={theme==='sakura'?'chosen':''} onClick={()=>setTheme('sakura')}><b>桜</b><span>Sakura</span></button><button className={theme==='autumn'?'chosen':''} onClick={()=>setTheme('autumn')}><b>葉</b><span>Musim Gugur</span></button></div><div className="sound-settings">
 <div className="sound-heading"><b>♫ Efek suara</b><button className={`sound-toggle ${soundEnabled?'on':''}`} onClick={()=>setSoundEnabled(v=>!v)}>{soundEnabled?'Aktif':'Mati'}</button></div>
 <label htmlFor="sound-volume">Volume <b>{soundVolume}%</b></label>
 <input id="sound-volume" className="sound-range" type="range" min="0" max="100" step="5" value={soundVolume} onChange={e=>setSoundVolume(Number(e.target.value))}/>
 <small>Suara klik lembut bergaya kristal. Suara dibuat langsung di perangkat dan tidak membutuhkan unduhan audio.</small>
 </div><div className="quality-title">Kualitas tampilan</div><div className="quality-options">{[['low','Rendah'],['medium','Sedang'],['high','Maksimal']].map(([v,l])=><button className={quality===v?'chosen':''} key={v} onClick={()=>setQuality(v)}>{l}</button>)}</div><p>Pengaturan visual dapat diubah kapan saja.</p></section></div>}
  {setup&&<div className="setup-backdrop"><section className="setup-card"><div className="setup-logo"><span>桜</span><small>SAKURAJAPAN</small></div><h2>Selamat datang di Sakurajapan</h2><p>Atur pengalaman belajar yang nyaman untuk perangkatmu.</p><div className="setup-section"><b><i>1</i> Cara memakai</b><div className="setup-choice"><button className={setupMode==='install'?'chosen':''} onClick={()=>setSetupMode('install')}><Smartphone/><b>Pasang di beranda</b><small>Seperti aplikasi; layar penuh, bisa offline setelah dibuka.</small></button><button className={setupMode==='browser'?'chosen':''} onClick={()=>setSetupMode('browser')}><Globe/><b>Pakai di browser</b><small>Langsung belajar, tanpa memasang.</small></button></div><small>Boleh dilewati. Bisa dipasang nanti lewat menu browser.</small></div><div className="setup-section"><b><i>2</i> Kualitas tampilan</b><p>Kalau HP terasa berat atau patah-patah, pilih Rendah atau Sedang.</p><div className="quality-stack">{[['low','Rendah','Paling ringan. Tanpa animasi daun.'],['medium','Sedang','Seimbang. Animasi sederhana.'],['high','Maksimal','Semua animasi dan efek aktif.']].map(([v,l,d])=><button className={quality===v?'chosen':''} key={v} onClick={()=>setQuality(v)}><span>{v==='low'?<Leaf/>:v==='medium'?<Zap/>:<Sparkles/>}</span><b>{l}<small>{d}</small></b></button>)}</div></div><button className="finish-setup" onClick={()=>{localStorage.setItem('sj-setup','1');setSetup(false)}}>Mulai belajar <ChevronRight/></button></section></div>}
  {notice&&<div className="toast"><Check size={15}/>{notice}<button onClick={()=>setNotice('')}>×</button></div>}
 </div>
}
const moduleDetails={
 kana:{count:'208',unit:'huruf',desc:'Langkah pertama belajar bahasa Jepang: kuasai 208 huruf dasar lewat jalur bertahap, latihan menulis, kuis, dan game seru.',chips:['あ Hiragana 104','ア Katakana 104','♫ Suara','🎮 Game'],stats:['Huruf dihafal','Total XP','Hari berturut'],learn:[['Database','Semua huruf, suara & detail','208 huruf','あ'],['Jalur Belajar','Bertahap dari dasar','Mulai jalur','道'],['Coretan','Latihan menulis huruf','Mulai menulis','書'],['Mirip Benda','Hafal lewat bentuk & cerita','Lihat benda','絵']],practice:[['Kuis','Baca & cocokkan huruf','Mulai kuis','問'],['Kalimat','Baca kalimat sederhana','Latihan','文'],['Game','Perang huruf, kilat, memori, dll','9 game','遊'],['Speed Combo','Adu cepat 60 detik','60 detik','速']]},
 kotoba:{count:'2.904',unit:'kata',desc:'Bangun kosakata bahasa Jepang dari tema sehari-hari, Minna no Nihongo, dan situasi kerja.',chips:['📚 Minna no Nihongo','🗂️ Tema harian','♫ Pelafalan','🎮 Game'],stats:['Kata dikuasai','Total XP','Hari berturut'],learn:[['Database Kotoba','Arti, kana, kanji & contoh','2.904 kata','言'],['Jalur Kosakata','Belajar bertahap per bab','50 bab','道'],['Kartu Hafalan','Ulangi kata dengan flashcard','Mulai','単'],['Kelompok Tema','Rumah, kerja, sekolah, perjalanan','Lihat tema','分類']],practice:[['Kuis Kosakata','Pilih arti dan bacaan yang tepat','Mulai kuis','問'],['Dengar & Pilih','Kenali kata dari suara','Latihan','耳'],['Susun Kata','Rangkai kosakata menjadi frasa','Mulai','並'],['Speed Combo','Jawab cepat melawan waktu','60 detik','速']]},
 bunpou:{count:'65',unit:'bab',desc:'Pahami pola tata bahasa Jepang dari dasar hingga menengah melalui contoh, latihan, dan evaluasi.',chips:['📖 Pola dasar','✍️ Contoh kalimat','🧩 Partikel','🎮 Kuis'],stats:['Pola dipahami','Total XP','Hari berturut'],learn:[['Database Bunpou','Pola, arti, rumus & contoh','65 bab','文'],['Jalur Tata Bahasa','Urutan belajar dari dasar','Mulai jalur','道'],['Partikel Jepang','は・が・を・に・で dan lainnya','Pelajari','助'],['Contoh Kalimat','Lihat penggunaan dalam konteks','Lihat contoh','例']],practice:[['Kuis Bunpou','Pilih pola yang benar','Mulai kuis','問'],['Susun Kalimat','Bangun kalimat sesuai pola','Latihan','並'],['Koreksi Kalimat','Temukan penggunaan yang keliru','Mulai','直'],['Speed Combo','Tantangan tata bahasa','60 detik','速']]},
 kanji:{count:'610',unit:'kanji',desc:'Pelajari kanji melalui arti, onyomi, kunyomi, urutan goresan, dan contoh kosakata.',chips:['漢 Kanji dasar','📘 JLPT','✍️ Urutan goresan','♫ Audio'],stats:['Kanji dipelajari','Total XP','Hari berturut'],learn:[['Database Kanji','Arti, bacaan & detail','610 kanji','漢'],['Jalur Kanji','Belajar per tingkat','Mulai jalur','道'],['Latihan Goresan','Kenali urutan penulisan','Mulai menulis','書'],['Komponen Kanji','Pelajari radikal dan bentuk','Lihat komponen','部']],practice:[['Kuis Kanji','Tebak arti dan bacaan','Mulai kuis','問'],['Baca Kosakata','Kenali kanji dalam kata','Latihan','読'],['Pasangkan Arti','Cocokkan kanji dan makna','Mulai','合'],['Speed Combo','Tantangan kanji cepat','60 detik','速']]},
 kaiwa:{count:'163',unit:'frasa',desc:'Latih percakapan sehari-hari dan situasi kerja dengan dialog praktis serta pelafalan.',chips:['💬 Percakapan','♫ Pelafalan','🏢 Situasi kerja','🎭 Roleplay'],stats:['Frasa dikuasai','Total XP','Hari berturut'],learn:[['Database Kaiwa','Frasa dan terjemahan','163 frasa','話'],['Jalur Percakapan','Dari salam hingga situasi kerja','Mulai jalur','道'],['Dialog Harian','Percakapan dalam konteks nyata','Lihat dialog','会'],['Ungkapan Penting','Frasa sopan dan respons umum','Pelajari','敬']],practice:[['Simulasi Dialog','Pilih respons yang sesuai','Mulai','問'],['Dengar & Ucapkan','Latihan memahami pelafalan','Latihan','耳'],['Roleplay','Latihan situasi sehari-hari','Mulai','🎭'],['Speed Response','Jawab spontan dalam waktu singkat','60 detik','速']]},
 review:{count:'20',unit:'sesi',desc:'Perkuat ingatan dengan pengulangan terarah untuk Kotoba, Bunpou, Kanji, dan Kaiwa.',chips:['🔁 Pengulangan','📚 Semua materi','🎯 Target harian','🏆 Tantangan'],stats:['Sesi selesai','Total XP','Hari berturut'],learn:[['Materi Tersimpan','Kumpulan materi yang dipelajari','Lihat','復'],['Jadwal Ulangan','Ulangi materi sesuai progres','Buka jadwal','日'],['Kata Sulit','Fokus pada materi yang belum dikuasai','Lihat daftar','難'],['Riwayat Belajar','Lihat perkembanganmu','Buka riwayat','記']],practice:[['Ulangan Campuran','Gabungkan semua kategori','Mulai kuis','問'],['Ulangan Kotoba','Periksa ingatan kosakata','Mulai','言'],['Ulangan Kanji','Periksa arti dan bacaan','Mulai','漢'],['Tantangan Harian','Selesaikan target hari ini','Mulai','挑']]},
 jft:{count:'50',unit:'soal',desc:'Persiapkan JFT-Basic dengan latihan pemahaman, kosakata, percakapan, dan simulasi ujian.',chips:['📝 Simulasi ujian','⏱️ 60 menit','📊 Nilai','🎯 Latihan'],stats:['Simulasi selesai','Total XP','Hari berturut'],learn:[['Materi JFT','Topik dan kompetensi ujian','Lihat materi','試'],['Jalur Persiapan','Belajar berdasarkan bagian ujian','Mulai jalur','道'],['Kosakata Ujian','Kata penting untuk JFT','Pelajari','言'],['Strategi Ujian','Panduan mengerjakan soal','Baca panduan','策']],practice:[['Simulasi 50 Soal','Kerjakan seperti ujian','Mulai simulasi','問'],['Latihan Membaca','Pahami teks dan pengumuman','Mulai','読'],['Latihan Mendengar','Pahami percakapan audio','Mulai','耳'],['Review Jawaban','Pelajari pembahasan soal','Buka','復']]},
 ssw:{count:'6',unit:'bidang',desc:'Pelajari bahasa dan istilah kerja untuk Specified Skilled Worker (Tokutei Ginou).',chips:['🏢 6 bidang kerja','📚 Kotoba kerja','🈶 Kanji','📝 Simulasi'],stats:['Materi selesai','Total XP','Hari berturut'],learn:[['Bidang Pekerjaan','Pilih bidang Tokutei Ginou','6 bidang','特'],['Kotoba Kerja','Kosakata sesuai pekerjaan','Pelajari','言'],['Kanji di Tempat Kerja','Kanji dan petunjuk umum','Pelajari','漢'],['Panduan SSW','Alur dan persiapan ujian','Baca','案']],practice:[['Kuis Istilah Kerja','Uji pemahaman istilah','Mulai kuis','問'],['Situasi Kerja','Latihan instruksi di tempat kerja','Mulai','🏢'],['Simulasi Bidang','Latihan berdasarkan bidang','Mulai','試'],['Review Materi','Ulangi materi penting','Buka','復']]},
 mensetsu:{count:'50',unit:'materi',desc:'Siapkan wawancara kerja Jepang, perkenalan diri, CV, dan jawaban untuk pertanyaan umum.',chips:['💼 Wawancara','📄 CV','🗣️ Jawaban','🎯 Simulasi'],stats:['Jawaban dilatih','Total XP','Hari berturut'],learn:[['Pertanyaan Umum','Pertanyaan yang sering muncul','50 materi','問'],['Jiko Shoukai','Susun perkenalan diri','Mulai','自己'],['CV Jepang','Panduan rirekisho dan shokumukeirekisho','Pelajari','履'],['Etika Wawancara','Salam, sikap, dan tata krama','Baca','礼']],practice:[['Simulasi Interview','Latihan tanya jawab','Mulai','🎤'],['Latihan Jawaban','Susun jawaban yang jelas','Mulai','答'],['Pelafalan','Latihan berbicara dengan jelas','Latihan','声'],['Checklist Persiapan','Periksa kesiapan wawancara','Buka','✓']]},
 japan:{count:'33',unit:'panduan',desc:'Kenali tahapan persiapan ke Jepang, dokumen, biaya, perjalanan, dan hal yang perlu disiapkan.',chips:['🛂 Dokumen','💴 Dana','🧳 Perjalanan','✈️ Bandara'],stats:['Panduan dibaca','Total XP','Hari berturut'],learn:[['Dokumen','Daftar dokumen dan persyaratan','Buka panduan','書'],['Alur Keberangkatan','Tahapan persiapan hingga berangkat','Lihat alur','道'],['Persiapan Dana','Rencana biaya dan anggaran','Buka','円'],['Barang Bawaan','Daftar barang penting','Lihat daftar','荷']],practice:[['Checklist Pribadi','Tandai persiapan yang selesai','Mulai','✓'],['Kuis Persiapan','Uji pemahaman panduan','Mulai kuis','問'],['Simulasi Bandara','Kenali proses perjalanan','Mulai','✈'],['Catatan Pribadi','Simpan hal yang perlu diingat','Buka','記']]}
}
function ChapterPage({modules,done,studyContent,onOpen,progress}){
 const total=modules.reduce((n,m)=>n+(studyContent[m.id]?.length||0),0)
 const completed=done.length
 const pct=total?Math.round(completed/total*100):0
 return <section className="chapter-page">
  <div className="chapter-journey">
   <div className="chapter-topline"><span>✿ Mode Bab</span><b>日本へ</b></div>
   <div className="chapter-heading"><div className="chapter-ring" style={{'--pct':`${pct}%`}}><b>{pct}%</b></div><div><h1>10 Langkah ke Jepang</h1><p>Dari huruf pertama sampai berangkat kerja.</p></div></div>
   <div className="chapter-steps">{modules.map((m,i)=><span key={m.id} className={i===0?'current':''}>{i+1}</span>)}</div>
   <div className="chapter-summary"><span><b>{pct}%</b>KOTOBA</span><span><b>{pct}%</b>BUNPOU</span><span><b>{pct}%</b>KANJI</span></div>
   <button className="chapter-start" onClick={()=>onOpen('kana')}>Mulai belajar <ChevronRight/></button>
  </div>
  <div className="chapter-grid">{modules.map(m=><ModuleCard key={m.id} m={m} done={done.filter(x=>x.startsWith(m.id+'-')).length} onClick={()=>onOpen(m.id)}/>)}</div>
  <p className="chapter-saved">Progres tersimpan otomatis di perangkat ini.</p>
 </section>
}

function ModuleDetail({active,done,progress,onDatabase,onBack,onLesson,onQuiz,onWriting,onArrange,onActivity,onProgress,onNotice}){
 const d=moduleDetails[active?.id]||moduleDetails.kana
 const completed=done.filter(x=>x.startsWith((active?.id||'kana')+'-')).length
 const count=studyContent[active?.id]?.length||0
 const pct=count?Math.round(completed/count*100):0
 const cards=(items,kind)=><div className="detail-card-grid">{items.map((item,i)=><button className="detail-action-card" key={item[0]} onClick={()=>{if(item[0].toLowerCase()==='database')onDatabase();else if(item[0].toLowerCase().includes('tulis')||item[0].toLowerCase().includes('goresan'))onWriting();else if(item[0].toLowerCase().includes('susun'))onArrange();else onActivity(item[0])}}><span className="detail-symbol">{item[3]}</span><b>{item[0]}</b><small>{item[1]}</small><em>{item[2]}</em></button>)}</div>
 return <div className="module-detail"><section className="detail-hero"><div className="detail-hero-top"><button onClick={onBack}>‹ Kembali</button><span>✿ Dihafal: {completed}/{count||d.count}</span></div><h1>{active?.title||'Materi'}</h1><p>{d.desc}</p><div className="detail-chips">{d.chips.map(x=><span key={x}>{x}</span>)}</div></section>
 <div className="detail-stats"><div><b>{completed}</b><small>{d.stats[0]}</small></div><div><b>{completed*10}</b><small>{d.stats[1]}</small></div><div><b>{completed?2:1}</b><small>{d.stats[2]}</small></div></div>
 <button className="detail-start" onClick={onLesson}><span>▶</span><b>Mulai Belajar<small>Jalur belajar · langkah demi langkah</small></b></button>
 <section className="detail-progress"><h3>PROGRES MATERI</h3><div className="detail-progress-line"><b>{active?.title}</b><span>{completed} / {count||d.count}</span></div><div className="detail-track"><i style={{width:`${pct}%`}}/></div><div className="detail-progress-line"><b>Target pembelajaran</b><span>{pct}%</span></div><div className="detail-track"><i style={{width:`${pct}%`}}/></div></section>
 <section className="detail-section"><h3>BELAJAR</h3>{cards(d.learn,'learn')}</section>
 <section className="detail-section"><h3>LATIHAN & GAME</h3>{cards(d.practice,'practice')}<p className="detail-footnote">Latihan secara bertahap untuk memperkuat pemahaman dan ingatanmu.</p></section>
 <button className="detail-certificate" onClick={onProgress}>📊 Progres & Sertifikat Khatam</button>
 <section className="detail-guide"><h3>PETUNJUK</h3><ul><li>Mulai dari Jalur Belajar untuk mengikuti urutan materi.</li><li>Buka Database untuk melihat materi, penjelasan, dan contoh.</li><li>Latihan secara rutin melalui Kuis dan Game agar kemampuan semakin kuat.</li></ul></section>
 <p className="detail-saved">Progres tersimpan otomatis di perangkat ini.</p></div>
}

const studyContent={
 kana:[
  {jp:'あ',reading:'a',meaning:'bunyi a',example:'あさ (asa) = pagi',note:'Hiragana untuk vokal a. Perhatikan urutan goresan dari atas ke bawah.'},
  {jp:'い',reading:'i',meaning:'bunyi i',example:'いえ (ie) = rumah',note:'Hiragana untuk vokal i. Bentuknya terdiri dari dua goresan.'},
  {jp:'う',reading:'u',meaning:'bunyi u',example:'うみ (umi) = laut',note:'Hiragana untuk vokal u.'},
  {jp:'え',reading:'e',meaning:'bunyi e',example:'えき (eki) = stasiun',note:'Hiragana untuk vokal e.'},
  {jp:'お',reading:'o',meaning:'bunyi o',example:'おかね (okane) = uang',note:'Hiragana untuk vokal o.'},
  {jp:'ア・イ・ウ・エ・オ',reading:'a · i · u · e · o',meaning:'Lima vokal Katakana',example:'アニメ (anime) = anime',note:'Katakana lazim dipakai untuk kata serapan, nama asing, dan penekanan.'}
 ],
 kotoba:[
  {jp:'おはようございます',reading:'ohayou gozaimasu',meaning:'selamat pagi (sopan)',example:'おはようございます。げんきですか。= Selamat pagi. Apa kabar?',note:'Gunakan untuk menyapa pada pagi hari dalam situasi sopan.'},
  {jp:'こんにちは',reading:'konnichiwa',meaning:'selamat siang / halo',example:'こんにちは、田中さん。= Halo, Tanaka.',note:'Salam umum pada siang hari.'},
  {jp:'ありがとうございます',reading:'arigatou gozaimasu',meaning:'terima kasih (sopan)',example:'ありがとうございます。= Terima kasih.',note:'Bentuk sopan dari ありがとう.'},
  {jp:'すみません',reading:'sumimasen',meaning:'permisi / maaf',example:'すみません、駅はどこですか。= Permisi, stasiun di mana?',note:'Dapat digunakan untuk meminta perhatian, meminta maaf, atau berterima kasih dalam konteks tertentu.'},
  {jp:'みず',reading:'mizu',meaning:'air',example:'みずをください。= Tolong beri saya air.',note:'Kata benda; partikel を menandai objek tindakan.'}
 ],
 bunpou:[
  {jp:'A は B です',reading:'A wa B desu',meaning:'A adalah B',example:'わたしは学生です。= Saya pelajar.',note:'は ditulis ha tetapi dibaca wa ketika menjadi penanda topik.'},
  {jp:'A は B じゃありません',reading:'A wa B ja arimasen',meaning:'A bukan B (bentuk negatif sopan)',example:'わたしは先生じゃありません。= Saya bukan guru.',note:'じゃありません adalah bentuk negatif percakapan sopan; ではありません lebih formal.'},
  {jp:'N の N',reading:'N no N',meaning:'kepemilikan atau hubungan antarkata benda',example:'わたしの本 = buku saya.',note:'の menghubungkan dua kata benda.'},
  {jp:'これ / それ / あれ',reading:'kore / sore / are',meaning:'ini / itu dekat lawan bicara / itu jauh',example:'これは本です。= Ini buku.',note:'これ dekat pembicara, それ dekat lawan bicara, あれ jauh dari keduanya.'},
  {jp:'N を Vます',reading:'N o V-masu',meaning:'melakukan kata kerja pada objek',example:'水を飲みます。= Minum air.',note:'を ditulis wo tetapi umumnya dibaca o sebagai penanda objek.'}
 ],
 kanji:[
  {jp:'日',reading:'ひ・にち・じつ (hi/nichi/jitsu)',meaning:'matahari; hari',example:'日本 (にほん) = Jepang · 日曜日 (にちようび) = Minggu',note:'Bacaan kanji berubah sesuai gabungan katanya.'},
  {jp:'月',reading:'つき・げつ・がつ (tsuki/getsu/gatsu)',meaning:'bulan',example:'月曜日 (げつようび) = Senin · 一月 (いちがつ) = Januari',note:'つき adalah salah satu bacaan kunyomi.'},
  {jp:'火',reading:'ひ・か (hi/ka)',meaning:'api',example:'火曜日 (かようび) = Selasa · 火山 (かざん) = gunung berapi',note:'Perhatikan perubahan bacaan dalam kosakata gabungan.'},
  {jp:'水',reading:'みず・すい (mizu/sui)',meaning:'air',example:'水曜日 (すいようび) = Rabu · 水 (みず) = air',note:'Kanji ini sering muncul pada kata terkait air.'},
  {jp:'人',reading:'ひと・じん・にん (hito/jin/nin)',meaning:'orang',example:'日本人 (にほんじん) = orang Jepang · 三人 (さんにん) = tiga orang',note:'じん sering dipakai untuk kebangsaan; にん untuk hitungan orang tertentu.'}
 ],
 kaiwa:[
  {jp:'はじめまして。',reading:'Hajimemashite.',meaning:'Salam kenal.',example:'A: はじめまして。アニです。 B: はじめまして。田中です。',note:'Dipakai saat pertama kali bertemu.'},
  {jp:'お名前は何ですか。',reading:'Onamae wa nan desu ka.',meaning:'Siapa nama Anda?',example:'A: お名前は何ですか。 B: アニです。',note:'お membuat ungkapan lebih sopan; か menandai pertanyaan.'},
  {jp:'どこから来ましたか。',reading:'Doko kara kimashita ka.',meaning:'Anda berasal dari mana?',example:'インドネシアから来ました。= Saya berasal dari Indonesia.',note:'から menunjukkan asal atau titik awal.'},
  {jp:'もう一度お願いします。',reading:'Mou ichido onegaishimasu.',meaning:'Tolong sekali lagi.',example:'すみません。もう一度お願いします。',note:'Ungkapan berguna ketika tidak mendengar atau belum memahami.'},
  {jp:'ゆっくり話してください。',reading:'Yukkuri hanashite kudasai.',meaning:'Tolong berbicara pelan-pelan.',example:'すみません、ゆっくり話してください。',note:'～てください digunakan untuk permintaan sopan.'}
 ],
 review:[
  {jp:'ありがとう',reading:'arigatou',meaning:'terima kasih',example:'ありがとうございます。',note:'Kotoba: salam dan ungkapan sehari-hari.'},
  {jp:'わたしは学生です',reading:'watashi wa gakusei desu',meaning:'Saya pelajar.',example:'Pola A は B です.',note:'Bunpou: pola kalimat pernyataan.'},
  {jp:'山',reading:'やま (yama)',meaning:'gunung',example:'富士山 (ふじさん) = Gunung Fuji',note:'Kanji: 山 berarti gunung.'},
  {jp:'すみません',reading:'sumimasen',meaning:'permisi / maaf',example:'すみません、トイレはどこですか。',note:'Kaiwa: meminta bantuan atau perhatian.'}
 ],
 jft:[
  {jp:'案内',reading:'あんない (annai)',meaning:'petunjuk / informasi',example:'駅の案内を見ます。= Saya melihat petunjuk stasiun.',note:'Perhatikan kata kunci dan informasi penting pada pengumuman.'},
  {jp:'申込書',reading:'もうしこみしょ (moushikomisho)',meaning:'formulir pendaftaran',example:'申込書を書いてください。= Tolong isi formulir pendaftaran.',note:'Dalam soal, identifikasi apa yang diminta untuk diisi.'},
  {jp:'予約',reading:'よやく (yoyaku)',meaning:'reservasi / pemesanan',example:'ホテルを予約しました。= Saya sudah memesan hotel.',note:'Kata ini sering muncul dalam konteks layanan dan perjalanan.'},
  {jp:'危ない',reading:'あぶない (abunai)',meaning:'berbahaya',example:'ここは危ないです。= Tempat ini berbahaya.',note:'Pahami tanda peringatan dan instruksi keselamatan.'}
 ],
 ssw:[
  {jp:'安全',reading:'あんぜん (anzen)',meaning:'keselamatan / aman',example:'安全に気をつけてください。= Harap perhatikan keselamatan.',note:'Istilah penting lintas bidang kerja.'},
  {jp:'確認',reading:'かくにん (kakunin)',meaning:'memeriksa / memastikan',example:'もう一度確認してください。= Tolong periksa sekali lagi.',note:'Ikuti instruksi kerja dan pastikan hasil sebelum melanjutkan.'},
  {jp:'清掃',reading:'せいそう (seisou)',meaning:'pembersihan',example:'部屋を清掃します。= Membersihkan kamar.',note:'Sering digunakan pada pekerjaan kebersihan dan perhotelan.'},
  {jp:'道具',reading:'どうぐ (dougu)',meaning:'alat / perkakas',example:'道具を準備してください。= Tolong siapkan alat.',note:'Kenali nama alat dan cara penyimpanannya sesuai pelatihan kerja.'},
  {jp:'報告',reading:'ほうこく (houkoku)',meaning:'laporan / melaporkan',example:'仕事が終わったら報告します。= Setelah pekerjaan selesai, saya akan melapor.',note:'Komunikasi dan pelaporan merupakan kebiasaan penting di tempat kerja.'}
 ],
 mensetsu:[
  {jp:'自己紹介',reading:'じこしょうかい (jikoshoukai)',meaning:'perkenalan diri',example:'はじめまして。アニと申します。インドネシアから来ました。',note:'Sebutkan nama, asal, pengalaman atau kemampuan yang relevan secara singkat.'},
  {jp:'志望動機',reading:'しぼうどうき (shibou douki)',meaning:'alasan melamar',example:'日本の技術を学び、仕事に生かしたいです。= Saya ingin mempelajari teknologi Jepang dan menerapkannya dalam pekerjaan.',note:'Jawaban harus jujur dan spesifik terhadap pekerjaan yang dilamar.'},
  {jp:'長所',reading:'ちょうしょ (chousho)',meaning:'kelebihan',example:'私の長所は、まじめで責任感があることです。',note:'Berikan satu kelebihan disertai contoh nyata.'},
  {jp:'経験',reading:'けいけん (keiken)',meaning:'pengalaman',example:'飲食店で一年働いた経験があります。= Saya memiliki pengalaman bekerja satu tahun di restoran.',note:'Jelaskan pengalaman sesuai fakta; jangan mengarang riwayat kerja.'}
 ],
 japan:[
  {jp:'パスポート',reading:'pasupooto',meaning:'paspor',example:'パスポートの有効期限を確認します。= Periksa masa berlaku paspor.',note:'Periksa persyaratan dan masa berlaku melalui instansi resmi.'},
  {jp:'在留資格',reading:'ざいりゅうしかく (zairyuu shikaku)',meaning:'status izin tinggal',example:'在留資格を確認してください。= Harap periksa status izin tinggal.',note:'Jenis status dan prosedur dapat berubah; verifikasi melalui otoritas resmi Jepang.'},
  {jp:'航空券',reading:'こうくうけん (koukuuken)',meaning:'tiket pesawat',example:'航空券を予約しました。= Saya sudah memesan tiket pesawat.',note:'Cocokkan nama pada tiket dengan dokumen perjalanan.'},
  {jp:'住所',reading:'じゅうしょ (juusho)',meaning:'alamat',example:'日本の住所を書いてください。= Tolong tulis alamat di Jepang.',note:'Pastikan alamat tempat tinggal dan kontak penerima jelas.'}
 ]
}

// Kana dasar lengkap: gojuon (46), dakuten/handakuten, dan kombinasi yoon.
const kanaRows = [
 ['あ','い','う','え','お','a','i','u','e','o'],['か','き','く','け','こ','ka','ki','ku','ke','ko'],['さ','し','す','せ','そ','sa','shi','su','se','so'],['た','ち','つ','て','と','ta','chi','tsu','te','to'],['な','に','ぬ','ね','の','na','ni','nu','ne','no'],['は','ひ','ふ','へ','ほ','ha','hi','fu','he','ho'],['ま','み','む','め','も','ma','mi','mu','me','mo'],['や','ゆ','よ','','','ya','yu','yo','',''],['ら','り','る','れ','ろ','ra','ri','ru','re','ro'],['わ','を','ん','','','wa','o','n','','']
]
const kataRows = [
 ['ア','イ','ウ','エ','オ','a','i','u','e','o'],['カ','キ','ク','ケ','コ','ka','ki','ku','ke','ko'],['サ','シ','ス','セ','ソ','sa','shi','su','se','so'],['タ','チ','ツ','テ','ト','ta','chi','tsu','te','to'],['ナ','ニ','ヌ','ネ','ノ','na','ni','nu','ne','no'],['ハ','ヒ','フ','ヘ','ホ','ha','hi','fu','he','ho'],['マ','ミ','ム','メ','モ','ma','mi','mu','me','mo'],['ヤ','ユ','ヨ','','','ya','yu','yo','',''],['ラ','リ','ル','レ','ロ','ra','ri','ru','re','ro'],['ワ','ヲ','ン','','','wa','o','n','','']
]
const kanaItems = rows => rows.flatMap(r=>r.slice(0,5).map((jp,i)=>jp?({jp,reading:r[i+5],meaning:`bunyi ${r[i+5]}`,example:`${jp} dibaca ${r[i+5]}.`,note:'Latih pengenalan bentuk dan bunyi. Ikuti urutan goresan standar saat menulis.'}):[]))
const voicedRows = [
 ['が','ぎ','ぐ','げ','ご','ga','gi','gu','ge','go'],['ざ','じ','ず','ぜ','ぞ','za','ji','zu','ze','zo'],['だ','ぢ','づ','で','ど','da','ji (langka)','zu (langka)','de','do'],['ば','び','ぶ','べ','ぼ','ba','bi','bu','be','bo'],['ぱ','ぴ','ぷ','ぺ','ぽ','pa','pi','pu','pe','po']
]
const yoonRows = [
 ['きゃ','きゅ','きょ','kya','kyu','kyo'],['しゃ','しゅ','しょ','sha','shu','sho'],['ちゃ','ちゅ','ちょ','cha','chu','cho'],['にゃ','にゅ','にょ','nya','nyu','nyo'],['ひゃ','ひゅ','ひょ','hya','hyu','hyo'],['みゃ','みゅ','みょ','mya','myu','myo'],['りゃ','りゅ','りょ','rya','ryu','ryo'],['ぎゃ','ぎゅ','ぎょ','gya','gyu','gyo'],['じゃ','じゅ','じょ','ja','ju','jo'],['びゃ','びゅ','びょ','bya','byu','byo'],['ぴゃ','ぴゅ','ぴょ','pya','pyu','pyo']
]
studyContent.kana = [
 ...kanaItems(kanaRows),
 ...kanaItems(kataRows).map(x=>({...x,note:'Katakana digunakan terutama untuk kata serapan, nama asing, onomatope, dan penekanan.'})),
 ...voicedRows.flatMap(r=>r.slice(0,5).flatMap((jp,i)=>[jp,String.fromCodePoint(jp.codePointAt(0)+0x60)].map(ch=>({jp:ch,reading:r[i+5],meaning:`bunyi ${r[i+5]} (dakuten/handakuten)`,example:`${ch} dibaca ${r[i+5]}.`,note:'Tanda ゛mengubah bunyi menjadi bersuara; tanda ゜mengubah baris H menjadi P.'})))),
 ...yoonRows.flatMap(r=>r.slice(0,3).flatMap((jp,i)=>[jp,...Array.from(jp).map(ch=>String.fromCodePoint(ch.codePointAt(0)+0x60)).join('')].map(ch=>({jp:ch,reading:r[i+3],meaning:`bunyi ${r[i+3]} (yōon)`,example:`${ch} dibaca ${r[i+3]}.`,note:'Yōon menggabungkan kana berakhiran bunyi i dengan ゃ・ゅ・ょ kecil.'}))))
]
const extraVocab = [
 ['わたし','watashi','saya','わたしは学生です。= Saya pelajar.'],['あなた','anata','Anda','あなたは先生ですか。= Apakah Anda guru?'],['がくせい','gakusei','pelajar','わたしは学生です。'],['せんせい','sensei','guru','田中先生 = Guru Tanaka'],['ともだち','tomodachi','teman','友達と話します。= Berbicara dengan teman.'],['がっこう','gakkou','sekolah','学校へ行きます。= Pergi ke sekolah.'],['かぞく','kazoku','keluarga','家族は四人です。= Keluarga saya empat orang.'],['たべます','tabemasu','makan','パンを食べます。= Makan roti.'],['のみます','nomimasu','minum','水を飲みます。= Minum air.'],['いきます','ikimasu','pergi','学校へ行きます。= Pergi ke sekolah.'],['きます','kimasu','datang','友達が来ます。= Teman datang.'],['みます','mimasu','melihat/menonton','テレビを見ます。= Menonton TV.'],['ききます','kikimasu','mendengar/bertanya','音楽を聞きます。= Mendengarkan musik.'],['よみます','yomimasu','membaca','本を読みます。= Membaca buku.'],['かきます','kakimasu','menulis','名前を書きます。= Menulis nama.'],['ほん','hon','buku','これは本です。= Ini buku.'],['えき','eki','stasiun','駅へ行きます。= Pergi ke stasiun.'],['でんしゃ','densha','kereta listrik','電車で行きます。= Pergi naik kereta.'],['きょう','kyou','hari ini','今日は休みです。= Hari ini libur.'],['あした','ashita','besok','明日学校へ行きます。= Besok pergi ke sekolah.']
]
studyContent.kotoba.push(...extraVocab.map(([jp,reading,meaning,example])=>({jp,reading,meaning,example,note:'Perhatikan konteks pemakaian dan partikel yang menyertai kata ini. Ucapkan beberapa kali lalu buat satu kalimat sendiri.'})))
const extraGrammar = [
 ['A は B ですか','A wa B desu ka','Apakah A adalah B?','田中さんは先生ですか。= Apakah Tanaka guru?','か diletakkan di akhir kalimat untuk membentuk pertanyaan sopan.'],
 ['N も','N mo','juga','わたしも学生です。= Saya juga pelajar.','も menggantikan は/が ketika menyatakan “juga” pada unsur yang sama.'],
 ['N じゃありません','N ja arimasen','bukan N','これは本じゃありません。= Ini bukan buku.','Bentuk negatif sopan; ではありません lebih formal.'],
 ['N の N','N no N','hubungan/kepemilikan','これはわたしの本です。= Ini buku saya.','の menghubungkan kata benda, misalnya kepemilikan atau kategori.'],
 ['ここ・そこ・あそこ','koko / soko / asoko','di sini / di situ / di sana','トイレはあそこです。= Toilet ada di sana.','ここ dekat pembicara, そこ dekat lawan bicara, あそこ jauh dari keduanya.'],
 ['N へ 行きます','N e ikimasu','pergi ke N','学校へ行きます。= Pergi ke sekolah.','へ ditulis he tetapi dibaca e sebagai penanda arah.'],
 ['N で Vます','N de V-masu','melakukan kegiatan di/dengan N','図書館で勉強します。= Belajar di perpustakaan.','で dapat menandai tempat berlangsungnya kegiatan atau alat/cara.'],
 ['N と N','N to N','N dan N','パンと水を買います。= Membeli roti dan air.','と menghubungkan kata benda dalam daftar lengkap.'],
 ['～ませんか','-masen ka','ajakan sopan','いっしょに行きませんか。= Maukah pergi bersama?','Bentuk negatif pertanyaan dapat berfungsi sebagai ajakan.'],
 ['～てください','-te kudasai','tolong lakukan','ゆっくり話してください。= Tolong bicara pelan-pelan.','Gunakan bentuk te kata kerja diikuti ください untuk permintaan sopan.']
]
studyContent.bunpou.push(...extraGrammar.map(([jp,reading,meaning,example,note])=>({jp,reading,meaning,example,note})))

function ActivityPage({module,activityName,onBack,onDone,done}){
 const [revealed,setRevealed]=useState({}),[answer,setAnswer]=useState({}),[checked,setChecked]=useState({}),[typed,setTyped]=useState({}),[heard,setHeard]=useState({}),[listening,setListening]=useState(-1)
 const items=studyContent[module?.id]||studyContent.kana
 const writingMode=/coretan|menulis/i.test(activityName||'')
 const quizMode=!writingMode && /kuis|ulangan|simulasi|speed|combo|game|tantangan|pasangkan|dengar|roleplay|dialog|interview|jawaban|latihan/i.test(activityName||'')
 const choicesFor=(item)=>[item.meaning,...items.filter(x=>x.meaning!==item.meaning).slice(0,3).map(x=>x.meaning)]
 const speak=(text)=>{if(!('speechSynthesis' in window)){alert('Fitur audio tidak didukung browser ini. Coba Chrome atau Edge terbaru.');return}window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.rate=.82;const voices=window.speechSynthesis.getVoices();const ja=voices.find(v=>v.lang?.toLowerCase().startsWith('ja'));if(ja)u.voice=ja;window.speechSynthesis.speak(u)}
 const practiceSpeech=(text,i)=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){setHeard(v=>({...v,[i]:'Browser tidak mendukung pengenalan suara. Gunakan tombol dengar lalu ulangi secara mandiri.'}));return}const rec=new SR();rec.lang='ja-JP';rec.interimResults=false;rec.maxAlternatives=3;setListening(i);setHeard(v=>({...v,[i]:'Mendengarkan… ucapkan sekarang.'}));rec.onresult=e=>{const said=e.results[0][0].transcript;setHeard(v=>({...v,[i]:`Terdengar: ${said}`}));setListening(-1)};rec.onerror=()=>{setHeard(v=>({...v,[i]:'Audio tidak tertangkap. Periksa izin mikrofon dan coba lagi.'}));setListening(-1)};rec.onend=()=>setListening(v=>v===i?-1:v);try{rec.start()}catch(e){setListening(-1)}}
 return <section className="simple-panel activity-panel">
  <button className="back" onClick={onBack}>← Kembali ke materi</button>
  <small>{module?.title||'SAKURAJAPAN'} · PEMBELAJARAN</small>
  <h2>{activityName}</h2>
  <p>{quizMode?'Jawab latihan berdasarkan materi. Setelah memilih, baca pembahasannya sebelum lanjut.':writingMode?'Latih penulisan karakter atau kosakata. Ketik jawaban sesuai contoh.':'Pelajari materi, bacaan, arti, contoh penggunaan, dan catatan penting berikut.'}</p>
  {items.map((item,i)=>{
   const key=`${activityName}-${i}`
   const storedKey=`${module?.id||'kana'}-${key}`
   const isDone=done.includes(storedKey)
   return <article className="activity-lesson-card" key={key}>
    <div className="activity-card-head"><span>Materi {i+1}</span>{isDone&&<b>✓ Dipelajari</b>}</div>
    <h3>{item.jp}</h3><p className="activity-reading">{item.reading}</p><div className="audio-practice"><button type="button" onClick={()=>speak(item.jp)}>🔊 Dengarkan Jepang</button><button type="button" onClick={()=>practiceSpeech(item.jp,i)} disabled={listening===i}>🎙️ {listening===i?'Mendengarkan…':'Latihan bicara'}</button></div>{heard[i]&&<p className="speech-feedback">{heard[i]}</p>}
    {!quizMode&&!writingMode&&<><p><b>Arti:</b> {revealed[i]?item.meaning:'••••••••'}</p><button className="start-wide secondary" onClick={()=>setRevealed(v=>({...v,[i]:!v[i]}))}>{revealed[i]?'Sembunyikan arti':'Tampilkan arti'}</button><p><b>Contoh:</b> {item.example}</p><p className="activity-note">{item.note}</p></>}
    {quizMode&&<><p><b>Pilih arti yang benar:</b></p><div className="quiz-options">{choicesFor(item).map(option=><button key={option} className={checked[i]?(option===item.meaning?'correct':answer[i]===option?'incorrect':''):''} disabled={!!checked[i]} onClick={()=>setAnswer(v=>({...v,[i]:option}))}>{option}</button>)}</div><button className="start-wide" disabled={!answer[i]||!!checked[i]} onClick={()=>setChecked(v=>({...v,[i]:true}))}>Periksa jawaban</button>{checked[i]&&<p>{answer[i]===item.meaning?'Benar!':`Belum tepat. Jawaban: ${item.meaning}.`} {item.note}</p>}</>}
    {writingMode&&<><p><b>Tulis:</b> {item.jp}</p><input value={typed[i]||''} onChange={e=>setTyped(v=>({...v,[i]:e.target.value}))} placeholder="Ketik karakter atau kata di sini"/><p>{typed[i]===item.jp?'Tepat! Penulisan sesuai target.':'Coba tulis karakter/kata seperti contoh di atas.'}</p></>}
    <button className="start-wide" onClick={()=>onDone(`${activityName}-${i}`)} disabled={isDone}>Tandai materi ini dipelajari <Check/></button>
   </article>
  })}
  <p className="activity-note">Materi ini merupakan paket dasar pembelajaran. Untuk ujian resmi atau persyaratan kerja, cocokkan selalu dengan silabus dan informasi terbaru dari lembaga terkait.</p>
 </section>
}


const writingTargets = [
 {jp:'あ',reading:'a',hint:'Vokal a · Hiragana'},
 {jp:'い',reading:'i',hint:'Vokal i · Hiragana'},
 {jp:'う',reading:'u',hint:'Vokal u · Hiragana'},
 {jp:'え',reading:'e',hint:'Vokal e · Hiragana'},
 {jp:'お',reading:'o',hint:'Vokal o · Hiragana'},
 {jp:'ア',reading:'a',hint:'Vokal a · Katakana'},
 {jp:'カ',reading:'ka',hint:'Baris K · Katakana'},
 {jp:'日',reading:'にち・ひ',hint:'Kanji · hari / matahari'}
]
const kanaDatabaseRows = {
 hiragana:{
  gojuon:[['あ','い','う','え','お'],['か','き','く','け','こ'],['さ','し','す','せ','そ'],['た','ち','つ','て','と'],['な','に','ぬ','ね','の'],['は','ひ','ふ','へ','ほ'],['ま','み','む','め','も'],['や','','ゆ','','よ'],['ら','り','る','れ','ろ'],['わ','','','','を'],['ん','','','','']],
  dakuten:[['が','ぎ','ぐ','げ','ご'],['ざ','じ','ず','ぜ','ぞ'],['だ','ぢ','づ','で','ど'],['ば','び','ぶ','べ','ぼ'],['ぱ','ぴ','ぷ','ぺ','ぽ']],
  yoon:[['きゃ','きゅ','きょ'],['しゃ','しゅ','しょ'],['ちゃ','ちゅ','ちょ'],['にゃ','にゅ','にょ'],['ひゃ','ひゅ','ひょ'],['みゃ','みゅ','みょ'],['りゃ','りゅ','りょ'],['ぎゃ','ぎゅ','ぎょ'],['じゃ','じゅ','じょ'],['びゃ','びゅ','びょ'],['ぴゃ','ぴゅ','ぴょ']]
 },
 katakana:{
  gojuon:[['ア','イ','ウ','エ','オ'],['カ','キ','ク','ケ','コ'],['サ','シ','ス','セ','ソ'],['タ','チ','ツ','テ','ト'],['ナ','ニ','ヌ','ネ','ノ'],['ハ','ヒ','フ','ヘ','ホ'],['マ','ミ','ム','メ','モ'],['ヤ','','ユ','','ヨ'],['ラ','リ','ル','レ','ロ'],['ワ','','','','ヲ'],['ン','','','','']],
  dakuten:[['ガ','ギ','グ','ゲ','ゴ'],['ザ','ジ','ズ','ゼ','ゾ'],['ダ','ヂ','ヅ','デ','ド'],['バ','ビ','ブ','ベ','ボ'],['パ','ピ','プ','ペ','ポ']],
  yoon:[['キャ','キュ','キョ'],['シャ','シュ','ショ'],['チャ','チュ','チョ'],['ニャ','ニュ','ニョ'],['ヒャ','ヒュ','ヒョ'],['ミャ','ミュ','ミョ'],['リャ','リュ','リョ'],['ギャ','ギュ','ギョ'],['ジャ','ジュ','ジョ'],['ビャ','ビュ','ビョ'],['ピャ','ピュ','ピョ']]
 }
};
const kanaRomaji={
 'あ':'a','い':'i','う':'u','え':'e','お':'o','か':'ka','き':'ki','く':'ku','け':'ke','こ':'ko','さ':'sa','し':'shi','す':'su','せ':'se','そ':'so','た':'ta','ち':'chi','つ':'tsu','て':'te','と':'to','な':'na','に':'ni','ぬ':'nu','ね':'ne','の':'no','は':'ha','ひ':'hi','ふ':'fu','へ':'he','ほ':'ho','ま':'ma','み':'mi','む':'mu','め':'me','も':'mo','や':'ya','ゆ':'yu','よ':'yo','ら':'ra','り':'ri','る':'ru','れ':'re','ろ':'ro','わ':'wa','を':'wo','ん':'n',
 'が':'ga','ぎ':'gi','ぐ':'gu','げ':'ge','ご':'go','ざ':'za','じ':'ji','ず':'zu','ぜ':'ze','ぞ':'zo','だ':'da','ぢ':'ji','づ':'zu','で':'de','ど':'do','ば':'ba','び':'bi','ぶ':'bu','べ':'be','ぼ':'bo','ぱ':'pa','ぴ':'pi','ぷ':'pu','ぺ':'pe','ぽ':'po',
 'きゃ':'kya','きゅ':'kyu','きょ':'kyo','しゃ':'sha','しゅ':'shu','しょ':'sho','ちゃ':'cha','ちゅ':'chu','ちょ':'cho','にゃ':'nya','にゅ':'nyu','にょ':'nyo','ひゃ':'hya','ひゅ':'hyu','ひょ':'hyo','みゃ':'mya','みゅ':'myu','みょ':'myo','りゃ':'rya','りゅ':'ryu','りょ':'ryo','ぎゃ':'gya','ぎゅ':'gyu','ぎょ':'gyo','じゃ':'ja','じゅ':'ju','じょ':'jo','びゃ':'bya','びゅ':'byu','びょ':'byo','ぴゃ':'pya','ぴゅ':'pyu','ぴょ':'pyo'
};
function KanaDatabase({onBack}){
 const [script,setScript]=useState('hiragana'),[filter,setFilter]=useState('all'),[query,setQuery]=useState(''),[selected,setSelected]=useState(null),[replayKey,setReplayKey]=useState(0);
 const [learned,setLearned]=useState(()=>{try{const value=JSON.parse(localStorage.getItem('sj-kana-learned')||'[]');return Array.isArray(value)?value:[]}catch{return []}});
 const rows=kanaDatabaseRows[script],labels={gojuon:'Gojūon (huruf dasar)',dakuten:'Dakuon & Handakuon',yoon:'Yōon (huruf gabungan)'};
 const count=104, learnedCount=learned.filter(x=>x.startsWith(script+':')).length;
 const romaji=(ch)=>{const base=[...ch].map(c=>{const n=c.codePointAt(0);return n>=0x30a1&&n<=0x30f6?String.fromCodePoint(n-0x60):c}).join('');return kanaRomaji[base]||''};
 const speak=(ch)=>{if('speechSynthesis' in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(ch);u.lang='ja-JP';u.rate=.78;speechSynthesis.speak(u)}};
 const toggleLearned=(ch)=>{const key=script+':'+ch;setLearned(old=>{const next=old.includes(key)?old.filter(x=>x!==key):[...old,key];localStorage.setItem('sj-kana-learned',JSON.stringify(next));return next})};
 const groups=filter==='all'?['gojuon','dakuten','yoon']:[filter];
 const matches=(ch)=>!query||ch.includes(query)||romaji(ch).toLowerCase().includes(query.toLowerCase());
 const renderGroup=(group)=>{const data=rows[group];const flat=data.flat().filter(Boolean);if(!flat.some(matches))return null;const cols=group==='yoon'?['YA','YU','YO']:['A','I','U','E','O'];return <section className="kana-group" key={group}><header><b>{labels[group]}</b><span>{flat.length} huruf</span></header><div className={`kana-grid ${group==='yoon'?'yoon-grid':''}`}><div className="kana-column-labels">{cols.map((label,i)=><span key={label}>{label}</span>)}</div>{data.map((row,ri)=><div className="kana-row" key={ri}>{row.map((ch,ci)=>{const visible=ch&&matches(ch);return visible?<button key={ci} className={`kana-tile ${learned.includes(script+':'+ch)?'is-learned':''}`} onClick={()=>setSelected(ch)}><b>{ch}</b><small>{romaji(ch).toUpperCase()}</small></button>:<div key={ci} className="kana-empty" aria-hidden="true"/>})}</div>)}</div></section>};
 return <section className="kana-database"><header className="kana-top"><button onClick={onBack}>‹ Kembali</button><div><b>Database Huruf</b><small>Hiragana & Katakana · Semua huruf · suara · detail</small></div></header><div className="kana-content"><div className="kana-toolbar"><div className="kana-script"><button className={script==='hiragana'?'active':''} onClick={()=>{setScript('hiragana');setSelected(null)}}>Hiragana (ひらがな)</button><button className={script==='katakana'?'active':''} onClick={()=>{setScript('katakana');setSelected(null)}}>Katakana (カタカナ)</button></div><div className="kana-filters">{[['all','Semua'],['gojuon','Gojūon'],['dakuten','Dakuon'],['yoon','Yōon']].map(([v,l])=><button key={v} className={filter===v?'active':''} onClick={()=>setFilter(v)}>{l}</button>)}</div><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="⌕ Cari Romaji / Kana..." /></div><div className="kana-progress"><div><b>{learnedCount} dari {count} huruf hafal</b><span>{Math.round(learnedCount/count*100)}%</span></div><i><em style={{width:`${learnedCount/count*100}%`}}/></i></div>{groups.map(renderGroup)}</div>{selected&&(()=>{
 const base=[...selected].map(c=>{const n=c.codePointAt(0);return n>=0x30a1&&n<=0x30f6?String.fromCodePoint(n-0x60):c}).join('');
 const examples={あ:['あさ','asa','pagi'],い:['いえ','ie','rumah'],う:['うみ','umi','laut'],え:['えき','eki','stasiun'],お:['おかね','okane','uang'],か:['かさ','kasa','payung'],き:['きく','kiku','mendengar'],く:['くに','kuni','negara'],け:['けさ','kesa','pagi ini'],こ:['こえ','koe','suara'],さ:['さかな','sakana','ikan'],し:['しお','shio','garam'],す:['すし','sushi','sushi'],せ:['せかい','sekai','dunia'],そ:['そら','sora','langit'],た:['たまご','tamago','telur'],ち:['ちず','chizu','peta'],つ:['つき','tsuki','bulan'],て:['て','te','tangan'],と:['とけい','tokei','jam'],な:['なつ','natsu','musim panas'],に:['にく','niku','daging'],ぬ:['いぬ','inu','anjing'],ね:['ねこ','neko','kucing'],の:['のみもの','nomimono','minuman'],は:['はな','hana','bunga'],ひ:['ひと','hito','orang'],ふ:['ふね','fune','kapal'],へ:['へや','heya','kamar'],ほ:['ほし','hoshi','bintang'],ま:['まち','machi','kota'],み:['みず','mizu','air'],む:['むし','mushi','serangga'],め:['め','me','mata'],も:['もり','mori','hutan'],や:['やま','yama','gunung'],ゆ:['ゆき','yuki','salju'],よ:['よる','yoru','malam'],ら:['さくら','sakura','bunga sakura'],り:['りんご','ringo','apel'],る:['さる','saru','monyet'],れ:['れい','rei','contoh'],ろ:['ろく','roku','enam'],わ:['わに','wani','buaya'],を:['ほんを','hon o','partikel objek を'],ん:['ほん','hon','buku']};
 const detail=examples[base]||[selected,romaji(selected),'contoh bunyi'];
 const code=[...selected].reduce((a,c)=>a+c.codePointAt(0),0);
 const strokeParts=[...selected];
 const strokeSvgUrl=(ch)=>`https://raw.githubusercontent.com/parsimonhi/animCJK/master/svgsJaKana/${ch.codePointAt(0)}.svg`;
 const animationStyle={};
 const mnemonic=({あ:'Bayangkan bentuknya seperti seseorang membuka tangan lebar.',い:'Perhatikan dua garis tegak yang berdiri berdampingan.',う:'Amati lengkungan kecil di atas dan sapuan melengkung di bawah.',え:'Ingat bentuknya sebagai garis mendatar dengan lengkung turun.',お:'Perhatikan garis utama dan dua goresan kecil di sisi kanan.',か:'Amati garis tegak yang bertemu sapuan bersudut.',き:'Perhatikan dua garis mendatar dan lengkung tegaknya.',く:'Bentuknya seperti sudut terbuka yang mengarah ke kanan.',け:'Cari garis tegak panjang dan dua sapuan pendek di kanan.',こ:'Dua garis melengkung pendek tersusun bertingkat.',さ:'Perhatikan garis atas dan lengkung panjang di bawah.',し:'Satu sapuan melengkung turun seperti kait.',す:'Amati garis mendatar yang berlanjut menjadi lengkungan.',せ:'Garis tegak dan dua garis silang menjadi petunjuknya.',そ:'Perhatikan satu garis awal dan sapuan melengkung panjang.',た:'Garis silang dan lengkung bawah membentuk ciri khas.',ち:'Mulai dari garis atas, lalu ikuti lengkungan ke bawah.',つ:'Satu lengkungan seperti ombak kecil.',て:'Satu garis atas dilanjutkan sapuan melengkung.',と:'Garis pendek dan satu sapuan turun menjadi cirinya.',な:'Amati persilangan garis dan lengkungan di sisi kanan.',に:'Dua garis mendatar dengan satu garis tegak.',ぬ:'Cari lingkaran kecil pada ujung lengkungnya.',ね:'Perhatikan garis tegak yang berakhir seperti simpul.',の:'Satu lengkung melingkar tanpa sudut.',は:'Dua garis tegak dan lengkungan kecil di kanan.',ひ:'Satu lengkung besar yang berputar ke dalam.',ふ:'Titik-titik kecil berada di atas sapuan tengah.',へ:'Satu puncak tajam seperti atap.',ほ:'Mirip は, tetapi memiliki garis tambahan.',ま:'Dua garis mendatar di atas lengkung bawah.',み:'Dua lengkungan bertingkat membentuk alirannya.',む:'Perhatikan garis silang dan simpul lengkung di bawah.',め:'Satu lengkung berpotongan dengan sapuan diagonal.',も:'Dua garis mendatar bertemu garis lengkung.',や:'Tiga sapuan bertemu dalam bentuk bercabang.',ゆ:'Lingkaran tengah menjadi petunjuk utama.',よ:'Garis tegak dengan dua sapuan mendatar.',ら:'Satu sapuan awal diikuti lengkungan bawah.',り:'Dua sapuan tegak dengan bentuk berbeda.',る:'Lengkungan berakhir dengan putaran kecil.',れ:'Garis tegak berlanjut menjadi sapuan melengkung.',ろ:'Bentuk sudut terbuka dengan ujung melengkung.',わ:'Garis tegak dan lengkung lebar di bawah.',を:'Perhatikan susunan tiga sapuan yang saling terhubung.',ん:'Satu sapuan melengkung seperti gelombang.'})[base]||'Amati siluet karakter, titik awal, arah sapuan, dan bentuk akhir. Ulangi animasi untuk mengenali bentuknya.';
 return <KanaLearningPath script={script} selected={selected} romaji={romaji(selected)} detail={detail} mnemonic={mnemonic} learned={learned.includes(script+':'+selected)} onToggleLearned={()=>toggleLearned(selected)} onClose={()=>setSelected(null)} onSpeak={()=>speak(selected)} onReplay={()=>setReplayKey(k=>k+1)} replayKey={replayKey} strokeParts={strokeParts} strokeSvgUrl={strokeSvgUrl} warning={base==='し'?'Jangan tertukar dengan つ; し memiliki satu lengkungan tegak, sedangkan つ lebih mendatar.':base==='つ'?'Jangan tertukar dengan し; つ membentuk lengkungan mendatar seperti ombak.':'Bandingkan kemiringan, panjang garis, dan arah lengkung dengan karakter yang bentuknya mirip.'} />
})()}</section>
}

function KanaLearningPath({script,selected,romaji,detail,mnemonic,learned,onToggleLearned,onClose,onSpeak,onReplay,replayKey,strokeParts,strokeSvgUrl,warning}){
 const [stage,setStage]=useState(0),[checked,setChecked]=useState(false),[ink,setInk]=useState(false);
 const canvasRef=useRef(null),drawing=useRef(false),labels=['Kenali','Baca','Amati','Menulis'];
 const clearCanvas=()=>{const c=canvasRef.current;if(!c)return;c.getContext('2d').clearRect(0,0,c.width,c.height);setInk(false);setChecked(false)};
 const point=e=>{const r=canvasRef.current.getBoundingClientRect();return {x:(e.clientX-r.left)*canvasRef.current.width/r.width,y:(e.clientY-r.top)*canvasRef.current.height/r.height}};
 const startDraw=e=>{e.preventDefault();const c=canvasRef.current;if(!c)return;c.setPointerCapture(e.pointerId);const p=point(e),ctx=c.getContext('2d');ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineWidth=9;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#b51e63';drawing.current=true;setInk(true);setChecked(false)};
 const draw=e=>{if(!drawing.current)return;const p=point(e),ctx=canvasRef.current.getContext('2d');ctx.lineTo(p.x,p.y);ctx.stroke()};
 const shownWord=script==='katakana'?detail[0].replace(/[あ-ん]/g,c=>String.fromCodePoint(c.codePointAt(0)+0x60)):detail[0];
 return <div className="kana-path-back"><section className="kana-path">
  <header className="kana-path-header"><button onClick={onClose}>‹ Kembali</button><div><b>{script==='hiragana'?'Hiragana':'Katakana'} · Jalur Belajar</b><small>Belajar satu karakter secara bertahap</small></div><button className="kana-path-x" onClick={onClose}>×</button></header>
  <div className="kana-path-progress"><div className="kana-path-steps">{labels.map((l,i)=><div key={l} className={i===stage?'current':i<stage?'done':''}><span>{i<stage?'✓':i+1}</span><small>{l}</small></div>)}</div><div className="kana-path-track"><i style={{width:`${(stage+1)*25}%`}}/></div></div>
  <div className="kana-path-card"><div className="kana-path-kicker">{labels[stage].toUpperCase()} · {script==='hiragana'?'ひらがな':'カタカナ'}</div>
   {stage===0&&<><div className="kana-path-character">{selected}</div><h3>Kenali bentuk huruf</h3><p>{mnemonic}</p><div className="kana-path-tip">Perhatikan bentuk karakter dan ingat ciri khasnya sebelum melanjutkan.</div></>}
   {stage===1&&<><div className="kana-path-character">{selected}</div><h3>{romaji.toUpperCase()}</h3><p>Dibaca <b>{romaji}</b>. Dengarkan pelafalan, lalu tirukan dengan suara jelas.</p><button className="kana-path-secondary" onClick={onSpeak}>♫ Dengarkan pelafalan</button><div className="kana-path-tip">Contoh kata: <b>{shownWord}</b> · {detail[1]} · {detail[2]}</div></>}
   {stage===2&&<><div className="kana-path-stroke" key={`${selected}-${replayKey}`}>{strokeParts.map((part,i)=><div className="kana-path-glyph" key={part+i}><img src={strokeSvgUrl(part)} alt={`Animasi goresan ${part}`} onError={e=>{e.currentTarget.style.display='none';e.currentTarget.nextElementSibling.style.display='block'}}/><span>{part}</span></div>)}</div><h3>Amati urutan goresan</h3><p>{warning}</p><button className="kana-path-secondary" onClick={onReplay}>↻ Ulangi animasi</button><div className="kana-path-tip">Ikuti titik awal, arah sapuan, dan bentuk akhir setiap goresan.</div></>}
   {stage===3&&<><h3>Latihan menulis</h3><p>Tulis karakter di dalam kotak menggunakan jari atau mouse.</p><div className="kana-path-writing"><span>{selected}</span><canvas ref={canvasRef} width="600" height="440" onPointerDown={startDraw} onPointerMove={draw} onPointerUp={()=>drawing.current=false} onPointerCancel={()=>drawing.current=false}/></div><div className="kana-path-writing-actions"><button className="kana-path-secondary" onClick={clearCanvas}>Hapus & ulangi</button><button className="kana-path-secondary" onClick={()=>setChecked(true)} disabled={!ink}>Selesai latihan</button></div>{checked&&<div className="kana-path-tip">Latihan selesai. Bandingkan tulisanmu dengan contoh karakter di belakang kotak.</div>}</>}
  </div><footer className="kana-path-footer"><span>{stage+1} / 4 · {labels[stage]}</span>{stage<3?<button onClick={()=>setStage(v=>v+1)}>Lanjutkan →</button>:<button onClick={()=>{onToggleLearned();onClose()}}>{learned?'Selesai · Sudah hafal':'Tandai hafal & selesai'}</button>}</footer>
 </section></div>
}

function WritingPractice({onBack,onComplete}){
 const canvasRef=useRef(null), drawing=useRef(false), hasInk=useRef(false)
 const [targetIndex,setTargetIndex]=useState(0),[strokes,setStrokes]=useState(0),[feedback,setFeedback]=useState('')
 const target=writingTargets[targetIndex]
 const redrawGuide=()=>{
   const canvas=canvasRef.current;if(!canvas)return
   const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height
   ctx.clearRect(0,0,w,h)
   ctx.strokeStyle='rgba(142,112,91,.16)';ctx.lineWidth=2
   ctx.beginPath();ctx.moveTo(w/2,18);ctx.lineTo(w/2,h-18);ctx.moveTo(18,h/2);ctx.lineTo(w-18,h/2);ctx.stroke()
   ctx.setLineDash([7,7]);ctx.strokeStyle='rgba(142,112,91,.16)';ctx.beginPath();ctx.arc(w/2,h/2,Math.min(w,h)*.34,0,Math.PI*2);ctx.stroke();ctx.setLineDash([])
   ctx.font='230px "Noto Sans JP", "Yu Gothic", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='rgba(183,135,111,.22)';ctx.fillText(target.jp,w/2,h/2+8)
 }
 useEffect(()=>{redrawGuide();setStrokes(0);setFeedback('');hasInk.current=false},[targetIndex])
 const point=e=>{const c=canvasRef.current,r=c.getBoundingClientRect();return {x:(e.clientX-r.left)*c.width/r.width,y:(e.clientY-r.top)*c.height/r.height}}
 const start=e=>{e.preventDefault();const c=canvasRef.current;c.setPointerCapture?.(e.pointerId);const p=point(e);const ctx=c.getContext('2d');ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineWidth=13;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#714c3a';drawing.current=true;hasInk.current=true;setStrokes(n=>n+1)}
 const move=e=>{if(!drawing.current)return;const p=point(e),ctx=canvasRef.current.getContext('2d');ctx.lineTo(p.x,p.y);ctx.stroke()}
 const end=()=>{drawing.current=false}
 const clear=()=>{redrawGuide();setStrokes(0);setFeedback('');hasInk.current=false}
 const check=()=>{if(!hasInk.current){setFeedback('Mulai dengan menggambar karakter pada area latihan.');return}setFeedback('Latihan tersimpan. Bandingkan bentuk tulisanmu dengan panduan, lalu ulangi sampai bentuk dan urutan goresannya benar. Pemeriksaan bentuk otomatis belum diaktifkan.');}
 const speak=()=>{if(!('speechSynthesis'in window)){setFeedback('Audio Jepang tidak tersedia di browser ini.');return}window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(target.jp);u.lang='ja-JP';u.rate=.78;window.speechSynthesis.speak(u)}
 return <section className="simple-panel handwriting-panel">
  <button className="back" onClick={onBack}>← Kembali ke materi</button>
  <small>LATIHAN MENULIS · TULIS DENGAN JARI ATAU MOUSE</small>
  <h2>Latihan menulis karakter</h2>
  <p>Ikuti bentuk samar sebagai panduan. Gunakan jari pada layar sentuh atau mouse pada komputer.</p>
  <div className="writing-target-row"><button onClick={()=>setTargetIndex(i=>(i+writingTargets.length-1)%writingTargets.length)}>‹</button><div><b>{target.jp}</b><span>{target.reading} · {target.hint}</span></div><button onClick={()=>setTargetIndex(i=>(i+1)%writingTargets.length)}>›</button></div>
  <canvas ref={canvasRef} className="writing-canvas" width="520" height="520" onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onPointerLeave={end} aria-label="Area untuk menulis karakter Jepang"/>
  <div className="writing-actions"><button className="start-wide secondary" onClick={clear}>Hapus & ulangi</button><button className="start-wide secondary" onClick={speak}>🔊 Dengarkan</button></div>
  <p className="writing-hint">Goresan dibuat dengan tangan. Perhatikan proporsi dan urutan goresan pada panduan materi.</p>
  <button className="start-wide" onClick={check}>Periksa latihan</button>
  {feedback&&<p className="writing-feedback">{feedback}</p>}
  <button className="start-wide secondary" onClick={()=>setTargetIndex(i=>(i+1)%writingTargets.length)}>Karakter berikutnya →</button>
 </section>
}

function ModuleCard({m,done,onClick}){return <button className={`module-card ${m.color}`} onClick={onClick}><div className="module-icon">{m.icon}</div><div className="module-copy"><small>LANGKAH {m.step}</small><h3>{m.title}</h3><p>{m.desc}</p><div className="module-progress"><span style={{width:`${Math.min(100,done/Math.max(1,(studyContent[m.id]||[]).length)*100)}%`}}/></div><em>{done} / {(studyContent[m.id]||[]).length} dipelajari · {done?Math.round(done/(studyContent[m.id]||[]).length*100):0}%</em></div><span className="module-arrow">›</span></button>}
function LessonPage({item,index,done,onBack,onDone}){if(!item)return <section className="simple-panel"><button onClick={onBack}>Kembali</button><h2>Materi belum tersedia</h2></section>;return <section className="simple-panel"><button className="back" onClick={onBack}>← Kembali ke bab</button><small>PELAJARAN {index+1}</small><h2>{item[0]}</h2><h3>{item[1]}</h3><div className="lesson-example">{item[2]}</div><p>Pelajari contoh berikut, baca dengan suara pelan, lalu ulangi.</p><button className="start-wide" onClick={()=>{onDone();onBack()}}>{done?'Sudah selesai':'Tandai selesai'} <Check/></button></section>}
function QuizPage({index,score,chosen,finished,onAnswer,onNext,onRestart,onHome}){const q=questions[index];return <section className="simple-panel"><small>KUIS · {Math.min(index+1,questions.length)} / {questions.length}</small>{finished?<><h2>Kuis selesai!</h2><div className="big-score">{Math.round(score/questions.length*100)}%</div><p>Jawaban benar: {score} dari {questions.length}</p><button className="start-wide" onClick={onRestart}>Coba lagi</button><button className="start-wide secondary" onClick={onHome}>Beranda</button></>:<><div className="quiz-bar"><span style={{width:`${(index+1)/questions.length*100}%`}}/></div><h2>{q.q}</h2><div className="quiz-options">{q.opts.map(o=><button className={chosen&&o===q.a?'correct':''} disabled={!!chosen} key={o} onClick={()=>onAnswer(o)}>{o}</button>)}</div>{chosen&&<p>{q.why}</p>}<button className="start-wide" disabled={!chosen} onClick={onNext}>Lanjut <ChevronRight/></button></>}</section>}
createRoot(document.getElementById('root')).render(<App/>)
