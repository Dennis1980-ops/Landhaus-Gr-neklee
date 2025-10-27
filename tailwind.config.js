module.exports = {
  content: ['./pages/**/*.{js,jsx}','./components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        grueneklee: {
          50: '#f8f9f6',
          100: '#eef3ec',
          500: '#2f5b3d',
          700: '#23482f'
        },
        gold: '#c9a166'
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif']
      }
    }
  },
  plugins: []
};
