import { Fraunces, Instrument_Sans, JetBrains_Mono } from "next/font/google";

// Três vozes: Fraunces (serifa de título, com eixo óptico) para a fala grande, Instrument Sans para o texto
// e JetBrains Mono para as anotações de prancha (rótulos, cotas, numeração).
const display = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-display", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const fontVars = `${display.variable} ${sans.variable} ${mono.variable}`;
