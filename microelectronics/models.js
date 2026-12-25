'use strict';
/*
 * Harran University · Microelectronics Research Group
 * Interactive Lab — self-contained, illustrative numerical models.
 * Usage in Node.js: const lab = require('./models.js'); console.log(lab.pv(55).best);
 * Equations and chosen assumptions are documented below. These are teaching
 * models, not original paper data, device predictions or design specifications.
 */
const teachingModels=(()=>{
 const {PI,sin,cos,sqrt,hypot,log10,min,max}=Math;
 const samples=(n,start,end,fn)=>Array.from({length:n+1},(_,i)=>fn(start+(end-start)*i/n));
 const decades=(lo,hi,fn)=>samples(320,log10(lo),log10(hi),x=>fn(10**x));
 // Instantaneous DC balance in watts. The battery can source or sink up to 500 W.
 function power({sun,wind,fuel,demand,eta}){
  const generation=sun+wind+fuel,need=demand/(eta/100);
  const battery=max(-500,min(500,need-generation));
  const input=min(need,generation+battery),load=input*eta/100;
  return {generation,battery,input,load,loss:input-load,unserved:max(0,demand-load),curtailed:max(0,generation+battery-input)}
 }
 // Fractional integrator in feedback, principal branch of (j f / f0)^alpha.
 function fractional(f,f0,alpha){
  const r=(f/f0)**alpha,real=1+r*cos(PI*alpha/2),imag=r*sin(PI*alpha/2);
  return {db:-20*log10(hypot(real,imag)),phase:-Math.atan2(imag,real)*180/PI}
 }
 function butterworth(f,fc){return -10*log10(1+(f/fc)**4)}
 // Two shelving biquads, unit shelf slope (Audio EQ Cookbook). The same
 // coefficients drive both the response plot and the optional test noise.
 function shelf(high,freq,gain,rate=48000){
  const A=10**(gain/40),w=2*PI*freq/rate,c=cos(w),b=sqrt(2*A)*sin(w);
  const p=A+1,q=A-1,h=high?1:-1;
  const a0=p-h*q*c+b;
  return [A*(p+h*q*c+b),-2*A*(h*q+p*c),A*(p+h*q*c-b),2*(h*q-p*c),p-h*q*c-b].map(v=>v/a0)
 }
 function response(coef,f,rate=48000){
  const w=2*PI*f/rate;
  const mag=(a,b,c)=>hypot(a+b*cos(w)+c*cos(2*w),b*sin(w)+c*sin(2*w));
  return 20*log10(mag(...coef)/mag(1,coef[3],coef[4]))
 }
 // A patch on a cylinder (arc length is fixed) or helicoid, 60 x 42 mm.
 // Angle is end-to-end. The shape is independent of the electrical circuit.
 function surface(x,y,angle,twist=false){
  const k=angle*PI/180/60,u=x*k;
  if(twist)return [x,y*cos(u),y*sin(u)];
  return Math.abs(k)<1e-9?[x,y,0]:[sin(u)/k,y,(1-cos(u))/k]
 }
 // Matched series RLC, Q=9. User selects an independent change in
 // electrical length (%), with f_r proportional to 1/length. GHz in and out.
 function reflection(f,delta){
  const f0=5.5/(1+delta/100),x=9*(f/f0-f0/f);
  return {f0,db:20*log10(max(1e-6,Math.abs(x)/hypot(2,x)))}
 }
 // Energy balance for a regulated, constant-power load, time in hours.
 // Initially fully charged at sunset. Night lasts "night" h, daylight lasts 24 - night h.
 function storeEnergy({cap,load,harvest,night}){
  const high=5,low=0.5,capacity=cap*(high*high-low*low)/2;
  let energy=capacity;
  const points=samples(288,0,48,time=>{
   const light=t=>(t%24)>=night;
   if(time>0)energy=max(0,min(capacity,energy+((light(time-1/12)?harvest:0)-load)*.6));
   return [time,sqrt(low*low+2*energy/cap),+light(time),energy]
  });
  return {points,capacity,hours:capacity/(3.6*load)}
 }
 // Series-connected sections with ideal bypass diodes. Each unshaded
 // section has 20 V open circuit and 5 A short circuit. A smooth knee
 // approximates V(I). Densify both intervals at the bypass threshold.
 function pv(shade){
  const g=1-shade/100;
  const voltage=(i,s)=>s<=0||i>=s?0:20*(1-(i/s)**10);
  const at=i=>{const v=voltage(i,1)+voltage(i,g);return [v,i*5*v,i*5]};
  const points=[...samples(500,0,g,at),...(g<1?samples(500,g,1,at).slice(1):[])].reverse();
  const best=points.reduce((a,b)=>a[1]>=b[1]?a:b);
  const peaks=points.filter((p,i)=>i>0&&i<points.length-1&&p[1]>points[i-1][1]&&p[1]>=points[i+1][1]&&p[1]>.01);
  return {points,best,peaks}
 }
 return {samples,decades,power,fractional,butterworth,shelf,response,surface,reflection,storeEnergy,pv}
})();
if(typeof module!=='undefined'&&module.exports)module.exports=teachingModels;
