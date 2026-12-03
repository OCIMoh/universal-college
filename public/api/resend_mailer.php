<?php
require_once __DIR__ . '/config.php';

/**
 * Send an HTML email via Resend REST API (HTTPS port 443, no Composer needed).
 *
 * @return array{ok: bool, error?: string}
 */
function sendResendEmail(string $fromName, string $to, string $subject, string $html, ?string $replyTo = null): array
{
    $payload = [
        'from'    => "$fromName <" . RESEND_FROM_EMAIL . ">",
        'to'      => [$to],
        'subject' => $subject,
        'html'    => $html,
    ];

    if ($replyTo && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
        $payload['reply_to'] = $replyTo;
    }

    $ch = curl_init('https://api.resend.com/emails');
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 15,
        CURLOPT_HTTPHEADER     => [
            'Authorization: Bearer ' . RESEND_API_KEY,
            'Content-Type: application/json',
        ],
        CURLOPT_POSTFIELDS     => json_encode($payload),
    ]);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlErr  = curl_error($ch);
    curl_close($ch);

    if ($curlErr) {
        return ['ok' => false, 'error' => "cURL error: $curlErr"];
    }

    if ($httpCode >= 200 && $httpCode < 300) {
        return ['ok' => true];
    }

    $decoded = json_decode((string)$response, true);
    $msg = $decoded['message'] ?? "Resend API returned HTTP $httpCode";
    return ['ok' => false, 'error' => $msg];
}
