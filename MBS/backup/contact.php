<?php
mb_language("Japanese");
mb_internal_encoding("UTF-8");

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  exit('不正なアクセスです。');
}

// =====================
// 入力受信
// =====================
$name    = trim($_POST['name'] ?? '');
$email   = trim($_POST['email'] ?? '');
$message = trim($_POST['message'] ?? '');

$name  = str_replace(["\r", "\n"], '', $name);
$email = str_replace(["\r", "\n"], '', $email);

// =====================
// バリデーション
// =====================
$errors = [];

if ($name === '') {
  $errors[] = 'お名前が未入力です。';
}

if ($email === '') {
  $errors[] = 'メールアドレスが未入力です。';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  $errors[] = 'メールアドレスの形式が正しくありません。';
}

if ($message === '') {
  $errors[] = 'お問い合わせ内容が未入力です。';
}

// エラーがあれば送信しない
if (!empty($errors)) {
  header('Content-Type: text/html; charset=UTF-8');
  echo '<!DOCTYPE html><html lang="ja"><head><meta charset="UTF-8"><title>送信エラー</title></head><body>';
  echo '<h1>送信できませんでした</h1><ul>';
  foreach ($errors as $error) {
    echo '<li>' . htmlspecialchars($error, ENT_QUOTES, 'UTF-8') . '</li>';
  }
  echo '</ul><p><a href="javascript:history.back()">戻る</a></p></body></html>';
  exit;
}

// =====================
// reCAPTCHAチェック
// =====================
$secretKey = "6LdwGqcsAAAAAESCs_KCkNyrGWYB8S9Tp9ooCBOI";
$recaptchaResponse = $_POST["g-recaptcha-response"] ?? "";

if ($recaptchaResponse === '') {
  exit('reCAPTCHA認証が未完了です。');
}

$url = "https://www.google.com/recaptcha/api/siteverify";

$data = [
  "secret" => $secretKey,
  "response" => $recaptchaResponse
];

$options = [
  "http" => [
    "method" => "POST",
    "header" => "Content-type: application/x-www-form-urlencoded",
    "content" => http_build_query($data)
  ]
];

$context = stream_context_create($options);
$result = file_get_contents($url, false, $context);
$resultJson = json_decode($result);

// 認証失敗なら止める
if (!$resultJson->success) {
  exit('reCAPTCHA認証に失敗しました。');
}

// =====================
// メール送信
// =====================
$to = 'info@miyagi-seibutsu.com';
$subject = '【お問い合わせ】ホームページより';

$body = <<<EOT
以下の内容でお問い合わせがありました。

■ お名前
{$name}

■ メールアドレス
{$email}

■ お問い合わせ内容
{$message}
EOT;

// 件名エンコード
$encoded_subject = mb_encode_mimeheader($subject, "ISO-2022-JP");

// 本文変換
$body = mb_convert_encoding($body, "ISO-2022-JP", "UTF-8");

$headers = "";
$headers .= "From: info@miyagi-seibutsu.com\r\n";
$headers .= "Reply-To: {$email}\r\n";
$headers .= "Content-Type: text/plain; charset=ISO-2022-JP\r\n";
$headers .= "Content-Transfer-Encoding: 7bit\r\n";

$result = mb_send_mail($to, $encoded_subject, $body, $headers);

// =====================
// 結果
// =====================
if ($result) {
  header("Location: ../thanks.html");
  exit;
} else {
  echo '送信に失敗しました。';
  exit;
}
?>