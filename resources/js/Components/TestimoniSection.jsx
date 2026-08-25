import React, { useState } from 'react';

export default function TestimoniSection({ whatsappNumber = '628990703408' }) {
    const [selectedImageIndex, setSelectedImageIndex] = useState(null);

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
        }
    ];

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
        <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="text-center space-y-4 mb-12">
                <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-4 py-1.5 rounded-full border border-indigo-100 shadow-2xs">
                    ⭐ Bukti Kepuasan Pelanggan
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                    Testimoni Real & Tangkapan Layar Klien
                </h2>
                <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-normal">
                    Kepercayaan Anda adalah prioritas kami. Lihat langsung pengalaman dan tangkapan layar diskusi, transfer, serta hasil pengerjaan project dari para klien Prayoga Tech.
                </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {testimonials.map((item, index) => (
                    <div
                        key={item.id}
                        className="group bg-white rounded-3xl border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
                    >
                        {/* Image Preview Container */}
                        <div
                            onClick={() => openModal(index)}
                            className="relative cursor-pointer overflow-hidden bg-slate-100 aspect-[4/3] group-hover:opacity-95 transition-all"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            />
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                                <span className="text-white text-xs font-bold flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                    </svg>
                                    Perbesar Foto
                                </span>
                                <span className="text-amber-400 text-xs font-black flex items-center gap-1">
                                    ★ 5.0
                                </span>
                            </div>
                            {/* Badge */}
                            <div className="absolute top-3 left-3 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md">
                                {item.tag}
                            </div>
                        </div>

                        {/* Card Content */}
                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                            <div className="space-y-2">
                                {/* Stars & Date */}
                                <div className="flex items-center justify-between">
                                    <div className="flex text-amber-400 text-sm gap-0.5">
                                        {[...Array(item.rating)].map((_, i) => (
                                            <span key={i}>★</span>
                                        ))}
                                    </div>
                                    <span className="text-[11px] font-medium text-slate-400">{item.date}</span>
                                </div>

                                <h3 className="text-base font-extrabold text-slate-900 leading-snug group-hover:text-indigo-600 transition-colors">
                                    {item.title}
                                </h3>

                                <p className="text-xs text-slate-600 leading-relaxed font-normal line-clamp-3">
                                    "{item.desc}"
                                </p>
                            </div>

                            {/* Client Footer */}
                            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-xs border border-indigo-200">
                                        ✓
                                    </div>
                                    <div>
                                        <div className="text-xs font-black text-slate-900">{item.client}</div>
                                        <div className="text-[10px] text-slate-500">Klien Terverifikasi</div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => openModal(index)}
                                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1"
                                >
                                    Lihat Detail &rarr;
                                </button>
                            </div>
                        </div>
                    </div>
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
