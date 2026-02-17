import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                coral: {
                    DEFAULT: '#FF5A5F',
                    50: '#FFF0F0',
                    100: '#FFE0E1',
                    200: '#FFC1C3',
                    300: '#FFA2A5',
                    400: '#FF7E82',
                    500: '#FF5A5F',
                    600: '#FF2730',
                    700: '#F30009',
                    800: '#C00007',
                    900: '#8D0005',
                },
                cream: {
                    DEFAULT: '#FDFCF8',
                    50: '#FFFFFF',
                    100: '#FDFCF8',
                    200: '#F5F2E8',
                    300: '#EDE8D8',
                    400: '#E5DEC8',
                    500: '#DDD4B8',
                },
                charcoal: {
                    DEFAULT: '#1A1917',
                    50: '#F5F5F4',
                    100: '#E5E5E3',
                    200: '#CCCBC8',
                    300: '#B2B1AD',
                    400: '#999792',
                    500: '#807D77',
                    600: '#66635C',
                    700: '#4D4A41',
                    800: '#333026',
                    900: '#1A1917',
                },
                warm: {
                    DEFAULT: '#8B8985',
                    50: '#F5F4F3',
                    100: '#E8E7E5',
                    200: '#D1CFCC',
                    300: '#BAB8B2',
                    400: '#A3A09B',
                    500: '#8B8985',
                    600: '#706E6A',
                    700: '#565350',
                    800: '#3B3936',
                    900: '#211F1C',
                },
                success: {
                    DEFAULT: '#34C759',
                    light: '#E8F9ED',
                },
                warning: {
                    DEFAULT: '#FF9500',
                    light: '#FFF4E5',
                },
                error: {
                    DEFAULT: '#FF3B30',
                    light: '#FFEBE9',
                },
            },
            borderRadius: {
                card: '16px',
                modal: '24px',
                pill: '9999px',
            },
            boxShadow: {
                card: '0 2px 12px rgba(0, 0, 0, 0.06)',
                'card-hover': '0 8px 24px rgba(0, 0, 0, 0.1)',
                modal: '0 25px 50px rgba(0, 0, 0, 0.25)',
                'soft': '0 1px 3px rgba(0, 0, 0, 0.04)',
                'inner-soft': 'inset 0 1px 2px rgba(0, 0, 0, 0.04)',
            },
            fontFamily: {
                sans: [
                    'Inter',
                    '-apple-system',
                    'BlinkMacSystemFont',
                    'Segoe UI',
                    'Roboto',
                    'sans-serif',
                ],
                inter: ['var(--font-inter)', 'sans-serif'],
            },
            fontSize: {
                '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
            },
            animation: {
                'fade-in': 'fadeIn 0.3s ease-out',
                'slide-up': 'slideUp 0.4s ease-out',
                'slide-down': 'slideDown 0.3s ease-out',
                'scale-in': 'scaleIn 0.2s ease-out',
                'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideDown: {
                    '0%': { opacity: '0', transform: 'translateY(-10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                pulseSoft: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.7' },
                },
            },
            spacing: {
                'safe-top': 'env(safe-area-inset-top)',
                'safe-bottom': 'env(safe-area-inset-bottom)',
                'safe-left': 'env(safe-area-inset-left)',
                'safe-right': 'env(safe-area-inset-right)',
            },
        },
    },
    plugins: [],
};

export default config;
