(function(){const re=document.createElement("link").relList;if(re&&re.supports&&re.supports("modulepreload"))return;for(const ue of document.querySelectorAll('link[rel="modulepreload"]'))he(ue);new MutationObserver(ue=>{for(const de of ue)if(de.type==="childList")for(const Se of de.addedNodes)Se.tagName==="LINK"&&Se.rel==="modulepreload"&&he(Se)}).observe(document,{childList:!0,subtree:!0});function ne(ue){const de={};return ue.integrity&&(de.integrity=ue.integrity),ue.referrerPolicy&&(de.referrerPolicy=ue.referrerPolicy),ue.crossOrigin==="use-credentials"?de.credentials="include":ue.crossOrigin==="anonymous"?de.credentials="omit":de.credentials="same-origin",de}function he(ue){if(ue.ep)return;ue.ep=!0;const de=ne(ue);fetch(ue.href,de)}})();let e=Symbol,t=Array,[l,r,n,s,i,f,o,a,u,c,_]=t.from(t(11),e),h=e.toPrimitive,g=Object.assign,p=globalThis,w=M=>new Map(M),d=w(),I=!1,y=new WeakMap,v=M=>y.get(M),m=(M,re)=>{v(M).t.push(re)},S=M=>{let re={l:M,t:[],i:{}},ne=new Proxy(M,{get(he,ue,de){if(I){let Se=e(),be={o:ne,u:[ue]};return d.set(Se,be),new Proxy({},{get(Ae,Le,xe){return Le===h?()=>Se:(be.u.push(Le),xe)}})}return re.i[ue]?re.i[ue].value:Reflect.get(he,ue,de)},set(he,ue,de,Se){return(re.i[ue]?re.i[ue]._(de):Reflect.set(he,ue,de,Se))&&re.t.map(be=>be(ue,ne)),!0}});return y.set(ne,re),ne},b=(M,re)=>{m(M,(ne,he)=>re(he[ne],ne))},P=(M,re,ne)=>{v(M).i[re]=ne,ne.listen(he=>v(M).t.map(ue=>ue(re,he)))},$=M=>!!v(M),A=new WeakMap,C=M=>j(M.h),x=(M,re)=>re.reduce((ne,he)=>ne[C(he)],M),k=(M,re)=>{let ne=M.get(re);return O(ne)?ne:ne?new E({t:[],p:0,o:ne.o,u:ne.u.map(he=>({h:k(M,he)}))}):re};class E{I=e();m;get S(){return A.get(this)}P(re,ne,he){he.o&&((de,Se)=>{let be=v(de);be.t=be.t.filter(Ae=>Ae!==Se)})(he.o,he.A);let ue=ne.u.slice(0,re);he.C=x(ne.o,ue)[C(he)],he.o=ue.reverse().find(de=>$(de.C))?.C||ne.o,m(he.o,he.A)}k(re,ne){let he=this.S;if(!ne||ne===C(he.u[re])){for(;re<he.u.length;re++)this.P(re,he,he.u[re]);this.M()}}M(){this.S.t.map(re=>re(this.value))}constructor(re){A.set(this,re),re.p==0?re.u.map((ne,he)=>{ne.A=this.k.bind(this,he),O(ne.h)&&ne.h.listen(ue=>ne.A()),this.P(he,re,ne)}):re.p==1?re.S.listen(ne=>this.M()):re.p==2&&re.O.map(ne=>ne.listen(he=>this.M()))}get value(){let re=this.S;return re.p==0?x(re.o,re.u):re.p==1?re.j(re.S.value):re.p==2?re.O.map(ne=>ne.value):void 0}_(re){let ne,he=this.S;return he.p==0?(x(he.o,he.u.slice(0,-1))[C(he.u[he.u.length-1])]=re,!0):!(he.p!=1||!he.T||(ne=he.T(re))===r||(he.S.value=ne,0))}set value(re){this._(re)}[l](){return this.S.O||null}[h](){return I&&d.set(this.I,this),this.I}listen(re){this.S.t.push(re)}zip(...re){return new E({t:[],p:2,O:[this,...re]})}andThen(re,ne){return this.map(he=>{let ue=he?re:ne;return typeof ue=="function"?ue(he):ue})}map(re,ne){return new E({t:[],p:1,S:this,j:re,T:ne})}mapEach(re){return this.map(ne=>t.from(ne).map(re))}}let O=M=>M instanceof E,j=M=>O(M)?M.value:M,T=(M,re,ne)=>{O(M)&&(ne?.(),M.listen(re)),re(j(M))},N=M=>M instanceof Y,R=M=>M instanceof Array,W=M=>M instanceof E,J=()=>{throw Error("dl")},L=w([[c,/\[\s*(?:(?<ns>\*|[-\w\P{ASCII}]*)\|)?(?<nm>[-\w\P{ASCII}]+)\s*(?:(?<op>\W?=)\s*(?<val>.+?)\s*(\s(?<case>[iIsS]))?\s*)?\]/gu],[i,/#(?<nm>[-\w\P{ASCII}]+)/gu],[f,/\.(?<nm>[-\w\P{ASCII}]+)/gu],[n,/\s*,\s*/g],[s,/\s*[\s>+~]\s*/g],[o,/::(?<nm>[-\w\P{ASCII}]+)(?:\((?<arg>¶*)\))?/gu],[a,/:(?<nm>[-\w\P{ASCII}]+)(?:\((?<arg>¶*)\))?/gu],[u,/(?:(?<ns>\*|[-\w\P{ASCII}]*)\|)?\*/gu],[_,/(?:(?<ns>\*|[-\w\P{ASCII}]*)\|)?(?<nm>[-\w\P{ASCII}]+)/gu]]),z=M=>M==a||M==o?RegExp(L.get(M).source.replace("¶","."),"gu"):L.get(M),q=(M,re)=>{let ne=0,he="";for(;re<M.length;re++){let ue=M[re];if(ue=="("?++ne:ue==")"&&--ne,he+=ue,ne===0)return he}return he},B=/(['"])([^\\\n]*?)\1/g,D=M=>{if((M=M.trim())==="")return[];let re=[];M=(M=M.replace(/\\./g,(ue,de)=>(re.push({N:ue,R:de}),"".repeat(ue.length)))).replace(B,(ue,de,Se,be)=>(re.push({N:ue,R:be}),`${de}${"".repeat(Se.length)}${de}`));{let ue,de=0;for(;(ue=M.indexOf("(",de))>-1;){let Se=q(M,ue);re.push({N:Se,R:ue}),M=`${M.substring(0,ue)}(${"¶".repeat(Se.length-2)})${M.substring(ue+Se.length)}`,de=ue+Se.length}}let ne=(ue=>{if(!ue)return[];let de=[ue];for(let[be,Ae]of L.entries())for(let Le=0;Le<de.length;Le++){let xe=de[Le];if(typeof xe!="string")continue;Ae.lastIndex=0;let me=Ae.exec(xe);if(!me)continue;let ve=me.index-1,ye=[],$e=me[0],Pe=xe.slice(0,ve+1);Pe&&ye.push(Pe),ye.push({...me.groups,p:be,W:$e});let Ce=xe.slice(ve+$e.length+1);Ce&&ye.push(Ce),de.splice(Le,1,...ye)}let Se=0;for(let be of de)typeof be=="string"?J():(be.J=[Se,Se+=be.W.length],be.p!=s&&be.p!=n||(be.W=be.W.trim()||" "));return de})(M),he=[];for(let ue of re.reverse())for(let de of ne){let{R:Se,N:be}=ue;if(de.J[0]>Se||Se+be.length>de.J[1])continue;let{W:Ae}=de,Le=Se-de.J[0];de.W=Ae.slice(0,Le)+be+Ae.slice(Le+be.length),de.W!==Ae&&he.push(de)}for(let ue of he){let de=z(ue.p);de||J(),de.lastIndex=0;let Se=de.exec(ue.W);Se||J(),g(ue,Se.groups)}return ne},F=M=>M.map(re=>re.W).join(""),G=(M,...re)=>({L:M,q:re,B:U}),H="dlc",K=()=>[...t(16)].reduce(M=>M+Math.random().toString(36)[2],""),Q=":global(",U=(M,re,ne)=>{let he=D(`:where(.${ne})`),ue=`:where(._${K()} `,de=(be,Ae)=>{for(let Le=0;Le<be.length;Le++){let xe,me,ve,ye=be[Le];if(ye.p==a&&ye.arg){let $e=ye.nm=="global",Pe=de(D(ye.arg),$e||Ae);$e?(xe=Le,me=1,ve=Pe):(ye.arg=F(Pe),ye.W=`:${ye.nm}(${ye.arg})`)}else if(!Ae&&(Le===be.length-1||[s,n].includes(be[Le+1].p))){for(xe=Le;xe>0&&be[xe].p==o;)xe--;xe++,me=0,ve=he}ve&&(be.splice(xe,me,...ve),Le+=ve.length)}return be},Se=be=>[...be].map(Ae=>(Ae.selectorText&&(Ae.selectorText=F(de(D(Ae.selectorText.replaceAll(ue,Q)))).replace(/:scope/g,`.${ne}.${H}`)),Ae.cssRules&&Se(Ae.cssRules),Ae));M.innerText=re.replaceAll(Q,ue),Se(M.sheet.cssRules)},V="dlcss-",X=p.document,Y=p.Node,Z=M=>new Text(M),ee=M=>new Comment(M),te=()=>V+K(),le=()=>!1,se=null,ie=(M,re,ne,he)=>{if(M==null)return[ee()];if(W(M)){let ue=ee("["),de=ee("]"),Se=null;return T(M,be=>{if(Se&&!ue.parentNode)return;let Ae=ie(be,re,ne,M.m);if(Se){let Le=w(Se.map((ye,$e)=>[ye,$e])),xe=Ae.filter(ye=>Le.has(ye)).map(ye=>Le.get(ye)),me=w((ye=>{let $e,Pe=[0],Ce=[],Me=1,Ee=[];for(let Fe in ye){let Re,ke,Oe=1,Te=Me+1;for(;Te>Oe;)Re=Oe+Math.floor((Te-Oe)/2),ye[Pe[Re]]<ye[Fe]?Oe=Re+1:Te=Re;ke=Oe,Ce[Fe]=Pe[ke-1],Pe[ke]=Fe,ke>Me&&(Me=ke)}$e=Pe[Me];for(let Fe=Me-1;Fe>=0;Fe--)Ee[Fe]=ye[$e],$e=Ce[$e];return Ee})(xe).map(ye=>[Se[ye],,])),ve=ue;Ae.map(ye=>{Le.has(ye)&&me.has(ye)||re.insertBefore(ye,ve.nextSibling),ve=ye}),Se.filter(ye=>!Ae.includes(ye)&&ye.parentNode===re).map(ye=>re.removeChild(ye))}Se=Ae}),[ue,...Se,de]}if(N(M)){let ue,de=Se=>{if(ue=Se.classList){let be=[...ue],Ae=be.find(Le=>Le.startsWith(V));if(be.find(Le=>Le==H))return;Ae?he&&Ae!==he&&(ue.remove(Ae),ue.add(he)):ue.add(he||ne),[...Se.childNodes].map(de)}};return(he||ne)&&de(M),[M]}return R(M)?M.flatMap(ue=>ie(ue,re,ne,he)):[Z(M)]},fe="createElement",oe=w(),ae=[],ce=(M,re,ne)=>{let{children:he,...ue}=re;ne&&(ue.key=ne),he||=[];let de,Se=R(he)?he:[he];if(typeof M=="function"){let be=S({});for(let me in ue){let ve=ue[me];W(ve)?P(be,me,ve):be[me]=ve}for(let me of Se)W(me)&&(me.m||=se);let Ae=oe.get(M);if(M.style){let me=M.style,ve=X[fe]("style");if(!Ae){Ae={I:te(),D:[]};let ye="";for(let $e=0;$e<me.L.length;$e++)if(ye+=me.L[$e],$e+1<me.L.length){let Pe=me.q[$e];if(typeof Pe=="string")ye+=Pe;else{let Ce=K();ye+=`var(--${Ce})`,Ae.D.push([Ce,Pe])}}ve.setAttribute(H,M.name),ve.setAttribute(V+"id",Ae.I),X.head.append(ve),me.B(ve,ye,Ae.I),oe.set(M,Ae)}}let Le={state:be,children:Se,id:Ae?.I},xe=se;if(se=Ae?.I,de=M.call(be,Le),se=xe,Le.root=de,N(de)&&(de.$=Le,de.classList.add(H),Ae))for(let[me,ve]of Ae.D){let ye="--"+me,$e=de.style;T(ve(Le.state),Pe=>{Pe===void 0?$e.removeProperty(ye):$e.setProperty(ye,Pe)})}Le.init?.(),N(de)&&le?.()?ae.push(Le):le&&Le.mount?.()}else{let be=ue?.xmlns;de=X[fe+(be?"NS":"")](be||M,be&&M,ue,Se);let Ae=(xe,me)=>{me===void 0||me===!1?de.removeAttribute(xe):de.setAttribute(xe,me)};for(let xe of Se)ie(xe,de,se).map(me=>{me.parentNode!==de&&de.appendChild(me)});let Le=de.classList;for(let xe in ue){let me=ue[xe];if(xe==="this")me.value=de;else if(xe==="value"||xe==="checked")T(me,ve=>{Ae(xe,ve),de.value=ve},()=>{de.addEventListener("input",()=>me.value=de[xe])});else if(xe==="class"){let ve=[];T(me,ye=>{let $e=ye.split(" ").filter(Pe=>Pe.length);ve.length&&Le.remove(...ve),$e.length&&Le.add(...$e),ve=$e})}else if(xe.startsWith("on:"))de.addEventListener(xe.substring(3),ve=>me(ve));else if(xe.startsWith("class:")){let ve=xe.substring(6);T(me,ye=>{ye?Le.add(ve):Le.remove(ve)})}else if(xe.startsWith("attr:")){let ve=xe.substring(5);T(me,ye=>{de[ve]=ye})}else if(xe!="style"||typeof me!="object"||W(me))T(me,ve=>Ae(xe,ve));else for(let ve in me)T(me[ve],ye=>{de.style.setProperty(ve,ye)})}se&&![...Le].find(xe=>xe.startsWith(V))&&Le.add(se),be&&(de.innerHTML=de.innerHTML)}return de},ge=p.localStorage||{},pe="__dls_ty",we=(M,re)=>{let{ident:ne,backing:he,autosave:ue}=re;ne="dls-"+ne;let de=ue==="auto";he==="localstorage"&&(he={read:ve=>ge[ve]||null,write:(ve,ye)=>ge[ve]=ye});let Se=Promise.all([]),be=()=>{Se=(async()=>{await Se;let ve=JSON.stringify(M,(ye,$e)=>{return $($e)?{[pe]:"s",v:(Pe=$e,v(Pe).l)}:$e;var Pe});ve!==""&&await he.write(ne,ve)})()},Ae=ve=>{$(ve)&&b(ve,Ae),be()},Le=(ve,ye)=>{for(let $e in ye){let Pe=ye[$e];$(Pe)&&de&&b(Pe,Ae),Pe instanceof Object&&$e in ve&&g(Pe,Le(ve[$e],Pe))}g(ve,ye)},xe=ve=>{ve&&Le(M,JSON.parse(ve,($e,Pe)=>Pe&&Pe[pe]==="s"?S(Pe.v):Pe));let ye=S(M);return b(ye,Ae),ye},me=he.read(ne);return me instanceof Promise?me.then(xe):xe(me)},Ie=()=>{let M=[],re=ne=>((he,ue)=>ue.map(de=>{let Se=se;se=de.m,de.A(he),se=Se}))(ne,M);return re.listen=ne=>{M.push({A:ne,m:se})},re};Object.defineProperty(globalThis,"use",{get:()=>(I=!0,(M,...re)=>{I=!1;let ne=d;if(d=w(),M instanceof Array&&"raw"in M)return((ue,de,Se)=>{let be=S({}),Ae=[];for(let Le in de)if(Ae.push(de[Le]),Se[Le]){let xe=Se[Le],me=k(ue,xe[h]());if(O(me)){let ve=Ae.length;me.listen(ye=>{Ae[ve]=ye,be.F=Ae.join("")}),Ae.push(me.value)}else Ae.push(xe)}return be.F=Ae.join(""),use(be.F)})(ne,M,re);let he=ue=>k(ne,ue[h]());return M=he(M),re.length?M.zip(...re.map(he)):M}),configurable:!0}),ce[l]=()=>oe=w(),ce[r]=()=>ae.splice(0,ae.length);let settings=we({name:""},{backing:"localstorage",autosave:"auto",ident:"oneshot-wasm"});globalThis.settings=settings;let SteamJS={GetAchievement(M){return console.debug("[Steamworks] GetAchievement",M),!1},SetAchievement(M){console.debug("[Steamworks] SetAchievement",M)},GetStat(M){return console.debug("[Steamworks] GetStat",M),0},SetStat(M,re){console.debug("[Steamworks] SetStat",M,re)},GetPersonaName(){return console.debug("[Steamworks] GetPersonaName"),settings.name},GetLanguage(){console.debug("[Steamworks] GetLanguage");const M={"zh-CN":"schinese","zh-SG":"schinese","zh-TW":"tchinese","zh-HK":"tchinese","pt-BR":"brazilian","pt-PT":"portuguese","es-419":"latam","es-ES":"spanish",de:"german",fr:"french",it:"italian",ja:"japanese",ko:"korean",ru:"russian"};return M[navigator.language]||M[navigator.language.split("-")[0]]||"english"}};const SEAMLESSCOUNT=10,gameState=S({ready:!1,assetsReady:!1,diskInserted:!1,initting:!1,playing:!1}),loglisteners=[];function proxyConsole(M,re){const ne=console[M].bind(console);return console[M]=(...he)=>{let ue;try{ue=he.join(" ")}catch{ue="<failed to render>"}ne(...he);for(const de of loglisteners)de({color:re,log:ue})},ne}proxyConsole("error","var(--error)");proxyConsole("warn","var(--warning)");proxyConsole("log","var(--fg)");proxyConsole("info","var(--info)");proxyConsole("debug","var(--fg4)");let wasm,dotnet,exports$1;function getDlls(){const M=wasm.dotnet.instance.config;return[...M.resources?.coreAssembly||[],...M.resources?.assembly||[]].map(ne=>[ne.name,ne.virtualPath])}async function preInit(){if(console.log("preinit"),gameState.ready)return;let url="../_framework/dotnet.js";wasm=await eval(`import("${url}")`),dotnet=wasm.dotnet,console.debug("initializing dotnet");const runtime=await dotnet.withConfig({}).withRuntimeOptions(["--jiterpreter-minimum-trace-hit-count=500","--jiterpreter-trace-monitoring-period=100","--jiterpreter-trace-monitoring-max-average-penalty=150",`--jiterpreter-wasm-bytes-limit=${64*1024*1024}`,`--jiterpreter-table-size=${32*1024}`,"--jiterpreter-stats-enabled"]).create(),config=runtime.getConfig();exports$1=await runtime.getAssemblyExports(config.mainAssemblyName),console.log(exports$1),runtime.setModuleImports("SteamJS",SteamJS),self.wasm={Module:runtime.Module,FS:runtime.Module.FS,dotnet,runtime,config,exports:exports$1};const dlls=getDlls(),loc=location.pathname;await runtime.runMain(),await exports$1.OneshotLoader.PreInit(loc,dlls.map(M=>`${M[0]}|${M[1]}`)),console.debug("dotnet initialized"),gameState.ready=!0}async function patch(){console.log(exports$1),await exports$1.OneshotPatcher.Patch()}async function run(){gameState.playing=!0,gameState.initting=!0,console.log("Init..."),console.time("Init "),await exports$1.OneshotLoader.Init(),console.timeLog("Init ");for(let M=0;M<SEAMLESSCOUNT;M++)if(console.debug(`SeamlessInit${M}...`),!await exports$1.OneshotLoader.RunOneFrame())throw new Error("RunOneFrame() Failed!");console.timeEnd("Init "),gameState.initting=!1,await exports$1.OneshotLoader.MainLoop(),console.debug("Cleanup..."),await exports$1.OneshotLoader.Cleanup(),gameState.playing=!1}const rootFolder=await navigator.storage.getDirectory(),INSTALL_MARKER=".web-port-version";let manifestPromise=null;function getManifest(){return manifestPromise??=fetch("/__game/manifest.json",{cache:"no-store"}).then(M=>{if(!M.ok)throw new Error(`The local game server returned ${M.status}`);return M.json()}),manifestPromise}async function getTargetFile(M,re,ne){const he=re.split("/"),ue=he.pop();let de=M;for(const Se of he)de=await de.getDirectoryHandle(Se,{create:ne});return de.getFileHandle(ue,{create:ne})}async function hasExpectedSize(M,re){try{return(await(await getTargetFile(M,re.path,!1)).getFile()).size===re.size}catch{return!1}}async function readInstallVersion(M){try{return(await(await M.getFileHandle(INSTALL_MARKER)).getFile()).text()}catch{return""}}async function installBundledGame(M){const re=await getManifest();await navigator.storage.persist();let ne=await rootFolder.getDirectoryHandle("OneShot",{create:!0});const he=await readInstallVersion(ne);he&&he!==re.version&&(await rootFolder.removeEntry("OneShot",{recursive:!0}),ne=await rootFolder.getDirectoryHandle("OneShot",{create:!0}));try{await ne.removeEntry(INSTALL_MARKER)}catch{}let ue=0,de=0;const Se=(me,ve)=>{ue+=me,M(Math.min(ue/re.totalBytes,1),ve)};async function be(me){const ve=[];let ye=!1;for(const Oe of me.files){const Te=!await hasExpectedSize(ne,Oe);ve.push(Te),ye||=Te,Te||Se(Oe.size,`Part ${me.id+1} of ${re.packs.length}`)}if(!ye)return;const $e=await fetch(`/__game/packs/${me.id}`,{cache:"no-store"});if(!$e.ok||!$e.body)throw new Error(`Could not download part ${me.id+1} (${$e.status})`);if(Number($e.headers.get("Content-Length"))!==me.size)throw new Error(`Part ${me.id+1} has an unexpected size`);const Pe=$e.body.getReader();let Ce=0,Me=0;const Ee={stream:null};let Fe=0;const Re=`Part ${me.id+1} of ${re.packs.length}`;async function ke(){for(;Ce<me.files.length;){const Oe=me.files[Ce];if(Me=Oe.size,ve[Ce]){const Te=await getTargetFile(ne,Oe.path,!0);Ee.stream=await Te.createWritable()}if(Me>0)return;Ee.stream&&await Ee.stream.close(),Ee.stream=null,Ce++}}try{for(await ke();;){const{done:Oe,value:Te}=await Pe.read();if(Oe)break;Fe+=Te.byteLength;let Ne=0;for(;Ne<Te.byteLength;){if(Ce>=me.files.length)throw new Error(`${Re} contains extra data`);const Ge=Math.min(Me,Te.byteLength-Ne);Ee.stream&&(await Ee.stream.write(Te.subarray(Ne,Ne+Ge)),Se(Ge,Re)),Ne+=Ge,Me-=Ge,Me===0&&(Ee.stream&&await Ee.stream.close(),Ee.stream=null,Ce++,await ke())}}if(Fe!==me.size||Ce!==me.files.length)throw new Error(`${Re} ended before all files were written`)}catch(Oe){throw await Pe.cancel(Oe).catch(()=>{}),Ee.stream&&await Ee.stream.abort(Oe).catch(()=>{}),Oe}}async function Ae(){for(;de<re.packs.length;){const me=re.packs[de++];await be(me)}}await Promise.all(Array.from({length:2},Ae));const xe=await(await ne.getFileHandle(INSTALL_MARKER,{create:!0})).createWritable();await xe.write(re.version),await xe.close(),M(1,"Complete")}const GAMEDATA_FOLDERS=["autotiles","loc","maps","music","music_effects","sfx","tilesets","twm","txt"],CONTENT_FOLDERS=["autotiles","facepics","fogs","footprints","glyphs","item_icons","lightmaps","npc","panoramas","partner_logos","pictures","shaders","the_world_machine","tilesets","titles","transitions","ui"];async function verifyGameFolder(M){try{await M.getFileHandle("OneShotMG.exe"),console.debug("[verifyGameFolder] verifying content");let re=await M.getDirectoryHandle("content");console.debug("[verifyGameFolder] verifying gamedata");let ne=await M.getDirectoryHandle("gamedata");for(const he of CONTENT_FOLDERS)await re.getDirectoryHandle(he);for(const he of GAMEDATA_FOLDERS)await ne.getDirectoryHandle(he);return!0}catch{return!1}}async function wasGameCopied(){try{const[M,re]=await Promise.all([getManifest(),rootFolder.getDirectoryHandle("OneShot")]);return await readInstallVersion(re)===M.version&&await verifyGameFolder(re)}catch{return!1}}async function wasPatched(){try{return await rootFolder.getFileHandle("OneShot.dll"),!0}catch{return!1}}async function removePatchedGame(){try{await rootFolder.removeEntry("OneShot.dll")}catch{}}try{gameState.assetsReady=await wasGameCopied()&&await wasPatched(),gameState.diskInserted=gameState.assetsReady}catch(M){console.error("Could not inspect the local game installation",M)}function formatEta(M){return!Number.isFinite(M)||M<0?"Calculating...":M<60?`${Math.max(1,Math.ceil(M))}s remaining`:`${Math.floor(M/60)}m ${Math.ceil(M%60).toString().padStart(2,"0")}s remaining`}let GameView=function(){this.progress=0,this.status="Loading runtime files",this.detail="Starting the World Machine...",this.eta="Calculating...",this.determinate=!1,this.awaitingLaunch=!1,this.launching=!1,this.activated=!1;const M=async()=>{if(this.launching||!gameState.assetsReady)return;if(!this.activated&&!navigator.userActivation.hasBeenActive){this.awaitingLaunch=!0,this.status="Ready",this.detail="Click anywhere to launch",this.eta="";return}this.launching=!0,this.awaitingLaunch=!1,this.status="Launching OneShot",this.detail="",document.querySelector("#canvas")?.focus();try{await run(),this.status="Game closed",this.detail="Click anywhere to restart",this.awaitingLaunch=!0}catch(he){console.error(he),this.status="Could not start OneShot",this.detail=he instanceof Error?he.message:String(he),this.awaitingLaunch=!0}finally{this.launching=!1}},re=()=>{this.activated=!0,this.awaitingLaunch&&M()};return this.preinit.listen(async()=>{try{await preInit(),settings.name||(settings.name="Player");const ne=await wasGameCopied();if(!ne){this.status="Loading game files",this.detail="Preparing local browser storage...",this.determinate=!0;let ue=performance.now(),de=0,Se=0;await installBundledGame((be,Ae)=>{const Le=performance.now();if(be<1&&Le-ue<100)return;const xe=(Le-ue)/1e3,me=xe>0?(be-de)/xe:0;me>0&&(Se=Se?Se*.8+me*.2:me),this.progress=be,this.detail=Ae,this.eta=formatEta((1-be)/Se),ue=Le,de=be})}if((!ne||!await wasPatched())&&(this.status="Preparing game",this.detail="Applying WebAssembly compatibility patches...",this.eta="Almost done",this.determinate=!1,await removePatchedGame(),await patch()),gameState.assetsReady=await wasGameCopied()&&await wasPatched(),!gameState.assetsReady)throw new Error("The browser installation could not be verified.");gameState.diskInserted=!0,this.progress=1,this.determinate=!0,await M()}catch(ne){console.error(ne),this.status="Loading failed",this.detail=ne instanceof Error?ne.message:String(ne),this.eta="Reload to resume",this.determinate=!1}}),ce("main",{"class:playing":use(gameState.playing),"on:click":re,children:[ce("canvas",{id:"canvas",class:"canvas",tabindex:"0","on:contextmenu":ne=>ne.preventDefault()}),use(gameState.playing).map(ne=>!ne).andThen(ce("section",{class:"loader","class:ready":use(this.awaitingLaunch),"aria-live":"polite",children:ce("div",{class:"loader-inner",children:[ce("header",{children:[ce("h1",{children:"OneShot"}),ce("strong",{children:use(this.progress).map(ne=>`${Math.floor(ne*100)}%`)})]}),ce("div",{class:"progress-track",role:"progressbar",children:ce("div",{class:"progress-fill","class:indeterminate":use(this.determinate).map(ne=>!ne),style:{width:use`calc(${this.progress} * 100%)`}})}),ce("div",{class:"metrics",children:[ce("span",{children:use(this.status)}),ce("span",{children:use(this.eta)})]}),ce("p",{class:"detail",children:use(this.detail)})]})}))]})};GameView.style=G`
	:scope, .loader {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	:scope {
		display: grid;
		place-items: center;
		background: #020204;
		overflow: hidden;
		cursor: default;
	}

	canvas {
		position: relative !important;
		inset: auto !important;
		display: block;
		width: min(100dvw, calc(100dvh * 16 / 9)) !important;
		height: min(100dvh, calc(100dvw * 9 / 16)) !important;
		aspect-ratio: 16 / 9;
		background: #000;
		outline: none;
	}

	:scope.playing, :scope.playing canvas {
		cursor: none !important;
	}

	.loader {
		z-index: 2;
		display: grid;
		place-items: center;
		padding: clamp(1.5rem, 5vw, 4rem);
		background: #080808;
		color: #f2f2f2;
		font-family: system-ui, sans-serif;
	}

	.loader.ready { cursor: pointer; }

	.loader-inner {
		width: min(34rem, 100%);
	}

	header {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.25rem;
	}

	h1 {
		margin: 0;
		font-size: 1rem;
		font-weight: 600;
		letter-spacing: .01em;
	}

	header strong {
		color: #bdbdbd;
		font-size: .875rem;
		font-variant-numeric: tabular-nums;
		font-weight: 500;
	}

	.progress-track {
		height: 2px;
		overflow: hidden;
		background: #303030;
	}

	.progress-fill {
		height: 100%;
		min-width: 0;
		background: #f2f2f2;
		transition: width .15s linear;
	}

	.progress-fill.indeterminate {
		width: 35% !important;
		animation: loading 1.35s ease-in-out infinite;
	}

	.metrics {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		margin-top: .8rem;
		color: #a8a8a8;
		font-size: .8125rem;
		font-variant-numeric: tabular-nums;
	}

	.detail {
		margin: .45rem 0 0;
		overflow: hidden;
		color: #666;
		font-size: .75rem;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	@keyframes loading {
		from { transform: translateX(-110%); }
		to { transform: translateX(290%); }
	}

	@media (prefers-reduced-motion: reduce) {
		.progress-fill { transition: none; }
		.progress-fill.indeterminate { animation-duration: 2.5s; }
	}
`;let App=function(){let M=Ie();return setTimeout(()=>M(),0),ce("div",{id:"app",children:ce(GameView,{preinit:M})})};App.style=G`
	:scope {
		width: 100%;
		height: 100%;

		position: relative;
		overflow: hidden;
	}
`;document.querySelector("#app")?.replaceWith(ce(App,{}));
