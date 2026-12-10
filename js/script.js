:root {
  --bg: #fff;
  --fg: #0a0a0a;
  --mute: #6b6b6b;
  --soft: #f2f2f2;
  --line: #0a0a0a;
  --display: 'Archivo Black', 'Arial Black', Impact, sans-serif;
  --body: 'Inter', system-ui, sans-serif;
  --ease: cubic-bezier(.2, .7, .2, 1);
}

:root[data-theme=dark] {
  --bg: #0a0a0a;
  --fg: #fff;
  --mute: #a0a0a0;
  --soft: #161616;
  --line: #fff;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme=light]) {
    --bg: #0a0a0a;
    --fg: #fff;
    --mute: #a0a0a0;
    --soft: #161616;
    --line: #fff;
  }
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--fg);
  font: 17px/1.65 var(--body);
  -webkit-font-smoothing: antialiased;
  transition: background .3s, color .3s;
}

a {
  color: inherit;
}

img {
  max-width: 100%;
  display: block;
}

h1, h2, h3 {
  font-family: var(--display);
  font-weight: 400;
  line-height: 1;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: -.01em;
}

h2 {
  font-size: clamp(34px, 6vw, 72px);
  margin-bottom: 36px;
}

h3 {
  font-size: 24px;
}

p {
  margin: 0 0 12px;
}

.lead {
  font-size: clamp(18px, 2vw, 22px);
  max-width: 560px;
}

.sec {
  padding-top: 88px;
}

.small {
  color: var(--mute);
}

:focus-visible {
  outline: 3px solid var(--fg);
  outline-offset: 3px;
}

.skip {
  position: absolute;
  left: -999px;
  top: 8px;
  background: var(--fg);
  color: var(--bg);
  padding: 10px 16px;
  z-index: 2000;
}

.skip:focus {
  left: 8px;
}

[hidden] {
  display: none !important;
}

/* Navbar */
.site-nav {
  position: sticky;
  top: 0;
  z-index: 1030;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 2px solid var(--line);
  transition: padding .3s;
}

.site-nav.scrolled .navbar {
  padding-block: 8px;
}

.navbar {
  padding-block: 16px;
  padding-inline: .75rem;
  transition: padding .3s;
}

.logo {
  font: 20px/.95 var(--display);
  text-decoration: none;
  letter-spacing: -.01em;
}

.logo sup {
  font: 12px var(--body);
}

.nav-link {
  font-weight: 500;
  text-transform: uppercase;
  font-size: 14px;
  letter-spacing: .06em;
  color: var(--fg) !important;
  padding: 10px 14px !important;
  position: relative;
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 6px;
  height: 2px;
  background: var(--fg);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .3s var(--ease);
}

.nav-link:hover::after,
.nav-link.active::after {
  transform: scaleX(1);
}

.navbar-toggler {
  border: 2px solid var(--line);
  border-radius: 0;
  width: 48px;
  height: 48px;
  padding: 0;
}

.bars,
.bars::before {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--fg);
  margin: auto;
  position: relative;
}

.bars::before {
  content: "";
  position: absolute;
  top: -7px;
  left: 0;
  box-shadow: 0 14px 0 var(--fg);
}

.theme {
  width: 48px;
  height: 48px;
  border: 2px solid var(--line);
  background: none;
  color: var(--fg);
  font-size: 24px;
  line-height: 1;
  border-radius: 50%;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: transform .4s var(--ease);
}

.theme:hover {
  transform: rotate(180deg);
}

@media (max-width: 991px) {
  #menu {
    padding: 16px 0 24px;
  }
  #menu .d-flex {
    flex-wrap: wrap;
    margin-top: 12px;
  }
}

/* Tombol & Badge */
.zbtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 26px;
  font: 600 13px var(--body);
  text-transform: uppercase;
  letter-spacing: .1em;
  background: var(--fg);
  color: var(--bg);
  border: 2px solid var(--fg);
  border-radius: 999px;
  cursor: pointer;
  text-decoration: none;
  transition: background .25s, color .25s, transform .25s var(--ease);
}

.zbtn:hover {
  background: var(--bg);
  color: var(--fg);
  transform: translateY(-2px);
}

.zbtn.alt {
  background: var(--bg);
  color: var(--fg);
}

.zbtn.alt:hover {
  background: var(--fg);
  color: var(--bg);
}

.tag {
  display: inline-block;
  border: 2px solid var(--line);
  font: 600 12px var(--body);
  letter-spacing: .14em;
  padding: 6px 14px;
  border-radius: 999px;
}

.ulink {
  font-weight: 600;
  text-transform: uppercase;
  font-size: 14px;
  letter-spacing: .06em;
  text-decoration: none;
  border-bottom: 2px solid var(--fg);
}

/* Hero & Judul Utama */
.mega {
  font-size: clamp(40px, 8.4vw, 140px);
  line-height: .92;
  margin: 28px 0 24px;
  overflow-wrap: anywhere;
}

.ln {
  display: block;
  overflow: hidden;
  padding-bottom: .04em;
}

.ln > span {
  display: inline-block;
  transform: translateY(105%);
  animation: up 1s var(--ease) forwards;
}

.ln:nth-child(2) > span {
  animation-delay: .12s;
}

@keyframes up {
  to {
    transform: none;
  }
}

.mark {
  background: var(--fg);
  color: var(--bg);
  padding: 0 .12em;
}

.hero,
.pagehead {
  padding-top: 56px;
}

.hero-tiles {
  position: relative;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
  margin-top: 64px;
}

.hero-tiles .ph {
  height: clamp(240px, 38vw, 480px);
}

.burst {
  position: absolute;
  right: 24px;
  bottom: 24px;
  width: 136px;
  height: 136px;
  border-radius: 50%;
  background: var(--bg);
  color: var(--fg);
  border: 2px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font: 600 13px/1.2 var(--body);
  letter-spacing: .06em;
  animation: spin 14s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.ph {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: repeating-linear-gradient(135deg, #1a1a1a 0 14px, #262626 14px 28px);
  color: #fff;
}

.ph-l {
  position: relative;
  font: 600 12px var(--body);
  letter-spacing: .14em;
  background: #fff;
  color: #0a0a0a;
  padding: 5px 12px;
}

.hero-tiles .t2 {
  background: repeating-linear-gradient(135deg, #d9d9d9 0 14px, #ececec 14px 28px);
}

/* Marquee */
.marquee {
  margin-top: 72px;
  border-block: 2px solid var(--line);
  overflow: hidden;
  white-space: nowrap;
  font: clamp(28px, 5vw, 56px)/1 var(--display);
  padding: 18px 0;
}

.marquee div {
  display: inline-block;
  animation: run 28s linear infinite;
}

.marquee:hover div {
  animation-play-state: paused;
}

@keyframes run {
  to {
    transform: translateX(-50%);
  }
}

/* Statistik */
.stats {
  border: 2px solid var(--line);
}

.stat {
  padding: 36px;
  height: 100%;
  border-right: 2px solid var(--line);
  transition: background .3s, color .3s;
}

.stats > div:last-child .stat {
  border-right: 0;
}

.stat:hover {
  background: var(--fg);
  color: var(--bg);
}

.stat b {
  display: block;
  font: clamp(56px, 8vw, 104px)/1 var(--display);
  margin-bottom: 10px;
}

.stat.boxed {
  border: 2px solid var(--line);
  overflow-wrap: break-word;
  word-wrap: break-word;
}

.stat.boxed b {
  font-size: clamp(2rem, 3.6vw, 4.2rem) !important;
  line-height: 1.05 !important;
  margin-bottom: .75rem;
}

@media (max-width: 767px) {
  .stat {
    border-right: 0;
    border-bottom: 2px solid var(--line);
  }
}

/* Daftar Keunggulan */
.why-row {
  display: grid;
  grid-template-columns: 80px 1fr 1.4fr;
  gap: 24px;
  align-items: baseline;
  padding: 32px 16px;
  border-top: 2px solid var(--line);
  transition: background .3s, color .3s, padding .3s var(--ease);
}

.why-row:last-child {
  border-bottom: 2px solid var(--line);
}

.why-row:hover {
  background: var(--fg);
  color: var(--bg);
  padding-left: 32px;
}

.why-row span {
  font: 600 14px var(--body);
  letter-spacing: .1em;
}

.why-row h3 {
  font-size: clamp(32px, 5vw, 64px);
}

.why-row p {
  margin: 0;
}

@media (max-width: 767px) {
  .why-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }
}

/* Kartu Produk */
.item {
  border: 2px solid var(--line);
  background: var(--bg);
  display: flex;
  flex-direction: column;
  transition: transform .35s var(--ease);
}

.item:hover {
  transform: translateY(-6px);
}

.item .ph {
  aspect-ratio: 4/5;
  border-bottom: 2px solid var(--line);
}

.item:hover .ph {
  background-size: 140% 140%;
}

.col-sm-6:nth-child(even) .item .ph {
  background: repeating-linear-gradient(135deg, #333 0 14px, #444 14px 28px);
}

.col-sm-6:nth-child(3n) .item .ph {
  background: repeating-linear-gradient(135deg, #bdbdbd 0 14px, #d0d0d0 14px 28px);
}

.price {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--bg);
  color: var(--fg);
  font: 16px var(--display);
  padding: 6px 14px;
  border-radius: 999px;
  border: 2px solid var(--line);
}

.item-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.item-body h3 {
  font-size: 20px;
}

.item small {
  color: var(--mute);
}

.pill {
  align-self: flex-start;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .04em;
  border: 2px solid var(--line);
  border-radius: 999px;
  padding: 3px 12px;
  margin: 6px 0 10px;
}

.item-body .zbtn {
  margin-top: auto;
  width: 100%;
}

/* Bagian SDG & CTA */
.sdg,
.cta {
  background: var(--fg);
  color: var(--bg);
  padding: clamp(28px, 5vw, 64px);
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: center;
  justify-content: space-between;
}

.sdg > div:first-child {
  flex: 1 1 380px;
}

.sdg h2,
.cta h2 {
  margin-bottom: 16px;
}

.cta h2 {
  margin: 0;
}

.sdg .zbtn,
.cta .zbtn {
  background: var(--bg);
  color: var(--fg);
  border-color: var(--bg);
}

.sdg .zbtn:hover,
.cta .zbtn:hover {
  background: transparent;
  color: var(--bg);
}

.circles {
  display: flex;
  gap: 16px;
}

.circle {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 2px solid var(--bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 12px;
  padding: 0 16px;
  transition: transform .4s var(--ease);
}

.circle:hover {
  transform: scale(1.08) rotate(-6deg);
  background: var(--bg);
  color: var(--fg);
}

.circle b {
  font: 52px/1 var(--display);
}

/* Halaman Edukasi */
.calc {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 0;
  border: 2px solid var(--line);
}

.calc > div {
  padding: clamp(24px, 4vw, 48px);
}

.calc h2 {
  font-size: clamp(28px, 4vw, 48px);
}

.calc-out {
  background: var(--fg);
  color: var(--bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.calc-out b {
  font: clamp(56px, 8vw, 104px)/1 var(--display);
}

.calc-out small {
  margin-top: 12px;
  opacity: .8;
}

.calc label {
  font-weight: 600;
  display: block;
  margin: 12px 0 6px;
}

.form-range {
  height: 32px;
  accent-color: var(--fg);
}

.form-range::-webkit-slider-thumb {
  background: var(--fg);
  border-radius: 0;
  width: 24px;
  height: 24px;
  margin-top: -8px;
  border: 0;
}

.form-range::-moz-range-thumb {
  background: var(--fg);
  border-radius: 0;
  width: 24px;
  height: 24px;
  border: 0;
}

.form-range::-webkit-slider-runnable-track {
  background: var(--soft);
  border: 2px solid var(--line);
  height: 8px;
  border-radius: 0;
}

.form-range::-moz-range-track {
  background: var(--soft);
  border: 2px solid var(--line);
  height: 8px;
  border-radius: 0;
}

@media (max-width: 767px) {
  .calc {
    grid-template-columns: 1fr;
  }
}

.steps {
  counter-reset: s;
  border: 2px solid var(--line);
}

.steps li {
  counter-increment: s;
  padding: 28px;
  border-right: 2px solid var(--line);
  transition: background .3s, color .3s;
}

.steps li:last-child {
  border-right: 0;
}

.steps li:hover {
  background: var(--fg);
  color: var(--bg);
}

.steps li::before {
  content: "0" counter(s);
  display: block;
  font: 56px/1 var(--display);
  margin-bottom: 24px;
}

.steps h3 {
  margin-bottom: 10px;
}

@media (max-width: 991px) {
  .steps li {
    border-right: 0;
    border-bottom: 2px solid var(--line);
  }
}

.table-responsive {
  border: 2px solid var(--line);
}

table {
  width: 100%;
  min-width: 640px;
  border-collapse: collapse;
  color: var(--fg);
}

th, td {
  padding: 18px 22px;
  text-align: left;
  border-top: 2px solid var(--line);
}

thead th {
  font: 20px var(--display);
  border: 0;
  background: var(--fg);
  color: var(--bg);
  text-transform: uppercase;
}

tbody th {
  font-weight: 700;
}

tbody tr {
  transition: background .2s;
}

tbody tr:hover {
  background: var(--soft);
}

.accordion {
  --bs-accordion-bg: var(--bg);
  --bs-accordion-color: var(--fg);
  --bs-accordion-border-color: var(--line);
  --bs-accordion-border-radius: 0;
  --bs-accordion-inner-border-radius: 0;
  --bs-accordion-btn-focus-box-shadow: none;
  --bs-accordion-active-bg: var(--fg);
  --bs-accordion-active-color: var(--bg);
  --bs-accordion-border-width: 2px;
}

.accordion-button {
  font: clamp(22px, 3vw, 34px)/1.1 var(--display);
  text-transform: uppercase;
  padding: 24px;
}

.accordion-button:not(.collapsed)::after {
  filter: invert(1);
}

:root[data-theme=dark] .accordion-button::after {
  filter: invert(1);
}

:root[data-theme=dark] .accordion-button:not(.collapsed)::after {
  filter: none;
}

.accordion-body {
  font-size: 18px;
  padding: 24px;
}

/* Halaman Tentang */
.box {
  height: 100%;
  border: 2px solid var(--line);
  padding: clamp(24px, 3vw, 40px);
  transition: transform .35s var(--ease);
}

.box:hover {
  transform: translateY(-4px);
}

.box h3 {
  margin-bottom: 16px;
  font-size: 30px;
}

.box.invert {
  background: var(--fg);
  color: var(--bg);
}

.box ul {
  padding-left: 20px;
}

/* Filter Katalog */
.filter label {
  display: block;
  font: 600 12px var(--body);
  text-transform: uppercase;
  letter-spacing: .12em;
  margin-bottom: 6px;
}

.filter .form-select,
.filter .form-control {
  min-height: 48px;
  border: 2px solid var(--line);
  border-radius: 0;
  background-color: var(--bg);
  color: var(--fg);
  font-family: var(--body);
}

.empty {
  font: 28px var(--display);
  padding: 32px 0;
}

/* Footer */
footer {
  margin-top: 120px;
  border-top: 2px solid var(--line);
  padding: 48px 0 32px;
  overflow: hidden;
}

.foot-big {
  font-size: clamp(28px, 5vw, 76px) !important;
  line-height: 1 !important;
  white-space: normal !important;
  letter-spacing: -.02em;
  overflow-wrap: break-word;
}

.foot-links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 24px;
}

footer a {
  text-transform: uppercase;
  font-weight: 600;
  font-size: 14px;
  letter-spacing: .06em;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}

footer a:hover {
  text-decoration: underline;
}

/* Tas Belanja, Checkout & Modal */
.bag-panel {
  background: var(--bg);
  color: var(--fg);
  border-left: 2px solid var(--line);
  font-family: var(--body);
  width: min(500px, 100%);
}

.bag-panel .offcanvas-header {
  border-bottom: 2px solid var(--line);
}

.bag-panel h2 {
  font-size: 32px;
  margin: 0;
}

.bag-panel .btn-close,
.modal .btn-close {
  filter: none;
}

:root[data-theme=dark] .btn-close {
  filter: invert(1);
}

.bag-list {
  margin: 0;
  padding: 0;
}

.bag-list li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  padding: 16px 0;
  border-bottom: 2px solid var(--line);
}

.bag-list small {
  color: var(--mute);
}

.bag-list .rm {
  min-height: 44px;
  padding: 0 14px;
  background: none;
  border: 2px solid var(--line);
  color: var(--fg);
  font: 600 12px var(--body);
  text-transform: uppercase;
  letter-spacing: .08em;
  border-radius: 999px;
  cursor: pointer;
}

.bag-list .rm:hover {
  background: var(--fg);
  color: var(--bg);
}

.bag-foot {
  border-top: 2px solid var(--line);
  padding-top: 16px;
}

.bag-foot b {
  font: 26px var(--display);
}

.modal-content {
  background: var(--bg);
  color: var(--fg);
  border: 2px solid var(--line);
  border-radius: 0;
}

.modal-header,
.modal-footer {
  border-color: var(--line);
}

.modal-title {
  font-size: 26px;
}

.toast {
  background: var(--fg);
  color: var(--bg);
  border: 0;
  border-radius: 999px;
  font-weight: 500;
}

.chk-sec {
  border-top: 2px solid var(--line);
  padding-top: 14px;
  margin-top: 14px;
}

.chk-sec h3 {
  font: 600 12px var(--body);
  letter-spacing: .12em;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.chk-inp {
  width: 100%;
  min-height: 42px;
  padding: 8px 12px;
  border: 2px solid var(--line);
  border-radius: 0;
  background: var(--bg);
  color: var(--fg);
  font: 14px var(--body);
  margin-bottom: 8px;
}

.chk-inp:focus {
  outline: 2px solid var(--fg);
  outline-offset: 1px;
}

.chk-opts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.chk-opt {
  border: 2px solid var(--line);
  padding: 8px;
  cursor: pointer;
  display: block;
  transition: background .2s, color .2s;
}

.chk-opt:has(input:checked) {
  background: var(--fg);
  color: var(--bg);
}

.chk-opt input {
  display: none;
}

.chk-opt b {
  display: block;
  font: 600 12px var(--body);
  text-transform: uppercase;
}

.chk-opt small {
  font-size: 11px;
  opacity: .85;
}

.pay-opt {
  border: 2px solid var(--line);
  padding: 10px 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  transition: background .2s, color .2s;
}

.pay-opt:has(input:checked) {
  background: var(--fg);
  color: var(--bg);
}

.pay-opt input {
  accent-color: var(--fg);
  margin-right: 10px;
}

.pay-tag {
  font: 600 10px var(--body);
  letter-spacing: .1em;
  padding: 2px 8px;
  border: 1px solid currentColor;
  border-radius: 999px;
}

.promo-row {
  display: flex;
  gap: 8px;
}

.promo-row .chk-inp {
  margin-bottom: 0;
  text-transform: uppercase;
}

.promo-row .zbtn {
  min-height: 42px;
  padding: 0 16px;
}

.pg-box {
  border: 2px solid var(--line);
  padding: 20px;
  text-align: center;
  background: var(--soft);
  margin: 14px 0;
}

.pg-va {
  font: 28px/1.1 var(--display);
  letter-spacing: .04em;
  margin: 8px 0;
}

.pg-timer {
  display: inline-block;
  background: var(--fg);
  color: var(--bg);
  font: 600 13px var(--body);
  padding: 4px 12px;
  border-radius: 999px;
  letter-spacing: .08em;
}

.pg-qr {
  width: 170px;
  height: 170px;
  margin: 10px auto;
  border: 2px solid var(--line);
  padding: 6px;
  background: #fff;
}

.qty-box {
  display: inline-flex;
  align-items: center;
  border: 2px solid var(--line);
  margin-top: 6px;
}

.qty-box button {
  width: 30px;
  height: 30px;
  border: 0;
  background: none;
  color: var(--fg);
  font-weight: 700;
  cursor: pointer;
}

.qty-box button:hover {
  background: var(--fg);
  color: var(--bg);
}

.qty-box span {
  padding: 0 10px;
  font: 600 13px var(--body);
}

/* Animasi Scroll */
.js .rv {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity .8s var(--ease), transform .8s var(--ease);
  transition-delay: var(--d, 0ms);
}

.js .rv.in {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  .ln > span {
    animation: none;
    transform: none;
  }
  .marquee div,
  .burst {
    animation: none;
  }
  .js .rv {
    opacity: 1;
    transform: none;
    transition: none;
  }
  * {
    transition-duration: .01ms !important;
  }
}