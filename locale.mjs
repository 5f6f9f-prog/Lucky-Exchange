import {readFileSync} from 'node:fs';
const read=path=>JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'));
export const dictionary=read('./public/translations.json');
export const welcomes=read('./creative/messages.json');
export const legal=read('./legal/translations.json');
export const languages=['en','de','fr'];
export const language=value=>{
  const code=String(value||'').toLowerCase().split(/[-_]/)[0];
  return languages.includes(code)?code:'en';
};
export function translate(value,lang='en') {
  const i=languages.indexOf(language(lang));
  return dictionary[value]?.[i]??value;
}
export const botCopy={
  en:{open:'Open mini app',manager:'Contact a manager',menu:'Mini app',language:'Language',
    about:'Lucky Exchange provides currency estimates and sends requests to a manager. The app does not accept payments.',
    message:'Write your message here. Never share passwords, seed phrases or card details.',
    consent:'Read /offer and /privacy. Confirm to accept the terms and acknowledge the privacy policy.',
    accept:'Accept and confirm',accepted:'Your acceptance and acknowledgement were saved.',
    queued:'Your message is queued for a manager.',empty:'You have no requests yet.',
    commands:'I did not recognize that command. Use /help to see the options.',choose:'Choose your language.',saved:'Language updated.',
    helpText:'<b>Lucky Exchange</b>\n\nOpen the mini app to calculate an indicative rate and send a request. The team reviews requests and may request AML information.\n\n/manager — contact the team\n/orders — view your requests\n/language — change language\n/about — about the service\n/offer and /privacy — read the documents\n/consent — confirm the documents',
    supportHint:'Send your question in a message and the team will receive it. Never share passwords, seed phrases, private keys or full card details.',
    error:'That did not go through. Please try again or contact the team.',
    command:['Open Lucky Exchange','Help and bot commands','Open the mini app','My requests','Contact a manager','Contact support','About the service','Privacy policy','Terms of service','Accept documents','Change language'],
    status:'Request status',aml:'AML review',description:'Calculate currency estimates and send requests to a manager. Review may include AML checks.',
    short:'Currency estimates and requests · AML review'
  },
  de:{open:'Mini-App öffnen',manager:'Team kontaktieren',menu:'Mini-App',language:'Sprache',
    about:'Lucky Exchange berechnet Richtkurse und leitet Anfragen an das Team weiter. Die App nimmt keine Zahlungen an.',
    message:'Schreiben Sie Ihre Nachricht hier. Teilen Sie keine Passwörter, Seed-Phrasen oder Kartendaten.',
    consent:'Lesen Sie /offer und /privacy. Bestätigen Sie die Vertragsbedingungen und die Kenntnisnahme der Datenschutzerklärung.',
    accept:'Akzeptieren und bestätigen',accepted:'Ihre Bestätigung wurde gespeichert.',
    queued:'Ihre Nachricht wurde zur Weiterleitung vorgemerkt.',empty:'Sie haben noch keine Anfragen.',
    commands:'Diesen Befehl kenne ich nicht. Mit /help sehen Sie alle Optionen.',choose:'Wählen Sie Ihre Sprache.',saved:'Sprache aktualisiert.',
    helpText:'<b>Lucky Exchange</b>\n\nÖffnen Sie die Mini-App, um einen Richtkurs zu berechnen und eine Anfrage zu senden. Das Team prüft Anfragen und kann AML-Nachweise anfordern.\n\n/manager — Team kontaktieren\n/orders — eigene Anfragen ansehen\n/language — Sprache ändern\n/about — über den Dienst\n/offer und /privacy — Dokumente lesen\n/consent — Dokumente bestätigen',
    supportHint:'Senden Sie Ihre Frage als Nachricht. Das Team erhält sie. Teilen Sie niemals Passwörter, Seed-Phrasen, private Schlüssel oder vollständige Kartendaten.',
    error:'Das hat nicht funktioniert. Bitte versuchen Sie es erneut oder kontaktieren Sie das Team.',
    command:['Lucky Exchange öffnen','Hilfe und Bot-Befehle','Mini-App öffnen','Meine Anfragen','Team kontaktieren','Support kontaktieren','Über den Dienst','Datenschutzerklärung','Vertragsbedingungen','Dokumente bestätigen','Sprache ändern'],
    status:'Anfragestatus',aml:'AML-Prüfung',description:'Berechnen Sie Richtkurse und senden Sie Anfragen an das Team. Die Prüfung kann AML-Kontrollen umfassen.',
    short:'Richtkurse und Anfragen · AML-Prüfung'
  },
  fr:{open:'Ouvrir la mini-app',manager:'Contacter un conseiller',menu:'Mini-app',language:'Langue',
    about:'Lucky Exchange calcule des estimations et transmet les demandes à un conseiller. L’application n’accepte aucun paiement.',
    message:'Écrivez votre message ici. Ne partagez aucun mot de passe, phrase de récupération ou donnée de carte.',
    consent:'Lisez /offer et /privacy. Confirmez les conditions et la prise de connaissance de la politique de confidentialité.',
    accept:'Accepter et confirmer',accepted:'Votre confirmation a été enregistrée.',
    queued:'Votre message est en attente d’envoi au conseiller.',empty:'Vous n’avez pas encore de demandes.',
    commands:'Commande inconnue. Utilisez /help pour voir les options.',choose:'Choisissez votre langue.',saved:'Langue mise à jour.',
    helpText:'<b>Lucky Exchange</b>\n\nOuvrez la mini-app pour calculer un taux indicatif et envoyer une demande. Notre équipe examine les demandes et peut solliciter des justificatifs LCB-FT.\n\n/manager — contacter un conseiller\n/orders — voir vos demandes\n/language — changer de langue\n/about — à propos du service\n/offer et /privacy — lire les documents\n/consent — confirmer les documents',
    supportHint:'Envoyez votre question par message pour la transmettre à notre équipe. Ne partagez jamais de mot de passe, phrase de récupération, clé privée ni numéro complet de carte.',
    error:'L’envoi a échoué. Réessayez ou contactez notre équipe.',
    command:['Ouvrir Lucky Exchange','Aide et commandes du bot','Ouvrir la mini-app','Mes demandes','Contacter un conseiller','Contacter le support','À propos du service','Politique de confidentialité','Conditions de service','Accepter les documents','Changer de langue'],
    status:'Statut de la demande',aml:'Examen LCB-FT',description:'Calculez des estimations et envoyez des demandes à un conseiller. L’examen peut inclure des contrôles LCB-FT.',
    short:'Estimations et demandes · Examen LCB-FT'
  }
};
export const commandNames=['start','help','exchange','orders','manager','support','about','privacy','offer','consent','language'];
export const commandsFor=lang=>commandNames.map((command,i)=>({command,description:botCopy[language(lang)].command[i]}));
