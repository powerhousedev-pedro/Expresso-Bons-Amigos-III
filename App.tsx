
import React, { useState } from 'react';
import opentype from 'opentype.js';
import { FontSuggestion } from './types';

// Novas dimensões da logo
const LOGO_WIDTH = 783;
const LOGO_HEIGHT = 938;
const LOGO_VIEWBOX = `0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`;

// Novo Path fornecido
const LOGO_PATH = "M463.172 196.94c-.78.923-1.182 1.468-1.06 1.468.31 0 3.66-1.3 7.43-2.88 21.01-8.85 47.85-15.73 72.85-18.68 14.13-1.67 49.41-1.89 63.29-.39 53.44 5.77 102.37 25.17 141.21 56.01 8.02 6.36 14 11.94 12.81 11.94-.29 0-4.31-1.74-8.92-3.87-25.25-11.65-54-19.89-86.39-24.77-17.18-2.59-64.82-2.59-82 0-48.81 7.35-77.91 18.48-130.07 49.73-58.8 35.22-81.55 46.58-110.27 55.05-10.98 3.24-12.11 3.52-25.66 6.28-21.53 4.4-57.39 5.75-81.5 3.08-74.46-8.27-144.02-45.4-184.3-98.38-9.58-12.61-20.7-30.71-20.7-33.71 0-.37 4.62 3.78 10.26 9.21 19.51 18.78 39.61 32.59 66.17 45.48 65.14 31.59 142.07 38.27 209.57 18.18 7.74-2.3 27.73-9.99 32.2-12.39 1.71-.91 1.82-2.5 1.57-22.69l-.27-21.7-.924-.486c-39.585-17.037-67.331-56.408-67.331-102.208C281.137 49.834 330.971 0 392.351 0c61.381 0 111.214 49.834 111.214 111.214 0 34.482-15.727 65.32-40.393 85.726M392.406 54.868c-31.762 0-57.549 25.786-57.549 57.549s25.787 57.549 57.549 57.549c31.763 0 57.549-25.787 57.549-57.549 0-31.763-25.786-57.549-57.549-57.549m-3.404 879c-8.61-14.58-34.77-40.75-56.65-56.66-14.04-10.2-54.85-28.22-81.4-35.94-9.66-2.8-22.73-6.41-29.06-8.02s-16.45-4.23-22.5-5.83-17.34-4.05-25.09-5.45-19.74-4.35-26.64-6.55c-6.9-2.21-13.79-4.01-15.33-4.01-4.45 0-10.88 7.45-13.36 15.48-1.2 3.88-1.78 7.75-1.43 9.5 1.52 7.64-1.98 7.22-10.49-1.24-11.78-11.71-17.07-24.47-17.91-43.22l-.54-11.99-8.83-9.51c-33.48-36.1-59.21-82.54-72.39-130.63-7.84-28.59-9.02-42.21-5.49-62.9 4.16-24.34 7.79-34.68 16.54-47.2 5.15-7.37 5.04-5.49 1.78-30.66-1.48-11.48-1.47-11.96.42-14.5 1.07-1.45 3.3-3.08 4.95-3.63s3.75-1.62 4.65-2.37c1.4-1.16 2.01-1.13 4.1.24 5.23 3.43 13.65 18.89 22.66 41.63 3.54 8.95 6.71 15.19 9.38 18.5 5.46 6.76 15.53 22.1 29.16 44.42 6.24 10.22 12.36 19.12 13.59 19.79 2.55 1.38 3.81 1.16 16.28-2.73 17.55-5.49 32.5-6.07 47.73-1.85 8.7 2.41 12.3 4.25 14.27 7.25 2.82 4.29.58 6.44-7.51 7.21-8.31.78-18.34 6.71-28.41 16.79-5.01 5.01-10.4 11.03-11.98 13.36l-2.87 4.24 2.78 3.76c6.53 8.83 50.8 50.61 64.98 61.32 9.21 6.96 14.84 10.26 29.5 17.3 30.7 14.75 60.6 23.11 87.14 24.36 14.82.7 18.31.11 18.5-3.13.08-1.33 2.44-7.78 5.25-14.33l5.11-11.91v-121.78c0-102.81-.21-121.7-1.37-121.26-10.64 4.08-35.74 9.44-52.62 11.23-74.04 7.86-148.93-13.49-206.43-58.85-20.44-16.12-41.73-40.31-53.29-60.56-8.15-14.28-7.67-14.66 4.18-3.34 5.92 5.65 16 14.2 22.39 19.01 59.63 44.79 143.54 64.71 219.58 52.14 37.7-6.24 61.54-15.88 117.93-47.68 64.82-36.57 95.25-48.08 142.13-53.78 16.1-1.96 51.39-1.93 67.53.05 49.15 6.05 93.75 23.31 130.47 50.49 9.82 7.27 19.83 15.98 19.15 16.67-.24.23-3.52-.98-7.29-2.71-43.72-20.01-90.24-29.27-138.86-27.66-46.56 1.55-86.85 11.82-126 32.13-13.33 6.91-35.6 19.71-47.14 27.1l-5.36 3.43v289.43l4.53 11.34c2.5 6.23 4.3 11.71 4.02 12.18-1.49 2.41 18.85 2.81 32.95.66 32.07-4.91 73.43-20.63 96.7-36.76 14.4-9.98 62.44-54.47 70.28-65.09l2.78-3.76-2.87-4.24c-1.58-2.33-6.97-8.35-11.98-13.36-10.55-10.56-20.04-16-29.41-16.87-5.14-.48-8-2.19-8-4.78 0-2.42 6.23-6.72 12.58-8.69 16.55-5.15 32.33-4.87 50.77.89 12.28 3.83 13.52 4.07 16.02 3.12 1.33-.5 5.97-7.12 12.07-17.19 13.26-21.88 25.21-40.15 30.65-46.86 3.17-3.9 6.01-9.42 9.81-19 9.02-22.78 17.43-38.2 22.68-41.65 2.28-1.49 2.61-1.49 4.27.02 1 .9 2.5 1.63 3.34 1.63 2.4 0 6.52 3.7 7.22 6.48.34 1.39.19 5.33-.35 8.77s-1.46 11.05-2.05 16.92l-1.06 10.66 4.53 6.48c8.73 12.5 12.36 22.85 16.52 47.18 2.69 15.75 2.57 26.95-.46 41.9-11.38 56.22-40.23 112.28-78.86 153.25l-7.68 8.14v8.66c0 18.34-5.71 33.2-17.34 45.14-3.94 4.04-8.06 7.47-9.16 7.63-1.79.26-2.01-.29-2.05-5.21-.07-7.66-3.15-15.61-8.03-20.72-5.14-5.39-6.62-5.42-21.48-.43-6.3 2.12-18.2 5.1-26.45 6.63-8.24 1.52-18.61 3.84-23.04 5.15-4.43 1.3-11.86 3.21-16.5 4.24-4.65 1.03-18.67 4.86-31.16 8.51-38.44 11.22-75.56 28.16-95.29 43.47-11.21 8.71-34.76 31.42-40.06 38.65-1.62 2.2-3.45 4.54-4.06 5.19-.62.66-2.42 3.25-4 5.75-1.59 2.51-3.17 4.56-3.53 4.56s-1.59-1.59-2.74-3.54";

// Font URLs mapping for Opentype.js (Separate Bold and Italic files)
const FONT_DATA: Record<string, { bold: string, italic: string }> = {
  "Montserrat": {
    bold: "https://cdn.jsdelivr.net/fontsource/fonts/montserrat@latest/latin-700-normal.woff",
    italic: "https://cdn.jsdelivr.net/fontsource/fonts/montserrat@latest/latin-400-italic.woff"
  },
  "Cinzel": {
    bold: "https://cdn.jsdelivr.net/fontsource/fonts/cinzel@latest/latin-700-normal.woff",
    // Cinzel is usually upright only on Google Fonts standard set, fallback to normal if needed or standard weight
    italic: "https://cdn.jsdelivr.net/fontsource/fonts/cinzel@latest/latin-400-normal.woff" 
  },
  "Exo 2": {
    bold: "https://cdn.jsdelivr.net/fontsource/fonts/exo-2@latest/latin-700-normal.woff",
    italic: "https://cdn.jsdelivr.net/fontsource/fonts/exo-2@latest/latin-400-italic.woff"
  },
  "Roboto Slab": {
    bold: "https://cdn.jsdelivr.net/fontsource/fonts/roboto-slab@latest/latin-700-normal.woff",
    // Roboto Slab usually doesn't have italic in standard web sets easily available, fallback to regular
    italic: "https://cdn.jsdelivr.net/fontsource/fonts/roboto-slab@latest/latin-400-normal.woff"
  }
};

const SUGGESTED_FONTS: FontSuggestion[] = [
  {
    name: "Montserrat",
    category: "Geométrica Sans-Serif",
    description: "Moderna e versátil. O peso 'Bold' traz a estabilidade da âncora, enquanto o 'Italic' evoca a velocidade da lancha.",
    characteristics: ["Moderna", "Limpa", "Equilibrada"],
    cssFamily: "'Montserrat', sans-serif"
  },
  {
    name: "Cinzel",
    category: "Serifada Lapidária",
    description: "Inspirada em inscrições romanas clássicas. Perfeita para o 'III' da marca, transmitindo tradição, luxo e autoridade náutica.",
    characteristics: ["Elegante", "Histórica", "Premium"],
    cssFamily: "'Cinzel', serif"
  },
  {
    name: "Exo 2",
    category: "Tecnológica Sans-Serif",
    description: "Com formas orgânicas e futuristas, comunica agilidade e tecnologia. Excelente para reforçar o conceito de 'Expresso'.",
    characteristics: ["Veloz", "Dinâmica", "Futurista"],
    cssFamily: "'Exo 2', sans-serif"
  },
  {
    name: "Roboto Slab",
    category: "Slab Serif",
    description: "Robusta e firme. As serifas em bloco remetem à solidez da âncora e à segurança prometida pela marca.",
    characteristics: ["Firme", "Confiável", "Sólida"],
    cssFamily: "'Roboto Slab', serif"
  }
];

const App: React.FC = () => {
  const DEFAULT_SETTINGS = {
    titleFont: SUGGESTED_FONTS[1], // Cinzel
    sloganFont: SUGGESTED_FONTS[0], // Montserrat
    logoScale: 0.7,
    titleScale: 0.8,
    titleMaxWidth: 65,
    sloganScale: 0.9,
    sloganMaxWidth: 100,
    showSlogan: true,
  };

  // Independent fonts for Title and Slogan
  const [titleFont, setTitleFont] = useState<FontSuggestion>(DEFAULT_SETTINGS.titleFont);
  const [sloganFont, setSloganFont] = useState<FontSuggestion>(DEFAULT_SETTINGS.sloganFont);
  
  const [activeFontTab, setActiveFontTab] = useState<'title' | 'slogan'>('title');

  const [customText, setCustomText] = useState("Expresso Bons Amigos III");
  const [customSlogan, setCustomSlogan] = useState("Rápidos no percurso. Firmes nos valores.");
  
  // Custom Styles States
  const [primaryColor, setPrimaryColor] = useState("#1e40af"); // Logo
  const [secondaryColor, setSecondaryColor] = useState("#0f172a"); // Title
  const [tertiaryColor, setTertiaryColor] = useState("#94a3b8"); // Subtitle
  
  const [logoScale, setLogoScale] = useState(DEFAULT_SETTINGS.logoScale); 
  const [titleScale, setTitleScale] = useState(DEFAULT_SETTINGS.titleScale);
  const [sloganScale, setSloganScale] = useState(DEFAULT_SETTINGS.sloganScale);
  
  const [titleMaxWidth, setTitleMaxWidth] = useState(DEFAULT_SETTINGS.titleMaxWidth); 
  const [sloganMaxWidth, setSloganMaxWidth] = useState(DEFAULT_SETTINGS.sloganMaxWidth); 
  
  const [showSlogan, setShowSlogan] = useState(DEFAULT_SETTINGS.showSlogan);
  const [isDownloading, setIsDownloading] = useState(false);

  const resetDefaults = () => {
    setTitleFont(DEFAULT_SETTINGS.titleFont);
    setSloganFont(DEFAULT_SETTINGS.sloganFont);
    setLogoScale(DEFAULT_SETTINGS.logoScale);
    setTitleScale(DEFAULT_SETTINGS.titleScale);
    setSloganScale(DEFAULT_SETTINGS.sloganScale);
    setTitleMaxWidth(DEFAULT_SETTINGS.titleMaxWidth);
    setSloganMaxWidth(DEFAULT_SETTINGS.sloganMaxWidth);
    setShowSlogan(DEFAULT_SETTINGS.showSlogan);
    setPrimaryColor("#1e40af");
    setSecondaryColor("#0f172a");
    setTertiaryColor("#94a3b8");
  };

  // Helper function to wrap text
  const wrapText = (text: string, maxWidthPercent: number, fontSize: number, canvasWidth: number): string[] => {
    // Heuristic: Estimated Avg Char Width ~ 0.55 of font size
    const avgCharWidth = fontSize * 0.55;
    const maxPixelWidth = canvasWidth * (maxWidthPercent / 100);
    const maxChars = Math.floor(maxPixelWidth / avgCharWidth);

    const words = text.split(' ');
    const lines: string[] = [];
    let currentLine = words[0];

    for (let i = 1; i < words.length; i++) {
        const word = words[i];
        if ((currentLine + " " + word).length < maxChars) {
            currentLine += " " + word;
        } else {
            lines.push(currentLine);
            currentLine = word;
        }
    }
    lines.push(currentLine);
    return lines;
  };

  const getFontPathData = async (
    textLines: string[],
    fontName: string,
    variant: 'bold' | 'italic',
    fontSize: number,
    canvasWidth: number,
    startY: number,
    lineHeight: number
  ): Promise<{ paths: string, height: number }> => {
    
    // Select correct file (Bold for Title, Italic for Slogan)
    const fontUrl = FONT_DATA[fontName]?.[variant];
    if (!fontUrl) throw new Error("Fonte não mapeada");

    try {
      const buffer = await fetch(fontUrl).then(res => res.arrayBuffer());
      const font = opentype.parse(buffer);
      
      let allPaths = '';
      let currentY = startY;

      textLines.forEach((line) => {
        // Calculate center position
        const textWidth = font.getAdvanceWidth(line, fontSize);
        const x = (canvasWidth - textWidth) / 2;
        
        // Convert to path
        const path = font.getPath(line, x, currentY, fontSize);
        allPaths += path.toPathData(2);
        
        currentY += lineHeight;
      });

      return { paths: allPaths, height: textLines.length * lineHeight };
    } catch (error) {
      console.error("Erro ao converter fonte:", error);
      return { paths: '', height: 0 };
    }
  };

  const downloadSvg = async (type: 'logo' | 'complete') => {
    setIsDownloading(true);
    let svgContent = '';
    
    // Construct Font Imports
    const uniqueFonts = new Set([titleFont.name, sloganFont.name]);
    let fontImportUrl = 'https://fonts.googleapis.com/css2?';
    Array.from(uniqueFonts).forEach((font, index) => {
       const encoded = font.replace(/ /g, '+');
       // Request styles used: Bold (700) and Italic (400)
       fontImportUrl += `family=${encoded}:ital,wght@0,700;1,400&`;
    });
    fontImportUrl += 'display=swap';

    // Using &amp; for & to ensure valid XML
    const fontImport = `@import url('${fontImportUrl.replace(/&/g, '&amp;')}');`;

    if (type === 'logo') {
      svgContent = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEWBOX}">
          <path d="${LOGO_PATH}" fill="${primaryColor}" />
        </svg>
      `;
    } else {
      // Configuration for export
      const canvasWidth = 2000;
      const basePadding = 100;
      const elementGap = 50; 

      // 1. Calculate Logo Dimensions & Position
      const scaledLogoW = LOGO_WIDTH * logoScale;
      // In UI: Logo is ~300px wide. Title is ~3.5rem (56px). Ratio: 56/300 = 0.186
      // In Export: Logo is native LOGO_WIDTH (783px). 
      // To keep visual proportion: Base Title Size = 783 * 0.186 = ~146px.
      // Base Slogan Size = 1.25rem (20px) / 300px = 0.066. 783 * 0.066 = ~52px.
      
      const logoX = (canvasWidth - scaledLogoW) / 2;
      const logoY = basePadding;

      // 2. Prepare Dimensions
      // Ajuste de Base para coincidir proporção visual da tela
      const titleBaseSize = 146; 
      const sloganBaseSize = 52;

      const titleFontSize = titleBaseSize * titleScale;
      const titleLines = wrapText(customText, titleMaxWidth, titleFontSize, canvasWidth);
      const titleLineHeight = titleFontSize * 1.2;
      
      const sloganFontSize = sloganBaseSize * sloganScale;
      const sloganLines = wrapText(customSlogan, sloganMaxWidth, sloganFontSize, canvasWidth);
      const sloganLineHeight = sloganFontSize * 1.3;
      
      const scaledLogoH = LOGO_HEIGHT * logoScale;
      const titleStartY = logoY + scaledLogoH + elementGap + titleFontSize; // Baseline for first line

      // 3. Convert Text to Paths
      let titlePathData = '';
      let sloganPathData = '';
      let sloganStartY = titleStartY; // Placeholder

      try {
        const titleResult = await getFontPathData(
          titleLines, 
          titleFont.name,
          'bold', 
          titleFontSize, 
          canvasWidth, 
          titleStartY, 
          titleLineHeight
        );
        titlePathData = titleResult.paths;

        // Calculate where Slogan starts based on actual title height
        sloganStartY = titleStartY + (titleResult.height - titleLineHeight) + elementGap + sloganFontSize;
        
        if (showSlogan) {
          const sloganResult = await getFontPathData(
            sloganLines, 
            sloganFont.name,
            'italic', 
            sloganFontSize, 
            canvasWidth, 
            sloganStartY, 
            sloganLineHeight
          );
          sloganPathData = sloganResult.paths;
          
          // Final Height calc
          const sloganTotalH = sloganResult.height;
          // Note: height returned is total block height. 
          // contentBottom needs to account that sloganStartY is first baseline.
          const contentBottom = sloganStartY + sloganTotalH - sloganFontSize; 
          var totalHeight = contentBottom + basePadding;
        } else {
           const contentBottom = titleStartY + titleResult.height - titleFontSize;
           var totalHeight = contentBottom + basePadding;
        }

      } catch (e) {
        alert("Erro ao converter fontes em vetores. Baixando versão padrão.");
        // Fallback or just throw
        setIsDownloading(false);
        return;
      }

      svgContent = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${canvasWidth} ${totalHeight || 2000}">
          <defs>
            <style type="text/css">
              ${fontImport}
            </style>
          </defs>
          
          <!-- Logo Group -->
          <g transform="translate(${logoX}, ${logoY}) scale(${logoScale})">
            <path d="${LOGO_PATH}" fill="${primaryColor}" />
          </g>
          
          <!-- Title (Vector Paths) -->
          <path d="${titlePathData}" fill="${secondaryColor}" />
          
          <!-- Slogan (Vector Paths) -->
          ${showSlogan ? `<path d="${sloganPathData}" fill="${tertiaryColor}" />` : ''}
        </svg>
      `;
    }

    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `expresso-bons-amigos-${type}-vetor.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setIsDownloading(false);
  };

  const getFontUrl = (fontName: string) => `https://fonts.google.com/specimen/${fontName.replace(/ /g, '+')}`;

  const currentInfoFont = activeFontTab === 'title' ? titleFont : sloganFont;

  return (
    <div className="flex flex-col min-h-screen font-sans bg-slate-50">
      {/* Header */}
      <header className="bg-slate-900 text-white py-10 px-6 relative overflow-hidden border-b border-white/10 shrink-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -mr-32 -mt-32"></div>
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="w-20 h-20 bg-white/5 rounded-2xl p-3 backdrop-blur-sm border border-white/10 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox={LOGO_VIEWBOX} className="w-full h-full">
              <path d={LOGO_PATH} fill="#3b82f6" />
            </svg>
          </div>
          <div className="text-center md:text-left">
            <h1 
              className="text-2xl md:text-4xl font-bold tracking-tight mb-1" 
              style={{ fontFamily: titleFont.cssFamily }}
            >
              Expresso Bons Amigos III
            </h1>
            <p 
              className="text-sm md:text-base text-slate-400 font-medium"
              style={{ fontFamily: sloganFont.cssFamily }}
            >
              Estúdio de Identidade Visual
            </p>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto px-6 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* Sidebar de Controles */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Painel de Cores */}
            <div className="bg-white rounded-2xl shadow-sm p-5 border border-slate-200">
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Cores da Marca</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Primária (Logo)</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0 p-0" />
                    <span className="font-mono text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded">{primaryColor}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Secundária (Título)</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={secondaryColor} onChange={(e) => setSecondaryColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0 p-0" />
                    <span className="font-mono text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded">{secondaryColor}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Terciária (Slogan)</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={tertiaryColor} onChange={(e) => setTertiaryColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0 p-0" />
                    <span className="font-mono text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded">{tertiaryColor}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Painel de Ajustes */}
            <div className="bg-white rounded-2xl shadow-sm p-5 border border-slate-200">
              <div className="flex justify-between items-center mb-4">
                 <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ajustes</h2>
                 <button onClick={resetDefaults} className="text-[10px] font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wide bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors">Restaurar Padrão</button>
              </div>
              
              <div className="space-y-6">
                {/* Logo Scale */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Tamanho da Logo</label>
                    <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-bold">{Math.round(logoScale * 100)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.3" 
                    max="1.5" 
                    step="0.05" 
                    value={logoScale} 
                    onChange={(e) => setLogoScale(parseFloat(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                {/* Text Controls */}
                <div className="pt-2 border-t border-slate-100 mt-2 space-y-4">
                  {/* Title Settings */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Tamanho do Título</label>
                        <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">{Math.round(titleScale * 100)}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0.5" 
                        max="2" 
                        step="0.1" 
                        value={titleScale} 
                        onChange={(e) => setTitleScale(parseFloat(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-400"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Largura Máx. Título</label>
                        <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">{titleMaxWidth}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="20" 
                        max="100" 
                        step="5" 
                        value={titleMaxWidth} 
                        onChange={(e) => setTitleMaxWidth(parseInt(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-400"
                      />
                    </div>
                  </div>

                  {/* Slogan Settings */}
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Tamanho do Slogan</label>
                        <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">{Math.round(sloganScale * 100)}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0.5" 
                        max="2" 
                        step="0.1" 
                        value={sloganScale} 
                        onChange={(e) => setSloganScale(parseFloat(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-400"
                        disabled={!showSlogan}
                      />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Largura Máx. Slogan</label>
                        <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">{sloganMaxWidth}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="20" 
                        max="100" 
                        step="5" 
                        value={sloganMaxWidth} 
                        onChange={(e) => setSloganMaxWidth(parseInt(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-400"
                        disabled={!showSlogan}
                      />
                    </div>
                  </div>
                </div>

                {/* Slogan Toggle */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Mostrar Slogan</label>
                  <div 
                    onClick={() => setShowSlogan(!showSlogan)}
                    className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${showSlogan ? 'bg-blue-600' : 'bg-slate-300'}`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${showSlogan ? 'translate-x-4' : 'translate-x-0'}`}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Painel de Exportação */}
            <div className="bg-white rounded-2xl shadow-sm p-5 border border-slate-200">
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Downloads</h2>
              <div className="space-y-3">
                <button onClick={() => downloadSvg('logo')} className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-between transition-all border border-slate-200">
                  <span>Somente Ícone (SVG)</span>
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                </button>
                <button 
                  onClick={() => downloadSvg('complete')} 
                  disabled={isDownloading}
                  className={`w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-between transition-all shadow-lg shadow-blue-200 ${isDownloading ? 'opacity-70 cursor-wait' : ''}`}
                >
                  <span>{isDownloading ? 'Gerando Vetores...' : 'Identidade Completa (Vetor)'}</span>
                  {isDownloading ? (
                     <svg className="w-4 h-4 animate-spin text-blue-200" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  ) : (
                     <svg className="w-4 h-4 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Área Principal */}
          <div className="lg:col-span-9 space-y-6 flex flex-col">
            
            {/* Seletor de Fontes */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              
               {/* Abas de Seleção de Alvo */}
               <div className="flex gap-4 border-b border-slate-100 pb-2">
                 <button 
                   onClick={() => setActiveFontTab('title')}
                   className={`text-xs font-bold uppercase tracking-widest pb-2 px-2 transition-all ${activeFontTab === 'title' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                 >
                   Fonte do Título
                 </button>
                 <button 
                   onClick={() => setActiveFontTab('slogan')}
                   className={`text-xs font-bold uppercase tracking-widest pb-2 px-2 transition-all ${activeFontTab === 'slogan' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                 >
                   Fonte do Slogan
                 </button>
               </div>

               <div className="flex flex-wrap gap-2 items-center">
                {SUGGESTED_FONTS.map((font) => {
                  const isActive = activeFontTab === 'title' ? titleFont.name === font.name : sloganFont.name === font.name;
                  
                  return (
                    <button
                        key={font.name}
                        onClick={() => activeFontTab === 'title' ? setTitleFont(font) : setSloganFont(font)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                          isActive
                          ? 'bg-slate-900 text-white border-slate-900 shadow-md' 
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                        }`}
                    >
                      {font.name}
                    </button>
                  );
                })}
               </div>
            </div>

            {/* Canvas de Visualização - AGORA RETANGULAR (16:9) E COM FLUXO */}
            <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full aspect-video mx-auto flex flex-col justify-center items-center p-8 overflow-hidden relative">
               <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-25 pointer-events-none"></div>
               
               {/* Container de conteúdo que flui verticalmente */}
               <div className="flex flex-col items-center justify-center gap-6 z-10 w-full">
                  
                  {/* Logo com Scale */}
                  <div 
                    className="transition-all duration-200 ease-out origin-center"
                    style={{ 
                      width: `${300 * logoScale}px`,
                      // Height will adjust automatically based on SVG aspect ratio
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox={LOGO_VIEWBOX} className="w-full h-full drop-shadow-xl">
                      <path d={LOGO_PATH} fill={primaryColor} />
                    </svg>
                  </div>
                  
                  {/* Textos */}
                  <div className="flex flex-col items-center gap-4 w-full px-8">
                    <h3 
                      className="break-words transition-all duration-200 leading-tight text-center"
                      style={{ 
                        fontFamily: titleFont.cssFamily, 
                        fontWeight: 700, 
                        color: secondaryColor,
                        fontSize: `${3.5 * titleScale}rem`,
                        lineHeight: 1.1,
                        maxWidth: `${titleMaxWidth}%`
                      }}
                    >
                      {customText}
                    </h3>
                    
                    {showSlogan && (
                      <p 
                        className="italic tracking-wide transition-all duration-200 text-center"
                        style={{ 
                          fontFamily: sloganFont.cssFamily,
                          color: tertiaryColor,
                          fontSize: `${1.25 * sloganScale}rem`,
                          maxWidth: `${sloganMaxWidth}%`
                        }}
                      >
                        {customSlogan}
                      </p>
                    )}
                  </div>
               </div>
            </div>

            {/* Inputs de Texto & Info da Fonte */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Marca</label>
                  <input type="text" value={customText} onChange={(e) => setCustomText(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-bold text-slate-700" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Slogan</label>
                  <input type="text" value={customSlogan} onChange={(e) => setCustomSlogan(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-medium text-slate-600" disabled={!showSlogan} />
                </div>
              </div>
              
              <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400">
                      Tipografia ({activeFontTab === 'title' ? 'Título' : 'Slogan'})
                    </span>
                    <div className="h-px bg-white/20 flex-grow"></div>
                  </div>
                  <h4 className="text-xl font-bold mb-2">{currentInfoFont.name}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{currentInfoFont.description}</p>
                </div>
                <a href={getFontUrl(currentInfoFont.name)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center self-start gap-2 text-xs font-bold text-white bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg transition-colors group">
                  <span>Google Fonts</span>
                  <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </main>

      <footer className="mt-auto border-t border-slate-200 py-8 px-6 bg-white shrink-0">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 font-bold text-xs shadow-inner border border-slate-200">III</div>
             <div>
               <p className="text-slate-900 text-xs font-bold uppercase tracking-widest">Expresso Bons Amigos III</p>
               <p className="text-slate-400 text-[10px] font-medium tracking-wide">PowerHouse Design • 2026</p>
             </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Velocidade & Confiança</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
