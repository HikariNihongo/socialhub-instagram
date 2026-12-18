import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LayoutDashboard, Users, CalendarDays, Lightbulb, Settings, Plus, Search, MoreHorizontal, Instagram, ArrowUpRight, CheckCircle2, Clock3, Trash2, Menu, X, Sparkles } from 'lucide-react';
import './style.css';

const seedAccounts = [
  { id: 1, name: 'Akun Utama', handle: '@akunutama', status: 'Aktif', followers: '2.4K', note: 'Brand utama' },
  { id: 2, name: 'Akun Kreator', handle: '@kreatorharian', status: 'Perlu konten', followers: '860', note: 'Konten harian' },
];
const seedPosts = [
  { id: 1, title: 'Perkenalan brand', channel: 'Akun Utama', date: '2026-12-20', status: 'Terjadwal' },
  { id: 2, title: 'Tips singkat minggu ini', channel: 'Akun Kreator', date: '2026-12-22', status: 'Ide' },
];
function load(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
function App() {
 const [tab,setTab]=useState('Ringkasan');
 const [accounts,setAccounts]=useState(()=>load('sh_accounts',seedAccounts));
 const [posts,setPosts]=useState(()=>load('sh_posts',seedPosts));
 const [query,setQuery]=useState('');
 const [showAdd,setShowAdd]=useState(false);
 const [name,setName]=useState('');
 const [handle,setHandle]=useState('');
 const [toast,setToast]=useState('');
 const [mobileOpen,setMobileOpen]=useState(false);
 const saveAccounts=(v)=>{setAccounts(v);localStorage.setItem('sh_accounts',JSON.stringify(v));};
 const savePosts=(v)=>{setPosts(v);localStorage.setItem('sh_posts',JSON.stringify(v));};
 const filtered=useMemo(()=>accounts.filter(a=>(a.name+' '+a.handle).toLowerCase().includes(query.toLowerCase())),[accounts,query]);
 const notify=(s)=>{setToast(s);setTimeout(()=>setToast(''),2200)};
 const addAccount=(e)=>{e.preventDefault(); if(!name.trim()||!handle.trim())return; saveAccounts([...accounts,{id:Date.now(),name:name.trim(),handle:handle.startsWith('@')?handle:'@'+handle,status:'Aktif',followers:'—',note:'Akun dikelola'}]);setName('');setHandle('');setShowAdd(false);notify('Akun ditambahkan');};
 const removeAccount=(id)=>{saveAccounts(accounts.filter(a=>a.id!==id));notify('Akun dihapus dari daftar');};
 const nav=[['Ringkasan',LayoutDashboard],['Akun',Users],['Kalender konten',CalendarDays],['Ide konten',Lightbulb],['Pengaturan',Settings]];
 return <div className="app">
  <aside className={'sidebar '+(mobileOpen?'open':'')}>
   <div className="brand"><div className="brand-mark"><Instagram size={21}/></div><div><b>SocialHub</b><small>CREATOR WORKSPACE</small></div><button className="close-nav" onClick={()=>setMobileOpen(false)}><X/></button></div>
   <div className="workspace-label">WORKSPACE</div>
   <nav>{nav.map(([label,Icon])=><button key={label} className={'nav-item '+(tab===label?'active':'')} onClick={()=>{setTab(label);setMobileOpen(false)}}><Icon size={18}/><span>{label}</span>{label==='Akun'&&<em>{accounts.length}</em>}</button>)}</nav>
   <div className="sidebar-bottom"><div className="help-card"><Sparkles size={17}/><b>Bangun konsistensi</b><p>Rencanakan konten lebih teratur setiap minggu.</p></div><div className="profile"><div className="avatar">H</div><div><b>Hikari Workspace</b><small>Personal plan</small></div><MoreHorizontal size={19}/></div></div>
  </aside>
  {mobileOpen&&<div className="scrim" onClick={()=>setMobileOpen(false)}/>}
  <main className="main">
   <header className="topbar"><button className="mobile-menu" onClick={()=>setMobileOpen(true)}><Menu/></button><div className="crumb">Workspace <span>/</span> <b>{tab}</b></div><div className="top-actions"><span className="live-dot"/> Semua perubahan tersimpan <div className="mini-avatar">H</div></div></header>
   <div className="content">
    <div className="welcome"><div><div className="eyebrow">JUMAT, 18 DESEMBER 2026</div><h1>{tab==='Ringkasan'?'Selamat datang kembali 👋':tab}</h1><p>{tab==='Ringkasan'?'Pantau akun dan rencanakan konten Instagram dari satu tempat.':'Kelola aktivitas workspace SocialHub kamu.'}</p></div><button className="primary" onClick={()=>{setTab('Kalender konten');setShowAdd(false)}}><Plus size={17}/> Rencanakan konten</button></div>
    {tab==='Ringkasan'&&<>
     <section className="stats"><div className="stat"><span>Total akun</span><b>{accounts.length}</b><small><Users size={14}/> Akun dalam workspace</small></div><div className="stat"><span>Konten direncanakan</span><b>{posts.length}</b><small><CalendarDays size={14}/> Ide dan jadwal</small></div><div className="stat"><span>Siap dipublikasikan</span><b>{posts.filter(p=>p.status==='Terjadwal').length}</b><small><CheckCircle2 size={14}/> Status terjadwal</small></div></section>
     <div className="section-grid"><section className="panel accounts-panel"><div className="panel-head"><div><h2>Akun yang dikelola</h2><p>Daftar akun yang kamu kelola secara manual.</p></div><button className="text-btn" onClick={()=>setTab('Akun')}>Lihat semua <ArrowUpRight size={15}/></button></div><div className="account-list">{accounts.slice(0,4).map(a=><div className="account-row" key={a.id}><div className="ig-avatar"><Instagram size={19}/></div><div className="account-info"><b>{a.name}</b><small>{a.handle}</small></div><span className="status">{a.status}</span><b className="followers">{a.followers}</b></div>)}{accounts.length===0&&<div className="empty">Belum ada akun. Tambahkan akun yang kamu kelola.</div>}</div><button className="add-line" onClick={()=>{setTab('Akun');setShowAdd(true)}}><Plus size={16}/> Tambah akun</button></section>
     <section className="panel schedule-panel"><div className="panel-head"><div><h2>Konten berikutnya</h2><p>Rencana publikasi terdekat.</p></div><CalendarDays size={19} className="muted"/></div>{posts.slice().sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4).map(p=><div className="post-row" key={p.id}><div className="date-box"><b>{p.date.slice(8,10)}</b><small>{new Date(p.date+'T00:00:00').toLocaleDateString('id-ID',{month:'short'})}</small></div><div className="post-info"><b>{p.title}</b><small>{p.channel}</small></div><span className={'pill '+(p.status==='Terjadwal'?'scheduled':'idea')}>{p.status}</span></div>)}{posts.length===0&&<div className="empty">Belum ada rencana konten.</div>}<button className="add-line" onClick={()=>setTab('Kalender konten')}><Plus size={16}/> Buat rencana konten</button></section></div>
     <section className="tip-banner"><div className="tip-icon"><Lightbulb/></div><div><b>Tips untuk pertumbuhan yang sehat</b><p>Bangun audiens melalui konten konsisten, interaksi autentik, dan analisis performa. Hindari pembelian followers atau aktivitas otomatis yang melanggar aturan platform.</p></div></section>
    </>}
    {tab==='Akun'&&<section className="panel full-panel"><div className="panel-head"><div><h2>Daftar akun</h2><p>Catat akun Instagram yang kamu miliki atau kelola dengan izin.</p></div><button className="primary" onClick={()=>setShowAdd(!showAdd)}><Plus size={17}/> Tambah akun</button></div>{showAdd&&<form className="add-form" onSubmit={addAccount}><input value={name} onChange={e=>setName(e.target.value)} placeholder="Nama akun" required/><input value={handle} onChange={e=>setHandle(e.target.value)} placeholder="@username" required/><button className="primary">Simpan akun</button></form>}<div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari akun..."/></div><div className="account-list">{filtered.map(a=><div className="account-row" key={a.id}><div className="ig-avatar"><Instagram size={19}/></div><div className="account-info"><b>{a.name}</b><small>{a.handle} · {a.note}</small></div><span className="status">{a.status}</span><b className="followers">{a.followers}</b><button className="icon-btn" aria-label="Hapus akun" onClick={()=>removeAccount(a.id)}><Trash2 size={16}/></button></div>)}{filtered.length===0&&<div className="empty">Tidak ada akun yang cocok.</div>}</div></section>}
    {tab==='Kalender konten'&&<section className="panel full-panel"><div className="panel-head"><div><h2>Kalender konten</h2><p>Atur ide dan tanggal publikasi. Publikasi dilakukan secara manual.</p></div><button className="primary" onClick={()=>{const title=prompt('Judul konten?');if(title?.trim()){const date=prompt('Tanggal (YYYY-MM-DD)', '2026-12-25')||'2026-12-25';savePosts([...posts,{id:Date.now(),title:title.trim(),channel:accounts[0]?.name||'Akun utama',date,status:'Ide'}]);notify('Ide konten ditambahkan')}}}><Plus size={17}/> Tambah ide</button></div>{posts.length===0?<div className="empty">Belum ada ide konten.</div>:posts.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(p=><div className="post-row roomy" key={p.id}><div className="date-box"><b>{p.date.slice(8,10)}</b><small>{new Date(p.date+'T00:00:00').toLocaleDateString('id-ID',{month:'short'})}</small></div><div className="post-info"><b>{p.title}</b><small>{p.channel} · {p.date}</small></div><span className={'pill '+(p.status==='Terjadwal'?'scheduled':'idea')}>{p.status}</span><button className="icon-btn" onClick={()=>savePosts(posts.filter(x=>x.id!==p.id))}><Trash2 size={16}/></button></div>)}</section>}
    {tab==='Ide konten'&&<div className="idea-grid">{[['Behind the scenes','Tunjukkan proses di balik produk atau aktivitas.'],['Tips singkat','Bagikan satu tips praktis dalam format carousel.'],['Cerita komunitas','Sorot pengalaman atau pertanyaan audiens.'],['FAQ','Jawab pertanyaan yang sering muncul.'],['Sebelum & sesudah','Tampilkan perubahan dengan konteks yang jujur.'],['Mitos vs fakta','Luruskan kesalahpahaman di niche kamu.']].map(([t,d])=><div className="panel idea-card" key={t}><div className="idea-symbol"><Lightbulb size={19}/></div><h3>{t}</h3><p>{d}</p><button className="text-btn" onClick={()=>{savePosts([...posts,{id:Date.now(),title:t,channel:accounts[0]?.name||'Akun utama',date:'2026-12-25',status:'Ide'}]);notify('Ide disimpan ke kalender')}}>Simpan ke kalender <ArrowUpRight size={15}/></button></div>)}</div>}
    {tab==='Pengaturan'&&<section className="panel full-panel"><h2>Pengaturan workspace</h2><p className="muted-copy">SocialHub versi awal menyimpan daftar akun dan ide konten di penyimpanan browser perangkat ini.</p><div className="setting-row"><div><b>Data lokal</b><p>Data tidak tersinkron otomatis ke perangkat lain.</p></div><button className="secondary" onClick={()=>{if(confirm('Hapus seluruh data lokal SocialHub di perangkat ini?')){localStorage.removeItem('sh_accounts');localStorage.removeItem('sh_posts');setAccounts(seedAccounts);setPosts(seedPosts);notify('Data lokal direset')}}}>Reset data</button></div><div className="setting-row"><div><b>Integrasi Instagram</b><p>Belum terhubung. Integrasi resmi memerlukan Meta app, izin, dan backend aman.</p></div><span className="pill idea">Belum aktif</span></div><div className="setting-row"><div><b>Keamanan</b><p>Jangan masukkan password Instagram atau token rahasia ke aplikasi ini.</p></div><CheckCircle2 color="#45bd91"/></div></section>}
    <footer>SocialHub <span>•</span> Workspace untuk perencanaan konten yang autentik.</footer>
   </div>
  </main>
  {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
