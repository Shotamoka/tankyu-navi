(() => {
'use strict';
const B=window.__tankyuWizardBridge, $=id=>document.getElementById(id);
if(!B||!$('project'))return;
const d=()=>B.data, key='tankyuNaviWizard_v3', shareKey='tankyuNaviShareDraft_v2', ownKey='tankyuNaviRenewal_v1';
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const clone=v=>JSON.parse(JSON.stringify(v));
const text=v=>typeof v==='string'?v:'';
const fields=['fieldLog','hypothesis','method','plan','findings','source','conclusion','future','presentation'];
const labels={fieldLog:'調査の記録',hypothesis:'仮説・予想',method:'調査方法',plan:'調査計画',findings:'調査結果',source:'参考資料・出典',conclusion:'考察・結論',future:'今後の課題',presentation:'発表準備メモ'};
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
Object.assign(translations,{
'ファイルの保存を開始しました。':['Download started.','저장을 시작했어요.','已开始下载。','已開始下載。'],
'すべて保存':['Back up all projects','전체 백업','备份全部','備份全部'],
'あとで':['Later','나중에','稍后','稍後'],
'現在の探究だけ保存':['Save this project','현재 탐구만 저장','仅保存当前项目','只儲存目前專案'],
'バックアップから復元':['Restore backup','백업 복원','恢复备份','還原備份'],
'旧形式の保存・復元':['Legacy files','이전 형식','旧版文件','舊版檔案'],
'記録をファイルにも保存しよう':['Keep a backup','파일로도 저장해 두세요','请备份记录','請備份記錄'],
'自動保存できませんでした':['Autosave failed','자동 저장 실패','无法自动保存','無法自動儲存'],
'画面を閉じる前に、記録をファイルに保存してください。':['Save a file before closing this page.','닫기 전에 파일을 저장하세요.','关闭前请保存文件。','關閉前請儲存檔案。'],
'記録はこのブラウザに保存されます。端末の変更やサイトデータの削除に備え、ファイルを残しておくと復元できます。':['Your work is stored in this browser. A backup lets you restore it if you switch devices or clear site data.','이 브라우저에 저장돼요. 기기를 바꾸거나 사이트 데이터를 지워도 백업 파일로 복원할 수 있어요.','记录保存在此浏览器中。更换设备或清除网站数据后，可从文件恢复。','記錄儲存在此瀏覽器中。更換裝置或清除網站資料後，可從檔案還原。'],
'このブラウザに自動保存されます。端末を替える前に、ファイルにも保存しましょう。':['Saved in this browser. Back up before switching devices.','이 브라우저에 저장돼요. 기기를 바꾸기 전에 백업하세요.','自动保存在此浏览器中。换设备前请备份。','自動儲存在此瀏覽器中。換裝置前請備份。']
});
Object.assign(translations,{
 '調査準備':['Prepare','조사 준비','调查准备','調查準備'],
 '調査・記録':['Investigate','조사·기록','调查与记录','調查與記錄'],
 '調査の記録':['Field notes','조사 기록','调查记录','調查記錄'],
 '発表準備':['Present','발표 준비','展示准备','發表準備'],
 '設問・協力依頼':['Survey','설문 요청','问卷邀请','問卷邀請'],
 '実験の準備':['Prepare experiment','실험 준비','实验准备','實驗準備'],
 '現地調査の準備':['Plan fieldwork','현장 조사 준비','实地准备','實地準備'],
 '資料の準備':['Find sources','자료 준비','资料准备','資料準備'],
 '質問・依頼と調査準備':['Preparation','조사 준비','调查准备','調查準備'],
 '調査を実施する':['Investigate','조사 수행','开展调查','進行調查'],
 '考察と結論':['Draw conclusions','결론','分析与结论','分析與結論']
});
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
  x.research.stage=old?.done?7:Math.max(0,Math.min(7,[0,0,1,2,2,5,6][Number(old?.step)||0]??0));
  if(old&&typeof old==='object'){x.research.legacyWizard=clone(old);for(const k of ['topic','purpose','known'])if(!x.project[k]&&text(old[k]))x.project[k]=old[k];const map={recipient:'org',department:'dept',sender:'sender',contactPoint:'contact',requestMode:'mode',replyDeadline:'deadline',burden:'duration',questions:'questions',rawQuestions:'questions',mutualBenefit:'benefit',impactPlan:'impact'};for(const [k,v] of Object.entries(map))if(!x.letter[k]&&text(old[v]))x.letter[k]=old[v];if(old.done)x.done=Array(8).fill(true);else if(Number(old.step)>0&&!x.done.some(Boolean)){const completed=[1,0,1,2,2,3,6][Number(old.step)]||0;x.done=x.done.map((_,i)=>i<completed);}}
 }
 for(const k of fields)x.research[k]=text(x.research[k]);
 x.research.stage=Math.max(0,Math.min(7,Math.floor(Number(x.research.stage)||0)));return x.research;
}
let metaSaved=false;function persist(forceMeta=false){const ok=B.save();const meta=metaSaved&&!forceMeta?true:write(ownKey,state);if(meta)metaSaved=true;if(!ok||!meta){const status=$('status');if(status)status.textContent=tr('保存できません。バックアップしてください。');return false}return true}
function hydrate(){for(const k of ['topic','purpose','known','unknown'])if($(k))$(k).value=text(d().project[k]);for(const k of Object.keys(d().letter||{}))if($(k))$(k).value=text(d().letter[k]);B.refresh();}
let stage=ensure().stage, contextMode='', adviceText='', notice='', building=false;
const stageNames=['テーマと目的','事前調査','調査の計画','質問・依頼','調査・記録','結果の整理','考察・結論','発表準備'];
const project=$('project'), existing=[...project.children];
const stepbar=el('nav','un-steps');stepbar.setAttribute('aria-label','Research steps');
const stages=stageNames.map(()=>el('div','un-stage'));
project.prepend(stepbar);project.append(...stages);
const mainCard=existing[0], background=$('backgroundFold'), roadmap=$('roadmapFold');
stages[0].append(mainCard);background.open=true;stages[1].append(background);project.append(roadmap);
function area(parent,k){const wrap=el('label','un-field');wrap.append(label(labels[k]));const e=k==='method'?el('select'):el('textarea');if(k==='method'){for(const m of methodList){const o=local(el('option','',tr(m)),m);o.value=m;e.append(o)}if(!methodList.includes(ensure()[k])&&ensure()[k]){const o=el('option','',ensure()[k]);o.value=ensure()[k];e.append(o)}}else{e.rows=k==='source'?3:5;e.maxLength=12000}
e.value=ensure()[k]||(k==='method'?methodList[0]:'');e.dataset.unfield=k;e.addEventListener('input',()=>{ensure()[k]=e.value;persist();if(k==='method')updateMethod();if(k==='findings'||k==='conclusion')updatePrompts()});wrap.append(e);parent.append(wrap);return e}
const hypothesis=card('仮説・予想');area(hypothesis,'hypothesis');stages[0].append(hypothesis);
const backgroundTools=card('事前調査');backgroundTools.append(row(btn('調査ノートを開く',()=>B.setPage('notes')),btn('質問・調査結果を探す',()=>openBoardSearch(d().project.topic)),btn('ナビィに相談',()=>ask('事前調査'))));stages[1].append(backgroundTools);
const plan=card('調査の計画');area(plan,'method');const hint=el('p','hint');const outreach=row(btn('質問・依頼を準備',()=>B.setPage('check')),btn('質問・調査結果を探す',()=>openBoardSearch(d().letter.recipient||d().project.topic)));plan.append(hint);area(plan,'plan');plan.append(outreach,row(btn('ナビィに相談',()=>ask('調査方法'))));stages[2].append(plan);
function updateMethod(){const i=methodList.indexOf(ensure().method);hint.textContent=methodHints[Math.max(0,i)];outreach.hidden=true}
const findings=card('結果の整理');const resultArea=area(findings,'findings');const srcArea=area(findings,'source');findings.append(row(btn('ノートから取り込む',()=>chooseNotes('findings')),btn('参考資料へ追加',()=>chooseNotes('source')),btn('ナビィに相談',()=>ask('調査結果'))));const resultPrompt=el('div','un-share');findings.append(resultPrompt);stages[5].append(findings);
const conclusion=card('考察・結論');area(conclusion,'conclusion');area(conclusion,'future');
conclusion.append(row(btn('ナビィに相談',()=>ask('考察・結論')),btn('最終チェック',()=>ask('最終チェック'),'primary')));stages[6].append(conclusion);
const talk=card('発表準備'),talkInput=area(talk,'presentation');talkInput.placeholder='問い、調査方法、分かったこと、結論の順に話す内容をまとめよう。';stages[7].append(talk);
const presentationCard=card('発表前のチェック');const presentationList=['研究の問いと結論を伝えられる','調査方法と結果を区別して説明できる','データ・画像・引用の出典を明記した','研究の限界と今後の課題を整理した','想定質問と回答を考えた'];function renderPresentation(){presentationCard.replaceChildren(el('h2','title',tr('発表前のチェック')));const r=ensure();if(!Array.isArray(r.presentationChecks))r.presentationChecks=[];presentationList.forEach((s,i)=>{const l=el('label','un-check'),c=el('input');c.type='checkbox';c.checked=!!r.presentationChecks[i];c.addEventListener('change',()=>{r.presentationChecks[i]=c.checked;persist();refreshGuide()});l.append(c,el('span','',s));presentationCard.append(l)});presentationCard.append(row(btn('ナビィに相談',()=>ask('発表準備'))))}renderPresentation();stages[7].append(presentationCard);

const summary=card('探究のまとめ');summary.classList.add('un-summary');const summaryBody=el('div','un-summary'), summaryPrompt=el('div','un-share');summary.append(summaryBody,row(btn('ファイル保存',()=>download('tankyu-summary.txt',summaryText(),'text/plain')),btn('印刷・PDF',()=>printSummary()),btn('最終チェック',()=>ask('最終チェック')),btn('掲示板に共有',()=>shareSummary())) ,summaryPrompt);stages[7].append(summary);
const actions=el('div','un-actions');project.append(actions);
function openStage(i){
 ensure().stage=Math.max(0,Math.min(7,i));persist();
 B.setPage('project',false);window.scrollTo({top:0,behavior:'instant'});
}
function noteText(n){return [n.title,n.found,n.question?'疑問: '+n.question:''].filter(Boolean).join('\n')}
function addNote(n,k){const x=ensure();const v=k==='source'?[n.title,n.url,n.date].filter(Boolean).join(' — '):noteText(n);if(!v)return;const current=x[k];if(!current.includes(v))x[k]=[current,v].filter(Boolean).join('\n\n').slice(0,12000);persist();syncFields();renderSummary();updatePrompts()}
function chooseNotes(k){const dialog=el('dialog','un-dialog');dialog.append(el('h2','title',tr('ノートから取り込む')));const list=el('div','un-note-picker');const selected=[];for(const n of d().notes){const l=el('label','un-check');const input=el('input');input.type='checkbox';input.addEventListener('change',()=>{const i=selected.indexOf(n);if(input.checked&&i<0)selected.push(n);else if(!input.checked&&i>=0)selected.splice(i,1)});l.append(input,el('span','',n.title));list.append(l)}if(!d().notes.length)list.append(el('p','hint',tr('ノートがまだありません。')));dialog.append(list,row(btn('追加',()=>{selected.forEach(n=>addNote(n,k));dialog.close()},'primary'),btn('閉じる',()=>dialog.close())));dialog.addEventListener('close',()=>dialog.remove());document.body.append(dialog);dialog.showModal()}
function syncFields(){document.querySelectorAll('[data-unfield]').forEach(e=>{e.value=ensure()[e.dataset.unfield]||(e.dataset.unfield==='method'?methodList[0]:'')})}
function sections(){const p=d().project,r=ensure();return [['テーマ設定',p.topic],['目的の整理',p.purpose],['仮説・予想',r.hypothesis],['事前調査',p.known],['まだ分からないこと',p.unknown],['調査方法',r.method],['調査計画',r.plan],['調査の記録',r.fieldLog],['調査結果',r.findings],['考察・結論',r.conclusion],['今後の課題',r.future],['参考資料・出典',r.source],['発表準備メモ',r.presentation]]}
function summaryText(){return sections().filter(([,v])=>text(v).trim()).map(([k,v])=>tr(k)+'\n'+v).join('\n\n')}
function renderSummary(){summaryBody.replaceChildren();for(const [k,v] of sections()){if(!text(v).trim())continue;const block=el('section','un-summary-item');block.append(el('h3','',tr(k)),el('p','un-pre',v));summaryBody.append(block)}if(!summaryBody.children.length)summaryBody.append(el('p','hint',tr('まだ入力されていません')))}
function printSummary(){renderSummary();document.body.classList.add('un-print');window.print();document.body.classList.remove('un-print')}
function download(name,contents,mime='application/json'){const u=URL.createObjectURL(new Blob([contents],{type:mime})), a=el('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}
function digest(textValue){let h=2166136261;for(let i=0;i<textValue.length;i++)h=Math.imul(h^textValue.charCodeAt(i),16777619);return (h>>>0).toString(36)}
function sharePrompt(host,k,content,action){host.replaceChildren();if(!text(content).trim())return;const marker=state.activeId+'|'+k+'|'+digest(content);if(state.dismissed[marker])return;host.append(el('strong','',tr('あなたの発見を、誰かのヒントに。')),el('p','hint',tr('共有は任意です。重複した問い合わせの削減にもつながります。')),row(btn('掲示板に共有',()=>action(marker),'primary'),btn('今は共有しない',()=>{state.dismissed[marker]=true;persist(true);host.replaceChildren()})))}
function updatePrompts(){sharePrompt(resultPrompt,'result',ensure().findings,m=>shareDraft('調査結果共有: '+d().project.topic,ensure().findings,'調査共有',m));sharePrompt(summaryPrompt,'summary',ensure().conclusion,m=>shareSummary(m))}
function publicText(v){return text(v).replace(/https?:\/\/\S+|www\.\S+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|\b0[789]0[- ]?\d{4}[- ]?\d{4}\b/gi,'[非公開]')}
function shareDraft(title,body,category,marker=''){try{sessionStorage.setItem(shareKey,JSON.stringify({title:publicText(title).slice(0,90),body:publicText(body).slice(0,1900),category,marker,from:'research',at:Date.now()}));location.href='./board.html#new'}catch{alert(tr('保存できません。バックアップしてください。'))}}
function shareSummary(marker=''){shareDraft(d().project.topic||'探究のまとめ',sections().filter(([k,v])=>!['発表準備メモ','参考資料・出典','調査の記録'].includes(k)&&text(v).trim()).map(([k,v])=>tr(k)+'\n'+v).join('\n\n'),'調査共有',marker)}
function openBoardSearch(q){try{sessionStorage.setItem('tankyuNaviBoardSearch_v2',publicText(q).replace(/\[非公開\]/g,'').slice(0,160))}catch{}location.href='./board.html#search'}
const advice=$('advice'), aiCard=advice.querySelector('.ai-card'), askBtn=$('askAdvice'), select=el('select'), question=el('textarea');question.rows=3;question.maxLength=800;
const modes=['自由に相談','テーマ設定','目的の整理','事前調査','調査方法','質問・依頼','調査結果','考察・結論','最終チェック','発表準備'];
for(const m of modes){const o=el('option','',tr(m));o.value=m;select.append(o)}
const consult=el('div','un-consult');const modeLabel=el('label','un-field');modeLabel.append(label('相談内容'),select);const qLabel=el('label','un-field');qLabel.append(label('自由に相談'),question);consult.append(modeLabel,qLabel);
const preview=el('details','un-preview'), pre=el('pre','un-pre');preview.append(el('summary','','AIに送る内容を確認'),pre);consult.append(preview);askBtn.before(consult);
function aiContext(){const r=ensure();const order=['最終チェック','考察・結論','発表準備','調査結果'].includes(select.value)?['調査結果','考察・結論','参考資料・出典','今後の課題','発表準備メモ','目的の整理']:select.value==='調査方法'?['調査方法','調査計画','仮説・予想']:select.value==='事前調査'?['事前調査','まだ分からないこと']:[];const rank=k=>{const i=order.indexOf(k);return i<0?99:i};const chunks=sections().filter(([k,v])=>k!=='調査の記録'&&text(v).trim()).sort((a,b)=>rank(a[0])-rank(b[0])).map(([k,v])=>k+': '+publicText(v).slice(0,500));const task='相談の目的: '+select.value+'\n質問: '+publicText(question.value)+'\n'+chunks.join('\n');return task.slice(0,2200)}
function updateAI(){contextMode=select.value;adviceText=question.value;pre.textContent=[publicText(d().project.topic),publicText(d().project.purpose),aiContext(),...d().notes.slice(0,6).map(n=>publicText(noteText(n)))].join('\n\n');B.renderAdvice()}
select.addEventListener('change',updateAI);question.addEventListener('input',updateAI);
function ask(mode){select.value=modes.includes(mode)?mode:modes[0];question.value='';updateAI();B.setPage('advice')}
function addTools(){const box=$('notesList');if(!box)return;box.querySelectorAll('[data-note-edit]').forEach(e=>{const article=e.closest('article');if(!article||article.querySelector('.un-note-actions'))return;const n=d().notes.find(n=>String(n.id)===e.dataset.noteEdit);if(!n)return;const tools=row(btn('記録に追加',()=>{addNote(n,'fieldLog');openStage(4)}),btn('調査結果へ追加',()=>{addNote(n,'findings');openStage(5)}),btn('参考資料へ追加',()=>{addNote(n,'source');openStage(5)}),btn('このノートを共有',()=>shareDraft(n.title,n.found||n.question,'調査共有')));tools.classList.add('un-note-actions');article.append(tools)})}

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
const localSearch=el('details','card un-card');localSearch.append(el('summary','','この端末の記録を検索'));const searchInput=el('input');searchInput.placeholder='テーマ・ノート・調査結果を検索';const searchResults=el('div','un-search-results');localSearch.append(searchInput,searchResults);home.append(localSearch);searchInput.addEventListener('input',()=>{searchResults.replaceChildren();const q=searchInput.value.trim().toLocaleLowerCase();if(!q)return;for(const [k,v] of sections())if(text(v).toLocaleLowerCase().includes(q))searchResults.append(row(el('span','',tr(k)+'：'+text(v).slice(0,100)),btn('開く',()=>openStage(['テーマ設定','目的の整理','仮説・予想'].includes(k)?0:['事前調査','まだ分からないこと'].includes(k)?1:['調査方法','調査計画'].includes(k)?2:k==='調査の記録'?4:['調査結果','参考資料・出典'].includes(k)?5:k==='発表準備メモ'?7:6))));for(const n of d().notes)if([n.title,n.found,n.question,metaFor(n.id).tags,metaFor(n.id).opinion].some(v=>text(v).toLocaleLowerCase().includes(q)))searchResults.append(row(el('span','',n.title),btn('ノートを開く',()=>{B.setPage('notes');$('noteSearch').value=n.title;$('noteSearch').dispatchEvent(new Event('input',{bubbles:true}))})));if(!searchResults.children.length)searchResults.append(el('p','hint','該当する記録はありません。'))});

const projectCard=card('プロジェクト'), picker=el('select');picker.setAttribute('aria-label',tr('プロジェクト'));const msg=el('p','hint');projectCard.append(picker,row(btn('探究を切り替える',()=>switchProject(picker.value)),btn('新しい探究',newProject,'primary')),msg);home.prepend(projectCard);
function refreshProjects(){picker.replaceChildren();for(const p of [{id:state.activeId,name:d().project.topic||'現在の探究'},...state.archives]){const o=el('option','',p.name||'名称未設定');o.value=p.id;picker.append(o)}picker.value=state.activeId}
function snapshot(){return {id:state.activeId,name:d().project.topic||'名称未設定',data:clone(d()),draft:read('tankyuNaviNoteDraft',null)}}
function activate(p,archives){if(!p.data||typeof p.data!=='object')return;const oldData=clone(d()),oldState=clone(state);try{state.activeId=p.id;state.archives=archives;if(!write(ownKey,state))throw Error('save');if(!write('tankyuNavi',p.data))throw Error('save');if(p.draft)write('tankyuNaviNoteDraft',p.draft);else localStorage.removeItem('tankyuNaviNoteDraft');location.reload()}catch{write(ownKey,oldState);write('tankyuNavi',oldData);msg.textContent=tr('保存できません。バックアップしてください。')}}
function switchProject(id){if(id===state.activeId)return;const p=state.archives.find(x=>x.id===id);if(!p)return;activate(p,[...state.archives.filter(x=>x.id!==id),snapshot()])}
function newProject(){const name=prompt('新しい探究テーマ（後で変更できます）','');if(name===null)return;const x={project:{topic:name.slice(0,200),purpose:'',known:'',unknown:''},done:Array(5).fill(false),notes:[],checks:Array(10).fill(false),tasks:[],letter:{},advice:{text:'',savedAt:'',signature:''},contactRecords:[],research:{stage:0}};activate({id:Date.now().toString(36),data:x},[...state.archives,snapshot()])}
// Shared resolver. Browsing and writing never close steps.
const routeChoices=[
 ['調査準備','調べる前に、必要な準備を書こう。','必要な準備','調査の記録','いつ、何を調べたかを書こう。'],
 ['質問・依頼','相手にしか答えられない質問に絞ろう。','質問（1行に1つ）','聞き取りの記録','日付、相手の役割、聞いた内容を記録しよう。'],
 ['設問・協力依頼','回答は任意にして、目的と所要時間を伝えよう。','アンケートの設問','アンケートの記録','実施期間、対象、回答数と回答の傾向を残そう。'],
 ['実験の準備','変える条件とそろえる条件を決め、安全を確認しよう。','条件・道具・安全の確認','実験・観察の記録','実施日時、条件、測定値や観察したことを記録しよう。'],
 ['現地調査の準備','訪問先と観察する場所を決め、必要な許可を確認しよう。','訪問先・観察項目・許可','現地調査の記録','日時と場所、現地で見聞きしたことを記録しよう。'],
 ['資料の準備','発信元や公開日を比較できる資料を選ぼう。','調べる資料・検索語','資料の記録','著者・資料名・ページやURLと、分かったことを残そう。'],
 ['調査準備','調査に必要なもの、協力をお願いする人を整理しよう。','必要な準備','調査の記録','実施日、方法、分かったことを記録しよう。']
];
function methodIndex(){const r=ensure();const k=methodList.indexOf(r.method);return k===-1&&r.method?6:Math.max(0,k)}
function route(){return routeChoices[methodIndex()]}
function humanRoute(){return [1,2].includes(methodIndex())}
const methodField=plan.querySelector('select');
const prepCard=card('質問・依頼'),prepLabel=el('label','un-field'),prepTitle=el('span'),prepText=el('textarea');
prepText.maxLength=4000;prepText.rows=4;prepText.id='prepText';
prepLabel.append(prepTitle,prepText);
const prepTools=row(btn('質問をチェック',()=>B.setPage('check')),btn('依頼文を作る',()=>{if(methodIndex()===2){draftPane.open=true;draftPane.scrollIntoView({block:'center'})}else B.setPage('letter')}));
const contextNote=el('p','hint');
const draftPane=el('details','route-draft'),draftText=el('p','un-pre');
const copyExample=btn('例文をコピー',async()=>{
 try{await navigator.clipboard.writeText(draftText.textContent);B.notify('コピーしました')}
 catch{const range=document.createRange();range.selectNodeContents(draftText);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);B.notify('例文を選択しました。コピーしてください。')}
});
draftPane.append(el('summary','','協力依頼の例を見る'),draftText,copyExample);
const choice=el('label','un-check'),confirmed=el('input');confirmed.type='checkbox';confirmed.id='prepConfirmed';
choice.append(confirmed,el('span','','依頼の方法を確認した（口頭・依頼済みを含む）'));
prepCard.append(prepLabel,contextNote,prepTools,draftPane,choice);
stages[3].append(prepCard);
const logCard=card('調査・記録'),logInput=area(logCard,'fieldLog');
logInput.id='fieldLog';
const logDetail=el('p','hint');
logCard.append(logDetail,row(btn('調査ノートを開く',()=>B.setPage('notes')),btn('ノートから取り込む',()=>chooseNotes('fieldLog'))));
stages[4].append(logCard);

const logView=el('details','route-draft'),logPreview=el('p','un-pre');
logView.append(el('summary','','調査の記録を確認'),logPreview);
resultArea.closest('label').before(logView);
const prepReturn=btn('調査準備に戻る',()=>openStage(3),'primary');
$('letterResult').append(row(prepReturn));
const prepShortcut=btn('質問・依頼に戻る',()=>openStage(3));
prepShortcut.id='backToPrep';check.prepend(prepShortcut);
$('makeLetter').addEventListener('click',()=>{
 if(nextStep()===3){$('letterResult').scrollIntoView({block:'start',behavior:'instant'})}
});
function example(){
 const p=d().project,l=d().letter;
 const intro='学校の探究活動で「'+(p.topic||'テーマ')+'」について調べています。';
 draftText.textContent=methodIndex()===2?intro+'\n'+(p.purpose||'調査の目的')+'のために、アンケートへのご協力をお願いします。所要時間は'+(l.duration||'約○分')+'です。回答は任意です。\n回答先　［フォームのURL］\n回答期限　［日付］\nご協力ありがとうございます。':intro+'\n'+(l.requestWhy||'資料だけでは分からなかった点について、直接お話を伺いたいと考えています。')+'\n'+(prepText.value.trim()||'［質問を記入］')+'\nご都合のよい範囲でお答えいただけると幸いです。';
}
function syncRoute(){
 const r=ensure(),k=methodIndex(),cfg=route(),human=humanRoute();
 stageNames[3]=cfg[0];tasks[3]=cfg[0]+'を進める';tips[3]=cfg[1];tips[4]=cfg[4];
 prepCard.firstChild.textContent=tr(cfg[0]);prepTitle.textContent=tr(cfg[2]);
 prepText.value=human?text(d().letter.questions):text(r['prep'+k]);
 confirmed.checked=!!r['confirmed'+k];
 choice.hidden=!human;draftPane.hidden=!human;prepTools.hidden=![1,2,4,6].includes(k);
 prepTools.children[1].textContent=k===2?'協力依頼の例を開く':'依頼文を作る';
 draftPane.firstChild.textContent=k===2?'アンケートの協力依頼文':'協力依頼の例を見る';
 contextNote.textContent=human?'先に公開資料と班の記録を確認しよう。下書きは自動送信されません。':cfg[1];
 logCard.firstChild.textContent=tr(cfg[3]);logInput.placeholder=cfg[4];
 logDetail.textContent='氏名や連絡先など、個人を特定できる情報は書かないようにしよう。';
 logPreview.textContent=r.fieldLog||'調査の記録はまだありません。';logView.hidden=!r.fieldLog;
 prepReturn.textContent=tr(cfg[0])+'に戻る →';
 example();
}
function paintPrep(){
 const r=ensure(),k=methodIndex();
 if(humanRoute()){
  d().letter.questions=prepText.value;$('questions').value=prepText.value;
  if(!$('letterResult').classList.contains('hidden'))B.buildLetter(false)
 }else r['prep'+k]=prepText.value;
 example();persist()
}
prepText.addEventListener('input',paintPrep);
confirmed.addEventListener('change',()=>{ensure()['confirmed'+methodIndex()]=confirmed.checked;persist();refreshGuide()});
let lastMethod=ensure().method;
methodField.addEventListener('input',()=>{
 const r=ensure();if(lastMethod===r.method)return;
 lastMethod=r.method;
 if(d().done[2]||d().done[3]){
  d().done[2]=false;d().done[3]=false;B.notify('調査方法を変更しました。計画と準備をもう一度確認しましょう。')
 }
 r['confirmed'+methodIndex()]=false;persist();B.refresh();
 syncRoute();updateStage();
});
const stepFields=[$('topic'),$('known'),plan.querySelector('textarea'),prepText,logInput,resultArea,conclusion.querySelector('textarea'),talkInput];
const tasks=['探究を始める','事前調査を進める','調査計画を立てる','調査準備を進める','調査を記録する','結果を整理する','考察を書く','発表を準備する'];
const tips=['調べたいことと、明らかにしたいことを書こう。','調べたことや、残った疑問をメモしよう。','調査方法を選んで、対象と日程を決めよう。','調査の準備をしよう。','実際に調べたことを記録しよう。','記録から分かった事実を、出典と一緒に整理しよう。','結果から言えることと、まだ分からないことを分けよう。','最初の問いと、いちばん伝えたい答えを発表メモに書こう。'];
function targetField(i){
 if(i===2&&!methodIndex())return methodField;
 if(i===3&&humanRoute()&&prepText.value.trim()&&!confirmed.checked)return confirmed;
 return stepFields[i]
}
function nextStep(flags=d().done){
 if(!d().project.topic.trim())return 0;
 const i=stageNames.findIndex((_,i)=>flags[i]!==true);
 return i<0?8:i
}
function ready(i){
 const p=d().project,r=ensure(),k=methodIndex();
 return !![p.topic.trim(),p.known.trim()||p.unknown.trim()||d().notes.length,k&&r.plan.trim(),
 humanRoute()?text(d().letter.questions).trim()&&r['confirmed'+k]:text(r['prep'+k]).trim(),
 r.fieldLog.trim(),r.findings.trim(),r.conclusion.trim(),r.presentation.trim()||r.presentationChecks?.every(Boolean)&&r.presentationChecks?.length===5][i]
}
function missingLabel(i){
 if(i===2&&!methodIndex())return '調査方法を選ぶ';
 if(i===3&&targetField(i)===confirmed)return '依頼の方法を確認する';
 return ['テーマを入力する','事前調査を記入する','調査計画を記入する',humanRoute()?'質問を記入する':'準備を記入する','調査を記録する','結果を記入する','考察を記入する','発表メモを書く'][i]
}
function titleFor(i){
 if(i===8)return tr('探究のまとめ');
 if(i===0&&ready(0))return tr(stageNames[0]);
 return $('languageSelect').value==='ja'?tasks[i]:tr(stageNames[i]);
}
function focusAt(node){
 if(!node)return;
 const fold=node.closest('details');if(fold)fold.open=true;
 node.focus({preventScroll:true});
 node.scrollIntoView({block:'center',behavior:'instant'});
}
function showSummary(){
 if(ensure().stage!==7||!project.classList.contains('active'))openStage(7);
 renderSummary();summary.tabIndex=-1;summary.focus({preventScroll:true});
 summary.scrollIntoView({block:'start',behavior:'instant'});
}
function goNext(){const n=nextStep();if(n===8)showSummary();else openStage(n)}
const cue=el('section','flow-cue'),countLine=el('span','flow-count'), instruction=el('span','flow-text');
cue.append(countLine,instruction);stepbar.after(cue);
const homeTask=$('nextAction').closest('.task-paper'),topicCard=home.querySelector('.topic-card');
const projectFold=el('details','flow-projects');
projectFold.append(local(el('summary','',tr('探究を切り替える')+' / '+tr('新しい探究')),'探究を切り替える'),projectCard);
homeTask.after(projectFold);
topicCard.querySelector('[data-goto]').dataset.unStage='0';
const taskButton=$('nextAction');

function homeGuide(){
 const n=nextStep(),end=n===8;
 $('nextIcon').textContent=end?'🎉':['✍️','📚','🧩','✉️','📝','📊','💡','🎉'][n];
 $('nextStepNo').textContent=end?'8 / 8':'STEP '+(n+1)+' / 8';
 $('nextTitle').textContent=end?tr('8ステップ完了！'):tr(stageNames[n]);
 $('nextDesc').textContent=end?tr('おつかれさま！ 探究を振り返ってみよう。'):tip(n);
 taskButton.textContent=(n===8&&$('languageSelect').value==='ja'?'まとめを見る':titleFor(n))+' →';taskButton.onclick=goNext;
 topicCard.hidden=!d().project.topic.trim()&&!d().done.some(Boolean);
 $('progressGuideHome').hidden=true;
 projectFold.firstChild.textContent=tr('探究を切り替える')+' / '+tr('新しい探究');
}
function tip(i){return $('languageSelect').value==='ja'?tips[i]:tr(stageNames[i])}
const mainAction=$('saveTopic');
instruction.id='flowTipText';
stepFields.forEach(field=>field.setAttribute('aria-describedby','flowTipText'));
cue.setAttribute('aria-live','polite');
mainAction.replaceChildren();
const back=btn('戻る',()=>openStage(stage-1));
const undo=btn('✓ 完了',()=>{if(d().done[stage]===true){d().done[stage]=false;persist();B.refresh();updateStage()}});
actions.append(back,undo,mainAction);roadmap.before(actions);
const askTopic=btn('ナビィに相談',()=>ask('テーマ設定'));hypothesis.append(askTopic);
plan.append(row(btn('調査ノートを開く',()=>B.setPage('notes'))));
const finishReview=summary.querySelector('[data-un-tr="最終チェック"]');
finishReview.dataset.unTr='ナビィに相談';finishReview.textContent=tr('ナビィに相談');
conclusion.querySelector('.primary').className='btn pale';
function drawAction(){
 const i=document.body.classList.contains('onb-touring')?Number(document.body.dataset.tourStage||0):ensure().stage,n=nextStep(),matched=i===n,can=ready(i),ja=$('languageSelect').value==='ja';
 countLine.textContent='STEP '+(i+1)+' / 8';
 back.hidden=i===0;undo.hidden=!d().done[i];undo.textContent=ja?'完了を取り消す':'↶ '+tr('完了');
 instruction.textContent=(matched||document.body.classList.contains('onb-touring'))?tip(i):n===8?tr('8ステップ完了！'):(ja?'次に進めるのは「'+stageNames[n]+'」です。':'→ '+tr(stageNames[n]));
 mainAction.disabled=false;
 if(!matched)mainAction.textContent=(n===8?titleFor(8):'STEP '+(n+1)+'　'+tr(stageNames[n]))+' →';
 else if(!can)mainAction.textContent=(ja?missingLabel(i):tr(stageNames[i]))+' ↑';
 else {
  const after=d().done.slice();after[i]=true;const next=nextStep(after);
  mainAction.textContent=(ja?'完了して':'✓ ')+(next===8?tr('探究のまとめ'):tr(stageNames[next]))+(ja?'へ':'')+' →';
 }
}
function guideAction(){
 if($('backupWarning').open)return;
 const i=ensure().stage;
 if(nextStep()!==i){goNext();return}
 if(!ready(i)){focusAt(targetField(i));return}
 d().done[i]=true;
 const saved=persist();
 B.refresh();goNext();
 if(!saved){warnBackup(true);return}
 warnBackup(false);
}
function changeStep(index){
 if(!Number.isInteger(index)||index<0||index>=8)return;
 if(d().done[index]===true){d().done[index]=false}
 else if(index!==nextStep()){goNext();return}
 else if(!ready(index)){openStage(index);focusAt(targetField(index));return}
 else {openStage(index);guideAction();return}
 persist();B.refresh();updateStage();
}
function updateStage(){
 stage=document.body.classList.contains('onb-touring')?Number(document.body.dataset.tourStage||0):ensure().stage;
 syncRoute();stepbar.replaceChildren();
 stageNames.forEach((s,i)=>{
  const b=btn((d().done[i]===true?'✓ ':i+1+' ')+tr(s),()=>openStage(i),i===stage?'primary':'pale');
  b.setAttribute('aria-current',i===stage?'step':'false');stepbar.append(b);stages[i].hidden=i!==stage
 });
 if(stage===7)presentationCard.after(actions);else roadmap.before(actions);
 updateMethod();if(stage===7){renderSummary();renderPresentation()}updatePrompts();drawAction();homeGuide();
}
function refreshGuide(){
 homeGuide();drawAction();
 document.querySelectorAll('.flow-resume').forEach(button=>{button.textContent=titleFor(nextStep())+' →'});
 document.querySelectorAll('#stepsList [data-done]').forEach(b=>{
  const i=Number(b.dataset.done);
  b.disabled=!d().done[i]&&i!==nextStep();
 });
}
project.addEventListener('input',()=>{refreshGuide();if(stage===7)renderSummary()});
for(const id of ['check','advice']){
 const panel=$(id),resumeLink=el('button','btn pale flow-resume');
 resumeLink.type='button';resumeLink.addEventListener('click',goNext);panel.append(resumeLink);
}
const noteLink=el('div','flow-note'), noteBack=btn('続きから再開',goNext,'primary');
$('draftStatus').after(noteLink);
const noteSaved=el('span','');noteSaved.setAttribute('role','status');
noteLink.append(noteSaved,noteBack);
function noteGuide(saved=false,edited=false){
 const n=nextStep();
 noteLink.hidden=!saved;noteSaved.textContent=tr(edited?'ノートを更新しました':'ノートを追加しました');
 noteBack.textContent=titleFor(n)+' →';

}
$('notes').addEventListener('input',()=>noteGuide());
function savedNote(ok,edited){
 refreshGuide();noteGuide(true,edited);if(!ok)noteSaved.textContent=tr('保存できません。バックアップしてください。');
 warnBackup(!ok)
}
const feedback=el('div','flow-feedback'),downloadInfo=el('span',''),backToWork=btn('続きから再開',resume,'primary');
downloadInfo.setAttribute('role','status');feedback.append(downloadInfo,backToWork);
let from=null;
function beforePage(id,current){
 if(document.body.classList.contains('onb-touring'))return;
 if(id==='data'&&current!=='data'){
  from={id:current,y:window.scrollY,project:state.activeId,stage:ensure().stage};
  showReturn(false);
 }
}
function showReturn(saved){
 const dest=from?.id;
 const label=dest==='project'?tr(stageNames[from.stage]):dest==='notes'?tr('調査ノート'):dest==='advice'?tr('アドバイス'):dest==='check'?tr('質問・依頼'):'';
 downloadInfo.textContent=saved?tr('ファイルの保存を開始しました。'):'';
 backToWork.textContent=label?($('languageSelect').value==='ja'?label+'に戻る':'← '+label):titleFor(nextStep())+' →';
 backToWork.className='btn '+(saved?'primary':'pale');

}
function resume(){
 if(!from||from.project!==state.activeId||!['project','notes','advice','check','navii'].includes(from.id)){goNext();return}
 const {id,y,stage:i}=from;if(id==='project')ensure().stage=i;
 B.setPage(id,false);window.scrollTo({top:y,behavior:'instant'});
}
const backup=card('バックアップと復元'),file=el('input'),dataPanel=$('data');
file.type='file';file.accept='.json,application/json';file.hidden=true;
const fullSave=btn('すべて保存',()=>exportBackup(false),'primary'),singleSave=btn('現在の探究だけ保存',()=>exportBackup(true)),restore=btn('バックアップから復元',()=>file.click());
fullSave.id='flowFull';restore.id='flowRestore';
backup.append(local(el('p','hint',tr('このブラウザに自動保存されます。端末を替える前に、ファイルにも保存しましょう。')),'このブラウザに自動保存されます。端末を替える前に、ファイルにも保存しましょう。'),row(fullSave,singleSave,restore),file,feedback);
const legacy=el('details','flow-legacy');legacy.append(local(el('summary','',tr('旧形式の保存・復元')),'旧形式の保存・復元'),dataPanel.querySelector('.data-hub'));
dataPanel.prepend(backup,legacy);showReturn(false);
const day=86400000,reminderKey='tankyuNaviReminder52';
let reminded=false;
function signature(){
 const {stage,...r}=ensure();
 return digest(JSON.stringify([state.activeId,d().project,d().notes,d().done,r,d().letter,d().tasks,d().checks,d().contactRecords,state.archives,read('tankyuNaviNoteDraft',null)]));
}
function warnBackup(failed){
 const dialog=$('backupWarning');
 if(dialog.open||document.querySelector('dialog[open]'))return;
 const record=read(reminderKey,{})||{};
 if(!failed&&(reminded||record.content===signature()||Date.now()-Number(record.at||0)<7*day))return;
 if(failed&&dialog.dataset.warned==='yes')return;
 if(failed)dialog.dataset.warned='yes';
 reminded=true;
 write(reminderKey,{at:Date.now(),content:record.content||''});
 dialog.dataset.failed=String(failed);
 paintWarning();dialog.showModal();
}
function paintWarning(){
 const failed=$('backupWarning').dataset.failed==='true';
 $('bwTitle').textContent=tr(failed?'自動保存できませんでした':'記録をファイルにも保存しよう');
 $('bwCopy').textContent=tr(failed?'画面を閉じる前に、記録をファイルに保存してください。':'記録はこのブラウザに保存されます。端末の変更やサイトデータの削除に備え、ファイルを残しておくと復元できます。');
 $('bwExport').textContent=tr('すべて保存');$('bwLater').textContent=tr('あとで');
 $('bwLocale').value=$('languageSelect').value;
}
function exportBackup(single=false){
 const packageData={format:single?'tankyu-navi-project-v1':'tankyu-navi-renewal-v1',active:clone(d()),state:single?{activeId:state.activeId,archives:[],dismissed:{}}:state,draft:read('tankyuNaviNoteDraft',null)};
 try{
  download(single?'tankyu-navi-project.json':'tankyu-navi-full-backup.json',JSON.stringify(packageData,null,2));
 }catch{B.notify(tr('保存できません。バックアップしてください。'));return}
 write(reminderKey,{at:Date.now(),content:single?null:signature()});
 if(!single)B.exported();
 if($('backupWarning').open)$('backupWarning').close();
 if(dataPanel.classList.contains('active')){showReturn(true);}
 else B.notify(tr('ファイルの保存を開始しました。'));
}
function legacySaved(){write(reminderKey,{at:Date.now(),content:null});showReturn(true);feedback.scrollIntoView({block:'center'})}

const warning=$('backupWarning');
const exportButton=$('bwExport'), laterButton=$('bwLater');
const warningTitle=$('bwTitle'), warningCopy=$('bwCopy');
exportButton.className='btn primary';laterButton.className='btn pale';
warningTitle.className='';warningCopy.className='';
warning.append(warningTitle,warningCopy,row(exportButton,laterButton));
paintWarning();
// All backup entry points accept the same formats and validate before saving.
const backupObject=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
function backupError(ja,en,ko,zh,tw){return new Error(word(ja,en,ko,zh,tw))}
function invalidBackup(){return backupError('探究ナビのバックアップ形式を確認できません。','This is not a supported Tankyu Navi backup.','지원하는 탐구 나비 백업 형식이 아닙니다.','无法识别探究导航备份格式。','無法辨識探究導航備份格式。')}
function normalizeBackupProject(source){
 if(!backupObject(source)||!backupObject(source.project)||!Array.isArray(source.notes)||!Array.isArray(source.done)||![5,8].includes(source.done.length)||source.done.some(v=>typeof v!=='boolean'))throw invalidBackup();
 const x=clone(source);
 for(const k of ['topic','purpose','known','unknown']){
  if(x.project[k]==null)x.project[k]='';
  if(typeof x.project[k]!=='string')throw invalidBackup();
 }
 const note=n=>{
  if(!backupObject(n)||typeof n.title!=='string')throw invalidBackup();
  if(n.url==null)n.url='';
  if(typeof n.url!=='string'||(n.url&&!/^https?:\/\/[^\s]+$/i.test(n.url)))throw invalidBackup();
  n.found=text(n.found)||text(n.findings);n.question=text(n.question)||text(n.questions);
  return n;
 };
 x.notes=x.notes.map(note);
 for(const k of ['tasks','checks','contactRecords']){
  if(x[k]==null)x[k]=[];
  if(!Array.isArray(x[k]))throw invalidBackup();
 }
 if(x.tasks.some(t=>!backupObject(t)||typeof t.text!=='string'))throw invalidBackup();
 for(const k of ['letter','advice']){
  if(x[k]==null)x[k]={};
  if(!backupObject(x[k]))throw invalidBackup();
 }
 if(x.research==null)x.research={stage:0};
 if(!backupObject(x.research))throw invalidBackup();
 if(x.research.trash!=null){
  if(!Array.isArray(x.research.trash))throw invalidBackup();
  x.research.trash=x.research.trash.map(note);
 }
 if(x.research.noteMeta!=null&&!backupObject(x.research.noteMeta))throw invalidBackup();
 return x;
}
function normalizeBackup(raw){
 if(!backupObject(raw))throw invalidBackup();
 let b=raw;
 if(b.format==='tankyu-wizard-v3'){
  if(!backupObject(b.wizard)||!backupObject(b.legacy))throw invalidBackup();
  const x=clone(b.legacy),w=b.wizard;
  if(!backupObject(x.project))throw invalidBackup();
  x.research={stage:w.done?4:[0,0,1,2,2,3,4][Number(w.step)||0]??0,legacyWizard:clone(w)};
  for(const k of fields)x.research[k]=text(w[k]);
  for(const k of ['topic','purpose','known'])if(typeof w[k]==='string')x.project[k]=w[k];
  const map={recipient:'org',department:'dept',sender:'sender',contactPoint:'contact',requestMode:'mode',replyDeadline:'deadline',burden:'duration',questions:'questions',rawQuestions:'questions',mutualBenefit:'benefit',impactPlan:'impact'};
  x.letter=backupObject(x.letter)?x.letter:{};
  for(const [k,v] of Object.entries(map))if(!x.letter[k]&&text(w[v]))x.letter[k]=w[v];
  if(w.done===true)x.done=Array(5).fill(true);
  b={format:'tankyu-navi-project-v1',active:x,state:{activeId:'legacy',archives:[],dismissed:{}},draft:null};
 }else if(!b.format&&backupObject(b.project)&&Array.isArray(b.done)&&Array.isArray(b.notes)){
  // v5.1 and older used a bare project object, without a format wrapper.
  b={format:'tankyu-navi-project-v1',active:b,state:{activeId:'legacy',archives:[],dismissed:{}},draft:null};
 }
 if(!['tankyu-navi-renewal-v1','tankyu-navi-project-v1'].includes(b.format))throw invalidBackup();
 const single=b.format==='tankyu-navi-project-v1';
 if(!backupObject(b.state)||!Array.isArray(b.state.archives))throw invalidBackup();
 const active=normalizeBackupProject(b.active), nextState=clone(b.state);
 const ids=new Set([nextState.activeId]);
 if(typeof nextState.activeId!=='string'||!nextState.activeId.trim())throw invalidBackup();
 if(single&&nextState.archives.length)throw invalidBackup();
 if(!backupObject(nextState.dismissed))nextState.dismissed={};
 if(b.draft!=null&&!backupObject(b.draft))throw invalidBackup();
 nextState.archives=nextState.archives.map(p=>{
  if(!backupObject(p)||typeof p.id!=='string'||!p.id.trim()||ids.has(p.id)||(p.draft!=null&&!backupObject(p.draft)))throw invalidBackup();
  ids.add(p.id);
  return {...p,data:normalizeBackupProject(p.data)};
 });
 return {single,active,state:nextState,draft:b.draft??null};
}
function commitRestoredBackup(nextState,active,draft){
 const keys=[ownKey,'tankyuNavi','tankyuNaviNoteDraft'];
 const values=[JSON.stringify(nextState),JSON.stringify(active),draft==null?null:JSON.stringify(draft)];
 const previous=keys.map(k=>localStorage.getItem(k));
 const changed=[];
 try{
  for(let i=0;i<keys.length;i++){
   if(previous[i]===values[i])continue;
   if(values[i]===null)localStorage.removeItem(keys[i]);else localStorage.setItem(keys[i],values[i]);
   changed.push(i);
  }
 }catch{
  for(const i of changed.reverse())try{
   if(previous[i]===null)localStorage.removeItem(keys[i]);else localStorage.setItem(keys[i],previous[i]);
  }catch(e){console.warn('Backup restore rollback failed',e)}
  throw backupError('端末に保存できません。ブラウザの空き容量や保存設定を確認してください。バックアップファイルは残しておいてください。','Unable to save to this browser. Check available storage and settings. Keep the backup file.','브라우저에 저장할 수 없습니다. 저장 공간과 설정을 확인하세요.','无法保存到浏览器。请检查存储空间和设置。请保留备份文件。','無法儲存到瀏覽器。請檢查儲存空間和設定。請保留備份檔案。');
 }
 try{sessionStorage.setItem('flowRestored','yes')}catch{}
 location.reload();
}
async function restoreBackup(f){
 if(!f)return;
 try{
  if(f.size>10000000)throw backupError('ファイルが10MBを超えています。','The file is larger than 10 MB.','파일이 10MB를 초과합니다.','文件超过10MB。','檔案超過10MB。');
  let raw;
  try{raw=JSON.parse((await f.text()).replace(/^\uFEFF/,''))}
  catch{throw backupError('JSONファイルを読み取れません。探究ナビから保存したファイルか確認してください。','Could not read JSON. Choose a backup saved by Tankyu Navi.','JSON 파일을 읽을 수 없습니다. 탐구 나비에서 저장한 파일을 선택하세요.','无法读取JSON。请选择探究导航保存的备份。','無法讀取JSON。請選擇探究導航儲存的備份。')}
  const b=normalizeBackup(raw);
  if(b.single){
   if(!confirm(word('この記録を別の探究として復元します。現在の記録も残ります。復元して開きますか？','Restore and open this as a separate project? Your current work will be kept.','새 프로젝트로 복원할까요? 현재 기록도 보존됩니다.','作为新项目恢复并打开？当前记录将保留。','作為新專案還原並開啟？目前紀錄將保留。')))return;
   let id='import-'+Date.now();
   while(id===state.activeId||state.archives.some(p=>p.id===id))id+='-';
   const nextState={...state,activeId:id,archives:[...state.archives,snapshot()]};
   commitRestoredBackup(nextState,b.active,b.draft);
  }else{
   if(!confirm(word('全プロジェクトをファイルの内容に置き換えます。復元しますか？','Replace all projects with this backup?','모든 프로젝트를 백업 내용으로 바꿀까요?','用备份替换全部项目？','以備份取代全部專案？')))return;
   commitRestoredBackup(b.state,b.active,b.draft);
  }
 }catch(e){alert(e?.message||word('バックアップを読み込めませんでした。','Could not restore the backup.','백업을 복원할 수 없습니다.','无法恢复备份。','無法還原備份。'))}
}
file.addEventListener('change',async()=>{try{await restoreBackup(file.files?.[0])}finally{file.value=''}});

// A single user-initiated helper. Looking at advice is read-only.
const helper=$('navHelp'), box=$('navAnswer'), showWhere=$('navWhere'), closeHelp=$('navClose');
const liveLabel=$('navContext'), liveTitle=$('navTask'),liveCopy=$('navText');
const langs=['ja','en','ko','zh-CN','zh-TW'];
const word=(...v)=>v[langs.indexOf($('languageSelect').value)]||v[0];
// Data reset applies only to this browser's Tankyu Navi data.
const resetTranslations={
 'データのリセット':['Reset data','데이터 초기화','重置数据','重設資料'],
 '現在の探究を削除':['Delete current project','현재 탐구 삭제','删除当前探究','刪除目前探究'],
 '現在の探究の記録と書きかけのノートを削除します。他の探究や設定は残ります。':['Delete the current project and its draft notes. Other projects and settings remain.','현재 탐구와 작성 중인 노트를 삭제합니다. 다른 탐구와 설정은 유지됩니다.','删除当前探究及草稿，保留其他探究与设置。','刪除目前探究及草稿，保留其他探究與設定。'],
 'すべてリセット':['Reset everything','모두 초기화','重置全部','重設全部'],
 '全プロジェクト、書きかけのノート、表示設定、案内履歴、掲示板の端末内設定を初期化します。':['Reset all projects, drafts, display settings, guide history and local community settings.','모든 탐구, 초안, 표시 설정, 안내 기록 및 기기 내 게시판 설정을 초기화합니다.','重置全部项目、草稿、显示设置、指南记录及本地论坛设置。','重設全部專案、草稿、顯示設定、指南紀錄及本機論壇設定。'],
 '公開済みの掲示板投稿や他のサイトのデータ、文字PVの安全設定は削除しません。':['Published community posts, other sites and text-PV safety preferences stay intact.','게시판 게시물, 다른 사이트 데이터 및 문자 PV 안전 설정은 삭제하지 않습니다.','不会删除已发布的帖子、其他网站的数据及文字PV安全设置。','不會刪除已發布的貼文、其他網站的資料及文字PV安全設定。']
};
Object.assign(translations,resetTranslations);
const resetCard=card('データのリセット');resetCard.id='flowResetCard';
function addResetOption(title,description,mode){
 const part=el('section','reset-option');
 part.append(local(el('h3','',tr(title)),title),local(el('p','hint',tr(description)),description));
 const button=btn(title,()=>openReset(mode,button),'danger');
 button.id=mode==='current'?'flowResetCurrent':'flowResetAll';
 part.append(button);resetCard.append(part);
}
addResetOption('現在の探究を削除','現在の探究の記録と書きかけのノートを削除します。他の探究や設定は残ります。','current');
addResetOption('すべてリセット','全プロジェクト、書きかけのノート、表示設定、案内履歴、掲示板の端末内設定を初期化します。','all');
resetCard.append(local(el('p','hint',tr('公開済みの掲示板投稿や他のサイトのデータ、文字PVの安全設定は削除しません。')),'公開済みの掲示板投稿や他のサイトのデータ、文字PVの安全設定は削除しません。'));
dataPanel.append(resetCard);
const resetDialog=el('dialog','un-dialog reset-dialog');
resetDialog.id='flowResetDialog';resetDialog.setAttribute('aria-labelledby','flowResetTitle');resetDialog.setAttribute('aria-describedby','flowResetDescription');
const resetCount=el('p','reset-count'),resetTitle=el('h2','title'),resetDescription=el('p','reset-description'),resetWarning=el('p','hint reset-warning');
resetTitle.id='flowResetTitle';resetDescription.id='flowResetDescription';
const resetCancel=btn('キャンセル',()=>resetDialog.close(),'pale'),resetContinue=btn('次へ',advanceReset,'danger');
resetCancel.id='flowResetCancel';resetContinue.id='flowResetContinue';
resetCancel.removeAttribute('data-un-tr');resetContinue.removeAttribute('data-un-tr');
resetDialog.append(resetCount,resetTitle,resetDescription,resetWarning,row(resetCancel,resetContinue));document.body.append(resetDialog);
let resetMode=null,resetStep=0,resetTrigger=null,resetTarget=null,resetBusy=false;
function openReset(mode,trigger){
 if(resetDialog.open||resetBusy)return;
 resetMode=mode;resetStep=1;resetTrigger=trigger;resetTarget=state.activeId;
 paintReset();resetDialog.showModal();resetCancel.focus();
}
function paintReset(){
 const all=resetMode==='all',last=resetStep===2;
 resetCount.textContent=word('確認 '+resetStep+' / 2','Confirmation '+resetStep+' / 2','확인 '+resetStep+' / 2','确认 '+resetStep+' / 2','確認 '+resetStep+' / 2');
 resetTitle.textContent=last?word('最終確認','Final confirmation','최종 확인','最后确认','最後確認'):tr(all?'すべてリセット':'現在の探究を削除');
 resetDescription.textContent=all?word('この端末の全プロジェクト（'+(state.archives.length+1)+'件）と設定を初期化します。','Reset all '+(state.archives.length+1)+' projects and local settings.','이 기기의 모든 탐구 및 설정을 초기화합니다.','重置此设备上的全部项目与设置。','重設此裝置上的全部專案與設定。'):word('「'+(d().project.topic||'名称未設定')+'」を削除します。他の探究は残ります。','Delete “'+(d().project.topic||'Untitled')+'”. Other projects remain.','현재 탐구만 삭제합니다.','仅删除当前探究。','僅刪除目前探究。');
 resetWarning.textContent=last?word('この操作は取り消せません。保存したバックアップがある場合のみ復元できます。','This cannot be undone without a backup.','백업 없이는 되돌릴 수 없습니다.','没有备份则无法撤销。','沒有備份則無法復原。'):word('必要な記録は先にバックアップしてください。ほかに開いている探究ナビのタブも閉じてください。','Back up anything you need and close other Tankyu Navi tabs first.','필요한 내용을 백업하고 다른 탐구 나비 탭을 닫으세요.','请先备份并关闭其他探究导航标签页。','請先備份並關閉其他探究導航分頁。');
 resetCancel.textContent=word('キャンセル','Cancel','취소','取消','取消');
 resetContinue.textContent=last?word(all?'すべて初期化する':'削除する',all?'Reset all data':'Delete project','삭제','确认删除','確認刪除'):word('次へ','Continue','다음','下一步','下一步');
}
resetDialog.addEventListener('close',()=>{resetMode=null;resetStep=0;resetTarget=null;resetBusy=false;resetContinue.disabled=false;resetTrigger?.focus({preventScroll:true});resetTrigger=null});
function resetStorage(changes){
 // Capture original values before the first mutation; reverse completed writes on error.
 const previous=changes.map(([storage,k])=>storage.getItem(k)),applied=[];
 try{
  changes.forEach(([storage,k,v],i)=>{
   if(v===previous[i])return;
   if(v===null)storage.removeItem(k);else storage.setItem(k,v);
   applied.push(i);
  });
 }catch(e){
  for(const i of applied.reverse())try{
   const [storage,k]=changes[i],v=previous[i];if(v===null)storage.removeItem(k);else storage.setItem(k,v);
  }catch(err){console.warn('Reset rollback failed',err)}
  throw e;
 }
}
const blankProject=()=>({project:{topic:'',purpose:'',known:'',unknown:''},done:Array(8).fill(false),notes:[],checks:Array(10).fill(false),tasks:[],letter:{},advice:{text:'',savedAt:'',signature:''},contactRecords:[],research:{stage:0}});
const resetKey=k=>/^(tankyuNavi|tankyu_navi_|tankyu-navi-|tankyuForumHandle_|tankyuBoardBookmarks_)/.test(k)||['flowRestored','flowResetDone'].includes(k);
function clearSiteRecords(){
 const changes=[];
 for(const storage of [localStorage,sessionStorage]){
  if(typeof storage.length!=='number'||typeof storage.key!=='function')throw Error('Storage unavailable');
  for(let i=0;i<storage.length;i++){const k=storage.key(i);if(k&&resetKey(k))changes.push([storage,k,null])}
 }
 resetStorage(changes);
}
function deleteCurrentProject(){
 const archives=state.archives.slice(),next=archives.pop();
 let id=next?.id??'reset-'+Date.now();while(!next&&(id===state.activeId||archives.some(p=>p.id===id)))id+='-';
 const active=next?.data??blankProject(),draft=next?.draft??null;
 const dismissed=Object.fromEntries(Object.entries(state.dismissed).filter(([k])=>!k.startsWith(state.activeId+'|')));
 const nextState={...state,activeId:id,archives,dismissed};
 const changes=[[localStorage,ownKey,JSON.stringify(nextState)],[localStorage,'tankyuNavi',JSON.stringify(active)],[localStorage,'tankyuNaviNoteDraft',draft==null?null:JSON.stringify(draft)]];
 // Remove the deleted original project's legacy source so it cannot be resurrected on reload.
 if(state.activeId==='initial')changes.push([localStorage,key,null]);
 for(const k of [shareKey,'tankyuNaviShareDone_v2','tankyuNaviBoardSearch_v2','tankyuNaviBoardNote_v2','flowRestored'])changes.push([sessionStorage,k,null]);
 resetStorage(changes);
}
function advanceReset(event){
 if(event?.detail>1)return;
 if(resetBusy||!resetDialog.open||!resetMode)return;
 if(resetStep===1){resetStep=2;paintReset();resetCancel.focus();return}
 if(resetStep!==2||resetTarget!==state.activeId){resetDialog.close();return}
 resetBusy=true;resetContinue.disabled=true;
 try{
  if(resetMode==='all')clearSiteRecords();else deleteCurrentProject();
 }catch(e){
  resetBusy=false;resetContinue.disabled=false;
  resetWarning.textContent=word('初期化できませんでした。保存設定を確認し、先にバックアップしてください。','Reset failed. Check storage settings and keep a backup.','초기화 실패. 저장 설정과 백업을 확인하세요.','重置失败，请检查存储设置并备份。','重設失敗，請檢查儲存設定並備份。');
  return;
 }
 try{sessionStorage.setItem('flowResetDone',resetMode)}catch{}
 if(resetMode==='all'&&(location.search||location.hash))location.replace(location.pathname);else location.reload();
}
$('languageSelect').addEventListener('change',()=>{if(resetDialog.open)paintReset()});
try{const completedReset=sessionStorage.getItem('flowResetDone');if(completedReset){sessionStorage.removeItem('flowResetDone');B.notify(word(completedReset==='all'?'サイトデータを初期化しました。':'現在の探究を削除しました。','Data reset completed.','초기화 완료.','重置完成。','重設完成。'))}}catch{}

const currentPage=()=>document.querySelector('.panel.active')?.id;
const mask=el('div','flow-spot');mask.hidden=true;mask.setAttribute('aria-hidden','true');document.body.append(mask);
let timer=0,raf=0,highlighted=null;
function stopLight(){
 clearTimeout(timer);if(raf)cancelAnimationFrame(raf);
 raf=0;highlighted=null;mask.hidden=true;
}
function locate(node){
 stopLight();if(!node)return;
 for(let e=node;e;e=e.parentElement)if(e.tagName==='DETAILS')e.open=true;
 const frame=node===confirmed?choice:node;
 if(node.matches('button,input,textarea,select,summary'))node.focus({preventScroll:true});
 else{node.tabIndex=-1;node.focus({preventScroll:true})}
 frame.scrollIntoView({block:'center',behavior:'instant'});
 highlighted=frame;
 function align(){
  if(highlighted!==frame)return;
  const b=frame.getBoundingClientRect();
  if(!b.width||!b.height||b.bottom<1||b.top>=innerHeight){stopLight();return}
  const left=Math.max(3,b.left-6),top=Math.max(3,b.top-6);
  Object.assign(mask.style,{left:left+'px',top:top+'px',width:Math.min(innerWidth-3,b.right+6)-left+'px',height:Math.min(innerHeight-3,b.bottom+6)-top+'px'});
  mask.hidden=false;raf=requestAnimationFrame(align)
 }
 raf=requestAnimationFrame(align);
 timer=setTimeout(stopLight,matchMedia('(prefers-reduced-motion: reduce)').matches?1700:2350);
}
function hideGuide(refocus=false){
 box.hidden=true;helper.setAttribute('aria-expanded','false');
 if(refocus)helper.focus({preventScroll:true});
}
function resetHelp(){hideGuide();stopLight()}
function nextHelp(){
 const page=currentPage(),n=nextStep(),r=ensure(),p=d().project,ja=$('languageSelect').value==='ja';
 const atEnd=n===8,step=atEnd?tr('探究のまとめ'):'STEP '+(n+1)+' / 8　'+tr(stageNames[n]);
 const hint=(title,desc,target,label=step)=>({title,desc,target,label});
 const routeBack=()=>hint(titleFor(n),atEnd?'8ステップが完了しました。まとめを読み返して、発表や提出に使うファイルを保存できます。':tip(n),page==='home'?taskButton:goNext);
 if(page==='data'){
  if(downloadInfo.textContent)return hint(backToWork.textContent,'ダウンロード先に保存ファイルがあるか確かめたら、作業に戻れます。',backToWork,tr('データ管理'));
  if(!p.topic.trim()&&!d().notes.length&&!d().done.some(Boolean)&&!state.archives.length)return hint('前の記録を読み込む','保存したJSONがあれば「バックアップから復元」を使います。初めてならホームから始められます。',restore,tr('データ管理'));
  return hint('記録をファイルに保存する','「すべて保存」で、全プロジェクトをまとめてバックアップできます。保存後に元の作業に戻れます。',fullSave,tr('データ管理'))
 }
 if(page==='notes'){
  const note=(title,desc,target)=>hint(title,desc,target,tr('調査ノート'));
  if(!noteLink.hidden)return note(noteBack.textContent,'ノートの保存操作が終わりました。探究の続きはこのボタンから開けます。',noteBack);
  if(!$('noteTitle').value.trim())return note('メモにタイトルを付ける','調べた資料の名前や、調べた内容を短く書きましょう。',$('noteTitle'));
  if(!$('noteFound').value.trim()&&!$('noteQuestion').value.trim())return note('分かったことをメモする','調べて分かったことを一文で書きましょう。疑問だけを残すこともできます。',$('noteFound'));
  if($('noteUrl').value.trim()&&!/^https?:\/\/[^\s]+$/i.test($('noteUrl').value.trim()))return note('出典のURLを確認する','http:// または https:// から始まるURLに直すか、空欄にしてください。',$('noteUrl'));
  return note('ノートを保存する','ボタンを押すとメモが一覧に残ります。結果の整理でも取り込めます。',$('saveNote'))
 }
 if(page==='check'){
  const request=(title,desc,target)=>hint(title,desc,target,tr('質問・依頼'));
  if(!$('letterResult').classList.contains('hidden'))return request('依頼文の下書きを確認する','宛先や質問を見直してからコピーできます。自動で相手に送信されることはありません。',$('copyLetter'));
  if(!$('letterFold').open){
   const ix=d().checks.findIndex(x=>!x);
   const item=ix<0?null:document.querySelector('[data-check="'+ix+'"]');
   if(item)return request('質問する前に確認する','できている項目だけチェックしましょう。必要な準備が済んだら「依頼文をつくる」に進めます。',item.closest('label')||item);
   return request('依頼文の準備に進む','チェックが終わったら依頼文を作れます。口頭で依頼する場合は調査準備に戻りましょう。',$('letterFold').querySelector('summary'))
  }
  for(const [id,title,desc] of [
   ['recipient','宛先を決める','お願いする団体名や窓口を入力しましょう。'],
   ['sender','依頼する側の名前を書く','学校・チームの名前を入力しましょう。'],
   ['requestWhy','お願いの理由を書く','事前に調べたことと、直接伺いたい理由を短く書きましょう。'],
   ['questions','質問を整理する','資料だけでは分からない質問を一行ずつ書きましょう。']
  ])if(!$(id).value.trim())return request(title,desc,$(id));
  return request('依頼文の下書きを作る','必要な項目を見直してから「文章をつくる」を押します。下書きは自動送信されません。',$('makeLetter'))
 }
 if(page==='advice')return hint('ヒントを読んで探究に戻る','ナビィが選んだヒントを確認し、関連する項目を開けます。',hintBox,tr('ナビィに相談'));
 if(page!=='project')return routeBack();
 if(atEnd){
  if(stage!==7)return routeBack();
  return hint('まとめを確認して保存する','内容を見直して、文章なら「ファイル保存」、提出用なら「印刷・PDF」を選びましょう。',summaryBody.nextElementSibling||summary.querySelector('button'))
 }
 if(n!==stage)return hint('「'+tr(stageNames[n])+'」に戻る','今は「'+tr(stageNames[stage])+'」を開いています。続きは最初の未完了ステップです。',goNext);
 if(!ready(n)){
  const target=targetField(n);
  if(target===methodField)return hint('調査方法を選ぶ','インタビュー、実験、文献調査など、選んだ方法に合わせて次の準備が変わります。',target);
  if(target===confirmed)return hint('依頼の方法を確認する',methodIndex()===2?'設問と協力依頼の例を見直し、どう配布するか決まったらチェックします。':'必要なら「質問をチェック」「依頼文を作る」を使い、依頼の方法を確認したらチェックします。',target);
  return hint(missingLabel(n),n===2?'いつ、誰を対象に、何を調べるかを書きましょう。':tip(n),target)
 }
 if(n===0&&!p.purpose.trim())return hint('何を明らかにしたいか書く','目的を一文にすると調査方法を決めやすくなります。まだ決まらなければ空欄のまま進めます。',$('purpose'));
 if(n===5&&!r.source.trim())return hint('出典を残す','参照した資料の名前やURLを残しましょう。自分で調べた場合は、調査日時や方法も役立ちます。',srcArea);
 return hint(mainAction.textContent,ja?'このステップの入力を確認したら、完了ボタンで次に進めます。':tip(n),mainAction)
}
function translateGuide(){
 helper.querySelector('span').textContent=word('次は何をする？','What’s next?','다음은?','下一步做什么？','下一步做什麼？');
 closeHelp.setAttribute('aria-label',tr('閉じる'));
}
function positionGuide(){
 if(box.hidden)return;
 const b=helper.getBoundingClientRect(),space=12;
 box.style.left=Math.max(space,Math.min(innerWidth-box.offsetWidth-space,b.right-box.offsetWidth))+'px';
 box.style.top=Math.max(space,Math.min(innerHeight-box.offsetHeight-space,b.bottom+10))+'px';
}
function openGuide(){
 if(!box.hidden){hideGuide(true);return}
 if(document.body.classList.contains('onb-touring')||document.querySelector('dialog[open]'))return;
 stopLight();
 const h=nextHelp(),jump=typeof h.target==='function';
 liveLabel.textContent=h.label;
 liveTitle.textContent=h.title;
 liveCopy.textContent=h.desc;
 if($('languageSelect').value!=='ja'){
  liveTitle.textContent=jump?titleFor(nextStep()):h.target?.getAttribute('placeholder')||h.target?.textContent?.trim().slice(0,70)||word('次の操作','Next action','다음 동작','下一项操作','下一項操作');
  liveCopy.textContent=word('場所を確認できます。','Show the suggested control without completing the step.','완료하지 않고 위치를 확인합니다.','查看建议的操作位置。','查看建議的操作位置。')
 }
 showWhere.textContent=(jump?word('続きに戻る','Resume','이어서 하기','继续','繼續'):word('場所を見る','Show me','위치 보기','查看位置','查看位置'))+' →';
 box.hidden=false;helper.setAttribute('aria-expanded','true');positionGuide();
 showWhere.focus({preventScroll:true});
}
helper.addEventListener('click',openGuide);
closeHelp.addEventListener('click',()=>hideGuide(true));
showWhere.addEventListener('click',()=>{
 const {target}=nextHelp();hideGuide(true);
 if(typeof target==='function'){target();return}
 locate(target)
});
function outside(e){if(!box.hidden&&!box.contains(e.target)&&!helper.contains(e.target))hideGuide()}
document.addEventListener('pointerdown',e=>{stopLight();outside(e)},true);
document.addEventListener('focusin',outside);
document.addEventListener('keydown',e=>{stopLight();if(e.key==='Escape'&&!box.hidden){e.preventDefault();hideGuide(true)}},true);
document.addEventListener('input',resetHelp,true);
document.addEventListener('change',resetHelp,true);
document.addEventListener('visibilitychange',resetHelp);
window.addEventListener('resize',positionGuide);
window.addEventListener('scroll',positionGuide,{passive:true});
$('languageSelect').addEventListener('change',translateGuide);
translateGuide();

// Local hints work independently of the optional AI request.
const hintBox=el('section',''),hintLabel=el('strong'),hintCopy=el('p'),hintSmall=el('p','hint');
hintBox.id='hintLocal';hintCopy.setAttribute('role','status');
const hintAction=el('button','btn pale');hintAction.type='button';
hintBox.append(hintLabel,hintCopy,hintAction,hintSmall);
consult.after(hintBox);
const localTips={
 'テーマ設定':[0,'「誰が」「どんな場面で」「何に困るか」を一つずつ決めると、調べやすい問いになるよ。'],
 '目的の整理':[0,'「この結果を使って、誰の何を変えたいか」を一文にしてみよう。'],
 '事前調査':[1,'まず一つ、資料の名前と分かったことをメモしよう。次に、まだ確かめられない点を一つ挙げてみて。'],
 '調査方法':[2,'人数や割合ならアンケート、理由を知りたいなら聞き取りが向いているよ。対象と時期も決めてみよう。'],
 '質問・依頼':[3,'公開資料では分からないことに絞ろう。質問を一つずつ分けて、回答に必要な時間も添えると親切だよ。'],
 '調査結果':[5,'「事実」と「自分の解釈」を分けよう。数字があるときは、何人中何人か、いつ調べたかも書いてみて。'],
 '考察・結論':[6,'「結果から分かったこと → その根拠 → まだ言えないこと」の順で書いて、最初の問いに答えているか確認しよう。'],
 '発表準備':[7,'問いと結論を最初の一文にして、次に一番分かりやすい根拠を一つ選んでみよう。']
};
function localSuggestion(){
 const p=d().project,r=ensure(),q=question.value;
 if(!p.topic.trim())return localTips['テーマ設定'];
 const mode=select.value;
 if(mode==='最終チェック'){
  const checks=[[0,p.purpose,'目的'],[2,r.plan,'調査計画'],[3,r.findings,'調査結果'],[3,r.source,'出典'],[4,r.conclusion,'結論']];
  const missing=checks.find(([,v])=>!v?.trim());
  if(missing?.[2]==='出典')return [5,'「出典」がまだ空欄だよ。使った資料の名前・著者・公開日・URLなどを残そう。'];
  if(missing)return [[0,1,2,5,6][missing[0]],'「'+missing[2]+'」がまだ空欄だよ。'+localTips[['目的の整理','事前調査','調査方法','調査結果','考察・結論'][missing[0]]][1]];
  return [7,'目的・計画・結果・出典・結論は記入済みだよ。結論を裏づける数字や引用が、結果のどこにあるか指させるかな？']
 }
 if(/出典|引用/.test(q))return [5,'本なら著者・書名・ページ、ウェブなら発信元・ページ名・URL・閲覧日を残そう。'];
 const match=[[/出典|資料|文献/,'事前調査'],[/依頼|メール|問い合わせ/,'質問・依頼'],[/発表|スライド/,'発表準備'],[/考察|結論|まとめ/,'考察・結論'],[/調査方法|計画|アンケート|インタビュー/,'調査方法'],[/結果|グラフ/,'調査結果'],[/目的/,'目的の整理'],[/テーマ|問い/,'テーマ設定']].find(([pattern])=>pattern.test(q));
 const key=match?.[1]||mode;
 if(localTips[key])return localTips[key];
 return localTips[['目的の整理','事前調査','調査方法',humanRoute()?'質問・依頼':'調査方法','調査結果','調査結果','考察・結論','発表準備','発表準備'][nextStep()]]
}
function renderHint(){
 const [i,message]=localSuggestion(),ja=$('languageSelect').value==='ja';
 if(ja){
  qLabel.firstChild.textContent='相談したいこと・キーワード';
  question.placeholder='例　アンケート、質問、出典、考察';
  $('naviiAdviceSpeech').textContent='探究の進み具合に合わせて、ヒントを選ぶよ。'
 }
 hintLabel.textContent=ja?'ナビィのヒント · 通信なし':tr(stageNames[i]);
 hintSmall.textContent=ja?'このヒントは端末内で表示しています。AIに相談するときは、送る内容を確認してください。':word('端末内のヒント','Local hint · No AI request','기기 내 힌트 · AI 전송 없음','本地提示 · 未发送至 AI','本機提示 · 未傳送至 AI');
 hintCopy.textContent=ja?message:tip(i);
 hintAction.textContent=tr(stageNames[i])+(ja?'を開く':'')+' →';
 hintAction.onclick=()=>openStage(i)
}
select.addEventListener('change',renderHint);
question.addEventListener('input',renderHint);
$('languageSelect').addEventListener('change',renderHint);
renderHint();

window.TankyuRenewal={restoreBackup,beforePage,refreshGuide,guideAction,savedNote,changeStep,exportBackup,legacySaved,paintWarning,openStage,aiContext,redact:publicText,onPage(id){resetHelp();if(id==='project')updateStage();if(id==='home'){syncRoute();refreshProjects();homeGuide()}if(id==='advice'||id==='check')refreshGuide();if(id==='notes')noteGuide();if(id==='advice'){updateAI();renderHint()}if(id==='notes')addTools();if(id==='check'){prepShortcut.hidden=nextStep()!==3;prepShortcut.textContent='← '+tr(stageNames[3])+'に戻る';letterSharePrompt();prepReturn.textContent=tr(stageNames[3])+'に戻る →'}},onRestore(){lastMethod=ensure().method;syncFields();updateStage();refreshProjects()},sync(){syncFields();updateStage();refreshProjects()}};
try{const mark=JSON.parse(sessionStorage.getItem('tankyuNaviShareDone_v2')||'null');if(mark?.marker){state.dismissed[mark.marker]=true;metaSaved=false;sessionStorage.removeItem('tankyuNaviShareDone_v2')}}catch{}
try{const note=JSON.parse(sessionStorage.getItem('tankyuNaviBoardNote_v2')||'null');if(note&&text(note.title)){d().notes.unshift({id:Date.now().toString(36),title:text(note.title).slice(0,150),found:text(note.body).slice(0,3500),question:'',url:text(note.url).slice(0,1000),date:new Date().toLocaleDateString()});sessionStorage.removeItem('tankyuNaviBoardNote_v2');B.setPage('notes')}}catch{}
persist();hydrate();syncFields();updateStage();refreshProjects();addTools();updateAI();refreshGuide();
try{if(sessionStorage.getItem('flowRestored')==='yes'){sessionStorage.removeItem('flowRestored');B.notify(tr('記録を復元しました'));}}catch{}

$('languageSelect').addEventListener('change',()=>{document.querySelectorAll('[data-un-tr]').forEach(e=>{e.textContent=tr(e.dataset.unTr)});updateStage();renderSummary();updatePrompts();refreshProjects();refreshGuide();if(dataPanel.classList.contains('active'))showReturn(!!downloadInfo.textContent)});
})();

document.addEventListener('click',e=>{const b=e.target.closest('[data-un-stage]');if(b){e.preventDefault();e.stopImmediatePropagation();window.TankyuRenewal?.openStage(Number(b.dataset.unStage))}},true);

