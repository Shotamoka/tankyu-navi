import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import worker from '../src/worker.mjs';
import {openDB} from '../src/sqlite.mjs';
const db=openDB(':memory:'),env={DB:db,ADMIN_TOKEN:'a'.repeat(40),RATE_SECRET:'b'.repeat(40),LOCAL_MODE:true};
const now=new Date().toISOString();const old=Date.now()+'-'+crypto.randomUUID();db.db.prepare("INSERT INTO forum_threads(id,title,body,search_text,visibility,created_at,last_at) VALUES(?,?,?,?,'pending',?,?)").run(old,'旧投稿','旧本文','旧投稿旧本文',now,now);
async function req(path,method='GET',data,admin=false,ip='test'){const r=await worker.fetch(new Request('http://localhost'+path,{method,headers:{'Content-Type':'application/json','CF-Connecting-IP':ip,...(admin?{Authorization:'Bearer '+env.ADMIN_TOKEN}:{})},...(data?{body:JSON.stringify(data)}:{})}),env);return [r.status,await r.json(),r.headers]}
const post={pref:'長崎県',city:'長崎市',kind:'行政',org:'試験施設',dept:'教育課',topic:'テスト',questions:'質問の例',answer:'',source:'',status:'planned'};
let [s,r]=await req('/api/board/posts','POST',{confirmed:true,post});assert.equal(s,201);assert.equal(r.visibility,'approved');const research=r.id;assert.equal((await req('/api/board/posts?q=質問'))[1].posts[0].id,research);
assert.equal((await req('/api/board/posts','POST',{confirmed:true,post}))[0],409);
[s,r]=await req('/api/forum/threads','POST',{confirmed:true,title:'試験スレッド',body:'探究について話そう'});assert.equal(s,201);assert.equal(r.visibility,'approved');const thread=r.id;
assert.equal((await req('/api/forum/threads/'+old))[0],404);
assert.equal((await req('/api/forum/threads?mode=active'))[1].threads[0].id,thread);
const a=await Promise.all(Array.from({length:5},(_,i)=>req('/api/forum/replies','POST',{confirmed:true,threadId:thread,body:'返信'+i,parentNum:1},false,'test'+i)));
assert.ok(a.every(x=>x[0]===201),JSON.stringify(a));assert.deepEqual(a.map(x=>x[1].num).sort((x,y)=>x-y),[2,3,4,5,6]);
let detail=(await req('/api/forum/threads/'+thread))[1];assert.equal(detail.thread.replies,5);assert.equal(detail.replies.length,5);
const rep=detail.replies[0].id;assert.equal((await req('/api/forum/reports','POST',{confirmed:true,target:'reply',id:rep,reason:'abuse'}))[0],202);assert.equal((await req('/api/forum/admin?type=reports','GET',null,true))[1].items[0].target_id,rep);
assert.equal((await req('/api/forum/admin/replies/'+rep,'DELETE'))[0],401);assert.equal((await req('/api/forum/admin/replies/'+rep,'DELETE',null,true))[0],200);assert.equal((await req('/api/forum/threads/'+thread))[1].replies.length,4);
[s,r]=await req('/api/forum/replies','POST',{confirmed:true,threadId:thread,body:'新しい返信',parentNum:1});assert.equal(s,201);assert.equal(r.num,7);
assert.equal((await req('/api/forum/threads','POST',{confirmed:true,title:'個人情報',body:'０９０１２３４５６７８'}))[0],400);
assert.equal((await req('/api/board/posts','POST',{confirmed:true,post:{...post,questions:'連絡先 test＠example.com'}}))[0],400);
assert.equal((await req('/api/forum/admin/threads/'+thread,'PATCH',{action:'close'},true))[0],200);assert.equal((await req('/api/forum/replies','POST',{confirmed:true,threadId:thread,body:'追加'}))[0],409);
assert.equal((await req('/api/board/admin/'+research,'DELETE',null,true))[0],200);assert.equal((await req('/api/board/posts/'+research))[0],404);
env.POSTING_PAUSED='1';assert.equal((await req('/api/forum/threads','POST',{confirmed:true,title:'停止',body:'投稿'}))[0],503);assert.equal((await req('/api/forum/threads?mode=all'))[0],200);assert.equal((await req('/api/forum/reports','POST',{confirmed:true,target:'thread',id:thread,reason:'spam'}))[0],202);
// idempotent migration
for(let i=0;i<2;i++) db.db.exec(readFileSync(new URL('../forum-migration.sql',import.meta.url),'utf8'));
assert.equal((await req('/api/forum/admin/threads/'+thread,'DELETE',null,true))[0],200);assert.equal((await req('/api/forum/threads/'+thread))[0],404);
console.log('PASS: research, threads, concurrent replies, numbering, reports, auth, deletion, privacy, archive, pause, migration, old pending preservation');
