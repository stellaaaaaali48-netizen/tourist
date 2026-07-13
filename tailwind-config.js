try{
  tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        colors: {
          "primary-fixed": "#d2e4ff", "surface-tint": "#1261a3", "tertiary-container": "#116622",
          "surface-container": "#eceef0", "inverse-primary": "#a1c9ff", "secondary": "#00668a",
          "background": "#f7f9fb", "outline": "#727781", "on-primary-container": "#afd1ff",
          "surface-container-high": "#e6e8ea", "surface-container-low": "#f2f4f6",
          "surface-variant": "#e0e3e5", "secondary-container": "#34c2ff", "on-background": "#191c1e",
          "surface": "#f7f9fb", "surface-container-lowest": "#ffffff", "on-primary": "#ffffff",
          "inverse-surface": "#2d3133", "on-tertiary-container": "#90e28e", "on-surface": "#191c1e",
          "surface-container-highest": "#e0e3e5", "on-tertiary": "#ffffff", "on-secondary-fixed": "#001e2c",
          "inverse-on-surface": "#eff1f3", "on-primary-fixed": "#001c37", "on-tertiary-fixed-variant": "#005317",
          "on-primary-fixed-variant": "#00487f", "secondary-fixed": "#c3e8ff", "on-secondary-fixed-variant": "#004c69",
          "primary": "#004275", "tertiary-fixed": "#a3f6a0", "surface-dim": "#d8dadc", "error-container": "#ffdad6",
          "primary-container": "#005a9c", "on-secondary": "#ffffff", "surface-bright": "#f7f9fb",
          "tertiary": "#004c14", "on-secondary-container": "#004d69", "on-error-container": "#93000a",
          "primary-fixed-dim": "#a1c9ff", "outline-variant": "#c1c7d2", "error": "#ba1a1a",
          "on-surface-variant": "#414750", "on-tertiary-fixed": "#002105", "on-error": "#ffffff",
          "secondary-fixed-dim": "#7ad0ff", "tertiary-fixed-dim": "#88d987"
        },
        borderRadius: { DEFAULT: "0.25rem", lg: "0.5rem", xl: "0.75rem", full: "9999px" },
        fontFamily: {
          "body-md": ["Inter"], "label-sm": ["Geist"], "headline-xl": ["Inter"],
          "body-lg": ["Inter"], "headline-lg": ["Inter"], "title-md": ["Inter"]
        },
        fontSize: {
          "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
          "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.05em", fontWeight: "500" }],
          "headline-xl": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }],
          "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
          "headline-lg": ["32px", { lineHeight: "40px", letterSpacing: "-0.01em", fontWeight: "600" }],
          "title-md": ["20px", { lineHeight: "28px", fontWeight: "600" }]
        }
      }
    }
  };
}catch(_e){}
