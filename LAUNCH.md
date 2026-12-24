# Putting Indigo Landmark online

This guide is for a host with **cPanel**, like the one that runs the old website. The new website and Laravel go
on the same domain. Nothing here changes the domain's email, as long as you stay with the same host.

## What the host must have

| Needed | Where to look in cPanel |
|---|---|
| PHP **8.3** or newer, with `pdo_mysql`, `mbstring`, `openssl`, `fileinfo`, `dom` and `curl` | MultiPHP Manager, or Select PHP Version |
| MySQL 8 or MariaDB 10.4 or newer | MySQL Databases |
| Terminal (or SSH) | Terminal |
| A free SSL certificate for the domain | SSL/TLS Status |
| PHP allows uploads of 2 MB per file and 10 MB per form | MultiPHP INI Editor: `upload_max_filesize`, `post_max_size` |

Your host has PHP 8.3 (December 2026), which is enough. Do not switch to it before step 6: the old website may not
work with it. If there is no Terminal, ask the host to turn it on.

PHP 8.3 gets security fixes until the end of 2027. Ask your host for a newer one before then; the website can run on it.

## 1. Finish the content on this computer

The panel at `http://localhost:5174/admin` works before the launch, and everything you enter moves along.

- [ ] Make your owner account: `php artisan admin` in the Laravel folder
- [ ] Real status of every flat, and the stage of each building
- [ ] Take off the samples: site photos, videos and news (Media), "Sample Building" and "Sample Plan" (Projects)
- [ ] Two sample years in `src/config/company.js`, and the steps under "What happens next" in `src/routes/land-wanted.jsx`
- [ ] Phone numbers, office hours and email address in `src/config/site.js`
- [ ] Read `http://localhost:5174/privacy`. Everybody in the office has to keep what it promises

## 2. Pack everything

Start MySQL in XAMPP and `php artisan serve` in the Laravel folder. Then, in this folder:

```
npm run pack -- --first
```

This makes `website.zip`, `laravel.zip` and `database.sql` in the folder `launch`. `database.sql` holds your accounts
and messages, so do not send it to anybody, and delete it after the launch.

## 3. Keep a copy of the old website

1. In cPanel, open **Backup** and download a full backup, or the home directory and the database.
2. In **File Manager**, make a folder `old-website` next to `public_html` (not inside it), and move everything from
   `public_html` into it. Leave `.well-known` and `cgi-bin` where they are.

From here until step 6 the address shows nothing, so pick a quiet hour. To go back, move the files back.

## 4. The database

1. In **MySQL Databases**, make a database and a user with a strong password, and add the user to the database with
   **All privileges**. Write down both names: cPanel puts your account name in front of them.
2. In **phpMyAdmin**, open the new database, choose **Import**, and pick `database.sql`.

## 5. Laravel

1. In **File Manager**, upload `laravel.zip` to your home folder (the one that holds `public_html`) and extract it
   there. This makes the folder `backend-indigo-landmark`, which visitors cannot reach.
2. Open **Terminal**:

```
php -v
cd ~/backend-indigo-landmark
cp .env.online.example .env
nano .env
```

`php -v` has to say 8.3 or newer. If it does not, type `/opt/cpanel/ea-php83/root/usr/bin/php` wherever this guide says `php`.

In `.env`, fill in the four lines with `<...>`: your cPanel name, and the database's name, user and password.
Save with Ctrl+O and Enter, and close with Ctrl+X. Then:

```
php artisan key:generate --force
php artisan migrate --force
php artisan storage:link
php artisan optimize
```

After any later change in `.env`, run `php artisan optimize` again.

## 6. The website

1. Upload `website.zip` into `public_html` and extract it there. In the File Manager's **Settings**, turn on
   "Show hidden files": `.htaccess` has to be there too.
2. In **MultiPHP Manager**, set the domain to PHP 8.3. Do this *after* extracting. cPanel writes the choice at the end
   of `public_html/.htaccess`. **Copy those lines to the end of `public/.htaccess` on this computer**, or the next
   upload will take them away again.
3. In **SSL/TLS Status**, check that the certificate is valid for the domain and for `www`.

## 7. Check it

| Open | You should see |
|---|---|
| `https://indigolandmark.com` | The Home page, with a lock in the address bar |
| `http://www.indigolandmark.com/works/` | Projects, at `https://indigolandmark.com/projects` |
| `https://indigolandmark.com/projects/indigo-delera` | The building, with today's flats |
| `https://indigolandmark.com/nowhere` | "No building at this address" |
| `https://indigolandmark.com/sitemap.xml` | A list of your pages |
| `https://indigolandmark.com/admin` | The login page. Sign in, change a flat, and look at its page |

Then send yourself a message through the Contact form, upload one photo from your phone, and share a building in WhatsApp.

## 8. Tell Google and Facebook

1. **Google Search Console** (search.google.com/search-console): add the domain, then under **Sitemaps** send
   `https://indigolandmark.com/sitemap.xml`. Old links that Google knows lead to the new pages by themselves.
2. **Facebook Sharing Debugger** (developers.facebook.com/tools/debug): enter the home page and each building, and press
   **Scrape Again**. Facebook remembers the old previews until you do.
3. Put the new address on the Facebook page and in the Google Business Profile.

## After the launch

- **Daily work needs no upload.** Flats, photos, projects and news go through the panel. Visitors, Google and Facebook
  see them at once.
- **The database online is now the real one.** Never import the one from this computer again.
- **Before the first change in the code**, make a file `.env.production` in this folder with this line, so that builds
  use the real content:

  ```
  VITE_API_URL=https://indigolandmark.com/api/v1
  ```

- **To send a change in the code**: `npm run pack` (without `--first`), extract `website.zip` over `public_html` and
  `laravel.zip` over the home folder, and run `php artisan migrate --force` and `php artisan optimize` in Terminal.
  Your `.env` and photos stay, because they are not in the zip.
- **Do this once every few months** even without changes: pages built with today's content open a little faster.
- **Back up every week**: the database, and `backend-indigo-landmark/storage/app/public/photos`. Many hosts do this for you
  under JetBackup; check that both are in it.

## If something goes wrong

| What you see | What to do |
|---|---|
| "500 Internal Server Error" on every page | The host refuses a line in `.htaccess`. Look in cPanel under **Errors**, or send that line to the host |
| Pages open but flats, the login or a building page do not | PHP is older than 8.3, or `.env` is wrong. The reason is in `backend-indigo-landmark/storage/logs` |
| Uploaded photos do not show | `ln -s ~/backend-indigo-landmark/storage/app/public ~/public_html/storage` |
| You forgot your password | `php artisan admin` in Terminal |
| Everything has to go back | Move `public_html` aside and the files from `old-website` back into it |
