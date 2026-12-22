// The rooms and their words: read by the page and by the server (api/picture.js), which makes only these.
export const LORA = 'https://v3.fal.media/files/b/0a87e361/Tc4UZShpbQ9FmneXxjoc4_pytorch_lora_weights.safetensors';

export const PROMPT_DATA = {
  trigger: "mrlake",
  
  sectors: [
    {
      id: "healthcare",
      label: "Healthcare",
      applications: [
        {
          id: "elevator-lobby-standard",
          label: "Elevator Lobby",
          prompts: {
            white: "Hospital elevator lobby with two elevator doors with stainless steel frames, floor to ceiling carved white Corian wall with horizontal wave ridges, grazing light from cove lighting above revealing carve depth, polished stone floor, healthcare interior, architectural photography, mrlake",
            black: "Hospital elevator lobby with two elevator doors with stainless steel frames, floor to ceiling carved solid black Corian wall with horizontal wave ridges, dramatic spotlight revealing texture depth, polished stone floor, healthcare interior, architectural photography, mrlake",
            backlit: "Hospital elevator lobby with two elevator doors with stainless steel frames, floor to ceiling backlit translucent carved white Corian wall with horizontal wave ridges glowing from behind, {color} LED backlighting, polished stone floor, healthcare interior, architectural photography, mrlake"
          }
        },
        {
          id: "elevator-lobby-curved",
          label: "Elevator Lobby - Curved",
          prompts: {
            white: "Hospital elevator lobby with curved thermoformed walls wrapping around two elevator doors with bronze frames, carved white Corian horizontal wave ridges, warm amber wash lighting on right side fading to cool white on left, LED cove light strip following curved ceiling line, polished stone floor, immersive sculptural healthcare interior, architectural photography, mrlake",
            black: "Hospital elevator lobby with curved thermoformed walls wrapping around two elevator doors with bronze frames, carved solid black Corian horizontal wave ridges, dramatic spotlight revealing texture depth, LED cove light strip following curved ceiling line, polished stone floor, immersive sculptural healthcare interior, architectural photography, mrlake",
            backlit: "Hospital elevator lobby with curved thermoformed walls wrapping around two elevator doors with bronze frames, backlit translucent carved white Corian horizontal wave ridges glowing from behind, {color} LED backlighting, LED cove light strip following curved ceiling line, polished stone floor, immersive sculptural healthcare interior, architectural photography, mrlake"
          }
        },
        {
          id: "main-lobby",
          label: "Main Lobby",
          prompts: {
            white: "Grand modern hospital atrium lobby with double height glass curtain walls, sweeping curved reception desk, monumental floor to ceiling carved white Corian wall with horizontal wave ridges, natural daylight flooding in revealing carve depth, polished concrete floors, indoor trees, Cedars-Sinai scale, shot on Sony A7R IV, 24mm wide angle, hyperrealistic healthcare architecture photography, mrlake",
            black: "Grand modern hospital atrium lobby with double height glass curtain walls, sweeping curved reception desk, monumental floor to ceiling carved solid black Corian wall with horizontal wave ridges, dramatic spotlight revealing texture depth, polished concrete floors, indoor trees, Cedars-Sinai scale, shot on Sony A7R IV, 24mm wide angle, hyperrealistic healthcare architecture photography, mrlake",
            backlit: "Grand modern hospital atrium lobby with double height glass curtain walls, sweeping curved reception desk, monumental floor to ceiling backlit translucent carved white Corian wall with horizontal wave ridges glowing from behind, {color} LED backlighting, polished concrete floors, indoor trees, natural daylight flooding in, Cedars-Sinai scale, shot on Sony A7R IV, 24mm wide angle, hyperrealistic healthcare architecture photography, mrlake"
          }
        },
        {
          id: "patient-room",
          label: "Patient Room",
          prompts: {
            white: "Upscale hospital patient suite with comfortable bed and plush bedding, headboard wall with carved white Corian horizontal wave ridges, natural daylight from large window with garden view revealing carve depth, boutique hotel aesthetic, wood grain accents, armchair for visitors, healing hospitality design, mrlake",
            black: "Upscale hospital patient suite with comfortable bed and plush bedding, headboard wall with carved solid black Corian horizontal wave ridges, dramatic spotlight revealing texture depth, boutique hotel aesthetic, wood grain accents, armchair for visitors, large window with garden view, healing hospitality design, mrlake",
            backlit: "Upscale hospital patient suite with comfortable bed and plush bedding, backlit headboard wall with carved white Corian horizontal wave ridges glowing from behind, {color} LED backlighting, boutique hotel aesthetic, wood grain accents, armchair for visitors, large window with garden view, natural daylight, healing hospitality design, mrlake"
          }
        },
        {
          id: "meditation-room",
          label: "Meditation Room",
          prompts: {
            white: "Intimate hospital prayer room, floor to ceiling carved white Corian wall with horizontal wave ridges as focal feature, soft natural light revealing carve depth, a long modern wooden bench with cushions, a wide sofa, side table with candles, peaceful spiritual atmosphere, healthcare wellness design, mrlake",
            black: "Intimate hospital prayer room, floor to ceiling carved solid black Corian wall with horizontal wave ridges, dramatic spotlight revealing texture depth, a long modern wooden bench with cushions, a wide sofa, side table with candles, peaceful spiritual atmosphere, healthcare wellness design, mrlake",
            backlit: "Intimate hospital prayer room, floor to ceiling backlit translucent carved white Corian wall with horizontal wave ridges glowing from behind, {color} LED backlighting, a long modern wooden bench with cushions, a wide sofa, side table with candles, peaceful spiritual atmosphere, healthcare wellness design, mrlake"
          }
        }
      ]
    },
    {
      id: "corporate",
      label: "Corporate",
      applications: [
        {
          id: "elevator-lobby",
          label: "Elevator Lobby",
          prompts: {
            white: "Corporate elevator lobby with two stainless steel elevator doors, floor to ceiling carved white Corian wall with horizontal wave ridges, grazing light from above revealing carve depth, continuous design across entire wall, central elevator call panel, commercial office interior photography, mrlake",
            black: "Corporate elevator lobby with two stainless steel elevator doors, floor to ceiling carved solid black Corian wall with horizontal wave ridges, dramatic spotlight revealing texture depth, continuous design across entire wall, central elevator call panel, commercial office interior photography, mrlake",
            backlit: "Corporate elevator lobby with two stainless steel elevator doors, floor to ceiling backlit translucent carved white Corian wall with horizontal wave ridges glowing from behind, {color} LED backlighting, continuous design across entire wall, central elevator call panel, commercial office interior photography, mrlake"
          }
        },
        {
          id: "main-lobby",
          label: "Main Lobby",
          prompts: {
            white: "Five-star corporate headquarters lobby with curved reception desk, floor to ceiling carved white Corian wall with horizontal wave ridges, natural daylight revealing carve depth, polished travertine floors, designer furniture, double height ceiling, Architectural Digest style, shot on Sony A7R IV, hyperrealistic, commercial architecture photography, mrlake",
            black: "Five-star corporate headquarters lobby with curved reception desk, floor to ceiling carved solid black Corian wall with horizontal wave ridges, dramatic spotlight revealing texture depth, polished travertine floors, designer furniture, double height ceiling, Architectural Digest style, shot on Sony A7R IV, hyperrealistic, commercial architecture photography, mrlake",
            backlit: "Five-star corporate headquarters lobby with curved reception desk, floor to ceiling backlit translucent carved white Corian wall with horizontal wave ridges glowing from behind, {color} LED backlighting, polished travertine floors, designer furniture, double height ceiling, Architectural Digest style, shot on Sony A7R IV, hyperrealistic, commercial architecture photography, mrlake"
          }
        }
      ]
    },
    {
      id: "residential",
      label: "Residential",
      applications: [
        {
          id: "bathroom",
          label: "Spa Bathroom",
          prompts: {
            white: "Modern spa bathroom with freestanding soaking tub, featuring carved white Corian wall panel with horizontal wave ridges as feature wall, natural daylight, luxury residential interior photography, mrlake",
            black: "Modern spa bathroom with freestanding soaking tub, featuring carved solid black Corian wall panel with horizontal wave ridges as feature wall, dramatic spotlight revealing texture depth, luxury residential interior photography, mrlake",
            backlit: "Modern spa bathroom with freestanding soaking tub, featuring carved white Corian wall panel with horizontal wave ridges as backlit feature wall, {color} LED backlighting, luxury residential interior photography, mrlake"
          }
        },
        {
          id: "exterior-pool",
          label: "Exterior Pool",
          prompts: {
            white: "Luxury residential backyard at night, carved white Corian wall panel with horizontal wave ridges as exterior feature wall, dramatic landscape lighting revealing texture depth, infinity pool, modern outdoor furniture, landscaped garden, shot on iPhone 16, casual photography, mrlake",
            black: "Luxury residential backyard at night, carved solid black Corian wall panel with horizontal wave ridges as exterior feature wall, dramatic spotlight revealing texture depth, infinity pool, modern outdoor furniture, landscaped garden, shot on iPhone 16, casual photography, mrlake",
            backlit: "Luxury residential backyard at night, translucent carved white Corian wall panel with horizontal wave ridges glowing from behind with {color} LED backlighting, luminous exterior feature wall, infinity pool, modern outdoor furniture, landscaped garden, shot on iPhone 16, casual photography, mrlake"
          }
        }
      ]
    }
  ],
  
  materials: [
    { id: "white", label: "White", description: "Natural/grazing light" },
    { id: "black", label: "Black", description: "Dramatic spotlight" },
    { id: "backlit", label: "Backlit", description: "Translucent glow" }
  ],
  
  colors: [
    { id: "golden", label: "Golden", prompt: "golden warm" },
    { id: "pink", label: "Pink", prompt: "pink" },
    { id: "blue", label: "Blue", prompt: "cool blue" }
  ]
};

export function promptFor({ sector, application, material, color } = {}) {
  const find = (list, id) => (list || []).find((x) => x.id === id);
  const room = find((find(PROMPT_DATA.sectors, sector) || {}).applications, application);
  if (!room || !find(PROMPT_DATA.materials, material)) return null;
  const glow = find(PROMPT_DATA.colors, color) || PROMPT_DATA.colors[0];
  return { prompt: room.prompts[material].replace('{color}', glow.prompt), scale: 1 };
}
