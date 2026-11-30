"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";

interface PixelResourceCardProps {
    href: string;
    number: string;
    title: string;
    footerText: string;
    color: string;
    children: React.ReactNode;
}

function CornerCut({ className = "" }: { className?: string }) {
    return (
        <span
            className={`absolute h-[18px] w-[18px] border-[#111111] ${className}`}
            aria-hidden="true"
        />
    );
}

function CardIconImage({ src, alt }: { src: string; alt: string }) {
    return (
        <motion.img
            src={src}
            alt={alt}
            className="h-[118px] w-[118px] object-contain select-none md:h-[128px] md:w-[128px]"
            style={{ imageRendering: "pixelated" }}
            variants={{
                idle: { scale: 1, y: 0, rotate: 0, filter: "drop-shadow(0px 4px 0px rgba(17,17,17,0.18))" },
                hover: { scale: 1.13, y: -6, rotate: -3, filter: "drop-shadow(0px 10px 0px rgba(17,17,17,0.25))" },
            }}
            transition={{ type: "spring", stiffness: 340, damping: 18 }}
            draggable={false}
        />
    );
}

function PixelResourceCard({ href, number, title, footerText, color, children }: PixelResourceCardProps) {
    return (
        <Link href={href} className="group block shrink-0 snap-start hover:z-50" aria-label={title}>
            <motion.article
                className="relative h-[360px] w-[190px] cursor-pointer bg-[#FDFDFD] p-[14px] transition-colors md:h-[382px] md:w-[206px]"
                style={{
                    "--accent": color,
                    clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                    boxShadow: `6px 6px 0 ${color}, 9px 9px 0 #111111`,
                } as React.CSSProperties}
                initial="idle"
                whileHover="hover"
                variants={{
                    idle: { x: 0, y: 0 },
                    hover: { x: -3, y: -5 },
                }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
            >
                <span className="pointer-events-none absolute inset-0 border-[3px] border-[#111111]" />
                <span className="pointer-events-none absolute left-[3px] top-[3px] h-[5px] w-[10px] bg-[#111111]" />
                <span className="pointer-events-none absolute bottom-[3px] right-[3px] h-[10px] w-[5px] bg-[#111111]" />
                <span
                    className="absolute right-[18px] top-[26px] h-[10px] w-[10px] border-2 border-[#111111] bg-[var(--accent)] shadow-[1px_1px_0_#111111]"
                    aria-hidden="true"
                />

                <div className="relative z-10 flex h-full flex-col">
                    <div className="mb-3">
                        <div
                            className="font-['Press_Start_2P'] text-[28px] leading-none md:text-[30px]"
                            style={{
                                color,
                                textShadow: "2px 0 #FFFFFF, 0 2px #FFFFFF, 2px 2px #111111",
                            }}
                        >
                            {number}
                        </div>
                        <h3 className="mt-2 min-h-[30px] font-['Press_Start_2P'] text-[11px] leading-[1.35] text-[#111111] md:text-[12px]">
                            {title}
                        </h3>
                    </div>

                    <div className="relative mb-3 h-[166px] overflow-hidden border border-[#9D9D9D] bg-[#F7F7F7] md:h-[178px]">
                        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(#111111 1px, transparent 1px), linear-gradient(90deg, #111111 1px, transparent 1px)", backgroundSize: "12px 12px" }} />
                        <CornerCut className="left-0 top-0 border-l-[3px] border-t-[3px]" />
                        <CornerCut className="right-0 top-0 border-r-[3px] border-t-[3px]" />
                        <CornerCut className="bottom-0 left-0 border-b-[3px] border-l-[3px]" />
                        <CornerCut className="bottom-0 right-0 border-b-[3px] border-r-[3px]" />
                        <span className="absolute left-0 top-0 h-[4px] w-10 bg-[var(--accent)]" />
                        <span className="absolute bottom-0 right-0 h-[4px] w-10 bg-[var(--accent)]" />
                        <div className="relative flex h-full items-center justify-center p-3">
                            {children}
                        </div>
                    </div>

                    <span className="mx-auto mb-3 block h-px w-[74%] bg-[repeating-linear-gradient(90deg,#AAAAAA_0_4px,transparent_4px_8px)]" />

                    <p className="flex min-h-[42px] items-center justify-center text-center font-['Nunito'] text-[13px] font-black leading-[1.1] text-[#111111] md:text-[14px]">
                        {footerText}
                    </p>

                    <div className="mt-auto flex justify-center gap-3 pb-1">
                        <span className="h-[8px] w-[8px] border border-[#111111] bg-[var(--accent)]" />
                        <span className="h-[8px] w-[8px] bg-[#111111]" />
                        <span className="h-[8px] w-[8px] bg-[#111111]" />
                    </div>
                </div>
            </motion.article>
        </Link>
    );
}

function PixelPokeball({ size = 38 }: { size?: number }) {
    return (
        <div
            className="relative shrink-0 overflow-hidden rounded-full border-[3px] border-[#111111] bg-white shadow-[2px_2px_0_#111111]"
            style={{ width: size, height: size }}
        >
            <div className="absolute inset-x-0 top-0 h-1/2 bg-[#E11D1D]" />
            <div className="absolute left-0 top-1/2 h-[3px] w-full -translate-y-1/2 bg-[#111111]" />
            <div className="absolute left-1/2 top-1/2 h-[36%] w-[36%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#111111] bg-white" />
        </div>
    );
}

function PokedexGraphic() {
    return (
        <motion.div
            className="relative h-[132px] w-[96px] -rotate-6 bg-[#E11D1D] p-3 shadow-[5px_5px_0_#111111]"
            style={{ clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)" }}
            variants={{ hover: { rotate: -2, scale: 1.04 } }}
        >
            <div className="absolute inset-0 border-[4px] border-[#111111]" />
            <div className="absolute left-4 top-3 h-6 w-6 rounded-full border-[3px] border-[#111111] bg-[#40C9FF] shadow-[inset_2px_2px_0_#FFFFFF]" />
            <div className="absolute right-4 top-5 h-2 w-2 bg-[#111111]" />
            <div className="mt-10 flex h-[64px] items-center justify-center border-[3px] border-[#111111] bg-[#F7F7F7]">
                <PixelPokeball size={42} />
            </div>
            <div className="mx-auto mt-3 h-2 w-12 bg-[#111111]" />
        </motion.div>
    );
}

function TypesGraphic() {
    const types = [
        { icon: "fire.svg", color: "#EF4444", x: 50, y: 8 },
        { icon: "water.svg", color: "#38BDF8", x: 92, y: 34 },
        { icon: "grass.svg", color: "#4ADE80", x: 86, y: 82 },
        { icon: "electric.svg", color: "#FACC15", x: 38, y: 98 },
        { icon: "poison.svg", color: "#A855F7", x: 0, y: 70 },
        { icon: "ghost.svg", color: "#6B7280", x: 4, y: 26 },
    ];

    return (
        <motion.div className="relative h-[136px] w-[136px]" variants={{ hover: { rotate: 8 } }}>
            <div className="absolute left-1/2 top-1/2 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[4px] border-[#111111] bg-white shadow-[3px_3px_0_#111111]">
                <PixelPokeball size={62} />
            </div>
            {types.map((type) => (
                <div
                    key={type.icon}
                    className="absolute flex h-[44px] w-[44px] items-center justify-center rounded-full border-[3px] border-[#111111] shadow-[3px_3px_0_#111111]"
                    style={{ left: type.x, top: type.y, backgroundColor: type.color }}
                >
                    <img src={`/icons/${type.icon}`} alt="" className="h-6 w-6 object-contain brightness-0" />
                </div>
            ))}
        </motion.div>
    );
}

function LocationsGraphic() {
    return (
        <div className="relative h-[132px] w-[142px]">
            <div className="absolute inset-x-3 bottom-1 h-[92px] rounded-[18px] border-[3px] border-[#111111] bg-[#51C76B] shadow-[4px_4px_0_#111111]" />
            <div className="absolute bottom-4 left-6 h-12 w-12 rounded-full bg-[#34D399]" />
            <div className="absolute bottom-5 right-4 h-12 w-16 rounded-full border-[3px] border-[#111111] bg-[#0EA5E9]" />
            <div className="absolute bottom-9 left-4 h-5 w-24 rotate-[-14deg] border-y-[3px] border-[#111111] bg-[#F4D35E]" />
            <div className="absolute left-5 top-7 h-0 w-0 border-x-[22px] border-b-[44px] border-x-transparent border-b-[#8B8B8B] drop-shadow-[3px_3px_0_#111111]" />
            <div className="absolute left-12 top-20 h-8 w-5 border-[2px] border-[#111111] bg-[#138A36]" />
            <motion.div className="absolute right-11 top-[30px]" animate={{ y: [0, -8, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
                <div className="relative h-12 w-10">
                    <div className="absolute left-1 top-0 h-10 w-10 rotate-45 rounded-[50%_50%_50%_0] border-[3px] border-[#111111] bg-[#E11D1D]" />
                    <div className="absolute left-[15px] top-[11px] h-3 w-3 rounded-full bg-white" />
                </div>
            </motion.div>
        </div>
    );
}

function GenerationsGraphic() {
    return (
        <div className="relative flex h-[140px] w-[112px] items-center justify-center">
            <div className="absolute top-2 h-5 w-20 rounded-t-lg border-[3px] border-[#111111] bg-[#6B4F3D]" />
            <div className="absolute bottom-1 h-5 w-20 rounded-b-lg border-[3px] border-[#111111] bg-[#6B4F3D]" />
            <div className="relative h-[118px] w-[72px] border-[4px] border-[#111111] bg-white shadow-[5px_5px_0_#111111]">
                <div className="absolute inset-x-0 top-0 h-5 border-b-[3px] border-[#111111] bg-[#D1D5DB]" />
                <div className="absolute inset-x-0 bottom-0 h-5 border-t-[3px] border-[#111111] bg-[#D1D5DB]" />
                <motion.div
                    className="absolute left-1/2 top-1/2 h-[72px] w-[40px] -translate-x-1/2 -translate-y-1/2 bg-[#8B5CF6]"
                    animate={{ height: [56, 82, 56], opacity: [0.75, 1, 0.75] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute left-1/2 top-1/2 h-[78px] w-px -translate-x-1/2 -translate-y-1/2 bg-white/50" />
            </div>
        </div>
    );
}

function MovesGraphic() {
    const rows: Array<{ color: string; width: number }> = [
        { color: "#9CA3AF", width: 42 },
        { color: "#EF4444", width: 70 },
        { color: "#38BDF8", width: 52 },
        { color: "#FACC15", width: 60 },
    ];

    return (
        <div className="relative w-[132px] rounded-md border-[4px] border-[#111111] bg-[#222222] p-3 shadow-[5px_5px_0_#111111]">
            {rows.map((row, index) => (
                <div key={row.color} className="mb-3 flex items-center gap-2 last:mb-0">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#111111] bg-white">
                        <span className="h-3 w-3 rotate-45" style={{ backgroundColor: row.color }} />
                    </div>
                    <div className="h-3 flex-1 border border-[#111111] bg-[#555555]">
                        <motion.div
                            className="h-full"
                            style={{ backgroundColor: row.color, width: `${row.width}%` }}
                            animate={{ width: [`${Math.max(20, row.width - 18)}%`, `${row.width}%`, `${Math.max(20, row.width - 18)}%`] }}
                            transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.15 }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}

function AbilitiesGraphic() {
    return (
        <div className="relative h-[142px] w-[112px]">
            <motion.div className="absolute inset-x-9 top-2 h-[126px] border-[5px] border-[#111111] bg-[#35C9D9]" variants={{ hover: { scaleY: 1.05 } }} />
            <div className="absolute left-1/2 top-3 h-[34px] w-[34px] -translate-x-1/2 rounded-full border-[4px] border-[#111111] bg-[#F7F7F7]" />
            <div className="absolute left-1/2 top-[54px] h-[34px] w-[34px] -translate-x-1/2 rounded-full border-[4px] border-[#111111] bg-[#F7F7F7]" />
            <div className="absolute bottom-3 left-1/2 h-[34px] w-[34px] -translate-x-1/2 rounded-full border-[4px] border-[#111111] bg-[#F7F7F7]" />
            {[0, 1, 2, 3].map((i) => (
                <motion.span
                    key={i}
                    className="absolute h-2 w-2 rotate-45 bg-[#35C9D9]"
                    style={{ left: `${8 + i * 30}px`, top: `${26 + (i % 2) * 70}px` }}
                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.3, 0.8] }}
                    transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.2 }}
                />
            ))}
        </div>
    );
}

function NaturesGraphic() {
    const stats = [
        [50, 8],
        [94, 32],
        [94, 82],
        [50, 116],
        [6, 82],
        [6, 32],
    ];

    return (
        <div className="relative h-[138px] w-[138px]">
            <svg className="absolute inset-0" viewBox="0 0 138 138">
                <polygon points="69,18 108,42 108,96 69,120 30,96 30,42" fill="none" stroke="#D9466D" strokeWidth="2" />
                <polygon points="69,34 92,49 92,88 69,104 46,88 46,49" fill="none" stroke="#D9466D" strokeWidth="1.5" opacity="0.65" />
                <polygon points="69,34 94,50 88,88 69,98 44,88 50,49" fill="#F43F6D" opacity="0.9" />
                <line x1="69" y1="12" x2="69" y2="126" stroke="#D9466D" strokeWidth="1.5" />
                <line x1="20" y1="39" x2="118" y2="99" stroke="#D9466D" strokeWidth="1.5" />
                <line x1="118" y1="39" x2="20" y2="99" stroke="#D9466D" strokeWidth="1.5" />
            </svg>
            {stats.map(([x, y], index) => (
                <span key={index} className="absolute h-2 w-2 border border-[#D9466D] bg-[#F43F6D]" style={{ left: x, top: y }} />
            ))}
        </div>
    );
}

function MachinesGraphic() {
    return (
        <motion.div
            className="relative h-[116px] w-[116px] rounded-full border-[5px] border-[#111111] shadow-[5px_5px_0_#111111]"
            style={{ background: "conic-gradient(#E5E7EB, #8A8A8A, #F8FAFC, #6B7280, #E5E7EB)" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
            <div className="absolute inset-7 rounded-full border-[4px] border-[#111111] bg-[#F7F7F7]" />
            <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#111111]" />
            <div className="absolute left-1/2 top-2 h-11 w-2 -translate-x-1/2 bg-white/60" />
        </motion.div>
    );
}

function ItemsGraphic() {
    return (
        <div className="relative h-[136px] w-[118px]">
            <div className="absolute bottom-0 left-4 h-[92px] w-[90px] rounded-b-[18px] rounded-t-[34px] border-[4px] border-[#111111] bg-[#F59E0B] shadow-[5px_5px_0_#111111]" />
            <div className="absolute bottom-[72px] left-[34px] h-9 w-[50px] rounded-t-[22px] border-[4px] border-b-0 border-[#111111] bg-[#FDBA3B]" />
            <div className="absolute bottom-[45px] left-[25px] h-10 w-[70px] rounded-md border-[3px] border-[#111111] bg-[#D97706]" />
            <div className="absolute left-2 top-1"><PixelPokeball size={28} /></div>
            <div className="absolute bottom-4 left-7 h-5 w-6 rounded border-[2px] border-[#111111] bg-[#B45309]" />
            <div className="absolute bottom-4 right-7 h-5 w-6 rounded border-[2px] border-[#111111] bg-[#B45309]" />
        </div>
    );
}

function BerriesGraphic() {
    return (
        <div className="relative h-[136px] w-[132px]">
            <div className="absolute left-1/2 top-0 h-10 w-8 -translate-x-1/2 rounded-t-full border-[3px] border-[#111111] bg-[#22C55E]" />
            <div className="absolute left-[35px] top-14 h-12 w-10 rounded-full border-[3px] border-[#111111] bg-[#EF476F] shadow-[3px_3px_0_#111111]" />
            <div className="absolute right-[33px] top-14 h-12 w-10 rounded-full border-[3px] border-[#111111] bg-[#2563EB] shadow-[3px_3px_0_#111111]" />
            <div className="absolute left-[49px] top-[84px] h-12 w-10 rounded-full border-[3px] border-[#111111] bg-[#7C3AED] shadow-[3px_3px_0_#111111]" />
            <div className="absolute left-[56px] top-[42px] h-11 w-9 rounded-full border-[3px] border-[#111111] bg-[#F97316] shadow-[3px_3px_0_#111111]" />
            {[0, 1, 2, 3].map((i) => (
                <span key={i} className="absolute h-2 w-2 bg-white" style={{ left: 42 + i * 18, top: 67 + (i % 2) * 24 }} />
            ))}
        </div>
    );
}

function CompareGraphic() {
    return (
        <div className="relative flex h-[130px] w-[136px] flex-col items-center justify-center">
            <div className="font-['Press_Start_2P'] text-[46px] leading-none text-[#0B78D0]" style={{ textShadow: "4px 4px 0 #E11D1D, 6px 6px 0 #111111" }}>
                VS
            </div>
            <div className="mt-4 h-3 w-[92px] border-[2px] border-[#111111] bg-white">
                <motion.div className="h-full bg-[#E11D1D]" animate={{ width: ["30%", "70%", "30%"] }} transition={{ duration: 1.8, repeat: Infinity }} />
            </div>
            <div className="mt-2 h-3 w-[92px] border-[2px] border-[#111111] bg-white">
                <motion.div className="h-full bg-[#0B78D0]" animate={{ width: ["68%", "35%", "68%"] }} transition={{ duration: 1.8, repeat: Infinity }} />
            </div>
        </div>
    );
}

function BuilderGraphic() {
    return (
        <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 6 }).map((_, index) => (
                <motion.div
                    key={index}
                    variants={{ hover: { y: index % 2 === 0 ? -4 : 4 } }}
                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                >
                    <PixelPokeball size={38} />
                </motion.div>
            ))}
        </div>
    );
}

function FavoritesGraphic() {
    return (
        <div className="relative flex h-[130px] w-[130px] items-center justify-center">
            {[0, 1, 2, 3].map((i) => (
                <motion.span
                    key={i}
                    className="absolute font-['Press_Start_2P'] text-[13px] text-[#FF4F76]"
                    style={{ left: `${12 + i * 28}px`, top: `${14 + (i % 2) * 82}px` }}
                    animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.2, 0.8] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.18 }}
                >
                    +
                </motion.span>
            ))}
            <motion.div
                className="font-['Press_Start_2P'] text-[66px] leading-none text-[#FF4F76]"
                style={{ textShadow: "4px 4px 0 #111111" }}
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
            >
                ♥
            </motion.div>
        </div>
    );
}

export function PokedexCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="01" title="POKÉDEX" footerText="Explora todos los Pokémon" color="#CC0000">
            <CardIconImage src="/images/home-cards/pokedex.png" alt="Pokédex" />
        </PixelResourceCard>
    );
}

export function TypesCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="02" title="TIPOS" footerText="Conoce los tipos y sus fortalezas" color="#2F80D9">
            <CardIconImage src="/images/home-cards/types.png" alt="Tipos" />
        </PixelResourceCard>
    );
}

export function LocationsCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="03" title="LOCACIONES" footerText="Explora todas las locaciones" color="#4CAF2E">
            <CardIconImage src="/images/home-cards/locations.png" alt="Locaciones" />
        </PixelResourceCard>
    );
}

export function GenerationsCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="04" title="GENERACIONES" footerText="Revive cada generación" color="#7E57C2">
            <CardIconImage src="/images/home-cards/generations.png" alt="Generaciones" />
        </PixelResourceCard>
    );
}

export function MovesCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="05" title="MOVIMIENTOS" footerText="Descubre todos los movimientos" color="#F2A900">
            <CardIconImage src="/images/home-cards/moves.png" alt="Movimientos" />
        </PixelResourceCard>
    );
}

export function AbilitiesCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="06" title="HABILIDADES" footerText="Explora habilidades y sus efectos" color="#39B7C8">
            <CardIconImage src="/images/home-cards/abilities.png" alt="Habilidades" />
        </PixelResourceCard>
    );
}

export function NaturesCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="07" title="NATURALEZAS" footerText="Encuentra la naturaleza perfecta" color="#F05278">
            <CardIconImage src="/images/home-cards/natures.png" alt="Naturalezas" />
        </PixelResourceCard>
    );
}

export function MachinesCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="08" title="TMs / MOs" footerText="Revisa las máquinas técnicas" color="#888888">
            <CardIconImage src="/images/home-cards/machines.png" alt="TMs / MOs" />
        </PixelResourceCard>
    );
}

export function ItemsCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="09" title="OBJETOS" footerText="Explora todos los objetos" color="#F97316">
            <ItemsGraphic />
        </PixelResourceCard>
    );
}

export function BerriesCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="10" title="BAYAS" footerText="Descubre todas las bayas" color="#4CAF2E">
            <BerriesGraphic />
        </PixelResourceCard>
    );
}

export function CompareCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="11" title="COMPARADOR" footerText="Compara Pokémon y estadísticas" color="#2F80D9">
            <CompareGraphic />
        </PixelResourceCard>
    );
}

export function BuilderCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="12" title="CONSTRUCTOR" footerText="Crea tu equipo ideal" color="#7E57C2">
            <BuilderGraphic />
        </PixelResourceCard>
    );
}

export function FavoritesCard({ href }: { href: string }) {
    return (
        <PixelResourceCard href={href} number="13" title="FAVORITOS" footerText="Tus Pokémon favoritos" color="#F05278">
            <FavoritesGraphic />
        </PixelResourceCard>
    );
}

export const TypesCardPlaceholder = TypesCard;
