import React, { useEffect, useState } from 'react'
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
 const [quizIndex,setQuizIndex]=useState(0),[score,setScore]=useState(0),[chosen,setChosen]=useState(''),[finished,setFinished]=useState(false),[writing,setWriting]=useState(''),[wordOrder,setWordOrder]=useState([])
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
 const total=modules.reduce((n,m)=>n+(lessonData[m.id]?.length||0),0),progress=Math.round(done.length/total*100)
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
    <div className="section-title"><span>PILIH PEMBELAJARAN</span><small>10 langkah belajar</small></div><section className="module-grid">{modules.map(m=><ModuleCard key={m.id} m={m} done={done.filter(x=>x.startsWith(m.id+'-')).length} onClick={()=>openModule(m.id)}/>)}</section>
   </>}
   {page==='module'&&<ModuleDetail active={current} done={done} progress={progress} onBack={()=>setPage('home')} onLesson={()=>{setQuizIndex(0);setPage('lesson')}} onQuiz={startQuiz} onWriting={()=>setPage('writing')} onArrange={()=>setPage('arrange')} onNotice={setNotice} />}
   {page==='lesson'&&<LessonPage item={(lessonData[active]||[])[quizIndex]} index={quizIndex} done={done.includes(`${active}-${quizIndex}`)} onBack={()=>setPage('module')} onDone={()=>markDone(`${active}-${quizIndex}`)}/>}
   {page==='practice'&&<section className="simple-panel"><h2>Ruang latihan</h2><p>Asah kemampuanmu melalui latihan singkat.</p><button className="start-wide" onClick={startQuiz}>Mulai kuis <ChevronRight/></button><button className="start-wide secondary" onClick={()=>setPage('writing')}>Latihan menulis</button><button className="start-wide secondary" onClick={()=>setPage('arrange')}>Susun kalimat</button></section>}
   {page==='quiz'&&<QuizPage index={quizIndex} score={score} chosen={chosen} finished={finished} onAnswer={answer} onNext={next} onRestart={startQuiz} onHome={()=>setPage('home')}/>}
   {page==='writing'&&<section className="simple-panel"><h2>Latihan menulis</h2><div className="big-kana">あ</div><input value={writing} onChange={e=>setWriting(e.target.value)} placeholder="Ketik karakter あ"/><button className="start-wide" onClick={()=>setNotice(writing==='あ'?'Benar!':'Coba lagi.')}>Periksa jawaban</button></section>}
   {page==='arrange'&&<section className="simple-panel"><h2>Susun kalimat</h2><p>“Saya adalah pelajar.”</p><div className="word-bank">{wordOrder.map((w,i)=><button key={i} onClick={()=>setWordOrder(a=>a.filter((_,j)=>j!==i))}>{w} ×</button>)}</div><div className="word-bank">{['わたしは','学生','です'].filter(w=>!wordOrder.includes(w)).map(w=><button key={w} onClick={()=>setWordOrder(a=>[...a,w])}>{w}</button>)}</div><button className="start-wide" onClick={()=>setNotice(wordOrder.join('')==='わたしは学生です'?'Benar!':'Urutkan kembali.')}>Periksa jawaban</button></section>}
   {page==='progress'&&<section className="simple-panel"><h2>Progres belajar</h2><div className="ring large-ring" style={{'--pct':`${progress}%`}}><b>{progress}%</b></div><p>{done.length} materi selesai dari {total} materi contoh yang tersedia.</p></section>}
  </main>
  <nav className="bottom-nav"><button className={page==='home'?'selected':''} onClick={()=>setPage('home')}><Home/><span>Beranda</span></button><button className={['module','lesson'].includes(page)?'selected':''} onClick={()=>setPage('module')}><BookOpen/><span>Bab</span></button><button onClick={()=>setShowTheme(true)}><Palette/><span>Tema</span></button></nav>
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
function ModuleDetail({active,done,progress,onBack,onLesson,onQuiz,onWriting,onArrange,onNotice}){
 const d=moduleDetails[active?.id]||moduleDetails.kana
 const completed=done.filter(x=>x.startsWith((active?.id||'kana')+'-')).length
 const count=lessonData[active?.id]?.length||0
 const pct=count?Math.round(completed/count*100):0
 const cards=(items,kind)=><div className="detail-card-grid">{items.map((item,i)=><button className="detail-action-card" key={item[0]} onClick={()=>{if(kind==='learn'&&i===0)onLesson();else if(item[0].toLowerCase().includes('tulis')||item[0].toLowerCase().includes('goresan'))onWriting();else if(item[0].toLowerCase().includes('susun'))onArrange();else if(kind==='practice'||item[0].toLowerCase().includes('kuis'))onQuiz();else onNotice(`${item[0]} akan dibuka pada materi berikutnya.`)}}><span className="detail-symbol">{item[3]}</span><b>{item[0]}</b><small>{item[1]}</small><em>{item[2]}</em></button>)}</div>
 return <div className="module-detail"><section className="detail-hero"><div className="detail-hero-top"><button onClick={onBack}>‹ Kembali</button><span>✿ Dihafal: {completed}/{count||d.count}</span></div><h1>{active?.title||'Materi'}</h1><p>{d.desc}</p><div className="detail-chips">{d.chips.map(x=><span key={x}>{x}</span>)}</div></section>
 <div className="detail-stats"><div><b>{completed}</b><small>{d.stats[0]}</small></div><div><b>{completed*10}</b><small>{d.stats[1]}</small></div><div><b>{completed?2:1}</b><small>{d.stats[2]}</small></div></div>
 <button className="detail-start" onClick={onLesson}><span>▶</span><b>Mulai Belajar<small>Jalur belajar · langkah demi langkah</small></b></button>
 <section className="detail-progress"><h3>PROGRES MATERI</h3><div className="detail-progress-line"><b>{active?.title}</b><span>{completed} / {count||d.count}</span></div><div className="detail-track"><i style={{width:`${pct}%`}}/></div><div className="detail-progress-line"><b>Target pembelajaran</b><span>{pct}%</span></div><div className="detail-track"><i style={{width:`${pct}%`}}/></div></section>
 <section className="detail-section"><h3>BELAJAR</h3>{cards(d.learn,'learn')}</section>
 <section className="detail-section"><h3>LATIHAN & GAME</h3>{cards(d.practice,'practice')}<p className="detail-footnote">Latihan secara bertahap untuk memperkuat pemahaman dan ingatanmu.</p></section>
 <button className="detail-certificate" onClick={()=>onNotice('Selesaikan materi untuk melihat progres dan sertifikat.')}>📊 Progres & Sertifikat Khatam</button>
 <section className="detail-guide"><h3>PETUNJUK</h3><ul><li>Mulai dari Jalur Belajar untuk mengikuti urutan materi.</li><li>Buka Database untuk melihat materi, penjelasan, dan contoh.</li><li>Latihan secara rutin melalui Kuis dan Game agar kemampuan semakin kuat.</li></ul></section>
 <p className="detail-saved">Progres tersimpan otomatis di perangkat ini.</p></div>
}

function ModuleCard({m,done,onClick}){return <button className={`module-card ${m.color}`} onClick={onClick}><div className="module-icon">{m.icon}</div><div className="module-copy"><small>LANGKAH {m.step}</small><h3>{m.title}</h3><p>{m.desc}</p><div className="module-progress"><span style={{width:`${Math.min(100,done/Math.max(1,(lessonData[m.id]||[]).length)*100)}%`}}/></div><em>{done} / {(lessonData[m.id]||[]).length} dipelajari · {done?Math.round(done/(lessonData[m.id]||[]).length*100):0}%</em></div><span className="module-arrow">›</span></button>}
function LessonPage({item,index,done,onBack,onDone}){if(!item)return <section className="simple-panel"><button onClick={onBack}>Kembali</button><h2>Materi belum tersedia</h2></section>;return <section className="simple-panel"><button className="back" onClick={onBack}>← Kembali ke bab</button><small>PELAJARAN {index+1}</small><h2>{item[0]}</h2><h3>{item[1]}</h3><div className="lesson-example">{item[2]}</div><p>Pelajari contoh berikut, baca dengan suara pelan, lalu ulangi.</p><button className="start-wide" onClick={()=>{onDone();onBack()}}>{done?'Sudah selesai':'Tandai selesai'} <Check/></button></section>}
function QuizPage({index,score,chosen,finished,onAnswer,onNext,onRestart,onHome}){const q=questions[index];return <section className="simple-panel"><small>KUIS · {Math.min(index+1,questions.length)} / {questions.length}</small>{finished?<><h2>Kuis selesai!</h2><div className="big-score">{Math.round(score/questions.length*100)}%</div><p>Jawaban benar: {score} dari {questions.length}</p><button className="start-wide" onClick={onRestart}>Coba lagi</button><button className="start-wide secondary" onClick={onHome}>Beranda</button></>:<><div className="quiz-bar"><span style={{width:`${(index+1)/questions.length*100}%`}}/></div><h2>{q.q}</h2><div className="quiz-options">{q.opts.map(o=><button className={chosen&&o===q.a?'correct':''} disabled={!!chosen} key={o} onClick={()=>onAnswer(o)}>{o}</button>)}</div>{chosen&&<p>{q.why}</p>}<button className="start-wide" disabled={!chosen} onClick={onNext}>Lanjut <ChevronRight/></button></>}</section>}
createRoot(document.getElementById('root')).render(<App/>)
