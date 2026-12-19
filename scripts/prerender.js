import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';
import puppeteer from 'puppeteer';
import chromium from '@sparticuz/chromium';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BUILD_DIR = path.join(__dirname, '../dist');
const ROUTES = [
  '/',
  '/imprint',
  '/games',
  '/games/refoma-pro',
  '/de/games/refoma-pro',
  '/games/refoma/data-privacy',
  '/games/captain-bean/data-privacy',
];

const BLOG_INDEX = path.join(__dirname, '../src/data/blog-index.json');

function getRoutes() {
  const blogRoutes = ['/blog'];
  try {
    const posts = JSON.parse(fs.readFileSync(BLOG_INDEX, 'utf8'));
    if (Array.isArray(posts)) {
      for (const post of posts) {
        if (post?.slug) blogRoutes.push(`/blog/${post.slug}`);
      }
    }
  } catch (error) {
    console.warn(`Could not read blog index for prerender: ${error.message}`);
  }
  return [...ROUTES, ...blogRoutes];
}

const isVercel = process.env.VERCEL === '1';

async function waitForServer(port) {
  return new Promise((resolve, reject) => {
    const retries = 30;
    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      http.get(`http://localhost:${port}`, (res) => {
        if (res.statusCode === 200) {
          clearInterval(interval);
          resolve(port);
        }
      }).on('error', (err) => {
        if (attempts >= retries) {
          clearInterval(interval);
          reject(err);
        }
      });
    }, 1000);
  });
}

async function prerenderPage(browser, url, outputPath) {
  const page = await browser.newPage();
  
  try {
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
    // Give React effects (document title, meta tags, JSON-LD) time to settle.
    await page.waitForFunction(() => document.readyState === 'complete');
    await new Promise((resolve) => setTimeout(resolve, 150));
    const html = await page.content();
    
    const dir = path.dirname(outputPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(outputPath, html);
    console.log(`  ✅ ${url} -> ${outputPath}`);
  } finally {
    await page.close();
  }
}

async function prerender() {
  console.log('🚀 Starting prerender process...\n');

  let server = null;

  try {
    console.log('📦 Building the application...');
    await new Promise((resolve, reject) => {
      const buildProcess = spawn('npm', ['run', 'build'], {
        shell: true,
        stdio: 'inherit'
      });
      buildProcess.on('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`Build failed with code ${code}`));
      });
      buildProcess.on('error', reject);
    });

    console.log('\n✅ Build completed\n');

    if (!fs.existsSync(BUILD_DIR)) {
      throw new Error('Build directory does not exist');
    }

    console.log('🌐 Starting local server...');
    server = spawn('npm', ['run', 'preview'], {
      shell: true,
      stdio: 'inherit'
    });

    const port = await waitForServer(4173);
    console.log(`✅ Server ready at http://localhost:${port}\n`);

    console.log('📄 Pre-rendering pages...');
    
    let browser;
    if (isVercel) {
      browser = await puppeteer.launch({
        args: chromium.args,
        defaultViewport: chromium.defaultViewport,
        executablePath: await chromium.executablePath(),
        headless: chromium.headless,
      });
    } else {
      const localExecutable = [
        process.env.PUPPETEER_EXECUTABLE_PATH,
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      ].find((candidate) => candidate && fs.existsSync(candidate));

      browser = await puppeteer.launch({
        headless: true,
        ...(localExecutable ? { executablePath: localExecutable } : {}),
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
    }

    const routes = getRoutes();
    try {
      for (const route of routes) {
        const url = `http://localhost:${port}${route}`;
        
        if (route === '/') {
          await prerenderPage(browser, url, path.join(BUILD_DIR, 'index.html'));
        } else {
          const routePath = route.replace(/^\//, '');
          await prerenderPage(browser, url, path.join(BUILD_DIR, routePath, 'index.html'));
        }
      }
    } finally {
      await browser.close();
    }

    console.log('\n✨ Prerendering completed!');
    console.log(`\n📁 Output files in: ${BUILD_DIR}`);

  } catch (error) {
    console.error('\n❌ Prerender failed:', error.message);
    process.exit(1);
  } finally {
    if (server) {
      if (process.platform === 'win32') {
        // On Windows npm spawns a child process; kill the whole tree.
        spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
      } else {
        server.kill('SIGTERM');
      }
    }
  }
}

prerender();
