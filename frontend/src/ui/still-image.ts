import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import { tokens } from "../styles";
import { defineElement } from "../define";

// A camera still that shows "No picture" instead of the browser's broken
// image when it does not load. The next refresh gives a new URL, which
// tries again. Size and place it as an <img>; `--ch-still-fit` sets the
// object-fit (default fill).
export class StillImage extends LitElement {
  static override properties = {
    src: { attribute: false },
    lazy: { type: Boolean },
    failed: { state: true },
  };

  declare src: string | undefined;
  declare lazy: boolean;
  declare failed: boolean;

  constructor() {
    super();
    this.lazy = false;
    this.failed = false;
  }

  override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("src")) this.failed = false;
  }

  override render() {
    if (!this.src || this.failed) {
      return this.failed ? html`<span class="none"><ha-icon icon="mdi:image-off-outline"></ha-icon>No picture</span>` : nothing;
    }
    return html`<img
      src=${this.src}
      alt=""
      draggable="false"
      loading=${this.lazy ? "lazy" : "eager"}
      @error=${() => (this.failed = true)}
    />`;
  }

  static override styles = [
    tokens,
    css`
      :host {
        display: block;
      }
      img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: var(--ch-still-fit, fill);
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
      }
      .none {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        width: 100%;
        height: 100%;
        background: var(--ch-surface-raised);
        color: var(--ch-text-secondary);
        font-size: 12px;
        font-weight: 600;
        --mdc-icon-size: 22px;
      }
    `,
  ];
}

defineElement("camera-hub-still", StillImage);
