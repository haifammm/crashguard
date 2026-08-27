/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#3A105B',      // Primary Purple (Sidebar, Logo, Primary Buttons, Active nav, headings)
          dark: '#3A105B',        // Primary Brand Purple
          text: '#3E3749',        // Dark Gray-Purple (Main text, labels, table text)
          gray: '#3E3749',        // Dark Gray-Purple
          blue: '#739DB5',        // Blue-Gray (Secondary accent, RFID/Barcode, system status, map)
          muted: '#739DB5',       // Blue-Gray accent
          white: '#FFFFFF',       // Pure White
          bg: '#F8FAFC',          // Clean crisp subtle background
          card: '#FFFFFF',        // Pure White card
          surface: '#FFFFFF',     // Pure White surface
          border: '#E2E8F0',      // Clean subtle neutral border
          borderPurple: '#D8CEE2',// Subtle purple-tinted border
          subtlePurple: '#F4EEF8',// Subtle purple highlight
          subtleBlue: '#EEF4F8',  // Subtle blue-gray tint
          
          // Muted status tones aligned with 4-color visual identity
          ready: '#2D8A68',       // Subtle calm green
          readyBg: '#EFF8F4',
          attention: '#C47D16',   // Subtle calm amber
          attentionBg: '#FDF7EC',
          critical: '#BA3B46',    // Subtle calm red
          criticalBg: '#FDF2F3',
          inUse: '#3A105B',       // Purple
          inUseBg: '#F4EEF8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(62, 55, 73, 0.06), 0 1px 2px -1px rgba(62, 55, 73, 0.06)',
        'card-hover': '0 10px 25px -5px rgba(58, 16, 91, 0.10), 0 8px 10px -6px rgba(58, 16, 91, 0.06)',
        'purple-sm': '0 2px 8px -1px rgba(58, 16, 91, 0.08)',
        'purple-md': '0 8px 24px -4px rgba(58, 16, 91, 0.12)',
        'purple-lg': '0 16px 36px -6px rgba(58, 16, 91, 0.18)',
        'drawer-open': '0 20px 30px -10px rgba(58, 16, 91, 0.22), 0 0 0 1px rgba(58, 16, 91, 0.15)',
      }
    },
  },
  plugins: [],
}

