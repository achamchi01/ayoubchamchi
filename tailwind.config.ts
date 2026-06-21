import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './app/**/*.{js,ts,jsx,tsx}',
        './components/**/*.{js,ts,jsx,tsx}',
    ],
    darkMode: 'class',
    theme: {
        extend: {
            boxShadow: {
                glow: '0 30px 80px rgba(15, 23, 42, 0.18)',
            },
            colors: {
                brand: {
                    50: '#f7f2ff',
                    100: '#ece3ff',
                    200: '#d9c4ff',
                    300: '#c59cff',
                    400: '#a569ff',
                    500: '#8c3bff',
                    600: '#7422d5',
                    700: '#5d1aab',
                    800: '#4e158b',
                    900: '#401470',
                },
            },
            backgroundImage: {
                radial: 'radial-gradient(circle at top, rgba(140,59,255,0.16), transparent 40%), radial-gradient(circle at 100% 25%, rgba(56,189,248,0.12), transparent 25%)',
            },
        },
    },
    plugins: [],
};

export default config;
