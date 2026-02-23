"use client";

import React from "react";

export interface LabSpecification {
    label: string;
    value: string;
}

export interface LabData {
    labNo: string;
    labName: string;
    title: string;
    purchaseYear: string;
    quantity: number;
    specifications: LabSpecification[];
}

/* ─── icon helpers ─── */

const IconHash = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
    </svg>
);

const IconCalendar = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const IconMonitor = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const IconCpu = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2M7 7h10v10H7V7z" />
    </svg>
);

export default function LabPageLayout({ data }: { data: LabData }) {
    const stats = [
        { icon: <IconHash />, label: "Lab No.", value: data.labNo },
        { icon: <IconCalendar />, label: "Established", value: data.purchaseYear },
        { icon: <IconMonitor />, label: "Systems", value: String(data.quantity) },
    ];

    return (
        <section className="h-screen bg-gradient-to-b from-navy-50 to-white overflow-hidden flex flex-col">
            {/* ── Compact Hero ── */}
            <div className="relative overflow-hidden bg-gradient-to-br from-primary-700 via-primary-800 to-navy-900">
                {/* decorative circles — smaller */}
                <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5" />
                <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-accent-500/10" />

                <div className="relative container-custom py-3 lg:py-4">
                    {/* breadcrumb */}
                    <nav className="flex items-center gap-1.5 text-primary-200 text-xs font-medium mb-2">
                        <a href="/" className="text-white transition-colors">Home</a>
                        <span>/</span>
                        <span className="text-white/90">Infrastructure</span>
                        <span>/</span>
                        <span className="text-white font-semibold">{data.title}</span>
                    </nav>

                    {/* Hero content + inline stat chips — side by side on lg */}
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-2">
                        <div className="flex-1 min-w-0">
                            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight tracking-tight">
                                {data.title}
                            </h1>
                            <p className="mt-2 text-primary-100 text-sm lg:text-base max-w-xl leading-relaxed">
                                State-of-the-art computing lab equipped with modern hardware for academic excellence and cutting-edge research.
                            </p>
                        </div>

                        {/* Stat chips — inline in the hero on desktop */}
                        <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
                            {stats.map((s, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-3 py-2 text-white"
                                >
                                    <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-white/15">
                                        {s.icon}
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-medium uppercase tracking-wider text-primary-200">{s.label}</p>
                                        <p className="text-base font-bold leading-none mt-0.5">{s.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Stat cards — visible only on mobile/tablet, hidden on lg+ */}
            <div className="container-custom -mt-3 relative z-10 lg:hidden">
                <div className="grid grid-cols-3 gap-3">
                    {stats.map((s, i) => (
                        <div
                            key={i}
                            className="flex flex-col items-center gap-1 bg-white rounded-xl px-2.5 py-2.5 shadow-md border border-navy-100/60 text-center"
                        >
                            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-600 text-white">
                                {s.icon}
                            </div>
                            <p className="text-[10px] font-medium text-navy-400 uppercase tracking-wider">{s.label}</p>
                            <p className="text-base font-bold text-navy-900">{s.value}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Specifications Card ── */}
            <div className="container-custom py-2 lg:py-3 flex-1">
                <div className="bg-white rounded-2xl shadow-lg border border-navy-100/50 overflow-hidden">
                    {/* card header — compact */}
                    <div className="px-4 lg:px-5 py-3 border-b border-navy-100 bg-gradient-to-r from-navy-50/80 to-white flex items-center gap-2">
                        <span className="flex items-center justify-center w-6 h-6 rounded-md bg-primary-100 text-primary-600">
                            <IconCpu />
                        </span>
                        <div>
                            <h2 className="font-display text-base lg:text-lg font-bold text-navy-900 leading-tight">
                                Hardware Specifications
                            </h2>
                            <p className="text-navy-400 text-xs leading-tight">{data.labName}</p>
                        </div>
                    </div>

                    {/* spec grid — 4 columns on desktop for density */}
                    <div className="px-4 lg:px-5 py-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                            {data.specifications.map((spec, i) => (
                                <div
                                    key={i}
                                    className="rounded-lg border border-navy-100 bg-navy-50/40 px-3 py-2 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/30"
                                >
                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-primary-600 mb-0.5">
                                        {spec.label}
                                    </p>
                                    <p className="text-sm text-navy-700 font-medium leading-snug">
                                        {spec.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
