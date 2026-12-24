// Packs the website and Laravel into launch/ for the web host. LAUNCH.md says where each file goes.
// npm run pack             after a change in the code
// npm run pack -- --first  the first time: also packs the database and the uploaded photos of this
//                          computer. Later the ones online are the real ones, so never send these again.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync, statSync } from 'node:fs'
import path from 'node:path'
import { loadEnv } from 'vite'

const isFirst = process.argv.includes('--first')
const website = path.resolve(import.meta.dirname, '..')
const laravel = 'backend-indigo-landmark'
const laravelParent = process.env.LARAVEL_PARENT ?? 'F:/laravel_projects'
const out = process.env.PACK_TO ?? path.join(website, 'launch')

const run = (program, args, options) => execFileSync(program, args, { stdio: 'inherit', ...options })
const zip = (name, folder, args) => run('C:/Windows/System32/tar.exe', ['-a', '-cf', path.join(out, name), ...args], { cwd: folder })

const { VITE_API_URL } = loadEnv('production', website)
if (!VITE_API_URL) throw new Error('VITE_API_URL is empty, so this build would show sample data. See LAUNCH.md.')
if (!isFirst && /127\.0\.0\.1|localhost/.test(VITE_API_URL)) {
  throw new Error('This build would show the content of this computer. Add .env.production first, see "After the launch" in LAUNCH.md.')
}

mkdirSync(out, { recursive: true })
for (const name of ['website.zip', 'laravel.zip', 'database.sql']) rmSync(path.join(out, name), { force: true })

console.log(`Building the website with the content from ${VITE_API_URL}`)
run(process.execPath, ['node_modules/@react-router/dev/bin.cjs', 'build'], { cwd: website, stdio: ['ignore', 'ignore', 'inherit'] })
zip('website.zip', path.join(website, 'build/client'), ['.'])

// Only what Laravel needs online. The settings with passwords (.env) stay out.
const parts = ['app', 'bootstrap/app.php', 'bootstrap/providers.php', 'config', 'database', 'public/index.php', 'public/.htaccess', 'resources', 'routes', 'vendor', 'artisan', 'composer.json', 'composer.lock', '.env.online.example']
const folders = ['bootstrap/cache', 'storage/app/private', 'storage/app/public', 'storage/framework/cache/data', 'storage/framework/sessions', 'storage/framework/views', 'storage/logs']
zip('laravel.zip', laravelParent, [
  ...parts.map((part) => `${laravel}/${part}`),
  ...folders.map((folder) => `${laravel}/${folder}/.gitignore`).filter((file) => existsSync(path.join(laravelParent, file))),
  ...(isFirst && existsSync(path.join(laravelParent, laravel, 'storage/app/public/photos')) ? [`${laravel}/storage/app/public/photos`] : []),
])

if (isFirst) {
  run('C:/xampp/mysql/bin/mysqldump.exe', ['-u', 'root', '--single-transaction', `--result-file=${path.join(out, 'database.sql')}`, 'backend_indigo_landmark'])
}

for (const name of ['website.zip', 'laravel.zip', ...(isFirst ? ['database.sql'] : [])]) {
  console.log(`${path.join(out, name)}  ${Math.ceil(statSync(path.join(out, name)).size / 1024)} KB`)
}
