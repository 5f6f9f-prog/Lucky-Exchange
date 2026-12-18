import { config, validateConfig } from '../config.mjs';
import { COMMANDS } from '../domain.mjs';
validateConfig();
if (!config.token) throw Error('Укажите BOT_TOKEN в .env');
async function call(method,data) {
  const res=await fetch('https://api.telegram.org/bot'+config.token+'/'+method,{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)
  });
  const result=await res.json();
  if (!result.ok) throw Error(method+': '+result.description);
}
await call('setMyName',{name:'Lucky Exchange'});
await call('setMyDescription',{description:'Lucky Exchange — расчёт обмена цифровых валют и заявка менеджеру. Откройте мини-приложение, выберите валюты и проверьте условия. Доступен деморежим.'});
await call('setMyShortDescription',{short_description:'Lucky Exchange · Обмен цифровых валют · Демо'});
await call('setMyCommands',{commands:COMMANDS});
await call('setChatMenuButton',{menu_button:{type:'web_app',text:'Зайти в мини-апп',web_app:{url:config.url}}});
console.log('Название, описание, команды и кнопка меню настроены. Аватар загрузите через BotFather.');
