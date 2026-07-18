export const animations = {
  keyframes: {
    "accordion-down": {
      from: { height: "0" },
      to: { height: "var(--radix-accordion-content-height)" },
    },
    "accordion-up": {
      from: { height: "var(--radix-accordion-content-height)" },
      to: { height: "0" },
    },
    "fade-in": {
      from: { opacity: "0" },
      to: { opacity: "1" },
    },
    "fade-out": {
      from: { opacity: "1" },
      to: { opacity: "0" },
    },
    "slide-in-from-right": {
      from: { transform: "translateX(100%)" },
      to: { transform: "translateX(0)" },
    },
    "slide-in-from-bottom": {
      from: { transform: "translateY(100%)" },
      to: { transform: "translateY(0)" },
    },
  },
  animation: {
    "accordion-down": "accordion-down 0.2s ease-out",
    "accordion-up": "accordion-up 0.2s ease-out",
    "fade-in": "fade-in 0.2s ease-out",
    "fade-out": "fade-out 0.2s ease-out",
    "slide-in-right": "slide-in-from-right 0.2s ease-out",
    "slide-in-bottom": "slide-in-from-bottom 0.2s ease-out",
  },
};
