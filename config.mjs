import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const envPath=fileURLToPath(new URL('./.env',import.meta.url));
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath,'utf8').split(/\r?\n/)) {
    const match=line.match(/^([A-Z_]+)=(.*)$/);
    if (match && process.env[match[1]]===undefined) process.env[match[1]]=match[2].trim().replace(/^(['"])(.*)\1$/,'$2');
  }
}
export const config={
  port:Number(process.env.PORT||3000),host:process.env.HOST||'127.0.0.1',
  priceMode:process.env.PRICE_MODE||'static', priceKey:process.env.COINGECKO_DEMO_KEY||'',
  demo:process.env.DEMO_MODE!=='false', token:process.env.BOT_TOKEN||'',
  url:process.env.MINI_APP_URL||'', manager:process.env.MANAGER_CHAT_ID||'',
  operator:process.env.OPERATOR_NAME||'[Укажите наименование оператора]',
  email:process.env.OPERATOR_EMAIL||'[Укажите email оператора]',
  jurisdiction:process.env.OPERATOR_JURISDICTION||'[Укажите юрисдикцию]'
};
export function validateConfig() {
  if (!['static','coingecko'].includes(config.priceMode)) throw Error('Неизвестный PRICE_MODE');
  if (!config.demo) throw Error('Реальные операции не реализованы. Используйте DEMO_MODE=true.');
  if (config.url && !config.url.startsWith('https://')) throw Error('MINI_APP_URL должен использовать HTTPS');
  if (config.token && (!config.url || !config.manager)) throw Error('Для бота нужны MINI_APP_URL и MANAGER_CHAT_ID');
}
