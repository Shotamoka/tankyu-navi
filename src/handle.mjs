export const DEFAULT_NAME='名無しの探究者';
export function cleanName(value){
 if(value===undefined||value===null)return DEFAULT_NAME;
 if(typeof value!=='string')throw Error('invalid_name');
 const s=value.normalize('NFKC').trim();
 if(!s)return DEFAULT_NAME;
 if([...s].length>24||/[\p{C}\p{Zl}\p{Zp}]/u.test(s)||/[<>@#◆◇★☆]|https?:|www\.|\d{7,}|(?:\d[ .-]?){7,}|管理者|管理人|運営|公式|スタッフ|moderator|admin|staff|official|line\s*id|discord|telegram|instagram/i.test(s))throw Error('invalid_name');
 return s;
}
