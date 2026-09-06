import React, { useState, useEffect } from 'react';

export default function TestimoniSection({ whatsappNumber = '628990703408' }) {
    const [selectedImageIndex, setSelectedImageIndex] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlay, setIsAutoPlay] = useState(true);

    const testimonials = [
        {
            id: 1,
            title: 'Project Website IoT Alert Kebakaran Telegram',
            client: 'Mas Zalfa',
            rating: 5,
            tag: 'Verified Purchase',
            desc: 'Project Website IoT Kirim Notifikasi Alert Kebakaran Ke Pesan Telegram.',
            image: '/image/testimoni/Testimoni1.jpeg',
            date: 'Agustus 2026'
        },
        {
            id: 2,
            title: 'Aplikasi Reading Log SMKN 3 Malang',
            client: 'Amelia',
            rating: 5,
            tag: 'Verified Purchase',
            desc: 'Pengerjaan Aplikasi Reading Log SMKN 3 Malang.',
            image: '/image/testimoni/Testimoni2.jpeg',
            date: 'Agustus 2026'
        },
        {
            id: 3,
            title: 'Website Universitas Institut Darul Falah Bondowoso',
            client: 'Wanda',
            rating: 5,
            tag: 'Verified Purchase',
            desc: 'Pengembangan Website Universitas Institut Darul Falah Bondowoso.',
            image: '/image/testimoni/Testimoni3.jpeg',
            date: 'Agustus 2026'
        },
        {
            id: 4,
            title: 'Aplikasi LMS & Website SMA Al - Furqon Driyorejo',
            client: 'Drs. H. Budi Yulianto',
            rating: 5,
            tag: 'Verified Purchase',
            desc: 'Pengembangan Aplikasi LMS & Website Resmi SMA Al - Furqon Driyorejo (Pondok Pesantren Al Furqon).',
            image: '/image/testimoni/testimoni4.jpeg',
            date: 'September 2026'
        }
    ];

    // Total 4 foto -> Dengan 3 foto per slide, ada 2 posisi slide:
    // Slide 1: Foto 1, 2, 3 | Slide 2: Foto 2, 3, 4
    const totalSlides = 2;

    const slidePrev = () => {
        setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
    };

    const slideNext = () => {
        setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    };

    useEffect(() => {
        if (!isAutoPlay) return;
        const interval = setInterval(() => {
            slideNext();
        }, 5000);
        return () => clearInterval(interval);
    }, [isAutoPlay, currentIndex]);

    const openModal = (index) => {
        setSelectedImageIndex(index);
    };

    const closeModal = () => {
        setSelectedImageIndex(null);
    };

    const prevImage = () => {
        if (selectedImageIndex !== null) {
            setSelectedImageIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
        }
    };

    const nextImage = () => {
        if (selectedImageIndex !== null) {
            setSelectedImageIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
        }
    };

    return (
        <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="text-center space-y-2.5 mb-8">
                <span className="text-[11px] font-extrabold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-100 shadow-2xs">
                    ⭐ Bukti Kepuasan Pelanggan
                </span>
                <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Testimoni Real & Tangkapan Layar Klien
                </h2>
                <p className="text-slate-600 text-xs max-w-xl mx-auto leading-relaxed font-normal">
                    Kepercayaan Anda adalah prioritas kami. Lihat langsung tangkapan layar diskusi & hasil pengerjaan project klien Prayoga Tech.
                </p>
            </div>

            {/* Carousel Slider Controls Header */}
            <div className="flex items-center justify-between mb-4 px-1">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    TESTIMONI {currentIndex + 1} / {totalSlides}
                </span>
                <div className="flex items-center gap-1.5">
                    <button
                        onClick={slidePrev}
                        onMouseEnter={() => setIsAutoPlay(false)}
                        onMouseLeave={() => setIsAutoPlay(true)}
                        className="w-8 h-8 rounded-xl bg-white border border-slate-200 hover:border-indigo-500 text-slate-700 hover:text-indigo-600 shadow-xs flex items-center justify-center transition-all hover:scale-105 text-xs font-bold"
                        title="Sebelumnya"
                    >
                        ❮
                    </button>
                    <button
                        onClick={slideNext}
                        onMouseEnter={() => setIsAutoPlay(false)}
                        onMouseLeave={() => setIsAutoPlay(true)}
                        className="w-8 h-8 rounded-xl bg-white border border-slate-200 hover:border-indigo-500 text-slate-700 hover:text-indigo-600 shadow-xs flex items-center justify-center transition-all hover:scale-105 text-xs font-bold"
                        title="Selanjutnya"
                    >
                        ❯
                    </button>
                </div>
            </div>

            {/* 3-Photo Per Slide Track */}
            <div 
                className="overflow-hidden rounded-2xl p-1"
                onMouseEnter={() => setIsAutoPlay(false)}
                onMouseLeave={() => setIsAutoPlay(true)}
            >
                <div 
                    className="flex transition-transform duration-500 ease-out -mx-2"
                    style={{ transform: `translateX(-${currentIndex * 33.33333}%)` }}
                >
                    {testimonials.map((item, index) => (
                        <div key={item.id} className="w-full sm:w-1/2 lg:w-1/3 flex-shrink-0 px-2">
                            <div className="group bg-white rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between h-full">
                                {/* Image Preview Container */}
                                <div
                                    onClick={() => openModal(index)}
                                    className="relative cursor-pointer overflow-hidden bg-slate-100 h-48 group-hover:opacity-95 transition-all"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
                                        <span className="text-white text-[11px] font-bold flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/20">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                            </svg>
                                            Perbesar Foto
                                        </span>
                                        <span className="text-amber-400 text-[11px] font-extrabold bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-lg border border-white/20">
                                            ★ 5.0
                                        </span>
                                    </div>
                                    {/* Badge */}
                                    <div className="absolute top-2.5 left-2.5 bg-emerald-500 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md shadow-xs">
                                        {item.tag}
                                    </div>
                                </div>

                                {/* Card Content */}
                                <div className="p-4.5 flex-1 flex flex-col justify-between space-y-3 bg-white">
                                    <div className="space-y-2">
                                        {/* Stars & Date */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex text-amber-400 text-xs gap-0.5">
                                                {[...Array(item.rating)].map((_, i) => (
                                                    <span key={i}>★</span>
                                                ))}
                                            </div>
                                            <span className="text-[10px] font-medium text-slate-400">{item.date}</span>
                                        </div>

                                        <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-1">
                                            {item.title}
                                        </h3>

                                        <p className="text-[11px] text-slate-600 leading-relaxed font-normal line-clamp-2 italic">
                                            "{item.desc}"
                                        </p>
                                    </div>

                                    {/* Client Footer */}
                                    <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-[10px] border border-indigo-200">
                                                ✓
                                            </div>
                                            <div className="text-[11px] font-extrabold text-slate-800 truncate max-w-[130px]">
                                                {item.client}
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => openModal(index)}
                                            className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-0.5"
                                        >
                                            Detail &rarr;
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Exactly 2 Slider Dots */}
            <div className="flex justify-center items-center gap-2 mt-5">
                {[0, 1].map((slideIdx) => (
                    <button
                        key={slideIdx}
                        onClick={() => setCurrentIndex(slideIdx)}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                            slideIdx === currentIndex ? 'bg-indigo-600 w-8' : 'bg-slate-300 w-2.5 hover:bg-slate-400'
                        }`}
                        title={`Slide ${slideIdx + 1}`}
                    />
                ))}
            </div>

            {/* Bottom Callout */}
            <div className="mt-12 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg border border-slate-800">
                <div className="space-y-1 text-center sm:text-left">
                    <h4 className="text-base sm:text-lg font-black text-white">Ingin Menjadi Klien Puas Berikutnya?</h4>
                    <p className="text-slate-400 text-xs sm:text-sm">Konsultasikan ide software/aplikasi Anda secara gratis sekarang juga.</p>
                </div>
                <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Halo Prayoga Tech, saya lihat testimoni klien dan ingin konsultasi pembuatan aplikasi.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl shadow-md transition-all hover:scale-105 whitespace-nowrap flex items-center gap-2"
                >
                    <i className="fa-brands fa-whatsapp text-sm"></i>
                    <span>Konsultasi WhatsApp Sekarang &rarr;</span>
                </a>
            </div>

            {/* Interactive Lightbox Modal */}
            {selectedImageIndex !== null && (
                <div
                    className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 transition-all animate-fadeIn"
                    onClick={closeModal}
                >
                    <div
                        className="relative max-w-4xl w-full bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
                            <div>
                                <h3 className="text-sm sm:text-base font-black text-white">
                                    {testimonials[selectedImageIndex].title}
                                </h3>
                                <p className="text-xs text-slate-400">
                                    {testimonials[selectedImageIndex].client} • Foto Testimoni {selectedImageIndex + 1} dari {testimonials.length}
                                </p>
                            </div>
                            <button
                                onClick={closeModal}
                                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                                title="Tutup (Esc)"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Modal Body / Image */}
                        <div className="relative flex-1 bg-black overflow-auto flex items-center justify-center p-2 min-h-[300px]">
                            <img
                                src={testimonials[selectedImageIndex].image}
                                alt={testimonials[selectedImageIndex].title}
                                className="max-w-full max-h-[70vh] object-contain rounded-xl shadow-2xl"
                            />

                            {/* Nav Previous */}
                            <button
                                onClick={prevImage}
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white flex items-center justify-center border border-slate-700 shadow-lg transition-all hover:scale-110"
                                title="Foto Sebelumnya"
                            >
                                ❮
                            </button>

                            {/* Nav Next */}
                            <button
                                onClick={nextImage}
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white flex items-center justify-center border border-slate-700 shadow-lg transition-all hover:scale-110"
                                title="Foto Selanjutnya"
                            >
                                ❯
                            </button>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-4 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                            <p className="text-slate-300 italic font-normal text-center sm:text-left">
                                "{testimonials[selectedImageIndex].desc}"
                            </p>
                            <a
                                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Halo, saya berminat membuat aplikasi seperti pada ${testimonials[selectedImageIndex].title}.`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl transition-all whitespace-nowrap"
                            >
                                Tanyakan via WhatsApp &rarr;
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

