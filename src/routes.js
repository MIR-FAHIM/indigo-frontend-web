import { index, layout, route } from '@react-router/dev/routes'

export default [
  layout('./routes/site.jsx', [
    index('./routes/home.jsx'),
    route('projects', './routes/projects.jsx'),
    route('projects/:slug', './routes/project.jsx'),
    route('land-wanted', './routes/land-wanted.jsx'),
    route('media', './routes/media.jsx'),
    route('media/:slug', './routes/story.jsx'),
    route('about', './routes/about.jsx'),
    route('contact', './routes/contact.jsx'),
    route('privacy', './routes/privacy.jsx'),
    route('*', './routes/not-found.jsx'),
  ]),

  // The admin panel. Its pages have fixed addresses, so each one is a ready-made file like the rest.
  route('admin/login', './routes/admin/login.jsx'),
  route('admin/preview', './routes/admin/preview.jsx'),
  route('admin', './routes/admin/frame.jsx', [
    index('./routes/admin/today.jsx'),
    route('flats', './routes/admin/flats.jsx'),
    route('messages', './routes/admin/messages.jsx'),
    route('projects', './routes/admin/projects.jsx'),
    route('project', './routes/admin/project.jsx'),
    route('new-project', './routes/admin/new-project.jsx'),
    route('media', './routes/admin/media.jsx'),
    route('news', './routes/admin/news.jsx'),
    route('story', './routes/admin/story.jsx'),
    route('people', './routes/admin/people.jsx'),
    route('account', './routes/admin/account.jsx'),
  ]),
]
