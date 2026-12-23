#!/usr/bin/env bash
# 組出 GitHub Pages 用的靜態網站到 _site/（本機與 CI 共用）。
# 前提：已在 vanilla/ 與 react/ 執行過 npm ci。
# 只複製範例實際用到的套件檔案與其授權檔，不整包複製 node_modules。
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=_site
rm -rf "$OUT"
mkdir -p "$OUT/vanilla/node_modules"

# 1) demo 連結頁與入口
cp -r demos "$OUT/demos"
cat > "$OUT/index.html" <<'HTML'
<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>web-polish-kit</title><style>body{font:16px/1.6 system-ui,"Noto Sans TC",sans-serif;max-width:640px;margin:10vh auto;padding:0 20px}a{display:block;margin:12px 0;font-size:1.2rem}</style></head>
<body><h1>web-polish-kit</h1><p>網站動畫／互動套件的最小範例（版本釘在審查過的版本）。</p>
<a href="vanilla/">純 HTML/JS 範例（15 個）→</a><a href="react/">React 19 範例 →</a><a href="demos/">16 個套件的官方 demo 連結 →</a>
<p><a href="LICENSES/" style="font-size:.9rem">第三方授權</a></p></body></html>
HTML

# 2) 純 JS 範例：頁面＋用到的套件檔案（清單需與 examples/*.html 引用一致）
cp -r vanilla/index.html vanilla/shared vanilla/examples "$OUT/vanilla/"
FILES=(
  @barba/core/dist/barba.umd.js
  animejs/dist/bundles/anime.esm.min.js
  aos/dist/aos.css aos/dist/aos.js
  gsap/dist/gsap.min.js gsap/dist/ScrollTrigger.min.js
  lenis/dist/lenis.css lenis/dist/lenis.mjs
  lottie-web/build/player/lottie_light.min.js
  matter-js/build/matter.min.js
  motion/dist/motion.js
  p5/lib/p5.min.js
  paper/dist/paper-core.min.js
  pixi.js/dist/pixi.min.mjs
  swiper/swiper-bundle.min.css swiper/swiper-bundle.min.js
  three/build/three.module.js three/build/three.core.js
  three/examples/jsm/controls/OrbitControls.js
)
for f in "${FILES[@]}"; do
  mkdir -p "$OUT/vanilla/node_modules/$(dirname "$f")"
  cp "vanilla/node_modules/$f" "$OUT/vanilla/node_modules/$f"
done

# 3) 授權檔：每個套件的 LICENSE 放到 LICENSES/<套件>/
mkdir -p "$OUT/LICENSES"
for d in vanilla/node_modules/{@barba/core,animejs,aos,gsap,lenis,lottie-web,matter-js,motion,p5,paper,pixi.js,swiper,three} \
         react/node_modules/{react,react-dom,scheduler,@react-three/fiber}; do
  name="${d#*/node_modules/}"
  mkdir -p "$OUT/LICENSES/$name"
  find "$d" -maxdepth 1 -iname 'licen[cs]e*' -exec cp {} "$OUT/LICENSES/$name/" \;
done
cp THIRD_PARTY_NOTICES.md "$OUT/LICENSES/"
printf '<!DOCTYPE html><meta charset="utf-8"><title>Licenses</title><p>各套件授權檔在此目錄下；總覽見 <a href="THIRD_PARTY_NOTICES.md">THIRD_PARTY_NOTICES.md</a>。GSAP 依 <a href="https://gsap.com/standard-license">GSAP Standard No-Charge License</a> 授權（套件內無授權檔）。</p>\n' > "$OUT/LICENSES/index.html"

# 4) React 範例：相對路徑建置，放在任何子路徑都能開
(cd react && npx vite build --base ./ --outDir "../$OUT/react" --emptyOutDir)

touch "$OUT/.nojekyll"
du -sh "$OUT"
