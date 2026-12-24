import { cpSync, mkdirSync, existsSync, readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
import vm from 'node:vm'

const dist = 'dist'
mkdirSync(dist, { recursive: true })

// Root index (static HTML)
cpSync('index.html', join(dist, 'index.html'))

// Public assets
if (existsSync('public')) {
  cpSync('public', dist, { recursive: true })
}

// Homepage, ready-made.
// index.html only loads public/ap-restore-1.js + ap-restore-2.js, which build the whole page as a string and
// document.write() it. That makes every visitor download two scripts first and then load the page a second time
// (CSS, fonts and the hero photo only start after that), which is slow on phones. Here the same two scripts are run
// once at build time and the HTML they would have written is saved as dist/index.html, so the browser gets the
// finished page straight away. The page content is unchanged (edit the restore scripts as before).
// If the scripts ever stop looking like that, the plain index.html is kept and the site still works.
function prerenderHome() {
  try {
    let html = ''
    const sandbox = {
      document: { open() {}, close() {}, write(s) { html += String(s) } },
    }
    sandbox.window = sandbox
    vm.createContext(sandbox)
    for (const f of ['public/ap-restore-1.js', 'public/ap-restore-2.js']) {
      vm.runInContext(readFileSync(f, 'utf8'), sandbox, { filename: f, timeout: 5000 })
    }
    const ok =
      /^<!DOCTYPE html>/i.test(html) && /<\/html>\s*$/i.test(html) && html.includes('<title>') &&
      html.includes('/ap-app.js') && html.length > 10000
    if (!ok) throw new Error('unexpected output from the restore scripts')
    writeFileSync(join(dist, 'index.html'), html)
    console.log(`Homepage pre-rendered → dist/index.html (${Math.round(html.length / 1024)} KB)`)
  } catch (e) {
    console.warn('Homepage pre-render skipped, using index.html as is: ' + e.message)
  }
}
prerenderHome()

console.log('Static build complete → dist/')
