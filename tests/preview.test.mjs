import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

test('offline preview mock supports quotes and cancellation',async()=>{
  const html=readFileSync(new URL('../preview.html',import.meta.url),'utf8');
  const script=html.split('<script>')[1].split('</script>')[0];
  const boundary=script.indexOf('/* UI bootstrap */');
  assert.ok(boundary>0);
  const memory=new Map();
  const context=vm.createContext({URL,Response,Date,Math,Number,JSON,Map,location:{href:'file:///preview.html'},
    localStorage:{getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)}});
  context.window=context;
  vm.runInContext(script.slice(0,boundary),context);
  async function call(route,data) {
    const response=await context.fetch('/api/'+route,data?{body:JSON.stringify(data)}:{});
    assert.equal(response.status,200);return response.json();
  }
  const catalog=await call('catalog');assert.equal(catalog.assets.length,19);
  const q=await call('quote',{from:'RUB',to:'USDT',amount:100,mode:'receive'});
  assert.ok(q.result>=100);
  const o=await call('orders',{quoteId:q.quoteId,requestKey:'test-123',offer:true,privacy:true,destinationConfirmed:true,destination:'TTestAddress12345',network:'TRC20'});
  const cancelled=await call('orders/'+o.id+'/cancel',{});
  assert.equal(cancelled.status,'Отменена');
  assert.equal((await call('orders')).orders.length,1);
});
