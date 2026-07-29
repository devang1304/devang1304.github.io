/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./*.tsx", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // border-3 was a silent no-op under the old CDN setup (3 is not in the
      // default scale); enabling it here is a deliberate fix, not parity.
      borderWidth: { 3: "3px" },
      // font-mono is intentionally NOT remapped: the shipped site always
      // rendered the system mono stack (the CDN sheet out-ordered the old
      // inline Space Mono override), so remapping would reflow every chip.
      fontFamily: { hand: ['"Patrick Hand"', "cursive"] },
    },
  },
  plugins: [],
};
