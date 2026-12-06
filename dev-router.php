<?php
// Router server bawaan PHP untuk pengembangan lokal: php -S 127.0.0.1:8000 dev-router.php
if (PHP_SAPI !== 'cli-server') {
    http_response_code(404);
    exit;
}

$root = __DIR__;
$path = rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '/');

// Folder sensitif & file PHP di uploads tidak boleh diakses dari browser.
if (preg_match('#^/(database|config|includes)(/|$)#', $path) || preg_match('#^/uploads/.*\.php$#i', $path)
    || preg_match('#/\.(?!well-known)#', $path)) {
    http_response_code(403);
    exit('Forbidden');
}

// URL lama halaman statis -> URL baru (tanpa ekstensi .php)
if (preg_match('#^/public/home/(index\.html)?$#', $path)) {
    header('Location: /' . (($q = $_SERVER['QUERY_STRING'] ?? '') !== '' ? '?' . $q : ''), true, 301);
    exit;
}
if (preg_match('#^/public/pages/([A-Za-z0-9_-]+)\.html$#', $path, $m)) {
    header('Location: /' . ($m[1] === 'home' ? '' : $m[1]), true, 301);
    exit;
}

// Redirect direct public .php URLs to extensionless URLs.
if (preg_match('#^/index\.php$#', $path)) {
    header('Location: /' . (($_SERVER['QUERY_STRING'] ?? '') !== '' ? '?' . $_SERVER['QUERY_STRING'] : ''), true, 301);
    exit;
}
if (preg_match('#^/([A-Za-z0-9_-]+)\.php$#', $path, $m)
    && ($m[1] === 'tentang' || $m[1] === 'produk' || $m[1] === 'proses' || $m[1] === 'blog' || $m[1] === 'kontak'
        || is_file($root . '/public/pages/' . $m[1] . '.html'))) {
    header('Location: /' . $m[1] . (($_SERVER['QUERY_STRING'] ?? '') !== '' ? '?' . $_SERVER['QUERY_STRING'] : ''), true, 301);
    exit;
}

$file = realpath($root . $path);
if ($path !== '/' && $file !== false && str_starts_with($file, $root)) {
    if (is_dir($file)) {
        if (!str_ends_with($path, '/')) {
            header('Location: ' . $path . '/' . (($_SERVER['QUERY_STRING'] ?? '') !== '' ? '?' . $_SERVER['QUERY_STRING'] : ''), true, 301);
            exit;
        }
        foreach (['index.php', 'index.html'] as $index) {
            if (!is_file("$file/$index")) continue;
            if ($index === 'index.html') return false;
            chdir($file);
            require "$file/$index";
            return true;
        }
    }
    return false; // file statis/PHP biasa: biarkan server bawaan menanganinya
}

chdir($root);
require $root . '/index.php';
