"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useFilterStore } from "@/lib/store/filter.store";
import { useCallback, useEffect, useRef } from "react";
import {
    PokedexCard, TypesCard, LocationsCard, GenerationsCard,
    MovesCard, AbilitiesCard, NaturesCard, MachinesCard,
    ItemsCard, BerriesCard, CompareCard, BuilderCard, FavoritesCard
} from "./quick-access-cards";

const SECTIONS = [
    { id: "01", name: "POKÉDEX",      href: "/pokemon",      Card: PokedexCard },
    { id: "02", name: "TIPOS",        href: "/types",        Card: TypesCard },
    { id: "03", name: "LOCACIONES",   href: "/locations",    Card: LocationsCard },
    { id: "04", name: "GENERACIONES", href: "/generations",  Card: GenerationsCard },
    { id: "05", name: "MOVIMIENTOS",  href: "/moves",        Card: MovesCard },
    { id: "06", name: "HABILIDADES",  href: "/abilities",    Card: AbilitiesCard },
    { id: "07", name: "NATURALEZAS",  href: "/natures",      Card: NaturesCard },
    { id: "08", name: "TMs / MOs",    href: "/machines",     Card: MachinesCard },
    { id: "09", name: "OBJETOS",      href: "/items",        Card: ItemsCard },
    { id: "10", name: "BAYAS",        href: "/berries",      Card: BerriesCard },
    { id: "11", name: "COMPARADOR",   href: "/compare",      Card: CompareCard },
    { id: "12", name: "CONSTRUCTOR",  href: "/team-builder", Card: BuilderCard },
    { id: "13", name: "FAVORITOS",    href: "/favorites",    Card: FavoritesCard },
];

const REPEATED_SECTIONS = [0, 1, 2].flatMap((copyIndex) =>
    SECTIONS.map((section) => ({
        ...section,
        key: `${copyIndex}-${section.id}`,
        copyIndex,
    }))
);

export function QuickAccessSection() {
    const { pokedexFilters } = useFilterStore();
    const scrollRef = useRef<HTMLDivElement>(null);
    const isAdjustingRef = useRef(false);

    const getSetWidth = useCallback(() => {
        const el = scrollRef.current;
        if (!el) return 0;
        const firstSetItem = el.children[0] as HTMLElement | undefined;
        const secondSetItem = el.children[SECTIONS.length] as HTMLElement | undefined;
        if (!firstSetItem || !secondSetItem) return 0;
        return secondSetItem.offsetLeft - firstSetItem.offsetLeft;
    }, []);

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        const setWidth = getSetWidth();
        if (setWidth > 0) {
            el.scrollLeft = setWidth;
        }
    }, [getSetWidth]);

    const handleScroll = useCallback(() => {
        const el = scrollRef.current;
        if (!el || isAdjustingRef.current) return;

        const setWidth = getSetWidth();
        if (setWidth <= 0) return;

        if (el.scrollLeft < setWidth * 0.35) {
            isAdjustingRef.current = true;
            el.scrollLeft += setWidth;
            requestAnimationFrame(() => {
                isAdjustingRef.current = false;
            });
        } else if (el.scrollLeft > setWidth * 1.65) {
            isAdjustingRef.current = true;
            el.scrollLeft -= setWidth;
            requestAnimationFrame(() => {
                isAdjustingRef.current = false;
            });
        }
    }, [getSetWidth]);

    const scrollBy = (offset: number) => {
        scrollRef.current?.scrollBy({ left: offset, behavior: "smooth" });
    };

    return (
        <section className="bg-white py-28 overflow-hidden relative border-y-4 border-[#111111]">
            <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{ backgroundImage: "linear-gradient(#111111 1px, transparent 1px), linear-gradient(90deg, #111111 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-8">
                    {/* Header */}
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <div className="w-3 h-12 bg-[#CC0000] border-2 border-[#111111]" />
                            <div className="w-3 h-5 bg-[#111111] border-2 border-[#111111] mt-1" />
                            <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#111111]" />
                        </div>
                        <div>
                            <h2 className="font-['Press_Start_2P'] text-[16px] md:text-[24px] text-[#111111] uppercase leading-none tracking-tight mb-4">
                                SISTEMA DE <span className="text-[#CC0000]">RECURSOS</span>
                            </h2>
                            <div className="flex items-center gap-4">
                                <span className="w-12 h-[3px] bg-[#CC0000]" />
                                <p className="font-['Press_Start_2P'] text-[8px] md:text-[10px] text-[#888888] uppercase tracking-wider">Explora las distintas secciones</p>
                            </div>
                        </div>
                    </div>

                    {/* Nav buttons */}
                    <div className="flex border-[3px] border-[#111111] bg-white overflow-hidden shadow-[5px_5px_0_#111111]">
                        <button
                            onClick={() => scrollBy(-320)}
                            aria-label="Anterior"
                            className="p-3 transition-colors border-r-[3px] border-[#111111] hover:bg-[#111111] hover:text-white"
                        >
                            <ChevronLeft size={24} strokeWidth={3} />
                        </button>
                        <button
                            onClick={() => scrollBy(320)}
                            aria-label="Siguiente"
                            className="p-3 transition-colors hover:bg-[#111111] hover:text-white"
                        >
                            <ChevronRight size={24} strokeWidth={3} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Scrollable infinite carousel */}
            <div className="relative max-w-7xl mx-auto px-6 z-10 pb-8">
                <div
                    ref={scrollRef}
                    onScroll={handleScroll}
                    className="flex gap-8 overflow-x-auto pt-4 pb-12 pl-1"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
                >
                    {REPEATED_SECTIONS.map((section) => {
                        const href = section.href === "/pokemon" && pokedexFilters
                            ? `/pokemon?${pokedexFilters}`
                            : section.href;
                        const { Card } = section;
                        return (
                            <Card key={section.key} href={href} />
                        );
                    })}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                div::-webkit-scrollbar { display: none; }
            `}} />
        </section>
    );
}
