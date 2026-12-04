/**
 * sound.js — Petits sons de casino générés par le navigateur (Web Audio API).
 *
 * Aucun fichier audio à télécharger : chaque son est synthétisé en quelques lignes.
 * Les sons sont courts (< 1 s) et peuvent être coupés à tout moment (bouton ou touche S),
 * le choix est mémorisé.
 */
(function (BJ) {
  'use strict';

  class Sound {
    constructor(storageKey = 'bjduel-sound') {
      this.storageKey = storageKey;
      let saved = null;
      try { saved = localStorage.getItem(storageKey); } catch (e) { /* ignoré */ }
      this.enabled = saved !== 'off';
      this.ctx = null;
    }

    toggle() {
      this.enabled = !this.enabled;
      try { localStorage.setItem(this.storageKey, this.enabled ? 'on' : 'off'); } catch (e) { /* ignoré */ }
      return this.enabled;
    }

    /** Le contexte audio n'est créé qu'après une action de l'utilisateur (règle des navigateurs). */
    context() {
      if (!this.ctx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        this.ctx = new Ctx();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    }

    /** Joue une note simple. */
    tone(freq, duration, { type = 'sine', delay = 0, volume = 0.15 } = {}) {
      const ctx = this.context();
      if (!ctx) return;
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(volume, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + duration);
    }

    /** Bruit blanc très court : le "fffft" d'une carte qu'on pose. */
    noise(duration = 0.08, delay = 0) {
      const ctx = this.context();
      if (!ctx) return;
      const buffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      gain.gain.value = 0.12;
      src.buffer = buffer;
      src.connect(gain).connect(ctx.destination);
      src.start(ctx.currentTime + delay);
    }

    /** Catalogue des sons du jeu. */
    play(name, delay = 0) {
      if (!this.enabled) return;
      switch (name) {
        case 'card': this.noise(0.07, delay); break;
        case 'chip': this.tone(1800, 0.05, { type: 'triangle', delay }); this.tone(2400, 0.05, { type: 'triangle', delay: delay + 0.04 }); break;
        case 'win': [523, 659, 784].forEach((f, i) => this.tone(f, 0.18, { type: 'triangle', delay: delay + i * 0.1 })); break;
        case 'lose': this.tone(220, 0.3, { type: 'sawtooth', delay, volume: 0.06 }); this.tone(165, 0.4, { type: 'sawtooth', delay: delay + 0.2, volume: 0.06 }); break;
        case 'push': this.tone(440, 0.15, { delay }); break;
        case 'jackpot': [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.tone(f, 0.15, { type: 'square', delay: delay + i * 0.09, volume: 0.07 })); break;
        case 'shuffle': for (let i = 0; i < 6; i++) this.noise(0.04, delay + i * 0.05); break;
        default: break;
      }
    }
  }

  BJ.Sound = Sound;
})(window.BlackjackDuel = window.BlackjackDuel || {});
