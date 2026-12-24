# Indigo Landmark website

Public website and admin panel for Indigo Landmark Limited. React 19, React Router 8 and Tailwind CSS 4.
Every page is built into its own HTML file, so any normal web host can serve it.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the site for development |
| `npm run build` | Build the finished site into `build/client` |
| `npm run preview` | Open the finished build locally |
| `npm run pack` | Pack the website and Laravel for the web host. **[LAUNCH.md](LAUNCH.md) is the guide** |
| `npm run lint` | Check the code |
| `npm run images` | Turn new pictures in `media/` into web-sized files |
| `npm run floors` | Work out the tap areas on each building picture, from points in `scripts/floor-outlines.mjs` |
| `npm run map` | Redraw the Uttara map from OpenStreetMap |

## Where things are

| Folder | Contents |
|---|---|
| `src/config/site.js` | Phone numbers, WhatsApp number, address, office hours, email, menu |
| `src/app.css` | Colours, font and shared styles |
| `src/config/uttara-map.js` | Area of the map and the metro stations |
| `src/routes` | One file per page |
| `src/home` | The sections of the Home page |
| `src/config/sun.js` | Where the sun stands in Dhaka, for the sky on Home and the sun hours of each home |
| `src/projects` | The Projects page and the Ongoing, Handed over and Planned project pages |
| `src/projects/wishes.js` | What visitors can compare on the Projects page |
| `src/forms` | The Land Wanted and Contact forms |
| `src/media` | The sections of the Media page |
| `src/about`, `src/config/company.js` | The sections of the About page, and its story, years and services |
| `src/config/idea-options.js`, `land-options.js`, `contact-options.js` | The choices on each form |
| `src/layout` | Header, mobile menu, footer |
| `src/components` | Shared pieces |
| `src/admin`, `src/routes/admin` | The admin panel |
| `src/site-pictures` | Sizes and descriptions of the pictures in `public/images` |
| `src/api` | Reads data from the Laravel API, or sample data when there is none |
| `src/sample-data` | Stand-in data; its shape is the contract for the API |
| `media` | Original pictures |

## The API

The content lives in the database of the Laravel project (`backend-indigo-landmark`). Laravel must be
running to open or build this site: `php artisan serve` in that folder, with MySQL started in XAMPP.
`VITE_API_URL` in `.env` holds its address; copy `.env.example` to start.

The site calls `GET /projects`, `GET /projects/{slug}`, `GET /team`, `GET /media` and `GET /news`, each returning
`{ "data": ... }` with the fields shown in `src/sample-data`. Without `VITE_API_URL` the site shows that sample data instead,
so check that it is set before a build that goes online.

Pages are built ahead of time, and every page also asks the API for the latest data on each visit. So a sale, a
new photo or a new project shows at once. Google and Facebook see it at once too: on the web host, Laravel hands out
the page of each project and story with today's title and share picture in it (`PageController`), and writes
`/sitemap.xml`. A new build is only needed after a change in the code.

Visitors reach the API at `/api/v1` on the website's own domain. `VITE_API_URL` is only for the build and for
development, so a finished build holds no address of this computer.

A project's `status` (`ongoing`, `handed_over` or `planned`) decides which page it gets. A section
is left out while its list is empty, and a drawing stands in while `cover_image` is `null`.

## Admin panel

`/admin` is for the office: Today, Flats, Messages, Projects, Media (photos, videos and news), People and Account.
The owner's account is made in the Laravel folder with `php artisan admin`. The owner adds staff on the People
screen, which opens from Account. Visitors never download the panel's code, and Google is told to skip it.

The panel signs in with a cookie, so it calls Laravel through this site's own address, `/api/v1/admin`. While
developing, `vite.config.js` sends `/api` and `/storage` on to Laravel. On the web host `public/.htaccess` does.

| File | What it does |
|---|---|
| `src/admin/client.js` | Every call to Laravel, and the way to the login page when a login has ended |
| `src/routes/admin/frame.jsx` | The menu around the panel, and the refresh when somebody comes back to it |
| `src/routes/admin/flats.jsx` | Flats, and the only place that saves a flat's status |
| `src/admin/floor-photo.jsx` | The building picture, sized so its floors line up with the rows |
| `src/admin/project-parts.js` | The parts of a project (`src/admin/parts`), which kind of project has which, and which ones staff see |
| `src/admin/use-draft.js`, `part-form.jsx` | One form with a Save button. When a login ends, the text stays on the screen |
| `src/admin/shrink-picture.js`, `use-uploads.js` | Makes a photo smaller on the phone, then sends it |
| `src/admin/floor-marker.jsx`, `src/config/floor-outlines.js` | Six dots on a picture become the tap area of every floor |
| `src/routes/admin/preview.jsx` | A project's page before it is on the website |
| `src/admin/story-form.jsx`, `story-preview.jsx` | Writes a news story, and shows it as visitors will read it (`src/media/story-article.jsx`) |
| `src/admin/picture-field.jsx` | One picture inside a form, for a story or a director |
| `src/admin/directors-form.jsx`, `accounts.jsx` | The two halves of the People screen, which only the owner sees |

Pages of the panel have fixed addresses, so that they can be built ahead of time. What to show comes after the
`?`, as in `/admin/project?building=indigo-delera&part=address`.

A flat is saved together with the status that was on the screen. If somebody else changed it in the meantime,
nothing is overwritten. Undo is an ordinary change back.

## Forms

Each form writes a message, checks the fields, opens WhatsApp with the message ready to send, and
saves a copy through `POST /messages`. If saving fails, WhatsApp still gets the message.
`src/forms/land-message.js` and `contact-message.js` hold the wording and the checks, and
`src/forms/use-message-form.js` is the one place that sends.

Home opens the land form with a plot size already set: `/land-wanted?katha=5#plot`. It opens the contact form with a
visit already filled in: `/contact?topic=visit&building=Indigo+Delera&day=2026-12-31#write`.

Home offers visits on the next five days in `site.hours.days` (`src/config/site.js`). It does not know public holidays.

## Media

The 3D pictures come from each project's `cover_image` and `images`. Site photos and videos come from
`GET /media`, and stories from `GET /news`. Every item names its building in `project_slug`, which the
filter on the page uses. YouTube is only contacted after a visitor presses play.

The picture files are part of this website (`public/images`), and the database holds their addresses.
That keeps pictures on screen even when the API is off. Photos added in the admin panel are kept by
Laravel instead, at `/storage`.

On the Projects page a picture is in colour up to the floor that stands today and a line drawing above it. The browser makes
the drawing from the picture itself (`src/projects/blueprint-lines.jsx`). It needs a floor picture with every floor marked, and
the floors built, both from the admin panel.

The day and evening pictures of Indigo Sofiyaa are cut to lie exactly over each other. The cut is
set in `scripts/optimize-images.mjs`. This pair has no screen in the admin panel.

Home opens with Indigo Sofiyaa cut free from its sky (`media/sofiyaa/05-cutout.png`). To open with another building, make
such a picture, run `npm run images` and add it to `src/home/cutouts.js`. Without one, Home shows the project's cover picture.

## Privacy page

`src/routes/privacy.jsx` says what happens with the names and phone numbers from the forms. It has to stay true: change
the text and its date when a form asks for more, or when the site gets a cookie, a visitor counter or another outside
service. The owner deletes a message on the Messages screen of the panel.

## On the web host, Google and Facebook

| File | What it does |
|---|---|
| `public/.htaccess` | Old addresses, one address for the site, what goes to Laravel, compression and caching |
| `public/laravel.php` | Opens Laravel, which is outside the public folder |
| `public/robots.txt` | Tells Google where the list of pages is |
| `src/config/meta.js` | Title, description and share tags of each page, and the company facts for Google |
| `public/images/**/*-share.jpg` | The cut of each picture for Facebook and WhatsApp, 1200 by 630. `npm run images` makes them, and the panel makes one for every uploaded photo |
| `public/images/share.jpg` | The card for pages without a picture of their own |

If a tag changes in `meta.js`, change it in Laravel's `resources/views/page-head.blade.php` too.

## Sample content

Project status and flat availability are placeholders until real values arrive. They are
listed in each project's `sample_fields`, and the site shows a "Sample" tag beside them.

The four steps under "What happens next" in `src/routes/land-wanted.jsx` are also samples.

"Sample Building" and "Sample Plan" are invented from top to bottom (`is_sample`). They are hidden
from Google, the footer and Home. Delete each one in the admin panel when the first real project of its kind is added.

Site photos, videos, news stories and two of the years in `src/config/company.js` are empty places
marked `is_sample`. Sample stories are hidden from Google. The panel takes the photos, videos and stories off with one
button each.

Map pins mark the centre of each building's sector. The exact place goes in through the admin panel, under
Address and map, and removes the note under the map.
