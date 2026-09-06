import React, { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import BuyerLayout from '@/Layouts/BuyerLayout';
import TestimoniSection from '@/Components/TestimoniSection';

export default function Welcome({ auth, products = [], categories = [], selectedCategory, search, settings, banners = [] }) {
    const [wishlist, setWishlist] = useState([]);

    // Quick Estimator State
    const [estPlatform, setEstPlatform] = useState('web'); // 'web', 'android', 'bundle'
    const [estCategory, setEstCategory] = useState('company'); // 'company', 'shop', 'system'
    const [estFeatures, setEstFeatures] = useState({
        admin: true,
        payment: false,
        notification: false,
        multilang: false,
        domain: true,
        playstore: false
    });

    useEffect(() => {
        const storedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        setWishlist(storedWishlist);
    }, []);

    const [visibleShowcaseCount, setVisibleShowcaseCount] = useState(3);

    const toggleWishlist = (productId, e) => {
        e.preventDefault();
        let updatedWishlist = [...wishlist];
        if (updatedWishlist.includes(productId)) {
            updatedWishlist = updatedWishlist.filter(id => id !== productId);
        } else {
            updatedWishlist.push(productId);
        }
        localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
        setWishlist(updatedWishlist);
        window.dispatchEvent(new Event('wishlist-updated'));
    };

    const formatIDR = (value) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    // Calculate Estimator Price
    const calculateEstimatedPrice = () => {
        let base = 950000;
        if (estPlatform === 'web') {
            if (estCategory === 'company') base = 1200000;
            if (estCategory === 'shop') base = 2500000;
            if (estCategory === 'system') base = 5000000;
        } else if (estPlatform === 'android') {
            base = 3500000;
        } else if (estPlatform === 'bundle') {
            base = 6500000;
        }

        if (estFeatures.payment) base += 1000000;
        if (estFeatures.notification) base += 500000;
        if (estFeatures.multilang) base += 750000;
        if (estFeatures.playstore) base += 600000;

        return base;
    };

    const whatsappNumber = settings?.whatsapp_number || '628990703408';

    // Static Portfolios for Showcase
    const portfolioShowcase = [
        {
            title: "Website Universitas Institut Agama Islam Darul Falah Bondowoso",
            description: "Website profil resmi dan Sistem Manajemen Konten (CMS) untuk Universitas Institut Agama Islam Darul Falah Bondowoso.",
            image: "/image/website_sekolah/oke.gif",
            link: "https://indafa.my.id/",
            tech: ["Laravel", "PHP", "CMS", "Bootstrap"],
            type: "Website & CMS",
        },
        {
            title: "Aplikasi LMS SMA Al - Furqon Driyorejo (Pondok Pesantren Al Furqon)",
            description: "Aplikasi Learning Management System (LMS) untuk SMA Al - Furqon Driyorejo (Pondok Pesantren Al Furqon) dengan fitur manajemen pembelajaran, materi, tugas, dan sistem akun siswa.",
            image: "/image/website_sekolah/Aplikasi LMS SMA Al - Furqon Driyorejo (Pondok Pesantren Al Furqon).gif",
            link: "https://lmssmaalfurqon.my.id/login",
            demoLink: "https://website-lms-sma-al-furqon-for-demo-three.vercel.app/",
            tech: ["React.JS", "Next.JS", "Firebase Cloud Messaging", "Database Neon Tech"],
            type: "Web & Mobile App",
        },
        {
            title: "Website SMA Al - Furqon Driyorejo",
            description: "Website profil resmi SMA Al - Furqon Driyorejo dengan informasi sekolah, program pendidikan, berita, dan galeri kegiatan sekolah.",
            image: "/image/website_sekolah/Website SMA Al - Furqon Driyorejo.gif",
            link: "https://smaalfurqondriyorejo.sch.id/",
            tech: ["React Js", "Next Js", "Database Neon Tech"],
            type: "Website Sekolah",
        },
        {
            title: "Executive Sales Dashboard Visualization - Angular 18",
            type: "Dashboard Analytics",
            description: "Dashboard visualisasi penjualan interaktif real-time dengan chart responsif (Line Chart, Doughnut Chart, Bar Chart), statistik transaksi, dan manajemen data menggunakan Angular 18.",
            tech: ["Angular 18", "TypeScript", "Chart.js", "Tailwind CSS"],
            image: "/image/dashboard-visualization/dashboard-visualization-angular.png",
            link: "https://dashboard-visualization-angular.netlify.app/"
        },
        {
            title: "Executive Sales Dashboard Visualization - React.js",
            type: "Dashboard Analytics",
            description: "Dashboard visualisasi penjualan interaktif real-time dengan komponen modular, Chart.js, dan state management menggunakan React.js.",
            tech: ["React.js", "JavaScript", "Chart.js", "Tailwind CSS"],
            image: "/image/dashboard-visualization/dashboard-visualization-react.png",
            link: "https://dashboard-visualization-react.netlify.app/"
        },
        {
            title: "Executive Sales Dashboard Visualization - Vue.js",
            type: "Dashboard Analytics",
            description: "Dashboard visualisasi penjualan interaktif real-time berbasis komponen reaktif dan visualisasi grafik data menggunakan Vue.js.",
            tech: ["Vue.js", "JavaScript", "Chart.js", "Tailwind CSS"],
            image: "/image/dashboard-visualization/dashboard-visualization-vue.png",
            link: "https://dashboard-visualization-vue.netlify.app/"
        },
        {
            title: "Executive Sales Dashboard Visualization - HTML, CSS & JS (Chart.js)",
            type: "Dashboard Analytics",
            description: "Dashboard visualisasi penjualan interaktif real-time menggunakan HTML, CSS, JavaScript Native, dan Chart.js.",
            tech: ["HTML5", "CSS3", "JavaScript", "Chart.js"],
            image: "/image/dashboard-visualization/dashboard-html-css-js-with-chart-js.png",
            link: "https://dashboard-html-css-js-with-chart-js.netlify.app/"
        },
        {
            title: "Executive Sales Dashboard Visualization - (PHP API + JavaScript Fetch AJAX)",
            type: "Dashboard Analytics",
            description: "Dashboard visualisasi penjualan interaktif real-time dengan chart responsif agar halaman tidak perlu di-reload saat melakukan CRUD. Chart terdiri dari (Line Chart, Bar Chart, Pie Chart, Doughnut Chart, Radar Chart), statistik transaksi, dan visualisasi data bisnis dari database MySQL menggunakan PHP Native.",
            tech: ["PHP Native", "MySQL", "JavaScript", "Chart.js"],
            image: "/image/dashboard-visualization/dashboard-php-native-2.png",
            link: "https://dashboard-visualization.full.diskon.cloud/"
        },
        {
            title: "Prayoga.tech - Interactive Coding Learning Platform",
            type: "Web Application",
            description: "Platform belajar coding interaktif di browser dengan tantangan real-time, gamifikasi XP, streak harian.",
            tech: ["Next.js", "React.js", "Tailwind CSS"],
            image: "/image/dashboard-visualization/prayoga.tech.gif",
            link: "https://prayoga-tech-education.vercel.app/"
        },
        {
            title: "Aplikasi Reading Log SMKN 3 Malang",
            type: "Web Application",
            tech: ["PHP", "JavaScript", "Bootstrap"],
            image: "/image/website_sekolah/website-sekolah.gif",
            link: "https://readinglogsmkn3malang.com/"
        },
        {
            title: "Aplikasi Kasir Toko Tiga Putri Dewi",
            type: "Web & POS System",
            description: "Aplikasi kasir sederhana dengan fitur manajemen inventaris, transaksi penjualan, dan laporan penjualan.",
            tech: ["Laravel", "Tailwind CSS"],
            image: "/image/kasir/foto-slide.gif"
        },
        {
            title: "Website Buletin.Co.ID News App",
            type: "Web Application",
            description: "Aplikasi portal berita modern dengan sistem manajemen konten yang responsif.",
            tech: ["React.js", "Tailwind CSS"],
            image: "/image/Frame-2.png",
            link: "https://buletinco-roan.vercel.app/"
        },
        {
            title: "Inventory Management System",
            type: "Web Application",
            description: "Aplikasi persediaan barang dengan antarmuka yang user-friendly dan fitur lengkap.",
            tech: ["Laravel", "Tailwind CSS"],
            image: "/image/Frame-4.png"
        },
        {
            title: "Website HMI",
            type: "Website & Blog",
            description: "Blog website resmi Himpunan Mahasiswa Informatika yang dibangun dengan Laravel framework.",
            tech: ["Laravel", "PHP"],
            image: "/image/project-1.png",
            link: "http://hmi-unesa.my.id/"
        },
        {
            title: "Website Absensi Online Pegawai Non ASN",
            type: "Web Application",
            description: "Aplikasi absensi online dengan fitur pemindaian barcode untuk verifikasi kehadiran.",
            tech: ["PHP Native", "Barcode"],
            image: "/image/project-2.png"
        },
        {
            title: "Prayoga Coffee App",
            type: "Web Application",
            description: "Aplikasi web untuk mengirim pesan dan mengelola tugas harian.",
            tech: ["React.js", "AI Chatbot"],
            image: "/image/Frame-1.png"
        },
        {
            title: "Website Klasifikasi Status Gizi Pada Bayi Standard WHO",
            type: "Web Application",
            description: "Website klasifikasi status gizi pada bayi menggunakan metode KNN.",
            tech: ["PHP", "CSS"],
            image: "/image/Frame-12.png"
        },
        {
            title: "Aplikasi Messaging & To Do List",
            type: "Web Application",
            description: "Aplikasi web untuk mengirim pesan dan mengelola tugas harian.",
            tech: ["React.js", "Tailwind CSS"],
            image: "/image/Frame-9.png",
            link: "https://aplikasi-website-simple-quicks-pray.vercel.app/"
        },
        {
            title: "Aplikasi Absensi Sekolah Using Face Recognition",
            type: "Web Application",
            description: "Aplikasi absensi berbasis Face Recognition untuk lingkungan sekolah.",
            tech: ["CodeIgniter 4", "Face Recognition"],
            image: "/image/Frame-10.png"
        },
        {
            title: "Aplikasi Pengelolaan Data",
            type: "Web Application",
            description: "Aplikasi web untuk mengelola data dengan antarmuka interaktif.",
            tech: ["JavaScript", "Web Storage"],
            image: "/image/Frame-11.png"
        },
        {
            title: "AHES Maps - AR Navigation Mobile",
            type: "Android App (Flutter)",
            description: "Aplikasi navigasi AR untuk membantu pengguna menemukan rute haji dengan mudah.",
            tech: ["Flutter", "AR Navigation"],
            image: "/image/Frame-3.png"
        },
        {
            title: "Aplikasi E-Commerce & Marketplace Mobile",
            type: "Android & iOS App",
            description: "Aplikasi Android/iOS belanja online dengan checkout otomatis, dompet digital, dan pelacakan kurir.",
            tech: ["Flutter", "Payment Gateway"],
            image: "/image/Frame-7.png"
        },
        {
            title: "Website Aplikasi Poin Pelanggaran Siswa SMKN 2 Kota Mojokerto",
            type: "Web Application",
            description: "Website Aplikasi Poin Pelanggaran Siswa SMKN 2 Kota Mojokerto.",
            tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
            image: "/image/Frame-5.png"
        }
    ];

    return (
        <BuyerLayout>
            <Head title="Jasa Pembuatan Aplikasi Website & Android - Prayoga Tech Software House" />

            <div className="bg-slate-50 text-slate-900 min-h-screen">

                {/* 1. HERO SECTION */}
                <section className="relative overflow-hidden pt-12 pb-20 md:py-24 border-b border-slate-200 bg-gradient-to-b from-slate-50 via-indigo-50/30 to-white">
                    {/* Glowing Accent Orbs */}
                    <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
                    <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

                    <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                            {/* Left Hero Text */}
                            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100/80 border border-indigo-200 text-indigo-700 text-xs font-bold backdrop-blur-md">
                                    <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                                    <span>Software House & Developer Studio Resmi</span>
                                </div>

                                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight">
                                    Jasa Pembuatan Aplikasi <br className="hidden sm:inline" />
                                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600">
                                        Website & Android
                                    </span>
                                </h1>

                                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
                                    Wujudkan sistem digital, toko online, portal perusahaan, hingga aplikasi mobile Android impian Anda. Diproses cepat oleh tim developer berpengalaman, desain modern, kode clean, dan bergaransi maintenance resmi.
                                </p>

                                {/* Tech Badges */}
                                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
                                    {['Laravel', 'React.js', 'Next.js', 'Flutter', 'Android Native', 'Tailwind CSS', 'MySQL'].map((tech, idx) => (
                                        <span key={idx} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 text-[11px] font-mono font-bold shadow-2xs">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Hero Action Buttons */}
                                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                                    <Link
                                        href={route('katalog')}
                                        className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-indigo-600/25 transition-all hover:scale-105 flex items-center justify-center gap-2"
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                        </svg>
                                        Lihat Paket Website & Android
                                    </Link>
                                    <a
                                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Halo Prayoga Tech, saya ingin konsultasi pembuatan aplikasi Website / Android.')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-extrabold text-sm rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2"
                                    >
                                        <svg className="w-5 h-5 text-emerald-600 fill-current" viewBox="0 0 24 24">
                                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.45 5.489.002 9.961-4.47 9.964-9.964.002-2.661-1.033-5.161-2.915-7.044C16.438 1.713 13.935.672 12 1.72c-2.661 0-5.162 1.033-7.045 2.915C3.072 6.518 2.03 9.02 2.03 11.68c-.002 1.729.547 3.42 1.587 4.908l-.997 3.642 3.72-.975zm11.367-5.228c-.302-.15-1.787-.881-2.062-.981-.275-.101-.475-.15-.675.15-.2.3-.775.981-.95 1.181-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.487-.89-.793-1.492-1.773-1.667-2.073-.175-.3-.019-.461.13-.61.135-.133.302-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.625-.925-2.225-.244-.589-.491-.51-.675-.52-.175-.01-.375-.01-.575-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5 0 1.475 1.075 2.9 1.225 3.1.15.2 2.11 3.22 5.11 4.52.714.31 1.272.496 1.707.635.717.228 1.368.196 1.883.119.574-.085 1.787-.73 2.037-1.43.25-.7.25-1.3.175-1.43-.075-.13-.275-.205-.575-.355z" />
                                        </svg>
                                        Konsultasi WA Gratis
                                    </a>
                                </div>
                            </div>

                            {/* Right Hero Card / Visual Preview */}
                            <div className="lg:col-span-5 relative">
                                <div className="relative rounded-3xl bg-white border border-slate-200/90 p-6 shadow-xl backdrop-blur-xl space-y-6">
                                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-rose-500" />
                                            <div className="w-3 h-3 rounded-full bg-amber-500" />
                                            <div className="w-3 h-3 rounded-full bg-emerald-500" />
                                        </div>
                                        <span className="text-[11px] font-mono text-indigo-600 font-bold">Prayoga Tech Dev Studio</span>
                                    </div>

                                    {/* Feature Cards inside Hero Visual */}
                                    <div className="space-y-3">
                                        <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-xs">
                                                    <i className="fa-solid fa-globe"></i>
                                                </div>
                                                <div>
                                                    <h4 className="text-xs font-bold text-slate-900">Website & Web App</h4>
                                                    <p className="text-[10px] text-slate-500 font-medium">Laravel / React / Next.js</p>
                                                </div>
                                            </div>
                                            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold border border-emerald-200">Free Domain .com</span>
                                        </div>

                                        <div className="p-4 rounded-2xl bg-cyan-50/70 border border-cyan-100 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-cyan-600 text-white flex items-center justify-center font-bold text-lg shadow-xs">
                                                    <i className="fa-solid fa-mobile-screen-button"></i>
                                                </div>
                                                <div>
                                                    <h4 className="text-xs font-bold text-slate-900">Aplikasi Android</h4>
                                                    <p className="text-[10px] text-slate-500 font-medium">Flutter Cross-Platform</p>
                                                </div>
                                            </div>
                                            <span className="px-2.5 py-1 rounded-full bg-cyan-100 text-cyan-700 text-[10px] font-extrabold border border-cyan-200">Play Store Ready</span>
                                        </div>

                                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold text-lg shadow-xs">
                                                    <i className="fa-solid fa-bolt-lightning"></i>
                                                </div>
                                                <div>
                                                    <h4 className="text-xs font-bold text-slate-900">Garansi & Source Code</h4>
                                                    <p className="text-[10px] text-slate-500 font-medium">100% Hak Milik Klien</p>
                                                </div>
                                            </div>
                                            <span className="px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-extrabold border border-indigo-200">Garansi 1-6 Bln</span>
                                        </div>
                                    </div>

                                    <div className="pt-2 text-center border-t border-slate-100">
                                        <p className="text-xs text-slate-600 font-medium">
                                            <i className="fa-solid fa-rocket text-indigo-600 mr-1.5"></i> Mulai pengerjaan dari <strong className="text-indigo-700 font-black">Rp 950.000</strong> saja!
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. STATS BAR */}
                <section className="border-b border-slate-200 bg-white py-8">
                    <div className="max-w-7xl mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            <div className="space-y-1">
                                <h3 className="text-2xl md:text-3xl font-black text-indigo-600">150+</h3>
                                <p className="text-xs text-slate-600 font-bold">Proyek Web & App Completed</p>
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-2xl md:text-3xl font-black text-cyan-600">99.8%</h3>
                                <p className="text-xs text-slate-600 font-bold">Tingkat Kepuasan Klien</p>
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-2xl md:text-3xl font-black text-emerald-600">1-6 Bulan</h3>
                                <p className="text-xs text-slate-600 font-bold">Garansi Maintenance Resmi</p>
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-2xl md:text-3xl font-black text-amber-600">100%</h3>
                                <p className="text-xs text-slate-600 font-bold">Source Code Hak Milik</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. CORE SERVICE CATEGORIES GRID */}
                <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
                    <div className="text-center space-y-3 mb-12">
                        <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">Layanan Utama Kami</span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900">Spesialis Software House Website & Android</h2>
                        <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto font-medium">
                            Pilih jenis layanan pengembangan software yang sesuai dengan kebutuhan skala bisnis Anda.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Category Card 1 */}
                        <div className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-indigo-400 transition-all hover:-translate-y-1 group shadow-sm hover:shadow-md">
                            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-globe"></i>
                            </div>
                            <h3 className="text-base font-extrabold text-slate-900 mb-2">Jasa Pembuatan Website</h3>
                            <p className="text-xs text-slate-600 leading-relaxed mb-4 font-normal">
                                Company Profile, Landing Page, E-Commerce, dan Portal Berita dengan responsive design & SEO.
                            </p>
                            <Link href={route('katalog')} className="text-xs font-extrabold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1">
                                Lihat Paket Website &rarr;
                            </Link>
                        </div>

                        {/* Category Card 2 */}
                        <div className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-cyan-400 transition-all hover:-translate-y-1 group shadow-sm hover:shadow-md">
                            <div className="w-12 h-12 rounded-2xl bg-cyan-100 text-cyan-600 flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-mobile-screen-button"></i>
                            </div>
                            <h3 className="text-base font-extrabold text-slate-900 mb-2">Aplikasi Android Mobile</h3>
                            <p className="text-xs text-slate-600 leading-relaxed mb-4 font-normal">
                                Aplikasi Android Native & Flutter Cross-Platform modern, cepat, dan siap rilis di Google Play Store.
                            </p>
                            <Link href={route('katalog')} className="text-xs font-extrabold text-cyan-600 hover:text-cyan-800 inline-flex items-center gap-1">
                                Lihat Paket Android &rarr;
                            </Link>
                        </div>

                        {/* Category Card 3 */}
                        <div className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-amber-400 transition-all hover:-translate-y-1 group shadow-sm hover:shadow-md">
                            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-palette"></i>
                            </div>
                            <h3 className="text-base font-extrabold text-slate-900 mb-2">UI/UX Design (Figma)</h3>
                            <p className="text-xs text-slate-600 leading-relaxed mb-4 font-normal">
                                Perancangan antarmuka pengguna interaktif (clickable prototype) untuk aplikasi mobile & web.
                            </p>
                            <Link href={route('katalog')} className="text-xs font-extrabold text-amber-600 hover:text-amber-800 inline-flex items-center gap-1">
                                Lihat Paket UI/UX &rarr;
                            </Link>
                        </div>

                        {/* Category Card 4 */}
                        <div className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-emerald-400 transition-all hover:-translate-y-1 group shadow-sm hover:shadow-md">
                            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-bolt-lightning"></i>
                            </div>
                            <h3 className="text-base font-extrabold text-slate-900 mb-2">Maintenance & VPS Server</h3>
                            <p className="text-xs text-slate-600 leading-relaxed mb-4 font-normal">
                                Pemeliharaan rutin, perbaikan bug, backup otomatis, serta setup cloud VPS server (Nginx/SSL).
                            </p>
                            <Link href={route('katalog')} className="text-xs font-extrabold text-emerald-600 hover:text-emerald-800 inline-flex items-center gap-1">
                                Lihat Maintenance &rarr;
                            </Link>
                        </div>
                    </div>
                </section>

                {/* 4. FEATURED PRODUCTS & PACKAGES GRID */}
                <section className="py-16 bg-slate-100/60 border-y border-slate-200 px-4 md:px-8">
                    <div className="max-w-7xl mx-auto space-y-10">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div>
                                <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest">Katalog Paket Pilihan</span>
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">Paket Jasa Pembuatan Siap Pesan</h2>
                            </div>
                            <Link
                                href={route('katalog')}
                                className="px-5 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 rounded-xl transition-all shadow-xs self-start md:self-auto"
                            >
                                Lihat Semua Paket Jasa &rarr;
                            </Link>
                        </div>

                        {/* Products / Packages Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {products.map((product) => {
                                const packageCount = product.packages?.length || 0;
                                const minPrice = product.packages && product.packages.length > 0
                                    ? Math.min(...product.packages.map(p => p.price))
                                    : 0;

                                return (
                                    <div
                                        key={product.id}
                                        className="rounded-3xl bg-white border border-slate-200 overflow-hidden flex flex-col hover:border-indigo-400 transition-all hover:-translate-y-1 group shadow-sm hover:shadow-md"
                                    >
                                        <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-extrabold border border-indigo-200">
                                                        {product.category?.name || 'Paket Jasa'}
                                                    </span>
                                                    {product.badge && (
                                                        <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-white font-mono text-[9px] font-black uppercase shadow-xs">
                                                            {product.badge}
                                                        </span>
                                                    )}
                                                </div>

                                                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                                    {product.name}
                                                </h3>

                                                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-normal">
                                                    {product.description}
                                                </p>
                                            </div>

                                            {/* Package list preview */}
                                            <div className="space-y-2 pt-3 border-t border-slate-100">
                                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Pilihan Varian Paket:</p>
                                                {product.packages && product.packages.slice(0, 2).map((pkg) => (
                                                    <div key={pkg.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                                                        <div className="truncate pr-2">
                                                            <p className="font-bold text-slate-800 truncate">{pkg.name}</p>
                                                            <p className="text-[10px] text-slate-500 font-mono">Estimasi: {pkg.duration_days} Hari</p>
                                                        </div>
                                                        <span className="font-black text-indigo-600 shrink-0">{formatIDR(pkg.price)}</span>
                                                    </div>
                                                ))}
                                                {packageCount > 2 && (
                                                    <p className="text-[10px] text-slate-500 font-medium text-center pt-1">+ {packageCount - 2} varian paket lainnya</p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Card Footer CTA */}
                                        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
                                            <div>
                                                <span className="text-[10px] text-slate-500 block font-medium">Mulai dari</span>
                                                <span className="text-base font-black text-slate-900">{formatIDR(minPrice)}</span>
                                            </div>

                                            <Link
                                                href={route('product.show', product.slug)}
                                                className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all hover:scale-105"
                                            >
                                                Detail Paket &rarr;
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* 5. INTERACTIVE QUICK PROJECT ESTIMATOR */}
                <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
                    <div className="rounded-3xl bg-gradient-to-tr from-white via-indigo-50/50 to-white border border-indigo-100 p-6 md:p-12 shadow-xl relative overflow-hidden">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

                            <div className="lg:col-span-6 space-y-4">
                                <span className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold border border-cyan-200">
                                    Simulasi Anggaran Proyek Cepat
                                </span>
                                <h2 className="text-2xl sm:text-4xl font-black text-slate-900">Jasa Pembuatan Aplikasi Website & Android - Prayoga Tech</h2>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                                    Hitung perkiraan biaya proyek website atau aplikasi Android Anda secara instan. Pilih platform dan fitur yang Anda butuhkan di samping.
                                </p>

                                <div className="p-4 rounded-2xl bg-white border border-indigo-100 shadow-sm space-y-2">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-slate-600 font-bold">Estimasi Total Biaya:</span>
                                        <span className="text-2xl font-black text-indigo-600">{formatIDR(calculateEstimatedPrice())}</span>
                                    </div>
                                    <p className="text-[10px] text-slate-500 font-mono">
                                        *Harga bersifat estimasi awal dan dapat disesuaikan dengan brief final Anda.
                                    </p>
                                </div>

                                <a
                                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Halo Prayoga Tech, saya telah melakukan kalkulasi estimasi di website:\n- Platform: ${estPlatform}\n- Jenis: ${estCategory}\n- Estimasi Biaya: ${formatIDR(calculateEstimatedPrice())}\n\nSaya ingin konsultasi lebih lanjut.`)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all inline-flex items-center justify-center gap-2"
                                >
                                    Pesan Sesuai Estimasi Ini via WhatsApp &rarr;
                                </a>
                            </div>

                            {/* Estimator Options Form */}
                            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm">
                                {/* Option 1: Platform */}
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-800 block">1. Pilih Platform Target:</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {[
                                            { id: 'web', label: 'Website Dev' },
                                            { id: 'android', label: 'Aplikasi Android' },
                                            { id: 'bundle', label: 'Web + Android' },
                                        ].map((p) => (
                                            <button
                                                key={p.id}
                                                type="button"
                                                onClick={() => setEstPlatform(p.id)}
                                                className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${estPlatform === p.id
                                                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                                                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                                                    }`}
                                            >
                                                {p.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Option 2: Category */}
                                {estPlatform === 'web' && (
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-800 block">2. Tipe Website:</label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {[
                                                { id: 'company', label: 'Company Profile' },
                                                { id: 'shop', label: 'Toko Online' },
                                                { id: 'system', label: 'System Custom' },
                                            ].map((c) => (
                                                <button
                                                    key={c.id}
                                                    type="button"
                                                    onClick={() => setEstCategory(c.id)}
                                                    className={`py-2 px-3 text-[11px] font-bold rounded-xl border transition-all ${estCategory === c.id
                                                        ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                                                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                                                        }`}
                                                >
                                                    {c.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Option 3: Additional Features */}
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-800 block">3. Modul & Fitur Tambahan:</label>
                                    <div className="grid grid-cols-2 gap-2 text-xs">
                                        {[
                                            { key: 'payment', label: 'Payment Gateway (Midtrans)' },
                                            { key: 'notification', label: 'Push Notification / WA API' },
                                            { key: 'multilang', label: 'Multi Language System' },
                                            { key: 'playstore', label: 'Upload Google Play Store' },
                                        ].map((f) => (
                                            <label
                                                key={f.key}
                                                className={`p-2.5 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${estFeatures[f.key]
                                                    ? 'bg-indigo-50 border-indigo-300 text-indigo-900 font-bold'
                                                    : 'bg-slate-50 border-slate-200 text-slate-600'
                                                    }`}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={estFeatures[f.key]}
                                                    onChange={(e) => setEstFeatures({ ...estFeatures, [f.key]: e.target.checked })}
                                                    className="rounded bg-white border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                                />
                                                <span className="text-[11px] font-medium leading-snug">{f.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 6. FEATURED PORTFOLIO SHOWCASE */}
                <section className="py-16 bg-white border-t border-slate-200 px-4 md:px-8">
                    <div className="max-w-7xl mx-auto space-y-10">
                        <div className="text-center space-y-2">
                            <span className="text-xs font-extrabold text-cyan-600 uppercase tracking-widest bg-cyan-50 px-3 py-1 rounded-full border border-cyan-100">Bukti Hasil Kerja</span>
                            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">Portofolio Proyek Pilihan</h2>
                            <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto font-medium">
                                Beberapa hasil pengerjaan website dan aplikasi mobile yang telah dipercaya oleh para klien kami.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {portfolioShowcase.slice(0, visibleShowcaseCount).map((item, index) => (
                                <div key={index} className="rounded-3xl bg-white border border-slate-200 overflow-hidden hover:border-indigo-400 transition-all hover:-translate-y-1 group shadow-sm hover:shadow-md flex flex-col">
                                    <div className="h-48 bg-slate-100 overflow-hidden relative">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md border border-slate-200 text-indigo-700 text-[10px] font-extrabold px-3 py-1 rounded-full shadow-xs">
                                            {item.type}
                                        </div>
                                    </div>

                                    <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                                        <div className="space-y-2">
                                            <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                                {item.title}
                                            </h3>
                                            {item.description && (
                                                <p className="text-xs text-slate-600 leading-relaxed font-normal line-clamp-2">
                                                    {item.description}
                                                </p>
                                            )}
                                        </div>
                                        <div className="space-y-3 pt-2">
                                            <div className="flex flex-wrap gap-1.5">
                                                {item.tech.map((t, i) => (
                                                    <span key={i} className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                             <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                                                {item.link ? (
                                                    <a
                                                        href={item.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold rounded-xl transition-all shadow-2xs inline-flex items-center gap-1.5"
                                                    >
                                                        <span>Lihat Detail Proyek</span>
                                                        <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                                                    </a>
                                                ) : (
                                                    <a
                                                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Halo Prayoga Tech, saya ingin konsultasi & lihat detail proyek: ${item.title}`)}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold rounded-xl transition-all shadow-2xs inline-flex items-center gap-1.5"
                                                    >
                                                        <span>Lihat Detail Proyek</span>
                                                        <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                                                    </a>
                                                )}
                                                {item.demoLink && (
                                                    <a
                                                        href={item.demoLink}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="px-3.5 py-1.5 bg-cyan-600 hover:bg-cyan-700 text-white text-[11px] font-bold rounded-xl transition-all shadow-2xs inline-flex items-center gap-1.5"
                                                    >
                                                        <span>Demo Page</span>
                                                        <i className="fa-solid fa-external-link text-[10px]"></i>
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                            {visibleShowcaseCount < portfolioShowcase.length ? (
                                <button
                                    type="button"
                                    onClick={() => setVisibleShowcaseCount(prev => Math.min(prev + 3, portfolioShowcase.length))}
                                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl text-xs shadow-sm transition-all hover:scale-105 flex items-center gap-2"
                                >
                                    <span>Tampilkan Lebih Banyak</span>
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                            ) : (
                                portfolioShowcase.length > 3 && (
                                    <button
                                        type="button"
                                        onClick={() => setVisibleShowcaseCount(3)}
                                        className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-xl text-xs border border-slate-300 transition-all flex items-center gap-2"
                                    >
                                        <span>Sembunyikan Proyek</span>
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
                                        </svg>
                                    </button>
                                )
                            )}

                            <Link
                                href={route('katalog')}
                                className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 shadow-2xs rounded-xl text-xs font-bold transition-all"
                            >
                                Lihat Portofolio & Katalog Lengkap &rarr;
                            </Link>
                        </div>
                    </div>
                </section>

                {/* TESTIMONI FOTO KLIEN */}
                <TestimoniSection whatsappNumber={whatsappNumber} />

                {/* 7. WORKFLOW / STEP-BY-STEP PEMESANAN */}
                <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
                    <div className="text-center space-y-3 mb-12">
                        <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">Alur Pengerjaan Sederhana</span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900">6 Langkah Mudah Membuat Aplikasi Anda</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
                        {[
                            { step: '01', title: 'Konsultasi Brief', desc: 'Diskusi kebutuhan fitur, konsep warna, & modul aplikasi.' },
                            { step: '02', title: 'Pilih Paket', desc: 'Pilih varian paket website/android & estimasi waktu.' },
                            { step: '03', title: 'DP / Pembayaran', desc: 'Pembayaran aman via Transfer Bank / QRIS resmi.' },
                            { step: '04', title: 'Pengerjaan', desc: 'Pengembangan kode oleh tim developer berpengalaman.' },
                            { step: '05', title: 'Testing & Demo', desc: 'Review demo live aplikasi & revisi fitur.' },
                            { step: '06', title: 'Serah Terima', desc: 'Penyerahan Source Code, Domain, & Publish Play Store.' },
                        ].map((s, idx) => (
                            <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2 relative">
                                <span className="font-mono text-2xl font-black text-indigo-500 block">{s.step}</span>
                                <h3 className="text-xs font-extrabold text-slate-900">{s.title}</h3>
                                <p className="text-[11px] text-slate-600 leading-relaxed font-normal">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 8. CALL TO ACTION BANNER */}
                <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
                    <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-cyan-600 p-8 md:p-14 text-center space-y-6 shadow-xl relative overflow-hidden">
                        <h2 className="text-2xl sm:text-4xl font-black text-white max-w-2xl mx-auto leading-tight">
                            Siap Mengembangkan Aplikasi Website & Android Usaha Anda?
                        </h2>
                        <p className="text-indigo-100 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-medium">
                            Konsultasikan ide aplikasi Anda sekarang juga secara gratis. Tim konsultan software house kami siap membantu merealisasikan impian digital Anda.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                            <a
                                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Halo Prayoga Tech, saya ingin diskusi ide pembuatan aplikasi.')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-2xl shadow-lg transition-all hover:scale-105 flex items-center gap-2"
                            >
                                <i className="fa-brands fa-whatsapp text-base"></i>
                                <span>Diskusi Proyek via WhatsApp &rarr;</span>
                            </a>
                            <Link
                                href={route('katalog')}
                                className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs rounded-2xl border border-white/30 backdrop-blur-md transition-all"
                            >
                                Eksplor Katalog Paket Jasa
                            </Link>
                        </div>
                    </div>
                </section>

            </div>
        </BuyerLayout>
    );
}
