/* F19 Design system. Shape and limits: README.md; F5.js is the model. Here the how rows are the parts of the system, not
   screen parts. Source: claude/Florin DESIGN.md (v1.1), css/app.css (--ap-*), css/refresh.css, handoff/figma. */
module.exports = {
  id: "F19", name: "Design system",
  priority: "P0", plan: "n/a", status: "Decided", depends: "None",
  why: [
    ["One source for both themes and every screen, so a change to a colour or a step repaints the whole app.", "DESIGN.md v1.1, Oct 8."],
    ["Colour carries meaning in Florin: Plum is the person's usual, Gold a shift, Teal context. A stray colour would say something about a person's data."],
    ["Figma holds the same tokens as variables and text styles, bound to every screen, so design and code use the same names.", "Figma handoff, Nov 10 to 20."]
  ],
  what: "Six brand colours and the tokens derived from them, one spacing scale and one radius scale, three typefaces in 62 text styles, the app's components, its charts and the Ask button. Every screen takes its colours from App colour, in Light and Dark, and its sizes from the scales. DESIGN.md is the written source, and Figma holds the same as variables.",
  how: [
    ["Brand colours", "Six literals, and the only ones: Forest #00352B, Cream #F9F7F2, Ray #EEFFA3, Plum #4F2641, Teal #396E7C, Gold #D1BD7E. Every other colour is derived from them in code (oklch or color-mix), never typed as a hex. In Figma: Brand."],
    ["App colour", "Roles with a Light and a Dark value: ground, card, card 2, ink 1 to 3, line, grid, hero, and the data roles. Plum is the person's usual (Ray on dark), Gold is a shift, Teal is context. No red, no green, no Ray Deep in the app. In code, --ap-* in app.css; in Figma, App colour."],
    ["Spacing and radius", "One 4px scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 120. Radius: 2, 4, 8, 12, 16, 24, 32 and full. Screens sit 20px from the sides; cards have 16px padding, 24px corners and 16px between them. In Figma: Space and Radius."],
    ["Type", "DM Sans for the interface and big numbers (Light at display sizes), Lora for the story (Ask Florin's replies, ledes), Space Mono for anything measured or labelled. Sentence case. 62 text styles in Figma, Easy's included; the shared ones take Easy sizes from Scale."],
    ["Controls", "Fixed heights, padding only at the sides: app buttons 44, compact buttons and the segmented control 36, filters and toggles 32, tags 24, chips 20. Easy: 56 or more. Every tap target is at least 44 by 44. In Figma: Scale, with Standard and Easy modes."],
    ["Charts", "The reading is Forest (Ray on dark), the usual a Plum band (Ray on dark), a shift Gold, context Teal, axes Ink 3. No dashed lines. A day with nothing logged is drawn as nothing: the date alone, in Ink 3. Every colour has a word beside it."],
    ["Ask button", "B Compact, the one component: a Ray pill 32px tall in the card's corner, the Ask token at 24px and \"Ask\" at 13px, on a 48px target. Its name says the card (\"Ask about this: Timing\"); on Free the token carries a lock. In Easy, 48px tall with 18px words."],
    ["Accessibility", "Text at 4.5:1 or more. Light Ink 3 is darkened in refresh.css (4.89:1 on the card; the studio's token is 4.07:1). A Teal focus ring. Colour is never the only cue. Motion stops under the phone's reduced motion setting."]
  ],
  howNote: "Values are DESIGN.md v1.1's and app.css's. Figma's variables carry the CSS names as code syntax.",
  states: [
    ["Light", "Cream ground, near-white cards, Forest ink. The usual is Plum."],
    ["Dark", "A deep Forest ground, cards raised by lighter Forest, Cream ink. The usual is Ray. Every App colour role has a Dark value, and nothing else changes."],
    ["Easy's larger text", "Type about a third larger, controls 56px or more, Ink 3 drawn as Ink 2. In Figma, Scale's Easy mode grows every shared control."],
    ["Easy view, Larger", "Each screen's content a step bigger again; the tab bar and Save keep their size (F17)."]
  ],
  rules: [
    "No hex in code or Figma but the six brand colours. Every other colour is a token.",
    "No spacing or corner off the scales: a 10, 14 or 18px value is a bug.",
    "Gold means a shift and only a shift. Plum (Ray on dark) means the person's usual."
  ],
  done: [
    "Every colour in the app resolves to an App colour token in Light and in Dark; a search for hex values finds only the six brand colours.",
    "The spacing audit reports no value off the scales on any screen.",
    "No red, green or Ray Deep appears on any screen, in either theme.",
    "All text uses one of the 62 text styles, in DM Sans, Lora or Space Mono.",
    "Every tap target is at least 44 by 44, and 56 in Easy.",
    "Text meets 4.5:1 on its ground in both themes, Ink 3 included.",
    "No chart draws a dashed line, and no day with nothing logged is drawn as a zero.",
    "Every Ask about this is B Compact, names its card to a screen reader, and shows a lock on Free.",
    "A Figma frame switched to Dark, or to Easy on Scale, redraws with no detached values.",
    "Switching theme changes colours only; the layout stays the same."
  ],
  notIn: [
    "The other five Ask button styles (A Pill, C Link, D Token, E Question, F Bar). They stay in the prototype to compare.",
    "The website and print parts of DESIGN.md: the editorial grid, the logo lockups and photography."
  ],
  open: [
    ["Fold the darker light Ink 3 back into the brand studio, the source of truth?", "Will, with the studio."],
    ["The week card draws a day as a ring; the calendar, History and Easy draw a filled circle. One mark for every screen?", "Will.", "first"]
  ],
  refs: {
    proto: "Every screen; Demo, Theme for Light and Dark; View, Ask button for the other styles.",
    figma: ["Design system", "", "the variables (App colour Light and Dark, Brand, Space, Radius, Scale) and 62 text styles"],
    code: "claude/Florin DESIGN.md, css/app.css (--ap-*), css/refresh.css (the Ink 3 override), handoff/figma/vars.json and textstyles.json."
  },
  brief: {
    line: "Six brand colours, one spacing and radius scale, three typefaces and the app's components, in code and as Figma variables.",
    decided: "DESIGN.md v1.1 (Oct 8) sets the palette, type and scales. The Ask button is B Compact, Will's pick (Nov 8)."
  }
};
