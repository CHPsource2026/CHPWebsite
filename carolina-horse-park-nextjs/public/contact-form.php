<?php
/**
 * Carolina Horse Park — Contact form mail endpoint.
 *
 * DEPLOYMENT: This file belongs on the WordPress CMS host, served at
 *   https://cms.carolinahorsepark.com/contact-form.php
 * (i.e. copied to the WordPress site root). It is placed in the Next.js
 * /public folder only so it travels with the project.
 *
 * Flow: Next.js (fetch JSON)  ->  contact-form.php  ->  wp_mail()  ->  Google SMTP
 *       ->  recipient stored in the WordPress option `chp_contact_recipient_email`.
 *
 * The recipient is read dynamically from WordPress, so changing it in
 * Settings -> General takes effect immediately with NO Next.js rebuild/redeploy.
 */

// Load WordPress so we can use wp_mail() and get_option().
require __DIR__ . '/wp-load.php';

header('Content-Type: application/json');

// CORS — allow the production frontend to POST here.
$allowed_origins = array(
    'https://carolinahorsepark.com',
    'https://www.carolinahorsepark.com',
);
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
if (in_array($origin, $allowed_origins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(array('success' => false, 'message' => 'Method not allowed.'));
    exit;
}

// Parse JSON body.
$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

$name    = isset($data['name']) ? sanitize_text_field($data['name']) : '';
$email   = isset($data['email']) ? sanitize_email($data['email']) : '';
$message = isset($data['message']) ? sanitize_textarea_field($data['message']) : '';

// Validation.
if ($name === '' || $message === '' || !is_email($email)) {
    http_response_code(422);
    echo json_encode(array('success' => false, 'message' => 'Please provide a valid name, email, and message.'));
    exit;
}

// Recipient comes from WordPress — CMS controlled, no redeploy needed.
$recipient = get_option('chp_contact_recipient_email');
if (empty($recipient) || !is_email($recipient)) {
    // Fall back to the site admin email if the option is not configured.
    $recipient = get_option('admin_email');
}

// Organization-controlled From address; visitor email is the Reply-To.
$from     = 'no-reply@carolinahorsepark.com';
$subject  = 'Carolina Horse Park — Website Contact Form';
$body     = "Name: {$name}\nEmail: {$email}\n\nMessage:\n{$message}\n";
$headers  = array(
    'Content-Type: text/plain; charset=UTF-8',
    'From: Carolina Horse Park <' . $from . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
);

$sent = wp_mail($recipient, $subject, $body, $headers);

if ($sent) {
    echo json_encode(array('success' => true, 'message' => 'Thank you — your message has been sent.'));
} else {
    http_response_code(500);
    echo json_encode(array('success' => false, 'message' => 'The message could not be sent. Please try again later.'));
}
