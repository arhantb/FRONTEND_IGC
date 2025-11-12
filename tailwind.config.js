/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{ts,tsx,js,jsx,mdx}'],
	theme: {
		extend: {
			colors: {
				govBlue: '#1a4f8a',
				saffron: '#FF9933',
				tricolorGreen: '#138808',
				govMuted: '#6b7280'
			},
			fontFamily: {
				sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif']
			},
			borderRadius: {
				lg2: '1rem'
			}
		}
	},
	plugins: []
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        saffron: '#FF9933',
        white: '#FFFFFF',
        green: '#138808',
        'indian-blue': '#000080',
        govBlue: '#1a4f8a',
        tricolorGreen: '#138808',
        govMuted: '#6b7280',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'Mukta', 'Noto Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg2: '1rem',
      },
    },
  },
  plugins: [],
}

