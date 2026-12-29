// Rebuild from the review job's plain text log before committing a dated snapshot.
// node scripts/review-snapshot.mjs path/to/log.txt RUN_ID YYYY-MM-DD
import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export function parseReview(log,run,date){
 if(!/^\d+$/.test(run)||!/^\d{4}-\d{2}-\d{2}$/.test(date))throw Error('Missing run ID or date');
 const lines=log.split('\n').map(s=>s.replace(/^\d{4}-\d\d-\d\dT\S+ /,'').trim());
 const start=lines.findLastIndex(s=>s.startsWith('### Review links and alternatives'));
 const end=lines.findLastIndex(s=>s.startsWith('External links · '));
 const manual=lines.findLastIndex(s=>s.startsWith('### Manual review · '));
 const issues=lines.findLastIndex(s=>s.startsWith('### Local errors, broken'));
 if(!(start>=0&&start<end&&end<manual&&manual<issues))throw Error('Expected a complete online audit');
 const count=s=>Number(s.split(' · ').pop());
 const entries=lines.slice(start+1,end).filter(s=>s.startsWith('- ')).map(line=>{
  const status=line.slice(2).split(' · ')[0];
  const links=[...line.matchAll(/\]\(<?(https:\/\/[^<> )]+)>?\)/g)].map(m=>new URL(m[1]).href);
  if(!links.length)throw Error('Missing target');
  const [url,...other]=links;
  const alternatives=other.filter(text=>['doi.org','harranemlab.github.io'].includes(new URL(text).hostname));
  return {status,url,alternatives}
 });
 const remaining=lines.slice(manual+1,issues).filter(s=>s.startsWith('- ')&&!/^(?:- (?:\d+|Network error|Deferred after rate limit) \/ https:)/.test(s));
 const pending=entries.filter(e=>!e.status.startsWith('Redirect')&&!e.status.startsWith('Broken'));
 if(pending.length+remaining.length!==count(lines[manual]))throw Error('Reconcile the review counts before publishing');
 const checks=remaining.map(s=>{
  if(s.startsWith('- Unconfirmed journal DOI'))return 'doi';
  if(s.includes('OpenAlex'))return 'profile';
  if(s.includes('Crossref'))return 'crossref';
  return 'other'
 });
 return {date,run,ok:Number(lines[end].match(/· (\d+)/)[1]),errors:count(lines[issues]),checks,entries}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const [, ,file,run,date]=process.argv;
 const summary=parseReview(readFileSync(file,'utf8'),run,date);
 writeFileSync(new URL('../data/link-review.json',import.meta.url),JSON.stringify(summary,null,2)+'\n');
 console.log(summary.entries.length,'link alerts including redirects,',summary.checks.length,'private review tasks')
}
