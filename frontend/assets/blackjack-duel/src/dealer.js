/**
 * dealer.js — Victoria, la croupière, dessinée en SVG (aucun fichier image).
 *
 * Tenue classique de croupière de salon : chemise blanche aux manches tenues par des
 * jarretières dorées, gilet noir, nœud papillon bordeaux, badge doré.
 * Son expression change avec l'attribut data-mood posé sur le conteneur :
 *   idle (sourire léger) · think (regarde les cartes) · happy (grand sourire) · sad (moue).
 */
(function (BJ) {
  'use strict';

  /** Une main posée à plat sur la table (doigts vers l'avant). */
  function hand(cx, flip) {
    const s = flip ? -1 : 1;
    return `<g transform="translate(${cx} 478) scale(${s} 1)">
      <path d="M-30 -4 C-32 -20 -12 -28 10 -26 C28 -24 38 -12 36 2 C34 16 18 22 -2 22 C-20 22 -30 12 -30 -4 Z" fill="url(#bjc-skin-hand)"/>
      <path d="M-4 -6 C-3 6 -3 14 -4 21 M7 -6 C8 6 8 14 7 21 M18 -6 C19 4 20 12 19 19" stroke="#c88e70" stroke-width="1.6" fill="none" opacity=".7"/>
      <path d="M-30 -2 C-36 4 -38 12 -32 16" stroke="#c88e70" stroke-width="1.6" fill="none" opacity=".6"/>
    </g>`;
  }

  BJ.dealerSVG = function () {
    return `
<svg class="bjc-dealer-svg" viewBox="0 0 600 510" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="bjc-skin" cx=".45" cy=".4" r=".7">
      <stop offset="0" stop-color="#f8dcc4"/><stop offset=".6" stop-color="#eebf9f"/><stop offset="1" stop-color="#c98d6c"/>
    </radialGradient>
    <linearGradient id="bjc-skin-neck" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c58a69"/><stop offset=".45" stop-color="#e9b99a"/><stop offset="1" stop-color="#e2ad8d"/>
    </linearGradient>
    <linearGradient id="bjc-skin-hand" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f2c8aa"/><stop offset="1" stop-color="#d49a7a"/>
    </linearGradient>
    <linearGradient id="bjc-hair" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#4a2a1d"/><stop offset=".5" stop-color="#2a160e"/><stop offset="1" stop-color="#140a06"/>
    </linearGradient>
    <linearGradient id="bjc-shirt" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#d8d4cc"/><stop offset=".3" stop-color="#ffffff"/>
      <stop offset=".7" stop-color="#f7f5f0"/><stop offset="1" stop-color="#cfcac0"/>
    </linearGradient>
    <linearGradient id="bjc-vest" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#050506"/><stop offset=".45" stop-color="#26262c"/>
      <stop offset=".55" stop-color="#26262c"/><stop offset="1" stop-color="#050506"/>
    </linearGradient>
    <linearGradient id="bjc-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff1b8"/><stop offset=".45" stop-color="#d9a93c"/><stop offset="1" stop-color="#8a6116"/>
    </linearGradient>
    <radialGradient id="bjc-iris" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#6b4a2a"/><stop offset=".7" stop-color="#3b2414"/><stop offset="1" stop-color="#1a0e06"/>
    </radialGradient>
    <filter id="bjc-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="bjc-blur-s" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2"/></filter>
  </defs>

  <!-- Ombre portée -->
  <ellipse cx="300" cy="330" rx="210" ry="190" fill="#000" opacity=".35" filter="url(#bjc-blur)"/>

  <!-- ===== Cheveux (arrière) et chignon ===== -->
  <ellipse cx="300" cy="56" rx="46" ry="38" fill="url(#bjc-hair)"/>
  <path d="M300 48 C318 40 336 48 340 62" stroke="#7a4a33" stroke-width="3" fill="none" opacity=".6"/>
  <path d="M232 140 C222 70 262 40 300 40 C342 40 378 70 368 140 C372 170 360 196 352 206 L248 206 C240 196 228 170 232 140 Z" fill="url(#bjc-hair)"/>

  <!-- ===== Bras (manches de chemise) ===== -->
  <path d="M150 318 C120 372 118 430 140 476 L208 476 C200 430 198 384 210 344 Z" fill="url(#bjc-shirt)"/>
  <path d="M450 318 C480 372 482 430 460 476 L392 476 C400 430 402 384 390 344 Z" fill="url(#bjc-shirt)"/>
  <!-- Jarretières de manche dorées -->
  <path d="M138 372 C158 380 186 382 206 376" stroke="url(#bjc-gold)" stroke-width="7" fill="none"/>
  <path d="M462 372 C442 380 414 382 394 376" stroke="url(#bjc-gold)" stroke-width="7" fill="none"/>
  <!-- Plis -->
  <path d="M160 420 C170 426 186 428 198 424 M156 446 C168 452 186 454 200 450" stroke="#c9c3b8" stroke-width="2" fill="none"/>
  <path d="M440 420 C430 426 414 428 402 424 M444 446 C432 452 414 454 400 450" stroke="#c9c3b8" stroke-width="2" fill="none"/>

  <!-- ===== Buste ===== -->
  <path d="M156 330 C166 282 214 258 300 254 C386 258 434 282 444 330 L404 486 L196 486 Z" fill="url(#bjc-shirt)"/>
  <!-- Gilet noir -->
  <path d="M200 296 C210 280 236 268 262 264 L300 380 L338 264 C364 268 390 280 400 296 L396 486 L204 486 Z" fill="url(#bjc-vest)"/>
  <path d="M262 264 L300 380 L338 264" stroke="#3b3b44" stroke-width="2" fill="none"/>
  <circle cx="300" cy="404" r="4.5" fill="url(#bjc-gold)"/><circle cx="300" cy="432" r="4.5" fill="url(#bjc-gold)"/>
  <circle cx="300" cy="460" r="4.5" fill="url(#bjc-gold)"/>
  <!-- Poche et badge -->
  <path d="M342 412 H388" stroke="#3b3b44" stroke-width="3"/>
  <rect x="330" y="372" width="70" height="22" rx="4" fill="url(#bjc-gold)"/>
  <text x="365" y="388" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#2a1a05">Victoria</text>
  <!-- Col de chemise -->
  <path d="M268 250 L292 284 L300 262 Z M332 250 L308 284 L300 262 Z" fill="#ffffff" stroke="#d6d0c5" stroke-width="1.5"/>

  <!-- ===== Cou ===== -->
  <path d="M276 196 C276 222 272 240 266 254 C286 266 314 266 334 254 C328 240 324 222 324 196 Z" fill="url(#bjc-skin-neck)"/>
  <!-- Nœud papillon bordeaux -->
  <path d="M300 266 L274 254 Q268 268 274 282 Z" fill="#7a1428"/>
  <path d="M300 266 L326 254 Q332 268 326 282 Z" fill="#7a1428"/>
  <rect x="293" y="259" width="14" height="14" rx="3" fill="#5a0e1e"/>

  <!-- ===== Visage ===== -->
  <g class="bjc-face">
    <!-- Oreilles et boucles d'oreilles -->
    <ellipse cx="240" cy="140" rx="10" ry="18" fill="#e2ad8d"/>
    <ellipse cx="360" cy="140" rx="10" ry="18" fill="#e2ad8d"/>
    <circle cx="240" cy="164" r="5" fill="url(#bjc-gold)"/><circle cx="360" cy="164" r="5" fill="url(#bjc-gold)"/>
    <!-- Visage -->
    <path d="M300 58 C346 58 362 98 360 136 C357 180 330 212 300 214 C270 212 243 180 240 136 C238 98 254 58 300 58 Z" fill="url(#bjc-skin)"/>
    <!-- Joues -->
    <ellipse cx="262" cy="160" rx="16" ry="9" fill="#e88e86" opacity=".35" filter="url(#bjc-blur-s)"/>
    <ellipse cx="338" cy="160" rx="16" ry="9" fill="#e88e86" opacity=".35" filter="url(#bjc-blur-s)"/>
    <!-- Sourcils -->
    <path d="M256 112 Q272 102 288 110" stroke="#3a2015" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M312 110 Q328 102 344 112" stroke="#3a2015" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- Yeux -->
    <g class="bjc-eye">
      <path d="M258 132 Q272 120 288 132 Q272 141 258 132 Z" fill="#fff"/>
      <circle class="bjc-iris" cx="273" cy="131" r="6.5" fill="url(#bjc-iris)"/>
      <circle cx="275" cy="129" r="1.8" fill="#fff"/>
      <path d="M255 131 Q272 117 291 130" stroke="#1a0e08" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    </g>
    <g class="bjc-eye">
      <path d="M312 132 Q328 120 342 132 Q328 141 312 132 Z" fill="#fff"/>
      <circle class="bjc-iris" cx="327" cy="131" r="6.5" fill="url(#bjc-iris)"/>
      <circle cx="329" cy="129" r="1.8" fill="#fff"/>
      <path d="M309 130 Q328 117 345 131" stroke="#1a0e08" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    </g>
    <!-- Nez -->
    <path d="M302 146 C300 156 296 162 297 165 C300 168 305 168 307 165" stroke="#c48868" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
    <!-- Bouches : une par humeur -->
    <g class="bjc-mouth bjc-mouth--idle">
      <path d="M280 184 Q290 177 300 181 Q310 177 320 184 Q310 186 300 186 Q290 186 280 184 Z" fill="#b02a40"/>
      <path d="M280 184 Q290 186 300 186 Q310 186 320 184 Q312 198 300 198 Q288 198 280 184 Z" fill="#c8384f"/>
      <path d="M292 191 Q300 194 308 191" stroke="#f08a98" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>
    <g class="bjc-mouth bjc-mouth--happy">
      <path d="M278 180 Q300 186 322 180 Q312 204 300 204 Q288 204 278 180 Z" fill="#8e1a2c"/>
      <path d="M282 182 Q300 188 318 182 L316 188 Q300 192 284 188 Z" fill="#fff"/>
    </g>
    <g class="bjc-mouth bjc-mouth--sad">
      <path d="M282 190 Q300 181 318 190 Q300 198 282 190 Z" fill="#c8384f"/>
    </g>
    <!-- Bouche qui parle : ouverte, elle s'ouvre et se ferme en boucle (animation CSS) -->
    <g class="bjc-mouth-open">
      <path d="M282 183 Q291 178 300 181 Q309 178 318 183 Q314 199 300 200 Q286 199 282 183 Z" fill="#c8384f"/>
      <path d="M286 185 Q300 183 314 185 Q310 195 300 196 Q290 195 286 185 Z" fill="#5a0f1c"/>
      <path d="M289 185 Q300 184 311 185 L309 188 Q300 189 291 188 Z" fill="#fff"/>
    </g>
    <!-- Mèche de cheveux sur le front -->
    <path d="M240 128 C236 76 270 52 304 52 C340 52 364 80 360 126 C350 98 330 80 304 82 C286 84 270 96 262 110 C256 100 246 108 240 128 Z" fill="url(#bjc-hair)"/>
    <path d="M262 74 C282 62 316 60 340 74" stroke="#6b3d28" stroke-width="3" fill="none" opacity=".6"/>
  </g>

  <!-- ===== Mains posées sur la table ===== -->
  ${hand(170, false)}${hand(430, true)}
</svg>`;
  };
})(window.BlackjackDuel = window.BlackjackDuel || {});
