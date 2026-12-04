<?php
/**
 * Dhvani Samvad: live episode list for the portfolio (works on any cPanel/PHP host).
 *
 * Reads the YouTube playlist's public feed (no API key), caches it for 30 minutes,
 * and returns the episodes newest first as JSON. The page calls this on each visit,
 * so new episodes appear without rebuilding the site.
 */
declare(strict_types=1);

const PLAYLIST = 'PLvODmabx8qbfRAs6DWOHPFNkbO7kKlAcs';
const CACHE_SECONDS = 1800;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=300');
header('X-Content-Type-Options: nosniff');

$cache = sys_get_temp_dir() . '/dhvani-samvad-' . PLAYLIST . '.json';
if (is_file($cache) && (time() - filemtime($cache)) < CACHE_SECONDS) {
    readfile($cache);
    exit;
}

$feedUrl = 'https://www.youtube.com/feeds/videos.xml?playlist_id=' . PLAYLIST;
$ctx = stream_context_create(['http' => ['timeout' => 10, 'user_agent' => 'Mozilla/5.0 (portfolio)']]);
$xml = @file_get_contents($feedUrl, false, $ctx);
if ($xml === false && function_exists('curl_init')) {
    $ch = curl_init($feedUrl);
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10, CURLOPT_FOLLOWLOCATION => true, CURLOPT_USERAGENT => 'Mozilla/5.0 (portfolio)']);
    $xml = curl_exec($ch);
    curl_close($ch);
}

$items = [];
if (is_string($xml) && $xml !== '') {
    $feed = @simplexml_load_string($xml);
    if ($feed !== false) {
        foreach ($feed->entry as $entry) {
            $yt = $entry->children('http://www.youtube.com/xml/schemas/2015');
            $media = $entry->children('http://search.yahoo.com/mrss/');
            $items[] = [
                'id' => (string) $yt->videoId,
                'title' => (string) $entry->title,
                'published' => (string) $entry->published,
                'description' => (string) $media->group->description,
            ];
        }
        usort($items, fn ($a, $b) => strcmp($b['published'], $a['published']));
    }
}

if (!$items) {
    // YouTube unreachable: serve the last good copy if there is one, else an honest error.
    if (is_file($cache)) { readfile($cache); exit; }
    http_response_code(503);
    echo json_encode(['items' => []]);
    exit;
}

$json = json_encode([
    'playlist' => 'https://www.youtube.com/playlist?list=' . PLAYLIST,
    'fetchedAt' => gmdate('c'),
    'items' => $items,
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
@file_put_contents($cache, $json, LOCK_EX);
echo $json;
