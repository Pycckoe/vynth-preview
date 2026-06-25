(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/ai-suite-platform/src/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn,
    "downloadAsset",
    ()=>downloadAsset,
    "hexToHsl",
    ()=>hexToHsl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
async function downloadAsset(url, filename) {
    try {
        const proxyUrl = `/api/proxy/download?url=${encodeURIComponent(url)}&filename=${encodeURIComponent(filename)}`;
        const response = await fetch(proxyUrl);
        if (!response.ok) {
            throw new Error(`Proxy response not ok: ${response.status} ${response.statusText}`);
        }
        const blob = await response.blob();
        if (blob.size === 0) {
            throw new Error("Received empty file from proxy");
        }
        const blobUrl = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        // Use a small timeout to ensure the browser has initiated the download before cleaning up
        setTimeout(()=>{
            document.body.removeChild(a);
            window.URL.revokeObjectURL(blobUrl);
        }, 150);
        return true;
    } catch (error) {
        console.error("Download failed, falling back to window.open:", error);
        window.open(url, '_blank');
        return false;
    }
}
function hexToHsl(hex) {
    // Remove the hash if it exists
    hex = hex.replace(/^#/, '');
    // Parse the hex values
    let r = parseInt(hex.substring(0, 2), 16);
    let g = parseInt(hex.substring(2, 4), 16);
    let b = parseInt(hex.substring(4, 6), 16);
    // Normalize pixel values
    r /= 255;
    g /= 255;
    b /= 255;
    // Find min and max values to calculate lightness and saturation
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch(max){
            case r:
                h = (g - b) / d + (g < b ? 6 : 0);
                break;
            case g:
                h = (b - r) / d + 2;
                break;
            case b:
                h = (r - g) / d + 4;
                break;
        }
        h /= 6;
    }
    // Convert to degrees and percentages
    h = Math.round(h * 360);
    s = Math.round(s * 100);
    l = Math.round(l * 100);
    return `${h} ${s}% ${l}%`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/contexts/SettingsContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SettingsProvider",
    ()=>SettingsProvider,
    "useSettings",
    ()=>useSettings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const SettingsContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    settings: null,
    loading: true,
    refreshSettings: async ()=>{}
});
const useSettings = ()=>{
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(SettingsContext);
};
_s(useSettings, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
function SettingsProvider({ children }) {
    _s1();
    const [settings, setSettings] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const fetchSettings = async ()=>{
        try {
            const res = await fetch("/api/settings");
            if (res.ok) {
                const data = await res.json();
                setSettings(data);
                // Apply dynamic styles if needed (e.g. primary color)
                if (data.metadata?.primaryColor) {
                    const primaryHsl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hexToHsl"])(data.metadata.primaryColor);
                    document.documentElement.style.setProperty('--primary', primaryHsl);
                    document.documentElement.style.setProperty('--ring', primaryHsl);
                    // Simple contrast check for foreground
                    // Extract L value to determine if we need light or dark text
                    const l = parseInt(primaryHsl.split(' ')[2]);
                    const foreground = l > 60 ? '0 0% 0%' : '0 0% 100%';
                    document.documentElement.style.setProperty('--primary-foreground', foreground);
                }
            }
        } catch (error) {
            console.error("Failed to load settings", error);
        } finally{
            setLoading(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SettingsProvider.useEffect": ()=>{
            fetchSettings();
        }
    }["SettingsProvider.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SettingsContext.Provider, {
        value: {
            settings,
            loading,
            refreshSettings: fetchSettings
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/contexts/SettingsContext.tsx",
        lineNumber: 109,
        columnNumber: 9
    }, this);
}
_s1(SettingsProvider, "NbmPcGL1GhgnRY0gyVUleq8hn/s=");
_c = SettingsProvider;
var _c;
__turbopack_context__.k.register(_c, "SettingsProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/components/ThemeProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider,
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$SettingsContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/contexts/SettingsContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const initialState = {
    theme: "system",
    setTheme: ()=>null
};
const ThemeProviderContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(initialState);
function ThemeProvider({ children, defaultTheme = "system", storageKey = "vite-ui-theme", ...props }) {
    _s();
    const { settings } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$SettingsContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSettings"])();
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "ThemeProvider.useState": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                const storedTheme = localStorage.getItem(storageKey);
                if (storedTheme) return storedTheme;
            }
            return defaultTheme;
        }
    }["ThemeProvider.useState"]);
    // Effect to apply defaultTheme from settings if no local theme is set
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeProvider.useEffect": ()=>{
            if (settings?.metadata?.defaultTheme && ("TURBOPACK compile-time value", "object") !== "undefined") {
                const storedTheme = window.localStorage.getItem(storageKey);
                if (!storedTheme && settings.metadata.defaultTheme !== defaultTheme) {
                    setTheme(settings.metadata.defaultTheme);
                }
            }
        }
    }["ThemeProvider.useEffect"], [
        settings?.metadata?.defaultTheme,
        defaultTheme,
        storageKey
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeProvider.useEffect": ()=>{
            const root = window.document.documentElement;
            root.classList.remove("light", "dark");
            if (theme === "system") {
                const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
                root.classList.add(systemTheme);
                return;
            }
            root.classList.add(theme);
        }
    }["ThemeProvider.useEffect"], [
        theme
    ]);
    const value = {
        theme,
        setTheme: (theme)=>{
            localStorage.setItem(storageKey, theme);
            setTheme(theme);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ThemeProviderContext.Provider, {
        ...props,
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/components/ThemeProvider.tsx",
        lineNumber: 79,
        columnNumber: 5
    }, this);
}
_s(ThemeProvider, "+WlH6j6D3TzhsWk6TP/w6yroPVA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$SettingsContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSettings"]
    ];
});
_c = ThemeProvider;
const useTheme = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ThemeProviderContext);
    if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider");
    return context;
};
_s1(useTheme, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "ThemeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/lib/models.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AVAILABLE_MODELS",
    ()=>AVAILABLE_MODELS,
    "DEFAULT_MODEL_ID",
    ()=>DEFAULT_MODEL_ID,
    "getModelById",
    ()=>getModelById
]);
const AVAILABLE_MODELS = [
    {
        id: 'moonshotai/kimi-k2.6',
        name: 'Kimi K2.6',
        provider: 'nvidia',
        description: 'Advanced reasoning model by Moonshot AI via NVIDIA',
        contextWindow: 128000,
        envKey: 'NVIDIA_API_KEY'
    },
    {
        id: 'mistralai/mistral-medium-3.5-128b',
        name: 'Mistral Medium 3.5',
        provider: 'nvidia',
        description: 'Powerful medium-sized model from Mistral AI via NVIDIA',
        contextWindow: 128000,
        envKey: 'NVIDIA_API_KEY'
    },
    {
        id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
        name: 'Nemotron 3 Nano Omni Reasoning',
        provider: 'nvidia',
        description: 'NVIDIA reasoning model for complex tasks',
        contextWindow: 128000,
        envKey: 'NVIDIA_API_KEY'
    },
    {
        id: 'deepseek-ai/deepseek-v4-flash',
        name: 'DeepSeek v4 Flash',
        provider: 'nvidia',
        description: 'Fast and efficient DeepSeek v4 model',
        contextWindow: 128000,
        envKey: 'NVIDIA_API_KEY'
    },
    {
        id: 'deepseek-ai/deepseek-v4-pro',
        name: 'DeepSeek v4 Pro',
        provider: 'nvidia',
        description: 'Highly capable DeepSeek v4 model',
        contextWindow: 128000,
        envKey: 'NVIDIA_API_KEY'
    },
    {
        id: 'z-ai/glm-5.1',
        name: 'GLM 5.1',
        provider: 'nvidia',
        description: 'Advanced Chinese/English bilingual model',
        contextWindow: 128000,
        envKey: 'NVIDIA_API_KEY'
    },
    {
        id: 'minimaxai/minimax-m2.7',
        name: 'MiniMax M2.7',
        provider: 'nvidia',
        description: 'MiniMax AI conversational model',
        contextWindow: 128000,
        envKey: 'NVIDIA_API_KEY'
    },
    {
        id: 'google/gemma-4-31b-it',
        name: 'Gemma 4 31B IT',
        provider: 'nvidia',
        description: 'Google\'s open model optimized for instruction',
        contextWindow: 128000,
        envKey: 'NVIDIA_API_KEY'
    },
    {
        id: 'mistralai/mistral-small-4-119b-2603',
        name: 'Mistral Small 4',
        provider: 'nvidia',
        description: 'Efficient and high-performing Mistral Small 4',
        contextWindow: 128000,
        envKey: 'NVIDIA_API_KEY'
    },
    {
        id: 'openai/gpt-oss-120b',
        name: 'GPT-OSS 120B',
        provider: 'nvidia',
        description: 'Open-weights large model by OpenAI via NVIDIA',
        contextWindow: 128000,
        envKey: 'NVIDIA_API_KEY'
    },
    {
        id: 'meta/llama-3.1-8b-instruct',
        name: 'Llama 3.1 8B Instruct',
        provider: 'nvidia',
        description: 'Meta\'s latest instruction-tuned 8B model',
        contextWindow: 128000,
        envKey: 'NVIDIA_API_KEY'
    },
    {
        id: 'meta/llama-3.2-11b-vision-instruct',
        name: 'Llama 3.2 11B Vision Instruct',
        provider: 'nvidia',
        description: 'Meta\'s Llama 3.2 vision-capable 11B model',
        contextWindow: 128000,
        envKey: 'NVIDIA_API_KEY'
    },
    {
        id: 'gemini-2.5-flash',
        name: 'Gemini 2.5 Flash',
        provider: 'google',
        description: 'Google\'s latest fast and efficient model',
        contextWindow: 1000000,
        envKey: 'NEXT_PUBLIC_GEMINI_API_KEY'
    },
    {
        id: 'gemini-1.5-pro',
        name: 'Gemini 1.5 Pro',
        provider: 'google',
        description: 'Google\'s most capable multimodal model',
        contextWindow: 1000000,
        envKey: 'NEXT_PUBLIC_GEMINI_API_KEY'
    },
    {
        id: 'gemini-1.5-flash',
        name: 'Gemini 1.5 Flash',
        provider: 'google',
        description: 'Fast and efficient multimodal model',
        contextWindow: 1000000,
        envKey: 'NEXT_PUBLIC_GEMINI_API_KEY'
    },
    {
        id: 'gpt-5.4-mini',
        name: 'GPT-5.4 Mini',
        provider: 'openai',
        description: 'OpenAI\'s next-generation fast, cost-effective model',
        contextWindow: 128000,
        envKey: 'OPENAI_API_KEY'
    },
    {
        id: 'claude-3-opus',
        name: 'Claude 3 Opus',
        provider: 'anthropic',
        description: 'Highly intelligent model from Anthropic',
        contextWindow: 200000,
        envKey: 'ANTHROPIC_API_KEY'
    },
    {
        id: 'claude-3-sonnet',
        name: 'Claude 3 Sonnet',
        provider: 'anthropic',
        description: 'Balanced intelligence and speed',
        contextWindow: 200000,
        envKey: 'ANTHROPIC_API_KEY'
    },
    {
        id: 'mixtral-8x7b',
        name: 'Mixtral 8x7B',
        provider: 'mistral',
        description: 'High performance open model',
        contextWindow: 32000,
        envKey: 'MISTRAL_API_KEY'
    },
    {
        id: 'llama-3-70b',
        name: 'Llama 3 70B',
        provider: 'groq',
        description: 'Fastest inference with Groq LPU',
        contextWindow: 8192,
        envKey: 'GROQ_API_KEY'
    }
];
const DEFAULT_MODEL_ID = 'gemini-2.5-flash';
function getModelById(id) {
    return AVAILABLE_MODELS.find((model)=>model.id === id);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/contexts/AuthContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$models$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/lib/models.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AuthProvider({ children }) {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [isAuthenticated, setIsAuthenticated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [models, setModels] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$models$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AVAILABLE_MODELS"]);
    const [isLoadingModels, setIsLoadingModels] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedModel, setSelectedModel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$models$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_MODEL_ID"]);
    const [isManualModel, setIsManualModel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [apiKeys, setApiKeys] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const refreshModels = async ()=>{
        setIsLoadingModels(true);
        try {
            const headers = {};
            Object.entries(apiKeys).forEach(([provider, key])=>{
                if (key) headers[`x-provider-key-${provider}`] = key;
            });
            const res = await fetch("/api/ai/models", {
                headers
            });
            if (res.ok) {
                const data = await res.json();
                if (data.models && data.models.length > 0) {
                    setModels(data.models);
                }
            }
        } catch (e) {
            console.error("Failed to fetch models", e);
        } finally{
            setIsLoadingModels(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            refreshModels();
        }
    }["AuthProvider.useEffect"], [
        apiKeys
    ]); // Refresh when API keys change
    const refreshUser = async ()=>{
        try {
            const res = await fetch("/api/auth/me");
            if (res.ok) {
                const data = await res.json();
                setUser(data.user);
                setIsAuthenticated(true);
            } else {
                setUser(null);
                setIsAuthenticated(false);
            }
        } catch (error) {
            console.error("Failed to fetch user:", error);
        } finally{
            setLoading(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            refreshUser();
        }
    }["AuthProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            const originalFetch = window.fetch;
            window.fetch = ({
                "AuthProvider.useEffect": async function(...args) {
                    const response = await originalFetch.apply(this, args);
                    try {
                        const firstArg = args[0];
                        let url = "";
                        let method = "GET";
                        if (typeof firstArg === "string") {
                            url = firstArg;
                            const options = args[1];
                            method = options?.method || "GET";
                        } else if (firstArg && typeof firstArg === "object") {
                            url = firstArg.url || "";
                            method = firstArg.method || "GET";
                        }
                        const isPost = method.toUpperCase() === "POST";
                        const isApi = url.includes("/api/") || url.startsWith("api/");
                        const isBypass = url.includes("/api/auth/") || url.includes("/api/internal/");
                        if (isPost && isApi && !isBypass && response.ok) {
                            // Debounced, silent refresh of the user's token balance
                            setTimeout({
                                "AuthProvider.useEffect": ()=>{
                                    refreshUser().catch(console.error);
                                }
                            }["AuthProvider.useEffect"], 800);
                        }
                    } catch (err) {
                    // Safe fail-silent
                    }
                    return response;
                }
            })["AuthProvider.useEffect"];
            return ({
                "AuthProvider.useEffect": ()=>{
                    window.fetch = originalFetch;
                }
            })["AuthProvider.useEffect"];
        }
    }["AuthProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            // If models are loaded and we don't have a valid selection, ensure we default to Gemini
            if (models.length > 0 && !isLoadingModels && !isManualModel) {
                const currentModel = models.find({
                    "AuthProvider.useEffect.currentModel": (m)=>m.id === selectedModel
                }["AuthProvider.useEffect.currentModel"]);
                if (!currentModel) {
                    setSelectedModel(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$models$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_MODEL_ID"]);
                }
            }
        }
    }["AuthProvider.useEffect"], [
        models,
        selectedModel,
        isLoadingModels,
        isManualModel
    ]);
    const login = async (email, password, recaptchaToken)=>{
        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password,
                    recaptchaToken
                })
            });
            const data = await res.json();
            if (res.ok) {
                if (data.requires2FA) {
                    return {
                        success: true,
                        requires2FA: true,
                        tempToken: data.tempToken
                    };
                }
                setIsAuthenticated(true);
                setUser(data.user);
                refreshModels();
                return {
                    success: true,
                    user: data.user
                };
            }
            return {
                success: false,
                error: data.error,
                requiresVerification: data.requiresVerification
            };
        } catch (error) {
            return {
                success: false,
                error: "Login failed"
            };
        }
    };
    const verify2FA = async (tempToken, code)=>{
        try {
            const res = await fetch("/api/auth/2fa/verify", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    tempToken,
                    code
                })
            });
            const data = await res.json();
            if (res.ok) {
                setIsAuthenticated(true);
                setUser(data.user);
                refreshModels();
                return {
                    success: true,
                    user: data.user
                };
            }
            return {
                success: false,
                error: data.error
            };
        } catch (error) {
            return {
                success: false,
                error: "2FA verification failed"
            };
        }
    };
    const register = async (name, email, password, role = "user", recaptchaToken)=>{
        try {
            const endpoint = role === "admin" ? "/api/admin/register" : "/api/auth/register";
            const res = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    recaptchaToken
                })
            });
            const data = await res.json();
            if (res.ok) {
                if (data.requiresVerification) {
                    return {
                        success: true,
                        requiresVerification: true,
                        message: data.message
                    };
                }
                setIsAuthenticated(true);
                setUser(data.user);
                refreshModels();
                return {
                    success: true,
                    user: data.user
                };
            }
            return {
                success: false,
                error: data.error
            };
        } catch (error) {
            return {
                success: false,
                error: "Registration failed"
            };
        }
    };
    const logout = async ()=>{
        try {
            await fetch("/api/auth/logout", {
                method: "POST"
            });
        } catch (error) {
            console.error("Logout fetch failed:", error);
        } finally{
            setIsAuthenticated(false);
            setUser(null);
            window.location.href = "/login";
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            // Load from localStorage
            const savedModel = localStorage.getItem("selectedModel");
            const manual = localStorage.getItem("isManualModel") === "true";
            if (savedModel) {
                setSelectedModel(savedModel);
                setIsManualModel(manual);
            } else {
                setSelectedModel(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$models$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_MODEL_ID"]);
                setIsManualModel(false);
            }
            // Load API keys
            try {
                const savedKeys = localStorage.getItem("apiKeys");
                if (savedKeys) {
                    setApiKeys(JSON.parse(savedKeys));
                } else {
                    // Migration or fallback: check for legacy single key
                    const legacyKey = localStorage.getItem("apiKey");
                    if (legacyKey) {
                        // Assume legacy key was for Gemini as it was default, so map it to 'google' provider
                        setApiKeys({
                            google: legacyKey
                        });
                    }
                }
            } catch (e) {
                console.error("Failed to parse apiKeys from localStorage");
            }
        }
    }["AuthProvider.useEffect"], []);
    const handleSetModel = (modelId)=>{
        setSelectedModel(modelId);
        setIsManualModel(true);
        localStorage.setItem("selectedModel", modelId);
        localStorage.setItem("isManualModel", "true");
    };
    const setApiKey = (provider, key)=>{
        setApiKeys((prev)=>{
            const newKeys = {
                ...prev,
                [provider]: key
            };
            localStorage.setItem("apiKeys", JSON.stringify(newKeys));
            // For backward compatibility with things reading strict "apiKey"
            if (provider === 'google') {
                localStorage.setItem("apiKey", key);
            }
            return newKeys;
        });
    };
    const value = {
        isAuthenticated,
        user,
        loading,
        login,
        register,
        verify2FA,
        logout,
        refreshUser,
        apiKey: apiKeys[selectedModel] || null,
        // The legacy `apiKey` prop is tricky with dynamic models if we don't know the provider map easily here without looking up model.
        // Let's defer to components using `apiKeys[provider]` or `useChatStream` handling it.
        // For now, return null or try to find it?
        // Let's leave it as is, but it might be undefined if we can't map model->provider easily without the `models` list.
        // With `models` list we can:
        apiKeys,
        setApiKey,
        selectedModel,
        setSelectedModel: handleSetModel,
        isManualModel,
        models,
        isLoadingModels,
        refreshModels
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/contexts/AuthContext.tsx",
        lineNumber: 314,
        columnNumber: 5
    }, this);
}
_s(AuthProvider, "iMMME4NWxDg/p7zbb3oH33v1fxQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = AuthProvider;
function useAuth() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (!context) throw new Error("useAuth must be used within an AuthProvider");
    return context;
}
_s1(useAuth, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/contexts/RTLContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RTLProvider",
    ()=>RTLProvider,
    "useRTL",
    ()=>useRTL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const RTLContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    isRTL: false,
    toggleRTL: ()=>{},
    setRTL: ()=>{}
});
const useRTL = ()=>{
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(RTLContext);
};
_s(useRTL, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
function RTLProvider({ children }) {
    _s1();
    const [isRTL, setIsRTL] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Load saved preference from localStorage
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RTLProvider.useEffect": ()=>{
            const saved = localStorage.getItem("ai-suite-rtl");
            if (saved === "true") {
                setIsRTL(true);
                document.documentElement.setAttribute("dir", "rtl");
            }
        }
    }["RTLProvider.useEffect"], []);
    const toggleRTL = ()=>{
        setIsRTL((prev)=>{
            const next = !prev;
            document.documentElement.setAttribute("dir", next ? "rtl" : "ltr");
            localStorage.setItem("ai-suite-rtl", String(next));
            return next;
        });
    };
    const setRTL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RTLProvider.useCallback[setRTL]": (value)=>{
            setIsRTL(value);
            document.documentElement.setAttribute("dir", value ? "rtl" : "ltr");
            localStorage.setItem("ai-suite-rtl", String(value));
        }
    }["RTLProvider.useCallback[setRTL]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RTLContext.Provider, {
        value: {
            isRTL,
            toggleRTL,
            setRTL
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/contexts/RTLContext.tsx",
        lineNumber: 47,
        columnNumber: 9
    }, this);
}
_s1(RTLProvider, "4zL60GVsTz5QkwTTnG0C5jwK01A=");
_c = RTLProvider;
var _c;
__turbopack_context__.k.register(_c, "RTLProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/components/AutoTranslator.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AutoTranslator",
    ()=>AutoTranslator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/navigation.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
// Elements to skip during translation
const SKIP_TAGS = new Set([
    "SCRIPT",
    "STYLE",
    "SVG",
    "PATH",
    "CIRCLE",
    "RECT",
    "LINE",
    "POLYLINE",
    "POLYGON",
    "ELLIPSE",
    "G",
    "DEFS",
    "CLIPPATH",
    "MASK",
    "PATTERN",
    "CODE",
    "PRE",
    "TEXTAREA",
    "NOSCRIPT",
    "IFRAME",
    "INPUT",
    "SELECT"
]);
// Attributes that contain translatable text
const TRANSLATABLE_ATTRS = [
    "placeholder",
    "title",
    "aria-label",
    "alt"
];
// Minimum text length to consider for translation
const MIN_TEXT_LENGTH = 2;
// WeakMap to store original text for each node — avoids data attribute conflicts
const originalTextMap = new WeakMap();
const originalAttrMap = new WeakMap();
function AutoTranslator({ translations, locale, enabled }) {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const observerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const translationMapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const isTranslatingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const translatedNodesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    const translatedElementsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    // Build a lookup map: English text → translated text
    const buildTranslationMap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AutoTranslator.useCallback[buildTranslationMap]": (trans)=>{
            const map = new Map();
            for (const [key, value] of Object.entries(trans)){
                if (value && value.trim()) {
                    map.set(key, value);
                    // Also add lowercase version for case-insensitive matching
                    const lower = key.toLowerCase();
                    if (!map.has(lower)) {
                        map.set(lower, value);
                    }
                }
            }
            return map;
        }
    }["AutoTranslator.useCallback[buildTranslationMap]"], []);
    // Try to find a translation for given text
    const findTranslation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AutoTranslator.useCallback[findTranslation]": (text)=>{
            const map = translationMapRef.current;
            if (map.size === 0) return null;
            const trimmed = text.trim();
            if (trimmed.length < MIN_TEXT_LENGTH) return null;
            // 1. Exact match
            if (map.has(trimmed)) return map.get(trimmed);
            // 2. Case-insensitive exact match
            const lower = trimmed.toLowerCase();
            if (map.has(lower)) return map.get(lower);
            // 3. Substring replacement — find and replace translatable phrases within the text
            let result = text;
            let hasMatch = false;
            // Sort keys by length (longest first) to handle overlapping phrases
            const sortedKeys = Array.from(new Set(Array.from(map.keys()).filter({
                "AutoTranslator.useCallback[findTranslation].sortedKeys": (k)=>k.length >= MIN_TEXT_LENGTH
            }["AutoTranslator.useCallback[findTranslation].sortedKeys"]))).sort({
                "AutoTranslator.useCallback[findTranslation].sortedKeys": (a, b)=>b.length - a.length
            }["AutoTranslator.useCallback[findTranslation].sortedKeys"]);
            // Track already replaced ranges to avoid double-replacing
            const replacedRanges = [];
            for (const key of sortedKeys){
                const translation = map.get(key);
                if (!translation) continue;
                const keyLower = key.toLowerCase();
                const resultLower = result.toLowerCase();
                const idx = resultLower.indexOf(keyLower);
                if (idx !== -1) {
                    const end = idx + key.length;
                    // Word-boundary check: for shorter keys (< 15 chars), ensure
                    // the match is not embedded inside a larger word.
                    // e.g. "View" should NOT match inside "Overview"
                    if (key.length < 15) {
                        const charBefore = idx > 0 ? result[idx - 1] : " ";
                        const charAfter = end < result.length ? result[end] : " ";
                        const isWordBoundaryBefore = /[\s,.:;!?'"()\-/\[\]{}]/.test(charBefore) || idx === 0;
                        const isWordBoundaryAfter = /[\s,.:;!?'"()\-/\[\]{}]/.test(charAfter) || end === result.length;
                        if (!isWordBoundaryBefore || !isWordBoundaryAfter) continue;
                    }
                    // Check if this range overlaps with an already-replaced range
                    const overlaps = replacedRanges.some({
                        "AutoTranslator.useCallback[findTranslation].overlaps": ([start, stop])=>idx < stop && end > start
                    }["AutoTranslator.useCallback[findTranslation].overlaps"]);
                    if (overlaps) continue;
                    result = result.substring(0, idx) + translation + result.substring(end);
                    replacedRanges.push([
                        idx,
                        idx + translation.length
                    ]);
                    hasMatch = true;
                }
            }
            return hasMatch ? result : null;
        }
    }["AutoTranslator.useCallback[findTranslation]"], []);
    // Translate a single text node
    const translateTextNode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AutoTranslator.useCallback[translateTextNode]": (node)=>{
            if (isTranslatingRef.current) return;
            const text = node.nodeValue;
            if (!text || text.trim().length < MIN_TEXT_LENGTH) return;
            // Skip nodes in untranslatable elements
            const parent = node.parentElement;
            if (!parent) return;
            if (SKIP_TAGS.has(parent.tagName)) return;
            // Skip the language switcher itself to avoid translating language names
            if (parent.closest("[data-no-translate]")) return;
            // Use the original text for lookup (if we've translated before)
            const sourceText = originalTextMap.get(node) || text;
            const translation = findTranslation(sourceText);
            if (translation && translation !== text) {
                isTranslatingRef.current = true;
                // Store original text before first translation
                if (!originalTextMap.has(node)) {
                    originalTextMap.set(node, text);
                }
                node.nodeValue = translation;
                translatedNodesRef.current.add(node);
                isTranslatingRef.current = false;
            }
        }
    }["AutoTranslator.useCallback[translateTextNode]"], [
        findTranslation
    ]);
    // Translate attributes on an element
    const translateAttributes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AutoTranslator.useCallback[translateAttributes]": (element)=>{
            if (SKIP_TAGS.has(element.tagName)) return;
            if (element.closest("[data-no-translate]")) return;
            for (const attr of TRANSLATABLE_ATTRS){
                const value = element.getAttribute(attr);
                if (!value || value.trim().length < MIN_TEXT_LENGTH) continue;
                // Get the original attribute value
                const originals = originalAttrMap.get(element) || {};
                const sourceValue = originals[attr] || value;
                const translation = findTranslation(sourceValue);
                if (translation && translation !== value) {
                    if (!originals[attr]) {
                        originals[attr] = value;
                        originalAttrMap.set(element, originals);
                    }
                    element.setAttribute(attr, translation);
                    translatedElementsRef.current.add(element);
                }
            }
        }
    }["AutoTranslator.useCallback[translateAttributes]"], [
        findTranslation
    ]);
    // Walk the DOM tree and translate everything inside a root
    const translateSubtree = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AutoTranslator.useCallback[translateSubtree]": (root)=>{
            // Process the root itself if it's an element
            if (root.nodeType === Node.ELEMENT_NODE) {
                translateAttributes(root);
            } else if (root.nodeType === Node.TEXT_NODE) {
                translateTextNode(root);
            }
            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
                acceptNode: {
                    "AutoTranslator.useCallback[translateSubtree].walker": (node)=>{
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            const el = node;
                            if (SKIP_TAGS.has(el.tagName)) return NodeFilter.FILTER_REJECT;
                            if (el.hasAttribute("data-no-translate")) return NodeFilter.FILTER_REJECT;
                        }
                        return NodeFilter.FILTER_ACCEPT;
                    }
                }["AutoTranslator.useCallback[translateSubtree].walker"]
            });
            let currentNode;
            while(currentNode = walker.nextNode()){
                if (currentNode.nodeType === Node.TEXT_NODE) {
                    translateTextNode(currentNode);
                } else if (currentNode.nodeType === Node.ELEMENT_NODE) {
                    translateAttributes(currentNode);
                }
            }
        }
    }["AutoTranslator.useCallback[translateSubtree]"], [
        translateTextNode,
        translateAttributes
    ]);
    // Restore all text to original English
    const restoreOriginalText = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AutoTranslator.useCallback[restoreOriginalText]": ()=>{
            // Restore text nodes
            for (const node of translatedNodesRef.current){
                const original = originalTextMap.get(node);
                if (original && node.nodeValue !== original) {
                    node.nodeValue = original;
                }
            }
            translatedNodesRef.current.clear();
            // Restore attributes
            for (const element of translatedElementsRef.current){
                const originals = originalAttrMap.get(element);
                if (originals) {
                    for (const [attr, value] of Object.entries(originals)){
                        element.setAttribute(attr, value);
                    }
                }
            }
            translatedElementsRef.current.clear();
        }
    }["AutoTranslator.useCallback[restoreOriginalText]"], []);
    // Main effect: translate or restore
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AutoTranslator.useEffect": ()=>{
            if (!locale) return;
            if (!enabled || locale === "en") {
                restoreOriginalText();
                return;
            }
            // Build the translation map
            translationMapRef.current = buildTranslationMap(translations);
            if (translationMapRef.current.size === 0) {
                restoreOriginalText();
                return;
            }
            restoreOriginalText();
            // Aggressively translate on mount/locale change to catch React rendering
            let retries = 0;
            const intervalId = setInterval({
                "AutoTranslator.useEffect.intervalId": ()=>{
                    requestAnimationFrame({
                        "AutoTranslator.useEffect.intervalId": ()=>{
                            translateSubtree(document.body);
                        }
                    }["AutoTranslator.useEffect.intervalId"]);
                    retries++;
                    // Stop aggressive polling after 2 seconds
                    if (retries > 10) clearInterval(intervalId);
                }
            }["AutoTranslator.useEffect.intervalId"], 200);
            return ({
                "AutoTranslator.useEffect": ()=>clearInterval(intervalId)
            })["AutoTranslator.useEffect"];
        }
    }["AutoTranslator.useEffect"], [
        translations,
        locale,
        enabled,
        pathname,
        buildTranslationMap,
        restoreOriginalText,
        translateSubtree
    ]);
    // MutationObserver for dynamically added content
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AutoTranslator.useEffect": ()=>{
            if (!enabled || locale === "en" || translationMapRef.current.size === 0) {
                if (observerRef.current) {
                    observerRef.current.disconnect();
                    observerRef.current = null;
                }
                return;
            }
            observerRef.current = new MutationObserver({
                "AutoTranslator.useEffect": (mutations)=>{
                    if (isTranslatingRef.current) return;
                    for (const mutation of mutations){
                        if (mutation.type === "childList") {
                            for (const node of Array.from(mutation.addedNodes)){
                                translateSubtree(node);
                            }
                        } else if (mutation.type === "characterData" && mutation.target.nodeType === Node.TEXT_NODE) {
                            translateTextNode(mutation.target);
                        } else if (mutation.type === "attributes" && mutation.target.nodeType === Node.ELEMENT_NODE) {
                            translateAttributes(mutation.target);
                        }
                    }
                }
            }["AutoTranslator.useEffect"]);
            observerRef.current.observe(document.body, {
                childList: true,
                subtree: true,
                characterData: true,
                attributes: true,
                attributeFilter: TRANSLATABLE_ATTRS
            });
            return ({
                "AutoTranslator.useEffect": ()=>{
                    if (observerRef.current) {
                        observerRef.current.disconnect();
                        observerRef.current = null;
                    }
                }
            })["AutoTranslator.useEffect"];
        }
    }["AutoTranslator.useEffect"], [
        enabled,
        locale,
        translateTextNode,
        translateSubtree
    ]);
    return null;
}
_s(AutoTranslator, "GB9GJCBaAZ5XHIL1CSNlx5y6w5E=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = AutoTranslator;
var _c;
__turbopack_context__.k.register(_c, "AutoTranslator");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/contexts/LanguageContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$RTLContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/contexts/RTLContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$AutoTranslator$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/components/AutoTranslator.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    locale: "en",
    translations: {},
    availableLanguages: [],
    t: (key, fallback)=>fallback || key,
    setLocale: ()=>{},
    isLoading: false
});
const useLanguage = ()=>{
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
};
_s(useLanguage, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
// English is always available as the default language
const ENGLISH_DEFAULT = {
    code: "en",
    name: "English",
    direction: "ltr"
};
function LanguageProvider({ children }) {
    _s1();
    const [locale, setLocaleState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("en");
    const [translations, setTranslations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [availableLanguages, setAvailableLanguages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        ENGLISH_DEFAULT
    ]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const { setRTL } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$RTLContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRTL"])();
    const initializedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // Load available languages on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageProvider.useEffect": ()=>{
            const fetchLanguages = {
                "LanguageProvider.useEffect.fetchLanguages": async ()=>{
                    try {
                        const res = await fetch("/api/translations");
                        if (res.ok) {
                            const data = await res.json();
                            if (data.languages && Array.isArray(data.languages)) {
                                // Always prepend English if not already in the list
                                const hasEnglish = data.languages.some({
                                    "LanguageProvider.useEffect.fetchLanguages.hasEnglish": (l)=>l.code === "en"
                                }["LanguageProvider.useEffect.fetchLanguages.hasEnglish"]);
                                const langs = hasEnglish ? data.languages : [
                                    ENGLISH_DEFAULT,
                                    ...data.languages
                                ];
                                setAvailableLanguages(langs);
                            }
                        }
                    } catch (error) {
                        console.error("Failed to fetch languages:", error);
                    }
                }
            }["LanguageProvider.useEffect.fetchLanguages"];
            fetchLanguages();
        }
    }["LanguageProvider.useEffect"], []);
    // Load translations for a locale
    const loadTranslations = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanguageProvider.useCallback[loadTranslations]": async (langCode)=>{
            if (langCode === "en") {
                setTranslations({});
                return;
            }
            setIsLoading(true);
            try {
                const res = await fetch(`/api/translations?lang=${langCode}`);
                if (res.ok) {
                    const data = await res.json();
                    setTranslations(data.translations || {});
                }
            } catch (error) {
                console.error("Failed to fetch translations:", error);
            } finally{
                setIsLoading(false);
            }
        }
    }["LanguageProvider.useCallback[loadTranslations]"], []);
    // On mount: restore saved language from localStorage
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageProvider.useEffect": ()=>{
            if (initializedRef.current) return;
            initializedRef.current = true;
            const saved = localStorage.getItem("ai-suite-locale");
            if (saved && saved !== "en") {
                setLocaleState(saved);
                document.documentElement.setAttribute("lang", saved);
                loadTranslations(saved);
                // Restore RTL direction based on saved locale
                // We need to check direction from availableLanguages or localStorage
                const savedDir = localStorage.getItem("ai-suite-rtl");
                if (savedDir === "true") {
                    setRTL(true);
                }
            }
        }
    }["LanguageProvider.useEffect"], [
        loadTranslations,
        setRTL
    ]);
    // Translation function
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanguageProvider.useCallback[t]": (key, fallback)=>{
            return translations[key] || fallback || key;
        }
    }["LanguageProvider.useCallback[t]"], [
        translations
    ]);
    // Switch language
    const setLocale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanguageProvider.useCallback[setLocale]": (code)=>{
            setLocaleState(code);
            localStorage.setItem("ai-suite-locale", code);
            document.documentElement.setAttribute("lang", code);
            // Set RTL based on language direction
            const langInfo = availableLanguages.find({
                "LanguageProvider.useCallback[setLocale].langInfo": (l)=>l.code === code
            }["LanguageProvider.useCallback[setLocale].langInfo"]);
            const isRTL = langInfo?.direction === "rtl";
            setRTL(isRTL);
            // Load translations (clears for English)
            loadTranslations(code);
        }
    }["LanguageProvider.useCallback[setLocale]"], [
        availableLanguages,
        loadTranslations,
        setRTL
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: {
            locale,
            translations,
            availableLanguages,
            t,
            setLocale,
            isLoading
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$AutoTranslator$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AutoTranslator"], {
                translations: translations,
                locale: locale,
                enabled: locale !== "en"
            }, void 0, false, {
                fileName: "[project]/ai-suite-platform/src/contexts/LanguageContext.tsx",
                lineNumber: 135,
                columnNumber: 13
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/ai-suite-platform/src/contexts/LanguageContext.tsx",
        lineNumber: 134,
        columnNumber: 9
    }, this);
}
_s1(LanguageProvider, "8Krv3Iz5byi5ewZMpALRtMFbYMs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$RTLContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRTL"]
    ];
});
_c = LanguageProvider;
var _c;
__turbopack_context__.k.register(_c, "LanguageProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/components/ui/tooltip.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Tooltip",
    ()=>Tooltip,
    "TooltipContent",
    ()=>TooltipContent,
    "TooltipProvider",
    ()=>TooltipProvider,
    "TooltipTrigger",
    ()=>TooltipTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/@radix-ui/react-tooltip/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
const TooltipProvider = __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"];
const Tooltip = __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"];
const TooltipTrigger = __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Trigger"];
const TooltipContent = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = ({ className, sideOffset = 4, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"], {
        ref: ref,
        sideOffset: sideOffset,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/components/ui/tooltip.tsx",
        lineNumber: 16,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c1 = TooltipContent;
TooltipContent.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"].displayName;
;
var _c, _c1;
__turbopack_context__.k.register(_c, "TooltipContent$React.forwardRef");
__turbopack_context__.k.register(_c1, "TooltipContent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/hooks/use-toast.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "reducer",
    ()=>reducer,
    "toast",
    ()=>toast,
    "useToast",
    ()=>useToast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;
const actionTypes = {
    ADD_TOAST: "ADD_TOAST",
    UPDATE_TOAST: "UPDATE_TOAST",
    DISMISS_TOAST: "DISMISS_TOAST",
    REMOVE_TOAST: "REMOVE_TOAST"
};
let count = 0;
function genId() {
    count = (count + 1) % Number.MAX_SAFE_INTEGER;
    return count.toString();
}
const toastTimeouts = new Map();
const addToRemoveQueue = (toastId)=>{
    if (toastTimeouts.has(toastId)) {
        return;
    }
    const timeout = setTimeout(()=>{
        toastTimeouts.delete(toastId);
        dispatch({
            type: "REMOVE_TOAST",
            toastId: toastId
        });
    }, TOAST_REMOVE_DELAY);
    toastTimeouts.set(toastId, timeout);
};
const reducer = (state, action)=>{
    switch(action.type){
        case "ADD_TOAST":
            return {
                ...state,
                toasts: [
                    action.toast,
                    ...state.toasts
                ].slice(0, TOAST_LIMIT)
            };
        case "UPDATE_TOAST":
            return {
                ...state,
                toasts: state.toasts.map((t)=>t.id === action.toast.id ? {
                        ...t,
                        ...action.toast
                    } : t)
            };
        case "DISMISS_TOAST":
            {
                const { toastId } = action;
                // ! Side effects ! - This could be extracted into a dismissToast() action,
                // but I'll keep it here for simplicity
                if (toastId) {
                    addToRemoveQueue(toastId);
                } else {
                    state.toasts.forEach((toast)=>{
                        addToRemoveQueue(toast.id);
                    });
                }
                return {
                    ...state,
                    toasts: state.toasts.map((t)=>t.id === toastId || toastId === undefined ? {
                            ...t,
                            open: false
                        } : t)
                };
            }
        case "REMOVE_TOAST":
            if (action.toastId === undefined) {
                return {
                    ...state,
                    toasts: []
                };
            }
            return {
                ...state,
                toasts: state.toasts.filter((t)=>t.id !== action.toastId)
            };
    }
};
const listeners = [];
let memoryState = {
    toasts: []
};
function dispatch(action) {
    memoryState = reducer(memoryState, action);
    listeners.forEach((listener)=>{
        listener(memoryState);
    });
}
function toast({ ...props }) {
    const id = genId();
    const update = (props)=>dispatch({
            type: "UPDATE_TOAST",
            toast: {
                ...props,
                id
            }
        });
    const dismiss = ()=>dispatch({
            type: "DISMISS_TOAST",
            toastId: id
        });
    dispatch({
        type: "ADD_TOAST",
        toast: {
            ...props,
            id,
            open: true,
            onOpenChange: (open)=>{
                if (!open) dismiss();
            }
        }
    });
    return {
        id: id,
        dismiss,
        update
    };
}
function useToast() {
    _s();
    const [state, setState] = __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](memoryState);
    __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "useToast.useEffect": ()=>{
            listeners.push(setState);
            return ({
                "useToast.useEffect": ()=>{
                    const index = listeners.indexOf(setState);
                    if (index > -1) {
                        listeners.splice(index, 1);
                    }
                }
            })["useToast.useEffect"];
        }
    }["useToast.useEffect"], [
        state
    ]);
    return {
        ...state,
        toast,
        dismiss: (toastId)=>dispatch({
                type: "DISMISS_TOAST",
                toastId
            })
    };
}
_s(useToast, "SPWE98mLGnlsnNfIwu/IAKTSZtk=");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/components/ui/toast.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toast",
    ()=>Toast,
    "ToastAction",
    ()=>ToastAction,
    "ToastClose",
    ()=>ToastClose,
    "ToastDescription",
    ()=>ToastDescription,
    "ToastProvider",
    ()=>ToastProvider,
    "ToastTitle",
    ()=>ToastTitle,
    "ToastViewport",
    ()=>ToastViewport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/@radix-ui/react-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
;
;
const ToastProvider = __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"];
const ToastViewport = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/components/ui/toast.tsx",
        lineNumber: 14,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c1 = ToastViewport;
ToastViewport.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"].displayName;
const toastVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
});
const Toast = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c2 = ({ className, variant, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(toastVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/components/ui/toast.tsx",
        lineNumber: 44,
        columnNumber: 10
    }, ("TURBOPACK compile-time value", void 0));
});
_c3 = Toast;
Toast.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
const ToastAction = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c4 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Action"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/components/ui/toast.tsx",
        lineNumber: 52,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c5 = ToastAction;
ToastAction.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Action"].displayName;
const ToastClose = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c6 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", className),
        "toast-close": "",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/ai-suite-platform/src/components/ui/toast.tsx",
            lineNumber: 76,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/components/ui/toast.tsx",
        lineNumber: 67,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c7 = ToastClose;
ToastClose.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"].displayName;
const ToastTitle = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c8 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm font-semibold", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/components/ui/toast.tsx",
        lineNumber: 85,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c9 = ToastTitle;
ToastTitle.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"].displayName;
const ToastDescription = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c10 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm opacity-90", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/components/ui/toast.tsx",
        lineNumber: 93,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c11 = ToastDescription;
ToastDescription.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"].displayName;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "ToastViewport$React.forwardRef");
__turbopack_context__.k.register(_c1, "ToastViewport");
__turbopack_context__.k.register(_c2, "Toast$React.forwardRef");
__turbopack_context__.k.register(_c3, "Toast");
__turbopack_context__.k.register(_c4, "ToastAction$React.forwardRef");
__turbopack_context__.k.register(_c5, "ToastAction");
__turbopack_context__.k.register(_c6, "ToastClose$React.forwardRef");
__turbopack_context__.k.register(_c7, "ToastClose");
__turbopack_context__.k.register(_c8, "ToastTitle$React.forwardRef");
__turbopack_context__.k.register(_c9, "ToastTitle");
__turbopack_context__.k.register(_c10, "ToastDescription$React.forwardRef");
__turbopack_context__.k.register(_c11, "ToastDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/components/ui/toaster.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toaster",
    ()=>Toaster
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/hooks/use-toast.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/components/ui/toast.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
function Toaster() {
    _s();
    const { toasts } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastProvider"], {
        children: [
            toasts.map(function({ id, title, description, action, ...props }) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toast"], {
                    ...props,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-1",
                            children: [
                                title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastTitle"], {
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/ai-suite-platform/src/components/ui/toaster.tsx",
                                    lineNumber: 13,
                                    columnNumber: 25
                                }, this),
                                description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastDescription"], {
                                    children: description
                                }, void 0, false, {
                                    fileName: "[project]/ai-suite-platform/src/components/ui/toaster.tsx",
                                    lineNumber: 14,
                                    columnNumber: 31
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/ai-suite-platform/src/components/ui/toaster.tsx",
                            lineNumber: 12,
                            columnNumber: 13
                        }, this),
                        action,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastClose"], {}, void 0, false, {
                            fileName: "[project]/ai-suite-platform/src/components/ui/toaster.tsx",
                            lineNumber: 17,
                            columnNumber: 13
                        }, this)
                    ]
                }, id, true, {
                    fileName: "[project]/ai-suite-platform/src/components/ui/toaster.tsx",
                    lineNumber: 11,
                    columnNumber: 11
                }, this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastViewport"], {}, void 0, false, {
                fileName: "[project]/ai-suite-platform/src/components/ui/toaster.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/ai-suite-platform/src/components/ui/toaster.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_s(Toaster, "1YTCnXrq2qRowe0H/LBWLjtXoYc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = Toaster;
var _c;
__turbopack_context__.k.register(_c, "Toaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/components/ui/sonner.tsx [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toaster",
    ()=>Toaster
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
const Toaster = ({ ...props })=>{
    _s();
    const { theme = "system" } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toaster"], {
        theme: theme,
        className: "toaster group",
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                description: "group-[.toast]:text-muted-foreground",
                actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
            }
        },
        ...props
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/components/ui/sonner.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Toaster, "EriOrahfenYKDCErPq+L6926Dw4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"]
    ];
});
_c = Toaster;
;
var _c;
__turbopack_context__.k.register(_c, "Toaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/components/motion/LenisProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LenisProvider",
    ()=>LenisProvider,
    "useLenis",
    ()=>useLenis
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/lenis/dist/lenis.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const LenisContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    lenis: null
});
function useLenis() {
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(LenisContext);
}
_s(useLenis, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
function LenisProvider({ children }) {
    _s1();
    const lenisRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LenisProvider.useEffect": ()=>{
            const wrapper = document.getElementById("main-scroll-container");
            if (!wrapper) return;
            const lenis = new __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                wrapper,
                content: wrapper,
                duration: 1.2,
                easing: {
                    "LenisProvider.useEffect": (t)=>Math.min(1, 1.001 - Math.pow(2, -10 * t))
                }["LenisProvider.useEffect"],
                smoothWheel: true,
                touchMultiplier: 2,
                infinite: false
            });
            lenisRef.current = lenis;
            let animationFrame;
            function raf(time) {
                lenis.raf(time);
                animationFrame = requestAnimationFrame(raf);
            }
            animationFrame = requestAnimationFrame(raf);
            return ({
                "LenisProvider.useEffect": ()=>{
                    cancelAnimationFrame(animationFrame);
                    lenis.destroy();
                    lenisRef.current = null;
                }
            })["LenisProvider.useEffect"];
        }
    }["LenisProvider.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LenisContext.Provider, {
        value: {
            lenis: lenisRef.current
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/components/motion/LenisProvider.tsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
_s1(LenisProvider, "EGg8JqRqiLdZLNuaMV97MRehwwE=");
_c = LenisProvider;
var _c;
__turbopack_context__.k.register(_c, "LenisProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/components/Providers.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Providers",
    ()=>Providers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/@tanstack/query-core/build/modern/queryClient.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/components/ThemeProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/contexts/AuthContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$SettingsContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/contexts/SettingsContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$RTLContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/contexts/RTLContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$LanguageContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/contexts/LanguageContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/components/ui/tooltip.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$toaster$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/components/ui/toaster.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$sonner$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/components/ui/sonner.tsx [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$motion$2f$LenisProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/src/components/motion/LenisProvider.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
function Providers({ children }) {
    _s();
    const [queryClient] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "Providers.useState": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryClient"]()
    }["Providers.useState"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryClientProvider"], {
        client: queryClient,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$SettingsContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SettingsProvider"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$RTLContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RTLProvider"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$LanguageContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LanguageProvider"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeProvider"], {
                        defaultTheme: "light",
                        storageKey: "ai-suite-theme",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$contexts$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthProvider"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TooltipProvider"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$motion$2f$LenisProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LenisProvider"], {
                                        children: children
                                    }, void 0, false, {
                                        fileName: "[project]/ai-suite-platform/src/components/Providers.tsx",
                                        lineNumber: 26,
                                        columnNumber: 37
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$toaster$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toaster"], {}, void 0, false, {
                                        fileName: "[project]/ai-suite-platform/src/components/Providers.tsx",
                                        lineNumber: 29,
                                        columnNumber: 37
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$src$2f$components$2f$ui$2f$sonner$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Toaster"], {}, void 0, false, {
                                        fileName: "[project]/ai-suite-platform/src/components/Providers.tsx",
                                        lineNumber: 30,
                                        columnNumber: 37
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/ai-suite-platform/src/components/Providers.tsx",
                                lineNumber: 25,
                                columnNumber: 33
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/ai-suite-platform/src/components/Providers.tsx",
                            lineNumber: 24,
                            columnNumber: 29
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/ai-suite-platform/src/components/Providers.tsx",
                        lineNumber: 23,
                        columnNumber: 25
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/ai-suite-platform/src/components/Providers.tsx",
                    lineNumber: 22,
                    columnNumber: 21
                }, this)
            }, void 0, false, {
                fileName: "[project]/ai-suite-platform/src/components/Providers.tsx",
                lineNumber: 21,
                columnNumber: 17
            }, this)
        }, void 0, false, {
            fileName: "[project]/ai-suite-platform/src/components/Providers.tsx",
            lineNumber: 20,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/components/Providers.tsx",
        lineNumber: 19,
        columnNumber: 9
    }, this);
}
_s(Providers, "qFhNRSk+4hqflxYLL9+zYF5AcuQ=");
_c = Providers;
var _c;
__turbopack_context__.k.register(_c, "Providers");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/components/ServiceWorkerRegistration.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ServiceWorkerRegistration",
    ()=>ServiceWorkerRegistration
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function ServiceWorkerRegistration() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ServiceWorkerRegistration.useEffect": ()=>{
            if (("TURBOPACK compile-time value", "object") !== "undefined" && "serviceWorker" in navigator && ("TURBOPACK compile-time value", "development") === "production") //TURBOPACK unreachable
            ;
        }
    }["ServiceWorkerRegistration.useEffect"], []);
    return null;
}
_s(ServiceWorkerRegistration, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = ServiceWorkerRegistration;
var _c;
__turbopack_context__.k.register(_c, "ServiceWorkerRegistration");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/ai-suite-platform/src/components/announcement-banner.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AnnouncementBanner",
    ()=>AnnouncementBanner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/lucide-react/dist/esm/icons/external-link.js [app-client] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/ai-suite-platform/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function AnnouncementBanner() {
    _s();
    const [banner, setBanner] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const bannerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Update the CSS custom property so fixed headers can offset themselves
    const updateBannerHeight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AnnouncementBanner.useCallback[updateBannerHeight]": ()=>{
            requestAnimationFrame({
                "AnnouncementBanner.useCallback[updateBannerHeight]": ()=>{
                    const h = bannerRef.current?.offsetHeight || 0;
                    document.documentElement.style.setProperty("--banner-height", `${h}px`);
                }
            }["AnnouncementBanner.useCallback[updateBannerHeight]"]);
        }
    }["AnnouncementBanner.useCallback[updateBannerHeight]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnouncementBanner.useEffect": ()=>{
            fetchBanner();
        }
    }["AnnouncementBanner.useEffect"], [
        pathname
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnouncementBanner.useEffect": ()=>{
            updateBannerHeight();
            window.addEventListener("resize", updateBannerHeight);
            return ({
                "AnnouncementBanner.useEffect": ()=>window.removeEventListener("resize", updateBannerHeight)
            })["AnnouncementBanner.useEffect"];
        }
    }["AnnouncementBanner.useEffect"], [
        isVisible,
        banner,
        updateBannerHeight
    ]);
    // Reset CSS var when banner is not visible
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnouncementBanner.useEffect": ()=>{
            if (!isVisible || !banner) {
                document.documentElement.style.setProperty("--banner-height", "0px");
            }
        }
    }["AnnouncementBanner.useEffect"], [
        isVisible,
        banner
    ]);
    const fetchBanner = async ()=>{
        try {
            const res = await fetch("/api/banners");
            if (!res.ok) return;
            const data = await res.json();
            if (data) {
                const dismissedBanners = JSON.parse(localStorage.getItem("dismissed_banners") || "[]");
                if (!dismissedBanners.includes(data.id)) {
                    setBanner(data);
                    setIsVisible(true);
                }
            } else {
                setBanner(null);
                setIsVisible(false);
            }
        } catch (error) {
            console.error("Failed to fetch banner:", error);
        }
    };
    const handleDismiss = ()=>{
        if (!banner) return;
        setIsVisible(false);
        document.documentElement.style.setProperty("--banner-height", "0px");
        const dismissedBanners = JSON.parse(localStorage.getItem("dismissed_banners") || "[]");
        if (!dismissedBanners.includes(banner.id)) {
            dismissedBanners.push(banner.id);
            localStorage.setItem("dismissed_banners", JSON.stringify(dismissedBanners));
        }
    };
    if (!banner || !isVisible) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: isVisible && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            ref: bannerRef,
            initial: {
                height: 0,
                opacity: 0
            },
            animate: {
                height: "auto",
                opacity: 1
            },
            exit: {
                height: 0,
                opacity: 0
            },
            transition: {
                duration: 0.4,
                ease: "easeInOut"
            },
            onAnimationComplete: updateBannerHeight,
            className: "relative w-full overflow-hidden z-[100] flex-shrink-0",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full flex flex-col sm:flex-row items-center justify-center px-8 py-2 sm:px-12 sm:py-2.5 shadow-md",
                style: {
                    background: banner.bg_gradient,
                    color: banner.text_color
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-row items-center justify-center min-w-0 gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[11px] sm:text-xs md:text-sm font-medium text-center px-2 leading-snug line-clamp-1 sm:line-clamp-none min-w-0",
                                dangerouslySetInnerHTML: {
                                    __html: banner.message
                                }
                            }, void 0, false, {
                                fileName: "[project]/ai-suite-platform/src/components/announcement-banner.tsx",
                                lineNumber: 104,
                                columnNumber: 29
                            }, this),
                            banner.button_text && banner.button_link && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: banner.button_link,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "px-2 py-0.5 sm:px-2.5 sm:py-1 rounded bg-white/20 hover:bg-white/30 transition-colors text-[10px] sm:text-xs font-semibold border border-white/20 whitespace-nowrap flex items-center gap-1 flex-shrink-0",
                                children: [
                                    banner.button_text,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                        size: 12
                                    }, void 0, false, {
                                        fileName: "[project]/ai-suite-platform/src/components/announcement-banner.tsx",
                                        lineNumber: 117,
                                        columnNumber: 37
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/ai-suite-platform/src/components/announcement-banner.tsx",
                                lineNumber: 110,
                                columnNumber: 33
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/ai-suite-platform/src/components/announcement-banner.tsx",
                        lineNumber: 103,
                        columnNumber: 25
                    }, this),
                    banner.is_dismissible && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleDismiss,
                        className: "absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-black/10 transition-colors flex-shrink-0",
                        "aria-label": "Dismiss announcement",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            size: 15
                        }, void 0, false, {
                            fileName: "[project]/ai-suite-platform/src/components/announcement-banner.tsx",
                            lineNumber: 128,
                            columnNumber: 33
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/ai-suite-platform/src/components/announcement-banner.tsx",
                        lineNumber: 123,
                        columnNumber: 29
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/ai-suite-platform/src/components/announcement-banner.tsx",
                lineNumber: 96,
                columnNumber: 21
            }, this)
        }, void 0, false, {
            fileName: "[project]/ai-suite-platform/src/components/announcement-banner.tsx",
            lineNumber: 87,
            columnNumber: 17
        }, this)
    }, void 0, false, {
        fileName: "[project]/ai-suite-platform/src/components/announcement-banner.tsx",
        lineNumber: 85,
        columnNumber: 9
    }, this);
}
_s(AnnouncementBanner, "qoMy2xHwgD3OWFgJC5EZM+1UmD8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$ai$2d$suite$2d$platform$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = AnnouncementBanner;
var _c;
__turbopack_context__.k.register(_c, "AnnouncementBanner");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=ai-suite-platform_src_1oas1hl._.js.map