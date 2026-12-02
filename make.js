// Builds the public privacy policy pages (EN / DE / FR) for Google Play, AdMob and Amazon.
// Run: node make.js  -> index.html (EN), de.html, fr.html
const fs = require('fs');
const UPDATED = { en: '2 December 2026', de: '2. Dezember 2026', fr: '2 décembre 2026' };
const OWNER = 'Muhammad Altaf Khan', CITY = 'Karachi, Pakistan', EMAIL = 'altafresearch1@gmail.com';
const T = {
  en: {
    file: 'index.html', lang: 'en', title: 'Glow Snake – Privacy Policy', h1: 'Privacy Policy – Glow Snake',
    intro: `This policy explains what data the game Glow Snake (Android app and web version) uses. Responsible for the app (data controller): ${OWNER}, ${CITY}. Contact: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
    s: [
      ['Short version', 'Glow Snake needs no account. We do not ask for your name, email, contacts, photos or location, and we do not run servers that store your data.'],
      ['Data saved on your device', 'Your nickname, best length, chosen skin, language, sound and control settings, daily missions and Premium status are saved only on your device (local storage). Uninstalling the app or clearing its data deletes them. We cannot see this data.'],
      ['WiFi party (local multiplayer)', 'When you host or join a WiFi game, your nickname and your steering are sent directly between the phones on the same WiFi network so the round can run. Nothing is sent to us or stored after the round.'],
      ['Advertising (Google AdMob)', 'The free version shows ads from Google AdMob. AdMob may collect and use your device\'s advertising ID, IP address, approximate location derived from it, and app interaction data to show and measure ads and to prevent fraud. In the EU/EEA, UK and Switzerland we ask for your consent with Google\'s consent form before any ad is loaded; without consent only non-personalised ads are shown. You can change your choice any time in the game: Menu → Privacy → Ad privacy settings. More: <a href="https://policies.google.com/technologies/partner-sites">How Google uses data from partner apps</a>, <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.'],
      ['Purchases', 'Premium is bought through Google Play. Payment is handled by Google; we never receive your payment details. We only learn whether your purchase is active.'],
      ['Children', 'The game is meant for players aged 13 and over. We do not knowingly collect data from children under 13.'],
      ['Your rights', 'Under the GDPR and similar laws you can ask for access, correction or deletion of data and object to processing. Because we do not store personal data ourselves, most data can be deleted by clearing the app data. For ad data, use the Ad privacy settings or Google\'s tools. You may also complain to your local data protection authority. Contact: ' + `<a href="mailto:${EMAIL}">${EMAIL}</a>`],
      ['Delete your data (Glow Snake)', 'Glow Snake (developer: ' + OWNER + ') has no accounts, so there is no account to delete. How to delete your data:<br>1. <b>Game data on your phone</b> (nickname, scores, skins, missions, settings): Android Settings → Apps → Glow Snake → Storage → <b>Clear data</b>, or uninstall the app. This deletes it at once and fully.<br>2. <b>Advertising data</b> (advertising ID, IP-based approximate location, ad interactions, crash and diagnostics data collected by Google AdMob): in the game open Menu → Privacy → Ad privacy settings, and in Android Settings → Google → Ads choose <b>Delete advertising ID</b>. Google keeps or deletes this data under its own retention rules (<a href="https://policies.google.com/technologies/retention">Google data retention</a>).<br>3. <b>Ask us</b>: email <a href="mailto:' + EMAIL + '?subject=Glow%20Snake%20data%20deletion">' + EMAIL + '</a> with the subject “Glow Snake data deletion”. We store no personal data on our own servers; we will answer within 30 days and help you contact Google if needed.<br>Purchase records are kept by Google Play as required by law; we do not keep them.', 'delete-data'],
      ['Changes', 'We will update this page when the app changes. The date below shows the latest version.']
    ], upd: 'Last updated', other: 'Deutsch · Français'
  },
  de: {
    file: 'de.html', lang: 'de', title: 'Glow Snake – Datenschutzerklärung', h1: 'Datenschutzerklärung – Glow Snake',
    intro: `Diese Erklärung beschreibt, welche Daten das Spiel Glow Snake (Android-App und Web-Version) nutzt. Verantwortlich: ${OWNER}, ${CITY}. Kontakt: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
    s: [
      ['Kurz gesagt', 'Glow Snake braucht kein Konto. Wir fragen nicht nach Name, E-Mail, Kontakten, Fotos oder Standort und betreiben keine Server, die deine Daten speichern.'],
      ['Auf deinem Gerät gespeichert', 'Spitzname, Bestlänge, gewählter Skin, Sprache, Ton- und Steuerungseinstellungen, tägliche Missionen und Premium-Status werden nur auf deinem Gerät gespeichert (lokaler Speicher). Deinstallieren oder App-Daten löschen entfernt sie. Wir sehen diese Daten nicht.'],
      ['WLAN-Party (lokaler Mehrspieler)', 'Wenn du ein WLAN-Spiel hostest oder beitrittst, werden Spitzname und Steuerung direkt zwischen den Handys im selben WLAN übertragen, damit die Runde läuft. Nichts wird an uns gesendet oder nach der Runde gespeichert.'],
      ['Werbung (Google AdMob)', 'Die kostenlose Version zeigt Werbung von Google AdMob. AdMob kann die Werbe-ID deines Geräts, die IP-Adresse, einen daraus abgeleiteten ungefähren Standort und Nutzungsdaten der App verwenden, um Werbung auszuspielen, zu messen und Betrug zu verhindern. In der EU/im EWR, im Vereinigten Königreich und in der Schweiz fragen wir vor dem Laden von Werbung mit dem Einwilligungsformular von Google nach deiner Zustimmung; ohne Zustimmung gibt es nur nicht personalisierte Werbung. Deine Wahl kannst du jederzeit ändern: Menü → Datenschutz → Werbe-Datenschutz-Einstellungen. Mehr: <a href="https://policies.google.com/technologies/partner-sites?hl=de">Wie Google Daten von Partner-Apps nutzt</a>, <a href="https://policies.google.com/privacy?hl=de">Google-Datenschutzerklärung</a>.'],
      ['Käufe', 'Premium kaufst du über Google Play. Die Zahlung wickelt Google ab; wir erhalten nie deine Zahlungsdaten, nur ob dein Kauf aktiv ist.'],
      ['Kinder', 'Das Spiel ist für Spieler ab 13 Jahren gedacht. Wir erheben wissentlich keine Daten von Kindern unter 13.'],
      ['Deine Rechte', 'Nach der DSGVO hast du das Recht auf Auskunft, Berichtigung, Löschung und Widerspruch. Da wir selbst keine personenbezogenen Daten speichern, lassen sich die meisten Daten durch Löschen der App-Daten entfernen. Für Werbedaten nutze die Werbe-Datenschutz-Einstellungen oder die Tools von Google. Du kannst dich auch bei deiner Datenschutzbehörde beschweren. Kontakt: ' + `<a href="mailto:${EMAIL}">${EMAIL}</a>`],
      ['Deine Daten löschen (Glow Snake)', 'Glow Snake (Entwickler: ' + OWNER + ') hat keine Konten, daher gibt es kein Konto zu löschen. So löschst du deine Daten:<br>1. <b>Spieldaten auf dem Handy</b> (Spitzname, Punkte, Skins, Missionen, Einstellungen): Android-Einstellungen → Apps → Glow Snake → Speicher → <b>Daten löschen</b>, oder App deinstallieren. Das löscht sie sofort und vollständig.<br>2. <b>Werbedaten</b> (Werbe-ID, ungefährer Standort aus der IP, Werbe-Interaktionen, Absturz- und Diagnosedaten von Google AdMob): im Spiel Menü → Datenschutz → Werbe-Datenschutz-Einstellungen, und in den Android-Einstellungen → Google → Werbung <b>Werbe-ID löschen</b>. Google speichert oder löscht diese Daten nach eigenen Regeln (<a href="https://policies.google.com/technologies/retention?hl=de">Google Datenspeicherung</a>).<br>3. <b>Anfrage an uns</b>: E-Mail an <a href="mailto:' + EMAIL + '?subject=Glow%20Snake%20data%20deletion">' + EMAIL + '</a> mit dem Betreff „Glow Snake data deletion“. Wir speichern keine personenbezogenen Daten auf eigenen Servern; wir antworten innerhalb von 30 Tagen und helfen dir bei Bedarf, Google zu kontaktieren.<br>Kaufbelege bewahrt Google Play gesetzlich auf; wir speichern sie nicht.', 'delete-data'],
      ['Änderungen', 'Wir aktualisieren diese Seite, wenn sich die App ändert. Das Datum unten zeigt die aktuelle Fassung.']
    ], upd: 'Stand', other: 'English · Français'
  },
  fr: {
    file: 'fr.html', lang: 'fr', title: 'Glow Snake – Politique de confidentialité', h1: 'Politique de confidentialité – Glow Snake',
    intro: `Cette politique explique quelles données le jeu Glow Snake (application Android et version web) utilise. Responsable du traitement : ${OWNER}, ${CITY}. Contact : <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
    s: [
      ['En bref', 'Glow Snake ne demande aucun compte. Nous ne demandons ni ton nom, ni ton e-mail, ni tes contacts, photos ou position, et nous n\'exploitons aucun serveur qui stocke tes données.'],
      ['Enregistré sur ton appareil', 'Ton pseudo, ton record, ton skin, ta langue, tes réglages de son et de contrôle, les missions du jour et ton statut Premium sont enregistrés uniquement sur ton appareil (stockage local). Désinstaller l\'app ou effacer ses données les supprime. Nous ne voyons pas ces données.'],
      ['Partie Wi-Fi (multijoueur local)', 'Quand tu héberges ou rejoins une partie Wi-Fi, ton pseudo et ta direction sont envoyés directement entre les téléphones du même réseau Wi-Fi pour faire tourner la partie. Rien ne nous est envoyé ni conservé après la partie.'],
      ['Publicité (Google AdMob)', 'La version gratuite affiche des publicités Google AdMob. AdMob peut utiliser l\'identifiant publicitaire de ton appareil, l\'adresse IP, une position approximative qui en découle et des données d\'utilisation de l\'app pour afficher et mesurer les publicités et prévenir la fraude. Dans l\'UE/EEE, au Royaume-Uni et en Suisse, nous demandons ton consentement avec le formulaire de Google avant tout chargement de publicité ; sans consentement, seules des publicités non personnalisées sont affichées. Tu peux changer ton choix à tout moment : Menu → Confidentialité → Paramètres de confidentialité des pubs. Plus : <a href="https://policies.google.com/technologies/partner-sites?hl=fr">Utilisation des données des apps partenaires par Google</a>, <a href="https://policies.google.com/privacy?hl=fr">Règles de confidentialité de Google</a>.'],
      ['Achats', 'Premium s\'achète via Google Play. Le paiement est géré par Google ; nous ne recevons jamais tes données de paiement, seulement l\'information que ton achat est actif.'],
      ['Enfants', 'Le jeu est destiné aux joueurs de 13 ans et plus. Nous ne collectons pas sciemment de données d\'enfants de moins de 13 ans.'],
      ['Tes droits', 'Selon le RGPD, tu as un droit d\'accès, de rectification, d\'effacement et d\'opposition. Comme nous ne stockons pas nous-mêmes de données personnelles, la plupart des données s\'effacent en supprimant les données de l\'app. Pour les données publicitaires, utilise les paramètres de confidentialité des pubs ou les outils de Google. Tu peux aussi saisir la CNIL ou ton autorité de protection des données. Contact : ' + `<a href="mailto:${EMAIL}">${EMAIL}</a>`],
      ['Supprimer tes données (Glow Snake)', 'Glow Snake (développeur : ' + OWNER + ') n\'a pas de comptes, il n\'y a donc aucun compte à supprimer. Pour supprimer tes données :<br>1. <b>Données du jeu sur ton téléphone</b> (pseudo, scores, skins, missions, réglages) : Paramètres Android → Applications → Glow Snake → Stockage → <b>Effacer les données</b>, ou désinstalle l\'app. Tout est supprimé immédiatement.<br>2. <b>Données publicitaires</b> (identifiant publicitaire, position approximative via l\'IP, interactions avec les pubs, données de plantage et de diagnostic collectées par Google AdMob) : dans le jeu, Menu → Confidentialité → Paramètres de confidentialité des pubs, et dans Paramètres Android → Google → Annonces, <b>Supprimer l\'identifiant publicitaire</b>. Google conserve ou supprime ces données selon ses propres règles (<a href="https://policies.google.com/technologies/retention?hl=fr">Conservation des données Google</a>).<br>3. <b>Nous écrire</b> : e-mail à <a href="mailto:' + EMAIL + '?subject=Glow%20Snake%20data%20deletion">' + EMAIL + '</a> avec l\'objet « Glow Snake data deletion ». Nous ne stockons aucune donnée personnelle sur nos serveurs ; nous répondons sous 30 jours et t\'aidons si besoin à contacter Google.<br>Les preuves d\'achat sont conservées par Google Play comme la loi l\'exige ; nous ne les gardons pas.', 'delete-data'],
      ['Modifications', 'Nous mettons cette page à jour quand l\'app change. La date ci-dessous indique la version actuelle.']
    ], upd: 'Mise à jour', other: 'English · Deutsch'
  }
};
const nav = cur => ['en', 'de', 'fr'].filter(l => l !== cur).map(l => `<a href="${T[l].file}" hreflang="${l}">${{ en: 'English', de: 'Deutsch', fr: 'Français' }[l]}</a>`).join(' · ');
for (const k of Object.keys(T)) {
  const t = T[k];
  const html = `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title>
<meta name="description" content="${t.h1}. ${t.s[0][1].slice(0, 120)}">
<link rel="alternate" hreflang="en" href="https://altaf-areeba.github.io/glow-snake-privacy/">
<link rel="alternate" hreflang="de" href="https://altaf-areeba.github.io/glow-snake-privacy/de.html">
<link rel="alternate" hreflang="fr" href="https://altaf-areeba.github.io/glow-snake-privacy/fr.html">
<link rel="alternate" hreflang="x-default" href="https://altaf-areeba.github.io/glow-snake-privacy/">
<style>
  body { margin: 0; background: #0b0d2a; color: #e9f3ff; font: 16px/1.6 system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }
  main { max-width: 760px; margin: 0 auto; padding: 32px 20px 60px; }
  h1 { color: #00f5d4; font-size: 1.8rem; line-height: 1.2; }
  h2 { color: #00bbf9; font-size: 1.15rem; margin-top: 28px; }
  a { color: #ffd84f; }
  nav { font-size: .95rem; margin-bottom: 8px; }
  footer { margin-top: 36px; color: #9aa7c7; font-size: .9rem; }
</style>
</head>
<body>
<main>
<nav>${nav(k)}</nav>
<h1>${t.h1}</h1>
<p>${t.intro}</p>
${t.s.map(([h, p, id]) => `<h2${id ? ` id="${id}"` : ''}>${h}</h2>\n<p>${p}</p>`).join('\n')}
<footer>${t.upd}: ${UPDATED[k]} · ${OWNER} · <a href="mailto:${EMAIL}">${EMAIL}</a></footer>
</main>
</body>
</html>
`;
  fs.writeFileSync(t.file, html);
  console.log(t.file);
}
