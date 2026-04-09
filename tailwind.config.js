/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                emerald: {
                    900: '#064e3b', // Deep Emerald (Primary)
                    800: '#065f46',
                },
                gold: {
                    400: '#fbbf24',
                    500: '#d4af37', // Metallic Gold (Accent)
                    600: '#b45309',
                },
                slate: {
                    50: '#f8fafc',
                    900: '#0f172a', // Dark Text
                },
                bitcoin: '#F7931A',
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Inter"', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            }
        },
    },
    plugins: [],
}
