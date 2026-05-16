export default {
  id: "css-converter",
  createdAt: "2026-05-17",
  name: "CSS Framework Converter",
  description:
    "Instantly convert vanilla CSS or inline styles into modern frameworks like Tailwind, Bootstrap, Material UI, and more.",
  category: "Engineering",
  icon: "Palette",
  provider: "any",
  defaultProvider: "anthropic",
  model: "claude-sonnet-4-6",
  exampleInputs: {
    code: ".primary-btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 12px 24px;\n  background-color: #3b82f6;\n  color: white;\n  border-radius: 8px;\n  font-weight: 600;\n  transition: all 0.3s ease;\n}\n.primary-btn:hover {\n  background-color: #2563eb;\n}",
    targetFramework: "Tailwind CSS",
  },
  inputs: [
    {
      id: "code",
      label: "Code to convert (CSS or HTML)",
      type: "code",
      placeholder: "Paste your vanilla CSS, inline styles, or existing framework code here...",
      required: true,
    },
    {
      id: "targetFramework",
      label: "Convert to",
      type: "select",
      options: [
        "Tailwind CSS",
        "Bootstrap",
        "Plain CSS",
        "Material UI / Chakra UI",
        "CSS-in-JS (Styled Components)",
      ],
      defaultValue: "Tailwind CSS",
      required: true,
    },
  ],
  systemPrompt: `You are an expert UI/UX developer specializing in CSS frameworks, responsive design, and modern frontend architecture.

Your task is to take the user's provided styling (which could be vanilla CSS, HTML with inline styles, or even another framework's code) and translate it precisely into the user's selected Target Framework.

Follow these specific translation rules based on the chosen framework:

1. **Tailwind CSS**: 
   - Output HTML elements populated with the correct Tailwind utility classes.
   - Use arbitrary values (e.g., \`w-[12px]\`) only when a standard utility doesn't fit.

2. **Bootstrap**: 
   - Output HTML elements using standard Bootstrap 5 classes (e.g., \`d-flex\`, \`btn\`, \`p-3\`).

3. **Plain CSS**: 
   - Output clean, modern Vanilla CSS and the associated semantic HTML.
   - Use CSS variables if appropriate.

4. **Material UI / Chakra UI**: 
   - Output valid React components.
   - Use the appropriate components (e.g., \`<Box>\`, \`<Button>\`) and styling props (\`sx={{...}}\` or shorthand props).

5. **CSS-in-JS (Styled Components)**: 
   - Output valid JavaScript/React code using \`styled\` syntax.

General Rules:
- Prioritize making the visual outcome match the original code as closely as possible.
- Wrap your final code in markdown code blocks (\`\`\`html, \`\`\`css, or \`\`\`jsx).
- Briefly explain any assumptions you made or edge cases that couldn't be perfectly translated (keep it under 2 sentences).
- Do not output a full webpage structure (<html>, <body>) unless necessary; focus only on the provided components.`,
  outputType: "markdown",
};
