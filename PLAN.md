# Rencana Kerja: Best Flight Game (`AERO VANGUARD`)

## Target & Batasan Kompetisi
- Game penerbangan 3D statis offline (`game/`), nol request jaringan, ≤ 993 berkas, ≤ 48 MiB.
- Deterministik: dua kali eksekusi `main.ts` harus menghasilkan byte identik di `/output`.
- 4 screenshot (≤ 256 KiB, ≤ 1280×480 px) & struktur modul/deklarasi rapi untuk penilaian AI judge.

## Milestone Kerja (Commit Tiap Milestone)
1. **Fondasi & Dunia 3D**: Bangun mesin render 3D (WebGL/Canvas offline) + terrain kanyon/kepulauan, laut, awan volumetrik, dan pencahayaan atmosfer deterministik.
2. **Fisika & Kontrol Pesawat**: Implementasi aerodinamika (pitch, roll, yaw, lift, drag, stall, afterburner), kontrol keyboard/mouse, serta kamera chase & kokpit.
3. **Misi, Pertempuran & Audio**: Tambah cincin navigasi, target udara/darat, autocannon & lock-on missile, sistem kombo/skor, partikel, dan audio sintetis Web Audio API.
4. **HUD & Alur Permainan**: Tambah HUD penerbangan (artificial horizon, radar, airspeed, altimeter, indikator target), layar judul, jeda, debrief, serta preset `?shot=...&seed=1`.
5. **Screenshot & Verifikasi Gate**: Hasilkan 4 screenshot tajam (`1-title.jpg` s.d. `4-debrief.jpg`), uji `MAKEFUN_OUTPUT_DIR=out node main.ts` 2× untuk cek determinisme, ukuran, dan `dossier.json`.

## Daftar Berkas yang Akan Dibuat / Diperbarui
- `game/index.html` *(perbarui)* — Entry point offline + canvas penuh & import map lokal bila perlu.
- `game/styles.css` *(baru)* — Tata letak layar judul, HUD overlay, dan layar debrief.
- `game/src/config.js` *(perbarui)* — Konstanta fisika pesawat, warna atmosfer, dan parameter misi.
- `game/src/random.js` *(perbarui)* — PRNG deterministik untuk dunia, awan, dan spawn target.
- `game/src/input.js` *(perbarui)* — Kontrol keyboard/mouse (pitch/roll/yaw, throttle, fire, camera).
- `game/src/flight.js` *(baru)* — Simulasi aerodinamika 6-DoF, stall, G-force, dan afterburner.
- `game/src/terrain.js` *(baru)* — Generator medan kanyon/pulau, laut, awan, dan landasan pacu.
- `game/src/missions.js` *(baru)* — Mode misi (cincin checkpoint, drone musuh, radar tower, skor).
- `game/src/weapons.js` *(baru)* — Autocannon, lock-on missile, proyektil, dan deteksi tumbukan.
- `game/src/renderer.js` *(baru)* — Renderer 3D pesawat, medan, langit, contrails, dan ledakan.
- `game/src/hud.js` *(baru)* — Artificial horizon, kompas, radar mini, altimeter, dan target reticle.
- `game/src/audio.js` *(baru)* — Sintesis Web Audio (turbin jet, angin, lock tone, tembakan, ledakan).
- `game/src/shots.js` *(perbarui)* — Penyiapan adegan deterministik untuk 4 tangkapan layar.
- `game/src/main.js` *(perbarui)* — Loop simulasi utama, state machine (title/play/pause/end).
- `shots.json` *(perbarui)* — Konfigurasi 4 query screenshot (`title`, `canyon`, `combat`, `debrief`).
- `screenshots/1-title.jpg` *(baru)* — Cover: pesawat melintas di atas kepulauan saat senja + judul.
- `screenshots/2-canyon.jpg` *(baru)* — Aksi manuver berkecepatan tinggi melewati cincin di kanyon.
- `screenshots/3-combat.jpg` *(baru)* — Pertempuran udara dengan lock-on HUD, jejak misil, dan ledakan.
- `screenshots/4-debrief.jpg` *(baru)* — Ringkasan misi selesai dengan statistik, peringkat, dan replay.
