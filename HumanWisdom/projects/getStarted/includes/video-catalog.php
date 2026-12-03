<?php
/**
 * Central catalog, safe path resolver, and VideoObject JSON-LD helper
 * for HappierMe PHP pages and dedicated watch pages.
 */

if (!defined('HW_WATCH_CDN_ORIGIN')) {
    define('HW_WATCH_CDN_ORIGIN', 'https://d1tenzemoxuh75.cloudfront.net');
}

if (!defined('HW_WATCH_S3_ORIGIN')) {
    define('HW_WATCH_S3_ORIGIN', 'https://humanwisdoms3.s3.eu-west-2.amazonaws.com');
}

if (!defined('HW_WATCH_DEFAULT_THUMBNAIL')) {
    define('HW_WATCH_DEFAULT_THUMBNAIL', 'https://d1tenzemoxuh75.cloudfront.net/website/imgs/website_share.jpg');
}

if (!function_exists('hw_watch_base_path')) {
    /**
     * Site-root-relative base ("" when mounted at /, or "/getStarted" in subdir).
     */
    function hw_watch_base_path()
    {
        if (!empty($GLOBALS['HW_WATCH_BASE'])) {
            return rtrim((string) $GLOBALS['HW_WATCH_BASE'], '/');
        }
        $script = str_replace('\\', '/', $_SERVER['SCRIPT_NAME'] ?? '');
        if (preg_match('#/(pages|blogs)/#', $script)) {
            $dir = dirname(dirname($script));
        } else {
            $dir = dirname($script);
        }
        if ($dir === '/' || $dir === '\\' || $dir === '.' || $dir === '') {
            return '';
        }
        return rtrim($dir, '/');
    }
}

if (!function_exists('hw_watch_origin')) {
    function hw_watch_origin()
    {
        $host = trim((string) ($_SERVER['HTTP_HOST'] ?? ''));
        if ($host === '' || strpos($host, 'cli') === 0) {
            return 'https://happierme.app';
        }
        $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
        return $scheme . '://' . $host;
    }
}

if (!function_exists('hw_watch_pretty_urls_enabled')) {
    /**
     * Use clean /watch/... links when Apache rewrite is active (REQUEST_URI has no .php),
     * and /watch.php?v=... when accessed directly via watch.php (e.g. PHP built-in server).
     */
    function hw_watch_pretty_urls_enabled()
    {
        $uriPath = (string) parse_url((string) ($_SERVER['REQUEST_URI'] ?? ''), PHP_URL_PATH);
        if (strpos($uriPath, '.php') !== false) {
            return false;
        }
        $serverSoft = strtolower((string) ($_SERVER['SERVER_SOFTWARE'] ?? ''));
        if (strpos($serverSoft, 'development server') !== false) {
            return false;
        }
        return true;
    }
}

if (!function_exists('hw_watch_catalog')) {
    /**
     * Key HappierMe videos across landing, solution pages, blogs, and app promos.
     */
    function hw_watch_catalog()
    {
        return [
            'meet-olly-ai' => [
                'slug' => 'meet-olly-ai',
                'title' => 'Meet Olly AI, Your Personal Guide Inside HappierMe',
                'description' => 'Talk to Olly AI about stress, anxiety, relationships, habits, parenting, or work. Olly listens without judgment and guides you to trusted, expert-backed resources.',
                'type' => 'mp4',
                'contentUrl' => HW_WATCH_CDN_ORIGIN . '/onboarding/olly_AI.mp4',
                'thumbnailUrl' => HW_WATCH_CDN_ORIGIN . '/website/meetolly.webp',
                'uploadDate' => '2025-01-01T00:00:00+00:00',
                'category' => 'AI Guide',
                'sourcePage' => '/',
                'sourceLabel' => 'HappierMe Home',
                'ctaLabel' => 'Chat with Olly now',
                'ctaUrl' => 'https://happierme.app/adults/chat-bot',
                'aliases' => [
                    'onboarding/olly_AI.mp4',
                    'onboarding-olly_AI.mp4',
                    'olly_AI.mp4',
                ],
            ],
            'discover-happierme' => [
                'slug' => 'discover-happierme',
                'title' => 'Discover HappierMe in Just 1 Minute',
                'description' => 'An introduction to HappierMe — learn how self-awareness, emotional intelligence, and daily life skills can help you prevent problems and live a happier life.',
                'type' => 'youtube',
                'youtubeId' => 'MgsYk1SZh-w',
                'contentUrl' => 'https://www.youtube.com/watch?v=MgsYk1SZh-w',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/MgsYk1SZh-w?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => HW_WATCH_CDN_ORIGIN . '/website/yt_coverimg.webp',
                'fallbackThumbnailUrl' => 'https://i.ytimg.com/vi/MgsYk1SZh-w/hqdefault.jpg',
                'duration' => 'PT1M',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Introduction',
                'sourcePage' => '/',
                'sourceLabel' => 'HappierMe Home',
                'ctaLabel' => 'Try HappierMe for free',
                'ctaUrl' => '/organisation-choose/happierme',
            ],
            'humming-bee-breathing' => [
                'slug' => 'humming-bee-breathing',
                'title' => 'Humming Bee Breathing Exercise — Feel Better Now',
                'description' => 'Practice the Humming Bee breathing exercise from HappierMe Feel Better Now to calm your nervous system, ease stress, and quiet a busy mind in two minutes.',
                'type' => 'mp4',
                'contentUrl' => HW_WATCH_CDN_ORIGIN . '/breathing/videos/1.5.mp4',
                'thumbnailUrl' => HW_WATCH_CDN_ORIGIN . '/website/webp/Feel_betternew.webp',
                'duration' => 'PT2M',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Breathing Exercise',
                'sourcePage' => '/',
                'sourceLabel' => 'Feel Better Now',
                'ctaLabel' => 'Explore Feel Better Now',
                'ctaUrl' => 'https://happierme.app/adults/feel-better-now',
                'aliases' => [
                    'breathing/videos/1.5.mp4',
                    'breathing-videos-1.5.mp4',
                ],
            ],
            'partnership-program' => [
                'slug' => 'partnership-program',
                'title' => 'HappierMe Partnership Program — How It Works',
                'description' => 'Learn how the HappierMe Partnership Program brings people together to spread mental wellbeing, plant trees, and earn an income sharing HappierMe.',
                'type' => 'mp4',
                'contentUrl' => HW_WATCH_S3_ORIGIN . '/website/videos/partnership.mp4',
                'thumbnailUrl' => HW_WATCH_S3_ORIGIN . '/website/webp/website_partnership.webp',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Partnerships',
                'sourcePage' => '/pages/partnership',
                'sourceLabel' => 'Partnership Program',
                'ctaLabel' => 'Become a partner',
                'ctaUrl' => 'https://happierme.app/adults/partnership-webpage/partnership-index',
                'aliases' => [
                    'website/videos/partnership.mp4',
                    'website-videos-partnership.mp4',
                ],
            ],
            'partnership-program-overview' => [
                'slug' => 'partnership-program-overview',
                'title' => 'HappierMe Partnership Program Overview',
                'description' => 'Discover how partnering with HappierMe helps individuals, coaches, and communities share emotional intelligence and mental wellbeing tools worldwide.',
                'type' => 'mp4',
                'contentUrl' => HW_WATCH_S3_ORIGIN . '/partnership/videos/partnership_program_01.mp4',
                'thumbnailUrl' => HW_WATCH_S3_ORIGIN . '/assets/webp/pp_video_01.webp',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Partnerships',
                'sourcePage' => '/pages/partnership',
                'sourceLabel' => 'Partnership Program',
                'ctaLabel' => 'Explore Partnership Program',
                'ctaUrl' => 'https://happierme.app/adults/partnership-webpage/partnership-index',
                'aliases' => [
                    'partnership/videos/partnership_program_01.mp4',
                    'partnership-videos-partnership_program_01.mp4',
                    'partnership_program_01.mp4',
                ],
            ],
            'partnership-benefits' => [
                'slug' => 'partnership-benefits',
                'title' => 'Why Partner With HappierMe',
                'description' => 'Explore the benefits of joining the HappierMe Partnership Program and helping others build emotional intelligence and resilience.',
                'type' => 'mp4',
                'contentUrl' => HW_WATCH_S3_ORIGIN . '/partnership/videos/partnership_program_02.mp4',
                'thumbnailUrl' => HW_WATCH_S3_ORIGIN . '/assets/svgs/tiles/partnership/pp_video_02.png',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Partnerships',
                'sourcePage' => '/pages/partnership',
                'sourceLabel' => 'Partnership Program',
                'ctaLabel' => 'Explore Partnership Program',
                'ctaUrl' => 'https://happierme.app/adults/partnership-webpage/partnership-index',
                'aliases' => [
                    'partnership/videos/partnership_program_02.mp4',
                    'partnership-videos-partnership_program_02.mp4',
                ],
            ],
            'happierme-for-work' => [
                'slug' => 'happierme-for-work',
                'title' => 'How to Boost Wellbeing and Productivity Using Human Skills',
                'description' => 'See how HappierMe for Work helps organisations improve employee wellbeing, emotional intelligence, communication, and leadership.',
                'type' => 'youtube',
                'youtubeId' => 'ROP4llA74DA',
                'contentUrl' => 'https://www.youtube.com/watch?v=ROP4llA74DA',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/ROP4llA74DA?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => HW_WATCH_CDN_ORIGIN . '/website/webp/Youtube+player.webp',
                'fallbackThumbnailUrl' => 'https://i.ytimg.com/vi/ROP4llA74DA/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Workplace Wellbeing',
                'sourcePage' => '/pages/work',
                'sourceLabel' => 'HappierMe for Work',
                'ctaLabel' => 'Explore HappierMe for Work',
                'ctaUrl' => '/pages/work',
            ],
            'happierme-for-teenagers' => [
                'slug' => 'happierme-for-teenagers',
                'title' => 'HappierMe for Teenagers — Skills for a Happier Life',
                'description' => 'Discover how the HappierMe Teenagers app helps young people manage emotions, overcome stress and anxiety, and build healthy friendships.',
                'type' => 'youtube',
                'youtubeId' => 'HJ4Rkc1bX70',
                'contentUrl' => 'https://www.youtube.com/watch?v=HJ4Rkc1bX70',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/HJ4Rkc1bX70?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => HW_WATCH_CDN_ORIGIN . '/website/yt-player.png',
                'fallbackThumbnailUrl' => 'https://i.ytimg.com/vi/HJ4Rkc1bX70/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Teenagers',
                'sourcePage' => '/pages/teenagers',
                'sourceLabel' => 'HappierMe for Teenagers',
                'ctaLabel' => 'Explore HappierMe for Teenagers',
                'ctaUrl' => '/pages/teenagers',
            ],
            'transform-your-happiness' => [
                'slug' => 'transform-your-happiness',
                'title' => 'The One Insight That Can Transform Your Happiness',
                'description' => 'Dr Manoj Krishna, founder of HappierMe, shares a foundational insight into how understanding your own mind can reduce suffering and transform happiness.',
                'type' => 'youtube',
                'youtubeId' => 'qcOZnwQ3jxM',
                'contentUrl' => 'https://www.youtube.com/watch?v=qcOZnwQ3jxM',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/qcOZnwQ3jxM?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/qcOZnwQ3jxM/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'About HappierMe',
                'sourcePage' => '/pages/about-us',
                'sourceLabel' => 'About HappierMe',
                'ctaLabel' => 'Read our story',
                'ctaUrl' => '/pages/about-us',
            ],
            'happierme-adults-intro' => [
                'slug' => 'happierme-adults-intro',
                'title' => 'Introduction to HappierMe for Adults',
                'description' => 'Take a guided tour of the HappierMe app for adults — modules, guided journaling, audio meditations, and tools for lasting change.',
                'type' => 'mp4',
                'contentUrl' => HW_WATCH_S3_ORIGIN . '/website/videos/adults_intro.mp4',
                'thumbnailUrl' => HW_WATCH_S3_ORIGIN . '/website/webp/intro_happierme.webp',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Introduction',
                'sourcePage' => '/pages/nfsn-landing',
                'sourceLabel' => 'HappierMe Overview',
                'ctaLabel' => 'Try HappierMe for free',
                'ctaUrl' => '/organisation-choose/happierme',
                'aliases' => [
                    'website/videos/adults_intro.mp4',
                    'website-videos-adults_intro.mp4',
                ],
            ],
            'happierme-launch' => [
                'slug' => 'happierme-launch',
                'title' => 'HappierMe — Your Companion for Mental Wellbeing',
                'description' => 'An overview of HappierMe and how self-awareness helps address the root causes of stress, anxiety, and relationship challenges.',
                'type' => 'mp4',
                'contentUrl' => HW_WATCH_S3_ORIGIN . '/website/videos/launch.mp4',
                'thumbnailUrl' => HW_WATCH_S3_ORIGIN . '/website/webp/intro_happierme.webp',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Introduction',
                'sourcePage' => '/pages/nfsn-landing',
                'sourceLabel' => 'HappierMe Overview',
                'ctaLabel' => 'Try HappierMe for free',
                'ctaUrl' => '/organisation-choose/happierme',
                'aliases' => [
                    'website/videos/launch.mp4',
                    'website-videos-launch.mp4',
                ],
            ],
            'nfsn-family-support' => [
                'slug' => 'nfsn-family-support',
                'title' => 'HappierMe and the National Family Support Network',
                'description' => 'See how HappierMe partners with the National Family Support Network to support family mental wellbeing and emotional resilience.',
                'type' => 'youtube',
                'youtubeId' => '3hdc9uyZgaI',
                'contentUrl' => 'https://www.youtube.com/watch?v=3hdc9uyZgaI',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/3hdc9uyZgaI?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => HW_WATCH_S3_ORIGIN . '/website/webp/family-video.webp',
                'fallbackThumbnailUrl' => 'https://i.ytimg.com/vi/3hdc9uyZgaI/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Partnerships',
                'sourcePage' => '/pages/nfsn',
                'sourceLabel' => 'HappierMe & NFSN',
                'ctaLabel' => 'Learn more',
                'ctaUrl' => '/pages/nfsn',
            ],
            'power-of-emotional-intelligence' => [
                'slug' => 'power-of-emotional-intelligence',
                'title' => 'Understanding Emotional Intelligence and Mental Wellbeing',
                'description' => 'Explore how emotional intelligence and self-awareness help you navigate difficult feelings, build stronger relationships, and prevent burnout.',
                'type' => 'youtube',
                'youtubeId' => 'y5hd9MHnUyM',
                'contentUrl' => 'https://www.youtube.com/watch?v=y5hd9MHnUyM',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/y5hd9MHnUyM?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/y5hd9MHnUyM/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Emotional Intelligence',
                'sourcePage' => '/blogs/power-emotional-intelligence',
                'sourceLabel' => 'HappierMe Blog',
                'ctaLabel' => 'Explore our blog',
                'ctaUrl' => '/blogs/blog-index',
            ],
            'wisdom-for-a-happier-life' => [
                'slug' => 'wisdom-for-a-happier-life',
                'title' => 'Wisdom for a Happier Life',
                'description' => 'Understand how self-knowledge and wisdom help reduce workplace conflict, retain talent, and support students and educators.',
                'type' => 'youtube',
                'youtubeId' => 'GYbpYnkGJ0U',
                'contentUrl' => 'https://www.youtube.com/watch?v=GYbpYnkGJ0U',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/GYbpYnkGJ0U?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/GYbpYnkGJ0U/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Wisdom & Learning',
                'sourcePage' => '/blogs/wisdom-comes-from-understanding-yourself-not-from-experience',
                'sourceLabel' => 'HappierMe Blog',
                'ctaLabel' => 'Explore our blog',
                'ctaUrl' => '/blogs/blog-index',
            ],
            'overcoming-stress' => [
                'slug' => 'overcoming-stress',
                'title' => 'How Can We Avoid and Overcome Stress?',
                'description' => 'Learn practical, self-awareness-based ways to address the root causes of stress and build lasting calm.',
                'type' => 'youtube',
                'youtubeId' => '9xMbiLx7y1g',
                'contentUrl' => 'https://www.youtube.com/watch?v=9xMbiLx7y1g',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/9xMbiLx7y1g?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/9xMbiLx7y1g/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Stress Management',
                'sourcePage' => '/blogs/stress-impacts-performance-at-work',
                'sourceLabel' => 'Stress & Performance',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/stress-impacts-performance-at-work',
            ],
            'conflict-and-relationships' => [
                'slug' => 'conflict-and-relationships',
                'title' => 'Deepening Relationships and Resolving Interpersonal Conflict',
                'description' => 'Discover how self-awareness helps reduce conflict at work and in personal relationships.',
                'type' => 'youtube',
                'youtubeId' => 'VLQJKIf0n8k',
                'contentUrl' => 'https://www.youtube.com/watch?v=VLQJKIf0n8k',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/VLQJKIf0n8k?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/VLQJKIf0n8k/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Relationships',
                'sourcePage' => '/blogs/find-love-and-deepen-your-relationships',
                'sourceLabel' => 'Relationships Blog',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/find-love-and-deepen-your-relationships',
            ],
            'workplace-wellbeing' => [
                'slug' => 'workplace-wellbeing',
                'title' => 'Addressing Health and Wellbeing at Work',
                'description' => 'Insights on emotional intelligence, workplace wellbeing, and caring for mental health in demanding environments.',
                'type' => 'youtube',
                'youtubeId' => 'hW9WCSqDHNw',
                'contentUrl' => 'https://www.youtube.com/watch?v=hW9WCSqDHNw',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/hW9WCSqDHNw?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/hW9WCSqDHNw/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Workplace Wellbeing',
                'sourcePage' => '/blogs/worker-says',
                'sourceLabel' => 'Workplace Blog',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/worker-says',
            ],
            'five-tips-to-be-happier' => [
                'slug' => 'five-tips-to-be-happier',
                'title' => '5 Tips to Be Happier Every Day',
                'description' => 'Five practical, self-awareness habits that support everyday calm, clarity, and happiness.',
                'type' => 'youtube',
                'youtubeId' => '7237BsN5cio',
                'contentUrl' => 'https://www.youtube.com/watch?v=7237BsN5cio',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/7237BsN5cio?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/7237BsN5cio/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Happiness',
                'sourcePage' => '/blogs/5-tips-happier',
                'sourceLabel' => '5 Tips to Be Happier',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/5-tips-happier',
            ],
            'introducing-happierme-app' => [
                'slug' => 'introducing-happierme-app',
                'title' => 'Introducing the HappierMe App: How to Use It and Why It Helps',
                'description' => 'Walk through how the HappierMe app supports healing strained relationships and building emotional intelligence.',
                'type' => 'youtube',
                'youtubeId' => 'usBs0EUJIY8',
                'contentUrl' => 'https://www.youtube.com/watch?v=usBs0EUJIY8',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/usBs0EUJIY8?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/usBs0EUJIY8/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'App Guide',
                'sourcePage' => '/blogs/healing-a-strained-relationship',
                'sourceLabel' => 'Healing Relationships',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/healing-a-strained-relationship',
            ],
            'wisdom-for-relationships-and-success' => [
                'slug' => 'wisdom-for-relationships-and-success',
                'title' => 'How to Use Wisdom to Enhance Your Relationships and Achieve Success',
                'description' => 'Explore practical wisdom for strengthening relationships, resolving misunderstandings, and succeeding in life.',
                'type' => 'youtube',
                'youtubeId' => 'mz91oY29obg',
                'contentUrl' => 'https://www.youtube.com/watch?v=mz91oY29obg',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/mz91oY29obg?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/mz91oY29obg/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Relationships',
                'sourcePage' => '/blogs/healing-a-strained-relationship',
                'sourceLabel' => 'Healing Relationships',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/healing-a-strained-relationship',
            ],
            'connect-with-your-wisdom' => [
                'slug' => 'connect-with-your-wisdom',
                'title' => 'Connect With Your Wisdom, Live Your Best Life',
                'description' => 'Learn how connecting with inner wisdom helps reduce workplace conflict and foster collaboration.',
                'type' => 'youtube',
                'youtubeId' => 'rJV8eu8WM1Q',
                'contentUrl' => 'https://www.youtube.com/watch?v=rJV8eu8WM1Q',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/rJV8eu8WM1Q?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/rJV8eu8WM1Q/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Workplace Wellbeing',
                'sourcePage' => '/blogs/how-can-organizations-reduce-workplace-conflict-and-boost-collaboration',
                'sourceLabel' => 'Workplace Collaboration',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/how-can-organizations-reduce-workplace-conflict-and-boost-collaboration',
            ],
            'live-with-less-stress' => [
                'slug' => 'live-with-less-stress',
                'title' => 'How to Live With Less Stress',
                'description' => 'Understand what triggers chronic stress in the mind and how self-awareness helps you live with greater ease.',
                'type' => 'youtube',
                'youtubeId' => 'vTjRTvDRWrw',
                'contentUrl' => 'https://www.youtube.com/watch?v=vTjRTvDRWrw',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/vTjRTvDRWrw?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/vTjRTvDRWrw/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Stress Management',
                'sourcePage' => '/blogs/live-with-less-stress',
                'sourceLabel' => 'Live With Less Stress',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/live-with-less-stress',
            ],
            'mental-health-prevention' => [
                'slug' => 'mental-health-prevention',
                'title' => 'Why Prevention Matters in Mental Health',
                'description' => 'Learn why addressing the root causes of mental distress early helps prevent bigger mental health challenges.',
                'type' => 'youtube',
                'youtubeId' => 'L_3mdtY1fWs',
                'contentUrl' => 'https://www.youtube.com/watch?v=L_3mdtY1fWs',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/L_3mdtY1fWs?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/L_3mdtY1fWs/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Mental Health',
                'sourcePage' => '/blogs/mental-health-preventation',
                'sourceLabel' => 'Mental Health Prevention',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/mental-health-preventation',
            ],
            'human-intelligence-and-ai' => [
                'slug' => 'human-intelligence-and-ai',
                'title' => 'To Regulate AI, We Need to Improve Human Intelligence',
                'description' => 'Explore why developing human wisdom and emotional intelligence is essential in the age of artificial intelligence.',
                'type' => 'youtube',
                'youtubeId' => 'kNMcacX5TiA',
                'contentUrl' => 'https://www.youtube.com/watch?v=kNMcacX5TiA',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/kNMcacX5TiA?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/kNMcacX5TiA/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Human Intelligence',
                'sourcePage' => '/blogs/to-regulate-ai-we-need-to-improve-human-intelligence',
                'sourceLabel' => 'AI & Human Intelligence',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/to-regulate-ai-we-need-to-improve-human-intelligence',
            ],
            'students-flourish' => [
                'slug' => 'students-flourish',
                'title' => 'Helping Students Flourish With Self-Awareness',
                'description' => 'See how HappierMe supports schools, universities, and students to manage stress and thrive.',
                'type' => 'youtube',
                'youtubeId' => 'wrLXICd6Zuw',
                'contentUrl' => 'https://www.youtube.com/watch?v=wrLXICd6Zuw',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/wrLXICd6Zuw?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/wrLXICd6Zuw/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Education',
                'sourcePage' => '/blogs/students-flourish',
                'sourceLabel' => 'Students Flourish',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/students-flourish',
            ],
            'finding-inner-peace' => [
                'slug' => 'finding-inner-peace',
                'title' => 'Finding Inner Peace: Harnessing the Power of Wisdom',
                'description' => 'Discover how self-awareness opens a path to peace within yourself and deeper resilience.',
                'type' => 'youtube',
                'youtubeId' => 'Fthu7yVCgP4',
                'contentUrl' => 'https://www.youtube.com/watch?v=Fthu7yVCgP4',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/Fthu7yVCgP4?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/Fthu7yVCgP4/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Inner Peace',
                'sourcePage' => '/blogs/wisdom-provides-a-path-to-peace-in-ourselves',
                'sourceLabel' => 'Peace in Ourselves',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/wisdom-provides-a-path-to-peace-in-ourselves',
            ],
            'make-the-world-a-better-place' => [
                'slug' => 'make-the-world-a-better-place',
                'title' => 'How Can We Make the World a Better Place?',
                'description' => 'Explore how personal self-awareness and compassion contribute to a more peaceful world.',
                'type' => 'youtube',
                'youtubeId' => 'Qql7xTP3BF0',
                'contentUrl' => 'https://www.youtube.com/watch?v=Qql7xTP3BF0',
                'embedUrl' => 'https://www.youtube-nocookie.com/embed/Qql7xTP3BF0?rel=0&modestbranding=1&playsinline=1',
                'thumbnailUrl' => 'https://i.ytimg.com/vi/Qql7xTP3BF0/hqdefault.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Inner Peace',
                'sourcePage' => '/blogs/wisdom-provides-a-path-to-peace-in-ourselves',
                'sourceLabel' => 'Peace in Ourselves',
                'ctaLabel' => 'Read the article',
                'ctaUrl' => '/blogs/wisdom-provides-a-path-to-peace-in-ourselves',
            ],
            'pathway-introduction' => [
                'slug' => 'pathway-introduction',
                'title' => 'Introduction to PATHWAY — HappierMe Guided Program',
                'description' => 'Meet PATHWAY, HappierMe’s 5-step guided program to understand yourself, manage emotions, and live your best life.',
                'type' => 'mp4',
                'contentUrl' => HW_WATCH_CDN_ORIGIN . '/Introduction/videos/Intro_pathway.mp4',
                'thumbnailUrl' => HW_WATCH_S3_ORIGIN . '/assets/images/tiles/video_posters/introduction/introduction_01.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Guided Program',
                'sourcePage' => '/adults/pathway/',
                'sourceLabel' => 'PATHWAY Program',
                'ctaLabel' => 'Explore PATHWAY in app',
                'ctaUrl' => 'https://happierme.app/adults/pathway/',
                'aliases' => [
                    'Introduction/videos/Intro_pathway.mp4',
                    'Introduction-videos-Intro_pathway.mp4',
                ],
            ],
            'manage-your-emotions-pathway' => [
                'slug' => 'manage-your-emotions-pathway',
                'title' => 'Manage Your Emotions — PATHWAY Guide',
                'description' => 'Learn how understanding your emotions helps you respond calmly instead of reacting automatically.',
                'type' => 'mp4',
                'contentUrl' => HW_WATCH_CDN_ORIGIN . '/Introduction/videos/emotions_pathway.mp4',
                'thumbnailUrl' => HW_WATCH_S3_ORIGIN . '/assets/images/tiles/video_posters/introduction/introduction_01.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Guided Program',
                'sourcePage' => '/pages/faq',
                'sourceLabel' => 'HappierMe FAQ',
                'ctaLabel' => 'Explore Manage Your Emotions',
                'ctaUrl' => 'https://happierme.app/adults/pathway/manage-your-emotions',
                'aliases' => [
                    'Introduction/videos/emotions_pathway.mp4',
                    'Introduction-videos-emotions_pathway.mp4',
                ],
            ],
            'understand-your-mind-pathway' => [
                'slug' => 'understand-your-mind-pathway',
                'title' => 'Understand How Your Mind Works — PATHWAY Guide',
                'description' => 'Explore how conditioned patterns in your mind shape thoughts and feelings, and how awareness brings freedom.',
                'type' => 'mp4',
                'contentUrl' => HW_WATCH_CDN_ORIGIN . '/Introduction/videos/mind_pathway.mp4',
                'thumbnailUrl' => HW_WATCH_S3_ORIGIN . '/assets/images/tiles/video_posters/introduction/introduction_01.jpg',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Guided Program',
                'sourcePage' => '/pages/faq',
                'sourceLabel' => 'HappierMe FAQ',
                'ctaLabel' => 'Explore How Your Mind Works',
                'ctaUrl' => 'https://happierme.app/adults/pathway/understand-how-your-mind-works',
                'aliases' => [
                    'Introduction/videos/mind_pathway.mp4',
                    'Introduction-videos-mind_pathway.mp4',
                ],
            ],
            'tapping-exercises' => [
                'slug' => 'tapping-exercises',
                'title' => 'Feel Better With Tapping Exercises',
                'description' => 'Follow this guided tapping exercise to calm overwhelming emotions and restore balance.',
                'type' => 'mp4',
                'contentUrl' => HW_WATCH_CDN_ORIGIN . '/get-support-now/videos/1.6.mp4',
                'thumbnailUrl' => HW_WATCH_CDN_ORIGIN . '/website/webp/Feel_betternew.webp',
                'uploadDate' => '2024-01-01T00:00:00+00:00',
                'category' => 'Feel Better Now',
                'sourcePage' => '/blogs/difficult-emotions',
                'sourceLabel' => 'Difficult Emotions Guide',
                'ctaLabel' => 'Explore Feel Better Now',
                'ctaUrl' => 'https://happierme.app/adults/feel-better-now',
                'aliases' => [
                    'get-support-now/videos/1.6.mp4',
                    'get-support-now-videos-1.6.mp4',
                ],
            ],
        ];
    }
}

if (!function_exists('hw_watch_build_schema')) {
    /**
     * Build a VideoObject associative array for a catalog video entry.
     */
    function hw_watch_build_schema(array $video, $watchPageUrl)
    {
        $ogImage = $video['thumbnailUrl'] ?? HW_WATCH_DEFAULT_THUMBNAIL;
        $schema = [
            '@context' => 'https://schema.org',
            '@type' => 'VideoObject',
            'name' => $video['title'],
            'description' => $video['description'],
            'thumbnailUrl' => [$ogImage],
            'uploadDate' => $video['uploadDate'] ?? '2024-01-01T00:00:00+00:00',
            'publisher' => [
                '@type' => 'Organization',
                'name' => 'HappierMe',
                'url' => 'https://happierme.app/',
                'logo' => [
                    '@type' => 'ImageObject',
                    'url' => 'https://d1tenzemoxuh75.cloudfront.net/assets/images/logo/logo_favicon_transparent_v3.png',
                ],
            ],
            'mainEntityOfPage' => [
                '@type' => 'WebPage',
                '@id' => $watchPageUrl,
            ],
        ];

        if (!empty($video['fallbackThumbnailUrl'])) {
            $schema['thumbnailUrl'][] = $video['fallbackThumbnailUrl'];
        }
        if (!empty($video['duration'])) {
            $schema['duration'] = $video['duration'];
        }
        if (!empty($video['contentUrl'])) {
            $schema['contentUrl'] = $video['contentUrl'];
        }
        if (($video['type'] ?? '') === 'youtube' && !empty($video['embedUrl'])) {
            $schema['embedUrl'] = $video['embedUrl'];
        } else {
            $schema['embedUrl'] = $watchPageUrl;
        }
        return $schema;
    }
}

if (!function_exists('hw_watch_render_schema_for_slugs')) {
    /**
     * Output <script type="application/ld+json"> VideoObject tag(s) for one or more
     * curated slugs in the <head> of landing/solution/blog PHP pages.
     */
    function hw_watch_render_schema_for_slugs(array $slugs)
    {
        $catalog = hw_watch_catalog();
        $schemas = [];
        foreach ($slugs as $slug) {
            if (!isset($catalog[$slug])) {
                continue;
            }
            $watchPageUrl = 'https://happierme.app/watch/' . $slug;
            $schemas[] = hw_watch_build_schema($catalog[$slug], $watchPageUrl);
        }
        if (empty($schemas)) {
            return;
        }
        $payload = count($schemas) === 1 ? $schemas[0] : $schemas;
        $json = json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        if ($json !== false) {
            echo '<script type="application/ld+json">' . "\n" . $json . "\n</script>\n";
        }
    }
}

if (!function_exists('hw_render_inline_youtube_facade')) {
    /**
     * Render a 16:9 click-to-play inline YouTube facade (same pattern as index/work/teenagers).
     * Loads the YouTube iframe only when clicked so non-watch pages stay fast and
     * do not expose supplementary <iframe src="youtube.com"> embeds to crawlers.
     */
    function hw_render_inline_youtube_facade($youtubeId, $title = 'YouTube video player', $thumbUrl = '', $wrapperClass = 'youtube-player hw-yt-facade', $wrapperStyle = '')
    {
        $ytId = preg_replace('/[^A-Za-z0-9_-]/', '', (string) $youtubeId);
        if ($ytId === '') {
            return;
        }
        $thumb = $thumbUrl !== '' ? $thumbUrl : ('https://i.ytimg.com/vi/' . $ytId . '/hqdefault.jpg');
        $embedSrc = 'https://www.youtube-nocookie.com/embed/' . $ytId . '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
        $safeTitle = htmlspecialchars((string) $title, ENT_QUOTES, 'UTF-8');
        $safeThumb = htmlspecialchars((string) $thumb, ENT_QUOTES, 'UTF-8');
        $safeEmbed = htmlspecialchars($embedSrc, ENT_QUOTES, 'UTF-8');
        $safeClass = htmlspecialchars(trim((string) $wrapperClass), ENT_QUOTES, 'UTF-8');
        // Force true 16:9 sizing on wrapper (overriding fixed-height .cvideo_b / .yt-embed rules) and avoid black edges.
        $baseStyle = 'position:relative;display:block;width:100%;height:auto !important;max-height:none !important;aspect-ratio:16/9 !important;padding:0 !important;border:0 !important;overflow:hidden;background:transparent;isolation:isolate;';
        $fullStyle = htmlspecialchars($baseStyle . ($wrapperStyle !== '' ? $wrapperStyle : ''), ENT_QUOTES, 'UTF-8');

        echo '<div class="' . $safeClass . '" style="' . $fullStyle . '">' . "\n";
        echo '  <button type="button" class="hw-yt-facade-btn" aria-label="Play ' . $safeTitle . '" style="position:absolute;inset:0;width:100%;height:100%;border:0 !important;outline:0 !important;padding:0;margin:0;background:transparent;cursor:pointer;z-index:2;display:block;">' . "\n";
        echo '    <img src="' . $safeThumb . '" alt="' . $safeTitle . '" loading="lazy" style="width:100% !important;height:100% !important;max-width:none !important;max-height:none !important;object-fit:cover !important;display:block;border-radius:0;" />' . "\n";
        echo '    <span aria-hidden="true" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;width:68px;height:48px;border-radius:12px;background:rgba(0,0,0,0.65);">' . "\n";
        echo '      <svg width="20" height="20" viewBox="0 0 18.37 19.18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.37 9.59L0 0V19.18L18.37 9.59Z" fill="#ffffff"/></svg>' . "\n";
        echo '    </span>' . "\n";
        echo '  </button>' . "\n";
        echo '  <iframe class="hw-yt-facade-frame" src="about:blank" data-src="' . $safeEmbed . '" title="' . $safeTitle . '" style="position:absolute !important;inset:0 !important;width:100% !important;height:100% !important;min-width:0 !important;min-height:0 !important;max-width:none !important;max-height:none !important;aspect-ratio:unset !important;margin:0 !important;padding:0 !important;border:0 !important;display:block !important;transform:scale(1.01);transform-origin:center center;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen></iframe>' . "\n";
        echo '</div>' . "\n";
    }
}

if (!function_exists('hw_watch_normalize_mp4_path')) {
    /**
     * Normalize both slash paths ("onboarding/olly_AI.mp4") and app-style encoded
     * videopage paths ("Introduction-videos-Intro_pathway.mp4", "get-support-now-videos-1.6.mp4")
     * into a safe relative media path. Returns '' if unsafe/invalid.
     */
    function hw_watch_normalize_mp4_path($rawPath)
    {
        $path = trim((string) $rawPath, " \t\n\r\0\x0B/");
        if ($path === '' || strpos($path, '..') !== false || strpos($path, '\\') !== false) {
            return '';
        }
        if (preg_match('#^https?://#i', $path)) {
            return '';
        }
        if (!preg_match('/^[A-Za-z0-9_.\/~-]+\.mp4$/', $path)) {
            return '';
        }

        if (strpos($path, '/') === false) {
            if (preg_match('/^get-support-now-videos-(.+)$/', $path, $m)) {
                $path = 'get-support-now/videos/' . str_replace('~', '-', $m[1]);
            } elseif (preg_match('/^wisdom-shorts-(.+)$/', $path, $m)) {
                $path = 'wisdom_shorts/videos/' . str_replace('~', '-', $m[1]);
            } elseif (strpos($path, '-videos-') !== false) {
                $path = str_replace('-', '/', $path);
                $path = str_replace('~', '-', $path);
            }
        }

        $path = ltrim(preg_replace('#/+#', '/', $path), '/');
        if ($path === '' || strpos($path, '..') !== false) {
            return '';
        }
        return $path;
    }
}

if (!function_exists('hw_watch_human_title_from_path')) {
    function hw_watch_human_title_from_path($path)
    {
        $base = pathinfo($path, PATHINFO_FILENAME);
        $base = str_replace(['_', '-'], ' ', $base);
        $base = trim(preg_replace('/\s+/', ' ', $base));
        if ($base === '') {
            return 'HappierMe Video';
        }
        return ucwords($base) . ' — HappierMe Video';
    }
}

if (!function_exists('hw_watch_request_path')) {
    /**
     * Extract path after /watch (from ?v=, ?path=, ?yt=, PATH_INFO, or REQUEST_URI).
     */
    function hw_watch_request_path()
    {
        foreach (['v', 'path'] as $qKey) {
            if (!empty($_GET[$qKey])) {
                return trim((string) $_GET[$qKey], '/');
            }
        }
        if (!empty($_GET['yt'])) {
            return 'yt/' . trim((string) $_GET['yt'], '/');
        }

        $pathInfo = isset($_SERVER['PATH_INFO']) ? (string) $_SERVER['PATH_INFO'] : '';
        if ($pathInfo !== '' && $pathInfo !== '/') {
            return trim($pathInfo, '/');
        }

        $uriPath = parse_url((string) ($_SERVER['REQUEST_URI'] ?? ''), PHP_URL_PATH);
        if (is_string($uriPath) && preg_match('#(?:^|/)watch(?:\.php)?(?:/(.*))?$#', $uriPath, $m)) {
            return trim((string) ($m[1] ?? ''), '/');
        }
        return '';
    }
}

if (!function_exists('hw_watch_find_by_youtube_id')) {
    function hw_watch_find_by_youtube_id($ytId)
    {
        foreach (hw_watch_catalog() as $item) {
            if (($item['type'] ?? '') === 'youtube' && ($item['youtubeId'] ?? '') === $ytId) {
                return $item;
            }
        }
        return null;
    }
}

if (!function_exists('hw_watch_find_by_alias')) {
    function hw_watch_find_by_alias($normalizedPath)
    {
        $lower = strtolower($normalizedPath);
        foreach (hw_watch_catalog() as $item) {
            foreach ($item['aliases'] ?? [] as $alias) {
                if (strtolower($alias) === $lower) {
                    return $item;
                }
            }
            if (!empty($item['contentUrl'])) {
                $urlPath = ltrim((string) parse_url($item['contentUrl'], PHP_URL_PATH), '/');
                if (strtolower($urlPath) === $lower) {
                    return $item;
                }
            }
        }
        return null;
    }
}

if (!function_exists('hw_watch_resolve_video')) {
    /**
     * Resolve current request to:
     *  - ['mode' => 'index'] when path is empty
     *  - ['mode' => 'video', 'video' => [...], 'canonicalPath' => '/watch/...'] on match
     *  - ['mode' => 'not_found'] on invalid path
     */
    function hw_watch_resolve_video($rawPath = null)
    {
        if ($rawPath === null) {
            $rawPath = hw_watch_request_path();
        }
        $rawPath = rawurldecode(trim((string) $rawPath, '/'));

        if ($rawPath === '') {
            return ['mode' => 'index'];
        }

        $catalog = hw_watch_catalog();

        if (isset($catalog[$rawPath])) {
            $item = $catalog[$rawPath];
            return [
                'mode' => 'video',
                'video' => $item,
                'canonicalPath' => '/watch/' . $item['slug'],
                'isCurated' => true,
            ];
        }

        if (preg_match('#^yt/([A-Za-z0-9_-]{11})$#', $rawPath, $m)) {
            $ytId = $m[1];
            $matched = hw_watch_find_by_youtube_id($ytId);
            if ($matched !== null) {
                return [
                    'mode' => 'video',
                    'video' => $matched,
                    'canonicalPath' => '/watch/' . $matched['slug'],
                    'isCurated' => true,
                ];
            }
            $customTitle = !empty($_GET['title']) ? trim((string) $_GET['title']) : 'HappierMe Video';
            return [
                'mode' => 'video',
                'video' => [
                    'slug' => 'yt/' . $ytId,
                    'title' => $customTitle,
                    'description' => 'Watch ' . $customTitle . ' on HappierMe — practical self-awareness, emotional intelligence, and mental wellbeing.',
                    'type' => 'youtube',
                    'youtubeId' => $ytId,
                    'contentUrl' => 'https://www.youtube.com/watch?v=' . $ytId,
                    'embedUrl' => 'https://www.youtube-nocookie.com/embed/' . $ytId . '?rel=0&modestbranding=1&playsinline=1',
                    'thumbnailUrl' => 'https://i.ytimg.com/vi/' . $ytId . '/hqdefault.jpg',
                    'uploadDate' => '2024-01-01T00:00:00+00:00',
                    'category' => 'HappierMe Video',
                    'ctaLabel' => 'Try HappierMe for free',
                    'ctaUrl' => '/organisation-choose/happierme',
                ],
                'canonicalPath' => '/watch/yt/' . $ytId,
                'isCurated' => false,
            ];
        }

        $normalizedMp4 = hw_watch_normalize_mp4_path($rawPath);
        if ($normalizedMp4 !== '') {
            $matched = hw_watch_find_by_alias($normalizedMp4);
            if ($matched !== null) {
                return [
                    'mode' => 'video',
                    'video' => $matched,
                    'canonicalPath' => '/watch/' . $matched['slug'],
                    'isCurated' => true,
                ];
            }

            $useS3 = isset($_GET['source']) && $_GET['source'] === 's3';
            $origin = $useS3 ? HW_WATCH_S3_ORIGIN : HW_WATCH_CDN_ORIGIN;
            $customTitle = !empty($_GET['title']) ? trim((string) $_GET['title']) : hw_watch_human_title_from_path($normalizedMp4);
            $customPoster = '';
            if (!empty($_GET['poster'])) {
                $candidate = trim((string) $_GET['poster']);
                if (preg_match('#^https://(d1tenzemoxuh75\.cloudfront\.net|humanwisdoms3\.s3\.eu-west-2\.amazonaws\.com)/.+\.(webp|jpe?g|png)$#i', $candidate)) {
                    $customPoster = $candidate;
                }
            }

            return [
                'mode' => 'video',
                'video' => [
                    'slug' => $normalizedMp4,
                    'title' => $customTitle,
                    'description' => 'Watch ' . $customTitle . ' on HappierMe — explore self-awareness, emotional wellbeing, and guided practices.',
                    'type' => 'mp4',
                    'contentUrl' => $origin . '/' . $normalizedMp4,
                    'thumbnailUrl' => $customPoster !== '' ? $customPoster : HW_WATCH_DEFAULT_THUMBNAIL,
                    'uploadDate' => '2024-01-01T00:00:00+00:00',
                    'category' => 'HappierMe Video',
                    'ctaLabel' => 'Try HappierMe for free',
                    'ctaUrl' => '/organisation-choose/happierme',
                ],
                'canonicalPath' => '/watch/' . $normalizedMp4,
                'isCurated' => false,
            ];
        }

        return ['mode' => 'not_found'];
    }
}
