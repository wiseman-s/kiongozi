
<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
  $to = "ithacks254@gmail.com";
  $subject = "Website Feedback";
  $email = $_POST["email"];
  $message = $_POST["message"];
  $headers = "From: no-reply@" . $_SERVER["SERVER_NAME"];

  if (mail($to, $subject, "From: $email\n\n$message", $headers)) {
    echo "Message sent successfully!";
  } else {
    echo "Failed to send message.";
  }
}
?>
