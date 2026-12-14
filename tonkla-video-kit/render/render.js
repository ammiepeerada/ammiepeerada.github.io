// usage: node render.js <outdir> [sceneNames...]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const FPS = 30;
const out = path.resolve(process.argv[2]);
const only = process.argv.slice(3);
const videos = [
  { name: 'intro', file: '01_intro.mp4' },
  { name: 'flash', file: '02_flash_challenge.mp4' },
  { name: 'flash', file: '02b_flash_overlay_alpha.mov', alpha: true },
  { name: 'outro', file: '03_outro.mp4' },
];
const stills = ['card_hook', 'card_step1', 'card_step2', 'card_practice', 'card_win', 'card_answer', 'thought_abacus', 'lower_third', 'watermark', 'thumbnail'];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + path.join(__dirname, 'scenes.html'));
  await page.evaluate(() => document.fonts.load('700 50px Mali', 'กขabc123')).catch(() => {});
  const draw = async (name, t, opts) => {
    await page.evaluate(async ([n, t, o]) => {
      renderScene(n, t, o);
      await document.fonts.ready;
      await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
    }, [name, t, opts]);
  };
  for (const s of stills) {
    if (only.length && !only.includes(s)) continue;
    await draw(s, 0);
    const el = await page.$('#stage');
    await el.screenshot({ path: path.join(out, 'stickers', s + '.png'), omitBackground: true });
    console.log('still', s);
  }
  for (const v of videos) {
    if (only.length && !only.includes(v.name)) continue;
    const dur = await page.evaluate(n => SCENES[n].dur, v.name);
    const args = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-'];
    if (v.alpha) args.push('-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le');
    else args.push('-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p');
    const tmp = path.join(out, 'video', (v.alpha ? '' : 'silent_') + v.file);
    args.push(tmp);
    const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
    const n = Math.round(dur * FPS);
    for (let i = 0; i < n; i++) {
      await draw(v.name, i / FPS, v.alpha ? { alpha: true } : {});
      const buf = await page.screenshot({ type: 'png', omitBackground: !!v.alpha });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
    console.log('video', v.file, n, 'frames');
  }
  await browser.close();
})();
