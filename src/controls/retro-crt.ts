import { html, css } from "lit";
import { customElement } from "lit/decorators.js";
import { RetroControlBase } from "./retro-control-base.js";
import type { CrtConfig } from "../types.js";

/**
 * Two-style label: "etched" (engraved into the metal panel) or "dymo"
 * (embossed black tape with white letters). Used by every control.
 */
@customElement("retro-crt")
export class RetroCrt extends RetroControlBase {
  declare config: CrtConfig;

  static styles = css`
    :host {
      display: inline-block;
      max-width: 100%;
    }

    #switch + .switch-label {
      background: #444;
      background-image: radial-gradient(circle at left top, rgb(36.6666666667%, 36.6666666667%, 36.6666666667%), rgb(16.6666666667%, 16.6666666667%, 16.6666666667%));
      box-shadow: -0.1rem -0.1rem 0 rgb(36.6666666667%, 36.6666666667%, 36.6666666667%), 0.1rem 0.1rem 0 rgb(16.6666666667%, 16.6666666667%, 16.6666666667%), 0 0 0 0.2rem #111111, 0.1rem 0.1rem 0 0.2rem #444;
    }

    #switch + .switch-label:after {
      background:
        radial-gradient(
          circle at 32% 28%,
          color-mix(in srgb, var(--ind-color, var(--retro-primary)), white 25%) 0%,
          var(--ind-color, var(--retro-primary)) 55%,
          color-mix(in srgb, var(--ind-color, var(--retro-primary)), black 45%) 100%);
          filter: brightness(0.35) saturate(0.85);
          box-shadow:
            inset 0 0.05em 0.1em rgba(0, 0, 0, 0.4),
            inset 0 -0.04em 0.06em rgba(255, 255, 255, 0.2),
            0 0.05em 0.1em rgba(0, 0, 0, 0.5);
          transition: filter 120ms ease-out, box-shadow 120ms ease-out;
    }

    #switch:checked + .switch-label,
    #switch:active + .switch-label {
      box-shadow: -0.1rem -0.1rem 0 rgb(16.6666666667%, 16.6666666667%, 16.6666666667%), 0.1rem 0.1rem 0 rgb(36.6666666667%, 36.6666666667%, 36.6666666667%), 0 0 0 0.2rem #111111, 0.1rem 0.1rem 0 0.2rem #444;
    }
    #switch:checked + .switch-label:after,
    #switch:active + .switch-label:after {
      filter: brightness(1.05) saturate(1);
      box-shadow:
        inset 0 0.05em 0.1em rgba(0, 0, 0, 0.25),
        inset 0 -0.04em 0.06em rgba(255, 255, 255, 0.35),
        0 0 0.4em var(--ind-color, var(--retro-primary)),
        0 0 1em var(--ind-soft, var(--retro-primary-dim));
    }

    .scanlines {
      position: relative;
      overflow: hidden;
    }

    .scanlines:before, .scanlines:after {
      display: block;
      pointer-events: none;
      content: "";
      position: absolute;
    }

    .scanlines:before {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 0.2rem;
      z-index: 2147483649;
      opacity: 0.75;
    }

    .scanlines:after {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      z-index: 2147483648;
    }

    #switch ~ .screen {
      background: #111;
    }

    #switch ~ .screen.scanlines:before, #switch ~ .screen.scanlines:after {
      animation: none;
    }

    #switch ~ .screen > .contents {
      animation: crt-power-off 0.55s forwards ease-in-out;
    }

    #switch:checked ~ .screen.scanlines:before {
      background: rgba(0, 0, 0, 0.25);
      animation: scan-moving 6s linear infinite;
    }

    #switch:checked ~ .screen.scanlines:after {
      background: linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.25) 51%);
      background-size: 100% 0.4rem;
      animation: scan-crt 1s steps(60) infinite;
    }

    #switch:checked ~ .screen > .contents {
      animation: crt-power-on 4s forwards linear;
    }

    @keyframes scan-moving {
      0% {
        transform: translate3d(0, 100vh, 0);
      }
    }

    @keyframes scan-crt {
      0% {
        background-position: 0 50%;
      }
    }

    @keyframes blink {
      to {
        visibility: hidden;
      }
    }

    @keyframes crt-power-on {
      0% {
        transform: scale(1, 0.8) translate3d(0, 0, 0);
        filter: brightness(30);
        opacity: 1;
      }
      3.5% {
        transform: scale(1, 0.8) translate3d(0, 100%, 0);
      }
      3.6% {
        transform: scale(1, 0.8) translate3d(0, -100%, 0);
      }
      9% {
        transform: scale(1.3, 0.6) translate3d(0, 100%, 0);
      }
      11% {
        transform: scale(1, 1) translate3d(0, 0, 0);
        filter: contrast(0) brightness(0);
        opacity: 0;
      }
      100% {
        transform: scale(1, 1) translate3d(0, 0, 0);
        filter: contrast(1) brightness(1.2) saturate(1.3);
        opacity: 1;
      }
    }

    @keyframes crt-power-off {
      0% {
        transform: scale(1, 1.3) translate3d(0, 0, 0);
        filter: brightness(1);
        opacity: 1;
      }
      60% {
        transform: scale(1.3, 0.001) translate3d(0, 0, 0);
        filter: brightness(10);
      }
      100% {
        transform: scale(0, 0.0001) translate3d(0, 0, 0);
        filter: brightness(50);
      }
    }

    html {
      font-size: 62.5%;
    }

    body {
      margin: 0;
      padding: 2rem;
      background: #000;
      color: #fff;
      font-size: 2.4rem;
      font-family: "VT323", "Courier New", monospace;
      font-weight: normal;
      text-shadow: 0 0 0.08em white, -0.08em 0 0.08em aqua, 0.08em 0 0.08em fuchsia;
    }

    .container {
      display: flex;
      flex-direction: column-reverse;
      width: 100%;
      max-width: 80rem;
      margin: 0 auto;
    }

    .screen {
      position: relative;
      padding-top: 75%;
      background-color: #333;
      width: 100%;
      height: 0;
      box-sizing: content-box;
      clip-path: url(#crtPath);
      text-transform: uppercase;
    }

    .screen .contents {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      padding: 4rem;
      background-color: #333;
      box-sizing: border-box;
    }
    @media (min-width: 30rem) {
      .screen .contents {
        padding: 5rem;
        font-size: 3rem;
      }
      .screen footer {
        padding-top: 2em;
      }
    }
    @media (min-width: 45rem) {
      .screen .contents {
        padding: 6rem;
        font-size: 3.6rem;
      }
      .screen footer {
        padding-top: 4em;
      }
    }

    #switch {
      display: none;
    }

    .switch-label {
      align-self: flex-end;
      position: relative;
      display: inline-block;
      margin: 1rem 1rem 0 0;
      width: 4rem;
      height: 4rem;
      border-radius: 50%;
      font-family: sans-serif;
      font-size: 1rem;
      font-weight: normal;
      line-height: 1;
      text-shadow: 0.1rem 0.1rem 0 rgba(255, 255, 255, 0.4);
      color: #444;
      cursor: pointer;
    }
    .switch-label:after {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-5rem, -50%);
      content: "";
      display: block;
      border-radius: 50%;
      height: 0.7rem;
      width: 0.7rem;
    }
    .switch-label span {
      position: absolute;
      top: 5rem;
      left: 0;
      width: 100%;
      text-align: center;
    }
  `;

  render() {
    //const s = this.stateObj;
    //if (!s) return null;

    //const src = this.config.attribute ? s.attributes?.[this.config.attribute] : s.state;

    console.dir(this.stateObj);

    return html`
        <div style="width: ${this.config.width}; height: ${this.config.height}; overflow: hidden;">
            <div class="container">
                <input type="checkbox" id="switch" checked>
                <label for="switch" class="switch-label"></label>
                <div class="screen scanlines">
                    <ha-camera-stream
                        .hass=${this.hass}
                        .stateObj=${this.stateObj}
                        .muted=true
                        data-audio-muted=true
                        style="display: block; position: absolute; top: 0; height: 100%"
                    ></ha-camera-stream>
                </div>
            </div>

            <svg height="0" width="0" viewBox="0 0 93.88 76.19">
            <clipPath id="crtPath" clipPathUnits="objectBoundingBox" transform="scale(0.01065 0.01312)">
                <path d="M47.78.5c11.65,0,38,.92,41.81,4,3.59,3,3.79,22.28,3.79,34.19,0,11.67-.08,27.79-3.53,31.24S60.3,75.69,47.78,75.69c-11.2,0-39.89-1.16-44-5.27S.57,52.42.57,38.73.31,8.56,4,4.88,34.77.5,47.78.5Z" />
            </clipPath>
            </svg>
        </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "retro-crt": RetroCrt;
  }
}
