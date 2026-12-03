<?php
/**
 * Dynamic Google Video Sitemap served at /video-sitemap.xml via .htaccess.
 */
require_once __DIR__ . '/includes/video-catalog.php';

if (!headers_sent()) {
    header('Content-Type: application/xml; charset=utf-8');
    header('Cache-Control: public, max-age=86400');
}

$origin = 'https://happierme.app';
$catalog = hw_watch_catalog();

echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
<?php foreach ($catalog as $entry):
    $watchUrl = $origin . '/watch/' . $entry['slug'];
    $thumbUrl = $entry['thumbnailUrl'] ?? HW_WATCH_DEFAULT_THUMBNAIL;
    $title = $entry['title'];
    $desc = $entry['description'];
    $uploadDate = $entry['uploadDate'] ?? '2024-01-01T00:00:00+00:00';
?>
  <url>
    <loc><?= htmlspecialchars($watchUrl, ENT_XML1, 'UTF-8'); ?></loc>
    <video:video>
      <video:thumbnail_loc><?= htmlspecialchars($thumbUrl, ENT_XML1, 'UTF-8'); ?></video:thumbnail_loc>
      <video:title><?= htmlspecialchars($title, ENT_XML1, 'UTF-8'); ?></video:title>
      <video:description><?= htmlspecialchars($desc, ENT_XML1, 'UTF-8'); ?></video:description>
<?php if (($entry['type'] ?? '') === 'youtube' && !empty($entry['embedUrl'])): ?>
      <video:player_loc><?= htmlspecialchars($entry['embedUrl'], ENT_XML1, 'UTF-8'); ?></video:player_loc>
<?php elseif (!empty($entry['contentUrl'])): ?>
      <video:content_loc><?= htmlspecialchars($entry['contentUrl'], ENT_XML1, 'UTF-8'); ?></video:content_loc>
<?php endif; ?>
      <video:publication_date><?= htmlspecialchars($uploadDate, ENT_XML1, 'UTF-8'); ?></video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
  </url>
<?php endforeach; ?>
</urlset>

