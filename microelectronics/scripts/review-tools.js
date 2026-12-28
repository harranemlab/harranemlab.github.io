// Pure helpers shared by the editor preview and the scheduled audit.
export function doiKey(s){
 const doi=String(s||'').trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i,'').toLowerCase();
 return /^10\.\d{4,9}\/[^\s?#<>"\\]{2,220}$/.test(doi)?doi:'';
}
export function openURL(work){
 if(work.open_access?.is_oa!==true)return '';
 const loc=work.best_oa_location;
 for(const raw of [work.open_access.oa_url,loc?.landing_page_url,loc?.pdf_url]){
  if(typeof raw!=='string'||raw.length>750||/[\s<>\\]/.test(raw))continue;
  try{
   const u=new URL(raw);
   if(u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&!u.searchParams.has('token'))
    return u.href;
  }catch{}
 }
 return '';
}
const rules={
 analog:/\b(?:analog|analogue|cmos|op amp|transconductance|current mode|mcfoa|oscillator|integrated circuit|tuml[e]?sik devre)/,
 fractional:/\b(?:fractional|non integer|kesir)/,
 rf:/\b(?:rf|thz|rfid|microwave|anten|microstrip|terahertz|electromagnetic|metasurface|waveguide|mikrodalga)/,
 agriculture:/\b(?:agricultur|crop|soil|irrigation|embedded|wireless sensor|smart farm|tarim|toprak|gomulu)/,
 power:/\b(?:solar|photovoltaic|inverter|renewable|battery|mppt|microgrid|power electronics|gunes|guc elektronigi|fotovoltaik)/,
 signals:/\b(?:image|segmentation|deep learning|machine learning|signal processing|hyperspectral|classification|goruntu|isaret isleme)/
};
export function topics(title){
 const text=String(title).toLowerCase().replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ');
 return Object.keys(rules).filter(k=>rules[k].test(text));
}
