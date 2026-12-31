var De=globalThis,Oe=De.ShadowRoot&&(De.ShadyCSS===void 0||De.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,dt=Symbol(),pi=new WeakMap;class ze{constructor(e,t,i){if(this._$cssResult$=!0,i!==dt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Oe&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=pi.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&pi.set(t,e))}return e}toString(){return this.cssText}}var ui=(e)=>new ze(typeof e=="string"?e:e+"",void 0,dt),y=(e,...t)=>{let i=e.length===1?e[0]:t.reduce((s,r,n)=>s+((a)=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[n+1],e[0]);return new ze(i,e,dt)},mi=(e,t)=>{if(Oe)e.adoptedStyleSheets=t.map((i)=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(let i of t){let s=document.createElement("style"),r=De.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=i.cssText,e.appendChild(s)}},ht=Oe?(e)=>e:(e)=>e instanceof CSSStyleSheet?((t)=>{let i="";for(let s of t.cssRules)i+=s.cssText;return ui(i)})(e):e;var{is:Fr,defineProperty:Wr,getOwnPropertyDescriptor:jr,getOwnPropertyNames:Yr,getOwnPropertySymbols:qr,getPrototypeOf:Gr}=Object,Ne=globalThis,fi=Ne.trustedTypes,Zr=fi?fi.emptyScript:"",Xr=Ne.reactiveElementPolyfillSupport,ve=(e,t)=>e,pt={toAttribute(e,t){switch(t){case Boolean:e=e?Zr:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=e!==null;break;case Number:i=e===null?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(s){i=null}}return i}},vi=(e,t)=>!Fr(e,t),gi={attribute:!0,type:String,converter:pt,reflect:!1,useDefault:!1,hasChanged:vi};Symbol.metadata??=Symbol("metadata"),Ne.litPropertyMetadata??=new WeakMap;class V extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=gi){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(e,i,t);s!==void 0&&Wr(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){let{get:s,set:r}=jr(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:s,set(n){let a=s?.call(this);r?.call(this,n),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??gi}static _$Ei(){if(this.hasOwnProperty(ve("elementProperties")))return;let e=Gr(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ve("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ve("properties"))){let t=this.properties,i=[...Yr(t),...qr(t)];for(let s of i)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,s]of t)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let s=this._$Eu(t,i);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let s of i)t.unshift(ht(s))}else e!==void 0&&t.push(ht(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise((e)=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((e)=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return mi(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach((e)=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach((e)=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(s!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:pt).toAttribute(t,i.type);this._$Em=e,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(e,t){let i=this.constructor,s=i._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let r=i.getPropertyOptions(s),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:pt;this._$Em=s;let a=n.fromAttribute(t,r.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(e,t,i,s=!1,r){if(e!==void 0){let n=this.constructor;if(s===!1&&(r=this[e]),i??=n.getPropertyOptions(e),!((i.hasChanged??vi)(r,t)||i.useDefault&&i.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:r},n){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),r!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,r]of i){let{wrapped:n}=r,a=this[s];n!==!0||this._$AL.has(s)||a===void 0||this.C(s,void 0,r,a)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach((i)=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach((t)=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach((t)=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}}V.elementStyles=[],V.shadowRootOptions={mode:"open"},V[ve("elementProperties")]=new Map,V[ve("finalized")]=new Map,Xr?.({ReactiveElement:V}),(Ne.reactiveElementVersions??=[]).push("2.1.2");var ut=globalThis,bi=(e)=>e,Ie=ut.trustedTypes,yi=Ie?Ie.createPolicy("lit-html",{createHTML:(e)=>e}):void 0;var D=`lit$${Math.random().toFixed(9).slice(2)}$`,mt="?"+D,Kr=`<${mt}>`,q=document,ye=()=>q.createComment(""),we=(e)=>e===null||typeof e!="object"&&typeof e!="function",ft=Array.isArray,Ci=(e)=>ft(e)||typeof e?.[Symbol.iterator]=="function";var be=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,wi=/-->/g,xi=/>/g,j=RegExp(`>|[ 	
\f\r](?:([^\\s"'>=/]+)([ 	
\f\r]*=[ 	
\f\r]*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),$i=/'/g,Si=/"/g,Ei=/^(?:script|style|textarea|title)$/i,gt=(e)=>(t,...i)=>({_$litType$:e,strings:t,values:i}),o=gt(1),ja=gt(2),Ya=gt(3),A=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),ki=new WeakMap,Y=q.createTreeWalker(q,129);function _i(e,t){if(!ft(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return yi!==void 0?yi.createHTML(t):t}var Ti=(e,t)=>{let i=e.length-1,s=[],r,n=t===2?"<svg>":t===3?"<math>":"",a=be;for(let l=0;l<i;l++){let c=e[l],h,p,u=-1,f=0;for(;f<c.length&&(a.lastIndex=f,p=a.exec(c),p!==null);)f=a.lastIndex,a===be?p[1]==="!--"?a=wi:p[1]!==void 0?a=xi:p[2]!==void 0?(Ei.test(p[2])&&(r=RegExp("</"+p[2],"g")),a=j):p[3]!==void 0&&(a=j):a===j?p[0]===">"?(a=r??be,u=-1):p[1]===void 0?u=-2:(u=a.lastIndex-p[2].length,h=p[1],a=p[3]===void 0?j:p[3]==='"'?Si:$i):a===Si||a===$i?a=j:a===wi||a===xi?a=be:(a=j,r=void 0);let g=a===j&&e[l+1].startsWith("/>")?" ":"";n+=a===be?c+Kr:u>=0?(s.push(h),c.slice(0,u)+"$lit$"+c.slice(u)+D+g):c+D+(u===-2?l:g)}return[_i(e,n+(e[i]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]};class xe{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let r=0,n=0,a=e.length-1,l=this.parts,[c,h]=Ti(e,t);if(this.el=xe.createElement(c,i),Y.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(s=Y.nextNode())!==null&&l.length<a;){if(s.nodeType===1){if(s.hasAttributes())for(let p of s.getAttributeNames())if(p.endsWith("$lit$")){let u=h[n++],f=s.getAttribute(p).split(D),g=/([.?@])?(.*)/.exec(u);l.push({type:1,index:r,name:g[2],strings:f,ctor:g[1]==="."?bt:g[1]==="?"?yt:g[1]==="@"?wt:se}),s.removeAttribute(p)}else p.startsWith(D)&&(l.push({type:6,index:r}),s.removeAttribute(p));if(Ei.test(s.tagName)){let p=s.textContent.split(D),u=p.length-1;if(u>0){s.textContent=Ie?Ie.emptyScript:"";for(let f=0;f<u;f++)s.append(p[f],ye()),Y.nextNode(),l.push({type:2,index:++r});s.append(p[u],ye())}}}else if(s.nodeType===8)if(s.data===mt)l.push({type:2,index:r});else{let p=-1;for(;(p=s.data.indexOf(D,p+1))!==-1;)l.push({type:7,index:r}),p+=D.length-1}r++}}static createElement(e,t){let i=q.createElement("template");return i.innerHTML=e,i}}function G(e,t,i=e,s){if(t===A)return t;let r=s!==void 0?i._$Co?.[s]:i._$Cl,n=we(t)?void 0:t._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(e),r._$AT(e,i,s)),s!==void 0?(i._$Co??=[])[s]=r:i._$Cl=r),r!==void 0&&(t=G(e,r._$AS(e,t.values),r,s)),t}class vt{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??q).importNode(t,!0);Y.currentNode=s;let r=Y.nextNode(),n=0,a=0,l=i[0];for(;l!==void 0;){if(n===l.index){let c;l.type===2?c=new ie(r,r.nextSibling,this,e):l.type===1?c=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(c=new xt(r,this,e)),this._$AV.push(c),l=i[++a]}n!==l?.index&&(r=Y.nextNode(),n++)}return Y.currentNode=q,s}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class ie{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=G(this,e,t),we(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==A&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ci(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&we(this._$AH)?this._$AA.nextSibling.data=e:this.T(q.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,s=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=xe.createElement(_i(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{let r=new vt(s,this),n=r.u(this.options);r.p(t),this.T(n),this._$AH=r}}_$AC(e){let t=ki.get(e.strings);return t===void 0&&ki.set(e.strings,t=new xe(e)),t}k(e){ft(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,s=0;for(let r of e)s===t.length?t.push(i=new ie(this.O(ye()),this.O(ye()),this,this.options)):i=t[s],i._$AI(r),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=bi(e).nextSibling;bi(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class se{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=d}_$AI(e,t=this,i,s){let r=this.strings,n=!1;if(r===void 0)e=G(this,e,t,0),n=!we(e)||e!==this._$AH&&e!==A,n&&(this._$AH=e);else{let a=e,l,c;for(e=r[0],l=0;l<r.length-1;l++)c=G(this,a[i+l],t,l),c===A&&(c=this._$AH[l]),n||=!we(c)||c!==this._$AH[l],c===d?e=d:e!==d&&(e+=(c??"")+r[l+1]),this._$AH[l]=c}n&&!s&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class bt extends se{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}}class yt extends se{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}}class wt extends se{constructor(e,t,i,s,r){super(e,t,i,s,r),this.type=5}_$AI(e,t=this){if((e=G(this,e,t,0)??d)===A)return;let i=this._$AH,s=e===d&&i!==d||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,r=e!==d&&(i===d||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class xt{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){G(this,e)}}var Ai={M:"$lit$",P:D,A:mt,C:1,L:Ti,R:vt,D:Ci,V:G,I:ie,H:se,N:yt,U:wt,B:bt,F:xt},Jr=ut.litHtmlPolyfillSupport;Jr?.(xe,ie),(ut.litHtmlVersions??=[]).push("3.3.3");var Pi=(e,t,i)=>{let s=i?.renderBefore??t,r=s._$litPart$;if(r===void 0){let n=i?.renderBefore??null;s._$litPart$=r=new ie(t.insertBefore(ye(),n),n,void 0,i??{})}return r._$AI(e),r};var $t=globalThis;class b extends V{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Pi(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}}b._$litElement$=!0,b.finalized=!0,$t.litElementHydrateSupport?.({LitElement:b});var Qr=$t.litElementPolyfillSupport;Qr?.({LitElement:b});($t.litElementVersions??=[]).push("4.2.2");function Ri(e){let t=new URLSearchParams(e),i=t.get("camera_hub_alert"),s=t.get("camera_hub_camera");if(!i||!s)return;let r=Number(i.split("-",1)[0]);if(!Number.isFinite(r)||r<=0)return;return{eventId:i,camera:s,time:r,show:t.get("camera_hub_show")==="snapshot"?"snapshot":"clip"}}function Mi(e){let t=new URLSearchParams(e);for(let s of["camera_hub_alert","camera_hub_camera","camera_hub_show"])t.delete(s);let i=t.toString();return i?`?${i}`:""}function Li(e){return`/api/frigate/notifications/${encodeURIComponent(e)}/snapshot.jpg`}var en={1:"Could not connect to Home Assistant",2:"Home Assistant did not accept the login",3:"The connection to Home Assistant was lost",4:"No Home Assistant address is set"};function S(e){if(typeof e==="number")return en[e]??`Home Assistant error ${e}`;if(typeof e==="object"&&e!==null&&"message"in e){let t=e.message;if(typeof t==="string"&&t)return t}return typeof e==="string"?e:"Something went wrong"}var tn=new Set([1,3]),sn=new Set(["unknown_command","not_configured"]);function Hi(e){if(typeof e==="number")return tn.has(e);if(typeof e==="object"&&e!==null&&"code"in e)return sn.has(e.code);return!1}var kt,Di=new Map,Oi=0,St=0,zi=!1;function Ni(e){kt=e}function rn(){try{return localStorage.getItem("camera-hub-debug")==="1"}catch{return!1}}function nn(e){if(!e)return"";return Object.entries(e).filter(([,t])=>t!==void 0&&t!==null&&t!=="").map(([t,i])=>`${t}=${typeof i==="string"?i:JSON.stringify(i)}`).join(" ")}function an(e,t){if(t-(Di.get(e)??-1/0)<60000)return!1;if(t-Oi>=60000)Oi=t,St=0;if(St>=30)return!1;return Di.set(e,t),St++,!0}function on(e,t,i,s){if(!kt||zi||!an(`${t}|${i}`,Date.now()))return;kt.callWS({type:"camera_hub/log",level:e,scope:t,message:i,details:nn(s),client:navigator.userAgent}).catch((r)=>{if(r?.code==="unknown_command")zi=!0})}function k(e){let t=`Camera Hub [${e}]`,i=(s,r,n)=>{let a=n?[`${t} ${r}`,n]:[`${t} ${r}`];if(s==="debug"){if(rn())console.debug(...a);return}if(s==="info")console.info(...a);else if(s==="warning")console.warn(...a);else console.error(...a);if(s==="warning"||s==="error")on(s,e,r,n)};return{debug:(s,r)=>i("debug",s,r),info:(s,r)=>i("info",s,r),warn:(s,r)=>i("warning",s,r),error:(s,r)=>i("error",s,r)}}var ln=k("activity"),cn=300,dn=3000,hn=12000,pn={set:(e,t)=>setTimeout(e,t),clear:(e)=>clearTimeout(e)};class Ct{constructor(e,t=pn){this.onChange=e;this.timers=t;this.entries=new Map;this.nextId=1}get visible(){return[...this.entries.values()].filter((e)=>e.shown).map((e)=>e.activity)}start(e){let t=this.nextId++,i={activity:{id:t,label:e,state:"running"},shown:!1};return i.timer=this.timers.set(()=>this.show(t),cn),this.entries.set(t,i),{progress:(s)=>this.update(t,(r)=>({...r,...this.progressOf(s)})),succeed:(s)=>{if(s===void 0)this.dismiss(t);else this.finish(t,{label:s,state:"succeeded"},dn)},fail:(s,r)=>this.finish(t,{label:s,state:"failed",detail:S(r)},hn)}}dismiss(e){let t=this.entries.get(e);if(!t)return;if(this.timers.clear(t.timer),this.entries.delete(e),t.shown)this.onChange()}clear(){for(let e of[...this.entries.keys()])this.dismiss(e)}progressOf({fraction:e,detail:t}){return{progress:e===void 0?void 0:Math.min(1,Math.max(0,e)),detail:t}}show(e){let t=this.entries.get(e);if(!t||t.shown)return;t.shown=!0,this.onChange()}update(e,t){let i=this.entries.get(e);if(!i||i.activity.state!=="running")return;if(i.activity=t(i.activity),i.shown)this.onChange()}finish(e,t,i){let s=this.entries.get(e);if(!s||s.activity.state!=="running")return;this.timers.clear(s.timer),s.activity={id:e,...t},s.shown=!0,s.timer=this.timers.set(()=>this.dismiss(e),i),this.onChange()}}var Et="camera-hub-activity",un={progress(){},succeed(){},fail(){}};function mn(e,t){let i={label:t};return e.dispatchEvent(new CustomEvent(Et,{detail:i,bubbles:!0,composed:!0})),i.handle??un}async function C(e,t,i){let s=mn(e,t.label);try{let r=await(typeof i==="function"?i((a)=>s.progress(a)):i),n=typeof t.success==="function"?t.success(r):t.success;return s.succeed(n),r}catch(r){ln.warn(`${t.failure}: ${S(r)}`),s.fail(t.failure,r);return}}var re=15,Ii=5,Ui=900;var $e=5;var B={phase:"idle"};function Se(e){return e.phase!=="idle"&&e.phase!=="recording"&&e.phase!=="saved"}function ne(e,t){if(e.phase==="idle")return;if(e.phase==="recording")return{start:e.start,end:t};return e.range}function R(e){return e.end-e.start}function Vi(e,t){if(e.phase!=="idle"&&e.phase!=="saved")return e;return{phase:"recording",start:t}}function Tt(e,t){if(e.phase!=="recording")return e;let i={start:e.start,end:Math.min(t,e.start+900)},s=i.end<t?"longest":void 0;if(R(i)<5)i={start:i.end-5,end:i.end},s="shortest";return{phase:"finalizing",range:i,readyAt:i.end+15,limit:s}}function fn(e,t){if(e.phase==="recording"&&t-e.start>=900)return Tt(e,t);if(e.phase==="finalizing"&&t>=e.readyAt)return{phase:"editing",range:e.range,limit:e.limit};return e}function At(e,t){if(e.phase!=="recording")return;let i=e.start+900-t;return i<=60?Math.max(0,Math.ceil(i)):void 0}function Bi(e,t){return e.phase==="finalizing"?Math.max(0,Math.ceil(e.readyAt-t)):void 0}function Ue(e){return e-15}function Fi(e,t,i){if(e.phase!=="idle"&&e.phase!=="saved")return e;let s=Ue(i),r=Math.min(s,t+20);return{phase:"editing",range:{start:Math.min(t-10,r-5),end:r},limit:r<t+20?"latest":void 0}}function Wi(e){return{phase:"editing",range:e}}function Pt(e,t,i,s){if(e.phase!=="editing"&&e.phase!=="failed")return e;let{start:r,end:n}=e.range,a,l=(h,p,u,f,g)=>{if(h<p)return a=f,p;if(h>u)return a=g,u;return h};return{phase:"editing",range:t==="start"?{start:l(i,n-900,n-5,"longest","shortest"),end:n}:{start:r,end:l(i,r+5,Math.min(r+900,s),"shortest",r+900<=s?"longest":"latest")},limit:a}}function ji(e,t,i,s){if(e.phase!=="editing"&&e.phase!=="failed")return e;return Pt(e,t,e.range[t]+i,s)}function Yi(e){if(e.phase!=="editing"&&e.phase!=="failed")return e;return{phase:"saving",range:e.range}}function qi(e,t,i){return e.phase==="saving"?{phase:"saved",range:t,message:i}:e}function Gi(e,t){return e.phase==="saving"?{phase:"failed",range:e.range,message:t}:e}var _t=2;function Zi(e,t){let i=[];for(let s of[...t].sort((r,n)=>r.start-n.start)){let r=Math.max(e.start,s.start),n=Math.min(e.end,s.end);if(n<=r)continue;let a=i.at(-1);if(a&&r-a.end<=_t)a.end=Math.max(a.end,n);else i.push({start:r,end:n})}return i}function Xi(e,t){let i=[],s=e.start;for(let r of Zi(e,t)){if(r.start-s>_t)i.push({start:s,end:r.start});s=r.end}if(e.end-s>_t)i.push({start:s,end:e.end});return i}function Ki(e,t){let i=Zi(e,t);if(i.length===0)return;return{start:i[0].start,end:i.at(-1).end}}class Rt{constructor(e){this.onChange=e;this.states=new Map}get(e){return this.states.get(e)??B}set(e,t){if(t===this.get(e))return;if(t.phase==="idle")this.states.delete(e);else this.states.set(e,t);this.onChange()}update(e,t){let i=t(this.get(e));return this.set(e,i),i}get ticking(){return[...this.states.values()].some((e)=>e.phase==="recording"||e.phase==="finalizing")}tick(e){let t=[];for(let[i,s]of[...this.states]){let r=fn(s,e);if(r===s)continue;if(this.states.set(i,r),r.phase==="editing")t.push(i)}return this.onChange(),t}}function O(e){let t=Math.max(0,Math.round(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}async function Ji(e,t,i,s,r){let n=await e.callWS({type:"frigate/reviews/get",instance_id:t,cameras:i,severity:"alert",after:s,limit:r});return JSON.parse(n)}function Qi(e,t,i){return e.connection.subscribeMessage((s)=>i(JSON.parse(s)),{type:"frigate/reviews/subscribe",instance_id:t})}async function es(e,t,i){let s=await e.callWS({type:"frigate/recordings/summary",instance_id:t,camera:i,timezone:Intl.DateTimeFormat().resolvedOptions().timeZone});return typeof s==="string"?JSON.parse(s):s}async function Ve(e,t,i,s,r){let n=await e.callWS({type:"frigate/recordings/get",instance_id:t,camera:i,after:Math.floor(s),before:Math.ceil(r)});return(typeof n==="string"?JSON.parse(n):n).map((l)=>({start:l.start_time,end:l.end_time}))}async function ts(e,t,i,s,r){let n=await e.callWS({type:"frigate/reviews/get",instance_id:t,cameras:[i],after:s,before:r,limit:1000});return JSON.parse(n)}function gn(e){return e.callWS({type:"camera_hub/config"})}var vn=500,bn=15000;async function Be(e,t={}){let i=t.isCurrent??(()=>!0),s=t.sleep??((n)=>new Promise((a)=>setTimeout(a,n))),r=vn;for(;;)try{return await gn(e)}catch(n){if(!i()||!Hi(n))throw n;if(await s(r),!i())throw n;r=Math.min(r*2,bn)}}async function is(e,t,i=30){let s=await e.callWS({type:"auth/sign_path",path:t,expires:i});return e.hassUrl(s.path)}async function Fe(e,t){return(await e.callWS({type:"camera/webrtc/get_client_config",entity_id:t})).configuration?.iceServers??[]}async function ss(e,t){let i=await e.callWS({type:"camera/stream",entity_id:t,format:"hls"});return e.hassUrl(i.url)}var rs=3600,yn=rs*1000*0.8;class ns{constructor(e=Date.now){this.now=e;this.cache=new Map}get(e,t){let i=this.cache.get(t);if(i&&this.now()-i.signedAt<yn)return i.url;let s=is(e,t,rs);return this.cache.set(t,{url:s,signedAt:this.now()}),s.catch(()=>this.cache.delete(t)),s}forget(e){this.cache.delete(e)}}var T=new ns;function wn(e,t,i,s){return`/api/frigate/${encodeURIComponent(e)}/recording/${encodeURIComponent(t)}/start/${Math.floor(i)}/end/${Math.ceil(s)}`}function ke(e,t,i){let s=new Date(t*1000),r=(l)=>String(l).padStart(2,"0"),n=`${s.getFullYear()}-${r(s.getMonth()+1)}-${r(s.getDate())} ${r(s.getHours())}-${r(s.getMinutes())}-${r(s.getSeconds())}`;return`${e.replace(/[\\/:*?"<>|]+/g,"").trim()||"Camera"} ${n}.${i}`}function os(e,t){let i=document.createElement("a");i.href=e,i.download=t,i.rel="noopener",i.style.display="none",document.body.append(i),i.click(),i.remove()}async function ls(e,t){let i=new File([e],t,{type:e.type});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[i]}))try{return await navigator.share({files:[i]}),"shared"}catch(n){if(n.name==="AbortError")return"cancelled"}let r=URL.createObjectURL(e);return os(r,t),setTimeout(()=>URL.revokeObjectURL(r),60000),"downloaded"}async function We(e,t){if(!e.videoWidth||!e.videoHeight)throw Error("No picture has arrived yet");let i=document.createElement("canvas");i.width=e.videoWidth,i.height=e.videoHeight,i.getContext("2d").drawImage(e,0,0,i.width,i.height);let s=await new Promise((r)=>i.toBlob(r,"image/jpeg",0.92));if(!s)throw Error("This browser could not make the picture");return ls(s,t)}function Mt(e){return`${(e/1e6).toFixed(1)} MB`}async function xn(e,t,i=()=>{}){let s=await fetch(e);if(!s.ok)throw Error(`The server answered with error ${s.status}`);let r=(s.headers.get("Content-Type")??"").split(";")[0].trim().toLowerCase();if(r!==t)throw Error(`The server sent ${r||"no file type"}, not ${t}`);let n=Number(s.headers.get("Content-Length"))||void 0;if(!s.body)return s.blob();let a=s.body.getReader(),l=[],c=0;for(;;){let{done:h,value:p}=await a.read();if(h)break;l.push(p),c+=p.byteLength,i({fraction:n?c/n:void 0,detail:n?`${Mt(c)} of ${Mt(n)}`:Mt(c)})}if(c===0)throw Error("The server sent an empty file");return new Blob(l,{type:t})}var $n=500000,Sn=1e8;function kn(e){return e*$n}function Cn(e){return e.includes("Home Assistant/")}function En(e,t){if(Cn(e.userAgent))return"link";if(!e.coarsePointer||!e.canShareFiles)return"link";return kn(t)<=Sn?"share":"link"}function _n(){let e=new File([new Uint8Array(1)],"clip.mp4",{type:"video/mp4"});return{userAgent:navigator.userAgent,coarsePointer:matchMedia("(pointer: coarse)").matches,canShareFiles:Boolean(navigator.canShare?.({files:[e]}))}}function as(e){return new Date(e*1000).toLocaleTimeString([],{hour:"numeric",minute:"2-digit",second:"2-digit"})}function je(e,t){return`Saving ${O(R(t))} clip of ${e.cameraName}`}async function Ye(e,t,i,s,r=_n()){let n=await Ve(e,t.instanceId,t.camera,i.start,i.end),a=Ki(i,n);if(!a)throw Error(`Frigate has no recording of ${t.cameraName} from ${as(i.start)} to ${as(i.end)}`);let l=await T.get(e,wn(t.instanceId,t.camera,a.start,a.end)),c=ke(t.cameraName,a.start,"mp4");if(En(r,R(a))==="link")return os(l,c),{result:"started",range:a};return{result:await ls(await xn(l,"video/mp4",s),c),range:a}}function Ce(e,t){if(t.result==="cancelled")return;let i=t.result==="started"?"Download started":"The clip is saved";return R(e)-R(t.range)>2?`${i}: ${O(R(t.range))}, the recorded part`:i}function qe(e){return e==="cancelled"?void 0:"The picture is saved"}function Ee({cameras:e,live:t}){return t!==null&&e.includes(t)?t:e[0]??null}var Tn="A078F6B0";function cs(e,t){return t.filter((i)=>e[i.entity_id]?.attributes.app_id===Tn).map((i)=>i.entity_id)}function Lt(e=location.hostname){return e==="cast.home-assistant.io"}function Ht(e){let[t,i]=e.split("/").filter(Boolean);return t?{dashboard_path:t,view_path:i??"0"}:void 0}function ds(e){return new Promise((t,i)=>{let s=Dt(e,(r)=>{t(r),s.then((n)=>n()).catch(()=>{return})});s.catch(i)})}function Dt(e,t){return e.connection.subscribeMessage(t,{type:"camera_hub/cast/subscribe"})}function hs(e,t){let i=Ee(t);return{entity_id:e,cameras:t.cameras,...i?{live:i}:{}}}function ps(e,t,i,s){return e.callWS({type:"camera_hub/cast/start",...hs(t,i),...s})}function us(e,t,i){return e.callWS({type:"camera_hub/cast/update",...hs(t,i)})}function ms(e,t){return e.callWS({type:"camera_hub/cast/stop",entity_id:t})}var Ot="camera-hub-rail-collapsed",zt="camera-hub-alerts-collapsed",Nt="camera-hub-pinned";function It(e){try{return localStorage.getItem(e)==="1"}catch{return!1}}function Ut(e,t){try{localStorage.setItem(e,t?"1":"0")}catch{}}function fs(e){try{let t=JSON.parse(localStorage.getItem(e)??"[]");return Array.isArray(t)?t.filter((i)=>typeof i==="string"):[]}catch{return[]}}function gs(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}class Vt{constructor(e){this.onIdle=e;this.timeoutMs=0}setTimeout(e){this.timeoutMs=e*1000,this.restart()}restart(){if(clearTimeout(this.timer),this.timeoutMs>0)this.timer=setTimeout(this.onIdle,this.timeoutMs)}stop(){clearTimeout(this.timer)}}function An(e,t){return e.includes(t)?e.filter((i)=>i!==t):[...e,t]}function ae(e,t){return e.flatMap((i)=>t.find((s)=>s.entity_id===i)??[])}function Bt(e,t,i){let s=ae(e.pinned,t);if(s.length>1)return{...e,gridOpen:!0,selected:e.selected??s[0].entity_id};return{...e,gridOpen:!1,selected:s[0]?.entity_id??i}}function vs(e,t,i,s){let r={...e,pinned:An(e.pinned,t)};if(r.pinned.includes(t))return e.gridOpen?r:{...r,selected:t};return e.gridOpen?Bt(r,i,s):r}var Pn=new Set(["cat","dog","bird","horse","deer","bear","raccoon","fox","squirrel"]),Rn=new Set(["car","motorcycle","bicycle","bus","truck","boat"]);function bs(e,t){let i=e.data.objects.map((s)=>s.split("-")[0]);switch(t){case"all":return!0;case"person":return i.includes("person");case"animal":return i.some((s)=>Pn.has(s));case"vehicle":return i.some((s)=>Rn.has(s))}}function Z(e){let i=(e.data.sub_labels[0]??e.data.objects[0]??"Motion").replace(/[-_]/g," ");return i.charAt(0).toUpperCase()+i.slice(1)}function Ft(e,t,i){let s=e.filter((r)=>r.id!==t.id);return[t,...s].sort((r,n)=>n.start_time-r.start_time).slice(0,i)}function ys(e,t){let i=Math.max(0,t/1000-e);if(i<60)return"now";if(i<3600)return`${Math.floor(i/60)}m`;if(i<86400)return`${Math.floor(i/3600)}h`;return`${Math.floor(i/86400)}d`}function Ge(e,t){let i=t.thumb_path.replace(/^\/media\/frigate\//,"");return`/api/frigate/${encodeURIComponent(e)}/${i}`}function Wt(e,t,i,s){return`/api/frigate/${encodeURIComponent(e)}/vod/${encodeURIComponent(t)}/start/${Math.floor(i)}/end/${Math.ceil(s)}/index.m3u8`}function Ze(e,t){if(t.end_time===null)return;return Wt(e,t.camera,t.start_time-2,t.end_time+2)}function ws(e){if(e.end_time===null)return;let t=Math.max(0,Math.round(e.end_time-e.start_time));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}function xs(e,t){let i=(a)=>new Date(a).toDateString(),s=i(t),r=i(t-86400000),n=[];for(let a of e){let l=a.start_time*1000,c=i(l),h=c===s?"Today":c===r?"Yesterday":new Date(l).toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"}),p=n.at(-1);if(p?.label===h)p.reviews.push(a);else n.push({label:h,reviews:[a]})}return n}var Mn=k("alerts"),$s=24,jt=60;class Yt{constructor(){this.reviews=[];this.loading=!1;this.hours=$s;this.listeners=new Set}start(e,t,i){if(this.unsubscribe)return;let s=new Set(i);this.unsubscribe=Qi(e,t,(r)=>{if(r.after.severity!=="alert"||!s.has(r.after.camera))return;this.reviews=Ft(this.reviews,r.after,jt),this.notify()}),this.load=()=>{this.loading=!0;let r=Math.floor(Date.now()/1000)-$s*3600;Ji(e,t,i,r,jt).then((n)=>{let a=this.reviews;for(let l of n)a=Ft(a,l,jt);this.reviews=a,this.error=void 0,this.loading=!1,this.notify()},(n)=>{this.error=S(n),this.loading=!1,Mn.warn(`The recent alerts did not load: ${this.error}`),this.notify()})},this.load()}retry(){if(!this.load||!this.error)return;this.error=void 0,this.load(),this.notify()}stop(){this.unsubscribe?.then((e)=>e()).catch(()=>{return}),this.unsubscribe=void 0,this.load=void 0}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){for(let e of this.listeners)e()}}var w=y`
  :host {
    --ch-bg: #0b0d10;
    --ch-surface: #15181d;
    --ch-surface-raised: #1e2228;
    --ch-text: #e8eaed;
    --ch-text-secondary: rgba(232, 234, 237, 0.6);
    --ch-hairline: rgba(255, 255, 255, 0.06);
    --ch-accent: #4c8dff;
    --ch-red: #ff453a;
    --ch-amber: #ffb020;
    --ch-radius-main: 16px;
    --ch-radius-tile: 12px;
    --ch-radius-thumb: 10px;
    --ch-gap: 12px;
    --ch-font: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    font-family: var(--ch-font);
    color: var(--ch-text);
    -webkit-tap-highlight-color: transparent;
  }
`,oe=y`
  .spinner {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 36px;
    height: 36px;
    margin: -18px 0 0 -18px;
    border: 3px solid rgba(255, 255, 255, 0.2);
    border-top-color: var(--ch-text);
    border-radius: 50%;
    animation: ch-spin 0.9s linear infinite;
  }
  @keyframes ch-spin {
    to {
      transform: rotate(360deg);
    }
  }
`;function x(e,t){let i=window.customElements;i.define(e,t),i.whenDefined("home-assistant").then(()=>{let s=window.customElements;if(s!==i&&!s.get(e))s.define(e,t)})}class Ss extends b{static properties={activities:{attribute:!1}};constructor(){super();this.activities=[]}dismiss(e){this.dispatchEvent(new CustomEvent("activity-dismiss",{detail:e,bubbles:!0,composed:!0}))}icon(e){if(e.state==="running")return o`<span class="spinner"></span>`;return o`<ha-icon icon=${e.state==="failed"?"mdi:alert-circle":"mdi:check-circle"}></ha-icon>`}detail(e){if(e.state!=="running"||e.progress===void 0)return e.detail;let t=`${Math.round(e.progress*100)} %`;return e.detail?`${t} · ${e.detail}`:t}render(){if(this.activities.length===0)return d;return o`<div class="stack">
      ${this.activities.map((e)=>{let t=this.detail(e);return o`<div
          class="toast ${e.state}"
          role=${e.state==="failed"?"alert":"status"}
          @pointerdown=${(i)=>i.stopPropagation()}
        >
          ${this.icon(e)}
          <div class="text">
            <span class="label">${e.label}</span>
            ${t?o`<span class="detail">${t}</span>`:d}
          </div>
          ${e.state==="failed"?o`<button class="close" aria-label="Close" @click=${()=>this.dismiss(e.id)}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>`:d}
          ${e.state==="running"&&e.progress!==void 0?o`<div class="bar" style="transform: scaleX(${e.progress})"></div>`:d}
        </div>`})}
    </div>`}static styles=[w,y`
      :host {
        /* A line at the bottom of the card that sticks to the bottom of the
           screen; the toasts grow up from it. */
        position: sticky;
        bottom: 0;
        z-index: 30;
        display: block;
        height: 0;
        pointer-events: none;
      }
      .stack {
        position: absolute;
        bottom: 16px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        width: min(440px, calc(100% - 24px));
      }
      .toast {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 100%;
        box-sizing: border-box;
        padding: 10px 14px;
        border-radius: var(--ch-radius-tile);
        background: rgba(21, 24, 29, 0.94);
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5);
        font-size: 14px;
        overflow: hidden;
        pointer-events: auto;
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
        --mdc-icon-size: 20px;
      }
      .toast.failed {
        border: 1px solid rgba(255, 69, 58, 0.5);
      }
      .toast.failed > ha-icon {
        color: var(--ch-red);
      }
      .toast.succeeded > ha-icon {
        color: #30d158;
      }
      .text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .label {
        font-weight: 600;
      }
      .detail {
        color: var(--ch-text-secondary);
        font-size: 13px;
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
      }
      .spinner {
        flex: none;
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255, 255, 255, 0.25);
        border-top-color: var(--ch-text);
        border-radius: 50%;
        animation: ch-spin 0.9s linear infinite;
      }
      @keyframes ch-spin {
        to {
          transform: rotate(360deg);
        }
      }
      .close {
        flex: none;
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        margin: -6px -8px -6px auto;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: none;
        color: var(--ch-text);
        cursor: pointer;
        --mdc-icon-size: 18px;
      }
      .bar {
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100%;
        height: 3px;
        background: var(--ch-accent);
        transform-origin: left;
        transition: transform 200ms linear;
      }
    `]}x("camera-hub-activity-layer",Ss);var z={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},le=(e)=>(...t)=>({_$litDirective$:e,values:t});class X{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}var{I:Ln}=Ai,ks=(e)=>e;var Es=(e)=>e.strings===void 0,Cs=()=>document.createComment(""),ce=(e,t,i)=>{let s=e._$AA.parentNode,r=t===void 0?e._$AB:t._$AA;if(i===void 0){let n=s.insertBefore(Cs(),r),a=s.insertBefore(Cs(),r);i=new Ln(n,a,e,e.options)}else{let n=i._$AB.nextSibling,a=i._$AM,l=a!==e;if(l){let c;i._$AQ?.(e),i._$AM=e,i._$AP!==void 0&&(c=e._$AU)!==a._$AU&&i._$AP(c)}if(n!==r||l){let c=i._$AA;for(;c!==n;){let h=ks(c).nextSibling;ks(s).insertBefore(c,r),c=h}}}return i},F=(e,t,i=e)=>(e._$AI(t,i),e),Hn={},de=(e,t=Hn)=>e._$AH=t,_s=(e)=>e._$AH,Xe=(e)=>{e._$AR(),e._$AA.remove()};var Ts=(e,t,i)=>{let s=new Map;for(let r=t;r<=i;r++)s.set(e[r],r);return s},As=le(class extends X{constructor(e){if(super(e),e.type!==z.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let s;i===void 0?i=t:t!==void 0&&(s=t);let r=[],n=[],a=0;for(let l of e)r[a]=s?s(l,a):a,n[a]=i(l,a),a++;return{values:n,keys:r}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,s]){let r=_s(e),{values:n,keys:a}=this.dt(t,i,s);if(!Array.isArray(r))return this.ut=a,n;let l=this.ut??=[],c=[],h,p,u=0,f=r.length-1,g=0,m=n.length-1;for(;u<=f&&g<=m;)if(r[u]===null)u++;else if(r[f]===null)f--;else if(l[u]===a[g])c[g]=F(r[u],n[g]),u++,g++;else if(l[f]===a[m])c[m]=F(r[f],n[m]),f--,m--;else if(l[u]===a[m])c[m]=F(r[u],n[m]),ce(e,c[m+1],r[u]),u++,m--;else if(l[f]===a[g])c[g]=F(r[f],n[g]),ce(e,r[u],r[f]),f--,g++;else if(h===void 0&&(h=Ts(a,g,m),p=Ts(l,u,f)),h.has(l[u]))if(h.has(l[f])){let v=p.get(a[g]),P=v!==void 0?r[v]:null;if(P===null){let H=ce(e,r[u]);F(H,n[g]),c[g]=H}else c[g]=F(P,n[g]),ce(e,r[u],P),r[v]=null;g++}else Xe(r[f]),f--;else Xe(r[u]),u++;for(;g<=m;){let v=ce(e,c[m+1]);F(v,n[g]),c[g++]=v}for(;u<=f;){let v=r[u++];v!==null&&Xe(v)}return this.ut=a,de(e,c),A}});function M(e,t,i){let s=e.states[t]?.attributes.entity_picture;if(typeof s!=="string")return;let r=s.includes("?")?"&":"?";return e.hassUrl(`${s}${r}t=${i}`)}function L(e,t){let i=e.states[t]?.state;return i===void 0||i==="unavailable"}function Ps(e,t,i,s){return`/api/camera_hub/recording_still/${encodeURIComponent(e)}/${encodeURIComponent(t)}/${Math.round(i)}/${s}.jpg`}var Dn=k("go2rtc");function Rs(e){return`/api/frigate/${encodeURIComponent(e.instanceId)}/go2rtc/ws/api/ws?src=${encodeURIComponent(e.stream)}`}function Ms(e,t){for(let i of t)T.get(e,Rs(i)).catch(()=>{return})}async function _e(e,t){let i=Rs(t),s=(await T.get(e,i)).replace(/^http/,"ws"),r=new WebSocket(s);return r.binaryType="arraybuffer",await new Promise((n,a)=>{r.onopen=()=>n(),r.onerror=()=>{T.forget(i),a(Error(`Could not open the stream connection to ${t.stream} through Home Assistant`))}}),r.onerror=null,r}function Ke(e,t,i){if(e.readyState===WebSocket.OPEN)e.send(JSON.stringify({type:t,value:i}))}function Je(e,t){return new Promise((i,s)=>{let r=setTimeout(()=>s(Error(`WebRTC did not connect in ${t/1000} s (ICE state: ${e.iceConnectionState})`)),t);e.onconnectionstatechange=()=>{if(e.connectionState==="connected")clearTimeout(r),i();else if(e.connectionState==="failed"||e.connectionState==="closed")clearTimeout(r),s(Error(`WebRTC failed (ICE state: ${e.iceConnectionState})`))}})}async function Qe(e,t){t.onicecandidate=(s)=>Ke(e,"webrtc/candidate",s.candidate?.candidate??""),e.addEventListener("message",(s)=>{if(typeof s.data!=="string")return;let r=JSON.parse(s.data);if(r.type==="webrtc/answer")t.setRemoteDescription({type:"answer",sdp:r.value});else if(r.type==="webrtc/candidate"&&r.value)t.addIceCandidate({candidate:r.value,sdpMid:"0"});else if(r.type==="error")Dn.warn(`go2rtc refused the WebRTC offer: ${r.value}`),t.close()});let i=await t.createOffer();await t.setLocalDescription(i),Ke(e,"webrtc/offer",i.sdp??"")}var On=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac","opus"];function Te(){let e=window;return Boolean(e.ManagedMediaSource??e.MediaSource)}function et(e){return e.canPlayType("application/vnd.apple.mpegurl")!==""}var zn=5000;async function tt(e){let t=window.ManagedMediaSource,i=t??window.MediaSource;if(!i)throw Error("This browser cannot play the stream");let s=new i,r;if(t)e.disableRemotePlayback=!0,e.removeAttribute("src"),e.srcObject=s;else e.srcObject=null,r=URL.createObjectURL(s),e.src=r;let n=()=>{if(t)e.srcObject=null;else e.removeAttribute("src");if(e.load(),r)URL.revokeObjectURL(r)};if(!await new Promise((l)=>{let c=setTimeout(()=>l(!1),zn);s.addEventListener("sourceopen",()=>{clearTimeout(c),l(!0)},{once:!0})}))throw n(),Error("This browser did not open the video player");return{mediaSource:s,isTypeSupported:(l)=>i.isTypeSupported(l),detach:n}}function Ls(e){return On.filter((t)=>e(`video/mp4; codecs="${t}"`)).join()}function Hs(e,t,i){let s={};if(i-e>3)s.seekTo=i-0.5;else if(e<t)s.seekTo=t;let r=s.seekTo??e;if(r-t>10)s.removeEnd=r-5;return s}function Ds(e,t){let i=e?.split(",")[0]??"";return[i.startsWith("avc1")?"H.264":i.startsWith("hvc1")||i.startsWith("hev1")?"H.265":i,t?`${t.width}×${t.height}`:""].filter(Boolean).join(", ")}function Os(e,t=""){if(!e)return;let i=t?` (${t})`:"";switch(e.code){case MediaError.MEDIA_ERR_ABORTED:return"The video stopped loading";case MediaError.MEDIA_ERR_NETWORK:return"The video stopped because of a network error";case MediaError.MEDIA_ERR_DECODE:return`This device cannot decode this video${i}`;case MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED:return`This device cannot play this video format${i}`;default:return`The video failed${i}`}}function Ae(e){return e?{media_error_code:e.code,media_error:e.message}:{}}var N=k("live");function Nn(e){let t=[];if(Te())t.push("mse");if(typeof RTCPeerConnection<"u")t.push("webrtc");if(!Te()&&et(e))t.push("hls");return t}var In=5000,Un=6000,Vn=20000,Bn=30000,Is="This device cannot decode the stream",zs=2,Fn=604800000,Us="camera-hub-undecodable",Wn=500,it=new Map;function Vs(){try{let e=JSON.parse(localStorage.getItem(Us)??"{}");return typeof e==="object"&&e!==null?e:{}}catch{return{}}}function Ns(e){let t=Vs()[e];return t!==void 0&&Date.now()-t<Fn}function jn(e){try{localStorage.setItem(Us,JSON.stringify({...Vs(),[e]:Date.now()}))}catch{}}class I{constructor(e,t,i){this.getHass=e;this.video=t;this.onStatus=i;this.attempt=0;this.generation=0;t.muted=!0,t.playsInline=!0,t.autoplay=!0,t.addEventListener("playing",()=>{if(this.session)this.attempt=0,this.onStatus({state:"playing",mode:this.session.mode})})}play(e,t){this.stop(),this.source=e,this.fallbackStream=t??void 0,this.attempt=0,this.connect()}stop(){this.generation++,clearTimeout(this.retryTimer),this.session?.close(),this.session=void 0,this.source=void 0}async connect(){let e=this.source;if(!e)return;let t=++this.generation,i=()=>t===this.generation,s=(h)=>{if(i())this.retry(h)},r,n=(h)=>{if(r)r(h);else s(h)},a=this.fallbackStream,l=a&&Ns(e.stream)?[a]:[e.stream];if(a&&!l.includes(a))l.push(a);this.onStatus({state:"connecting"});let c="No video arrived";for(let h of l){let p=Nn(this.video);for(let u=0;u<p.length;u++){let f=p[u];if(f==="hls"&&h!==l[0])continue;N.debug("Starting",{stream:h,mode:f});let g;try{g=await Yn(f,this.getHass(),{...e,stream:h},this.video,n)}catch(v){if(!i())return;c=S(v),N.info(`${h} did not start over ${f}: ${c}`);continue}if(!i()){g.close();return}this.session=g;let m=await new Promise((v)=>{r=v,Gn(this.video,f==="hls"?Vn:Un).then((P)=>v(P?!0:`No video arrived over ${f.toUpperCase()}`))});if(r=void 0,!i())return;if(m===!0){if(N.info(`Playing ${h} over ${f}`),h===e.stream)it.delete(h);else if(!Ns(e.stream)&&(it.get(e.stream)??0)>=zs)jn(e.stream),N.warn(`This device cannot play ${e.stream}; it plays the smaller stream ${h}`);return}if(g.close(),this.session=void 0,c=m,N.info(`${h} gave no picture over ${f}: ${c}`),c===Is){let v=(it.get(h)??0)+1;if(it.set(h,v),v<zs)u--;else break}}}s(c)}retry(e){this.session?.close(),this.session=void 0;let t=this.attempt===0,i=t?Wn:Math.min(Bn,1000*2**this.attempt);if(this.attempt++,t)N.info(`Live video of ${this.source?.stream} failed, trying again at once: ${e}`),this.onStatus({state:"connecting"});else N.warn(`Live video of ${this.source?.stream} failed: ${e}`,{retry_in_s:i/1000,attempt:this.attempt}),this.onStatus({state:"retrying",inSeconds:Math.max(1,Math.round(i/1000)),reason:e});this.retryTimer=setTimeout(()=>void this.connect(),i)}}function Yn(e,t,i,s,r){if(e==="mse")return Xn(t,i,s,r);if(e==="webrtc")return Zn(t,i,s,r);return qn(t,i,s,r)}async function qn(e,t,i,s){let r=await ss(e,t.iceEntityId),n=!1,a=()=>{if(n)return;N.warn(`Home Assistant's HLS stream of ${t.iceEntityId} failed`,Ae(i.error)),l(),s("The stream stopped")},l=()=>{n=!0,i.removeEventListener("error",a),i.removeAttribute("src"),i.load()};return i.srcObject=null,i.addEventListener("error",a),i.src=r,i.play().catch(()=>{return}),{mode:"hls",close:l}}function Gn(e,t){if(e.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA&&!e.paused)return Promise.resolve(!0);return new Promise((i)=>{let s=(a)=>{clearTimeout(n),e.removeEventListener("playing",r),i(a)},r=()=>s(!0),n=setTimeout(()=>s(!1),t);e.addEventListener("playing",r)})}async function Zn(e,t,i,s){let[r,n]=await Promise.all([Fe(e,t.iceEntityId),_e(e,t)]),a=new RTCPeerConnection({iceServers:r}),l=!1,c=()=>{if(l=!0,a.close(),n.close(),i.srcObject)i.srcObject=null};a.addTransceiver("video",{direction:"recvonly"}),a.addTransceiver("audio",{direction:"recvonly"});let h=new MediaStream;a.ontrack=(u)=>{if(h.addTrack(u.track),i.srcObject!==h)i.removeAttribute("src"),i.srcObject=h},await Qe(n,a);try{await Je(a,In)}catch(u){throw c(),u}let p=(u)=>{if(!l)c(),s(u)};return a.onconnectionstatechange=()=>{if(a.connectionState==="failed"||a.connectionState==="closed")p(`The WebRTC connection was lost (${a.connectionState})`)},n.onclose=(u)=>p(`The stream connection closed (code ${u.code})`),{mode:"webrtc",close:c}}async function Xn(e,t,i,s){let r=await _e(e,t),n;try{n=await tt(i)}catch(E){throw r.close(),E}let{mediaSource:a,isTypeSupported:l}=n,c=!1,h="",p=(E)=>{if(c)return;N.warn(`This device could not decode ${t.stream}: ${E}`,{codecs:h,...Ae(i.error),source_state:a.readyState}),m(Is)},u=()=>p("the video failed"),f=()=>p("the browser closed the video player"),g=()=>{c=!0,r.close(),i.removeEventListener("error",u),a.removeEventListener("sourceclose",f),n.detach()},m=(E)=>{if(!c)g(),s(E)};i.addEventListener("error",u),a.addEventListener("sourceclose",f),Ke(r,"mse",Ls(l));let v,P=[],H=()=>{if(!v||v.updating||c)return;if(a.readyState!=="open"){p("the video player closed");return}let E=P.shift();if(E){try{v.appendBuffer(E)}catch(Br){p(`adding data failed (${S(Br)})`)}return}if(v.buffered.length===0)return;let _=Hs(i.currentTime,v.buffered.start(0),v.buffered.end(v.buffered.length-1));if(_.seekTo!==void 0)i.currentTime=_.seekTo;if(_.removeEnd!==void 0)v.remove(0,_.removeEnd)};return r.onmessage=(E)=>{if(typeof E.data==="string"){let _=JSON.parse(E.data);if(_.type==="mse"){if(h=_.value,!l(_.value)){p("the codecs are not supported");return}v=a.addSourceBuffer(_.value),v.mode="segments",v.addEventListener("updateend",H)}else if(_.type==="error")m(`go2rtc: ${_.value}`);return}P.push(E.data),H()},r.onclose=(E)=>m(`The stream connection closed (code ${E.code})`),{mode:"mse",close:g}}class Bs extends b{static properties={src:{attribute:!1},lazy:{type:Boolean},failed:{state:!0}};constructor(){super();this.lazy=!1,this.failed=!1}willUpdate(e){if(e.has("src"))this.failed=!1}render(){if(!this.src||this.failed)return this.failed?o`<span class="none"><ha-icon icon="mdi:image-off-outline"></ha-icon>No picture</span>`:d;return o`<img
      src=${this.src}
      alt=""
      draggable="false"
      loading=${this.lazy?"lazy":"eager"}
      @error=${()=>this.failed=!0}
    />`}static styles=[w,y`
      :host {
        display: block;
      }
      img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: var(--ch-still-fit, fill);
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
      }
      .none {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        width: 100%;
        height: 100%;
        background: var(--ch-surface-raised);
        color: var(--ch-text-secondary);
        font-size: 12px;
        font-weight: 600;
        --mdc-icon-size: 22px;
      }
    `]}x("camera-hub-still",Bs);class Fs extends b{static properties={hass:{attribute:!1},camera:{attribute:!1},stream:{attribute:!1},snapshotRefresh:{attribute:!1},suspended:{attribute:!1},status:{state:!0}};constructor(){super();this.onVisibilityChange=()=>this.startOrStop();this.suspended=!1,this.status={state:"connecting"}}connectedCallback(){if(super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibilityChange),this.player)this.startOrStop()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibilityChange),this.player?.stop()}firstUpdated(){let e=this.renderRoot.querySelector("video");this.player=new I(()=>this.hass,e,(t)=>{if(t.state!=="connecting"||this.status.state!=="connecting")this.status=t}),this.startOrStop()}updated(e){if(["camera","stream","suspended"].some((i)=>e.has(i)&&e.get(i)!==void 0))this.startOrStop()}startOrStop(){if(document.hidden||this.suspended){this.player?.stop(),this.status={state:"connecting"};return}this.player?.play({instanceId:this.camera.instance_id,stream:this.stream,iceEntityId:this.camera.entity_id},this.camera.fallback_stream)}select(){this.dispatchEvent(new CustomEvent("camera-select",{detail:this.camera.entity_id,bubbles:!0,composed:!0}))}render(){let e=L(this.hass,this.camera.entity_id),t=this.status.state==="playing",i=e?"Offline":this.status.state==="retrying"?`Trying again in ${this.status.inSeconds} s`:void 0;return o`
      <button class="cell" aria-label="Show ${this.camera.name}" @click=${()=>this.select()}>
        <video class=${t?"on":""} muted playsinline autoplay></video>
        ${e?d:o`<camera-hub-still
              class="snapshot ${t?"faded":""}"
              .src=${M(this.hass,this.camera.entity_id,this.snapshotRefresh)}
            ></camera-hub-still>`}
        <span class="label">
          <span class=${t||e?`dot ${t?"live":""}`:"label-spinner"}></span>${this.camera.name}
        </span>
        ${i?o`<span class="message">${i}</span>`:d}
      </button>
    `}static styles=[w,y`
      :host {
        display: block;
      }
      .cell {
        position: relative;
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        padding: 0;
        border: 0;
        border-radius: var(--ch-radius-tile);
        overflow: hidden;
        background: #000;
        color: inherit;
        font: inherit;
        cursor: pointer;
        touch-action: manipulation;
      }
      video,
      .snapshot {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
        user-select: none;
        -webkit-user-select: none;
      }
      video {
        visibility: hidden;
      }
      video.on {
        visibility: visible;
      }
      /* As in the main view: the detect stream's still can be squeezed. */
      .snapshot {
        object-fit: fill;
        transition: opacity 180ms ease;
      }
      .snapshot.faded {
        opacity: 0;
      }
      .label {
        position: absolute;
        top: 8px;
        left: 8px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: calc(100% - 52px);
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.55);
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .dot {
        flex: none;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--ch-text-secondary);
      }
      .dot.live {
        background: var(--ch-red);
      }
      .message {
        position: absolute;
        left: 8px;
        bottom: 8px;
        padding: 4px 10px;
        border-radius: var(--ch-radius-thumb);
        background: rgba(0, 0, 0, 0.6);
        font-size: 13px;
      }
      .label-spinner {
        flex: none;
        width: 8px;
        height: 8px;
        border: 2px solid rgba(255, 255, 255, 0.25);
        border-top-color: var(--ch-text);
        border-radius: 50%;
        animation: spin 0.9s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `]}x("camera-hub-grid-cell",Fs);function Ws(e,t){return Math.max(0,e-t-210)}function js(e,t,i,s){let r={columns:1,cellWidth:0};for(let n=1;n<=Math.max(1,e);n++){let a=Math.ceil(e/n),l=(t-s*(n-1))/n,c=(i-s*(a-1))/a*1.7777777777777777,h=Math.floor(Math.max(0,Math.min(l,c)));if(h>r.cellWidth)r={columns:n,cellWidth:h}}return r}function st(e,t){if(!e.fallback_stream||t>=960)return e.stream;return e.fallback_stream}var Ys=8;class qs extends b{static properties={hass:{attribute:!1},cameras:{attribute:!1},snapshotRefresh:{attribute:!1},suspended:{attribute:!1},phone:{attribute:!1},wholeScreen:{attribute:!1},shape:{state:!0}};constructor(){super();this.resizeObserver=new ResizeObserver(()=>this.measure());this.onWindowResize=()=>this.measure();this.cameras=[],this.suspended=!1,this.phone=!1,this.wholeScreen=!1}connectedCallback(){super.connectedCallback(),this.resizeObserver.observe(this),window.addEventListener("resize",this.onWindowResize)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver.disconnect(),window.removeEventListener("resize",this.onWindowResize)}willUpdate(e){if(e.has("cameras")||e.has("phone")||e.has("wholeScreen"))this.measure()}measure(){let e=parseFloat(getComputedStyle(this).maxHeight),t=Number.isFinite(e)?e:this.phone?Ws(window.innerHeight,this.getBoundingClientRect().top):1/0,i=js(this.cameras.length,this.clientWidth,t,Ys);if(i.columns!==this.shape?.columns||i.cellWidth!==this.shape?.cellWidth)this.shape=i}render(){let e=this.shape;if(!e||e.cellWidth===0)return o``;return o`
      <div
        class="grid"
        style="grid-template-columns: repeat(${e.columns}, ${e.cellWidth}px); gap: ${Ys}px"
      >
        <slot name="actions"></slot>
        ${As(this.cameras,(t)=>t.entity_id,(t)=>o`<camera-hub-grid-cell
            .hass=${this.hass}
            .camera=${t}
            .stream=${st(t,e.cellWidth)}
            .snapshotRefresh=${this.snapshotRefresh}
            .suspended=${this.suspended}
          ></camera-hub-grid-cell>`)}
      </div>
    `}static styles=[w,y`
      :host {
        display: block;
        max-height: var(--ch-main-max-height, none);
      }
      .grid {
        position: relative;
        display: grid;
        width: fit-content;
        margin-inline: auto;
      }
      /* The card's buttons for the layout, over the top right cell. */
      slot[name="actions"] {
        position: absolute;
        top: var(--ch-inset-top, 8px);
        right: var(--ch-inset-right, 8px);
        z-index: 1;
        display: block;
      }
    `]}x("camera-hub-camera-grid",qs);var qt=le(class extends X{constructor(e){if(super(e),e.type!==z.PROPERTY&&e.type!==z.ATTRIBUTE&&e.type!==z.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Es(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===A||t===d)return t;let{element:i,name:s}=e;if(e.type===z.PROPERTY){if(t===i[s])return A}else if(e.type===z.BOOLEAN_ATTRIBUTE){if(!!t===i.hasAttribute(s))return A}else if(e.type===z.ATTRIBUTE&&i.getAttribute(s)===t+"")return A;return de(e),t}});class Gs extends b{static properties={hass:{attribute:!1},cameras:{attribute:!1},targets:{attribute:!1},casting:{attribute:!1},chosen:{attribute:!1},loading:{attribute:!1},player:{state:!0},busy:{state:!0}};constructor(){super();this.cameras=[],this.targets=[],this.casting=[],this.chosen={cameras:[],live:null},this.busy=!1,this.loading=!1}willUpdate(){if(!this.targets.some((e)=>e.entity_id===this.player))this.player=this.casting[0]??this.targets[0]?.entity_id}close(){this.dispatchEvent(new CustomEvent("cast-close",{bubbles:!0,composed:!0}))}choose(e){this.dispatchEvent(new CustomEvent("cast-choose",{detail:e,bubbles:!0,composed:!0}))}toggle(e,t){let{cameras:i,live:s}=this.chosen;this.choose({cameras:t?[...i,e]:i.filter((r)=>r!==e),live:s})}playerName(){return this.targets.find((e)=>e.entity_id===this.player)?.name??""}castChoice(){let e=this.chosen.cameras.filter((t)=>this.cameras.some((i)=>i.entity_id===t));return{cameras:e,live:Ee({cameras:e,live:this.chosen.live})}}playerCasting(){return this.player!==void 0&&this.casting.includes(this.player)}cast(){let e=this.castChoice(),t=Ht(location.pathname);if(!this.player)return;let i;if(this.playerCasting())i=us(this.hass,this.player,e);else if(t)i=ps(this.hass,this.player,e,t);else return;let s=e.cameras.length===1?"1 camera":`${e.cameras.length} cameras`;this.run(i,{label:`Casting to ${this.playerName()}`,success:`${this.playerName()} shows ${s}`,failure:`${this.playerName()} did not start casting`})}stop(){if(!this.player)return;this.run(ms(this.hass,this.player),{label:`Stopping ${this.playerName()}`,success:`${this.playerName()} stopped casting`,failure:`${this.playerName()} did not stop casting`})}async run(e,t){this.busy=!0,await C(this,t,e),this.busy=!1}render(){let e=Ht(location.pathname),t=this.player,i=this.playerCasting(),s=this.castChoice().live;return o`<div class="backdrop" @click=${()=>this.close()}>
      <div class="sheet" role="dialog" aria-label="Cast" @click=${(r)=>r.stopPropagation()}>
        <div class="head">
          <span>Cast</span>
          <button class="icon-button" aria-label="Close" @click=${()=>this.close()}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        ${this.targets.length>1?o`<label class="field">
              Cast device
              <select @change=${(r)=>this.player=r.target.value}>
                ${this.targets.map((r)=>o`<option value=${r.entity_id} ?selected=${r.entity_id===t}>${r.name}</option>`)}
              </select>
            </label>`:o`<div class="field">Cast device: ${this.playerName()}</div>`}
        ${i?o`<div class="message">${this.playerName()} is casting now.</div>`:d}
        <div class="cameras" role="group" aria-label="Cameras">
          ${this.cameras.map((r)=>{let n=this.chosen.cameras.includes(r.entity_id);return o`<div class="camera">
              <label class="tick">
                <input
                  type="checkbox"
                  .checked=${qt(n)}
                  @change=${(a)=>this.toggle(r.entity_id,a.target.checked)}
                />${r.name}
              </label>
              ${n?o`<label class="live">
                    <input
                      type="radio"
                      name="live"
                      aria-label="Live: ${r.name}"
                      .checked=${qt(r.entity_id===s)}
                      @change=${()=>this.choose({...this.chosen,live:r.entity_id})}
                    />Live
                  </label>`:d}
            </div>`})}
        </div>
        ${e?d:o`<div class="message">Open this card on a dashboard to cast it.</div>`}
        <div class="buttons">
          <button
            class="button"
            ?disabled=${this.busy||this.loading||!i}
            @click=${()=>this.stop()}
          >
            Stop casting
          </button>
          <button
            class="button primary"
            ?disabled=${this.busy||this.loading||!t||!e&&!i||this.castChoice().cameras.length===0}
            @click=${()=>this.cast()}
          >
            ${i?"Update TV":"Cast"}
          </button>
        </div>
      </div>
    </div>`}static styles=[w,y`
      .backdrop {
        position: fixed;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        z-index: 10;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(0, 0, 0, 0.55);
      }
      .sheet {
        display: flex;
        flex-direction: column;
        gap: 14px;
        box-sizing: border-box;
        width: 100%;
        max-width: 420px;
        max-height: 90vh;
        overflow: auto;
        padding: 16px;
        border-radius: var(--ch-radius-main);
        background: var(--ch-bg);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
        font-size: 15px;
      }
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 18px;
        font-weight: 600;
      }
      .icon-button {
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: 50%;
        background: var(--ch-surface);
        color: var(--ch-text);
        cursor: pointer;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 6px;
        color: var(--ch-text-secondary);
      }
      select {
        min-height: 44px;
        padding: 0 10px;
        border: 1px solid var(--ch-hairline);
        border-radius: var(--ch-radius-thumb);
        background: var(--ch-surface);
        color: var(--ch-text);
        font: inherit;
      }
      .cameras {
        display: flex;
        flex-direction: column;
      }
      .camera {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 44px;
      }
      .tick,
      .live {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 44px;
        cursor: pointer;
      }
      .tick {
        flex: 1;
      }
      .live {
        gap: 8px;
        color: var(--ch-text-secondary);
      }
      input[type="checkbox"],
      input[type="radio"] {
        width: 20px;
        height: 20px;
        margin: 0;
        accent-color: var(--ch-accent);
      }
      .message {
        color: var(--ch-text-secondary);
      }
      .buttons {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
      }
      .button {
        min-height: 44px;
        padding: 0 18px;
        border: 1px solid var(--ch-hairline);
        border-radius: 999px;
        background: var(--ch-surface);
        color: var(--ch-text);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
        touch-action: manipulation;
      }
      .button.primary {
        border-color: transparent;
        background: var(--ch-accent);
        color: #fff;
      }
      .button:disabled {
        opacity: 0.45;
        cursor: default;
      }
    `]}x("camera-hub-cast-dialog",Gs);var Zs=le(class extends X{constructor(){super(...arguments),this.key=d}render(e,t){return this.key=e,t}update(e,[t,i]){return t!==this.key&&(de(e),this.key=t),i}});function Gt(e,t,i){let s=Math.floor(Math.min(t,i*16/9)),r=Math.floor(s*9/16),n=Math.floor((t-s)/2),a=Math.floor((i-r)/2);if(e===0)return{live:{x:n,y:a,width:s,height:r},stills:[]};let l=4;while(2*l-1<e)l++;let c=Math.floor(s/l),h=Math.floor(c*9/16),p=e<l?Math.floor(h/2):0,u=(g,m,v=1)=>({x:n+g*c,y:a+p+m*h,width:v*c,height:v*h}),f=[...Array.from({length:l},(g,m)=>u(l-1,m)),...Array.from({length:l-1},(g,m)=>u(m,l-1))];return{live:u(0,0,l-1),stills:f.slice(0,e)}}class Xs extends b{static properties={hass:{attribute:!1},camera:{attribute:!1},stream:{attribute:!1},label:{attribute:!1},snapshotRefresh:{attribute:!1},status:{state:!0}};constructor(){super();this.status={state:"connecting"}}firstUpdated(){this.player=new I(()=>this.hass,this.renderRoot.querySelector("video"),(e)=>{this.status=e}),this.play()}updated(e){if(e.has("stream")&&e.get("stream")!==void 0)this.play()}disconnectedCallback(){super.disconnectedCallback(),this.player?.stop()}play(){this.player?.play({instanceId:this.camera.instance_id,stream:this.stream,iceEntityId:this.camera.entity_id},this.camera.fallback_stream)}render(){let e=L(this.hass,this.camera.entity_id),t=this.status.state==="playing",i=e?"Offline":this.status.state==="retrying"?`Trying again in ${this.status.inSeconds} s`:void 0;return o`
      <video muted playsinline autoplay></video>
      ${t||e?d:o`<img src=${M(this.hass,this.camera.entity_id,this.snapshotRefresh)??""} alt="" />`}
      <span class="label">${this.label}</span>
      ${i?o`<span class="message">${i}</span>`:d}
    `}static styles=[w,y`
      :host {
        position: absolute;
        display: block;
        background: #000;
      }
      /* In the normal flow, the size of the box. */
      video {
        display: block;
        width: 100%;
        height: 100%;
      }
      img {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
      }
      .label,
      .message {
        position: absolute;
        left: 12px;
        padding: 4px 12px;
        background: rgba(0, 0, 0, 0.6);
        font-size: 18px;
        font-weight: 600;
      }
      .label {
        top: 12px;
      }
      .message {
        bottom: 12px;
      }
    `]}x("camera-hub-tv-live",Xs);var Kn=k("cast"),Jn=15000;class Js extends b{static properties={hass:{attribute:!1},cameras:{attribute:!1},snapshotRefresh:{attribute:!1},doorbell:{attribute:!1},list:{state:!0},size:{state:!0},error:{state:!0}};constructor(){super();this.onWindowResize=()=>this.size=[window.innerWidth,window.innerHeight];this.size=[window.innerWidth,window.innerHeight]}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this.onWindowResize),this.subscribe()}updated(){this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this.onWindowResize),clearTimeout(this.retryTimer),this.retryTimer=void 0,this.unsubscribe?.then((e)=>e()).catch(()=>{return}),this.unsubscribe=void 0}subscribe(){if(!this.hass||this.unsubscribe||this.retryTimer)return;this.unsubscribe=Dt(this.hass,(e)=>{this.list=e,this.error=void 0}),this.unsubscribe.catch((e)=>{this.error=S(e),Kn.error(`The TV cannot get the cast cameras: ${this.error}`),this.unsubscribe=void 0,this.retryTimer=setTimeout(()=>{this.retryTimer=void 0,this.subscribe()},Jn)})}camera(e){return this.cameras.find((t)=>t.entity_id===e)}render(){let[e,t]=this.size;if(!this.list)return this.error?o`<div class="notice">The cast cameras did not load: ${this.error}. Trying again…</div>`:d;if(this.doorbell){let{live:n}=Gt(0,e,t);return this.live(this.doorbell,n,`${this.doorbell.name} · The doorbell rang`)}let i=this.camera(Ee(this.list));if(!i)return o`<div class="notice">No cameras are cast to this TV.</div>`;let s=this.list.cameras.filter((n)=>n!==i.entity_id).map((n)=>this.camera(n)).filter((n)=>n!==void 0),r=Gt(s.length,e,t);return o`
      ${this.live(i,r.live,i.name)}
      ${s.map((n,a)=>this.still(n,r.stills[a]))}
    `}live(e,t,i){return Zs(e.entity_id,o`<camera-hub-tv-live
        style=${Ks(t)}
        .hass=${this.hass}
        .camera=${e}
        .stream=${st(e,t.width)}
        .label=${i}
        .snapshotRefresh=${this.snapshotRefresh}
      ></camera-hub-tv-live>`)}still(e,t){return o`<div class="still" style=${Ks(t)}>
      ${L(this.hass,e.entity_id)?o`<span class="offline">Offline</span>`:o`<camera-hub-still .src=${M(this.hass,e.entity_id,this.snapshotRefresh)}></camera-hub-still>`}
      <span class="label">${e.name}</span>
    </div>`}static styles=[w,y`
      /* The whole screen, whatever the page around the card does: no
         padding or scrolling moves the boxes. */
      :host {
        position: fixed;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background: #000;
      }
      .still {
        position: absolute;
        box-sizing: border-box;
        border: 2px solid #000;
      }
      .still camera-hub-still {
        width: 100%;
        height: 100%;
      }
      .label,
      .offline {
        position: absolute;
        left: 8px;
        padding: 2px 8px;
        background: rgba(0, 0, 0, 0.6);
        font-size: 14px;
        font-weight: 600;
      }
      .label {
        top: 8px;
      }
      .offline {
        bottom: 8px;
        color: var(--ch-text-secondary);
      }
      .notice {
        padding: 24px;
        color: var(--ch-text-secondary);
        font-size: 20px;
      }
    `]}function Ks(e){return`left: ${e.x}px; top: ${e.y}px; width: ${e.width}px; height: ${e.height}px`}x("camera-hub-cast-screen",Js);var Qn=400;function he(e){return new Date(e*1000).toLocaleTimeString([],{hour:"numeric",minute:"2-digit",second:"2-digit"})}var ea={shortest:`A clip is ${Ii} s at least.`,longest:`A clip is ${Ui/60} min at most.`,latest:`Frigate writes the recording ${re} s behind live; the clip ends there.`};class Qs extends b{static properties={hass:{attribute:!1},camera:{attribute:!1},clip:{attribute:!1},now:{attribute:!1},playable:{attribute:!1},missing:{state:!0}};constructor(){super();this.clip=B,this.now=Date.now()/1000,this.playable=!0}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.gapsTimer)}updated(e){let t=this.range();if(!t||!e.has("clip")||this.clip.phase==="finalizing")return;if(this.missing&&this.missing.range.start===t.start&&this.missing.range.end===t.end)return;clearTimeout(this.gapsTimer),this.gapsTimer=setTimeout(()=>void this.loadGaps(t),Qn)}range(){return this.clip.phase==="idle"||this.clip.phase==="recording"?void 0:this.clip.range}async loadGaps(e){let t=this.camera;try{let i=await Ve(this.hass,t.instance_id,t.frigate_name,e.start,e.end);if(t===this.camera)this.missing={range:e,gaps:Xi(e,i)}}catch(i){if(t===this.camera)this.missing={range:e,error:S(i)}}}send(e){this.dispatchEvent(new CustomEvent("clip-edit",{detail:e,bubbles:!0,composed:!0}))}nudgeButtons(e,t,i){return o`<div class="nudges" role="group" aria-label=${t}>
      <span class="nudge-label">${t}</span>
      <button ?disabled=${i} @click=${()=>this.send({action:"nudge",edge:e,seconds:-$e})}>
        −${$e} s
      </button>
      <button ?disabled=${i} @click=${()=>this.send({action:"nudge",edge:e,seconds:$e})}>
        +${$e} s
      </button>
    </div>`}note(e){let t=this.clip;if(t.phase==="failed")return o`<p class="note problem" role="alert">${t.message}</p>`;if(t.phase==="saved")return o`<p class="note done" role="status">${t.message}</p>`;let i=[];if((t.phase==="editing"||t.phase==="finalizing")&&t.limit)i.push(ea[t.limit]);let s=this.missing;if(s&&s.range.start===e.start&&s.range.end===e.end){if("error"in s)i.push(`Could not check the recording: ${s.error}`);else if(s.gaps.length===1&&R(s.gaps[0])>=R(e)-2)i.push("Frigate has no recording in this range. Move the handles to recorded time.");else if(s.gaps.length>0){let r=s.gaps.map((n)=>`${he(n.start)}–${he(n.end)}`).join(", ");i.push(`No recording ${r}. The clip saves the recorded part.`)}}if(i.length===0)return o`<p class="note">Drag the handles on the timeline, or move them by 5 s here.</p>`;return o`${i.map((r)=>o`<p class="note warning">${r}</p>`)}`}render(){let e=this.clip;if(e.phase==="finalizing"){let r=Bi(e,this.now)??0,n=1-r/re;return o`<section class="editor" aria-label="Clip">
        <div class="head">
          <span class="title">Clip of ${O(R(e.range))}</span>
          <span class="times">${he(e.range.start)} – ${he(e.range.end)}</span>
        </div>
        <p class="note" role="status">Frigate is writing the last seconds. The clip opens here in ${r} s.</p>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(n*100)}>
          <span style="width: ${Math.min(100,Math.max(0,n*100))}%"></span>
        </div>
        <div class="actions">
          <button class="secondary" @click=${()=>this.send({action:"cancel"})}>Cancel</button>
        </div>
      </section>`}let t=this.range();if(!t)return d;let i=e.phase==="saving",s=e.phase==="saved";return o`<section class="editor" aria-label="Clip">
      <div class="head">
        <span class="times">
          <span>Start <b>${he(t.start)}</b></span>
          <span>End <b>${he(t.end)}</b></span>
          <span class="length">${O(R(t))}</span>
        </span>
      </div>
      ${s?d:o`<div class="nudge-row">
            ${this.nudgeButtons("start","Start",i)} ${this.nudgeButtons("end","End",i)}
          </div>`}
      ${this.note(t)}
      <div class="actions">
        ${s?o`<button class="primary" @click=${()=>this.send({action:"cancel"})}>Done</button>`:o`
              <button class="secondary" ?disabled=${i} @click=${()=>this.send({action:"cancel"})}>
                Cancel
              </button>
              ${this.playable?o`<button class="secondary" ?disabled=${i} @click=${()=>this.send({action:"preview"})}>
                    <ha-icon icon="mdi:play"></ha-icon>Preview
                  </button>`:d}
              <button class="primary" ?disabled=${i} @click=${()=>this.send({action:"save"})}>
                ${i?o`<span class="spinner"></span>Saving…`:o`<ha-icon icon="mdi:download"></ha-icon>${e.phase==="failed"?"Try again":"Save"}`}
              </button>
            `}
      </div>
    </section>`}static styles=[w,y`
      :host {
        display: block;
        container-type: inline-size;
      }
      .editor {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 12px;
        border-radius: var(--ch-radius-tile);
        background: var(--ch-surface);
        box-shadow: inset 0 0 0 1px rgba(255, 176, 32, 0.5);
      }
      .head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 4px 12px;
      }
      .title {
        font-weight: 700;
      }
      .times {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 12px;
        font-size: 14px;
        color: var(--ch-text-secondary);
        font-variant-numeric: tabular-nums;
      }
      .times b {
        color: var(--ch-text);
      }
      .length {
        color: var(--ch-amber);
        font-weight: 700;
      }
      .nudge-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 16px;
      }
      .nudges {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .nudge-label {
        min-width: 36px;
        font-size: 13px;
        color: var(--ch-text-secondary);
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 40px;
        min-width: 56px;
        padding: 0 12px;
        border: 1px solid var(--ch-hairline);
        border-radius: 999px;
        background: var(--ch-surface-raised);
        color: var(--ch-text);
        font: inherit;
        font-size: 13px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        touch-action: manipulation;
        --mdc-icon-size: 18px;
      }
      button:disabled {
        opacity: 0.5;
        cursor: default;
      }
      /* A phone: both handles' buttons in one row. */
      @container (max-width: 420px) {
        .nudge-row {
          gap: 8px 12px;
        }
        .nudges {
          gap: 4px;
        }
        .nudge-label {
          min-width: 0;
        }
        .nudges button {
          min-width: 48px;
          padding: 0 8px;
        }
      }
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }
      .primary {
        border-color: var(--ch-accent);
        background: var(--ch-accent);
        color: #fff;
      }
      .note {
        margin: 0;
        font-size: 13px;
        color: var(--ch-text-secondary);
      }
      .note.warning {
        color: var(--ch-amber);
      }
      .note.problem {
        color: var(--ch-red);
      }
      .note.done {
        color: var(--ch-text);
      }
      .progress {
        height: 4px;
        border-radius: 2px;
        background: var(--ch-hairline);
        overflow: hidden;
      }
      .progress span {
        display: block;
        height: 100%;
        background: var(--ch-amber);
        transition: width 1s linear;
      }
      .spinner {
        width: 12px;
        height: 12px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-top-color: #fff;
        border-radius: 50%;
        animation: ch-spin 0.9s linear infinite;
      }
      @keyframes ch-spin {
        to {
          transform: rotate(360deg);
        }
      }
    `]}x("camera-hub-clip-editor",Qs);function er(e){let t=e.split(/\r?\n/).map((a)=>a.trim());if(t[0]!=="#EXTM3U")throw Error("Not an HLS playlist");let i,s,r=0,n=[];for(let a of t)if(a.startsWith("#EXT-X-MAP:"))i=/URI="([^"]+)"/.exec(a)?.[1];else if(a.startsWith("#EXTINF:"))s=Number.parseFloat(a.slice(8));else if(a&&!a.startsWith("#")&&s!==void 0)n.push({uri:a,start:r,duration:s}),r+=s,s=void 0;if(!i)throw Error("The playlist has no fMP4 init segment");return{initUri:i,segments:n,duration:r}}function K(e,t){if(e.length===0)return-1;let i=0,s=e.length-1;while(i<s){let r=Math.ceil((i+s)/2);if(e[r].start<=t)i=r;else s=r-1}return i}function Pe(e,t){let i=new URL(e),s=new URL(t,i),r=i.searchParams.get("authSig");if(r&&!s.searchParams.has("authSig"))s.searchParams.set("authSig",r);return s.toString()}function J(e,t,i=0){let[s,r,n,a]=[...t].map((l)=>l.charCodeAt(0));for(let l=i;l+3<e.length;l++)if(e[l]===s&&e[l+1]===r&&e[l+2]===n&&e[l+3]===a)return l;return-1}var Zt=(e)=>e.toString(16).toUpperCase().padStart(2,"0");function ta(e){let t=J(e,"avcC");if(t>=0)return`avc1.${Zt(e[t+5])}${Zt(e[t+6])}${Zt(e[t+7])}`;let i=J(e,"hvcC");if(i>=0){let s=e[i+5]&31,r=e[i+16];return`hvc1.${s}.6.L${r}.B0`}return}function ia(e){if(J(e,"Opus")>=0)return"opus";if(J(e,"fLaC")>=0)return"flac";let t=J(e,"mp4a");if(t<0)return;let i=J(e,"esds",t);return`mp4a.40.${(i>=0?sa(e,i+8):void 0)??2}`}function sa(e,t){let i=(h)=>{let p=e[h],u=0,f=h+1;for(let g=0;g<4;g++,f++)if(u=u<<7|e[f]&127,!(e[f]&128)){f++;break}return{tag:p,body:f,end:f+u}},s=i(t);if(s.tag!==3)return;let r=e[s.body+2],n=s.body+3;if(r&128)n+=2;if(r&64)n+=1+e[n];if(r&32)n+=2;let a=i(n);if(a.tag!==4)return;let l=i(a.body+13);if(l.tag!==5)return;let c=e[l.body]>>3;return c>0?c:void 0}function tr(e){let t=[ta(e),ia(e)].filter(Boolean);if(t.length===0)throw Error("The recording has no known codec");return t.join(",")}function ir(e){for(let t of["avc1","hvc1","hev1"]){let i=J(e,t);if(i<0||i+32>e.length)continue;let s=i+4+24,r=e[s]<<8|e[s+1],n=e[s+2]<<8|e[s+3];if(r>0&&n>0)return{width:r,height:n}}return}class Xt{constructor(e,t,i){this.segments=e;this.io=t;this.aheadSeconds=i;this.loaded=new Set;this.closed=!1}isLoaded(e){return this.loaded.has(e)}update(){if(this.closed)return;let e=K(this.segments,this.io.position()),t=this.run;if(t){if(e<0||this.loaded.has(e)||t.current===e)return;t.abort.abort()}this.start()}forget(e){for(let t of[...this.loaded])if(e(this.segments[t]))this.loaded.delete(t)}close(){this.closed=!0,this.run?.abort.abort()}next(){let e=this.io.position(),t=K(this.segments,e);if(t<0)return;for(let i=t;i<this.segments.length;i++){if(i>t&&this.segments[i].start>e+this.aheadSeconds)return;if(!this.loaded.has(i))return i}return}async start(){let e={abort:new AbortController};this.run=e;try{for(let t=this.next();t!==void 0;t=this.next()){e.current=t;let i=await this.io.download(t,e.abort.signal);if(e.abort.signal.aborted||this.closed)return;if(await this.io.append(t,i),this.loaded.add(t),this.io.onLoaded(t),e.abort.signal.aborted||this.closed)return}}catch(t){if(!e.abort.signal.aborted&&!this.closed)this.io.onError(t,e.current??-1)}finally{if(this.run===e)this.run=void 0}}}var ra=60000,na=25165824;function aa(e){let t=new URL(e,location.href);return t.searchParams.delete("authSig"),t.toString()}class sr{constructor(e=Date.now){this.now=e;this.entries=new Map}fetch(e,t){this.expire();let i=aa(e),s=this.entries.get(i);if(s)return s.bytes;let r=oa(e,t),n={bytes:r,at:this.now(),size:0};return this.entries.set(i,n),r.then((a)=>{n.size=a.byteLength,this.trim()},()=>{if(this.entries.get(i)===n)this.entries.delete(i)}),r}expire(){let e=this.now();for(let[t,i]of this.entries)if(e-i.at>ra)this.entries.delete(t)}trim(){let e=0;for(let t of this.entries.values())e+=t.size;for(let[t,i]of this.entries){if(e<=na)break;e-=i.size,this.entries.delete(t)}}}async function oa(e,t){let i;try{i=await fetch(e,{signal:t})}catch(s){if(s.name==="AbortError")throw s;throw Error(`Could not reach Home Assistant to load the recording (${s.message})`)}if(!i.ok)throw Error(i.status===404?"There is no recording for this time":`A part of the recording did not load (HTTP ${i.status})`);return i.arrayBuffer()}var Re=new sr;async function Kt(e,t){let i=await Re.fetch(e,t);return er(new TextDecoder().decode(i))}async function rt(e,t=0,i){let s=await Kt(e,i),r=K(s.segments,t),n=[Re.fetch(Pe(e,s.initUri),i)];if(r>=0)n.push(Re.fetch(Pe(e,s.segments[r].uri),i));await Promise.all(n)}var nt=k("recording"),rr=30,la=60;class Jt extends Error{}class Me{constructor(e,t){this.video=e;this.onState=t;this.playlistUrl="";this.markSourceReady=()=>{};this.operations=Promise.resolve();this.target=0;this.started=!1;this.closed=!1;this.failed=!1;this.native=!1;this.abort=new AbortController;this.label="";this.recording="";this.onProgress=()=>this.loader?.update();this.onVideoError=()=>this.fail(Error("The video failed"));this.onSourceClose=()=>this.fail(Error("The browser closed the video player"))}get duration(){if(this.native)return Number.isFinite(this.video.duration)?this.video.duration:0;return this.playlist?.duration??0}seek(e){if(this.target=e,this.buffer||this.native)this.video.currentTime=e;else this.loader?.update()}async load(e,t=0){if(this.target=t,this.onState("loading"),this.recording=new URL(e,location.href).pathname,this.video.addEventListener("error",this.onVideoError),!Te()&&et(this.video)){await this.loadNative(e);return}try{if(this.playlist=await this.shared(()=>Kt(e,this.abort.signal),this.abort.signal),this.playlistUrl=e,this.playlist.segments.length===0)throw Error("There is no recording for this time");this.sourceReady=new Promise((c)=>this.markSourceReady=c);let i=this.playlist;this.loader=new Xt(i.segments,{position:()=>this.buffer?this.video.currentTime:this.target,download:(c,h)=>this.fetchBytes(i.segments[c].uri,h),append:async(c,h)=>{await this.sourceReady,nt.debug("Appending a segment",{recording:this.recording,index:c,start_s:i.segments[c].start}),await this.append(h)},onLoaded:()=>this.onSegmentLoaded(),onError:(c,h)=>this.fail(c,h>=0?{segment:h,segment_start_s:Math.round(i.segments[h].start)}:void 0)},rr),this.loader.update();let s=new Uint8Array(await this.fetchBytes(this.playlist.initUri,this.abort.signal)),r=tr(s);this.label=Ds(r,ir(s)),nt.info("Loading a recording",{recording:this.recording,codecs:r,video:this.label,segments:this.playlist.segments.length,duration_s:Math.round(this.playlist.duration),start_s:Math.round(this.target)}),this.attached=await tt(this.video);let{mediaSource:n}=this.attached;n.addEventListener("sourceclose",this.onSourceClose),n.duration=this.playlist.duration;let a=`video/mp4; codecs="${r}"`;if(!this.attached.isTypeSupported(a))throw new Jt(`This device cannot play this video format (${this.label})`);let l=n.addSourceBuffer(a);l.mode="segments",this.buffer=l,await this.append(s.buffer),this.video.currentTime=this.target,this.video.addEventListener("timeupdate",this.onProgress),this.video.addEventListener("seeking",this.onProgress),this.markSourceReady()}catch(i){this.fail(i)}}onSegmentLoaded(){if(this.closed||this.failed||!this.buffer||!this.loader)return;if(this.trim(),this.started)return;let e=K(this.playlist?.segments??[],this.video.currentTime);if(e<0||!this.loader.isLoaded(e))return;this.started=!0,this.onState("ready"),this.video.play().catch(()=>{return})}close(){if(this.closed=!0,this.abort.abort(),this.loader?.close(),this.removeListeners(),this.native)this.video.removeAttribute("src"),this.video.load();this.attached?.detach()}removeListeners(){this.video.removeEventListener("timeupdate",this.onProgress),this.video.removeEventListener("seeking",this.onProgress),this.video.removeEventListener("error",this.onVideoError),this.attached?.mediaSource.removeEventListener("sourceclose",this.onSourceClose)}fail(e,t){if(this.closed||this.failed)return;this.failed=!0,this.removeListeners(),this.abort.abort(),this.loader?.close();let i=Os(this.video.error,this.label)??S(e),s=this.video.error?.code,r=e instanceof Jt||s===MediaError.MEDIA_ERR_DECODE||s===MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED;nt.error(`A recording did not play: ${i}`,{recording:this.recording,video:this.label,cause:S(e),...Ae(this.video.error),source_state:this.attached?.mediaSource.readyState,position_s:Math.round(this.video.currentTime),...t}),this.onState("error",{message:i,undecodable:r})}async loadNative(e){this.native=!0;let t=this.video;t.srcObject=null,t.src=e,nt.info("Loading a recording over native HLS",{recording:this.recording});let i=await new Promise((s)=>{let r=(l)=>{t.removeEventListener("loadedmetadata",n),t.removeEventListener("error",a),s(l)},n=()=>r(!0),a=()=>r(!1);t.addEventListener("loadedmetadata",n),t.addEventListener("error",a)});if(this.closed||this.failed)return;if(!i){this.fail(Error("The recording is not available"));return}t.currentTime=this.target,this.onState("ready"),t.play().catch(()=>{return})}async trim(){let e=this.playlist,t=this.buffer;if(!e||!t)return;let i=this.video.currentTime-la,s=this.video.currentTime+rr*2;if(i>0)await this.remove(0,i);if(s<e.duration)await this.remove(s,e.duration);this.loader?.forget((r)=>r.start+r.duration<=i||r.start>=s)}fetchBytes(e,t){let i=this.playlistUrl?Pe(this.playlistUrl,e):e;if(t!==this.abort.signal){let r=()=>n.abort(),n=new AbortController;this.abort.signal.addEventListener("abort",r,{once:!0}),t.addEventListener("abort",r,{once:!0}),t=n.signal}let s=t;return this.shared(()=>Re.fetch(i,s),s)}async shared(e,t){try{return await this.wait(e(),t)}catch(i){if(i.name!=="AbortError"||t.aborted)throw i;return this.wait(e(),t)}}wait(e,t){return new Promise((i,s)=>{if(t.aborted){s(new DOMException("The player closed","AbortError"));return}let r=()=>s(new DOMException("The player closed","AbortError"));t.addEventListener("abort",r,{once:!0}),e.then((n)=>{t.removeEventListener("abort",r),i(n)},(n)=>{t.removeEventListener("abort",r),s(n)})})}append(e){return this.whenIdle(()=>this.buffer.appendBuffer(e))}remove(e,t){if(t<=e)return Promise.resolve();return this.whenIdle(()=>this.buffer.remove(e,t))}whenIdle(e){let t=this.operations.then(()=>this.run(e));return this.operations=t.catch(()=>{return}),t}run(e){let t=this.buffer;if(!t)return Promise.resolve();if(this.attached?.mediaSource.readyState!=="open")return Promise.reject(Error("The browser closed the video player"));return new Promise((i,s)=>{let r=()=>{t.removeEventListener("error",n),i()},n=()=>{t.removeEventListener("updateend",r),s(Error("The browser could not play this part of the recording"))};t.addEventListener("updateend",r,{once:!0}),t.addEventListener("error",n,{once:!0});try{e()}catch(a){t.removeEventListener("updateend",r),t.removeEventListener("error",n),s(a)}})}}var Qt=[1,2,4];function Le(e,t){return C(e,{label:"Starting the video",failure:"The video did not play"},()=>t.play().catch((i)=>{if(i.name!=="AbortError")throw i}))}class nr extends b{static properties={mode:{attribute:!1},paused:{attribute:!1},muted:{attribute:!1},position:{attribute:!1},duration:{attribute:!1},clockStart:{attribute:!1},rate:{attribute:!1},talk:{attribute:!1},rewinding:{attribute:!1},timeline:{attribute:!1},ptz:{attribute:!1},ptzOpen:{attribute:!1},pinned:{attribute:!1},clip:{attribute:!1},canSaveClip:{attribute:!1},dragging:{state:!0}};constructor(){super();this.mode="live",this.paused=!1,this.muted=!0,this.position=0,this.duration=0,this.rate=1,this.rewinding=!1,this.timeline=!1,this.ptz=!1,this.ptzOpen=!1,this.pinned=!1,this.clip={kind:"record"},this.canSaveClip=!0}pinButton(){return this.button(this.pinned?"mdi:pin":"mdi:pin-outline",this.pinned?"Unpin this camera":"Pin this camera",{action:"pin"},`pin ${this.pinned?"on":""}`)}clipButton(){let e=this.clip;if(e.kind==="stop")return o`<button
        class="control recording ${e.warning?"warning":""}"
        aria-label=${`Stop recording, ${e.elapsed}`}
        title="Stop recording"
        @click=${(t)=>{t.stopPropagation(),this.send({action:"stop-recording"})}}
      >
        <ha-icon icon="mdi:stop"></ha-icon><span class="elapsed">${e.elapsed}</span>
      </button>`;if(e.kind==="edit")return this.button("mdi:content-cut","Open the clip",{action:"edit-clip"},"on");return this.mode==="live"?this.button("mdi:record-rec","Record a clip",{action:"record"},"extra"):this.button("mdi:content-cut","Save a clip",{action:"edit-clip"})}timelineButton(){if(!this.timeline)return d;return this.button("mdi:history",this.rewinding?"Close timeline":"Timeline",{action:"timeline"},this.rewinding?"on":"")}send(e){this.dispatchEvent(new CustomEvent("control",{detail:e,bubbles:!0,composed:!0}))}button(e,t,i,s=""){return o`<button
      class="control ${s}"
      aria-label=${t}
      title=${t}
      @click=${(r)=>{r.stopPropagation(),this.send(i)}}
    >
      <ha-icon icon=${e}></ha-icon>
    </button>`}timeLabel(e){if(this.mode==="playback"&&this.clockStart!==void 0)return new Date((this.clockStart+e)*1000).toLocaleTimeString([],{hour:"numeric",minute:"2-digit",second:"2-digit"});let t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}render(){return this.mode==="live"?this.renderLive():this.renderPlayback()}renderLive(){let e=this.talk;return o`
      <div class="bar">
        ${this.muted?this.button("mdi:volume-off","Sound on",{action:"unmute"}):this.button("mdi:volume-high","Sound off",{action:"mute"})}
        ${e?o`<button
              class="control talk ${e.active?"active":""} ${e.available?"":"unavailable"}"
              aria-label="Hold to talk"
              title=${e.reason??"Hold to talk"}
              @pointerdown=${(t)=>{t.stopPropagation(),t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId),this.send({action:"talk-start"})}}
              @pointerup=${()=>this.send({action:"talk-stop"})}
              @pointercancel=${()=>this.send({action:"talk-stop"})}
              @contextmenu=${(t)=>t.preventDefault()}
              @click=${(t)=>t.stopPropagation()}
            >
              <ha-icon icon=${e.active?"mdi:microphone":"mdi:microphone-outline"}></ha-icon>
            </button>`:d}
        ${this.ptz?this.button("mdi:arrow-all",this.ptzOpen?"Close pan and tilt":"Pan and tilt",{action:"ptz"},this.ptzOpen?"on":""):d}
        <span class="spacer"></span>
        ${this.button("mdi:camera-outline","Save a picture",{action:"snapshot"},"extra")}
        ${this.clipButton()}
        ${this.pinButton()}
        ${this.timelineButton()}
      </div>
    `}renderPlayback(){let e=this.dragging??this.position;return o`
      <div class="bar">
        ${this.paused?this.button("mdi:play","Play",{action:"play"}):this.button("mdi:pause","Pause",{action:"pause"})}
        ${this.button("mdi:rewind-10","Back 10 seconds",{action:"skip",seconds:-10},"skip")}
        ${this.button("mdi:fast-forward-10","Forward 10 seconds",{action:"skip",seconds:10},"skip")}
        <div class="position">
          <span class="time">${this.timeLabel(e)}</span>
          <input
            class="seek"
            type="range"
            min="0"
            max=${Math.max(this.duration,0.1)}
            step="0.1"
            .value=${String(e)}
            aria-label="Position"
            @click=${(t)=>t.stopPropagation()}
            @input=${(t)=>this.dragging=Number(t.target.value)}
            @change=${(t)=>{let i=Number(t.target.value);this.dragging=void 0,this.send({action:"seek",seconds:i})}}
          />
          ${this.mode==="clip"?o`<span class="time">${this.timeLabel(this.duration)}</span>`:d}
        </div>
        <button
          class="control rate"
          aria-label="Playback speed"
          @click=${(t)=>{t.stopPropagation();let i=Qt[(Qt.indexOf(this.rate)+1)%Qt.length];this.send({action:"rate",rate:i})}}
        >
          ${this.rate}×
        </button>
        ${this.muted?this.button("mdi:volume-off","Sound on",{action:"unmute"}):this.button("mdi:volume-high","Sound off",{action:"mute"})}
        ${this.button("mdi:camera-outline","Save a picture",{action:"snapshot"})}
        ${this.mode==="clip"?this.canSaveClip?this.button("mdi:download","Save the clip",{action:"save-clip"}):d:this.clipButton()}
        ${this.mode==="playback"?this.timelineButton():d}
        ${this.mode==="playback"?this.pinButton():d}
        ${this.mode==="playback"?o`<button
              class="control live"
              aria-label="Back to live"
              @click=${(t)=>{t.stopPropagation(),this.send({action:"live"})}}
            >
              <span class="dot"></span>Live
            </button>`:d}
      </div>
    `}static styles=[w,y`
      :host {
        display: block;
        container-type: inline-size;
      }
      .bar {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 8px 10px;
      }
      .spacer {
        flex: 1;
      }
      .control {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-width: 48px;
        height: 48px;
        padding: 0 10px;
        border: 0;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.45);
        color: var(--ch-text);
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
      }
      .control:active {
        transform: scale(0.94);
      }
      .control.on {
        background: var(--ch-accent);
      }
      .control.unavailable {
        opacity: 0.45;
      }
      .talk {
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
      }
      .talk.active,
      .control.recording {
        background: var(--ch-red);
      }
      .control.recording.warning {
        background: var(--ch-amber);
        color: #000;
      }
      .elapsed {
        font-variant-numeric: tabular-nums;
      }
      .rate {
        min-width: 56px;
        font-variant-numeric: tabular-nums;
      }
      .live .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--ch-red);
      }
      ha-icon {
        --mdc-icon-size: 24px;
      }
      .time {
        min-width: 64px;
        padding: 0 4px;
        font-size: 13px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
        white-space: nowrap;
      }
      /* The time and the seek bar. */
      .position {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .seek {
        flex: 1;
        min-width: 80px;
        height: 48px;
        margin: 0 4px;
        accent-color: var(--ch-accent);
        cursor: pointer;
      }
      /* A phone: the time and the seek bar get their own row, so the
         buttons fit in one row, and the skip buttons, which the seek bar
         makes unneeded, are left out. */
      @container (max-width: 560px) {
        .bar {
          flex-wrap: wrap;
          row-gap: 0;
          padding: 6px 8px;
        }
        .position {
          order: -1;
          flex: 1 0 100%;
        }
        .seek {
          height: 32px;
          margin: 0;
        }
        .skip {
          display: none;
        }
        .bar {
          gap: 4px;
        }
      }
      /* A narrow phone: the buttons fit in one row at 40 px. The camera
         tiles have pin buttons too. */
      @container (max-width: 420px) {
        .control {
          min-width: 40px;
          height: 40px;
          padding: 0 8px;
        }
        .pin:not(.on) {
          display: none;
        }
        .control {
          min-width: 44px;
          height: 44px;
        }
      }
    `]}x("camera-hub-player-controls",nr);var pe={scale:1,x:0,y:0};function ca(e,t,i){let s=Math.min(6,Math.max(1,e.scale));if(s===1)return pe;let r=(n,a)=>Math.min(0,Math.max(a*(1-s),n));return{scale:s,x:r(e.x,t),y:r(e.y,i)}}function ei(e,t,i){let s=t/e.scale;return{scale:t,x:i.x-(i.x-e.x)*s,y:i.y-(i.y-e.y)*s}}class Q{constructor(e,t,i=()=>{return}){this.frame=e;this.stage=t;this.onChange=i;this.state=pe;this.pointers=new Map;this.moved=!1;this.touchToggledAt=0;this.onDown=(e)=>{if(this.onControl(e))return;if(e.pointerType==="mouse"&&e.button!==0)return;if(this.pointers.set(e.pointerId,this.local(e)),this.pointers.size===1)this.downAt=this.local(e),this.moved=!1;if(this.pointers.size===2||this.zoomed)this.frame.setPointerCapture(e.pointerId);this.startGesture()};this.onMove=(e)=>{if(!this.pointers.has(e.pointerId)||!this.gesture)return;this.pointers.set(e.pointerId,this.local(e));let t=[...this.pointers.values()],{state:i,center:s,distance:r}=this.gesture;if(t.length>=2&&r>0){let n={x:(t[0].x+t[1].x)/2,y:(t[0].y+t[1].y)/2},a=i.scale*(Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)/r),l=ei(i,Math.min(6,Math.max(1,a)),s);this.moved=!0,this.set({...l,x:l.x+n.x-s.x,y:l.y+n.y-s.y}),e.preventDefault()}else if(t.length===1&&i.scale>1){let n=t[0].x-s.x,a=t[0].y-s.y;if(!this.moved&&Math.hypot(n,a)<8)return;this.moved=!0,this.set({scale:i.scale,x:i.x+n,y:i.y+a}),e.preventDefault()}};this.onUp=(e)=>{if(!this.pointers.has(e.pointerId))return;let t=this.local(e);this.pointers.delete(e.pointerId);let i=this.pointers.size===0&&!this.moved&&this.downAt!==void 0&&Math.hypot(t.x-this.downAt.x,t.y-this.downAt.y)<8;if(this.pointers.size>0)this.startGesture();else this.gesture=void 0;if(!i||e.pointerType==="mouse")return;let s=Date.now(),r=this.lastTap;if(r&&s-r.time<300&&Math.hypot(t.x-r.point.x,t.y-r.point.y)<30)this.lastTap=void 0,this.touchToggledAt=s,this.toggle(t);else this.lastTap={time:s,point:t}};this.onCancel=(e)=>{if(this.pointers.delete(e.pointerId),this.pointers.size>0)this.startGesture();else this.gesture=void 0};this.onWheel=(e)=>{if(!e.ctrlKey&&!this.zoomed)return;if(this.onControl(e))return;e.preventDefault();let t=Math.exp(-e.deltaY*(e.ctrlKey?0.01:0.002)),i=Math.min(6,Math.max(1,this.state.scale*t));this.set(ei(this.state,i,this.local(e)))};this.onDoubleClick=(e)=>{if(this.onControl(e)||Date.now()-this.touchToggledAt<600)return;this.toggle(this.local(e))};e.addEventListener("pointerdown",this.onDown),e.addEventListener("pointermove",this.onMove),e.addEventListener("pointerup",this.onUp),e.addEventListener("pointercancel",this.onCancel),e.addEventListener("wheel",this.onWheel,{passive:!1}),e.addEventListener("dblclick",this.onDoubleClick),t.style.transformOrigin="0 0",this.apply()}get zoomed(){return this.state.scale>1}get dragged(){return this.moved}reset(){this.set(pe)}destroy(){this.frame.removeEventListener("pointerdown",this.onDown),this.frame.removeEventListener("pointermove",this.onMove),this.frame.removeEventListener("pointerup",this.onUp),this.frame.removeEventListener("pointercancel",this.onCancel),this.frame.removeEventListener("wheel",this.onWheel),this.frame.removeEventListener("dblclick",this.onDoubleClick)}set(e){let t=this.frame.getBoundingClientRect(),i=ca(e,t.width,t.height),s=i.scale!==this.state.scale||i.x!==this.state.x||i.y!==this.state.y;if(this.state=i,this.apply(),s)this.onChange(i)}apply(){let{scale:e,x:t,y:i}=this.state;this.stage.style.transform=e===1?"":`translate(${t}px, ${i}px) scale(${e})`,this.frame.style.touchAction=e===1?"pan-y":"none"}local(e){let t=this.frame.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}onControl(e){return e.composedPath().some((t)=>t instanceof HTMLElement&&t!==this.frame&&t.matches("button, input, [data-no-zoom]"))}startGesture(){let e=[...this.pointers.values()],t=e.length>=2?{x:(e[0].x+e[1].x)/2,y:(e[0].y+e[1].y)/2}:e[0],i=e.length>=2?Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y):0;this.gesture={state:this.state,center:t,distance:i}}toggle(e){this.set(this.zoomed?pe:ei(this.state,2.5,e))}}var da=k("clip");class ar extends b{static properties={hass:{attribute:!1},review:{attribute:!1},instanceId:{attribute:!1},cameraName:{attribute:!1},poster:{state:!0},vodState:{state:!0},message:{state:!0},playing:{state:!0},paused:{state:!0},muted:{state:!0},position:{state:!0},duration:{state:!0},rate:{state:!0}};constructor(){super();this.onKeyDown=(e)=>{if(e.key==="Escape")this.close()};this.vodState="loading",this.playing=!1,this.paused=!1,this.muted=!0,this.position=0,this.duration=0,this.rate=1}get video(){return this.renderRoot.querySelector("video")}get frame(){return this.renderRoot.querySelector(".video")}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this.onKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.onKeyDown),this.zoomPan?.destroy(),this.player?.close()}firstUpdated(){let e=this.video;e.addEventListener("playing",()=>this.playing=!0),e.addEventListener("timeupdate",()=>this.position=e.currentTime),e.addEventListener("durationchange",()=>this.duration=e.duration||0),e.addEventListener("play",()=>this.paused=!1),e.addEventListener("pause",()=>this.paused=!0),this.zoomPan=new Q(this.frame,this.renderRoot.querySelector(".stage")),this.load()}updated(e){if(e.has("review")&&e.get("review"))this.load();if(this.video)this.video.muted=this.muted}load(){let e=this.video;if(!e)return;this.player?.close(),this.zoomPan?.reset(),this.poster=void 0,this.playing=!1,this.position=0,T.get(this.hass,Ge(this.instanceId,this.review)).then((s)=>this.poster=s,()=>{return});let t=Ze(this.instanceId,this.review);if(!t)return;let i=new Me(e,(s,r)=>{this.vodState=s,this.message=r?.message});this.player=i,T.get(this.hass,t).then((s)=>{if(this.player===i)i.load(s)},(s)=>{this.vodState="error",this.message=S(s),da.error(`Home Assistant did not sign the clip link: ${this.message}`,{path:t})})}onControl(e){let t=this.video,i=e.detail;if(!t)return;switch(i.action){case"play":Le(this,t);break;case"pause":t.pause();break;case"seek":t.currentTime=i.seconds;break;case"skip":t.currentTime=Math.max(0,t.currentTime+i.seconds);break;case"rate":this.rate=i.rate,t.playbackRate=i.rate;break;case"mute":this.muted=!0;break;case"unmute":this.muted=!1;break;case"snapshot":{let s=ke(this.cameraName,this.review.start_time+t.currentTime-2,"jpg");C(this,{label:"Saving the picture",failure:"The picture was not saved",success:qe},()=>We(t,s));break}case"save-clip":if(this.review.end_time!==null){let s={instanceId:this.instanceId,camera:this.review.camera,cameraName:this.cameraName},r={start:this.review.start_time-2,end:this.review.end_time+2};C(this,{label:je(s,r),failure:"The clip was not saved",success:(n)=>Ce(r,n)},(n)=>Ye(this.hass,s,r,n))}break;default:break}}close(){this.dispatchEvent(new CustomEvent("clip-close",{bubbles:!0,composed:!0}))}render(){let e=new Date(this.review.start_time*1000),t=e.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),i=e.toLocaleDateString([],{weekday:"short"});return o`
      <div class="backdrop" @click=${this.close}></div>
      <div class="panel" role="dialog" aria-label="Alert clip">
        <div class="header">
          <div class="title">
            <span class="label">${Z(this.review)}</span>
            <span class="meta">${this.cameraName} · ${i} ${t}</span>
          </div>
          <button class="close" @click=${this.close} aria-label="Close">
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        <div class="video">
          <div class="stage">
            <video muted playsinline></video>
            ${this.poster&&!this.playing?o`<img class="poster" src=${this.poster} alt="" draggable="false" />`:d}
          </div>
          ${this.vodState==="error"?o`<div class="message">${this.message}</div>`:!this.playing?o`<div class="spinner"></div>`:d}
          <div class="controls" @control=${this.onControl}>
            <camera-hub-player-controls
              .mode=${"clip"}
              .paused=${this.paused}
              .muted=${this.muted}
              .position=${this.position}
              .duration=${this.duration}
              .rate=${this.rate}
            ></camera-hub-player-controls>
          </div>
        </div>
      </div>
    `}static styles=[w,oe,y`
      :host {
        position: fixed;
        inset: 0;
        z-index: 10;
        display: grid;
        place-items: center;
        padding: 16px;
      }
      .backdrop {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
        animation: fade 150ms ease;
      }
      .panel {
        position: relative;
        width: min(1100px, 100%, calc((100vh - 120px) * 16 / 9));
        animation: rise 180ms ease;
      }
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      .title {
        display: flex;
        flex-direction: column;
      }
      .label {
        font-size: 20px;
        font-weight: 600;
      }
      .meta {
        font-size: 13px;
        color: var(--ch-text-secondary);
      }
      .close {
        display: grid;
        place-items: center;
        width: 56px;
        height: 56px;
        border: 0;
        border-radius: 50%;
        background: var(--ch-surface-raised);
        color: var(--ch-text);
        cursor: pointer;
        touch-action: manipulation;
      }
      .video {
        position: relative;
        aspect-ratio: 16 / 9;
        border-radius: var(--ch-radius-main);
        overflow: hidden;
        background: #000;
      }
      .stage {
        position: absolute;
        inset: 0;
        will-change: transform;
      }
      video,
      .poster {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      video {
        object-fit: contain;
      }
      .poster {
        object-fit: fill;
      }
      .controls {
        position: absolute;
        inset: auto 0 0 0;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
      }
      .message {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        color: var(--ch-text-secondary);
      }
      @keyframes fade {
        from {
          opacity: 0;
        }
      }
      @keyframes rise {
        from {
          opacity: 0;
          transform: translateY(12px);
        }
      }
    `]}x("camera-hub-clip-modal",ar);var ha=[{id:"all",label:"All"},{id:"person",label:"People"},{id:"animal",label:"Animals"},{id:"vehicle",label:"Vehicles"}];class or extends b{static properties={hass:{attribute:!1},cameras:{attribute:!1},store:{attribute:!1},filter:{state:!0},thumbnails:{state:!0},now:{state:!0},revision:{state:!0},layout:{attribute:!1}};constructor(){super();this.cameras=[],this.filter="all",this.thumbnails={},this.now=Date.now(),this.revision=0,this.layout="row"}get instanceId(){return this.cameras[0]?.instance_id}connectedCallback(){super.connectedCallback(),this.clock=setInterval(()=>this.now=Date.now(),30000),this.listen()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock),this.stopListening?.(),this.stopListening=void 0}updated(e){if(e.has("store"))this.listen()}listen(){if(!this.store||this.stopListening)return;this.stopListening=this.store.onChange(()=>{this.revision++,this.signThumbnails()}),this.signThumbnails()}signThumbnails(){let e=this.instanceId;if(!e||!this.hass)return;let t=this.store.reviews.filter((i)=>!this.thumbnails[i.id]);if(t.length===0)return;Promise.all(t.map((i)=>T.get(this.hass,Ge(e,i)).then((s)=>[i.id,s],()=>{return}))).then((i)=>{let s=i.filter((r)=>r!==void 0);if(s.length)this.thumbnails={...this.thumbnails,...Object.fromEntries(s)}})}prepare(e){this.dispatchEvent(new CustomEvent("clip-prepare",{detail:e,bubbles:!0,composed:!0}))}open(e){this.dispatchEvent(new CustomEvent("clip-open",{detail:e,bubbles:!0,composed:!0}))}cameraName(e){return this.cameras.find((t)=>t.frigate_name===e)?.name??e}render(){let t=(this.store?.reviews??[]).filter((i)=>bs(i,this.filter));return o`
      <div class="header ${this.layout==="list"?"wrap":""}">
        ${this.layout==="row"?o`<span class="title">Recent alerts</span>`:d}
        <div class="chips">
          ${ha.map((i)=>o`
              <button
                class="chip ${this.filter===i.id?"on":""}"
                @click=${()=>this.filter=i.id}
              >
                ${i.label}
              </button>
            `)}
        </div>
        <slot name="actions"></slot>
      </div>
      ${this.store?.error?o`<div class="empty">
            Alerts are not available: ${this.store.error}
            <button class="retry" @click=${()=>this.store?.retry()}>Try again</button>
          </div>`:t.length===0?o`<div class="empty">
              ${this.store?.loading?"Loading alerts…":`No alerts in the last ${this.store?.hours??24} hours.`}
            </div>`:this.layout==="list"?this.renderList(t):o`
                <div class="scroller">
                  ${t.map((i)=>this.renderClip(i))}
                </div>
              `}
    `}renderList(e){return xs(e,this.now).map((t)=>o`
        <div class="day">${t.label}</div>
        ${t.reviews.map((i)=>{let s=this.thumbnails[i.id],r=new Date(i.start_time*1000).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),n=ws(i);return o`
            <button class="row" @pointerdown=${()=>this.prepare(i)} @click=${()=>this.open(i)}>
              <span class="thumb">
                ${s?o`<img src=${s} alt="" loading="lazy" />`:d}
                ${n===void 0?o`<span class="now"><span class="dot"></span>Now</span>`:d}
              </span>
              <span class="text">
                <span class="row-label">${Z(i)}</span>
                <span class="row-meta">${this.cameraName(i.camera)}</span>
                <span class="row-meta">${r}${n?` · ${n}`:""}</span>
              </span>
              <ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>
            </button>
          `})}
      `)}renderClip(e){let t=this.thumbnails[e.id],i=e.end_time===null;return o`
      <button class="clip" @pointerdown=${()=>this.prepare(e)} @click=${()=>this.open(e)}>
        ${t?o`<img src=${t} alt="" loading="lazy" />`:d}
        <span class="shade"></span>
        ${i?o`<span class="now"><span class="dot"></span>Now</span>`:d}
        <span class="caption">
          <span class="label">${Z(e)}</span>
          <span class="meta">
            ${this.cameraName(e.camera)} · ${ys(e.start_time,this.now)}
          </span>
        </span>
      </button>
    `}static styles=[w,y`
      :host {
        display: block;
        min-width: 0;
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 10px;
      }
      /* Buttons the card adds at the end of the header. */
      slot[name="actions"] {
        display: contents;
      }
      ::slotted([slot="actions"]) {
        margin-left: auto;
      }
      .title {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ch-text-secondary);
      }
      .chips {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .chip {
        min-height: 36px;
        padding: 0 14px;
        border: 1px solid var(--ch-hairline);
        border-radius: 999px;
        background: var(--ch-surface);
        color: var(--ch-text-secondary);
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
        touch-action: manipulation;
      }
      .chip.on {
        background: var(--ch-accent);
        border-color: var(--ch-accent);
        color: #fff;
      }
      .scroller {
        display: flex;
        gap: var(--ch-gap);
        overflow-x: auto;
        scroll-snap-type: x proximity;
        scrollbar-width: none;
        padding-bottom: 2px;
      }
      .clip {
        position: relative;
        flex: 0 0 176px;
        aspect-ratio: 16 / 9;
        padding: 0;
        border: 0;
        border-radius: var(--ch-radius-thumb);
        overflow: hidden;
        background: var(--ch-surface-raised);
        color: inherit;
        font: inherit;
        text-align: left;
        scroll-snap-align: start;
        cursor: pointer;
        touch-action: manipulation;
      }
      .clip:active {
        transform: scale(0.97);
      }
      .clip img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .shade {
        position: absolute;
        inset: auto 0 0 0;
        height: 60%;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.75));
      }
      .caption {
        position: absolute;
        inset: auto 8px 6px 8px;
        display: flex;
        flex-direction: column;
      }
      .label {
        font-size: 13px;
        font-weight: 700;
      }
      .meta {
        font-size: 11px;
        color: rgba(255, 255, 255, 0.75);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .now {
        position: absolute;
        top: 6px;
        left: 6px;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.6);
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
      }
      .now .dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--ch-red);
      }
      .empty {
        padding: 18px 4px;
        font-size: 14px;
        color: var(--ch-text-secondary);
      }
      .retry {
        margin-left: 8px;
        min-height: 36px;
        padding: 0 14px;
        border: 1px solid var(--ch-hairline);
        border-radius: 999px;
        background: var(--ch-surface);
        color: var(--ch-text);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
        touch-action: manipulation;
      }
      .day {
        margin: 14px 4px 6px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ch-text-secondary);
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 84px;
        padding: 6px;
        border: 0;
        border-radius: var(--ch-radius-tile);
        background: none;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
        touch-action: manipulation;
      }
      .row:active {
        background: var(--ch-surface);
      }
      .thumb {
        position: relative;
        flex: none;
        width: 128px;
        aspect-ratio: 16 / 9;
        border-radius: var(--ch-radius-thumb);
        overflow: hidden;
        background: var(--ch-surface-raised);
      }
      .thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .row-label {
        font-size: 16px;
        font-weight: 600;
      }
      .row-meta {
        font-size: 13px;
        color: var(--ch-text-secondary);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .chevron {
        flex: none;
        color: var(--ch-text-secondary);
      }
      .header.wrap .chips {
        flex-wrap: wrap;
      }
    `]}x("camera-hub-clips-strip",or);var lr=k("talk"),pa=8000,ua=30000;function ee(){if(!window.isSecureContext)return"Talk needs Home Assistant over HTTPS";if(typeof RTCPeerConnection>"u"||!navigator.mediaDevices?.getUserMedia)return"Talk does not work in this app. Open Home Assistant in a web browser to talk.";return}class He{constructor(e,t){this.getHass=e;this.onUpdate=t;this.pressed=!1;this.onVisibilityChange=()=>{if(document.visibilityState==="hidden")this.onPageHide()};this.onPageHide=()=>{this.pressed=!1,this.close(),this.onUpdate({phase:"idle",level:0})}}async press(e){if(this.pressed=!0,clearTimeout(this.closeTimer),this.source&&this.source.stream!==e.stream)this.close();this.source=e;try{let t=ee();if(t)throw Error(t);this.microphone??=navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});let i=this.microphone;if(!this.pc)this.onUpdate({phase:"connecting",level:0}),this.connecting??=this.connect(e);let[s]=await Promise.all([i,this.connecting]);if(!this.pressed||this.microphone!==i)return;await this.sender?.replaceTrack(s.getAudioTracks()[0]??null),this.onUpdate({phase:"talking",level:0}),this.startMeter(s)}catch(t){this.close();let i=ma(t);lr.warn(`Talk to ${e.stream} failed: ${i}`,{error:t.name}),this.onUpdate({phase:"error",level:0,message:i})}}release(){if(this.pressed=!1,this.releaseMicrophone(),this.pc)this.onUpdate({phase:"idle",level:0});clearTimeout(this.closeTimer),this.closeTimer=setTimeout(()=>this.close(),ua)}close(){clearTimeout(this.closeTimer),document.removeEventListener("visibilitychange",this.onVisibilityChange),window.removeEventListener("pagehide",this.onPageHide),this.releaseMicrophone(),this.pc?.close(),this.ws?.close(),this.pc=void 0,this.sender=void 0,this.ws=void 0,this.connecting=void 0}async connect(e){document.addEventListener("visibilitychange",this.onVisibilityChange),window.addEventListener("pagehide",this.onPageHide);let t=this.getHass(),[i,s]=await Promise.all([Fe(t,e.iceEntityId),_e(t,e)]);this.ws=s;let r=new RTCPeerConnection({iceServers:i});this.pc=r,this.sender=r.addTransceiver("audio",{direction:"sendonly"}).sender,await Qe(s,r),await Je(r,pa),r.onconnectionstatechange=()=>{if(r.connectionState==="failed"||r.connectionState==="closed")lr.warn(`The talk connection to ${e.stream} was lost (${r.connectionState})`),this.close(),this.onUpdate({phase:"idle",level:0})}}releaseMicrophone(){this.stopMeter();let e=this.microphone;this.microphone=void 0,this.sender?.replaceTrack(null).catch(()=>{return}),e?.then((t)=>t.getTracks().forEach((i)=>i.stop()),()=>{return}),this.audio?.close().catch(()=>{return}),this.audio=void 0}startMeter(e){if(this.meterFrame!==void 0)return;this.audio??=new AudioContext;let t=this.audio.createAnalyser();t.fftSize=512,this.audio.createMediaStreamSource(e).connect(t);let i=new Uint8Array(t.fftSize),s=()=>{t.getByteTimeDomainData(i);let r=0;for(let n of i)r=Math.max(r,Math.abs(n-128));this.onUpdate({phase:"talking",level:Math.min(1,r/64)}),this.meterFrame=requestAnimationFrame(s)};this.meterFrame=requestAnimationFrame(s)}stopMeter(){if(this.meterFrame!==void 0)cancelAnimationFrame(this.meterFrame);this.meterFrame=void 0}}function ma(e){let t=e.name;if(t==="NotAllowedError")return"Allow the microphone for Home Assistant to talk";if(t==="NotFoundError")return"No microphone found";return S(e)}var fa=[0.15,0.35,0.55,0.75,0.9];class cr extends b{static properties={talk:{attribute:!1}};render(){let e=this.talk;if(!e||e.phase==="idle")return d;if(e.phase==="error")return o`<div class="banner error">
        <ha-icon icon="mdi:microphone-off"></ha-icon>${e.message}
      </div>`;return o`
      <div class="banner">
        <ha-icon icon="mdi:microphone"></ha-icon>
        <span>${e.phase==="connecting"?"Connecting microphone…":"Talking"}</span>
        <span class="meter" aria-hidden="true">
          ${fa.map((t)=>o`<span class="bar ${e.level>=t?"lit":""}"></span>`)}
        </span>
        <span class="hint">Release to stop</span>
      </div>
    `}static styles=[w,y`
      :host {
        position: absolute;
        top: 14px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 3;
        pointer-events: none;
      }
      .banner {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 18px;
        border-radius: 999px;
        background: var(--ch-red);
        color: #fff;
        font-size: 16px;
        font-weight: 700;
        white-space: nowrap;
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
        animation: drop 150ms ease;
        --mdc-icon-size: 22px;
      }
      .banner.error {
        background: var(--ch-amber);
        color: #000;
        font-size: 14px;
      }
      .hint {
        font-size: 12px;
        font-weight: 600;
        opacity: 0.8;
      }
      .meter {
        display: inline-flex;
        align-items: flex-end;
        gap: 3px;
        height: 18px;
      }
      .bar {
        width: 4px;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.35);
      }
      .bar:nth-child(1) {
        height: 6px;
      }
      .bar:nth-child(2) {
        height: 9px;
      }
      .bar:nth-child(3) {
        height: 12px;
      }
      .bar:nth-child(4) {
        height: 15px;
      }
      .bar:nth-child(5) {
        height: 18px;
      }
      .bar.lit {
        background: #fff;
      }
      @keyframes drop {
        from {
          opacity: 0;
          transform: translateY(-8px);
        }
      }
    `]}x("camera-hub-talk-banner",cr);var ti=60000;class dr extends b{static properties={hass:{attribute:!1},camera:{attribute:!1},activeEntity:{attribute:!1},snapshotRefresh:{attribute:!1},status:{state:!0},talkUpdate:{state:!0},muted:{state:!0},now:{state:!0},dismissing:{state:!0}};constructor(){super();this.talk=new He(()=>this.hass,(e)=>this.talkUpdate=e);this.closeAt=Date.now()+ti;this.status={state:"connecting"},this.talkUpdate={phase:"idle",level:0},this.muted=!0,this.now=Date.now(),this.dismissing=!1,this.addEventListener("pointerdown",()=>this.keepOpen())}connectedCallback(){super.connectedCallback(),this.keepOpen(),this.clock=setInterval(()=>this.tick(),250)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock),this.player?.stop(),this.zoomPan?.destroy(),this.talk.close()}firstUpdated(){let e=this.renderRoot.querySelector("video");this.zoomPan=new Q(this.renderRoot.querySelector(".frame"),this.renderRoot.querySelector(".stage")),this.player=new I(()=>this.hass,e,(t)=>this.status=t),this.player.play({instanceId:this.camera.instance_id,stream:this.camera.stream,iceEntityId:this.camera.entity_id},this.camera.fallback_stream)}willUpdate(e){let t=this.attribute("started_at");if(e.has("hass")&&t!==this.startedAt)this.startedAt=t,this.keepOpen()}updated(){let e=this.renderRoot.querySelector("video");if(e)e.muted=this.muted}attribute(e){let t=this.hass.states[this.activeEntity]?.attributes[e];return typeof t==="string"?t:void 0}keepOpen(){this.closeAt=Date.now()+ti}tick(){if(this.now=Date.now(),this.talkUpdate.phase==="talking"||this.talkUpdate.phase==="connecting")this.keepOpen();else if(this.now>=this.closeAt)this.dismiss()}async dismiss(){if(this.dismissing)return;clearInterval(this.clock),this.dismissing=!0;let e=await C(this,{label:"Closing the doorbell",failure:"The doorbell did not close"},this.hass.callService("camera_hub","dismiss_doorbell").then(()=>!0));if(this.dismissing=!1,!e&&this.isConnected)this.keepOpen(),this.clock=setInterval(()=>this.tick(),250)}startTalking(e){e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId);let t=ee();if(t){this.talkUpdate={phase:"error",level:0,message:t};return}this.talk.press({instanceId:this.camera.instance_id,stream:this.camera.stream,iceEntityId:this.camera.entity_id})}stopTalking(){if(this.talk.release(),this.talkUpdate.phase==="error")setTimeout(()=>this.talkUpdate={phase:"idle",level:0},4000)}headline(){let e=this.attribute("trigger"),t=Date.parse(this.attribute("started_at")??""),i=Number.isNaN(t)?0:Math.max(0,Math.floor((this.now-t)/1000)),s=`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")} ago`;return e==="ring"?`The doorbell rang · ${s}`:`Someone is at the door · ${s}`}render(){let e=this.status.state==="playing",t=e?void 0:M(this.hass,this.camera.entity_id,this.snapshotRefresh??0),i=Math.max(0,Math.min(1,(this.closeAt-this.now)/ti)),s=this.talkUpdate.phase==="talking"||this.talkUpdate.phase==="connecting";return o`
      <div class="panel" role="dialog" aria-label="Doorbell">
        <div class="header">
          <div>
            <div class="name">${this.camera.name}</div>
            <div class="when">${this.headline()}</div>
          </div>
        </div>
        <div class="frame">
          <div class="stage">
            <video muted playsinline autoplay></video>
            ${t?o`<img class="snapshot" src=${t} alt="" draggable="false" />`:d}
          </div>
          ${!e?o`<div class="spinner"></div>`:d}
          <camera-hub-talk-banner .talk=${this.talkUpdate}></camera-hub-talk-banner>
        </div>
        <div class="actions">
          ${this.camera.talk?o`<button
                class="action talk ${s?"active":""} ${ee()?"unavailable":""}"
                @pointerdown=${this.startTalking}
                @pointerup=${this.stopTalking}
                @pointercancel=${this.stopTalking}
                @contextmenu=${(r)=>r.preventDefault()}
              >
                <ha-icon icon=${s?"mdi:microphone":"mdi:microphone-outline"}></ha-icon>
                Hold to talk
              </button>`:d}
          <button class="action" @click=${()=>this.muted=!this.muted}>
            <ha-icon icon=${this.muted?"mdi:volume-off":"mdi:volume-high"}></ha-icon>
            ${this.muted?"Sound on":"Sound off"}
          </button>
          <button class="action dismiss" ?disabled=${this.dismissing} @click=${()=>void this.dismiss()}>
            <ha-icon icon="mdi:close"></ha-icon>
            ${this.dismissing?"Closing…":"Dismiss"}
          </button>
        </div>
        <div class="countdown" style="transform: scaleX(${i})"></div>
      </div>
    `}static styles=[w,oe,y`
      :host {
        position: fixed;
        inset: 0;
        z-index: 20;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(0, 0, 0, 0.88);
        animation: fade 180ms ease;
      }
      .panel {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 14px;
        /* The header, the buttons and the countdown need about 200 px of the
           height; the video gets the rest. */
        width: min(1200px, 100%, calc((100vh - 240px) * 16 / 9));
      }
      .name {
        font-size: 30px;
        font-weight: 700;
      }
      .when {
        font-size: 16px;
        color: var(--ch-text-secondary);
        font-variant-numeric: tabular-nums;
      }
      .frame {
        position: relative;
        aspect-ratio: 16 / 9;
        border-radius: var(--ch-radius-main);
        overflow: hidden;
        background: #000;
      }
      .stage,
      video,
      .snapshot {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      video {
        object-fit: contain;
      }
      .snapshot {
        object-fit: fill;
      }
      .actions {
        display: flex;
        gap: 12px;
      }
      .action {
        flex: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        height: 72px;
        border: 0;
        border-radius: 999px;
        background: var(--ch-surface-raised);
        color: var(--ch-text);
        font: inherit;
        font-size: 18px;
        font-weight: 700;
        cursor: pointer;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        --mdc-icon-size: 28px;
      }
      .action:active {
        transform: scale(0.97);
      }
      .talk {
        flex: 2;
        background: var(--ch-accent);
      }
      .talk.active {
        background: var(--ch-red);
      }
      .talk.unavailable {
        opacity: 0.45;
      }
      .dismiss {
        background: transparent;
        border: 2px solid rgba(255, 255, 255, 0.25);
      }
      /* A phone: Hold to talk gets a full-width row, the other buttons share
         the row under it. */
      @media (max-width: 600px) {
        .name {
          font-size: 24px;
        }
        .actions {
          flex-wrap: wrap;
        }
        .action {
          height: 60px;
          font-size: 16px;
        }
        .talk {
          flex: 1 0 100%;
        }
      }
      .countdown {
        height: 3px;
        border-radius: 2px;
        background: var(--ch-text-secondary);
        transform-origin: left;
        transition: transform 250ms linear;
      }
      @keyframes fade {
        from {
          opacity: 0;
        }
      }
    `]}x("camera-hub-doorbell-overlay",dr);function hr(e){return{time:e,phase:"still"}}function pr(e,t){return t?{time:e,phase:"undecodable",message:t}:{time:e,phase:"loading"}}function ur(e,t){return e.phase==="playing"||e.phase==="waiting"?{...e,time:t}:e}function mr(e,t){if(e.phase==="waiting")return{time:t,phase:"playing"};if(e.phase==="loading"&&Math.abs(t-e.time)<=2)return{time:t,phase:"playing"};return e}function fr(e){return e.phase==="playing"?{...e,phase:"waiting"}:e}function ii(e,t,i){return{time:e.time,phase:i?"undecodable":"failed",message:t}}function gr(e){return e!==void 0&&e.phase!=="playing"&&e.phase!=="waiting"}async function vr(e,t,i){let s=await e.callWS({type:"frigate/ptz/info",instance_id:t,camera:i}),r=typeof s==="string"?JSON.parse(s):s;return{features:r.features??[],presets:r.presets??[]}}function si(e,t,i,s=""){return e.callService("frigate","ptz",{action:i,argument:s},{entity_id:t})}function br(e,t){switch(e){case"move":return{label:"Moving the camera",failure:"The camera did not move"};case"zoom":return{label:"Zooming the camera",failure:"The camera did not zoom"};case"preset":return{label:`Going to ${t}`,failure:`The camera did not go to ${t}`};case"stop":return{label:"Stopping the camera",failure:"The camera did not stop"}}}var ga=[{move:"up",icon:"mdi:chevron-up",label:"Tilt up"},{move:"left",icon:"mdi:chevron-left",label:"Pan left"},{move:"right",icon:"mdi:chevron-right",label:"Pan right"},{move:"down",icon:"mdi:chevron-down",label:"Tilt down"}];class yr extends b{static properties={hass:{attribute:!1},camera:{attribute:!1},info:{state:!0},moving:{state:!0},pending:{state:!0}};constructor(){super();this.pending=new Map}willUpdate(e){let t=e.get("camera");if(e.has("camera")&&t?.entity_id!==this.camera.entity_id){this.info=void 0;let i=this.camera;C(this,{label:"Reading the camera's controls",failure:"The zoom and the presets did not load"},vr(this.hass,i.instance_id,i.frigate_name)).then((s)=>{if(i===this.camera)this.info=s??{features:["pt"],presets:[]}})}}disconnectedCallback(){if(super.disconnectedCallback(),this.moving)this.stop()}start(e,t,i){e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),this.moving=`${t}-${i}`,this.press=this.send(t,i,this.moving)}stop(e){if(e?.stopPropagation(),!this.moving)return;this.moving=void 0;let t=this.press??Promise.resolve(!0);this.press=void 0;let i=si(this.hass,this.camera.entity_id,"stop");C(this,br("stop",""),async()=>{try{await i}catch(s){if(await t)throw s}})}holdButton(e,t,i,s,r=""){let n=`${e}-${t}`;return o`<button
      class="hold ${r} ${this.moving===n?"pressed":""} ${this.pending.has(n)?"busy":""}"
      aria-label=${s}
      @pointerdown=${(a)=>this.start(a,e,t)}
      @pointerup=${(a)=>this.stop(a)}
      @pointercancel=${(a)=>this.stop(a)}
      @contextmenu=${(a)=>a.preventDefault()}
      @click=${(a)=>a.stopPropagation()}
    >
      <ha-icon icon=${i}></ha-icon>
    </button>`}goToPreset(e,t){e.stopPropagation(),this.send("preset",t,`preset-${t}`)}send(e,t="",i){if(i)this.count(i,1);let s=si(this.hass,this.camera.entity_id,e,t).then(()=>!0);return C(this,br(e,t),s).then((r)=>{if(i)this.count(i,-1);return r===!0})}count(e,t){let i=new Map(this.pending),s=(i.get(e)??0)+t;if(s>0)i.set(e,s);else i.delete(e);this.pending=i}render(){let e=this.info?.features.includes("zoom")??!1,t=this.info?.presets??[],i=t.find((r)=>r.toLowerCase()==="home"),s=t.filter((r)=>r!==i);return o`
      <div class="pad" @pointerdown=${(r)=>r.stopPropagation()}>
        <div class="dpad">
          ${ga.map((r)=>this.holdButton("move",r.move,r.icon,r.label,r.move))}
          ${i?o`<button
                class="home ${this.pending.has(`preset-${i}`)?"busy":""}"
                aria-label="Go to the home position"
                @click=${(r)=>this.goToPreset(r,i)}
              >
                <ha-icon icon="mdi:home"></ha-icon>
              </button>`:d}
        </div>
        ${e?o`<div class="zoom">
              ${this.holdButton("zoom","in","mdi:plus","Zoom in")}
              ${this.holdButton("zoom","out","mdi:minus","Zoom out")}
            </div>`:d}
        ${s.length?o`<div class="presets">
              ${s.map((r)=>o`<button class="preset ${this.pending.has(`preset-${r}`)?"busy":""}" @click=${(n)=>this.goToPreset(n,r)}>
                  <ha-icon icon="mdi:crosshairs-gps"></ha-icon>
                  ${r}
                </button>`)}
            </div>`:d}
      </div>
    `}static styles=[w,y`
      :host {
        display: block;
      }
      .pad {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
      }
      .dpad {
        position: relative;
        width: 168px;
        height: 168px;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.45);
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
      }
      .hold {
        display: grid;
        place-items: center;
        width: 56px;
        height: 56px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--ch-text);
        cursor: pointer;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        --mdc-icon-size: 32px;
      }
      .dpad .hold {
        position: absolute;
      }
      .home {
        position: absolute;
        top: 60px;
        left: 60px;
        display: grid;
        place-items: center;
        width: 48px;
        height: 48px;
        border: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.16);
        color: var(--ch-text);
        cursor: pointer;
        touch-action: manipulation;
        --mdc-icon-size: 24px;
      }
      .home:active {
        background: var(--ch-accent);
      }
      .hold.pressed {
        background: var(--ch-accent);
      }
      /* Frigate has not answered the button's command yet. */
      .busy ha-icon {
        animation: ch-busy 0.7s ease-in-out infinite alternate;
      }
      @keyframes ch-busy {
        to {
          opacity: 0.35;
        }
      }
      .up {
        top: 4px;
        left: 56px;
      }
      .down {
        bottom: 4px;
        left: 56px;
      }
      .left {
        left: 4px;
        top: 56px;
      }
      .right {
        right: 4px;
        top: 56px;
      }
      .zoom,
      .presets {
        display: flex;
        gap: 8px;
      }
      .zoom .hold {
        background: rgba(0, 0, 0, 0.45);
      }
      .preset {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 44px;
        padding: 0 14px;
        border: 0;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.45);
        color: var(--ch-text);
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        text-transform: capitalize;
        cursor: pointer;
        --mdc-icon-size: 18px;
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
      }
    `]}x("camera-hub-ptz-pad",yr);var va=k("main-view"),ri=180,ba=4000,at=1800;function wr(e,t){return new Date(e*1000).toLocaleTimeString([],{hour:"numeric",minute:"2-digit",...t?{second:"2-digit"}:{}})}function ya(e,t){let i=e.buffered;for(let s=0;s<i.length;s++)if(t>=i.start(s)&&t<i.end(s)-0.5)return!0;return!1}class xr extends b{static properties={hass:{attribute:!1},camera:{attribute:!1},snapshotRefresh:{attribute:!1},timelineOpen:{attribute:!1},timelineButton:{attribute:!1},pinned:{attribute:!1},statuses:{state:!0},shown:{state:!0},playback:{state:!0},seek:{state:!0},still:{state:!0},muted:{state:!0},paused:{state:!0},duration:{state:!0},rate:{state:!0},controlsVisible:{state:!0},talkUpdate:{state:!0},ptzOpen:{state:!0},suspended:{attribute:!1},zoom:{state:!0},clip:{attribute:!1},clipNow:{attribute:!1}};constructor(){super();this.talk=new He(()=>this.hass,(e)=>this.talkUpdate=e);this.players=[];this.target=0;this.pauseOnFrame=!1;this.undecodable=new Map;this.stillLoading=!1;this.onVisibilityChange=()=>{if(document.hidden)this.stopLive(),this.vodVideo?.pause();else if(!this.playback&&!this.suspended)this.startLive()};this.timelineOpen=!1,this.timelineButton=!1,this.statuses=[{state:"connecting"},{state:"connecting"}],this.shown=0,this.muted=!0,this.paused=!1,this.duration=0,this.rate=1,this.controlsVisible=!1,this.talkUpdate={phase:"idle",level:0},this.ptzOpen=!1,this.suspended=!1,this.zoom=pe,this.clip=B,this.clipNow=Date.now()/1000}get frame(){return this.renderRoot.querySelector(".frame")}get vodVideo(){return this.renderRoot.querySelector("video.vod")}connectedCallback(){if(super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibilityChange),this.players.length)this.startLive(),this.reportPosition(null)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibilityChange),clearTimeout(this.hideTimer),this.stopLive(),this.closeVod(),this.playback=void 0,this.talk.close()}firstUpdated(){let e=[...this.renderRoot.querySelectorAll("video.live")];this.players=e.map((i,s)=>new I(()=>this.hass,i,(r)=>this.onStatus(s,r)));let t=this.vodVideo;t.addEventListener("timeupdate",()=>{if(this.seek&&this.playback)this.setSeek(ur(this.seek,this.playback.windowStart+t.currentTime));if(this.previewEnd!==void 0&&this.seek?.phase==="playing"&&this.seek.time>=this.previewEnd)this.previewEnd=void 0,t.pause()});for(let i of["loadeddata","canplay","seeked","playing"])t.addEventListener(i,()=>this.onVideoFrame());for(let i of["waiting","seeking"])t.addEventListener(i,()=>this.seek&&this.setSeek(fr(this.seek)));t.addEventListener("durationchange",()=>this.duration=t.duration||0),t.addEventListener("play",()=>this.paused=!1),t.addEventListener("pause",()=>this.paused=!0),t.addEventListener("ended",()=>this.onPlaybackEnded()),this.zoomPan=new Q(this.frame,this.renderRoot.querySelector(".stage"),(i)=>{this.zoom=i}),this.startLive(),this.reportPosition(null)}willUpdate(e){if(!this.hasUpdated)return;let t=e.get("camera");if(e.has("camera")&&t&&t.entity_id!==this.camera?.entity_id){if(this.playback)this.goLive();else if(!this.suspended)this.switchCamera();this.ptzOpen=!1,this.zoomPan?.reset(),this.talk.close(),this.talkUpdate={phase:"idle",level:0}}if(e.has("suspended")&&e.get("suspended")!==void 0){if(this.suspended)this.stopLive();else if(!this.playback)this.startLive()}}updated(){for(let e of this.renderRoot.querySelectorAll("video"))e.muted=this.muted}showControls(){this.controlsVisible=!0,clearTimeout(this.hideTimer),this.hideTimer=setTimeout(()=>{if(!(this.timelineOpen||this.ptzOpen||this.clip.phase==="recording"||this.talkUpdate.phase!=="idle"||this.playback&&this.paused))this.controlsVisible=!1},ba)}onStatus(e,t){if(t.state==="connecting"&&this.statuses[e].state==="connecting")return;let i=[...this.statuses];if(i[e]=t,this.statuses=i,e===this.target&&t.state==="playing"&&this.shown!==e){let s=this.shown;this.shown=e,setTimeout(()=>{if(this.target!==s)this.players[s]?.stop()},ri+50)}}source(){if(!this.camera)return;return{instanceId:this.camera.instance_id,stream:this.camera.stream,iceEntityId:this.camera.entity_id}}startLive(){let e=this.source();if(!e||document.hidden||this.suspended)return;this.target=this.shown,this.players[this.target]?.play(e,this.camera?.fallback_stream)}switchCamera(){let e=this.source();if(!e||document.hidden)return;if(this.statuses[this.shown].state!=="playing"){this.startLive();return}this.target=this.shown===0?1:0,this.players[this.target]?.play(e,this.camera?.fallback_stream)}stopLive(){for(let e of this.players)e.stop();this.statuses=[{state:"connecting"},{state:"connecting"}]}rewindTo(e){let t=this.camera,i=this.vodVideo;if(!t||!i)return;let s=Date.now()/1000-re;if(e>=s-5){this.goLive();return}let{windowStart:r,path:n}=this.window(t,e),a=Math.floor(Math.min(s,r+at)),l=this.vod!==void 0&&this.playback?.windowStart===r&&e<this.playback.windowEnd-5;if(this.stopLive(),!this.playback)this.zoomPan?.reset();let c=this.undecodable.get(t.entity_id);if(this.setSeek(pr(e,c)),!l||!ya(i,e-r))this.showStill(e);if(l&&this.vod){this.vod.seek(e-r);return}if(this.closeVod(),this.playback={windowStart:r,windowEnd:a},this.duration=a-r,c)return;i.playbackRate=this.rate;let h=new Me(i,(p,u)=>this.onVodState(h,p,u));this.vod=h,T.get(this.hass,n).then((p)=>{if(this.vod===h)h.load(p,(this.seek?.time??e)-r)},(p)=>{if(this.vod!==h)return;let u=S(p);if(this.seek)this.setSeek(ii(this.seek,u,!1));va.error(`Home Assistant did not sign the recording link: ${u}`,{path:n})})}onVodState(e,t,i){if(this.vod!==e||!this.seek)return;if(t==="ready")this.onVideoFrame();else if(t==="error"&&i){if(i.undecodable&&this.camera)this.undecodable.set(this.camera.entity_id,i.message),this.prefetch?.abort();this.setSeek(ii(this.seek,i.message,i.undecodable)),this.showStill(this.seek.time),this.closeVod()}}onVideoFrame(){let e=this.vodVideo;if(!this.seek||!this.playback||!this.vod||!e)return;if(e.seeking||e.readyState<HTMLMediaElement.HAVE_CURRENT_DATA)return;if(this.setSeek(mr(this.seek,this.playback.windowStart+e.currentTime)),this.pauseOnFrame&&this.seek?.phase==="playing")this.pauseOnFrame=!1,e.pause()}setSeek(e){if(e===this.seek)return;this.seek=e,this.reportPosition(e?{time:e.time,phase:e.phase}:null)}showStill(e){if(this.stillWanted=Math.round(e),!this.stillLoading)this.loadStill()}loadStill(){let e=this.camera,t=this.stillWanted;if(this.stillWanted=void 0,!e||t===void 0)return;if(this.still?.camera===e.entity_id&&this.still.time===t)return;this.stillLoading=!0;let s=(this.frame?.clientHeight??540)*(window.devicePixelRatio||1),r=Math.min(1080,Math.max(180,Math.ceil(s/180)*180)),n=Ps(e.instance_id,e.frigate_name,t,r);T.get(this.hass,n).then((a)=>{if(this.camera?.entity_id!==e.entity_id)return this.stillDone();this.still={camera:e.entity_id,time:t,url:a}},()=>this.stillDone())}stillDone(){if(this.stillLoading=!1,this.stillWanted!==void 0)this.loadStill()}window(e,t){let i=Math.floor(t/at)*at,s=Wt(e.instance_id,e.frigate_name,i,i+at);return{windowStart:i,path:s}}prefetchRecording(e){let t=this.camera;if(!t||e>=Date.now()/1000-re-5)return;if(this.undecodable.has(t.entity_id))return;if(this.playback&&e>=this.playback.windowStart&&e<this.playback.windowEnd)return;this.prefetch?.abort();let i=new AbortController;this.prefetch=i;let{windowStart:s,path:r}=this.window(t,e);T.get(this.hass,r).then((n)=>rt(n,e-s,i.signal)).catch(()=>{return})}playRecording(e){this.previewEnd=void 0,this.pauseOnFrame=!1,this.rewindTo(e)}showRecordingAt(e){this.previewEnd=void 0,this.pauseOnFrame=!0,this.rewindTo(e),this.vodVideo?.pause()}previewClip(e,t){this.pauseOnFrame=!1,this.rewindTo(e),this.previewEnd=t;let i=this.vodVideo;if(i?.paused&&this.vod)Le(this,i)}previewRecording(e){if(!this.camera)return;this.setSeek(hr(e)),this.showStill(e)}reportPosition(e){this.dispatchEvent(new CustomEvent("playback-position",{detail:e,bubbles:!0,composed:!0}))}onPlaybackEnded(){let e=this.playback;if(!e)return;this.rewindTo(e.windowEnd)}goLive(){if(this.closeVod(),this.previewEnd=void 0,this.pauseOnFrame=!1,this.playback)this.zoomPan?.reset();this.playback=void 0,this.setSeek(void 0),this.rate=1,this.startLive()}closeVod(){this.vod?.close(),this.vod=void 0}onControl(e){this.showControls();let t=this.vodVideo,i=e.detail;switch(i.action){case"mute":this.muted=!0;break;case"unmute":this.muted=!1;break;case"play":if(t)Le(this,t);break;case"pause":t?.pause();break;case"seek":if(this.playback)this.rewindTo(this.playback.windowStart+i.seconds);break;case"skip":if(this.seek)this.rewindTo(this.seek.time+i.seconds);break;case"rate":if(this.rate=i.rate,t)t.playbackRate=i.rate;break;case"timeline":this.dispatchEvent(new CustomEvent("timeline-toggle",{bubbles:!0,composed:!0}));break;case"live":this.goLive();break;case"talk-start":{let s=this.source(),r=ee();if(clearTimeout(this.talkErrorTimer),r)this.talkUpdate={phase:"error",level:0,message:r};else if(s)this.talk.press(s);break}case"talk-stop":if(this.talk.release(),this.talkUpdate.phase==="error")this.talkErrorTimer=setTimeout(()=>this.talkUpdate={phase:"idle",level:0},4000);break;case"ptz":this.ptzOpen=!this.ptzOpen;break;case"pin":if(this.camera)this.dispatchEvent(new CustomEvent("pin-toggle",{detail:this.camera.entity_id,bubbles:!0,composed:!0}));break;case"snapshot":this.saveStill();break;case"record":this.requestClip({action:"record"});break;case"stop-recording":this.requestClip({action:"stop"});break;case"edit-clip":this.requestClip({action:"edit",time:this.playback&&this.seek?this.seek.time:void 0});break}}shownTime(){return this.playback&&this.seek?this.seek.time:Date.now()/1000}async saveStill(){let e=this.camera,t=this.playback?this.vodVideo:this.renderRoot.querySelectorAll("video.live")[this.shown];if(!e||!t)return;let i=ke(e.name,this.shownTime(),"jpg");await C(this,{label:"Saving the picture",failure:"The picture was not saved",success:qe},()=>We(t,i))}requestClip(e){this.dispatchEvent(new CustomEvent("clip-request",{detail:e,bubbles:!0,composed:!0}))}clipButton(){let e=this.clip;if(e.phase==="recording")return{kind:"stop",elapsed:O(this.clipNow-e.start),warning:At(e,this.clipNow)!==void 0};return Se(e)?{kind:"edit"}:{kind:"record"}}renderRecording(){let e=this.clip;if(e.phase!=="recording")return d;let t=At(e,this.clipNow);return o`<div class="recording-badge ${t!==void 0?"warning":""}" role="status">
      <span class="rec-dot"></span>REC ${O(this.clipNow-e.start)}${t!==void 0?o`<span>· stops in ${t} s, the longest clip</span>`:d}
    </div>`}talkState(){if(!this.camera?.talk)return;let e=ee();return{available:!e,active:this.talkUpdate.phase==="talking"||this.talkUpdate.phase==="connecting",reason:e}}render(){let e=this.camera,t=this.statuses[this.target],i=!this.playback,s=this.seek,r=i?t.state==="playing":s?.phase==="playing"||s?.phase==="waiting",n=e?L(this.hass,e.entity_id):!1,a=e&&!n&&i?M(this.hass,e.entity_id,this.snapshotRefresh):void 0,l=s?wr(s.time,!1):void 0,c=n?"This camera is offline.":s?.message?s.message:i&&t.state==="retrying"?`${t.reason}. Trying again in ${t.inSeconds} s.`:void 0,h=this.still&&this.still.camera===e?.entity_id?this.still:void 0,p=this.controlsVisible||this.timelineOpen||this.ptzOpen||this.clip.phase==="recording"||this.talkUpdate.phase!=="idle"||!i&&this.paused;return o`
      <div class="view">
      <div class="frame" @pointerdown=${()=>this.showControls()}>
        <div class="stage">
          <video class="live ${i&&this.shown===0?"on":""}" muted playsinline autoplay></video>
          <video class="live ${i&&this.shown===1?"on":""}" muted playsinline autoplay></video>
          <video class="vod ${i?"":"on"}" muted playsinline></video>
          ${h?o`<img
                class="still ${gr(s)?"on":""}"
                src=${h.url}
                alt=""
                draggable="false"
                @load=${()=>this.stillDone()}
                @error=${()=>this.stillDone()}
              />`:d}
          ${a?o`<img class="snapshot ${r?"faded":""}" src=${a} alt="" draggable="false" />`:d}
        </div>
        <div class="shade top"></div>
        <div class="overlay top">
          ${!s?o`<span class="badge ${r?"live":""}">
                <span class=${!r&&!n&&a?"badge-spinner":"dot"}></span>${r?"Live":n?"Offline":"Connecting"}
              </span>`:o`<span class="badge recording"><ha-icon icon="mdi:history"></ha-icon>${l}</span>`}
          <span class="name">${e?.name??""}</span>
          ${this.pinned?o`<ha-icon class="pinned" icon="mdi:pin" title="Pinned"></ha-icon>`:d}
          <div class="end">
            ${this.zoom.scale>1?o`<button class="zoom-chip" aria-label="Show the whole picture" @click=${()=>this.zoomPan?.reset()}>
                  ${this.zoom.scale.toFixed(1)}×<ha-icon icon="mdi:close"></ha-icon>
                </button>`:d}
            <!-- The card's buttons for the layout (show cameras, full screen). -->
            <slot name="actions"></slot>
          </div>
        </div>
        ${this.renderRecording()}
        ${c?o`<div class="message">${c}</div>`:d}
        <camera-hub-talk-banner .talk=${this.talkUpdate}></camera-hub-talk-banner>
        ${i&&this.ptzOpen&&e?.ptz?o`<camera-hub-ptz-pad class="ptz" .hass=${this.hass} .camera=${e}></camera-hub-ptz-pad>`:d}
        ${s?.phase==="loading"?o`<div class="seek-status"><span class="badge-spinner"></span>Loading ${wr(s.time,!0)}</div>`:s?.phase==="waiting"||i&&!s&&!r&&!n&&!c&&!a?o`<div class="spinner"></div>`:d}
      </div>
        <div class="chrome ${p?"visible":""}" @control=${this.onControl}>
          <div class="shade bottom"></div>
          <camera-hub-player-controls
            .mode=${i?"live":"playback"}
            .paused=${this.paused}
            .muted=${this.muted}
            .position=${s&&this.playback?s.time-this.playback.windowStart:0}
            .duration=${this.duration}
            .clockStart=${this.playback?.windowStart}
            .rate=${this.rate}
            .rewinding=${this.timelineOpen}
            .timeline=${this.timelineButton}
            .talk=${i?this.talkState():void 0}
            .ptz=${i&&(e?.ptz??!1)}
            .ptzOpen=${this.ptzOpen}
            .pinned=${this.pinned}
            .clip=${this.clipButton()}
          ></camera-hub-player-controls>
        </div>
      </div>
    `}static styles=[w,oe,y`
      :host {
        display: block;
      }
      .view {
        position: relative;
        container-type: inline-size;
      }
      .frame {
        position: relative;
        aspect-ratio: 16 / 9;
        /* The card can limit the height (tablet), so the alerts under the
           video stay on screen. The frame then gets narrower, not cut. */
        max-height: var(--ch-main-max-height, none);
        max-width: calc(var(--ch-main-max-height, 100vw) * 16 / 9);
        margin-inline: auto;
        background: #000;
        border-radius: var(--ch-radius-main);
        overflow: hidden;
      }
      .stage {
        position: absolute;
        inset: 0;
        will-change: transform;
      }
      video,
      .still,
      .snapshot {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
      }
      video {
        visibility: hidden;
      }
      video.on {
        visibility: visible;
      }
      /* Frigate's stills come from the detect stream, which can be a squeezed
         copy of the 16:9 picture (for example 704x480). Stretching it to the
         frame matches the live video. */
      .snapshot {
        object-fit: fill;
        background: #000;
        transition: opacity ${ri}ms ease;
      }
      .snapshot.faded {
        opacity: 0;
      }
      /* The still of the chosen time covers the video until it plays. It
         comes in after a short delay, so a seek in the buffer, which shows
         at once, does not flash it. */
      .still {
        object-fit: fill;
        background: #000;
        opacity: 0;
        transition: opacity ${ri}ms ease;
      }
      .still.on {
        opacity: 1;
        transition-delay: 150ms;
      }
      .seek-status {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 8px 16px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.6);
        font-size: 15px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        pointer-events: none;
      }
      .shade {
        position: absolute;
        left: 0;
        right: 0;
        pointer-events: none;
      }
      .shade.top {
        top: 0;
        height: calc(58px + var(--ch-inset-top, 14px));
        background: linear-gradient(rgba(0, 0, 0, 0.55), transparent);
      }
      .shade.bottom {
        bottom: 0;
        height: 160px;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
      }
      /* The card sets the --ch-inset-* values in its video view, where the
         video reaches the screen's edges. */
      .overlay.top {
        position: absolute;
        inset: var(--ch-inset-top, 14px) var(--ch-inset-right, 16px) auto var(--ch-inset-left, 16px);
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .name {
        font-size: 20px;
        font-weight: 600;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
      }
      .pinned {
        --mdc-icon-size: 20px;
        color: var(--ch-accent);
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6));
      }
      .end {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .zoom-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        min-height: 36px;
        padding: 0 8px 0 12px;
        border: 0;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.55);
        color: var(--ch-text);
        font: inherit;
        font-size: 13px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        --mdc-icon-size: 16px;
      }
      .recording-badge {
        position: absolute;
        top: calc(var(--ch-inset-top, 14px) + 44px);
        left: var(--ch-inset-left, 16px);
        z-index: 3;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 12px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.6);
        font-size: 13px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        pointer-events: none;
      }
      .recording-badge.warning {
        background: var(--ch-amber);
        color: #000;
      }
      .rec-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--ch-red);
        animation: ch-blink 1.2s steps(2, start) infinite;
      }
      @keyframes ch-blink {
        to {
          visibility: hidden;
        }
      }
      .badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.5);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        font-variant-numeric: tabular-nums;
      }
      .badge .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--ch-text-secondary);
      }
      .badge.live .dot {
        background: var(--ch-red);
      }
      .badge.recording {
        background: var(--ch-amber);
        color: #000;
        --mdc-icon-size: 14px;
      }
      .message {
        position: absolute;
        inset: auto 16px 80px 16px;
        padding: 10px 14px;
        border-radius: var(--ch-radius-thumb);
        background: rgba(0, 0, 0, 0.6);
        font-size: 14px;
      }
      /* Over a snapshot the spinner is small, in the badge. */
      .badge-spinner {
        width: 8px;
        height: 8px;
        border: 2px solid rgba(255, 255, 255, 0.25);
        border-top-color: var(--ch-text);
        border-radius: 50%;
        animation: ch-spin 0.9s linear infinite;
      }
      .ptz {
        position: absolute;
        right: 16px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 2;
      }
      .chrome {
        position: absolute;
        inset: auto 0 0 0;
        padding: 0 var(--ch-inset-right, 0px) var(--ch-inset-bottom, 0px) var(--ch-inset-left, 0px);
        opacity: 0;
        pointer-events: none;
        transition: opacity 200ms ease;
      }
      .chrome.visible {
        opacity: 1;
        pointer-events: auto;
      }
      .chrome > :not(.shade) {
        position: relative;
      }
      /* On a phone the controls sit under the video, always visible, so they
         cover nothing and need no tap to appear. */
      @container (max-width: 600px) {
        .chrome {
          position: static;
          opacity: 1;
          pointer-events: auto;
        }
        .chrome .shade {
          display: none;
        }
        .name {
          font-size: 16px;
        }
        .ptz {
          right: 8px;
          transform: translateY(-50%) scale(0.8);
          transform-origin: right center;
        }
      }
    `]}x("camera-hub-main-view",xr);var wa=[{minutes:15,label:"15m"},{minutes:30,label:"30m"},{minutes:60,label:"1h"},{minutes:120,label:"2h"}],$r="all";class Sr extends b{static properties={hass:{attribute:!1},zones:{attribute:!1},now:{state:!0},pending:{state:!0}};constructor(){super();this.zones=[],this.now=Date.now(),this.pending=new Set}connectedCallback(){super.connectedCallback(),this.clock=setInterval(()=>this.now=Date.now(),15000)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock)}pausedUntil(e){if((e.switch_entity?this.hass.states[e.switch_entity]?.state:void 0)!=="off")return;let i=e.paused_until_entity?Date.parse(this.hass.states[e.paused_until_entity]?.state??""):Number.NaN;return Number.isNaN(i)?void 0:i}remaining(e){let t=Math.max(1,Math.ceil((e-this.now)/60000));if(t<60)return`${t}m`;let i=Math.floor(t/60),s=t%60;return s?`${i}h ${s}m`:`${i}h`}async call(e,t,i){let s=t===$r?"all zones":this.zones.find((a)=>a.id===t)?.name??t,r=e==="pause_zone"?{label:`Pausing the alerts of ${s}`,failure:`The alerts of ${s} were not paused`}:{label:`Turning on the alerts of ${s}`,failure:`The alerts of ${s} were not turned on`};this.pending=new Set(this.pending).add(t),await C(this,r,this.hass.callService("camera_hub",e,i?{zone:t,minutes:i}:{zone:t}));let n=new Set(this.pending);n.delete(t),this.pending=n}render(){let e=this.zones.filter((i)=>i.notify);if(e.length===0)return d;let t=e.some((i)=>this.pausedUntil(i)!==void 0);return o`
      <p class="intro">Pause the phone notifications of a zone. The cameras keep recording.</p>
      ${e.map((i)=>{let s=this.pausedUntil(i);return o`
          <div class="zone ${s?"paused":""}">
            <div class="zone-head">
              <ha-icon icon=${s?"mdi:bell-sleep":"mdi:bell-ring-outline"}></ha-icon>
              <span class="zone-name">${i.name}</span>
              <span class="zone-state">${s?`Paused · ${this.remaining(s)} left`:"Alerts on"}</span>
            </div>
            ${this.durationButtons(i.id,s!==void 0)}
          </div>
        `})}
      ${e.length>1?o`
            <div class="zone">
              <div class="zone-head">
                <ha-icon icon="mdi:bell-off-outline"></ha-icon>
                <span class="zone-name">All zones</span>
              </div>
              ${this.durationButtons($r,t)}
            </div>
          `:d}
    `}durationButtons(e,t){return o`
      <div class="chips wrap">
        ${wa.map((i)=>o`<button
              class="chip"
              ?disabled=${this.pending.has(e)}
              @click=${()=>void this.call("pause_zone",e,i.minutes)}
            >
              ${i.label}
            </button>`)}
        ${t?o`<button
              class="chip resume"
              ?disabled=${this.pending.has(e)}
              @click=${()=>void this.call("resume_zone",e)}
            >
              <ha-icon icon="mdi:bell-ring-outline"></ha-icon>Resume
            </button>`:d}
      </div>
    `}static styles=[w,y`
      :host {
        display: block;
      }
      .chips {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 40px;
        padding: 0 14px;
        border: 1px solid var(--ch-hairline);
        border-radius: 999px;
        background: var(--ch-surface);
        color: var(--ch-text);
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
        touch-action: manipulation;
        --mdc-icon-size: 18px;
      }
      .chip:disabled {
        opacity: 0.5;
        cursor: progress;
      }
      .chip:active {
        transform: scale(0.96);
      }
      .chip.resume {
        background: var(--ch-accent);
        border-color: var(--ch-accent);
        color: #fff;
      }
      .intro {
        margin: 6px 4px 12px;
        font-size: 14px;
        color: var(--ch-text-secondary);
      }
      .zone {
        padding: 14px;
        margin-bottom: 10px;
        border-radius: var(--ch-radius-tile);
        background: var(--ch-surface);
      }
      .zone-head {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 12px;
        --mdc-icon-size: 22px;
      }
      .zone-name {
        font-size: 16px;
        font-weight: 600;
      }
      .zone-state {
        margin-left: auto;
        font-size: 14px;
        color: var(--ch-text-secondary);
        font-variant-numeric: tabular-nums;
      }
      .zone.paused .zone-head,
      .zone.paused .zone-state {
        color: var(--ch-amber);
      }
      .chips.wrap {
        flex-wrap: wrap;
        overflow: visible;
      }
      .chips.wrap .chip {
        min-height: 44px;
        min-width: 64px;
        justify-content: center;
      }
    `]}x("camera-hub-pause-bar",Sr);class kr extends b{static properties={src:{attribute:!1},cameraName:{attribute:!1},failed:{state:!0}};constructor(){super();this.onKeyDown=(e)=>{if(e.key==="Escape")this.close()};this.failed=!1}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this.onKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.onKeyDown)}willUpdate(e){if(e.has("src"))this.failed=!1}close(){this.dispatchEvent(new CustomEvent("snapshot-close",{bubbles:!0,composed:!0}))}render(){return o`
      <div class="backdrop" @click=${this.close}></div>
      <div class="panel" role="dialog" aria-label="Alert snapshot">
        <div class="header">
          <span class="title">${this.cameraName}</span>
          <button class="close" @click=${this.close} aria-label="Close">
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        ${this.failed?o`<div class="message">The snapshot did not load.</div>`:o`<img
              src=${this.src}
              alt="Snapshot of ${this.cameraName}"
              @error=${()=>this.failed=!0}
            />`}
      </div>
    `}static styles=[w,y`
      :host {
        position: fixed;
        inset: 0;
        z-index: 10;
        display: grid;
        place-items: center;
        padding: 16px;
      }
      .backdrop {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
      }
      .panel {
        position: relative;
        width: min(1100px, 100%);
      }
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      .title {
        font-size: 20px;
        font-weight: 600;
      }
      .close {
        display: grid;
        place-items: center;
        width: 56px;
        height: 56px;
        border: 0;
        border-radius: 50%;
        background: var(--ch-surface-raised);
        color: var(--ch-text);
        cursor: pointer;
        touch-action: manipulation;
      }
      img {
        display: block;
        width: 100%;
        max-height: calc(100vh - 120px);
        object-fit: contain;
        border-radius: var(--ch-radius-main);
      }
      .message {
        padding: 48px 16px;
        text-align: center;
        color: var(--ch-text-secondary);
      }
    `]}x("camera-hub-snapshot-modal",kr);class Cr extends b{static properties={hass:{attribute:!1},cameras:{attribute:!1},selected:{attribute:!1},refresh:{attribute:!1},alerting:{attribute:!1},pinned:{attribute:!1},gridShown:{attribute:!1}};constructor(){super();this.cameras=[],this.refresh=0,this.alerting=new Set,this.pinned=[],this.gridShown=!1}send(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}image(e){return L(this.hass,e.entity_id)?o`<span class="offline">Offline</span>`:o`<camera-hub-still .src=${M(this.hass,e.entity_id,this.refresh)} lazy></camera-hub-still>`}renderGridTile(){let e=ae(this.pinned,this.cameras);if(e.length<2)return d;return o`
      <div class="tile ${this.gridShown?"selected":""}">
        <button class="select" @click=${()=>this.send("grid-select")}>
          <span class="name">Pinned</span>
          <span class="image mosaic">${e.slice(0,4).map((t)=>this.image(t))}</span>
        </button>
      </div>
    `}render(){return o`
      <div class="rail">
        ${this.renderGridTile()}
        ${this.cameras.map((e)=>{let t=this.pinned.includes(e.entity_id),i=e.entity_id===this.selected&&!this.gridShown;return o`
            <div class="tile ${i?"selected":""}">
              <button class="select" @click=${()=>this.send("camera-select",e.entity_id)}>
                <span class="name">${e.name}</span>
                <span class="image">
                  ${this.alerting.has(e.frigate_name)?o`<span class="alert" title="Alert now"><ha-icon icon="mdi:walk"></ha-icon></span>`:""}
                  ${this.image(e)}
                </span>
              </button>
              <button
                class="pin ${t?"on":""}"
                aria-label=${t?`Unpin ${e.name}`:`Pin ${e.name}`}
                title=${t?"Unpin":"Pin"}
                aria-pressed=${t}
                @click=${()=>this.send("pin-toggle",e.entity_id)}
              >
                <ha-icon icon=${t?"mdi:pin":"mdi:pin-outline"}></ha-icon>
              </button>
            </div>
          `})}
      </div>
    `}static styles=[w,y`
      :host {
        display: block;
      }
      .rail {
        display: grid;
        grid-template-columns: repeat(var(--ch-rail-columns, 2), minmax(0, 1fr));
        gap: var(--ch-gap);
      }
      .tile {
        position: relative;
        min-width: 0;
      }
      .select {
        display: flex;
        flex-direction: column;
        gap: 6px;
        width: 100%;
        padding: 0;
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
        touch-action: manipulation;
      }
      .select:active .image {
        transform: scale(0.97);
      }
      .name {
        padding: 0 2px;
        font-size: 13px;
        font-weight: 600;
        color: var(--ch-text-secondary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .selected .name {
        color: var(--ch-accent);
      }
      .image {
        position: relative;
        display: block;
        aspect-ratio: 16 / 9;
        border-radius: var(--ch-radius-tile);
        overflow: hidden;
        background: var(--ch-surface-raised);
        outline: 2px solid transparent;
        outline-offset: 2px;
        transition:
          outline-color 150ms,
          transform 100ms;
      }
      .selected .image {
        outline-color: var(--ch-accent);
      }
      camera-hub-still {
        width: 100%;
        height: 100%;
        --ch-still-fit: cover;
      }
      .mosaic {
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-auto-rows: 1fr;
        gap: 2px;
      }
      .mosaic camera-hub-still,
      .mosaic .offline {
        position: static;
        min-height: 0;
      }
      /* Over the bottom right corner of the still. */
      .pin {
        position: absolute;
        right: 4px;
        bottom: 4px;
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.55);
        color: var(--ch-text);
        cursor: pointer;
        touch-action: manipulation;
        --mdc-icon-size: 18px;
      }
      .pin.on {
        background: var(--ch-accent);
      }
      .alert {
        position: absolute;
        top: 6px;
        right: 6px;
        z-index: 1;
        display: grid;
        place-items: center;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: var(--ch-red);
        color: #fff;
        box-shadow: 0 0 0 3px rgba(255, 69, 58, 0.3);
        --mdc-icon-size: 16px;
      }
      .offline {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        font-size: 12px;
        color: var(--ch-text-secondary);
      }
    `]}x("camera-hub-tile-rail",Cr);var xa=60000,$a=30000,Sa=600000;class ni{constructor(e=Date.now){this.now=e;this.entries=new Map}get(e,t,i){let s=this.entries.get(e);if(s&&this.now()-s.at<t)return s.value;let r=i();return this.entries.set(e,{value:r,at:this.now()}),r.catch(()=>{if(this.entries.get(e)?.value===r)this.entries.delete(e)}),r}}var ka=new ni,Ca=new ni;function Er(e,t,i){return ka.get(`${t}/${i}`,xa,()=>es(e,t,i))}function _r(e,t,i,s){let r=Date.now()/1000-s<86400;return Ca.get(`${t}/${i}/${s}`,r?$a:Sa,()=>ts(e,t,i,s,s+86400))}function Tr(e){return e.map((t)=>({day:t.day,hours:t.hours.map((i)=>Number.parseInt(i.hour,10)).sort((i,s)=>i-s)})).sort((t,i)=>t.day<i.day?1:-1)}function te(e,t=0){let[i,s,r]=e.split("-").map(Number);return new Date(i,s-1,r,t).getTime()/1000}function U(e){let t=new Date(e*1000),i=(s)=>String(s).padStart(2,"0");return`${t.getFullYear()}-${i(t.getMonth()+1)}-${i(t.getDate())}`}function Ar(e){let t=e.flatMap((s)=>s.hours.map((r)=>te(s.day,r))).sort((s,r)=>s-r),i=[];for(let s of t){let r=i.at(-1);if(r&&s<=r[1])r[1]=Math.max(r[1],s+3600);else i.push([s,s+3600])}return i.reverse()}function ue(e,t){return(e.top-t)/3600*e.pixelsPerHour}function me(e,t){return e.top-t/e.pixelsPerHour*3600}function Pr(e,t,i){let s=[],r=new Date(e*1000),n=Math.max(1,Math.round(i/60));if(n>=60)r.setMinutes(0,0,0);else r.setMinutes(Math.floor(r.getMinutes()/n)*n,0,0);for(let a=r.getTime()/1000;a>=t;a-=i)s.push(a);return s}var Ea=[60,300,600,900,1800,3600],_a=72;function Rr(e){return Ea.find((t)=>t/3600*e>=_a)??3600}function Mr(e,t,i){return e.filter((r)=>t/3600*r<=i).at(-1)??e[0]}var Lr=k("timeline"),fe=28,ot=[30,60,120,240,480,960,1920,3840,7200,14400],Ta=120,Hr=250,Aa=0.5,Pa=20,lt=800,ge=48,ct=14;class Dr extends b{static properties={hass:{attribute:!1},camera:{attribute:!1},position:{attribute:!1},clip:{attribute:!1},days:{state:!0},reviews:{state:!0},pixelsPerHour:{state:!0},now:{state:!0},view:{state:!0},dragTime:{state:!0},edgeDrag:{state:!0},visibleDay:{state:!0},summaryError:{state:!0},failedDays:{state:!0},loadingDayCount:{state:!0}};constructor(){super();this.loadingDays=new Set;this.browsing=!1;this.ignoreScroll=!1;this.lastScrub=0;this.lastEdgeMove=0;this.position=null,this.days=[],this.reviews=new Map,this.pixelsPerHour=Ta,this.now=Date.now()/1000,this.view=[0,2000],this.dragTime=null,this.visibleDay=U(this.now),this.failedDays=new Set,this.loadingDayCount=0}get viewport(){return this.renderRoot.querySelector(".viewport")}get scale(){return{top:this.now,pixelsPerHour:this.pixelsPerHour}}get oldest(){let e=this.days.at(-1);return e?te(e.day):this.now-86400}y(e){return fe+ue(this.scale,e)}timeAtY(e){return Math.min(this.now,Math.max(this.oldest,me(this.scale,e-fe)))}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{this.now=Date.now()/1000;let e=U(this.now);if(this.reviews.has(e)&&!this.loadingDays.has(e)){let t=new Map(this.reviews);t.delete(e),this.reviews=t}if(this.camera)this.loadSummary()},30000)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clockTimer)}willUpdate(e){let t=e.get("camera");if(e.has("camera")&&t?.entity_id!==this.camera?.entity_id)this.days=[],this.reviews=new Map,this.loadingDays.clear(),this.loadingDayCount=0,this.failedDays=new Set,this.summaryError=void 0,this.browsing=!1,this.loadSummary()}updated(e){if(e.has("position")||e.has("days")||e.has("pixelsPerHour"))this.follow();if(e.has("view")||e.has("days"))this.loadVisibleReviews();let t=e.get("clip");if(e.has("clip")&&this.clip?.editable&&!t?.editable)this.showClip()}async showClip(){let e=this.viewport,t=this.clip;if(!e||!t)return;let i=Math.max(1,t.range.end-t.range.start);this.pixelsPerHour=Mr(ot,i,e.clientHeight*Aa),await this.updateComplete,this.browsing=!0;let s=(t.range.start+t.range.end)/2;this.scrollToY(this.y(s)-e.clientHeight/2)}firstUpdated(){this.updateView()}async loadSummary(){let e=this.camera;try{let t=Tr(await Er(this.hass,e.instance_id,e.frigate_name));if(e!==this.camera)return;this.days=t,this.summaryError=void 0}catch(t){if(e!==this.camera)return;this.summaryError=S(t),Lr.warn(`The recordings of ${e.frigate_name} did not load: ${this.summaryError}`)}}loadVisibleReviews(){let e=this.camera;if(!e)return;let t=me(this.scale,Math.max(0,this.view[0]-fe)),i=me(this.scale,this.view[1]);for(let s=t;s>=i-86400;s-=86400){let r=U(s);if(this.reviews.has(r)||this.loadingDays.has(r)||this.failedDays.has(r))continue;this.loadingDays.add(r),this.loadingDayCount=this.loadingDays.size;let n=te(r);_r(this.hass,e.instance_id,e.frigate_name,n).then((a)=>{if(e!==this.camera)return;this.loadingDays.delete(r),this.loadingDayCount=this.loadingDays.size,this.reviews=new Map(this.reviews).set(r,a)},(a)=>{if(Lr.warn(`The events of ${e.frigate_name} on ${r} did not load: ${S(a)}`),e!==this.camera)return;this.loadingDays.delete(r),this.loadingDayCount=this.loadingDays.size,this.failedDays=new Set(this.failedDays).add(r)})}}retry(){if(this.summaryError)this.loadSummary();this.failedDays=new Set,this.loadVisibleReviews()}renderState(){let e=this.failedDays.size;if(this.summaryError||e){let i=this.summaryError?this.days.length?"The recordings did not update":`The recordings did not load: ${this.summaryError}`:e===1?"The events of 1 day did not load":`The events of ${e} days did not load`;return o`<div class="state problem" role="alert">
        <ha-icon icon="mdi:alert-circle"></ha-icon><span>${i}</span>
        <button @click=${()=>this.retry()}>Try again</button>
      </div>`}let t=this.days.length===0?"Loading recordings…":this.loadingDayCount>0?"Loading events…":"";if(t)return o`<div class="state loading"><span class="spinner"></span>${t}</div>`;return d}scrollToY(e){let t=this.viewport;if(!t)return;this.ignoreScroll=!0,t.scrollTop=Math.max(0,e),requestAnimationFrame(()=>this.ignoreScroll=!1),this.updateView()}follow(){let e=this.viewport;if(!e||this.browsing||this.dragTime!==null)return;let t=this.y(this.position?.time??this.now),i=e.scrollTop,s=i+e.clientHeight;if(t>=i+ge&&t<=s-ge)return;this.scrollToY(t-e.clientHeight/3)}updateView(){let e=this.viewport;if(!e)return;let t=e.scrollTop-lt,i=e.scrollTop+e.clientHeight+lt;if(Math.abs(t-this.view[0])>lt/2||Math.abs(i-this.view[1])>lt/2)this.view=[t,i];let s=U(this.timeAtY(e.scrollTop+fe));if(s!==this.visibleDay)this.visibleDay=s}onScroll(){if(this.updateView(),!this.ignoreScroll&&this.dragTime===null)this.browsing=!0}seek(e){this.browsing=!1;let t=e>=Date.now()/1000-Pa;this.dispatchEvent(new CustomEvent("timeline-seek",{detail:t?null:e,bubbles:!0,composed:!0}))}contentY(e){let t=this.renderRoot.querySelector(".content");return e.clientY-t.getBoundingClientRect().top}onPress(e){let t=this.timeAtY(this.contentY(e));this.dispatchEvent(new CustomEvent("timeline-prepare",{detail:t,bubbles:!0,composed:!0}))}onTap(e){this.seek(this.timeAtY(this.contentY(e)))}onMarkTap(e,t){e.stopPropagation(),this.seek(Math.max(this.oldest,t.start_time-2))}onDragStart(e){e.preventDefault(),e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),this.browsing=!1,this.dragTime=this.timeAtY(this.contentY(e))}onDragMove(e){if(this.dragTime===null)return;let t=this.viewport,i=t.getBoundingClientRect();if(e.clientY<i.top+ge)t.scrollTop-=ct;else if(e.clientY>i.bottom-ge)t.scrollTop+=ct;this.dragTime=this.timeAtY(this.contentY(e)),clearTimeout(this.scrubTimer);let s=this.lastScrub+Hr-Date.now();if(s>0)this.scrubTimer=setTimeout(()=>this.scrub(),s);else this.scrub()}scrub(){if(this.dragTime===null)return;this.lastScrub=Date.now(),this.dispatchEvent(new CustomEvent("timeline-scrub",{detail:this.dragTime,bubbles:!0,composed:!0}))}onDragEnd(){let e=this.dragTime;if(e===null)return;clearTimeout(this.scrubTimer),this.dragTime=null,this.seek(e)}onEdgeStart(e,t){e.preventDefault(),e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),this.edgeDrag=t}onEdgeMove(e){let t=this.edgeDrag;if(!t)return;let i=this.viewport,s=i.getBoundingClientRect();if(e.clientY<s.top+ge)i.scrollTop-=ct;else if(e.clientY>s.bottom-ge)i.scrollTop+=ct;this.pendingEdge={edge:t,time:Math.round(this.timeAtY(this.contentY(e))),done:!1},this.sendEdge(this.pendingEdge,!1),clearTimeout(this.edgeTimer);let r=this.lastEdgeMove+Hr-Date.now();if(r>0)this.edgeTimer=setTimeout(()=>this.flushEdge(),r);else this.flushEdge()}flushEdge(){if(!this.pendingEdge)return;this.lastEdgeMove=Date.now(),this.sendEdge(this.pendingEdge,!0)}onEdgeEnd(){let e=this.edgeDrag;if(!e)return;clearTimeout(this.edgeTimer),this.edgeDrag=void 0;let t=this.pendingEdge?.time??this.clip?.range[e];if(this.pendingEdge=void 0,t!==void 0)this.sendEdge({edge:e,time:t,done:!0},!0)}sendEdge(e,t){this.dispatchEvent(new CustomEvent("clip-edge",{detail:{...e,still:t},bubbles:!0,composed:!0}))}renderClip(e){let t=this.clip;if(!t)return d;let i=e(t.range.end),s=e(t.range.start),r=(n,a)=>o`<div
        class="clip-handle ${n} ${this.edgeDrag===n?"dragging":""}"
        style="top: ${n==="end"?i:s}px"
        role="slider"
        aria-label=${`${a} of the clip`}
        aria-valuetext=${this.clock(t.range[n],!0)}
        @pointerdown=${(l)=>this.onEdgeStart(l,n)}
        @pointermove=${this.onEdgeMove}
        @pointerup=${this.onEdgeEnd}
        @pointercancel=${this.onEdgeEnd}
        @click=${(l)=>l.stopPropagation()}
      >
        <span class="clip-pill"><ha-icon icon="mdi:drag-horizontal"></ha-icon>${a} ${this.clock(t.range[n],!0)}</span>
      </div>`;return o`<div class="clip-range ${t.editable?"editable":""}" style="top: ${i}px; height: ${Math.max(2,s-i)}px"></div>
      ${t.editable?o`${r("end","End")}${r("start","Start")}`:d}`}showDay(e){let t=e.hours.length?te(e.day,e.hours.at(-1)+1):te(e.day)+86399;this.browsing=!0,this.scrollToY(this.y(Math.min(t,this.now))-fe)}zoom(e){let t=ot.indexOf(this.pixelsPerHour),i=ot[Math.min(ot.length-1,Math.max(0,t+e))];if(i===this.pixelsPerHour)return;let s=this.viewport;if(!s)return;let r=s.clientHeight/2,n=this.timeAtY(s.scrollTop+r);this.pixelsPerHour=i,this.updateComplete.then(()=>this.scrollToY(this.y(n)-r))}dayLabel(e){if(e===U(this.now))return"Today";if(e===U(this.now-86400))return"Yesterday";return new Date(te(e)*1000).toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"})}clock(e,t=!1){return new Date(e*1000).toLocaleTimeString([],{hour:"numeric",minute:"2-digit",...t?{second:"2-digit"}:{}})}render(){let e=this.scale,[t,i]=this.view,s=me(e,Math.max(0,t-fe)),r=me(e,i),n=(m)=>this.y(m),a=n(this.oldest)+600,l=this.dragTime??this.position?.time??null,c=this.dragTime===null&&this.position?.phase==="loading",h=l===null,p=n(l??this.now),u=Ar(this.days).filter(([m,v])=>v>=r&&m<=s),f=Pr(Math.min(s,this.now),Math.max(r,this.oldest),Rr(this.pixelsPerHour)),g=[...this.reviews.values()].flat().filter((m)=>(m.end_time??this.now)>=r&&m.start_time<=s);return o`
      <div class="bar">
        <div class="days">
          ${this.days.map((m)=>o`<button
              class="day ${m.day===this.visibleDay?"on":""}"
              @click=${()=>this.showDay(m)}
            >
              ${this.dayLabel(m.day)}
            </button>`)}
        </div>
        <div class="zoom">
          <button aria-label="Zoom out" @click=${()=>this.zoom(-1)}>
            <ha-icon icon="mdi:magnify-minus-outline"></ha-icon>
          </button>
          <button aria-label="Zoom in" @click=${()=>this.zoom(1)}>
            <ha-icon icon="mdi:magnify-plus-outline"></ha-icon>
          </button>
        </div>
      </div>
      <div class="box">
        <div class="viewport" @scroll=${this.onScroll}>
          <div class="content" style="height: ${a}px" @pointerdown=${this.onPress} @click=${this.onTap}>
            <div class="now" style="top: ${n(this.now)}px"><span>Now</span></div>
            ${u.map(([m,v])=>o`<div
                  class="recorded"
                  style="top: ${n(Math.min(v,this.now))}px; height: ${ue(e,m)-ue(e,Math.min(v,this.now))}px"
                ></div>`)}
            ${f.map((m)=>{let v=new Date(m*1000).getHours()===0;return o`<div class="hour ${v?"midnight":""}" style="top: ${n(m)}px">
                <span>${v?this.dayLabel(U(m)):this.clock(m)}</span>
              </div>`})}
            ${g.map((m)=>{let v=m.end_time??this.now,P=n(v),H=Math.max(6,ue(e,m.start_time)-ue(e,v));return o`<button
                class="mark ${m.severity}"
                style="top: ${P}px; height: ${H}px"
                title=${`${Z(m)} · ${this.clock(m.start_time)}`}
                @click=${(E)=>this.onMarkTap(E,m)}
              ></button>`})}
            ${this.renderClip(n)}
            <div
              class="playhead ${this.dragTime!==null?"dragging":""}"
              style="top: ${p}px"
              @pointerdown=${this.onDragStart}
              @pointermove=${this.onDragMove}
              @pointerup=${this.onDragEnd}
              @pointercancel=${this.onDragEnd}
              @click=${(m)=>m.stopPropagation()}
            >
              <div class="line"></div>
              <span class="pill ${h?"live":""}">
                ${c?o`<span class="spinner" role="img" aria-label="Loading"></span>`:o`<ha-icon icon="mdi:drag-vertical"></ha-icon>`}
                ${h?"Live":`${this.dayLabel(U(l))} · ${this.clock(l,!0)}`}
              </span>
            </div>
          </div>
        </div>
        ${this.renderState()}
      </div>
    `}static styles=[w,y`
      :host {
        display: flex;
        flex-direction: column;
        gap: 10px;
        height: var(--ch-timeline-height, 560px);
        min-height: 280px;
      }
      .bar {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .days {
        flex: 1;
        display: flex;
        gap: 6px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .day,
      .zoom button {
        flex: none;
        min-height: 40px;
        padding: 0 12px;
        border: 1px solid var(--ch-hairline);
        border-radius: 999px;
        background: var(--ch-surface);
        color: var(--ch-text-secondary);
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
        touch-action: manipulation;
      }
      .day.on {
        background: var(--ch-accent);
        border-color: var(--ch-accent);
        color: #fff;
      }
      .zoom {
        display: flex;
        gap: 6px;
      }
      .zoom button {
        display: grid;
        place-items: center;
        width: 40px;
        padding: 0;
        --mdc-icon-size: 20px;
      }
      .box {
        position: relative;
        flex: 1;
        min-height: 0;
        border-radius: var(--ch-radius-tile);
        background: var(--ch-surface);
        overflow: hidden;
      }
      .viewport {
        position: absolute;
        inset: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: none;
      }
      .content {
        position: relative;
      }
      .recorded {
        position: absolute;
        left: 72px;
        right: 12px;
        background: rgba(76, 141, 255, 0.12);
        border-radius: 4px;
      }
      .hour {
        position: absolute;
        left: 0;
        right: 0;
        height: 0;
        border-top: 1px solid var(--ch-hairline);
      }
      .hour span {
        position: absolute;
        top: -9px;
        left: 10px;
        font-size: 12px;
        color: var(--ch-text-secondary);
        font-variant-numeric: tabular-nums;
        background: var(--ch-surface);
        padding-right: 6px;
      }
      .hour.midnight {
        border-top-color: rgba(255, 255, 255, 0.3);
      }
      .hour.midnight span {
        font-weight: 700;
        color: var(--ch-text);
      }
      .mark {
        position: absolute;
        right: 20px;
        width: 26px;
        padding: 0;
        border: 0;
        border-radius: 4px;
        cursor: pointer;
      }
      .mark.alert {
        background: var(--ch-amber);
      }
      .mark.detection {
        right: 50px;
        width: 14px;
        background: rgba(255, 176, 32, 0.45);
      }
      .now {
        position: absolute;
        left: 0;
        right: 0;
        height: 0;
        border-top: 1px dashed rgba(255, 255, 255, 0.35);
      }
      .now span {
        position: absolute;
        top: -9px;
        left: 10px;
        font-size: 12px;
        font-weight: 700;
        color: var(--ch-text);
        background: var(--ch-surface);
        padding-right: 6px;
      }
      /* The play line. Its grab area is taller than the line and stops the
         drag from scrolling the timeline. The grab area is under the clip
         handles, so they stay draggable where they meet the play line; the
         line and its pill are above the handles and the clip's range, so
         they stay readable on the range's edge. */
      .playhead {
        position: absolute;
        left: 0;
        right: 0;
        height: 40px;
        margin-top: -20px;
        cursor: grab;
        touch-action: none;
      }
      .playhead.dragging {
        cursor: grabbing;
      }
      .line {
        position: absolute;
        left: 0;
        right: 0;
        top: 19px;
        height: 2px;
        z-index: 4;
        background: var(--ch-red);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.4);
        pointer-events: none;
      }
      .pill {
        position: absolute;
        right: 8px;
        top: 6px;
        display: flex;
        align-items: center;
        gap: 2px;
        padding: 4px 10px 4px 4px;
        z-index: 4;
        border-radius: 999px;
        background: var(--ch-red);
        color: #fff;
        font-size: 12px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        /* The ring keeps the pill apart from the amber edge of the clip. */
        box-shadow:
          0 0 0 2px var(--ch-surface),
          0 2px 8px rgba(0, 0, 0, 0.4);
        --mdc-icon-size: 18px;
      }
      .playhead.dragging .pill {
        transform: scale(1.08);
      }
      /* The clip: a shaded range, and in the editor a handle at each end. The
         End handle's grab area is above its line and the Start handle's
         below, so a short clip keeps both apart. */
      .clip-range {
        position: absolute;
        left: 64px;
        right: 4px;
        z-index: 1;
        background: rgba(255, 176, 32, 0.28);
        border-radius: 3px;
        pointer-events: none;
      }
      /* The ends of the range are the handles' lines, under the play line. */
      .clip-range.editable {
        box-sizing: border-box;
        min-height: 6px;
        background: rgba(255, 176, 32, 0.35);
        border-block: 3px solid var(--ch-amber);
      }
      .clip-handle {
        position: absolute;
        left: 0;
        right: 0;
        height: 44px;
        z-index: 3;
        cursor: ns-resize;
        touch-action: none;
      }
      .clip-handle.end {
        margin-top: -44px;
      }
      .clip-pill {
        position: absolute;
        left: 8px;
        display: flex;
        align-items: center;
        gap: 2px;
        padding: 4px 10px 4px 4px;
        border-radius: 999px;
        background: var(--ch-amber);
        color: #000;
        font-size: 12px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
        --mdc-icon-size: 18px;
      }
      .clip-handle.end .clip-pill {
        bottom: 6px;
      }
      .clip-handle.start .clip-pill {
        top: 6px;
      }
      .clip-handle.dragging .clip-pill {
        transform: scale(1.08);
      }
      .state {
        position: absolute;
        inset: auto 12px 12px 12px;
        z-index: 3;
        display: flex;
        align-items: center;
        gap: 8px;
        width: fit-content;
        margin-inline: auto;
        box-sizing: border-box;
        padding: 6px 12px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.6);
        font-size: 13px;
        color: var(--ch-text-secondary);
        pointer-events: none;
        --mdc-icon-size: 18px;
      }
      /* A quick load (from the cache) shows nothing. */
      .state.loading {
        animation: ch-appear 0s 300ms both;
      }
      @keyframes ch-appear {
        from {
          visibility: hidden;
        }
      }
      .state.problem {
        padding: 4px 4px 4px 12px;
        border-radius: var(--ch-radius-tile);
        color: var(--ch-text);
        pointer-events: auto;
      }
      .state.problem > ha-icon {
        flex: none;
        color: var(--ch-red);
      }
      .state button {
        flex: none;
        min-height: 36px;
        padding: 0 12px;
        border: 0;
        border-radius: 999px;
        background: var(--ch-surface-raised);
        color: var(--ch-text);
        font: inherit;
        font-weight: 700;
        cursor: pointer;
        touch-action: manipulation;
      }
      .pill .spinner {
        margin: 0 5px;
      }
      .state .spinner,
      .pill .spinner {
        flex: none;
        width: 12px;
        height: 12px;
        border: 2px solid rgba(255, 255, 255, 0.25);
        border-top-color: var(--ch-text);
        border-radius: 50%;
        animation: ch-spin 0.9s linear infinite;
      }
      @keyframes ch-spin {
        to {
          transform: rotate(360deg);
        }
      }
    `]}x("camera-hub-vertical-timeline",Dr);function Or(e){if(e.video)return[{action:"fullscreen",icon:"mdi:fullscreen-exit",label:"Exit full screen",dot:!1}];let t=[];if(!e.phone){if(!e.timelineOpen)t.push(e.camerasHidden?{action:"cameras",icon:"mdi:page-layout-body",label:"Show cameras",pressed:!1,dot:e.alerting}:{action:"cameras",icon:"mdi:page-layout-sidebar-right",label:"Hide cameras",pressed:!0,dot:!1});t.push(e.alertsHidden?{action:"alerts",icon:"mdi:page-layout-body",label:"Show recent alerts",pressed:!1,dot:e.alerting}:{action:"alerts",icon:"mdi:page-layout-footer",label:"Hide recent alerts",pressed:!0,dot:!1})}if(e.castEnabled)t.push(e.casting?{action:"cast",icon:"mdi:cast-connected",label:"Casting",dot:!1}:{action:"cast",icon:"mdi:cast",label:"Cast",dot:!1});return t.push({action:"fullscreen",icon:"mdi:fullscreen",label:"Full screen",dot:!1}),t}var W={mode:"normal"};function oi(e,t){return{mode:"video",cause:e,surface:e==="button"&&t?"native":"overlay"}}var li=700,ai=(e)=>e.width>e.height;function zr(e,t,i){if(!(t.touch&&Math.min(t.width,t.height)<li)||ai(e)===ai(t))return i;if(ai(t))return i.mode==="video"?i:oi("turn",!1);return i.mode==="video"&&i.cause==="turn"?W:i}var Nr=k("doorbell"),Ra=1000,Ma=60000;function La(e,t){return e.a?.[t]?.s??e.c?.[t]?.["+"]?.s}function ci(){Ha().catch((e)=>{Nr.warn(`The doorbell cannot open the tablet's dashboard: ${S(e)}. Trying again in 60 s.`),setTimeout(ci,Ma)})}async function Ha(){let e=await Oa(),t=(await Be(e)).doorbell,i=t?.active_entity,s=t?.tablet_path;if(!i||!s||!t.tablet_user_id||t.tablet_user_id!==e.user?.id)return;await e.connection.subscribeMessage((r)=>{if(La(r,i)==="on"&&location.pathname!==s)Nr.info(`The doorbell takeover started: opening ${s}`),Da(s)},{type:"subscribe_entities",entity_ids:[i]})}function Da(e){history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}function Oa(){return new Promise((e)=>{let t=()=>{let i=document.querySelector("home-assistant")?.hass;if(i?.user&&i.connection)e(i);else setTimeout(t,Ra)};t()})}function za(e){let t=e;while(t){if(t instanceof Element&&t.localName==="hui-root")return t.shadowRoot?.querySelector(".header")??void 0;t=t instanceof ShadowRoot?t.host:t.parentNode}return}function Ir(e){let t=za(e);if(!t)return()=>{};let i=new ResizeObserver(()=>e.style.setProperty("--ch-header",`${t.offsetHeight}px`));return i.observe(t),()=>{i.disconnect(),e.style.removeProperty("--ch-header")}}var di=k("card"),Na=1e4,Ia=120000;function Ua(e){let t=`camera-hub-reloaded-for-${e}`;try{if(sessionStorage.getItem(t))return console.warn(`Camera Hub: the card is 0.14.2, the integration is ${e}.`),!1;sessionStorage.setItem(t,"1")}catch{return!1}return location.reload(),!0}function hi(){return{width:window.innerWidth,height:window.innerHeight,touch:matchMedia("(pointer: coarse)").matches}}class Ur extends b{static properties={hass:{attribute:!1},load:{state:!0},selected:{state:!0},snapshotRefresh:{state:!0},openClip:{state:!0},openSnapshot:{state:!0},reviewsRevision:{state:!0},shift:{state:!0},phone:{state:!0},tab:{state:!0},timelineOpen:{state:!0},playbackPosition:{state:!0},pinned:{state:!0},gridOpen:{state:!0},railCollapsed:{state:!0},alertsCollapsed:{state:!0},view:{state:!0},pausesOpen:{state:!0},castChoice:{state:!0},castLoading:{state:!0},activityRevision:{state:!0},clipRevision:{state:!0},clipNow:{state:!0}};constructor(){super();this.cardConfig={type:"custom:camera-hub-card"};this.receiver=Lt();this.loadStarted=!1;this.loadGeneration=0;this.idle=new Vt(()=>this.showHome());this.reviewStore=new Yt;this.activities=new Ct(()=>this.activityRevision++);this.drafts=new Rt(()=>this.clipRevision++);this.undecodable=new Set;this.stopHeaderTracking=()=>{};this.resizeObserver=new ResizeObserver(([e])=>{this.phone=e.contentRect.width<li});this.onVisibilityChange=()=>{if(clearInterval(this.snapshotTimer),!document.hidden)this.refreshSnapshots()};this.onKeyDown=(e)=>{if(e.key==="Escape"&&this.view.mode==="video"&&this.view.surface==="overlay"&&!this.openClip&&!this.openSnapshot&&!this.pausesOpen&&!this.castChoice)this.setView(W)};this.onFullscreenChange=()=>{if(!(this.surface!==null&&this.shadowRoot?.fullscreenElement===this.surface)&&this.view.mode==="video"&&this.view.surface==="native")this.setView(W)};this.screen=hi();this.onWindowResize=()=>{let e=hi(),t=zr(this.screen,e,this.view);if(this.screen=e,t!==this.view&&this.load.state==="ready")this.setView(t)};this.openAlertLink=()=>{if(this.receiver||this.load.state!=="ready")return;let e=Ri(location.search);if(!e)return;history.replaceState(history.state,"",location.pathname+Mi(location.search)+location.hash),this.openClip=void 0,this.openSnapshot=e.show==="snapshot"?e:void 0;let t=this.cameraByFrigateName(e.camera);if(!t){di.warn(`The notification's camera is not in Camera Hub: ${e.camera}`);return}if(this.idle.restart(),this.selectCamera(t.entity_id),e.show==="clip")this.playInMainView(e.time-2)};this.load={state:"loading"},this.pinned=fs(Nt),this.gridOpen=!1,this.railCollapsed=It(Ot),this.alertsCollapsed=It(zt),this.view=W,this.pausesOpen=!1,this.snapshotRefresh=Date.now(),this.reviewsRevision=0,this.shift=[0,0],this.phone=!1,this.tab="cameras",this.timelineOpen=!1,this.playbackPosition=null,this.castLoading=!1,this.activityRevision=0,this.clipRevision=0,this.clipNow=Date.now()/1000,this.addEventListener(Et,(e)=>{e.stopPropagation();let t=e.detail;t.handle=this.activities.start(t.label)}),this.addEventListener("activity-dismiss",(e)=>this.activities.dismiss(e.detail)),this.reviewStore.onChange(()=>this.reviewsRevision++),this.addEventListener("pointerdown",()=>this.idle.restart(),{capture:!0}),this.addEventListener("pin-toggle",(e)=>this.togglePin(e.detail)),this.addEventListener("camera-select",(e)=>this.selectCamera(e.detail)),this.addEventListener("grid-select",()=>this.gridOpen=!0),this.addEventListener("clip-open",(e)=>this.onClipOpen(e.detail)),this.addEventListener("clip-close",()=>this.openClip=void 0),this.addEventListener("snapshot-close",()=>this.openSnapshot=void 0),this.addEventListener("cast-close",()=>this.castChoice=void 0),this.addEventListener("cast-choose",(e)=>this.castChoice=e.detail),this.addEventListener("clip-prepare",(e)=>this.prepareClip(e.detail)),this.addEventListener("timeline-prepare",(e)=>{this.mainView()?.prefetchRecording(e.detail)}),this.addEventListener("timeline-toggle",()=>this.timelineOpen=!this.timelineOpen),this.addEventListener("playback-position",(e)=>{if(this.playbackPosition=e.detail,this.playbackPosition?.phase==="undecodable"&&this.selected)this.undecodable.add(this.selected)}),this.addEventListener("clip-request",(e)=>this.onClipRequest(e.detail)),this.addEventListener("clip-edge",(e)=>{this.onClipEdge(e.detail)}),this.addEventListener("clip-edit",(e)=>this.onClipEdit(e.detail)),this.addEventListener("timeline-seek",(e)=>{let t=e.detail,i=this.renderRoot.querySelector("camera-hub-main-view");if(t===null)i?.goLive();else i?.playRecording(t)}),this.addEventListener("timeline-scrub",(e)=>{this.renderRoot.querySelector("camera-hub-main-view")?.previewRecording(e.detail)})}setConfig(e){this.cardConfig=e}getCardSize(){return 8}get surface(){return this.renderRoot.querySelector(".surface")}firstUpdated(){this.resizeObserver.observe(this.surface)}connectedCallback(){if(super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibilityChange),document.addEventListener("keydown",this.onKeyDown),document.addEventListener("fullscreenchange",this.onFullscreenChange),window.addEventListener("resize",this.onWindowResize),window.addEventListener("location-changed",this.openAlertLink),this.screen=hi(),this.surface)this.resizeObserver.observe(this.surface);if(this.stopHeaderTracking=Ir(this),this.refreshSnapshots(),this.load.state==="ready")this.idle.restart();this.shiftTimer=setInterval(()=>{let e=()=>Math.round(Math.random()*4)-2;this.shift=[e(),e()]},Ia)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibilityChange),document.removeEventListener("keydown",this.onKeyDown),document.removeEventListener("fullscreenchange",this.onFullscreenChange),window.removeEventListener("resize",this.onWindowResize),window.removeEventListener("location-changed",this.openAlertLink),this.surface?.removeAttribute("popover"),this.view=W,clearInterval(this.snapshotTimer),clearInterval(this.shiftTimer),clearInterval(this.clipTimer),this.clipTimer=void 0,this.resizeObserver.disconnect(),this.stopHeaderTracking(),this.idle.stop(),this.reviewStore.stop(),this.activities.clear(),this.loadStarted=!1,this.loadGeneration++}refreshSnapshots(){this.snapshotRefresh=Date.now(),clearInterval(this.snapshotTimer),this.snapshotTimer=setInterval(()=>this.snapshotRefresh=Date.now(),Na)}updated(){if(this.hass)Ni(this.hass);if(this.hass&&!this.loadStarted)this.loadStarted=!0,this.loadConfig()}async loadConfig(){let e=this.loadGeneration;try{let t=await Be(this.hass,{isCurrent:()=>this.loadGeneration===e});if(this.loadGeneration!==e)return;if(t.version!=="0.14.2"&&Ua(t.version))return;if(this.load={state:"ready",config:t},Ms(this.hass,t.cameras.flatMap((s)=>[s.stream,s.fallback_stream].filter((r)=>Boolean(r)).map((r)=>({instanceId:s.instance_id,stream:r})))),this.receiver)return;let i=t.cameras[0]?.instance_id;if(i)this.reviewStore.start(this.hass,i,t.cameras.map((s)=>s.frigate_name));this.showHome(),this.idle.setTimeout(t.return_after_seconds),this.openAlertLink()}catch(t){if(this.loadGeneration!==e)return;let i=S(t);di.error(`The card could not load its setup: ${i}`),this.load={state:"error",message:i}}}defaultCamera(e){let t=this.cardConfig.main_camera??e.default_camera;return e.cameras.find((i)=>i.entity_id===t)??e.cameras[0]}async onClipOpen(e){let t=this.cameraByFrigateName(e.camera);if(e.end_time===null||this.phone&&t){if(t)this.selectCamera(t.entity_id);if(e.end_time===null||!t)return;await this.playInMainView(e.start_time-2);return}this.openClip=e}async playInMainView(e){await this.updateComplete,await this.mainView()?.updateComplete,this.mainView()?.playRecording(e)}mainView(){return this.renderRoot.querySelector("camera-hub-main-view")}prepareClip(e){if(e.end_time===null||this.load.state!=="ready")return;if(this.phone){if(this.cameraByFrigateName(e.camera)?.entity_id===this.selected)this.mainView()?.prefetchRecording(e.start_time-2);return}let t=Ze(this.load.config.cameras[0]?.instance_id??"",e);if(!t)return;T.get(this.hass,t).then((i)=>rt(i)).catch(()=>{return})}cameraByFrigateName(e){if(this.load.state!=="ready")return;return this.load.config.cameras.find((t)=>t.frigate_name===e)}selectCamera(e){this.selected=e,this.gridOpen=!1}willUpdate(e){let t=e.get("selected");if(!e.has("selected")||!t||t===this.selected)return;let i=this.drafts.get(t);if(i.phase!=="recording"&&!Se(i))return;let s=this.cameraById(t)?.name??"the camera",r=i.phase==="recording"?`The recording of ${s} goes on`:`The clip of ${s} is kept`;this.activities.start("Clip").succeed(`${r}. Open ${s} to finish it.`)}cameraById(e){if(this.load.state!=="ready"||!e)return;return this.load.config.cameras.find((t)=>t.entity_id===e)}tickClips(){if(this.clipNow=Date.now()/1000,!this.clipTimer&&this.drafts.ticking)this.clipTimer=setInterval(()=>{this.clipNow=Date.now()/1000;let e=this.drafts.tick(this.clipNow);if(this.selected&&e.includes(this.selected))this.showClipStart();if(!this.drafts.ticking)clearInterval(this.clipTimer),this.clipTimer=void 0},1000)}showClipStart(){let e=ne(this.drafts.get(this.selected??""),this.clipNow);if(e)this.mainView()?.showRecordingAt(e.start)}showEditor(){if(this.view.mode==="video")this.setView(W);if(this.phone)this.tab="timeline";else this.timelineOpen=!0}onClipRequest(e){let t=this.selected;if(!t)return;let i=Date.now()/1000;if(e.action==="record")this.drafts.update(t,(s)=>Vi(s,i));else if(e.action==="stop")this.drafts.update(t,(s)=>Tt(s,i)),this.showEditor();else{let s=this.drafts.get(t),r=this.drafts.update(t,(n)=>e.time===void 0?n:Fi(n,e.time,i));if(r.phase==="idle")return;if(this.showEditor(),s!==r)this.showClipStart()}this.tickClips()}onClipEdge(e){let t=this.selected;if(!t)return;let i=this.drafts.update(t,(n)=>Pt(n,e.edge,e.time,Ue(Date.now()/1000))),s=ne(i,this.clipNow);if(!s||i.phase!=="editing")return;let r=this.mainView();if(e.done)r?.showRecordingAt(s[e.edge]);else if(e.still)r?.previewRecording(s[e.edge])}onClipEdit(e){let t=this.cameraById(this.selected);if(!t)return;let i=t.entity_id;if(e.action==="cancel")this.drafts.set(i,B);else if(e.action==="nudge"){let s=this.drafts.update(i,(n)=>ji(n,e.edge,e.seconds,Ue(Date.now()/1000))),r=ne(s,this.clipNow);if(r)this.mainView()?.showRecordingAt(r[e.edge])}else if(e.action==="preview"){let s=ne(this.drafts.get(i),this.clipNow);if(s)this.mainView()?.previewClip(s.start,s.end)}else this.saveDraft(t)}async saveDraft(e){let t=e.entity_id,i=this.drafts.update(t,Yi);if(i.phase!=="saving")return;let s=i.range,r={instanceId:e.instance_id,camera:e.frigate_name,cameraName:e.name},n,a=await C(this,{label:je(r,s),failure:"The clip was not saved",success:(c)=>Ce(s,c)},(c)=>Ye(this.hass,r,s,c).catch((h)=>{throw n=h,h}));if(!a){this.drafts.update(t,(c)=>Gi(c,S(n)));return}let l=Ce(s,a);this.drafts.update(t,(c)=>l?qi(c,a.range,l):c.phase==="saving"?Wi(s):c)}pinnedCameras(){return this.load.state==="ready"?ae(this.pinned,this.load.config.cameras):[]}showHome(){if(this.load.state!=="ready")return;this.showView(Bt(this.pinView(),this.load.config.cameras,this.defaultCamera(this.load.config)?.entity_id))}togglePin(e){if(this.load.state!=="ready")return;let t=vs(this.pinView(),e,this.load.config.cameras,this.defaultCamera(this.load.config)?.entity_id);gs(Nt,t.pinned),this.showView(t);let i=ae(t.pinned,this.load.config.cameras).length;if(t.pinned.includes(e)&&i>1&&!t.gridOpen)this.activities.start("Pinning").succeed(`${i} cameras pinned. "Pinned" shows them together.`)}pinView(){return{pinned:this.pinned,selected:this.selected,gridOpen:this.gridOpen}}showView(e){if(this.pinned=e.pinned,this.selected=e.selected,this.gridOpen=e.gridOpen,e.gridOpen){if(this.timelineOpen=!1,this.tab==="timeline")this.tab="cameras"}}render(){let e=["surface",this.view.mode==="video"?`video ${this.view.surface}`:"",this.receiver?"receiver":""];return o`<div class=${e.join(" ")}>
      ${this.renderContent()}
      ${this.receiver?d:o`<camera-hub-activity-layer .activities=${this.activities.visible}></camera-hub-activity-layer>`}
    </div>`}renderContent(){if(this.load.state==="loading")return o`<div class="notice">Loading cameras…</div>`;if(this.load.state==="error")return o`<div class="notice">Camera Hub is not available: ${this.load.message}</div>`;let{cameras:e,doorbell:t}=this.load.config,i=t?.camera&&t.active_entity?this.hass.states[t.active_entity]?.state==="on":!1;if(this.receiver)return o`<camera-hub-cast-screen
        .hass=${this.hass}
        .cameras=${e}
        .snapshotRefresh=${this.snapshotRefresh}
        .doorbell=${i?t?.camera??void 0:void 0}
      ></camera-hub-cast-screen>`;let s=e.find((_)=>_.entity_id===this.selected),r=this.pinnedCameras(),n=this.view.mode==="video",a=!n&&(this.phone?this.tab==="timeline":this.timelineOpen),l=this.gridOpen&&r.length>1&&!a,c=new Set(this.reviewStore.reviews.filter((_)=>_.end_time===null).map((_)=>_.camera)),h=this.viewActions(c.size>0),p=s?this.drafts.get(s.entity_id):B,u=ne(p,this.clipNow),f=l?o`<camera-hub-camera-grid
          .hass=${this.hass}
          .cameras=${r}
          .snapshotRefresh=${this.snapshotRefresh}
          .suspended=${i}
          .phone=${this.phone&&!n}
          .wholeScreen=${n}
          >${h}</camera-hub-camera-grid
        >`:o`<camera-hub-main-view
          .hass=${this.hass}
          .camera=${s}
          .snapshotRefresh=${this.snapshotRefresh}
          .timelineOpen=${a}
          .timelineButton=${!this.phone&&!n}
          .pinned=${s!==void 0&&this.pinned.includes(s.entity_id)}
          .suspended=${i}
          .clip=${p}
          .clipNow=${this.clipNow}
          >${h}</camera-hub-main-view
        >`,g=o`<camera-hub-tile-rail
      .hass=${this.hass}
      .cameras=${e}
      .selected=${this.selected}
      .refresh=${this.snapshotRefresh}
      .alerting=${c}
      .pinned=${this.pinned}
      .gridShown=${l}
    ></camera-hub-tile-rail>`,m=u?{range:u,editable:p.phase==="editing"||p.phase==="failed"}:void 0,v=s&&p.phase!=="idle"&&p.phase!=="recording"?o`<camera-hub-clip-editor
            .hass=${this.hass}
            .camera=${s}
            .clip=${p}
            .now=${this.clipNow}
            .playable=${!this.undecodable.has(s.entity_id)}
          ></camera-hub-clip-editor>`:d,P=s?o`${v}<camera-hub-vertical-timeline
          .hass=${this.hass}
          .camera=${s}
          .position=${this.playbackPosition}
          .clip=${m}
        ></camera-hub-vertical-timeline>`:d,H=o`<camera-hub-pause-bar
      .hass=${this.hass}
      .zones=${this.load.config.zones??[]}
    ></camera-hub-pause-bar>`,E=o`<camera-hub-clips-strip
      .hass=${this.hass}
      .cameras=${e}
      .store=${this.reviewStore}
      .layout=${this.phone?"list":"row"}
    >
      ${this.phone?d:this.pausesButton()}
    </camera-hub-clips-strip>`;return o`
      ${this.renderLayout(f,g,E,P,H,s,c.size>0)}
      ${this.openClip?o`<camera-hub-clip-modal
            .hass=${this.hass}
            .review=${this.openClip}
            .instanceId=${e[0]?.instance_id??""}
            .cameraName=${this.cameraByFrigateName(this.openClip.camera)?.name??this.openClip.camera}
          ></camera-hub-clip-modal>`:d}
      ${this.openSnapshot?o`<camera-hub-snapshot-modal
            .src=${Li(this.openSnapshot.eventId)}
            .cameraName=${this.cameraByFrigateName(this.openSnapshot.camera)?.name??this.openSnapshot.camera}
          ></camera-hub-snapshot-modal>`:d}
      ${this.castChoice?o`<camera-hub-cast-dialog
            .hass=${this.hass}
            .cameras=${e}
            .targets=${this.load.config.cast_targets}
            .casting=${this.castingPlayers()}
            .chosen=${this.castChoice}
            .loading=${this.castLoading}
          ></camera-hub-cast-dialog>`:d}
      ${i&&t?.camera&&t.active_entity?o`<camera-hub-doorbell-overlay
            .hass=${this.hass}
            .camera=${t.camera}
            .activeEntity=${t.active_entity}
            .snapshotRefresh=${this.snapshotRefresh}
          ></camera-hub-doorbell-overlay>`:d}
    `}notifyZones(){let t=(this.load.state==="ready"?this.load.config.zones??[]:[]).filter((s)=>s.notify),i=t.filter((s)=>s.switch_entity&&this.hass.states[s.switch_entity]?.state==="off");return{zones:t,paused:i}}pausesButton(){let{zones:e,paused:t}=this.notifyZones();if(e.length===0)return d;let i=t.length===0?"Phone alerts":t.length===1?`${t[0].name} paused`:`${t.length} zones paused`;return o`<button
      slot="actions"
      class="pill-button ${t.length?"paused":""}"
      @click=${()=>this.pausesOpen=!0}
    >
      <ha-icon icon=${t.length?"mdi:bell-sleep":"mdi:bell-outline"}></ha-icon>${i}
    </button>`}setRailCollapsed(e){this.railCollapsed=e,Ut(Ot,e)}setAlertsCollapsed(e){this.alertsCollapsed=e,Ut(zt,e)}setView(e){let t=this.surface;if(!t)return;let i=e.mode==="video"&&e.surface==="overlay";if(i&&!t.hasAttribute("popover")&&typeof t.showPopover==="function")t.popover="manual",t.showPopover();else if(!i&&t.hasAttribute("popover"))t.hidePopover(),t.removeAttribute("popover");let s=e.mode==="video"&&e.surface==="native",r=this.shadowRoot?.fullscreenElement===t;if(s&&!r)t.requestFullscreen().catch((n)=>{if(di.warn(`The browser refused fullscreen; the card covers the page instead: ${S(n)}`),this.view===e)this.setView({...e,surface:"overlay"})});else if(!s&&r)document.exitFullscreen().catch(()=>{return});this.view=e}castingPlayers(){return this.load.state==="ready"?cs(this.hass.states,this.load.config.cast_targets):[]}async openCast(){let e=this.pinnedCameras().map((s)=>s.entity_id);this.castChoice={cameras:e.length>0?e:this.selected?[this.selected]:[],live:null};let t=this.castingPlayers();if(t.length===0)return;this.castLoading=!0;let i=await C(this,{label:"Reading the cameras on the TV",failure:"The cameras on the TV did not load"},ds(this.hass));if(this.castLoading=!1,this.castChoice&&i?.player&&t.includes(i.player)&&i.cameras.length>0)this.castChoice={cameras:i.cameras,live:i.live}}onViewAction(e){if(e==="cast")this.openCast();else if(e==="cameras")this.setRailCollapsed(!this.railCollapsed);else if(e==="alerts")this.setAlertsCollapsed(!this.alertsCollapsed);else this.setView(this.view.mode==="video"?W:oi("button",document.fullscreenEnabled))}viewActions(e){let t=Or({phone:this.phone,video:this.view.mode==="video",timelineOpen:this.timelineOpen,camerasHidden:this.railCollapsed,alertsHidden:this.alertsCollapsed,alerting:e,castEnabled:this.load.state==="ready"&&this.load.config.cast_targets.length>0,casting:this.castingPlayers().length>0});return o`<div slot="actions" class="view-actions">
      ${t.map((i)=>o`<button
          class="view-action ${i.pressed?"on":""}"
          aria-label=${i.label}
          aria-pressed=${i.pressed===void 0?d:String(i.pressed)}
          title=${i.label}
          @click=${(s)=>{s.stopPropagation(),this.onViewAction(i.action)}}
        >
          <ha-icon icon=${i.icon}></ha-icon>${i.dot?o`<span class="tab-dot red"></span>`:d}
        </button>`)}
    </div>`}renderLayout(e,t,i,s,r,n,a){let l=this.view.mode==="video",c=this.phone,h=l||this.railCollapsed&&!this.timelineOpen,p=l||this.alertsCollapsed;return o`
      <div class=${c?"layout phone":`layout tablet ${h?"collapsed":""} ${p?"alerts-collapsed":""}`} style=${c?"":`translate: ${this.shift[0]}px ${this.shift[1]}px`}>
        <div class="main-area">${e}${c&&!l?this.phoneTabs(a):d}</div>
        ${l?d:c?this.phonePanel(t,i,s,r):this.tabletParts(t,i,s,n,h)}
      </div>
      ${this.pausesOpen&&!c?o`<div class="sheet-backdrop" @click=${()=>this.pausesOpen=!1}>
            <div class="sheet" role="dialog" aria-label="Phone alerts" @click=${(f)=>f.stopPropagation()}>
              <div class="sheet-head">
                <span>Phone alerts</span>
                <button class="icon-button" aria-label="Close" @click=${()=>this.pausesOpen=!1}>
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              </div>
              ${r}
            </div>
          </div>`:d}
    `}tabletParts(e,t,i,s,r){let n=d;if(this.timelineOpen)n=o`<div class="side ${Se(this.drafts.get(s?.entity_id??""))?"editing":""}">
        <div class="side-head">
          <span>Timeline · ${s?.name??""}</span>
          <button class="pill-button" @click=${()=>this.timelineOpen=!1}>
            <ha-icon icon="mdi:close"></ha-icon>Close
          </button>
        </div>
        ${i}
      </div>`;else if(!r)n=o`<div class="side">${e}</div>`;return o`${n} ${this.alertsCollapsed?d:t}`}notifyTab(){return this.notifyZones().zones.length>0}phoneTabs(e){let t=this.notifyZones().paused.length>0,i=[{id:"cameras",label:"Cameras"},{id:"alerts",label:"Alerts",dot:e?"red":void 0},{id:"timeline",label:"Timeline"},...this.notifyTab()?[{id:"pause",label:"Pause",dot:t?"amber":void 0}]:[]];return o`<div class="tabs" role="tablist">
      ${i.map((s)=>o`<button
          role="tab"
          aria-selected=${this.tab===s.id}
          class="tab ${this.tab===s.id?"on":""}"
          @click=${()=>this.tab=s.id}
        >
          ${s.label}${s.dot?o`<span class="tab-dot ${s.dot}"></span>`:d}
        </button>`)}
    </div>`}phonePanel(e,t,i,s){return o`<div class="panel">
      ${this.tab==="alerts"?t:this.tab==="timeline"?i:this.tab==="pause"&&this.notifyTab()?s:e}
    </div>`}static styles=[w,y`
      :host {
        /* The height of Home Assistant's header; set from the real header
           by trackHeaderHeight when the card is in a dashboard. */
        --ch-header: calc(var(--header-height, 56px) + var(--safe-area-inset-top, 0px));
        display: block;
      }
      .surface {
        container-type: inline-size;
        background: var(--ch-bg);
        border-radius: var(--ch-radius-main);
        padding: var(--ch-gap);
        color: var(--ch-text);
      }
      /* The video view: only the main view, as large as the screen allows,
         in the middle of a black screen. No header covers it. */
      .surface.video {
        --ch-header: env(safe-area-inset-top, 0px);
        box-sizing: border-box;
        display: grid;
        align-content: center;
        overflow: hidden;
        padding: 0;
        border-radius: 0;
        background: #000;
      }
      .surface.video .layout {
        --ch-main-max-height: 100dvh;
      }
      /* The empty rows of the hidden parts take no room: with their gaps
         the video would be taller than the screen and lose its top. */
      .surface.video .layout.tablet,
      .surface.video .layout.phone {
        gap: 0;
      }
      /* The video reaches the screen's edges, so the controls over it keep
         clear of the edges, a notch and the system bars. */
      .surface.video {
        --ch-inset-top: max(16px, env(safe-area-inset-top, 0px));
        --ch-inset-right: max(16px, env(safe-area-inset-right, 0px));
        --ch-inset-bottom: max(8px, env(safe-area-inset-bottom, 0px));
        --ch-inset-left: max(16px, env(safe-area-inset-left, 0px));
      }
      .surface.video camera-hub-main-view,
      .surface.video camera-hub-camera-grid {
        --ch-radius-main: 0px;
      }
      .surface.video .main-area {
        position: static;
        margin: 0;
        padding: 0;
        background: none;
      }
      /* On a TV (Home Assistant Cast) the cameras fill the screen. Nothing
         around the video clips, contains or moves it (see tv-live.ts). */
      .surface.receiver {
        container-type: normal;
        padding: 0;
        border-radius: 0;
        background: #000;
      }
      .surface.overlay {
        position: fixed;
        /* Over Home Assistant's header and sidebar where the top layer is
           missing. */
        z-index: 100;
        inset: 0;
        width: 100%;
        height: 100%;
        max-width: none;
        max-height: none;
        margin: 0;
        border: 0;
      }
      .view-actions {
        display: flex;
        gap: 6px;
      }
      .view-action {
        position: relative;
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.45);
        color: var(--ch-text);
        cursor: pointer;
        touch-action: manipulation;
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
        --mdc-icon-size: 20px;
      }
      /* A toggle that is on: the part of the layout shows. */
      .view-action.on {
        background: rgba(76, 141, 255, 0.55);
      }
      .view-action .tab-dot {
        position: absolute;
        top: 4px;
        right: 4px;
      }
      .layout.tablet {
        transition: translate 2s ease;
        display: grid;
        gap: calc(var(--ch-gap) * 1.5) var(--ch-gap);
        grid-template-columns: minmax(0, 1fr);
        grid-template-areas: "main" "clips" "rail";
        --ch-rail-columns: 3;
      }
      camera-hub-main-view,
      camera-hub-camera-grid {
        grid-area: main;
      }
      camera-hub-clips-strip {
        grid-area: clips;
        min-width: 0;
      }
      .side {
        grid-area: rail;
      }
      .side {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        --ch-timeline-height: calc(100dvh - var(--ch-header) - 140px);
      }
      /* The clip editor above the timeline takes about 190 px. */
      .side.editing {
        --ch-timeline-height: calc(100dvh - var(--ch-header) - 330px);
      }
      .side-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13px;
        font-weight: 600;
        color: var(--ch-text-secondary);
      }
      .pill-button {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 40px;
        padding: 0 14px;
        border: 1px solid var(--ch-hairline);
        border-radius: 999px;
        background: var(--ch-surface);
        color: var(--ch-text);
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
        touch-action: manipulation;
        --mdc-icon-size: 18px;
      }
      .pill-button.paused {
        border-color: rgba(255, 176, 32, 0.5);
        color: var(--ch-amber);
      }
      .sheet-backdrop {
        position: fixed;
        inset: 0;
        z-index: 10;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(0, 0, 0, 0.55);
      }
      .sheet {
        width: min(480px, 100%);
        max-height: 90vh;
        overflow: auto;
        padding: 16px;
        border-radius: var(--ch-radius-main);
        background: var(--ch-bg);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      }
      .sheet-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 18px;
        font-weight: 600;
      }
      .icon-button {
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: 50%;
        background: var(--ch-surface);
        color: var(--ch-text);
        cursor: pointer;
      }
      /* Tablet and desktop: the tiles sit in a column next to the main view,
         and the alerts run under the main view. The video is limited in
         height so the alerts stay on screen. Hidden tiles or alerts give the
         video their room. */
      @container (min-width: 900px) {
        .layout.tablet {
          grid-template-columns: minmax(0, 1fr) clamp(280px, 30%, 420px);
          grid-template-areas: "main rail" "clips rail";
          grid-template-rows: auto 1fr;
          align-items: start;
          --ch-rail-columns: 2;
          --ch-main-max-height: calc(100dvh - var(--ch-header) - 200px);
        }
        .layout.tablet.collapsed {
          grid-template-columns: minmax(0, 1fr);
          grid-template-areas: "main" "clips";
        }
        .layout.tablet.alerts-collapsed {
          --ch-main-max-height: calc(100dvh - var(--ch-header) - 2 * var(--ch-gap));
        }
      }
      /* Phone: the video and the tabs stay under Home Assistant's header
         while the open tab scrolls. */
      /* On the tablet the main view is an item of the layout's grid. */
      .layout.tablet .main-area {
        display: contents;
      }
      .layout.phone {
        --ch-rail-columns: 2;
        /* The timeline fills the screen under the video and the tabs. */
        --ch-timeline-height: max(320px, calc(100dvh - var(--ch-header) - 400px));
      }
      .layout.phone .main-area {
        position: sticky;
        top: var(--ch-header);
        z-index: 2;
        margin: calc(var(--ch-gap) * -1) calc(var(--ch-gap) * -1) 0;
        padding: var(--ch-gap) var(--ch-gap) 0;
        background: var(--ch-bg);
      }
      .tabs {
        display: flex;
        gap: 4px;
        margin: 12px 0;
        padding: 4px;
        border-radius: 999px;
        background: var(--ch-surface);
      }
      .tab {
        flex: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 44px;
        border: 0;
        border-radius: 999px;
        background: none;
        color: var(--ch-text-secondary);
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        touch-action: manipulation;
      }
      .tab.on {
        background: var(--ch-surface-raised);
        color: var(--ch-text);
      }
      .tab-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
      }
      .tab-dot.red {
        background: var(--ch-red);
      }
      .tab-dot.amber {
        background: var(--ch-amber);
      }
      .notice {
        padding: 24px;
        color: var(--ch-text-secondary);
      }
    `]}x("camera-hub-card",Ur);var Vr=window;Vr.customCards??=[];Vr.customCards.push({type:"camera-hub-card",name:"Camera Hub",description:"Live cameras, clips and alerts from Frigate."});if(!Lt())ci();console.info("Camera Hub card 0.14.2");export{Ur as CameraHubCard};
