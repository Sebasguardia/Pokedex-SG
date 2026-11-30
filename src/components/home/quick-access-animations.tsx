"use client";

import { motion } from "framer-motion";
import React from "react";

export function PokedexAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40">
            {/* Top Device Bar */}
            <div className="absolute top-0 left-0 w-full h-[150px] bg-[#CC0000] border-b-[6px] border-[#111111]" style={{ clipPath: "polygon(0 0, 100% 0, 100% 60%, 65% 60%, 55% 100%, 0 100%)" }}>
                {/* Big Blue Lens */}
                <motion.div 
                    animate={{ boxShadow: ["0 0 10px #3B82F6", "0 0 40px #3B82F6", "0 0 10px #3B82F6"] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-6 left-6 w-16 h-16 rounded-full border-[4px] border-white bg-blue-500 shadow-[inset_-4px_-4px_10px_rgba(0,0,0,0.5)]"
                >
                    <div className="absolute top-2 left-2 w-4 h-4 bg-white rounded-full opacity-60" />
                </motion.div>
                
                {/* Status Lights */}
                <div className="absolute top-6 left-28 flex gap-3">
                    <motion.div animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1, repeat: Infinity, delay: 0.1 }} className="w-4 h-4 rounded-full bg-red-500 border-2 border-white" />
                    <motion.div animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1, repeat: Infinity, delay: 0.3 }} className="w-4 h-4 rounded-full bg-yellow-400 border-2 border-white" />
                    <motion.div animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1, repeat: Infinity, delay: 0.5 }} className="w-4 h-4 rounded-full bg-green-500 border-2 border-white" />
                </div>
            </div>

            {/* Inner Screen Scan Effect */}
            <div className="absolute top-[180px] left-8 right-8 bottom-8 bg-[#111111] border-[4px] border-[#CC0000] rounded-xl overflow-hidden">
                <motion.div 
                    animate={{ y: ["-10%", "110%", "-10%"] }} 
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 left-0 w-full h-[10px] bg-red-500/50 shadow-[0_0_20px_#EF4444]"
                />
                
                {/* Data lines */}
                <div className="absolute inset-8 flex flex-col gap-4">
                    {[1,2,3,4,5].map(i => (
                        <motion.div key={i} className="h-4 bg-white/20 rounded" initial={{ width: "0%" }} whileInView={{ width: Math.random() * 60 + 20 + "%" }} transition={{ duration: 1, delay: i * 0.2 }} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export function TypesAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden flex items-center justify-center bg-black/40">
            <svg viewBox="0 0 200 200" className="w-[150%] h-[150%] opacity-30">
                <defs>
                    <pattern id="hex" width="20" height="34.6" patternUnits="userSpaceOnUse" patternTransform="scale(2)">
                        <path d="M10 0 L20 5.77 L20 17.32 L10 23.09 L0 17.32 L0 5.77 Z" fill="none" stroke="var(--brand)" strokeWidth="1" />
                    </pattern>
                </defs>
                <motion.rect width="100%" height="100%" fill="url(#hex)" animate={{ x: [0, 40], y: [0, -69.2] }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }} style={{ "--brand": color } as any} />
            </svg>
            
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute w-[200px] h-[200px] border-[2px] border-dashed border-[#3B82F6]/50 rounded-full" />
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute w-[150px] h-[150px] border-[4px] border-[#3B82F6]/30 rounded-full" />
            
            {/* Pulsing Core */}
            <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="absolute w-24 h-24 bg-[#3B82F6]/40 blur-xl rounded-full" />
        </div>
    )
}

export function LocationsAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40 flex items-center justify-center">
            {/* Grid Pattern */}
            <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(16,185,129,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.2) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
            
            {/* Radar Sweep */}
            <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute w-[400px] h-[400px] rounded-full"
                style={{ background: "conic-gradient(from 0deg, transparent 70%, rgba(16,185,129,0.6) 100%)" }}
            />
            <div className="absolute w-[400px] h-[400px] border-2 border-[#10B981]/50 rounded-full" />
            
            {/* Dropping Pin */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 text-[#10B981]"
            >
                <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" stroke="black" strokeWidth="1">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" fill="black" />
                </svg>
            </motion.div>
            
            {/* Ripple */}
            <motion.div
                animate={{ scale: [1, 4], opacity: [0.8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                className="absolute w-12 h-4 border-[3px] border-[#10B981] rounded-[50%]"
                style={{ top: "calc(50% + 20px)" }}
            />
        </div>
    )
}

export function GenerationsAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40 flex flex-col items-center justify-center">
            {/* Gameboy screen border */}
            <div className="relative border-[8px] border-[#111111] bg-[#8BA320] w-[80%] h-[60%] rounded-lg p-4 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center">
                <motion.div 
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity, times: [0, 0.1, 0.2] }}
                    className="absolute top-2 left-2 text-[#111111] font-['Press_Start_2P'] text-[10px]"
                >
                    REC
                </motion.div>
                
                <h3 className="font-['Press_Start_2P'] text-[24px] text-[#111111]">GEN</h3>
                <motion.div 
                    className="font-['Press_Start_2P'] text-[60px] text-[#111111] mt-2"
                    animate={{ opacity: [1,0,1], scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    9
                </motion.div>
            </div>
            
            {/* Gameboy Buttons */}
            <div className="flex gap-12 mt-8">
                <div className="w-16 h-16 bg-[#111111] shadow-[4px_4px_0_rgba(0,0,0,0.5)] rounded-full flex items-center justify-center">
                    <motion.div whileHover={{ scale: 0.9 }} className="w-12 h-12 bg-red-600 rounded-full border-4 border-black" />
                </div>
                <div className="w-16 h-16 bg-[#111111] shadow-[4px_4px_0_rgba(0,0,0,0.5)] rounded-full flex items-center justify-center">
                    <motion.div animate={{ scale: [1,0.9,1] }} transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }} className="w-12 h-12 bg-[#8B5CF6] rounded-full border-4 border-black" />
                </div>
            </div>
        </div>
    )
}

export function MovesAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40 flex items-center justify-center">
            {/* Background speed lines */}
            <div className="absolute inset-0" style={{ background: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(245,158,11,0.05) 10px, rgba(245,158,11,0.05) 20px)" }} />
            
            <div className="relative w-40 h-40">
                {/* Sword 1 */}
                <motion.div
                    className="absolute top-0 left-0 w-full h-full flex justify-center items-center text-[#F59E0B]"
                    initial={{ x: -100, y: -100, rotate: -45 }}
                    animate={{ x: [ -50, 0, -50 ], y: [ -50, 0, -50 ] }}
                    transition={{ duration: 0.6, repeat: Infinity, ease: "easeIn" }}
                >
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor"><path d="M14.06 9.02l.92.92L5.92 19H5v-.92l9.06-9.06M17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29zm-3.6 3.19L3 17.25V21h3.75L17.81 9.94l-3.75-3.75z"/></svg>
                </motion.div>

                {/* Sword 2 */}
                <motion.div
                    className="absolute top-0 left-0 w-full h-full flex justify-center items-center text-white"
                    initial={{ x: 100, y: 100, rotate: 45 }}
                    animate={{ x: [ 50, 0, 50 ], y: [ 50, 0, 50 ] }}
                    transition={{ duration: 0.6, repeat: Infinity, ease: "easeIn" }}
                    style={{ transform: "scaleX(-1)" }}
                >
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor"><path d="M14.06 9.02l.92.92L5.92 19H5v-.92l9.06-9.06M17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29zm-3.6 3.19L3 17.25V21h3.75L17.81 9.94l-3.75-3.75z"/></svg>
                </motion.div>

                {/* Impact Spark */}
                <motion.div 
                    animate={{ scale: [0, 2, 0], opacity: [0, 1, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, ease: "easeOut" }}
                    className="absolute top-[40%] left-[40%] w-[20%] h-[20%] bg-white rounded-full shadow-[0_0_40px_20px_#F59E0B]"
                />
            </div>
        </div>
    )
}

export function AbilitiesAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40 flex items-center justify-center">
            {/* Pulsing Aura Rings */}
            {[1, 2, 3].map(i => (
                <motion.div
                    key={i}
                    animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
                    className="absolute w-32 h-32 rounded-[40%] border-4 border-[#F97316]"
                    style={{ filter: "blur(2px)" }}
                />
            ))}
            
            {/* Core Star */}
            <motion.div 
                animate={{ rotate: 360, scale: [1, 1.2, 1] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="relative z-10 text-[#F97316] drop-shadow-[0_0_15px_#F97316]"
            >
                <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
            </motion.div>
            
            <div className="absolute inset-0 bg-[#F97316]/10 mix-blend-overlay" />
        </div>
    )
}

export function NaturesAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40 flex items-center justify-center">
            {/* Rotating Balance / Yin Yang-esque Element */}
            <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="relative w-48 h-48 rounded-full border-4 border-[#EC4899]/30 flex items-center justify-center overflow-hidden"
            >
                {/* Two halves forming balance */}
                <div className="absolute top-0 left-0 w-1/2 h-full bg-[#EC4899]/20" />
                <div className="absolute top-0 right-0 w-1/2 h-full bg-[#EC4899]/5" />
                
                {/* Orbiting Orbs */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#EC4899] rounded-full shadow-[0_0_15px_#EC4899]" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-6 h-6 bg-white rounded-full shadow-[0_0_15px_white]" />
            </motion.div>
            
            {/* Sparkles */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{ 
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                        rotate: 90
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.4,
                        ease: "easeInOut"
                    }}
                    className="absolute text-white"
                    style={{
                        top: `${20 + Math.random() * 60}%`,
                        left: `${20 + Math.random() * 60}%`,
                    }}
                >
                    ✦
                </motion.div>
            ))}
        </div>
    )
}

export function MachinesAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40 flex items-center justify-center">
            {/* CD Disc */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="relative w-56 h-56 rounded-full border-[8px] border-[#64748B] flex items-center justify-center bg-transparent"
                style={{
                    background: "conic-gradient(from 0deg, #64748B, rgba(100,116,139,0.2), #64748B, rgba(100,116,139,0.2), #64748B)"
                }}
            >
                {/* Inner Ring */}
                <div className="absolute w-20 h-20 rounded-full border-[4px] border-black bg-white flex items-center justify-center shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]">
                    <div className="w-8 h-8 rounded-full bg-black" />
                </div>
                
                {/* Holographic lines */}
                <div className="absolute inset-0 rounded-full bg-[linear-gradient(45deg,transparent,rgba(255,255,255,0.3),transparent)]" />
            </motion.div>
        </div>
    )
}

export function ItemsAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40 flex flex-col items-center justify-end pb-8">
            {/* Items popping out */}
            <div className="relative w-32 h-32 mb-4">
                {[1, 2, 3].map(i => (
                    <motion.div
                        key={i}
                        animate={{ y: [0, -60, 0], x: [0, (i - 2) * 40, (i - 2) * 60], rotate: [0, (i - 2) * 90, (i - 2) * 180], opacity: [0, 1, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3, ease: "easeOut" }}
                        className="absolute bottom-4 left-1/2 w-8 h-8 -ml-4 bg-white rounded-md shadow-lg flex items-center justify-center border-2 border-slate-300"
                    >
                        <div className={`w-4 h-4 rounded-full ${i === 1 ? 'bg-red-500' : i === 2 ? 'bg-blue-500' : 'bg-green-500'}`} />
                    </motion.div>
                ))}
                
                {/* Backpack body */}
                <div className="absolute bottom-0 left-0 w-32 h-24 bg-[#14B8A6] rounded-t-3xl rounded-b-xl border-[6px] border-[#111111] shadow-[inset_0_-10px_0_rgba(0,0,0,0.2)] z-10 flex flex-col items-center">
                    <div className="w-16 h-8 bg-[#0F766E] border-[4px] border-[#111111] rounded-b-xl mt-4" />
                </div>
                
                {/* Backpack flap (animated opening) */}
                <motion.div 
                    animate={{ rotateX: [0, 60, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformOrigin: "top" }}
                    className="absolute bottom-16 left-0 w-32 h-12 bg-[#14B8A6] rounded-t-3xl border-[6px] border-[#111111] z-20"
                />
            </div>
            
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#14B8A6_2px,transparent_2px)] [background-size:20px_20px]" />
        </div>
    )
}

export function BerriesAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40 flex items-center justify-center">
            {/* Tree Silhouette */}
            <div className="absolute bottom-0 w-24 h-40 bg-[#111111] rounded-t-full" />
            
            {/* Leaves Canopy pulsing */}
            <motion.div 
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-64 h-64 bg-[#84CC16]/20 border-[8px] border-[#84CC16]/50 rounded-full blur-[2px]"
            />
            
            {/* Berries appearing/falling */}
            {[...Array(9)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{ 
                        scale: [0, 1, 1, 1],
                        y: [0, 0, 100, 150],
                        opacity: [0, 1, 1, 0]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.4,
                        times: [0, 0.2, 0.7, 1]
                    }}
                    className={`absolute w-6 h-6 rounded-full border-2 border-white shadow-[0_0_10px_${color}]`}
                    style={{
                        top: `${20 + Math.random() * 30}%`,
                        left: `${20 + Math.random() * 60}%`,
                        backgroundColor: ["#EF4444", "#3B82F6", "#EAB308", "#A855F7"][i % 4]
                    }}
                >
                    <div className="absolute top-0 right-1 w-2 h-1 bg-green-500 rounded-full" />
                </motion.div>
            ))}
        </div>
    )
}

export function CompareAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40 flex items-center justify-center">
            {/* Balance Scale Structure */}
            <div className="absolute bottom-12 w-4 h-32 bg-white/20 rounded-md" />
            <div className="absolute bottom-12 w-24 h-4 border-t-[4px] border-white/20 rounded-t-full bg-transparent" />
            
            <motion.div 
                animate={{ rotate: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-48 h-10 border-b-[4px] border-white/80"
            >
                {/* Left Pan */}
                <div className="absolute -left-4 top-0 w-8 h-16 border-x-2 border-b-2 border-white/50 rounded-b-full flex items-end justify-center pb-2">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0 }} 
                        animate={{ opacity: [0, 1, 0], scale: [0, 1, 0.5] }} 
                        transition={{ duration: 3, repeat: Infinity, times: [0, 0.2, 1] }}
                        className="w-4 h-4 bg-red-400 rounded-full"
                    />
                </div>
                {/* Right Pan */}
                <div className="absolute -right-4 top-0 w-8 h-16 border-x-2 border-b-2 border-white/50 rounded-b-full flex items-end justify-center pb-2">
                     <motion.div 
                        initial={{ opacity: 0, scale: 0 }} 
                        animate={{ opacity: [0, 1, 0], scale: [0, 1, 0.5] }} 
                        transition={{ duration: 3, repeat: Infinity, delay: 1.5, times: [0, 0.2, 1] }}
                        className="w-4 h-4 bg-blue-400 rounded-full"
                    />
                </div>
            </motion.div>
            
            {/* VS Background Text */}
            <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="absolute font-['Press_Start_2P'] text-[100px] text-white/10 pointer-events-none"
            >
                VS
            </motion.div>
        </div>
    )
}

export function BuilderAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40 flex items-center justify-center">
            {/* Tech grid bg */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.1)_1px,transparent_1px)] [background-size:20px_20px]" />
            
            {/* 6 Pokeball Slots Layout */}
            <div className="grid grid-cols-3 gap-6 relative z-10 mb-8 p-6 border-2 border-[#06B6D4]/30 bg-[#06B6D4]/10 rounded-xl backdrop-blur-sm">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="relative w-12 h-12 rounded-full border-2 border-white/20 bg-black/50 flex items-center justify-center">
                        <motion.div 
                            animate={{ scale: [0, 1, 1], opacity: [0, 1, 1], boxShadow: ["0 0 0 transparent", "0 0 20px #06B6D4", "0 0 0 transparent"] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2, times: [0, 0.2, 1] }}
                            className="absolute inset-2 bg-gradient-to-b from-red-500 to-white rounded-full border-2 border-black"
                        >
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white border border-black rounded-full" />
                        </motion.div>
                    </div>
                ))}
            </div>
            
            {/* Scanning line */}
            <motion.div 
                animate={{ y: ["-150%", "150%"] }} 
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute top-[20%] left-0 w-full h-1 bg-[#06B6D4] shadow-[0_0_15px_#06B6D4]"
            />
        </div>
    )
}

export function FavoritesAnimation({ color }: { color: string }) {
    return (
        <div className="absolute inset-0 overflow-hidden bg-black/40 flex items-center justify-center">
            {/* Large background pulsing heart */}
            <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="absolute text-[#E11D48] text-[250px]"
            >
                ♥
            </motion.div>

            {/* Core beating heart */}
            <motion.div
                animate={{ scale: [1, 1.25, 0.9, 1.1, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 text-[#E11D48] text-[100px] drop-shadow-[0_0_20px_rgba(225,29,72,0.8)]"
            >
                ♥
            </motion.div>
            
            {/* Floating particles */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{ 
                        y: [0, -100], 
                        x: [0, (i % 2 === 0 ? 1 : -1) * (10 + i * 5)],
                        opacity: [0, 1, 0],
                        scale: [0, Math.random() * 0.5 + 0.5, 0]
                    }}
                    transition={{
                        duration: 1.5 + Math.random(),
                        repeat: Infinity,
                        delay: Math.random() * 2,
                        ease: "easeOut"
                    }}
                    className="absolute text-[#E11D48] text-[30px]"
                    style={{ left: "50%", top: "60%" }}
                >
                    ♥
                </motion.div>
            ))}
        </div>
    )
}

// Map IDs to specific animation components
export const AnimationsMap: Record<string, React.FC<{ color: string }>> = {
    "01": PokedexAnimation,
    "02": TypesAnimation,
    "03": LocationsAnimation,
    "04": GenerationsAnimation,
    "05": MovesAnimation,
    "06": AbilitiesAnimation,
    "07": NaturesAnimation,
    "08": MachinesAnimation,
    "09": ItemsAnimation,
    "10": BerriesAnimation,
    "11": CompareAnimation,
    "12": BuilderAnimation,
    "13": FavoritesAnimation,
};
