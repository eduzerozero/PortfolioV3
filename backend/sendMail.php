<?php

declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

ini_set('display_errors', '0');
ini_set('log_errors', '1');

require '/opt/php-deps/vendor/autoload.php';

const MAX_REQUEST_SIZE = 32768;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Vary: Origin');

function respond(int $status, array $data): void
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}

// CORS configuration
$allowedOrigins = [
    'http://localhost:4200',
    'http://127.0.0.1:4200',
    'https://portfoliov2.eduard-kammerzel.com',
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if ($origin !== '') {
    if (!in_array($origin, $allowedOrigins, true)) {
        respond(403, [
            'success' => false,
            'error' => 'Origin not allowed'
        ]);
    }

    header("Access-Control-Allow-Origin: $origin");
}

header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// HTTP method validation
$method = $_SERVER['REQUEST_METHOD'] ?? '';

if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($method !== 'POST') {
    header('Allow: POST, OPTIONS');

    respond(405, [
        'success' => false,
        'error' => 'Method not allowed'
    ]);
}

// Content-Type validation
$contentType = strtolower(trim(
    explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]
));

if ($contentType !== 'application/json') {
    respond(415, [
        'success' => false,
        'error' => 'Unsupported media type'
    ]);
}

// Request size validation
$contentLength = (int) (
    $_SERVER['CONTENT_LENGTH'] ?? 0
);

if ($contentLength > MAX_REQUEST_SIZE) {
    respond(413, [
        'success' => false,
        'error' => 'Request too large'
    ]);
}

$rawBody = file_get_contents(
    'php://input',
    false,
    null,
    0,
    MAX_REQUEST_SIZE + 1
);

if ($rawBody === false) {
    respond(400, [
        'success' => false,
        'error' => 'Invalid request body'
    ]);
}

if (strlen($rawBody) > MAX_REQUEST_SIZE) {
    respond(413, [
        'success' => false,
        'error' => 'Request too large'
    ]);
}

// JSON validation
try {
    $data = json_decode(
        $rawBody,
        false,
        16,
        JSON_THROW_ON_ERROR
    );
} catch (JsonException $e) {
    respond(400, [
        'success' => false,
        'error' => 'Invalid JSON'
    ]);
}

// Strict input type validation
if (
    !is_object($data) ||
    !isset($data->name, $data->email, $data->message) ||
    !is_string($data->name) ||
    !is_string($data->email) ||
    !is_string($data->message)
) {
    respond(400, [
        'success' => false,
        'error' => 'Invalid form data'
    ]);
}

// Honeypot spam protection
if (property_exists($data, 'website')) {
    if (!is_string($data->website)) {
        respond(400, [
            'success' => false,
            'error' => 'Invalid form data'
        ]);
    }

    if ($data->website !== '') {
        error_log(
            '[SECURITY] event=honeypot_triggered action=discarded'
        );

        respond(200, [
            'success' => true,
            'message' => 'Nachricht wurde versendet'
        ]);
    }
}

// Reject header injection characters
if (
    preg_match('/[\x00-\x1F\x7F]/', $data->name) ||
    preg_match('/[\x00-\x1F\x7F]/', $data->email) ||
    str_contains($data->message, "\0")
) {
    respond(400, [
        'success' => false,
        'error' => 'Invalid form data'
    ]);
}

$name = trim($data->name);
$email = trim($data->email);
$message = trim($data->message);

// Input length and email validation
if (
    mb_strlen($name, 'UTF-8') < 2 ||
    mb_strlen($name, 'UTF-8') > 100 ||
    strlen($email) > 254 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    mb_strlen($message, 'UTF-8') < 10 ||
    mb_strlen($message, 'UTF-8') > 2000
) {
    respond(400, [
        'success' => false,
        'error' => 'Please check your form data'
    ]);
}

// Rate limiting configuration
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_SECONDS = 60;
const RATE_LIMIT_MAX_CLIENTS = 1024;
const RATE_LIMIT_MAX_FILE_SIZE = 262144;
const RATE_LIMIT_FILE = '/tmp/portfolio-rate-limit.json';

function enforceRateLimit(): void
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';

    if (!filter_var($ip, FILTER_VALIDATE_IP)) {
        respond(503, [
            'success' => false,
            'error' => 'Mail service unavailable'
        ]);
    }

    $clientKey = hash('sha256', $ip);
    $retryAfter = null;
    $storageError = false;

    umask(0077);

    $file = @fopen(RATE_LIMIT_FILE, 'c+');

    if ($file === false) {
        error_log('[SECURITY] event=rate_limit_storage_error');

        respond(503, [
            'success' => false,
            'error' => 'Mail service unavailable'
        ]);
    }

    try {
        if (!flock($file, LOCK_EX)) {
            throw new RuntimeException('Lock failed');
        }

        $now = time();
        $cutoff = $now - RATE_LIMIT_WINDOW_SECONDS;

        rewind($file);

        $raw = stream_get_contents(
            $file,
            RATE_LIMIT_MAX_FILE_SIZE + 1
        );

        if (
            $raw === false ||
            strlen($raw) > RATE_LIMIT_MAX_FILE_SIZE
        ) {
            throw new RuntimeException('Invalid storage size');
        }

        $records = $raw === ''
            ? []
            : json_decode($raw, true, 16, JSON_THROW_ON_ERROR);

        if (!is_array($records)) {
            throw new RuntimeException('Invalid storage data');
        }

        // Remove expired timestamps and inactive clients
        foreach ($records as $key => $timestamps) {
            if (!is_array($timestamps)) {
                throw new RuntimeException('Invalid timestamps');
            }

            $records[$key] = array_values(array_filter(
                $timestamps,
                static fn ($timestamp): bool =>
                    is_int($timestamp) &&
                    $timestamp > $cutoff
            ));

            if ($records[$key] === []) {
                unset($records[$key]);
            }
        }

        $requests = $records[$clientKey] ?? [];

        if (count($requests) >= RATE_LIMIT_MAX_REQUESTS) {
            $retryAfter = max(
                1,
                min($requests) +
                    RATE_LIMIT_WINDOW_SECONDS - $now
            );
        } elseif (
            !isset($records[$clientKey]) &&
            count($records) >= RATE_LIMIT_MAX_CLIENTS
        ) {
            $retryAfter = RATE_LIMIT_WINDOW_SECONDS;
        } else {
            $requests[] = $now;
            $records[$clientKey] = $requests;

            $encoded = json_encode(
                $records,
                JSON_THROW_ON_ERROR
            );

            if (strlen($encoded) > RATE_LIMIT_MAX_FILE_SIZE) {
                throw new RuntimeException('Storage limit reached');
            }

            if (!rewind($file) || !ftruncate($file, 0)) {
                throw new RuntimeException('Storage reset failed');
            }

            if (fwrite($file, $encoded) !== strlen($encoded)) {
                throw new RuntimeException('Storage write failed');
            }

            if (!fflush($file)) {
                throw new RuntimeException('Storage flush failed');
            }
        }
    } catch (Throwable $e) {
        $storageError = true;
        error_log('[SECURITY] event=rate_limit_storage_error');
    } finally {
        flock($file, LOCK_UN);
        fclose($file);
    }

    if ($storageError) {
        respond(503, [
            'success' => false,
            'error' => 'Mail service unavailable'
        ]);
    }

    if ($retryAfter !== null) {
        header('Retry-After: ' . $retryAfter);

        error_log(
            '[SECURITY] event=rate_limit_exceeded action=blocked'
        );

        respond(429, [
            'success' => false,
            'error' => 'Too many requests'
        ]);
    }
}

enforceRateLimit();

// SMTP configuration
$smtpHost = getenv('SMTP_HOST');
$smtpUser = getenv('SMTP_USER');
$smtpPass = getenv('SMTP_PASS');
$smtpPort = (int) (getenv('SMTP_PORT') ?: 587);
$mailTo = getenv('MAIL_TO');

if (!$smtpHost || !$smtpUser || !$smtpPass || !$mailTo) {
    error_log('SMTP configuration is incomplete');

    respond(503, [
        'success' => false,
        'error' => 'Mail service unavailable'
    ]);
}

// Email delivery
try {
    $mail = new PHPMailer(true);

    $mail->isSMTP();
    $mail->Host = $smtpHost;
    $mail->SMTPAuth = true;
    $mail->Username = $smtpUser;
    $mail->Password = $smtpPass;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = $smtpPort;
    $mail->CharSet = 'UTF-8';
    $mail->Timeout = 10;
    $mail->SMTPDebug = 0;

    $mail->setFrom(
        $smtpUser,
        'Portfolio Kontaktformular'
    );

    $mail->addAddress($mailTo);
    $mail->addReplyTo($email, $name);

    $mail->Subject =
        'Neue Kontaktanfrage über dein Portfolio';

    $mail->isHTML(false);

    $mail->Body =
        "Neue Kontaktanfrage\n\n" .
        "Name: $name\n" .
        "E-Mail: $email\n\n" .
        "Nachricht:\n$message\n";

    $mail->send();

    respond(200, [
        'success' => true,
        'message' => 'Nachricht wurde versendet'
    ]);

} catch (Exception $e) {
    error_log('Mail delivery failed');

    respond(500, [
        'success' => false,
        'error' => 'Mail delivery failed'
    ]);

} catch (Throwable $e) {
    error_log('Unexpected mail service error');

    respond(500, [
        'success' => false,
        'error' => 'Internal server error'
    ]);
}
