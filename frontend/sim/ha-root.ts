// A stand-in for Home Assistant's dashboard frame (`hui-root`): a fixed
// header over the page, as tall as the real one. Below 870 px, with more than
// one view, Home Assistant puts the view tabs in a second header row, so the
// header is 56 + 54 px and the safe area of the phone.

const TOOLBAR = 56;
const TAB_BAR = 54;
const NARROW = 870;

class FakeHuiRoot extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `
      <style>
        :host { display: block; }
        .header { position: fixed; top: 0; left: 0; right: 0; z-index: 4; padding-top: env(safe-area-inset-top);
          background: #1c1c1c; color: #eee; font: 600 18px system-ui, sans-serif; }
        .toolbar { height: ${TOOLBAR}px; display: flex; align-items: center; padding: 0 16px; box-sizing: border-box; }
        .tab-bar { display: none; height: ${TAB_BAR}px; align-items: center; justify-content: space-around; font-size: 13px; color: #aaa; }
        .tab-bar .on { color: #fff; border-bottom: 2px solid #4f8cff; padding: 16px 4px; }
        .view { padding-top: calc(${TOOLBAR}px + env(safe-area-inset-top)); }
        @media (max-width: ${NARROW - 1}px) {
          .tab-bar { display: flex; }
          .view { padding-top: calc(${TOOLBAR + TAB_BAR}px + env(safe-area-inset-top)); }
        }
      </style>
      <div class="header">
        <div class="toolbar">Home Assistant</div>
        <div class="tab-bar"><span>Home</span><span>Media</span><span class="on">Camera Hub</span><span>Garden</span><span>Pet</span></div>
      </div>
      <div class="view"><slot></slot></div>`;
  }
}

customElements.define("hui-root", FakeHuiRoot);
