// Builds the public Terms of Service pages (EN / DE / FR) for Google Play.
// Run: node make-terms.js  -> terms.html (EN), terms-de.html, terms-fr.html
const fs = require('fs');
const UPDATED = { en: '2 December 2026', de: '2. Dezember 2026', fr: '2 décembre 2026' };
const OWNER = 'Muhammad Altaf Khan', CITY = 'Karachi, Pakistan', EMAIL = 'altafresearch1@gmail.com';
const BASE = 'https://altaf-areeba.github.io/glow-snake-privacy/';
const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;
const T = {
  en: {
    file: 'terms.html', privacy: './', lang: 'en', title: 'Glow Snake – Terms of Service', h1: 'Terms of Service – Glow Snake',
    intro: `These terms apply to the game Glow Snake (Android app and web version). The game is offered by ${OWNER}, ${CITY} (“we”). Contact: ${mail}. By installing or playing Glow Snake you agree to these terms.`,
    s: [
      ['The game', 'Glow Snake is free to play. The free version shows ads. You need no account. Your progress is saved only on your device.'],
      ['Premium and purchases', 'You can buy Premium (monthly or yearly subscription) or “Remove ads” (one-time) inside the app. All payments are handled by Google Play under the Google Play Terms of Service. Prices are shown in the app and in Google Play before you buy.'],
      ['Subscriptions', 'Subscriptions renew automatically at the end of each period until you cancel. You can cancel any time in the Google Play Store app → Payments & subscriptions → Subscriptions. After cancelling, Premium stays active until the end of the paid period.'],
      ['Refunds', 'Refunds are handled by Google Play under its refund policy. You can request one in Google Play or contact us. Your legal rights as a consumer, including any right of withdrawal under the laws of your country, are not affected.'],
      ['Virtual items', 'Skins and other in-game items have no cash value, cannot be exchanged for money and cannot be transferred to other players. If you clear the app data or uninstall, unlocked items earned by playing may be lost; purchases can be restored with “Restore purchases”.'],
      ['Fair play', 'Please do not cheat, hack or change the game, and do not use offensive or illegal nicknames in the WiFi party. We may change or remove features to keep the game fair.'],
      ['Ads', 'The free version shows ads from Google AdMob. How ad data is used is explained in our <a href="./">Privacy Policy</a>.'],
      ['Changes and availability', 'We may update the game and these terms. We try to keep the game running but cannot promise it will always be available or free of errors. If a change affects paid features, we will tell you in the app or on this page.'],
      ['Liability', 'The game is provided as it is. As far as the law allows, we are not liable for indirect damage or lost data. Nothing in these terms limits liability that cannot be limited by law, or your statutory rights as a consumer.'],
      ['Law', 'If you are a consumer, the mandatory consumer protection laws of the country where you live always apply.'],
      ['Contact', `Questions or complaints: ${mail}. We answer within 30 days.`]
    ], upd: 'Last updated', priv: 'Privacy Policy'
  },
  de: {
    file: 'terms-de.html', privacy: 'de.html', lang: 'de', title: 'Glow Snake – Nutzungsbedingungen', h1: 'Nutzungsbedingungen – Glow Snake',
    intro: `Diese Bedingungen gelten für das Spiel Glow Snake (Android-App und Web-Version). Anbieter: ${OWNER}, ${CITY} („wir“). Kontakt: ${mail}. Mit der Installation oder Nutzung von Glow Snake stimmst du diesen Bedingungen zu.`,
    s: [
      ['Das Spiel', 'Glow Snake ist kostenlos spielbar. Die kostenlose Version zeigt Werbung. Du brauchst kein Konto. Dein Fortschritt wird nur auf deinem Gerät gespeichert.'],
      ['Premium und Käufe', 'In der App kannst du Premium (Monats- oder Jahresabo) oder „Werbung entfernen“ (einmalig) kaufen. Alle Zahlungen laufen über Google Play nach den Nutzungsbedingungen von Google Play. Die Preise siehst du vor dem Kauf in der App und in Google Play.'],
      ['Abos', 'Abos verlängern sich am Ende jedes Zeitraums automatisch, bis du kündigst. Du kannst jederzeit in der Google Play Store-App → Zahlungen & Abos → Abos kündigen. Nach der Kündigung bleibt Premium bis zum Ende des bezahlten Zeitraums aktiv.'],
      ['Erstattungen', 'Erstattungen wickelt Google Play nach seinen Erstattungsrichtlinien ab. Du kannst sie in Google Play beantragen oder uns kontaktieren. Deine gesetzlichen Verbraucherrechte, einschließlich eines Widerrufsrechts nach dem Recht deines Landes, bleiben unberührt.'],
      ['Virtuelle Gegenstände', 'Skins und andere Gegenstände im Spiel haben keinen Geldwert, können nicht gegen Geld getauscht und nicht an andere Spieler übertragen werden. Beim Löschen der App-Daten oder Deinstallieren können erspielte Gegenstände verloren gehen; Käufe lassen sich mit „Käufe wiederherstellen“ zurückholen.'],
      ['Fair Play', 'Bitte nicht schummeln, hacken oder das Spiel verändern, und keine beleidigenden oder rechtswidrigen Spitznamen in der WLAN-Party verwenden. Wir können Funktionen ändern oder entfernen, um das Spiel fair zu halten.'],
      ['Werbung', 'Die kostenlose Version zeigt Werbung von Google AdMob. Wie Werbedaten genutzt werden, steht in unserer <a href="de.html">Datenschutzerklärung</a>.'],
      ['Änderungen und Verfügbarkeit', 'Wir können das Spiel und diese Bedingungen aktualisieren. Wir bemühen uns, das Spiel verfügbar zu halten, können aber keine ständige, fehlerfreie Verfügbarkeit versprechen. Betrifft eine Änderung bezahlte Funktionen, informieren wir dich in der App oder auf dieser Seite.'],
      ['Haftung', 'Das Spiel wird so bereitgestellt, wie es ist. Soweit gesetzlich zulässig, haften wir nicht für mittelbare Schäden oder Datenverlust. Die gesetzliche Haftung, die nicht beschränkt werden kann, und deine Verbraucherrechte bleiben unberührt.'],
      ['Recht', 'Wenn du Verbraucher bist, gelten immer die zwingenden Verbraucherschutzgesetze des Landes, in dem du lebst.'],
      ['Kontakt', `Fragen oder Beschwerden: ${mail}. Wir antworten innerhalb von 30 Tagen.`]
    ], upd: 'Stand', priv: 'Datenschutzerklärung'
  },
  fr: {
    file: 'terms-fr.html', privacy: 'fr.html', lang: 'fr', title: 'Glow Snake – Conditions d’utilisation', h1: 'Conditions d’utilisation – Glow Snake',
    intro: `Ces conditions s’appliquent au jeu Glow Snake (application Android et version web). Le jeu est proposé par ${OWNER}, ${CITY} (« nous »). Contact : ${mail}. En installant ou en jouant à Glow Snake, tu acceptes ces conditions.`,
    s: [
      ['Le jeu', 'Glow Snake est gratuit. La version gratuite affiche des publicités. Aucun compte n’est nécessaire. Ta progression est enregistrée uniquement sur ton appareil.'],
      ['Premium et achats', 'Dans l’app, tu peux acheter Premium (abonnement mensuel ou annuel) ou « Supprimer les pubs » (achat unique). Tous les paiements passent par Google Play selon les conditions d’utilisation de Google Play. Les prix sont affichés dans l’app et dans Google Play avant l’achat.'],
      ['Abonnements', 'Les abonnements se renouvellent automatiquement à la fin de chaque période jusqu’à résiliation. Tu peux résilier à tout moment dans l’app Google Play Store → Paiements et abonnements → Abonnements. Après résiliation, Premium reste actif jusqu’à la fin de la période payée.'],
      ['Remboursements', 'Les remboursements sont gérés par Google Play selon sa politique de remboursement. Tu peux en faire la demande dans Google Play ou nous contacter. Tes droits légaux de consommateur, y compris un éventuel droit de rétractation selon la loi de ton pays, ne sont pas affectés.'],
      ['Objets virtuels', 'Les skins et autres objets du jeu n’ont aucune valeur monétaire, ne peuvent pas être échangés contre de l’argent ni transférés à d’autres joueurs. Si tu effaces les données de l’app ou la désinstalles, les objets gagnés en jouant peuvent être perdus ; les achats se récupèrent avec « Restaurer les achats ».'],
      ['Fair-play', 'Merci de ne pas tricher, pirater ou modifier le jeu, et de ne pas utiliser de pseudos offensants ou illégaux dans la partie Wi-Fi. Nous pouvons modifier ou retirer des fonctions pour garder le jeu équitable.'],
      ['Publicité', 'La version gratuite affiche des publicités Google AdMob. L’utilisation des données publicitaires est expliquée dans notre <a href="fr.html">politique de confidentialité</a>.'],
      ['Modifications et disponibilité', 'Nous pouvons mettre à jour le jeu et ces conditions. Nous faisons de notre mieux pour que le jeu reste disponible, sans pouvoir garantir une disponibilité permanente ou sans erreur. Si un changement touche des fonctions payantes, nous t’informerons dans l’app ou sur cette page.'],
      ['Responsabilité', 'Le jeu est fourni tel quel. Dans la mesure permise par la loi, nous ne sommes pas responsables des dommages indirects ou de la perte de données. Rien ici ne limite une responsabilité qui ne peut pas l’être légalement, ni tes droits de consommateur.'],
      ['Droit applicable', 'Si tu es consommateur, les lois impératives de protection des consommateurs du pays où tu vis s’appliquent toujours.'],
      ['Contact', `Questions ou réclamations : ${mail}. Nous répondons sous 30 jours.`]
    ], upd: 'Mise à jour', priv: 'Politique de confidentialité'
  }
};
const NAMES = { en: 'English', de: 'Deutsch', fr: 'Français' };
const nav = cur => ['en', 'de', 'fr'].filter(l => l !== cur).map(l => `<a href="${T[l].file}" hreflang="${l}">${NAMES[l]}</a>`).join(' · ');
for (const k of Object.keys(T)) {
  const t = T[k];
  const html = `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title>
<meta name="description" content="${t.h1}. ${t.s[0][1].slice(0, 120)}">
<link rel="alternate" hreflang="en" href="${BASE}terms.html">
<link rel="alternate" hreflang="de" href="${BASE}terms-de.html">
<link rel="alternate" hreflang="fr" href="${BASE}terms-fr.html">
<link rel="alternate" hreflang="x-default" href="${BASE}terms.html">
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
${t.s.map(([h, p]) => `<h2>${h}</h2>\n<p>${p}</p>`).join('\n')}
<footer>${t.upd}: ${UPDATED[k]} · ${OWNER} · ${mail} · <a href="${t.privacy}">${t.priv}</a></footer>
</main>
</body>
</html>
`;
  fs.writeFileSync(t.file, html);
  console.log(t.file);
}
