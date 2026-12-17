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
                glow: '0 30px 80px rgba(0, 0, 0, 0.45)',
            },
            colors: {
                brand: {
                    50: '#eefbf8',
                    100: '#d4f5ee',
                    200: '#acebde',
                    300: '#75dcc9',
                    400: '#3bc5ac',
                    500: '#26ab94',
                    600: '#1c8a78',
                    700: '#1a6f62',
                    800: '#19584f',
                    900: '#174942',
                },
            },
            backgroundImage: {
                radial: 'radial-gradient(circle at top, rgba(59,197,172,0.16), transparent 42%), radial-gradient(circle at 100% 25%, rgba(117,220,201,0.08), transparent 28%)',
            },
        },
    },
    plugins: [],
};

export default config;
