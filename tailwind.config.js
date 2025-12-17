/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Background Gradient Colors
                wine: {
                    DEFAULT: '#1A0510', // Deep Wine
                    rich: '#380E20',    // Rich Rose
                    plum: '#250A18',    // Muted Plum
                },
                glass: {
                    DEFAULT: 'rgba(255, 255, 255, 0.05)',
                    border: 'rgba(255, 255, 255, 0.15)',
                    stroke: 'rgba(255, 255, 255, 0.1)',
                },
                accent: {
                    gold: '#FFD700',
                    rose: '#FBCFE8', // Rose 200
                    glow: '#FFD700', // Gold Glow
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Poppins', 'sans-serif'],
            },
            animation: {
                'float': 'float 7s ease-in-out infinite',
                'float-delayed': 'float 7s ease-in-out 3.5s infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-15px)' },
                }
            }
        },
    },
    plugins: [],
}
