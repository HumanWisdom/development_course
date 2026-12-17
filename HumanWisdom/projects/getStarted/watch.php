<?php
require_once __DIR__ . '/includes/security-config.php';
require_once __DIR__ . '/includes/page-assets.php';
require_once __DIR__ . '/includes/media-config.php';
require_once __DIR__ . '/includes/video-catalog.php';

hw_page_assets_configure([
  'css' => [
    'glightbox' => false,
    'swiper' => false,
    'owl' => false,
    'fontawesome_cdn' => false,
    'vendor_debug_inline' => false,
    'style_hb' => false,
  ],
  'js' => [
    'glightbox' => false,
    'swiper' => false,
    'purecounter' => false,
    'imagesloaded' => false,
    'isotope' => false,
    'owl' => false,
    'fontawesome_kit' => false,
    'render' => false,
    'main_vendors' => false,
    'validate' => false,
  ],
  'ui' => [
    'preloader' => false,
  ],
  'schedule' => 'domcontentloaded',
]);

$basePath = hw_watch_base_path();
$origin = hw_watch_origin();
$isProd = hw_watch_is_production();
$assetPrefix = ($basePath === '' ? '' : $basePath) . '/';
$usePrettyUrls = hw_watch_pretty_urls_enabled();
$resolved = hw_watch_resolve_video();
$mode = $resolved['mode'];

if (!$isProd && !headers_sent()) {
  header('X-Robots-Tag: noindex, nofollow');
}

if ($mode === 'not_found') {
  http_response_code(404);
}

/**
 * Render an include file and rewrite ../ relative links/assets to root-relative
 * so watch pages work identically at /watch, /watch/slug, /watch/a/b/c.mp4, and /watch.php.
 */
function hw_watch_render_include($filePath, $assetPrefix)
{
  ob_start();
  include $filePath;
  $html = ob_get_clean();
  $escapedPrefix = str_replace('/', '\\/', $assetPrefix);
  $html = str_replace(
    ['href="../', 'src="../', '"..\\/', "'../"],
    ['href="' . $assetPrefix, 'src="' . $assetPrefix, '"' . $escapedPrefix, "'" . $assetPrefix],
    $html
  );
  echo $html;
}

function hw_watch_url($slugOrPath, $basePath, $usePrettyUrls = true)
{
  $prefix = $basePath === '' ? '' : $basePath;
  if ($slugOrPath === '' || $slugOrPath === null) {
    return $usePrettyUrls ? ($prefix . '/watch') : ($prefix . '/watch.php');
  }
  if ($usePrettyUrls) {
    return $prefix . '/watch/' . ltrim((string) $slugOrPath, '/');
  }
  return $prefix . '/watch.php?v=' . rawurlencode(ltrim((string) $slugOrPath, '/'));
}

function hw_watch_abs_url($pathOrUrl, $origin, $basePath)
{
  if (preg_match('#^https?://#i', $pathOrUrl)) {
    return $pathOrUrl;
  }
  $prefix = $basePath === '' ? '' : $basePath;
  return rtrim($origin, '/') . $prefix . '/' . ltrim($pathOrUrl, '/');
}

$catalog = hw_watch_validated_catalog();
$video = $resolved['video'] ?? null;

if ($mode === 'video' && $video) {
  $isCurated = !empty($resolved['isCurated']);
  $pageTitle = $video['title'] . ' | HappierMe';
  $pageDesc = $video['description'];
  $canonicalUrl = $isProd
    ? ('https://happierme.app' . $resolved['canonicalPath'])
    : ($origin . hw_watch_url($video['slug'], $basePath, $usePrettyUrls));
  $ogImage = $video['thumbnailUrl'] ?? HW_WATCH_DEFAULT_THUMBNAIL;
  $robotsMeta = ($isProd && $isCurated) ? 'index, follow' : ($isProd ? 'noindex, follow' : 'noindex, nofollow');
  $jsonLd = '';
  if ($isCurated) {
    $videoSchema = hw_watch_build_schema($video, $canonicalUrl);
    $jsonLd = json_encode($videoSchema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
  }
} elseif ($mode === 'index') {
  $pageTitle = 'Watch HappierMe Videos | Mental Wellbeing, Self-Awareness & Life Skills';
  $pageDesc = 'Watch guided videos from HappierMe on mental wellbeing, emotional intelligence, breathing exercises, teenagers, workplace wellbeing, and partnerships.';
  $canonicalUrl = $isProd
    ? 'https://happierme.app/watch'
    : ($origin . hw_watch_url('', $basePath, $usePrettyUrls));
  $ogImage = HW_WATCH_DEFAULT_THUMBNAIL;
  $robotsMeta = $isProd ? 'index, follow' : 'noindex, nofollow';

  $itemList = [];
  $pos = 1;
  foreach ($catalog as $entry) {
    $itemList[] = [
      '@type' => 'ListItem',
      'position' => $pos++,
      'url' => ($isProd ? 'https://happierme.app' : $origin) . hw_watch_url($entry['slug'], $basePath, $isProd ? true : $usePrettyUrls),
      'name' => $entry['title'],
    ];
  }

  $hubSchema = [
    '@context' => 'https://schema.org',
    '@type' => 'CollectionPage',
    'name' => 'HappierMe Video Library',
    'description' => $pageDesc,
    'url' => $canonicalUrl,
    'mainEntity' => [
      '@type' => 'ItemList',
      'itemListElement' => $itemList,
    ],
  ];
  $jsonLd = json_encode($hubSchema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
} else {
  $pageTitle = 'Video Not Found | HappierMe';
  $pageDesc = 'The requested video could not be found. Browse all HappierMe videos.';
  $canonicalUrl = $isProd
    ? 'https://happierme.app/watch'
    : ($origin . hw_watch_url('', $basePath, $usePrettyUrls));
  $ogImage = HW_WATCH_DEFAULT_THUMBNAIL;
  $robotsMeta = $isProd ? 'noindex, follow' : 'noindex, nofollow';
  $jsonLd = '';
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title><?= htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8'); ?></title>
  <meta name="title" content="<?= htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8'); ?>" />
  <meta name="description" content="<?= htmlspecialchars($pageDesc, ENT_QUOTES, 'UTF-8'); ?>" />
  <meta name="robots" content="<?= htmlspecialchars($robotsMeta, ENT_QUOTES, 'UTF-8'); ?>" />
  <link rel="canonical" href="<?= htmlspecialchars($canonicalUrl, ENT_QUOTES, 'UTF-8'); ?>" />

  <meta property="og:site_name" content="HappierMe" />
  <meta property="og:title" content="<?= htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8'); ?>" />
  <meta property="og:description" content="<?= htmlspecialchars($pageDesc, ENT_QUOTES, 'UTF-8'); ?>" />
  <meta property="og:url" content="<?= htmlspecialchars($canonicalUrl, ENT_QUOTES, 'UTF-8'); ?>" />
  <meta property="og:image" content="<?= htmlspecialchars($ogImage, ENT_QUOTES, 'UTF-8'); ?>" />
  <?php if ($mode === 'video' && $video):
    $ogVideoUrl = ($video['type'] ?? '') === 'youtube'
      ? ($video['embedUrl'] ?? '')
      : ($video['contentUrl'] ?? '');
    $ogVideoType = ($video['type'] ?? '') === 'youtube' ? 'text/html' : 'video/mp4';
    ?>
    <meta property="og:type" content="video.other" />
    <?php if ($ogVideoUrl !== ''): ?>
      <meta property="og:video" content="<?= htmlspecialchars($ogVideoUrl, ENT_QUOTES, 'UTF-8'); ?>" />
      <meta property="og:video:secure_url" content="<?= htmlspecialchars($ogVideoUrl, ENT_QUOTES, 'UTF-8'); ?>" />
      <meta property="og:video:type" content="<?= htmlspecialchars($ogVideoType, ENT_QUOTES, 'UTF-8'); ?>" />
    <?php endif; ?>
  <?php else: ?>
    <meta property="og:type" content="website" />
  <?php endif; ?>
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="<?= htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8'); ?>" />
  <meta name="twitter:description" content="<?= htmlspecialchars($pageDesc, ENT_QUOTES, 'UTF-8'); ?>" />
  <meta name="twitter:image" content="<?= htmlspecialchars($ogImage, ENT_QUOTES, 'UTF-8'); ?>" />

  <?php if ($jsonLd !== ''): ?>
    <script type="application/ld+json">
  <?= $jsonLd . "\n"; ?>
    </script>
  <?php endif; ?>

  <?php hw_watch_render_include(__DIR__ . '/includes/vendor-header.php', $assetPrefix); ?>
  <link rel="stylesheet"
    href="<?= htmlspecialchars($assetPrefix . ltrim(hw_asset_url('assets/css/watch.css'), '/'), ENT_QUOTES, 'UTF-8'); ?>" />
</head>

<body class="page-watch">
  <?php hw_watch_render_include(__DIR__ . '/includes/header.php', $assetPrefix); ?>

  <main id="main" class="watch-main">
    <div class="watch-container">
      <?php if ($mode === 'video' && $video): ?>
        <nav class="watch-breadcrumb" aria-label="Breadcrumb">
          <a href="<?= htmlspecialchars($assetPrefix, ENT_QUOTES, 'UTF-8'); ?>">Home</a>
          <span aria-hidden="true">/</span>
          <a href="<?= htmlspecialchars(hw_watch_url('', $basePath, $usePrettyUrls), ENT_QUOTES, 'UTF-8'); ?>">Videos</a>
          <span aria-hidden="true">/</span>
          <span><?= htmlspecialchars($video['title'], ENT_QUOTES, 'UTF-8'); ?></span>
        </nav>

        <article class="watch-player-card">
          <div class="watch-stage">
            <?php if (($video['type'] ?? '') === 'youtube'): ?>
              <iframe src="<?= htmlspecialchars($video['embedUrl'], ENT_QUOTES, 'UTF-8'); ?>"
                title="<?= htmlspecialchars($video['title'], ENT_QUOTES, 'UTF-8'); ?>"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowfullscreen></iframe>
            <?php else: ?>
              <video controls playsinline preload="metadata" controlsList="nodownload"
                poster="<?= htmlspecialchars($video['thumbnailUrl'] ?? HW_WATCH_DEFAULT_THUMBNAIL, ENT_QUOTES, 'UTF-8'); ?>">
                <source src="<?= htmlspecialchars($video['contentUrl'], ENT_QUOTES, 'UTF-8'); ?>" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            <?php endif; ?>
          </div>

          <div class="watch-meta">
            <?php if (!empty($video['category'])): ?>
              <span class="watch-category-badge"><?= htmlspecialchars($video['category'], ENT_QUOTES, 'UTF-8'); ?></span>
            <?php endif; ?>
            <h1 class="watch-title"><?= htmlspecialchars($video['title'], ENT_QUOTES, 'UTF-8'); ?></h1>
            <p class="watch-description"><?= htmlspecialchars($video['description'], ENT_QUOTES, 'UTF-8'); ?></p>

            <div class="watch-actions">
              <?php if (!empty($video['ctaUrl']) && !empty($video['ctaLabel'])): ?>
                <a class="watch-cta-btn"
                  href="<?= htmlspecialchars(hw_watch_abs_url($video['ctaUrl'], $origin, $basePath), ENT_QUOTES, 'UTF-8'); ?>">
                  <?= htmlspecialchars($video['ctaLabel'], ENT_QUOTES, 'UTF-8'); ?>
                </a>
              <?php endif; ?>
              <?php if (!empty($video['sourcePage']) && !empty($video['sourceLabel'])): ?>
                <a class="watch-secondary-link"
                  href="<?= htmlspecialchars(hw_watch_abs_url($video['sourcePage'], $origin, $basePath), ENT_QUOTES, 'UTF-8'); ?>">
                  View <?= htmlspecialchars($video['sourceLabel'], ENT_QUOTES, 'UTF-8'); ?>
                </a>
              <?php endif; ?>
              <a class="watch-secondary-link" aria-label="Browse all videos"
                href="<?= htmlspecialchars(hw_watch_url('', $basePath, $usePrettyUrls), ENT_QUOTES, 'UTF-8'); ?>">
                Browse all videos
              </a>
            </div>
          </div>
        </article>

        <section aria-labelledby="more-videos-heading">
          <h2 id="more-videos-heading" class="watch-section-heading">More videos from HappierMe</h2>
          <div class="watch-grid">
            <?php
            $shown = 0;
            foreach ($catalog as $entry):
              if ($entry['slug'] === ($video['slug'] ?? '')) {
                continue;
              }
              if ($shown >= 6) {
                break;
              }
              $shown++;
              ?>
              <a class="watch-card"
                href="<?= htmlspecialchars(hw_watch_url($entry['slug'], $basePath, $usePrettyUrls), ENT_QUOTES, 'UTF-8'); ?>">
                <div class="watch-card-thumb">
                  <img src="<?= htmlspecialchars($entry['thumbnailUrl'], ENT_QUOTES, 'UTF-8'); ?>"
                    alt="<?= htmlspecialchars($entry['title'], ENT_QUOTES, 'UTF-8'); ?>" loading="lazy" />
                  <span class="watch-card-play" aria-hidden="true">
                    <svg width="16" height="18" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 10L1 19V1L17 10Z" fill="#ffffff" />
                    </svg>
                  </span>
                </div>
                <div class="watch-card-body">
                  <span class="watch-card-cat"><?= htmlspecialchars($entry['category'], ENT_QUOTES, 'UTF-8'); ?></span>
                  <h3 class="watch-card-title"><?= htmlspecialchars($entry['title'], ENT_QUOTES, 'UTF-8'); ?></h3>
                  <p class="watch-card-desc"><?= htmlspecialchars($entry['description'], ENT_QUOTES, 'UTF-8'); ?></p>
                </div>
              </a>
            <?php endforeach; ?>
          </div>
        </section>

      <?php elseif ($mode === 'index'): ?>
        <nav class="watch-breadcrumb" aria-label="Breadcrumb">
          <a href="<?= htmlspecialchars($assetPrefix, ENT_QUOTES, 'UTF-8'); ?>">Home</a>
          <span aria-hidden="true">/</span>
          <span>Videos</span>
        </nav>

        <header class="watch-hub-header">
          <h1 class="watch-title">HappierMe Video Library</h1>
          <p class="watch-hub-subtitle">Watch guided introductions, breathing exercises, expert talks, and practical
            insights on mental wellbeing, relationships, and emotional intelligence.</p>
        </header>

        <div class="watch-grid">
          <?php foreach ($catalog as $entry): ?>
            <a class="watch-card"
              href="<?= htmlspecialchars(hw_watch_url($entry['slug'], $basePath, $usePrettyUrls), ENT_QUOTES, 'UTF-8'); ?>">
              <div class="watch-card-thumb">
                <img src="<?= htmlspecialchars($entry['thumbnailUrl'], ENT_QUOTES, 'UTF-8'); ?>"
                  alt="<?= htmlspecialchars($entry['title'], ENT_QUOTES, 'UTF-8'); ?>" loading="lazy" />
                <span class="watch-card-play" aria-hidden="true">
                  <svg width="16" height="18" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 10L1 19V1L17 10Z" fill="#ffffff" />
                  </svg>
                </span>
              </div>
              <div class="watch-card-body">
                <span class="watch-card-cat"><?= htmlspecialchars($entry['category'], ENT_QUOTES, 'UTF-8'); ?></span>
                <h2 class="watch-card-title"><?= htmlspecialchars($entry['title'], ENT_QUOTES, 'UTF-8'); ?></h2>
                <p class="watch-card-desc"><?= htmlspecialchars($entry['description'], ENT_QUOTES, 'UTF-8'); ?></p>
              </div>
            </a>
          <?php endforeach; ?>
        </div>

      <?php else: ?>
        <div class="watch-not-found">
          <h1 class="watch-title">Video not found</h1>
          <p class="watch-description" style="margin: 0 auto 24px;">We could not find a video at that path. Explore our
            full collection of HappierMe videos below.</p>
          <a class="watch-cta-btn" aria-label="Browse all videos"
            href="<?= htmlspecialchars(hw_watch_url('', $basePath, $usePrettyUrls), ENT_QUOTES, 'UTF-8'); ?>">
            Browse all videos
          </a>
        </div>
      <?php endif; ?>
    </div>
  </main>

  <?php hw_watch_render_include(__DIR__ . '/includes/footer.php', $assetPrefix); ?>
  <?php hw_watch_render_include(__DIR__ . '/includes/vendor-footer.php', $assetPrefix); ?>
</body>

</html>