# MakeReal V2 - Lake Pattern Generator

AI visualization tool for MR Walls Lake pattern in architectural spaces.

## Setup

1. **The key** to the picture service (fal.ai) is a setting of the Vercel project named `FAL_API_KEY`.
   Never write it in the code: this repository and the page are public. Only `api/picture.js`, on the server, reads it.

2. **Deploy to Vercel**
   - Push this repo to GitHub
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your repo
   - Framework: Vite
   - Deploy

## Local Development

```bash
npm install
npm run dev
```

## Features

- 3 Sectors: Healthcare, Corporate, Residential
- 9 Applications total
- 3 Material options: White, Black, Backlit
- 3 Backlight colors: Golden (default), Pink, Blue
- 27 unique prompts + color variations

## Lake Pattern LoRA

Uses custom-trained LoRA for consistent Lake pattern (horizontal wave ridges) generation.

LoRA path: `https://v3.fal.media/files/zebra/dZ-4pMSLlF1VIb6J0FAOO_pytorch_lora_weights.safetensors`

## Credits

MR Walls • Lake Pattern LoRA • Powered by Flux
