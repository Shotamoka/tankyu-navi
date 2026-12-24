(() => {
'use strict';
const B=window.__tankyuWizardBridge, $=id=>document.getElementById(id);
if(!B||!$('project'))return;
const d=()=>B.data, key='tankyuNaviWizard_v3', shareKey='tankyuNaviShareDraft_v2', ownKey='tankyuNaviRenewal_v1';
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const clone=v=>JSON.parse(JSON.stringify(v));
const text=v=>typeof v==='string'?v:'';
const fields=['hypothesis','method','plan','findings','source','conclusion','future','presentation'];
const labels={hypothesis:'仮説・予想',method:'調査方法',plan:'調査計画',findings:'調査結果',source:'参考資料・出典',conclusion:'考察・結論',future:'今後の課題',presentation:'発表準備メモ'};
const translations={
'探究を進める':['Research','탐구 진행','推进探究','推進探究'],
'探究ちゃんねる':['Community','탐구 게시판','探究论坛','探究論壇'],
'仮説・予想':['Hypothesis','가설·예상','假设','假設'],
'調査方法':['Method','조사 방법','调查方法','調查方法'],
'調査計画':['Research plan','조사 계획','调查计划','調查計畫'],
'調査結果':['Findings','조사 결과','调查结果','調查結果'],
'参考資料・出典':['References','참고 자료','参考资料','參考資料'],
'考察・結論':['Discussion & conclusion','고찰·결론','分析与结论','分析與結論'],
'今後の課題':['Future work','향후 과제','后续课题','後續課題'],
'発表準備メモ':['Presentation notes','발표 준비 메모','展示准备','發表準備'],
'テーマと目的':['Topic & purpose','주제와 목적','主题与目的','主題與目的'],
'事前調査':['Background research','사전 조사','前期调查','前期調查'],
'調査の計画':['Plan research','조사 계획','调查计划','調查計畫'],
'結果の整理':['Organize findings','결과 정리','整理结果','整理結果'],
'考察・発表':['Conclusion & presentation','고찰·발표','分析与展示','分析與發表'],
'探究のまとめ':['Research summary','탐구 요약','探究总结','探究總結'],
'ナビィに相談':['Ask Navii','나비에게 상담','咨询纳比','諮詢納比'],
'掲示板に共有':['Share to community','게시판에 공유','分享到论坛','分享到論壇'],
'今は共有しない':['Not now','지금은 공유 안 함','暂不分享','暫不分享'],
'あなたの発見を、誰かのヒントに。':['Your discovery could help someone.','당신의 발견이 누군가에게 도움이 될 수 있어요.','让你的发现帮助他人。','讓你的發現幫助他人。'],
'共有は任意です。重複した問い合わせの削減にもつながります。':['Sharing is optional and may reduce repeated inquiries.','공유는 선택이며 중복 문의를 줄일 수 있어요.','分享是自愿的，有助于减少重复咨询。','分享是自願的，有助於減少重複諮詢。'],
'相談内容':['Question for Navii','상담 내용','咨询内容','諮詢內容'],
'最終チェック':['Final review','최종 확인','最终检查','最終檢查'],
'ファイル保存':['Download','파일 저장','保存文件','儲存檔案'],
'印刷・PDF':['Print / PDF','인쇄·PDF','打印/PDF','列印/PDF'],
'掲示板を開く':['Open community','게시판 열기','打开论坛','開啟論壇'],
'質問・調査結果を探す':['Find existing research','질문·조사 결과 찾기','查找问题和结果','尋找問題與結果'],
'調査ノートを開く':['Open notes','조사 노트 열기','打开调查笔记','開啟調查筆記'],
'質問・依頼を準備':['Prepare outreach','질문·요청 준비','准备联系','準備聯絡'],
'続きから再開':['Resume work','이어서 작업','继续研究','繼續研究'],
'ノートから取り込む':['Import from notes','노트에서 가져오기','从笔记导入','從筆記匯入'],
'プロジェクト':['Project','프로젝트','项目','專案'],
'新しい探究':['New research','새 탐구','新探究','新探究'],
'探究を切り替える':['Switch project','탐구 전환','切换项目','切換專案'],
'バックアップと復元':['Backup & restore','백업과 복원','备份与恢复','備份與還原'],
'このノートを共有':['Share this note','이 노트 공유','分享此笔记','分享此筆記'],
'調査結果へ追加':['Add to findings','조사 결과에 추가','加入调查结果','加入調查結果'],
'参考資料へ追加':['Add to references','참고 자료에 추가','加入参考资料','加入參考資料'],
'投稿前に公開内容を確認してください。':['Review public content before posting.','게시 전에 공개 내용을 확인하세요.','发布前确认公开内容。','發布前確認公開內容。'],
'質問・依頼の共有':['Share inquiry','질문·요청 공유','分享咨询','分享諮詢'],
'保存できません。バックアップしてください。':['Unable to save. Make a backup.','저장할 수 없어요. 백업하세요.','无法保存，请备份。','無法儲存，請備份。']
};
const tr=s=>{const i=['en','ko','zh-CN','zh-TW'].indexOf($('languageSelect')?.value);return i>=0&&translations[s]?translations[s][i]:B.translate(s)};
const el=(tag,cls,content)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e};
const local=(e,s)=>{e.dataset.unTr=s;return e};const label=(s)=>local(el('span','',tr(s)),s);
const btn=(s,fn,cls='pale')=>{const e=local(el('button','btn '+cls,tr(s)),s);e.type='button';e.addEventListener('click',fn);return e};
const card=(title)=>{const e=el('section','card un-card');e.append(local(el('h2','title',tr(title)),title));return e};
const row=(...items)=>{const e=el('div','row un-row');e.append(...items);return e};
const methodList=['まだ決まっていない','インタビュー','アンケート','実験・観察','フィールドワーク','文献・インターネット調査','その他'];
const methodHints=['ナビィに相談してみよう。','公開資料・過去の質問を確認してから、必要な質問を整理しよう。','対象者・質問の目的・回答方法を整理し、個人情報を集めすぎないようにしよう。','条件・比較対象・観察日時と結果を記録しよう。','観察する場所・日時・着目点を決め、必要な許可を確認しよう。','資料名・著者・公開年・URL・確認日を残そう。','目的に合う計画と、安全・許可を確認しよう。'];
let state=read(ownKey,{});if(!state||typeof state!=='object'||Array.isArray(state))state={};
state.archives=Array.isArray(state.archives)?state.archives:[];
state.activeId=text(state.activeId)||'initial';
state.dismissed=state.dismissed&&typeof state.dismissed==='object'?state.dismissed:{};
const old=state.activeId==='initial'?read(key,null):null;
function ensure(){
 const x=d();if(!x.research||typeof x.research!=='object'||Array.isArray(x.research)){
  x.research={};for(const k of fields)x.research[k]=text(old?.[k]);
  x.research.stage=old?.done?4:Math.max(0,Math.min(4,[0,0,1,2,2,3,4][Number(old?.step)||0]??0));
  if(old&&typeof old==='object'){x.research.legacyWizard=clone(old);for(const k of ['topic','purpose','known'])if(!x.project[k]&&text(old[k]))x.project[k]=old[k];const map={recipient:'org',department:'dept',sender:'sender',contactPoint:'contact',requestMode:'mode',replyDeadline:'deadline',burden:'duration',questions:'questions',rawQuestions:'questions',mutualBenefit:'benefit',impactPlan:'impact'};for(const [k,v] of Object.entries(map))if(!x.letter[k]&&text(old[v]))x.letter[k]=old[v];if(old.done)x.done=[true,true,true,true,true];else if(Number(old.step)>0&&!x.done.some(Boolean)){const completed=[1,0,1,2,2,3,4][Number(old.step)]||0;x.done=x.done.map((_,i)=>i<completed);}}
 }
 for(const k of fields)x.research[k]=text(x.research[k]);
 x.research.stage=Math.max(0,Math.min(4,Number(x.research.stage)||0));return x.research;
}
let metaSaved=false;function persist(forceMeta=false){const ok=B.save();const meta=metaSaved&&!forceMeta?true:write(ownKey,state);if(meta)metaSaved=true;if(!ok||!meta){const status=$('status');if(status)status.textContent=tr('保存できません。バックアップしてください。');return false}return true}
function hydrate(){for(const k of ['topic','purpose','known','unknown'])if($(k))$(k).value=text(d().project[k]);for(const k of Object.keys(d().letter||{}))if($(k))$(k).value=text(d().letter[k]);B.refresh();}
let stage=ensure().stage, contextMode='', adviceText='', notice='', building=false;
const stageNames=['テーマと目的','事前調査','調査の計画','結果の整理','考察・発表'];
const project=$('project'), existing=[...project.children];
const stepbar=el('nav','un-steps');stepbar.setAttribute('aria-label','Research steps');
const stages=stageNames.map(()=>el('div','un-stage'));
project.prepend(stepbar);project.append(...stages);$('saveTopic').addEventListener('click',()=>{if(d().project.topic.trim())openStage(1)});
const mainCard=existing[0], background=$('backgroundFold'), roadmap=$('roadmapFold');
stages[0].append(mainCard);background.open=true;stages[1].append(background);project.append(roadmap);
function area(parent,k){const wrap=el('label','un-field');wrap.append(label(labels[k]));const e=k==='method'?el('select'):el('textarea');if(k==='method'){for(const m of methodList){const o=local(el('option','',tr(m)),m);o.value=m;e.append(o)}if(!methodList.includes(ensure()[k])&&ensure()[k]){const o=el('option','',ensure()[k]);o.value=ensure()[k];e.append(o)}}else{e.rows=k==='source'?3:5;e.maxLength=12000}
e.value=ensure()[k]||(k==='method'?methodList[0]:'');e.dataset.unfield=k;e.addEventListener('input',()=>{ensure()[k]=e.value;persist();if(k==='method')updateMethod();if(k==='findings'||k==='conclusion')updatePrompts()});wrap.append(e);parent.append(wrap);return e}
const hypothesis=card('仮説・予想');area(hypothesis,'hypothesis');stages[0].append(hypothesis);
const backgroundTools=card('事前調査');backgroundTools.append(row(btn('調査ノートを開く',()=>B.setPage('notes')),btn('質問・調査結果を探す',()=>openBoardSearch(d().project.topic)),btn('ナビィに相談',()=>ask('事前調査'))));stages[1].append(backgroundTools);
const plan=card('調査の計画');area(plan,'method');const hint=el('p','hint');const outreach=row(btn('質問・依頼を準備',()=>B.setPage('check')),btn('質問・調査結果を探す',()=>openBoardSearch(d().letter.recipient||d().project.topic)));plan.append(hint);area(plan,'plan');plan.append(outreach,row(btn('ナビィに相談',()=>ask('調査方法'))));stages[2].append(plan);
function updateMethod(){const i=methodList.indexOf(ensure().method);hint.textContent=methodHints[Math.max(0,i)];outreach.hidden=!(i===0||i===1||i===2||i===4||i===6||i===-1)}
const findings=card('結果の整理');const resultArea=area(findings,'findings');const srcArea=area(findings,'source');findings.append(row(btn('ノートから取り込む',()=>chooseNotes('findings')),btn('参考資料へ追加',()=>chooseNotes('source')),btn('ナビィに相談',()=>ask('調査結果'))));const resultPrompt=el('div','un-share');findings.append(resultPrompt);stages[3].append(findings);
const conclusion=card('考察・発表');area(conclusion,'conclusion');area(conclusion,'future');area(conclusion,'presentation');conclusion.append(row(btn('ナビィに相談',()=>ask('考察・結論')),btn('最終チェック',()=>ask('最終チェック'),'primary'),btn('発表準備メモ',()=>ask('発表準備'))));stages[4].append(conclusion);
const presentationCard=card('発表準備メモ');const presentationList=['研究の問いと結論を伝えられる','調査方法と結果を区別して説明できる','データ・画像・引用の出典を明記した','研究の限界と今後の課題を整理した','想定質問と回答を考えた'];function renderPresentation(){presentationCard.replaceChildren(el('h2','title',tr('発表準備メモ')));const r=ensure();if(!Array.isArray(r.presentationChecks))r.presentationChecks=[];presentationList.forEach((s,i)=>{const l=el('label','un-check'),c=el('input');c.type='checkbox';c.checked=!!r.presentationChecks[i];c.addEventListener('change',()=>{r.presentationChecks[i]=c.checked;persist()});l.append(c,el('span','',s));presentationCard.append(l)});presentationCard.append(row(btn('ナビィに相談',()=>ask('発表準備'))))}renderPresentation();stages[4].append(presentationCard);

const summary=card('探究のまとめ');summary.classList.add('un-summary');const summaryBody=el('div','un-summary'), summaryPrompt=el('div','un-share');summary.append(summaryBody,row(btn('ファイル保存',()=>download('tankyu-summary.txt',summaryText(),'text/plain')),btn('印刷・PDF',()=>printSummary()),btn('最終チェック',()=>ask('最終チェック')),btn('掲示板に共有',()=>shareSummary())) ,summaryPrompt);stages[4].append(summary);
const actions=el('div','un-actions');project.append(actions);
function updateStage(){stage=ensure().stage;stepbar.replaceChildren();stageNames.forEach((s,i)=>{const b=btn((d().done[i]?'✓ ':'')+tr(s),()=>openStage(i),i===stage?'primary':'pale');b.setAttribute('aria-current',i===stage?'step':'false');stepbar.append(b);stages[i].hidden=i!==stage});actions.replaceChildren();if(stage>0)actions.append(btn('戻る',()=>openStage(stage-1)));actions.append(btn(d().done[stage]?'✓ 完了':'完了にする',()=>{d().done[stage]=!d().done[stage];persist();B.refresh();updateStage()},'pale'));if(stage<4)actions.append(btn('次へ',()=>openStage(stage+1),'primary'));updateMethod();if(stage===4){renderSummary();renderPresentation()}updatePrompts()}
function openStage(i){ensure().stage=Math.max(0,Math.min(4,i));persist();B.setPage('project');updateStage();window.scrollTo({top:0,behavior:'instant'})}
function noteText(n){return [n.title,n.found,n.question?'疑問: '+n.question:''].filter(Boolean).join('\n')}
function addNote(n,k){const x=ensure();const v=k==='source'?[n.title,n.url,n.date].filter(Boolean).join(' — '):noteText(n);if(!v)return;const current=x[k];if(!current.includes(v))x[k]=[current,v].filter(Boolean).join('\n\n').slice(0,12000);persist();syncFields();renderSummary();updatePrompts()}
function chooseNotes(k){const dialog=el('dialog','un-dialog');dialog.append(el('h2','title',tr('ノートから取り込む')));const list=el('div','un-note-picker');const selected=[];for(const n of d().notes){const l=el('label','un-check');const input=el('input');input.type='checkbox';input.addEventListener('change',()=>{const i=selected.indexOf(n);if(input.checked&&i<0)selected.push(n);else if(!input.checked&&i>=0)selected.splice(i,1)});l.append(input,el('span','',n.title));list.append(l)}if(!d().notes.length)list.append(el('p','hint',tr('ノートがまだありません。')));dialog.append(list,row(btn('追加',()=>{selected.forEach(n=>addNote(n,k));dialog.close()},'primary'),btn('閉じる',()=>dialog.close())));dialog.addEventListener('close',()=>dialog.remove());document.body.append(dialog);dialog.showModal()}
function syncFields(){document.querySelectorAll('[data-unfield]').forEach(e=>{e.value=ensure()[e.dataset.unfield]||(e.dataset.unfield==='method'?methodList[0]:'')})}
function sections(){const p=d().project,r=ensure();return [['テーマ設定',p.topic],['目的の整理',p.purpose],['仮説・予想',r.hypothesis],['事前調査',p.known],['まだ分からないこと',p.unknown],['調査方法',r.method],['調査計画',r.plan],['調査結果',r.findings],['考察・結論',r.conclusion],['今後の課題',r.future],['参考資料・出典',r.source],['発表準備メモ',r.presentation]]}
function summaryText(){return sections().filter(([,v])=>text(v).trim()).map(([k,v])=>tr(k)+'\n'+v).join('\n\n')}
function renderSummary(){summaryBody.replaceChildren();for(const [k,v] of sections()){if(!text(v).trim())continue;const block=el('section','un-summary-item');block.append(el('h3','',tr(k)),el('p','un-pre',v));summaryBody.append(block)}if(!summaryBody.children.length)summaryBody.append(el('p','hint',tr('まだ入力されていません')))}
function printSummary(){renderSummary();document.body.classList.add('un-print');window.print();document.body.classList.remove('un-print')}
function download(name,contents,mime='application/json'){const u=URL.createObjectURL(new Blob([contents],{type:mime})), a=el('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}
function digest(textValue){let h=2166136261;for(let i=0;i<textValue.length;i++)h=Math.imul(h^textValue.charCodeAt(i),16777619);return (h>>>0).toString(36)}
function sharePrompt(host,k,content,action){host.replaceChildren();if(!text(content).trim())return;const marker=state.activeId+'|'+k+'|'+digest(content);if(state.dismissed[marker])return;host.append(el('strong','',tr('あなたの発見を、誰かのヒントに。')),el('p','hint',tr('共有は任意です。重複した問い合わせの削減にもつながります。')),row(btn('掲示板に共有',()=>action(marker),'primary'),btn('今は共有しない',()=>{state.dismissed[marker]=true;persist(true);host.replaceChildren()})))}
function updatePrompts(){sharePrompt(resultPrompt,'result',ensure().findings,m=>shareDraft('調査結果共有: '+d().project.topic,ensure().findings,'調査共有',m));sharePrompt(summaryPrompt,'summary',ensure().conclusion,m=>shareSummary(m))}
function publicText(v){return text(v).replace(/https?:\/\/\S+|www\.\S+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|\b0[789]0[- ]?\d{4}[- ]?\d{4}\b/gi,'[非公開]')}
function shareDraft(title,body,category,marker=''){try{sessionStorage.setItem(shareKey,JSON.stringify({title:publicText(title).slice(0,90),body:publicText(body).slice(0,1900),category,marker,from:'research',at:Date.now()}));location.href='./board.html#new'}catch{alert(tr('保存できません。バックアップしてください。'))}}
function shareSummary(marker=''){shareDraft(d().project.topic||'探究のまとめ',sections().filter(([k,v])=>!['発表準備メモ','参考資料・出典'].includes(k)&&text(v).trim()).map(([k,v])=>tr(k)+'\n'+v).join('\n\n'),'調査共有',marker)}
function openBoardSearch(q){try{sessionStorage.setItem('tankyuNaviBoardSearch_v2',publicText(q).replace(/\[非公開\]/g,'').slice(0,160))}catch{}location.href='./board.html#search'}
const advice=$('advice'), aiCard=advice.querySelector('.ai-card'), askBtn=$('askAdvice'), select=el('select'), question=el('textarea');question.rows=3;question.maxLength=800;
const modes=['自由に相談','テーマ設定','目的の整理','事前調査','調査方法','質問・依頼','調査結果','考察・結論','最終チェック','発表準備'];
for(const m of modes){const o=el('option','',tr(m));o.value=m;select.append(o)}
const consult=el('div','un-consult');const modeLabel=el('label','un-field');modeLabel.append(label('相談内容'),select);const qLabel=el('label','un-field');qLabel.append(label('自由に相談'),question);consult.append(modeLabel,qLabel);
const preview=el('details','un-preview'), pre=el('pre','un-pre');preview.append(el('summary','','AIに送る内容を確認'),pre);consult.append(preview);askBtn.before(consult);
function aiContext(){const r=ensure();const order=['最終チェック','考察・結論','発表準備','調査結果'].includes(select.value)?['調査結果','考察・結論','参考資料・出典','今後の課題','発表準備メモ','目的の整理']:select.value==='調査方法'?['調査方法','調査計画','仮説・予想']:select.value==='事前調査'?['事前調査','まだ分からないこと']:[];const rank=k=>{const i=order.indexOf(k);return i<0?99:i};const chunks=sections().filter(([k,v])=>text(v).trim()).sort((a,b)=>rank(a[0])-rank(b[0])).map(([k,v])=>k+': '+publicText(v).slice(0,500));const task='相談の目的: '+select.value+'\n質問: '+publicText(question.value)+'\n'+chunks.join('\n');return task.slice(0,2200)}
function updateAI(){contextMode=select.value;adviceText=question.value;pre.textContent=[publicText(d().project.topic),publicText(d().project.purpose),aiContext(),...d().notes.slice(0,6).map(n=>publicText(noteText(n)))].join('\n\n');B.renderAdvice()}
select.addEventListener('change',updateAI);question.addEventListener('input',updateAI);
function ask(mode){select.value=modes.includes(mode)?mode:modes[0];question.value='';updateAI();B.setPage('advice')}
function addTools(){const box=$('notesList');if(!box)return;box.querySelectorAll('[data-note-edit]').forEach(e=>{const article=e.closest('article');if(!article||article.querySelector('.un-note-actions'))return;const n=d().notes.find(n=>String(n.id)===e.dataset.noteEdit);if(!n)return;const tools=row(btn('調査結果へ追加',()=>{addNote(n,'findings');openStage(3)}),btn('参考資料へ追加',()=>{addNote(n,'source');openStage(3)}),btn('このノートを共有',()=>shareDraft(n.title,n.found||n.question,'調査共有')));tools.classList.add('un-note-actions');article.append(tools)})}

const noteList=$('notesList'), noteControls=el('div','un-note-controls'), sortSelect=el('select'), tagSearch=el('input'), trashPanel=el('details','un-trash');
const metaFor=id=>{const r=ensure();if(!r.noteMeta||typeof r.noteMeta!=='object'||Array.isArray(r.noteMeta))r.noteMeta={};const k='note:'+String(id);if(!Object.hasOwn(r.noteMeta,k)||!r.noteMeta[k]||typeof r.noteMeta[k]!=='object')r.noteMeta[k]={tags:'',opinion:'',pinned:false};return r.noteMeta[k]};
sortSelect.setAttribute('aria-label','ノートの並べ替え');for(const [v,t] of [['new','新しい順'],['old','古い順'],['title','タイトル順']]){const opt=el('option','',t);opt.value=v;sortSelect.append(opt)}
tagSearch.placeholder='タグ・自分の考えで絞り込む';tagSearch.setAttribute('aria-label','タグ・自分の考えで絞り込む');
noteControls.append(row(sortSelect,tagSearch));noteList.before(noteControls);
function reorderNotes(){const articles=[...noteList.children].filter(n=>n.querySelector?.('[data-note-edit]'));const id=a=>a.querySelector('[data-note-edit]').dataset.noteEdit;const get=a=>d().notes.find(n=>String(n.id)===id(a));const needle=tagSearch.value.trim().toLocaleLowerCase();for(const a of articles){const m=metaFor(id(a)),n=get(a);a.hidden=!!needle&&![m.tags,m.opinion,n?.title,n?.found,n?.question].some(v=>text(v).toLocaleLowerCase().includes(needle))}
 const desired=[...articles].sort((a,b)=>{const pin=(Number(!!metaFor(id(b)).pinned)-Number(!!metaFor(id(a)).pinned));if(pin)return pin;if(sortSelect.value==='title')return text(get(a)?.title).localeCompare(text(get(b)?.title));const ai=d().notes.indexOf(get(a)),bi=d().notes.indexOf(get(b));return sortSelect.value==='old'?bi-ai:ai-bi});
 if(desired.some((a,i)=>a!==articles[i]))for(const a of desired)noteList.append(a);
}
function renderNoteMeta(){for(const a of [...noteList.children]){const edit=a.querySelector?.('[data-note-edit]');if(!edit)continue;const id=edit.dataset.noteEdit,m=metaFor(id);let node=a.querySelector('.un-note-meta');if(!node){node=el('div','un-note-meta');a.append(node)}node.replaceChildren();if(m.tags)node.append(el('p','hint','# '+m.tags));if(m.opinion)node.append(el('p','un-pre','自分の考え：'+m.opinion));node.append(row(btn(m.pinned?'固定を解除':'重要なノートとして固定',()=>{m.pinned=!m.pinned;persist();renderNoteMeta()}),btn('タグ・考えを編集',()=>{const t=prompt('タグ（任意。複数の場合は空白で区切る）',m.tags||'');if(t===null)return;const p=prompt('自分の考え（任意）',m.opinion||'');if(p===null)return;m.tags=t.slice(0,240);m.opinion=p.slice(0,2500);persist();renderNoteMeta()})))}reorderNotes()}
function renderTrash(){const r=ensure();r.trash=Array.isArray(r.trash)?r.trash:[];trashPanel.replaceChildren(el('summary','','ごみ箱（'+r.trash.length+'件）'));for(const n of r.trash){trashPanel.append(row(el('span','',n.title),btn('元に戻す',()=>{if(!d().notes.some(x=>String(x.id)===String(n.id)))d().notes.unshift(n);r.trash=r.trash.filter(x=>x!==n);persist();B.refresh();renderTrash()})))}}
$('notes').append(trashPanel);sortSelect.addEventListener('change',reorderNotes);tagSearch.addEventListener('input',reorderNotes);
document.addEventListener('click',e=>{const button=e.target.closest('[data-note-delete]');if(!button)return;const n=d().notes.find(n=>String(n.id)===button.dataset.noteDelete);if(!n)return;const saved=clone(n);queueMicrotask(()=>{if(!d().notes.some(x=>String(x.id)===String(saved.id))){const r=ensure();r.trash=[saved,...(Array.isArray(r.trash)?r.trash.filter(x=>String(x.id)!==String(saved.id)):[])].slice(0,20);persist();renderTrash()}})},true);
new MutationObserver(()=>{addTools();renderNoteMeta()}).observe(noteList,{childList:true});addTools();renderNoteMeta();renderTrash();

const check=$('check'), outreachCard=card('質問・依頼の共有');outreachCard.append(el('p','hint','問い合わせ前に公開資料や掲示板を確認し、必要な質問を整理しましょう。'),row(btn('質問・調査結果を探す',()=>openBoardSearch(d().letter.recipient||d().project.topic),'primary'),btn('ナビィに相談',()=>ask('質問・依頼')),btn('掲示板に共有',()=>openStructuredShare())));check.prepend(outreachCard);const letterPrompt=el('div','un-share');$('letterResult')?.append(letterPrompt);function letterSharePrompt(){if($('letterResult')?.classList.contains('hidden'))return;const q=text(d().letter.questions||d().letter.rawQuestions);if(!q.trim())return;sharePrompt(letterPrompt,'inquiry',text(d().letter.recipient)+'\n'+q,marker=>openStructuredShare(marker))}$('makeLetter')?.addEventListener('click',letterSharePrompt);
const privacy=/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|(?:\+81[ -]?|0)\d{1,4}[ -]\d{1,4}[ -]\d{3,4}|\b0[789]0\d{8}\b|https?:\/\/|www\.|@[a-z0-9_]{2,}/i;
const bk='tankyuNaviBoardUrl_v1', endpoint=()=>{try{const u=new URL(read(bk,'')||$('n2')?.dataset.boardApi||'https://tankyu-navi-board.syota0816zz.workers.dev');return u.protocol==='https:'||u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)?u.origin:''}catch{return ''}};
function openStructuredShare(marker=''){const l=d().letter,r=ensure(),w=r.legacyWizard||{}, dialog=el('dialog','un-dialog'),form=el('form','un-form');dialog.append(el('h2','title','質問・調査結果を共有'),el('p','hint','問い合わせ先の情報のみ。学校名、氏名、連絡先、非公開情報、許可のない回答は公開しないでください。'));const vals={pref:text(w.pref),city:text(w.city),kind:text(w.kind)||'行政機関・自治体',org:text(l.recipient),dept:text(l.department),name:'',topic:text(d().project.topic),questions:text(l.questions||l.rawQuestions),answer:'',source:'',status:'planned'};const descriptions={pref:'都道府県',city:'市区町村（任意）',kind:'施設の種類',org:'施設・団体名',dept:'担当部署（任意）',name:'ニックネーム（任意）',topic:'テーマ（任意）',questions:'公開可能な質問',answer:'公開許可のある回答（任意）',status:'調査状況'};
const selects={pref:['','北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県','地域指定なし'],kind:['行政機関・自治体','企業','公共施設','教育・研究機関','地域団体・その他'],status:['planned','sent','answered']};
for(const [k,lbl] of Object.entries(descriptions)){const labelEl=el('label','un-field'),input=el(selects[k]?'select':['questions','answer'].includes(k)?'textarea':'input');input.name=k;labelEl.append(el('span','',lbl));if(selects[k])for(const v of selects[k]){const o=el('option','',k==='status'?{planned:'調査予定',sent:'問い合わせ済み',answered:'回答済み'}[v]:v||'選択してください');o.value=v;input.append(o)}else input.maxLength=k==='name'?24:k==='questions'?1800:k==='answer'?2200:150;input.value=vals[k];input.required=['pref','org','questions'].includes(k);labelEl.append(input);form.append(labelEl)}
const consent=el('label','un-check'),cb=el('input');cb.type='checkbox';cb.required=true;consent.append(cb,el('span','','公開に必要な許可があり、個人情報・非公開情報が含まれていないことを確認しました。'));form.append(consent);const msg=el('p','hint');msg.setAttribute('role','status');const submit=el('button','btn primary','投稿する');submit.type='submit';form.append(row(submit,btn('閉じる',()=>dialog.close())),msg);dialog.append(form);document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove());dialog.showModal();form.addEventListener('submit',async e=>{e.preventDefault();const post={...vals,...Object.fromEntries(new FormData(form))};if(post.status==='answered'&&!post.answer.trim()){msg.textContent='回答を記入してください。';return}if(privacy.test(Object.values(post).join(' '))){msg.textContent='連絡先・URLなどを削除してください。';return}if(!endpoint()){msg.textContent='掲示板未接続';return}submit.disabled=true;try{const res=await fetch(endpoint()+'/api/board/posts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({confirmed:true,post}),signal:AbortSignal.timeout(10000)});const j=await res.json();if(!res.ok||j.visibility!=='approved')throw Error('post');msg.textContent='共有ありがとうございます！';if(marker)state.dismissed[marker]=true;submit.remove();persist(true);letterSharePrompt()}catch{msg.textContent='投稿できませんでした。内容・接続を確認してください。';submit.disabled=false}})}
const home=$('home'), quick=card('探究ちゃんねる');quick.append(el('p','hint','調査・質問・相談を探す。公開できる発見を共有する。'),row(btn('掲示板を開く',()=>location.href='./board.html','primary'),btn('質問・調査結果を探す',()=>openBoardSearch(d().project.topic))));home.insertBefore(quick,$('aboutTankyuNavi')||null);
const recent=card('続きから再開');recent.append(row(btn('続きから再開',()=>openStage(ensure().stage),'primary'),btn('調査ノートを開く',()=>B.setPage('notes')),btn('ナビィに相談',()=>B.setPage('advice'))));home.insertBefore(recent,home.children[2]||null);
const localSearch=el('details','card un-card');localSearch.append(el('summary','','この端末の記録を検索'));const searchInput=el('input');searchInput.placeholder='テーマ・ノート・調査結果を検索';const searchResults=el('div','un-search-results');localSearch.append(searchInput,searchResults);home.append(localSearch);searchInput.addEventListener('input',()=>{searchResults.replaceChildren();const q=searchInput.value.trim().toLocaleLowerCase();if(!q)return;for(const [k,v] of sections())if(text(v).toLocaleLowerCase().includes(q))searchResults.append(row(el('span','',tr(k)+'：'+text(v).slice(0,100)),btn('開く',()=>openStage(['テーマ設定','目的の整理','仮説・予想'].includes(k)?0:['事前調査','まだ分からないこと'].includes(k)?1:['調査方法','調査計画'].includes(k)?2:['調査結果','参考資料・出典'].includes(k)?3:4))));for(const n of d().notes)if([n.title,n.found,n.question,metaFor(n.id).tags,metaFor(n.id).opinion].some(v=>text(v).toLocaleLowerCase().includes(q)))searchResults.append(row(el('span','',n.title),btn('ノートを開く',()=>{B.setPage('notes');$('noteSearch').value=n.title;$('noteSearch').dispatchEvent(new Event('input',{bubbles:true}))})));if(!searchResults.children.length)searchResults.append(el('p','hint','該当する記録はありません。'))});

const projectCard=card('プロジェクト'), picker=el('select');picker.setAttribute('aria-label',tr('プロジェクト'));const msg=el('p','hint');projectCard.append(picker,row(btn('探究を切り替える',()=>switchProject(picker.value)),btn('新しい探究',newProject,'primary')),msg);home.prepend(projectCard);
function refreshProjects(){picker.replaceChildren();for(const p of [{id:state.activeId,name:d().project.topic||'現在の探究'},...state.archives]){const o=el('option','',p.name||'名称未設定');o.value=p.id;picker.append(o)}picker.value=state.activeId}
function snapshot(){return {id:state.activeId,name:d().project.topic||'名称未設定',data:clone(d()),draft:read('tankyuNaviNoteDraft',null)}}
function activate(p,archives){if(!p.data||typeof p.data!=='object')return;const oldData=clone(d()),oldState=clone(state);try{state.activeId=p.id;state.archives=archives;if(!write(ownKey,state))throw Error('save');if(!write('tankyuNavi',p.data))throw Error('save');if(p.draft)write('tankyuNaviNoteDraft',p.draft);else localStorage.removeItem('tankyuNaviNoteDraft');location.reload()}catch{write(ownKey,oldState);write('tankyuNavi',oldData);msg.textContent=tr('保存できません。バックアップしてください。')}}
function switchProject(id){if(id===state.activeId)return;const p=state.archives.find(x=>x.id===id);if(!p)return;activate(p,[...state.archives.filter(x=>x.id!==id),snapshot()])}
function newProject(){const name=prompt('新しい探究テーマ（後で変更できます）','');if(name===null)return;const x={project:{topic:name.slice(0,200),purpose:'',known:'',unknown:''},done:Array(5).fill(false),notes:[],checks:Array(10).fill(false),tasks:[],letter:{},advice:{text:'',savedAt:'',signature:''},contactRecords:[],research:{stage:0}};activate({id:Date.now().toString(36),data:x},[...state.archives,snapshot()])}
const dataPanel=$('data'), backup=card('バックアップと復元'), file=el('input');file.type='file';file.accept='.json,application/json';file.hidden=true;backup.append(row(btn('現在の探究だけ保存',()=>download('tankyu-navi-project.json',JSON.stringify({format:'tankyu-navi-project-v1',active:clone(d()),state:{activeId:state.activeId,archives:[],dismissed:{}},draft:read('tankyuNaviNoteDraft',null)},null,2))),btn('ファイル保存',()=>download('tankyu-navi-full-backup.json',JSON.stringify({format:'tankyu-navi-renewal-v1',active:clone(d()),state,draft:read('tankyuNaviNoteDraft',null)},null,2))),btn('バックアップから復元',()=>file.click())),file,el('p','hint','全プロジェクトの記録を保存できます。既存のバックアップは下の従来機能から復元できます。'));dataPanel.prepend(backup);
file.addEventListener('change',async()=>{try{const f=file.files[0];if(!f||f.size>10000000)throw Error();let b=JSON.parse(await f.text());if(b.format==='tankyu-wizard-v3'&&b.wizard&&b.legacy){const x=clone(b.legacy),w=b.wizard;x.research={stage:w.done?4:Math.max(0,Math.min(4,[0,0,1,2,2,3,4][Number(w.step)||0]??0)),legacyWizard:clone(w)};for(const k of fields)x.research[k]=text(w[k]);for(const k of ['topic','purpose','known'])if(typeof w[k]==='string')x.project[k]=w[k];if(w.done)x.done=Array(5).fill(true);b={format:'tankyu-navi-renewal-v1',active:x,state:{activeId:'restored-'+Date.now(),archives:[],dismissed:{}},draft:null}}const single=b.format==='tankyu-navi-project-v1';if(!single&&b.format!=='tankyu-navi-renewal-v1'||!b.active?.project||!Array.isArray(b.active.notes)||!Array.isArray(b.active.done)||!Array.isArray(b.state?.archives))throw Error();const valid=x=>x&&['topic','purpose','known','unknown'].every(k=>typeof x.project?.[k]==='string')&&Array.isArray(x.notes)&&x.notes.every(n=>n&&typeof n.title==='string'&&(!n.url||typeof n.url==='string'&&/^https?:\/\/[^\s]+$/i.test(n.url)))&&Array.isArray(x.done)&&Array.isArray(x.tasks)&&x.tasks.every(t=>t&&typeof t.text==='string')&&Array.isArray(x.checks);if(!valid(b.active)||b.state.archives.some(p=>!p.id||!valid(p.data)))throw Error();if(single){if(!confirm('この探究を別のプロジェクトとして追加しますか？'))return;const p={id:'import-'+Date.now(),name:b.active.project.topic||'名称未設定',data:b.active,draft:b.draft};state.archives.push(p);if(!persist(true)){state.archives.pop();throw Error()}refreshProjects();alert('プロジェクトを追加しました。ホームから切り替えられます。');return}if(!confirm('現在の全プロジェクトをバックアップから復元しますか？'))return;const oldData=clone(d()),oldState=clone(state);if(!write(ownKey,b.state)||!write('tankyuNavi',b.active)){write(ownKey,oldState);write('tankyuNavi',oldData);throw Error()}if(b.draft)write('tankyuNaviNoteDraft',b.draft);else localStorage.removeItem('tankyuNaviNoteDraft');location.reload()}catch{alert('バックアップを読み込めませんでした。')}finally{file.value=''}});
window.TankyuRenewal={openStage,aiContext,redact:publicText,onPage(id){if(id==='project')updateStage();if(id==='home')refreshProjects();if(id==='advice')updateAI();if(id==='notes')addTools();if(id==='check')letterSharePrompt()},onRestore(){ensure();syncFields();updateStage();refreshProjects()},sync(){syncFields();updateStage();refreshProjects()}};
try{const mark=JSON.parse(sessionStorage.getItem('tankyuNaviShareDone_v2')||'null');if(mark?.marker){state.dismissed[mark.marker]=true;metaSaved=false;sessionStorage.removeItem('tankyuNaviShareDone_v2')}}catch{}
try{const note=JSON.parse(sessionStorage.getItem('tankyuNaviBoardNote_v2')||'null');if(note&&text(note.title)){d().notes.unshift({id:Date.now().toString(36),title:text(note.title).slice(0,150),found:text(note.body).slice(0,3500),question:'',url:text(note.url).slice(0,1000),date:new Date().toLocaleDateString()});sessionStorage.removeItem('tankyuNaviBoardNote_v2');B.setPage('notes')}}catch{}
persist();hydrate();syncFields();updateStage();refreshProjects();addTools();updateAI();
$('languageSelect').addEventListener('change',()=>{document.querySelectorAll('[data-un-tr]').forEach(e=>{e.textContent=tr(e.dataset.unTr)});updateStage();renderSummary();updatePrompts();refreshProjects()});
})();

document.addEventListener('click',e=>{const b=e.target.closest('[data-un-stage]');if(b){e.preventDefault();e.stopImmediatePropagation();window.TankyuRenewal?.openStage(Number(b.dataset.unStage))}},true);
