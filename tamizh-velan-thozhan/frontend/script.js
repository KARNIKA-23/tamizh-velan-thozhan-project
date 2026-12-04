/*
 * Tamizh Velan Thozhan
 * Plain JavaScript (no frameworks, no build step, no backend).
 * Everything runs in the browser.
 */

const ICONS = {"Mic":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\"></path><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"></path><line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\"></line></svg>","MicOff":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"2\" x2=\"22\" y1=\"2\" y2=\"22\"></line><path d=\"M18.89 13.23A7.12 7.12 0 0 0 19 12v-2\"></path><path d=\"M5 10v2a7 7 0 0 0 12 5\"></path><path d=\"M15 9.34V5a3 3 0 0 0-5.68-1.33\"></path><path d=\"M9 9v3a3 3 0 0 0 5.12 2.12\"></path><line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\"></line></svg>","Users":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path></svg>","Leaf":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\"></path><path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\"></path></svg>","Sprout":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 20h10\"></path><path d=\"M10 20c5.5-2.5.8-6.4 3-10\"></path><path d=\"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z\"></path><path d=\"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z\"></path></svg>","CloudRain":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"></path><path d=\"M16 14v6\"></path><path d=\"M8 14v6\"></path><path d=\"M12 16v6\"></path></svg>","Bug":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"m8 2 1.88 1.88\"></path><path d=\"M14.12 3.88 16 2\"></path><path d=\"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1\"></path><path d=\"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6\"></path><path d=\"M12 20v-9\"></path><path d=\"M6.53 9C4.6 8.8 3 7.1 3 5\"></path><path d=\"M6 13H2\"></path><path d=\"M3 21c0-2.1 1.7-3.9 3.8-4\"></path><path d=\"M20.97 5c0 2.1-1.6 3.8-3.5 4\"></path><path d=\"M22 13h-4\"></path><path d=\"M17.2 17c2.1.1 3.8 1.9 3.8 4\"></path></svg>","DollarSign":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"22\"></line><path d=\"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6\"></path></svg>","BookOpen":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 7v14\"></path><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"></path></svg>","Phone":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"></path></svg>","Brain":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z\"></path><path d=\"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z\"></path><path d=\"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4\"></path><path d=\"M17.599 6.5a3 3 0 0 0 .399-1.375\"></path><path d=\"M6.003 5.125A3 3 0 0 0 6.401 6.5\"></path><path d=\"M3.477 10.896a4 4 0 0 1 .585-.396\"></path><path d=\"M19.938 10.5a4 4 0 0 1 .585.396\"></path><path d=\"M6 18a4 4 0 0 1-1.967-.516\"></path><path d=\"M19.967 17.484A4 4 0 0 1 18 18\"></path></svg>","Cloud":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"></path></svg>","TrendingUp":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\"></polyline><polyline points=\"16 7 22 7 22 13\"></polyline></svg>","Smartphone":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"></rect><path d=\"M12 18h.01\"></path></svg>","Wheat":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M2 22 16 8\"></path><path d=\"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\"></path><path d=\"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\"></path><path d=\"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\"></path><path d=\"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z\"></path><path d=\"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\"></path><path d=\"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\"></path><path d=\"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\"></path></svg>","Droplets":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z\"></path><path d=\"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\"></path></svg>","Sun":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2v2\"></path><path d=\"M12 20v2\"></path><path d=\"m4.93 4.93 1.41 1.41\"></path><path d=\"m17.66 17.66 1.41 1.41\"></path><path d=\"M2 12h2\"></path><path d=\"M20 12h2\"></path><path d=\"m6.34 17.66-1.41 1.41\"></path><path d=\"m19.07 4.93-1.41 1.41\"></path></svg>","Shield":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path></svg>","TreePine":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z\"></path><path d=\"M12 22v-3\"></path></svg>","Thermometer":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z\"></path></svg>","Eye":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle></svg>","Wind":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12.8 19.6A2 2 0 1 0 14 16H2\"></path><path d=\"M17.5 8a2.5 2.5 0 1 1 2 4H2\"></path><path d=\"M9.8 4.4A2 2 0 1 1 11 8H2\"></path></svg>","Calendar":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M8 2v4\"></path><path d=\"M16 2v4\"></path><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"></rect><path d=\"M3 10h18\"></path></svg>","MapPin":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>","RefreshCw":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"></path><path d=\"M21 3v5h-5\"></path><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"></path><path d=\"M8 16H3v5\"></path></svg>","TrendingDown":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><polyline points=\"22 17 13.5 8.5 8.5 13.5 2 7\"></polyline><polyline points=\"16 17 22 17 22 11\"></polyline></svg>","Minus":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5 12h14\"></path></svg>","Volume2":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"></path><path d=\"M16 9a5 5 0 0 1 0 6\"></path><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\"></path></svg>","ChevronDown":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"m6 9 6 6 6-6\"></path></svg>","Check":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M20 6 9 17l-5-5\"></path></svg>","MessageCircle":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"></path></svg>","Send":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"></path><path d=\"m21.854 2.147-10.94 10.939\"></path></svg>","X":"<svg stroke=\"currentColor\" fill=\"none\" stroke-width=\"2\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg>"};
const C = {
  "voiceCard": "rounded-lg border text-card-foreground shadow-xs p-6 bg-gradient-to-br from-agricultural-light-green to-background border-agricultural-green/20",
  "voiceBtnIdle": "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 text-primary-foreground px-8 w-20 h-20 rounded-full bg-agricultural-green hover:bg-agricultural-green/90",
  "voiceBtnListening": "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 text-destructive-foreground px-8 w-20 h-20 rounded-full bg-agricultural-green hover:bg-agricultural-green/90 animate-voice-pulse",
  "cropCard": "rounded-lg border text-card-foreground shadow-xs p-6 bg-gradient-to-br from-agricultural-light-green/20 to-background border-agricultural-green/20",
  "selectTrigger": "flex h-10 w-full items-center justify-between rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 bg-background border-border",
  "selectContent": "absolute z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md",
  "selectItem": "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-hidden hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
  "cropBtn": "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 text-primary-foreground h-10 px-4 py-2 w-full bg-agricultural-green hover:bg-agricultural-green/90",
  "cropResultCard": "rounded-lg border text-card-foreground shadow-xs p-4 bg-background/50 border-agricultural-green/20",
  "cropBadge": "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent hover:bg-primary/80 bg-agricultural-light-green text-agricultural-green",
  "weatherCard": "rounded-lg border text-card-foreground shadow-xs p-6 bg-gradient-to-br from-agricultural-sky/20 to-background border-agricultural-green/20",
  "forecastBadge": "inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent hover:bg-secondary/80 text-xs bg-blue-100 text-blue-700",
  "marketCard": "rounded-lg border text-card-foreground shadow-xs p-6 bg-gradient-to-br from-green-50/50 to-background border-agricultural-green/20",
  "marketItem": "rounded-lg border text-card-foreground shadow-xs p-4 bg-background/50 border-border/50 hover:border-agricultural-green/30 transition-colors",
  "marketUnitBadge": "inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 text-xs",
  "refreshBtn": "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border bg-background hover:text-accent-foreground h-9 rounded-md px-3 border-agricultural-green/30 hover:bg-agricultural-light-green/20",
  "chatLauncher": "fixed bottom-6 right-6 z-50 inline-flex items-center justify-center w-14 h-14 rounded-full bg-agricultural-green text-white shadow-lg hover:shadow-xl hover:bg-agricultural-green/90 transition-all duration-300 ring-offset-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  "chatPanel": "rounded-lg border bg-card text-card-foreground fixed bottom-24 right-6 z-50 flex flex-col w-[calc(100vw-3rem)] sm:w-96 h-[34rem] max-h-[calc(100vh-8rem)] overflow-hidden p-0 shadow-xl",
  "chatHeader": "bg-agricultural-green text-white p-4 space-y-3",
  "chatClose": "inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/20 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white",
  "chatLang": "px-2.5 py-1 rounded-full text-xs font-medium border border-white/50 text-white hover:bg-white/20 transition-colors data-[state=active]:bg-white data-[state=active]:text-agricultural-green data-[state=active]:border-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white",
  "chatMessages": "flex-1 overflow-y-auto p-4 space-y-3 bg-background/50",
  "chatUser": "ml-auto max-w-[85%] rounded-lg bg-agricultural-green text-white px-3 py-2 text-sm whitespace-pre-wrap",
  "chatBot": "mr-auto max-w-[85%] rounded-lg bg-agricultural-light-green/50 border border-agricultural-green/20 px-3 py-2 text-sm text-foreground whitespace-pre-wrap",
  "chatChip": "inline-flex items-center rounded-full border font-semibold focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 text-xs p-2 bg-agricultural-light-green/30 text-agricultural-green border-agricultural-green/20 hover:bg-agricultural-light-green/50 cursor-pointer transition-colors text-left",
  "chatForm": "flex items-center gap-2 p-3 border-t border-border bg-card",
  "chatInput": "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
  "chatMic": "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border bg-background hover:text-accent-foreground h-10 w-10 shrink-0 border-agricultural-green/30 hover:bg-agricultural-light-green/20",
  "chatSend": "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 text-primary-foreground h-10 w-10 shrink-0 bg-agricultural-green hover:bg-agricultural-green/90"
};

(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   * Helpers
   * ------------------------------------------------------------------ */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function icon(name, cls) {
    return ICONS[name].replace("<svg", '<svg class="' + (cls || "") + '"');
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    var utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ta-IN";
    window.speechSynthesis.speak(utterance);
  }

  /* ------------------------------------------------------------------ *
   * Shared demo data (weather + market). The voice assistant reads it too.
   * ------------------------------------------------------------------ */
  var weather = {
    location: "திருச்சி, தமிழ்நாடு",
    temperature: 32,
    condition: "மிதமான மேகமூட்டம்",
    humidity: 68,
    windSpeed: 12,
    visibility: 8,
    forecast: [
      { day: "இன்று", condition: "மேகமூட்டம்", high: 32, low: 24, rainfall: 2 },
      { day: "நாளை", condition: "மழை", high: 29, low: 22, rainfall: 15 },
      { day: "மூன்றாம் நாள்", condition: "வெயில்", high: 34, low: 26, rainfall: 0 },
      { day: "நான்காம் நாள்", condition: "மழை", high: 28, low: 21, rainfall: 25 },
      { day: "ஐந்தாம் நாள்", condition: "மேகமூட்டம்", high: 31, low: 23, rainfall: 5 }
    ],
    farmingAdvice: "அடுத்த 24 மணி நேரத்தில் மழை எதிர்பார்க்கப்படுகிறது. பயிர்களுக்கு தண்ணீர் பாய்ச்சுவதை தவிர்க்கவும்."
  };

  var prices = [
    { crop: "நெல்", currentPrice: 2150, previousPrice: 2100, unit: "குவிண்டால்", market: "திருச்சி மார்க்கெட்", trend: "up", lastUpdated: "2 மணி நேரம் முன்" },
    { crop: "தக்காளி", currentPrice: 25, previousPrice: 30, unit: "கிலோ", market: "கோவை மார்க்கெட்", trend: "down", lastUpdated: "1 மணி நேரம் முன்" },
    { crop: "வெங்காயம்", currentPrice: 18, previousPrice: 18, unit: "கிலோ", market: "சென்னை மார்க்கெட்", trend: "stable", lastUpdated: "30 நிமிடங்கள் முன்" },
    { crop: "மக்காச்சோளம்", currentPrice: 1850, previousPrice: 1800, unit: "குவிண்டால்", market: "மதுரை மார்க்கெட்", trend: "up", lastUpdated: "1 மணி நேரம் முன்" },
    { crop: "பருத்தி", currentPrice: 5200, previousPrice: 5350, unit: "குவிண்டால்", market: "ஈரோடு மார்க்கெட்", trend: "down", lastUpdated: "45 நிமிடங்கள் முன்" },
    { crop: "கரும்பு", currentPrice: 2800, previousPrice: 2750, unit: "டன்", market: "திருநெல்வேலி மார்க்கெட்", trend: "up", lastUpdated: "2 மணி நேரம் முன்" }
  ];

  function priceOf(cropName) {
    for (var i = 0; i < prices.length; i++) {
      if (prices[i].crop === cropName) return prices[i];
    }
    return null;
  }

  /* ------------------------------------------------------------------ *
   * Tamil answer engine for the voice assistant (runs fully offline)
   * ------------------------------------------------------------------ */
  var DEFAULT_RESPONSE =
    "உங்கள் வயலில் நல்ல விளைச்சலுக்கு இன்று காலையில் தண்ணீர் பாய்ச்சுங்கள். வானிலை அறிக்கையின்படி மழை வரும் என எதிர்பார்க்கப்படுகிறது.";

  var KNOWLEDGE = [
    {
      q: "என் தக்காளி பயிரில் இலைகள் மஞ்சளாகுது, என்ன செய்யலாம்?",
      k: ["மஞ்சள்", "மஞ்சளா"],
      a: "தக்காளி இலைகள் மஞ்சளாவது பொதுவாக நைட்ரஜன் பற்றாக்குறை, நீர் தேங்குதல் அல்லது நோய்த் தாக்குதலால் ஏற்படும். வடிகால் வசதியைச் சரிபார்த்து, மக்கிய தொழுஉரம் அல்லது மண்புழு உரம் இடுங்கள். வேப்ப எண்ணெய் கரைசல் தெளிக்கலாம். தொடர்ந்தால் அருகிலுள்ள வேளாண் அலுவலரை அணுகுங்கள்."
    },
    {
      q: "இன்றைய வானிலை எப்படி உள்ளது?",
      k: ["வானிலை", "மழை எப்போது", "வெயில்"],
      a: function () {
        return (
          weather.location + " பகுதியில் இன்று " + weather.condition + ", வெப்பநிலை " + Math.round(weather.temperature) + "°C. " + weather.farmingAdvice
        );
      }
    },
    {
      q: "நெல் விதைப்புக்கு நல்ல நேரம் எது?",
      k: ["விதைப்பு", "விதைக்க", "நாற்று"],
      a: "தமிழ்நாட்டில் குறுவைக்கு ஜூன் மாதமும், சம்பாவுக்கு ஆகஸ்ட்–செப்டம்பர் மாதமும் ஏற்றது. பருவமழை தொடங்கும் முன் நாற்றங்காலைத் தயார் செய்யுங்கள். உங்கள் பகுதிக்கு ஏற்ற ரகத்தை உள்ளூர் வேளாண் அலுவலகத்தில் உறுதி செய்யுங்கள்."
    },
    {
      q: "சந்தையில் வெங்காயம் விலை என்ன?",
      k: ["விலை", "சந்தை", "வெங்காயம்"],
      a: function () {
        var onion = priceOf("வெங்காயம்");
        var tomato = priceOf("தக்காளி");
        var paddy = priceOf("நெல்");
        return (
          "இன்றைய விலை நிலவரம்: வெங்காயம் கிலோ ₹" + onion.currentPrice + " (" + onion.market + "), தக்காளி கிலோ ₹" + tomato.currentPrice +
          " (" + tomato.market + "), நெல் குவிண்டால் ₹" + paddy.currentPrice.toLocaleString() + " (" + paddy.market + "). 'சந்தை விலை' தாவலில் புதுப்பித்துப் பாருங்கள்."
        );
      }
    },
    {
      q: "மண் பரிசோதனை எப்படி செய்யலாம்?",
      k: ["மண் பரிசோதனை", "பரிசோதனை"],
      a: "வயலின் 5 முதல் 6 இடங்களில் சுமார் 15 செ.மீ ஆழத்தில் மண் எடுத்து, நன்கு கலந்து நிழலில் உலர்த்துங்கள். அதிலிருந்து அரை கிலோ மாதிரியை அருகிலுள்ள மண் பரிசோதனை நிலையத்தில் கொடுத்தால் pH மற்றும் சத்து அளவுகளின் அறிக்கை கிடைக்கும்."
    },
    {
      q: "கரும்பு சாகுபடிக்கு எந்த மண் சிறந்தது?",
      k: ["கரும்பு"],
      a: "கரும்புக்கு நல்ல வடிகால் வசதியுள்ள வண்டல் அல்லது களிமண் கலந்த மண் சிறந்தது. நீர் தேங்கக் கூடாது. மண்ணின் pH 6.5 முதல் 7.5 வரை இருந்தால் நல்லது."
    },
    {
      q: "கத்திரிக்காய் பயிரில் பூச்சி தாக்குதல் தடுக்க என்ன செய்யலாம்?",
      k: ["கத்திரி", "பூச்சி"],
      a: "கத்திரியில் தண்டு மற்றும் காய்த் துளைப்பானைத் தடுக்க பாதிக்கப்பட்ட பகுதிகளை அகற்றுங்கள். இனக்கவர்ச்சிப் பொறிகளை வையுங்கள். வேப்ப எண்ணெய் கரைசல் தெளிக்கலாம். பாதிப்பு அதிகமானால் வேளாண் அலுவலரிடம் ஆலோசனை பெறுங்கள்."
    },
    {
      q: "நெல் அறுவடைக்கு எந்த கருவிகள் தேவை?",
      k: ["அறுவடை", "கருவி"],
      a: "நெல் அறுவடைக்கு அரிவாள் அல்லது அறுவடை இயந்திரம், கதிரடிக்கும் இயந்திரம், தூற்றும் கருவி மற்றும் உலர்த்தும் தளம் தேவை. வாடகை இயந்திர மையங்களில் இவை கிடைக்கும்."
    },
    {
      q: "பருவ மழை எப்போது தொடங்கும்?",
      k: ["பருவ மழை", "பருவமழை"],
      a: "தமிழ்நாட்டில் தென்மேற்கு பருவமழை ஜூன் முதல் செப்டம்பர் வரையிலும், வடகிழக்கு பருவமழை அக்டோபர் முதல் டிசம்பர் வரையிலும் பெய்யும். சரியான தேதிக்கு வானிலை ஆய்வு மையத்தின் அறிவிப்பைப் பாருங்கள்."
    },
    {
      q: "விவசாய கடன் பெற என்ன ஆவணங்கள் தேவை?",
      k: ["கடன்", "ஆவண"],
      a: "ஆதார் அட்டை, நில உரிமைச் சான்று (பட்டா, சிட்டா, அடங்கல்), வங்கிக் கணக்கு விவரம் மற்றும் புகைப்படம் தேவைப்படும். கிசான் கிரெடிட் கார்டு பற்றி அருகிலுள்ள வங்கியில் கேளுங்கள்."
    },
    {
      q: "இயற்கை உரம் தயாரிக்கும் முறை சொல்லுங்கள்",
      k: ["இயற்கை உரம்", "உரம் தயாரி", "எரு"],
      a: "மாட்டு எரு, வேப்பம் புண்ணாக்கு மற்றும் இலை தழைகளைக் குழியில் இட்டு, ஈரப்பதம் காத்து 45 முதல் 60 நாட்கள் மக்கச் செய்தால் தொழுஉரம் தயாராகும். மண்புழு உரமும் சிறந்தது."
    },
    {
      q: "வெண்டைக்காய் சாகுபடியில் நீர் மேலாண்மை எப்படி?",
      k: ["வெண்டை", "நீர் மேலாண்மை"],
      a: "வெண்டைக்கு மிதமான பாசனம் போதும்; கோடையில் வாரம் இருமுறை நீர் பாய்ச்சலாம். சொட்டு நீர்ப் பாசனம் நீரைச் சேமிக்கும். நீர் தேங்கினால் வேர் அழுகும், எனவே வடிகால் அவசியம்."
    },
    {
      q: "மண்ணில் உள்ள ஊட்டச்சத்து பற்றாக்குறையை எப்படி கண்டறியலாம்?",
      k: ["ஊட்டச்சத்து", "பற்றாக்குறை"],
      a: "இலைகளின் நிறம் மாறுவதைக் கொண்டு ஓரளவு அறியலாம்: மஞ்சள் நிறம் நைட்ரஜன் குறைவையும், ஓரம் கருகுதல் பொட்டாசியம் குறைவையும் காட்டும். உறுதியாக அறிய மண் பரிசோதனை செய்யுங்கள்."
    },
    {
      q: "வேளாண் இயந்திரங்கள் வாங்க மானியம் உள்ளதா?",
      k: ["மானியம்", "இயந்திர"],
      a: "வேளாண் இயந்திரங்களுக்கு அரசு மானியத் திட்டங்கள் உள்ளன. மானிய அளவு திட்டத்திற்கு ஏற்ப மாறும். தகுதி மற்றும் விண்ணப்ப முறையை அருகிலுள்ள வேளாண்மைப் பொறியியல் துறை அல்லது வேளாண் அலுவலகத்தில் கேளுங்கள்."
    },
    {
      q: "பயிர் பாதுகாப்பு காப்பீடு எப்படி பெறுவது?",
      k: ["காப்பீடு"],
      a: "பிரதம மந்திரி பயிர் காப்பீட்டுத் திட்டத்தில் வங்கி, கூட்டுறவு சங்கம் அல்லது பொது சேவை மையம் வழியாகப் பதிவு செய்யலாம். கடைசித் தேதிக்குள் பிரீமியம் செலுத்த வேண்டும்."
    }
  ];

  function answerFor(text, noMatch) {
    var query = String(text || "").trim();
    var best = null;
    var bestScore = 0;
    var i, j;

    for (i = 0; i < KNOWLEDGE.length; i++) {
      if (KNOWLEDGE[i].q === query) {
        best = KNOWLEDGE[i];
        bestScore = 99;
        break;
      }
    }
    if (!best) {
      for (i = 0; i < KNOWLEDGE.length; i++) {
        var score = 0;
        for (j = 0; j < KNOWLEDGE[i].k.length; j++) {
          if (query.indexOf(KNOWLEDGE[i].k[j]) !== -1) score += KNOWLEDGE[i].k[j].length;
        }
        if (score > bestScore) {
          bestScore = score;
          best = KNOWLEDGE[i];
        }
      }
    }
    if (!best) return noMatch === undefined ? DEFAULT_RESPONSE : noMatch;
    return typeof best.a === "function" ? best.a() : best.a;
  }

  /* ------------------------------------------------------------------ *
   * Tabs
   * ------------------------------------------------------------------ */
  function initTabs(root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll(":scope > [role=tablist] > [data-tab]"));
    var panels = Array.prototype.slice.call(root.querySelectorAll(":scope > [data-tab-panel]"));

    function activate(value, focus) {
      tabs.forEach(function (tab) {
        var active = tab.getAttribute("data-tab") === value;
        tab.setAttribute("data-state", active ? "active" : "inactive");
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.tabIndex = active ? 0 : -1;
        if (active && focus) tab.focus();
      });
      panels.forEach(function (panel) {
        var active = panel.getAttribute("data-tab-panel") === value;
        panel.setAttribute("data-state", active ? "active" : "inactive");
        panel.hidden = !active;
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activate(tab.getAttribute("data-tab"));
      });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          activate(tabs[next].getAttribute("data-tab"), true);
        }
      });
    });

    var initial = tabs.filter(function (t) { return t.getAttribute("data-state") === "active"; })[0] || tabs[0];
    if (initial) activate(initial.getAttribute("data-tab"));
  }

  /* ------------------------------------------------------------------ *
   * Voice assistant (Web Speech API, Tamil: ta-IN)
   * ------------------------------------------------------------------ */
  var voices = [];

  function voiceHTML(s) {
    return (
      '<div class="' + C.voiceCard + '">' +
      '<div class="text-center space-y-4">' +
      '<h3 class="text-xl font-semibold text-foreground">தமிழ் குரல் உதவியாளர்</h3>' +
      '<p class="text-sm text-muted-foreground">உங்கள் வேளாண் கேள்விகளைக் கேளுங்கள்</p>' +
      '<div class="flex justify-center">' +
      '<button type="button" data-action="toggle" aria-label="' + (s.listening ? "குரல் பதிவை நிறுத்து" : "குரல் பதிவைத் தொடங்கு") + '" class="' + (s.listening ? C.voiceBtnListening : C.voiceBtnIdle) + '">' +
      icon(s.listening ? "MicOff" : "Mic", "w-8 h-8") +
      "</button></div>" +
      (s.transcript
        ? '<div class="bg-background/50 rounded-lg p-3 border border-border"><p class="text-sm font-medium">நீங்கள் சொன்னது:</p><p class="text-sm text-muted-foreground mt-1">' + esc(s.transcript) + "</p></div>"
        : "") +
      (s.response
        ? '<div class="bg-agricultural-light-green/50 rounded-lg p-3 border border-agricultural-green/20"><div class="flex items-center gap-2 mb-2"><button type="button" data-action="speak" aria-label="பதிலைக் கேளுங்கள்" class="inline-flex">' +
          icon("Volume2", "w-4 h-4 text-agricultural-green") +
          '</button><p class="text-sm font-medium">பதில்:</p></div><p class="text-sm text-foreground">' + esc(s.response) + "</p></div>"
        : "") +
      (s.note
        ? '<div class="bg-background/50 rounded-lg p-3 border border-border"><p class="text-sm text-muted-foreground">' + esc(s.note) + "</p></div>"
        : "") +
      '<p class="text-xs text-muted-foreground">குரல் அடையாளம் காண மைக்ரோஃபோன் அனுமதி தேவை</p>' +
      "</div></div>"
    );
  }

  function createVoice(mount) {
    var state = { listening: false, transcript: "", response: "", note: "" };
    var recognition = null;
    var timer = null;
    var heardError = "";
    var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    function render() {
      mount.innerHTML = voiceHTML(state);
    }

    function reset() {
      clearTimeout(timer);
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      state.transcript = "";
      state.response = "";
      state.note = "";
      heardError = "";
    }

    if (Recognition) {
      recognition = new Recognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "ta-IN"; // Tamil language

      recognition.onresult = function (event) {
        state.transcript = event.results[event.resultIndex][0].transcript;
        render();
      };

      recognition.onerror = function (event) {
        heardError = event.error || "error";
        state.listening = false;
        if (heardError === "not-allowed" || heardError === "service-not-allowed") {
          state.note = "மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டுள்ளது. உலாவி அமைப்புகளில் அனுமதி வழங்கவும்.";
        } else if (heardError === "no-speech") {
          state.note = "குரல் எதுவும் கேட்கவில்லை. மீண்டும் முயற்சிக்கவும்.";
        } else if (heardError !== "aborted") {
          state.note = "குரலைப் புரிந்துகொள்ள முடியவில்லை. மீண்டும் முயற்சிக்கவும்.";
        }
        render();
      };

      recognition.onend = function () {
        state.listening = false;
        render();
        if (heardError) return;
        var heard = state.transcript;
        // Simulate AI response
        timer = setTimeout(function () {
          state.response = answerFor(heard);
          render();
        }, 1000);
      };
    }

    function start() {
      if (!recognition) {
        reset();
        state.note = "இந்த உலாவியில் குரல் அடையாளம் ஆதரிக்கப்படவில்லை. Chrome அல்லது Edge பயன்படுத்தவும், அல்லது கீழே உள்ள மாதிரி கேள்வியைத் தேர்ந்தெடுக்கவும்.";
        render();
        return;
      }
      reset();
      try {
        recognition.start();
        state.listening = true;
      } catch (err) {
        state.listening = false;
      }
      render();
    }

    function stop() {
      if (recognition) recognition.stop();
      state.listening = false;
      render();
    }

    function ask(question) {
      if (recognition && state.listening) recognition.abort();
      reset();
      state.listening = false;
      state.transcript = question;
      render();
      timer = setTimeout(function () {
        state.response = answerFor(question);
        render();
      }, 700);
    }

    mount.addEventListener("click", function (event) {
      var target = event.target.closest("[data-action]");
      if (!target) return;
      var action = target.getAttribute("data-action");
      if (action === "toggle") {
        if (state.listening) stop();
        else start();
      } else if (action === "speak") {
        speak(state.response);
      }
    });

    render();
    var api = { el: mount, start: start, ask: ask };
    voices.push(api);
    return api;
  }

  /* ------------------------------------------------------------------ *
   * Crop recommendation
   * ------------------------------------------------------------------ */
  var SEASONS = [
    { value: "kharif", label: "கரீஃப் (மழைக்காலம்)" },
    { value: "rabi", label: "ரபி (குளிர்காலம்)" },
    { value: "summer", label: "கோடைக்காலம்" }
  ];
  var SOILS = [
    { value: "clay", label: "களிமண் மண்" },
    { value: "sandy", label: "மணல் மண்" },
    { value: "loamy", label: "வண்டல் மண்" },
    { value: "black", label: "கருப்பு மண்" }
  ];

  var CROP_DB = {
    kharif: {
      clay: [
        { name: "நெல்", yield: "4-5 டன்/ஏக்கர்", duration: "120-150 நாட்கள்", profit: "₹40,000-60,000" },
        { name: "கரும்பு", yield: "80-100 டன்/ஏக்கர்", duration: "12-18 மாதங்கள்", profit: "₹80,000-1,20,000" }
      ],
      sandy: [
        { name: "தக்காளி", yield: "20-25 டன்/ஏக்கர்", duration: "90-120 நாட்கள்", profit: "₹60,000-80,000" },
        { name: "வெங்காயம்", yield: "15-20 டன்/ஏக்கர்", duration: "120-150 நாட்கள்", profit: "₹50,000-70,000" }
      ],
      loamy: [
        { name: "மக்காச்சோளம்", yield: "6-8 டன்/ஏக்கர்", duration: "90-110 நாட்கள்", profit: "₹35,000-50,000" },
        { name: "பருத்தி", yield: "8-12 குவிண்டால்/ஏக்கர்", duration: "150-180 நாட்கள்", profit: "₹45,000-65,000" }
      ],
      black: [
        { name: "துவரை", yield: "8-10 குவிண்டால்/ஏக்கர்", duration: "120-150 நாட்கள்", profit: "₹40,000-55,000" },
        { name: "பருத்தி", yield: "10-15 குவிண்டால்/ஏக்கர்", duration: "150-180 நாட்கள்", profit: "₹50,000-75,000" }
      ]
    },
    rabi: {
      clay: [
        { name: "கோதுமை", yield: "25-30 குவிண்டால்/ஏக்கர்", duration: "120-150 நாட்கள்", profit: "₹35,000-50,000" },
        { name: "வாலி", yield: "20-25 குவிண்டால்/ஏக்கர்", duration: "90-120 நாட்கள்", profit: "₹30,000-45,000" }
      ],
      sandy: [
        { name: "கடுகு", yield: "8-12 குவிண்டால்/ஏக்கர்", duration: "90-110 நாட்கள்", profit: "₹40,000-60,000" },
        { name: "கிராம்", yield: "15-20 குவிண்டால்/ஏக்கர்", duration: "90-120 நாட்கள்", profit: "₹35,000-50,000" }
      ],
      loamy: [
        { name: "உருளைக்கிழங்கு", yield: "200-250 குவிண்டால்/ஏக்கர்", duration: "90-120 நாட்கள்", profit: "₹80,000-1,20,000" },
        { name: "சூரியகாந்தி", yield: "15-20 குவிண்டால்/ஏக்கர்", duration: "90-110 நாட்கள்", profit: "₹45,000-65,000" }
      ],
      black: [
        { name: "கோதுமை", yield: "30-35 குவிண்டால்/ஏக்கர்", duration: "120-150 நாட்கள்", profit: "₹40,000-60,000" },
        { name: "கடலைப்பருப்பு", yield: "12-18 குவிண்டால்/ஏக்கர்", duration: "90-120 நாட்கள்", profit: "₹50,000-70,000" }
      ]
    },
    summer: {
      clay: [
        { name: "வெந்தயம்", yield: "8-12 குவிண்டால்/ஏக்கர்", duration: "90-120 நாட்கள்", profit: "₹40,000-60,000" },
        { name: "கொள்ளு", yield: "6-10 குவிண்டால்/ஏக்கர்", duration: "90-110 நாட்கள்", profit: "₹30,000-45,000" }
      ],
      sandy: [
        { name: "வெண்டைக்காய்", yield: "80-120 குவிண்டால்/ஏக்கர்", duration: "60-90 நாட்கள்", profit: "₹60,000-90,000" },
        { name: "கீரை", yield: "40-60 குவிண்டால்/ஏக்கர்", duration: "30-45 நாட்கள்", profit: "₹25,000-40,000" }
      ],
      loamy: [
        { name: "வத்தல் காய்கள்", yield: "60-80 குவிண்டால்/ஏக்கர்", duration: "60-90 நாட்கள்", profit: "₹50,000-75,000" },
        { name: "முள்ளங்கி", yield: "150-200 குவிண்டால்/ஏக்கர்", duration: "45-60 நாட்கள்", profit: "₹40,000-60,000" }
      ],
      black: [
        { name: "சோளம்", yield: "25-30 குவிண்டால்/ஏக்கர்", duration: "90-120 நாட்கள்", profit: "₹35,000-50,000" },
        { name: "அவரைக்காய்", yield: "60-80 குவிண்டால்/ஏக்கர்", duration: "60-90 நாட்கள்", profit: "₹45,000-65,000" }
      ]
    }
  };

  function createCrop(mount) {
    var state = { season: "", soil: "", open: null, results: [] };
    var focusAfter = null; // "trigger:<key>" | "option"

    function selectHTML(key, labelText, iconName, placeholder, options) {
      var selected = null;
      options.forEach(function (o) { if (o.value === state[key]) selected = o; });
      var open = state.open === key;
      var html =
        '<div class="space-y-2">' +
        '<label id="crop-label-' + key + '" class="text-sm font-medium text-foreground flex items-center gap-2">' +
        icon(iconName, "w-4 h-4") + " " + labelText + "</label>" +
        '<div class="relative" data-select="' + key + '">' +
        '<button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="' + open + '" aria-labelledby="crop-label-' + key + '" data-select-trigger="' + key + '" class="' + C.selectTrigger + '">' +
        "<span>" + esc(selected ? selected.label : placeholder) + "</span>" +
        icon("ChevronDown", "h-4 w-4 opacity-50") +
        "</button>";
      if (open) {
        html +=
          '<div role="listbox" aria-labelledby="crop-label-' + key + '" class="' + C.selectContent + '" style="top:100%;left:0;margin-top:4px;min-width:100%">' +
          '<div class="p-1">';
        options.forEach(function (o) {
          var isSel = o.value === state[key];
          html +=
            '<div role="option" tabindex="-1" data-option="' + o.value + '" data-select-key="' + key + '" aria-selected="' + isSel + '" class="' + C.selectItem + '">' +
            '<span class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">' + (isSel ? icon("Check", "h-4 w-4") : "") + "</span>" +
            "<span>" + esc(o.label) + "</span></div>";
        });
        html += "</div></div>";
      }
      html += "</div></div>";
      return html;
    }

    function resultsHTML() {
      if (!state.results.length) return "";
      return (
        '<div class="space-y-4"><h4 class="font-semibold text-foreground">பரிந்துரைக்கப்பட்ட பயிர்கள்:</h4><div class="grid gap-4">' +
        state.results.map(function (crop) {
          return (
            '<div class="' + C.cropResultCard + '"><div class="space-y-3">' +
            '<div class="flex items-center justify-between"><h5 class="font-semibold text-agricultural-green">' + crop.name + "</h5>" +
            '<div class="' + C.cropBadge + '">பரிந்துரைக்கப்பட்டது</div></div>' +
            '<div class="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">' +
            '<div class="flex items-center gap-2">' + icon("Droplets", "w-4 h-4 text-agricultural-green") + '<span class="text-muted-foreground">விளைச்சல்: ' + crop.yield + "</span></div>" +
            '<div class="flex items-center gap-2">' + icon("Calendar", "w-4 h-4 text-agricultural-green") + '<span class="text-muted-foreground">காலம்: ' + crop.duration + "</span></div>" +
            '<div class="flex items-center gap-2"><span class="text-green-600 font-medium">லாபம்: ' + crop.profit + "</span></div>" +
            "</div></div></div>"
          );
        }).join("") +
        "</div></div>"
      );
    }

    function render() {
      mount.innerHTML =
        '<div class="' + C.cropCard + '"><div class="space-y-6">' +
        '<div class="text-center space-y-2">' +
        '<h3 class="text-xl font-semibold text-foreground flex items-center justify-center gap-2">' + icon("Leaf", "w-5 h-5 text-agricultural-green") + " பயிர் பரிந்துரை அமைப்பு</h3>" +
        '<p class="text-sm text-muted-foreground">உங்கள் நிலத்திற்கு ஏற்ற பயிர்களை தேர்வு செய்யுங்கள்</p></div>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
        selectHTML("season", "பருவம் தேர்வு", "Calendar", "பருவத்தை தேர்வு செய்யுங்கள்", SEASONS) +
        selectHTML("soil", "மண் வகை", "Thermometer", "மண் வகையை தேர்வு செய்யுங்கள்", SOILS) +
        "</div>" +
        '<button type="button" data-action="recommend" class="' + C.cropBtn + '"' + (!state.season || !state.soil ? " disabled" : "") + ">பயிர் பரிந்துரைகளை பெறுங்கள்</button>" +
        resultsHTML() +
        "</div></div>";

      if (focusAfter) {
        var target = null;
        if (focusAfter === "option") {
          target = mount.querySelector('[data-option][aria-selected="true"]') || mount.querySelector("[data-option]");
        } else if (focusAfter.indexOf("trigger:") === 0) {
          target = mount.querySelector('[data-select-trigger="' + focusAfter.slice(8) + '"]');
        }
        focusAfter = null;
        if (target) target.focus();
      }
    }

    function choose(key, value) {
      state[key] = value;
      state.open = null;
      focusAfter = "trigger:" + key;
      render();
    }

    mount.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-select-trigger]");
      var option = event.target.closest("[data-option]");
      var recommend = event.target.closest('[data-action="recommend"]');

      if (trigger) {
        var key = trigger.getAttribute("data-select-trigger");
        state.open = state.open === key ? null : key;
        focusAfter = state.open ? "option" : "trigger:" + key;
        render();
      } else if (option) {
        choose(option.getAttribute("data-select-key"), option.getAttribute("data-option"));
      } else if (recommend && state.season && state.soil) {
        var group = CROP_DB[state.season];
        state.results = (group && group[state.soil]) || [];
        state.open = null;
        render();
      }
    });

    mount.addEventListener("keydown", function (event) {
      var trigger = event.target.closest("[data-select-trigger]");
      var option = event.target.closest("[data-option]");

      if (trigger && (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        state.open = trigger.getAttribute("data-select-trigger");
        focusAfter = "option";
        render();
      } else if (option) {
        var items = Array.prototype.slice.call(mount.querySelectorAll("[data-option]"));
        var index = items.indexOf(option);
        if (event.key === "ArrowDown") {
          event.preventDefault();
          items[(index + 1) % items.length].focus();
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          items[(index - 1 + items.length) % items.length].focus();
        } else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          choose(option.getAttribute("data-select-key"), option.getAttribute("data-option"));
        } else if (event.key === "Escape") {
          event.preventDefault();
          var key = option.getAttribute("data-select-key");
          state.open = null;
          focusAfter = "trigger:" + key;
          render();
        } else if (event.key === "Tab") {
          state.open = null;
          render();
        }
      }
    });

    document.addEventListener("click", function (event) {
      if (state.open && !event.target.closest("[data-select]")) {
        state.open = null;
        render();
      }
    });

    render();
  }

  /* ------------------------------------------------------------------ *
   * Weather
   * ------------------------------------------------------------------ */
  function weatherIcon(condition) {
    if (condition.indexOf("மழை") !== -1) return "CloudRain";
    if (condition.indexOf("வெயில்") !== -1) return "Sun";
    return "Cloud";
  }

  function weatherColor(condition) {
    if (condition.indexOf("மழை") !== -1) return "text-blue-500";
    if (condition.indexOf("வெயில்") !== -1) return "text-yellow-500";
    return "text-gray-500";
  }

  function createWeather(mount) {
    function render() {
      var w = weather;
      mount.innerHTML =
        '<div class="' + C.weatherCard + '"><div class="space-y-6">' +
        '<div class="text-center space-y-2"><h3 class="text-xl font-semibold text-foreground">வானிலை அறிக்கை</h3><p class="text-sm text-muted-foreground">' + w.location + "</p></div>" +
        '<div class="text-center space-y-4">' +
        '<div class="flex items-center justify-center gap-4">' +
        icon(weatherIcon(w.condition), "w-12 h-12 " + weatherColor(w.condition)) +
        '<div><div class="text-3xl font-bold text-foreground">' + Math.round(w.temperature) + '°C</div><div class="text-sm text-muted-foreground">' + w.condition + "</div></div></div>" +
        '<div class="grid grid-cols-3 gap-4 text-sm">' +
        '<div class="text-center space-y-1">' + icon("Droplets", "w-4 h-4 mx-auto text-blue-500") + '<div class="text-muted-foreground">ஈரப்பதம்</div><div class="font-medium">' + Math.round(w.humidity) + "%</div></div>" +
        '<div class="text-center space-y-1">' + icon("Wind", "w-4 h-4 mx-auto text-gray-500") + '<div class="text-muted-foreground">காற்று</div><div class="font-medium">' + w.windSpeed + " கிமீ/மணி</div></div>" +
        '<div class="text-center space-y-1">' + icon("Eye", "w-4 h-4 mx-auto text-green-500") + '<div class="text-muted-foreground">காணும் தூரம்</div><div class="font-medium">' + w.visibility + " கிமீ</div></div>" +
        "</div></div>" +
        '<div class="space-y-3"><h4 class="font-semibold text-foreground">5 நாள் முன்னறிவிப்பு:</h4><div class="space-y-2">' +
        w.forecast.map(function (day) {
          return (
            '<div class="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-border/50">' +
            '<div class="flex items-center gap-3">' + icon(weatherIcon(day.condition), "w-5 h-5 " + weatherColor(day.condition)) + '<span class="font-medium text-sm">' + day.day + "</span></div>" +
            '<div class="flex items-center gap-4 text-sm"><span class="text-muted-foreground">' + day.high + "°/" + day.low + "°</span>" +
            (day.rainfall > 0 ? '<div class="' + C.forecastBadge + '">' + day.rainfall + "mm மழை</div>" : "") +
            "</div></div>"
          );
        }).join("") +
        "</div></div>" +
        '<div class="bg-agricultural-light-green/30 rounded-lg p-4 border border-agricultural-green/20"><div class="flex items-start gap-2">' +
        icon("Thermometer", "w-5 h-5 text-agricultural-green mt-0.5") +
        '<div><h5 class="font-medium text-agricultural-green mb-1">வேளாண் ஆலோசனை:</h5><p class="text-sm text-foreground">' + w.farmingAdvice + "</p></div></div></div>" +
        "</div></div>";
    }

    render();

    // Simulate weather updates every 30 seconds
    setInterval(function () {
      weather.temperature = weather.temperature + (Math.random() - 0.5) * 2;
      weather.humidity = Math.max(30, Math.min(90, weather.humidity + (Math.random() - 0.5) * 10));
      render();
    }, 30000);
  }

  /* ------------------------------------------------------------------ *
   * Market prices
   * ------------------------------------------------------------------ */
  function trendIcon(trend) {
    if (trend === "up") return icon("TrendingUp", "w-4 h-4 text-green-500");
    if (trend === "down") return icon("TrendingDown", "w-4 h-4 text-red-500");
    return icon("Minus", "w-4 h-4 text-gray-500");
  }

  function trendColor(trend) {
    if (trend === "up") return "text-green-600";
    if (trend === "down") return "text-red-600";
    return "text-gray-600";
  }

  function createMarket(mount) {
    var refreshing = false;

    function render() {
      mount.innerHTML =
        '<div class="' + C.marketCard + '"><div class="space-y-6">' +
        '<div class="flex items-center justify-between"><div><h3 class="text-xl font-semibold text-foreground">சந்தை விலைகள்</h3><p class="text-sm text-muted-foreground">இன்றைய விலை நிலவரம்</p></div>' +
        '<button type="button" data-action="refresh" class="' + C.refreshBtn + '"' + (refreshing ? " disabled" : "") + ">" +
        icon("RefreshCw", "w-4 h-4 mr-2" + (refreshing ? " animate-spin" : "")) + " புதுப்பிக்கவும்</button></div>" +
        '<div class="grid gap-4">' +
        prices.map(function (item) {
          var change = item.currentPrice - item.previousPrice;
          var percentage = ((change / item.previousPrice) * 100).toFixed(1);
          return (
            '<div class="' + C.marketItem + '"><div class="flex items-center justify-between">' +
            '<div class="space-y-1"><div class="flex items-center gap-2"><h4 class="font-semibold text-foreground">' + item.crop + '</h4><div class="' + C.marketUnitBadge + '">' + item.unit + "</div></div>" +
            '<div class="flex items-center gap-1 text-xs text-muted-foreground">' + icon("MapPin", "w-3 h-3") + item.market + "</div></div>" +
            '<div class="text-right space-y-1"><div class="flex items-center gap-2"><span class="text-lg font-bold text-foreground">₹' + item.currentPrice.toLocaleString() + "</span>" + trendIcon(item.trend) + "</div>" +
            (item.trend !== "stable"
              ? '<div class="text-xs ' + trendColor(item.trend) + '">' + (change > 0 ? "+" : "") + "₹" + Math.abs(change) + " (" + percentage + "%)</div>"
              : "") +
            '<div class="text-xs text-muted-foreground">' + item.lastUpdated + "</div></div>" +
            "</div></div>"
          );
        }).join("") +
        "</div>" +
        '<div class="bg-agricultural-light-green/30 rounded-lg p-4 border border-agricultural-green/20"><div class="text-center space-y-2">' +
        '<h5 class="font-medium text-agricultural-green">சந்தை ஆலோசனை</h5>' +
        '<p class="text-sm text-foreground">நெல் மற்றும் கரும்பு விலைகள் அதிகரித்து வருகின்றன. தக்காளி விலை குறைந்துள்ளதால் அதிக அளவில் சந்தைக்கு கொண்டு வரலாம்.</p>' +
        "</div></div></div></div>";
    }

    mount.addEventListener("click", function (event) {
      if (!event.target.closest('[data-action="refresh"]') || refreshing) return;
      refreshing = true;
      render();

      // Simulate API call delay
      setTimeout(function () {
        prices.forEach(function (price) {
          var fluctuation = (Math.random() - 0.5) * 0.1; // ±5% fluctuation
          var newPrice = Math.round(price.currentPrice * (1 + fluctuation));
          price.trend = newPrice > price.currentPrice ? "up" : newPrice < price.currentPrice ? "down" : "stable";
          price.previousPrice = price.currentPrice;
          price.currentPrice = newPrice;
          price.lastUpdated = "இப்போது";
        });
        refreshing = false;
        render();
      }, 1500);
    });

    render();
  }


  /* ------------------------------------------------------------------ *
   * Chatbot (Tamil + English) - talks to the Python backend in /backend
   * ------------------------------------------------------------------ */

  // Leave empty when the website is served by the backend (uvicorn) or opened as a file:
  // it then uses /api/chat (or http://localhost:8000/api/chat for a local file).
  // If the website is hosted somewhere else, put the full backend address here, e.g.
  // var CHAT_API_URL = "https://your-backend.example.com/api/chat";
  var CHAT_API_URL = "";

  function chatEndpoint() {
    if (CHAT_API_URL) return CHAT_API_URL;
    return window.location.protocol === "file:" ? "http://localhost:8000/api/chat" : "/api/chat";
  }

  var CHAT_UI = {
    ta: {
      title: "வேளாண் தோழன் உதவியாளர்",
      subtitle: "உங்கள் வேளாண் கேள்விகளைக் கேளுங்கள்",
      greeting: "வணக்கம்! நான் தமிழ் வேளாண் தோழன் உதவியாளர். பயிர், மண், நீர்ப்பாசனம், பூச்சி கட்டுப்பாடு, அரசு திட்டங்கள் பற்றி என்னிடம் கேளுங்கள்.",
      placeholder: "உங்கள் கேள்வியை எழுதுங்கள்...",
      open: "உதவியாளருடன் பேசுங்கள்",
      close: "மூடு",
      send: "அனுப்பு",
      mic: "குரலில் கேளுங்கள்",
      micStop: "குரல் பதிவை நிறுத்து",
      offlineLabel: "ஆஃப்லைன் பதில் (சேவையகம் இணைக்கப்படவில்லை)",
      noMic: "இந்த உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை. Chrome அல்லது Edge பயன்படுத்தவும்.",
      errOffline: "சேவையகத்துடன் இணைக்க முடியவில்லை. பின்புல சேவையகத்தைத் தொடங்கி (README பார்க்கவும்) மீண்டும் முயற்சிக்கவும்.",
      errServer: "மன்னிக்கவும், இப்போது பதில் அளிக்க முடியவில்லை. சிறிது நேரம் கழித்து முயற்சிக்கவும்.",
      errRate: "அதிக கேள்விகள் கேட்கப்பட்டுள்ளன. ஒரு நிமிடம் காத்திருந்து மீண்டும் முயற்சிக்கவும்.",
      errConfig: "சாட்பாட் சேவையகத்தில் இன்னும் அமைக்கப்படவில்லை (Gemini API key தேவை).",
      chips: ["நெல் விதைப்புக்கு நல்ல நேரம் எது?", "இயற்கை உரம் தயாரிக்கும் முறை சொல்லுங்கள்", "பயிர் காப்பீடு எப்படி பெறுவது?"]
    },
    en: {
      title: "Velan Thozhan Assistant",
      subtitle: "Ask your farming questions",
      greeting: "Hello! I'm the Tamizh Velan Thozhan assistant. Ask me about crops, soil, irrigation, pest control and government schemes.",
      placeholder: "Type your question...",
      open: "Chat with the assistant",
      close: "Close",
      send: "Send",
      mic: "Ask by voice",
      micStop: "Stop recording",
      offlineLabel: "Offline answer (server not connected)",
      noMic: "Voice input is not supported in this browser. Please use Chrome or Edge.",
      errOffline: "I can't reach the chatbot server right now. Please start the backend (see the README) and try again.",
      errServer: "Sorry, I can't answer right now. Please try again in a little while.",
      errRate: "Too many questions in a short time. Please wait a minute and try again.",
      errConfig: "The chatbot is not set up on the server yet (a Gemini API key is needed).",
      chips: ["When is the best time to sow paddy?", "How do I test my soil?", "How can I make organic fertilizer?"]
    }
  };
  CHAT_UI.auto = {
    title: CHAT_UI.ta.title,
    subtitle: "தமிழ் அல்லது English மொழியில் கேளுங்கள்",
    greeting: CHAT_UI.ta.greeting + "\n" + CHAT_UI.en.greeting,
    placeholder: "கேள்வியை எழுதுங்கள் / Type your question",
    open: CHAT_UI.ta.open + " / " + CHAT_UI.en.open,
    close: CHAT_UI.ta.close + " / " + CHAT_UI.en.close,
    send: CHAT_UI.ta.send + " / " + CHAT_UI.en.send,
    mic: CHAT_UI.ta.mic + " / " + CHAT_UI.en.mic,
    micStop: CHAT_UI.ta.micStop + " / " + CHAT_UI.en.micStop,
    chips: [CHAT_UI.ta.chips[0], CHAT_UI.en.chips[0], CHAT_UI.ta.chips[1]]
  };
  var LANG_LABEL = { auto: "Auto", ta: "தமிழ்", en: "English" };

  function hasTamil(text) {
    return /[\u0B80-\u0BFF]/.test(text);
  }

  // Very small formatter: the model answers in plain text; show **bold** and bullet lines nicely.
  function formatBot(text) {
    return esc(text)
      .replace(/^\s*#+\s*/gm, "")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/^\s*[*-]\s+/gm, "• ");
  }

  function createChat(mount) {
    var state = { open: false, language: "auto", messages: [], busy: false, listening: false };
    var recognition = null;
    var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    function ui() {
      return CHAT_UI[state.language];
    }
    function panelEl() { return mount.querySelector("[data-chat-panel]"); }
    function inputEl() { return mount.querySelector("[data-chat-input]"); }

    function launcherHTML() {
      return (
        '<button type="button" data-chat-toggle aria-expanded="' + state.open + '" aria-label="' + esc(state.open ? ui().close : ui().open) + '" class="' + C.chatLauncher + '">' +
        icon(state.open ? "X" : "MessageCircle", "w-6 h-6") + "</button>"
      );
    }

    function panelHTML() {
      var t = ui();
      var langs = ["auto", "ta", "en"].map(function (l) {
        return '<button type="button" data-lang="' + l + '" data-state="' + (state.language === l ? "active" : "inactive") + '" aria-pressed="' + (state.language === l) + '" class="' + C.chatLang + '">' + LANG_LABEL[l] + "</button>";
      }).join("");
      return (
        '<div role="dialog" aria-label="' + esc(t.title) + '" data-chat-panel class="' + C.chatPanel + '">' +
        '<div class="' + C.chatHeader + '">' +
        '<div class="flex items-start justify-between gap-2"><div><h3 class="font-semibold text-lg">' + esc(t.title) + '</h3><p class="text-xs text-white/80">' + esc(t.subtitle) + "</p></div>" +
        '<button type="button" data-chat-close aria-label="' + esc(t.close) + '" class="' + C.chatClose + '">' + icon("X", "w-5 h-5") + "</button></div>" +
        '<div class="flex items-center gap-2">' + langs + "</div></div>" +
        '<div data-chat-messages aria-live="polite" class="' + C.chatMessages + '"></div>' +
        '<form data-chat-form class="' + C.chatForm + '">' +
        '<button type="button" data-chat-mic aria-label="' + esc(t.mic) + '" class="' + C.chatMic + '">' + icon("Mic", "") + "</button>" +
        '<input data-chat-input type="text" maxlength="1000" autocomplete="off" placeholder="' + esc(t.placeholder) + '" class="' + C.chatInput + '" />' +
        '<button type="submit" data-chat-send aria-label="' + esc(t.send) + '" class="' + C.chatSend + '">' + icon("Send", "") + "</button>" +
        "</form></div>"
      );
    }

    function bubbleHTML(m) {
      if (m.role === "user") return '<div class="' + C.chatUser + '">' + esc(m.content) + "</div>";
      if (m.error) return '<div class="mr-auto max-w-[85%] rounded-lg bg-background border border-destructive/40 px-3 py-2 text-sm text-destructive">' + esc(m.content) + "</div>";
      return (
        '<div class="' + C.chatBot + '">' + formatBot(m.content) +
        (m.offline ? '<p class="text-xs text-muted-foreground mt-1">' + esc(ui().offlineLabel) + "</p>" : "") +
        "</div>"
      );
    }

    function renderMessages() {
      var box = mount.querySelector("[data-chat-messages]");
      if (!box) return;
      var html = '<div class="' + C.chatBot + '">' + formatBot(ui().greeting) + "</div>";
      html += state.messages.map(bubbleHTML).join("");
      var asked = state.messages.some(function (m) { return m.role === "user"; });
      if (!asked) {
        html += '<div class="flex flex-col items-start gap-2">' +
          ui().chips.map(function (q) {
            return '<div role="button" tabindex="0" data-chat-chip="' + esc(q) + '" class="' + C.chatChip + '">' + esc(q) + "</div>";
          }).join("") + "</div>";
      }
      if (state.busy) html += '<div class="' + C.chatBot + ' animate-pulse">...</div>';
      box.innerHTML = html;
      box.scrollTop = box.scrollHeight;
    }

    function updateControls() {
      var input = inputEl();
      var send = mount.querySelector("[data-chat-send]");
      var mic = mount.querySelector("[data-chat-mic]");
      if (input) input.disabled = state.busy;
      if (send) send.disabled = state.busy;
      if (mic) {
        mic.innerHTML = icon(state.listening ? "MicOff" : "Mic", "");
        mic.setAttribute("aria-label", state.listening ? ui().micStop : ui().mic);
        mic.setAttribute("aria-pressed", state.listening ? "true" : "false");
      }
    }

    function render(focus) {
      var input = inputEl();
      var draft = input ? input.value : "";
      mount.innerHTML = launcherHTML() + (state.open ? panelHTML() : "");
      if (!state.open) {
        if (focus) {
          var back = mount.querySelector(focus);
          if (back) back.focus();
        }
        return;
      }
      renderMessages();
      var fresh = inputEl();
      fresh.value = draft;
      updateControls();
      if (focus === "input") fresh.focus();
      else if (focus) {
        var target = mount.querySelector(focus);
        if (target) target.focus();
      }
    }

    function setOpen(open) {
      state.open = open;
      if (!open) {
        stopListening();
        render('[data-chat-toggle]');
      } else {
        render("input");
      }
    }

    function resolveLanguage(text) {
      if (state.language === "ta" || state.language === "en") return state.language;
      return hasTamil(text) ? "ta" : "en";
    }

    function pushError(text) {
      state.messages.push({ role: "assistant", content: text, error: true });
    }

    async function send(raw) {
      var text = String(raw || "").trim();
      if (!text || state.busy) return;

      // Only successful turns go back to the server as conversation history.
      var history = state.messages
        .filter(function (m) { return !m.error && !m.offline && !m.failed; })
        .slice(-10)
        .map(function (m) { return { role: m.role, content: m.content }; });

      var userMessage = { role: "user", content: text };
      state.messages.push(userMessage);
      state.busy = true;
      renderMessages();
      updateControls();

      var lang = resolveLanguage(text);
      var strings = CHAT_UI[lang];
      var controller = new AbortController();
      var timeout = setTimeout(function () { controller.abort(); }, 30000);

      try {
        var response = await fetch(chatEndpoint(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, history: history, language: state.language }),
          signal: controller.signal
        });
        if (response.ok) {
          var data = await response.json();
          state.messages.push({ role: "assistant", content: data.reply });
        } else {
          userMessage.failed = true;
          pushError(response.status === 429 ? strings.errRate : response.status === 503 ? strings.errConfig : strings.errServer);
        }
      } catch (err) {
        // Server not reachable: use the small built-in Tamil answer list when it knows the question.
        userMessage.failed = true;
        var local = hasTamil(text) ? answerFor(text, null) : null;
        if (local) state.messages.push({ role: "assistant", content: local, offline: true });
        else pushError(strings.errOffline);
      } finally {
        clearTimeout(timeout);
        state.busy = false;
        renderMessages();
        updateControls();
        var input = inputEl();
        if (input) input.focus();
      }
    }

    function stopListening() {
      if (recognition && state.listening) {
        try { recognition.stop(); } catch (e) { /* already stopped */ }
      }
      state.listening = false;
    }

    function toggleMic() {
      if (state.listening) {
        stopListening();
        updateControls();
        return;
      }
      if (!Recognition) {
        pushError(ui().noMic);
        renderMessages();
        return;
      }
      var input = inputEl();
      var heard = false;
      recognition = new Recognition();
      recognition.lang = state.language === "en" ? "en-IN" : "ta-IN";
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.onresult = function (event) {
        heard = true;
        input.value = event.results[event.resultIndex][0].transcript;
      };
      recognition.onerror = function () { heard = false; };
      recognition.onend = function () {
        state.listening = false;
        updateControls();
        if (heard && input && input.value.trim()) {
          var spoken = input.value;
          input.value = "";
          send(spoken);
        }
      };
      try {
        recognition.start();
        state.listening = true;
      } catch (e) {
        state.listening = false;
      }
      updateControls();
    }

    mount.addEventListener("click", function (event) {
      var el = event.target;
      if (el.closest("[data-chat-toggle]")) return setOpen(!state.open);
      if (el.closest("[data-chat-close]")) return setOpen(false);
      var lang = el.closest("[data-lang]");
      if (lang) {
        stopListening();
        state.language = lang.getAttribute("data-lang");
        return render('[data-lang="' + state.language + '"]');
      }
      var chip = el.closest("[data-chat-chip]");
      if (chip) return send(chip.getAttribute("data-chat-chip"));
      if (el.closest("[data-chat-mic]")) return toggleMic();
    });

    mount.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = inputEl();
      if (!input) return;
      var value = input.value;
      input.value = "";
      send(value);
    });

    mount.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && state.open) {
        setOpen(false);
      } else if ((event.key === "Enter" || event.key === " ") && event.target.hasAttribute && event.target.hasAttribute("data-chat-chip")) {
        event.preventDefault();
        send(event.target.getAttribute("data-chat-chip"));
      }
    });

    render();
  }

  /* ------------------------------------------------------------------ *
   * Wire everything up
   * ------------------------------------------------------------------ */
  document.querySelectorAll("[data-tabs]").forEach(initTabs);
  document.querySelectorAll("[data-voice]").forEach(createVoice);
  document.querySelectorAll("[data-crop]").forEach(createCrop);
  document.querySelectorAll("[data-weather]").forEach(createWeather);
  document.querySelectorAll("[data-market]").forEach(createMarket);
  document.querySelectorAll("[data-chat]").forEach(createChat);

  var mainVoice = voices.filter(function (v) { return v.el.hasAttribute("data-main-voice"); })[0] || voices[0];

  // Hero buttons: scroll to a section (the first one also starts listening)
  document.querySelectorAll("[data-scroll-to]").forEach(function (button) {
    button.addEventListener("click", function () {
      var startVoice = button.hasAttribute("data-start-voice");
      if (startVoice && mainVoice) mainVoice.start(); // start inside the click so the browser allows the mic prompt
      scrollToId(button.getAttribute("data-scroll-to"));
    });
  });

  // Sample questions: click one to see the assistant answer it
  document.querySelectorAll("[data-question]").forEach(function (chip) {
    function ask() {
      if (!mainVoice) return;
      mainVoice.ask(chip.getAttribute("data-question"));
      mainVoice.el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    }
    chip.addEventListener("click", ask);
    chip.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        ask();
      }
    });
  });
})();
