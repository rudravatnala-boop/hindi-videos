#!/bin/bash
# Rebuilds the headless render toolchain (playwright + pillow + a chromium build with
# its al2023/swiftshader libs) into /tmp and installs three.js for the episode given as $1.
set -e
EP=${1:-videos/dal-ka-halwa}
pip3 install --quiet --target /tmp/py pillow playwright
mkdir -p /tmp/chrome && cd /tmp/chrome
[ -d node_modules/@sparticuz/chromium ] || { npm init -y >/dev/null 2>&1; npm i --silent @sparticuz/chromium; }
node -e "const c=require('@sparticuz/chromium');c.default.executablePath().then(()=>console.log('chromium ready'))"
mkdir -p /tmp/al2023 /tmp/fonts
[ -f /tmp/al2023/lib/libnspr4.so ] || tar -xf /tmp/chrome/node_modules/@sparticuz/chromium/bin/al2023.tar.br --brotli 2>/dev/null || node -e "
const zlib=require('zlib'),fs=require('fs');const b='/tmp/chrome/node_modules/@sparticuz/chromium/bin/';
for(const [s,d] of [['al2023.tar.br','/tmp/al2023.tar'],['fonts.tar.br','/tmp/fonts.tar']])fs.writeFileSync(d,zlib.brotliDecompressSync(fs.readFileSync(b+s)));"
[ -d /tmp/al2023/lib ] || tar -xf /tmp/al2023.tar -C /tmp/al2023
[ -d /tmp/fonts/fonts ] || tar -xf /tmp/fonts.tar -C /tmp/fonts
cd /home/user/hindi-videos
mkdir -p $EP/node_modules
[ -d $EP/node_modules/three ] || { mkdir -p /tmp/nm && cd /tmp/nm && { [ -d node_modules/three ] || { npm init -y >/dev/null 2>&1; npm i --silent three@0.180.0; }; } && cp -r /tmp/nm/node_modules/three /home/user/hindi-videos/$EP/node_modules/; }
cat > /tmp/env.sh <<ENV
export PYTHONPATH=/tmp/py
export LD_LIBRARY_PATH=/tmp/al2023/lib:/tmp/swiftshader
export CHROME_PATH=/tmp/chromium
export FONTCONFIG_PATH=/tmp/fonts
export VK_ICD_FILENAMES=/tmp/swiftshader/vk_swiftshader_icd.json
ENV
echo "toolchain ready"
