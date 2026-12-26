'use strict';
// Harran University, Microelectronics Research Group. Educational numerical examples.
// Frequency is in Hz unless explicitly specified. Optical inputs are 8-bit grayscale.
// Browser: load models.js first. In Node: const lab = require('./advanced.js').
const advancedLab=((m)=>{
 const {sin,cos,PI,sqrt,exp,log10,abs,min,max,hypot,round}=Math;
 const db=g=>20*log10(max(1e-9,g)),radians=d=>d*PI/180;
 const rc=(rKohm,cNF)=>1e-6*rKohm*cNF;
 function amplifier({r,c,gain,freq}){
  const tau=rc(r,c),fc=1/(2*PI*tau),g=10**(gain/20);
  const response=f=>gain-10*log10(1+(f/fc)**2);
  return {fc,tau,at:response(freq),sweep:m.decades(1,1e6,f=>[f,response(f),-Math.atan(f/fc)*180/PI]),step:m.samples(150,0,6,t=>[1e6*t*tau,g*(1-exp(-t))])}
 }
 function bode({a,b,f0}){
  return m.decades(0.1,1000,f=>{
   const A=m.fractional(f,f0,a),B=m.fractional(f,f0,b);
   return [f,A.db,B.db,A.phase,B.phase]
  })
 }
 // Synthetic pulse with periodic mains pickup and high-frequency interference.
 // Two identical single-pole sections, zero-state initial conditions with 2 s warm-up.
 function signal({rate,hum,cutoff}){
  const rows=[],fs=500,g=1-exp(-2*PI*cutoff/fs),w=rate/60;
  let v=0,y=0,rawError=0,filteredError=0;
  const bell=(x,mu,s)=>exp(-.5*((x-mu)/s)**2);
  for(let i=-2*fs;i<=2*fs;i++){
   const t=i/fs,x=(t*w+10)%1;
   const clean=bell(x,.23,.035)+.24*bell(x,.47,.08);
   const raw=clean+hum/100*(sin(2*PI*50*t)+.5*sin(2*PI*97*t));
   v+=g*(raw-v);y+=g*(v-y);
   if(i<0)continue;
   rawError+=(raw-clean)**2;filteredError+=(y-clean)**2;
   rows.push([t,raw,y,clean])
  }
  return {rows,before:sqrt(rawError/rows.length),after:sqrt(filteredError/rows.length)}
 }
 // An actual, deterministic genetic search over pairs of E12 components.
 // Minimise relative cutoff error. Tie breaker favours lower resistance.
 function evolve({target,generations,mutation,seed}){
  const series=[1,1.2,1.5,1.8,2.2,2.7,3.3,3.9,4.7,5.6,6.8,8.2];
  let state=seed;
  const rnd=()=>((state=(1664525*state+1013904223)>>>0)/4294967296);
  const gene=()=>Math.floor(36*rnd()),val=j=>series[j%12]*10**Math.floor(j/12);
  const member=(x,y)=>{
   const r=val(x),c=val(y),fc=1/(2*PI*rc(r,c));
   return {x,y,r,c,fc,error:100*abs(fc/target-1)}
  };
  let pool=Array.from({length:28},()=>member(gene(),gene()));
  const track=[],pick=()=>pool[Math.floor(rnd()*9)];
  const mutate=n=>rnd()<mutation/100?gene():n;
  for(let i=0;i<=generations;i++){
   pool.sort((a,b)=>a.error-b.error||a.r-b.r);
   const best=pool[0];track.push([i,best.error,best.r,best.c,best.fc,pool[13].error]);
   if(i===generations)break;
   const next=pool.slice(0,3);
   while(next.length<28)next.push(member(mutate(pick().x),mutate(pick().y)));
   pool=next
  }
  return {track,...pool[0]}
 }
 function segment(pixels,threshold){
  const hist=new Uint32Array(256);
  for(const value of pixels)hist[value]++;
  const total=hist.reduce((a,b,i)=>a+i*b,0);
  let n=0,s=0,score=-1,otsu=0;
  for(let i=0;i<255;i++){
   n+=hist[i];s+=hist[i]*i;
   if(n===0||n===pixels.length)continue;
   const between=n*(pixels.length-n)*(s/n-(total-s)/(pixels.length-n))**2;
   if(between>score){score=between;otsu=i}
  }
  if(score<0)otsu=-1;
  const limit=threshold<0?otsu:threshold;
  const mask=Uint8Array.from(pixels,v=>+(v<=limit));
  const dark=mask.reduce((a,v)=>a+v,0);
  return {hist,mask,otsu,limit,dark,share:100*dark/pixels.length}
 }
 // N in-phase or progressively phased isotropic point feeds on the x axis, spacing in wavelengths.
 // Far field normalised to the coherent maximum. Scalar field cuts are drawn at y = 0.
 function array({elements,spacing,steer}){
  const unit=sin(radians(steer));
  function field(u){
   const a=PI*spacing*(u-unit),den=sin(a);
   if(abs(den)<1e-9)return 1;
   return abs(sin(elements*a)/(elements*den))
  }
  function wave(x,z,time){
   let v=0;
   for(let n=0;n<elements;n++){
    const pos=(n-(elements-1)/2)*spacing,dist=hypot(x-pos,z);
    v+=cos(2*PI*(time-dist-pos*unit))/max(.2,dist)
   }
   return v/elements
  }
  return {field,wave,pattern:m.samples(360,-180,180,degrees=>{
   const f=field(sin(radians(degrees)));return [degrees,f,f*f,db(f)]
  })}
 }
 // Seven days, 5 min samples. Energy is above cutoff. Harvested power follows a half sine
 // from 06:00 until 18:00. At the lower bound the load can only draw the available energy.
 function lifetime({cap,light,period,cloud}){
  const floor=.5,capacity=cap*(25-floor**2)/2;
  const draw=.18+120/period; // mW: idle plus 120 mJ per transmission, period in s
  let energy=capacity,unserved=0,lost=0,first=null,voltage=5;
  const rows=[[0,5,0,draw,0]];
  for(let i=1;i<=2016;i++){
   const t=(i-.5)/12,day=Math.floor(t/24)+1;
   const p=light*max(0,sin(PI*(t%24-6)/12))*(day>=3&&day<=5?1-cloud/100:1);
   const next=energy+.3*(p-draw);
   if(next<0){unserved-=next;lost+=5;if(first===null)first=t-1/24+energy/(3.6*(draw-p))}
   energy=max(0,min(capacity,next));voltage=sqrt(.25+2*energy/cap);
   rows.push([i/12,voltage,p,draw,max(0,-next)])
  }
  return {rows,voltage,first,lost,draw,unserved}
 }
 // A local perturb-and-observe search, a grid scan and a coarse-to-fine search.
 function track({shade,start,step}){
  const {points,best}=m.pv(shade);
  const watts=x=>{
   let lo=0,hi=points.length-1;
   while(hi-lo>1){let mid=(hi+lo)>>1;if(points[mid][0]<x)lo=mid;else hi=mid}
   const a=points[lo],b=points[hi];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]||1)
  };
  const row=v=>[v,watts(v)];
  const top=rows=>rows.reduce((a,b)=>a[1]>=b[1]?a:b);
  let v=start,direction=1;
  const local=[row(v)];
  for(let i=0;i<80;i++){
   if(v+direction*step>40||v+direction*step<0)direction=-direction;
   const nv=max(0,min(40,v+direction*step)),q=row(nv);
   if(q[1]<local.at(-1)[1])direction=-direction;
   local.push(q);v=nv
  }
  const scan=m.samples(80,0,40,row),coarse=m.samples(16,0,40,row),u=top(coarse)[0];
  const fine=coarse.concat(m.samples(50,max(0,u-2.5),min(40,u+2.5),row));
  const runs=[local,scan,fine].map(data=>({data,peak:top(data),loss:max(0,100*(1-top(data)[1]/best[1]))}));
  return {points,best,runs}
 }
 return {amplifier,bode,signal,evolve,segment,array,lifetime,track}
})(typeof module!=='undefined'&&module.exports?require('./models.js'):teachingModels);
if(typeof module!=='undefined'&&module.exports)module.exports=advancedLab;
