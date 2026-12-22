// index.html 안의 tailwind.config 와 같은 색 설정 (CDN 대신 빌드해서 쓰기 위함)
module.exports = {
  content: ['../index.html'],
  theme: { extend: { colors: { finvizDark: '#0f1217', finvizCard: '#171a20', finvizBorder: '#1c222b', accentCyan: '#06b6d4', bullGreen: '#10b981', bearRed: '#ef4444', foolGold: '#f59e0b', slate: { 700: '#343a45', 800: '#232831', 900: '#1b1f27', 950: '#0f1217' }, cyan: { 50: '#eff4ff', 100: '#dbe6fe', 200: '#bfd3fe', 300: '#9dbcfc', 400: '#7da2f8', 500: '#5b84f1', 600: '#3b66e0', 700: '#2f53bf', 800: '#284699', 900: '#1e3470', 950: '#16233f' } } } }
};
