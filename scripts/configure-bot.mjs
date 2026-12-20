import {config,validateConfig} from '../config.mjs';
import {languages,botCopy,commandsFor} from '../locale.mjs';
validateConfig();
if (!config.token) throw Error('Set BOT_TOKEN');
async function call(method,data) {
  const res=await fetch('https://api.telegram.org/bot'+config.token+'/'+method,{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)
  });
  const result=await res.json();
  if (!result.ok) {
    const error=Error(method+': '+result.description);
    error.code=result.error_code;
    throw error;
  }
}
try {
for (const lang of ['',...languages]) {
  const copy=botCopy[lang||'en'], language_code=lang?{language_code:lang}:{};
  await call('setMyDescription',{description:copy.description,...language_code});
  await call('setMyShortDescription',{short_description:copy.short,...language_code});
  await call('setMyCommands',{commands:commandsFor(lang||'en'),...language_code});
}
await call('setChatMenuButton',{menu_button:{type:'web_app',text:botCopy.en.menu,web_app:{url:config.url}}});
console.log('Telegram descriptions, commands and menu configured for EN, DE, FR and RU.');

} catch (error) {
  // Telegram profile configuration must never prevent the app from starting.
  console.warn('Telegram profile configuration deferred'+(error.code===429?' (rate limited)':''));
}
