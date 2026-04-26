<?php
// api/mailer.php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/libs/PHPMailer/Exception.php';
require __DIR__ . '/libs/PHPMailer/PHPMailer.php';
require __DIR__ . '/libs/PHPMailer/SMTP.php';

function send_otp_email($to_email, $otp_code) {
    $mail = new PHPMailer(true);

    try {
        // Server settings
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com'; // Set the SMTP server to send through
        $mail->SMTPAuth   = true;             // Enable SMTP authentication
        
        // YOUR EMAIL AND APP PASSWORD GO HERE
        $mail->Username   = 'solfortex.technolabz@gmail.com'; 
        $mail->Password   = 'zsllxyebcgdqkesy'; 
        
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; // Enable implicit TLS encryption
        $mail->Port       = 465;                         // TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`

        // Recipients
        $mail->setFrom('solfortex.technolabz@gmail.com', 'eagle clavour');
        $mail->addAddress($to_email);

        // Content
        $mail->isHTML(true);
        $mail->Subject = 'eagle clavour - Verify Your Email';
        
        // Beautiful minimal HTML email template
        $mail->Body    = '
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #fbf8f1; color: #0f0f0f; border: 1px solid #e3dccd; text-align: center;">
            <h1 style="font-family: \'Playfair Display\', serif; font-size: 24px; font-weight: normal; margin-bottom: 30px; text-transform: uppercase; letter-spacing: 2px;">eagle clavour</h1>
            <p style="font-size: 16px; margin-bottom: 20px;">Welcome back.</p>
            <p style="font-size: 14px; margin-bottom: 30px;">Please use the following 6-digit code to securely sign in to your account. This code is valid for 15 minutes.</p>
            <div style="background-color: #efe6d6; padding: 15px 30px; display: inline-block; border-radius: 4px; font-size: 28px; font-weight: bold; letter-spacing: 5px; margin-bottom: 30px;">
                ' . $otp_code . '
            </div>
            <p style="font-size: 12px; color: #6b6359; margin-top: 40px; border-top: 1px solid #e3dccd; padding-top: 20px;">If you did not request this code, you may safely ignore this email.</p>
        </div>
        ';
        
        $mail->AltBody = "Your eagle clavour verification code is: $otp_code \r\nThis code will expire in 15 minutes.";

        $mail->send();
        return true;
    } catch (Exception $e) {
        error_log("Message could not be sent. Mailer Error: {$mail->ErrorInfo}");
        return false;
    }
}
?>