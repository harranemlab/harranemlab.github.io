// Execute the same view functions as GitHub Pages without analytics or network I/O.
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
export const read=path=>readFileSync(new URL('../'+path, import.meta.url),'utf8');
const sources=new Map();
const script=file=>{
 if(!sources.has(file))sources.set(file,new vm.Script(read(file+'.js'),{filename:file+'.js'}));
 return sources.get(file)
};
export function renderer(dataset={},date){
 const location=new URL('https://harranemlab.github.io/microelectronics/');
 const document={body:{dataset},addEventListener(){},querySelector(){return null},querySelectorAll(){return []}};
 const window={location,document,addEventListener(){}};
 const context=vm.createContext({window,document,location,URL,URLSearchParams,Intl,TextEncoder,TextDecoder,console,Blob,FormData});
 const get=expr=>vm.runInContext(expr,context);
 for(const file of ['models','advanced','catalog','research','bibliography','chip'])script(file).runInContext(context);
 const source=read('app.js');
 if(!source.endsWith('route();\n')||!source.includes('\nloadMetadata();\n'))throw Error('Check build entrypoint');
 const core=source.slice(0,source.lastIndexOf('\nloadMetadata();'));
 get(date?core.replace(/^const today=.*$/m,'const today=()=>'+JSON.stringify(date)+';'):core);
 const loaded=new Set();
 const render=(slug,language='tr',direct=true)=>{
  const [path,query='']=slug.split('?');
  const [page,part='']=path.split('/');
  const mod=get('pageModules['+JSON.stringify(page)+']');
  if(mod&&!loaded.has(mod)){script('modules/'+mod).runInContext(context);loaded.add(mod)}
  location.hash=direct?'':slug;
  Object.assign(context,{routeData:{page,part,query,language}});
  return get(`(()=>{
    page=routeData.page;part=routeData.part;lang=routeData.language;query=new URLSearchParams(routeData.query);
    if(!location.hash&&page==='students'&&document.body.dataset.subject)query.set('person',document.body.dataset.subject);
    const label=portalPageLabel();
    const body=(page==='home'?'':banner(label))+(current?profile(current):views[page]());
    return {label,body,menu:primaryMenu(),title:group()+' | '+uni(),module:pageModules[page]}
  })()`)
 };
 return {get,render,context}
}
