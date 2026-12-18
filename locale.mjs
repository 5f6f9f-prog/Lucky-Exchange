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
    commands:'Use the bot commands to navigate.',choose:'Choose your language.',saved:'Language updated.',
    status:'Request status',aml:'AML review',description:'Calculate currency estimates and send requests to a manager. Review may include AML checks.',
    short:'Currency estimates and requests · AML review',
    command:['Open Lucky Exchange','Open the mini app','My requests','Contact a manager','About the service','Privacy policy','Terms of service','Accept documents','Change language']},
  de:{open:'Mini-App öffnen',manager:'Team kontaktieren',menu:'Mini-App',language:'Sprache',
    about:'Lucky Exchange berechnet Richtkurse und leitet Anfragen an das Team weiter. Die App nimmt keine Zahlungen an.',
    message:'Schreiben Sie Ihre Nachricht hier. Teilen Sie keine Passwörter, Seed-Phrasen oder Kartendaten.',
    consent:'Lesen Sie /offer und /privacy. Bestätigen Sie die Vertragsbedingungen und die Kenntnisnahme der Datenschutzerklärung.',
    accept:'Akzeptieren und bestätigen',accepted:'Ihre Bestätigung wurde gespeichert.',
    queued:'Ihre Nachricht wurde zur Weiterleitung vorgemerkt.',empty:'Sie haben noch keine Anfragen.',
    commands:'Verwenden Sie die Bot-Befehle zur Navigation.',choose:'Wählen Sie Ihre Sprache.',saved:'Sprache aktualisiert.',
    status:'Anfragestatus',aml:'AML-Prüfung',description:'Berechnen Sie Richtkurse und senden Sie Anfragen an das Team. Die Prüfung kann AML-Kontrollen umfassen.',
    short:'Richtkurse und Anfragen · AML-Prüfung',
    command:['Lucky Exchange öffnen','Mini-App öffnen','Meine Anfragen','Team kontaktieren','Über den Dienst','Datenschutzerklärung','Vertragsbedingungen','Dokumente bestätigen','Sprache ändern']},
  fr:{open:'Ouvrir la mini-app',manager:'Contacter un conseiller',menu:'Mini-app',language:'Langue',
    about:'Lucky Exchange calcule des estimations et transmet les demandes à un conseiller. L’application n’accepte aucun paiement.',
    message:'Écrivez votre message ici. Ne partagez aucun mot de passe, phrase de récupération ou donnée de carte.',
    consent:'Lisez /offer et /privacy. Confirmez les conditions et la prise de connaissance de la politique de confidentialité.',
    accept:'Accepter et confirmer',accepted:'Votre confirmation a été enregistrée.',
    queued:'Votre message est en attente d’envoi au conseiller.',empty:'Vous n’avez pas encore de demandes.',
    commands:'Utilisez les commandes du bot pour naviguer.',choose:'Choisissez votre langue.',saved:'Langue mise à jour.',
    status:'Statut de la demande',aml:'Examen LCB-FT',description:'Calculez des estimations et envoyez des demandes à un conseiller. L’examen peut inclure des contrôles LCB-FT.',
    short:'Estimations et demandes · Examen LCB-FT',
    command:['Ouvrir Lucky Exchange','Ouvrir la mini-app','Mes demandes','Contacter un conseiller','À propos du service','Politique de confidentialité','Conditions de service','Accepter les documents','Changer de langue']}
};
export const commandNames=['start','exchange','orders','manager','about','privacy','offer','consent','language'];
export const commandsFor=lang=>commandNames.map((command,i)=>({command,description:botCopy[language(lang)].command[i]}));
