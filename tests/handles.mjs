import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import worker from '../src/worker.mjs';
import {openDB} from '../src/sqlite.mjs';
const dir=mkdtempSync(join(tmpdir(),'tankyu-handles-'));let db;
try{
 const path=join(dir,'old.sqlite');const legacy=new DatabaseSync(path);legacy.exec(readFileSync(new URL('../schema.sql',import.meta.url),'utf8').replaceAll(",display_name TEXT NOT NULL DEFAULT '名無しの探究者'",''));
 const old=Date.now()+'-'+crypto.randomUUID(),now=new Date().toISOString();legacy.prepare("INSERT INTO forum_threads(id,title,body,search_text,visibility,created_at,last_at) VALUES(?,?,?,?,'approved',?,?)").run(old,'旧スレ','旧本文','旧スレ旧本文',now,now);legacy.close();
 db=openDB(path);const env={DB:db,ADMIN_TOKEN:'a'.repeat(40),RATE_SECRET:'b'.repeat(40),LOCAL_MODE:true};
 async function req(p,m='GET',x,admin=false){const r=await worker.fetch(new Request('http://localhost'+p,{method:m,headers:{'Content-Type':'application/json','CF-Connecting-IP':crypto.randomUUID(),...(admin?{Authorization:'Bearer '+env.ADMIN_TOKEN}:{})},...(x?{body:JSON.stringify(x)}:{})}),env);return [r.status,await r.json()]}
 assert.equal((await req('/api/forum/threads/'+old))[1].thread.name,'名無しの探究者');
 const [status,newThread]=await req('/api/forum/threads','POST',{confirmed:true,title:'新規スレ',body:'新規本文',name:'  ノート好き  '});assert.equal(status,201);assert.equal(newThread.visibility,'approved');const id=newThread.id;
 let [s,r]=await req('/api/forum/replies','POST',{confirmed:true,threadId:id,body:'返信本文',name:'文具係'});assert.equal(s,201);const rid=r.id;
 [s,r]=await req('/api/forum/replies','POST',{confirmed:true,threadId:id,body:'匿名返信',name:'　'});assert.equal(s,201);
 let detail=(await req('/api/forum/threads/'+id))[1];assert.equal(detail.thread.name,'ノート好き');assert.deepEqual(detail.replies.map(p=>p.name),['文具係','名無しの探究者']);
 for(const name of ['管理者','ＡＤＭＩＮ','test@example.com','０９０１２３４５６７８','<img>','a'.repeat(25),'test\u202e','https://example.com','◆abc']){assert.deepEqual(await req('/api/forum/replies','POST',{confirmed:true,threadId:id,body:'試験',name}),[400,{error:'invalid_name'}],name)}
 const post={pref:'長崎県',city:'長崎市',kind:'行政',org:'試験施設',dept:'教育課',topic:'テスト',questions:'質問の例',answer:'',source:'',status:'planned',name:'文具係'};
 [s,r]=await req('/api/board/posts','POST',{confirmed:true,post});assert.equal(s,201);assert.equal((await req('/api/board/posts/'+r.id))[1].post.name,'文具係');assert.equal((await req('/api/board/posts','POST',{confirmed:true,post:{...post,name:'別の名前'}}))[0],409);
 assert.equal((await req('/api/board/posts','POST',{confirmed:true,post:{...post,name:'公式'}}))[0],400);
 assert.equal((await req('/api/forum/admin?type=replies','GET',null,true))[1].items.find(p=>p.id===rid).display_name,'文具係');
 assert.equal((await req('/api/forum/reports','POST',{confirmed:true,target:'reply',id:rid,reason:'privacy'}))[0],202);assert.equal((await req('/api/forum/admin/replies/'+rid,'DELETE',null,true))[0],200);
 db.db.close();db=openDB(path);assert.equal(db.db.prepare('SELECT display_name FROM forum_threads WHERE id=?').get(id).display_name,'ノート好き');
 console.log('PASS: old DB migration, defaults, named posts/replies/research, invalid handles, duplicate rules, moderation, migration reopen');
}finally{try{db?.db.close()}catch{}rmSync(dir,{recursive:true,force:true})}
