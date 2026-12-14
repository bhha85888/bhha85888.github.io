(()=>{var Ym=Object.create;var qa=Object.defineProperty;var jm=Object.getOwnPropertyDescriptor;var Jm=Object.getOwnPropertyNames;var Km=Object.getPrototypeOf,Zm=Object.prototype.hasOwnProperty;var Qm=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(n){throw e=[n],n}};var Un=(s,t)=>()=>{try{return t||s((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},tg=(s,t)=>{for(var e in t)qa(s,e,{get:t[e],enumerable:!0})},yd=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Jm(t))!Zm.call(s,i)&&i!==e&&qa(s,i,{get:()=>t[i],enumerable:!(n=jm(t,i))||n.enumerable});return s};var xd=(s,t,e)=>(e=s!=null?Ym(Km(s)):{},yd(t||!s||!s.__esModule?qa(e,"default",{value:s,enumerable:!0}):e,s)),eg=s=>yd(qa({},"__esModule",{value:!0}),s);var as={};tg(as,{Headers:()=>Lu,Request:()=>Hb,Response:()=>Vb,default:()=>Pu,fetch:()=>Bb});var zb,fr,Bb,Pu,Lu,Hb,Vb,Li=Qm(()=>{"use strict";zb=function(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("unable to locate global object")},fr=zb(),Bb=fr.fetch,Pu=fr.fetch.bind(fr),Lu=fr.Headers,Hb=fr.Request,Vb=fr.Response});var Cp=Un(Uu=>{"use strict";Object.defineProperty(Uu,"__esModule",{value:!0});var Du=class extends Error{constructor(t){super(t.message),this.name="PostgrestError",this.details=t.details,this.hint=t.hint,this.code=t.code}};Uu.default=Du});var Ou=Un(ya=>{"use strict";var Ip=ya&&ya.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(ya,"__esModule",{value:!0});var Wb=Ip((Li(),eg(as))),$b=Ip(Cp()),ku=class{constructor(t){this.shouldThrowOnError=!1,this.method=t.method,this.url=t.url,this.headers=t.headers,this.schema=t.schema,this.body=t.body,this.shouldThrowOnError=t.shouldThrowOnError,this.signal=t.signal,this.isMaybeSingle=t.isMaybeSingle,t.fetch?this.fetch=t.fetch:typeof fetch>"u"?this.fetch=Wb.default:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(t,e){return this.headers=Object.assign({},this.headers),this.headers[t]=e,this}then(t,e){this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers["Accept-Profile"]=this.schema:this.headers["Content-Profile"]=this.schema),this.method!=="GET"&&this.method!=="HEAD"&&(this.headers["Content-Type"]="application/json");let n=this.fetch,i=n(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then(async r=>{var a,o,l;let c=null,h=null,u=null,d=r.status,p=r.statusText;if(r.ok){if(this.method!=="HEAD"){let f=await r.text();f===""||(this.headers.Accept==="text/csv"||this.headers.Accept&&this.headers.Accept.includes("application/vnd.pgrst.plan+text")?h=f:h=JSON.parse(f))}let _=(a=this.headers.Prefer)===null||a===void 0?void 0:a.match(/count=(exact|planned|estimated)/),g=(o=r.headers.get("content-range"))===null||o===void 0?void 0:o.split("/");_&&g&&g.length>1&&(u=parseInt(g[1])),this.isMaybeSingle&&this.method==="GET"&&Array.isArray(h)&&(h.length>1?(c={code:"PGRST116",details:`Results contain ${h.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},h=null,u=null,d=406,p="Not Acceptable"):h.length===1?h=h[0]:h=null)}else{let _=await r.text();try{c=JSON.parse(_),Array.isArray(c)&&r.status===404&&(h=[],c=null,d=200,p="OK")}catch{r.status===404&&_===""?(d=204,p="No Content"):c={message:_}}if(c&&this.isMaybeSingle&&(!((l=c?.details)===null||l===void 0)&&l.includes("0 rows"))&&(c=null,d=200,p="OK"),c&&this.shouldThrowOnError)throw new $b.default(c)}return{error:c,data:h,count:u,status:d,statusText:p}});return this.shouldThrowOnError||(i=i.catch(r=>{var a,o,l;return{error:{message:`${(a=r?.name)!==null&&a!==void 0?a:"FetchError"}: ${r?.message}`,details:`${(o=r?.stack)!==null&&o!==void 0?o:""}`,hint:"",code:`${(l=r?.code)!==null&&l!==void 0?l:""}`},data:null,count:null,status:0,statusText:""}})),i.then(t,e)}};ya.default=ku});var Fu=Un(xa=>{"use strict";var Xb=xa&&xa.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(xa,"__esModule",{value:!0});var qb=Xb(Ou()),Nu=class extends qb.default{select(t){let e=!1,n=(t??"*").split("").map(i=>/\s/.test(i)&&!e?"":(i==='"'&&(e=!e),i)).join("");return this.url.searchParams.set("select",n),this.headers.Prefer&&(this.headers.Prefer+=","),this.headers.Prefer+="return=representation",this}order(t,{ascending:e=!0,nullsFirst:n,foreignTable:i,referencedTable:r=i}={}){let a=r?`${r}.order`:"order",o=this.url.searchParams.get(a);return this.url.searchParams.set(a,`${o?`${o},`:""}${t}.${e?"asc":"desc"}${n===void 0?"":n?".nullsfirst":".nullslast"}`),this}limit(t,{foreignTable:e,referencedTable:n=e}={}){let i=typeof n>"u"?"limit":`${n}.limit`;return this.url.searchParams.set(i,`${t}`),this}range(t,e,{foreignTable:n,referencedTable:i=n}={}){let r=typeof i>"u"?"offset":`${i}.offset`,a=typeof i>"u"?"limit":`${i}.limit`;return this.url.searchParams.set(r,`${t}`),this.url.searchParams.set(a,`${e-t+1}`),this}abortSignal(t){return this.signal=t,this}single(){return this.headers.Accept="application/vnd.pgrst.object+json",this}maybeSingle(){return this.method==="GET"?this.headers.Accept="application/json":this.headers.Accept="application/vnd.pgrst.object+json",this.isMaybeSingle=!0,this}csv(){return this.headers.Accept="text/csv",this}geojson(){return this.headers.Accept="application/geo+json",this}explain({analyze:t=!1,verbose:e=!1,settings:n=!1,buffers:i=!1,wal:r=!1,format:a="text"}={}){var o;let l=[t?"analyze":null,e?"verbose":null,n?"settings":null,i?"buffers":null,r?"wal":null].filter(Boolean).join("|"),c=(o=this.headers.Accept)!==null&&o!==void 0?o:"application/json";return this.headers.Accept=`application/vnd.pgrst.plan+${a}; for="${c}"; options=${l};`,a==="json"?this:this}rollback(){var t;return((t=this.headers.Prefer)!==null&&t!==void 0?t:"").trim().length>0?this.headers.Prefer+=",tx=rollback":this.headers.Prefer="tx=rollback",this}returns(){return this}};xa.default=Nu});var Il=Un(ba=>{"use strict";var Yb=ba&&ba.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(ba,"__esModule",{value:!0});var jb=Yb(Fu()),zu=class extends jb.default{eq(t,e){return this.url.searchParams.append(t,`eq.${e}`),this}neq(t,e){return this.url.searchParams.append(t,`neq.${e}`),this}gt(t,e){return this.url.searchParams.append(t,`gt.${e}`),this}gte(t,e){return this.url.searchParams.append(t,`gte.${e}`),this}lt(t,e){return this.url.searchParams.append(t,`lt.${e}`),this}lte(t,e){return this.url.searchParams.append(t,`lte.${e}`),this}like(t,e){return this.url.searchParams.append(t,`like.${e}`),this}likeAllOf(t,e){return this.url.searchParams.append(t,`like(all).{${e.join(",")}}`),this}likeAnyOf(t,e){return this.url.searchParams.append(t,`like(any).{${e.join(",")}}`),this}ilike(t,e){return this.url.searchParams.append(t,`ilike.${e}`),this}ilikeAllOf(t,e){return this.url.searchParams.append(t,`ilike(all).{${e.join(",")}}`),this}ilikeAnyOf(t,e){return this.url.searchParams.append(t,`ilike(any).{${e.join(",")}}`),this}is(t,e){return this.url.searchParams.append(t,`is.${e}`),this}in(t,e){let n=Array.from(new Set(e)).map(i=>typeof i=="string"&&new RegExp("[,()]").test(i)?`"${i}"`:`${i}`).join(",");return this.url.searchParams.append(t,`in.(${n})`),this}contains(t,e){return typeof e=="string"?this.url.searchParams.append(t,`cs.${e}`):Array.isArray(e)?this.url.searchParams.append(t,`cs.{${e.join(",")}}`):this.url.searchParams.append(t,`cs.${JSON.stringify(e)}`),this}containedBy(t,e){return typeof e=="string"?this.url.searchParams.append(t,`cd.${e}`):Array.isArray(e)?this.url.searchParams.append(t,`cd.{${e.join(",")}}`):this.url.searchParams.append(t,`cd.${JSON.stringify(e)}`),this}rangeGt(t,e){return this.url.searchParams.append(t,`sr.${e}`),this}rangeGte(t,e){return this.url.searchParams.append(t,`nxl.${e}`),this}rangeLt(t,e){return this.url.searchParams.append(t,`sl.${e}`),this}rangeLte(t,e){return this.url.searchParams.append(t,`nxr.${e}`),this}rangeAdjacent(t,e){return this.url.searchParams.append(t,`adj.${e}`),this}overlaps(t,e){return typeof e=="string"?this.url.searchParams.append(t,`ov.${e}`):this.url.searchParams.append(t,`ov.{${e.join(",")}}`),this}textSearch(t,e,{config:n,type:i}={}){let r="";i==="plain"?r="pl":i==="phrase"?r="ph":i==="websearch"&&(r="w");let a=n===void 0?"":`(${n})`;return this.url.searchParams.append(t,`${r}fts${a}.${e}`),this}match(t){return Object.entries(t).forEach(([e,n])=>{this.url.searchParams.append(e,`eq.${n}`)}),this}not(t,e,n){return this.url.searchParams.append(t,`not.${e}.${n}`),this}or(t,{foreignTable:e,referencedTable:n=e}={}){let i=n?`${n}.or`:"or";return this.url.searchParams.append(i,`(${t})`),this}filter(t,e,n){return this.url.searchParams.append(t,`${e}.${n}`),this}};ba.default=zu});var Hu=Un(Sa=>{"use strict";var Jb=Sa&&Sa.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(Sa,"__esModule",{value:!0});var Ma=Jb(Il()),Bu=class{constructor(t,{headers:e={},schema:n,fetch:i}){this.url=t,this.headers=e,this.schema=n,this.fetch=i}select(t,{head:e=!1,count:n}={}){let i=e?"HEAD":"GET",r=!1,a=(t??"*").split("").map(o=>/\s/.test(o)&&!r?"":(o==='"'&&(r=!r),o)).join("");return this.url.searchParams.set("select",a),n&&(this.headers.Prefer=`count=${n}`),new Ma.default({method:i,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}insert(t,{count:e,defaultToNull:n=!0}={}){let i="POST",r=[];if(this.headers.Prefer&&r.push(this.headers.Prefer),e&&r.push(`count=${e}`),n||r.push("missing=default"),this.headers.Prefer=r.join(","),Array.isArray(t)){let a=t.reduce((o,l)=>o.concat(Object.keys(l)),[]);if(a.length>0){let o=[...new Set(a)].map(l=>`"${l}"`);this.url.searchParams.set("columns",o.join(","))}}return new Ma.default({method:i,url:this.url,headers:this.headers,schema:this.schema,body:t,fetch:this.fetch,allowEmpty:!1})}upsert(t,{onConflict:e,ignoreDuplicates:n=!1,count:i,defaultToNull:r=!0}={}){let a="POST",o=[`resolution=${n?"ignore":"merge"}-duplicates`];if(e!==void 0&&this.url.searchParams.set("on_conflict",e),this.headers.Prefer&&o.push(this.headers.Prefer),i&&o.push(`count=${i}`),r||o.push("missing=default"),this.headers.Prefer=o.join(","),Array.isArray(t)){let l=t.reduce((c,h)=>c.concat(Object.keys(h)),[]);if(l.length>0){let c=[...new Set(l)].map(h=>`"${h}"`);this.url.searchParams.set("columns",c.join(","))}}return new Ma.default({method:a,url:this.url,headers:this.headers,schema:this.schema,body:t,fetch:this.fetch,allowEmpty:!1})}update(t,{count:e}={}){let n="PATCH",i=[];return this.headers.Prefer&&i.push(this.headers.Prefer),e&&i.push(`count=${e}`),this.headers.Prefer=i.join(","),new Ma.default({method:n,url:this.url,headers:this.headers,schema:this.schema,body:t,fetch:this.fetch,allowEmpty:!1})}delete({count:t}={}){let e="DELETE",n=[];return t&&n.push(`count=${t}`),this.headers.Prefer&&n.unshift(this.headers.Prefer),this.headers.Prefer=n.join(","),new Ma.default({method:e,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}};Sa.default=Bu});var Pp=Un(Pl=>{"use strict";Object.defineProperty(Pl,"__esModule",{value:!0});Pl.version=void 0;Pl.version="0.0.0-automated"});var Lp=Un(Ll=>{"use strict";Object.defineProperty(Ll,"__esModule",{value:!0});Ll.DEFAULT_HEADERS=void 0;var Kb=Pp();Ll.DEFAULT_HEADERS={"X-Client-Info":`postgrest-js/${Kb.version}`}});var Up=Un(wa=>{"use strict";var Dp=wa&&wa.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(wa,"__esModule",{value:!0});var Zb=Dp(Hu()),Qb=Dp(Il()),tM=Lp(),Vu=class s{constructor(t,{headers:e={},schema:n,fetch:i}={}){this.url=t,this.headers=Object.assign(Object.assign({},tM.DEFAULT_HEADERS),e),this.schemaName=n,this.fetch=i}from(t){let e=new URL(`${this.url}/${t}`);return new Zb.default(e,{headers:Object.assign({},this.headers),schema:this.schemaName,fetch:this.fetch})}schema(t){return new s(this.url,{headers:this.headers,schema:t,fetch:this.fetch})}rpc(t,e={},{head:n=!1,get:i=!1,count:r}={}){let a,o=new URL(`${this.url}/rpc/${t}`),l;n||i?(a=n?"HEAD":"GET",Object.entries(e).filter(([h,u])=>u!==void 0).map(([h,u])=>[h,Array.isArray(u)?`{${u.join(",")}}`:`${u}`]).forEach(([h,u])=>{o.searchParams.append(h,u)})):(a="POST",l=e);let c=Object.assign({},this.headers);return r&&(c.Prefer=`count=${r}`),new Qb.default({method:a,url:o,headers:c,schema:this.schemaName,body:l,fetch:this.fetch,allowEmpty:!1})}};wa.default=Vu});var Bp=Un(Ye=>{"use strict";var Ea=Ye&&Ye.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(Ye,"__esModule",{value:!0});Ye.PostgrestBuilder=Ye.PostgrestTransformBuilder=Ye.PostgrestFilterBuilder=Ye.PostgrestQueryBuilder=Ye.PostgrestClient=void 0;var kp=Ea(Up());Ye.PostgrestClient=kp.default;var Op=Ea(Hu());Ye.PostgrestQueryBuilder=Op.default;var Np=Ea(Il());Ye.PostgrestFilterBuilder=Np.default;var Fp=Ea(Fu());Ye.PostgrestTransformBuilder=Fp.default;var zp=Ea(Ou());Ye.PostgrestBuilder=zp.default;Ye.default={PostgrestClient:kp.default,PostgrestQueryBuilder:Op.default,PostgrestFilterBuilder:Np.default,PostgrestTransformBuilder:Fp.default,PostgrestBuilder:zp.default}});var jp=Un((dw,Yp)=>{"use strict";Yp.exports=function(){throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")}});var xe={futsal:{name:"ฟุตซอล 5 คน",n:5,L:40,W:22,goalW:3,goalH:2,areaD:6,areaW:12,circle:3,spot:6,subs:99,range:12,speed:5.2,sprint:7,clockMin:20},seven:{name:"ฟุตบอล 7 คน",n:7,L:64,W:44,goalW:5.5,goalH:2.2,areaD:11,areaW:24,circle:6,spot:8,subs:7,range:20,speed:5.8,sprint:7.9,clockMin:30},eleven:{name:"ฟุตบอล 11 คน",n:11,L:105,W:68,goalW:7.32,goalH:2.44,areaD:16.5,areaW:40.3,circle:9.15,spot:11,subs:5,range:25,speed:6.4,sprint:8.8,clockMin:45}},zi={futsal:{"1-2-1":[[-.95,0,"GK"],[-.6,0,"DF"],[-.1,-.6,"MF"],[-.1,.6,"MF"],[.4,0,"FW"]],"2-2":[[-.95,0,"GK"],[-.55,-.45,"DF"],[-.55,.45,"DF"],[.25,-.45,"FW"],[.25,.45,"FW"]]},seven:{"2-3-1":[[-.95,0,"GK"],[-.62,-.4,"DF"],[-.62,.4,"DF"],[-.18,-.68,"MF"],[-.28,0,"MF"],[-.18,.68,"MF"],[.38,0,"FW"]],"3-2-1":[[-.95,0,"GK"],[-.6,-.55,"DF"],[-.68,0,"DF"],[-.6,.55,"DF"],[-.18,-.35,"MF"],[-.18,.35,"MF"],[.38,0,"FW"]]},eleven:{"4-3-3":[[-.95,0,"GK"],[-.6,-.7,"DF"],[-.68,-.25,"DF"],[-.68,.25,"DF"],[-.6,.7,"DF"],[-.22,-.42,"MF"],[-.32,0,"MF"],[-.22,.42,"MF"],[.3,-.68,"FW"],[.42,0,"FW"],[.3,.68,"FW"]],"4-4-2":[[-.95,0,"GK"],[-.6,-.7,"DF"],[-.68,-.25,"DF"],[-.68,.25,"DF"],[-.6,.7,"DF"],[-.15,-.74,"MF"],[-.3,-.22,"MF"],[-.3,.22,"MF"],[-.15,.74,"MF"],[.35,-.25,"FW"],[.35,.25,"FW"]],"3-5-2":[[-.95,0,"GK"],[-.64,-.42,"DF"],[-.7,0,"DF"],[-.64,.42,"DF"],[-.2,-.78,"MF"],[-.34,-.2,"MF"],[-.12,0,"MF"],[-.34,.2,"MF"],[-.2,.78,"MF"],[.36,-.25,"FW"],[.36,.25,"FW"]]}},Bi=["#ffe0c4","#f3c7a0","#d9a577","#b98155","#8d5a36","#5d3a24"],Rr=["#151210","#3b2416","#7a4a22","#c99a4a","#e8d27a","#b23a2e","#d9d9d9","#2d6cdf","#e0489a"],Ar=[["short","สั้น"],["crop","เกรียน"],["bald","โล้น"],["side","แสกข้าง"],["spiky","ตั้งแหลม"],["mohawk","โมฮอว์ก"],["curly","หยิก"],["afro","แอฟโฟร"],["long","ยาว"],["pony","มัดหางม้า"],["bun","มัดจุก"],["band","คาดผม"]],tc=["GK","DF","MF","FW"],ec=[["plain","สีพื้น"],["stripes","ลายตั้ง"],["hoops","ลายขวาง"],["halves","ครึ่งตัว"],["sash","คาดเฉียง"],["chevron","ตัววี"],["sleeves","แขนต่างสี"],["band","คาดอก"]],ln=(s,t,e,n,i,r)=>({shirt:s,alt:t,pattern:e,shorts:n,socks:i,number:r}),cn=[["แดงเพลิง",ln("#d81f26","#ffffff","plain","#ffffff","#111111","#ffffff")],["เหลืองกรมท่า",ln("#f7e017","#12245c","sleeves","#12245c","#f7e017","#12245c")],["น้ำเงินคลาสสิก",ln("#1546c2","#ffffff","plain","#ffffff","#1546c2","#ffffff")],["ฟ้าขาวลายตั้ง",ln("#7cc4f4","#ffffff","stripes","#111827","#ffffff","#111827")],["ขาวล้วน",ln("#f8fafc","#c9a227","band","#f8fafc","#f8fafc","#1f2937")],["เขียวขาวขวาง",ln("#0f8a47","#ffffff","hoops","#ffffff","#0f8a47","#111111")],["ดำทอง",ln("#141414","#d4af37","sash","#141414","#d4af37","#d4af37")],["ม่วงครึ่งตัว",ln("#6d28d9","#f472b6","halves","#2e1065","#6d28d9","#ffffff")],["ส้มสายฟ้า",ln("#f97316","#111111","chevron","#111111","#f97316","#ffffff")],["แดงดำลายตั้ง",ln("#c1121f","#111111","stripes","#111111","#111111","#ffffff")],["ชมพูหวาน",ln("#f472b6","#1f2937","plain","#1f2937","#f472b6","#ffffff")],["เทอร์ควอยซ์",ln("#06b6d4","#0f172a","sash","#0f172a","#06b6d4","#ffffff")]],Md=ln("#22c55e","#064e3b","chevron","#064e3b","#22c55e","#ffffff"),Cr=[["shield","โล่"],["round","วงกลม"],["diamond","ข้าวหลามตัด"],["hex","หกเหลี่ยม"],["banner","ธง"]],Ir=[["plain","พื้น"],["stripes","แถบตั้ง"],["halves","ครึ่ง"],["band","คาดขวาง"],["cross","กากบาท"],["quarters","สี่ส่วน"]],Pr=[["ball","ลูกบอล"],["star","ดาว"],["crown","มงกุฎ"],["bolt","สายฟ้า"],["flame","เปลวไฟ"],["mountain","ภูเขา"],["wing","ปีก"],["tower","ป้อมปราการ"],["none","ไม่มี"]],Ms=[{id:"metro",name:"สนามมหานคร",desc:"อัฒจันทร์ 3 ชั้น จุคนเต็ม",seats:"#2347a8",rows:20,sky:"#8fc3f2",back:"city"},{id:"arena",name:"สังเวียนแดงเดือด",desc:"สนามปิดมีหลังคา",seats:"#a8232b",rows:22,sky:"#9ab8d8",back:"roof"},{id:"school",name:"สนามโรงเรียน",desc:"อัฒจันทร์เล็ก ต้นไม้ร่มรื่น",seats:"#8a8f98",rows:6,sky:"#a9d5f5",back:"trees"},{id:"beach",name:"สนามริมทะเล",desc:"ทะเลและต้นมะพร้าว",seats:"#e7a33c",rows:7,sky:"#7fd0f7",back:"sea"},{id:"hill",name:"สนามเชิงเขา",desc:"ภูเขาล้อมรอบ",seats:"#2f7d55",rows:10,sky:"#b7d8ee",back:"hills"},{id:"gym",name:"โรงยิมในร่ม",desc:"เหมาะกับฟุตซอล",seats:"#44506a",rows:8,sky:"#1b2233",back:"gym",indoor:!0}],Sd=[["sunny","แดดจ้า"],["cloudy","เมฆครึ้ม"],["rain","ฝนตก (พื้นลื่น)"],["evening","ยามเย็น"],["night","กลางคืน เปิดไฟ"],["fog","หมอกลง"],["hot","ร้อนจัด (เหนื่อยไว)"]],wd=[["vertical","แถบตั้ง"],["horizontal","แถบนอน"],["checker","ตารางหมากรุก"],["diagonal","แถบเฉียง"],["circles","วงกลมซ้อน"],["plain","หญ้าเรียบ"],["wood","พื้นไม้ (ในร่ม)"],["court","พื้นยางสีน้ำเงิน"]],ja=[["tv","ถ่ายทอดสด"],["wide","มุมกว้าง"],["close","ติดขอบสนาม"],["end","หลังประตู"],["top","มุมสูง"]],Ed=[["easy","ง่าย"],["normal","ปานกลาง"],["hard","ยาก"]],Ze=s=>Math.floor(Math.random()*s),bd=["สมชาย","ธนากร","อนุชา","ปิยะ","วีระ","กิตติ","ณัฐวุฒิ","ภูมิ","ชยุต","ศุภชัย","จักรพงษ์","เอกชัย","ธีระ","พงศกร","วุฒิ","อดิศร","มานพ","สุรชัย"],ng=["อาทิตย์","กล้า","เดชา","ไชยา","บอล","เก่ง","นัท","ต้น","โอ๊ต","แบงค์","ฟลุ๊ค","บาส","เจ","ต่อ","หนึ่ง","ปอนด์","มิกซ์","แม็กซ์"],ig=[1,2,4,5,3,8,6,10,7,9,11,12,13,14,15,16,17,18],sg=["GK","DF","DF","DF","DF","MF","MF","MF","FW","FW","FW","GK","DF","DF","MF","MF","FW","FW"],Tr=18;function Td(s,t){return{name:s,num:ig[t],pos:sg[t],skin:1+Ze(3),hair:Ar[Ze(Ar.length)][0],hairColor:Ze(3),height:.94+Ze(13)/100,build:.92+Ze(20)/100}}function Lr(){return{name:"ทีมของฉัน",en:"MY TEAM",code:"MYT",crest:{shape:"shield",c1:"#d81f26",c2:"#f7e017",pattern:"stripes",icon:"ball",text:"MYT"},kit:{...cn[0][1]},away:{...cn[2][1]},gk:{...Md},formation:{futsal:"1-2-1",seven:"2-3-1",eleven:"4-3-3"},players:bd.map(Td),lineup:bd.map((s,t)=>t)}}function Ad(){let s=Lr(),t=Ze(cn.length);return s.kit={...cn[t][1]},s.away={...cn[(t+4)%cn.length][1]},s.crest={...s.crest,shape:Cr[Ze(5)][0],c1:s.kit.shirt,c2:s.kit.alt,pattern:Ir[Ze(6)][0],icon:Pr[Ze(8)][0]},s}function nc(){let s=[["เสือเมืองย่า","KORAT TIGERS","KRT"],["อินทรีอันดามัน","ANDAMAN EAGLES","ADM"],["ช้างศึกเหนือ","NORTH WARRIORS","NTH"],["ฉลามบางกอก","BANGKOK SHARKS","BKS"],["พยัคฆ์อีสาน","ISAN PANTHERS","ISN"]],t=Lr(),e=s[Ze(s.length)];[t.name,t.en,t.code]=e;let n=1+Ze(cn.length-1);return t.kit={...cn[n][1]},t.away={...cn[(n+4)%cn.length][1]},t.gk={...Md,shirt:"#a21caf",socks:"#a21caf"},t.crest={shape:Cr[Ze(5)][0],c1:t.kit.shirt,c2:t.kit.alt,pattern:Ir[Ze(6)][0],icon:Pr[Ze(8)][0],text:t.code},t.players=ng.map(Td),t}var Fi=(s,t)=>typeof s=="string"&&/^#[0-9a-fA-F]{6}$/.test(s)?s:t,Ya=(s,t,e)=>typeof s=="string"&&s.trim()?s.trim().slice(0,e):t,Er=(s,t,e,n)=>Number.isFinite(+s)?Math.min(n,Math.max(e,+s)):t,bs=(s,t,e)=>t.some(n=>(Array.isArray(n)?n[0]:n)===s)?s:e;function En(s){let t=Lr();if(!s||typeof s!="object")return t;let e=(a,o)=>({shirt:Fi(a?.shirt,o.shirt),alt:Fi(a?.alt,o.alt),pattern:bs(a?.pattern,ec,o.pattern),shorts:Fi(a?.shorts,o.shorts),socks:Fi(a?.socks,o.socks),number:Fi(a?.number,o.number)}),n=t.players.map((a,o)=>{let l=s.players?.[o]||{};return{name:Ya(l.name,a.name,24),num:Math.round(Er(l.num,a.num,0,99)),pos:bs(l.pos,tc,a.pos),skin:Math.round(Er(l.skin,a.skin,0,Bi.length-1)),hair:bs(l.hair,Ar,a.hair),hairColor:Math.round(Er(l.hairColor,a.hairColor,0,Rr.length-1)),height:Er(l.height,a.height,.88,1.14),build:Er(l.build,a.build,.84,1.3)}}),i=Array.isArray(s.lineup)&&s.lineup.length===Tr&&new Set(s.lineup).size===Tr&&s.lineup.every(a=>Number.isInteger(a)&&a>=0&&a<Tr)?[...s.lineup]:t.lineup,r={};for(let a in zi)r[a]=zi[a][s.formation?.[a]]?s.formation[a]:t.formation[a];return{name:Ya(s.name,t.name,28),en:Ya(s.en,t.en,28),code:Ya(s.code,t.code,4).toUpperCase(),crest:{shape:bs(s.crest?.shape,Cr,"shield"),c1:Fi(s.crest?.c1,t.crest.c1),c2:Fi(s.crest?.c2,t.crest.c2),pattern:bs(s.crest?.pattern,Ir,"plain"),icon:bs(s.crest?.icon,Pr,"ball"),text:typeof s.crest?.text=="string"?s.crest.text.slice(0,4):t.crest.text},kit:e(s.kit,t.kit),away:e(s.away,t.away),gk:e(s.gk,t.gk),formation:r,players:n,lineup:i}}var oe={get(s,t){try{let e=localStorage.getItem("fbl_"+s);return e==null?t:JSON.parse(e)}catch{return t}},set(s,t){try{t==null?localStorage.removeItem("fbl_"+s):localStorage.setItem("fbl_"+s,JSON.stringify(t))}catch{}}},Ft=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Rd(s,t,e){let n=(i,r)=>[i*e,r*e];s.beginPath(),t==="round"?s.arc(e/2,e/2,e*.46,0,Math.PI*2):t==="diamond"?(s.moveTo(...n(.5,.03)),s.lineTo(...n(.95,.5)),s.lineTo(...n(.5,.97)),s.lineTo(...n(.05,.5))):t==="hex"?(s.moveTo(...n(.5,.03)),s.lineTo(...n(.91,.26)),s.lineTo(...n(.91,.74)),s.lineTo(...n(.5,.97)),s.lineTo(...n(.09,.74)),s.lineTo(...n(.09,.26))):t==="banner"?(s.moveTo(...n(.1,.06)),s.lineTo(...n(.9,.06)),s.lineTo(...n(.9,.95)),s.lineTo(...n(.5,.78)),s.lineTo(...n(.1,.95))):(s.moveTo(...n(.08,.08)),s.quadraticCurveTo(...n(.5,-.02),...n(.92,.08)),s.lineTo(...n(.9,.55)),s.quadraticCurveTo(...n(.84,.84),...n(.5,.98)),s.quadraticCurveTo(...n(.16,.84),...n(.1,.55))),s.closePath()}function rg(s,t,e,n,i,r,a){s.save(),s.translate(e,n),s.fillStyle=r,s.strokeStyle=a,s.lineWidth=i*.12,s.lineJoin="round";let o=l=>{s.beginPath(),l.forEach(([c,h],u)=>s[u?"lineTo":"moveTo"](c*i,h*i)),s.closePath(),s.stroke(),s.fill()};if(t==="ball"){s.beginPath(),s.arc(0,0,i*.9,0,7),s.fillStyle="#fff",s.stroke(),s.fill(),s.fillStyle="#111";let l=(c,h,u)=>{s.beginPath();for(let d=0;d<5;d++){let p=-Math.PI/2+d*Math.PI*.4;s.lineTo(c+Math.cos(p)*u,h+Math.sin(p)*u)}s.fill()};l(0,0,i*.32);for(let c=0;c<5;c++){let h=Math.PI/2+c*Math.PI*.4;l(Math.cos(h)*i*.66,Math.sin(h)*i*.66,i*.18)}}else if(t==="star")o(Array.from({length:10},(l,c)=>{let h=-Math.PI/2+c*Math.PI/5,u=c%2?.42:1;return[Math.cos(h)*u,Math.sin(h)*u]}));else if(t==="crown")o([[-.95,.6],[-.95,-.55],[-.42,-.05],[0,-.85],[.42,-.05],[.95,-.55],[.95,.6]]);else if(t==="bolt")o([[.2,-1],[-.6,.12],[-.08,.12],[-.25,1],[.62,-.18],[.08,-.18],[.5,-1]]);else if(t==="flame")s.beginPath(),s.moveTo(0,-i),s.bezierCurveTo(i*.1,-i*.4,i*.9,-i*.2,i*.7,i*.45),s.bezierCurveTo(i*.5,i*1.1,-i*.5,i*1.1,-i*.7,i*.45),s.bezierCurveTo(-i*.85,-i*.1,-i*.3,-i*.1,-i*.35,-i*.5),s.bezierCurveTo(-i*.1,-i*.3,-i*.15,-i*.7,0,-i),s.stroke(),s.fill();else if(t==="mountain")o([[-1,.7],[-.4,-.35],[-.12,.1],[.25,-.75],[1,.7]]);else if(t==="wing")for(let l=0;l<4;l++)o([[-.95+l*.15,-.7+l*.38],[.95-l*.2,-.55+l*.32],[-.55+l*.2,-.32+l*.34]]);else t==="tower"&&o([[-.7,.85],[-.6,-.3],[-.85,-.3],[-.85,-.85],[-.5,-.85],[-.5,-.6],[-.18,-.6],[-.18,-.85],[.18,-.85],[.18,-.6],[.5,-.6],[.5,-.85],[.85,-.85],[.85,-.3],[.6,-.3],[.7,.85]]);s.restore()}function Dr(s,t,e){if(s.save(),s.clearRect(0,0,e,e),Rd(s,t.shape,e),s.save(),s.clip(),s.fillStyle=t.c1,s.fillRect(0,0,e,e),s.fillStyle=t.c2,t.pattern==="stripes")for(let i=1;i<7;i+=2)s.fillRect(i*e/7,0,e/7,e);else t.pattern==="halves"?s.fillRect(e/2,0,e/2,e):t.pattern==="band"?s.fillRect(0,e*.36,e,e*.28):t.pattern==="cross"?(s.fillRect(e*.4,0,e*.2,e),s.fillRect(0,e*.36,e,e*.2)):t.pattern==="quarters"&&(s.fillRect(e/2,0,e/2,e/2),s.fillRect(0,e/2,e/2,e/2));s.restore(),Rd(s,t.shape,e),s.lineWidth=e*.055,s.strokeStyle="#fff",s.stroke(),s.lineWidth=e*.018,s.strokeStyle="#111827",s.stroke();let n=!!t.text;if(t.icon!=="none"&&rg(s,t.icon,e/2,e*(n?.42:.48),e*.21,"#fff","#111827"),n){s.font=`900 ${e*(t.icon==="none"?.28:.17)}px system-ui, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.lineWidth=e*.045,s.strokeStyle="#111827",s.fillStyle="#fff";let i=e*(t.icon==="none"?.48:.71);s.strokeText(t.text,e/2,i,e*.7),s.fillText(t.text,e/2,i,e*.7)}s.restore()}var ic=new Map;function Fe(s,t=96){let e=JSON.stringify(s)+t;if(!ic.has(e)){let n=document.createElement("canvas");n.width=n.height=t,Dr(n.getContext("2d"),s,t),ic.set(e,n.toDataURL())}return ic.get(e)}var Vt=1/60,St={RUN:0,KICK:1,SLIDE:2,FALL:3,DIVE:4,CHEER:5,JOCKEY:6,HOLD:7,STAND:8},Ja={1:.32,2:.75,3:1,4:.95,8:.35},Ka=9.8,hn=.11,he=(s,t,e)=>s<t?t:s>e?e:s,yt=Math.hypot,qt=Math.random,Tn=()=>(qt()+qt()+qt()-1.5)*1.15,un=s=>Math.round(s*100)/100,Cd=()=>({poss:0,shots:0,on:0,off:0,passes:0,passOk:0,tackles:0,fouls:0,corners:0,saves:0}),Za=class{constructor(t){this.cfg=t,this.f=xe[t.format],this.teams=t.teams,this.halfLen=t.halfLen,this.wet=t.weather==="rain",this.fatigue=t.weather==="hot"?1.6:1,this.fric=this.wet?3.3:4.6,this.skill={easy:.78,normal:1,hard:1.2}[t.difficulty]||1,this.humans=new Map,this.ready=new Set,this.t=0,this.phaseT=0,this.clock=0,this.half=1,this.score=[0,0],this.events=[],this.seq=1,this.stats=[Cd(),Cd()],this.used=[new Set,new Set],this.subsDone=[0,0],this.pending=[],this.ball={x:0,y:hn,z:0,vx:0,vy:0,vz:0,owner:-1},this.lastTouch=0,this.passTarget=-1,this.passFrom=null,this.shot=null,this.set=null,this.so=null,this.players=[];let e=this.f.n;for(let n=0;n<2;n++){let i=this.teams[n],r=zi[t.format][i.formation[t.format]];for(let a=0;a<e;a++){let[o,l,c]=r[a];this.players.push({i:this.players.length,side:n,slot:a,pid:i.lineup[a],role:c,bx:o,bz:l,x:0,z:0,vx:0,vz:0,wx:0,wz:0,dir:0,stam:1,cap:1,anim:0,at:0,cd:0,stun:0,think:qt()*.4,hold:0,react:null,run:null,dashing:!1,slid:!1})}}for(let n of t.humans||[])this.addHuman(n.id,n.side);t.mode==="shootout"?this.startShootout():this.kickoff(0)}addHuman(t,e){let n={id:t,side:e,pi:-1,mx:0,mz:0,dash:!1,press:!1,mu:!1,last:0,buffer:null};this.humans.set(t,n),n.pi=this.freeMate(e)}removeHuman(t){this.humans.delete(t),this.ready.delete(t)}hasHuman(t){for(let e of this.humans.values())if(e.side===t)return!0;return!1}aiSkill(t){return this.hasHuman(t)?1:this.skill}ctrlOf(t){for(let e of this.humans.values())if(e.pi===t)return e;return null}freeMate(t){let e=this.ball,n=this.players.filter(i=>i.side===t&&!this.ctrlOf(i.i)).sort((i,r)=>(i.slot===0)-(r.slot===0)||yt(i.x-e.x,i.z-e.z)-yt(r.x-e.x,r.z-e.z)||r.slot-i.slot);return n.length?n[0].i:this.players.find(i=>i.side===t).i}setInput(t,e){let n=this.humans.get(t);if(!n||!e)return;let i=+e.mx||0,r=+e.mz||0,a=yt(i,r);a>1&&(i/=a,r/=a),n.mx=i,n.mz=r,n.dash=!!e.d,n.press=!!e.p,n.mu=!!e.mu;for(let o of e.acts||[])o&&o.n>n.last&&(n.last=o.n,this.act(n,o))}markReady(t){this.ready.add(t)}allReady(){for(let t of this.humans.keys())if(!this.ready.has(t))return!1;return!0}emit(t,e={}){this.events.push({id:this.seq++,t:un(this.t),k:t,...e})}dirX(t){return(t===0?1:-1)*(this.half===1?1:-1)}setPhase(t){this.ph=t,this.phaseT=0,t!=="play"&&this.applySubs()}step(){this.t+=Vt,this.phaseT+=Vt,this.events.length&&this.events[0].t<this.t-3&&this.events.shift();let t=this.ph;if(t==="play")this.clock+=Vt,this.world(),this.ph==="play"&&this.checkClock();else if(t==="kickoff"||t==="set")this.stepSet();else if(t==="goal"){this.ballPhysics();for(let e of this.players){let n=this.dirX(e.side);if(e.side===this.scorerSide&&e.slot){let i=this.players[this.scorer];this.moveTo(e,i.x+Math.sin(e.i*2)*2,i.z+Math.cos(e.i*2)*2,this.f.speed*.8),e.anim=St.CHEER}else this.moveTo(e,e.x-n*3,e.z,1.5);this.move(e)}this.phaseT>2.8&&(this.ready.clear(),this.setPhase("replay"))}else t==="replay"?(this.phaseT>9||this.phaseT>.5&&this.humans.size&&this.allReady())&&(this.ready.clear(),this.kickoff(this.koSide)):t==="halftime"?(this.phaseT>150||this.phaseT>1&&this.allReady()&&(this.humans.size||this.phaseT>6))&&(this.ready.clear(),this.half=2,this.clock=0,this.kickoff(1)):(t==="so_aim"||t==="so_fly")&&this.stepShootout();if(t!=="play")for(let e of this.players)e.anim&&Ja[e.anim]&&(e.at+=t==="so_aim"||t==="so_fly"||t==="goal"?0:Vt,e.at>Ja[e.anim]&&(e.anim=0))}checkClock(){if(this.clock<this.halfLen)return;let t=this.ball;Math.abs(t.x)>this.f.L/2-this.f.areaD&&t.owner<0&&this.clock<this.halfLen+3||(this.emit("whistle",{n:this.half===1?2:3}),this.ready.clear(),this.half===1?this.setPhase("halftime"):this.cfg.cup&&this.score[0]===this.score[1]?this.startShootout():this.setPhase("full"))}world(){this.computeRoles();for(let a of this.players){let o=this.ctrlOf(a.i);a.cd=Math.max(0,a.cd-Vt),!(a.stun>0||a.anim===St.SLIDE||a.anim===St.DIVE)&&(o?this.humanPlayer(a,o):this.aiPlayer(a))}for(let a of this.players)this.move(a);this.separate();let t=this.ball,e=t.x,n=t.y,i=t.z;if(this.ballPhysics(),this.checkLines(e,n,i))return;t.owner<0?this.possession(e,i):this.contest();let r=t.owner>=0?this.players[t.owner].side:this.players[this.lastTouch].side;this.stats[r].poss+=Vt}speedOf(t,e){let n=e&&t.stam>.06?this.f.sprint:this.f.speed,i=this.teams[t.side].players[t.pid],r=this.hasHuman(t.side)?1:.9+this.skill*.1;return n*(.72+.28*t.stam)*(this.ball.owner===t.i?.9:1)*(1.08-i.build*.08)*r}moveTo(t,e,n,i){let r=e-t.x,a=n-t.z,o=yt(r,a);if(o<.35){t.wx=t.wz=0;return}let l=Math.min(i,o*3);t.wx=r/o*l,t.wz=a/o*l}move(t){if(t.anim&&Ja[t.anim]?(t.at+=Vt,t.at>Ja[t.anim]&&((t.anim===St.SLIDE||t.anim===St.DIVE)&&(t.stun=.25),t.anim=0)):t.at+=Vt,t.anim===St.SLIDE)t.vx*=1-Vt*1.9,t.vz*=1-Vt*1.9,this.slideContact(t);else if(t.anim===St.DIVE)t.vx*=1-Vt*1.2,t.vz*=1-Vt*1.2;else if(t.stun>0)t.stun-=Vt,t.vx*=1-Vt*6,t.vz*=1-Vt*6;else{let i=Math.min(1,Vt*8);t.vx+=(t.wx-t.vx)*i,t.vz+=(t.wz-t.vz)*i,yt(t.vx,t.vz)>.6&&t.anim!==St.JOCKEY&&t.anim!==St.KICK&&(t.dir=Math.atan2(t.vx,t.vz))}t.x=he(t.x+t.vx*Vt,-this.f.L/2-1.5,this.f.L/2+1.5),t.z=he(t.z+t.vz*Vt,-this.f.W/2-1.5,this.f.W/2+1.5);let e=yt(t.vx,t.vz),n=t.dashing&&e>this.f.speed*.8&&this.ph==="play";this.ph==="play"&&(t.stam+=Vt*(n?-.045*this.fatigue:e>2?-.002*this.fatigue:.03),t.cap=Math.max(.42,t.cap-Vt*(n?.9:e>2?.32:.05)*this.fatigue/(this.halfLen*2))),t.stam=he(t.stam,0,t.cap)}separate(){let t=this.players;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let i=t[e],r=t[n],a=r.x-i.x,o=r.z-i.z,l=a*a+o*o;if(l>.36||l<1e-6||i.anim===St.DIVE||r.anim===St.DIVE)continue;let c=Math.sqrt(l),h=(.6-c)/2;i.x-=a/c*h,i.z-=o/c*h,r.x+=a/c*h,r.z+=o/c*h}}ballPhysics(){let t=this.ball,e=this.f.L/2,n=this.f.goalW/2;if(t.owner>=0){let r=this.players[t.owner],a=Math.sin(r.dir),o=Math.cos(r.dir),l=r.anim===St.HOLD,c=yt(r.vx,r.vz),h=l?.28:.5+c*.035+(r.dashing&&c>3?Math.abs(Math.sin(this.t*6))*.45:0),u=Math.min(1,Vt*20);t.x+=(r.x+a*h-t.x)*u,t.z+=(r.z+o*h-t.z)*u,t.y=l?this.set?.type==="throwin"&&this.ph==="set"?1.95:1.05:hn,l&&this.ph==="play"&&(t.x=he(t.x,-e+.05,e-.05)),t.vx=r.vx,t.vz=r.vz,t.vy=0;return}let i=t.x;if(t.vy-=Ka*Vt,t.x+=t.vx*Vt,t.y+=t.vy*Vt,t.z+=t.vz*Vt,t.y<hn&&(t.y=hn,t.vy<-1.4?(t.vy=-t.vy*(this.wet?.48:.56),t.vx*=.86,t.vz*=.86):t.vy=0),t.y<hn+.02){let r=yt(t.vx,t.vz),a=Math.max(0,r-this.fric*Vt);r>0&&(t.vx*=a/r,t.vz*=a/r)}else{let r=1-Vt*.12;t.vx*=r,t.vz*=r}if(Math.abs(i)<e&&Math.abs(t.x)>=e){let r=Math.abs(t.z),a=this.f.goalH,o=Math.sign(t.x);Math.abs(r-n)<.17&&t.y<a+.1?(t.x=o*(e-.05),t.vx*=-.55,t.vz+=Math.sign(r-n||1)*Math.sign(t.z)*3,this.emit("post")):r<n&&Math.abs(t.y-a)<.15&&(t.x=o*(e-.05),t.vx*=-.5,t.vy=t.y>a?3:-3,this.emit("post"))}(this.ph==="goal"||this.ph==="so_fly")&&(Math.abs(t.x)>e+1.5&&Math.abs(t.z)<n+.3&&(t.x=Math.sign(t.x)*(e+1.5),t.vx*=-.1,t.vz*=.3),Math.abs(t.x)>e+.2&&Math.abs(i)>e&&Math.abs(t.z)>n-.1&&Math.abs(t.z)<n+.4&&(t.z=Math.sign(t.z)*(n-.1),t.vz*=-.2))}checkLines(t,e,n){let i=this.ball,r=this.f.L/2,a=this.f.W/2,o=this.f.goalW/2;if(Math.abs(i.x)>r+hn){let l=Math.sign(i.x),c=i.x!==t&&Math.abs(t)<r+hn?(l*(r+hn)-t)/(i.x-t):1,h=n+(i.z-n)*c,u=e+(i.y-e)*c,d=this.dirX(0)===l?0:1;if(Math.abs(h)<o&&u<this.f.goalH)return this.goal(d),!0;let p=this.players[this.lastTouch].side;return this.shot=null,p===d?this.setPiece("goalkick",1-d,l*(r-this.f.areaD*.35),Math.sign(h||1)*this.f.areaW*.16):(this.stats[d].corners++,this.setPiece("corner",d,l*(r-.15),Math.sign(h||1)*(a-.15))),!0}if(Math.abs(i.z)>a+hn){let l=1-this.players[this.lastTouch].side;return this.setPiece("throwin",l,he(i.x,-r+1,r-1),Math.sign(i.z)*a),!0}return!1}goal(t){this.score[t]++;let e=this.players[this.lastTouch],n=e.side!==t;n?this.scorer=this.players.find(r=>r.side===t&&r.slot===this.f.n-1).i:this.scorer=e.i,this.scorerSide=t,this.koSide=1-t,!this.shot||this.shot.side!==t?(this.stats[t].shots++,this.stats[t].on++):this.shot.on||(this.stats[t].off--,this.stats[t].on++),this.shot=null;let i=this.teams[e.side].players[e.pid];this.emit("goal",{side:t,name:i.name,num:i.num,own:n,min:this.minute()}),this.ball.owner=-1,this.setPhase("goal")}minute(){return Math.min(this.f.clockMin*this.half,Math.floor((this.half-1+this.clock/this.halfLen)*this.f.clockMin)+1)}inOwnArea(t,e=t.x,n=t.z){let i=this.dirX(t.side);return e*i<-this.f.L/2+this.f.areaD&&Math.abs(n)<this.f.areaW/2}possession(t,e){let n=this.ball,i=null,r=9,a=n.x-t,o=n.z-e,l=a*a+o*o;for(let h of this.players){if(h.cd>0||h.stun>0&&h.anim!==St.DIVE||h.anim===St.FALL||h.anim===St.SLIDE)continue;let u=h.slot===0&&this.inOwnArea(h),d=u?h.anim===St.DIVE?1.3:.9:.68;if(this.passTarget===h.i&&(d=1.05),n.y>(u?this.f.goalH+.35:1.5))continue;let p=l>1e-6?he(((h.x-t)*a+(h.z-e)*o)/l,0,1):1,m=yt(t+a*p-h.x,e+o*p-h.z);m<d&&m<r&&(i=h,r=m)}if(!i)return;let c=yt(n.vx-i.vx,n.vz-i.vz);if(i.slot===0&&this.inOwnArea(i)){if(c>8&&this.shot&&this.shot.side!==i.side&&(this.stats[i.side].saves++,this.emit("save",{side:i.side}),this.shot=null,c>15&&qt()<.55)){this.deflect(i,.3,8);return}this.gain(i);return}if(c>17&&qt()<.6&&this.passTarget!==i.i){this.deflect(i,.35,3);return}this.gain(i)}deflect(t,e,n){let i=this.ball;i.vx=-i.vx*e,i.vz=i.vz*e+(Math.sign(i.z-t.z)||1)*n*(.5+qt()),i.vy=1.5+qt()*3,t.cd=.35,this.lastTouch=t.i,this.passTarget=-1,this.passFrom=null,this.emit("kick",{v:10})}gain(t){let e=this.ball;e.owner=t.i,this.lastTouch=t.i,this.passTarget=-1,this.shot=null,this.passFrom&&this.passFrom.side===t.side&&this.passFrom.pi!==t.i&&this.stats[t.side].passOk++,t.think=.35+qt()*.35,t.slot===0&&this.inOwnArea(t)&&(t.anim=St.HOLD,t.hold=0,t.dir=Math.atan2(this.dirX(t.side),0),t.vx=t.vz=0),this.giveControl(t),this.passFrom=null}giveControl(t){if(this.ctrlOf(t.i))return;let e=[...this.humans.values()].filter(i=>i.side===t.side);if(!e.length)return;let n=this.passFrom&&e.find(i=>i.id===this.passFrom.by);n||(e.sort((i,r)=>yt(this.players[i.pi].x-t.x,this.players[i.pi].z-t.z)-yt(this.players[r.pi].x-t.x,this.players[r.pi].z-t.z)),n=e[0]),n.pi=t.i}contest(){let t=this.ball,e=this.players[t.owner];if(e.anim!==St.HOLD)for(let n of this.players){if(n.side===e.side||n.cd>0||n.stun>0||n.anim===St.SLIDE||n.anim===St.FALL||yt(n.x-t.x,n.z-t.z)>.95)continue;let i=this.ctrlOf(n.i),r=.8;if(n.anim===St.JOCKEY?r*=2.3:i?.press&&(r*=1.35),e.dashing&&(r*=1.5),Math.sin(e.dir)*(n.x-e.x)+Math.cos(e.dir)*(n.z-e.z)<-.15&&(r*=.35),r*=this.aiSkill(n.side)*(1+(1-e.stam)*.5),qt()<r*Vt){e.cd=.55,e.stun=.14,n.cd=.1,this.stats[n.side].tackles++,this.gain(n);return}}}slideContact(t){if(t.slid)return;let e=this.ball,n=Math.sin(t.dir),i=Math.cos(t.dir);if(e.y<.8&&yt(t.x+n*.5-e.x,t.z+i*.5-e.z)<.9){let r=e.owner>=0?this.players[e.owner]:null;if(r&&r.side===t.side)return;if(r){if(r.anim===St.HOLD)return;r.cd=.8,r.stun=.45,this.stats[t.side].tackles++}e.owner=-1,e.vx=n*8+Tn()*2,e.vz=i*8+Tn()*2,e.vy=1,t.slid=!0,t.cd=.35,this.lastTouch=t.i,this.passTarget=-1,this.passFrom=null,this.emit("kick",{v:12});return}for(let r of this.players){if(r.side===t.side||r.anim===St.FALL||yt(r.x-t.x,r.z-t.z)>.8)continue;t.slid=!0;let a=Math.sin(r.dir)*(t.x-r.x)+Math.cos(r.dir)*(t.z-r.z)<0;(e.owner===r.i||a)&&this.foul(t,r);return}}foul(t,e){this.stats[t.side].fouls++,e.anim=St.FALL,e.at=0,e.stun=.9,this.emit("foul",{side:t.side});let n=this.f.L/2;this.inOwnArea(t,e.x,e.z)?this.setPiece("penalty",e.side,this.dirX(e.side)*(n-this.f.spot),0):this.setPiece("freekick",e.side,he(e.x,-n+1,n-1),he(e.z,-this.f.W/2+1,this.f.W/2-1))}act(t,e){if(this.ph==="kickoff"||this.ph==="set"){t.pi===this.set.taker&&this.phaseT>.4&&e.k!=="switch"&&e.k!=="tackle"&&this.takeSet(t,e);return}if(this.ph==="so_aim"){this.soAct(t,e);return}if(this.ph!=="play")return;let n=this.players[t.pi],i=this.ball;if(e.k==="switch"){i.owner!==n.i&&this.switchPlayer(t);return}if(e.k==="tackle"){this.tackle(n,t);return}n.stun>0||(i.owner===n.i?this.kickAct(n,t,e):i.owner<0&&i.y<1.3&&n.cd<=0&&yt(i.x-n.x,i.z-n.z)<1.1?(this.gain(n),this.kickAct(n,t,e)):t.buffer={a:e,until:this.t+.7})}switchPlayer(t){let e=this.ball,n=e.x+e.vx*.4,i=e.z+e.vz*.4,r=this.players.filter(a=>a.side===t.side&&!this.ctrlOf(a.i)&&(a.slot>0||this.inOwnArea(a,e.x,e.z))).sort((a,o)=>yt(a.x-n,a.z-i)-yt(o.x-n,o.z-i));r.length&&(t.pi=r[0].i)}tackle(t,e){if(t.stun>0||t.anim===St.SLIDE||t.anim===St.STAND||t.cd>0)return;let n=this.ball,i=yt(n.x-t.x,n.z-t.z);i<5?t.dir=Math.atan2(n.x+n.vx*.12-t.x,n.z+n.vz*.12-t.z):yt(e.mx,e.mz)>.2&&(t.dir=Math.atan2(e.mx,e.mz));let r=Math.sin(t.dir),a=Math.cos(t.dir);if(i<1.5&&!e.dash){t.anim=St.STAND,t.at=0,t.vx=r*3,t.vz=a*3;let o=n.owner>=0?this.players[n.owner]:null;o&&o.side!==t.side&&o.anim!==St.HOLD&&qt()<.55?(o.cd=.6,o.stun=.2,this.stats[t.side].tackles++,this.gain(t)):t.cd=.45}else t.anim=St.SLIDE,t.at=0,t.slid=!1,t.vx=r*this.f.sprint*1.15,t.vz=a*this.f.sprint*1.15}kickAct(t,e,n){e.buffer=null;let i=he(+n.pw||0,0,1);n.k==="shoot"?this.shoot(t,e,i,!!n.sw):this.pass(t,e,{through:n.k==="through",lob:!!n.sw,power:i})}aimOf(t,e){if(e&&yt(e.mx,e.mz)>.2){let n=yt(e.mx,e.mz);return[e.mx/n,e.mz/n]}return[Math.sin(t.dir),Math.cos(t.dir)]}laneBlock(t,e){let n=0,i=e.x-t.x,r=e.z-t.z,a=i*i+r*r||1;for(let o of this.players){if(o.side===t.side)continue;let l=((o.x-t.x)*i+(o.z-t.z)*r)/a;l>.1&&l<1&&yt(t.x+i*l-o.x,t.z+r*l-o.z)<1.5&&n++}return n}pickMate(t,e,n,i){let r=null,a=-1e9,o=this.dirX(t.side),l=this.f.L*.16;for(let c of this.players){if(c.side!==t.side||c===t)continue;let h=c.x-t.x,u=c.z-t.z,d=yt(h,u);if(d<2)continue;let p=(h*e+u*n)/d,m=p*3.2-Math.abs(d-l)/(l*2.2)-this.laneBlock(t,c)*.7+h*o/this.f.L*(i?2:.5);p<.2&&(m-=2),c.slot===0&&(m-=1.2),m>a&&(a=m,r=c)}return r}pass(t,e,{through:n=!1,lob:i=!1,power:r=0,aim:a=null}={}){let[o,l]=a||this.aimOf(t,e),c=this.pickMate(t,o,l,n),h=this.dirX(t.side),u=this.f.L/2,d=this.f.W/2,p=t.x+o*12,m=t.z+l*12;if(c){let _=yt(c.x-t.x,c.z-t.z),g=_/15;if(p=c.x+c.vx*g*.8,m=c.z+c.vz*g*.8,n){let f=this.f.L*.075+r*5;p=he(p+h*f,-u+2,u-2),c.run={x:p,z:m,until:this.t+2.2}}this.passTarget=c.i}p=he(p,-u+.5,u-.5),m=he(m,-d+.5,d-.5),this.stats[t.side].passes++,this.passFrom={side:t.side,pi:t.i,by:e?.id},this.sendBall(t,p,m,i,r),c&&e&&!this.ctrlOf(c.i)&&(e.pi=c.i)}sendBall(t,e,n,i,r){let a=this.ball,o=e-a.x,l=n-a.z,c=yt(o,l)||1,h=(.02+(1-t.stam)*.06+(this.wet?.02:0)+(t.dashing?.02:0))/this.aiSkill(t.side),u=Tn()*h,d=Math.cos(u),p=Math.sin(u);[o,l]=[o*d-l*p,o*p+l*d];let m,_=0,g;if(i){let f=.55+c/34;m=o/f*.94,g=l/f*.94,_=Ka*f/2}else{let f=he(Math.sqrt(30+2*this.fric*c)*(1+r*.3),7,32);m=o/c*f,g=l/c*f}this.kick(t,m,_,g)}kick(t,e,n,i){let r=this.ball;r.owner=-1,r.y>.5?r.y=Math.min(r.y,1.8):r.y=hn+.01,r.vx=e,r.vy=n,r.vz=i,t.cd=.4,t.anim=St.KICK,t.at=0,t.dir=Math.atan2(e,i);let a=yt(e,i)||1;for(let o of this.players){if(o.side===t.side||o.slot===0)continue;let l=o.x-r.x,c=o.z-r.z,h=yt(l,c);h<1.8&&(l*e+c*i)/(a*(h||1))<.88&&(o.cd=Math.max(o.cd,.32))}this.lastTouch=t.i,this.emit("kick",{v:Math.round(yt(e,n,i))})}shoot(t,e,n,i){let r=this.ball,a=this.dirX(t.side),o=a*this.f.L/2,l=this.f.goalW/2,c=this.f.goalH,h;e&&Math.abs(e.mz)>.15?h=he(e.mz*l*1.25,-l+.3,l-.3):h=(this.players[(1-t.side)*this.f.n].z>0?-1:1)*l*(.45+qt()*.4);let u=yt(o-r.x,h-r.z)||1,d=0;for(let v of this.players)v.side!==t.side&&v.slot&&(d=Math.max(d,1-yt(v.x-t.x,v.z-t.z)/2.2));let p=l/3.66*.4+.75,m=(.28+u*.045+d*.8+(1-t.stam)*.5+(n>.9?.8:0)+(this.wet?.12:0))*p/this.aiSkill(t.side),_=h+Tn()*m,g=Math.max(.12,i?c*.78+Tn()*m*.3:.25+n*n*c*.72+Tn()*m*.6),f=i?11+n*7:(15+n*16)*(this.f.n===5?.85:1),x=u/f,y=Math.abs(_)<l&&g<c;this.stats[t.side].shots++,this.stats[t.side][y?"on":"off"]++,this.emit("shot",{side:t.side,on:y}),this.passTarget=-1,this.passFrom=null,this.kick(t,(o-r.x)/x,(g-r.y)/x+Ka*x/2,(_-r.z)/x),this.shot={side:t.side,on:y}}intercept(t){let e=this.ball,n=e.x,i=e.z,r=e.vx,a=e.vz,o=this.speedOf(t,!0);for(let l=0;l<3&&!(yt(n-t.x,i-t.z)/o<=l+.05);l+=.1){n+=r*.1,i+=a*.1;let c=yt(r,a),h=Math.max(0,c-this.fric*.1);c>0&&(r*=h/c,a*=h/c)}return[he(n,-this.f.L/2,this.f.L/2),he(i,-this.f.W/2,this.f.W/2)]}computeRoles(){let t=this.ball,e=t.owner>=0?this.players[t.owner]:null;this.roles=[{},{}];for(let n=0;n<2;n++){let i=e?e.x:t.x+t.vx*.35,r=e?e.z:t.z+t.vz*.35,a=this.players.filter(o=>o.side===n&&o.slot&&o.stun<=0).sort((o,l)=>yt(o.x-i,o.z-r)-yt(l.x-i,l.z-r));this.roles[n]={first:a[0]?.i,second:a[1]?.i,press:[...this.humans.values()].some(o=>o.side===n&&o.press)}}}formationPos(t,e){let n=this.dirX(t.side),i=this.f.L/2,r=this.f.W/2,a=this.ball.x*n,o=t.bx*i*.6+a*.52+(e?i*.24:-i*.06);t.role==="DF"&&(o=Math.min(o,i*(e?.3:.05))),t.role==="FW"&&(o=Math.max(o,-i*.42)),o=he(o,-i+2.5,i-5);let l=t.bz*n*r*(e?.86:.64)+this.ball.z*(e?.14:.36);return[o*n,he(l,-r+1,r-1)]}aiPlayer(t){let e=this.ball;if(t.dashing=!1,e.owner===t.i)return this.aiCarrier(t);if(t.slot===0)return this.aiKeeper(t);let n=e.owner>=0?this.players[e.owner]:null,i=this.roles[t.side],r=(n?n.side:this.players[this.lastTouch].side)===t.side,[a,o]=this.formationPos(t,r),l=this.f.speed*.72,c=!1;if(t.anim===St.JOCKEY&&(t.anim=0),!n)(this.passTarget===t.i||i.first===t.i&&this.passTarget<0||i.first===t.i&&this.players[this.passTarget]?.side!==t.side)&&([a,o]=this.intercept(t),c=!0);else if(n.side!==t.side){let h=this.ctrlOf(i.first);if(i.first===t.i||i.second===t.i&&(i.press||h)){let d=-this.dirX(t.side)*this.f.L/2,p=yt(d-n.x,n.z)||1,m=yt(n.x-t.x,n.z-t.z)<2?.25:1.1;a=n.x+(d-n.x)/p*m,o=n.z-n.z/p*m,c=yt(n.x-t.x,n.z-t.z)>4&&!r,l=this.f.speed*(.86+this.aiSkill(t.side)*.08);let _=yt(n.x-t.x,n.z-t.z);i.first===t.i&&_>.9&&_<2.4&&n.anim!==St.HOLD&&qt()<.22*this.aiSkill(t.side)*Vt&&this.tackle(t,{mx:0,mz:0,dash:qt()<.5})}else if(t.role==="DF"||t.role==="MF"){let d=null,p=this.f.L*.14;for(let m of this.players)if(m.side!==t.side&&m.slot&&m!==n){let _=yt(m.x-a,m.z-o);_<p&&(p=_,d=m)}d&&(a=d.x-this.dirX(t.side)*1.4,o=d.z*.93,l=this.f.speed*.88)}}else t.run&&this.t<t.run.until&&(a=t.run.x,o=t.run.z,c=!0);c?(t.dashing=t.stam>.25,l=this.speedOf(t,t.dashing)):l=Math.min(l,this.speedOf(t,!1))*(yt(a-t.x,o-t.z)>8?1.25:1),this.moveTo(t,a,o,l),yt(t.vx,t.vz)<.6&&(t.dir=Math.atan2(e.x-t.x,e.z-t.z))}aiCarrier(t){let e=this.ball,n=this.dirX(t.side),i=n*this.f.L/2,r=this.aiSkill(t.side);if(t.anim===St.HOLD){t.hold+=Vt,t.wx=t.wz=0,t.hold>1.5&&(t.anim=0,this.pass(t,null,{aim:[n,(qt()-.5)*1.4],lob:qt()<.5}));return}let a=null,o=99;for(let y of this.players)if(y.side!==t.side){let v=yt(y.x-t.x,y.z-t.z);v<o&&(o=v,a=y)}let l=yt(i-t.x,t.z),c=i-t.x,h=-t.z*.8,u=yt(c,h)||1;if(c/=u,h/=u,a&&o<5&&(a.x-t.x)*c+(a.z-t.z)*h>0){let y=(a.x-t.x)*-h+(a.z-t.z)*c>0?-1:1,v=(5-o)/4;[c,h]=[c-h*y*v,h+c*y*v]}Math.abs(t.z+h*3)>this.f.W/2-1&&(h=-h);let d=yt(c,h)||1;t.dashing=o>6&&t.stam>.4&&l>this.f.range;let p=this.speedOf(t,t.dashing);if(t.wx=c/d*p,t.wz=h/d*p,t.think-=Vt,t.think>0)return;if(t.think=(.22+qt()*.28)/r,t.x*n>this.f.L*.08&&l<this.f.range&&Math.abs(t.z)<this.f.areaW*.6&&(l<this.f.range*(this.f.n===5?.5:.62)||qt()<(this.f.n===5?.16:.45)))return this.shoot(t,null,.4+qt()*.42,!1);let _=t.x*n<-this.f.L*.15,g=[n*.8,(qt()-.5)*1.6],f=this.pickMate(t,g[0],g[1],!1),x=f&&!this.laneBlock(t,f);if(o<2.6&&qt()<(x?.65:.15)||_&&x&&qt()<.4||t.slot===0)return this.pass(t,null,{aim:g});qt()<.08&&this.pass(t,null,{aim:[n,(qt()-.5)*.8],through:!0})}aiKeeper(t){let e=this.ball,n=this.dirX(t.side),i=-n*this.f.L/2,r=this.f.goalW/2;if(t.anim===St.JOCKEY&&(t.anim=0),e.owner<0&&e.vx*-n>7){let h=(t.x-e.x)/e.vx;if(h<0&&(h=(i-e.x)/e.vx),h>0&&h<1.5){let u=e.z+e.vz*h;if(Math.abs(u)<r+1.3){if(t.react==null&&(t.react=this.t+(.17+qt()*.16)/this.aiSkill(t.side)),t.wx=t.wz=0,this.t>=t.react){let d=u-t.z;Math.abs(d)>.7&&h<.55?(t.anim=St.DIVE,t.at=0,t.vz=Math.sign(d)*Math.min(this.f.n===5?4.5:7,Math.abs(d)/Math.max(h,.18)),t.vx=0,t.dir=Math.atan2(n,0)):this.moveTo(t,t.x,u,this.f.speed)}return}}}else t.react=null;let a=yt(e.x-i,e.z),o,l,c=e.owner>=0?this.players[e.owner]:null;if(!c&&yt(e.vx,e.vz)<9&&this.inOwnArea(t,e.x,e.z)||c&&c.side!==t.side&&a<this.f.areaD*.5)o=e.x,l=e.z,t.dashing=!0;else{let h=he(a*.13,.7,this.f.areaD*.42);o=i+(e.x-i)/(a||1)*h,l=he(e.z/(a||1)*h*1.6,-r*.8,r*.8)}this.moveTo(t,o,l,this.speedOf(t,t.dashing)),yt(t.vx,t.vz)<1.5&&(t.dir=Math.atan2(e.x-t.x,e.z-t.z))}humanPlayer(t,e){let n=this.ball,i=n.owner>=0?this.players[n.owner]:null,r=yt(e.mx,e.mz);if(t.dashing=e.dash,e.buffer&&this.t>e.buffer.until&&(e.buffer=null),e.buffer&&n.owner===t.i){this.kickAct(t,e,e.buffer.a);return}if(t.anim===St.HOLD&&n.owner===t.i){if(t.hold+=Vt,t.hold>7){t.anim=0,this.pass(t,e,{lob:!0});return}this.inOwnArea(t)||(t.anim=0)}let a=i&&i.side!==t.side;if(e.mu&&a){let l=-this.dirX(t.side)*this.f.L/2,c=yt(l-i.x,i.z)||1;this.moveTo(t,i.x+(l-i.x)/c*1.05+e.mx,i.z-i.z/c*1.05+e.mz,this.speedOf(t,e.dash)*.97),(t.anim===0||t.anim===St.JOCKEY)&&(t.anim=St.JOCKEY,t.dir=Math.atan2(i.x-t.x,i.z-t.z));return}if(t.anim===St.JOCKEY&&(t.anim=0),r<.15){if(a&&e.press)return this.moveTo(t,i.x+i.vx*.2,i.z+i.vz*.2,this.speedOf(t,e.dash));if(!i&&(this.passTarget===t.i||e.press||yt(n.x-t.x,n.z-t.z)<2.2)){let[l,c]=this.intercept(t);return this.moveTo(t,l,c,this.speedOf(t,e.dash))}t.wx=t.wz=0;return}let o=this.speedOf(t,e.dash)*Math.min(1,r*1.15);t.wx=e.mx/r*o,t.wz=e.mz/r*o}kickoff(t){let e=this.f.L/2,n=this.f.W/2;for(let l of this.players){let c=this.dirX(l.side),h=-e*.5+l.bx*e*.47,u=l.bz*c*n*.84;h=Math.min(h,-1.2),l.side!==t&&yt(h,u)<this.f.circle&&(h=-this.f.circle-.5),Object.assign(l,{x:h*c,z:u,vx:0,vz:0,wx:0,wz:0,dir:Math.atan2(c,0),anim:0,stun:0,cd:0,run:null}),l.stam=Math.min(l.cap,l.stam+.12)}let i=this.players.filter(l=>l.side===t&&l.slot),r=i[i.length-1],a=i[i.length-2],o=this.dirX(t);r.x=-o*.5,r.z=0,a&&(a.x=-o*1.6,a.z=this.f.W*.09),this.beginSet("kickoff",t,0,0,r)}setPiece(t,e,n,i){let r=this.f.n,a=this.players.filter(m=>m.side===e),o=this.dirX(e),l=this.f.L/2,c;t==="goalkick"?c=a[0]:t==="penalty"?c=a[r-1]:c=a.filter(m=>m.slot).sort((m,_)=>yt(m.x-n,m.z-i)-yt(_.x-n,_.z-i))[0];for(let m of this.players)m.vx=m.vz=m.wx=m.wz=0,m.stun=0,m.run=null,m.anim!==St.FALL&&(m.anim=0);if(t==="corner"){let m=o*l,_=a.filter(x=>x.slot&&x!==c).sort((x,y)=>y.bx-x.bx),g=this.players.filter(x=>x.side!==e&&x.slot);_.slice(0,Math.ceil(r*.45)).forEach((x,y)=>{x.x=m-o*(2+y%3*this.f.areaD*.24+qt()),x.z=(y-2)*this.f.goalW*.45+Tn();let v=g[y];v&&(v.x=x.x+o*.9,v.z=x.z+Tn()*.5)});let f=this.players[(1-e)*r];f.x=m-o*.6,f.z=0}else if(t==="penalty")for(let m of this.players)m!==c&&(m.side!==e&&m.slot===0?(m.x=o*(l-.2),m.z=0,m.dir=Math.atan2(-o,0)):(m.x=o*(l-this.f.areaD-1.2-m.slot%3),m.z=(m.slot-r/2)*2.4+(m.side?1:0)));else if(t==="goalkick"){for(let m of this.players)if(m!==c){let[_,g]=this.formationPos(m,m.side===e);m.x=he(_+(m.side===e?0:o*4),-l+this.f.areaD+1,l-this.f.areaD-1),m.z=g}}else{let m=t==="throwin"?2.5:this.f.circle;for(let _ of this.players)if(_!==c&&_.slot){let g=_.x-n,f=_.z-i,x=yt(g,f)||1;_.side!==e&&x<m&&(_.x=n+g/x*m,_.z=i+f/x*m)}if(t==="throwin"){let _=a.filter(g=>g.slot&&g!==c).sort((g,f)=>yt(g.x-n,g.z-i)-yt(f.x-n,f.z-i))[0];_&&(_.x=he(n+o*3,-l+1,l-1),_.z=i-Math.sign(i)*4.5)}}let h=o,u=0;t==="throwin"?(h=0,u=-Math.sign(i)):t==="corner"?(h=-o*.2,u=-Math.sign(i)):t==="freekick"&&(h=o*l-n,u=-i);let d=yt(h,u)||1,p=t==="throwin"?.15:.55;c.x=n-h/d*p,c.z=i-u/d*p,c.dir=Math.atan2(h,u),this.emit("whistle",{n:1}),this.beginSet(t,e,n,i,c)}beginSet(t,e,n,i,r){this.set={type:t,side:e,x:n,z:i,taker:r.i},this.passTarget=-1,this.passFrom=null,this.shot=null,Object.assign(this.ball,{x:n,z:i,y:hn,vx:0,vy:0,vz:0,owner:r.i}),t==="throwin"&&(r.anim=St.HOLD,this.ball.y=1.95),this.lastTouch=r.i;let a=[...this.humans.values()].filter(o=>o.side===e);a.length&&!a.some(o=>o.pi===r.i)&&(a[0].pi=r.i);for(let o of this.humans.values())o.buffer=null,o.side!==e&&o.pi>=0&&this.players[o.pi].side!==o.side&&(o.pi=this.freeMate(o.side));this.setPhase(t==="kickoff"?"kickoff":"set")}stepSet(){let t=this.set,e=this.players[t.taker],n=this.ctrlOf(t.taker);n&&yt(n.mx,n.mz)>.25&&t.type!=="kickoff"&&(e.dir=Math.atan2(n.mx,n.mz));for(let i of this.players)i.wx=i.wz=0,i.dashing=!1,i.cd=0;if(!n&&this.phaseT>1.3||this.phaseT>9){let i=this.dirX(t.side),r="pass",a=!1,o=.5;t.type==="penalty"?r="shoot":t.type==="freekick"&&yt(i*this.f.L/2-t.x,t.z)<this.f.range*1.1?(r="shoot",o=.65):t.type==="corner"?a=!0:t.type==="goalkick"&&(a=qt()<.5),this.takeSet(null,{k:r,sw:a,pw:o,ai:!0})}}takeSet(t,e){let n=this.set,i=this.players[n.taker],r=this.dirX(n.side),a=this.f.L/2;this.ph="play",this.phaseT=0,i.anim=0;let o=he(+e.pw||0,0,1);if(n.type==="penalty"){this.shoot(i,t,e.k==="shoot"?o:.45,!1);return}if(n.type==="freekick"&&e.k==="shoot"){this.shoot(i,t,o,!!e.sw||o<.4);return}if(n.type==="corner"&&(e.sw||e.k!=="pass")){let c=t?t.mz:Tn()*.6,h=r*(a-this.f.areaD*.55),u=he(c*this.f.areaW*.25,-this.f.areaW/3,this.f.areaW/3);this.stats[n.side].passes++,this.passFrom={side:n.side,pi:i.i,by:t?.id},this.sendBall(i,h,u,!0,0);return}let l=null;(!t||yt(t.mx,t.mz)<.2)&&(l=n.type==="throwin"?[r*.7,-Math.sign(n.z)*.7]:n.type==="kickoff"?[-r*.7,.7]:n.type==="corner"?[-r*.7,-Math.sign(n.z)*.7]:[r,(qt()-.5)*.8]),this.pass(i,t,{aim:l,lob:!!e.sw||e.k==="shoot",through:e.k==="through",power:e.k==="shoot"?o:0})}startShootout(){this.so={turn:0,r:[[],[]],winner:-1,done:0,result:null,taken:[0,0],dive:null},this.half=1,this.emit("banner",{text:"ดวลจุดโทษ"}),this.soSetup()}soSetup(){let t=this.so,e=t.turn,n=this.f.n,i=this.f.L/2,r=this.players.filter(l=>l.side===e).sort((l,c)=>(l.slot===0)-(c.slot===0)||c.slot-l.slot),a=r[t.r[e].length%r.length],o=this.players[(1-e)*n];for(let l of this.players)Object.assign(l,{vx:0,vz:0,wx:0,wz:0,anim:0,stun:0,cd:0,dashing:!1}),l.x=-l.side*1.6+.8-this.f.circle*.2,l.z=(l.slot-(n-1)/2)*Math.min(1.6,this.f.W/n/1.4),l.dir=Math.PI/2;a.x=i-this.f.spot-1.6,a.z=-.5,a.dir=Math.PI/2,o.x=i-.25,o.z=0,o.dir=-Math.PI/2,Object.assign(this.ball,{x:i-this.f.spot,y:hn,z:0,vx:0,vy:0,vz:0,owner:-1}),t.kicker=a.i,t.keeper=o.i,t.dive=null,t.result=null,t.done=0;for(let l of[e,1-e]){let c=[...this.humans.values()].filter(h=>h.side===l);if(c.length){let h=c[t.r[e].length%c.length];for(let u of c)u.pi=-1;h.pi=l===e?a.i:o.i}}this.setPhase("so_aim")}soAct(t,e){let n=this.so;t.pi===n.kicker&&this.phaseT>.6?this.soKick(t,e.k==="shoot"?he(+e.pw||0,0,1):.4):t.pi===n.keeper&&(n.dive={z:Math.abs(t.mz)>.3?Math.sign(t.mz):0,high:t.mx>.4})}stepShootout(){let t=this.so,e=this.ball,n=this.f.L/2,i=this.f.goalW/2,r=this.f.goalH,a=this.players[t.kicker],o=this.players[t.keeper];if(this.ph==="so_aim"){let c=this.ctrlOf(t.kicker);(!c&&this.phaseT>2||this.phaseT>12)&&this.soKick(c,.45+qt()*.3);return}a.x<e.x-.5&&this.phaseT<.25&&(a.x+=Vt*4),o.x+=0,o.z+=o.vz*Vt,o.anim===St.DIVE&&(o.at=Math.min(.8,o.at+Vt));let l=e.x;if(this.ballPhysics(),t.result===null){if(l<o.x-.15&&e.x>=o.x-.15){let c=i*(o.anim===St.DIVE?.42:.36),h=r*(o.anim===St.DIVE&&!t.dive?.high?.66:.96);Math.abs(e.z-o.z)<c&&e.y<h&&(t.result=!1,e.vx*=-.28,e.vz+=(Math.sign(e.z-o.z)||1)*4,e.vy=2,this.stats[o.side].saves++,this.emit("save",{side:o.side}))}t.result===null&&e.x>n+hn&&(t.result=Math.abs(e.z)<i&&e.y<r,t.result&&this.emit("pen_goal",{side:a.side})),t.result===null&&this.phaseT>2.5&&(t.result=!1),t.result!==null&&(t.done=this.phaseT,t.r[a.side].push(t.result?1:0))}else if(this.phaseT>t.done+1.9){let[c,h]=t.r,u=c.reduce((m,_)=>m+_,0),d=h.reduce((m,_)=>m+_,0),p=-1;c.length<=5&&h.length<=5?u>d+(5-h.length)?p=0:d>u+(5-c.length)&&(p=1):c.length===h.length&&u!==d&&(p=u>d?0:1),p>=0?(t.winner=p,this.emit("whistle",{n:3}),this.ready.clear(),this.setPhase("full")):(t.turn=1-t.turn,this.soSetup())}}soKick(t,e){let n=this.so,i=this.ball,r=this.f.L/2,a=this.f.goalW/2,o=this.f.goalH,l=this.players[n.kicker],c=this.players[n.keeper],h=this.aiSkill(l.side),u=t?he(t.mz*1.15,-1,1):(qt()<.5?-1:1)*(.3+qt()*.62),d=t?Math.max(0,t.mx):qt()*.7,p=(.18+(1-l.stam)*.3+(e>.88?.9:0))*(a/3.66*.5+.5)/h,m=u*(a-.3)+Tn()*p,_=Math.max(.12,.2+d*o*.72+e*.3*o*.4+Tn()*p*.45),g=(r-i.x)/(15+e*11),f=n.dive,x=this.ctrlOf(n.keeper);if(x&&!f&&(f={z:Math.abs(x.mz)>.3?Math.sign(x.mz):0,high:x.mx>.4}),!x){let v={.78:.12,1:.24,1.2:.4}[this.aiSkill(c.side)]??.24;f={z:qt()<v?Math.abs(m)<a*.3?0:Math.sign(m):[-1,0,1][Math.floor(qt()*3)],high:qt()<.4}}n.dive=f,f.z&&(c.anim=St.DIVE,c.at=0,c.vz=f.z*a*.62/Math.max(g*.9,.3));let y=c.vz;this.kick(l,(r-i.x)/g,(_-i.y)/g+Ka*g/2,m/g),c.vz=y,this.setPhase("so_fly"),n.stopZ=f.z*a*.6}subLimit(){return this.f.subs}canSub(t,e,n){if(!(e>=0&&e<this.f.n&&n>=0&&n<Tr)||this.players.some(r=>r.side===t&&r.pid===n)||this.f.n>5&&this.used[t].has(n))return!1;let i=this.pending.filter(r=>r.side===t);return i.some(r=>r.pid===n||r.slot===e)?!1:this.subsDone[t]+i.length<this.f.subs}requestSub(t,e,n){return this.canSub(t,e,n)?(this.pending.push({side:t,slot:e,pid:n}),(this.f.n===5||this.ph!=="play")&&this.applySubs(),!0):!1}applySubs(){if(this.players){if(this.ph==="halftime"||this.ph==="set")for(let t=0;t<2;t++)this.hasHuman(t)||this.aiSubs(t);for(let{side:t,slot:e,pid:n}of this.pending){let i=this.players[t*this.f.n+e],r=this.teams[t].players[i.pid];this.used[t].add(i.pid),i.pid=n,i.stam=i.cap=1,this.subsDone[t]++,this.emit("sub",{side:t,out:r.name,in:this.teams[t].players[n].name})}this.pending=[]}}aiSubs(t){let e=this.f.n;for(let n=1;n<e;n++){if(this.players[t*e+n].cap>.6)continue;let r=this.teams[t].lineup.slice(e).find(a=>this.canSub(t,n,a));r!==void 0&&this.pending.push({side:t,slot:n,pid:r});break}}snapshot(){let t=[];for(let i of this.players)t.push(un(i.x),un(i.z),un(i.dir),i.anim,un(i.at%100),un(i.stam),un(i.cap));let e={};for(let i of this.humans.values())e[i.id]=i.pi;let n=this.ball;return{t:un(this.t),ph:this.ph,pt:un(this.phaseT),ck:un(this.clock),hf:this.half,sc:[...this.score],b:[un(n.x),un(n.y),un(n.z)],o:n.owner,p:t,ids:this.players.map(i=>i.pid),c:e,st:this.stats.map(i=>({...i,poss:Math.round(i.poss)})),set:this.set?{type:this.set.type,side:this.set.side,taker:this.set.taker}:null,so:this.so?{r:this.so.r.map(i=>[...i]),turn:this.so.turn,kicker:this.so.kicker,keeper:this.so.keeper,winner:this.so.winner,result:this.so.result}:null,ev:this.events.slice(),rd:[...this.ready],subs:[...this.subsDone],used:this.used.map(i=>[...i])}}};var ag=0,Id=1,og=2;var Xf=1,fu=2,ei=3,Ei=0,Qe=1,qe=2,Si=0,Ws=1,Fo=2,Pd=3,Ld=4,lg=5,Yi=100,cg=101,hg=102,ug=103,dg=104,fg=200,pg=201,mg=202,gg=203,Bc=204,Hc=205,_g=206,vg=207,yg=208,xg=209,bg=210,Mg=211,Sg=212,wg=213,Eg=214,Vc=0,Gc=1,Wc=2,Ys=3,$c=4,Xc=5,qc=6,Yc=7,pu=0,Tg=1,Ag=2,wi=0,Rg=1,Cg=2,Ig=3,Pg=4,Lg=5,Dg=6,Ug=7;var qf=300,js=301,Js=302,jc=303,Jc=304,dl=306,Jr=1e3,Ji=1001,Kc=1002,pn=1003,kg=1004;var Qa=1005;var Nn=1006,sc=1007;var Ki=1008;var ai=1009,Yf=1010,jf=1011,Kr=1012,mu=1013,Zi=1014,Fn=1015,fa=1016,gu=1017,_u=1018,Ks=1020,Jf=35902,Kf=1021,Zf=1022,In=1023,Qf=1024,tp=1025,$s=1026,Zs=1027,vu=1028,yu=1029,ep=1030,xu=1031;var bu=1033,Do=33776,Uo=33777,ko=33778,Oo=33779,Zc=35840,Qc=35841,th=35842,eh=35843,nh=36196,ih=37492,sh=37496,rh=37808,ah=37809,oh=37810,lh=37811,ch=37812,hh=37813,uh=37814,dh=37815,fh=37816,ph=37817,mh=37818,gh=37819,_h=37820,vh=37821,No=36492,yh=36494,xh=36495,np=36283,bh=36284,Mh=36285,Sh=36286;var zo=2300,wh=2301,rc=2302,Dd=2400,Ud=2401,kd=2402;var Og=3200,Ng=3201;var ip=0,Fg=1,bi="",Ce="srgb",ar="srgb-linear",fl="linear",se="srgb";var Ss=7680;var Od=519,zg=512,Bg=513,Hg=514,sp=515,Vg=516,Gg=517,Wg=518,$g=519,Eh=35044;var Nd="300 es",ii=2e3,Bo=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ac=Math.PI/180,Th=180/Math.PI;function si(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function He(s,t,e){return Math.max(t,Math.min(e,s))}function Xg(s,t){return(s%t+t)%t}function oc(s,t,e){return(1-e)*s+e*t}function On(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ut=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],_=i[0],g=i[3],f=i[6],x=i[1],y=i[4],v=i[7],E=i[2],T=i[5],I=i[8];return r[0]=a*_+o*x+l*E,r[3]=a*g+o*y+l*T,r[6]=a*f+o*v+l*I,r[1]=c*_+h*x+u*E,r[4]=c*g+h*y+u*T,r[7]=c*f+h*v+u*I,r[2]=d*_+p*x+m*E,r[5]=d*g+p*y+m*T,r[8]=d*f+p*v+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=e*u+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(lc.makeScale(t,e)),this}rotate(t){return this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lc=new kt;function rp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ho(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qg(){let s=Ho("canvas");return s.style.display="block",s}var Fd={};function Wr(s){s in Fd||(Fd[s]=!0,console.warn(s))}function Yg(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function jg(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jg(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Qt={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?fl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var zd=[.64,.33,.3,.6,.15,.06],Bd=[.2126,.7152,.0722],Hd=[.3127,.329],Vd=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[ar]:{primaries:zd,whitePoint:Hd,transfer:fl,toXYZ:Vd,fromXYZ:Gd,luminanceCoefficients:Bd,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:zd,whitePoint:Hd,transfer:se,toXYZ:Vd,fromXYZ:Gd,luminanceCoefficients:Bd,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});var ws,Ah=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ws===void 0&&(ws=Ho("canvas")),ws.width=t.width,ws.height=t.height;let n=ws.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ws}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kg=0,Vo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(cc(i[a].image)):r.push(cc(i[a]))}else r=cc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function cc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ah.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zg=0,tn=class s extends Ti{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ji,i=Ji,r=Nn,a=Ki,o=In,l=ai,c=s.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=si(),this.name="",this.source=new Vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jr:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case Kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jr:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case Kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=qf;tn.DEFAULT_ANISOTROPY=1;var be=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],_=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(p+1)/2,E=(f+1)/2,T=(h+d)/4,I=(u+_)/4,A=(m+g)/4;return y>v&&y>E?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=I/n):v>E?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=T/i,r=A/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=I/r,i=A/r),this.set(n,i,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rh=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Vo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Rh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Go=class extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ch=class extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==m){let g=1-o,f=l*d+c*p+h*m+u*_,x=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let E=Math.sqrt(y),T=Math.atan2(E,f*x);g=Math.sin(g*T)/E,o=Math.sin(o*T)/E}let v=o*x;if(l=l*g+d*v,c=c*g+p*v,h=h*g+m*v,u=u*g+_*v,g===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-o*p,t[e+2]=c*m+h*p+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),p=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new P,Wd=new Ai,li=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),eo.subVectors(this.max,Ur),Es.subVectors(t.a,Ur),Ts.subVectors(t.b,Ur),As.subVectors(t.c,Ur),mi.subVectors(Ts,Es),gi.subVectors(As,Ts),Hi.subVectors(Es,As);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Hi.z,Hi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Hi.z,0,-Hi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Hi.y,Hi.x,0];return!uc(e,Es,Ts,As,eo)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,Es,Ts,As,eo))?!1:(no.crossVectors(mi,gi),e=[no.x,no.y,no.z],uc(e,Es,Ts,As,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Jn=[new P,new P,new P,new P,new P,new P,new P,new P],An=new P,to=new li,Es=new P,Ts=new P,As=new P,mi=new P,gi=new P,Hi=new P,Ur=new P,eo=new P,no=new P,Vi=new P;function uc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Vi.fromArray(s,r);let o=i.x*Math.abs(Vi.x)+i.y*Math.abs(Vi.y)+i.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qg=new li,kr=new P,dc=new P,ci=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(kr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(dc)),this.expandByPoint(kr.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new P,fc=new P,io=new P,_i=new P,pc=new P,so=new P,mc=new P,Zr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){fc.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(io),o=_i.dot(this.direction),l=-_i.dot(io),c=_i.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fc).addScaledVector(io,d),p}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,i,r){pc.subVectors(e,t),so.subVectors(n,t),mc.crossVectors(pc,so);let a=this.direction.dot(mc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_i.subVectors(this.origin,t);let l=o*this.direction.dot(so.crossVectors(_i,so));if(l<0)return null;let c=o*this.direction.dot(pc.cross(_i));if(c<0||l+c>a)return null;let h=-o*_i.dot(mc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,d,p,m,_,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,p,m,_,g)}set(t,e,n,i,r,a,o,l,c,h,u,d,p,m,_,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,_=c*u;e[0]=d+_*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t0,t,e0)}lookAt(t,e,n){let i=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),vi.crossVectors(n,dn),vi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),vi.crossVectors(n,dn)),vi.normalize(),ro.crossVectors(dn,vi),i[0]=vi.x,i[4]=ro.x,i[8]=dn.x,i[1]=vi.y,i[5]=ro.y,i[9]=dn.y,i[2]=vi.z,i[6]=ro.z,i[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],_=n[6],g=n[10],f=n[14],x=n[3],y=n[7],v=n[11],E=n[15],T=i[0],I=i[4],A=i[8],b=i[12],M=i[1],C=i[5],L=i[9],U=i[13],V=i[2],j=i[6],$=i[10],tt=i[14],G=i[3],st=i[7],ft=i[11],ot=i[15];return r[0]=a*T+o*M+l*V+c*G,r[4]=a*I+o*C+l*j+c*st,r[8]=a*A+o*L+l*$+c*ft,r[12]=a*b+o*U+l*tt+c*ot,r[1]=h*T+u*M+d*V+p*G,r[5]=h*I+u*C+d*j+p*st,r[9]=h*A+u*L+d*$+p*ft,r[13]=h*b+u*U+d*tt+p*ot,r[2]=m*T+_*M+g*V+f*G,r[6]=m*I+_*C+g*j+f*st,r[10]=m*A+_*L+g*$+f*ft,r[14]=m*b+_*U+g*tt+f*ot,r[3]=x*T+y*M+v*V+E*G,r[7]=x*I+y*C+v*j+E*st,r[11]=x*A+y*L+v*$+E*ft,r[15]=x*b+y*U+v*tt+E*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],_=t[7],g=t[11],f=t[15];return m*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*p-n*l*p)+_*(+e*l*p-e*c*d+r*a*d-i*a*p+i*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],_=t[13],g=t[14],f=t[15],x=u*g*c-_*d*c+_*l*p-o*g*p-u*l*f+o*d*f,y=m*d*c-h*g*c-m*l*p+a*g*p+h*l*f-a*d*f,v=h*_*c-m*u*c+m*o*p-a*_*p-h*o*f+a*u*f,E=m*u*l-h*_*l-m*o*d+a*_*d+h*o*g-a*u*g,T=e*x+n*y+i*v+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return t[0]=x*I,t[1]=(_*d*r-u*g*r-_*i*p+n*g*p+u*i*f-n*d*f)*I,t[2]=(o*g*r-_*l*r+_*i*c-n*g*c-o*i*f+n*l*f)*I,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*p-n*l*p)*I,t[4]=y*I,t[5]=(h*g*r-m*d*r+m*i*p-e*g*p-h*i*f+e*d*f)*I,t[6]=(m*l*r-a*g*r-m*i*c+e*g*c+a*i*f-e*l*f)*I,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*p+e*l*p)*I,t[8]=v*I,t[9]=(m*u*r-h*_*r-m*n*p+e*_*p+h*n*f-e*u*f)*I,t[10]=(a*_*r-m*o*r+m*n*c-e*_*c-a*n*f+e*o*f)*I,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*I,t[12]=E*I,t[13]=(h*_*i-m*u*i+m*n*d-e*_*d-h*n*g+e*u*g)*I,t[14]=(m*o*i-a*_*i-m*n*l+e*_*l+a*n*g-e*o*g)*I,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*I,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,_=a*h,g=a*u,f=o*u,x=l*c,y=l*h,v=l*u,E=n.x,T=n.y,I=n.z;return i[0]=(1-(_+f))*E,i[1]=(p+v)*E,i[2]=(m-y)*E,i[3]=0,i[4]=(p-v)*T,i[5]=(1-(d+f))*T,i[6]=(g+x)*T,i[7]=0,i[8]=(m+y)*I,i[9]=(g-x)*I,i[10]=(1-(d+_))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Rs.set(i[0],i[1],i[2]).length(),a=Rs.set(i[4],i[5],i[6]).length(),o=Rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Rn.copy(this);let c=1/r,h=1/a,u=1/o;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=ii){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(o===ii)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Bo)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ii){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,p=(n+i)*h,m,_;if(o===ii)m=(a+r)*u,_=-2*u;else if(o===Bo)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rs=new P,Rn=new ae,t0=new P(0,0,0),e0=new P(1,1,1),vi=new P,ro=new P,dn=new P,$d=new ae,Xd=new Ai,zn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},n0=0,qd=new P,Cs=new Ai,Zn=new ae,ao=new P,Or=new P,i0=new P,s0=new Ai,Yd=new P(1,0,0),jd=new P(0,1,0),Jd=new P(0,0,1),Kd={type:"added"},r0={type:"removed"},Is={type:"childadded",child:null},gc={type:"childremoved",child:null},Ae=class s extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new zn,n=new Ai,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new kt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(Yd,t)}rotateY(t){return this.rotateOnAxis(jd,t)}rotateZ(t){return this.rotateOnAxis(Jd,t)}translateOnAxis(t,e){return qd.copy(t).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yd,t)}translateY(t){return this.translateOnAxis(jd,t)}translateZ(t){return this.translateOnAxis(Jd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Or,ao,this.up):Zn.lookAt(ao,Or,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix(Zn),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kd),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r0),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kd),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,i0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,s0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ae.DEFAULT_UP=new P(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new P,Qn=new P,_c=new P,ti=new P,Ps=new P,Ls=new P,Zd=new P,vc=new P,yc=new P,xc=new P,bc=new be,Mc=new be,Sc=new be,Mi=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Cn.subVectors(t,e),i.cross(Cn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Cn.subVectors(i,e),Qn.subVectors(n,e),_c.subVectors(t,e);let a=Cn.dot(Cn),o=Cn.dot(Qn),l=Cn.dot(_c),c=Qn.dot(Qn),h=Qn.dot(_c),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return bc.setScalar(0),Mc.setScalar(0),Sc.setScalar(0),bc.fromBufferAttribute(t,e),Mc.fromBufferAttribute(t,n),Sc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(bc,r.x),a.addScaledVector(Mc,r.y),a.addScaledVector(Sc,r.z),a}static isFrontFacing(t,e,n,i){return Cn.subVectors(n,e),Qn.subVectors(t,e),Cn.cross(Qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Cn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ps.subVectors(i,n),Ls.subVectors(r,n),vc.subVectors(t,n);let l=Ps.dot(vc),c=Ls.dot(vc);if(l<=0&&c<=0)return e.copy(n);yc.subVectors(t,i);let h=Ps.dot(yc),u=Ls.dot(yc);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ps,a);xc.subVectors(t,r);let p=Ps.dot(xc),m=Ls.dot(xc);if(m>=0&&p<=m)return e.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ls,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Zd.subVectors(r,i),o=(u-h)/(u-h+(p-m)),e.copy(i).addScaledVector(Zd,o);let f=1/(g+_+d);return a=_*f,o=d*f,e.copy(n).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},oo={h:0,s:0,l:0};function wc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=Xg(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Qt.fromWorkingColorSpace(Be.copy(this),t),Math.round(He(Be.r*255,0,255))*65536+Math.round(He(Be.g*255,0,255))*256+Math.round(He(Be.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Be.copy(this),e);let n=Be.r,i=Be.g,r=Be.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ce){Qt.fromWorkingColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,i=Be.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(oo);let n=oc(yi.h,oo.h,e),i=oc(yi.s,oo.s,e),r=oc(yi.l,oo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new It;It.NAMES=ap;var a0=0,Bn=class extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=si(),this.name="",this.blending=Ws,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=Hc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bc&&(n.blendSrc=this.blendSrc),this.blendDst!==Hc&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Od&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ve=class extends Bn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new P,lo=new ut,Te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Eh&&(t.usage=this.usage),t}};var $o=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xo=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},o0=0,vn=new ae,Ec=new Ae,Ds=new P,fn=new li,Nr=new li,De=new P,ve=class s extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rp(t)?Xo:$o)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Ec.lookAt(t),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(fn.min,Nr.min),fn.expandByPoint(De),De.addVectors(fn.max,Nr.max),fn.expandByPoint(De)):(fn.expandByPoint(Nr.min),fn.expandByPoint(Nr.max))}fn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),De.add(Ds)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new P,l[A]=new P;let c=new P,h=new P,u=new P,d=new ut,p=new ut,m=new ut,_=new P,g=new P;function f(A,b,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let C=1/(p.x*m.y-m.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(C),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(C),o[A].add(_),o[b].add(_),o[M].add(_),l[A].add(g),l[b].add(g),l[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,b=x.length;A<b;++A){let M=x[A],C=M.start,L=M.count;for(let U=C,V=C+L;U<V;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new P,v=new P,E=new P,T=new P;function I(A){E.fromBufferAttribute(i,A),T.copy(E);let b=o[A];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),v.crossVectors(T,b);let C=v.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,b=x.length;A<b;++A){let M=x[A],C=M.start,L=M.count;for(let U=C,V=C+L;U<V;U+=3)I(t.getX(U+0)),I(t.getX(U+1)),I(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new Te(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qd=new ae,Gi=new Zr,co=new ci,tf=new P,ho=new P,uo=new P,fo=new P,Tc=new P,po=new P,ef=new P,mo=new P,Kt=class extends Ae{constructor(t=new ve,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Tc.fromBufferAttribute(u,t),a?po.addScaledVector(Tc,h):po.addScaledVector(Tc.sub(e),h))}e.add(po)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(co.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(co,tf)===null||Gi.origin.distanceToSquared(tf)>(t.far-t.near)**2))&&(Qd.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(Qd),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],f=a[g.materialIndex],x=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,E=y;v<E;v+=3){let T=o.getX(v),I=o.getX(v+1),A=o.getX(v+2);i=go(this,f,t,n,c,h,u,T,I,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){let x=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);i=go(this,a,t,n,c,h,u,x,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],f=a[g.materialIndex],x=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,E=y;v<E;v+=3){let T=v,I=v+1,A=v+2;i=go(this,f,t,n,c,h,u,T,I,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){let x=g,y=g+1,v=g+2;i=go(this,a,t,n,c,h,u,x,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function l0(s,t,e,n,i,r,a,o){let l;if(t.side===Qe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ei,o),l===null)return null;mo.copy(o),mo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:s}}function go(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,ho),s.getVertexPosition(l,uo),s.getVertexPosition(c,fo);let h=l0(s,t,e,n,ho,uo,fo,ef);if(h){let u=new P;Mi.getBarycoord(ef,ho,uo,fo,u),i&&(h.uv=Mi.getInterpolatedAttribute(i,o,l,c,u,new ut)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,o,l,c,u,new ut)),a&&(h.normal=Mi.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Mi.getNormal(ho,uo,fo,d.normal),h.face=d,h.barycoord=u}return h}var Se=class s extends ve{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function m(_,g,f,x,y,v,E,T,I,A,b){let M=v/I,C=E/A,L=v/2,U=E/2,V=T/2,j=I+1,$=A+1,tt=0,G=0,st=new P;for(let ft=0;ft<$;ft++){let ot=ft*C-U;for(let Ct=0;Ct<j;Ct++){let Ht=Ct*M-L;st[_]=Ht*x,st[g]=ot*y,st[f]=V,c.push(st.x,st.y,st.z),st[_]=0,st[g]=0,st[f]=T>0?1:-1,h.push(st.x,st.y,st.z),u.push(Ct/I),u.push(1-ft/A),tt+=1}}for(let ft=0;ft<A;ft++)for(let ot=0;ot<I;ot++){let Ct=d+ot+j*ft,Ht=d+ot+j*(ft+1),X=d+(ot+1)+j*(ft+1),F=d+(ot+1)+j*ft;l.push(Ct,Ht,F),l.push(Ht,X,F),G+=6}o.addGroup(p,G,b),p+=G,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Xe(s){let t={};for(let e=0;e<s.length;e++){let n=Qs(s[e]);for(let i in n)t[i]=n[i]}return t}function c0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function op(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var h0={clone:Qs,merge:Xe},u0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Bn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=c0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qo=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new P,nf=new ut,sf=new ut,ke=class extends qo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Th*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Th*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ac*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,ks=1,Ih=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ke(Us,ks,t,e);i.layers=this.layers,this.add(i);let r=new ke(Us,ks,t,e);r.layers=this.layers,this.add(r);let a=new ke(Us,ks,t,e);a.layers=this.layers,this.add(a);let o=new ke(Us,ks,t,e);o.layers=this.layers,this.add(o);let l=new ke(Us,ks,t,e);l.layers=this.layers,this.add(l);let c=new ke(Us,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Yo=class extends tn{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ph=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Yo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Se(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Si});r.uniforms.tEquirect.value=e;let a=new Kt(i,r),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Nn),new Ih(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Ac=new P,f0=new P,p0=new kt,ni=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ac.subVectors(n,e).cross(f0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ac),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||p0.getNormalMatrix(t),i=this.coplanarPoint(Ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new ci,_o=new P,Qr=class{constructor(t=new ni,e=new ni,n=new ni,i=new ni,r=new ni,a=new ni){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],m=i[9],_=i[10],g=i[11],f=i[12],x=i[13],y=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,g-p,v-f).normalize(),n[1].setComponents(l+r,d+c,g+p,v+f).normalize(),n[2].setComponents(l+a,d+h,g+m,v+x).normalize(),n[3].setComponents(l-a,d-h,g-m,v-x).normalize(),n[4].setComponents(l-o,d-u,g-_,v-y).normalize(),e===ii)n[5].setComponents(l+o,d+u,g+_,v+y).normalize();else if(e===Bo)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(_o.x=i.normal.x>0?t.max.x:t.min.x,_o.y=i.normal.y>0?t.max.y:t.min.y,_o.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lp(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function m0(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],_=u[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let _=u[p];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var yn=class s extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,p=[],m=[],_=[],g=[];for(let f=0;f<h;f++){let x=f*d-a;for(let y=0;y<c;y++){let v=y*u-r;m.push(v,-x,0),_.push(0,0,1),g.push(y/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let y=x+c*f,v=x+c*(f+1),E=x+1+c*(f+1),T=x+1+c*f;p.push(y,v,T),p.push(v,E,T)}this.setIndex(p),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,v0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,C0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,I0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,z0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,H0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,s_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,l_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,c_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,p_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,m_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,g_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,__=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,E_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,L_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,U_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Mv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Iv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Uv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ov=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Nv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$v=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,zt={alphahash_fragment:g0,alphahash_pars_fragment:_0,alphamap_fragment:v0,alphamap_pars_fragment:y0,alphatest_fragment:x0,alphatest_pars_fragment:b0,aomap_fragment:M0,aomap_pars_fragment:S0,batching_pars_vertex:w0,batching_vertex:E0,begin_vertex:T0,beginnormal_vertex:A0,bsdfs:R0,iridescence_fragment:C0,bumpmap_pars_fragment:I0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:U0,color_fragment:k0,color_pars_fragment:O0,color_pars_vertex:N0,color_vertex:F0,common:z0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:H0,displacementmap_pars_vertex:V0,displacementmap_vertex:G0,emissivemap_fragment:W0,emissivemap_pars_fragment:$0,colorspace_fragment:X0,colorspace_pars_fragment:q0,envmap_fragment:Y0,envmap_common_pars_fragment:j0,envmap_pars_fragment:J0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:l_,envmap_vertex:Z0,fog_vertex:Q0,fog_pars_vertex:t_,fog_fragment:e_,fog_pars_fragment:n_,gradientmap_pars_fragment:i_,lightmap_pars_fragment:s_,lights_lambert_fragment:r_,lights_lambert_pars_fragment:a_,lights_pars_begin:o_,lights_toon_fragment:c_,lights_toon_pars_fragment:h_,lights_phong_fragment:u_,lights_phong_pars_fragment:d_,lights_physical_fragment:f_,lights_physical_pars_fragment:p_,lights_fragment_begin:m_,lights_fragment_maps:g_,lights_fragment_end:__,logdepthbuf_fragment:v_,logdepthbuf_pars_fragment:y_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:b_,map_fragment:M_,map_pars_fragment:S_,map_particle_fragment:w_,map_particle_pars_fragment:E_,metalnessmap_fragment:T_,metalnessmap_pars_fragment:A_,morphinstance_vertex:R_,morphcolor_vertex:C_,morphnormal_vertex:I_,morphtarget_pars_vertex:P_,morphtarget_vertex:L_,normal_fragment_begin:D_,normal_fragment_maps:U_,normal_pars_fragment:k_,normal_pars_vertex:O_,normal_vertex:N_,normalmap_pars_fragment:F_,clearcoat_normal_fragment_begin:z_,clearcoat_normal_fragment_maps:B_,clearcoat_pars_fragment:H_,iridescence_pars_fragment:V_,opaque_fragment:G_,packing:W_,premultiplied_alpha_fragment:$_,project_vertex:X_,dithering_fragment:q_,dithering_pars_fragment:Y_,roughnessmap_fragment:j_,roughnessmap_pars_fragment:J_,shadowmap_pars_fragment:K_,shadowmap_pars_vertex:Z_,shadowmap_vertex:Q_,shadowmask_pars_fragment:tv,skinbase_vertex:ev,skinning_pars_vertex:nv,skinning_vertex:iv,skinnormal_vertex:sv,specularmap_fragment:rv,specularmap_pars_fragment:av,tonemapping_fragment:ov,tonemapping_pars_fragment:lv,transmission_fragment:cv,transmission_pars_fragment:hv,uv_pars_fragment:uv,uv_pars_vertex:dv,uv_vertex:fv,worldpos_vertex:pv,background_vert:mv,background_frag:gv,backgroundCube_vert:_v,backgroundCube_frag:vv,cube_vert:yv,cube_frag:xv,depth_vert:bv,depth_frag:Mv,distanceRGBA_vert:Sv,distanceRGBA_frag:wv,equirect_vert:Ev,equirect_frag:Tv,linedashed_vert:Av,linedashed_frag:Rv,meshbasic_vert:Cv,meshbasic_frag:Iv,meshlambert_vert:Pv,meshlambert_frag:Lv,meshmatcap_vert:Dv,meshmatcap_frag:Uv,meshnormal_vert:kv,meshnormal_frag:Ov,meshphong_vert:Nv,meshphong_frag:Fv,meshphysical_vert:zv,meshphysical_frag:Bv,meshtoon_vert:Hv,meshtoon_frag:Vv,points_vert:Gv,points_frag:Wv,shadow_vert:$v,shadow_frag:Xv,sprite_vert:qv,sprite_frag:Yv},rt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},kn={basic:{uniforms:Xe([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Xe([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new It(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Xe([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Xe([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Xe([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new It(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Xe([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Xe([rt.points,rt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Xe([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Xe([rt.common,rt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Xe([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Xe([rt.sprite,rt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Xe([rt.common,rt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Xe([rt.lights,rt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};kn.physical={uniforms:Xe([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var vo={r:0,b:0,g:0},$i=new zn,jv=new ae;function Jv(s,t,e,n,i,r,a){let o=new It(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1,v=m(x);v===null?f(o,l):v&&v.isColor&&(f(v,1),y=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,y){let v=m(y);v&&(v.isCubeTexture||v.mapping===dl)?(h===void 0&&(h=new Kt(new Se(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Qs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),$i.copy(y.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jv.makeRotationFromEuler($i)),h.material.toneMapped=Qt.getTransfer(v.colorSpace)!==se,(u!==v||d!==v.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Kt(new yn(2,2),new Hn({name:"BackgroundMaterial",uniforms:Qs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,y){x.getRGB(vo,op(s)),n.buffers.color.setClear(vo.r,vo.g,vo.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(o,l)},render:_,addToRenderList:g}}function Kv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(M,C,L,U,V){let j=!1,$=u(U,L,C);r!==$&&(r=$,c(r.object)),j=p(M,U,L,V),j&&m(M,U,L,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(M,C,L,U),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,C,L){let U=L.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let j=V[C.id];j===void 0&&(j={},V[C.id]=j);let $=j[U];return $===void 0&&($=d(l()),j[U]=$),$}function d(M){let C=[],L=[],U=[];for(let V=0;V<e;V++)C[V]=0,L[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:M,attributes:{},index:null}}function p(M,C,L,U){let V=r.attributes,j=C.attributes,$=0,tt=L.getAttributes();for(let G in tt)if(tt[G].location>=0){let ft=V[G],ot=j[G];if(ot===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ft===void 0||ft.attribute!==ot||ot&&ft.data!==ot.data)return!0;$++}return r.attributesNum!==$||r.index!==U}function m(M,C,L,U){let V={},j=C.attributes,$=0,tt=L.getAttributes();for(let G in tt)if(tt[G].location>=0){let ft=j[G];ft===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));let ot={};ot.attribute=ft,ft&&ft.data&&(ot.data=ft.data),V[G]=ot,$++}r.attributes=V,r.attributesNum=$,r.index=U}function _(){let M=r.newAttributes;for(let C=0,L=M.length;C<L;C++)M[C]=0}function g(M){f(M,0)}function f(M,C){let L=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;L[M]=1,U[M]===0&&(s.enableVertexAttribArray(M),U[M]=1),V[M]!==C&&(s.vertexAttribDivisor(M,C),V[M]=C)}function x(){let M=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==M[L]&&(s.disableVertexAttribArray(L),C[L]=0)}function y(M,C,L,U,V,j,$){$===!0?s.vertexAttribIPointer(M,C,L,V,j):s.vertexAttribPointer(M,C,L,U,V,j)}function v(M,C,L,U){_();let V=U.attributes,j=L.getAttributes(),$=C.defaultAttributeValues;for(let tt in j){let G=j[tt];if(G.location>=0){let st=V[tt];if(st===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){let ft=st.normalized,ot=st.itemSize,Ct=t.get(st);if(Ct===void 0)continue;let Ht=Ct.buffer,X=Ct.type,F=Ct.bytesPerElement,J=X===s.INT||X===s.UNSIGNED_INT||st.gpuType===mu;if(st.isInterleavedBufferAttribute){let q=st.data,it=q.stride,mt=st.offset;if(q.isInstancedInterleavedBuffer){for(let pt=0;pt<G.locationSize;pt++)f(G.location+pt,q.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let pt=0;pt<G.locationSize;pt++)g(G.location+pt);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let pt=0;pt<G.locationSize;pt++)y(G.location+pt,ot/G.locationSize,X,ft,it*F,(mt+ot/G.locationSize*pt)*F,J)}else{if(st.isInstancedBufferAttribute){for(let q=0;q<G.locationSize;q++)f(G.location+q,st.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let q=0;q<G.locationSize;q++)g(G.location+q);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let q=0;q<G.locationSize;q++)y(G.location+q,ot/G.locationSize,X,ft,ot*F,ot/G.locationSize*q*F,J)}}else if($!==void 0){let ft=$[tt];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(G.location,ft);break;case 3:s.vertexAttrib3fv(G.location,ft);break;case 4:s.vertexAttrib4fv(G.location,ft);break;default:s.vertexAttrib1fv(G.location,ft)}}}}x()}function E(){A();for(let M in n){let C=n[M];for(let L in C){let U=C[L];for(let V in U)h(U[V].object),delete U[V];delete C[L]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let L in C){let U=C[L];for(let V in U)h(U[V].object),delete U[V];delete C[L]}delete n[M.id]}function I(M){for(let C in n){let L=n[C];if(L[M.id]===void 0)continue;let U=L[M.id];for(let V in U)h(U[V].object),delete U[V];delete L[M.id]}}function A(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Zv(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Qv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(I){return!(I!==In&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let A=I===fa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==ai&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Fn&&!A)}function l(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:T}}function ty(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ni,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,f=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,y=x*4,v=f.clippingState||null;l.value=v,v=h(m,d,y,p);for(let E=0;E!==y;++E)v[E]=e[E];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let f=p+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,v=p;y!==_;++y,v+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function ey(s){let t=new WeakMap;function e(a,o){return o===jc?a.mapping=js:o===Jc&&(a.mapping=Js),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===jc||o===Jc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ph(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var jo=class extends qo{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vs=4,rf=[.125,.215,.35,.446,.526,.582],ji=20,Rc=new jo,af=new It,Cc=null,Ic=0,Pc=0,Lc=!1,qi=(1+Math.sqrt(5))/2,Os=1/qi,of=[new P(-qi,Os,0),new P(qi,Os,0),new P(-Os,0,qi),new P(Os,0,qi),new P(0,qi,-Os),new P(0,qi,Os),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Jo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Cc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cc,Ic,Pc),this._renderer.xr.enabled=Lc,t.scissorTest=!1,yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:fa,format:In,colorSpace:ar,depthBuffer:!1},i=lf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ny(r)),this._blurMaterial=iy(r,t,e)}return i}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,Rc)}_sceneToCubeUV(t,e,n,i){let o=new ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(af),h.toneMapping=wi,h.autoClear=!1;let p=new Ve({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),m=new Kt(new Se,p),_=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,_=!0):(p.color.copy(af),_=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):x===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let y=this._cubeSize;yo(i,x*y,f>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===js||t.mapping===Js;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cf());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;yo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Rc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=of[(i-r-1)%of.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Kt(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ji-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):ji;g>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ji}`);let f=[],x=0;for(let I=0;I<ji;++I){let A=I/_,b=Math.exp(-A*A/2);f.push(b),I===0?x+=b:I<g&&(x+=2*b)}for(let I=0;I<f.length;I++)f[I]=f[I]/x;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let v=this._sizeLods[i],E=3*v*(i>y-Vs?i-y+Vs:0),T=4*(this._cubeSize-v);yo(e,E,T,3*v,2*v),l.setRenderTarget(e),l.render(u,Rc)}};function ny(s){let t=[],e=[],n=[],i=s,r=s-Vs+1+rf.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Vs?l=rf[a-s+Vs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,_=3,g=2,f=1,x=new Float32Array(_*m*p),y=new Float32Array(g*m*p),v=new Float32Array(f*m*p);for(let T=0;T<p;T++){let I=T%3*2/3-1,A=T>2?0:-1,b=[I,A,0,I+2/3,A,0,I+2/3,A+1,0,I,A,0,I+2/3,A+1,0,I,A+1,0];x.set(b,_*m*T),y.set(d,g*m*T);let M=[T,T,T,T,T,T];v.set(M,f*m*T)}let E=new ve;E.setAttribute("position",new Te(x,_)),E.setAttribute("uv",new Te(y,g)),E.setAttribute("faceIndex",new Te(v,f)),t.push(E),i>Vs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lf(s,t,e){let n=new oi(s,t,e);return n.texture.mapping=dl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function iy(s,t,e){let n=new Float32Array(ji),i=new P(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function cf(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function hf(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Mu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sy(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===jc||l===Jc,h=l===js||l===Js;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Jo(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Jo(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ry(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ay(s,t,e,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let _=d.morphAttributes[m];for(let g=0,f=_.length;g<f;g++)t.remove(_[g])}d.removeEventListener("dispose",a),delete i[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let m in p){let _=p[m];for(let g=0,f=_.length;g<f;g++)t.update(_[g],s.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,m=u.attributes.position,_=0;if(p!==null){let x=p.array;_=p.version;for(let y=0,v=x.length;y<v;y+=3){let E=x[y+0],T=x[y+1],I=x[y+2];d.push(E,T,T,I,I,E)}}else if(m!==void 0){let x=m.array;_=m.version;for(let y=0,v=x.length/3-1;y<v;y+=3){let E=y+0,T=y+1,I=y+2;d.push(E,T,T,I,I,E)}}else return;let g=new(rp(d)?Xo:$o)(d,1);g.version=_;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function oy(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,m){m!==0&&(s.drawElementsInstanced(n,p,r,d*a,m),e.update(p,n,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,n,1)}function u(d,p,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,m);let f=0;for(let x=0;x<m;x++)f+=p[x]*_[x];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ly(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function cy(s,t,e){let n=new WeakMap,i=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let b=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let v=o.attributes.position.count*y,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*E*4*u),I=new Go(T,v,E,u);I.type=Fn,I.needsUpdate=!0;let A=y*4;for(let M=0;M<u;M++){let C=g[M],L=f[M],U=x[M],V=v*E*4*M;for(let j=0;j<C.count;j++){let $=j*A;p===!0&&(i.fromBufferAttribute(C,j),T[V+$+0]=i.x,T[V+$+1]=i.y,T[V+$+2]=i.z,T[V+$+3]=0),m===!0&&(i.fromBufferAttribute(L,j),T[V+$+4]=i.x,T[V+$+5]=i.y,T[V+$+6]=i.z,T[V+$+7]=0),_===!0&&(i.fromBufferAttribute(U,j),T[V+$+8]=i.x,T[V+$+9]=i.y,T[V+$+10]=i.z,T[V+$+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new ut(v,E)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function hy(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ko=class extends tn{constructor(t,e,n,i,r,a,o,l,c,h=$s){if(h!==$s&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$s&&(n=Zi),n===void 0&&h===Zs&&(n=Ks),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cp=new tn,uf=new Ko(1,1),hp=new Go,up=new Ch,dp=new Yo,df=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function or(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=df[i];if(r===void 0&&(r=new Float32Array(i),df[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function pl(s,t){let e=ff[t];e===void 0&&(e=new Int32Array(t),ff[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function uy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function dy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function fy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function py(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function my(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;gf.set(n),s.uniformMatrix2fv(this.addr,!1,gf),Pe(e,n)}}function gy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;mf.set(n),s.uniformMatrix3fv(this.addr,!1,mf),Pe(e,n)}}function _y(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;pf.set(n),s.uniformMatrix4fv(this.addr,!1,pf),Pe(e,n)}}function vy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function yy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function xy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function by(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function My(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Sy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function wy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function Ey(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function Ty(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(uf.compareFunction=sp,r=uf):r=cp,e.setTexture2D(t||r,i)}function Ay(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||up,i)}function Ry(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||dp,i)}function Cy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||hp,i)}function Iy(s){switch(s){case 5126:return uy;case 35664:return dy;case 35665:return fy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return _y;case 5124:case 35670:return vy;case 35667:case 35671:return yy;case 35668:case 35672:return xy;case 35669:case 35673:return by;case 5125:return My;case 36294:return Sy;case 36295:return wy;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}function Py(s,t){s.uniform1fv(this.addr,t)}function Ly(s,t){let e=or(t,this.size,2);s.uniform2fv(this.addr,e)}function Dy(s,t){let e=or(t,this.size,3);s.uniform3fv(this.addr,e)}function Uy(s,t){let e=or(t,this.size,4);s.uniform4fv(this.addr,e)}function ky(s,t){let e=or(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Oy(s,t){let e=or(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ny(s,t){let e=or(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Fy(s,t){s.uniform1iv(this.addr,t)}function zy(s,t){s.uniform2iv(this.addr,t)}function By(s,t){s.uniform3iv(this.addr,t)}function Hy(s,t){s.uniform4iv(this.addr,t)}function Vy(s,t){s.uniform1uiv(this.addr,t)}function Gy(s,t){s.uniform2uiv(this.addr,t)}function Wy(s,t){s.uniform3uiv(this.addr,t)}function $y(s,t){s.uniform4uiv(this.addr,t)}function Xy(s,t,e){let n=this.cache,i=t.length,r=pl(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||cp,r[a])}function qy(s,t,e){let n=this.cache,i=t.length,r=pl(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||up,r[a])}function Yy(s,t,e){let n=this.cache,i=t.length,r=pl(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||dp,r[a])}function jy(s,t,e){let n=this.cache,i=t.length,r=pl(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||hp,r[a])}function Jy(s){switch(s){case 5126:return Py;case 35664:return Ly;case 35665:return Dy;case 35666:return Uy;case 35674:return ky;case 35675:return Oy;case 35676:return Ny;case 5124:case 35670:return Fy;case 35667:case 35671:return zy;case 35668:case 35672:return By;case 35669:case 35673:return Hy;case 5125:return Vy;case 36294:return Gy;case 36295:return Wy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return Yy;case 36289:case 36303:case 36311:case 36292:return jy}}var Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iy(e.type)}},Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jy(e.type)}},Uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function _f(s,t){s.seq.push(t),s.map[t.id]=t}function Ky(s,t,e){let n=s.name,i=n.length;for(Dc.lastIndex=0;;){let r=Dc.exec(n),a=Dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){_f(e,c===void 0?new Lh(o,s,t):new Dh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Uh(o),_f(e,u)),e=u}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Ky(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function vf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Zy=37297,Qy=0;function tx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yf=new kt;function ex(s){Qt._getMatrix(yf,Qt.workingColorSpace,s);let t=`mat3( ${yf.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case fl:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function xf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+tx(s.getShaderSource(t),a)}else return i}function nx(s,t){let e=ex(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ix(s,t){let e;switch(t){case Rg:e="Linear";break;case Cg:e="Reinhard";break;case Ig:e="Cineon";break;case Pg:e="ACESFilmic";break;case Dg:e="AgX";break;case Ug:e="Neutral";break;case Lg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xo=new P;function sx(){Qt.getLuminanceCoefficients(xo);let s=xo.x.toFixed(4),t=xo.y.toFixed(4),e=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function ax(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ox(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function $r(s){return s!==""}function bf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(s){return s.replace(lx,hx)}var cx=new Map;function hx(s,t){let e=zt[t];if(e===void 0){let n=cx.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kh(e)}var ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(s){return s.replace(ux,dx)}function dx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function wf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Xf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function px(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case js:case Js:t="ENVMAP_TYPE_CUBE";break;case dl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Js&&(t="ENVMAP_MODE_REFRACTION"),t}function gx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case pu:t="ENVMAP_BLENDING_MULTIPLY";break;case Tg:t="ENVMAP_BLENDING_MIX";break;case Ag:t="ENVMAP_BLENDING_ADD";break}return t}function _x(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=fx(e),c=px(e),h=mx(e),u=gx(e),d=_x(e),p=rx(e),m=ax(r),_=i.createProgram(),g,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter($r).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter($r).join(`
`),f.length>0&&(f+=`
`)):(g=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),f=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?zt.tonemapping_pars_fragment:"",e.toneMapping!==wi?ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),a=kh(a),a=bf(a,e),a=Mf(a,e),o=kh(o),o=bf(o,e),o=Mf(o,e),a=Sf(a),o=Sf(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=x+g+a,v=x+f+o,E=vf(i,i.VERTEX_SHADER,y),T=vf(i,i.FRAGMENT_SHADER,v);i.attachShader(_,E),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function I(C){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(E).trim(),V=i.getShaderInfoLog(T).trim(),j=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,E,T);else{let tt=xf(i,E,"vertex"),G=xf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+tt+`
`+G)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||V==="")&&($=!1);$&&(C.diagnostics={runnable:j,programLog:L,vertexShader:{log:U,prefix:g},fragmentShader:{log:V,prefix:f}})}i.deleteShader(E),i.deleteShader(T),A=new qs(i,_),b=ox(i,_)}let A;this.getUniforms=function(){return A===void 0&&I(this),A};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Zy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=T,this}var yx=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nh(t),e.set(t,n)),n}},Nh=class{constructor(t){this.id=yx++,this.code=t,this.usedTimes=0}};function xx(s,t,e,n,i,r,a){let o=new Wo,l=new Oh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,C,L,U){let V=L.fog,j=U.geometry,$=b.isMeshStandardMaterial?L.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||$),G=tt&&tt.mapping===dl?tt.image.height:null,st=m[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ft=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ot=ft!==void 0?ft.length:0,Ct=0;j.morphAttributes.position!==void 0&&(Ct=1),j.morphAttributes.normal!==void 0&&(Ct=2),j.morphAttributes.color!==void 0&&(Ct=3);let Ht,X,F,J;if(st){let ie=kn[st];Ht=ie.vertexShader,X=ie.fragmentShader}else Ht=b.vertexShader,X=b.fragmentShader,l.update(b),F=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);let q=s.getRenderTarget(),it=s.state.buffers.depth.getReversed(),mt=U.isInstancedMesh===!0,pt=U.isBatchedMesh===!0,Gt=!!b.map,Bt=!!b.matcap,Me=!!tt,N=!!b.aoMap,gn=!!b.lightMap,Yt=!!b.bumpMap,jt=!!b.normalMap,At=!!b.displacementMap,fe=!!b.emissiveMap,Tt=!!b.metalnessMap,R=!!b.roughnessMap,S=b.anisotropy>0,z=b.clearcoat>0,K=b.dispersion>0,Q=b.iridescence>0,Y=b.sheen>0,wt=b.transmission>0,lt=S&&!!b.anisotropyMap,gt=z&&!!b.clearcoatMap,Zt=z&&!!b.clearcoatNormalMap,et=z&&!!b.clearcoatRoughnessMap,_t=Q&&!!b.iridescenceMap,Rt=Q&&!!b.iridescenceThicknessMap,Pt=Y&&!!b.sheenColorMap,vt=Y&&!!b.sheenRoughnessMap,Jt=!!b.specularMap,Nt=!!b.specularColorMap,le=!!b.specularIntensityMap,D=wt&&!!b.transmissionMap,at=wt&&!!b.thicknessMap,W=!!b.gradientMap,Z=!!b.alphaMap,dt=b.alphaTest>0,ct=!!b.alphaHash,Dt=!!b.extensions,ye=wi;b.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ye=s.toneMapping);let Ne={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:Ht,fragmentShader:X,defines:b.defines,customVertexShaderID:F,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:pt,batchingColor:pt&&U._colorsTexture!==null,instancing:mt,instancingColor:mt&&U.instanceColor!==null,instancingMorph:mt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ar,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:Bt,envMap:Me,envMapMode:Me&&tt.mapping,envMapCubeUVHeight:G,aoMap:N,lightMap:gn,bumpMap:Yt,normalMap:jt,displacementMap:d&&At,emissiveMap:fe,normalMapObjectSpace:jt&&b.normalMapType===Fg,normalMapTangentSpace:jt&&b.normalMapType===ip,metalnessMap:Tt,roughnessMap:R,anisotropy:S,anisotropyMap:lt,clearcoat:z,clearcoatMap:gt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:et,dispersion:K,iridescence:Q,iridescenceMap:_t,iridescenceThicknessMap:Rt,sheen:Y,sheenColorMap:Pt,sheenRoughnessMap:vt,specularMap:Jt,specularColorMap:Nt,specularIntensityMap:le,transmission:wt,transmissionMap:D,thicknessMap:at,gradientMap:W,opaque:b.transparent===!1&&b.blending===Ws&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:dt,alphaHash:ct,combine:b.combine,mapUv:Gt&&_(b.map.channel),aoMapUv:N&&_(b.aoMap.channel),lightMapUv:gn&&_(b.lightMap.channel),bumpMapUv:Yt&&_(b.bumpMap.channel),normalMapUv:jt&&_(b.normalMap.channel),displacementMapUv:At&&_(b.displacementMap.channel),emissiveMapUv:fe&&_(b.emissiveMap.channel),metalnessMapUv:Tt&&_(b.metalnessMap.channel),roughnessMapUv:R&&_(b.roughnessMap.channel),anisotropyMapUv:lt&&_(b.anisotropyMap.channel),clearcoatMapUv:gt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&_(b.sheenRoughnessMap.channel),specularMapUv:Jt&&_(b.specularMap.channel),specularColorMapUv:Nt&&_(b.specularColorMap.channel),specularIntensityMapUv:le&&_(b.specularIntensityMap.channel),transmissionMapUv:D&&_(b.transmissionMap.channel),thicknessMapUv:at&&_(b.thicknessMap.channel),alphaMapUv:Z&&_(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(jt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!j.attributes.uv&&(Gt||Z),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:it,skinning:U.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Ct,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&Qt.getTransfer(b.map.colorSpace)===se,decodeVideoTextureEmissive:fe&&b.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(b.emissiveMap.colorSpace)===se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===qe,flipSided:b.side===Qe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Dt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&b.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(x(M,b),y(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let M=m[b.type],C;if(M){let L=kn[M];C=h0.clone(L.uniforms)}else C=b.uniforms;return C}function E(b,M){let C;for(let L=0,U=h.length;L<U;L++){let V=h[L];if(V.cacheKey===M){C=V,++C.usedTimes;break}}return C===void 0&&(C=new vx(s,M,b,r),h.push(C)),C}function T(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function I(b){l.remove(b)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:I,programs:h,dispose:A}}function bx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Mx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ef(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,p,m,_,g){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=_,f.group=g),t++,f}function o(u,d,p,m,_,g){let f=a(u,d,p,m,_,g);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(u,d,p,m,_,g){let f=a(u,d,p,m,_,g);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Mx),n.length>1&&n.sort(d||Ef),i.length>1&&i.sort(d||Ef)}function h(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Sx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Tf,s.set(n,[a])):i>=r.length?(a=new Tf,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function wx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new It};break;case"SpotLight":e={position:new P,direction:new P,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Ex(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Tx=0;function Ax(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Rx(s){let t=new wx,e=Ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new ae,a=new ae;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,m=0,_=0,g=0,f=0,x=0,y=0,v=0,E=0,T=0,I=0;c.sort(Ax);for(let b=0,M=c.length;b<M;b++){let C=c[b],L=C.color,U=C.intensity,V=C.distance,j=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*U,u+=L.g*U,d+=L.b*U;else if(C.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(C.sh.coefficients[$],U);I++}else if(C.isDirectionalLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,G=e.get(C);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=C.shadow.matrix,x++}n.directional[p]=$,p++}else if(C.isSpotLight){let $=t.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(L).multiplyScalar(U),$.distance=V,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[_]=$;let tt=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,tt.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=tt.matrix,C.castShadow){let G=e.get(C);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=j,v++}_++}else if(C.isRectAreaLight){let $=t.get(C);$.color.copy(L).multiplyScalar(U),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=$,g++}else if(C.isPointLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){let tt=C.shadow,G=e.get(C);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,G.shadowCameraNear=tt.camera.near,G.shadowCameraFar=tt.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=C.shadow.matrix,y++}n.point[m]=$,m++}else if(C.isHemisphereLight){let $=t.get(C);$.skyColor.copy(C.color).multiplyScalar(U),$.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[f]=$,f++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==p||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==f||A.numDirectionalShadows!==x||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==E||A.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=I,A.directionalLength=p,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=f,A.numDirectionalShadows=x,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=E,A.numLightProbes=I,n.version=Tx++)}function l(c,h){let u=0,d=0,p=0,m=0,_=0,g=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){let y=c[f];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Af(s){let t=new Rx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Cx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Af(s),t.set(i,[o])):r>=a.length?(o=new Af(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fh=class extends Bn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zh=class extends Bn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Px=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Lx(s,t,e){let n=new Qr,i=new ut,r=new ut,a=new be,o=new Fh({depthPacking:Ng}),l=new zh,c={},h=e.maxTextureSize,u={[Ei]:Qe,[Qe]:Ei,[qe]:qe},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Ix,fragmentShader:Px}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Kt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xf;let f=this.type;this.render=function(T,I,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let b=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Si),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=f!==ei&&this.type===ei,V=f===ei&&this.type!==ei;for(let j=0,$=T.length;j<$;j++){let tt=T[j],G=tt.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let st=G.getFrameExtents();if(i.multiply(st),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,G.mapSize.y=r.y)),G.map===null||U===!0||V===!0){let ot=this.type!==ei?{minFilter:pn,magFilter:pn}:{};G.map!==null&&G.map.dispose(),G.map=new oi(i.x,i.y,ot),G.map.texture.name=tt.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let ft=G.getViewportCount();for(let ot=0;ot<ft;ot++){let Ct=G.getViewport(ot);a.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),L.viewport(a),G.updateMatrices(tt,ot),n=G.getFrustum(),v(I,A,G.camera,tt,this.type)}G.isPointLightShadow!==!0&&this.type===ei&&x(G,A),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(b,M,C)};function x(T,I){let A=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new oi(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(I,null,A,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(I,null,A,p,_,null)}function y(T,I,A,b){let M=null,C=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?l:o,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let L=M.uuid,U=I.uuid,V=c[L];V===void 0&&(V={},c[L]=V);let j=V[U];j===void 0&&(j=M.clone(),V[U]=j,I.addEventListener("dispose",E)),M=j}if(M.visible=I.visible,M.wireframe=I.wireframe,b===ei?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=s.properties.get(M);L.light=A}return M}function v(T,I,A,b,M){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ei)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let U=t.update(T),V=T.material;if(Array.isArray(V)){let j=U.groups;for(let $=0,tt=j.length;$<tt;$++){let G=j[$],st=V[G.materialIndex];if(st&&st.visible){let ft=y(T,st,b,M);T.onBeforeShadow(s,T,I,A,U,ft,G),s.renderBufferDirect(A,null,U,ft,T,G),T.onAfterShadow(s,T,I,A,U,ft,G)}}}else if(V.visible){let j=y(T,V,b,M);T.onBeforeShadow(s,T,I,A,U,j,null),s.renderBufferDirect(A,null,U,j,T,null),T.onAfterShadow(s,T,I,A,U,j,null)}}let L=T.children;for(let U=0,V=L.length;U<V;U++)v(L[U],I,A,b,M)}function E(T){T.target.removeEventListener("dispose",E);for(let A in c){let b=c[A],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Dx={[Vc]:Gc,[Wc]:qc,[$c]:Yc,[Ys]:Xc,[Gc]:Vc,[qc]:Wc,[Yc]:$c,[Xc]:Ys};function Ux(s,t){function e(){let D=!1,at=new be,W=null,Z=new be(0,0,0,0);return{setMask:function(dt){W!==dt&&!D&&(s.colorMask(dt,dt,dt,dt),W=dt)},setLocked:function(dt){D=dt},setClear:function(dt,ct,Dt,ye,Ne){Ne===!0&&(dt*=ye,ct*=ye,Dt*=ye),at.set(dt,ct,Dt,ye),Z.equals(at)===!1&&(s.clearColor(dt,ct,Dt,ye),Z.copy(at))},reset:function(){D=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let D=!1,at=!1,W=null,Z=null,dt=null;return{setReversed:function(ct){if(at!==ct){let Dt=t.get("EXT_clip_control");at?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);let ye=dt;dt=null,this.setClear(ye)}at=ct},getReversed:function(){return at},setTest:function(ct){ct?q(s.DEPTH_TEST):it(s.DEPTH_TEST)},setMask:function(ct){W!==ct&&!D&&(s.depthMask(ct),W=ct)},setFunc:function(ct){if(at&&(ct=Dx[ct]),Z!==ct){switch(ct){case Vc:s.depthFunc(s.NEVER);break;case Gc:s.depthFunc(s.ALWAYS);break;case Wc:s.depthFunc(s.LESS);break;case Ys:s.depthFunc(s.LEQUAL);break;case $c:s.depthFunc(s.EQUAL);break;case Xc:s.depthFunc(s.GEQUAL);break;case qc:s.depthFunc(s.GREATER);break;case Yc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=ct}},setLocked:function(ct){D=ct},setClear:function(ct){dt!==ct&&(at&&(ct=1-ct),s.clearDepth(ct),dt=ct)},reset:function(){D=!1,W=null,Z=null,dt=null,at=!1}}}function i(){let D=!1,at=null,W=null,Z=null,dt=null,ct=null,Dt=null,ye=null,Ne=null;return{setTest:function(ie){D||(ie?q(s.STENCIL_TEST):it(s.STENCIL_TEST))},setMask:function(ie){at!==ie&&!D&&(s.stencilMask(ie),at=ie)},setFunc:function(ie,Sn,Yn){(W!==ie||Z!==Sn||dt!==Yn)&&(s.stencilFunc(ie,Sn,Yn),W=ie,Z=Sn,dt=Yn)},setOp:function(ie,Sn,Yn){(ct!==ie||Dt!==Sn||ye!==Yn)&&(s.stencilOp(ie,Sn,Yn),ct=ie,Dt=Sn,ye=Yn)},setLocked:function(ie){D=ie},setClear:function(ie){Ne!==ie&&(s.clearStencil(ie),Ne=ie)},reset:function(){D=!1,at=null,W=null,Z=null,dt=null,ct=null,Dt=null,ye=null,Ne=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,_=!1,g=null,f=null,x=null,y=null,v=null,E=null,T=null,I=new It(0,0,0),A=0,b=!1,M=null,C=null,L=null,U=null,V=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,tt=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=tt>=1):G.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=tt>=2);let st=null,ft={},ot=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),Ht=new be().fromArray(ot),X=new be().fromArray(Ct);function F(D,at,W,Z){let dt=new Uint8Array(4),ct=s.createTexture();s.bindTexture(D,ct),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<W;Dt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(at+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return ct}let J={};J[s.TEXTURE_2D]=F(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=F(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=F(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=F(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(s.DEPTH_TEST),a.setFunc(Ys),Yt(!1),jt(Id),q(s.CULL_FACE),N(Si);function q(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function it(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function mt(D,at){return u[D]!==at?(s.bindFramebuffer(D,at),u[D]=at,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=at),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=at),!0):!1}function pt(D,at){let W=p,Z=!1;if(D){W=d.get(at),W===void 0&&(W=[],d.set(at,W));let dt=D.textures;if(W.length!==dt.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,Dt=dt.length;ct<Dt;ct++)W[ct]=s.COLOR_ATTACHMENT0+ct;W.length=dt.length,Z=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,Z=!0);Z&&s.drawBuffers(W)}function Gt(D){return m!==D?(s.useProgram(D),m=D,!0):!1}let Bt={[Yi]:s.FUNC_ADD,[cg]:s.FUNC_SUBTRACT,[hg]:s.FUNC_REVERSE_SUBTRACT};Bt[ug]=s.MIN,Bt[dg]=s.MAX;let Me={[fg]:s.ZERO,[pg]:s.ONE,[mg]:s.SRC_COLOR,[Bc]:s.SRC_ALPHA,[bg]:s.SRC_ALPHA_SATURATE,[yg]:s.DST_COLOR,[_g]:s.DST_ALPHA,[gg]:s.ONE_MINUS_SRC_COLOR,[Hc]:s.ONE_MINUS_SRC_ALPHA,[xg]:s.ONE_MINUS_DST_COLOR,[vg]:s.ONE_MINUS_DST_ALPHA,[Mg]:s.CONSTANT_COLOR,[Sg]:s.ONE_MINUS_CONSTANT_COLOR,[wg]:s.CONSTANT_ALPHA,[Eg]:s.ONE_MINUS_CONSTANT_ALPHA};function N(D,at,W,Z,dt,ct,Dt,ye,Ne,ie){if(D===Si){_===!0&&(it(s.BLEND),_=!1);return}if(_===!1&&(q(s.BLEND),_=!0),D!==lg){if(D!==g||ie!==b){if((f!==Yi||v!==Yi)&&(s.blendEquation(s.FUNC_ADD),f=Yi,v=Yi),ie)switch(D){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fo:s.blendFunc(s.ONE,s.ONE);break;case Pd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ld:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Pd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ld:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,y=null,E=null,T=null,I.set(0,0,0),A=0,g=D,b=ie}return}dt=dt||at,ct=ct||W,Dt=Dt||Z,(at!==f||dt!==v)&&(s.blendEquationSeparate(Bt[at],Bt[dt]),f=at,v=dt),(W!==x||Z!==y||ct!==E||Dt!==T)&&(s.blendFuncSeparate(Me[W],Me[Z],Me[ct],Me[Dt]),x=W,y=Z,E=ct,T=Dt),(ye.equals(I)===!1||Ne!==A)&&(s.blendColor(ye.r,ye.g,ye.b,Ne),I.copy(ye),A=Ne),g=D,b=!1}function gn(D,at){D.side===qe?it(s.CULL_FACE):q(s.CULL_FACE);let W=D.side===Qe;at&&(W=!W),Yt(W),D.blending===Ws&&D.transparent===!1?N(Si):N(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Z=D.stencilWrite;o.setTest(Z),Z&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),fe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):it(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(D){M!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),M=D)}function jt(D){D!==ag?(q(s.CULL_FACE),D!==C&&(D===Id?s.cullFace(s.BACK):D===og?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):it(s.CULL_FACE),C=D}function At(D){D!==L&&($&&s.lineWidth(D),L=D)}function fe(D,at,W){D?(q(s.POLYGON_OFFSET_FILL),(U!==at||V!==W)&&(s.polygonOffset(at,W),U=at,V=W)):it(s.POLYGON_OFFSET_FILL)}function Tt(D){D?q(s.SCISSOR_TEST):it(s.SCISSOR_TEST)}function R(D){D===void 0&&(D=s.TEXTURE0+j-1),st!==D&&(s.activeTexture(D),st=D)}function S(D,at,W){W===void 0&&(st===null?W=s.TEXTURE0+j-1:W=st);let Z=ft[W];Z===void 0&&(Z={type:void 0,texture:void 0},ft[W]=Z),(Z.type!==D||Z.texture!==at)&&(st!==W&&(s.activeTexture(W),st=W),s.bindTexture(D,at||J[D]),Z.type=D,Z.texture=at)}function z(){let D=ft[st];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Zt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(D){Ht.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Ht.copy(D))}function vt(D){X.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function Jt(D,at){let W=c.get(at);W===void 0&&(W=new WeakMap,c.set(at,W));let Z=W.get(D);Z===void 0&&(Z=s.getUniformBlockIndex(at,D.name),W.set(D,Z))}function Nt(D,at){let Z=c.get(at).get(D);l.get(at)!==Z&&(s.uniformBlockBinding(at,Z,D.__bindingPointIndex),l.set(at,Z))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},st=null,ft={},u={},d=new WeakMap,p=[],m=null,_=!1,g=null,f=null,x=null,y=null,v=null,E=null,T=null,I=new It(0,0,0),A=0,b=!1,M=null,C=null,L=null,U=null,V=null,Ht.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:it,bindFramebuffer:mt,drawBuffers:pt,useProgram:Gt,setBlending:N,setMaterial:gn,setFlipSided:Yt,setCullFace:jt,setLineWidth:At,setPolygonOffset:fe,setScissorTest:Tt,activeTexture:R,bindTexture:S,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:_t,texImage3D:Rt,updateUBOMapping:Jt,uniformBlockBinding:Nt,texStorage2D:Zt,texStorage3D:et,texSubImage2D:Y,texSubImage3D:wt,compressedTexSubImage2D:lt,compressedTexSubImage3D:gt,scissor:Pt,viewport:vt,reset:le}}function Rf(s,t,e,n){let i=kx(n);switch(e){case Kf:return s*t;case Qf:return s*t;case tp:return s*t*2;case vu:return s*t/i.components*i.byteLength;case yu:return s*t/i.components*i.byteLength;case ep:return s*t*2/i.components*i.byteLength;case xu:return s*t*2/i.components*i.byteLength;case Zf:return s*t*3/i.components*i.byteLength;case In:return s*t*4/i.components*i.byteLength;case bu:return s*t*4/i.components*i.byteLength;case Do:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qc:case eh:return Math.max(s,16)*Math.max(t,8)/4;case Zc:case th:return Math.max(s,8)*Math.max(t,8)/2;case nh:case ih:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case oh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case lh:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ch:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case hh:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case uh:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case dh:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ph:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case mh:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case gh:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case _h:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case vh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case No:case yh:case xh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case np:case bh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Mh:case Sh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kx(s){switch(s){case ai:case Yf:return{byteLength:1,components:1};case Kr:case jf:case fa:return{byteLength:2,components:1};case gu:case _u:return{byteLength:2,components:4};case Zi:case mu:case Fn:return{byteLength:4,components:1};case Jf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Ox(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return p?new OffscreenCanvas(R,S):Ho("canvas")}function _(R,S,z){let K=1,Q=Tt(R);if((Q.width>z||Q.height>z)&&(K=z/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Y=Math.floor(K*Q.width),wt=Math.floor(K*Q.height);u===void 0&&(u=m(Y,wt));let lt=S?m(Y,wt):u;return lt.width=Y,lt.height=wt,lt.getContext("2d").drawImage(R,0,0,Y,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+wt+")."),lt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function g(R){return R.generateMipmaps}function f(R){s.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(R,S,z,K,Q=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=S;if(S===s.RED&&(z===s.FLOAT&&(Y=s.R32F),z===s.HALF_FLOAT&&(Y=s.R16F),z===s.UNSIGNED_BYTE&&(Y=s.R8)),S===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.R8UI),z===s.UNSIGNED_SHORT&&(Y=s.R16UI),z===s.UNSIGNED_INT&&(Y=s.R32UI),z===s.BYTE&&(Y=s.R8I),z===s.SHORT&&(Y=s.R16I),z===s.INT&&(Y=s.R32I)),S===s.RG&&(z===s.FLOAT&&(Y=s.RG32F),z===s.HALF_FLOAT&&(Y=s.RG16F),z===s.UNSIGNED_BYTE&&(Y=s.RG8)),S===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RG8UI),z===s.UNSIGNED_SHORT&&(Y=s.RG16UI),z===s.UNSIGNED_INT&&(Y=s.RG32UI),z===s.BYTE&&(Y=s.RG8I),z===s.SHORT&&(Y=s.RG16I),z===s.INT&&(Y=s.RG32I)),S===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),z===s.UNSIGNED_INT&&(Y=s.RGB32UI),z===s.BYTE&&(Y=s.RGB8I),z===s.SHORT&&(Y=s.RGB16I),z===s.INT&&(Y=s.RGB32I)),S===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),z===s.UNSIGNED_INT&&(Y=s.RGBA32UI),z===s.BYTE&&(Y=s.RGBA8I),z===s.SHORT&&(Y=s.RGBA16I),z===s.INT&&(Y=s.RGBA32I)),S===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),S===s.RGBA){let wt=Q?fl:Qt.getTransfer(K);z===s.FLOAT&&(Y=s.RGBA32F),z===s.HALF_FLOAT&&(Y=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Y=wt===se?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(R,S){let z;return R?S===null||S===Zi||S===Ks?z=s.DEPTH24_STENCIL8:S===Fn?z=s.DEPTH32F_STENCIL8:S===Kr&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zi||S===Ks?z=s.DEPTH_COMPONENT24:S===Fn?z=s.DEPTH_COMPONENT32F:S===Kr&&(z=s.DEPTH_COMPONENT16),z}function E(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==Nn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function T(R){let S=R.target;S.removeEventListener("dispose",T),A(S),S.isVideoTexture&&h.delete(S)}function I(R){let S=R.target;S.removeEventListener("dispose",I),M(S)}function A(R){let S=n.get(R);if(S.__webglInit===void 0)return;let z=R.source,K=d.get(z);if(K){let Q=K[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(R),Object.keys(K).length===0&&d.delete(z)}n.remove(R)}function b(R){let S=n.get(R);s.deleteTexture(S.__webglTexture);let z=R.source,K=d.get(z);delete K[S.__cacheKey],a.memory.textures--}function M(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Q=0;Q<S.__webglFramebuffer[K].length;Q++)s.deleteFramebuffer(S.__webglFramebuffer[K][Q]);else s.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)s.deleteFramebuffer(S.__webglFramebuffer[K]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=R.textures;for(let K=0,Q=z.length;K<Q;K++){let Y=n.get(z[K]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(z[K])}n.remove(R)}let C=0;function L(){C=0}function U(){let R=C;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),C+=1,R}function V(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function j(R,S){let z=n.get(R);if(R.isVideoTexture&&At(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){let K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,R,S);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+S)}function $(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){X(z,R,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+S)}function tt(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){X(z,R,S);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+S)}function G(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){F(z,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+S)}let st={[Jr]:s.REPEAT,[Ji]:s.CLAMP_TO_EDGE,[Kc]:s.MIRRORED_REPEAT},ft={[pn]:s.NEAREST,[kg]:s.NEAREST_MIPMAP_NEAREST,[Qa]:s.NEAREST_MIPMAP_LINEAR,[Nn]:s.LINEAR,[sc]:s.LINEAR_MIPMAP_NEAREST,[Ki]:s.LINEAR_MIPMAP_LINEAR},ot={[zg]:s.NEVER,[$g]:s.ALWAYS,[Bg]:s.LESS,[sp]:s.LEQUAL,[Hg]:s.EQUAL,[Wg]:s.GEQUAL,[Vg]:s.GREATER,[Gg]:s.NOTEQUAL};function Ct(R,S){if(S.type===Fn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Nn||S.magFilter===sc||S.magFilter===Qa||S.magFilter===Ki||S.minFilter===Nn||S.minFilter===sc||S.minFilter===Qa||S.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,st[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,st[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,st[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ft[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ft[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==Qa&&S.minFilter!==Ki||S.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ht(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",T));let K=S.source,Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));let Y=V(S);if(Y!==R.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[Y].usedTimes++;let wt=Q[R.__cacheKey];wt!==void 0&&(Q[R.__cacheKey].usedTimes--,wt.usedTimes===0&&b(S)),R.__cacheKey=Y,R.__webglTexture=Q[Y].texture}return z}function X(R,S,z){let K=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=s.TEXTURE_3D);let Q=Ht(R,S),Y=S.source;e.bindTexture(K,R.__webglTexture,s.TEXTURE0+z);let wt=n.get(Y);if(Y.version!==wt.__version||Q===!0){e.activeTexture(s.TEXTURE0+z);let lt=Qt.getPrimaries(Qt.workingColorSpace),gt=S.colorSpace===bi?null:Qt.getPrimaries(S.colorSpace),Zt=S.colorSpace===bi||lt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let et=_(S.image,!1,i.maxTextureSize);et=fe(S,et);let _t=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),Pt=y(S.internalFormat,_t,Rt,S.colorSpace,S.isVideoTexture);Ct(K,S);let vt,Jt=S.mipmaps,Nt=S.isVideoTexture!==!0,le=wt.__version===void 0||Q===!0,D=Y.dataReady,at=E(S,et);if(S.isDepthTexture)Pt=v(S.format===Zs,S.type),le&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,Pt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Pt,et.width,et.height,0,_t,Rt,null));else if(S.isDataTexture)if(Jt.length>0){Nt&&le&&e.texStorage2D(s.TEXTURE_2D,at,Pt,Jt[0].width,Jt[0].height);for(let W=0,Z=Jt.length;W<Z;W++)vt=Jt[W],Nt?D&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,vt.width,vt.height,_t,Rt,vt.data):e.texImage2D(s.TEXTURE_2D,W,Pt,vt.width,vt.height,0,_t,Rt,vt.data);S.generateMipmaps=!1}else Nt?(le&&e.texStorage2D(s.TEXTURE_2D,at,Pt,et.width,et.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,_t,Rt,et.data)):e.texImage2D(s.TEXTURE_2D,0,Pt,et.width,et.height,0,_t,Rt,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Nt&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Pt,Jt[0].width,Jt[0].height,et.depth);for(let W=0,Z=Jt.length;W<Z;W++)if(vt=Jt[W],S.format!==In)if(_t!==null)if(Nt){if(D)if(S.layerUpdates.size>0){let dt=Rf(vt.width,vt.height,S.format,S.type);for(let ct of S.layerUpdates){let Dt=vt.data.subarray(ct*dt/vt.data.BYTES_PER_ELEMENT,(ct+1)*dt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ct,vt.width,vt.height,1,_t,Dt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,vt.width,vt.height,et.depth,_t,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Pt,vt.width,vt.height,et.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,vt.width,vt.height,et.depth,_t,Rt,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Pt,vt.width,vt.height,et.depth,0,_t,Rt,vt.data)}else{Nt&&le&&e.texStorage2D(s.TEXTURE_2D,at,Pt,Jt[0].width,Jt[0].height);for(let W=0,Z=Jt.length;W<Z;W++)vt=Jt[W],S.format!==In?_t!==null?Nt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,vt.width,vt.height,_t,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Pt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?D&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,vt.width,vt.height,_t,Rt,vt.data):e.texImage2D(s.TEXTURE_2D,W,Pt,vt.width,vt.height,0,_t,Rt,vt.data)}else if(S.isDataArrayTexture)if(Nt){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Pt,et.width,et.height,et.depth),D)if(S.layerUpdates.size>0){let W=Rf(et.width,et.height,S.format,S.type);for(let Z of S.layerUpdates){let dt=et.data.subarray(Z*W/et.data.BYTES_PER_ELEMENT,(Z+1)*W/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,et.width,et.height,1,_t,Rt,dt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,Rt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Pt,et.width,et.height,et.depth,0,_t,Rt,et.data);else if(S.isData3DTexture)Nt?(le&&e.texStorage3D(s.TEXTURE_3D,at,Pt,et.width,et.height,et.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,Rt,et.data)):e.texImage3D(s.TEXTURE_3D,0,Pt,et.width,et.height,et.depth,0,_t,Rt,et.data);else if(S.isFramebufferTexture){if(le)if(Nt)e.texStorage2D(s.TEXTURE_2D,at,Pt,et.width,et.height);else{let W=et.width,Z=et.height;for(let dt=0;dt<at;dt++)e.texImage2D(s.TEXTURE_2D,dt,Pt,W,Z,0,_t,Rt,null),W>>=1,Z>>=1}}else if(Jt.length>0){if(Nt&&le){let W=Tt(Jt[0]);e.texStorage2D(s.TEXTURE_2D,at,Pt,W.width,W.height)}for(let W=0,Z=Jt.length;W<Z;W++)vt=Jt[W],Nt?D&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,_t,Rt,vt):e.texImage2D(s.TEXTURE_2D,W,Pt,_t,Rt,vt);S.generateMipmaps=!1}else if(Nt){if(le){let W=Tt(et);e.texStorage2D(s.TEXTURE_2D,at,Pt,W.width,W.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Rt,et)}else e.texImage2D(s.TEXTURE_2D,0,Pt,_t,Rt,et);g(S)&&f(K),wt.__version=Y.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function F(R,S,z){if(S.image.length!==6)return;let K=Ht(R,S),Q=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);let Y=n.get(Q);if(Q.version!==Y.__version||K===!0){e.activeTexture(s.TEXTURE0+z);let wt=Qt.getPrimaries(Qt.workingColorSpace),lt=S.colorSpace===bi?null:Qt.getPrimaries(S.colorSpace),gt=S.colorSpace===bi||wt===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Zt=S.isCompressedTexture||S.image[0].isCompressedTexture,et=S.image[0]&&S.image[0].isDataTexture,_t=[];for(let Z=0;Z<6;Z++)!Zt&&!et?_t[Z]=_(S.image[Z],!0,i.maxCubemapSize):_t[Z]=et?S.image[Z].image:S.image[Z],_t[Z]=fe(S,_t[Z]);let Rt=_t[0],Pt=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),Jt=y(S.internalFormat,Pt,vt,S.colorSpace),Nt=S.isVideoTexture!==!0,le=Y.__version===void 0||K===!0,D=Q.dataReady,at=E(S,Rt);Ct(s.TEXTURE_CUBE_MAP,S);let W;if(Zt){Nt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Jt,Rt.width,Rt.height);for(let Z=0;Z<6;Z++){W=_t[Z].mipmaps;for(let dt=0;dt<W.length;dt++){let ct=W[dt];S.format!==In?Pt!==null?Nt?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,0,0,ct.width,ct.height,Pt,ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,Jt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,0,0,ct.width,ct.height,Pt,vt,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,Jt,ct.width,ct.height,0,Pt,vt,ct.data)}}}else{if(W=S.mipmaps,Nt&&le){W.length>0&&at++;let Z=Tt(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Jt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(et){Nt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,_t[Z].width,_t[Z].height,Pt,vt,_t[Z].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Jt,_t[Z].width,_t[Z].height,0,Pt,vt,_t[Z].data);for(let dt=0;dt<W.length;dt++){let Dt=W[dt].image[Z].image;Nt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,0,0,Dt.width,Dt.height,Pt,vt,Dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,Jt,Dt.width,Dt.height,0,Pt,vt,Dt.data)}}else{Nt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Pt,vt,_t[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Jt,Pt,vt,_t[Z]);for(let dt=0;dt<W.length;dt++){let ct=W[dt];Nt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,0,0,Pt,vt,ct.image[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,Jt,Pt,vt,ct.image[Z])}}}g(S)&&f(s.TEXTURE_CUBE_MAP),Y.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function J(R,S,z,K,Q,Y){let wt=r.convert(z.format,z.colorSpace),lt=r.convert(z.type),gt=y(z.internalFormat,wt,lt,z.colorSpace),Zt=n.get(S),et=n.get(z);if(et.__renderTarget=S,!Zt.__hasExternalTextures){let _t=Math.max(1,S.width>>Y),Rt=Math.max(1,S.height>>Y);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,gt,_t,Rt,S.depth,0,wt,lt,null):e.texImage2D(Q,Y,gt,_t,Rt,0,wt,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),jt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,Q,et.__webglTexture,0,Yt(S)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,Q,et.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function q(R,S,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){let K=S.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=v(S.stencilBuffer,Q),wt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=Yt(S);jt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,Y,S.width,S.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,Y,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Y,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,R)}else{let K=S.textures;for(let Q=0;Q<K.length;Q++){let Y=K[Q],wt=r.convert(Y.format,Y.colorSpace),lt=r.convert(Y.type),gt=y(Y.internalFormat,wt,lt,Y.colorSpace),Zt=Yt(S);z&&jt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,gt,S.width,S.height):jt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,gt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,gt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function it(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);let Q=K.__webglTexture,Y=Yt(S);if(S.depthTexture.format===$s)jt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Zs)jt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function mt(R){let S=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=K}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");it(S.__webglFramebuffer,R)}else if(z){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=s.createRenderbuffer(),q(S.__webglDepthbuffer[K],R,!1);else{let Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),q(S.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(R,S,z){let K=n.get(R);S!==void 0&&J(K.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&mt(R)}function Gt(R){let S=R.texture,z=n.get(R),K=n.get(S);R.addEventListener("dispose",I);let Q=R.textures,Y=R.isWebGLCubeRenderTarget===!0,wt=Q.length>1;if(wt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=S.version,a.memory.textures++),Y){z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[lt]=[];for(let gt=0;gt<S.mipmaps.length;gt++)z.__webglFramebuffer[lt][gt]=s.createFramebuffer()}else z.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)z.__webglFramebuffer[lt]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(wt)for(let lt=0,gt=Q.length;lt<gt;lt++){let Zt=n.get(Q[lt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&jt(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let lt=0;lt<Q.length;lt++){let gt=Q[lt];z.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[lt]);let Zt=r.convert(gt.format,gt.colorSpace),et=r.convert(gt.type),_t=y(gt.internalFormat,Zt,et,gt.colorSpace,R.isXRRenderTarget===!0),Rt=Yt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,_t,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,z.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),q(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Ct(s.TEXTURE_CUBE_MAP,S);for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)J(z.__webglFramebuffer[lt][gt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,gt);else J(z.__webglFramebuffer[lt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(S)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let lt=0,gt=Q.length;lt<gt;lt++){let Zt=Q[lt],et=n.get(Zt);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),Ct(s.TEXTURE_2D,Zt),J(z.__webglFramebuffer,R,Zt,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),g(Zt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,K.__webglTexture),Ct(lt,S),S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)J(z.__webglFramebuffer[gt],R,S,s.COLOR_ATTACHMENT0,lt,gt);else J(z.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,lt,0);g(S)&&f(lt),e.unbindTexture()}R.depthBuffer&&mt(R)}function Bt(R){let S=R.textures;for(let z=0,K=S.length;z<K;z++){let Q=S[z];if(g(Q)){let Y=x(R),wt=n.get(Q).__webglTexture;e.bindTexture(Y,wt),f(Y),e.unbindTexture()}}}let Me=[],N=[];function gn(R){if(R.samples>0){if(jt(R)===!1){let S=R.textures,z=R.width,K=R.height,Q=s.COLOR_BUFFER_BIT,Y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(R),lt=S.length>1;if(lt)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let Zt=n.get(S[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,z,K,0,0,z,K,Q,s.NEAREST),l===!0&&(Me.length=0,N.length=0,Me.push(s.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Me.push(Y),N.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let Zt=n.get(S[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Yt(R){return Math.min(i.maxSamples,R.samples)}function jt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function fe(R,S){let z=R.colorSpace,K=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==ar&&z!==bi&&(Qt.getTransfer(z)===se?(K!==In||Q!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=tt,this.setTextureCube=G,this.rebindTextures=pt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=gn,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=jt}function Nx(s,t){function e(n,i=bi){let r,a=Qt.getTransfer(i);if(n===ai)return s.UNSIGNED_BYTE;if(n===gu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_u)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Jf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Yf)return s.BYTE;if(n===jf)return s.SHORT;if(n===Kr)return s.UNSIGNED_SHORT;if(n===mu)return s.INT;if(n===Zi)return s.UNSIGNED_INT;if(n===Fn)return s.FLOAT;if(n===fa)return s.HALF_FLOAT;if(n===Kf)return s.ALPHA;if(n===Zf)return s.RGB;if(n===In)return s.RGBA;if(n===Qf)return s.LUMINANCE;if(n===tp)return s.LUMINANCE_ALPHA;if(n===$s)return s.DEPTH_COMPONENT;if(n===Zs)return s.DEPTH_STENCIL;if(n===vu)return s.RED;if(n===yu)return s.RED_INTEGER;if(n===ep)return s.RG;if(n===xu)return s.RG_INTEGER;if(n===bu)return s.RGBA_INTEGER;if(n===Do||n===Uo||n===ko||n===Oo)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===Qc||n===th||n===eh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nh||n===ih||n===sh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nh||n===ih)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sh)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rh||n===ah||n===oh||n===lh||n===ch||n===hh||n===uh||n===dh||n===fh||n===ph||n===mh||n===gh||n===_h||n===vh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rh)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ah)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oh)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lh)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ch)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hh)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uh)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dh)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fh)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ph)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mh)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gh)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_h)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vh)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===yh||n===xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===np||n===bh||n===Mh||n===Sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Bh=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oe=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),f=this._getHandJoint(c,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new tn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:zx,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Ti{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,_=new Hh,g=e.getContextAttributes(),f=null,x=null,y=[],v=[],E=new ut,T=null,I=new ke;I.viewport=new be;let A=new ke;A.viewport=new be;let b=[I,A],M=new Bh,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let F=y[X];return F===void 0&&(F=new Xr,y[X]=F),F.getTargetRaySpace()},this.getControllerGrip=function(X){let F=y[X];return F===void 0&&(F=new Xr,y[X]=F),F.getGripSpace()},this.getHand=function(X){let F=y[X];return F===void 0&&(F=new Xr,y[X]=F),F.getHandSpace()};function U(X){let F=v.indexOf(X.inputSource);if(F===-1)return;let J=y[F];J!==void 0&&(J.update(X.inputSource,X.frame,c||a),J.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",j);for(let X=0;X<y.length;X++){let F=v[X];F!==null&&(v[X]=null,y[X].disconnect(F))}C=null,L=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,i=null,x=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",V),i.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){let F={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,F),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new oi(p.framebufferWidth,p.framebufferHeight,{format:In,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let F=null,J=null,q=null;g.depth&&(q=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=g.stencil?Zs:$s,J=g.stencil?Ks:Zi);let it={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(it),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new oi(d.textureWidth,d.textureHeight,{format:In,type:ai,depthTexture:new Ko(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ht.setContext(i),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(X){for(let F=0;F<X.removed.length;F++){let J=X.removed[F],q=v.indexOf(J);q>=0&&(v[q]=null,y[q].disconnect(J))}for(let F=0;F<X.added.length;F++){let J=X.added[F],q=v.indexOf(J);if(q===-1){for(let mt=0;mt<y.length;mt++)if(mt>=v.length){v.push(J),q=mt;break}else if(v[mt]===null){v[mt]=J,q=mt;break}if(q===-1)break}let it=y[q];it&&it.connect(J)}}let $=new P,tt=new P;function G(X,F,J){$.setFromMatrixPosition(F.matrixWorld),tt.setFromMatrixPosition(J.matrixWorld);let q=$.distanceTo(tt),it=F.projectionMatrix.elements,mt=J.projectionMatrix.elements,pt=it[14]/(it[10]-1),Gt=it[14]/(it[10]+1),Bt=(it[9]+1)/it[5],Me=(it[9]-1)/it[5],N=(it[8]-1)/it[0],gn=(mt[8]+1)/mt[0],Yt=pt*N,jt=pt*gn,At=q/(-N+gn),fe=At*-N;if(F.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(fe),X.translateZ(At),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),it[10]===-1)X.projectionMatrix.copy(F.projectionMatrix),X.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let Tt=pt+At,R=Gt+At,S=Yt-fe,z=jt+(q-fe),K=Bt*Gt/R*Tt,Q=Me*Gt/R*Tt;X.projectionMatrix.makePerspective(S,z,K,Q,Tt,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function st(X,F){F===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(F.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let F=X.near,J=X.far;_.texture!==null&&(_.depthNear>0&&(F=_.depthNear),_.depthFar>0&&(J=_.depthFar)),M.near=A.near=I.near=F,M.far=A.far=I.far=J,(C!==M.near||L!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,L=M.far),I.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,M.layers.mask=I.layers.mask|A.layers.mask;let q=X.parent,it=M.cameras;st(M,q);for(let mt=0;mt<it.length;mt++)st(it[mt],q);it.length===2?G(M,I,A):M.projectionMatrix.copy(I.projectionMatrix),ft(X,M,q)};function ft(X,F,J){J===null?X.matrix.copy(F.matrixWorld):(X.matrix.copy(J.matrixWorld),X.matrix.invert(),X.matrix.multiply(F.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(F.projectionMatrix),X.projectionMatrixInverse.copy(F.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Th*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ot=null;function Ct(X,F){if(h=F.getViewerPose(c||a),m=F,h!==null){let J=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let q=!1;J.length!==M.cameras.length&&(M.cameras.length=0,q=!0);for(let mt=0;mt<J.length;mt++){let pt=J[mt],Gt=null;if(p!==null)Gt=p.getViewport(pt);else{let Me=u.getViewSubImage(d,pt);Gt=Me.viewport,mt===0&&(t.setRenderTargetTextures(x,Me.colorTexture,d.ignoreDepthValues?void 0:Me.depthStencilTexture),t.setRenderTarget(x))}let Bt=b[mt];Bt===void 0&&(Bt=new ke,Bt.layers.enable(mt),Bt.viewport=new be,b[mt]=Bt),Bt.matrix.fromArray(pt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(pt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),mt===0&&(M.matrix.copy(Bt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),q===!0&&M.cameras.push(Bt)}let it=i.enabledFeatures;if(it&&it.includes("depth-sensing")){let mt=u.getDepthInformation(J[0]);mt&&mt.isValid&&mt.texture&&_.init(t,mt,i.renderState)}}for(let J=0;J<y.length;J++){let q=v[J],it=y[J];q!==null&&it!==void 0&&it.update(q,F,c||a)}ot&&ot(X,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),m=null}let Ht=new lp;Ht.setAnimationLoop(Ct),this.setAnimationLoop=function(X){ot=X},this.dispose=function(){}}},Xi=new zn,Hx=new ae;function Vx(s,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,op(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,x,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,v)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,x,y):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Qe&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Qe&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let x=t.get(f),y=x.envMap,v=x.envMapRotation;y&&(g.envMap.value=y,Xi.copy(v),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),g.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(Xi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,x,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*x,g.scale.value=y*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,x){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qe&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){let x=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gx(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let v=y.program;n.uniformBlockBinding(x,v)}function c(x,y){let v=i[x.id];v===void 0&&(m(x),v=h(x),i[x.id]=v,x.addEventListener("dispose",g));let E=y.program;n.updateUBOMapping(x,E);let T=t.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){let y=u();x.__bindingPointIndex=y;let v=s.createBuffer(),E=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,E,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let y=i[x.id],v=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,I=v.length;T<I;T++){let A=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,M=A.length;b<M;b++){let C=A[b];if(p(C,T,b,E)===!0){let L=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],V=0;for(let j=0;j<U.length;j++){let $=U[j],tt=_($);typeof $=="number"||typeof $=="boolean"?(C.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,L+V,C.__data)):$.isMatrix3?(C.__data[0]=$.elements[0],C.__data[1]=$.elements[1],C.__data[2]=$.elements[2],C.__data[3]=0,C.__data[4]=$.elements[3],C.__data[5]=$.elements[4],C.__data[6]=$.elements[5],C.__data[7]=0,C.__data[8]=$.elements[6],C.__data[9]=$.elements[7],C.__data[10]=$.elements[8],C.__data[11]=0):($.toArray(C.__data,V),V+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(x,y,v,E){let T=x.value,I=y+"_"+v;if(E[I]===void 0)return typeof T=="number"||typeof T=="boolean"?E[I]=T:E[I]=T.clone(),!0;{let A=E[I];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return E[I]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(x){let y=x.uniforms,v=0,E=16;for(let I=0,A=y.length;I<A;I++){let b=Array.isArray(y[I])?y[I]:[y[I]];for(let M=0,C=b.length;M<C;M++){let L=b[M],U=Array.isArray(L.value)?L.value:[L.value];for(let V=0,j=U.length;V<j;V++){let $=U[V],tt=_($),G=v%E,st=G%tt.boundary,ft=G+st;v+=st,ft!==0&&E-ft<tt.storage&&(v+=E-ft),L.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=tt.storage}}}let T=v%E;return T>0&&(v+=E-T),x.__size=v,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){let y=x.target;y.removeEventListener("dispose",g);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function f(){for(let x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:l,update:c,dispose:f}}var tr=class{constructor(t={}){let{canvas:e=qg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),_=new Int32Array(4),g=null,f=null,x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=wi,this.toneMappingExposure=1;let v=this,E=!1,T=0,I=0,A=null,b=-1,M=null,C=new be,L=new be,U=null,V=new It(0),j=0,$=e.width,tt=e.height,G=1,st=null,ft=null,ot=new be(0,0,$,tt),Ct=new be(0,0,$,tt),Ht=!1,X=new Qr,F=!1,J=!1,q=new ae,it=new ae,mt=new P,pt=new be,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Me(){return A===null?G:1}let N=n;function gn(w,k){return e.getContext(w,k)}try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),N===null){let k="webgl2";if(N=gn(k,w),N===null)throw gn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Yt,jt,At,fe,Tt,R,S,z,K,Q,Y,wt,lt,gt,Zt,et,_t,Rt,Pt,vt,Jt,Nt,le,D;function at(){Yt=new ry(N),Yt.init(),Nt=new Nx(N,Yt),jt=new Qv(N,Yt,t,Nt),At=new Ux(N,Yt),jt.reverseDepthBuffer&&d&&At.buffers.depth.setReversed(!0),fe=new ly(N),Tt=new bx,R=new Ox(N,Yt,At,Tt,jt,Nt,fe),S=new ey(v),z=new sy(v),K=new m0(N),le=new Kv(N,K),Q=new ay(N,K,fe,le),Y=new hy(N,Q,K,fe),Pt=new cy(N,jt,R),et=new ty(Tt),wt=new xx(v,S,z,Yt,jt,le,et),lt=new Vx(v,Tt),gt=new Sx,Zt=new Cx(Yt),Rt=new Jv(v,S,z,At,Y,p,l),_t=new Lx(v,Y,jt),D=new Gx(N,fe,jt,At),vt=new Zv(N,Yt,fe),Jt=new oy(N,Yt,fe),fe.programs=wt.programs,v.capabilities=jt,v.extensions=Yt,v.properties=Tt,v.renderLists=gt,v.shadowMap=_t,v.state=At,v.info=fe}at();let W=new Vh(v,N);this.xr=W,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Yt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Yt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize($,tt,!1))},this.getSize=function(w){return w.set($,tt)},this.setSize=function(w,k,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=w,tt=k,e.width=Math.floor(w*G),e.height=Math.floor(k*G),B===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set($*G,tt*G).floor()},this.setDrawingBufferSize=function(w,k,B){$=w,tt=k,G=B,e.width=Math.floor(w*B),e.height=Math.floor(k*B),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(ot)},this.setViewport=function(w,k,B,H){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,k,B,H),At.viewport(C.copy(ot).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Ct)},this.setScissor=function(w,k,B,H){w.isVector4?Ct.set(w.x,w.y,w.z,w.w):Ct.set(w,k,B,H),At.scissor(L.copy(Ct).multiplyScalar(G).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(w){At.setScissorTest(Ht=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){ft=w},this.getClearColor=function(w){return w.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(w=!0,k=!0,B=!0){let H=0;if(w){let O=!1;if(A!==null){let nt=A.texture.format;O=nt===bu||nt===xu||nt===yu}if(O){let nt=A.texture.type,ht=nt===ai||nt===Zi||nt===Kr||nt===Ks||nt===gu||nt===_u,xt=Rt.getClearColor(),bt=Rt.getClearAlpha(),Lt=xt.r,Ut=xt.g,Mt=xt.b;ht?(m[0]=Lt,m[1]=Ut,m[2]=Mt,m[3]=bt,N.clearBufferuiv(N.COLOR,0,m)):(_[0]=Lt,_[1]=Ut,_[2]=Mt,_[3]=bt,N.clearBufferiv(N.COLOR,0,_))}else H|=N.COLOR_BUFFER_BIT}k&&(H|=N.DEPTH_BUFFER_BIT),B&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),gt.dispose(),Zt.dispose(),Tt.dispose(),S.dispose(),z.dispose(),Y.dispose(),le.dispose(),D.dispose(),wt.dispose(),W.dispose(),W.removeEventListener("sessionstart",ud),W.removeEventListener("sessionend",dd),Ni.stop()};function Z(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=fe.autoReset,k=_t.enabled,B=_t.autoUpdate,H=_t.needsUpdate,O=_t.type;at(),fe.autoReset=w,_t.enabled=k,_t.autoUpdate=B,_t.needsUpdate=H,_t.type=O}function ct(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Dt(w){let k=w.target;k.removeEventListener("dispose",Dt),ye(k)}function ye(w){Ne(w),Tt.remove(w)}function Ne(w){let k=Tt.get(w).programs;k!==void 0&&(k.forEach(function(B){wt.releaseProgram(B)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,B,H,O,nt){k===null&&(k=Gt);let ht=O.isMesh&&O.matrixWorld.determinant()<0,xt=$m(w,k,B,H,O);At.setMaterial(H,ht);let bt=B.index,Lt=1;if(H.wireframe===!0){if(bt=Q.getWireframeAttribute(B),bt===void 0)return;Lt=2}let Ut=B.drawRange,Mt=B.attributes.position,te=Ut.start*Lt,ce=(Ut.start+Ut.count)*Lt;nt!==null&&(te=Math.max(te,nt.start*Lt),ce=Math.min(ce,(nt.start+nt.count)*Lt)),bt!==null?(te=Math.max(te,0),ce=Math.min(ce,bt.count)):Mt!=null&&(te=Math.max(te,0),ce=Math.min(ce,Mt.count));let pe=ce-te;if(pe<0||pe===1/0)return;le.setup(O,H,xt,B,bt);let Ke,ee=vt;if(bt!==null&&(Ke=K.get(bt),ee=Jt,ee.setIndex(Ke)),O.isMesh)H.wireframe===!0?(At.setLineWidth(H.wireframeLinewidth*Me()),ee.setMode(N.LINES)):ee.setMode(N.TRIANGLES);else if(O.isLine){let Et=H.linewidth;Et===void 0&&(Et=1),At.setLineWidth(Et*Me()),O.isLineSegments?ee.setMode(N.LINES):O.isLineLoop?ee.setMode(N.LINE_LOOP):ee.setMode(N.LINE_STRIP)}else O.isPoints?ee.setMode(N.POINTS):O.isSprite&&ee.setMode(N.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ee.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))ee.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Et=O._multiDrawStarts,jn=O._multiDrawCounts,ne=O._multiDrawCount,wn=bt?K.get(bt).bytesPerElement:1,xs=Tt.get(H).currentProgram.getUniforms();for(let on=0;on<ne;on++)xs.setValue(N,"_gl_DrawID",on),ee.render(Et[on]/wn,jn[on])}else if(O.isInstancedMesh)ee.renderInstances(te,pe,O.count);else if(B.isInstancedBufferGeometry){let Et=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,jn=Math.min(B.instanceCount,Et);ee.renderInstances(te,pe,jn)}else ee.render(te,pe)};function ie(w,k,B){w.transparent===!0&&w.side===qe&&w.forceSinglePass===!1?(w.side=Qe,w.needsUpdate=!0,Xa(w,k,B),w.side=Ei,w.needsUpdate=!0,Xa(w,k,B),w.side=qe):Xa(w,k,B)}this.compile=function(w,k,B=null){B===null&&(B=w),f=Zt.get(B),f.init(k),y.push(f),B.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),w!==B&&w.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let H=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let nt=O.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){let xt=nt[ht];ie(xt,B,O),H.add(xt)}else ie(nt,B,O),H.add(nt)}),y.pop(),f=null,H},this.compileAsync=function(w,k,B=null){let H=this.compile(w,k,B);return new Promise(O=>{function nt(){if(H.forEach(function(ht){Tt.get(ht).currentProgram.isReady()&&H.delete(ht)}),H.size===0){O(w);return}setTimeout(nt,10)}Yt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Sn=null;function Yn(w){Sn&&Sn(w)}function ud(){Ni.stop()}function dd(){Ni.start()}let Ni=new lp;Ni.setAnimationLoop(Yn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(w){Sn=w,W.setAnimationLoop(w),w===null?Ni.stop():Ni.start()},W.addEventListener("sessionstart",ud),W.addEventListener("sessionend",dd),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(k),k=W.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,k,A),f=Zt.get(w,y.length),f.init(k),y.push(f),it.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X.setFromProjectionMatrix(it),J=this.localClippingEnabled,F=et.init(this.clippingPlanes,J),g=gt.get(w,x.length),g.init(),x.push(g),W.enabled===!0&&W.isPresenting===!0){let nt=v.xr.getDepthSensingMesh();nt!==null&&Ql(nt,k,-1/0,v.sortObjects)}Ql(w,k,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(st,ft),Bt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Bt&&Rt.addToRenderList(g,w),this.info.render.frame++,F===!0&&et.beginShadows();let B=f.state.shadowsArray;_t.render(B,w,k),F===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,O=g.transmissive;if(f.setupLights(),k.isArrayCamera){let nt=k.cameras;if(O.length>0)for(let ht=0,xt=nt.length;ht<xt;ht++){let bt=nt[ht];pd(H,O,w,bt)}Bt&&Rt.render(w);for(let ht=0,xt=nt.length;ht<xt;ht++){let bt=nt[ht];fd(g,w,bt,bt.viewport)}}else O.length>0&&pd(H,O,w,k),Bt&&Rt.render(w),fd(g,w,k);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(v,w,k),le.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(f=y[y.length-1],F===!0&&et.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Ql(w,k,B,H){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)B=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){H&&pt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(it);let ht=Y.update(w),xt=w.material;xt.visible&&g.push(w,ht,xt,B,pt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){let ht=Y.update(w),xt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),pt.copy(w.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),pt.copy(ht.boundingSphere.center)),pt.applyMatrix4(w.matrixWorld).applyMatrix4(it)),Array.isArray(xt)){let bt=ht.groups;for(let Lt=0,Ut=bt.length;Lt<Ut;Lt++){let Mt=bt[Lt],te=xt[Mt.materialIndex];te&&te.visible&&g.push(w,ht,te,B,pt.z,Mt)}}else xt.visible&&g.push(w,ht,xt,B,pt.z,null)}}let nt=w.children;for(let ht=0,xt=nt.length;ht<xt;ht++)Ql(nt[ht],k,B,H)}function fd(w,k,B,H){let O=w.opaque,nt=w.transmissive,ht=w.transparent;f.setupLightsView(B),F===!0&&et.setGlobalState(v.clippingPlanes,B),H&&At.viewport(C.copy(H)),O.length>0&&$a(O,k,B),nt.length>0&&$a(nt,k,B),ht.length>0&&$a(ht,k,B),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function pd(w,k,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new oi(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?fa:ai,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let nt=f.state.transmissionRenderTarget[H.id],ht=H.viewport||C;nt.setSize(ht.z,ht.w);let xt=v.getRenderTarget();v.setRenderTarget(nt),v.getClearColor(V),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),Bt&&Rt.render(B);let bt=v.toneMapping;v.toneMapping=wi;let Lt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),F===!0&&et.setGlobalState(v.clippingPlanes,H),$a(w,B,H),R.updateMultisampleRenderTarget(nt),R.updateRenderTargetMipmap(nt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let Mt=0,te=k.length;Mt<te;Mt++){let ce=k[Mt],pe=ce.object,Ke=ce.geometry,ee=ce.material,Et=ce.group;if(ee.side===qe&&pe.layers.test(H.layers)){let jn=ee.side;ee.side=Qe,ee.needsUpdate=!0,md(pe,B,H,Ke,ee,Et),ee.side=jn,ee.needsUpdate=!0,Ut=!0}}Ut===!0&&(R.updateMultisampleRenderTarget(nt),R.updateRenderTargetMipmap(nt))}v.setRenderTarget(xt),v.setClearColor(V,j),Lt!==void 0&&(H.viewport=Lt),v.toneMapping=bt}function $a(w,k,B){let H=k.isScene===!0?k.overrideMaterial:null;for(let O=0,nt=w.length;O<nt;O++){let ht=w[O],xt=ht.object,bt=ht.geometry,Lt=H===null?ht.material:H,Ut=ht.group;xt.layers.test(B.layers)&&md(xt,k,B,bt,Lt,Ut)}}function md(w,k,B,H,O,nt){w.onBeforeRender(v,k,B,H,O,nt),w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(v,k,B,H,w,nt),O.transparent===!0&&O.side===qe&&O.forceSinglePass===!1?(O.side=Qe,O.needsUpdate=!0,v.renderBufferDirect(B,k,H,O,w,nt),O.side=Ei,O.needsUpdate=!0,v.renderBufferDirect(B,k,H,O,w,nt),O.side=qe):v.renderBufferDirect(B,k,H,O,w,nt),w.onAfterRender(v,k,B,H,O,nt)}function Xa(w,k,B){k.isScene!==!0&&(k=Gt);let H=Tt.get(w),O=f.state.lights,nt=f.state.shadowsArray,ht=O.state.version,xt=wt.getParameters(w,O.state,nt,k,B),bt=wt.getProgramCacheKey(xt),Lt=H.programs;H.environment=w.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(w.isMeshStandardMaterial?z:S).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",Dt),Lt=new Map,H.programs=Lt);let Ut=Lt.get(bt);if(Ut!==void 0){if(H.currentProgram===Ut&&H.lightsStateVersion===ht)return _d(w,xt),Ut}else xt.uniforms=wt.getUniforms(w),w.onBeforeCompile(xt,v),Ut=wt.acquireProgram(xt,bt),Lt.set(bt,Ut),H.uniforms=xt.uniforms;let Mt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Mt.clippingPlanes=et.uniform),_d(w,xt),H.needsLights=qm(w),H.lightsStateVersion=ht,H.needsLights&&(Mt.ambientLightColor.value=O.state.ambient,Mt.lightProbe.value=O.state.probe,Mt.directionalLights.value=O.state.directional,Mt.directionalLightShadows.value=O.state.directionalShadow,Mt.spotLights.value=O.state.spot,Mt.spotLightShadows.value=O.state.spotShadow,Mt.rectAreaLights.value=O.state.rectArea,Mt.ltc_1.value=O.state.rectAreaLTC1,Mt.ltc_2.value=O.state.rectAreaLTC2,Mt.pointLights.value=O.state.point,Mt.pointLightShadows.value=O.state.pointShadow,Mt.hemisphereLights.value=O.state.hemi,Mt.directionalShadowMap.value=O.state.directionalShadowMap,Mt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Mt.spotShadowMap.value=O.state.spotShadowMap,Mt.spotLightMatrix.value=O.state.spotLightMatrix,Mt.spotLightMap.value=O.state.spotLightMap,Mt.pointShadowMap.value=O.state.pointShadowMap,Mt.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Ut,H.uniformsList=null,Ut}function gd(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=qs.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function _d(w,k){let B=Tt.get(w);B.outputColorSpace=k.outputColorSpace,B.batching=k.batching,B.batchingColor=k.batchingColor,B.instancing=k.instancing,B.instancingColor=k.instancingColor,B.instancingMorph=k.instancingMorph,B.skinning=k.skinning,B.morphTargets=k.morphTargets,B.morphNormals=k.morphNormals,B.morphColors=k.morphColors,B.morphTargetsCount=k.morphTargetsCount,B.numClippingPlanes=k.numClippingPlanes,B.numIntersection=k.numClipIntersection,B.vertexAlphas=k.vertexAlphas,B.vertexTangents=k.vertexTangents,B.toneMapping=k.toneMapping}function $m(w,k,B,H,O){k.isScene!==!0&&(k=Gt),R.resetTextureUnits();let nt=k.fog,ht=H.isMeshStandardMaterial?k.environment:null,xt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ar,bt=(H.isMeshStandardMaterial?z:S).get(H.envMap||ht),Lt=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ut=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Mt=!!B.morphAttributes.position,te=!!B.morphAttributes.normal,ce=!!B.morphAttributes.color,pe=wi;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(pe=v.toneMapping);let Ke=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ee=Ke!==void 0?Ke.length:0,Et=Tt.get(H),jn=f.state.lights;if(F===!0&&(J===!0||w!==M)){let _n=w===M&&H.id===b;et.setState(H,w,_n)}let ne=!1;H.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==jn.state.version||Et.outputColorSpace!==xt||O.isBatchedMesh&&Et.batching===!1||!O.isBatchedMesh&&Et.batching===!0||O.isBatchedMesh&&Et.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Et.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Et.instancing===!1||!O.isInstancedMesh&&Et.instancing===!0||O.isSkinnedMesh&&Et.skinning===!1||!O.isSkinnedMesh&&Et.skinning===!0||O.isInstancedMesh&&Et.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Et.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Et.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Et.instancingMorph===!1&&O.morphTexture!==null||Et.envMap!==bt||H.fog===!0&&Et.fog!==nt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==et.numPlanes||Et.numIntersection!==et.numIntersection)||Et.vertexAlphas!==Lt||Et.vertexTangents!==Ut||Et.morphTargets!==Mt||Et.morphNormals!==te||Et.morphColors!==ce||Et.toneMapping!==pe||Et.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Et.__version=H.version);let wn=Et.currentProgram;ne===!0&&(wn=Xa(H,k,O));let xs=!1,on=!1,Sr=!1,me=wn.getUniforms(),Dn=Et.uniforms;if(At.useProgram(wn.program)&&(xs=!0,on=!0,Sr=!0),H.id!==b&&(b=H.id,on=!0),xs||M!==w){At.buffers.depth.getReversed()?(q.copy(w.projectionMatrix),jg(q),Jg(q),me.setValue(N,"projectionMatrix",q)):me.setValue(N,"projectionMatrix",w.projectionMatrix),me.setValue(N,"viewMatrix",w.matrixWorldInverse);let fi=me.map.cameraPosition;fi!==void 0&&fi.setValue(N,mt.setFromMatrixPosition(w.matrixWorld)),jt.logarithmicDepthBuffer&&me.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&me.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,on=!0,Sr=!0)}if(O.isSkinnedMesh){me.setOptional(N,O,"bindMatrix"),me.setOptional(N,O,"bindMatrixInverse");let _n=O.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),me.setValue(N,"boneTexture",_n.boneTexture,R))}O.isBatchedMesh&&(me.setOptional(N,O,"batchingTexture"),me.setValue(N,"batchingTexture",O._matricesTexture,R),me.setOptional(N,O,"batchingIdTexture"),me.setValue(N,"batchingIdTexture",O._indirectTexture,R),me.setOptional(N,O,"batchingColorTexture"),O._colorsTexture!==null&&me.setValue(N,"batchingColorTexture",O._colorsTexture,R));let wr=B.morphAttributes;if((wr.position!==void 0||wr.normal!==void 0||wr.color!==void 0)&&Pt.update(O,B,wn),(on||Et.receiveShadow!==O.receiveShadow)&&(Et.receiveShadow=O.receiveShadow,me.setValue(N,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Dn.envMap.value=bt,Dn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&k.environment!==null&&(Dn.envMapIntensity.value=k.environmentIntensity),on&&(me.setValue(N,"toneMappingExposure",v.toneMappingExposure),Et.needsLights&&Xm(Dn,Sr),nt&&H.fog===!0&&lt.refreshFogUniforms(Dn,nt),lt.refreshMaterialUniforms(Dn,H,G,tt,f.state.transmissionRenderTarget[w.id]),qs.upload(N,gd(Et),Dn,R)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(qs.upload(N,gd(Et),Dn,R),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&me.setValue(N,"center",O.center),me.setValue(N,"modelViewMatrix",O.modelViewMatrix),me.setValue(N,"normalMatrix",O.normalMatrix),me.setValue(N,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let _n=H.uniformsGroups;for(let fi=0,pi=_n.length;fi<pi;fi++){let vd=_n[fi];D.update(vd,wn),D.bind(vd,wn)}}return wn}function Xm(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function qm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,k,B){Tt.get(w.texture).__webglTexture=k,Tt.get(w.depthTexture).__webglTexture=B;let H=Tt.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){let B=Tt.get(w);B.__webglFramebuffer=k,B.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,B=0){A=w,T=k,I=B;let H=!0,O=null,nt=!1,ht=!1;if(w){let bt=Tt.get(w);if(bt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(N.FRAMEBUFFER,null),H=!1;else if(bt.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(bt.__hasExternalTextures)R.rebindTextures(w,Tt.get(w.texture).__webglTexture,Tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Mt=w.depthTexture;if(bt.__boundDepthTexture!==Mt){if(Mt!==null&&Tt.has(Mt)&&(w.width!==Mt.image.width||w.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ht=!0);let Ut=Tt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ut[k])?O=Ut[k][B]:O=Ut[k],nt=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?O=Tt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ut)?O=Ut[B]:O=Ut,C.copy(w.viewport),L.copy(w.scissor),U=w.scissorTest}else C.copy(ot).multiplyScalar(G).floor(),L.copy(Ct).multiplyScalar(G).floor(),U=Ht;if(At.bindFramebuffer(N.FRAMEBUFFER,O)&&H&&At.drawBuffers(w,O),At.viewport(C),At.scissor(L),At.setScissorTest(U),nt){let bt=Tt.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,bt.__webglTexture,B)}else if(ht){let bt=Tt.get(w.texture),Lt=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.__webglTexture,B||0,Lt)}b=-1},this.readRenderTargetPixels=function(w,k,B,H,O,nt,ht){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(xt=xt[ht]),xt){At.bindFramebuffer(N.FRAMEBUFFER,xt);try{let bt=w.texture,Lt=bt.format,Ut=bt.type;if(!jt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-H&&B>=0&&B<=w.height-O&&N.readPixels(k,B,H,O,Nt.convert(Lt),Nt.convert(Ut),nt)}finally{let bt=A!==null?Tt.get(A).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(w,k,B,H,O,nt,ht){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(xt=xt[ht]),xt){let bt=w.texture,Lt=bt.format,Ut=bt.type;if(!jt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-H&&B>=0&&B<=w.height-O){At.bindFramebuffer(N.FRAMEBUFFER,xt);let Mt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Mt),N.bufferData(N.PIXEL_PACK_BUFFER,nt.byteLength,N.STREAM_READ),N.readPixels(k,B,H,O,Nt.convert(Lt),Nt.convert(Ut),0);let te=A!==null?Tt.get(A).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,te);let ce=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Yg(N,ce,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Mt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,nt),N.deleteBuffer(Mt),N.deleteSync(ce),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,B=0){w.isTexture!==!0&&(Wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);let H=Math.pow(2,-B),O=Math.floor(w.image.width*H),nt=Math.floor(w.image.height*H),ht=k!==null?k.x:0,xt=k!==null?k.y:0;R.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,B,0,0,ht,xt,O,nt),At.unbindTexture()},this.copyTextureToTexture=function(w,k,B=null,H=null,O=0){w.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],k=arguments[2],O=arguments[3]||0,B=null);let nt,ht,xt,bt,Lt,Ut,Mt,te,ce,pe=w.isCompressedTexture?w.mipmaps[O]:w.image;B!==null?(nt=B.max.x-B.min.x,ht=B.max.y-B.min.y,xt=B.isBox3?B.max.z-B.min.z:1,bt=B.min.x,Lt=B.min.y,Ut=B.isBox3?B.min.z:0):(nt=pe.width,ht=pe.height,xt=pe.depth||1,bt=0,Lt=0,Ut=0),H!==null?(Mt=H.x,te=H.y,ce=H.z):(Mt=0,te=0,ce=0);let Ke=Nt.convert(k.format),ee=Nt.convert(k.type),Et;k.isData3DTexture?(R.setTexture3D(k,0),Et=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),Et=N.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),Et=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let jn=N.getParameter(N.UNPACK_ROW_LENGTH),ne=N.getParameter(N.UNPACK_IMAGE_HEIGHT),wn=N.getParameter(N.UNPACK_SKIP_PIXELS),xs=N.getParameter(N.UNPACK_SKIP_ROWS),on=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,pe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,bt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Lt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ut);let Sr=w.isDataArrayTexture||w.isData3DTexture,me=k.isDataArrayTexture||k.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Dn=Tt.get(w),wr=Tt.get(k),_n=Tt.get(Dn.__renderTarget),fi=Tt.get(wr.__renderTarget);At.bindFramebuffer(N.READ_FRAMEBUFFER,_n.__webglFramebuffer),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let pi=0;pi<xt;pi++)Sr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(w).__webglTexture,O,Ut+pi),w.isDepthTexture?(me&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(k).__webglTexture,O,ce+pi),N.blitFramebuffer(bt,Lt,nt,ht,Mt,te,nt,ht,N.DEPTH_BUFFER_BIT,N.NEAREST)):me?N.copyTexSubImage3D(Et,O,Mt,te,ce+pi,bt,Lt,nt,ht):N.copyTexSubImage2D(Et,O,Mt,te,ce+pi,bt,Lt,nt,ht);At.bindFramebuffer(N.READ_FRAMEBUFFER,null),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else me?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Et,O,Mt,te,ce,nt,ht,xt,Ke,ee,pe.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Et,O,Mt,te,ce,nt,ht,xt,Ke,pe.data):N.texSubImage3D(Et,O,Mt,te,ce,nt,ht,xt,Ke,ee,pe):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,O,Mt,te,nt,ht,Ke,ee,pe.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,O,Mt,te,pe.width,pe.height,Ke,pe.data):N.texSubImage2D(N.TEXTURE_2D,O,Mt,te,nt,ht,Ke,ee,pe);N.pixelStorei(N.UNPACK_ROW_LENGTH,jn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ne),N.pixelStorei(N.UNPACK_SKIP_PIXELS,wn),N.pixelStorei(N.UNPACK_SKIP_ROWS,xs),N.pixelStorei(N.UNPACK_SKIP_IMAGES,on),O===0&&k.generateMipmaps&&N.generateMipmap(Et),At.unbindTexture()},this.copyTextureToTexture3D=function(w,k,B=null,H=null,O=0){return w.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,w=arguments[2],k=arguments[3],O=arguments[4]||0),Wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,B,H,O)},this.initRenderTarget=function(w){Tt.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),At.unbindTexture()},this.resetState=function(){T=0,I=0,A=null,At.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var ta=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},er=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$e=new P,ea=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qi=class extends Bn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ns,Fr=new P,Fs=new P,zs=new P,Bs=new ut,zr=new ut,fp=new ae,bo=new P,Br=new P,Mo=new P,Cf=new ut,Uc=new ut,If=new ut,nr=class extends Ae{constructor(t=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zo(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new ea(n,3,0,!1)),Ns.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-zs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;So(bo.set(-.5,-.5,0),zs,a,Fs,i,r),So(Br.set(.5,-.5,0),zs,a,Fs,i,r),So(Mo.set(.5,.5,0),zs,a,Fs,i,r),Cf.set(0,0),Uc.set(1,0),If.set(1,1);let o=t.ray.intersectTriangle(bo,Br,Mo,!1,Fr);if(o===null&&(So(Br.set(-.5,.5,0),zs,a,Fs,i,r),Uc.set(0,1),o=t.ray.intersectTriangle(bo,Mo,Br,!1,Fr),o===null))return;let l=t.ray.origin.distanceTo(Fr);l<t.near||l>t.far||e.push({distance:l,point:Fr.clone(),uv:Mi.getInterpolation(Fr,bo,Br,Mo,Cf,Uc,If,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function So(s,t,e,n,i,r){Bs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(zr.x=r*Bs.x-i*Bs.y,zr.y=i*Bs.x+r*Bs.y):zr.copy(Bs),s.copy(t),s.x+=zr.x,s.y+=zr.y,s.applyMatrix4(fp)}var Gh=class extends tn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=pn,h=pn,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var na=class extends Te{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new ae,Pf=new ae,wo=[],Lf=new li,Wx=new ae,Hr=new Kt,Vr=new ci,ia=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Lf.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Vr.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Hs),Pf.multiplyMatrices(n,Hs),Hr.matrixWorld=Pf,Hr.raycast(t,wo);for(let a=0,o=wo.length;a<o;a++){let l=wo[a];l.instanceId=r,l.object=this,e.push(l)}wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gh(new Float32Array(i*this.count),i,this.count,vu,Fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ir=class extends Bn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qo=new P,tl=new P,Df=new ae,Gr=new Zr,Eo=new ci,kc=new P,Uf=new P,Wh=class extends Ae{constructor(t=new ve,e=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Qo.fromBufferAttribute(e,i-1),tl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Qo.distanceTo(tl);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;Df.copy(i).invert(),Gr.copy(t.ray).applyMatrix4(Df);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=p,g=m-1;_<g;_+=c){let f=h.getX(_),x=h.getX(_+1),y=To(this,t,Gr,l,f,x);y&&e.push(y)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(p),f=To(this,t,Gr,l,_,g);f&&e.push(f)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=p,g=m-1;_<g;_+=c){let f=To(this,t,Gr,l,_,_+1);f&&e.push(f)}if(this.isLineLoop){let _=To(this,t,Gr,l,m-1,p);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function To(s,t,e,n,i,r){let a=s.geometry.attributes.position;if(Qo.fromBufferAttribute(a,i),tl.fromBufferAttribute(a,r),e.distanceSqToSegment(Qo,tl,kc,Uf)>n)return;kc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(kc);if(!(l<t.near||l>t.far))return{distance:l,point:Uf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var kf=new P,Of=new P,sa=class extends Wh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)kf.fromBufferAttribute(e,i),Of.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+kf.distanceTo(Of);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ra=class extends Bn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nf=new ae,$h=new Zr,Ao=new ci,Ro=new P,el=class extends Ae{constructor(t=new ve,e=new ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(i),Ao.radius+=r,t.ray.intersectsSphere(Ao)===!1)return;Nf.copy(i).invert(),$h.copy(t.ray).applyMatrix4(Nf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,_=p;m<_;m++){let g=c.getX(m);Ro.fromBufferAttribute(u,g),Ff(Ro,g,l,i,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,_=p;m<_;m++)Ro.fromBufferAttribute(u,m),Ff(Ro,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ff(s,t,e,n,i,r,a){let o=$h.distanceSqToPoint(s);if(o<e){let l=new P;$h.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Vn=class extends tn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,p=(a-h)/d;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ut:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,i=[],r=[],a=[],o=new P,l=new ae;for(let p=0;p<=t;p++){let m=p/t;i[p]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(He(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(He(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},aa=class extends xn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xh=class extends aa{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Co=new P,Oc=new Su,Nc=new Su,Fc=new Su,qh=class extends xn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Co.subVectors(i[0],i[1]).add(i[0]),c=Co);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Co.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Co),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Oc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),Nc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),Fc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Nc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Oc.calc(l),Nc.calc(l),Fc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zf(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function $x(s,t){let e=1-s;return e*e*t}function Xx(s,t){return 2*(1-s)*s*t}function qx(s,t){return s*s*t}function qr(s,t,e,n){return $x(s,t)+Xx(s,e)+qx(s,n)}function Yx(s,t){let e=1-s;return e*e*e*t}function jx(s,t){let e=1-s;return 3*e*e*s*t}function Jx(s,t){return 3*(1-s)*s*s*t}function Kx(s,t){return s*s*s*t}function Yr(s,t,e,n,i){return Yx(s,t)+jx(s,e)+Jx(s,n)+Kx(s,i)}var nl=class extends xn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,i.x,r.x,a.x,o.x),Yr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yh=class extends xn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,i.x,r.x,a.x,o.x),Yr(t,i.y,r.y,a.y,o.y),Yr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends xn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jh=class extends xn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends xn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(qr(t,i.x,r.x,a.x),qr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jh=class extends xn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(qr(t,i.x,r.x,a.x),qr(t,i.y,r.y,a.y),qr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(zf(o,l.x,c.x,h.x,u.x),zf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ut().fromArray(i))}return this}},Bf=Object.freeze({__proto__:null,ArcCurve:Xh,CatmullRomCurve3:qh,CubicBezierCurve:nl,CubicBezierCurve3:Yh,EllipseCurve:aa,LineCurve:il,LineCurve3:jh,QuadraticBezierCurve:sl,QuadraticBezierCurve3:Jh,SplineCurve:rl}),Kh=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Bf[i.type]().fromJSON(i))}return this}},al=class extends Kh{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new il(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new sl(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new nl(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new rl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new aa(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ol=class s extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},en=class s extends ve{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,_=[],g=n/2,f=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(p,2));function x(){let v=new P,E=new P,T=0,I=(e-t)/n;for(let A=0;A<=r;A++){let b=[],M=A/r,C=M*(e-t)+t;for(let L=0;L<=i;L++){let U=L/i,V=U*l+o,j=Math.sin(V),$=Math.cos(V);E.x=C*j,E.y=-M*n+g,E.z=C*$,u.push(E.x,E.y,E.z),v.set(j,I,$).normalize(),d.push(v.x,v.y,v.z),p.push(U,1-M),b.push(m++)}_.push(b)}for(let A=0;A<i;A++)for(let b=0;b<r;b++){let M=_[b][A],C=_[b+1][A],L=_[b+1][A+1],U=_[b][A+1];(t>0||b!==0)&&(h.push(M,C,U),T+=3),(e>0||b!==r-1)&&(h.push(C,L,U),T+=3)}c.addGroup(f,T,0),f+=T}function y(v){let E=m,T=new ut,I=new P,A=0,b=v===!0?t:e,M=v===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,g*M,0),d.push(0,M,0),p.push(.5,.5),m++;let C=m;for(let L=0;L<=i;L++){let V=L/i*l+o,j=Math.cos(V),$=Math.sin(V);I.x=b*$,I.y=g*M,I.z=b*j,u.push(I.x,I.y,I.z),d.push(0,M,0),T.x=j*.5+.5,T.y=$*.5*M+.5,p.push(T.x,T.y),m++}for(let L=0;L<i;L++){let U=E+L,V=C+L;v===!0?h.push(V,V+1,U):h.push(V+1,V,U),A+=3}c.addGroup(f,A,v===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gn=class s extends en{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zh=class s extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new P,v=new P,E=new P;for(let T=0;T<e.length;T+=3)p(e[T+0],y),p(e[T+1],v),p(e[T+2],E),l(y,v,E,x)}function l(x,y,v,E){let T=E+1,I=[];for(let A=0;A<=T;A++){I[A]=[];let b=x.clone().lerp(v,A/T),M=y.clone().lerp(v,A/T),C=T-A;for(let L=0;L<=C;L++)L===0&&A===T?I[A][L]=b:I[A][L]=b.clone().lerp(M,L/C)}for(let A=0;A<T;A++)for(let b=0;b<2*(T-A)-1;b++){let M=Math.floor(b/2);b%2===0?(d(I[A][M+1]),d(I[A+1][M]),d(I[A][M])):(d(I[A][M+1]),d(I[A+1][M+1]),d(I[A+1][M]))}}function c(x){let y=new P;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let x=new P;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let v=g(x)/2/Math.PI+.5,E=f(x)/Math.PI+.5;a.push(v,1-E)}m(),u()}function u(){for(let x=0;x<a.length;x+=6){let y=a[x+0],v=a[x+2],E=a[x+4],T=Math.max(y,v,E),I=Math.min(y,v,E);T>.9&&I<.1&&(y<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,y){let v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){let x=new P,y=new P,v=new P,E=new P,T=new ut,I=new ut,A=new ut;for(let b=0,M=0;b<r.length;b+=9,M+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),T.set(a[M+0],a[M+1]),I.set(a[M+2],a[M+3]),A.set(a[M+4],a[M+5]),E.copy(x).add(y).add(v).divideScalar(3);let C=g(E);_(T,M+0,x,C),_(I,M+2,y,C),_(A,M+4,v,C)}}function _(x,y,v,E){E<0&&x.x===1&&(a[y]=x.x-1),v.x===0&&v.z===0&&(a[y]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var oa=class extends al{constructor(t){super(t),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new al().fromJSON(i))}return this}},Zx={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=pp(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(n&&(r=ib(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let m=e;m<i;m+=e)u=s[m],d=s[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return la(r,a,e,o,l,p,0),a}};function pp(s,t,e,n,i){let r,a;if(i===pb(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Hf(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Hf(r,s[r],s[r+1],a);return a&&ml(a,a.next)&&(ha(a),a=a.next),a}function ts(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ml(e,e.next)||_e(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function la(s,t,e,n,i,r,a){if(!s)return;!a&&r&&lb(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?tb(s,n,i,r):Qx(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),ha(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=eb(ts(s),t,e),la(s,t,e,n,i,r,2)):a===2&&nb(s,t,e,n,i,r):la(ts(s),t,e,n,i,r,1);break}}}function Qx(s){let t=s.prev,e=s,n=s.next;if(_e(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=i>r?i>a?i:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Gs(i,o,r,l,a,c,m.x,m.y)&&_e(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function tb(s,t,e,n){let i=s.prev,r=s,a=s.next;if(_e(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,f=Qh(p,m,t,e,n),x=Qh(_,g,t,e,n),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=f&&v&&v.z<=x;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&Gs(o,h,l,u,c,d,y.x,y.y)&&_e(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&Gs(o,h,l,u,c,d,v.x,v.y)&&_e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&Gs(o,h,l,u,c,d,y.x,y.y)&&_e(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&Gs(o,h,l,u,c,d,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function eb(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!ml(i,r)&&mp(i,n,n.next,r)&&ca(i,r)&&ca(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ha(n),ha(n.next),n=s=r),n=n.next}while(n!==s);return ts(n)}function nb(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ub(a,o)){let l=gp(a,o);a=ts(a,a.next),l=ts(l,l.next),la(a,t,e,n,i,r,0),la(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function ib(s,t,e,n){let i=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=pp(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(hb(c));for(i.sort(sb),r=0;r<i.length;r++)e=rb(i[r],e);return e}function sb(s,t){return s.x-t.x}function rb(s,t){let e=ab(s,t);if(!e)return t;let n=gp(e,s);return ts(n,n.next),ts(e,e.next)}function ab(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Gs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),ca(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&ob(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function ob(s,t){return _e(s.prev,s,t.prev)<0&&_e(t.next,s,s.next)<0}function lb(s,t,e,n){let i=s;do i.z===0&&(i.z=Qh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,cb(i)}function cb(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function Qh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function hb(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Gs(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function ub(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!db(s,t)&&(ca(s,t)&&ca(t,s)&&fb(s,t)&&(_e(s.prev,s,t.prev)||_e(s,t.prev,t))||ml(s,t)&&_e(s.prev,s,s.next)>0&&_e(t.prev,t,t.next)>0)}function _e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ml(s,t){return s.x===t.x&&s.y===t.y}function mp(s,t,e,n){let i=Po(_e(s,t,e)),r=Po(_e(s,t,n)),a=Po(_e(e,n,s)),o=Po(_e(e,n,t));return!!(i!==r&&a!==o||i===0&&Io(s,e,t)||r===0&&Io(s,n,t)||a===0&&Io(e,s,n)||o===0&&Io(e,t,n))}function Io(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Po(s){return s>0?1:s<0?-1:0}function db(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&mp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ca(s,t){return _e(s.prev,s,s.next)<0?_e(s,t,s.next)>=0&&_e(s,s.prev,t)>=0:_e(s,t,s.prev)<0||_e(s,s.next,t)<0}function fb(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function gp(s,t){let e=new tu(s.i,s.x,s.y),n=new tu(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hf(s,t,e,n){let i=new tu(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ha(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tu(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pb(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var jr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Vf(t),Gf(n,t);let a=t.length;e.forEach(Vf);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Gf(n,e[l]);let o=Zx.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Gf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ua=class s extends Zh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var da=class s extends ve{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,p=new P,m=new ut;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){let f=r+g/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<i;_++){let g=_*(n+1);for(let f=0;f<n;f++){let x=f+g,y=x,v=x+n+1,E=x+n+2,T=x+1;o.push(y,v,T),o.push(v,E,T)}}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ll=class s extends ve{constructor(t=new oa([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xt(i,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(a,2));function c(h){let u=i.length/3,d=h.extractPoints(e),p=d.shape,m=d.holes;jr.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=m.length;g<f;g++){let x=m[g];jr.isClockWise(x)===!0&&(m[g]=x.reverse())}let _=jr.triangulateShape(p,m);for(let g=0,f=m.length;g<f;g++){let x=m[g];p=p.concat(x)}for(let g=0,f=p.length;g<f;g++){let x=p[g];i.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,f=_.length;g<f;g++){let x=_[g],y=x[0]+u,v=x[1]+u,E=x[2]+u;n.push(y,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return mb(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function mb(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Ri=class s extends ve{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,p=[],m=[],_=[],g=[];for(let f=0;f<=n;f++){let x=[],y=f/n,v=0;f===0&&a===0?v=.5/e:f===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let T=E/e;u.x=-t*Math.cos(i+T*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+T*r)*Math.sin(a+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(T+v,1-y),x.push(c++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){let y=h[f][x+1],v=h[f][x],E=h[f+1][x],T=h[f+1][x+1];(f!==0||a>0)&&p.push(y,v,T),(f!==n-1||l<Math.PI)&&p.push(v,E,T)}this.setIndex(p),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cl=class s extends ve{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new P,u=new P,d=new P;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let _=m/i*r,g=p/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let _=(i+1)*p+m-1,g=(i+1)*(p-1)+m-1,f=(i+1)*(p-1)+m,x=(i+1)*p+m;a.push(_,g,x),a.push(g,f,x)}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Le=class extends Bn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ip,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Lo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function gb(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var sr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eu=class extends sr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dd,endingEnd:Dd}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ud:r=t,o=2*e-n;break;case kd:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ud:a=t,l=2*n-e;break;case kd:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,f=-d*g+2*d*_-d*m,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,y=(-1-p)*g+(1.5+p)*_+.5*m,v=p*g-p*_;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+x*a[c+E]+y*a[l+E]+v*a[u+E];return r}},nu=class extends sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},iu=class extends sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lo(e,this.TimeBufferType),this.values=Lo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lo(t.times,Array),values:Lo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zo:e=this.InterpolantFactoryMethodDiscrete;break;case wh:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return wh;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&gb(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===rc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=wh;var es=class extends Pn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=zo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends Pn{};su.prototype.ValueTypeName="color";var ru=class extends Pn{};ru.prototype.ValueTypeName="number";var au=class extends sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},hl=class extends Pn{InterpolantFactoryMethodLinear(t){return new au(this.times,this.values,this.getValueSize(),t)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Pn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=zo;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends Pn{};ou.prototype.ValueTypeName="vector";var lu=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},_b=new lu,cu=class{constructor(t){this.manager=t!==void 0?t:_b,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cu.DEFAULT_MATERIAL_NAME="__DEFAULT";var ul=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},rr=class extends ul{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zc=new ae,Wf=new P,$f=new P,hu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),$f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($f),e.updateMatrixWorld(),zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var uu=class extends hu{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends ul{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new uu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wu="\\[\\]\\.:\\/",vb=new RegExp("["+wu+"]","g"),Eu="[^"+wu+"]",yb="[^"+wu.replace("\\.","")+"]",xb=/((?:WC+[\/:])*)/.source.replace("WC",Eu),bb=/(WCOD+)?/.source.replace("WCOD",yb),Mb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),Sb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),wb=new RegExp("^"+xb+bb+Mb+Sb+"$"),Eb=["material","materials","bones","map"],du=class{constructor(t,e,n){let i=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vb,"")}static parseTrackName(t){let e=wb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Eb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=du;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sS=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function pa(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ve,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let p=s[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=_p(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][d]);let m=_p(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function _p(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Te(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<e;m++){let _=h.getComponent(d,m);o.setComponent(d+u,m,_)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Tb=new Le({vertexColors:!0}),Tu=new Map;function Ii(s,t){let e=new It(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i.set([e.r,e.g,e.b],r*3);return s.setAttribute("color",new Te(i,3)),s}var Ci=(s,t,e,n,i=0,r=8)=>Ii(new en(s,t,e,r).translate(0,i,0),n),nn=(s,t,e=0,n=0,i=0,r=12,a=9)=>Ii(new Ri(s,r,a).translate(e,n,i),t),Wn=(s,t,e,n,i=0,r=0,a=0)=>Ii(new Se(s,t,e).translate(i,r,a),n),Au=(s,t,e,n=-.32)=>Ii(new Ri(s,14,9,0,Math.PI*2,0,t).rotateX(n),e);function lr(s,t){if(!Tu.has(s)){let e=pa(t(),!1);Tu.set(s,e)}return Tu.get(s)}function Ab(s,t){let n=()=>Au(.14,Math.PI*.5,t);return s==="bald"?[]:s==="crop"?[Au(.132+.003,Math.PI*.46,t)]:s==="short"?[n()]:s==="side"?[n(),Wn(.17,.045,.08,t,.035,.11,.07)]:s==="spiky"?[n(),...[-.07,0,.07].flatMap(i=>[-.05,.04].map(r=>Ii(new Gn(.033,.1,6).translate(i,.16,r),t)))]:s==="mohawk"?[Au(.132+.002,Math.PI*.44,t),...[-.09,-.045,0,.045,.085].map(i=>Ii(new Gn(.028,.11,5).translate(0,.155-Math.abs(i)*.35,i),t))]:s==="curly"?[n(),...Array.from({length:16},(i,r)=>{let a=r*2.4,o=.25+r%4*.26;return nn(.042,t,Math.sin(o)*Math.cos(a)*.132,Math.cos(o)*.132+.02,Math.sin(o)*Math.sin(a)*.132-.02,6,5)})]:s==="afro"?[nn(.175,t,0,.075,-.045)]:s==="long"?[n(),Wn(.23,.22,.08,t,0,-.05,-.095),Wn(.05,.18,.13,t,.12,-.03,-.035),Wn(.05,.18,.13,t,-.12,-.03,-.035)]:s==="pony"?[n(),Ii(new en(.04,.012,.2,7).rotateX(.55).translate(0,-.02,-.19),t)]:s==="bun"?[n(),nn(.058,t,0,.12,-.1)]:s==="band"?[n(),Ii(new cl(.129,.016,5,18).rotateX(Math.PI/2-.18).translate(0,.055,0),"#f8fafc")]:[n()]}function Rb(s,t,e,n){let a=document.createElement("canvas");a.width=512,a.height=256;let o=a.getContext("2d");o.fillStyle=s.shirt,o.fillRect(0,0,512,256),o.fillStyle=s.alt;let l=s.pattern;if(l==="stripes")for(let d=0;d<12;d++)o.fillRect(d*512/12+10,0,512/26,256);else if(l==="hoops")for(let d=0;d<4;d++)o.fillRect(0,30+d*62,512,30);else if(l==="halves")o.fillRect(0,0,512/2,256);else if(l==="band")o.fillRect(0,70,512,46);else if(l==="sash"||l==="chevron")for(let d of[0,512])o.beginPath(),l==="sash"?(o.moveTo(d-100,0),o.lineTo(d-45,0),o.lineTo(d+100,256),o.lineTo(d+45,256)):(o.moveTo(d-105,30),o.lineTo(d,120),o.lineTo(d+105,30),o.lineTo(d+105,80),o.lineTo(d,172),o.lineTo(d-105,80)),o.fill();o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";let c=new It(s.number).getHSL({}).l<.5;o.fillStyle=s.number,o.strokeStyle=c?"#ffffff":"#000000";let h=(d,p,m,_,g)=>{o.font=`900 ${_}px "Kanit", system-ui, sans-serif`,o.lineWidth=_*.14,o.strokeText(d,p,m,g),o.fillText(d,p,m,g)};h(String(t),512/2,150,118,130),h(e,512/2,62,36,170),h(String(t),38,108,46,50),n&&o.drawImage(n,448,62,52,52);let u=new Vn(a);return u.colorSpace=Ce,u.anisotropy=4,u}function _l(s,t,{gk:e=!1,crest:n=null}={}){let i=Bi[s.skin],r=Rr[s.hairColor],a=t.pattern==="sleeves"?t.alt:t.shirt,o=new Oe,l=new Oe;o.add(l);let c=(y,v,E=0,T=0,I=0,A=Tb)=>{let b=new Kt(y,A);return b.position.set(E,T,I),b.castShadow=!0,v.add(b),b},h=(y,v,E,T=0)=>{let I=new Oe;return I.position.set(v,E,T),y.add(I),I};c(lr("pelvis"+t.shorts,()=>[Ci(.182,.172,.22,t.shorts).scale(1,1,.76)]),l,0,.93);let u=[],d=[];for(let y of[1,-1]){let v=h(l,.1*y,.91);c(lr("thigh"+t.shorts+i,()=>[Ci(.112,.094,.29,t.shorts,-.13),Ci(.084,.072,.18,i,-.35)]),v);let E=h(v,0,-.44);c(lr("shin"+t.socks+i,()=>[Ci(.078,.056,.4,t.socks,-.2),nn(.076,i,0,0,0,8,6),Wn(.13,.095,.27,"#151515",0,-.43,.055),Wn(.134,.028,.11,"#e5e7eb",0,-.425,.125)]),E),u.push({hip:v,knee:E})}let p=h(l,0,.99),m=Rb(t,s.num,s.name,n),_=new Le({map:m}),g=pa([new en(.248,.178,.52,20,1,!0).translate(0,.26,0),new Ri(.248,20,5,0,Math.PI*2,0,Math.PI/2).scale(1,.38,1).translate(0,.52,0)]).scale(1,1,.7);c(g,p,0,0,0,_);let f=h(p,0,.72);c(lr("head"+i+s.hair+r+t.number,()=>[Ci(.07,.082,.14,i,-.11),nn(.13,i,0,.01,0,16,12),nn(.017,"#ffffff",.045,.02,.115,6,5),nn(.017,"#ffffff",-.045,.02,.115,6,5),nn(.01,"#111111",.045,.02,.13,6,4),nn(.01,"#111111",-.045,.02,.13,6,4),Wn(.04,.01,.01,r,.046,.055,.122),Wn(.04,.01,.01,r,-.046,.055,.122),nn(.022,i,0,-.02,.128,6,5),Wn(.05,.012,.01,"#8a3b36",0,-.062,.112),nn(.028,i,.13,.005,0,6,5),nn(.028,i,-.13,.005,0,6,5),...Ab(s.hair,r)]),f);for(let y of[1,-1]){let v=h(p,.268*y,.47);c(lr("upper"+a+i+e,()=>[nn(.086,a,0,-.01,0,8,6),Ci(.08,.064,e?.3:.19,a,e?-.15:-.095),Ci(.06,.054,.13,e?a:i,-.245)]),v);let E=h(v,0,-.31);c(lr("fore"+i+e+a,()=>[Ci(.055,.042,.25,e?a:i,-.125),e?Wn(.1,.13,.08,"#f8fafc",0,-.31,0):nn(.052,i,0,-.28,0,8,6)]),E),d.push({sh:v,el:E,s:y})}let x=s.height*1.1;return o.scale.set(x*s.build,x,x*s.build),{root:o,body:l,torso:p,head:f,legs:u,arms:d,tex:m,tmat:_,scale:x,dist:Math.random()*5,speed:0}}function cr(s){s.tex.dispose(),s.tmat.dispose(),s.root.traverse(t=>{t.isMesh&&t.material===s.tmat&&t.geometry.dispose()})}function vl(s,t,e,n,i,{lat:r=0,high:a=!1,t:o=0}={}){let{body:l,torso:c,head:h,legs:u,arms:d}=s;s.speed+=(n-s.speed)*Math.min(1,i*10),s.dist+=s.speed*i,l.position.set(0,0,0),l.rotation.set(0,0,0),c.rotation.set(0,0,0),h.rotation.set(0,0,0);let p=Math.min(1,s.speed/6.5),m=s.dist*2.7,_=Math.sin(m),g=Math.cos(m);u.forEach((y,v)=>{let E=v?-1:1;y.hip.rotation.set(E*_*p*1.05-p*.15,0,0),y.knee.rotation.set(Math.max(0,E*g)*p*1.5+p*.2+.05,0,0)}),d.forEach((y,v)=>{let E=v?1:-1;y.sh.rotation.set(E*_*p*.9,0,y.s*.1),y.el.rotation.set(-.25-p*.9,0,0)}),c.rotation.x=p*.2+Math.sin(o*2.2+s.dist)*.012,c.rotation.y=_*p*.12,l.position.y=Math.abs(g)*p*.05;let f=(y,v,E)=>{u[y].hip.rotation.x=v,u[y].knee.rotation.x=E},x=(y,v,E)=>d.forEach(T=>{T.sh.rotation.set(y,0,T.s*v),T.el.rotation.x=E});if(t===St.KICK){let y=Math.min(1,e/.3),v=y<.18?.9:y<.6?.9-(y-.18)/.42*2.3:-1.4+(y-.6)/.4*1.2;f(1,v,y<.3?1.3:.2),f(0,.12,.25),x(-.3,.9,-.4),c.rotation.x=-.12}else if(t===St.STAND)f(1,-1,.15),f(0,.5,.8),c.rotation.x=.25,x(.2,.7,-.5);else if(t===St.SLIDE)l.rotation.x=-1.18,l.position.set(0,-.55,.35),f(1,-.35,.05),f(0,-.1,1.5),x(.6,1,-.3),h.rotation.x=.7;else if(t===St.FALL){let y=Math.min(1,e/.28),v=Math.max(0,(e-.7)/.3),E=y*(1-v);l.rotation.x=1.45*E,l.position.set(0,-.72*E,0),x(-2.4*E,.5,-.3),f(0,.3*E,.9*E),f(1,-.2*E,.4*E),h.rotation.x=-.6*E}else if(t===St.DIVE){let y=Math.min(1,e/.3),v=Math.sign(r)||1;l.rotation.z=-v*1.38*y,l.position.set(v*.7*y,(a?.75:.2)*Math.sin(Math.min(1,e/.8)*Math.PI)-.35*y,0),x(-.1,2.9,-.1),f(0,.05,.2),f(1,-.25,.5)}else t===St.CHEER?(x(-.2,2.55+Math.sin(o*9+s.dist)*.2,-.3),l.position.y+=Math.abs(Math.sin(o*7+s.dist))*.28):t===St.JOCKEY?(l.position.y=-.1,f(0,-.55+_*p*.4,.95),f(1,-.3-_*p*.4,.8),c.rotation.x=.38,x(.15,.75,-.6),h.rotation.x=-.3):t===St.HOLD&&(a?(x(-2.9,.25,-.5),c.rotation.x=-.1):x(-.95,.02,-1))}var Wt=Math.random;function yl(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new Vn(n);return i.colorSpace=Ce,i}function Cb(s,t,e,n=2048){let i=xe[s],r=4,a=i.L+r*2,o=i.W+r*2,l=n/a;return yl(n,Math.round(o*l),(c,h,u)=>{let d=t==="wood"?["#c58a4b","#b97e40"]:t==="court"?["#2463b8","#2463b8"]:e?["#3f7d2b","#356d24"]:["#5c9e2f","#4c8a27"],[p,m]=d;c.fillStyle=p,c.fillRect(0,0,h,u),c.fillStyle=m;let _=A=>(A+a/2)*l,g=A=>(A+o/2)*l,f=i.L/(i.n===5?8:14);if(t==="vertical")for(let A=-i.L/2,b=0;A<i.L/2+r;A+=f,b++)b%2&&c.fillRect(_(A),0,f*l,u);else if(t==="horizontal")for(let A=-o/2,b=0;A<o/2;A+=f*.8,b++)b%2&&c.fillRect(0,g(A),h,f*.8*l);else if(t==="checker")for(let A=-i.L/2,b=0;A<i.L/2;A+=f,b++)for(let M=-i.W/2,C=0;M<i.W/2;M+=f,C++)(b+C)%2&&c.fillRect(_(A),g(M),f*l,f*l);else if(t==="diagonal"){c.save(),c.translate(h/2,u/2),c.rotate(Math.PI/4);for(let A=-20;A<20;A+=2)c.fillRect(A*f*.8*l,-h,f*.8*l,h*2);c.restore()}else if(t==="circles"){c.strokeStyle=m,c.lineWidth=f*.7*l;for(let A=f;A<a;A+=f*1.4)c.beginPath(),c.arc(h/2,u/2,A*l,0,7),c.stroke()}if(t==="wood")for(let A=0;A<2600;A++)c.fillStyle=Wt()<.5?"rgba(70,40,15,.16)":"rgba(255,225,180,.12)",c.fillRect(Math.floor(Wt()*40)*(h/40),Math.floor(Wt()*(u/14))*14,h/40-2,12);else if(t!=="court")for(let A=0;A<26e3;A++)c.fillStyle=Wt()<.5?"rgba(0,0,0,.09)":"rgba(235,255,170,.09)",c.fillRect(Wt()*h,Wt()*u,2,4+Wt()*4);let x=Math.max(2.6,.12*l);c.strokeStyle="rgba(255,255,255,.93)",c.fillStyle="#fff",c.lineWidth=x;let y=i.L/2,v=i.W/2,E=(A,b,M,C)=>{c.beginPath(),c.moveTo(_(A),g(b)),c.lineTo(_(M),g(C)),c.stroke()},T=(A,b,M,C,L)=>{c.beginPath(),c.arc(_(A),g(b),M*l,C,L),c.stroke()},I=(A,b)=>{c.beginPath(),c.arc(_(A),g(b),Math.max(3,.16*l),0,7),c.fill()};c.strokeRect(_(-y),g(-v),i.L*l,i.W*l),E(0,-v,0,v),T(0,0,i.circle,0,Math.PI*2),I(0,0);for(let A of[-1,1]){let b=A*y;if(i.n===5){let M=i.goalW/2,C=i.areaD;T(b,-M,C,A<0?-Math.PI/2:Math.PI,A<0?0:Math.PI*1.5),T(b,M,C,A<0?0:Math.PI/2,A<0?Math.PI/2:Math.PI),E(b-A*C,-M,b-A*C,M),I(b-A*i.spot,0)}else{c.strokeRect(_(Math.min(b,b-A*i.areaD)),g(-i.areaW/2),i.areaD*l,i.areaW*l);let M=i.areaD/3,C=i.areaW*.23;c.strokeRect(_(Math.min(b,b-A*M)),g(-C),M*l,C*2*l),I(b-A*i.spot,0);let L=i.areaD-i.spot;if(L<i.circle){let U=Math.acos(L/i.circle);T(b-A*i.spot,0,i.circle,A<0?-U:Math.PI-U,A<0?U:Math.PI+U)}}for(let M of[-1,1])T(b,M*v,1,Math.atan2(-M,-A)-Math.PI/4,Math.atan2(-M,-A)+Math.PI/4)}})}function vp(s,t){let e=new Oe,n=s.goalW/2,i=s.goalH,r=t*s.L/2,a=1.6,o=new Le({color:16777215,emissive:3355443}),l=(_,g,f,x,y=0)=>{let v=new Kt(new en(.07,.07,_,8),o);v.position.set(g,f,x),v.rotation.x=y,e.add(v)};l(i,r,i/2,-n),l(i,r,i/2,n),l(s.goalW+.14,r,i,0,Math.PI/2);let c=[],h=(_,g)=>c.push(..._,...g),u=r+t*a,d=r+t*a*.55,p=.26;for(let _=-n;_<=n+.01;_+=p)h([r,i,_],[d,i,_]),h([d,i,_],[u,0,_]);for(let _=0;_<=i;_+=p){let g=u-t*(a*.45)*(_/i);h([g,_,-n],[g,_,n]),h([r,_,-n],[g,_,-n]),h([r,_,n],[g,_,n])}h([r,i,-n],[d,i,-n]),h([r,i,n],[d,i,n]);for(let _=.3;_<a;_+=.3)for(let g of[-n,n])h([r+t*_,0,g],[r+t*Math.min(_,a*.55),i,g]);let m=new ve;return m.setAttribute("position",new Xt(c,3)),e.add(new sa(m,new ir({color:16777215,transparent:!0,opacity:.55}))),e}function Ib(s,t,e,n,i,r){let a=[];for(let f=0;f<e;f++)a.push(new Se(t,.5,.95).translate(0,.8+f*.55,-f*.95));a.push(new Se(t,1.1,.3).translate(0,.55,.6));let o=new Kt(pa(a),new Le({color:n.seats}));o.receiveShadow=!1,s.add(o);let l=n.spacing,c=Math.floor(t/l),h=c*e,u=new Se(.46,.6,.32),d=new ua(.17,0),p=new Ae,m=new It,_=3,g=[];for(let f=0;f<_;f++){let x=new ia(u,new Le,Math.ceil(h/_)),y=new ia(d,new Le,Math.ceil(h/_));x.count=y.count=0,g.push([x,y]),s.add(x,y)}for(let f=0;f<e;f++)for(let x=0;x<c;x++){if(Wt()>n.fill)continue;let[y,v]=g[Math.floor(Wt()*_)],E=-t/2+(x+.5)*l+(Wt()-.5)*.2,T=1.32+f*.55+Wt()*.08,I=-f*.95;p.position.set(E,T,I),p.rotation.y=(Wt()-.5)*.6,p.updateMatrix(),y.setMatrixAt(y.count,p.matrix),y.setColorAt(y.count,m.set(i[Math.floor(Wt()*i.length)])),y.count++,p.position.y=T+.46,p.updateMatrix(),v.setMatrixAt(v.count,p.matrix),v.setColorAt(v.count,m.set(Bi[1+Math.floor(Wt()*4)])),v.count++}r.push(...g)}function yp(s,{format:t,stadium:e,weather:n,pattern:i,teams:r,low:a}){let o=xe[t],l=Ms.find(F=>F.id===e)||Ms[0],c=new Oe;s.add(c);let h=n==="night",u=n==="rain",d=!!l.indoor,p=o.L/2,m=o.W/2,_={sunny:l.sky,hot:"#f3dfae",cloudy:"#a9b4bf",rain:"#707c88",evening:"#e89a6c",night:"#0b1430",fog:"#c5ced4"}[n]||l.sky;s.background=new It(d?"#1b2233":_);let g=o.L*1.6;s.fog=n==="fog"?new ta(_,o.L*.28,o.L*1.1):new ta(s.background,g*1.4,g*3.4);let f={sunny:[1.5,2.1,"#fff4df"],hot:[1.55,2.4,"#ffe9b8"],cloudy:[2,.8,"#e8eefc"],rain:[1.7,.65,"#cdd8ee"],evening:[1.2,2,"#ff9a52"],night:[1.25,1.55,"#e6eeff"],fog:[2,.7,"#ffffff"]}[n]||[1.5,2,"#ffffff"];c.add(new rr(d?"#ffffff":h?"#8fa5e0":"#ffffff","#3f5a2c",d?1.8:f[0]));let x=new is(d?"#fff7e8":f[2],d?1.2:f[1]);if(x.position.set(n==="evening"?-o.L*.6:-o.L*.2,n==="evening"?o.L*.22:o.L*.6,o.W*.45),c.add(x,x.target),h){let F=new is("#dfe8ff",.7);F.position.set(o.L*.5,o.L*.4,-o.W*.2),c.add(F)}let y=Cb(t,i,u,a?1024:2048);y.anisotropy=8;let v=new Kt(new yn(o.L+8,o.W+8).rotateX(-Math.PI/2),new Le({map:y}));if(v.receiveShadow=!0,c.add(v),u){let F=new Kt(new yn(o.L,o.W).rotateX(-Math.PI/2),new Ve({color:"#b9d4ff",transparent:!0,opacity:.07,depthWrite:!1}));F.position.y=.01,c.add(F)}let E=l.back==="sea"?"#d9c58e":l.back==="gym"?"#59606e":l.back==="trees"||l.back==="hills"?"#4d7d33":"#56606a",T=new Kt(new yn(o.L*8,o.L*8).rotateX(-Math.PI/2),new Le({color:E}));T.position.y=-.06,c.add(T),c.add(vp(o,-1),vp(o,1));for(let F of[-p,p])for(let J of[-m,m]){let q=new Kt(new en(.03,.03,1.2,6),new Le({color:"#e5e7eb"}));q.position.set(F,.6,J);let it=new Kt(new Se(.42,.28,.02),new Le({color:"#facc15",emissive:"#554400"}));it.position.set(F+.22,1.06,J),c.add(q,it)}let I=["ลีซอ ฟุตบอลลีก",r[0].name,"LISU FOOTBALL",r[1].name,"เล่นกับเพื่อน"],A=[["#0b1a5c","#ffe600"],[r[0].kit.shirt,r[0].kit.number],["#ffe600","#0b1a5c"],[r[1].kit.shirt,r[1].kit.number],["#b91c1c","#ffffff"]],b=yl(2048,96,F=>I.forEach((J,q)=>{F.fillStyle=A[q][0],F.fillRect(q*2048/5,0,2048/5,96),F.fillStyle=A[q][1],F.font='900 52px "Kanit", system-ui, sans-serif',F.textAlign="center",F.textBaseline="middle",F.fillText(J,(q+.5)*2048/5,50,2048/5-30)}));b.wrapS=Jr;let M=(F,J,q,it)=>{let mt=b.clone();mt.repeat.set(F/32,1),mt.needsUpdate=!0;let pt=new Kt(new yn(F,.95),new Ve({map:mt,side:qe,color:h?"#ffffff":"#dddddd"}));pt.position.set(J,.5,q),pt.rotation.y=it,c.add(pt)};M(o.L+6,0,-m-3.2,0);for(let F of[-1,1])M(m-o.goalW,F*(p+3.4),-(m+o.goalW)/2,-F*Math.PI/2),M(m-o.goalW,F*(p+3.4),(m+o.goalW)/2,-F*Math.PI/2);let C=[],L=Math.min(a?8:15,l.rows),U={seats:l.seats,spacing:a?1.15:.82,fill:.93},V=["#e5e7eb","#1f2937","#f59e0b","#2563eb","#dc2626"],j=[r[0].kit.shirt,r[0].kit.shirt,r[0].kit.alt],$=[r[1].kit.shirt,r[1].kit.shirt,r[1].kit.alt],tt=(F,J,q,it,mt)=>{let pt=new Oe;pt.position.set(J,0,q),pt.rotation.y=it,c.add(pt),Ib(pt,F,L,U,mt,C)};tt(o.L+4,0,-m-6,0,[...j,...$,...V]),tt(o.W+4,-p-7.5,-1,Math.PI/2,[...j,...j,"#f8fafc"]),tt(o.W+4,p+7.5,-1,-Math.PI/2,[...$,...$,"#f8fafc"]);let G=L*.95,st=.8+L*.55,ft=new Le({color:l.back==="roof"?"#5b1620":"#cbd5e1",side:qe}),ot=(F,J,q,it,mt)=>{let pt=new Kt(F,J);return pt.position.set(q,it,mt),c.add(pt),pt};if(l.back==="roof"||l.back==="city"){ot(new Se(o.L+10,.35,G*.75),ft,0,st+3.4,-m-6-G*.72).rotation.x=.09;for(let F=-p-4;F<=p+4;F+=(o.L+8)/8)ot(new en(.18,.18,st+3.4,6),ft,F,(st+3.4)/2,-m-6-G-.6)}if(!d)for(let F of[-1,1]){let J=F*(p+8+G*.6),q=-m-6-G*.6,it=st+9;if(ot(new en(.25,.45,it,6),new Le({color:"#94a3b8"}),J,it/2,q),ot(new Se(3.6,2,.4),new Ve({color:h||n==="evening"?"#ffffff":"#9aa6b5",fog:!1}),J,it+.6,q).lookAt(0,0,0),h){let pt=new nr(new Qi({map:yl(64,64,Gt=>{let Bt=Gt.createRadialGradient(32,32,2,32,32,32);Bt.addColorStop(0,"rgba(255,255,255,.95)"),Bt.addColorStop(1,"rgba(200,220,255,0)"),Gt.fillStyle=Bt,Gt.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1,blending:Fo,fog:!1}));pt.position.set(J,it+.6,q),pt.scale.set(11,11,1),c.add(pt)}}let Ct=-m-6-G-6,Ht=(F,J={})=>new Le({color:F,...J});if(l.back==="city"){let F=yl(64,128,J=>{J.fillStyle=h?"#141c30":"#8393a8",J.fillRect(0,0,64,128);for(let q=6;q<124;q+=12)for(let it=6;it<58;it+=12)J.fillStyle=h&&Wt()<.5?"#ffd86b":"#546179",J.fillRect(it,q,7,7)});for(let J=0;J<34;J++){let q=5+Wt()*8,it=12+Wt()*26;ot(new Se(q,it,6),h?new Ve({map:F}):Ht("#ffffff",{map:F}),-o.L+J*o.L*2/34+Wt()*4,it/2-1,Ct-12-Wt()*24)}}else if(l.back==="trees"){for(let F=0;F<70;F++){let J=-o.L+Wt()*o.L*2,q=Ct-Wt()*18+4,it=2+Wt()*2.5;ot(new en(.22,.3,it,5),Ht("#6b4a2b"),J,it/2,q),ot(new ua(1.4+Wt(),1),Ht(Wt()<.5?"#2f7d32":"#3f9b3a",{flatShading:!0}),J,it+1,q)}ot(new Se(o.L*.7,7,5),Ht("#f1e3c4"),0,3.5,Ct-24),ot(new Se(o.L*.72,1.2,6),Ht("#b4432f"),0,7.6,Ct-24)}else if(l.back==="sea"){ot(new yn(o.L*8,o.L*3).rotateX(-Math.PI/2),Ht(h?"#0a2c4e":"#1f93c4"),0,-.02,Ct-10-o.L*1.5);for(let F=0;F<22;F++){let J=-o.L*.8+Wt()*o.L*1.6,q=Ct+3-Wt()*8,it=5+Wt()*3;ot(new en(.18,.32,it,6),Ht("#8a6a3f"),J,it/2,q).rotation.z=(Wt()-.5)*.25;for(let mt=0;mt<6;mt++)ot(new Gn(.45,3,4).rotateZ(-Math.PI/2).translate(1.4,0,0).scale(1,.25,1),Ht("#2e8b3d"),J,it,q).rotation.set(0,mt*Math.PI/3,-.35)}}else if(l.back==="hills")for(let F=0;F<14;F++){let J=18+Wt()*26,q=12+Wt()*20;ot(new Gn(J,q,7),Ht(F%3?"#3f6b46":"#56825b",{flatShading:!0}),-o.L*1.3+F*o.L*2.6/13,q/2-1,Ct-30-Wt()*20)}else if(l.back==="gym"){let F=Ht("#3a4560");ot(new Se(o.L+40,16,.5),F,0,8,Ct+2);for(let J of[-1,1])ot(new Se(.5,16,o.W+30),F,J*(p+8+G+3),8,-6);for(let J=-p;J<=p;J+=o.L/6)ot(new Se(3.5,2.2,.2),new Ve({color:h?"#24314f":"#bfe3ff"}),J,10.5,Ct+2.4),ot(new Se(2.4,.2,.8),new Ve({color:"#fffbe8"}),J,13,-m-2)}if(h&&!d){let F=[];for(let q=0;q<500;q++)F.push((Wt()-.5)*o.L*6,30+Wt()*o.L,-o.L*2-Wt()*o.L);let J=new ve;J.setAttribute("position",new Xt(F,3)),c.add(new el(J,new ra({color:"#ffffff",size:1.5,sizeAttenuation:!1,fog:!1})))}let X=null;if(u&&!d){let F=a?500:1300,J=new Float32Array(F*6);for(let it=0;it<F;it++){let mt=(Wt()-.5)*50,pt=Wt()*18,Gt=(Wt()-.5)*40;J.set([mt,pt,Gt,mt+.08,pt+.75,Gt],it*6)}let q=new ve;q.setAttribute("position",new Te(J,3)),X=new sa(q,new ir({color:"#cfe0ff",transparent:!0,opacity:.45})),X.frustumCulled=!1,c.add(X)}return{sun:x,update(F,J,q,it){if(C.forEach(([mt,pt],Gt)=>{let Bt=Math.max(0,Math.sin(F*(q>.5?9:2.4)+Gt*2.1))*(q>.5?.35:.05);mt.position.y=pt.position.y=Bt}),X){let mt=X.geometry.attributes.position.array;for(let pt=0;pt<mt.length;pt+=6){let Gt=mt[pt+1]-J*24;Gt<0&&(Gt+=18),mt[pt+1]=Gt,mt[pt+4]=Gt+.75}X.geometry.attributes.position.needsUpdate=!0,X.position.set(it.x,0,it.z)}},dispose(){s.remove(c),c.traverse(F=>{F.geometry?.dispose(),F.material&&(F.material.map?.dispose(),F.material.dispose())})}}}var ma=7,hr=(s,t,e)=>s+(t-s)*e,Pb=(s,t,e)=>s+Math.atan2(Math.sin(t-s),Math.cos(t-s))*e;function Ru(s,t,e){if(!s||s===t)return t;let n=t.p.slice();for(let r=0;r<n.length;r+=ma)Math.hypot(t.p[r]-s.p[r],t.p[r+1]-s.p[r+1])>3||(n[r]=hr(s.p[r],t.p[r],e),n[r+1]=hr(s.p[r+1],t.p[r+1],e),n[r+2]=Pb(s.p[r+2],t.p[r+2],e),s.p[r+3]===t.p[r+3]&&t.p[r+4]>=s.p[r+4]&&(n[r+4]=hr(s.p[r+4],t.p[r+4],e)));let i=Math.hypot(t.b[0]-s.b[0],t.b[2]-s.b[2])>6;return{...t,p:n,b:i?t.b:[hr(s.b[0],t.b[0],e),hr(s.b[1],t.b[1],e),hr(s.b[2],t.b[2],e)]}}function Lb(){let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,31);return e.addColorStop(0,"rgba(0,0,0,.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Vn(s)}function Db(){let s=document.createElement("canvas");s.width=256,s.height=128;let t=s.getContext("2d");t.fillStyle="#fbfbfb",t.fillRect(0,0,256,128),t.fillStyle="#16181d";let e=(i,r,a)=>{for(let o of[-256,0,256]){t.beginPath();for(let l=0;l<5;l++){let c=-Math.PI/2+l*Math.PI*.4;t.lineTo(i+o+Math.cos(c)*a,r+Math.sin(c)*a)}t.fill()}};for(let i=0;i<5;i++)e(i*51.2+10,44,13),e(i*51.2+36,88,13);t.fillRect(0,0,256,9),t.fillRect(0,119,256,9);let n=new Vn(s);return n.colorSpace=Ce,n}function Ub(s){let t=document.createElement("canvas");t.width=384,t.height=72;let e=t.getContext("2d");e.font='800 40px "Kanit", system-ui, sans-serif',e.textAlign="center",e.textBaseline="middle",e.lineWidth=9,e.strokeStyle="rgba(0,0,0,.85)",e.lineJoin="round",e.strokeText(s,192,38,370),e.fillStyle="#fff",e.fillText(s,192,38,370);let n=new Vn(t);n.colorSpace=Ce;let i=new nr(new Qi({map:n,depthTest:!1,transparent:!0,sizeAttenuation:!1}));return i.scale.set(.19,.0356,1),i.renderOrder=10,i}function kb(s,t){let e=(o,l)=>{let c=new It(o),h=new It(l);return Math.hypot(c.r-h.r,c.g-h.g,c.b-h.b)},n=s.kit,i=[t.kit,t.away,{...t.away,shirt:"#f8fafc",alt:"#111827",number:"#111827"},{...t.away,shirt:"#111827",alt:"#f8fafc",number:"#f8fafc"}],r=i.find(o=>e(n.shirt,o.shirt)>.42)||i[0],a=[s.gk,t.gk].map((o,l)=>[n,r].some(h=>e(h.shirt,o.shirt)<.35)?{...o,shirt:l?"#f472b6":"#22d3ee",socks:l?"#f472b6":"#22d3ee"}:o);return{field:[n,r],gk:a}}var xl=class{constructor(t,e){this.cfg=e,this.f=xe[e.format];let n=e.quality==="low";if(this.renderer=new tr({canvas:t,antialias:!n,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,n?1:e.quality==="high"?2:1.6)),this.scene=new er,this.camera=new ke(38,2,.5,900),this.stadium=yp(this.scene,{...e,low:n}),e.quality==="high"){this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=fu;let r=this.stadium.sun;r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-this.f.L*.65,right:this.f.L*.65,top:this.f.W*.8,bottom:-this.f.W*.8,near:1,far:this.f.L*2})}this.kits=kb(e.teams[0],e.teams[1]),this.crests=e.teams.map(r=>{let a=document.createElement("canvas");return a.width=a.height=96,Dr(a.getContext("2d"),r.crest,96),a}),this.models=[],this.pids=[],this.labels=new Map;let i=Lb();this.blobGeo=new yn(1.15,1.15).rotateX(-Math.PI/2),this.blobMat=new Ve({map:i,transparent:!0,depthWrite:!1}),this.blobs=[],this.ball=new Kt(new Ri(.17,18,14),new Le({map:Db(),emissive:"#222222"})),this.ball.castShadow=!0,this.ballShadow=new Kt(this.blobGeo,this.blobMat),this.ballShadow.scale.setScalar(.55),this.scene.add(this.ball,this.ballShadow),this.marks=[],this.aim=new Kt(new da(.22,.34,24).rotateY(-Math.PI/2),new Ve({color:"#ffe600",depthTest:!1,side:qe})),this.aim.renderOrder=9,this.aim.visible=!1,this.scene.add(this.aim),this.focus=new P,this.pos=new P(0,20,30),this.look=new P,this.fwd=[0,-1],this.t=0,this.last=null,this.snapCam=!0,this.resize()}resize(){let t=this.renderer.domElement,e=t.clientWidth||window.innerWidth,n=t.clientHeight||window.innerHeight;this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.fov=e/n<1.5?46:36,this.camera.updateProjectionMatrix()}model(t,e,n,i){if(this.pids[t]===i)return this.models[t];this.models[t]&&(this.scene.remove(this.models[t].root),cr(this.models[t]));let r=this.cfg.teams[e].players[i],a=_l(r,n===0?this.kits.gk[e]:this.kits.field[e],{gk:n===0,crest:this.crests[e]});return this.scene.add(a.root),this.blobs[t]||(this.blobs[t]=new Kt(this.blobGeo,this.blobMat),this.scene.add(this.blobs[t])),this.models[t]=a,this.pids[t]=i,a}mark(t){if(!this.marks[t]){let e=new Oe,n=new Ve({transparent:!0,opacity:.95,side:qe,depthWrite:!1}),i=new Kt(new da(.66,.8,36).rotateX(-Math.PI/2),n),r=new Kt(new ol(.66,36).rotateX(-Math.PI/2),n.clone());r.material.opacity=.34;let a=new oa;a.moveTo(.3,0),a.lineTo(-.06,.25),a.lineTo(-.06,-.25);let o=new Oe;for(let c of[1.02,1.36]){let h=new Kt(new ll(a).rotateX(-Math.PI/2),n);h.position.x=c,o.add(h)}let l=new Kt(new Gn(.24,.34,3).rotateX(Math.PI),new Ve({depthTest:!1}));l.renderOrder=9,e.add(i,r,o,l),this.scene.add(e),this.marks[t]={g:e,mat:n,fill:r,arrows:o,head:l}}return this.marks[t]}label(t,e){let n=t+":"+e;if(!this.labels.has(n)){let i=Ub(this.cfg.teams[t].players[e].name);this.scene.add(i),this.labels.set(n,i)}return this.labels.get(n)}toWorld(t,e){let[n,i]=this.fwd;return[-i*t+n*e,n*t+i*e]}draw(t,e,n={}){this.t+=e;let i=this.f.n,r=t,a=this.ball,[o,l,c]=r.b,h=this.last,u=Math.max(.17,l+.06);if(a.position.set(o,u,c),h){let m=o-h.b[0],_=c-h.b[2],g=Math.hypot(m,_);g>.001&&g<4&&a.rotateOnWorldAxis(new P(_/g,0,-m/g),g/.17)}this.ballShadow.position.set(o,.02,c),this.ballShadow.scale.setScalar(.62/(1+l*.25));for(let m=0;m<i*2;m++){let _=m*ma,g=m<i?0:1,f=m%i,x=this.model(m,g,f,r.ids[m]),y=r.p[_],v=r.p[_+1],E=r.p[_+2],T=r.p[_+3],I=r.p[_+4],A=0,b=0,M=0;h&&e>0&&(b=(y-h.p[_])/e,M=(v-h.p[_+1])/e,A=Math.hypot(b,M),A>15&&(A=b=M=0)),x.root.position.set(y,0,v),x.root.rotation.y=E;let C=b*Math.cos(E)-M*Math.sin(E);T===St.DIVE&&(Math.abs(C)>.5&&(x.lat=C),C=x.lat||1),vl(x,T,I,A,e,{lat:C,high:T===St.HOLD?l>1.6:l>1.2,t:this.t}),this.blobs[m].position.set(y,.015,v)}for(let m of this.marks)m&&(m.g.visible=!1);for(let m of this.labels.values())m.visible=!1;let d=new Set,p=(m,_=2.35)=>{if(m<0||d.has(m))return;d.add(m);let g=this.label(m<i?0:1,r.ids[m]);g.visible=!0,g.position.set(r.p[m*ma],_+.45,r.p[m*ma+1])};if(!n.replay&&!n.clean){let m=0;for(let[_,g]of Object.entries(r.c||{})){if(g<0)continue;let f=this.mark(m++),x=_===n.me,y=g<i?0:1,v=x?"#19e6ff":n.mySide===y?"#ffe600":"#ff5a5a",E=g*ma,T=r.p[E],I=r.p[E+1];f.g.visible=!0,f.g.position.set(T,.04,I),f.mat.color.set(v),f.fill.material.color.set(v),f.head.material.color.set(v),f.fill.visible=r.p[E+3]===St.JOCKEY;let A=r.p[E+2];f.arrows.rotation.y=A-Math.PI/2,f.head.position.y=2.32,f.head.visible=!0,p(g)}r.o>=0&&p(r.o)}for(let m=this.marks.length-1;m>=0;m--)this.marks[m]&&!this.marks[m].g.visible&&(this.marks[m].head.visible=!1);this.aim.visible=!!n.aim,n.aim&&this.aim.position.set(this.f.L/2,n.aim[1],n.aim[0]),this.placeCamera(r,e,n),this.stadium.update(this.t,e,n.excite||0,this.focus),this.last=r,this.renderer.render(this.scene,this.camera)}placeCamera(t,e,n){let i=this.f,r=i.L/2,a={5:14.5,7:18,11:21}[i.n]*(n.zoom||1),o=n.tall||1,[l,c,h]=t.b,u=Math.max(-r+a*.34,Math.min(r-a*.34,l));this.focus.x+=(u-this.focus.x)*Math.min(1,e*5),this.focus.z+=(h-this.focus.z)*Math.min(1,e*4),this.snapCam&&this.focus.set(u,0,h);let{x:d,z:p}=this.focus,m=n.cam||"tv",_=new P,g=new P;if(n.shootout)_.set(r-i.spot-i.goalW*1.15-2.5,2.7+i.goalH*.4,i.goalW*.12),g.set(r,i.goalH*.35,0),m="so";else if(n.replay){let E=Math.sign(n.replay.x)||1,T=n.replay.angle;T===0?(_.set(E*(r-i.areaD-4),2.6,i.areaW*.42),g.set(l,.8,h)):T===1?(_.set(E*(r+6),4.5,-h*.3+3),g.set(l,.6,h)):(_.set(l-E*9,3.2,h+10),g.set(l+E*1.5,.7,h))}else if(m==="end"){let E=n.attack||1;_.set(d-E*a*.92,a*.52*o,p*.75),g.set(d+E*a*.18,0,p*.85)}else if(m==="top")_.set(d*.97,a*1.55*o,p*.8+a*.42),g.set(d,0,p*.8-.5);else{let E=m==="wide"?1.42:m==="close"?.7:1,T=(m==="close"?.4:m==="wide"?.62:.52)*o;_.set(d*.86,a*E*T,p*.42+a*E*.93),g.set(d,0,p*.72-a*.24)}let f=this.snapCam||this.mode!==m||n.replay&&this.angle!==n.replay.angle;if(this.mode=m,this.angle=n.replay?.angle,f)this.pos.copy(_),this.look.copy(g),this.snapCam=!1;else{let E=Math.min(1,e*7);this.pos.lerp(_,E),this.look.lerp(g,E)}this.camera.position.copy(this.pos),this.camera.lookAt(this.look);let x=this.look.x-this.pos.x,y=this.look.z-this.pos.z,v=Math.hypot(x,y)||1;this.fwd=m==="end"||m==="so"?[n.shootout?1:n.attack||1,0]:m==="top"||m==="tv"||m==="wide"||m==="close"?[0,-1]:[x/v,y/v]}dispose(){this.stadium.dispose(),this.models.forEach(t=>t&&cr(t)),this.renderer.dispose(),this.renderer.forceContextLoss()}};var Ob={attack:{a:["ทะลุ","Through"],b:["ยิง","Shoot"],c:["ส่ง","Pass"],d:["เร่ง","Dash"]},defend:{a:["บีบ","Pressure"],b:["สกัด","Tackle"],c:["สลับ","Switch"],d:["เร่ง","Dash"]}},Nb={attack:{a:"through",b:"shoot",c:"pass",d:"dash"},defend:{a:"press",b:"tackle",c:"switch",d:"dash"}},bl={KeyL:"a",KeyK:"b",KeyJ:"c",Space:"d",ShiftLeft:"d",ShiftRight:"d"},Ml=class{constructor(t){this.root=t,t.innerHTML=`
      <div class="joyzone"><div class="joy"><div class="knob"></div></div></div>
      <div class="pad">${["a","b","c","d"].map(e=>`<div class="pbtn ${e}" data-b="${e}"><span class="up">▲</span><span class="lf">◀</span><b></b><small></small><span class="rt">▶</span><span class="dn">▼</span></div>`).join("")}</div>`,this.zone=t.querySelector(".joyzone"),this.joy=t.querySelector(".joy"),this.knob=t.querySelector(".knob"),this.jx=0,this.jy=0,this.mu=!1,this.seq=0,this.acts=[],this.held=new Map,this.keys=new Set,this.mode=null,this.lastTap=0,this.joyId=null,this.setMode("attack"),this.bindJoy();for(let e of t.querySelectorAll(".pbtn")){let n=e.dataset.b;e.addEventListener("pointerdown",i=>{i.preventDefault(),e.setPointerCapture?.(i.pointerId),this.down(n,i.clientY,i.clientX)}),e.addEventListener("pointerup",i=>{i.preventDefault(),this.up(n,i.clientY,i.clientX)}),e.addEventListener("pointercancel",()=>this.up(n,null,null,!0))}this.kd=e=>{e.target.tagName!=="INPUT"&&(this.keys.add(e.code),bl[e.code]&&(e.preventDefault(),e.repeat||this.down(bl[e.code])),e.code==="KeyM"&&this.held.has("a")&&(this.mu=!0))},this.ku=e=>{this.keys.delete(e.code),bl[e.code]&&this.up(bl[e.code])},this.blur=()=>{this.keys.clear();for(let e of[...this.held.keys()])this.up(e,null,null,!0);this.joyEnd()},window.addEventListener("keydown",this.kd),window.addEventListener("keyup",this.ku),window.addEventListener("blur",this.blur)}setMode(t){if(t!==this.mode){this.mode=t;for(let e of this.root.querySelectorAll(".pbtn")){let[n,i]=Ob[t][e.dataset.b];e.querySelector("b").textContent=n,e.querySelector("small").textContent=i}}}bindJoy(){let t=this.zone,e=i=>{let r=this.joy.getBoundingClientRect(),a=r.width*.34,o=i.clientX-(r.left+r.width/2),l=i.clientY-(r.top+r.height/2),c=Math.hypot(o,l);c>a&&(o*=a/c,l*=a/c),this.knob.style.transform=`translate(${o}px, ${l}px)`,Math.min(1,c/a)<.16||!c?this.jx=this.jy=0:(this.jx=o/a,this.jy=-l/a)};t.addEventListener("pointerdown",i=>{if(i.preventDefault(),this.joyId!=null)return;this.joyId=i.pointerId,t.setPointerCapture?.(i.pointerId);let r=performance.now();r-this.lastTap<380&&this.held.has("a")&&this.mode==="defend"&&(this.mu=!0),this.lastTap=r,this.joy.style.transform="";let a=this.joy.getBoundingClientRect(),o=a.left+a.width/2,l=a.top+a.height/2;Math.hypot(i.clientX-o,i.clientY-l)>a.width*.55&&(this.joy.style.transform=`translate(${i.clientX-o}px, ${i.clientY-l}px)`),e(i)}),t.addEventListener("pointermove",i=>{i.pointerId===this.joyId&&e(i)});let n=i=>{i.pointerId===this.joyId&&this.joyEnd()};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}joyEnd(){this.joyId=null,this.jx=this.jy=0,this.knob.style.transform="",this.joy.style.transform=""}down(t,e=null,n=null){if(this.held.has(t))return;let i=Nb[this.mode][t];this.held.set(t,{kind:i,t:performance.now(),y:e,x:n}),this.root.querySelector(".pbtn."+t).classList.add("on"),(i==="tackle"||i==="switch")&&this.push(i,0,!1)}up(t,e=null,n=null,i=!1){let r=this.held.get(t);if(r&&(this.held.delete(t),this.root.querySelector(".pbtn."+t).classList.remove("on"),r.kind==="press"&&(this.mu=!1),!i&&(r.kind==="pass"||r.kind==="shoot"||r.kind==="through"))){let a=r.y!=null&&e!=null&&r.y-e>34;this.push(r.kind,Math.min(1,(performance.now()-r.t)/850),a)}}push(t,e,n){this.acts.push({n:++this.seq,k:t,pw:Math.round(e*100)/100,sw:n,at:performance.now()})}has(t){for(let e of this.held.values())if(e.kind===t)return!0;return!1}charge(){for(let t of this.held.values())if(t.kind==="pass"||t.kind==="shoot"||t.kind==="through")return{kind:t.kind,v:Math.min(1,(performance.now()-t.t)/850)};return null}stick(){let t=this.jx,e=this.jy,n=this.keys;(n.has("ArrowLeft")||n.has("KeyA"))&&(t-=1),(n.has("ArrowRight")||n.has("KeyD"))&&(t+=1),(n.has("ArrowUp")||n.has("KeyW"))&&(e+=1),(n.has("ArrowDown")||n.has("KeyS"))&&(e-=1);let i=Math.hypot(t,e);return i>1?[t/i,e/i]:[t,e]}recent(){let t=performance.now();return this.acts=this.acts.filter(e=>t-e.at<1e3),this.acts.map(({n:e,k:n,pw:i,sw:r})=>({n:e,k:n,pw:i,sw:r}))}destroy(){window.removeEventListener("keydown",this.kd),window.removeEventListener("keyup",this.ku),window.removeEventListener("blur",this.blur),this.root.innerHTML=""}};var we=null,ss=null,rs=null,Cu=null,Iu=oe.get("sound",!0),dr=()=>Iu;function Sl(s){Iu=s,oe.set("sound",s),ss&&(ss.gain.value=s?1:0)}function Pi(){try{if(!we){we=new(window.AudioContext||window.webkitAudioContext),ss=we.createGain(),ss.gain.value=Iu?1:0,ss.connect(we.destination),Cu=we.createBuffer(1,we.sampleRate*2,we.sampleRate);let s=Cu.getChannelData(0),t=0;for(let e=0;e<s.length;e++)t=(t+(Math.random()*2-1)*.12)*.96,s[e]=t+(Math.random()*2-1)*.08}we.state==="suspended"&&we.resume()}catch{we=null}}function xp(s,t,e){let n=we.createBufferSource(),i=we.createBiquadFilter(),r=we.createGain();return n.buffer=Cu,n.loop=!0,i.type="bandpass",i.frequency.value=s,i.Q.value=t,r.gain.value=e,n.connect(i).connect(r).connect(ss),n.start(),{s:n,g:r}}function bp(){we&&!rs&&(rs=xp(520,.6,.16))}function Mp(){rs&&(rs.s.stop(),rs=null)}function Sp(s){rs&&rs.g.gain.setTargetAtTime(.12+s*.6,we.currentTime,.4)}function ga(s=!0){if(!we)return;let t=we.currentTime,e=xp(s?900:700,.4,0);e.g.gain.setValueAtTime(0,t),e.g.gain.linearRampToValueAtTime(s?.9:.35,t+.15),e.g.gain.exponentialRampToValueAtTime(.001,t+(s?4:1.6)),e.s.stop(t+4.2)}function ur(s,t,e,n,i,r=0){if(!we)return;let a=we.createOscillator(),o=we.createGain(),l=we.currentTime+r;a.type=s,a.frequency.setValueAtTime(t,l),a.frequency.exponentialRampToValueAtTime(e,l+n),o.gain.setValueAtTime(i,l),o.gain.exponentialRampToValueAtTime(.001,l+n),a.connect(o).connect(ss),a.start(l),a.stop(l+n)}function wp(s=1){for(let t=0;t<s;t++){let e=t===s-1&&s>1;ur("square",2350,2320,e?.7:.28,.07,t*.34),ur("square",2410,2380,e?.7:.28,.06,t*.34)}}function Ep(s=15){ur("sine",170,55,.12,Math.min(.5,.12+s/70)),ur("triangle",420,120,.05,.16)}function Tp(){ur("triangle",920,880,.5,.3),ur("sine",1400,1380,.35,.15)}var wl=7,Fb={kickoff:"เขี่ยลูก",throwin:"ลูกทุ่ม",corner:"เตะมุม",goalkick:"ตั้งเตะจากประตู",freekick:"ฟรีคิก",penalty:"จุดโทษ"},El=class{constructor(t){Object.assign(this,t),this.f=xe[this.cfg.format],this.mySide=this.cfg.humans.find(e=>e.id===this.me)?.side??0,this.camera=oe.get("camera",{mode:"tv",zoom:1,tall:1}),this.seen=0,this.ring=[],this.clips=[],this.pend=null,this.play=null,this.buffer=[],this.acc=0,this.lastSend=0,this.lastRecv=performance.now(),this.excite=.1,this.paused=!1,this.done=!1,this.phase="",this.panel="",this.build()}build(){this.root.innerHTML=`
      <canvas class="gl"></canvas>
      <div class="hud">
        <div class="score"></div>
        <div class="me"><b></b><i><s></s></i></div>
        <button class="pausebtn" aria-label="เมนูระหว่างแข่ง">❚❚</button>
        <div class="banner"></div><div class="hint"></div><div class="net"></div>
        <canvas class="mini" width="264" height="160"></canvas>
        <div class="power"><i></i></div>
        <button class="skip">ข้าม ▶▶</button><div class="replaytag">● รีเพลย์</div>
      </div>
      <div class="ctl"></div>
      <div class="panel"></div>
      <div class="rotate"><div>📱↻</div>หมุนมือถือเป็นแนวนอน</div>`;let t=r=>this.root.querySelector(r);this.el={canvas:t(".gl"),score:t(".score"),me:t(".me"),banner:t(".banner"),hint:t(".hint"),net:t(".net"),mini:t(".mini"),power:t(".power"),skip:t(".skip"),tag:t(".replaytag"),panel:t(".panel"),ctl:t(".ctl")},this.view=new xl(this.el.canvas,{...this.cfg,quality:oe.get("quality","mid")}),this.controls=new Ml(this.el.ctl),t(".pausebtn").onclick=()=>this.openMenu(),this.el.skip.onclick=()=>this.skip(),this.onResize=()=>this.view.resize(),window.addEventListener("resize",this.onResize),Pi(),bp();let e=this.cfg.teams,n=this.view.kits.field;this.el.score.innerHTML=`
      <span class="side" style="--c:${n[0].shirt}"><img src="${Fe(e[0].crest)}" alt=""><b>${Ft(e[0].code)}</b></span>
      <span class="num" data-s0>0</span><span class="num" data-s1>0</span>
      <span class="side r" style="--c:${n[1].shirt}"><b>${Ft(e[1].code)}</b><img src="${Fe(e[1].crest)}" alt=""></span>
      <span class="time">00:00</span><span class="pens"></span>`,this.role!=="guest"&&(this.sim=new Za(this.cfg)),this.room&&this.wireRoom(),this.last=performance.now();let i=r=>{this.done||(this.raf=requestAnimationFrame(i),this.tick(r))};this.raf=requestAnimationFrame(i),this.bg=setInterval(()=>{this.role==="host"&&(document.hidden||performance.now()-this.last>240)&&this.tick(performance.now(),!0)},250),this.banner(this.cfg.mode==="shootout"?"ดวลจุดโทษ":`${Ft(e[0].name)} <small>พบ</small> ${Ft(e[1].name)}`,2200)}wireRoom(){let t=this.room;this.role==="host"?(t.on("i",(e,n)=>{this.sim.setInput(n,e),this.lastSeen={...this.lastSeen,[n]:performance.now()}}),t.on("ready",(e,n)=>{this.sim.ph===e.ph&&this.sim.markReady(n)}),t.on("sub",(e,n)=>{let i=this.sim.humans.get(n);i&&this.sim.requestSub(i.side,e.slot,e.pid)}),t.on("bye",(e,n)=>{this.sim.removeHuman(n),this.toast("เพื่อนออกจากเกม คอมพิวเตอร์เล่นแทน")})):(t.on("s",e=>{this.buffer.length&&e.t<=this.buffer[this.buffer.length-1].s.t||(this.lastRecv=performance.now(),this.buffer.push({at:this.lastRecv,s:e}),this.buffer.length>40&&this.buffer.shift())}),t.on("end",()=>{this.phase!=="full"&&(this.destroy(),this.onExit("ended"))}))}tick(t,e=!1){let n=Math.max(0,Math.min(e?.3:.1,(t-this.last)/1e3));this.last=t;let[i,r]=this.controls.stick(),[a,o]=this.view.toWorld(i,r),l=!!this.panel||!!this.play,c={mx:l?0:a,mz:l?0:o,d:!l&&this.controls.has("dash"),p:!l&&this.controls.has("press"),mu:!l&&this.controls.mu,acts:l?[]:this.controls.recent()},h;if(this.sim){for(this.sim.setInput(this.me,c),this.paused&&this.role==="local"||(this.acc=Math.min(.3,this.acc+n));this.acc>=Vt;)this.sim.step(),this.acc-=Vt;h=this.sim.snapshot(),this.role==="host"&&this.broadcast(t,h)}else{this.sendInput(t,c),h=this.interpolated(t);let u=t-this.lastRecv;if(this.el.net.textContent=this.hostLeft||u>9e3?"เจ้าของห้องออกจากเกมหรือเน็ตหลุด กดปุ่ม ❚❚ เพื่อออก":u>1800?"กำลังรอสัญญาณจากเจ้าของห้อง…":this.room.direct(this.hostPeer)?"":"ต่อผ่านเซิร์ฟเวอร์",!h)return}this.handle(h,e),e||this.render(h,n)}broadcast(t,e){let n=this.cfg.humans.filter(a=>a.id!==this.me&&this.sim.humans.has(a.id));if(!n.length)return;let i=n.filter(a=>this.room.direct(a.id)),r=n.filter(a=>!this.room.direct(a.id));if(i.length&&t-this.lastSend>=33){this.lastSend=t;for(let a of i)this.room.sendDirect(a.id,"s",e)}r.length&&t-(this.lastRelay||0)>=90&&(this.lastRelay=t,this.room.send("s",e,r.length===1?r[0].id:void 0))}sendInput(t,e){let n=this.room.direct(this.hostPeer),i=`${e.mx.toFixed(1)}|${e.mz.toFixed(1)}|${e.d}|${e.p}|${e.mu}|${e.acts.length&&e.acts[e.acts.length-1].n}`,r=i!==this.lastKey;t-(this.lastIn||0)<(n?33:r?70:220)||(this.lastIn=t,this.lastKey=i,n?this.room.sendDirect(this.hostPeer,"i",e):this.room.send("i",e,this.hostPeer))}interpolated(t){let e=this.buffer;if(!e.length)return null;let n=this.room.direct(this.hostPeer)?80:160,i=e[e.length-1],r=i.s.t+(t-i.at-n)/1e3;for(let a=e.length-1;a>0;a--){let o=e[a-1].s,l=e[a].s;if(r>=o.t)return Ru(o,l,Math.max(0,Math.min(1,(r-o.t)/(l.t-o.t||1))))}return e[0].s}handle(t,e){for(let r of t.ev)if(!(r.id<=this.seen)){if(this.seen=r.id,r.k==="kick")Ep(r.v);else if(r.k==="whistle")wp(r.n);else if(r.k==="post")Tp(),this.chance(t,r,"ชนเสา/คาน"),ga(!1);else if(r.k==="shot"&&r.on)this.chance(t,r,"ยิงเข้ากรอบ");else if(r.k==="save")ga(!1),this.toast("เซฟ!");else if(r.k==="foul")this.toast("ฟาวล์");else if(r.k==="sub")this.toast(`เปลี่ยนตัว ▼ ${r.out}  ▲ ${r.in}`);else if(r.k==="pen_goal")ga(!0),this.banner("เข้า!",1400);else if(r.k==="goal"){ga(!0),this.excite=1;let a=this.cfg.teams[r.side];this.banner(`<em>ประตู!</em><span><img src="${Fe(a.crest)}" alt="">${Ft(r.name)} #${r.num}${r.own?" (เข้าประตูตัวเอง)":""} · นาที ${r.min}</span>`,2600),this.pend={kind:"goal",half:t.hf,side:r.side,text:`ประตู ${r.name} นาที ${r.min}`,from:r.t-4.5,to:r.t+1.4}}}let n=t.ph==="play"||t.ph==="goal"||t.ph==="set"||t.ph==="kickoff";n&&(!this.ring.length||t.t-this.ring[this.ring.length-1].t>=.032)&&(this.ring.push(t),this.ring.length>320&&this.ring.shift());let i=this.pend;if(i&&(t.t>=i.to||!n||t.ph==="replay")){let r=this.ring.filter(a=>a.t>=i.from&&a.t<=i.to);if(r.length>10){let a=this.clips[this.clips.length-1];i.kind==="goal"&&a?.kind==="chance"&&a.end>=i.from+2&&this.clips.pop(),this.clips.push({...i,frames:r,end:r[r.length-1].t}),this.clips.length>14&&this.clips.splice(this.clips.findIndex(o=>o.kind==="chance"),1)}this.pend=null}t.ph!==this.phase&&this.enter(t.ph,t)}chance(t,e,n){this.pend?.kind==="goal"||this.cfg.mode==="shootout"||(this.pend={kind:"chance",half:t.hf,side:e.side??0,text:`${n} · นาที ${this.minute(t)}`,from:e.t-3,to:e.t+1.5})}enter(t,e){let n=this.phase;if(this.phase=t,t!=="replay"&&t!=="halftime"&&t!=="full"&&(this.play=null),(t==="kickoff"||t==="set"||t==="play")&&this.panel==="stats"&&this.closePanel(),t==="set"&&e.set&&this.banner(Fb[e.set.type],1100),t==="kickoff"&&n==="halftime"&&this.banner("เริ่มครึ่งหลัง",1500),t==="replay"){let i=[...this.clips].reverse().find(r=>r.kind==="goal");i?this.startReel([i],()=>this.sendReady("replay")):this.sendReady("replay")}t==="halftime"&&(this.banner("หมดครึ่งแรก",1800),this.startReel(this.clips.filter(i=>i.half===1),()=>this.showStats(e,"half"),1500)),t==="full"&&(this.closePanel(),this.banner("หมดเวลา",1800),this.reported||(this.reported=!0,this.final=e,this.onResult?.(e)),this.startReel(this.clips.filter(i=>i.kind==="goal"||i.half===e.hf),()=>this.showStats(this.final,"full"),1800))}sendReady(t){this.sim?this.sim.markReady(this.me):this.room.send("ready",{ph:t},this.hostPeer)}startReel(t,e,n=0){let i=()=>{if(!this.done){if(!t.length){this.play=null,e();return}this.play={clips:t.slice(-6),i:0,pos:0,after:e}}};clearTimeout(this.reelTimer),n?this.reelTimer=setTimeout(i,n):i()}skip(){let t=this.play;t&&(t.i+1<t.clips.length?(t.i++,t.pos=0):(this.play=null,t.after()))}minute(t){return Math.min(this.f.clockMin*t.hf,Math.floor((t.hf-1+t.ck/this.cfg.halfLen)*this.f.clockMin)+1)}render(t,e){let n=t,i=null;if(this.play){let c=this.play,h=c.clips[c.i],u=h.frames,d=u.length-c.pos;if(c.pos+=e*30*(d<70&&d>20?.45:.85),c.pos>=u.length-1&&(this.skip(),this.play||(n=t)),this.play){let p=this.play.clips[this.play.i],m=Math.floor(this.play.pos);n=Ru(p.frames[m],p.frames[Math.min(p.frames.length-1,m+1)],this.play.pos-m),i={x:p.frames[p.frames.length-1].b[0],angle:(this.play.i+(p.kind==="goal"?0:1))%3}}}this.excite=Math.max(.1,this.excite-e*.22);let r=Math.max(0,(Math.abs(t.b[0])/(this.f.L/2)-.55)*1.4);Sp(Math.max(this.excite,r*.6));let a=t.c[this.me]??-1,o=t.ph==="so_aim"||t.ph==="so_fly",l=null;if(t.ph==="so_aim"&&t.so&&a===t.so.kicker){let[c,h]=this.controls.stick();l=[Math.max(-1,Math.min(1,c*1.15))*(this.f.goalW/2-.3),.2+Math.max(0,h)*this.f.goalH*.72]}this.view.draw(n,e,{me:this.me,mySide:this.mySide,replay:i,aim:l,shootout:o,excite:this.excite,cam:this.camera.mode,zoom:this.camera.zoom,tall:this.camera.tall,attack:(this.mySide===0?1:-1)*(t.hf===1?1:-1)}),this.updateHud(t,a,o)}updateHud(t,e,n){let i=this.el,r=this.cfg.mode==="shootout"&&t.so?t.so.r.map(_=>_.reduce((g,f)=>g+f,0)):t.sc;i.score.querySelector("[data-s0]").textContent=r[0],i.score.querySelector("[data-s1]").textContent=r[1],i.ctl.classList.toggle("so",!!t.so);let a=(t.hf-1+Math.min(t.ck,this.cfg.halfLen+3)/this.cfg.halfLen)*this.f.clockMin,o=Math.floor(a),l=Math.floor((a-o)*60);i.score.querySelector(".time").textContent=t.so?"จุดโทษ":`${String(o).padStart(2,"0")}:${String(l).padStart(2,"0")}`;let c=i.score.querySelector(".pens"),h=t.so?[0,1].map(_=>`<span><b>${Ft(this.cfg.teams[_].code)}</b>${Array.from({length:Math.max(5,t.so.r[_].length)},(g,f)=>`<i class="${t.so.r[_][f]===1?"g":t.so.r[_][f]===0?"m":""}"></i>`).join("")}</span>`).join(""):"";c.innerHTML!==h&&(c.innerHTML=h);let u=n?t.so&&e===t.so.kicker:t.o>=0?(t.o<this.f.n?0:1)===this.mySide:t.set&&t.ph==="set"?t.set.side===this.mySide:this.lastMode!=="defend";this.lastMode=u?"attack":"defend",this.controls.setMode(this.lastMode);let d=!!this.play||!!this.panel||t.ph==="full"||t.ph==="halftime";if(i.ctl.style.display=d?"none":"",i.mini.style.display=d||t.so?"none":"",i.skip.style.display=this.play?"block":"none",i.tag.style.display=this.play?"block":"none",i.tag.textContent=this.play?`● ${this.play.clips[this.play.i].text}`:"",e>=0&&!d&&!t.so){let _=e*wl,g=t.ids[e],f=this.cfg.teams[e<this.f.n?0:1].players[g];i.me.style.display="",i.me.querySelector("b").textContent=`${f.num} · ${f.name}`;let x=i.me.querySelector("s");x.style.width=t.p[_+5]*100+"%",x.style.background=t.p[_+5]>.55?"#4ade80":t.p[_+5]>.28?"#facc15":"#f87171",i.me.querySelector("i").style.setProperty("--cap",t.p[_+6]*100+"%")}else i.me.style.display="none";let p=!d&&this.controls.charge();i.power.style.display=p?"block":"none",p&&(i.power.firstChild.style.width=p.v*100+"%");let m="";t.ph==="kickoff"||t.ph==="set"?m=t.set&&e===t.set.taker?"กดปุ่ม ส่ง หรือ ยิง เพื่อเริ่มเล่น (ใช้จอยเลือกทิศ)":"":t.ph==="so_aim"&&t.so&&(m=e===t.so.kicker?"ดันจอยเล็งมุม แล้วกดค้างปุ่ม ยิง เพื่อกะแรง":e===t.so.keeper?"ดันจอยซ้าย/ขวา แล้วกดปุ่ม เพื่อเลือกทางพุ่ง":""),i.hint.textContent=m,this.drawMini(t)}drawMini(t){let e=this.el.mini,n=e.getContext("2d"),i=e.width,r=e.height,a=this.f.n;n.clearRect(0,0,i,r),n.fillStyle="rgba(10,40,10,.45)",n.fillRect(0,0,i,r),n.strokeStyle="rgba(255,255,255,.45)",n.lineWidth=2,n.strokeRect(1,1,i-2,r-2),n.beginPath(),n.moveTo(i/2,0),n.lineTo(i/2,r),n.stroke(),n.beginPath(),n.arc(i/2,r/2,r*.15,0,7),n.stroke();let o=u=>(u/this.f.L+.5)*(i-10)+5,l=u=>(u/this.f.W+.5)*(r-10)+5,c=this.view.kits.field,h=t.c[this.me];for(let u=0;u<a*2;u++)n.beginPath(),n.arc(o(t.p[u*wl]),l(t.p[u*wl+1]),u===h?7:5.5,0,7),n.fillStyle=c[u<a?0:1].shirt,n.fill(),n.lineWidth=u===h?3.5:1.5,n.strokeStyle=u===h?"#19e6ff":c[u<a?0:1].alt,n.stroke();n.beginPath(),n.arc(o(t.b[0]),l(t.b[2]),4,0,7),n.fillStyle="#ffef5a",n.fill()}banner(t,e){let n=this.el.banner;n.innerHTML=t,n.classList.add("show"),clearTimeout(this.bannerTimer),this.bannerTimer=setTimeout(()=>n.classList.remove("show"),e)}toast(t){let e=document.createElement("div");e.className="toast",e.textContent=t,this.root.querySelector(".hud").appendChild(e),setTimeout(()=>e.remove(),2e3)}closePanel(){this.panel="",this.paused=!1,this.el.panel.className="panel",this.el.panel.innerHTML=""}openPanel(t,e){this.panel=t,this.el.panel.className="panel open",this.el.panel.innerHTML=`<div class="card">${e}</div>`}statsHTML(t){let[e,n]=t.st,i=e.poss+n.poss||1,r=Math.round(e.poss/i*100),a=c=>c.passes?Math.round(c.passOk/c.passes*100):0,o=[["ครองบอล %",r,100-r],["ยิงทั้งหมด",e.shots,n.shots],["ยิงตรงกรอบ",e.on,n.on],["ยิงนอกกรอบ",e.off,n.off],["ส่งบอล",e.passes,n.passes],["ส่งสำเร็จ %",a(e),a(n)],["แย่งบอลได้",e.tackles,n.tackles],["ฟาวล์",e.fouls,n.fouls],["เตะมุม",e.corners,n.corners],["เซฟ",e.saves,n.saves]],l=this.view.kits.field;return`<div class="stats">${o.map(([c,h,u])=>{let d=h+u||1;return`<div><b>${h}</b><span>${c}</span><b>${u}</b><i><u style="width:${h/d*100}%;background:${l[0].shirt}"></u><u style="width:${u/d*100}%;background:${l[1].shirt}"></u></i></div>`}).join("")}</div>`}resultHead(t){let e=this.cfg.teams,n=t.so?`<small>จุดโทษ ${t.so.r[0].reduce((i,r)=>i+r,0)} - ${t.so.r[1].reduce((i,r)=>i+r,0)}</small>`:"";return`<div class="rhead"><div><img src="${Fe(e[0].crest)}" alt=""><span>${Ft(e[0].name)}</span></div><strong>${t.sc[0]} - ${t.sc[1]}${n}</strong><div><img src="${Fe(e[1].crest)}" alt=""><span>${Ft(e[1].name)}</span></div></div>`}showStats(t,e){if(e==="half"&&this.phase!=="halftime")return;let n=this.clips.filter(i=>e==="full"||i.half===1);this.openPanel("stats",`<h2>${e==="half"?"พักครึ่ง":"จบการแข่งขัน"}</h2>${this.resultHead(t)}${this.statsHTML(t)}
      ${e==="half"?'<p class="muted">เปลี่ยนตัวได้ก่อนเริ่มครึ่งหลัง</p>':'<p class="muted" data-msg></p>'}
      <div class="row">${n.length?'<button class="btn" data-a="hl">ดูไฮไลท์อีกครั้ง</button>':""}
      ${e==="half"?'<button class="btn" data-a="subs">เปลี่ยนตัว</button><button class="btn main" data-a="go">พร้อมเล่นครึ่งหลัง</button>':'<button class="btn main" data-a="exit">กลับเมนู</button>'}</div>`),this.bindPanel(t,e),this.resultMsg&&this.setResultMsg(this.resultMsg)}setResultMsg(t){this.resultMsg=t;let e=this.el.panel.querySelector("[data-msg]");e&&(e.textContent=t)}bindPanel(t,e){this.el.panel.querySelectorAll("[data-a]").forEach(n=>n.onclick=()=>{let i=n.dataset.a;if(i==="exit")return this.exit();if(i==="go"&&(this.sendReady("halftime"),n.textContent="รออีกฝ่าย…",n.disabled=!0),i==="subs"&&this.showSubs(()=>this.showStats(t,e)),i==="hl"){let r=this.clips.filter(a=>e==="full"||a.half===1);this.closePanel(),this.startReel(r,()=>this.showStats(t,e))}})}latest(){return this.sim?this.sim.snapshot():this.buffer[this.buffer.length-1]?.s}showSubs(t){let e=this.latest(),n=this.f.n,i=this.mySide,r=this.cfg.teams[i],a=this.f.subs,o=e.subs[i],l=null,c=()=>{let h=this.latest(),u=h.ids.slice(i*n,i*n+n);this.queued=(this.queued||[]).filter(_=>!u.includes(_.pid));let d=new Set(this.queued.map(_=>_.pid)),p=r.lineup.filter(_=>!u.includes(_)&&!d.has(_)&&(n===5||!h.used[i].includes(_))),m=_=>{let g=this.queued.find(f=>f.slot===_);return g?` <small>⇄ ${Ft(r.players[g.pid].name)} รอเข้า</small>`:""};this.openPanel("subs",`<h2>เปลี่ยนตัว</h2><p class="muted">${a>20?"ฟุตซอลเปลี่ยนได้ไม่จำกัด":`เปลี่ยนแล้ว ${o}/${a} คน`} · แตะคนที่จะออก แล้วแตะคนที่จะเข้า${n===5?"":" (มีผลตอนบอลตาย)"}</p>
        <div class="subs"><div><h3>ในสนาม</h3>${u.map((_,g)=>{let f=r.players[_],x=(i*n+g)*wl;return`<button class="pl ${l===g?"sel":""}" data-out="${g}"><b>${f.num}</b><span>${Ft(f.name)}${m(g)}</span><i><u style="width:${h.p[x+5]*100}%"></u></i></button>`}).join("")}</div>
        <div><h3>ตัวสำรอง</h3>${p.map(_=>{let g=r.players[_];return`<button class="pl" data-in="${_}"><b>${g.num}</b><span>${Ft(g.name)}</span><small>${g.pos}</small></button>`}).join("")||'<p class="muted">ไม่มีตัวสำรองเหลือ</p>'}</div></div>
        <div class="row"><button class="btn main" data-back>เสร็จแล้ว</button></div>`),this.el.panel.querySelectorAll("[data-out]").forEach(_=>_.onclick=()=>{l=+_.dataset.out,c()}),this.el.panel.querySelectorAll("[data-in]").forEach(_=>_.onclick=()=>{if(l==null)return this.toast("แตะคนที่จะเปลี่ยนออกก่อน");let g=+_.dataset.in;if(this.queued.some(f=>f.slot===l))return this.toast("ตำแหน่งนี้มีคนรอเข้าอยู่แล้ว");if(this.sim){if(!this.sim.requestSub(i,l,g))return this.toast("เปลี่ยนคนนี้ไม่ได้")}else this.room.send("sub",{slot:l,pid:g},this.hostPeer);this.queued.push({slot:l,pid:g}),this.toast("ส่งคำสั่งเปลี่ยนตัวแล้ว"),l=null,setTimeout(()=>this.panel==="subs"&&c(),400)}),this.el.panel.querySelector("[data-back]").onclick=()=>{this.closePanel(),t?.()}};c()}openMenu(){if(this.panel)return;this.role==="local"&&(this.paused=!0);let t=()=>{let e=this.camera,n=oe.get("quality","mid");this.openPanel("menu",`<h2>${this.role==="local"?"หยุดพัก":"เมนู (เกมออนไลน์ยังเดินต่อ)"}</h2>
        <h3>มุมกล้องถ่ายทอดสด</h3><div class="chips">${ja.map(([r,a])=>`<button class="chip ${e.mode===r?"on":""}" data-cam="${r}">${a}</button>`).join("")}</div>
        <label class="slider">ระยะกล้อง <input type="range" min="0.65" max="1.5" step="0.05" value="${e.zoom}" data-zoom></label>
        <label class="slider">ความสูงกล้อง <input type="range" min="0.6" max="1.6" step="0.05" value="${e.tall}" data-tall></label>
        <div class="row"><button class="btn" data-m="sound">เสียง: ${dr()?"เปิด":"ปิด"}</button>${this.sim&&this.cfg.mode==="shootout"?"":'<button class="btn" data-m="subs">เปลี่ยนตัว</button>'}<button class="btn" data-m="stats">สถิติ</button></div>
        <p class="muted">กราฟิก (มีผลแมตช์ถัดไป)</p><div class="chips">${[["low","ประหยัด"],["mid","ปกติ"],["high","สวยสุด"]].map(([r,a])=>`<button class="chip ${n===r?"on":""}" data-q="${r}">${a}</button>`).join("")}</div>
        <p class="muted">ท่าประกบ: ตอนไม่มีบอล กดปุ่ม <b>บีบ</b> ค้างไว้ แล้วแตะจอย 2 ครั้ง</p>
        <div class="row"><button class="btn danger" data-m="quit">ออกจากแมตช์</button><button class="btn main" data-m="resume">เล่นต่อ</button></div>`);let i=this.el.panel;i.querySelectorAll("[data-cam]").forEach(r=>r.onclick=()=>{e.mode=r.dataset.cam,oe.set("camera",e),t()}),i.querySelectorAll("[data-q]").forEach(r=>r.onclick=()=>{oe.set("quality",r.dataset.q),t()}),i.querySelector("[data-zoom]").oninput=r=>{e.zoom=+r.target.value,oe.set("camera",e)},i.querySelector("[data-tall]").oninput=r=>{e.tall=+r.target.value,oe.set("camera",e)},i.querySelectorAll("[data-m]").forEach(r=>r.onclick=()=>{let a=r.dataset.m;if(a==="resume")this.closePanel();else if(a==="sound")Sl(!dr()),t();else if(a==="subs")this.showSubs(()=>{this.paused=!1});else if(a==="stats"){let o=this.latest();this.openPanel("menu",`<h2>สถิติ</h2>${this.resultHead(o)}${this.statsHTML(o)}<div class="row"><button class="btn main" data-back>กลับ</button></div>`),this.el.panel.querySelector("[data-back]").onclick=t}else a==="quit"&&this.exit()})};t()}destroy(){this.done||(this.done=!0,cancelAnimationFrame(this.raf),clearInterval(this.bg),clearTimeout(this.reelTimer),clearTimeout(this.bannerTimer),window.removeEventListener("resize",this.onResize),this.controls.destroy(),this.view.dispose(),Mp(),this.root.innerHTML="")}exit(){this.room&&this.room.send(this.role==="host"?"end":"bye",{}),this.destroy(),this.onExit()}};var Rp=s=>{let t;return s?t=s:typeof fetch>"u"?t=(...e)=>Promise.resolve().then(()=>(Li(),as)).then(({default:n})=>n(...e)):t=fetch,(...e)=>t(...e)};var _a=class extends Error{constructor(t,e="FunctionsError",n){super(t),this.name=e,this.context=n}},Tl=class extends _a{constructor(t){super("Failed to send a request to the Edge Function","FunctionsFetchError",t)}},Al=class extends _a{constructor(t){super("Relay Error invoking the Edge Function","FunctionsRelayError",t)}},Rl=class extends _a{constructor(t){super("Edge Function returned a non-2xx status code","FunctionsHttpError",t)}},Cl;(function(s){s.Any="any",s.ApNortheast1="ap-northeast-1",s.ApNortheast2="ap-northeast-2",s.ApSouth1="ap-south-1",s.ApSoutheast1="ap-southeast-1",s.ApSoutheast2="ap-southeast-2",s.CaCentral1="ca-central-1",s.EuCentral1="eu-central-1",s.EuWest1="eu-west-1",s.EuWest2="eu-west-2",s.EuWest3="eu-west-3",s.SaEast1="sa-east-1",s.UsEast1="us-east-1",s.UsWest1="us-west-1",s.UsWest2="us-west-2"})(Cl||(Cl={}));var Gb=function(s,t,e,n){function i(r){return r instanceof e?r:new e(function(a){a(r)})}return new(e||(e=Promise))(function(r,a){function o(h){try{c(n.next(h))}catch(u){a(u)}}function l(h){try{c(n.throw(h))}catch(u){a(u)}}function c(h){h.done?r(h.value):i(h.value).then(o,l)}c((n=n.apply(s,t||[])).next())})},va=class{constructor(t,{headers:e={},customFetch:n,region:i=Cl.Any}={}){this.url=t,this.headers=e,this.region=i,this.fetch=Rp(n)}setAuth(t){this.headers.Authorization=`Bearer ${t}`}invoke(t,e={}){var n;return Gb(this,void 0,void 0,function*(){try{let{headers:i,method:r,body:a}=e,o={},{region:l}=e;l||(l=this.region),l&&l!=="any"&&(o["x-region"]=l);let c;a&&(i&&!Object.prototype.hasOwnProperty.call(i,"Content-Type")||!i)&&(typeof Blob<"u"&&a instanceof Blob||a instanceof ArrayBuffer?(o["Content-Type"]="application/octet-stream",c=a):typeof a=="string"?(o["Content-Type"]="text/plain",c=a):typeof FormData<"u"&&a instanceof FormData?c=a:(o["Content-Type"]="application/json",c=JSON.stringify(a)));let h=yield this.fetch(`${this.url}/${t}`,{method:r||"POST",headers:Object.assign(Object.assign(Object.assign({},o),this.headers),i),body:c}).catch(m=>{throw new Tl(m)}),u=h.headers.get("x-relay-error");if(u&&u==="true")throw new Al(h);if(!h.ok)throw new Rl(h);let d=((n=h.headers.get("Content-Type"))!==null&&n!==void 0?n:"text/plain").split(";")[0].trim(),p;return d==="application/json"?p=yield h.json():d==="application/octet-stream"?p=yield h.blob():d==="text/event-stream"?p=h:d==="multipart/form-data"?p=yield h.formData():p=yield h.text(),{data:p,error:null}}catch(i){return{data:null,error:i}}})}};var Hp=xd(Bp(),1),{PostgrestClient:Vp,PostgrestQueryBuilder:qS,PostgrestFilterBuilder:YS,PostgrestTransformBuilder:jS,PostgrestBuilder:JS}=Hp.default;var Gp="2.10.2";var Wp={"X-Client-Info":`realtime-js/${Gp}`},$p="1.0.0",Ul=1e4,Xp=1e3,os;(function(s){s[s.connecting=0]="connecting",s[s.open=1]="open",s[s.closing=2]="closing",s[s.closed=3]="closed"})(os||(os={}));var sn;(function(s){s.closed="closed",s.errored="errored",s.joined="joined",s.joining="joining",s.leaving="leaving"})(sn||(sn={}));var mn;(function(s){s.close="phx_close",s.error="phx_error",s.join="phx_join",s.reply="phx_reply",s.leave="phx_leave",s.access_token="access_token"})(mn||(mn={}));var Dl;(function(s){s.websocket="websocket"})(Dl||(Dl={}));var Di;(function(s){s.Connecting="connecting",s.Open="open",s.Closing="closing",s.Closed="closed"})(Di||(Di={}));var Ta=class{constructor(){this.HEADER_LENGTH=1}decode(t,e){return t.constructor===ArrayBuffer?e(this._binaryDecode(t)):e(typeof t=="string"?JSON.parse(t):{})}_binaryDecode(t){let e=new DataView(t),n=new TextDecoder;return this._decodeBroadcast(t,e,n)}_decodeBroadcast(t,e,n){let i=e.getUint8(1),r=e.getUint8(2),a=this.HEADER_LENGTH+2,o=n.decode(t.slice(a,a+i));a=a+i;let l=n.decode(t.slice(a,a+r));a=a+r;let c=JSON.parse(n.decode(t.slice(a,t.byteLength)));return{ref:null,topic:o,event:l,payload:c}}};var ls=class{constructor(t,e){this.callback=t,this.timerCalc=e,this.timer=void 0,this.tries=0,this.callback=t,this.timerCalc=e}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}};var ue;(function(s){s.abstime="abstime",s.bool="bool",s.date="date",s.daterange="daterange",s.float4="float4",s.float8="float8",s.int2="int2",s.int4="int4",s.int4range="int4range",s.int8="int8",s.int8range="int8range",s.json="json",s.jsonb="jsonb",s.money="money",s.numeric="numeric",s.oid="oid",s.reltime="reltime",s.text="text",s.time="time",s.timestamp="timestamp",s.timestamptz="timestamptz",s.timetz="timetz",s.tsrange="tsrange",s.tstzrange="tstzrange"})(ue||(ue={}));var Wu=(s,t,e={})=>{var n;let i=(n=e.skipTypes)!==null&&n!==void 0?n:[];return Object.keys(t).reduce((r,a)=>(r[a]=eM(a,s,t,i),r),{})},eM=(s,t,e,n)=>{let i=t.find(o=>o.name===s),r=i?.type,a=e[s];return r&&!n.includes(r)?qp(r,a):Gu(a)},qp=(s,t)=>{if(s.charAt(0)==="_"){let e=s.slice(1,s.length);return rM(t,e)}switch(s){case ue.bool:return nM(t);case ue.float4:case ue.float8:case ue.int2:case ue.int4:case ue.int8:case ue.numeric:case ue.oid:return iM(t);case ue.json:case ue.jsonb:return sM(t);case ue.timestamp:return aM(t);case ue.abstime:case ue.date:case ue.daterange:case ue.int4range:case ue.int8range:case ue.money:case ue.reltime:case ue.text:case ue.time:case ue.timestamptz:case ue.timetz:case ue.tsrange:case ue.tstzrange:return Gu(t);default:return Gu(t)}},Gu=s=>s,nM=s=>{switch(s){case"t":return!0;case"f":return!1;default:return s}},iM=s=>{if(typeof s=="string"){let t=parseFloat(s);if(!Number.isNaN(t))return t}return s},sM=s=>{if(typeof s=="string")try{return JSON.parse(s)}catch(t){return console.log(`JSON parse error: ${t}`),s}return s},rM=(s,t)=>{if(typeof s!="string")return s;let e=s.length-1,n=s[e];if(s[0]==="{"&&n==="}"){let r,a=s.slice(1,e);try{r=JSON.parse("["+a+"]")}catch{r=a?a.split(","):[]}return r.map(o=>qp(t,o))}return s},aM=s=>typeof s=="string"?s.replace(" ","T"):s,kl=s=>{let t=s;return t=t.replace(/^ws/i,"http"),t=t.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i,""),t.replace(/\/+$/,"")};var cs=class{constructor(t,e,n={},i=Ul){this.channel=t,this.event=e,this.payload=n,this.timeout=i,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}resend(t){this.timeout=t,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}send(){this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(t){this.payload=Object.assign(Object.assign({},this.payload),t)}receive(t,e){var n;return this._hasReceived(t)&&e((n=this.receivedResp)===null||n===void 0?void 0:n.response),this.recHooks.push({status:t,callback:e}),this}startTimeout(){if(this.timeoutTimer)return;this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref);let t=e=>{this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=e,this._matchReceive(e)};this.channel._on(this.refEvent,{},t),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}trigger(t,e){this.refEvent&&this.channel._trigger(this.refEvent,{status:t,response:e})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEvent(){this.refEvent&&this.channel._off(this.refEvent,{})}_cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}_matchReceive({status:t,response:e}){this.recHooks.filter(n=>n.status===t).forEach(n=>n.callback(e))}_hasReceived(t){return this.receivedResp&&this.receivedResp.status===t}};var $u;(function(s){s.SYNC="sync",s.JOIN="join",s.LEAVE="leave"})($u||($u={}));var pr=class s{constructor(t,e){this.channel=t,this.state={},this.pendingDiffs=[],this.joinRef=null,this.caller={onJoin:()=>{},onLeave:()=>{},onSync:()=>{}};let n=e?.events||{state:"presence_state",diff:"presence_diff"};this.channel._on(n.state,{},i=>{let{onJoin:r,onLeave:a,onSync:o}=this.caller;this.joinRef=this.channel._joinRef(),this.state=s.syncState(this.state,i,r,a),this.pendingDiffs.forEach(l=>{this.state=s.syncDiff(this.state,l,r,a)}),this.pendingDiffs=[],o()}),this.channel._on(n.diff,{},i=>{let{onJoin:r,onLeave:a,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(i):(this.state=s.syncDiff(this.state,i,r,a),o())}),this.onJoin((i,r,a)=>{this.channel._trigger("presence",{event:"join",key:i,currentPresences:r,newPresences:a})}),this.onLeave((i,r,a)=>{this.channel._trigger("presence",{event:"leave",key:i,currentPresences:r,leftPresences:a})}),this.onSync(()=>{this.channel._trigger("presence",{event:"sync"})})}static syncState(t,e,n,i){let r=this.cloneDeep(t),a=this.transformState(e),o={},l={};return this.map(r,(c,h)=>{a[c]||(l[c]=h)}),this.map(a,(c,h)=>{let u=r[c];if(u){let d=h.map(g=>g.presence_ref),p=u.map(g=>g.presence_ref),m=h.filter(g=>p.indexOf(g.presence_ref)<0),_=u.filter(g=>d.indexOf(g.presence_ref)<0);m.length>0&&(o[c]=m),_.length>0&&(l[c]=_)}else o[c]=h}),this.syncDiff(r,{joins:o,leaves:l},n,i)}static syncDiff(t,e,n,i){let{joins:r,leaves:a}={joins:this.transformState(e.joins),leaves:this.transformState(e.leaves)};return n||(n=()=>{}),i||(i=()=>{}),this.map(r,(o,l)=>{var c;let h=(c=t[o])!==null&&c!==void 0?c:[];if(t[o]=this.cloneDeep(l),h.length>0){let u=t[o].map(p=>p.presence_ref),d=h.filter(p=>u.indexOf(p.presence_ref)<0);t[o].unshift(...d)}n(o,h,l)}),this.map(a,(o,l)=>{let c=t[o];if(!c)return;let h=l.map(u=>u.presence_ref);c=c.filter(u=>h.indexOf(u.presence_ref)<0),t[o]=c,i(o,c,l),c.length===0&&delete t[o]}),t}static map(t,e){return Object.getOwnPropertyNames(t).map(n=>e(n,t[n]))}static transformState(t){return t=this.cloneDeep(t),Object.getOwnPropertyNames(t).reduce((e,n)=>{let i=t[n];return"metas"in i?e[n]=i.metas.map(r=>(r.presence_ref=r.phx_ref,delete r.phx_ref,delete r.phx_ref_prev,r)):e[n]=i,e},{})}static cloneDeep(t){return JSON.parse(JSON.stringify(t))}onJoin(t){this.caller.onJoin=t}onLeave(t){this.caller.onLeave=t}onSync(t){this.caller.onSync=t}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel._joinRef()}};var Xu;(function(s){s.ALL="*",s.INSERT="INSERT",s.UPDATE="UPDATE",s.DELETE="DELETE"})(Xu||(Xu={}));var qu;(function(s){s.BROADCAST="broadcast",s.PRESENCE="presence",s.POSTGRES_CHANGES="postgres_changes"})(qu||(qu={}));var Yu;(function(s){s.SUBSCRIBED="SUBSCRIBED",s.TIMED_OUT="TIMED_OUT",s.CLOSED="CLOSED",s.CHANNEL_ERROR="CHANNEL_ERROR"})(Yu||(Yu={}));var mr=class s{constructor(t,e={config:{}},n){this.topic=t,this.params=e,this.socket=n,this.bindings={},this.state=sn.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=t.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:""},private:!1},e.config),this.timeout=this.socket.timeout,this.joinPush=new cs(this,mn.join,this.params,this.timeout),this.rejoinTimer=new ls(()=>this._rejoinUntilConnected(),this.socket.reconnectAfterMs),this.joinPush.receive("ok",()=>{this.state=sn.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(i=>i.send()),this.pushBuffer=[]}),this._onClose(()=>{this.rejoinTimer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRef()}`),this.state=sn.closed,this.socket._remove(this)}),this._onError(i=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,i),this.state=sn.errored,this.rejoinTimer.scheduleTimeout())}),this.joinPush.receive("timeout",()=>{this._isJoining()&&(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),this.state=sn.errored,this.rejoinTimer.scheduleTimeout())}),this._on(mn.reply,{},(i,r)=>{this._trigger(this._replyEventName(r),i)}),this.presence=new pr(this),this.broadcastEndpointURL=kl(this.socket.endPoint)+"/api/broadcast"}subscribe(t,e=this.timeout){var n,i;if(this.socket.isConnected()||this.socket.connect(),this.joinedOnce)throw"tried to subscribe multiple times. 'subscribe' can only be called a single time per channel instance";{let{config:{broadcast:r,presence:a,private:o}}=this.params;this._onError(h=>t&&t("CHANNEL_ERROR",h)),this._onClose(()=>t&&t("CLOSED"));let l={},c={broadcast:r,presence:a,postgres_changes:(i=(n=this.bindings.postgres_changes)===null||n===void 0?void 0:n.map(h=>h.filter))!==null&&i!==void 0?i:[],private:o};this.socket.accessToken&&(l.access_token=this.socket.accessToken),this.updateJoinPayload(Object.assign({config:c},l)),this.joinedOnce=!0,this._rejoin(e),this.joinPush.receive("ok",({postgres_changes:h})=>{var u;if(this.socket.accessToken&&this.socket.setAuth(this.socket.accessToken),h===void 0){t&&t("SUBSCRIBED");return}else{let d=this.bindings.postgres_changes,p=(u=d?.length)!==null&&u!==void 0?u:0,m=[];for(let _=0;_<p;_++){let g=d[_],{filter:{event:f,schema:x,table:y,filter:v}}=g,E=h&&h[_];if(E&&E.event===f&&E.schema===x&&E.table===y&&E.filter===v)m.push(Object.assign(Object.assign({},g),{id:E.id}));else{this.unsubscribe(),t&&t("CHANNEL_ERROR",new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=m,t&&t("SUBSCRIBED");return}}).receive("error",h=>{t&&t("CHANNEL_ERROR",new Error(JSON.stringify(Object.values(h).join(", ")||"error")))}).receive("timeout",()=>{t&&t("TIMED_OUT")})}return this}presenceState(){return this.presence.state}async track(t,e={}){return await this.send({type:"presence",event:"track",payload:t},e.timeout||this.timeout)}async untrack(t={}){return await this.send({type:"presence",event:"untrack"},t)}on(t,e,n){return this._on(t,e,n)}async send(t,e={}){var n,i;if(!this._canPush()&&t.type==="broadcast"){let{event:r,payload:a}=t,o={method:"POST",headers:{Authorization:this.socket.accessToken?`Bearer ${this.socket.accessToken}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:this.subTopic,event:r,payload:a}]})};try{let l=await this._fetchWithTimeout(this.broadcastEndpointURL,o,(n=e.timeout)!==null&&n!==void 0?n:this.timeout);return await((i=l.body)===null||i===void 0?void 0:i.cancel()),l.ok?"ok":"error"}catch(l){return l.name==="AbortError"?"timed out":"error"}}else return new Promise(r=>{var a,o,l;let c=this._push(t.type,t,e.timeout||this.timeout);t.type==="broadcast"&&!(!((l=(o=(a=this.params)===null||a===void 0?void 0:a.config)===null||o===void 0?void 0:o.broadcast)===null||l===void 0)&&l.ack)&&r("ok"),c.receive("ok",()=>r("ok")),c.receive("error",()=>r("error")),c.receive("timeout",()=>r("timed out"))})}updateJoinPayload(t){this.joinPush.updatePayload(t)}unsubscribe(t=this.timeout){this.state=sn.leaving;let e=()=>{this.socket.log("channel",`leave ${this.topic}`),this._trigger(mn.close,"leave",this._joinRef())};return this.rejoinTimer.reset(),this.joinPush.destroy(),new Promise(n=>{let i=new cs(this,mn.leave,{},t);i.receive("ok",()=>{e(),n("ok")}).receive("timeout",()=>{e(),n("timed out")}).receive("error",()=>{n("error")}),i.send(),this._canPush()||i.trigger("ok",{})})}async _fetchWithTimeout(t,e,n){let i=new AbortController,r=setTimeout(()=>i.abort(),n),a=await this.socket.fetch(t,Object.assign(Object.assign({},e),{signal:i.signal}));return clearTimeout(r),a}_push(t,e,n=this.timeout){if(!this.joinedOnce)throw`tried to push '${t}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;let i=new cs(this,t,e,n);return this._canPush()?i.send():(i.startTimeout(),this.pushBuffer.push(i)),i}_onMessage(t,e,n){return e}_isMember(t){return this.topic===t}_joinRef(){return this.joinPush.ref}_trigger(t,e,n){var i,r;let a=t.toLocaleLowerCase(),{close:o,error:l,leave:c,join:h}=mn;if(n&&[o,l,c,h].indexOf(a)>=0&&n!==this._joinRef())return;let d=this._onMessage(a,e,n);if(e&&!d)throw"channel onMessage callbacks must return the payload, modified or unmodified";["insert","update","delete"].includes(a)?(i=this.bindings.postgres_changes)===null||i===void 0||i.filter(p=>{var m,_,g;return((m=p.filter)===null||m===void 0?void 0:m.event)==="*"||((g=(_=p.filter)===null||_===void 0?void 0:_.event)===null||g===void 0?void 0:g.toLocaleLowerCase())===a}).map(p=>p.callback(d,n)):(r=this.bindings[a])===null||r===void 0||r.filter(p=>{var m,_,g,f,x,y;if(["broadcast","presence","postgres_changes"].includes(a))if("id"in p){let v=p.id,E=(m=p.filter)===null||m===void 0?void 0:m.event;return v&&((_=e.ids)===null||_===void 0?void 0:_.includes(v))&&(E==="*"||E?.toLocaleLowerCase()===((g=e.data)===null||g===void 0?void 0:g.type.toLocaleLowerCase()))}else{let v=(x=(f=p?.filter)===null||f===void 0?void 0:f.event)===null||x===void 0?void 0:x.toLocaleLowerCase();return v==="*"||v===((y=e?.event)===null||y===void 0?void 0:y.toLocaleLowerCase())}else return p.type.toLocaleLowerCase()===a}).map(p=>{if(typeof d=="object"&&"ids"in d){let m=d.data,{schema:_,table:g,commit_timestamp:f,type:x,errors:y}=m;d=Object.assign(Object.assign({},{schema:_,table:g,commit_timestamp:f,eventType:x,new:{},old:{},errors:y}),this._getPayloadRecords(m))}p.callback(d,n)})}_isClosed(){return this.state===sn.closed}_isJoined(){return this.state===sn.joined}_isJoining(){return this.state===sn.joining}_isLeaving(){return this.state===sn.leaving}_replyEventName(t){return`chan_reply_${t}`}_on(t,e,n){let i=t.toLocaleLowerCase(),r={type:i,filter:e,callback:n};return this.bindings[i]?this.bindings[i].push(r):this.bindings[i]=[r],this}_off(t,e){let n=t.toLocaleLowerCase();return this.bindings[n]=this.bindings[n].filter(i=>{var r;return!(((r=i.type)===null||r===void 0?void 0:r.toLocaleLowerCase())===n&&s.isEqual(i.filter,e))}),this}static isEqual(t,e){if(Object.keys(t).length!==Object.keys(e).length)return!1;for(let n in t)if(t[n]!==e[n])return!1;return!0}_rejoinUntilConnected(){this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}_onClose(t){this._on(mn.close,{},t)}_onError(t){this._on(mn.error,{},e=>t(e))}_canPush(){return this.socket.isConnected()&&this._isJoined()}_rejoin(t=this.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=sn.joining,this.joinPush.resend(t))}_getPayloadRecords(t){let e={new:{},old:{}};return(t.type==="INSERT"||t.type==="UPDATE")&&(e.new=Wu(t.columns,t.record)),(t.type==="UPDATE"||t.type==="DELETE")&&(e.old=Wu(t.columns,t.old_record)),e}};var lM=()=>{},cM=typeof WebSocket<"u",gr=class{constructor(t,e){var n;this.accessToken=null,this.apiKey=null,this.channels=[],this.endPoint="",this.httpEndpoint="",this.headers=Wp,this.params={},this.timeout=Ul,this.heartbeatIntervalMs=3e4,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.ref=0,this.logger=lM,this.conn=null,this.sendBuffer=[],this.serializer=new Ta,this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this._resolveFetch=r=>{let a;return r?a=r:typeof fetch>"u"?a=(...o)=>Promise.resolve().then(()=>(Li(),as)).then(({default:l})=>l(...o)):a=fetch,(...o)=>a(...o)},this.endPoint=`${t}/${Dl.websocket}`,this.httpEndpoint=kl(t),e?.transport?this.transport=e.transport:this.transport=null,e?.params&&(this.params=e.params),e?.headers&&(this.headers=Object.assign(Object.assign({},this.headers),e.headers)),e?.timeout&&(this.timeout=e.timeout),e?.logger&&(this.logger=e.logger),e?.heartbeatIntervalMs&&(this.heartbeatIntervalMs=e.heartbeatIntervalMs);let i=(n=e?.params)===null||n===void 0?void 0:n.apikey;i&&(this.accessToken=i,this.apiKey=i),this.reconnectAfterMs=e?.reconnectAfterMs?e.reconnectAfterMs:r=>[1e3,2e3,5e3,1e4][r-1]||1e4,this.encode=e?.encode?e.encode:(r,a)=>a(JSON.stringify(r)),this.decode=e?.decode?e.decode:this.serializer.decode.bind(this.serializer),this.reconnectTimer=new ls(async()=>{this.disconnect(),this.connect()},this.reconnectAfterMs),this.fetch=this._resolveFetch(e?.fetch)}connect(){if(!this.conn){if(this.transport){this.conn=new this.transport(this._endPointURL(),void 0,{headers:this.headers});return}if(cM){this.conn=new WebSocket(this._endPointURL()),this.setupConnection();return}this.conn=new ju(this._endPointURL(),void 0,{close:()=>{this.conn=null}}),Promise.resolve().then(()=>xd(jp())).then(({default:t})=>{this.conn=new t(this._endPointURL(),void 0,{headers:this.headers}),this.setupConnection()})}}disconnect(t,e){this.conn&&(this.conn.onclose=function(){},t?this.conn.close(t,e??""):this.conn.close(),this.conn=null,this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.reset())}getChannels(){return this.channels}async removeChannel(t){let e=await t.unsubscribe();return this.channels.length===0&&this.disconnect(),e}async removeAllChannels(){let t=await Promise.all(this.channels.map(e=>e.unsubscribe()));return this.disconnect(),t}log(t,e,n){this.logger(t,e,n)}connectionState(){switch(this.conn&&this.conn.readyState){case os.connecting:return Di.Connecting;case os.open:return Di.Open;case os.closing:return Di.Closing;default:return Di.Closed}}isConnected(){return this.connectionState()===Di.Open}channel(t,e={config:{}}){let n=new mr(`realtime:${t}`,e,this);return this.channels.push(n),n}push(t){let{topic:e,event:n,payload:i,ref:r}=t,a=()=>{this.encode(t,o=>{var l;(l=this.conn)===null||l===void 0||l.send(o)})};this.log("push",`${e} ${n} (${r})`,i),this.isConnected()?a():this.sendBuffer.push(a)}setAuth(t){this.accessToken=t,this.channels.forEach(e=>{t&&e.updateJoinPayload({access_token:t}),e.joinedOnce&&e._isJoined()&&e._push(mn.access_token,{access_token:t})})}_makeRef(){let t=this.ref+1;return t===this.ref?this.ref=0:this.ref=t,this.ref.toString()}_leaveOpenTopic(t){let e=this.channels.find(n=>n.topic===t&&(n._isJoined()||n._isJoining()));e&&(this.log("transport",`leaving duplicate topic "${t}"`),e.unsubscribe())}_remove(t){this.channels=this.channels.filter(e=>e._joinRef()!==t._joinRef())}setupConnection(){this.conn&&(this.conn.binaryType="arraybuffer",this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=t=>this._onConnError(t),this.conn.onmessage=t=>this._onConnMessage(t),this.conn.onclose=t=>this._onConnClose(t))}_endPointURL(){return this._appendParams(this.endPoint,Object.assign({},this.params,{vsn:$p}))}_onConnMessage(t){this.decode(t.data,e=>{let{topic:n,event:i,payload:r,ref:a}=e;(a&&a===this.pendingHeartbeatRef||i===r?.type)&&(this.pendingHeartbeatRef=null),this.log("receive",`${r.status||""} ${n} ${i} ${a&&"("+a+")"||""}`,r),this.channels.filter(o=>o._isMember(n)).forEach(o=>o._trigger(i,r,a)),this.stateChangeCallbacks.message.forEach(o=>o(e))})}_onConnOpen(){this.log("transport",`connected to ${this._endPointURL()}`),this._flushSendBuffer(),this.reconnectTimer.reset(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval(()=>this._sendHeartbeat(),this.heartbeatIntervalMs),this.stateChangeCallbacks.open.forEach(t=>t())}_onConnClose(t){this.log("transport","close",t),this._triggerChanError(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.scheduleTimeout(),this.stateChangeCallbacks.close.forEach(e=>e(t))}_onConnError(t){this.log("transport",t.message),this._triggerChanError(),this.stateChangeCallbacks.error.forEach(e=>e(t))}_triggerChanError(){this.channels.forEach(t=>t._trigger(mn.error))}_appendParams(t,e){if(Object.keys(e).length===0)return t;let n=t.match(/\?/)?"&":"?",i=new URLSearchParams(e);return`${t}${n}${i}`}_flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(t=>t()),this.sendBuffer=[])}_sendHeartbeat(){var t;if(this.isConnected()){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection"),(t=this.conn)===null||t===void 0||t.close(Xp,"hearbeat timeout");return}this.pendingHeartbeatRef=this._makeRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef}),this.setAuth(this.accessToken)}}},ju=class{constructor(t,e,n){this.binaryType="arraybuffer",this.onclose=()=>{},this.onerror=()=>{},this.onmessage=()=>{},this.onopen=()=>{},this.readyState=os.connecting,this.send=()=>{},this.url=null,this.url=t,this.close=n.close}};var _r=class extends Error{constructor(t){super(t),this.__isStorageError=!0,this.name="StorageError"}};function Re(s){return typeof s=="object"&&s!==null&&"__isStorageError"in s}var Ol=class extends _r{constructor(t,e){super(t),this.name="StorageApiError",this.status=e}toJSON(){return{name:this.name,message:this.message,status:this.status}}},hs=class extends _r{constructor(t,e){super(t),this.name="StorageUnknownError",this.originalError=e}};var hM=function(s,t,e,n){function i(r){return r instanceof e?r:new e(function(a){a(r)})}return new(e||(e=Promise))(function(r,a){function o(h){try{c(n.next(h))}catch(u){a(u)}}function l(h){try{c(n.throw(h))}catch(u){a(u)}}function c(h){h.done?r(h.value):i(h.value).then(o,l)}c((n=n.apply(s,t||[])).next())})},Fl=s=>{let t;return s?t=s:typeof fetch>"u"?t=(...e)=>Promise.resolve().then(()=>(Li(),as)).then(({default:n})=>n(...e)):t=fetch,(...e)=>t(...e)},Jp=()=>hM(void 0,void 0,void 0,function*(){return typeof Response>"u"?(yield Promise.resolve().then(()=>(Li(),as))).Response:Response}),Nl=s=>{if(Array.isArray(s))return s.map(e=>Nl(e));if(typeof s=="function"||s!==Object(s))return s;let t={};return Object.entries(s).forEach(([e,n])=>{let i=e.replace(/([-_][a-z])/gi,r=>r.toUpperCase().replace(/[-_]/g,""));t[i]=Nl(n)}),t};var us=function(s,t,e,n){function i(r){return r instanceof e?r:new e(function(a){a(r)})}return new(e||(e=Promise))(function(r,a){function o(h){try{c(n.next(h))}catch(u){a(u)}}function l(h){try{c(n.throw(h))}catch(u){a(u)}}function c(h){h.done?r(h.value):i(h.value).then(o,l)}c((n=n.apply(s,t||[])).next())})},Ju=s=>s.msg||s.message||s.error_description||s.error||JSON.stringify(s),uM=(s,t,e)=>us(void 0,void 0,void 0,function*(){let n=yield Jp();s instanceof n&&!e?.noResolveJson?s.json().then(i=>{t(new Ol(Ju(i),s.status||500))}).catch(i=>{t(new hs(Ju(i),i))}):t(new hs(Ju(s),s))}),dM=(s,t,e,n)=>{let i={method:s,headers:t?.headers||{}};return s==="GET"?i:(i.headers=Object.assign({"Content-Type":"application/json"},t?.headers),n&&(i.body=JSON.stringify(n)),Object.assign(Object.assign({},i),e))};function Aa(s,t,e,n,i,r){return us(this,void 0,void 0,function*(){return new Promise((a,o)=>{s(e,dM(t,n,i,r)).then(l=>{if(!l.ok)throw l;return n?.noResolveJson?l:l.json()}).then(l=>a(l)).catch(l=>uM(l,o,n))})})}function vr(s,t,e,n){return us(this,void 0,void 0,function*(){return Aa(s,"GET",t,e,n)})}function $n(s,t,e,n,i){return us(this,void 0,void 0,function*(){return Aa(s,"POST",t,n,i,e)})}function Kp(s,t,e,n,i){return us(this,void 0,void 0,function*(){return Aa(s,"PUT",t,n,i,e)})}function Zp(s,t,e,n){return us(this,void 0,void 0,function*(){return Aa(s,"HEAD",t,Object.assign(Object.assign({},e),{noResolveJson:!0}),n)})}function zl(s,t,e,n,i){return us(this,void 0,void 0,function*(){return Aa(s,"DELETE",t,n,i,e)})}var rn=function(s,t,e,n){function i(r){return r instanceof e?r:new e(function(a){a(r)})}return new(e||(e=Promise))(function(r,a){function o(h){try{c(n.next(h))}catch(u){a(u)}}function l(h){try{c(n.throw(h))}catch(u){a(u)}}function c(h){h.done?r(h.value):i(h.value).then(o,l)}c((n=n.apply(s,t||[])).next())})},fM={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},Qp={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1},Ra=class{constructor(t,e={},n,i){this.url=t,this.headers=e,this.bucketId=n,this.fetch=Fl(i)}uploadOrUpdate(t,e,n,i){return rn(this,void 0,void 0,function*(){try{let r,a=Object.assign(Object.assign({},Qp),i),o=Object.assign(Object.assign({},this.headers),t==="POST"&&{"x-upsert":String(a.upsert)}),l=a.metadata;typeof Blob<"u"&&n instanceof Blob?(r=new FormData,r.append("cacheControl",a.cacheControl),r.append("",n),l&&r.append("metadata",this.encodeMetadata(l))):typeof FormData<"u"&&n instanceof FormData?(r=n,r.append("cacheControl",a.cacheControl),l&&r.append("metadata",this.encodeMetadata(l))):(r=n,o["cache-control"]=`max-age=${a.cacheControl}`,o["content-type"]=a.contentType,l&&(o["x-metadata"]=this.toBase64(this.encodeMetadata(l)))),i?.headers&&(o=Object.assign(Object.assign({},o),i.headers));let c=this._removeEmptyFolders(e),h=this._getFinalPath(c),u=yield this.fetch(`${this.url}/object/${h}`,Object.assign({method:t,body:r,headers:o},a?.duplex?{duplex:a.duplex}:{})),d=yield u.json();return u.ok?{data:{path:c,id:d.Id,fullPath:d.Key},error:null}:{data:null,error:d}}catch(r){if(Re(r))return{data:null,error:r};throw r}})}upload(t,e,n){return rn(this,void 0,void 0,function*(){return this.uploadOrUpdate("POST",t,e,n)})}uploadToSignedUrl(t,e,n,i){return rn(this,void 0,void 0,function*(){let r=this._removeEmptyFolders(t),a=this._getFinalPath(r),o=new URL(this.url+`/object/upload/sign/${a}`);o.searchParams.set("token",e);try{let l,c=Object.assign({upsert:Qp.upsert},i),h=Object.assign(Object.assign({},this.headers),{"x-upsert":String(c.upsert)});typeof Blob<"u"&&n instanceof Blob?(l=new FormData,l.append("cacheControl",c.cacheControl),l.append("",n)):typeof FormData<"u"&&n instanceof FormData?(l=n,l.append("cacheControl",c.cacheControl)):(l=n,h["cache-control"]=`max-age=${c.cacheControl}`,h["content-type"]=c.contentType);let u=yield this.fetch(o.toString(),{method:"PUT",body:l,headers:h}),d=yield u.json();return u.ok?{data:{path:r,fullPath:d.Key},error:null}:{data:null,error:d}}catch(l){if(Re(l))return{data:null,error:l};throw l}})}createSignedUploadUrl(t,e){return rn(this,void 0,void 0,function*(){try{let n=this._getFinalPath(t),i=Object.assign({},this.headers);e?.upsert&&(i["x-upsert"]="true");let r=yield $n(this.fetch,`${this.url}/object/upload/sign/${n}`,{},{headers:i}),a=new URL(this.url+r.url),o=a.searchParams.get("token");if(!o)throw new _r("No token returned by API");return{data:{signedUrl:a.toString(),path:t,token:o},error:null}}catch(n){if(Re(n))return{data:null,error:n};throw n}})}update(t,e,n){return rn(this,void 0,void 0,function*(){return this.uploadOrUpdate("PUT",t,e,n)})}move(t,e,n){return rn(this,void 0,void 0,function*(){try{return{data:yield $n(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:t,destinationKey:e,destinationBucket:n?.destinationBucket},{headers:this.headers}),error:null}}catch(i){if(Re(i))return{data:null,error:i};throw i}})}copy(t,e,n){return rn(this,void 0,void 0,function*(){try{return{data:{path:(yield $n(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:t,destinationKey:e,destinationBucket:n?.destinationBucket},{headers:this.headers})).Key},error:null}}catch(i){if(Re(i))return{data:null,error:i};throw i}})}createSignedUrl(t,e,n){return rn(this,void 0,void 0,function*(){try{let i=this._getFinalPath(t),r=yield $n(this.fetch,`${this.url}/object/sign/${i}`,Object.assign({expiresIn:e},n?.transform?{transform:n.transform}:{}),{headers:this.headers}),a=n?.download?`&download=${n.download===!0?"":n.download}`:"";return r={signedUrl:encodeURI(`${this.url}${r.signedURL}${a}`)},{data:r,error:null}}catch(i){if(Re(i))return{data:null,error:i};throw i}})}createSignedUrls(t,e,n){return rn(this,void 0,void 0,function*(){try{let i=yield $n(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:e,paths:t},{headers:this.headers}),r=n?.download?`&download=${n.download===!0?"":n.download}`:"";return{data:i.map(a=>Object.assign(Object.assign({},a),{signedUrl:a.signedURL?encodeURI(`${this.url}${a.signedURL}${r}`):null})),error:null}}catch(i){if(Re(i))return{data:null,error:i};throw i}})}download(t,e){return rn(this,void 0,void 0,function*(){let i=typeof e?.transform<"u"?"render/image/authenticated":"object",r=this.transformOptsToQueryString(e?.transform||{}),a=r?`?${r}`:"";try{let o=this._getFinalPath(t);return{data:yield(yield vr(this.fetch,`${this.url}/${i}/${o}${a}`,{headers:this.headers,noResolveJson:!0})).blob(),error:null}}catch(o){if(Re(o))return{data:null,error:o};throw o}})}info(t){return rn(this,void 0,void 0,function*(){let e=this._getFinalPath(t);try{let n=yield vr(this.fetch,`${this.url}/object/info/${e}`,{headers:this.headers});return{data:Nl(n),error:null}}catch(n){if(Re(n))return{data:null,error:n};throw n}})}exists(t){return rn(this,void 0,void 0,function*(){let e=this._getFinalPath(t);try{return yield Zp(this.fetch,`${this.url}/object/${e}`,{headers:this.headers}),{data:!0,error:null}}catch(n){if(Re(n)&&n instanceof hs){let i=n.originalError;if([400,404].includes(i?.status))return{data:!1,error:n}}throw n}})}getPublicUrl(t,e){let n=this._getFinalPath(t),i=[],r=e?.download?`download=${e.download===!0?"":e.download}`:"";r!==""&&i.push(r);let o=typeof e?.transform<"u"?"render/image":"object",l=this.transformOptsToQueryString(e?.transform||{});l!==""&&i.push(l);let c=i.join("&");return c!==""&&(c=`?${c}`),{data:{publicUrl:encodeURI(`${this.url}/${o}/public/${n}${c}`)}}}remove(t){return rn(this,void 0,void 0,function*(){try{return{data:yield zl(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:t},{headers:this.headers}),error:null}}catch(e){if(Re(e))return{data:null,error:e};throw e}})}list(t,e,n){return rn(this,void 0,void 0,function*(){try{let i=Object.assign(Object.assign(Object.assign({},fM),e),{prefix:t||""});return{data:yield $n(this.fetch,`${this.url}/object/list/${this.bucketId}`,i,{headers:this.headers},n),error:null}}catch(i){if(Re(i))return{data:null,error:i};throw i}})}encodeMetadata(t){return JSON.stringify(t)}toBase64(t){return typeof Buffer<"u"?Buffer.from(t).toString("base64"):btoa(t)}_getFinalPath(t){return`${this.bucketId}/${t}`}_removeEmptyFolders(t){return t.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}transformOptsToQueryString(t){let e=[];return t.width&&e.push(`width=${t.width}`),t.height&&e.push(`height=${t.height}`),t.resize&&e.push(`resize=${t.resize}`),t.format&&e.push(`format=${t.format}`),t.quality&&e.push(`quality=${t.quality}`),e.join("&")}};var tm="2.7.0";var em={"X-Client-Info":`storage-js/${tm}`};var yr=function(s,t,e,n){function i(r){return r instanceof e?r:new e(function(a){a(r)})}return new(e||(e=Promise))(function(r,a){function o(h){try{c(n.next(h))}catch(u){a(u)}}function l(h){try{c(n.throw(h))}catch(u){a(u)}}function c(h){h.done?r(h.value):i(h.value).then(o,l)}c((n=n.apply(s,t||[])).next())})},Ca=class{constructor(t,e={},n){this.url=t,this.headers=Object.assign(Object.assign({},em),e),this.fetch=Fl(n)}listBuckets(){return yr(this,void 0,void 0,function*(){try{return{data:yield vr(this.fetch,`${this.url}/bucket`,{headers:this.headers}),error:null}}catch(t){if(Re(t))return{data:null,error:t};throw t}})}getBucket(t){return yr(this,void 0,void 0,function*(){try{return{data:yield vr(this.fetch,`${this.url}/bucket/${t}`,{headers:this.headers}),error:null}}catch(e){if(Re(e))return{data:null,error:e};throw e}})}createBucket(t,e={public:!1}){return yr(this,void 0,void 0,function*(){try{return{data:yield $n(this.fetch,`${this.url}/bucket`,{id:t,name:t,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes},{headers:this.headers}),error:null}}catch(n){if(Re(n))return{data:null,error:n};throw n}})}updateBucket(t,e){return yr(this,void 0,void 0,function*(){try{return{data:yield Kp(this.fetch,`${this.url}/bucket/${t}`,{id:t,name:t,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes},{headers:this.headers}),error:null}}catch(n){if(Re(n))return{data:null,error:n};throw n}})}emptyBucket(t){return yr(this,void 0,void 0,function*(){try{return{data:yield $n(this.fetch,`${this.url}/bucket/${t}/empty`,{},{headers:this.headers}),error:null}}catch(e){if(Re(e))return{data:null,error:e};throw e}})}deleteBucket(t){return yr(this,void 0,void 0,function*(){try{return{data:yield zl(this.fetch,`${this.url}/bucket/${t}`,{},{headers:this.headers}),error:null}}catch(e){if(Re(e))return{data:null,error:e};throw e}})}};var Ia=class extends Ca{constructor(t,e={},n){super(t,e,n)}from(t){return new Ra(this.url,this.headers,t,this.fetch)}};var nm="2.45.4";var Pa="";typeof Deno<"u"?Pa="deno":typeof document<"u"?Pa="web":typeof navigator<"u"&&navigator.product==="ReactNative"?Pa="react-native":Pa="node";var pM={"X-Client-Info":`supabase-js-${Pa}/${nm}`},im={headers:pM},sm={schema:"public"},rm={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},am={};Li();var mM=function(s,t,e,n){function i(r){return r instanceof e?r:new e(function(a){a(r)})}return new(e||(e=Promise))(function(r,a){function o(h){try{c(n.next(h))}catch(u){a(u)}}function l(h){try{c(n.throw(h))}catch(u){a(u)}}function c(h){h.done?r(h.value):i(h.value).then(o,l)}c((n=n.apply(s,t||[])).next())})},gM=s=>{let t;return s?t=s:typeof fetch>"u"?t=Pu:t=fetch,(...e)=>t(...e)},_M=()=>typeof Headers>"u"?Lu:Headers,om=(s,t,e)=>{let n=gM(e),i=_M();return(r,a)=>mM(void 0,void 0,void 0,function*(){var o;let l=(o=yield t())!==null&&o!==void 0?o:s,c=new i(a?.headers);return c.has("apikey")||c.set("apikey",s),c.has("Authorization")||c.set("Authorization",`Bearer ${l}`),n(r,Object.assign(Object.assign({},a),{headers:c}))})};var vM=function(s,t,e,n){function i(r){return r instanceof e?r:new e(function(a){a(r)})}return new(e||(e=Promise))(function(r,a){function o(h){try{c(n.next(h))}catch(u){a(u)}}function l(h){try{c(n.throw(h))}catch(u){a(u)}}function c(h){h.done?r(h.value):i(h.value).then(o,l)}c((n=n.apply(s,t||[])).next())})};function lm(s){return s.replace(/\/$/,"")}function cm(s,t){let{db:e,auth:n,realtime:i,global:r}=s,{db:a,auth:o,realtime:l,global:c}=t,h={db:Object.assign(Object.assign({},a),e),auth:Object.assign(Object.assign({},o),n),realtime:Object.assign(Object.assign({},l),i),global:Object.assign(Object.assign({},c),r),accessToken:()=>vM(this,void 0,void 0,function*(){return""})};return s.accessToken?h.accessToken=s.accessToken:delete h.accessToken,h}var Bl="2.65.0";var hm="http://localhost:9999",um="supabase.auth.token";var dm={"X-Client-Info":`gotrue-js/${Bl}`},Ku=10;var La="X-Supabase-Api-Version",Zu={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}};function fm(s){return Math.round(Date.now()/1e3)+s}function pm(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(s){let t=Math.random()*16|0;return(s=="x"?t:t&3|8).toString(16)})}var bn=()=>typeof document<"u",ds={tested:!1,writable:!1},Ui=()=>{if(!bn())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(ds.tested)return ds.writable;let s=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(s,s),globalThis.localStorage.removeItem(s),ds.tested=!0,ds.writable=!0}catch{ds.tested=!0,ds.writable=!1}return ds.writable};function Hl(s){let t={},e=new URL(s);if(e.hash&&e.hash[0]==="#")try{new URLSearchParams(e.hash.substring(1)).forEach((i,r)=>{t[r]=i})}catch{}return e.searchParams.forEach((n,i)=>{t[i]=n}),t}var Vl=s=>{let t;return s?t=s:typeof fetch>"u"?t=(...e)=>Promise.resolve().then(()=>(Li(),as)).then(({default:n})=>n(...e)):t=fetch,(...e)=>t(...e)},mm=s=>typeof s=="object"&&s!==null&&"status"in s&&"ok"in s&&"json"in s&&typeof s.json=="function",Qu=async(s,t,e)=>{await s.setItem(t,JSON.stringify(e))},Ua=async(s,t)=>{let e=await s.getItem(t);if(!e)return null;try{return JSON.parse(e)}catch{return e}},ka=async(s,t)=>{await s.removeItem(t)};function yM(s){let t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",e="",n,i,r,a,o,l,c,h=0;for(s=s.replace("-","+").replace("_","/");h<s.length;)a=t.indexOf(s.charAt(h++)),o=t.indexOf(s.charAt(h++)),l=t.indexOf(s.charAt(h++)),c=t.indexOf(s.charAt(h++)),n=a<<2|o>>4,i=(o&15)<<4|l>>2,r=(l&3)<<6|c,e=e+String.fromCharCode(n),l!=64&&i!=0&&(e=e+String.fromCharCode(i)),c!=64&&r!=0&&(e=e+String.fromCharCode(r));return e}var Da=class s{constructor(){this.promise=new s.promiseConstructor((t,e)=>{this.resolve=t,this.reject=e})}};Da.promiseConstructor=Promise;function td(s){let t=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}=?$|[a-z0-9_-]{2}(==)?$)$/i,e=s.split(".");if(e.length!==3)throw new Error("JWT is not valid: not a JWT structure");if(!t.test(e[1]))throw new Error("JWT is not valid: payload is not in base64url format");let n=e[1];return JSON.parse(yM(n))}async function gm(s){return await new Promise(t=>{setTimeout(()=>t(null),s)})}function _m(s,t){return new Promise((n,i)=>{(async()=>{for(let r=0;r<1/0;r++)try{let a=await s(r);if(!t(r,null,a)){n(a);return}}catch(a){if(!t(r,a)){i(a);return}}})()})}function xM(s){return("0"+s.toString(16)).substr(-2)}function bM(){let t=new Uint32Array(56);if(typeof crypto>"u"){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",n=e.length,i="";for(let r=0;r<56;r++)i+=e.charAt(Math.floor(Math.random()*n));return i}return crypto.getRandomValues(t),Array.from(t,xM).join("")}async function MM(s){let e=new TextEncoder().encode(s),n=await crypto.subtle.digest("SHA-256",e),i=new Uint8Array(n);return Array.from(i).map(r=>String.fromCharCode(r)).join("")}function SM(s){return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function wM(s){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),s;let e=await MM(s);return SM(e)}async function fs(s,t,e=!1){let n=bM(),i=n;e&&(i+="/PASSWORD_RECOVERY"),await Qu(s,`${t}-code-verifier`,i);let r=await wM(n);return[r,n===r?"plain":"s256"]}var EM=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function vm(s){let t=s.headers.get(La);if(!t||!t.match(EM))return null;try{return new Date(`${t}T00:00:00.0Z`)}catch{return null}}var Oa=class extends Error{constructor(t,e,n){super(t),this.__isAuthError=!0,this.name="AuthError",this.status=e,this.code=n}};function Ot(s){return typeof s=="object"&&s!==null&&"__isAuthError"in s}var Gl=class extends Oa{constructor(t,e,n){super(t,e,n),this.name="AuthApiError",this.status=e,this.code=n}};function ym(s){return Ot(s)&&s.name==="AuthApiError"}var xr=class extends Oa{constructor(t,e){super(t),this.name="AuthUnknownError",this.originalError=e}},hi=class extends Oa{constructor(t,e,n,i){super(t,n,i),this.name=e,this.status=n}},Mn=class extends hi{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}};function xm(s){return Ot(s)&&s.name==="AuthSessionMissingError"}var br=class extends hi{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}},ps=class extends hi{constructor(t){super(t,"AuthInvalidCredentialsError",400,void 0)}},ms=class extends hi{constructor(t,e=null){super(t,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=e}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}},Na=class extends hi{constructor(t,e=null){super(t,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=e}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}},Mr=class extends hi{constructor(t,e){super(t,"AuthRetryableFetchError",e,void 0)}};function Wl(s){return Ot(s)&&s.name==="AuthRetryableFetchError"}var Fa=class extends hi{constructor(t,e,n){super(t,"AuthWeakPasswordError",e,"weak_password"),this.reasons=n}};var TM=function(s,t){var e={};for(var n in s)Object.prototype.hasOwnProperty.call(s,n)&&t.indexOf(n)<0&&(e[n]=s[n]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,n=Object.getOwnPropertySymbols(s);i<n.length;i++)t.indexOf(n[i])<0&&Object.prototype.propertyIsEnumerable.call(s,n[i])&&(e[n[i]]=s[n[i]]);return e},gs=s=>s.msg||s.message||s.error_description||s.error||JSON.stringify(s),AM=[502,503,504];async function bm(s){var t;if(!mm(s))throw new Mr(gs(s),0);if(AM.includes(s.status))throw new Mr(gs(s),s.status);let e;try{e=await s.json()}catch(r){throw new xr(gs(r),r)}let n,i=vm(s);if(i&&i.getTime()>=Zu["2024-01-01"].timestamp&&typeof e=="object"&&e&&typeof e.code=="string"?n=e.code:typeof e=="object"&&e&&typeof e.error_code=="string"&&(n=e.error_code),n){if(n==="weak_password")throw new Fa(gs(e),s.status,((t=e.weak_password)===null||t===void 0?void 0:t.reasons)||[]);if(n==="session_not_found")throw new Mn}else if(typeof e=="object"&&e&&typeof e.weak_password=="object"&&e.weak_password&&Array.isArray(e.weak_password.reasons)&&e.weak_password.reasons.length&&e.weak_password.reasons.reduce((r,a)=>r&&typeof a=="string",!0))throw new Fa(gs(e),s.status,e.weak_password.reasons);throw new Gl(gs(e),s.status||500,n)}var RM=(s,t,e,n)=>{let i={method:s,headers:t?.headers||{}};return s==="GET"?i:(i.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},t?.headers),i.body=JSON.stringify(n),Object.assign(Object.assign({},i),e))};async function $t(s,t,e,n){var i;let r=Object.assign({},n?.headers);r[La]||(r[La]=Zu["2024-01-01"].name),n?.jwt&&(r.Authorization=`Bearer ${n.jwt}`);let a=(i=n?.query)!==null&&i!==void 0?i:{};n?.redirectTo&&(a.redirect_to=n.redirectTo);let o=Object.keys(a).length?"?"+new URLSearchParams(a).toString():"",l=await CM(s,t,e+o,{headers:r,noResolveJson:n?.noResolveJson},{},n?.body);return n?.xform?n?.xform(l):{data:Object.assign({},l),error:null}}async function CM(s,t,e,n,i,r){let a=RM(t,n,i,r),o;try{o=await s(e,Object.assign({},a))}catch(l){throw console.error(l),new Mr(gs(l),0)}if(o.ok||await bm(o),n?.noResolveJson)return o;try{return await o.json()}catch(l){await bm(l)}}function ui(s){var t;let e=null;IM(s)&&(e=Object.assign({},s),s.expires_at||(e.expires_at=fm(s.expires_in)));let n=(t=s.user)!==null&&t!==void 0?t:s;return{data:{session:e,user:n},error:null}}function ed(s){let t=ui(s);return!t.error&&s.weak_password&&typeof s.weak_password=="object"&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.message&&typeof s.weak_password.message=="string"&&s.weak_password.reasons.reduce((e,n)=>e&&typeof n=="string",!0)&&(t.data.weak_password=s.weak_password),t}function Xn(s){var t;return{data:{user:(t=s.user)!==null&&t!==void 0?t:s},error:null}}function Mm(s){return{data:s,error:null}}function Sm(s){let{action_link:t,email_otp:e,hashed_token:n,redirect_to:i,verification_type:r}=s,a=TM(s,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:t,email_otp:e,hashed_token:n,redirect_to:i,verification_type:r},l=Object.assign({},a);return{data:{properties:o,user:l},error:null}}function wm(s){return s}function IM(s){return s.access_token&&s.refresh_token&&s.expires_in}var PM=function(s,t){var e={};for(var n in s)Object.prototype.hasOwnProperty.call(s,n)&&t.indexOf(n)<0&&(e[n]=s[n]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,n=Object.getOwnPropertySymbols(s);i<n.length;i++)t.indexOf(n[i])<0&&Object.prototype.propertyIsEnumerable.call(s,n[i])&&(e[n[i]]=s[n[i]]);return e},_s=class{constructor({url:t="",headers:e={},fetch:n}){this.url=t,this.headers=e,this.fetch=Vl(n),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async signOut(t,e="global"){try{return await $t(this.fetch,"POST",`${this.url}/logout?scope=${e}`,{headers:this.headers,jwt:t,noResolveJson:!0}),{data:null,error:null}}catch(n){if(Ot(n))return{data:null,error:n};throw n}}async inviteUserByEmail(t,e={}){try{return await $t(this.fetch,"POST",`${this.url}/invite`,{body:{email:t,data:e.data},headers:this.headers,redirectTo:e.redirectTo,xform:Xn})}catch(n){if(Ot(n))return{data:{user:null},error:n};throw n}}async generateLink(t){try{let{options:e}=t,n=PM(t,["options"]),i=Object.assign(Object.assign({},n),e);return"newEmail"in n&&(i.new_email=n?.newEmail,delete i.newEmail),await $t(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:i,headers:this.headers,xform:Sm,redirectTo:e?.redirectTo})}catch(e){if(Ot(e))return{data:{properties:null,user:null},error:e};throw e}}async createUser(t){try{return await $t(this.fetch,"POST",`${this.url}/admin/users`,{body:t,headers:this.headers,xform:Xn})}catch(e){if(Ot(e))return{data:{user:null},error:e};throw e}}async listUsers(t){var e,n,i,r,a,o,l;try{let c={nextPage:null,lastPage:0,total:0},h=await $t(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(n=(e=t?.page)===null||e===void 0?void 0:e.toString())!==null&&n!==void 0?n:"",per_page:(r=(i=t?.perPage)===null||i===void 0?void 0:i.toString())!==null&&r!==void 0?r:""},xform:wm});if(h.error)throw h.error;let u=await h.json(),d=(a=h.headers.get("x-total-count"))!==null&&a!==void 0?a:0,p=(l=(o=h.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&l!==void 0?l:[];return p.length>0&&(p.forEach(m=>{let _=parseInt(m.split(";")[0].split("=")[1].substring(0,1)),g=JSON.parse(m.split(";")[1].split("=")[1]);c[`${g}Page`]=_}),c.total=parseInt(d)),{data:Object.assign(Object.assign({},u),c),error:null}}catch(c){if(Ot(c))return{data:{users:[]},error:c};throw c}}async getUserById(t){try{return await $t(this.fetch,"GET",`${this.url}/admin/users/${t}`,{headers:this.headers,xform:Xn})}catch(e){if(Ot(e))return{data:{user:null},error:e};throw e}}async updateUserById(t,e){try{return await $t(this.fetch,"PUT",`${this.url}/admin/users/${t}`,{body:e,headers:this.headers,xform:Xn})}catch(n){if(Ot(n))return{data:{user:null},error:n};throw n}}async deleteUser(t,e=!1){try{return await $t(this.fetch,"DELETE",`${this.url}/admin/users/${t}`,{headers:this.headers,body:{should_soft_delete:e},xform:Xn})}catch(n){if(Ot(n))return{data:{user:null},error:n};throw n}}async _listFactors(t){try{let{data:e,error:n}=await $t(this.fetch,"GET",`${this.url}/admin/users/${t.userId}/factors`,{headers:this.headers,xform:i=>({data:{factors:i},error:null})});return{data:e,error:n}}catch(e){if(Ot(e))return{data:null,error:e};throw e}}async _deleteFactor(t){try{return{data:await $t(this.fetch,"DELETE",`${this.url}/admin/users/${t.userId}/factors/${t.id}`,{headers:this.headers}),error:null}}catch(e){if(Ot(e))return{data:null,error:e};throw e}}};var Em={getItem:s=>Ui()?globalThis.localStorage.getItem(s):null,setItem:(s,t)=>{Ui()&&globalThis.localStorage.setItem(s,t)},removeItem:s=>{Ui()&&globalThis.localStorage.removeItem(s)}};function nd(s={}){return{getItem:t=>s[t]||null,setItem:(t,e)=>{s[t]=e},removeItem:t=>{delete s[t]}}}function Tm(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}var vs={debug:!!(globalThis&&Ui()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")},za=class extends Error{constructor(t){super(t),this.isAcquireTimeout=!0}},$l=class extends za{};async function id(s,t,e){vs.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",s,t);let n=new globalThis.AbortController;return t>0&&setTimeout(()=>{n.abort(),vs.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",s)},t),await globalThis.navigator.locks.request(s,t===0?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:n.signal},async i=>{if(i){vs.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",s,i.name);try{return await e()}finally{vs.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",s,i.name)}}else{if(t===0)throw vs.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",s),new $l(`Acquiring an exclusive Navigator LockManager lock "${s}" immediately failed`);if(vs.debug)try{let r=await globalThis.navigator.locks.query();console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(r,null,"  "))}catch(r){console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",r)}return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await e()}})}Tm();var LM={url:hm,storageKey:um,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:dm,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1},Ba=30*1e3,Am=3;async function Rm(s,t,e){return await e()}var ys=class s{constructor(t){var e,n;this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=s.nextInstanceID,s.nextInstanceID+=1,this.instanceID>0&&bn()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");let i=Object.assign(Object.assign({},LM),t);if(this.logDebugMessages=!!i.debug,typeof i.debug=="function"&&(this.logger=i.debug),this.persistSession=i.persistSession,this.storageKey=i.storageKey,this.autoRefreshToken=i.autoRefreshToken,this.admin=new _s({url:i.url,headers:i.headers,fetch:i.fetch}),this.url=i.url,this.headers=i.headers,this.fetch=Vl(i.fetch),this.lock=i.lock||Rm,this.detectSessionInUrl=i.detectSessionInUrl,this.flowType=i.flowType,this.hasCustomAuthorizationHeader=i.hasCustomAuthorizationHeader,i.lock?this.lock=i.lock:bn()&&(!((e=globalThis?.navigator)===null||e===void 0)&&e.locks)?this.lock=id:this.lock=Rm,this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this)},this.persistSession?i.storage?this.storage=i.storage:Ui()?this.storage=Em:(this.memoryStorage={},this.storage=nd(this.memoryStorage)):(this.memoryStorage={},this.storage=nd(this.memoryStorage)),bn()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(r){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",r)}(n=this.broadcastChannel)===null||n===void 0||n.addEventListener("message",async r=>{this._debug("received broadcast notification from other tab or client",r),await this._notifyAllSubscribers(r.data.event,r.data.session,!1)})}this.initialize()}_debug(...t){return this.logDebugMessages&&this.logger(`GoTrueClient@${this.instanceID} (${Bl}) ${new Date().toISOString()}`,...t),this}async initialize(){return this.initializePromise?await this.initializePromise:(this.initializePromise=(async()=>await this._acquireLock(-1,async()=>await this._initialize()))(),await this.initializePromise)}async _initialize(){try{let t=bn()?await this._isPKCEFlow():!1;if(this._debug("#_initialize()","begin","is PKCE flow",t),t||this.detectSessionInUrl&&this._isImplicitGrantFlow()){let{data:e,error:n}=await this._getSessionFromURL(t);if(n)return this._debug("#_initialize()","error detecting session from URL",n),n?.message==="Identity is already linked"||n?.message==="Identity is already linked to another user"?{error:n}:(await this._removeSession(),{error:n});let{session:i,redirectType:r}=e;return this._debug("#_initialize()","detected session in URL",i,"redirect type",r),await this._saveSession(i),setTimeout(async()=>{r==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",i):await this._notifyAllSubscribers("SIGNED_IN",i)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return Ot(t)?{error:t}:{error:new xr("Unexpected error during initialization",t)}}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(t){var e,n,i;try{let r=await $t(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(n=(e=t?.options)===null||e===void 0?void 0:e.data)!==null&&n!==void 0?n:{},gotrue_meta_security:{captcha_token:(i=t?.options)===null||i===void 0?void 0:i.captchaToken}},xform:ui}),{data:a,error:o}=r;if(o||!a)return{data:{user:null,session:null},error:o};let l=a.session,c=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(r){if(Ot(r))return{data:{user:null,session:null},error:r};throw r}}async signUp(t){var e,n,i;try{let r;if("email"in t){let{email:h,password:u,options:d}=t,p=null,m=null;this.flowType==="pkce"&&([p,m]=await fs(this.storage,this.storageKey)),r=await $t(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:d?.emailRedirectTo,body:{email:h,password:u,data:(e=d?.data)!==null&&e!==void 0?e:{},gotrue_meta_security:{captcha_token:d?.captchaToken},code_challenge:p,code_challenge_method:m},xform:ui})}else if("phone"in t){let{phone:h,password:u,options:d}=t;r=await $t(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:h,password:u,data:(n=d?.data)!==null&&n!==void 0?n:{},channel:(i=d?.channel)!==null&&i!==void 0?i:"sms",gotrue_meta_security:{captcha_token:d?.captchaToken}},xform:ui})}else throw new ps("You must provide either an email or phone number and a password");let{data:a,error:o}=r;if(o||!a)return{data:{user:null,session:null},error:o};let l=a.session,c=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(r){if(Ot(r))return{data:{user:null,session:null},error:r};throw r}}async signInWithPassword(t){try{let e;if("email"in t){let{email:r,password:a,options:o}=t;e=await $t(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:r,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:ed})}else if("phone"in t){let{phone:r,password:a,options:o}=t;e=await $t(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:r,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:ed})}else throw new ps("You must provide either an email or phone number and a password");let{data:n,error:i}=e;return i?{data:{user:null,session:null},error:i}:!n||!n.session||!n.user?{data:{user:null,session:null},error:new br}:(n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",n.session)),{data:Object.assign({user:n.user,session:n.session},n.weak_password?{weakPassword:n.weak_password}:null),error:i})}catch(e){if(Ot(e))return{data:{user:null,session:null},error:e};throw e}}async signInWithOAuth(t){var e,n,i,r;return await this._handleProviderSignIn(t.provider,{redirectTo:(e=t.options)===null||e===void 0?void 0:e.redirectTo,scopes:(n=t.options)===null||n===void 0?void 0:n.scopes,queryParams:(i=t.options)===null||i===void 0?void 0:i.queryParams,skipBrowserRedirect:(r=t.options)===null||r===void 0?void 0:r.skipBrowserRedirect})}async exchangeCodeForSession(t){return await this.initializePromise,this._acquireLock(-1,async()=>this._exchangeCodeForSession(t))}async _exchangeCodeForSession(t){let e=await Ua(this.storage,`${this.storageKey}-code-verifier`),[n,i]=(e??"").split("/");try{let{data:r,error:a}=await $t(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:t,code_verifier:n},xform:ui});if(await ka(this.storage,`${this.storageKey}-code-verifier`),a)throw a;return!r||!r.session||!r.user?{data:{user:null,session:null,redirectType:null},error:new br}:(r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",r.session)),{data:Object.assign(Object.assign({},r),{redirectType:i??null}),error:a})}catch(r){if(Ot(r))return{data:{user:null,session:null,redirectType:null},error:r};throw r}}async signInWithIdToken(t){try{let{options:e,provider:n,token:i,access_token:r,nonce:a}=t,o=await $t(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:n,id_token:i,access_token:r,nonce:a,gotrue_meta_security:{captcha_token:e?.captchaToken}},xform:ui}),{data:l,error:c}=o;return c?{data:{user:null,session:null},error:c}:!l||!l.session||!l.user?{data:{user:null,session:null},error:new br}:(l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers("SIGNED_IN",l.session)),{data:l,error:c})}catch(e){if(Ot(e))return{data:{user:null,session:null},error:e};throw e}}async signInWithOtp(t){var e,n,i,r,a;try{if("email"in t){let{email:o,options:l}=t,c=null,h=null;this.flowType==="pkce"&&([c,h]=await fs(this.storage,this.storageKey));let{error:u}=await $t(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:o,data:(e=l?.data)!==null&&e!==void 0?e:{},create_user:(n=l?.shouldCreateUser)!==null&&n!==void 0?n:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},code_challenge:c,code_challenge_method:h},redirectTo:l?.emailRedirectTo});return{data:{user:null,session:null},error:u}}if("phone"in t){let{phone:o,options:l}=t,{data:c,error:h}=await $t(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:o,data:(i=l?.data)!==null&&i!==void 0?i:{},create_user:(r=l?.shouldCreateUser)!==null&&r!==void 0?r:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},channel:(a=l?.channel)!==null&&a!==void 0?a:"sms"}});return{data:{user:null,session:null,messageId:c?.message_id},error:h}}throw new ps("You must provide either an email or phone number.")}catch(o){if(Ot(o))return{data:{user:null,session:null},error:o};throw o}}async verifyOtp(t){var e,n;try{let i,r;"options"in t&&(i=(e=t.options)===null||e===void 0?void 0:e.redirectTo,r=(n=t.options)===null||n===void 0?void 0:n.captchaToken);let{data:a,error:o}=await $t(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},t),{gotrue_meta_security:{captcha_token:r}}),redirectTo:i,xform:ui});if(o)throw o;if(!a)throw new Error("An error occurred on token verification.");let l=a.session,c=a.user;return l?.access_token&&(await this._saveSession(l),await this._notifyAllSubscribers(t.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(i){if(Ot(i))return{data:{user:null,session:null},error:i};throw i}}async signInWithSSO(t){var e,n,i;try{let r=null,a=null;return this.flowType==="pkce"&&([r,a]=await fs(this.storage,this.storageKey)),await $t(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in t?{provider_id:t.providerId}:null),"domain"in t?{domain:t.domain}:null),{redirect_to:(n=(e=t.options)===null||e===void 0?void 0:e.redirectTo)!==null&&n!==void 0?n:void 0}),!((i=t?.options)===null||i===void 0)&&i.captchaToken?{gotrue_meta_security:{captcha_token:t.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:r,code_challenge_method:a}),headers:this.headers,xform:Mm})}catch(r){if(Ot(r))return{data:null,error:r};throw r}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async t=>{let{data:{session:e},error:n}=t;if(n)throw n;if(!e)throw new Mn;let{error:i}=await $t(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:e.access_token});return{data:{user:null,session:null},error:i}})}catch(t){if(Ot(t))return{data:{user:null,session:null},error:t};throw t}}async resend(t){try{let e=`${this.url}/resend`;if("email"in t){let{email:n,type:i,options:r}=t,{error:a}=await $t(this.fetch,"POST",e,{headers:this.headers,body:{email:n,type:i,gotrue_meta_security:{captcha_token:r?.captchaToken}},redirectTo:r?.emailRedirectTo});return{data:{user:null,session:null},error:a}}else if("phone"in t){let{phone:n,type:i,options:r}=t,{data:a,error:o}=await $t(this.fetch,"POST",e,{headers:this.headers,body:{phone:n,type:i,gotrue_meta_security:{captcha_token:r?.captchaToken}}});return{data:{user:null,session:null,messageId:a?.message_id},error:o}}throw new ps("You must provide either an email or phone number and a type")}catch(e){if(Ot(e))return{data:{user:null,session:null},error:e};throw e}}async getSession(){return await this.initializePromise,await this._acquireLock(-1,async()=>this._useSession(async e=>e))}async _acquireLock(t,e){this._debug("#_acquireLock","begin",t);try{if(this.lockAcquired){let n=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),i=(async()=>(await n,await e()))();return this.pendingInLock.push((async()=>{try{await i}catch{}})()),i}return await this.lock(`lock:${this.storageKey}`,t,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;let n=e();for(this.pendingInLock.push((async()=>{try{await n}catch{}})()),await n;this.pendingInLock.length;){let i=[...this.pendingInLock];await Promise.all(i),this.pendingInLock.splice(0,i.length)}return await n}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(t){this._debug("#_useSession","begin");try{let e=await this.__loadSession();return await t(e)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let t=null,e=await Ua(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",e),e!==null&&(this._isValidSession(e)?t=e:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!t)return{data:{session:null},error:null};let n=t.expires_at?t.expires_at<=Date.now()/1e3:!1;if(this._debug("#__loadSession()",`session has${n?"":" not"} expired`,"expires_at",t.expires_at),!n){if(this.storage.isServer){let a=this.suppressGetSessionWarning;t=new Proxy(t,{get:(l,c,h)=>(!a&&c==="user"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and many not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),a=!0,this.suppressGetSessionWarning=!0),Reflect.get(l,c,h))})}return{data:{session:t},error:null}}let{session:i,error:r}=await this._callRefreshToken(t.refresh_token);return r?{data:{session:null},error:r}:{data:{session:i},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser(t){return t?await this._getUser(t):(await this.initializePromise,await this._acquireLock(-1,async()=>await this._getUser()))}async _getUser(t){try{return t?await $t(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:t,xform:Xn}):await this._useSession(async e=>{var n,i,r;let{data:a,error:o}=e;if(o)throw o;return!(!((n=a.session)===null||n===void 0)&&n.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new Mn}:await $t(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(r=(i=a.session)===null||i===void 0?void 0:i.access_token)!==null&&r!==void 0?r:void 0,xform:Xn})})}catch(e){if(Ot(e))return xm(e)&&(await this._removeSession(),await ka(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{data:{user:null},error:e};throw e}}async updateUser(t,e={}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._updateUser(t,e))}async _updateUser(t,e={}){try{return await this._useSession(async n=>{let{data:i,error:r}=n;if(r)throw r;if(!i.session)throw new Mn;let a=i.session,o=null,l=null;this.flowType==="pkce"&&t.email!=null&&([o,l]=await fs(this.storage,this.storageKey));let{data:c,error:h}=await $t(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:e?.emailRedirectTo,body:Object.assign(Object.assign({},t),{code_challenge:o,code_challenge_method:l}),jwt:a.access_token,xform:Xn});if(h)throw h;return a.user=c.user,await this._saveSession(a),await this._notifyAllSubscribers("USER_UPDATED",a),{data:{user:a.user},error:null}})}catch(n){if(Ot(n))return{data:{user:null},error:n};throw n}}_decodeJWT(t){return td(t)}async setSession(t){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._setSession(t))}async _setSession(t){try{if(!t.access_token||!t.refresh_token)throw new Mn;let e=Date.now()/1e3,n=e,i=!0,r=null,a=td(t.access_token);if(a.exp&&(n=a.exp,i=n<=e),i){let{session:o,error:l}=await this._callRefreshToken(t.refresh_token);if(l)return{data:{user:null,session:null},error:l};if(!o)return{data:{user:null,session:null},error:null};r=o}else{let{data:o,error:l}=await this._getUser(t.access_token);if(l)throw l;r={access_token:t.access_token,refresh_token:t.refresh_token,user:o.user,token_type:"bearer",expires_in:n-e,expires_at:n},await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)}return{data:{user:r.user,session:r},error:null}}catch(e){if(Ot(e))return{data:{session:null,user:null},error:e};throw e}}async refreshSession(t){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._refreshSession(t))}async _refreshSession(t){try{return await this._useSession(async e=>{var n;if(!t){let{data:a,error:o}=e;if(o)throw o;t=(n=a.session)!==null&&n!==void 0?n:void 0}if(!t?.refresh_token)throw new Mn;let{session:i,error:r}=await this._callRefreshToken(t.refresh_token);return r?{data:{user:null,session:null},error:r}:i?{data:{user:i.user,session:i},error:null}:{data:{user:null,session:null},error:null}})}catch(e){if(Ot(e))return{data:{user:null,session:null},error:e};throw e}}async _getSessionFromURL(t){try{if(!bn())throw new ms("No browser detected.");if(this.flowType==="implicit"&&!this._isImplicitGrantFlow())throw new ms("Not a valid implicit grant flow url.");if(this.flowType=="pkce"&&!t)throw new Na("Not a valid PKCE flow url.");let e=Hl(window.location.href);if(t){if(!e.code)throw new Na("No code detected.");let{data:x,error:y}=await this._exchangeCodeForSession(e.code);if(y)throw y;let v=new URL(window.location.href);return v.searchParams.delete("code"),window.history.replaceState(window.history.state,"",v.toString()),{data:{session:x.session,redirectType:null},error:null}}if(e.error||e.error_description||e.error_code)throw new ms(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});let{provider_token:n,provider_refresh_token:i,access_token:r,refresh_token:a,expires_in:o,expires_at:l,token_type:c}=e;if(!r||!o||!a||!c)throw new ms("No session defined in URL");let h=Math.round(Date.now()/1e3),u=parseInt(o),d=h+u;l&&(d=parseInt(l));let p=d-h;p*1e3<=Ba&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${p}s, should have been closer to ${u}s`);let m=d-u;h-m>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",m,d,h):h-m<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",m,d,h);let{data:_,error:g}=await this._getUser(r);if(g)throw g;let f={provider_token:n,provider_refresh_token:i,access_token:r,expires_in:u,expires_at:d,refresh_token:a,token_type:c,user:_.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{data:{session:f,redirectType:e.type},error:null}}catch(e){if(Ot(e))return{data:{session:null,redirectType:null},error:e};throw e}}_isImplicitGrantFlow(){let t=Hl(window.location.href);return!!(bn()&&(t.access_token||t.error_description))}async _isPKCEFlow(){let t=Hl(window.location.href),e=await Ua(this.storage,`${this.storageKey}-code-verifier`);return!!(t.code&&e)}async signOut(t={scope:"global"}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._signOut(t))}async _signOut({scope:t}={scope:"global"}){return await this._useSession(async e=>{var n;let{data:i,error:r}=e;if(r)return{error:r};let a=(n=i.session)===null||n===void 0?void 0:n.access_token;if(a){let{error:o}=await this.admin.signOut(a,t);if(o&&!(ym(o)&&(o.status===404||o.status===401||o.status===403)))return{error:o}}return t!=="others"&&(await this._removeSession(),await ka(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{error:null}})}onAuthStateChange(t){let e=pm(),n={id:e,callback:t,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",e),this.stateChangeEmitters.delete(e)}};return this._debug("#onAuthStateChange()","registered callback with id",e),this.stateChangeEmitters.set(e,n),(async()=>(await this.initializePromise,await this._acquireLock(-1,async()=>{this._emitInitialSession(e)})))(),{data:{subscription:n}}}async _emitInitialSession(t){return await this._useSession(async e=>{var n,i;try{let{data:{session:r},error:a}=e;if(a)throw a;await((n=this.stateChangeEmitters.get(t))===null||n===void 0?void 0:n.callback("INITIAL_SESSION",r)),this._debug("INITIAL_SESSION","callback id",t,"session",r)}catch(r){await((i=this.stateChangeEmitters.get(t))===null||i===void 0?void 0:i.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",t,"error",r),console.error(r)}})}async resetPasswordForEmail(t,e={}){let n=null,i=null;this.flowType==="pkce"&&([n,i]=await fs(this.storage,this.storageKey,!0));try{return await $t(this.fetch,"POST",`${this.url}/recover`,{body:{email:t,code_challenge:n,code_challenge_method:i,gotrue_meta_security:{captcha_token:e.captchaToken}},headers:this.headers,redirectTo:e.redirectTo})}catch(r){if(Ot(r))return{data:null,error:r};throw r}}async getUserIdentities(){var t;try{let{data:e,error:n}=await this.getUser();if(n)throw n;return{data:{identities:(t=e.user.identities)!==null&&t!==void 0?t:[]},error:null}}catch(e){if(Ot(e))return{data:null,error:e};throw e}}async linkIdentity(t){var e;try{let{data:n,error:i}=await this._useSession(async r=>{var a,o,l,c,h;let{data:u,error:d}=r;if(d)throw d;let p=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,t.provider,{redirectTo:(a=t.options)===null||a===void 0?void 0:a.redirectTo,scopes:(o=t.options)===null||o===void 0?void 0:o.scopes,queryParams:(l=t.options)===null||l===void 0?void 0:l.queryParams,skipBrowserRedirect:!0});return await $t(this.fetch,"GET",p,{headers:this.headers,jwt:(h=(c=u.session)===null||c===void 0?void 0:c.access_token)!==null&&h!==void 0?h:void 0})});if(i)throw i;return bn()&&!(!((e=t.options)===null||e===void 0)&&e.skipBrowserRedirect)&&window.location.assign(n?.url),{data:{provider:t.provider,url:n?.url},error:null}}catch(n){if(Ot(n))return{data:{provider:t.provider,url:null},error:n};throw n}}async unlinkIdentity(t){try{return await this._useSession(async e=>{var n,i;let{data:r,error:a}=e;if(a)throw a;return await $t(this.fetch,"DELETE",`${this.url}/user/identities/${t.identity_id}`,{headers:this.headers,jwt:(i=(n=r.session)===null||n===void 0?void 0:n.access_token)!==null&&i!==void 0?i:void 0})})}catch(e){if(Ot(e))return{data:null,error:e};throw e}}async _refreshAccessToken(t){let e=`#_refreshAccessToken(${t.substring(0,5)}...)`;this._debug(e,"begin");try{let n=Date.now();return await _m(async i=>(i>0&&await gm(200*Math.pow(2,i-1)),this._debug(e,"refreshing attempt",i),await $t(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:t},headers:this.headers,xform:ui})),(i,r)=>{let a=200*Math.pow(2,i);return r&&Wl(r)&&Date.now()+a-n<Ba})}catch(n){if(this._debug(e,"error",n),Ot(n))return{data:{session:null,user:null},error:n};throw n}finally{this._debug(e,"end")}}_isValidSession(t){return typeof t=="object"&&t!==null&&"access_token"in t&&"refresh_token"in t&&"expires_at"in t}async _handleProviderSignIn(t,e){let n=await this._getUrlForProvider(`${this.url}/authorize`,t,{redirectTo:e.redirectTo,scopes:e.scopes,queryParams:e.queryParams});return this._debug("#_handleProviderSignIn()","provider",t,"options",e,"url",n),bn()&&!e.skipBrowserRedirect&&window.location.assign(n),{data:{provider:t,url:n},error:null}}async _recoverAndRefresh(){var t;let e="#_recoverAndRefresh()";this._debug(e,"begin");try{let n=await Ua(this.storage,this.storageKey);if(this._debug(e,"session from storage",n),!this._isValidSession(n)){this._debug(e,"session is not valid"),n!==null&&await this._removeSession();return}let i=Math.round(Date.now()/1e3),r=((t=n.expires_at)!==null&&t!==void 0?t:1/0)<i+Ku;if(this._debug(e,`session has${r?"":" not"} expired with margin of ${Ku}s`),r){if(this.autoRefreshToken&&n.refresh_token){let{error:a}=await this._callRefreshToken(n.refresh_token);a&&(console.error(a),Wl(a)||(this._debug(e,"refresh failed with a non-retryable error, removing the session",a),await this._removeSession()))}}else await this._notifyAllSubscribers("SIGNED_IN",n)}catch(n){this._debug(e,"error",n),console.error(n);return}finally{this._debug(e,"end")}}async _callRefreshToken(t){var e,n;if(!t)throw new Mn;if(this.refreshingDeferred)return this.refreshingDeferred.promise;let i=`#_callRefreshToken(${t.substring(0,5)}...)`;this._debug(i,"begin");try{this.refreshingDeferred=new Da;let{data:r,error:a}=await this._refreshAccessToken(t);if(a)throw a;if(!r.session)throw new Mn;await this._saveSession(r.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",r.session);let o={session:r.session,error:null};return this.refreshingDeferred.resolve(o),o}catch(r){if(this._debug(i,"error",r),Ot(r)){let a={session:null,error:r};return Wl(r)||(await this._removeSession(),await this._notifyAllSubscribers("SIGNED_OUT",null)),(e=this.refreshingDeferred)===null||e===void 0||e.resolve(a),a}throw(n=this.refreshingDeferred)===null||n===void 0||n.reject(r),r}finally{this.refreshingDeferred=null,this._debug(i,"end")}}async _notifyAllSubscribers(t,e,n=!0){let i=`#_notifyAllSubscribers(${t})`;this._debug(i,"begin",e,`broadcast = ${n}`);try{this.broadcastChannel&&n&&this.broadcastChannel.postMessage({event:t,session:e});let r=[],a=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(t,e)}catch(l){r.push(l)}});if(await Promise.all(a),r.length>0){for(let o=0;o<r.length;o+=1)console.error(r[o]);throw r[0]}}finally{this._debug(i,"end")}}async _saveSession(t){this._debug("#_saveSession()",t),this.suppressGetSessionWarning=!0,await Qu(this.storage,this.storageKey,t)}async _removeSession(){this._debug("#_removeSession()"),await ka(this.storage,this.storageKey)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");let t=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{t&&bn()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",t)}catch(e){console.error("removing visibilitychange callback failed",e)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");let t=setInterval(()=>this._autoRefreshTokenTick(),Ba);this.autoRefreshTicker=t,t&&typeof t=="object"&&typeof t.unref=="function"?t.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(t),setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");let t=this.autoRefreshTicker;this.autoRefreshTicker=null,t&&clearInterval(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(0,async()=>{try{let t=Date.now();try{return await this._useSession(async e=>{let{data:{session:n}}=e;if(!n||!n.refresh_token||!n.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}let i=Math.floor((n.expires_at*1e3-t)/Ba);this._debug("#_autoRefreshTokenTick()",`access token expires in ${i} ticks, a tick lasts ${Ba}ms, refresh threshold is ${Am} ticks`),i<=Am&&await this._callRefreshToken(n.refresh_token)})}catch(e){console.error("Auto refresh tick failed with error. This is likely a transient error.",e)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(t){if(t.isAcquireTimeout||t instanceof za)this._debug("auto refresh token tick lock not available");else throw t}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!bn()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(t){console.error("_handleVisibilityChange",t)}}async _onVisibilityChanged(t){let e=`#_onVisibilityChanged(${t})`;this._debug(e,"visibilityState",document.visibilityState),document.visibilityState==="visible"?(this.autoRefreshToken&&this._startAutoRefresh(),t||(await this.initializePromise,await this._acquireLock(-1,async()=>{if(document.visibilityState!=="visible"){this._debug(e,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()}))):document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(t,e,n){let i=[`provider=${encodeURIComponent(e)}`];if(n?.redirectTo&&i.push(`redirect_to=${encodeURIComponent(n.redirectTo)}`),n?.scopes&&i.push(`scopes=${encodeURIComponent(n.scopes)}`),this.flowType==="pkce"){let[r,a]=await fs(this.storage,this.storageKey),o=new URLSearchParams({code_challenge:`${encodeURIComponent(r)}`,code_challenge_method:`${encodeURIComponent(a)}`});i.push(o.toString())}if(n?.queryParams){let r=new URLSearchParams(n.queryParams);i.push(r.toString())}return n?.skipBrowserRedirect&&i.push(`skip_http_redirect=${n.skipBrowserRedirect}`),`${t}?${i.join("&")}`}async _unenroll(t){try{return await this._useSession(async e=>{var n;let{data:i,error:r}=e;return r?{data:null,error:r}:await $t(this.fetch,"DELETE",`${this.url}/factors/${t.factorId}`,{headers:this.headers,jwt:(n=i?.session)===null||n===void 0?void 0:n.access_token})})}catch(e){if(Ot(e))return{data:null,error:e};throw e}}async _enroll(t){try{return await this._useSession(async e=>{var n,i;let{data:r,error:a}=e;if(a)return{data:null,error:a};let o=Object.assign({friendly_name:t.friendlyName,factor_type:t.factorType},t.factorType==="phone"?{phone:t.phone}:{issuer:t.issuer}),{data:l,error:c}=await $t(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(n=r?.session)===null||n===void 0?void 0:n.access_token});return c?{data:null,error:c}:(t.factorType==="phone"&&delete l.totp,t.factorType==="totp"&&(!((i=l?.totp)===null||i===void 0)&&i.qr_code)&&(l.totp.qr_code=`data:image/svg+xml;utf-8,${l.totp.qr_code}`),{data:l,error:null})})}catch(e){if(Ot(e))return{data:null,error:e};throw e}}async _verify(t){return this._acquireLock(-1,async()=>{try{return await this._useSession(async e=>{var n;let{data:i,error:r}=e;if(r)return{data:null,error:r};let{data:a,error:o}=await $t(this.fetch,"POST",`${this.url}/factors/${t.factorId}/verify`,{body:{code:t.code,challenge_id:t.challengeId},headers:this.headers,jwt:(n=i?.session)===null||n===void 0?void 0:n.access_token});return o?{data:null,error:o}:(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+a.expires_in},a)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",a),{data:a,error:o})})}catch(e){if(Ot(e))return{data:null,error:e};throw e}})}async _challenge(t){return this._acquireLock(-1,async()=>{try{return await this._useSession(async e=>{var n;let{data:i,error:r}=e;return r?{data:null,error:r}:await $t(this.fetch,"POST",`${this.url}/factors/${t.factorId}/challenge`,{body:{channel:t.channel},headers:this.headers,jwt:(n=i?.session)===null||n===void 0?void 0:n.access_token})})}catch(e){if(Ot(e))return{data:null,error:e};throw e}})}async _challengeAndVerify(t){let{data:e,error:n}=await this._challenge({factorId:t.factorId});return n?{data:null,error:n}:await this._verify({factorId:t.factorId,challengeId:e.id,code:t.code})}async _listFactors(){let{data:{user:t},error:e}=await this.getUser();if(e)return{data:null,error:e};let n=t?.factors||[],i=n.filter(a=>a.factor_type==="totp"&&a.status==="verified"),r=n.filter(a=>a.factor_type==="phone"&&a.status==="verified");return{data:{all:n,totp:i,phone:r},error:null}}async _getAuthenticatorAssuranceLevel(){return this._acquireLock(-1,async()=>await this._useSession(async t=>{var e,n;let{data:{session:i},error:r}=t;if(r)return{data:null,error:r};if(!i)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};let a=this._decodeJWT(i.access_token),o=null;a.aal&&(o=a.aal);let l=o;((n=(e=i.user.factors)===null||e===void 0?void 0:e.filter(u=>u.status==="verified"))!==null&&n!==void 0?n:[]).length>0&&(l="aal2");let h=a.amr||[];return{data:{currentLevel:o,nextLevel:l,currentAuthenticationMethods:h},error:null}}))}};ys.nextInstanceID=0;var DM=ys,sd=DM;var Xl=class extends sd{constructor(t){super(t)}};var UM=function(s,t,e,n){function i(r){return r instanceof e?r:new e(function(a){a(r)})}return new(e||(e=Promise))(function(r,a){function o(h){try{c(n.next(h))}catch(u){a(u)}}function l(h){try{c(n.throw(h))}catch(u){a(u)}}function c(h){h.done?r(h.value):i(h.value).then(o,l)}c((n=n.apply(s,t||[])).next())})},Ha=class{constructor(t,e,n){var i,r,a;if(this.supabaseUrl=t,this.supabaseKey=e,!t)throw new Error("supabaseUrl is required.");if(!e)throw new Error("supabaseKey is required.");let o=lm(t);this.realtimeUrl=`${o}/realtime/v1`.replace(/^http/i,"ws"),this.authUrl=`${o}/auth/v1`,this.storageUrl=`${o}/storage/v1`,this.functionsUrl=`${o}/functions/v1`;let l=`sb-${new URL(this.authUrl).hostname.split(".")[0]}-auth-token`,c={db:sm,realtime:am,auth:Object.assign(Object.assign({},rm),{storageKey:l}),global:im},h=cm(n??{},c);this.storageKey=(i=h.auth.storageKey)!==null&&i!==void 0?i:"",this.headers=(r=h.global.headers)!==null&&r!==void 0?r:{},h.accessToken?(this.accessToken=h.accessToken,this.auth=new Proxy({},{get:(u,d)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(d)} is not possible`)}})):this.auth=this._initSupabaseAuthClient((a=h.auth)!==null&&a!==void 0?a:{},this.headers,h.global.fetch),this.fetch=om(e,this._getAccessToken.bind(this),h.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({headers:this.headers},h.realtime)),this.rest=new Vp(`${o}/rest/v1`,{headers:this.headers,schema:h.db.schema,fetch:this.fetch}),h.accessToken||this._listenForAuthEvents()}get functions(){return new va(this.functionsUrl,{headers:this.headers,customFetch:this.fetch})}get storage(){return new Ia(this.storageUrl,this.headers,this.fetch)}from(t){return this.rest.from(t)}schema(t){return this.rest.schema(t)}rpc(t,e={},n={}){return this.rest.rpc(t,e,n)}channel(t,e={config:{}}){return this.realtime.channel(t,e)}getChannels(){return this.realtime.getChannels()}removeChannel(t){return this.realtime.removeChannel(t)}removeAllChannels(){return this.realtime.removeAllChannels()}_getAccessToken(){var t,e;return UM(this,void 0,void 0,function*(){if(this.accessToken)return yield this.accessToken();let{data:n}=yield this.auth.getSession();return(e=(t=n.session)===null||t===void 0?void 0:t.access_token)!==null&&e!==void 0?e:null})}_initSupabaseAuthClient({autoRefreshToken:t,persistSession:e,detectSessionInUrl:n,storage:i,storageKey:r,flowType:a,lock:o,debug:l},c,h){var u;let d={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new Xl({url:this.authUrl,headers:Object.assign(Object.assign({},d),c),storageKey:r,autoRefreshToken:t,persistSession:e,detectSessionInUrl:n,storage:i,flowType:a,lock:o,debug:l,fetch:h,hasCustomAuthorizationHeader:(u="Authorization"in this.headers)!==null&&u!==void 0?u:!1})}_initRealtimeClient(t){return new gr(this.realtimeUrl,Object.assign(Object.assign({},t),{params:Object.assign({apikey:this.supabaseKey},t?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((e,n)=>{this._handleTokenChanged(e,"CLIENT",n?.access_token)})}_handleTokenChanged(t,e,n){(t==="TOKEN_REFRESHED"||t==="SIGNED_IN")&&this.changedAccessToken!==n?(this.realtime.setAuth(n??null),this.changedAccessToken=n):t==="SIGNED_OUT"&&(this.realtime.setAuth(this.supabaseKey),e=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}};var Cm=(s,t,e)=>new Ha(s,t,e);var kM="https://oohytthbhuxvvrmjxlzl.supabase.co",OM="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9vaHl0dGhiaHV4dnZybWp4bHpsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAxNTI3OTQsImV4cCI6MjA5NTcyODc5NH0.g1tAPmBxzMulnhsVzNRFsxbntw4BXkpv6wWLuy3DnsE",ql=Cm(kM,OM,{auth:{persistSession:!1,autoRefreshToken:!1},realtime:{params:{eventsPerSecond:40}}}),Ue=Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4),rd=location.hostname==="localhost"&&location.search.includes("mock"),NM={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]},Yl=class{constructor(t,e){this.code=t,this.meta={...e,at:Date.now()},this.handlers={},this.peers=[],this.links=new Map,this.peerFns=[],this.closed=!1}on(t,e){return this.handlers[t]=e,this}onPeers(t){this.peerFns.push(t),t(this.peers)}setPeers(t){this.peers=t.sort((e,n)=>e.at-n.at);for(let e of this.peerFns)e(this.peers)}receive(t){!t||t.f===Ue||t.to&&t.to!==Ue||this.closed||(t.type==="rtc"?this.signal(t.f,t.data):this.handlers[t.type]?.(t.data,t.f))}async open(){if(rd)return this.openMock();let t=this.ch=ql.channel("fbl-room-"+this.code,{config:{broadcast:{self:!1},presence:{key:Ue}}});t.on("broadcast",{event:"m"},e=>this.receive(e.payload)),t.on("presence",{event:"sync"},()=>{let e=t.presenceState();this.setPeers(Object.entries(e).map(([n,i])=>({...i[i.length-1],peer:n})))}),await new Promise((e,n)=>{let i=setTimeout(()=>n(new Error("timeout")),12e3);t.subscribe(r=>{r==="SUBSCRIBED"?(clearTimeout(i),t.track(this.meta).then(e,n)):(r==="CHANNEL_ERROR"||r==="TIMED_OUT")&&(clearTimeout(i),n(new Error(r)))})}),await new Promise(e=>setTimeout(e,900))}async openMock(){let t=this.bc=new BroadcastChannel("fbl-"+this.code),e=new Map([[Ue,{...this.meta,peer:Ue}]]);t.onmessage=n=>{let i=n.data;i.hello||i.here?(e.set(i.peer,{...i.meta,peer:i.peer}),i.hello&&t.postMessage({here:1,peer:Ue,meta:this.meta}),this.setPeers([...e.values()])):i.bye?(e.delete(i.peer),this.setPeers([...e.values()])):this.receive(i)},t.postMessage({hello:1,peer:Ue,meta:this.meta}),await new Promise(n=>setTimeout(n,500)),this.setPeers([...e.values()])}send(t,e,n){if(this.closed)return;let i={f:Ue,to:n,type:t,data:e};rd?this.bc.postMessage(i):this.ch.send({type:"broadcast",event:"m",payload:i}).catch(()=>{})}link(t){let e=this.links.get(t);if(e)return e;if(typeof RTCPeerConnection>"u")return null;let n=new RTCPeerConnection(NM);return e={pc:n,dc:null,queue:[]},n.onicecandidate=i=>i.candidate&&this.send("rtc",{c:i.candidate.toJSON()},t),n.ondatachannel=i=>this.wire(t,e,i.channel),this.links.set(t,e),e}wire(t,e,n){e.dc=n,n.onmessage=i=>{try{let r=JSON.parse(i.data);this.handlers[r.type]?.(r.data,t)}catch{}}}async connect(t){let e=this.link(t);if(!(!e||e.dc))try{this.wire(t,e,e.pc.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await e.pc.setLocalDescription(await e.pc.createOffer()),this.send("rtc",{d:e.pc.localDescription.toJSON()},t)}catch{}}async signal(t,e){let n=this.link(t);if(n)try{if(e.d){await n.pc.setRemoteDescription(e.d);for(let i of n.queue.splice(0))await n.pc.addIceCandidate(i);e.d.type==="offer"&&(await n.pc.setLocalDescription(await n.pc.createAnswer()),this.send("rtc",{d:n.pc.localDescription.toJSON()},t))}else e.c&&(n.pc.remoteDescription?await n.pc.addIceCandidate(e.c):n.queue.push(e.c))}catch{}}direct(t){return this.links.get(t)?.dc?.readyState==="open"}sendDirect(t,e,n){let i=this.links.get(t)?.dc;if(!(i?.readyState!=="open"||i.bufferedAmount>64e3))try{i.send(JSON.stringify({type:e,data:n}))}catch{}}close(){if(!this.closed){this.closed=!0;for(let t of this.links.values())t.pc.close();this.links.clear(),rd?(this.bc.postMessage({bye:1,peer:Ue}),this.bc.close()):this.ch&&ql.removeChannel(this.ch)}}};var jl=s=>{try{return localStorage.getItem(s)}catch{return null}},Va=(s,t)=>{try{t==null?localStorage.removeItem(s):localStorage.setItem(s,t)}catch{}},qn=jl("fbl_token")||(jl("fbl_out")?null:jl("trgh_token")),de=null;async function Jl(s,t={}){let e=await ql.rpc(s,t);if(e.error)throw e.error;return e.data}var je=(s,t={})=>Jl(s,{p_token:qn,...t});async function Im(){if(!qn)return null;try{let s=await Jl("tr_me",{p_token:qn});s?.id?de={id:s.id,username:s.username}:(qn=null,Va("fbl_token",null))}catch{}return de}async function Pm(s,t,e){let n=await Jl(s==="register"?"tr_register":"tr_login",{p_username:t,p_password:e});return qn=n.token,de={id:n.id,username:n.username},Va("fbl_token",qn),Va("fbl_out",null),de}async function Lm(){try{qn&&qn!==jl("trgh_token")&&await Jl("tr_logout",{p_token:qn})}catch{}qn=null,de=null,Va("fbl_token",null),Va("fbl_out","1")}function ki(s){let t=String(s?.message||s||""),e={username_taken:"ชื่อนี้มีคนใช้แล้ว ลองชื่ออื่น",bad_username:"ชื่อผู้ใช้ต้องมี 3–20 ตัว ใช้ไทย อังกฤษ ตัวเลข และ _",bad_password:"รหัสผ่านต้องมีอย่างน้อย 4 ตัว",bad_login:"ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง",not_logged_in:"กรุณาเข้าสู่ระบบก่อน",not_found:"ไม่พบรหัสนี้",already_started:"รายการนี้เริ่มแข่งแล้ว เข้าเพิ่มไม่ได้",full:"รายการนี้เต็มแล้ว",not_allowed:"ไม่มีสิทธิ์ทำรายการนี้",need_players:"ต้องมีอย่างน้อย 2 ทีม",already_played:"คู่นี้บันทึกผลไปแล้ว"};for(let n in e)if(t.includes(n))return e[n];return"ติดต่อเซิร์ฟเวอร์ไม่ได้ ลองใหม่อีกครั้ง"}var ad=class{constructor(t){this.r=new tr({canvas:t,antialias:!0,alpha:!0}),this.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),this.r.setSize(t.clientWidth||200,t.clientHeight||260,!1),this.scene=new er,this.cam=new ke(30,(t.clientWidth||200)/(t.clientHeight||260),.1,50),this.cam.position.set(0,1.25,4.6),this.cam.lookAt(0,.98,0),this.scene.add(new rr("#ffffff","#445566",1.9));let e=new is("#ffffff",1.5);e.position.set(2,3,4),this.scene.add(e),this.angle=.35,this.t=0;let n=null;t.addEventListener("pointerdown",a=>{n=a.clientX,t.setPointerCapture(a.pointerId)}),t.addEventListener("pointermove",a=>{n!=null&&(this.angle+=(a.clientX-n)*.012,n=a.clientX)}),t.addEventListener("pointerup",()=>n=null);let i=performance.now(),r=a=>{this.raf=requestAnimationFrame(r);let o=Math.min(.05,(a-i)/1e3);i=a,this.t+=o,this.m&&(this.m.root.rotation.y=this.angle,vl(this.m,0,0,0,o,{t:this.t})),this.r.render(this.scene,this.cam)};this.raf=requestAnimationFrame(r)}show(t,e,n,i){this.m&&(this.scene.remove(this.m.root),cr(this.m));let r=document.createElement("canvas");r.width=r.height=96,Dr(r.getContext("2d"),n,96),this.m=_l(t,e,{gk:i,crest:r}),this.scene.add(this.m.root)}dispose(){cancelAnimationFrame(this.raf),this.m&&cr(this.m),this.r.dispose(),this.r.forceContextLoss()}};function Dm(s,t,{onSave:e,onBack:n}){let i=En(t),r="team",a="kit",o=0,l=null,c=null,h=oe.get("setup",{}).format||"eleven",u=!1,d=b=>s.querySelector(b),p=(b,M,C)=>`<div class="chips">${b.map(([L,U])=>`<button class="chip ${M===L?"on":""}" data-${C}="${L}">${U}</button>`).join("")}</div>`,m=(b,M,C)=>`<label class="color">${b}<input type="color" value="${M}" data-${C}></label>`,_=()=>{u=!0;let b=d("[data-save]");b&&(b.textContent="บันทึกทีม",b.disabled=!1)},g=()=>{c?.dispose(),c=null};function f(b,M){g();let C=s.scrollTop;s.innerHTML=`<div class="page wide">
      <header><button class="btn ghost" data-back>‹ กลับ</button><h1>จัดทีมของฉัน</h1><button class="btn main" data-save ${u?"":"disabled"}>${u?"บันทึกทีม":"บันทึกแล้ว"}</button></header>
      <nav class="tabs">${[["team","ทีม"],["crest","ตราสโมสร"],["kit","ชุดแข่ง"],["players","นักเตะ"]].map(([L,U])=>`<button class="${r===L?"on":""}" data-tab="${L}">${U}</button>`).join("")}</nav>
      <div class="editor ${M?"split":""}">${M?'<div class="preview"><canvas></canvas><small>ลากเพื่อหมุนตัว</small></div>':""}<div class="fields">${b}</div></div></div>`,s.scrollTop=C,d("[data-back]").onclick=()=>{u&&x(),g(),n()},d("[data-save]").onclick=x,s.querySelectorAll("[data-tab]").forEach(L=>L.onclick=()=>{r=L.dataset.tab,l=null,s.scrollTop=0,A()}),M&&(c=new ad(d(".preview canvas")))}function x(){i=En(i),u=!1,e(i);let b=d("[data-save]");b&&(b.textContent="บันทึกแล้ว",b.disabled=!0)}let y=()=>{let b=r==="players"?o:i.lineup[a==="gk"?0:xe[h].n-1],M=r==="players"?i.lineup[0]===o:a==="gk";c?.show(i.players[b],r==="players"?M?i.gk:i.kit:i[a],i.crest,M)};function v(){f(`
      <label>ชื่อทีม (ภาษาไทยหรืออังกฤษ)<input type="text" maxlength="28" value="${Ft(i.name)}" data-f="name"></label>
      <label>ชื่อภาษาอังกฤษ<input type="text" maxlength="28" value="${Ft(i.en)}" data-f="en"></label>
      <label>ชื่อย่อบนแถบสกอร์ (ไม่เกิน 4 ตัว)<input type="text" maxlength="4" value="${Ft(i.code)}" data-f="code"></label>
      ${Object.entries(xe).map(([b,M])=>`<h3>แผนการเล่น ${M.name}</h3>${p(Object.keys(zi[b]).map(C=>[C,C]),i.formation[b],"form-"+b)}`).join("")}`),s.querySelectorAll("[data-f]").forEach(b=>b.oninput=()=>{i[b.dataset.f]=b.value,_()});for(let b of Object.keys(xe))s.querySelectorAll(`[data-form-${b}]`).forEach(M=>M.onclick=()=>{i.formation[b]=M.getAttribute(`data-form-${b}`),_(),A()})}function E(){let b=i.crest;f(`<div class="crestbig"><img src="${Fe(b,192)}" alt="ตราสโมสร"></div>
      <h3>รูปทรง</h3>${p(Cr,b.shape,"shape")}
      <h3>ลวดลาย</h3>${p(Ir,b.pattern,"pat")}
      <h3>สัญลักษณ์</h3>${p(Pr,b.icon,"icon")}
      <div class="colors">${m("สีหลัก",b.c1,"c1")}${m("สีรอง",b.c2,"c2")}</div>
      <label>ตัวอักษรบนตรา (ไม่เกิน 4 ตัว)<input type="text" maxlength="4" value="${Ft(b.text)}" data-text></label>`);let M=()=>d(".crestbig img").src=Fe(i.crest,192);for(let[C,L]of[["shape","shape"],["pat","pattern"],["icon","icon"]])s.querySelectorAll(`[data-${C}]`).forEach(U=>U.onclick=()=>{b[L]=U.getAttribute("data-"+C),_(),A()});for(let C of["c1","c2"])d(`[data-${C}]`).oninput=L=>{b[C]=L.target.value,_(),M()};d("[data-text]").oninput=C=>{b.text=C.target.value,_(),M()}}function T(){let b=i[a];f(`${p([["kit","ชุดเหย้า"],["away","ชุดเยือน"],["gk","ผู้รักษาประตู"]],a,"which")}
      <h3>ชุดสำเร็จรูป</h3><div class="presets">${cn.map(([C,L],U)=>`<button data-preset="${U}"><i style="background:linear-gradient(90deg,${L.shirt} 55%,${L.alt} 55%)"></i><u style="background:${L.shorts}"></u><span>${C}</span></button>`).join("")}</div>
      <h3>ปรับแต่งเอง</h3>${p(ec,b.pattern,"kp")}
      <div class="colors">${m("สีเสื้อ",b.shirt,"kc-shirt")}${m("สีลาย",b.alt,"kc-alt")}${m("กางเกง",b.shorts,"kc-shorts")}${m("ถุงเท้า",b.socks,"kc-socks")}${m("เบอร์/ชื่อ",b.number,"kc-number")}</div>`,!0),y(),s.querySelectorAll("[data-which]").forEach(C=>C.onclick=()=>{a=C.dataset.which,A()}),s.querySelectorAll("[data-preset]").forEach(C=>C.onclick=()=>{i[a]={...cn[+C.dataset.preset][1]},_(),A()}),s.querySelectorAll("[data-kp]").forEach(C=>C.onclick=()=>{b.pattern=C.dataset.kp,_(),A()});let M;for(let C of["shirt","alt","shorts","socks","number"])d(`[data-kc-${C}]`).oninput=L=>{b[C]=L.target.value,_(),clearTimeout(M),M=setTimeout(y,120)}}function I(){let b=xe[h].n,M=i.players[o];f(`<p class="muted">เลือกรูปแบบเพื่อดูว่าใครเป็นตัวจริง</p>${p(Object.entries(xe).map(([L,U])=>[L,U.name]),h,"fmt")}
      <div class="squad">${i.lineup.map((L,U)=>{let V=i.players[L];return`<button class="pl ${L===o?"sel":""} ${U<b?"start":""}" data-pl="${L}"><b>${V.num}</b><span>${Ft(V.name)}</span><small>${U<b?zi[h][i.formation[h]][U][2]:"สำรอง"}</small></button>`}).join("")}</div>
      <div class="card sub" id="pedit">
        <div class="row between"><h3>แก้ไขนักเตะ</h3><button class="btn small ${l!=null?"main":""}" data-swap>${l!=null?"แตะคนที่จะสลับด้วย":"⇅ สลับตำแหน่ง"}</button></div>
        <label>ชื่อ (ไทยหรืออังกฤษ)<input type="text" maxlength="24" value="${Ft(M.name)}" data-name></label>
        <label>เบอร์เสื้อ (0–99)<input type="number" min="0" max="99" value="${M.num}" data-num></label>
        <h3>ตำแหน่งถนัด</h3>${p(tc.map(L=>[L,L]),M.pos,"pos")}
        <h3>สีผิว</h3><div class="sw">${Bi.map((L,U)=>`<button class="${M.skin===U?"on":""}" style="background:${L}" data-skin="${U}" aria-label="สีผิว ${U+1}"></button>`).join("")}</div>
        <h3>ทรงผม</h3>${p(Ar,M.hair,"hair")}
        <h3>สีผม</h3><div class="sw">${Rr.map((L,U)=>`<button class="${M.hairColor===U?"on":""}" style="background:${L}" data-hc="${U}" aria-label="สีผม ${U+1}"></button>`).join("")}</div>
        <label class="slider">ความสูง <input type="range" min="0.88" max="1.14" step="0.01" value="${M.height}" data-height></label>
        <label class="slider">รูปร่าง (ผอม–ใหญ่) <input type="range" min="0.84" max="1.3" step="0.01" value="${M.build}" data-build></label>
      </div>`,!0),y(),s.querySelectorAll("[data-fmt]").forEach(L=>L.onclick=()=>{h=L.dataset.fmt,A()}),s.querySelectorAll("[data-pl]").forEach(L=>L.onclick=()=>{let U=+L.dataset.pl;if(l!=null&&l!==U){let V=i.lineup.indexOf(l),j=i.lineup.indexOf(U);[i.lineup[V],i.lineup[j]]=[i.lineup[j],i.lineup[V]],o=l,l=null,_()}else o=U,l=null;A()}),d("[data-swap]").onclick=()=>{l=l==null?o:null,A()},d("[data-name]").oninput=L=>{M.name=L.target.value,_()},d("[data-name]").onchange=()=>A(),d("[data-num]").onchange=L=>{M.num=Math.max(0,Math.min(99,Math.round(+L.target.value||0))),_(),A()};let C=(L,U,V)=>s.querySelectorAll(`[data-${L}]`).forEach(j=>j.onclick=()=>{M[U]=V(j.getAttribute("data-"+L)),_(),A()});C("pos","pos",String),C("skin","skin",Number),C("hair","hair",String),C("hc","hairColor",Number);for(let L of["height","build"])d(`[data-${L}]`).onchange=U=>{M[L]=+U.target.value,_(),y()}}function A(){({team:v,crest:E,kit:T,players:I})[r]()}return A(),g}var Um=s=>{for(let t=s.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[s[t],s[e]]=[s[e],s[t]]}return s};function zM(s,t=1){let e=[...s];e.length%2&&e.push(null);let n=e.length,i=[];for(let r=0;r<t;r++){let a=[...e];for(let o=0;o<n-1;o++){for(let l=0;l<n/2;l++){let c=a[l],h=a[n-1-l];!c||!h||((o+r+(l===0?o:0))%2&&([c,h]=[h,c]),i.push({slot:i.length,round:r*(n-1)+o+1,home:c,away:h,next_slot:null,next_side:null}))}a.splice(1,0,a.pop())}}return i}function BM(s){let t=Um([...s]),e=2;for(;e<t.length;)e*=2;let n=e-t.length,i=[],r=0;for(let c=0;c<e/2;c++)i.push(c<n?[t[r++],null]:[t[r++],t[r++]]);let a=[];for(let c=e/2;c>=1;c/=2)a.push(Array.from({length:c},()=>({home:null,away:null})));i.forEach(([c,h],u)=>{h?(a[0][u].home=c,a[0][u].away=h):(a[0][u].skip=!0,a[1][Math.floor(u/2)][u%2?"away":"home"]=c)});let o=[],l=0;return a.forEach(c=>c.forEach(h=>h.slot=l++)),a.forEach((c,h)=>c.forEach((u,d)=>{if(u.skip)return;let p=a[h+1]?.[Math.floor(d/2)];o.push({slot:u.slot,round:h+1,home:u.home,away:u.away,next_slot:p?p.slot:null,next_side:p?d%2:null})})),o}function HM(s,t){let e=new Map(s.map(n=>[n.id,{m:n,p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0}]));for(let n of t){if(!n.played)continue;let i=e.get(n.home),r=e.get(n.away);!i||!r||(i.p++,r.p++,i.gf+=n.hs,i.ga+=n.as,r.gf+=n.as,r.ga+=n.hs,n.hs>n.as?(i.w++,r.l++,i.pts+=3):n.hs<n.as?(r.w++,i.l++,r.pts+=3):(i.d++,r.d++,i.pts++,r.pts++))}return[...e.values()].sort((n,i)=>i.pts-n.pts||i.gf-i.ga-(n.gf-n.ga)||i.gf-n.gf||n.m.username.localeCompare(i.m.username,"th"))}var od=s=>Fe(En({...Lr(),crest:s?.crest||{shape:"round",c1:"#64748b",c2:"#94a3b8",pattern:"halves",icon:"ball",text:""}}).crest,64),VM=s=>{if(!s)return"";let t=new Date(s);return new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,16)},GM=s=>s?new Date(s).toLocaleString("th-TH",{dateStyle:"medium",timeStyle:"short"}):"ยังไม่นัดวัน";function km(s,{onBack:t,onOpen:e}){s.innerHTML=`<div class="page"><header><button class="btn ghost" data-back>‹ กลับ</button><h1>ลีก / บอลถ้วย</h1></header>
    <div class="card"><h3>รายการของฉัน</h3><div data-list class="muted">กำลังโหลด…</div></div>
    <div class="card"><h3>เข้าร่วมด้วยรหัส</h3><div class="row"><input type="text" data-code maxlength="6" placeholder="รหัส 6 ตัว" autocapitalize="characters"><button class="btn main" data-join>เข้าร่วม</button></div></div>
    <div class="card"><h3>สร้างรายการใหม่</h3><label>ชื่อรายการ<input type="text" maxlength="40" data-name value="ถ้วยเพื่อนซี้"></label>
      <label>ประเภท<select data-kind><option value="league">ลีกเก็บคะแนน (พบกันหมด)</option><option value="cup">บอลถ้วยแพ้คัดออก (เสมอตัดสินจุดโทษ)</option></select></label>
      <label>รูปแบบสนาม<select data-format>${Object.entries(xe).map(([r,a])=>`<option value="${r}">${a.name}</option>`).join("")}</select></label>
      <button class="btn main" data-create>สร้าง</button></div>
    <p class="err" data-err></p></div>`;let n=r=>s.querySelector(r),i=r=>n("[data-err]").textContent=ki(r);n("[data-back]").onclick=t,je("fb_comp_list").then(r=>{let a=n("[data-list]");a&&(a.className="list",a.innerHTML=r.length?r.map(o=>`<button data-open="${o.code}"><b>${Ft(o.name)}</b><small>${o.kind==="cup"?"บอลถ้วย":"ลีก"} · ${xe[o.format].name} · ${o.members} ทีม${o.started?"":" · รอเริ่ม"}</small></button>`).join(""):'<p class="muted">ยังไม่มีรายการ</p>',a.querySelectorAll("[data-open]").forEach(o=>o.onclick=()=>e(o.dataset.open)))}).catch(i),n("[data-join]").onclick=()=>je("fb_comp_join",{p_code:n("[data-code]").value}).then(e).catch(i),n("[data-create]").onclick=()=>je("fb_comp_create",{p_name:n("[data-name]").value,p_kind:n("[data-kind]").value,p_format:n("[data-format]").value}).then(e).catch(i)}function Om(s,t,{onBack:e,onPlay:n}){let i=null,r="",a=u=>s.querySelector(u),o=()=>je("fb_comp_get",{p_code:t}).then(u=>{i=u,h()}).catch(u=>{s.innerHTML=`<div class="page"><header><button class="btn ghost" data-back>‹ กลับ</button></header><p class="err">${ki(u)}</p></div>`,a("[data-back]").onclick=e}),l=u=>{r=ki(u),h()};function c(u,d){let p=d.get(u.home),m=d.get(u.away),_=de&&(u.home===de.id||u.away===de.id),g=de?.id===i.owner,f=y=>y?`<img src="${od(y)}" alt=""><span>${Ft(y.team||y.username)}<small>${Ft(y.username)}</small></span>`:'<span class="muted">รอผู้ชนะ</span>',x=u.hp!=null&&u.hp+u.ap>0?`<small>จุดโทษ ${u.hp}-${u.ap}</small>`:"";return`<div class="fx ${_?"mine":""}"><div class="vs"><div>${f(p)}</div><strong>${u.played?`${u.hs} - ${u.as}${x}`:"พบ"}</strong><div class="r">${f(m)}</div></div>
      ${u.played?g&&i.kind==="league"?`<div class="row end"><button class="btn small" data-reset="${u.id}">ล้างผล</button></div>`:"":`<div class="row between"><span class="muted">🗓 ${GM(u.at)}</span>
        ${p&&m&&(_||g)?`<input type="datetime-local" value="${VM(u.at)}" data-at="${u.id}" aria-label="ตั้งวันแข่ง">`:""}
        ${p&&m&&_?`<button class="btn main small" data-play="${u.id}">เข้าสนาม</button>`:""}</div>`}</div>`}function h(){let u=i,d=new Map(u.members.map(E=>[E.id,E])),p=de?.id===u.owner,m=[...new Set(u.fixtures.map(E=>E.round))].sort((E,T)=>E-T),_=m.length?m[m.length-1]:0,g=E=>u.kind==="cup"?E===_?"รอบชิงชนะเลิศ":E===_-1?"รอบรองชนะเลิศ":`รอบที่ ${E}`:`นัดที่ ${E}`,f=u.kind==="cup"?u.fixtures.find(E=>E.round===_&&E.played):null,x=f?d.get(f.hs>f.as||f.hs===f.as&&f.hp>f.ap?f.home:f.away):null;s.innerHTML=`<div class="page"><header><button class="btn ghost" data-back>‹ กลับ</button><h1>${Ft(u.name)}</h1><button class="btn ghost" data-reload>↻</button></header>
      <div class="card"><div class="row between"><span>รหัสเข้าร่วม <b class="code">${u.code}</b></span><button class="btn small" data-copy>คัดลอกลิงก์ชวนเพื่อน</button></div>
        <p class="muted">${u.kind==="cup"?"บอลถ้วย":"ลีกเก็บคะแนน"} · ${xe[u.format].name}</p></div>
      ${x?`<div class="card champ">🏆 แชมป์: ${Ft(x.team||x.username)}</div>`:""}
      ${u.started?"":`<div class="card"><h3>ทีมที่เข้าร่วม (${u.members.length}/16)</h3><div class="list">${u.members.map(E=>`<div class="mem"><img src="${od(E)}" alt=""><b>${Ft(E.team||"ยังไม่ได้บันทึกทีม")}</b><small>${Ft(E.username)}</small></div>`).join("")}</div>
        ${p?`${u.kind==="league"?'<label>จำนวนเลก<select data-legs><option value="1">พบกันครั้งเดียว</option><option value="2">เหย้า-เยือน</option></select></label>':""}<button class="btn main" data-start ${u.members.length<2?"disabled":""}>ปิดรับสมัครและจัดตารางแข่ง</button>`:'<p class="muted">รอผู้สร้างรายการกดเริ่ม</p>'}</div>`}
      ${u.started&&u.kind==="league"?`<div class="card scroll"><h3>ตารางคะแนน</h3><table><tr><th>#</th><th>ทีม</th><th>แข่ง</th><th>ช</th><th>ส</th><th>พ</th><th>ได้-เสีย</th><th>แต้ม</th></tr>
        ${HM(u.members,u.fixtures).map((E,T)=>`<tr class="${E.m.id===de?.id?"mine":""}"><td>${T+1}</td><td class="tm"><img src="${od(E.m)}" alt="">${Ft(E.m.team||E.m.username)}</td><td>${E.p}</td><td>${E.w}</td><td>${E.d}</td><td>${E.l}</td><td>${E.gf}-${E.ga}</td><td><b>${E.pts}</b></td></tr>`).join("")}</table></div>`:""}
      ${m.map(E=>`<div class="card"><h3>${g(E)}</h3>${u.fixtures.filter(T=>T.round===E).map(T=>c(T,d)).join("")}</div>`).join("")}
      <p class="err">${Ft(r)}</p>
      ${p?'<button class="btn danger" data-del>ลบรายการนี้</button>':""}</div>`,r="",a("[data-back]").onclick=e,a("[data-reload]").onclick=o,a("[data-copy]").onclick=E=>{let T=`${location.origin}${location.pathname}?comp=${u.code}`;navigator.clipboard?.writeText(T).then(()=>E.target.textContent="คัดลอกแล้ว",()=>prompt("คัดลอกลิงก์นี้",T))};let y=a("[data-start]");y&&(y.onclick=()=>{y.disabled=!0;let E=u.members.map(I=>I.id),T=u.kind==="cup"?BM(E):zM(Um(E),+(a("[data-legs]")?.value||1));je("fb_comp_start",{p_code:u.code,p_fixtures:T}).then(o).catch(l)}),s.querySelectorAll("[data-at]").forEach(E=>E.onchange=()=>je("fb_fixture_schedule",{p_fixture:E.dataset.at,p_at:E.value?new Date(E.value).toISOString():null}).then(o).catch(l)),s.querySelectorAll("[data-reset]").forEach(E=>E.onclick=()=>{confirm("ล้างผลคู่นี้เพื่อแข่งใหม่?")&&je("fb_fixture_reset",{p_fixture:E.dataset.reset}).then(o).catch(l)}),s.querySelectorAll("[data-play]").forEach(E=>E.onclick=()=>{let T=u.fixtures.find(I=>I.id===E.dataset.play);n(T,u)});let v=a("[data-del]");v&&(v.onclick=()=>{confirm(`ลบ "${u.name}" และผลแข่งทั้งหมด?`)&&je("fb_comp_delete",{p_code:u.code}).then(e).catch(l)})}s.innerHTML='<div class="page"><p class="muted">กำลังโหลด…</p></div>',o()}var Ge=document.getElementById("app"),ld=document.getElementById("match");oe.get("team",null)||oe.set("team",{team:Ad(),at:0});var an=En(oe.get("team",null)?.team),Wa=null,Je=null,di=null,Fm=null,WM={format:"eleven",halfLen:180,difficulty:"normal",stadium:"metro",weather:"sunny",pattern:"vertical",mode:"match"},zm=()=>({...WM,...oe.get("setup",{})}),$M=s=>oe.set("setup",s);function Ln(s){return Wa?.(),Wa=null,Ge.innerHTML=s,Ge.hidden=!1,Ge.scrollTop=0,t=>Ge.querySelector(t)}function Oi(){di?.close(),di=null,Fm=null}var Kl=()=>de?.username||oe.get("nick","")||"";async function Bm(){if(de)try{let s=await je("fb_get_team"),t=oe.get("team",null);s?.team&&(!t||s.at>t.at||t.owner!==de.id)?(an=En(s.team),oe.set("team",{team:an,at:s.at,owner:de.id})):t&&await je("fb_save_team",{p_team:an})}catch{}}function XM(s){an=s,oe.set("team",{team:an,at:Date.now(),owner:de?.id}),de&&je("fb_save_team",{p_team:an}).catch(()=>{})}function We(s=""){Oi(),history.replaceState(null,"",location.pathname+(location.search.includes("mock")?"?mock":""));let t=de,e=Ln(`<div class="page home">
    <div class="hero"><img src="${Fe(an.crest,192)}" alt=""><h1>ลีซอ <em>ฟุตบอลลีก</em></h1><p>${Ft(an.name)}</p></div>
    ${s?`<p class="note">${Ft(s)}</p>`:""}
    <div class="menu">
      <button class="big" data-go="quick"><b>⚽ เล่นกับคอมพิวเตอร์</b><small>ฝึกมือ หรือเล่นคนเดียว</small></button>
      <button class="big" data-go="create"><b>👥 สร้างห้องแข่ง</b><small>ส่งลิงก์ชวนเพื่อน</small></button>
      <button class="big" data-go="join"><b>🔑 เข้าห้องด้วยรหัส</b><small>มีรหัสจากเพื่อนแล้ว</small></button>
      <button class="big" data-go="comps"><b>🏆 ลีก / บอลถ้วย</b><small>ตารางคะแนนและวันแข่ง</small></button>
      <button class="big" data-go="pens"><b>🥅 ยิงจุดโทษ</b><small>ดวล 5 ลูก</small></button>
      <button class="big" data-go="team"><b>👕 จัดทีมของฉัน</b><small>นักเตะ ชุด ตรา</small></button>
    </div>
    <div class="card account">${t?`<div class="row between"><span>ผู้เล่น <b>${Ft(t.username)}</b></span><button class="btn small" data-out>ออกจากระบบ</button></div>`:`
      <h3>สมัคร / เข้าสู่ระบบ</h3><p class="muted">ใช้บัญชีเดียวกับ Turbo Rush ได้ จำเป็นสำหรับลีกและบอลถ้วย</p>
      <input type="text" data-u placeholder="ชื่อผู้ใช้" autocomplete="username" maxlength="20"><input type="password" data-p placeholder="รหัสผ่าน (4 ตัวขึ้นไป)" autocomplete="current-password">
      <div class="row"><button class="btn main" data-auth="login">เข้าสู่ระบบ</button><button class="btn" data-auth="register">สมัครใหม่</button></div><p class="err" data-err></p>`}</div>
    <button class="btn ghost" data-sound>เสียง: ${dr()?"เปิด":"ปิด"}</button>
  </div>`);Ge.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>{Pi(),{quick:()=>cd("match"),pens:()=>cd("shootout"),create:jM,join:JM,team:qM,comps:Hm}[n.dataset.go]()}),e("[data-sound]").onclick=()=>{Sl(!dr()),We(s)},t?e("[data-out]").onclick=async()=>{await Lm(),We()}:Ge.querySelectorAll("[data-auth]").forEach(n=>n.onclick=async()=>{n.disabled=!0;try{await Pm(n.dataset.auth,e("[data-u]").value.trim(),e("[data-p]").value),await Bm(),We()}catch(i){e("[data-err]").textContent=ki(i),n.disabled=!1}})}function qM(){Ln(""),Wa=Dm(Ge,an,{onSave:XM,onBack:()=>We()})}function Hm(){if(!de)return We("สมัครหรือเข้าสู่ระบบก่อน จึงจะใช้ลีกและบอลถ้วยได้ (อยู่ด้านล่าง)");Oi(),Ln(""),km(Ge,{onBack:()=>We(),onOpen:Ga})}function Ga(s){Oi(),Ln(""),Om(Ge,s,{onBack:Hm,onPlay:KM})}function Vm(s,{format:t=!0,ai:e=!0,mode:n=!1}={}){let i=(a,o,l)=>`<div class="chips">${a.map(([c,h])=>`<button class="chip ${String(o)===String(c)?"on":""}" data-opt="${l}" data-val="${c}">${h}</button>`).join("")}</div>`,r=oe.get("camera",{mode:"tv",zoom:1,tall:1});return`${n?`<h3>ประเภท</h3>${i([["match","แข่งเต็มเกม"],["shootout","ยิงจุดโทษ"]],s.mode,"mode")}`:""}
    ${t?`<h3>รูปแบบ</h3>${i(Object.entries(xe).map(([a,o])=>[a,o.name]),s.format,"format")}`:""}
    ${s.mode==="shootout"?"":`<h3>เวลาครึ่งละ (เวลาจริง)</h3>${i([[120,"2 นาที"],[180,"3 นาที"],[300,"5 นาที"],[420,"7 นาที"]],s.halfLen,"halfLen")}`}
    ${e?`<h3>ฝีมือคอมพิวเตอร์</h3>${i(Ed,s.difficulty,"difficulty")}`:""}
    <h3>สนามแข่ง</h3><div class="stadiums">${Ms.map(a=>`<button class="${s.stadium===a.id?"on":""}" data-opt="stadium" data-val="${a.id}" style="--sky:${a.sky};--seat:${a.seats}"><i></i><b>${a.name}</b><small>${a.desc}</small></button>`).join("")}</div>
    <h3>สภาพอากาศ</h3>${i(Sd,s.weather,"weather")}
    <h3>ลายพื้นสนาม</h3>${i(wd,s.pattern,"pattern")}
    <h3>มุมกล้อง</h3>${i(ja,r.mode,"camera")}`}function Gm(s,t){Ge.querySelectorAll("[data-opt]").forEach(e=>e.onclick=()=>{let n=e.dataset.opt,i=e.dataset.val;n==="camera"?oe.set("camera",{...oe.get("camera",{zoom:1,tall:1}),mode:i}):s[n]=n==="halfLen"?+i:i,$M(s);let r=Ge.scrollTop;t(),Ge.scrollTop=r})}function cd(s){let t={...zm(),mode:s},e=nc(),n=()=>{let i=Ln(`<div class="page"><header><button class="btn ghost" data-back>‹ กลับ</button><h1>${s==="shootout"?"ยิงจุดโทษ":"เล่นกับคอมพิวเตอร์"}</h1></header>
      <div class="card matchup"><div><img src="${Fe(an.crest)}" alt=""><b>${Ft(an.name)}</b></div><strong>VS</strong><div><img src="${Fe(e.crest)}" alt=""><b>${Ft(e.name)}</b></div></div>
      <div class="card">${Vm(t)}</div><button class="btn main xl sticky" data-start>ลงสนาม</button></div>`);i("[data-back]").onclick=()=>We(),Gm(t,n),i("[data-start]").onclick=()=>Wm("local",{...t,mode:s,teams:[an,e],humans:[{id:Ue,side:0}],cup:s==="shootout"},{onExit:()=>cd(s)})};n()}function Wm(s,t,e){Wa?.(),Wa=null,Ge.hidden=!0,Ge.innerHTML="",ld.hidden=!1,document.body.classList.add("playing");try{matchMedia("(pointer: coarse)").matches&&document.documentElement.requestFullscreen?.().then(()=>Ln.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}catch{}let n=i=>{Je=null,ld.hidden=!0,document.body.classList.remove("playing"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),e.onExit(i)};try{Je=new El({root:ld,role:s,cfg:t,me:Ue,room:e.room,hostPeer:e.hostPeer,onExit:n,onResult:e.onResult})}catch(i){console.error(i),n(),We("เครื่องนี้เปิดกราฟิก 3 มิติไม่ได้ ลองปิดแอปอื่นแล้วเปิดหน้าใหม่")}}var Nm="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",YM=()=>Array.from({length:5},()=>Nm[Math.floor(Math.random()*Nm.length)]).join("");function hd(s){if(Kl())return s();let t=Ln(`<div class="page"><header><button class="btn ghost" data-back>‹ กลับ</button><h1>ตั้งชื่อผู้เล่น</h1></header>
    <div class="card"><label>ชื่อที่เพื่อนจะเห็น<input type="text" data-nick maxlength="20"></label><button class="btn main" data-ok>ต่อไป</button></div></div>`);t("[data-back]").onclick=()=>We(),t("[data-ok]").onclick=()=>{let e=t("[data-nick]").value.trim();e&&(oe.set("nick",e),Pi(),s())}}function jM(){hd(()=>Zl(YM(),{creator:!0}))}function JM(){let s=Ln(`<div class="page"><header><button class="btn ghost" data-back>‹ กลับ</button><h1>เข้าห้อง</h1></header>
    <div class="card"><label>รหัสห้อง<input type="text" data-code maxlength="5" autocapitalize="characters" placeholder="เช่น K7M2Q"></label><button class="btn main" data-ok>เข้าห้อง</button></div></div>`);s("[data-back]").onclick=()=>We(),s("[data-ok]").onclick=()=>{let t=s("[data-code]").value.trim().toUpperCase();t.length===5&&hd(()=>Zl(t,{}))}}function KM(s,t){let e=s.home===de.id?0:1;Zl("F"+s.id.replace(/-/g,"").slice(0,16),{fixture:s,comp:t,side:e})}async function Zl(s,t){Oi();let{creator:e=!1,fixture:n=null,comp:i=null}=t,r=t.side??(e?0:1);Ln('<div class="page"><p class="muted">กำลังเชื่อมต่อห้อง…</p></div>');let a=new Yl(s,{name:Kl(),creator:e,uid:de?.id||null});di=a;let o=Fm={code:s,fixture:n,comp:i,side:r,creator:e,members:{},state:null,settings:{...zm(),...i?{format:i.format,mode:"match"}:{}},inMatch:!1,error:""},l=()=>n?a.peers.find(f=>f.uid===n.home||f.uid===n.away)?.peer:a.peers.find(f=>f.creator)?.peer,c=()=>l()===Ue,h=()=>a.send("hello",{side:o.side,team:an,name:Kl(),uid:de?.id||null}),u=()=>a.peers.map(f=>f.peer===Ue?{peer:Ue,name:Kl(),side:o.side,team:an,uid:de?.id}:o.members[f.peer]&&{peer:f.peer,...o.members[f.peer]}).filter(Boolean),d=()=>{c()&&(o.state={settings:o.settings,inMatch:o.inMatch,list:u().map(f=>({peer:f.peer,name:f.name,side:f.side,team:f.team.name,crest:f.team.crest}))},a.send("lobby",o.state),g())};a.on("hello",(f,x)=>{if(!f||n&&f.uid!==n.home&&f.uid!==n.away)return;let y=n?f.uid===n.home?0:1:f.side?1:0;o.members[x]={side:y,team:En(f.team),name:String(f.name||"เพื่อน").slice(0,20),uid:f.uid},c()&&(a.connect(x),d())}),a.on("lobby",(f,x)=>{x!==l()||!f?.list||(o.state=f,f.settings&&(o.settings=f.settings),Je||g())}),a.on("start",(f,x)=>{if(x!==l()||Je)return;let y={...f.cfg,teams:f.cfg.teams.map(En)};y.humans.some(v=>v.id===Ue)&&p("guest",y)});function p(f,x){Wm(f,x,{room:a,hostPeer:l(),onResult:n?y=>m(y,f):null,onExit:y=>{if(di===a){if(f==="guest"&&y!=="ended")return Oi(),n?Ga(i.code):We();if(o.inMatch=!1,n&&o.reported)return Oi(),Ga(i.code);g(),f==="host"?d():h()}}})}function m(f,x){let y=f.so?f.so.r.map(E=>E.reduce((T,I)=>T+I,0)):[null,null];setTimeout(()=>je("fb_fixture_result",{p_fixture:n.id,p_hs:f.sc[0],p_as:f.sc[1],p_hp:y[0],p_ap:y[1],p_stats:{home:f.st[0],away:f.st[1]}}).then(()=>{o.reported=!0,Je?.setResultMsg("บันทึกผลลงตารางแล้ว")}).catch(E=>{String(E.message).includes("already_played")?(o.reported=!0,Je?.setResultMsg("บันทึกผลลงตารางแล้ว")):Je?.setResultMsg("บันทึกผลไม่สำเร็จ: "+ki(E))}),x==="host"?0:3500)}function _(){let f=u(),x=o.settings,y=[0,1].map(I=>f.find(A=>A.side===I));if(n&&!(y[0]&&y[1]))return;let v=nc(),E=[y[0]?.team||v,y[1]?.team||v];E[0].code===E[1].code&&(E[1]={...E[1],code:E[1].code.slice(0,3)+"2"});let T={...x,teams:E,code:s,cup:i?i.kind==="cup":!0,mode:x.mode||"match",humans:f.map(I=>({id:I.peer,side:I.side}))};o.inMatch=!0,a.send("start",{cfg:T}),setTimeout(()=>o.inMatch&&a.send("start",{cfg:T}),1200),p("host",T)}function g(){if(Je||di!==a)return;let f=c(),x=f?{settings:o.settings,list:u().map(b=>({peer:b.peer,name:b.name,side:b.side,team:b.team.name,crest:b.team.crest}))}:o.state,y=x?.list||[],v=`${location.origin}${location.pathname}?room=${s}`,E=o.settings,T=b=>`<div class="side"><h3>${n?b?"ทีมเยือน":"ทีมเหย้า":`ฝั่งที่ ${b+1}`}</h3>${y.filter(M=>M.side===b).map(M=>`<div class="mem"><img src="${Fe(En({crest:M.crest}).crest,64)}" alt=""><b>${Ft(M.name)}${M.peer===Ue?" (คุณ)":""}</b><small>${Ft(M.team)}</small></div>`).join("")||`<p class="muted">${n?"รอคู่แข่ง…":"คอมพิวเตอร์"}</p>`}</div>`,I=Ge.scrollTop,A=Ln(`<div class="page"><header><button class="btn ghost" data-back>‹ ออกจากห้อง</button><h1>${n?Ft(i.name):"ห้องแข่ง"}</h1></header>
      ${n?"":`<div class="card center"><p class="muted">รหัสห้อง</p><div class="code xl">${s}</div><button class="btn main" data-copy>คัดลอกลิงก์ชวนเพื่อน</button><p class="muted small">${Ft(v)}</p></div>`}
      <div class="card"><div class="sides">${T(0)}${T(1)}</div>${n?"":'<button class="btn" data-side>ย้ายไปอีกฝั่ง</button><p class="muted">อยู่ฝั่งเดียวกันได้หลายคน ช่วยกันเล่นทีมเดียว โดยใช้ทีมของคนที่เข้าฝั่งนั้นก่อน</p>'}</div>
      ${l()?"":'<div class="card"><p class="err">ยังไม่พบเจ้าของห้อง ตรวจรหัส หรือรอให้เพื่อนเปิดห้องก่อน</p></div>'}
      ${f?`<div class="card">${Vm(E,{format:!i,mode:!i,ai:!n})}</div>
        <button class="btn main xl sticky" data-start ${n&&y.length<2?"disabled":""}>${n&&y.length<2?"รอคู่แข่งเข้าห้อง…":"เริ่มแข่ง"}</button>`:x?`<div class="card center"><p>${E.mode==="shootout"?"ยิงจุดโทษ":xe[E.format]?.name} · ${Ft(Ms.find(b=>b.id===E.stadium)?.name)}</p><p class="muted">${x.inMatch?"กำลังแข่งอยู่ รอแมตช์ถัดไป":"รอเจ้าของห้องกดเริ่ม…"}</p></div>`:""}
    </div>`);Ge.scrollTop=I,A("[data-back]").onclick=()=>{Oi(),n?Ga(i.code):We()},n||(A("[data-copy]").onclick=b=>{let M=b.target;(navigator.share?navigator.share({title:"ลีซอ ฟุตบอลลีก",text:`มาเตะบอลกัน! รหัสห้อง ${s}`,url:v}):navigator.clipboard.writeText(v).then(()=>M.textContent="คัดลอกแล้ว")).catch(()=>{})},A("[data-side]").onclick=()=>{o.side=1-o.side,Pi(),h(),c()?d():g()}),f&&(Gm(o.settings,()=>d()),A("[data-start]").onclick=()=>{Pi(),_()})}a.onPeers(f=>{if(di!==a)return;let x=new Set(f.map(y=>y.peer));for(let y of Object.keys(o.members))x.has(y)||delete o.members[y];if(Je&&Je.role==="host")for(let y of[...Je.sim.humans.keys()])y!==Ue&&!x.has(y)&&(Je.sim.removeHuman(y),Je.toast("เพื่อนหลุดจากเกม คอมพิวเตอร์เล่นแทน"));f.length&&(h(),c()?d():g())});try{if(await a.open(),di!==a)return;h(),c()?d():g(),!n&&!e&&setTimeout(()=>di===a&&!Je&&!l()&&g(),3e3)}catch{di===a&&(Oi(),We("เชื่อมต่อห้องไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่"))}}async function ZM(){let s=new URLSearchParams(location.search);if(Ln('<div class="page"><p class="muted">กำลังโหลด…</p></div>'),await Promise.race([Promise.all([Im().then(Bm),document.fonts?.load("900 40px Kanit","ก").catch(()=>{})]),new Promise(t=>setTimeout(t,3500))]),s.get("room"))return hd(()=>Zl(s.get("room").toUpperCase().slice(0,5),{}));if(s.get("comp"))return de?je("fb_comp_join",{p_code:s.get("comp")}).then(Ga).catch(t=>We(ki(t))):We("สมัครหรือเข้าสู่ระบบก่อน แล้วกด ลีก / บอลถ้วย ใส่รหัส "+s.get("comp").toUpperCase().slice(0,6));We()}addEventListener("pointerdown",()=>Pi(),{once:!0});addEventListener("contextmenu",s=>{document.body.classList.contains("playing")&&s.preventDefault()});window.__fbl={get match(){return Je}};ZM();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
