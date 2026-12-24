<?php

// On the web host, .htaccess sends /api here. Laravel itself is outside the public folder, next to
// it, so that nobody can open its files.
require dirname(__DIR__).'/backend-indigo-landmark/public/index.php';
