import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
export function openDB(path){const db=new DatabaseSync(path);db.exec(readFileSync(new URL('../schema.sql',import.meta.url),'utf8'));return {db,prepare(sql){return {bind(...args){const stmt=db.prepare(sql);return {async first(){return stmt.get(...args)},async all(){return {results:stmt.all(...args)}},async run(){const r=stmt.run(...args);return {meta:{changes:Number(r.changes)}}}}}}}}}
