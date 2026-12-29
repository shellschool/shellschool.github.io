// Prints the SQL that tells the database which labs each open module has. Run it again whenever a module opens or its labs change.
import { readFileSync } from 'node:fs'; import { open } from './tracks.js'; const M = open(JSON.parse(readFileSync(new URL('../assets/modules.json', import.meta.url)))), q = (s) => `'${s.replaceAll("'", "''")}'`;
if (M.some((m) => m.no.length > 2)) console.log('-- Needs supabase/tracks.sql, once, before this.');
console.log('insert into public.cert_modules (no, id, name, labs) values\n' + M.map((m) => `  (${q(m.no)}, ${q(m.id)}, ${q(m.n)}, ${q(JSON.stringify(m.p))})`).join(',\n') + '\non conflict (no) do update set id = excluded.id, name = excluded.name, labs = excluded.labs;');
