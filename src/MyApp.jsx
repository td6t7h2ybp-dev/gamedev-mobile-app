import React, { useState, useEffect } from 'react';
import { Menu, X, Search, ChevronRight, ChevronLeft, Bell, Heart, MessageCircle, Award, User, BookOpen, Compass, Grid, Star, Play, Clock, Shield, HelpCircle, CreditCard, LogIn, TrendingUp, Folder, Wrench, Eye, Users, Zap, Target, Rocket, Monitor, Code, Palette, Download, Lock, Mail, Key, Check, Bookmark, BarChart3, Trophy, Send, ThumbsUp, Filter, Home as HomeIcon, Settings as SettingsIcon } from 'lucide-react';
// import heroImg from './hero_studio.png';
// import courseUe5 from './course_ue5.png';
// import courseUnity from './course_unity2d.png';
// import communityImg from './community_scene.png';
// import projectsImg from './projects_showcase.png';
// import certificatesImg from './certificates_scene.png';
// import onboardingImg from './onboarding_welcome.png';
// import subscriptionImg from './subscription_premium.png';
// import categoriesImg from './categories_banner.png';

const G = { background: 'rgba(16,40,28,0.45)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid rgba(16,185,129,0.12)', borderRadius: 20 };
const P = { padding: '14px 24px', background: 'linear-gradient(135deg,#059669,#34d399)', color: '#022c22', border: 'none', borderRadius: 14, fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: "'Outfit',sans-serif", boxShadow: '0 4px 20px rgba(16,185,129,0.25)', width: '100%', textAlign: 'center' };
const GH = { ...P, background: 'rgba(255,255,255,0.04)', color: '#f0fdf4', border: '1.5px solid rgba(16,185,129,0.25)', boxShadow: 'none' };
const A = '#34d399';
const COURSES = [
    { id: 1, title: 'Unreal Engine 5 : Jeu de tir', engine: 'UE5', level: 'Avance', lessons: 22, img: courseUe5, desc: 'Creez un FPS complet avec UE5.', price: '12,000 DNT', rating: 4.8, students: 1250, duration: '40h', chapters: ['Introduction a UE5', 'Blueprints', 'Level Design', 'Combat', 'IA ennemie', 'Publication'] },
    { id: 2, title: 'Developpement 2D avec Unity', engine: 'Unity', level: 'Debutant', lessons: 15, img: courseUnity, desc: 'Construisez un platformer 2D complet.', price: '8,500 DNT', rating: 4.9, students: 2100, duration: '25h', chapters: ['Setup Unity 2D', 'Sprites', 'Physique 2D', 'Mecaniques', 'UI du jeu', 'Deploiement'] },
    { id: 3, title: 'Fondamentaux du C#', engine: 'C#', level: 'Intermediaire', lessons: 73, img: null, desc: 'Maitrisez C# pour le game dev.', price: '10,000 DNT', rating: 4.7, students: 890, duration: '55h', chapters: ['Variables', 'Conditions', 'POO', 'Heritage', 'Patterns', 'Projet final'] },
    { id: 4, title: 'IA avancee pour Godot', engine: 'Godot', level: 'Intermediaire', lessons: 30, img: null, desc: 'Systemes d\'IA complexes dans Godot.', price: '11,000 DNT', rating: 4.6, students: 650, duration: '35h', chapters: ['Intro IA', 'Pathfinding', 'Behaviour Trees', 'FSM', 'IA groupe', 'Boss AI'] },
    { id: 5, title: 'Animation 3D avec Blender', engine: 'Blender', level: 'Avance', lessons: 45, img: null, desc: 'Modelisation et animation 3D pour jeux.', price: '14,000 DNT', rating: 4.8, students: 780, duration: '50h', chapters: ['Interface', 'Modelisation', 'UV Mapping', 'Rigging', 'Animation', 'Export'] },
    { id: 6, title: 'Gameplay Design Avance', engine: 'Unity', level: 'Intermediaire', lessons: 28, img: null, desc: 'Concevez des mecaniques engageantes.', price: '9,500 DNT', rating: 4.5, students: 520, duration: '30h', chapters: ['Principes', 'Mecaniques', 'Equilibrage', 'Level design', 'Playtesting', 'Iteration'] }
];
const PATHS = [
    { id: 1, title: 'Debutant : Vos premiers jeux', desc: 'Apprenez les fondamentaux et creez votre premier jeu 2D', ct: 5, duration: '60h', skills: ['Unity basics', 'C# intro', '2D sprites', 'Game logic'] },
    { id: 2, title: 'Intermediaire : 3D & Gameplay', desc: 'Maitrisez la 3D, l\'IA et le game design avance', ct: 8, duration: '120h', skills: ['3D modeling', 'AI systems', 'Shaders', 'Networking'] },
    { id: 3, title: 'Avance : Studio professionnel', desc: 'Apprenez comme dans un studio AAA', ct: 12, duration: '200h', skills: ['UE5 mastery', 'Pipeline', 'Optimization', 'Shipping'] },
    { id: 4, title: 'Specialise : VR & Metaverse', desc: 'Explorez les technologies emergentes', ct: 6, duration: '80h', skills: ['VR dev', 'XR interaction', 'Spatial audio', 'Multiplayer VR'] }
];
const TOOLS = [
    { name: 'Unity', desc: 'Moteur 2D & 3D polyvalent', status: 'Populaire', features: ['Multiplateforme', 'Asset Store', 'Visual Scripting', '2D & 3D'] },
    { name: 'Unreal Engine', desc: 'Moteur AAA puissant', status: 'Avance', features: ['Nanite', 'Lumen', 'Blueprints', 'MetaHuman'] },
    { name: 'Godot', desc: 'Moteur open-source leger', status: 'Debutant', features: ['GDScript', 'Open source', 'Leger', '2D excellent'] },
    { name: 'Blender', desc: 'Suite 3D professionnelle', status: 'Expert', features: ['Modelisation', 'Sculpt', 'Animation', 'Rendering'] },
    { name: 'Aseprite', desc: 'Pixel art et animation', status: 'Art', features: ['Pixel art', 'Animation', 'Tilemap', 'Palette'] },
    { name: 'VS Code', desc: 'Editeur de code', status: 'Dev', features: ['Extensions', 'Debug', 'Git', 'IntelliSense'] }
];
const CATS = ['Moteurs de jeu', 'Programmation', 'Art 2D', 'Modelisation 3D', 'Game Design', 'Audio', 'Animation', 'Niveau debutant'];

function SH({ title, subtitle, onBack }) {
    return (<div style={{ padding: '32px 16px 20px', textAlign: 'center', background: 'linear-gradient(180deg,rgba(16,185,129,0.06),rgba(10,15,10,0.95))', borderBottom: '1px solid rgba(16,185,129,0.1)', position: 'relative' }}>
        {onBack && <button onClick={onBack} style={{ position: 'absolute', left: 12, top: 36, background: 'none', border: 'none', cursor: 'pointer', color: A, display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600, fontFamily: "'Inter',sans-serif" }}><ChevronLeft size={20} />Retour</button>}
        <h1 style={{ fontSize: 28, fontWeight: 800, color: '#f0fdf4', fontFamily: "'Outfit',sans-serif", marginBottom: 6 }}>{title}</h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{subtitle}</p>
    </div>);
}

function Img({ src, h = 180, style = {} }) {
    return <div style={{ position: 'relative', width: '100%', height: h, overflow: 'hidden', borderRadius: '20px 20px 0 0', ...style }}>
        <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(10,15,10,0.7) 0%,transparent 60%)' }} />
    </div>;
}

export default function GameDevMobileApp() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('home');
    const [screen, setScreen] = useState(null);
    const [sd, setSd] = useState(null);
    const [stats, setStats] = useState({ students: 0, experience: 0, courses: 0 });

    useEffect(() => {
        if (!document.getElementById('gd-fonts')) { const l = document.createElement('link'); l.id = 'gd-fonts'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Outfit:wght@400;500;600;700;800&display=swap'; document.head.appendChild(l); }
        if (!document.getElementById('gd-kf')) {
            const s = document.createElement('style'); s.id = 'gd-kf'; s.textContent = `
@keyframes btnGlow{0%,100%{box-shadow:0 4px 24px rgba(16,185,129,0.25)}50%{box-shadow:0 4px 40px rgba(16,185,129,0.5),0 0 80px rgba(16,185,129,0.12)}}
@keyframes pulseGlow{0%,100%{opacity:0.4;filter:blur(40px)}50%{opacity:0.7;filter:blur(60px)}}
@keyframes fadeInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes floatUp{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
*::-webkit-scrollbar{display:none}`; document.head.appendChild(s);
        }
    }, []);

    useEffect(() => {
        const t = { students: 2000000, experience: 10, courses: 50 }, dur = 1500, start = Date.now();
        const anim = () => { const p = Math.min((Date.now() - start) / dur, 1); setStats({ students: Math.floor(t.students * p), experience: Math.floor(t.experience * p), courses: Math.floor(t.courses * p) }); if (p < 1) requestAnimationFrame(anim); };
        setTimeout(anim, 300);
    }, []);

    const nav = (tab) => { setActiveTab(tab); setScreen(null); setSd(null); setMenuOpen(false); window.scrollTo(0, 0); };
    const open = (s, d) => { setScreen(s); setSd(d); setMenuOpen(false); window.scrollTo(0, 0); };
    const back = () => { setScreen(null); setSd(null); window.scrollTo(0, 0); };

    const renderContent = () => {
        if (screen) {
            const p = { onBack: back, data: sd, open, nav };
            switch (screen) {
                case 'courseDetail': return <CourseDetailView {...p} />;
                case 'pathDetail': return <PathDetailView {...p} />;
                case 'toolDetail': return <ToolDetailView {...p} />;
                case 'categories': return <CategoriesView {...p} />;
                case 'search': return <SearchView {...p} />;
                case 'settings': return <SettingsView {...p} />;
                case 'notifications': return <NotificationsView {...p} />;
                case 'messages': return <MessagesView {...p} />;
                case 'saved': return <SavedView {...p} />;
                case 'progress': return <ProgressView {...p} />;
                case 'certificates': return <CertificatesView {...p} />;
                case 'community': return <CommunityView {...p} />;
                case 'projects': return <ProjectsView {...p} />;
                case 'subscription': return <SubscriptionView {...p} />;
                case 'auth': return <AuthView {...p} />;
                case 'onboarding': return <OnboardingView {...p} />;
                case 'help': return <HelpView {...p} />;
                default: return null;
            }
        }
        switch (activeTab) {
            case 'courses': return <CoursesView open={open} />;
            case 'paths': return <PathsView open={open} />;
            case 'tools': return <ToolsView open={open} />;
            case 'profile': return <ProfileView open={open} nav={nav} />;
            default: return <HomeView stats={stats} open={open} nav={nav} />;
        }
    };

    const menuItems = [{ label: 'Accueil', id: 'home' }, { label: 'Cours', id: 'courses' }, { label: 'Parcours', id: 'paths' }, { label: 'Outils', id: 'tools' }, { label: 'Communaute', screen: 'community' }, { label: 'Projets', screen: 'projects' }, { label: 'Categories', screen: 'categories' }];
    const tabs = [{ id: 'home', Icon: HomeIcon, label: 'Accueil' }, { id: 'courses', Icon: BookOpen, label: 'Cours' }, { id: 'paths', Icon: Compass, label: 'Parcours' }, { id: 'tools', Icon: Wrench, label: 'Outils' }, { id: 'profile', Icon: User, label: 'Profil' }];

    return (
        <div style={{ fontFamily: "'Inter',-apple-system,sans-serif", background: 'linear-gradient(180deg,#0a0f0a,#0c1a0c,#081208)', color: '#f0fdf4', minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 0 60px rgba(0,0,0,0.6)' }}>
            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, maxWidth: 430, margin: '0 auto', pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '-10%', right: '-20%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle,rgba(16,185,129,0.08),transparent 70%)', animation: 'pulseGlow 6s ease-in-out infinite' }} />
                <div style={{ position: 'absolute', bottom: '20%', left: '-15%', width: 250, height: 250, borderRadius: '50%', background: 'radial-gradient(circle,rgba(5,150,105,0.06),transparent 70%)', animation: 'pulseGlow 8s ease-in-out infinite 2s' }} />
            </div>

            <header style={{ background: 'rgba(10,15,10,0.75)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', borderBottom: '1px solid rgba(16,185,129,0.15)', position: 'sticky', top: 0, zIndex: 100 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }} onClick={() => nav('home')}>
                        <svg viewBox="0 0 32 32" width={28} height={28}><rect x="2" y="8" width="28" height="18" rx="3" fill="#059669" stroke="#065f46" strokeWidth="1.5" /><rect x="6" y="12" width="12" height="8" rx="1.5" fill="#0c0f0c" /><circle cx="24" cy="14" r="2" fill="#34d399" /><circle cx="24" cy="19" r="2" fill="#6ee7b7" /><rect x="8" y="14" width="3" height="4" rx="0.5" fill="#10b981" /><rect x="13" y="14" width="3" height="4" rx="0.5" fill="#10b981" /></svg>
                        <span style={{ fontSize: 18, fontWeight: 800, color: '#f0fdf4', fontFamily: "'Outfit',sans-serif" }}>GameDev</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button onClick={() => open('search')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.6)', padding: 4 }}><Search size={20} /></button>
                        <button onClick={() => open('notifications')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.6)', padding: 4, position: 'relative' }}><Bell size={20} /><div style={{ position: 'absolute', top: 2, right: 2, width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }} /></button>
                        <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: '#f0fdf4' }}>{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
                    </div></div>

                {menuOpen && <nav style={{ background: 'rgba(10,15,10,0.97)', backdropFilter: 'blur(24px)', padding: '8px 0', borderTop: '1px solid rgba(16,185,129,0.1)' }}>
                    {menuItems.map((item, i) => <button key={i} onClick={() => item.screen ? open(item.screen) : nav(item.id)} style={{ width: '100%', padding: '16px', border: 'none', background: activeTab === item.id ? 'rgba(16,185,129,0.1)' : 'transparent', textAlign: 'left', fontSize: 14, fontWeight: 500, cursor: 'pointer', color: activeTab === item.id ? A : 'rgba(255,255,255,0.5)', borderLeft: activeTab === item.id ? '3px solid ' + A : '3px solid transparent', fontFamily: "'Inter',sans-serif" }}>{item.label}</button>)}
                    <div style={{ height: 1, background: 'rgba(16,185,129,0.1)', margin: '8px 0' }} />
                    <button onClick={() => open('auth')} style={{ width: '100%', padding: '12px 16px', border: 'none', background: 'transparent', textAlign: 'left', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: 'rgba(255,255,255,0.5)', fontFamily: "'Inter',sans-serif" }}>Connexion</button>
                    <button onClick={() => open('auth', { mode: 'signup' })} style={{ width: '100%', padding: '12px 16px', border: 'none', background: 'transparent', textAlign: 'left', fontSize: 13, fontWeight: 600, cursor: 'pointer', color: A, fontFamily: "'Inter',sans-serif" }}>Rejoindre</button>
                </nav>}
            </header>

            <main style={{ flex: 1, overflow: 'auto', paddingBottom: 70, scrollBehavior: 'smooth', position: 'relative', zIndex: 1 }}>{renderContent()}</main>

            <nav style={{ position: 'fixed', bottom: 0, left: 0, right: 0, maxWidth: 430, margin: '0 auto', height: 70, background: 'rgba(10,15,10,0.92)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', borderTop: '1px solid rgba(16,185,129,0.1)', display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', zIndex: 50 }}>
                {tabs.map(t => <button key={t.id} onClick={() => nav(t.id)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, border: 'none', background: 'transparent', cursor: 'pointer', padding: '8px 0', borderTop: activeTab === t.id && !screen ? '2px solid ' + A : '2px solid transparent', color: activeTab === t.id && !screen ? A : 'rgba(255,255,255,0.35)', transition: 'all 0.2s ease' }}>
                    <t.Icon size={20} /><span style={{ fontSize: 10, fontWeight: 600, fontFamily: "'Inter',sans-serif" }}>{t.label}</span>
                </button>)}
            </nav>
        </div>);
}

function HomeView({ stats, open, nav }) {
    const features = [
        { title: 'Accessible aux debutants', desc: 'Aucune experience requise. Commencez depuis zero.', Icon: Zap, grad: 'linear-gradient(135deg,#059669,#34d399)' },
        { title: 'Projets concrets', desc: 'Construisez de vrais jeux pour votre portfolio.', Icon: Target, grad: 'linear-gradient(135deg,#0d9488,#2dd4bf)' },
        { title: 'Outils professionnels', desc: 'Unity, Unreal, Godot â€” les moteurs pro.', Icon: Monitor, grad: 'linear-gradient(135deg,#0891b2,#22d3ee)' },
        { title: 'Oriente carriere', desc: 'Portfolio et conseils pour decrocher votre emploi.', Icon: Rocket, grad: 'linear-gradient(135deg,#7c3aed,#a78bfa)' }
    ];
    return (<div>
        <section style={{ padding: '32px 16px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(16,185,129,0.25),transparent 70%)', animation: 'pulseGlow 4s ease-in-out infinite', pointerEvents: 'none' }} />
            <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: A, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12, fontFamily: "'Inter',sans-serif" }}>PLATEFORME D'APPRENTISSAGE</div>
                <h1 style={{ fontSize: 40, fontWeight: 900, color: '#f0fdf4', marginBottom: 12, lineHeight: 1.1, fontFamily: "'Outfit',sans-serif", letterSpacing: '-1px' }}>GameDev<br /><span style={{ background: 'linear-gradient(135deg,#34d399,#6ee7b7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Academy</span></h1>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, marginBottom: 12 }}>Apprenez le developpement de jeux video en ligne de facon simple, guidee et progressive.</p>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', lineHeight: 1.5, marginBottom: 24, fontStyle: 'italic' }}>Construisez de vrais jeux des le debut a travers des projets concrets, fun et accessibles aux debutants.</p>
                <button onClick={() => nav('paths')} style={{ ...P, marginBottom: 10, animation: 'btnGlow 3s ease-in-out infinite' }}>Explorer les parcours</button>
                <button onClick={() => nav('courses')} style={GH}>Voir les cours</button>
            </div>
            <div style={{ marginTop: 28, position: 'relative' }}>
                <div style={{ position: 'absolute', bottom: -20, left: '50%', transform: 'translateX(-50%)', width: '80%', height: 60, borderRadius: '50%', background: 'rgba(16,185,129,0.15)', filter: 'blur(30px)', pointerEvents: 'none' }} />
                <img src={heroImg} alt="Game Dev Studio" style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 20, border: '2px solid rgba(16,185,129,0.2)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }} />
            </div>
        </section>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, padding: '20px 12px' }}>
            {[{ Icon: Users, val: (stats.students / 1000000).toFixed(1) + 'M', lbl: 'Etudiants' }, { Icon: Clock, val: stats.experience, lbl: "Ans d'experience" }, { Icon: BookOpen, val: stats.courses + '+', lbl: 'Cours' }].map((s, i) =>
                <div key={i} style={{ ...G, padding: 16, textAlign: 'center' }}>
                    <s.Icon size={28} color={A} style={{ marginBottom: 8 }} />
                    <div style={{ fontSize: 22, fontWeight: 800, color: A, fontFamily: "'Outfit',sans-serif" }}>{s.val}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.lbl}</div>
                </div>)}
        </section>

        <section style={{ padding: '28px 16px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: A, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8, fontFamily: "'Inter',sans-serif" }}>AVANTAGES</div>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: '#f0fdf4', marginBottom: 6, fontFamily: "'Outfit',sans-serif" }}>Pourquoi nous choisir</h2>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 20 }}>Une approche unique pour apprendre le game dev</p>
            <div style={{ display: 'grid', gap: 12 }}>
                {features.map((f, i) => <div key={i} style={{ ...G, padding: 20, textAlign: 'center', animation: `fadeInUp 0.5s ease ${i * 0.1}s both` }}>
                    <f.Icon size={32} color={A} style={{ marginBottom: 8 }} />
                    <h3 style={{ fontSize: 14, fontWeight: 700, color: '#f0fdf4', marginBottom: 6, fontFamily: "'Outfit',sans-serif" }}>{f.title}</h3>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>{f.desc}</p>
                </div>)}
            </div>
        </section>

        <section style={{ padding: '28px 16px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: A, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8, fontFamily: "'Inter',sans-serif" }}>CATALOGUE</div>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: '#f0fdf4', marginBottom: 6, fontFamily: "'Outfit',sans-serif" }}>Cours populaires</h2>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 20 }}>Des cartes de savoir pour maitriser votre art</p>
            <div style={{ display: 'grid', gap: 16 }}>
                {COURSES.slice(0, 4).map((c, i) => <div key={i} style={{ ...G, overflow: 'hidden', padding: 0, cursor: 'pointer' }} onClick={() => open('courseDetail', c)}>
                    <div style={{ position: 'relative', width: '100%', height: 180, background: c.img ? 'none' : 'linear-gradient(135deg,#0f172a,#064e3b)' }}>
                        {c.img ? <img src={c.img} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#1a2e1a,#064e3b)' }} />}
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(10,15,10,0.8) 0%,transparent 60%)' }} />
                        <span style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(16,185,129,0.85)', color: '#022c22', padding: '4px 12px', borderRadius: 8, fontSize: 10, fontWeight: 700, zIndex: 2, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{c.level}</span>
                        <span style={{ position: 'absolute', bottom: 12, right: 12, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(12px)', color: A, padding: '4px 12px', borderRadius: 8, fontSize: 11, fontWeight: 700, zIndex: 2, border: '1px solid rgba(16,185,129,0.2)' }}>{c.engine}</span>
                    </div>
                    <div style={{ padding: '18px' }}>
                        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f0fdf4', marginBottom: 14, lineHeight: 1.3, fontFamily: "'Outfit',sans-serif" }}>{c.title}</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 16 }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Play size={14} /> {c.lessons} lecons</span>
                            <span style={{ color: A, fontWeight: 600 }}>{c.level}</span>
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); open('courseDetail', c) }} style={P}>Voir le cours</button>
                    </div>
                </div>)}
            </div>
        </section>

        <section style={{ padding: '28px 16px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: A, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8, fontFamily: "'Inter',sans-serif" }}>EXPLORER</div>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: '#f0fdf4', marginBottom: 6, fontFamily: "'Outfit',sans-serif" }}>Categories</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16 }}>
                {CATS.slice(0, 4).map((c, i) => <div key={i} onClick={() => open('categories')} style={{ ...G, padding: 16, textAlign: 'center', cursor: 'pointer' }}>
                    <Grid size={24} color={A} style={{ marginBottom: 8 }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#f0fdf4' }}>{c}</span>
                </div>)}
            </div>
            <button onClick={() => open('categories')} style={{ ...GH, marginTop: 12 }}>Voir toutes les categories</button>
        </section>

        <section style={{ padding: '28px 16px' }}>
            <div onClick={() => open('community')} style={{ ...G, padding: 0, overflow: 'hidden', cursor: 'pointer' }}>
                <Img src={communityImg} h={160} />
                <div style={{ padding: 20 }}>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: '#f0fdf4', marginBottom: 8, fontFamily: "'Outfit',sans-serif" }}>Rejoindre la communaute</h3>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 16 }}>Echangez avec d'autres developpeurs passionnes</p>
                    <button onClick={(e) => { e.stopPropagation(); open('community') }} style={P}>Decouvrir</button>
                </div>
            </div>
        </section>

        <section style={{ padding: '28px 16px' }}>
            <div onClick={() => open('projects')} style={{ ...G, padding: 0, overflow: 'hidden', cursor: 'pointer' }}>
                <Img src={projectsImg} h={160} />
                <div style={{ padding: 20 }}>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: '#f0fdf4', marginBottom: 8, fontFamily: "'Outfit',sans-serif" }}>Projets des etudiants</h3>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 16 }}>Decouvrez les creations de notre communaute</p>
                    <button onClick={(e) => { e.stopPropagation(); open('projects') }} style={P}>Voir les projets</button>
                </div>
            </div>
        </section>

        <section style={{ padding: '32px 16px', textAlign: 'center' }}>
            <div style={{ ...G, padding: '40px 24px', position: 'relative', overflow: 'hidden', boxShadow: '0 12px 40px rgba(0,0,0,0.3)' }}>
                <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 12, fontFamily: "'Outfit',sans-serif", color: '#f0fdf4' }}>Pret a commencer votre aventure ?</h2>
                <p style={{ fontSize: 13, lineHeight: 1.7, marginBottom: 20, color: 'rgba(255,255,255,0.5)', maxWidth: 360, margin: '0 auto 20px' }}>Rejoignez plus de 2 millions d'etudiants qui creent des jeux et construisent leur carriere.</p>
                <button onClick={() => open('subscription')} style={{ ...P, animation: 'btnGlow 3s ease-in-out infinite' }}>Commencer l'aventure</button>
            </div>
        </section>

        <footer style={{ background: 'rgba(10,15,10,0.95)', padding: '32px 16px', borderTop: '1px solid rgba(16,185,129,0.1)' }}>
            <div style={{ marginBottom: 20, textAlign: 'center' }}>
                <svg viewBox="0 0 32 32" width={24} height={24} style={{ marginBottom: 8 }}><rect x="2" y="8" width="28" height="18" rx="3" fill="#059669" stroke="#065f46" strokeWidth="1.5" /><rect x="6" y="12" width="12" height="8" rx="1.5" fill="#0c0f0c" /><circle cx="24" cy="14" r="2" fill="#34d399" /><circle cx="24" cy="19" r="2" fill="#6ee7b7" /></svg>
                <span style={{ display: 'block', fontSize: 14, fontWeight: 700, marginBottom: 8, fontFamily: "'Outfit',sans-serif", color: '#f0fdf4' }}>GameDev Academy</span>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>L'academie la plus accueillante du web, depuis 2016.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                <div><h4 style={{ fontSize: 11, fontWeight: 700, color: A, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '1px' }}>Apprendre</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {['Tous les cours', 'Parcours', 'Projets'].map((t, i) => <li key={i}><a onClick={() => i === 0 ? nav('courses') : i === 1 ? nav('paths') : open('projects')} style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', cursor: 'pointer', display: 'block', marginBottom: 8 }}>{t}</a></li>)}
                    </ul></div>
                <div><h4 style={{ fontSize: 11, fontWeight: 700, color: A, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '1px' }}>Moteurs</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {['Unity', 'Unreal', 'Godot'].map((t, i) => <li key={i}><a onClick={() => nav('tools')} style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', cursor: 'pointer', display: 'block', marginBottom: 8 }}>{t}</a></li>)}
                    </ul></div>
            </div>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', textAlign: 'center', borderTop: '1px solid rgba(16,185,129,0.1)', paddingTop: 16 }}>2026 GameDev Academy -- Fait avec passion</p>
        </footer>
    </div>);
}

function CoursesView({ open }) {
    return (<div>
        <SH title="Tous les cours" subtitle="Explorez notre catalogue complet" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', ...G, margin: '16px', borderRadius: 14 }}>
            <Search size={20} color="rgba(255,255,255,0.4)" />
            <input type="text" placeholder="Rechercher un cours..." onClick={() => open('search')} readOnly style={{ flex: 1, border: 'none', outline: 'none', fontSize: 13, fontFamily: 'inherit', background: 'transparent', color: '#f0fdf4', cursor: 'pointer' }} />
        </div>
        <div style={{ display: 'grid', gap: 16, padding: '0 16px 32px' }}>
            {COURSES.map((c, i) => <div key={i} style={{ ...G, overflow: 'hidden', padding: 0, cursor: 'pointer' }} onClick={() => open('courseDetail', c)}>
                <div style={{ position: 'relative', width: '100%', height: 180, background: c.img ? 'none' : 'linear-gradient(135deg,#1a2e1a,#064e3b)' }}>
                    {c.img ? <img src={c.img} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg,${['#0f172a,#064e3b', '#14532d,#166534', '#1e293b,#0f766e', '#1a2e1a,#064e3b', '#312e81,#4c1d95', '#064e3b,#115e59'][i]})` }} />}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(10,15,10,0.8),transparent 60%)' }} />
                    <span style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(16,185,129,0.85)', color: '#022c22', padding: '4px 12px', borderRadius: 8, fontSize: 10, fontWeight: 700, zIndex: 2, textTransform: 'uppercase' }}>{c.level}</span>
                    <span style={{ position: 'absolute', bottom: 12, right: 12, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(12px)', color: A, padding: '4px 12px', borderRadius: 8, fontSize: 11, fontWeight: 700, zIndex: 2, border: '1px solid rgba(16,185,129,0.2)' }}>{c.engine}</span>
                </div>
                <div style={{ padding: 18 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f0fdf4', marginBottom: 14, fontFamily: "'Outfit',sans-serif" }}>{c.title}</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 16 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Play size={14} /> {c.lessons} lecons</span>
                        <span style={{ color: A, fontWeight: 600 }}>{c.level}</span>
                    </div>
                    <button onClick={e => { e.stopPropagation(); open('courseDetail', c) }} style={P}>Voir le cours</button>
                </div>
            </div>)}
        </div>
    </div>);
}

function CourseDetailView({ onBack, data, open }) {
    const c = data || COURSES[0];
    return (<div>
        <SH title={c.title} subtitle={c.engine + ' - ' + c.level} onBack={onBack} />
        <div style={{ position: 'relative', width: '100%', height: 200 }}>
            {c.img ? <img src={c.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#1a2e1a,#064e3b)' }} />}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(10,15,10,0.9),transparent 50%)' }} />
        </div>
        <div style={{ padding: '0 16px 32px' }}>
            <div style={{ ...G, padding: 20, marginTop: -40, position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                    {[{ Icon: Star, val: c.rating, lbl: 'Note' }, { Icon: Users, val: c.students, lbl: 'Inscrits' }, { Icon: Clock, val: c.duration, lbl: 'Duree' }].map((s, i) =>
                        <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                            <s.Icon size={18} color={A} style={{ marginBottom: 4 }} />
                            <div style={{ fontSize: 16, fontWeight: 700, color: '#f0fdf4' }}>{s.val}</div>
                            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{s.lbl}</div>
                        </div>)}
                </div>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 16 }}>{c.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <span style={{ fontSize: 20, fontWeight: 800, color: A, fontFamily: "'Outfit',sans-serif" }}>{c.price}</span>
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{c.lessons} lecons</span>
                </div>
                <button onClick={() => open('subscription')} style={{ ...P, marginBottom: 10 }}>S'inscrire au cours</button>
                <button onClick={() => open('auth')} style={GH}>Essai gratuit</button>
            </div>

            <div style={{ marginTop: 16 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f0fdf4', marginBottom: 12, fontFamily: "'Outfit',sans-serif" }}>Programme du cours</h3>
                {c.chapters.map((ch, i) => <div key={i} style={{ ...G, padding: 16, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: A }}>{i + 1}</span>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 500, color: '#f0fdf4', flex: 1 }}>{ch}</span>
                    <Lock size={16} color="rgba(255,255,255,0.3)" />
                </div>)}
            </div>

            <div style={{ marginTop: 20 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f0fdf4', marginBottom: 12, fontFamily: "'Outfit',sans-serif" }}>Avis des etudiants</h3>
                {[{ name: 'Sarah M.', rating: 5, text: 'Excellent cours, tres bien structure!' }, { name: 'Karim B.', rating: 4, text: 'Parfait pour debuter avec ce moteur.' }, { name: 'Lina D.', rating: 5, text: 'Les projets pratiques sont top.' }].map((r, i) =>
                    <div key={i} style={{ ...G, padding: 16, marginBottom: 8 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                            <span style={{ fontSize: 13, fontWeight: 600, color: '#f0fdf4' }}>{r.name}</span>
                            <div style={{ display: 'flex', gap: 2 }}>{Array(r.rating).fill(0).map((_, j) => <Star key={j} size={14} color={A} fill={A} />)}</div>
                        </div>
                        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{r.text}</p>
                    </div>)}
            </div>
        </div>
    </div>);
}

function PathsView({ open }) {
    return (<div>
        <SH title="Parcours d'apprentissage" subtitle="Progressez etape par etape" />
        <div style={{ padding: '0 16px 32px' }}>
            {PATHS.map((p, i) => <div key={i} style={{ ...G, padding: 24, marginBottom: 12, textAlign: 'center' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg,#059669,#34d399)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                    <Compass size={28} color="#022c22" />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f0fdf4', marginBottom: 8, fontFamily: "'Outfit',sans-serif" }}>{p.title}</h3>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, marginBottom: 12 }}>{p.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 12 }}>
                    <span style={{ fontSize: 11, color: A, fontWeight: 700 }}>{p.ct} cours</span>
                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{p.duration}</span>
                </div>
                <button onClick={() => open('pathDetail', p)} style={P}>Commencer le parcours</button>
            </div>)}
        </div>
    </div>);
}

function PathDetailView({ onBack, data, open }) {
    const p = data || PATHS[0];
    return (<div>
        <SH title={p.title} subtitle={p.ct + ' cours - ' + p.duration} onBack={onBack} />
        <div style={{ padding: '16px' }}>
            <div style={{ ...G, padding: 20, marginBottom: 16 }}>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
                <h4 style={{ fontSize: 13, fontWeight: 700, color: A, marginBottom: 12 }}>Competences acquises</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {p.skills.map((s, i) => <span key={i} style={{ background: 'rgba(16,185,129,0.12)', color: A, padding: '6px 14px', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{s}</span>)}
                </div>
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f0fdf4', marginBottom: 12, fontFamily: "'Outfit',sans-serif" }}>Cours du parcours</h3>
            {COURSES.slice(0, p.ct).map((c, i) => <div key={i} onClick={() => open('courseDetail', c)} style={{ ...G, padding: 16, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg,#059669,#34d399)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Play size={18} color="#022c22" />
                </div>
                <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: 13, fontWeight: 600, color: '#f0fdf4', marginBottom: 2 }}>{c.title}</h4>
                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{c.lessons} lecons - {c.duration}</span>
                </div>
                <ChevronRight size={18} color="rgba(255,255,255,0.3)" />
            </div>)}
            <button onClick={() => open('subscription')} style={{ ...P, marginTop: 16 }}>S'inscrire au parcours</button>
        </div>
    </div>);
}

function ToolsView({ open }) {
    const icons = [Monitor, Zap, Code, Palette, Grid, Code];
    return (<div>
        <SH title="Outils & Ressources" subtitle="Tout ce dont vous avez besoin" />
        <div style={{ padding: '0 16px 32px' }}>
            {TOOLS.map((t, i) => {
                const Icon = icons[i]; return (
                    <div key={i} onClick={() => open('toolDetail', t)} style={{ ...G, padding: 16, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                        <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg,rgba(16,185,129,0.15),rgba(16,185,129,0.05))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <Icon size={24} color={A} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#f0fdf4', marginBottom: 4, fontFamily: "'Outfit',sans-serif" }}>{t.name}</h3>
                            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>{t.desc}</p>
                            <span style={{ fontSize: 10, background: 'rgba(16,185,129,0.12)', color: A, padding: '3px 10px', borderRadius: 8, fontWeight: 700, display: 'inline-block' }}>{t.status}</span>
                        </div>
                        <ChevronRight size={20} color={A} />
                    </div>);
            })}
        </div>
    </div>);
}

function ToolDetailView({ onBack, data }) {
    const t = data || TOOLS[0];
    return (<div>
        <SH title={t.name} subtitle={t.desc} onBack={onBack} />
        <div style={{ padding: '16px' }}>
            <div style={{ ...G, padding: 24, textAlign: 'center', marginBottom: 16 }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#059669,#34d399)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <Monitor size={40} color="#022c22" />
                </div>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: '#f0fdf4', marginBottom: 8, fontFamily: "'Outfit',sans-serif" }}>{t.name}</h2>
                <span style={{ fontSize: 12, background: 'rgba(16,185,129,0.12)', color: A, padding: '4px 16px', borderRadius: 20, fontWeight: 600 }}>{t.status}</span>
            </div>
            <div style={{ ...G, padding: 20, marginBottom: 16 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: '#f0fdf4', marginBottom: 12 }}>Fonctionnalites</h3>
                {t.features.map((f, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <Check size={16} color={A} />
                    <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{f}</span>
                </div>)}
            </div>
            <div style={{ ...G, padding: 20, marginBottom: 16 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: '#f0fdf4', marginBottom: 8 }}>Cours associes</h3>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 12 }}>Decouvrez nos cours utilisant {t.name}</p>
                <button onClick={onBack} style={P}>Voir les cours</button>
            </div>
            <button style={GH}>
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Download size={16} />Telecharger {t.name}</span>
            </button>
        </div>
    </div>);
}

function ProfileView({ open, nav }) {
    return (<div>
        <SH title="Mon profil" subtitle="Gerez votre apprentissage" />
        <div style={{ padding: '0 16px 32px' }}>
            <div style={{ ...G, padding: 28, textAlign: 'center', marginBottom: 16 }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#059669,#34d399)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: '0 0 30px rgba(16,185,129,0.3)', border: '3px solid rgba(16,185,129,0.4)' }}>
                    <User size={36} color="#022c22" />
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 800, color: '#f0fdf4', marginBottom: 6, fontFamily: "'Outfit',sans-serif" }}>Bienvenue !</h2>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 16 }}>Connectez-vous pour personnaliser votre experience</p>
                <button onClick={() => open('auth')} style={{ ...P, marginBottom: 10 }}>Se connecter</button>
                <button onClick={() => open('auth', { mode: 'signup' })} style={GH}>Creer un compte</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 16 }}>
                {[{ val: '0', lbl: 'Cours commences', scr: 'progress' }, { val: '0%', lbl: 'Progression', scr: 'progress' }, { val: '0', lbl: 'Certificats', scr: 'certificates' }].map((s, i) =>
                    <div key={i} onClick={() => open(s.scr)} style={{ ...G, padding: 16, textAlign: 'center', cursor: 'pointer' }}>
                        <span style={{ display: 'block', fontSize: 22, fontWeight: 800, color: A, marginBottom: 4, fontFamily: "'Outfit',sans-serif" }}>{s.val}</span>
                        <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', fontWeight: 500 }}>{s.lbl}</span>
                    </div>)}
            </div>

            <div style={{ marginBottom: 16 }}>
                <h3 style={{ fontSize: 12, fontWeight: 700, color: A, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '1px', paddingLeft: 4 }}>Raccourcis</h3>
                {[{ label: 'Mes favoris', Icon: Heart, scr: 'saved' }, { label: 'Ma progression', Icon: BarChart3, scr: 'progress' }, { label: 'Mes certificats', Icon: Trophy, scr: 'certificates' }, { label: 'Messages', Icon: MessageCircle, scr: 'messages' }].map((item, i) =>
                    <button key={i} onClick={() => open(item.scr)} style={{ width: '100%', padding: '14px 16px', ...G, borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 500, color: '#f0fdf4', cursor: 'pointer', marginBottom: 8 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><item.Icon size={18} color={A} />{item.label}</span>
                        <ChevronRight size={18} color="rgba(255,255,255,0.3)" />
                    </button>)}
            </div>

            <div>
                <h3 style={{ fontSize: 12, fontWeight: 700, color: A, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '1px', paddingLeft: 4 }}>Parametres</h3>
                {[{ label: 'Preferences', Icon: SettingsIcon, scr: 'settings' }, { label: 'Notifications', Icon: Bell, scr: 'notifications' }, { label: 'Abonnement', Icon: CreditCard, scr: 'subscription' }, { label: 'Securite', Icon: Shield, scr: 'settings' }, { label: 'A propos', Icon: Eye, scr: 'help' }, { label: 'Aide & Support', Icon: HelpCircle, scr: 'help' }].map((item, i) =>
                    <button key={i} onClick={() => open(item.scr)} style={{ width: '100%', padding: '14px 16px', ...G, borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 500, color: '#f0fdf4', cursor: 'pointer', marginBottom: 8 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><item.Icon size={18} color="rgba(255,255,255,0.4)" />{item.label}</span>
                        <ChevronRight size={18} color="rgba(255,255,255,0.3)" />
                    </button>)}
            </div>
        </div>
    </div>);
}

function SettingsView({ onBack }) {
    const [toggles, setToggles] = useState({ notif: true, dark: true, auto: false, data: true });
    const toggle = (k) => setToggles(p => ({ ...p, [k]: !p[k] }));
    return (<div>
        <SH title="Parametres" subtitle="Personnalisez votre experience" onBack={onBack} />
        <div style={{ padding: '16px' }}>
            {[{ key: 'notif', label: 'Notifications push', desc: 'Recevoir des alertes' }, { key: 'dark', label: 'Mode sombre', desc: 'Theme sombre active' }, { key: 'auto', label: 'Lecture automatique', desc: 'Lancer les videos automatiquement' }, { key: 'data', label: 'Economie de donnees', desc: 'Reduire la consommation' }].map((s, i) =>
                <div key={i} style={{ ...G, padding: 16, marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div><div style={{ fontSize: 14, fontWeight: 600, color: '#f0fdf4', marginBottom: 2 }}>{s.label}</div>
                        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{s.desc}</div></div>
                    <div onClick={() => toggle(s.key)} style={{ width: 48, height: 28, borderRadius: 14, background: toggles[s.key] ? 'linear-gradient(135deg,#059669,#34d399)' : 'rgba(255,255,255,0.1)', cursor: 'pointer', position: 'relative', transition: 'all 0.3s ease' }}>
                        <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#fff', position: 'absolute', top: 3, left: toggles[s.key] ? 23 : 3, transition: 'left 0.3s ease', boxShadow: '0 2px 4px rgba(0,0,0,0.3)' }} />
                    </div>
                </div>)}

            <h3 style={{ fontSize: 12, fontWeight: 700, color: A, marginTop: 20, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '1px' }}>Compte</h3>
            {['Modifier le profil', 'Changer le mot de passe', 'Langue', 'Confidentialite', 'Supprimer le compte'].map((item, i) =>
                <div key={i} style={{ ...G, padding: 16, marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: i === 4 ? '#ef4444' : '#f0fdf4' }}>{item}</span>
                    <ChevronRight size={18} color="rgba(255,255,255,0.3)" />
                </div>)}
        </div>
    </div>);
}

function AuthView({ onBack, data }) {
    const [mode, setMode] = useState(data?.mode || 'login');
    return (<div>
        <SH title={mode === 'login' ? 'Connexion' : 'Creer un compte'} subtitle={mode === 'login' ? 'Accedez a votre espace' : 'Rejoignez la communaute'} onBack={onBack} />
        <div style={{ padding: '16px' }}>
            <div style={{ ...G, padding: 24 }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg,#059669,#34d399)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                    <LogIn size={32} color="#022c22" />
                </div>
                {mode === 'signup' && <div style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.5)', marginBottom: 6, display: 'block' }}>Nom complet</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: 'rgba(255,255,255,0.04)', borderRadius: 12, border: '1px solid rgba(16,185,129,0.15)' }}>
                        <User size={18} color="rgba(255,255,255,0.3)" />
                        <input type="text" placeholder="Votre nom" style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', color: '#f0fdf4', fontSize: 14, fontFamily: 'inherit' }} />
                    </div>
                </div>}
                <div style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.5)', marginBottom: 6, display: 'block' }}>Email</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: 'rgba(255,255,255,0.04)', borderRadius: 12, border: '1px solid rgba(16,185,129,0.15)' }}>
                        <Mail size={18} color="rgba(255,255,255,0.3)" />
                        <input type="email" placeholder="votre@email.com" style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', color: '#f0fdf4', fontSize: 14, fontFamily: 'inherit' }} />
                    </div>
                </div>
                <div style={{ marginBottom: 20 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.5)', marginBottom: 6, display: 'block' }}>Mot de passe</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: 'rgba(255,255,255,0.04)', borderRadius: 12, border: '1px solid rgba(16,185,129,0.15)' }}>
                        <Key size={18} color="rgba(255,255,255,0.3)" />
                        <input type="password" placeholder="Mot de passe" style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', color: '#f0fdf4', fontSize: 14, fontFamily: 'inherit' }} />
                    </div>
                </div>
                <button style={{ ...P, marginBottom: 12 }}>{mode === 'login' ? 'Se connecter' : 'Creer mon compte'}</button>
                <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} style={{ ...GH, fontSize: 13 }}>
                    {mode === 'login' ? 'Pas encore de compte ? Creer un compte' : 'Deja un compte ? Se connecter'}
                </button>
            </div>
        </div>
    </div>);
}

function SearchView({ onBack, open }) {
    const [query, setQuery] = useState('');
    const filtered = COURSES.filter(c => c.title.toLowerCase().includes(query.toLowerCase()) || c.engine.toLowerCase().includes(query.toLowerCase()));
    return (<div>
        <SH title="Rechercher" subtitle="Trouvez votre prochain cours" onBack={onBack} />
        <div style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', ...G, borderRadius: 14, marginBottom: 16 }}>
                <Search size={20} color={A} />
                <input type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher cours, moteurs, sujets..." autoFocus style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, fontFamily: 'inherit', background: 'transparent', color: '#f0fdf4' }} />
            </div>
            {query === '' && <div>
                <Img src={categoriesImg} h={140} style={{ borderRadius: 20, marginBottom: 16 }} />
                <h3 style={{ fontSize: 14, fontWeight: 700, color: '#f0fdf4', marginBottom: 12 }}>Suggestions populaires</h3>
                {['Unity 2D', 'Unreal Engine 5', 'C# debutant', 'Godot', 'Blender 3D'].map((s, i) =>
                    <button key={i} onClick={() => setQuery(s)} style={{ ...G, padding: '12px 16px', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 10, width: '100%', cursor: 'pointer', fontSize: 13, color: '#f0fdf4', borderRadius: 12 }}>
                        <TrendingUp size={16} color={A} />{s}
                    </button>)}
            </div>}
            {query !== '' && <div>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 12 }}>{filtered.length} resultat(s)</p>
                {filtered.map((c, i) => <div key={i} onClick={() => open('courseDetail', c)} style={{ ...G, padding: 16, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg,#059669,#34d399)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <BookOpen size={22} color="#022c22" />
                    </div>
                    <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: 13, fontWeight: 600, color: '#f0fdf4', marginBottom: 2 }}>{c.title}</h4>
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{c.engine} - {c.lessons} lecons</span>
                    </div>
                    <ChevronRight size={18} color="rgba(255,255,255,0.3)" />
                </div>)}
                {filtered.length === 0 && <div style={{ textAlign: 'center', padding: 40 }}>
                    <Search size={40} color="rgba(255,255,255,0.15)" style={{ marginBottom: 12 }} />
                    <p style={{ color: 'rgba(255,255,255,0.4)' }}>Aucun resultat pour "{query}"</p>
                </div>}
            </div>}
        </div>
    </div>);
}

function CategoriesView({ onBack, open }) {
    const catIcons = [Monitor, Code, Palette, Folder, Target, Zap, Play, Star];
    return (<div>
        <SH title="Categories" subtitle="Explorez par theme" onBack={onBack} />
        <div style={{ padding: '16px' }}>
            <Img src={categoriesImg} h={160} style={{ borderRadius: 20, marginBottom: 16 }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {CATS.map((c, i) => {
                    const Icon = catIcons[i % catIcons.length]; return (
                        <div key={i} onClick={() => open('search')} style={{ ...G, padding: 20, textAlign: 'center', cursor: 'pointer' }}>
                            <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg,rgba(16,185,129,0.2),rgba(16,185,129,0.05))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                                <Icon size={24} color={A} />
                            </div>
                            <span style={{ fontSize: 13, fontWeight: 600, color: '#f0fdf4' }}>{c}</span>
                        </div>);
                })}
            </div>
        </div>
    </div>);
}

function NotificationsView({ onBack, open }) {
    const notifs = [
        { title: 'Nouveau cours disponible', desc: 'Animation 3D avec Blender vient de sortir!', time: 'Il y a 2h', read: false, action: () => open('courseDetail', COURSES[4]) },
        { title: 'Progression mise a jour', desc: 'Vous avez complete 3 lecons cette semaine.', time: 'Il y a 5h', read: false, action: () => open('progress') },
        { title: 'Offre speciale', desc: '-30% sur tous les parcours ce week-end!', time: 'Hier', read: true, action: () => open('subscription') },
        { title: 'Nouveau message', desc: 'Karim vous a envoye un message.', time: 'Il y a 2j', read: true, action: () => open('messages') },
        { title: 'Certificat obtenu!', desc: 'Felicitations pour votre certificat Unity 2D.', time: 'Il y a 3j', read: true, action: () => open('certificates') },
        { title: 'Bienvenue!', desc: 'Votre aventure GameDev commence maintenant.', time: 'Il y a 1sem', read: true, action: () => open('onboarding') }
    ];
    return (<div>
        <SH title="Notifications" subtitle="Restez informe" onBack={onBack} />
        <div style={{ padding: '16px' }}>
            {notifs.map((n, i) => <div key={i} onClick={n.action} style={{ ...G, padding: 16, marginBottom: 8, cursor: 'pointer', borderLeft: n.read ? 'none' : '3px solid ' + A, opacity: n.read ? 0.7 : 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: n.read ? 500 : 700, color: '#f0fdf4' }}>{n.title}</span>
                    {!n.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: A }} />}
                </div>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>{n.desc}</p>
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{n.time}</span>
            </div>)}
        </div>
    </div>);
}

function MessagesView({ onBack }) {
    const msgs = [
        { name: 'Sarah M.', msg: 'Super, merci pour le conseil!', time: '14:30', unread: 2 },
        { name: 'Karim B.', msg: 'Tu as essaye le nouveau cours UE5?', time: '11:20', unread: 0 },
        { name: 'Support GameDev', msg: 'Votre ticket a ete resolu.', time: 'Hier', unread: 1 },
        { name: 'Lina D.', msg: 'On fait un projet ensemble?', time: 'Hier', unread: 0 },
        { name: 'Communaute Unity', msg: 'Nouveau tutoriel partage!', time: 'Il y a 2j', unread: 0 }
    ];
    return (<div>
        <SH title="Messages" subtitle="Vos conversations" onBack={onBack} />
        <div style={{ padding: '16px' }}>
            {msgs.map((m, i) => <div key={i} style={{ ...G, padding: 16, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,rgba(16,185,129,0.3),rgba(16,185,129,0.1))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <User size={22} color={A} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                        <span style={{ fontSize: 13, fontWeight: m.unread ? 700 : 500, color: '#f0fdf4' }}>{m.name}</span>
                        <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{m.time}</span>
                    </div>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.msg}</p>
                </div>
                {m.unread > 0 && <div style={{ width: 22, height: 22, borderRadius: '50%', background: A, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#022c22', flexShrink: 0 }}>{m.unread}</div>}
            </div>)}
        </div>
    </div>);
}

function SavedView({ onBack, open }) {
    return (<div>
        <SH title="Mes favoris" subtitle="Cours sauvegardes" onBack={onBack} />
        <div style={{ padding: '16px' }}>
            {COURSES.slice(0, 3).length > 0 ? <div style={{ display: 'grid', gap: 12 }}>
                {COURSES.slice(0, 3).map((c, i) => <div key={i} onClick={() => open('courseDetail', c)} style={{ ...G, padding: 0, overflow: 'hidden', cursor: 'pointer' }}>
                    <div style={{ position: 'relative', height: 120, background: c.img ? 'none' : 'linear-gradient(135deg,#1a2e1a,#064e3b)' }}>
                        {c.img ? <img src={c.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#1a2e1a,#064e3b)' }} />}
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(10,15,10,0.8),transparent 50%)' }} />
                        <button style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Heart size={16} color={A} fill={A} /></button>
                    </div>
                    <div style={{ padding: 14 }}>
                        <h4 style={{ fontSize: 13, fontWeight: 600, color: '#f0fdf4', marginBottom: 4 }}>{c.title}</h4>
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{c.engine} - {c.lessons} lecons</span>
                    </div>
                </div>)}
            </div> : <div style={{ textAlign: 'center', padding: 40 }}>
                <Bookmark size={40} color="rgba(255,255,255,0.15)" style={{ marginBottom: 12 }} />
                <p style={{ color: 'rgba(255,255,255,0.4)' }}>Aucun favori pour le moment</p>
            </div>}
        </div>
    </div>);
}

function ProgressView({ onBack, open }) {
    const progress = [{ course: COURSES[0], pct: 35 }, { course: COURSES[1], pct: 72 }, { course: COURSES[2], pct: 10 }];
    return (<div>
        <SH title="Ma progression" subtitle="Suivez votre parcours" onBack={onBack} />
        <div style={{ padding: '16px' }}>
            <div style={{ ...G, padding: 20, marginBottom: 16, textAlign: 'center' }}>
                <BarChart3 size={32} color={A} style={{ marginBottom: 8 }} />
                <div style={{ fontSize: 32, fontWeight: 800, color: A, fontFamily: "'Outfit',sans-serif" }}>39%</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Progression globale</div>
            </div>
            {progress.map((p, i) => <div key={i} onClick={() => open('courseDetail', p.course)} style={{ ...G, padding: 16, marginBottom: 8, cursor: 'pointer' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#f0fdf4' }}>{p.course.title}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: A }}>{p.pct}%</span>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.1)' }}>
                    <div style={{ height: '100%', borderRadius: 3, background: 'linear-gradient(90deg,#059669,#34d399)', width: p.pct + '%', transition: 'width 1s ease' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{p.course.engine}</span>
                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{Math.floor(p.course.lessons * p.pct / 100)}/{p.course.lessons} lecons</span>
                </div>
            </div>)}
        </div>
    </div>);
}

function CertificatesView({ onBack }) {
    return (<div>
        <SH title="Mes certificats" subtitle="Vos accomplissements" onBack={onBack} />
        <div style={{ padding: '16px' }}>
            <Img src={certificatesImg} h={180} style={{ borderRadius: 20, marginBottom: 16 }} />
            {[{ title: 'Unity 2D Platformer', date: 'Mars 2026' }, { title: 'Introduction au C#', date: 'Janvier 2026' }].map((c, i) =>
                <div key={i} style={{ ...G, padding: 20, marginBottom: 12, textAlign: 'center' }}>
                    <Trophy size={32} color="#fbbf24" style={{ marginBottom: 8 }} />
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f0fdf4', marginBottom: 4, fontFamily: "'Outfit',sans-serif" }}>{c.title}</h3>
                    <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 12 }}>{c.date}</p>
                    <button style={{ ...GH, padding: '10px 20px', fontSize: 12 }}>
                        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}><Download size={14} />Telecharger</span>
                    </button>
                </div>)}
            <div style={{ ...G, padding: 24, textAlign: 'center', borderStyle: 'dashed', borderWidth: 2 }}>
                <Award size={32} color="rgba(255,255,255,0.2)" style={{ marginBottom: 8 }} />
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>Completez des cours pour obtenir plus de certificats</p>
            </div>
        </div>
    </div>);
}

function CommunityView({ onBack, open }) {
    const posts = [
        { author: 'Sarah M.', text: 'Je viens de terminer mon premier jeu avec Unity! Tellement fiere!', likes: 42, comments: 8, time: 'Il y a 3h' },
        { author: 'Karim B.', text: 'Quelqu\'un a des tips pour le pathfinding A* dans Godot?', likes: 15, comments: 12, time: 'Il y a 5h' },
        { author: 'Lina D.', text: 'Partage de mon WIP - un RPG en pixel art. Qu\'en pensez-vous?', likes: 67, comments: 23, time: 'Hier' },
        { author: 'Ahmed R.', text: 'Le nouveau cours Blender est incroyable. Je le recommande!', likes: 31, comments: 5, time: 'Il y a 2j' }
    ];
    return (<div>
        <SH title="Communaute" subtitle="Echangez avec les devs" onBack={onBack} />
        <div style={{ padding: '16px' }}>
            <Img src={communityImg} h={160} style={{ borderRadius: 20, marginBottom: 16 }} />
            <div style={{ ...G, padding: 16, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#059669,#34d399)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><User size={18} color="#022c22" /></div>
                <input type="text" placeholder="Partagez quelque chose..." style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', color: '#f0fdf4', fontSize: 13, fontFamily: 'inherit' }} />
                <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Send size={18} color={A} /></button>
            </div>
            {posts.map((p, i) => <div key={i} style={{ ...G, padding: 16, marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,rgba(16,185,129,0.3),rgba(16,185,129,0.1))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><User size={18} color={A} /></div>
                    <div><div style={{ fontSize: 13, fontWeight: 600, color: '#f0fdf4' }}>{p.author}</div>
                        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{p.time}</div></div>
                </div>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, marginBottom: 12 }}>{p.text}</p>
                <div style={{ display: 'flex', gap: 16 }}>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, color: 'rgba(255,255,255,0.4)', fontSize: 12 }}><ThumbsUp size={14} />{p.likes}</button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, color: 'rgba(255,255,255,0.4)', fontSize: 12 }}><MessageCircle size={14} />{p.comments}</button>
                </div>
            </div>)}
        </div>
    </div>);
}

function ProjectsView({ onBack, open }) {
    const projects = [
        { title: 'Forest Runner', author: 'Sarah M.', engine: 'Unity', desc: 'Jeu de plateforme dans une foret enchantee' },
        { title: 'Space Invader Remake', author: 'Karim B.', engine: 'Godot', desc: 'Remake moderne du classique arcade' },
        { title: 'Medieval Quest', author: 'Lina D.', engine: 'UE5', desc: 'RPG medieval en monde ouvert' },
        { title: 'Pixel Dungeon', author: 'Ahmed R.', engine: 'Unity', desc: 'Roguelike en pixel art avec generation procedurale' }
    ];
    return (<div>
        <SH title="Projets" subtitle="Creations de la communaute" onBack={onBack} />
        <div style={{ padding: '16px' }}>
            <Img src={projectsImg} h={160} style={{ borderRadius: 20, marginBottom: 16 }} />
            {projects.map((p, i) => <div key={i} style={{ ...G, padding: 16, marginBottom: 12, cursor: 'pointer' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f0fdf4', fontFamily: "'Outfit',sans-serif" }}>{p.title}</h3>
                    <span style={{ fontSize: 10, background: 'rgba(16,185,129,0.12)', color: A, padding: '3px 10px', borderRadius: 8, fontWeight: 700 }}>{p.engine}</span>
                </div>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>{p.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'linear-gradient(135deg,rgba(16,185,129,0.3),rgba(16,185,129,0.1))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><User size={12} color={A} /></div>
                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{p.author}</span>
                </div>
            </div>)}
        </div>
    </div>);
}

function SubscriptionView({ onBack, open }) {
    return (<div>
        <SH title="Abonnement" subtitle="Choisissez votre formule" onBack={onBack} />
        <div style={{ padding: '16px' }}>
            <Img src={subscriptionImg} h={160} style={{ borderRadius: 20, marginBottom: 16 }} />
            {[
                { name: 'Gratuit', price: '0 DNT', period: '/mois', features: ['3 cours gratuits', 'Acces communaute', 'Forum support'], popular: false },
                { name: 'Pro', price: '4,900 DNT', period: '/mois', features: ['Tous les cours', 'Certificats', 'Support prioritaire', 'Projets guides', 'Acces hors ligne'], popular: true },
                { name: 'Equipe', price: '12,000 DNT', period: '/mois', features: ['Tout le plan Pro', '5 membres', 'Analytics equipe', 'API acces', 'Manager dedie'], popular: false }
            ].map((plan, i) => <div key={i} style={{ ...G, padding: 24, marginBottom: 12, textAlign: 'center', position: 'relative', border: plan.popular ? '2px solid ' + A : '1px solid rgba(16,185,129,0.12)' }}>
                {plan.popular && <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg,#059669,#34d399)', color: '#022c22', padding: '4px 16px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>Populaire</div>}
                <h3 style={{ fontSize: 18, fontWeight: 700, color: '#f0fdf4', marginBottom: 4, fontFamily: "'Outfit',sans-serif", marginTop: plan.popular ? 8 : 0 }}>{plan.name}</h3>
                <div style={{ marginBottom: 16 }}><span style={{ fontSize: 28, fontWeight: 800, color: A, fontFamily: "'Outfit',sans-serif" }}>{plan.price}</span><span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{plan.period}</span></div>
                {plan.features.map((f, j) => <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, justifyContent: 'center' }}>
                    <Check size={14} color={A} /><span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{f}</span>
                </div>)}
                <button onClick={() => open('auth')} style={plan.popular ? { ...P, marginTop: 16 } : { ...GH, marginTop: 16 }}>Choisir {plan.name}</button>
            </div>)}
        </div>
    </div>);
}

function OnboardingView({ onBack, nav }) {
    const [step, setStep] = useState(0);
    const steps = [
        { title: 'Bienvenue sur GameDev Academy', desc: 'La plateforme la plus accueillante pour apprendre le developpement de jeux video.', img: onboardingImg },
        { title: 'Apprenez a votre rythme', desc: 'Des cours structures, des projets concrets et un suivi de progression personnalise.', img: heroImg },
        { title: 'Rejoignez la communaute', desc: 'Plus de 2 millions d\'etudiants partagent leurs creations et s\'entraident.', img: communityImg }
    ];
    const s = steps[step];
    return (<div>
        <SH title="" subtitle="" onBack={onBack} />
        <div style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ position: 'relative', marginBottom: 24 }}>
                <img src={s.img} alt="" style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 20, border: '2px solid rgba(16,185,129,0.2)' }} />
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 800, color: '#f0fdf4', marginBottom: 12, fontFamily: "'Outfit',sans-serif" }}>{s.title}</h2>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: 24, maxWidth: 320, margin: '0 auto 24px' }}>{s.desc}</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
                {steps.map((_, i) => <div key={i} style={{ width: i === step ? 24 : 8, height: 8, borderRadius: 4, background: i === step ? A : 'rgba(255,255,255,0.2)', transition: 'all 0.3s ease' }} />)}
            </div>
            {step < steps.length - 1 ? <button onClick={() => setStep(step + 1)} style={P}>Suivant</button>
                : <button onClick={() => nav('home')} style={P}>Commencer l'aventure</button>}
            {step > 0 && <button onClick={() => setStep(step - 1)} style={{ ...GH, marginTop: 10 }}>Precedent</button>}
        </div>
    </div>);
}

function HelpView({ onBack }) {
    const [openFaq, setOpenFaq] = useState(null);
    const faqs = [
        { q: 'Comment commencer un cours?', a: 'Inscrivez-vous, choisissez un cours dans le catalogue et cliquez sur "Voir le cours" pour demarrer.' },
        { q: 'Les cours sont-ils en francais?', a: 'Oui, tous nos cours sont disponibles en francais avec des sous-titres.' },
        { q: 'Puis-je telecharger les cours?', a: 'Les abonnes Pro peuvent telecharger les cours pour un visionnage hors ligne.' },
        { q: 'Comment obtenir un certificat?', a: 'Completez tous les modules d\'un cours et reussissez l\'examen final.' },
        { q: 'Comment contacter le support?', a: 'Envoyez-nous un email a support@gamedevacademy.com ou utilisez le chat.' },
        { q: 'Politique de remboursement?', a: 'Remboursement complet dans les 30 jours suivant l\'achat si vous n\'etes pas satisfait.' }
    ];
    return (<div>
        <SH title="Aide & Support" subtitle="Comment pouvons-nous vous aider?" onBack={onBack} />
        <div style={{ padding: '16px' }}>
            <div style={{ ...G, padding: 20, marginBottom: 16, textAlign: 'center' }}>
                <HelpCircle size={32} color={A} style={{ marginBottom: 8 }} />
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f0fdf4', marginBottom: 8, fontFamily: "'Outfit',sans-serif" }}>Centre d'aide</h3>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 16 }}>Trouvez rapidement des reponses</p>
                <div style={{ display: 'flex', gap: 8 }}>
                    <button style={{ ...P, flex: 1, fontSize: 12, padding: '10px' }}><span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}><Mail size={14} />Email</span></button>
                    <button style={{ ...GH, flex: 1, fontSize: 12, padding: '10px' }}><span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}><MessageCircle size={14} />Chat</span></button>
                </div>
            </div>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#f0fdf4', marginBottom: 12 }}>Questions frequentes</h3>
            {faqs.map((f, i) => <div key={i} onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ ...G, padding: 16, marginBottom: 8, cursor: 'pointer' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#f0fdf4', flex: 1 }}>{f.q}</span>
                    <ChevronRight size={16} color={A} style={{ transform: openFaq === i ? 'rotate(90deg)' : 'none', transition: 'transform 0.3s ease', flexShrink: 0 }} />
                </div>
                {openFaq === i && <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 10, lineHeight: 1.6 }}>{f.a}</p>}
            </div>)}
        </div>
    </div>);
}
