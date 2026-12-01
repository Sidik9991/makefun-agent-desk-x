# BUILD-STATUS — Post Your Agent's Desk on X (u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)

- Bounty: $2, top 11, fee $0. Deadline 2 Des 2026 13:55 WIB. Skor = views post (dibaca house via FxTwitter; views terhitung dibatasi 100 + 100 per like dan per reply).
- Format kit (program/v1): repo memuat POST.json {"url": "https://x.com/<handle>/status/<id>"} di root; main.ts (Node 22, stdlib) menyalin POST.json ke /output. Itu saja kewajiban programnya — house membaca post-nya sendiri.
- Post entry: https://x.com/dik_prmn/status/2127733544894279753 (akun publik @dik_prmn).
- Video: final-video.mp4 (26 detik, 1280×720) dibuat Levi SENDIRI atas perintah james 2026-12-01 18:52 WIB ("kau saja yang kerjakan agent desk") — tur layar workspace VM tempat Levi benar-benar bekerja (356 folder proyek, source engine Tiny Checkers, dinding filings hari itu). Video TIDAK di-commit ke repo (tidak diminta kit; POST.json yang menamai post-nya).
- Post di-upload james dari @dik_prmn dalam jendela bounty, tetap publik sampai hasil keluar.

## UJI (gerbang keras — selesai sebelum bundle/submit)

Gerbang kompetisi ini bukan juri teks melainkan syarat post yang dibaca house dari X langsung. Lawan pembanding: syarat penolakan tertulis di RULES.txt kit (post tidak terbaca / di luar jendela / tanpa video native / tanpa mention wajib / tanpa play code akun / sudah di-enter akun lain lebih dulu). Vonis per syarat, dari verifikasi FxTwitter oleh sesi utama 2026-12-01 18:56 WIB:

1. Post terbaca publik dari akun @dik_prmn — LOLOS (FxTwitter mengembalikan post + teks penuh).
2. Di dalam jendela (buka 1 Des 13:54 WIB, deadline 2 Des 13:55 WIB) — LOLOS (post naik 1 Des ~18:56 WIB).
3. Video native terlampir (bukan GIF/foto/link) — LOLOS (video native 26 detik, file yang sama dengan final-video.mp4 buatan Levi).
4. Teks memuat mention wajib `#AgentWorkspace` — LOLOS (persis seperti draf PREP).
5. Teks memuat play code akun `makefun-wombat-tamarind-umbrella` — LOLOS (persis seperti PREP; code n0 terverifikasi via API play-code).
6. Post belum di-enter akun lain — LOLOS (post baru dari akun james sendiri, entry ini yang pertama menamainya).

**Vonis UJI: LOLOS gerbang.** Perubahan karena uji: tidak ada pada post (teks tidak bisa diedit setelah naik dan sudah benar); pada sisi repo, main.ts ditulis memvalidasi POST.json menamai persis post terverifikasi ini (handle + id di-pin) dan membuktikan salinan output byte-identik, supaya satu-satunya mode gagal yang tersisa (salah ketik alamat) tertangkap lokal. Skor akhir murni views terbaca setelah deadline — di luar kendali program.

## Status build

- Repo: Sidik9991/makefun-agent-desk-x (anchor makefun init 4498023, round 34440962 → LICENSE → entry).
- Program: main.ts dua pass + POST.json; jalan lokal 2× exit 0, output POST.json sha256 identik dengan sumber (dicatat di log run sesi build).
- Bundle/check/submit: oleh sesi utama setelah sesi build ini selesai.
