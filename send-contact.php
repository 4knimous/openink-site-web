<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
  $nom = htmlspecialchars($_POST["name"]);
  $email = htmlspecialchars($_POST["email"]);
  $entreprise = htmlspecialchars($_POST["company"]);
  $budget = htmlspecialchars($_POST["budget"]);
  $message = htmlspecialchars($_POST["message"]);
  $newsletter = isset($_POST["newsletter"]) ? "Oui" : "Non";
  $to = "openink.digital@gmail.com";
  $subject = "Nouveau message via le site Openink";
  $body = "Nom: $nom\nEmail: $email\nEntreprise: $entreprise\nBudget: $budget\nNewsletter: $newsletter\nMessage:\n$message";
  $headers = "From: contact@openink.fr\r\n";
  $headers .= "Reply-To: $email\r\n";
  $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
  if (mail($to, $subject, $body, $headers)) {
    echo '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Confirmation d’envoi</title><style>body{font-family:Inter,sans-serif;background:#181820;color:#fff;text-align:center;padding:4rem;} .confirmation-box{background:#23232b;border-radius:1.5rem;max-width:420px;margin:2rem auto;padding:2.5rem 2rem;box-shadow:0 4px 32px rgba(0,0,0,0.12);} h1{font-size:2rem;margin-bottom:1rem;} p{font-size:1.15rem;margin-bottom:2rem;} .btn-retour{display:inline-block;padding:0.7em 1.5em;background:#a17006;color:#fff;border-radius:2em;text-decoration:none;font-weight:600;transition:background 0.2s;} .btn-retour:hover{background:#d8a13a;color:#181820;}</style></head><body><div class="confirmation-box"><h1>Merci pour votre message !</h1><p>Votre demande a bien été envoyée.<br>Nous revenons vers vous sous 24h ouvrées.<br><br>Vous pouvez aussi nous écrire directement à <a href="mailto:openink.digital@gmail.com" style="color:#d8a13a;">openink.digital@gmail.com</a>.</p><a href="contact.html" class="btn-retour">Retour à la page contact</a></div></body></html>';
  } else {
    echo '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Erreur d’envoi</title><style>body{font-family:Inter,sans-serif;background:#181820;color:#fff;text-align:center;padding:4rem;} .confirmation-box{background:#23232b;border-radius:1.5rem;max-width:420px;margin:2rem auto;padding:2.5rem 2rem;box-shadow:0 4px 32px rgba(0,0,0,0.12);} h1{font-size:2rem;margin-bottom:1rem;} p{font-size:1.15rem;margin-bottom:2rem;} .btn-retour{display:inline-block;padding:0.7em 1.5em;background:#a17006;color:#fff;border-radius:2em;text-decoration:none;font-weight:600;transition:background 0.2s;} .btn-retour:hover{background:#d8a13a;color:#181820;}</style></head><body><div class="confirmation-box"><h1>Erreur lors de l’envoi</h1><p>Une erreur est survenue.<br>Veuillez réessayer ou nous contacter directement à <a href="mailto:openink.digital@gmail.com" style="color:#d8a13a;">openink.digital@gmail.com</a>.</p><a href="contact.html" class="btn-retour">Retour à la page contact</a></div></body></html>';
  }
} else {
  echo "<h2>Accès non autorisé.</h2>";
}
?>