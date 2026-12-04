/**
 * music.js — Musique d'ambiance jazz lounge, composée et jouée par le navigateur (Web Audio API).
 *
 * Aucun fichier audio : les notes sont générées en direct par ce code, écrit pour le jeu.
 * Il n'y a donc aucun droit d'auteur à gérer.
 *
 * Contenu de la boucle (16 mesures, 76 battements par minute) :
 *  - accords de piano électrique doux (Fa majeur : Fmaj7 · Dm7 · Gm7 · C7, puis Am7 · D7 · Gm7 · C7) ;
 *  - contrebasse qui marche sur les temps ;
 *  - balais sur les temps 2 et 4 ;
 *  - quelques notes de mélodie au hasard dans la gamme, pour que la boucle ne soit jamais identique.
 * Le volume général est très bas (fond sonore) et passe par un filtre qui adoucit les aigus.
 */
(function (BJ) {
  'use strict';

  const BPM = 76;
  const BEAT = 60 / BPM;
  const VOLUME = 0.05; // volume général : bas, pour rester en fond

  /** Note MIDI → fréquence (69 = La 440 Hz). */
  const hz = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

  /** Grille d'accords : chaque accord dure 2 mesures (8 temps). [basse, notes de l'accord] */
  const CHORDS = [
    [41, [57, 60, 64, 65]], // Fmaj7
    [38, [57, 60, 62, 65]], // Dm7
    [43, [58, 62, 65, 67]], // Gm7
    [36, [58, 60, 64, 67]], // C7
    [45, [55, 60, 64, 67]], // Am7
    [38, [54, 57, 60, 62]], // D7
    [43, [58, 62, 65, 67]], // Gm7
    [36, [58, 60, 64, 67]], // C7
  ];
  /** Gamme de Fa majeur pentatonique pour la mélodie. */
  const MELODY = [72, 74, 76, 79, 81, 84];

  class Music {
    constructor(sound, storageKey = 'bjduel-music') {
      this.sound = sound;               // on réutilise le contexte audio des effets sonores
      this.storageKey = storageKey;
      let saved = null;
      try { saved = localStorage.getItem(storageKey); } catch (e) { /* ignoré */ }
      this.enabled = saved !== 'off';
      this.playing = false;
    }

    toggle() {
      this.enabled = !this.enabled;
      try { localStorage.setItem(this.storageKey, this.enabled ? 'on' : 'off'); } catch (e) { /* ignoré */ }
      if (this.enabled) this.start(); else this.stop();
      return this.enabled;
    }

    /** Démarre la musique (les navigateurs exigent un clic de l'utilisateur avant tout son). */
    start() {
      if (!this.enabled || this.playing) return;
      const ctx = this.sound.context();
      if (!ctx) return;
      this.ctx = ctx;
      this.out = ctx.createGain();
      this.out.gain.setValueAtTime(0, ctx.currentTime);
      this.out.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + 3); // fondu d'entrée
      const soft = ctx.createBiquadFilter();
      soft.type = 'lowpass';
      soft.frequency.value = 2200;
      this.out.connect(soft).connect(ctx.destination);
      this.playing = true;
      this.step = 0;
      this.nextTime = ctx.currentTime + 0.1;
      // Planification en avance : toutes les 100 ms, on prépare les notes des 0,5 s suivantes.
      this.timer = setInterval(() => this.schedule(), 100);
    }

    stop() {
      if (!this.playing) return;
      clearInterval(this.timer);
      const t = this.ctx.currentTime;
      this.out.gain.cancelScheduledValues(t);
      this.out.gain.setValueAtTime(this.out.gain.value, t);
      this.out.gain.linearRampToValueAtTime(0, t + 0.6); // fondu de sortie
      const out = this.out;
      setTimeout(() => out.disconnect(), 800);
      this.playing = false;
    }

    schedule() {
      while (this.nextTime < this.ctx.currentTime + 0.5) {
        this.playBeat(this.step, this.nextTime);
        this.nextTime += BEAT;
        this.step = (this.step + 1) % (CHORDS.length * 8);
      }
    }

    /** Un temps de musique. */
    playBeat(step, t) {
      const [bass, notes] = CHORDS[Math.floor(step / 8)];
      const beat = step % 4;
      // Accord de piano au début de chaque mesure, puis un rappel léger "en retard" (swing).
      if (beat === 0) notes.forEach((n, i) => this.piano(hz(n), t + i * 0.015, BEAT * 3.6, 0.22));
      if (beat === 2 && Math.random() < 0.5) notes.slice(1).forEach((n) => this.piano(hz(n), t + BEAT * 0.66, BEAT * 1.2, 0.12));
      // Contrebasse : fondamentale, quinte, octave, approche chromatique.
      const walk = [bass, bass + 7, bass + 12, bass + 11][beat];
      this.bassNote(hz(walk), t, BEAT * 0.9);
      // Balais sur les temps 2 et 4.
      if (beat === 1 || beat === 3) this.brush(t);
      // Mélodie : quelques notes au hasard.
      if (Math.random() < 0.3) {
        const n = MELODY[Math.floor(Math.random() * MELODY.length)];
        this.piano(hz(n), t + (Math.random() < 0.5 ? 0 : BEAT * 0.66), BEAT * 1.5, 0.16);
      }
    }

    /** Piano électrique : sinus + harmonique douce, attaque rapide, longue extinction. */
    piano(freq, t, duration, volume) {
      const ctx = this.ctx;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(volume, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      gain.connect(this.out);
      [[1, 1], [2, 0.25], [3, 0.06]].forEach(([mult, level]) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.frequency.value = freq * mult;
        g.gain.value = level;
        osc.connect(g).connect(gain);
        osc.start(t);
        osc.stop(t + duration);
      });
    }

    /** Contrebasse : triangle grave, note courte et ronde. */
    bassNote(freq, t, duration) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.5, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      osc.connect(gain).connect(this.out);
      osc.start(t);
      osc.stop(t + duration);
    }

    /** Balai sur la caisse claire : bruit filtré très court. */
    brush(t) {
      const ctx = this.ctx;
      const len = Math.floor(ctx.sampleRate * 0.12);
      const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
      const src = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      filter.type = 'highpass';
      filter.frequency.value = 3000;
      gain.gain.value = 0.12;
      src.buffer = buffer;
      src.connect(filter).connect(gain).connect(this.out);
      src.start(t);
    }
  }

  BJ.Music = Music;
})(window.BlackjackDuel = window.BlackjackDuel || {});
