<?php
/**
 * Reservation form endpoint.
 *
 * Expects a JSON POST body: { name, email, phone, message, website }
 * (`website` is a honeypot field and must always arrive empty).
 * Sends three emails via PHPMailer/SMTP: the full lead notification to
 * MAIL_TO (contact@), a styled confirmation to the customer, and a
 * no-data-attached "sent" receipt back to MAIL_FROM (admin@, the
 * sending mailbox) so it doesn't need to receive customer data itself.
 * Always responds with JSON: { success: bool, error?: string }.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

function respond(int $status, array $body)
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['success' => false, 'error' => 'Method not allowed.']);
}

require __DIR__ . '/vendor/autoload.php';
require __DIR__ . '/email-template.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as PHPMailerException;

$envPath = __DIR__ . '/.env';
if (!file_exists($envPath)) {
    respond(500, ['success' => false, 'error' => 'Server is not configured yet. Copy php/.env.example to php/.env and fill in your mailbox details.']);
}

$requiredEnvKeys = [
    'SMTP_HOST', 'SMTP_PORT', 'SMTP_SECURE', 'SMTP_USERNAME', 'SMTP_PASSWORD',
    'MAIL_FROM', 'MAIL_FROM_NAME', 'MAIL_TO', 'MAIL_TO_NAME',
    'SITE_URL', 'SITE_NAME', 'WHATSAPP_NUMBER',
];

try {
    $dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
    $dotenv->load();
    $dotenv->required($requiredEnvKeys)->notEmpty();
} catch (Throwable $e) {
    error_log('[send-reservation] env error: ' . $e->getMessage());
    respond(500, ['success' => false, 'error' => 'Server email configuration is incomplete. Check php/.env.']);
}

define('SMTP_HOST', $_ENV['SMTP_HOST']);
define('SMTP_PORT', (int) $_ENV['SMTP_PORT']);
define('SMTP_SECURE', $_ENV['SMTP_SECURE']);
define('SMTP_USERNAME', $_ENV['SMTP_USERNAME']);
define('SMTP_PASSWORD', $_ENV['SMTP_PASSWORD']);
// MAIL_FROM is the mailbox that authenticates and sends everything —
// currently admin@ (owned long-term by the developer), independent of
// MAIL_TO/contact@ which the client controls and may rotate the
// password on later.
define('MAIL_FROM', $_ENV['MAIL_FROM']);
define('MAIL_FROM_NAME', $_ENV['MAIL_FROM_NAME']);
define('MAIL_TO', $_ENV['MAIL_TO']);
define('MAIL_TO_NAME', $_ENV['MAIL_TO_NAME']);
define('SITE_URL', $_ENV['SITE_URL']);
define('SITE_NAME', $_ENV['SITE_NAME']);
define('WHATSAPP_NUMBER', $_ENV['WHATSAPP_NUMBER']);

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);

if (!is_array($data)) {
    respond(400, ['success' => false, 'error' => 'Invalid request body.']);
}

// Honeypot: bots fill every field, including this hidden one. Pretend to
// succeed without sending anything so they don't learn to avoid it.
if (!empty($data['website'])) {
    respond(200, ['success' => true]);
}

function clean(string $value, int $maxLength): string
{
    return mb_substr(trim(strip_tags($value)), 0, $maxLength);
}

$name = clean((string) ($data['name'] ?? ''), 100);
$email = clean((string) ($data['email'] ?? ''), 190);
$phone = clean((string) ($data['phone'] ?? ''), 30);
$message = clean((string) ($data['message'] ?? ''), 2000);

$errors = [];
if ($name === '') {
    $errors[] = 'name';
}
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'email';
}
if ($phone === '' || !preg_match('/^\+?[0-9\s().-]{6,20}$/', $phone)) {
    $errors[] = 'phone';
}

if (!empty($errors)) {
    respond(400, ['success' => false, 'error' => 'Please check the following fields: ' . implode(', ', $errors) . '.']);
}

/**
 * @param array<int, array{0: string, 1: string}> $recipients [ [email, name], ... ]
 */
function send_mail(array $recipients, string $fromEmail, string $fromName, string $subject, string $html, string $plainBody, ?string $replyTo = null): void
{
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = SMTP_HOST;
    $mail->SMTPAuth = true;
    $mail->Username = SMTP_USERNAME;
    $mail->Password = SMTP_PASSWORD;
    $mail->SMTPSecure = SMTP_SECURE;
    $mail->Port = SMTP_PORT;
    $mail->CharSet = 'UTF-8';
    // Suppress PHPMailer's default "X-Mailer: PHPMailer x.x.x" header —
    // openly announcing script-generated mail is a well-known spam signal,
    // and Hostinger's own inbound filter (mx1.hostinger.com) is now hard
    // -rejecting this sender with 554 5.7.1.
    $mail->XMailer = ' ';

    $mail->setFrom($fromEmail, $fromName);
    foreach ($recipients as [$toEmail, $toName]) {
        $mail->addAddress($toEmail, $toName);
    }
    if ($replyTo) {
        $mail->addReplyTo($replyTo);
    }

    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body = $html;
    // A hand-written plain-text part, not one derived from the HTML —
    // a near-empty/garbled AltBody next to a rich HTML part is a known
    // spam signal to filters (this is what got the notification email
    // rejected by Hostinger's MailChannels filter: 554 5.7.1 Spam).
    $mail->AltBody = $plainBody;

    $mail->send();
}

try {
    // 1. Notify the business inbox — the full lead details go only to
    // MAIL_TO (contact@). MAIL_FROM (admin@) is just the sending
    // mailbox; it doesn't need a copy of customer data.
    send_mail(
        [[MAIL_TO, MAIL_TO_NAME]],
        MAIL_FROM,
        MAIL_FROM_NAME,
        'New website inquiry from ' . $name,
        render_notification_email($name, $email, $phone, $message),
        render_notification_plaintext($name, $email, $phone, $message),
        $email,
    );

    // 2. Confirm to the customer.
    send_mail(
        [[$email, $name]],
        MAIL_FROM,
        MAIL_FROM_NAME,
        'We received your request — ' . SITE_NAME,
        render_confirmation_email($name, $phone, $message),
        render_confirmation_plaintext($name, $phone, $message),
    );

    // 3. A short receipt to the sending mailbox (admin@) confirming the
    // lead went out — no customer data, just a heads-up that it was sent.
    send_mail(
        [[MAIL_FROM, MAIL_FROM_NAME]],
        MAIL_FROM,
        MAIL_FROM_NAME,
        'Sent: new inquiry forwarded to ' . MAIL_TO,
        render_sent_receipt_email($name, MAIL_TO),
        render_sent_receipt_plaintext($name, MAIL_TO),
    );

    respond(200, ['success' => true]);
} catch (PHPMailerException | Exception $e) {
    error_log('[send-reservation] mail error: ' . $e->getMessage());
    respond(500, ['success' => false, 'error' => 'We could not send your message right now. Please try WhatsApp instead.']);
}
