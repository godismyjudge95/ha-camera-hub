var $e=globalThis,ke=$e.ShadowRoot&&($e.ShadyCSS===void 0||$e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ye=Symbol(),Mt=new WeakMap;class Se{constructor(e,t,i){if(this._$cssResult$=!0,i!==Ye)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ke&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=Mt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Mt.set(t,e))}return e}toString(){return this.cssText}}var Lt=(e)=>new Se(typeof e=="string"?e:e+"",void 0,Ye),y=(e,...t)=>{let i=e.length===1?e[0]:t.reduce((s,r,n)=>s+((a)=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[n+1],e[0]);return new Se(i,e,Ye)},Ht=(e,t)=>{if(ke)e.adoptedStyleSheets=t.map((i)=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(let i of t){let s=document.createElement("style"),r=$e.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=i.cssText,e.appendChild(s)}},Ze=ke?(e)=>e:(e)=>e instanceof CSSStyleSheet?((t)=>{let i="";for(let s of t.cssRules)i+=s.cssText;return Lt(i)})(e):e;var{is:Ls,defineProperty:Hs,getOwnPropertyDescriptor:Os,getOwnPropertyNames:zs,getOwnPropertySymbols:Ds,getPrototypeOf:Us}=Object,Ee=globalThis,Ot=Ee.trustedTypes,Is=Ot?Ot.emptyScript:"",Ns=Ee.reactiveElementPolyfillSupport,oe=(e,t)=>e,qe={toAttribute(e,t){switch(t){case Boolean:e=e?Is:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=e!==null;break;case Number:i=e===null?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(s){i=null}}return i}},Dt=(e,t)=>!Ls(e,t),zt={attribute:!0,type:String,converter:qe,reflect:!1,useDefault:!1,hasChanged:Dt};Symbol.metadata??=Symbol("metadata"),Ee.litPropertyMetadata??=new WeakMap;class z extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=zt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(e,i,t);s!==void 0&&Hs(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){let{get:s,set:r}=Os(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:s,set(n){let a=s?.call(this);r?.call(this,n),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??zt}static _$Ei(){if(this.hasOwnProperty(oe("elementProperties")))return;let e=Us(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(oe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(oe("properties"))){let t=this.properties,i=[...zs(t),...Ds(t)];for(let s of i)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,s]of t)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let s=this._$Eu(t,i);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let s of i)t.unshift(Ze(s))}else e!==void 0&&t.push(Ze(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise((e)=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((e)=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ht(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach((e)=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach((e)=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(s!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:qe).toAttribute(t,i.type);this._$Em=e,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(e,t){let i=this.constructor,s=i._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let r=i.getPropertyOptions(s),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:qe;this._$Em=s;let a=n.fromAttribute(t,r.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(e,t,i,s=!1,r){if(e!==void 0){let n=this.constructor;if(s===!1&&(r=this[e]),i??=n.getPropertyOptions(e),!((i.hasChanged??Dt)(r,t)||i.useDefault&&i.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:r},n){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),r!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,r]of i){let{wrapped:n}=r,a=this[s];n!==!0||this._$AL.has(s)||a===void 0||this.C(s,void 0,r,a)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach((i)=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach((t)=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach((t)=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}}z.elementStyles=[],z.shadowRootOptions={mode:"open"},z[oe("elementProperties")]=new Map,z[oe("finalized")]=new Map,Ns?.({ReactiveElement:z}),(Ee.reactiveElementVersions??=[]).push("2.1.2");var Ge=globalThis,Ut=(e)=>e,_e=Ge.trustedTypes,It=_e?_e.createPolicy("lit-html",{createHTML:(e)=>e}):void 0;var R=`lit$${Math.random().toFixed(9).slice(2)}$`,Xe="?"+R,Vs=`<${Xe}>`,V=document,le=()=>V.createComment(""),de=(e)=>e===null||typeof e!="object"&&typeof e!="function",Ke=Array.isArray,jt=(e)=>Ke(e)||typeof e?.[Symbol.iterator]=="function";var ce=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Nt=/-->/g,Vt=/>/g,I=RegExp(`>|[ 	
\f\r](?:([^\\s"'>=/]+)([ 	
\f\r]*=[ 	
\f\r]*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Bt=/'/g,Ft=/"/g,Yt=/^(?:script|style|textarea|title)$/i,Je=(e)=>(t,...i)=>({_$litType$:e,strings:t,values:i}),c=Je(1),vn=Je(2),bn=Je(3),_=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Wt=new WeakMap,N=V.createTreeWalker(V,129);function Zt(e,t){if(!Ke(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return It!==void 0?It.createHTML(t):t}var qt=(e,t)=>{let i=e.length-1,s=[],r,n=t===2?"<svg>":t===3?"<math>":"",a=ce;for(let o=0;o<i;o++){let l=e[o],u,m,p=-1,f=0;for(;f<l.length&&(a.lastIndex=f,m=a.exec(l),m!==null);)f=a.lastIndex,a===ce?m[1]==="!--"?a=Nt:m[1]!==void 0?a=Vt:m[2]!==void 0?(Yt.test(m[2])&&(r=RegExp("</"+m[2],"g")),a=I):m[3]!==void 0&&(a=I):a===I?m[0]===">"?(a=r??ce,p=-1):m[1]===void 0?p=-2:(p=a.lastIndex-m[2].length,u=m[1],a=m[3]===void 0?I:m[3]==='"'?Ft:Bt):a===Ft||a===Bt?a=I:a===Nt||a===Vt?a=ce:(a=I,r=void 0);let h=a===I&&e[o+1].startsWith("/>")?" ":"";n+=a===ce?l+Vs:p>=0?(s.push(u),l.slice(0,p)+"$lit$"+l.slice(p)+R+h):l+R+(p===-2?o:h)}return[Zt(e,n+(e[i]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]};class he{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let r=0,n=0,a=e.length-1,o=this.parts,[l,u]=qt(e,t);if(this.el=he.createElement(l,i),N.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(s=N.nextNode())!==null&&o.length<a;){if(s.nodeType===1){if(s.hasAttributes())for(let m of s.getAttributeNames())if(m.endsWith("$lit$")){let p=u[n++],f=s.getAttribute(m).split(R),h=/([.?@])?(.*)/.exec(p);o.push({type:1,index:r,name:h[2],strings:f,ctor:h[1]==="."?et:h[1]==="?"?tt:h[1]==="@"?it:X}),s.removeAttribute(m)}else m.startsWith(R)&&(o.push({type:6,index:r}),s.removeAttribute(m));if(Yt.test(s.tagName)){let m=s.textContent.split(R),p=m.length-1;if(p>0){s.textContent=_e?_e.emptyScript:"";for(let f=0;f<p;f++)s.append(m[f],le()),N.nextNode(),o.push({type:2,index:++r});s.append(m[p],le())}}}else if(s.nodeType===8)if(s.data===Xe)o.push({type:2,index:r});else{let m=-1;for(;(m=s.data.indexOf(R,m+1))!==-1;)o.push({type:7,index:r}),m+=R.length-1}r++}}static createElement(e,t){let i=V.createElement("template");return i.innerHTML=e,i}}function B(e,t,i=e,s){if(t===_)return t;let r=s!==void 0?i._$Co?.[s]:i._$Cl,n=de(t)?void 0:t._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(e),r._$AT(e,i,s)),s!==void 0?(i._$Co??=[])[s]=r:i._$Cl=r),r!==void 0&&(t=B(e,r._$AS(e,t.values),r,s)),t}class Qe{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??V).importNode(t,!0);N.currentNode=s;let r=N.nextNode(),n=0,a=0,o=i[0];for(;o!==void 0;){if(n===o.index){let l;o.type===2?l=new G(r,r.nextSibling,this,e):o.type===1?l=new o.ctor(r,o.name,o.strings,this,e):o.type===6&&(l=new st(r,this,e)),this._$AV.push(l),o=i[++a]}n!==o?.index&&(r=N.nextNode(),n++)}return N.currentNode=V,s}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class G{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=B(this,e,t),de(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==_&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):jt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&de(this._$AH)?this._$AA.nextSibling.data=e:this.T(V.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,s=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=he.createElement(Zt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{let r=new Qe(s,this),n=r.u(this.options);r.p(t),this.T(n),this._$AH=r}}_$AC(e){let t=Wt.get(e.strings);return t===void 0&&Wt.set(e.strings,t=new he(e)),t}k(e){Ke(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,s=0;for(let r of e)s===t.length?t.push(i=new G(this.O(le()),this.O(le()),this,this.options)):i=t[s],i._$AI(r),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=Ut(e).nextSibling;Ut(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=d}_$AI(e,t=this,i,s){let r=this.strings,n=!1;if(r===void 0)e=B(this,e,t,0),n=!de(e)||e!==this._$AH&&e!==_,n&&(this._$AH=e);else{let a=e,o,l;for(e=r[0],o=0;o<r.length-1;o++)l=B(this,a[i+o],t,o),l===_&&(l=this._$AH[o]),n||=!de(l)||l!==this._$AH[o],l===d?e=d:e!==d&&(e+=(l??"")+r[o+1]),this._$AH[o]=l}n&&!s&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class et extends X{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}}class tt extends X{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}}class it extends X{constructor(e,t,i,s,r){super(e,t,i,s,r),this.type=5}_$AI(e,t=this){if((e=B(this,e,t,0)??d)===_)return;let i=this._$AH,s=e===d&&i!==d||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,r=e!==d&&(i===d||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class st{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){B(this,e)}}var Gt={M:"$lit$",P:R,A:Xe,C:1,L:qt,R:Qe,D:jt,V:B,I:G,H:X,N:tt,U:it,B:et,F:st},Bs=Ge.litHtmlPolyfillSupport;Bs?.(he,G),(Ge.litHtmlVersions??=[]).push("3.3.3");var Xt=(e,t,i)=>{let s=i?.renderBefore??t,r=s._$litPart$;if(r===void 0){let n=i?.renderBefore??null;s._$litPart$=r=new G(t.insertBefore(le(),n),n,void 0,i??{})}return r._$AI(e),r};var rt=globalThis;class v extends z{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Xt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return _}}v._$litElement$=!0,v.finalized=!0,rt.litElementHydrateSupport?.({LitElement:v});var Fs=rt.litElementPolyfillSupport;Fs?.({LitElement:v});(rt.litElementVersions??=[]).push("4.2.2");function pe({cameras:e,live:t}){return t!==null&&e.includes(t)?t:e[0]??null}var Ws="A078F6B0";function Kt(e,t){return t.filter((i)=>e[i.entity_id]?.attributes.app_id===Ws).map((i)=>i.entity_id)}function nt(e=location.hostname){return e==="cast.home-assistant.io"}function at(e){let[t,i]=e.split("/").filter(Boolean);return t?{dashboard_path:t,view_path:i??"0"}:void 0}function Jt(e){return new Promise((t,i)=>{let s=ot(e,(r)=>{t(r),s.then((n)=>n()).catch(()=>{return})});s.catch(i)})}function ot(e,t){return e.connection.subscribeMessage(t,{type:"camera_hub/cast/subscribe"})}function Qt(e,t){let i=pe(t);return{entity_id:e,cameras:t.cameras,...i?{live:i}:{}}}function ei(e,t,i,s){return e.callWS({type:"camera_hub/cast/start",...Qt(t,i),...s})}function ti(e,t,i){return e.callWS({type:"camera_hub/cast/update",...Qt(t,i)})}function ii(e,t){return e.callWS({type:"camera_hub/cast/stop",entity_id:t})}var js={1:"Could not connect to Home Assistant",2:"Home Assistant did not accept the login",3:"The connection to Home Assistant was lost",4:"No Home Assistant address is set"};function b(e){if(typeof e==="number")return js[e]??`Home Assistant error ${e}`;if(typeof e==="object"&&e!==null&&"message"in e){let t=e.message;if(typeof t==="string"&&t)return t}return typeof e==="string"?e:"Something went wrong"}var Ys=new Set([1,3]),Zs=new Set(["unknown_command","not_configured"]);function si(e){if(typeof e==="number")return Ys.has(e);if(typeof e==="object"&&e!==null&&"code"in e)return Zs.has(e.code);return!1}function qs(e){return e.callWS({type:"camera_hub/config"})}var Gs=500,Xs=15000;async function Ce(e,t={}){let i=t.isCurrent??(()=>!0),s=t.sleep??((n)=>new Promise((a)=>setTimeout(a,n))),r=Gs;for(;;)try{return await qs(e)}catch(n){if(!i()||!si(n))throw n;if(await s(r),!i())throw n;r=Math.min(r*2,Xs)}}async function ri(e,t,i=30){let s=await e.callWS({type:"auth/sign_path",path:t,expires:i});return e.hassUrl(s.path)}async function Te(e,t){return(await e.callWS({type:"camera/webrtc/get_client_config",entity_id:t})).configuration?.iceServers??[]}async function ni(e,t){let i=await e.callWS({type:"camera/stream",entity_id:t,format:"hls"});return e.hassUrl(i.url)}var ct="camera-hub-rail-collapsed",lt="camera-hub-alerts-collapsed",dt="camera-hub-pinned";function ht(e){try{return localStorage.getItem(e)==="1"}catch{return!1}}function pt(e,t){try{localStorage.setItem(e,t?"1":"0")}catch{}}function ai(e){try{let t=JSON.parse(localStorage.getItem(e)??"[]");return Array.isArray(t)?t.filter((i)=>typeof i==="string"):[]}catch{return[]}}function oi(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}class ut{constructor(e){this.onIdle=e;this.timeoutMs=0}setTimeout(e){this.timeoutMs=e*1000,this.restart()}restart(){if(clearTimeout(this.timer),this.timeoutMs>0)this.timer=setTimeout(this.onIdle,this.timeoutMs)}stop(){clearTimeout(this.timer)}}function Ks(e,t){return e.includes(t)?e.filter((i)=>i!==t):[...e,t]}function ue(e,t){return e.flatMap((i)=>t.find((s)=>s.entity_id===i)??[])}function mt(e,t,i){let s=ue(e.pinned,t);if(s.length>1)return{...e,gridOpen:!0,selected:e.selected??s[0].entity_id};return{...e,gridOpen:!1,selected:s[0]?.entity_id??i}}function ci(e,t,i,s){let r={...e,pinned:Ks(e.pinned,t)};return r.pinned.includes(t)||e.gridOpen?mt(r,i,s):r}async function li(e,t,i,s,r){let n=await e.callWS({type:"frigate/reviews/get",instance_id:t,cameras:i,severity:"alert",after:s,limit:r});return JSON.parse(n)}function di(e,t,i){return e.connection.subscribeMessage((s)=>i(JSON.parse(s)),{type:"frigate/reviews/subscribe",instance_id:t})}async function hi(e,t,i){let s=await e.callWS({type:"frigate/recordings/summary",instance_id:t,camera:i,timezone:Intl.DateTimeFormat().resolvedOptions().timeZone});return typeof s==="string"?JSON.parse(s):s}async function pi(e,t,i,s,r){let n=await e.callWS({type:"frigate/reviews/get",instance_id:t,cameras:[i],after:s,before:r,limit:1000});return JSON.parse(n)}var Js=new Set(["cat","dog","bird","horse","deer","bear","raccoon","fox","squirrel"]),Qs=new Set(["car","motorcycle","bicycle","bus","truck","boat"]);function ui(e,t){let i=e.data.objects.map((s)=>s.split("-")[0]);switch(t){case"all":return!0;case"person":return i.includes("person");case"animal":return i.some((s)=>Js.has(s));case"vehicle":return i.some((s)=>Qs.has(s))}}function F(e){let i=(e.data.sub_labels[0]??e.data.objects[0]??"Motion").replace(/[-_]/g," ");return i.charAt(0).toUpperCase()+i.slice(1)}function ft(e,t,i){let s=e.filter((r)=>r.id!==t.id);return[t,...s].sort((r,n)=>n.start_time-r.start_time).slice(0,i)}function mi(e,t){let i=Math.max(0,t/1000-e);if(i<60)return"now";if(i<3600)return`${Math.floor(i/60)}m`;if(i<86400)return`${Math.floor(i/3600)}h`;return`${Math.floor(i/86400)}d`}function Ae(e,t){let i=t.thumb_path.replace(/^\/media\/frigate\//,"");return`/api/frigate/${encodeURIComponent(e)}/${i}`}function gt(e,t,i,s){return`/api/frigate/${encodeURIComponent(e)}/vod/${encodeURIComponent(t)}/start/${Math.floor(i)}/end/${Math.ceil(s)}/index.m3u8`}function Pe(e,t){if(t.end_time===null)return;return gt(e,t.camera,t.start_time-2,t.end_time+2)}function fi(e){if(e.end_time===null)return;let t=Math.max(0,Math.round(e.end_time-e.start_time));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}function gi(e,t){let i=(a)=>new Date(a).toDateString(),s=i(t),r=i(t-86400000),n=[];for(let a of e){let o=a.start_time*1000,l=i(o),u=l===s?"Today":l===r?"Yesterday":new Date(o).toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"}),m=n.at(-1);if(m?.label===u)m.reviews.push(a);else n.push({label:u,reviews:[a]})}return n}var bt,vi=new Map,bi=0,vt=0,yi=!1;function wi(e){bt=e}function er(){try{return localStorage.getItem("camera-hub-debug")==="1"}catch{return!1}}function tr(e){if(!e)return"";return Object.entries(e).filter(([,t])=>t!==void 0&&t!==null&&t!=="").map(([t,i])=>`${t}=${typeof i==="string"?i:JSON.stringify(i)}`).join(" ")}function ir(e,t){if(t-(vi.get(e)??-1/0)<60000)return!1;if(t-bi>=60000)bi=t,vt=0;if(vt>=30)return!1;return vi.set(e,t),vt++,!0}function sr(e,t,i,s){if(!bt||yi||!ir(`${t}|${i}`,Date.now()))return;bt.callWS({type:"camera_hub/log",level:e,scope:t,message:i,details:tr(s),client:navigator.userAgent}).catch((r)=>{if(r?.code==="unknown_command")yi=!0})}function k(e){let t=`Camera Hub [${e}]`,i=(s,r,n)=>{let a=n?[`${t} ${r}`,n]:[`${t} ${r}`];if(s==="debug"){if(er())console.debug(...a);return}if(s==="info")console.info(...a);else if(s==="warning")console.warn(...a);else console.error(...a);if(s==="warning"||s==="error")sr(s,e,r,n)};return{debug:(s,r)=>i("debug",s,r),info:(s,r)=>i("info",s,r),warn:(s,r)=>i("warning",s,r),error:(s,r)=>i("error",s,r)}}var rr=k("alerts"),xi=24,yt=60;class wt{constructor(){this.reviews=[];this.hours=xi;this.listeners=new Set}start(e,t,i){if(this.unsubscribe)return;let s=new Set(i);this.unsubscribe=di(e,t,(n)=>{if(n.after.severity!=="alert"||!s.has(n.after.camera))return;this.reviews=ft(this.reviews,n.after,yt),this.notify()});let r=Math.floor(Date.now()/1000)-xi*3600;li(e,t,i,r,yt).then((n)=>{let a=this.reviews;for(let o of n)a=ft(a,o,yt);this.reviews=a,this.error=void 0,this.notify()},(n)=>{this.error=b(n),rr.warn(`The recent alerts did not load: ${this.error}`),this.notify()})}stop(){this.unsubscribe?.then((e)=>e()).catch(()=>{return}),this.unsubscribe=void 0}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){for(let e of this.listeners)e()}}var x=y`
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
`,K=y`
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
`;var M={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},J=(e)=>(...t)=>({_$litDirective$:e,values:t});class W{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}var{I:nr}=Gt,$i=(e)=>e;var Si=(e)=>e.strings===void 0,ki=()=>document.createComment(""),Q=(e,t,i)=>{let s=e._$AA.parentNode,r=t===void 0?e._$AB:t._$AA;if(i===void 0){let n=s.insertBefore(ki(),r),a=s.insertBefore(ki(),r);i=new nr(n,a,e,e.options)}else{let n=i._$AB.nextSibling,a=i._$AM,o=a!==e;if(o){let l;i._$AQ?.(e),i._$AM=e,i._$AP!==void 0&&(l=e._$AU)!==a._$AU&&i._$AP(l)}if(n!==r||o){let l=i._$AA;for(;l!==n;){let u=$i(l).nextSibling;$i(s).insertBefore(l,r),l=u}}}return i},D=(e,t,i=e)=>(e._$AI(t,i),e),ar={},ee=(e,t=ar)=>e._$AH=t,Ei=(e)=>e._$AH,Re=(e)=>{e._$AR(),e._$AA.remove()};var _i=(e,t,i)=>{let s=new Map;for(let r=t;r<=i;r++)s.set(e[r],r);return s},Ci=J(class extends W{constructor(e){if(super(e),e.type!==M.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let s;i===void 0?i=t:t!==void 0&&(s=t);let r=[],n=[],a=0;for(let o of e)r[a]=s?s(o,a):a,n[a]=i(o,a),a++;return{values:n,keys:r}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,s]){let r=Ei(e),{values:n,keys:a}=this.dt(t,i,s);if(!Array.isArray(r))return this.ut=a,n;let o=this.ut??=[],l=[],u,m,p=0,f=r.length-1,h=0,g=n.length-1;for(;p<=f&&h<=g;)if(r[p]===null)p++;else if(r[f]===null)f--;else if(o[p]===a[h])l[h]=D(r[p],n[h]),p++,h++;else if(o[f]===a[g])l[g]=D(r[f],n[g]),f--,g--;else if(o[p]===a[g])l[g]=D(r[p],n[g]),Q(e,l[g+1],r[p]),p++,g--;else if(o[f]===a[h])l[h]=D(r[f],n[h]),Q(e,r[p],r[f]),f--,h++;else if(u===void 0&&(u=_i(a,h,g),m=_i(o,p,f)),u.has(o[p]))if(u.has(o[f])){let w=m.get(a[h]),A=w!==void 0?r[w]:null;if(A===null){let U=Q(e,r[p]);D(U,n[h]),l[h]=U}else l[h]=D(A,n[h]),Q(e,r[p],A),r[w]=null;h++}else Re(r[f]),f--;else Re(r[p]),p++;for(;h<=g;){let w=Q(e,l[g+1]);D(w,n[h]),l[h++]=w}for(;p<=f;){let w=r[p++];w!==null&&Re(w)}return this.ut=a,ee(e,l),_}});function C(e,t,i){let s=e.states[t]?.attributes.entity_picture;if(typeof s!=="string")return;let r=s.includes("?")?"&":"?";return e.hassUrl(`${s}${r}t=${i}`)}function P(e,t){let i=e.states[t]?.state;return i===void 0||i==="unavailable"}var Ti=3600,or=Ti*1000*0.8;class Ai{constructor(e=Date.now){this.now=e;this.cache=new Map}get(e,t){let i=this.cache.get(t);if(i&&this.now()-i.signedAt<or)return i.url;let s=ri(e,t,Ti);return this.cache.set(t,{url:s,signedAt:this.now()}),s.catch(()=>this.cache.delete(t)),s}forget(e){this.cache.delete(e)}}var S=new Ai;var cr=k("go2rtc");function Pi(e){return`/api/frigate/${encodeURIComponent(e.instanceId)}/go2rtc/ws/api/ws?src=${encodeURIComponent(e.stream)}`}function Ri(e,t){for(let i of t)S.get(e,Pi(i)).catch(()=>{return})}async function me(e,t){let i=Pi(t),s=(await S.get(e,i)).replace(/^http/,"ws"),r=new WebSocket(s);return r.binaryType="arraybuffer",await new Promise((n,a)=>{r.onopen=()=>n(),r.onerror=()=>{S.forget(i),a(Error(`Could not open the stream connection to ${t.stream} through Home Assistant`))}}),r.onerror=null,r}function Me(e,t,i){if(e.readyState===WebSocket.OPEN)e.send(JSON.stringify({type:t,value:i}))}function Le(e,t){return new Promise((i,s)=>{let r=setTimeout(()=>s(Error(`WebRTC did not connect in ${t/1000} s (ICE state: ${e.iceConnectionState})`)),t);e.onconnectionstatechange=()=>{if(e.connectionState==="connected")clearTimeout(r),i();else if(e.connectionState==="failed"||e.connectionState==="closed")clearTimeout(r),s(Error(`WebRTC failed (ICE state: ${e.iceConnectionState})`))}})}async function He(e,t){t.onicecandidate=(s)=>Me(e,"webrtc/candidate",s.candidate?.candidate??""),e.addEventListener("message",(s)=>{if(typeof s.data!=="string")return;let r=JSON.parse(s.data);if(r.type==="webrtc/answer")t.setRemoteDescription({type:"answer",sdp:r.value});else if(r.type==="webrtc/candidate"&&r.value)t.addIceCandidate({candidate:r.value,sdpMid:"0"});else if(r.type==="error")cr.warn(`go2rtc refused the WebRTC offer: ${r.value}`),t.close()});let i=await t.createOffer();await t.setLocalDescription(i),Me(e,"webrtc/offer",i.sdp??"")}var lr=["avc1.640029","avc1.64002A","avc1.640033","hvc1.1.6.L153.B0","mp4a.40.2","mp4a.40.5","flac","opus"];function fe(){let e=window;return Boolean(e.ManagedMediaSource??e.MediaSource)}function Oe(e){return e.canPlayType("application/vnd.apple.mpegurl")!==""}var dr=5000;async function ze(e){let t=window.ManagedMediaSource,i=t??window.MediaSource;if(!i)throw Error("This browser cannot play the stream");let s=new i,r;if(t)e.disableRemotePlayback=!0,e.removeAttribute("src"),e.srcObject=s;else e.srcObject=null,r=URL.createObjectURL(s),e.src=r;let n=()=>{if(t)e.srcObject=null;else e.removeAttribute("src");if(e.load(),r)URL.revokeObjectURL(r)};if(!await new Promise((o)=>{let l=setTimeout(()=>o(!1),dr);s.addEventListener("sourceopen",()=>{clearTimeout(l),o(!0)},{once:!0})}))throw n(),Error("This browser did not open the video player");return{mediaSource:s,isTypeSupported:(o)=>i.isTypeSupported(o),detach:n}}function Mi(e){return lr.filter((t)=>e(`video/mp4; codecs="${t}"`)).join()}function Li(e,t,i){let s={};if(i-e>3)s.seekTo=i-0.5;else if(e<t)s.seekTo=t;let r=s.seekTo??e;if(r-t>10)s.removeEnd=r-5;return s}function Hi(e,t){let i=e?.split(",")[0]??"";return[i.startsWith("avc1")?"H.264":i.startsWith("hvc1")||i.startsWith("hev1")?"H.265":i,t?`${t.width}×${t.height}`:""].filter(Boolean).join(", ")}function Oi(e,t=""){if(!e)return;let i=t?` (${t})`:"";switch(e.code){case MediaError.MEDIA_ERR_ABORTED:return"The video stopped loading";case MediaError.MEDIA_ERR_NETWORK:return"The video stopped because of a network error";case MediaError.MEDIA_ERR_DECODE:return`This device cannot decode this video${i}`;case MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED:return`This device cannot play this video format${i}`;default:return`The video failed${i}`}}function ge(e){return e?{media_error_code:e.code,media_error:e.message}:{}}var L=k("live");function hr(e){let t=[];if(fe())t.push("mse");if(typeof RTCPeerConnection<"u")t.push("webrtc");if(!fe()&&Oe(e))t.push("hls");return t}var pr=5000,ur=6000,mr=20000,fr=30000,Ui="This device cannot decode the stream",zi=2,gr=604800000,Ii="camera-hub-undecodable",vr=500,De=new Map;function Ni(){try{let e=JSON.parse(localStorage.getItem(Ii)??"{}");return typeof e==="object"&&e!==null?e:{}}catch{return{}}}function Di(e){let t=Ni()[e];return t!==void 0&&Date.now()-t<gr}function br(e){try{localStorage.setItem(Ii,JSON.stringify({...Ni(),[e]:Date.now()}))}catch{}}class H{constructor(e,t,i){this.getHass=e;this.video=t;this.onStatus=i;this.attempt=0;this.generation=0;t.muted=!0,t.playsInline=!0,t.autoplay=!0,t.addEventListener("playing",()=>{if(this.session)this.attempt=0,this.onStatus({state:"playing",mode:this.session.mode})})}play(e,t){this.stop(),this.source=e,this.fallbackStream=t??void 0,this.attempt=0,this.connect()}stop(){this.generation++,clearTimeout(this.retryTimer),this.session?.close(),this.session=void 0,this.source=void 0}async connect(){let e=this.source;if(!e)return;let t=++this.generation,i=()=>t===this.generation,s=(u)=>{if(i())this.retry(u)},r,n=(u)=>{if(r)r(u);else s(u)},a=this.fallbackStream,o=a&&Di(e.stream)?[a]:[e.stream];if(a&&!o.includes(a))o.push(a);this.onStatus({state:"connecting"});let l="No video arrived";for(let u of o){let m=hr(this.video);for(let p=0;p<m.length;p++){let f=m[p];if(f==="hls"&&u!==o[0])continue;L.debug("Starting",{stream:u,mode:f});let h;try{h=await yr(f,this.getHass(),{...e,stream:u},this.video,n)}catch(w){if(!i())return;l=b(w),L.info(`${u} did not start over ${f}: ${l}`);continue}if(!i()){h.close();return}this.session=h;let g=await new Promise((w)=>{r=w,xr(this.video,f==="hls"?mr:ur).then((A)=>w(A?!0:`No video arrived over ${f.toUpperCase()}`))});if(r=void 0,!i())return;if(g===!0){if(L.info(`Playing ${u} over ${f}`),u===e.stream)De.delete(u);else if(!Di(e.stream)&&(De.get(e.stream)??0)>=zi)br(e.stream),L.warn(`This device cannot play ${e.stream}; it plays the smaller stream ${u}`);return}if(h.close(),this.session=void 0,l=g,L.info(`${u} gave no picture over ${f}: ${l}`),l===Ui){let w=(De.get(u)??0)+1;if(De.set(u,w),w<zi)p--;else break}}}s(l)}retry(e){this.session?.close(),this.session=void 0;let t=this.attempt===0,i=t?vr:Math.min(fr,1000*2**this.attempt);if(this.attempt++,t)L.info(`Live video of ${this.source?.stream} failed, trying again at once: ${e}`),this.onStatus({state:"connecting"});else L.warn(`Live video of ${this.source?.stream} failed: ${e}`,{retry_in_s:i/1000,attempt:this.attempt}),this.onStatus({state:"retrying",inSeconds:Math.max(1,Math.round(i/1000)),reason:e});this.retryTimer=setTimeout(()=>void this.connect(),i)}}function yr(e,t,i,s,r){if(e==="mse")return kr(t,i,s,r);if(e==="webrtc")return $r(t,i,s,r);return wr(t,i,s,r)}async function wr(e,t,i,s){let r=await ni(e,t.iceEntityId),n=!1,a=()=>{if(n)return;L.warn(`Home Assistant's HLS stream of ${t.iceEntityId} failed`,ge(i.error)),o(),s("The stream stopped")},o=()=>{n=!0,i.removeEventListener("error",a),i.removeAttribute("src"),i.load()};return i.srcObject=null,i.addEventListener("error",a),i.src=r,i.play().catch(()=>{return}),{mode:"hls",close:o}}function xr(e,t){if(e.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA&&!e.paused)return Promise.resolve(!0);return new Promise((i)=>{let s=(a)=>{clearTimeout(n),e.removeEventListener("playing",r),i(a)},r=()=>s(!0),n=setTimeout(()=>s(!1),t);e.addEventListener("playing",r)})}async function $r(e,t,i,s){let[r,n]=await Promise.all([Te(e,t.iceEntityId),me(e,t)]),a=new RTCPeerConnection({iceServers:r}),o=!1,l=()=>{if(o=!0,a.close(),n.close(),i.srcObject)i.srcObject=null};a.addTransceiver("video",{direction:"recvonly"}),a.addTransceiver("audio",{direction:"recvonly"});let u=new MediaStream;a.ontrack=(p)=>{if(u.addTrack(p.track),i.srcObject!==u)i.removeAttribute("src"),i.srcObject=u},await He(n,a);try{await Le(a,pr)}catch(p){throw l(),p}let m=(p)=>{if(!o)l(),s(p)};return a.onconnectionstatechange=()=>{if(a.connectionState==="failed"||a.connectionState==="closed")m(`The WebRTC connection was lost (${a.connectionState})`)},n.onclose=(p)=>m(`The stream connection closed (code ${p.code})`),{mode:"webrtc",close:l}}async function kr(e,t,i,s){let r=await me(e,t),n;try{n=await ze(i)}catch(E){throw r.close(),E}let{mediaSource:a,isTypeSupported:o}=n,l=!1,u="",m=(E)=>{if(l)return;L.warn(`This device could not decode ${t.stream}: ${E}`,{codecs:u,...ge(i.error),source_state:a.readyState}),g(Ui)},p=()=>m("the video failed"),f=()=>m("the browser closed the video player"),h=()=>{l=!0,r.close(),i.removeEventListener("error",p),a.removeEventListener("sourceclose",f),n.detach()},g=(E)=>{if(!l)h(),s(E)};i.addEventListener("error",p),a.addEventListener("sourceclose",f),Me(r,"mse",Mi(o));let w,A=[],U=()=>{if(!w||w.updating||l)return;if(a.readyState!=="open"){m("the video player closed");return}let E=A.shift();if(E){try{w.appendBuffer(E)}catch(Ms){m(`adding data failed (${b(Ms)})`)}return}if(w.buffered.length===0)return;let T=Li(i.currentTime,w.buffered.start(0),w.buffered.end(w.buffered.length-1));if(T.seekTo!==void 0)i.currentTime=T.seekTo;if(T.removeEnd!==void 0)w.remove(0,T.removeEnd)};return r.onmessage=(E)=>{if(typeof E.data==="string"){let T=JSON.parse(E.data);if(T.type==="mse"){if(u=T.value,!o(T.value)){m("the codecs are not supported");return}w=a.addSourceBuffer(T.value),w.mode="segments",w.addEventListener("updateend",U)}else if(T.type==="error")g(`go2rtc: ${T.value}`);return}A.push(E.data),U()},r.onclose=(E)=>g(`The stream connection closed (code ${E.code})`),{mode:"mse",close:h}}class Vi extends v{static properties={hass:{attribute:!1},camera:{attribute:!1},stream:{attribute:!1},snapshotRefresh:{attribute:!1},suspended:{attribute:!1},status:{state:!0}};constructor(){super();this.onVisibilityChange=()=>this.startOrStop();this.suspended=!1,this.status={state:"connecting"}}connectedCallback(){if(super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibilityChange),this.player)this.startOrStop()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibilityChange),this.player?.stop()}firstUpdated(){let e=this.renderRoot.querySelector("video");this.player=new H(()=>this.hass,e,(t)=>{if(t.state!=="connecting"||this.status.state!=="connecting")this.status=t}),this.startOrStop()}updated(e){if(["camera","stream","suspended"].some((i)=>e.has(i)&&e.get(i)!==void 0))this.startOrStop()}startOrStop(){if(document.hidden||this.suspended){this.player?.stop(),this.status={state:"connecting"};return}this.player?.play({instanceId:this.camera.instance_id,stream:this.stream,iceEntityId:this.camera.entity_id},this.camera.fallback_stream)}select(){this.dispatchEvent(new CustomEvent("camera-select",{detail:this.camera.entity_id,bubbles:!0,composed:!0}))}render(){let e=P(this.hass,this.camera.entity_id),t=this.status.state==="playing",i=e?"Offline":this.status.state==="retrying"?`Trying again in ${this.status.inSeconds} s`:void 0;return c`
      <button class="cell" aria-label="Show ${this.camera.name}" @click=${()=>this.select()}>
        <video class=${t?"on":""} muted playsinline autoplay></video>
        ${e?d:c`<img
              class="snapshot ${t?"faded":""}"
              src=${C(this.hass,this.camera.entity_id,this.snapshotRefresh)}
              alt=""
              draggable="false"
            />`}
        <span class="label">
          <span class=${t||e?`dot ${t?"live":""}`:"label-spinner"}></span>${this.camera.name}
        </span>
        ${i?c`<span class="message">${i}</span>`:d}
      </button>
    `}static styles=[x,y`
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
    `]}customElements.define("camera-hub-grid-cell",Vi);function Bi(e,t){return Math.max(0,e-t-210)}function Fi(e,t,i,s){let r={columns:1,cellWidth:0};for(let n=1;n<=Math.max(1,e);n++){let a=Math.ceil(e/n),o=(t-s*(n-1))/n,l=(i-s*(a-1))/a*1.7777777777777777,u=Math.floor(Math.max(0,Math.min(o,l)));if(u>r.cellWidth)r={columns:n,cellWidth:u}}return r}function Ue(e,t){if(!e.fallback_stream||t>=960)return e.stream;return e.fallback_stream}var Wi=8;class ji extends v{static properties={hass:{attribute:!1},cameras:{attribute:!1},snapshotRefresh:{attribute:!1},suspended:{attribute:!1},phone:{attribute:!1},wholeScreen:{attribute:!1},shape:{state:!0}};constructor(){super();this.resizeObserver=new ResizeObserver(()=>this.measure());this.onWindowResize=()=>this.measure();this.cameras=[],this.suspended=!1,this.phone=!1,this.wholeScreen=!1}connectedCallback(){super.connectedCallback(),this.resizeObserver.observe(this),window.addEventListener("resize",this.onWindowResize)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver.disconnect(),window.removeEventListener("resize",this.onWindowResize)}willUpdate(e){if(e.has("cameras")||e.has("phone")||e.has("wholeScreen"))this.measure()}measure(){let e=parseFloat(getComputedStyle(this).maxHeight),t=Number.isFinite(e)?e:this.phone?Bi(window.innerHeight,this.getBoundingClientRect().top):1/0,i=Fi(this.cameras.length,this.clientWidth,t,Wi);if(i.columns!==this.shape?.columns||i.cellWidth!==this.shape?.cellWidth)this.shape=i}render(){let e=this.shape;if(!e||e.cellWidth===0)return c``;return c`
      <div
        class="grid"
        style="grid-template-columns: repeat(${e.columns}, ${e.cellWidth}px); gap: ${Wi}px"
      >
        <slot name="actions"></slot>
        ${Ci(this.cameras,(t)=>t.entity_id,(t)=>c`<camera-hub-grid-cell
            .hass=${this.hass}
            .camera=${t}
            .stream=${Ue(t,e.cellWidth)}
            .snapshotRefresh=${this.snapshotRefresh}
            .suspended=${this.suspended}
          ></camera-hub-grid-cell>`)}
      </div>
    `}static styles=[x,y`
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
        top: 8px;
        right: 8px;
        z-index: 1;
        display: block;
      }
    `]}customElements.define("camera-hub-camera-grid",ji);var xt=J(class extends W{constructor(e){if(super(e),e.type!==M.PROPERTY&&e.type!==M.ATTRIBUTE&&e.type!==M.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Si(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===_||t===d)return t;let{element:i,name:s}=e;if(e.type===M.PROPERTY){if(t===i[s])return _}else if(e.type===M.BOOLEAN_ATTRIBUTE){if(!!t===i.hasAttribute(s))return _}else if(e.type===M.ATTRIBUTE&&i.getAttribute(s)===t+"")return _;return ee(e),t}});class Yi extends v{static properties={hass:{attribute:!1},cameras:{attribute:!1},targets:{attribute:!1},casting:{attribute:!1},chosen:{attribute:!1},player:{state:!0},busy:{state:!0},message:{state:!0}};constructor(){super();this.cameras=[],this.targets=[],this.casting=[],this.chosen={cameras:[],live:null},this.busy=!1}willUpdate(){if(!this.targets.some((e)=>e.entity_id===this.player))this.player=this.casting[0]??this.targets[0]?.entity_id}close(){this.dispatchEvent(new CustomEvent("cast-close",{bubbles:!0,composed:!0}))}choose(e){this.dispatchEvent(new CustomEvent("cast-choose",{detail:e,bubbles:!0,composed:!0}))}toggle(e,t){let{cameras:i,live:s}=this.chosen;this.choose({cameras:t?[...i,e]:i.filter((r)=>r!==e),live:s})}playerName(){return this.targets.find((e)=>e.entity_id===this.player)?.name??""}castChoice(){let e=this.chosen.cameras.filter((t)=>this.cameras.some((i)=>i.entity_id===t));return{cameras:e,live:pe({cameras:e,live:this.chosen.live})}}playerCasting(){return this.player!==void 0&&this.casting.includes(this.player)}cast(){let e=this.castChoice(),t=at(location.pathname);if(!this.player)return;let i;if(this.playerCasting())i=ti(this.hass,this.player,e);else if(t)i=ei(this.hass,this.player,e,t);else return;let s=e.cameras.length===1?"1 camera":`${e.cameras.length} cameras`;this.run(i,"Casting…",`${this.playerName()} shows ${s}.`)}stop(){if(!this.player)return;this.run(ii(this.hass,this.player),"Stopping…",`${this.playerName()} stopped casting.`)}async run(e,t,i){this.busy=!0,this.message=t;try{await e,this.message=i}catch(s){this.message=b(s)}finally{this.busy=!1}}render(){let e=at(location.pathname),t=this.player,i=this.playerCasting(),s=this.castChoice().live;return c`<div class="backdrop" @click=${()=>this.close()}>
      <div class="sheet" role="dialog" aria-label="Cast" @click=${(r)=>r.stopPropagation()}>
        <div class="head">
          <span>Cast</span>
          <button class="icon-button" aria-label="Close" @click=${()=>this.close()}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        ${this.targets.length>1?c`<label class="field">
              Cast device
              <select @change=${(r)=>this.player=r.target.value}>
                ${this.targets.map((r)=>c`<option value=${r.entity_id} ?selected=${r.entity_id===t}>${r.name}</option>`)}
              </select>
            </label>`:c`<div class="field">Cast device: ${this.playerName()}</div>`}
        ${i?c`<div class="message">${this.playerName()} is casting now.</div>`:d}
        <div class="cameras" role="group" aria-label="Cameras">
          ${this.cameras.map((r)=>{let n=this.chosen.cameras.includes(r.entity_id);return c`<div class="camera">
              <label class="tick">
                <input
                  type="checkbox"
                  .checked=${xt(n)}
                  @change=${(a)=>this.toggle(r.entity_id,a.target.checked)}
                />${r.name}
              </label>
              ${n?c`<label class="live">
                    <input
                      type="radio"
                      name="live"
                      aria-label="Live: ${r.name}"
                      .checked=${xt(r.entity_id===s)}
                      @change=${()=>this.choose({...this.chosen,live:r.entity_id})}
                    />Live
                  </label>`:d}
            </div>`})}
        </div>
        ${this.message?c`<div class="message" role="status">${this.message}</div>`:d}
        ${e?d:c`<div class="message">Open this card on a dashboard to cast it.</div>`}
        <div class="buttons">
          <button
            class="button"
            ?disabled=${this.busy||!i}
            @click=${()=>this.stop()}
          >
            Stop casting
          </button>
          <button
            class="button primary"
            ?disabled=${this.busy||!t||!e&&!i||this.castChoice().cameras.length===0}
            @click=${()=>this.cast()}
          >
            ${i?"Update TV":"Cast"}
          </button>
        </div>
      </div>
    </div>`}static styles=[x,y`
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
    `]}customElements.define("camera-hub-cast-dialog",Yi);var Zi=J(class extends W{constructor(){super(...arguments),this.key=d}render(e,t){return this.key=e,t}update(e,[t,i]){return t!==this.key&&(ee(e),this.key=t),i}});function $t(e,t,i){let s=Math.floor(Math.min(t,i*16/9)),r=Math.floor(s*9/16),n=Math.floor((t-s)/2),a=Math.floor((i-r)/2);if(e===0)return{live:{x:n,y:a,width:s,height:r},stills:[]};let o=4;while(2*o-1<e)o++;let l=Math.floor(s/o),u=Math.floor(l*9/16),m=e<o?Math.floor(u/2):0,p=(h,g,w=1)=>({x:n+h*l,y:a+m+g*u,width:w*l,height:w*u}),f=[...Array.from({length:o},(h,g)=>p(o-1,g)),...Array.from({length:o-1},(h,g)=>p(g,o-1))];return{live:p(0,0,o-1),stills:f.slice(0,e)}}class qi extends v{static properties={hass:{attribute:!1},camera:{attribute:!1},stream:{attribute:!1},label:{attribute:!1},snapshotRefresh:{attribute:!1},status:{state:!0}};constructor(){super();this.status={state:"connecting"}}firstUpdated(){this.player=new H(()=>this.hass,this.renderRoot.querySelector("video"),(e)=>{this.status=e}),this.play()}updated(e){if(e.has("stream")&&e.get("stream")!==void 0)this.play()}disconnectedCallback(){super.disconnectedCallback(),this.player?.stop()}play(){this.player?.play({instanceId:this.camera.instance_id,stream:this.stream,iceEntityId:this.camera.entity_id},this.camera.fallback_stream)}render(){let e=P(this.hass,this.camera.entity_id),t=this.status.state==="playing",i=e?"Offline":this.status.state==="retrying"?`Trying again in ${this.status.inSeconds} s`:void 0;return c`
      <video muted playsinline autoplay></video>
      ${t||e?d:c`<img src=${C(this.hass,this.camera.entity_id,this.snapshotRefresh)??""} alt="" />`}
      <span class="label">${this.label}</span>
      ${i?c`<span class="message">${i}</span>`:d}
    `}static styles=[x,y`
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
    `]}customElements.define("camera-hub-tv-live",qi);var Sr=k("cast");class Xi extends v{static properties={hass:{attribute:!1},cameras:{attribute:!1},snapshotRefresh:{attribute:!1},doorbell:{attribute:!1},list:{state:!0},size:{state:!0}};constructor(){super();this.onWindowResize=()=>this.size=[window.innerWidth,window.innerHeight];this.size=[window.innerWidth,window.innerHeight]}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this.onWindowResize),this.subscribe()}updated(){this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this.onWindowResize),this.unsubscribe?.then((e)=>e()).catch(()=>{return}),this.unsubscribe=void 0}subscribe(){if(!this.hass||this.unsubscribe)return;this.unsubscribe=ot(this.hass,(e)=>this.list=e),this.unsubscribe.catch((e)=>{Sr.error(`The TV cannot get the cast cameras: ${b(e)}`),this.unsubscribe=void 0})}camera(e){return this.cameras.find((t)=>t.entity_id===e)}render(){let[e,t]=this.size;if(!this.list)return d;if(this.doorbell){let{live:n}=$t(0,e,t);return this.live(this.doorbell,n,`${this.doorbell.name} · The doorbell rang`)}let i=this.camera(pe(this.list));if(!i)return c`<div class="notice">No cameras are cast to this TV.</div>`;let s=this.list.cameras.filter((n)=>n!==i.entity_id).map((n)=>this.camera(n)).filter((n)=>n!==void 0),r=$t(s.length,e,t);return c`
      ${this.live(i,r.live,i.name)}
      ${s.map((n,a)=>this.still(n,r.stills[a]))}
    `}live(e,t,i){return Zi(e.entity_id,c`<camera-hub-tv-live
        style=${Gi(t)}
        .hass=${this.hass}
        .camera=${e}
        .stream=${Ue(e,t.width)}
        .label=${i}
        .snapshotRefresh=${this.snapshotRefresh}
      ></camera-hub-tv-live>`)}still(e,t){return c`<div class="still" style=${Gi(t)}>
      ${P(this.hass,e.entity_id)?c`<span class="offline">Offline</span>`:c`<img src=${C(this.hass,e.entity_id,this.snapshotRefresh)??""} alt="" />`}
      <span class="label">${e.name}</span>
    </div>`}static styles=[x,y`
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
      .still img {
        display: block;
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
    `]}function Gi(e){return`left: ${e.x}px; top: ${e.y}px; width: ${e.width}px; height: ${e.height}px`}customElements.define("camera-hub-cast-screen",Xi);function Ki(e){let t=e.split(/\r?\n/).map((a)=>a.trim());if(t[0]!=="#EXTM3U")throw Error("Not an HLS playlist");let i,s,r=0,n=[];for(let a of t)if(a.startsWith("#EXT-X-MAP:"))i=/URI="([^"]+)"/.exec(a)?.[1];else if(a.startsWith("#EXTINF:"))s=Number.parseFloat(a.slice(8));else if(a&&!a.startsWith("#")&&s!==void 0)n.push({uri:a,start:r,duration:s}),r+=s,s=void 0;if(!i)throw Error("The playlist has no fMP4 init segment");return{initUri:i,segments:n,duration:r}}function te(e,t){if(e.length===0)return-1;let i=0,s=e.length-1;while(i<s){let r=Math.ceil((i+s)/2);if(e[r].start<=t)i=r;else s=r-1}return i}function ve(e,t){let i=new URL(e),s=new URL(t,i),r=i.searchParams.get("authSig");if(r&&!s.searchParams.has("authSig"))s.searchParams.set("authSig",r);return s.toString()}function j(e,t,i=0){let[s,r,n,a]=[...t].map((o)=>o.charCodeAt(0));for(let o=i;o+3<e.length;o++)if(e[o]===s&&e[o+1]===r&&e[o+2]===n&&e[o+3]===a)return o;return-1}var kt=(e)=>e.toString(16).toUpperCase().padStart(2,"0");function Er(e){let t=j(e,"avcC");if(t>=0)return`avc1.${kt(e[t+5])}${kt(e[t+6])}${kt(e[t+7])}`;let i=j(e,"hvcC");if(i>=0){let s=e[i+5]&31,r=e[i+16];return`hvc1.${s}.6.L${r}.B0`}return}function _r(e){if(j(e,"Opus")>=0)return"opus";if(j(e,"fLaC")>=0)return"flac";let t=j(e,"mp4a");if(t<0)return;let i=j(e,"esds",t);return`mp4a.40.${(i>=0?Cr(e,i+8):void 0)??2}`}function Cr(e,t){let i=(u)=>{let m=e[u],p=0,f=u+1;for(let h=0;h<4;h++,f++)if(p=p<<7|e[f]&127,!(e[f]&128)){f++;break}return{tag:m,body:f,end:f+p}},s=i(t);if(s.tag!==3)return;let r=e[s.body+2],n=s.body+3;if(r&128)n+=2;if(r&64)n+=1+e[n];if(r&32)n+=2;let a=i(n);if(a.tag!==4)return;let o=i(a.body+13);if(o.tag!==5)return;let l=e[o.body]>>3;return l>0?l:void 0}function Ji(e){let t=[Er(e),_r(e)].filter(Boolean);if(t.length===0)throw Error("The recording has no known codec");return t.join(",")}function Qi(e){for(let t of["avc1","hvc1","hev1"]){let i=j(e,t);if(i<0||i+32>e.length)continue;let s=i+4+24,r=e[s]<<8|e[s+1],n=e[s+2]<<8|e[s+3];if(r>0&&n>0)return{width:r,height:n}}return}var Tr=60000,Ar=25165824;function Pr(e){let t=new URL(e,location.href);return t.searchParams.delete("authSig"),t.toString()}class es{constructor(e=Date.now){this.now=e;this.entries=new Map}fetch(e,t){this.expire();let i=Pr(e),s=this.entries.get(i);if(s)return s.bytes;let r=Rr(e,t),n={bytes:r,at:this.now(),size:0};return this.entries.set(i,n),r.then((a)=>{n.size=a.byteLength,this.trim()},()=>{if(this.entries.get(i)===n)this.entries.delete(i)}),r}expire(){let e=this.now();for(let[t,i]of this.entries)if(e-i.at>Tr)this.entries.delete(t)}trim(){let e=0;for(let t of this.entries.values())e+=t.size;for(let[t,i]of this.entries){if(e<=Ar)break;e-=i.size,this.entries.delete(t)}}}async function Rr(e,t){let i;try{i=await fetch(e,{signal:t})}catch(s){if(s.name==="AbortError")throw s;throw Error(`Could not reach Home Assistant to load the recording (${s.message})`)}if(!i.ok)throw Error(i.status===404?"There is no recording for this time":`A part of the recording did not load (HTTP ${i.status})`);return i.arrayBuffer()}var be=new es;async function St(e,t){let i=await be.fetch(e,t);return Ki(new TextDecoder().decode(i))}async function Ie(e,t=0){let i=await St(e),s=te(i.segments,t),r=[be.fetch(ve(e,i.initUri))];if(s>=0)r.push(be.fetch(ve(e,i.segments[s].uri)));await Promise.all(r)}var Ne=k("recording"),ts=30,Mr=60;class ye{constructor(e,t){this.video=e;this.onState=t;this.playlistUrl="";this.loaded=new Set;this.loading=!1;this.closed=!1;this.failed=!1;this.native=!1;this.abort=new AbortController;this.label="";this.recording="";this.onProgress=()=>void this.fill();this.onVideoError=()=>this.fail(Error("The video failed"));this.onSourceClose=()=>this.fail(Error("The browser closed the video player"));this.fill=async(e=1/0)=>{let t=this.playlist;if(!t||this.loading||this.closed||this.failed)return;this.loading=!0;try{let s=this.video.currentTime,r=te(t.segments,s),n=[];for(let o=r;o<t.segments.length&&n.length<e;o++){if(t.segments[o].start>s+ts)break;if(!this.loaded.has(o))n.push(o)}let a=n.length?this.fetchBytes(t.segments[n[0]].uri):void 0;for(let o=0;o<n.length;o++){let l=n[o],u=t.segments[l],m=a;a=o+1<n.length?this.fetchBytes(t.segments[n[o+1]].uri):void 0,a?.catch(()=>{return}),Ne.debug("Appending a segment",{recording:this.recording,index:l,start_s:u.start});try{await this.append(await m)}catch(p){this.fail(p,{segment:l,segment_start_s:Math.round(u.start)});return}if(this.loaded.add(l),Math.abs(this.video.currentTime-s)>u.duration)break}await this.trim()}catch(s){this.fail(s)}finally{this.loading=!1}let i=te(t.segments,this.video.currentTime);if(e===1/0&&!this.closed&&!this.failed&&i>=0&&!this.loaded.has(i))this.fill()}}get duration(){if(this.native)return Number.isFinite(this.video.duration)?this.video.duration:0;return this.playlist?.duration??0}async load(e,t=0){if(this.onState("loading"),this.recording=new URL(e,location.href).pathname,this.video.addEventListener("error",this.onVideoError),!fe()&&Oe(this.video)){await this.loadNative(e,t);return}try{if(this.playlist=await this.wait(St(e,this.abort.signal)),this.playlistUrl=e,this.playlist.segments.length===0)throw Error("There is no recording for this time");let i=this.playlist.segments[te(this.playlist.segments,t)];if(i)this.fetchBytes(i.uri).catch(()=>{return});let s=new Uint8Array(await this.fetchBytes(this.playlist.initUri)),r=Ji(s);this.label=Hi(r,Qi(s)),Ne.info("Loading a recording",{recording:this.recording,codecs:r,video:this.label,segments:this.playlist.segments.length,duration_s:Math.round(this.playlist.duration),start_s:Math.round(t)}),this.attached=await ze(this.video);let{mediaSource:n}=this.attached;n.addEventListener("sourceclose",this.onSourceClose),n.duration=this.playlist.duration;let a=`video/mp4; codecs="${r}"`;if(!this.attached.isTypeSupported(a))throw Error(`This device cannot play this video format (${this.label})`);if(this.buffer=n.addSourceBuffer(a),this.buffer.mode="segments",await this.append(s.buffer),this.video.addEventListener("timeupdate",this.onProgress),this.video.addEventListener("seeking",this.onProgress),this.video.currentTime=t,await this.fill(1),this.closed||this.failed)return;this.onState("ready"),this.video.play().catch(()=>{return}),this.fill()}catch(i){this.fail(i)}}close(){if(this.closed=!0,this.abort.abort(),this.removeListeners(),this.native)this.video.removeAttribute("src"),this.video.load();this.attached?.detach()}removeListeners(){this.video.removeEventListener("timeupdate",this.onProgress),this.video.removeEventListener("seeking",this.onProgress),this.video.removeEventListener("error",this.onVideoError),this.attached?.mediaSource.removeEventListener("sourceclose",this.onSourceClose)}fail(e,t){if(this.closed||this.failed)return;this.failed=!0,this.removeListeners();let i=Oi(this.video.error,this.label)??b(e);Ne.error(`A recording did not play: ${i}`,{recording:this.recording,video:this.label,cause:b(e),...ge(this.video.error),source_state:this.attached?.mediaSource.readyState,position_s:Math.round(this.video.currentTime),...t}),this.onState("error",i)}async loadNative(e,t){this.native=!0;let i=this.video;i.srcObject=null,i.src=e,Ne.info("Loading a recording over native HLS",{recording:this.recording});let s=await new Promise((r)=>{let n=(l)=>{i.removeEventListener("loadedmetadata",a),i.removeEventListener("error",o),r(l)},a=()=>n(!0),o=()=>n(!1);i.addEventListener("loadedmetadata",a),i.addEventListener("error",o)});if(this.closed||this.failed)return;if(!s){this.fail(Error("The recording is not available"));return}i.currentTime=t,this.onState("ready"),i.play().catch(()=>{return})}async trim(){let e=this.playlist,t=this.buffer;if(!e||!t)return;let i=this.video.currentTime-Mr,s=this.video.currentTime+ts*2;if(i>0)await this.remove(0,i);if(s<e.duration)await this.remove(s,e.duration);for(let r of[...this.loaded]){let n=e.segments[r];if(n.start+n.duration<=i||n.start>=s)this.loaded.delete(r)}}fetchBytes(e){return this.wait(be.fetch(ve(this.playlistUrl,e),this.abort.signal))}wait(e){let t=this.abort.signal;return new Promise((i,s)=>{if(t.aborted){s(new DOMException("The player closed","AbortError"));return}let r=()=>s(new DOMException("The player closed","AbortError"));t.addEventListener("abort",r,{once:!0}),e.then((n)=>{t.removeEventListener("abort",r),i(n)},(n)=>{t.removeEventListener("abort",r),s(n)})})}append(e){return this.whenIdle(()=>this.buffer.appendBuffer(e))}remove(e,t){if(t<=e)return Promise.resolve();return this.whenIdle(()=>this.buffer.remove(e,t))}whenIdle(e){let t=this.buffer;if(!t)return Promise.resolve();if(this.attached?.mediaSource.readyState!=="open")return Promise.reject(Error("The browser closed the video player"));return new Promise((i,s)=>{let r=()=>{t.removeEventListener("error",n),i()},n=()=>{t.removeEventListener("updateend",r),s(Error("The browser could not play this part of the recording"))};t.addEventListener("updateend",r,{once:!0}),t.addEventListener("error",n,{once:!0});try{e()}catch(a){t.removeEventListener("updateend",r),t.removeEventListener("error",n),s(a)}})}}var Et=[1,2,4];class is extends v{static properties={mode:{attribute:!1},paused:{attribute:!1},muted:{attribute:!1},position:{attribute:!1},duration:{attribute:!1},clockStart:{attribute:!1},rate:{attribute:!1},talk:{attribute:!1},rewinding:{attribute:!1},ptz:{attribute:!1},ptzOpen:{attribute:!1},pinned:{attribute:!1},recording:{attribute:!1},saveOpen:{attribute:!1},canSaveClip:{attribute:!1},dragging:{state:!0}};constructor(){super();this.mode="live",this.paused=!1,this.muted=!0,this.position=0,this.duration=0,this.rate=1,this.rewinding=!1,this.ptz=!1,this.ptzOpen=!1,this.pinned=!1,this.recording=!1,this.saveOpen=!1,this.canSaveClip=!0}pinButton(){return this.button(this.pinned?"mdi:pin":"mdi:pin-outline",this.pinned?"Unpin this camera":"Pin this camera",{action:"pin"},`pin ${this.pinned?"on":""}`)}send(e){this.dispatchEvent(new CustomEvent("control",{detail:e,bubbles:!0,composed:!0}))}button(e,t,i,s=""){return c`<button
      class="control ${s}"
      aria-label=${t}
      title=${t}
      @click=${(r)=>{r.stopPropagation(),this.send(i)}}
    >
      <ha-icon icon=${e}></ha-icon>
    </button>`}timeLabel(e){if(this.mode==="playback"&&this.clockStart!==void 0)return new Date((this.clockStart+e)*1000).toLocaleTimeString([],{hour:"numeric",minute:"2-digit",second:"2-digit"});let t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}render(){return this.mode==="live"?this.renderLive():this.renderPlayback()}renderLive(){let e=this.talk;return c`
      <div class="bar">
        ${this.muted?this.button("mdi:volume-off","Sound on",{action:"unmute"}):this.button("mdi:volume-high","Sound off",{action:"mute"})}
        ${e?c`<button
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
        ${this.button(this.recording?"mdi:stop":"mdi:record-rec",this.recording?"Stop recording":"Record a clip",{action:"record"},`extra ${this.recording?"recording":""}`)}
        ${this.pinButton()}
        ${this.button("mdi:history",this.rewinding?"Close timeline":"Rewind",{action:"rewind"},this.rewinding?"on":"")}
      </div>
    `}renderPlayback(){let e=this.dragging??this.position;return c`
      <div class="bar">
        ${this.paused?this.button("mdi:play","Play",{action:"play"}):this.button("mdi:pause","Pause",{action:"pause"})}
        ${this.button("mdi:rewind-10","Back 10 seconds",{action:"skip",seconds:-10},"skip")}
        ${this.button("mdi:fast-forward-10","Forward 10 seconds",{action:"skip",seconds:10},"skip")}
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
        ${this.mode==="clip"?c`<span class="time">${this.timeLabel(this.duration)}</span>`:d}
        <button
          class="control rate"
          aria-label="Playback speed"
          @click=${(t)=>{t.stopPropagation();let i=Et[(Et.indexOf(this.rate)+1)%Et.length];this.send({action:"rate",rate:i})}}
        >
          ${this.rate}×
        </button>
        ${this.muted?this.button("mdi:volume-off","Sound on",{action:"unmute"}):this.button("mdi:volume-high","Sound off",{action:"mute"})}
        ${this.button("mdi:camera-outline","Save a picture",{action:"snapshot"})}
        ${this.canSaveClip?this.button("mdi:download","Save the clip",{action:"save-clip"},this.saveOpen?"on":""):d}
        ${this.mode==="playback"?this.button("mdi:history",this.rewinding?"Close timeline":"Timeline",{action:"rewind"},`timeline-toggle ${this.rewinding?"on":""}`):d}
        ${this.mode==="playback"?this.pinButton():d}
        ${this.mode==="playback"?c`<button
              class="control live"
              aria-label="Back to live"
              @click=${(t)=>{t.stopPropagation(),this.send({action:"live"})}}
            >
              <span class="dot"></span>Live
            </button>`:d}
      </div>
    `}static styles=[x,y`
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
      .seek {
        flex: 1;
        min-width: 80px;
        height: 48px;
        margin: 0 4px;
        accent-color: var(--ch-accent);
        cursor: pointer;
      }
      /* A phone: the seek bar gets its own row, and the buttons that the seek
         bar and the open timeline make unneeded are left out. */
      @container (max-width: 560px) {
        .bar {
          flex-wrap: wrap;
          row-gap: 0;
          padding: 6px 8px;
        }
        .seek {
          order: -1;
          flex: 1 0 100%;
          height: 32px;
          margin: 0;
        }
        .skip,
        .timeline-toggle {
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
    `]}customElements.define("camera-hub-player-controls",is);function Lr(e,t,i,s){return`/api/frigate/${encodeURIComponent(e)}/recording/${encodeURIComponent(t)}/start/${Math.floor(i)}/end/${Math.ceil(s)}`}function ie(e,t,i){let s=new Date(t*1000),r=(o)=>String(o).padStart(2,"0"),n=`${s.getFullYear()}-${r(s.getMonth()+1)}-${r(s.getDate())} ${r(s.getHours())}-${r(s.getMinutes())}-${r(s.getSeconds())}`;return`${e.replace(/[\\/:*?"<>|]+/g,"").trim()||"Camera"} ${n}.${i}`}function ss(e,t){let i=document.createElement("a");i.href=e,i.download=t,i.rel="noopener",i.style.display="none",document.body.append(i),i.click(),i.remove()}async function Ve(e,t){if(!e.videoWidth||!e.videoHeight)throw Error("No picture has arrived yet");let i=document.createElement("canvas");i.width=e.videoWidth,i.height=e.videoHeight,i.getContext("2d").drawImage(e,0,0,i.width,i.height);let s=await new Promise((o)=>i.toBlob(o,"image/jpeg",0.92));if(!s)throw Error("This browser could not make the picture");let r=new File([s],t,{type:"image/jpeg"});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[r]}))try{await navigator.share({files:[r]});return}catch(o){if(o.name==="AbortError")return}let a=URL.createObjectURL(s);ss(a,t),setTimeout(()=>URL.revokeObjectURL(a),60000)}async function Be(e,t,i,s,r,n){let a=await S.get(e,Lr(t,i,s,r));ss(a,n)}var se={scale:1,x:0,y:0};function Hr(e,t,i){let s=Math.min(6,Math.max(1,e.scale));if(s===1)return se;let r=(n,a)=>Math.min(0,Math.max(a*(1-s),n));return{scale:s,x:r(e.x,t),y:r(e.y,i)}}function _t(e,t,i){let s=t/e.scale;return{scale:t,x:i.x-(i.x-e.x)*s,y:i.y-(i.y-e.y)*s}}class Y{constructor(e,t,i=()=>{return}){this.frame=e;this.stage=t;this.onChange=i;this.state=se;this.pointers=new Map;this.moved=!1;this.touchToggledAt=0;this.onDown=(e)=>{if(this.onControl(e))return;if(e.pointerType==="mouse"&&e.button!==0)return;if(this.pointers.set(e.pointerId,this.local(e)),this.pointers.size===1)this.downAt=this.local(e),this.moved=!1;if(this.pointers.size===2||this.zoomed)this.frame.setPointerCapture(e.pointerId);this.startGesture()};this.onMove=(e)=>{if(!this.pointers.has(e.pointerId)||!this.gesture)return;this.pointers.set(e.pointerId,this.local(e));let t=[...this.pointers.values()],{state:i,center:s,distance:r}=this.gesture;if(t.length>=2&&r>0){let n={x:(t[0].x+t[1].x)/2,y:(t[0].y+t[1].y)/2},a=i.scale*(Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)/r),o=_t(i,Math.min(6,Math.max(1,a)),s);this.moved=!0,this.set({...o,x:o.x+n.x-s.x,y:o.y+n.y-s.y}),e.preventDefault()}else if(t.length===1&&i.scale>1){let n=t[0].x-s.x,a=t[0].y-s.y;if(!this.moved&&Math.hypot(n,a)<8)return;this.moved=!0,this.set({scale:i.scale,x:i.x+n,y:i.y+a}),e.preventDefault()}};this.onUp=(e)=>{if(!this.pointers.has(e.pointerId))return;let t=this.local(e);this.pointers.delete(e.pointerId);let i=this.pointers.size===0&&!this.moved&&this.downAt!==void 0&&Math.hypot(t.x-this.downAt.x,t.y-this.downAt.y)<8;if(this.pointers.size>0)this.startGesture();else this.gesture=void 0;if(!i||e.pointerType==="mouse")return;let s=Date.now(),r=this.lastTap;if(r&&s-r.time<300&&Math.hypot(t.x-r.point.x,t.y-r.point.y)<30)this.lastTap=void 0,this.touchToggledAt=s,this.toggle(t);else this.lastTap={time:s,point:t}};this.onCancel=(e)=>{if(this.pointers.delete(e.pointerId),this.pointers.size>0)this.startGesture();else this.gesture=void 0};this.onWheel=(e)=>{if(!e.ctrlKey&&!this.zoomed)return;if(this.onControl(e))return;e.preventDefault();let t=Math.exp(-e.deltaY*(e.ctrlKey?0.01:0.002)),i=Math.min(6,Math.max(1,this.state.scale*t));this.set(_t(this.state,i,this.local(e)))};this.onDoubleClick=(e)=>{if(this.onControl(e)||Date.now()-this.touchToggledAt<600)return;this.toggle(this.local(e))};e.addEventListener("pointerdown",this.onDown),e.addEventListener("pointermove",this.onMove),e.addEventListener("pointerup",this.onUp),e.addEventListener("pointercancel",this.onCancel),e.addEventListener("wheel",this.onWheel,{passive:!1}),e.addEventListener("dblclick",this.onDoubleClick),t.style.transformOrigin="0 0",this.apply()}get zoomed(){return this.state.scale>1}get dragged(){return this.moved}reset(){this.set(se)}destroy(){this.frame.removeEventListener("pointerdown",this.onDown),this.frame.removeEventListener("pointermove",this.onMove),this.frame.removeEventListener("pointerup",this.onUp),this.frame.removeEventListener("pointercancel",this.onCancel),this.frame.removeEventListener("wheel",this.onWheel),this.frame.removeEventListener("dblclick",this.onDoubleClick)}set(e){let t=this.frame.getBoundingClientRect(),i=Hr(e,t.width,t.height),s=i.scale!==this.state.scale||i.x!==this.state.x||i.y!==this.state.y;if(this.state=i,this.apply(),s)this.onChange(i)}apply(){let{scale:e,x:t,y:i}=this.state;this.stage.style.transform=e===1?"":`translate(${t}px, ${i}px) scale(${e})`,this.frame.style.touchAction=e===1?"pan-y":"none"}local(e){let t=this.frame.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}onControl(e){return e.composedPath().some((t)=>t instanceof HTMLElement&&t!==this.frame&&t.matches("button, input, [data-no-zoom]"))}startGesture(){let e=[...this.pointers.values()],t=e.length>=2?{x:(e[0].x+e[1].x)/2,y:(e[0].y+e[1].y)/2}:e[0],i=e.length>=2?Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y):0;this.gesture={state:this.state,center:t,distance:i}}toggle(e){this.set(this.zoomed?se:_t(this.state,2.5,e))}}var rs=k("clip");class ns extends v{static properties={hass:{attribute:!1},review:{attribute:!1},instanceId:{attribute:!1},cameraName:{attribute:!1},poster:{state:!0},vodState:{state:!0},message:{state:!0},playing:{state:!0},paused:{state:!0},muted:{state:!0},position:{state:!0},duration:{state:!0},rate:{state:!0},notice:{state:!0}};constructor(){super();this.onKeyDown=(e)=>{if(e.key==="Escape")this.close()};this.vodState="loading",this.playing=!1,this.paused=!1,this.muted=!0,this.position=0,this.duration=0,this.rate=1}get video(){return this.renderRoot.querySelector("video")}get frame(){return this.renderRoot.querySelector(".video")}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this.onKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.onKeyDown),clearTimeout(this.noticeTimer),this.zoomPan?.destroy(),this.player?.close()}firstUpdated(){let e=this.video;e.addEventListener("playing",()=>this.playing=!0),e.addEventListener("timeupdate",()=>this.position=e.currentTime),e.addEventListener("durationchange",()=>this.duration=e.duration||0),e.addEventListener("play",()=>this.paused=!1),e.addEventListener("pause",()=>this.paused=!0),this.zoomPan=new Y(this.frame,this.renderRoot.querySelector(".stage")),this.load()}updated(e){if(e.has("review")&&e.get("review"))this.load();if(this.video)this.video.muted=this.muted}load(){let e=this.video;if(!e)return;this.player?.close(),this.zoomPan?.reset(),this.poster=void 0,this.playing=!1,this.position=0,S.get(this.hass,Ae(this.instanceId,this.review)).then((s)=>this.poster=s,()=>{return});let t=Pe(this.instanceId,this.review);if(!t)return;let i=new ye(e,(s,r)=>{this.vodState=s,this.message=r});this.player=i,S.get(this.hass,t).then((s)=>{if(this.player===i)i.load(s)},(s)=>{this.vodState="error",this.message=b(s),rs.error(`Home Assistant did not sign the clip link: ${this.message}`,{path:t})})}onControl(e){let t=this.video,i=e.detail;if(!t)return;switch(i.action){case"play":t.play();break;case"pause":t.pause();break;case"seek":t.currentTime=i.seconds;break;case"skip":t.currentTime=Math.max(0,t.currentTime+i.seconds);break;case"rate":this.rate=i.rate,t.playbackRate=i.rate;break;case"mute":this.muted=!0;break;case"unmute":this.muted=!1;break;case"snapshot":this.save(()=>Ve(t,ie(this.cameraName,this.review.start_time+t.currentTime-2,"jpg")));break;case"save-clip":if(this.review.end_time!==null){let{camera:s,start_time:r,end_time:n}=this.review;this.save(async()=>{await Be(this.hass,this.instanceId,s,r-2,n+2,ie(this.cameraName,r,"mp4")),this.showNotice("The clip is downloading.")})}break;default:break}}showNotice(e){this.notice=e,clearTimeout(this.noticeTimer),this.noticeTimer=setTimeout(()=>this.notice=void 0,5000)}async save(e){try{await e()}catch(t){let i=b(t);rs.warn(`Saving from an alert clip failed: ${i}`),this.showNotice(`Not saved: ${i}`)}}close(){this.dispatchEvent(new CustomEvent("clip-close",{bubbles:!0,composed:!0}))}render(){let e=new Date(this.review.start_time*1000),t=e.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),i=e.toLocaleDateString([],{weekday:"short"});return c`
      <div class="backdrop" @click=${this.close}></div>
      <div class="panel" role="dialog" aria-label="Alert clip">
        <div class="header">
          <div class="title">
            <span class="label">${F(this.review)}</span>
            <span class="meta">${this.cameraName} · ${i} ${t}</span>
          </div>
          <button class="close" @click=${this.close} aria-label="Close">
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        <div class="video">
          <div class="stage">
            <video muted playsinline></video>
            ${this.poster&&!this.playing?c`<img class="poster" src=${this.poster} alt="" draggable="false" />`:d}
          </div>
          ${this.notice?c`<div class="notice">${this.notice}</div>`:d}
          ${this.vodState==="error"?c`<div class="message">${this.message}</div>`:!this.playing?c`<div class="spinner"></div>`:d}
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
    `}static styles=[x,K,y`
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
      .notice {
        position: absolute;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        padding: 8px 14px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.7);
        font-size: 14px;
        white-space: nowrap;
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
    `]}customElements.define("camera-hub-clip-modal",ns);var Or=[{id:"all",label:"All"},{id:"person",label:"People"},{id:"animal",label:"Animals"},{id:"vehicle",label:"Vehicles"}];class as extends v{static properties={hass:{attribute:!1},cameras:{attribute:!1},store:{attribute:!1},filter:{state:!0},thumbnails:{state:!0},now:{state:!0},revision:{state:!0},layout:{attribute:!1}};constructor(){super();this.cameras=[],this.filter="all",this.thumbnails={},this.now=Date.now(),this.revision=0,this.layout="row"}get instanceId(){return this.cameras[0]?.instance_id}connectedCallback(){super.connectedCallback(),this.clock=setInterval(()=>this.now=Date.now(),30000),this.listen()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock),this.stopListening?.(),this.stopListening=void 0}updated(e){if(e.has("store"))this.listen()}listen(){if(!this.store||this.stopListening)return;this.stopListening=this.store.onChange(()=>{this.revision++,this.signThumbnails()}),this.signThumbnails()}signThumbnails(){let e=this.instanceId;if(!e||!this.hass)return;let t=this.store.reviews.filter((i)=>!this.thumbnails[i.id]);if(t.length===0)return;Promise.all(t.map((i)=>S.get(this.hass,Ae(e,i)).then((s)=>[i.id,s],()=>{return}))).then((i)=>{let s=i.filter((r)=>r!==void 0);if(s.length)this.thumbnails={...this.thumbnails,...Object.fromEntries(s)}})}prepare(e){this.dispatchEvent(new CustomEvent("clip-prepare",{detail:e,bubbles:!0,composed:!0}))}open(e){this.dispatchEvent(new CustomEvent("clip-open",{detail:e,bubbles:!0,composed:!0}))}cameraName(e){return this.cameras.find((t)=>t.frigate_name===e)?.name??e}render(){let t=(this.store?.reviews??[]).filter((i)=>ui(i,this.filter));return c`
      <div class="header ${this.layout==="list"?"wrap":""}">
        ${this.layout==="row"?c`<span class="title">Recent alerts</span>`:d}
        <div class="chips">
          ${Or.map((i)=>c`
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
      ${this.store?.error?c`<div class="empty">Alerts are not available: ${this.store.error}</div>`:t.length===0?c`<div class="empty">No alerts in the last ${this.store?.hours??24} hours.</div>`:this.layout==="list"?this.renderList(t):c`
                <div class="scroller">
                  ${t.map((i)=>this.renderClip(i))}
                </div>
              `}
    `}renderList(e){return gi(e,this.now).map((t)=>c`
        <div class="day">${t.label}</div>
        ${t.reviews.map((i)=>{let s=this.thumbnails[i.id],r=new Date(i.start_time*1000).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),n=fi(i);return c`
            <button class="row" @pointerdown=${()=>this.prepare(i)} @click=${()=>this.open(i)}>
              <span class="thumb">
                ${s?c`<img src=${s} alt="" loading="lazy" />`:d}
                ${n===void 0?c`<span class="now"><span class="dot"></span>Now</span>`:d}
              </span>
              <span class="text">
                <span class="row-label">${F(i)}</span>
                <span class="row-meta">${this.cameraName(i.camera)}</span>
                <span class="row-meta">${r}${n?` · ${n}`:""}</span>
              </span>
              <ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>
            </button>
          `})}
      `)}renderClip(e){let t=this.thumbnails[e.id],i=e.end_time===null;return c`
      <button class="clip" @pointerdown=${()=>this.prepare(e)} @click=${()=>this.open(e)}>
        ${t?c`<img src=${t} alt="" loading="lazy" />`:d}
        <span class="shade"></span>
        ${i?c`<span class="now"><span class="dot"></span>Now</span>`:d}
        <span class="caption">
          <span class="label">${F(e)}</span>
          <span class="meta">
            ${this.cameraName(e.camera)} · ${mi(e.start_time,this.now)}
          </span>
        </span>
      </button>
    `}static styles=[x,y`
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
    `]}customElements.define("camera-hub-clips-strip",as);var os=k("talk"),zr=8000,Dr=30000;function Z(){if(!window.isSecureContext)return"Talk needs Home Assistant over HTTPS";if(typeof RTCPeerConnection>"u"||!navigator.mediaDevices?.getUserMedia)return"Talk does not work in this app. Open Home Assistant in a web browser to talk.";return}class we{constructor(e,t){this.getHass=e;this.onUpdate=t;this.pressed=!1}async press(e){if(this.pressed=!0,clearTimeout(this.closeTimer),this.source&&this.source.stream!==e.stream)this.close();this.source=e;try{if(!this.pc)this.onUpdate({phase:"connecting",level:0}),this.connecting??=this.connect(e),await this.connecting;if(!this.pressed)return;this.setMicrophone(!0),this.onUpdate({phase:"talking",level:0}),this.startMeter()}catch(t){this.close();let i=Ur(t);os.warn(`Talk to ${e.stream} failed: ${i}`,{error:t.name}),this.onUpdate({phase:"error",level:0,message:i})}}release(){if(this.pressed=!1,this.setMicrophone(!1),this.stopMeter(),this.pc)this.onUpdate({phase:"idle",level:0});clearTimeout(this.closeTimer),this.closeTimer=setTimeout(()=>this.close(),Dr)}close(){clearTimeout(this.closeTimer),this.stopMeter(),this.pc?.close(),this.ws?.close();for(let e of this.microphone?.getTracks()??[])e.stop();this.audio?.close().catch(()=>{return}),this.pc=void 0,this.ws=void 0,this.microphone=void 0,this.audio=void 0,this.connecting=void 0}async connect(e){let t=Z();if(t)throw Error(t);let i=this.getHass(),[s,r,n]=await Promise.all([navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),Te(i,e.iceEntityId),me(i,e)]);this.microphone=s,this.ws=n;let a=new RTCPeerConnection({iceServers:r});this.pc=a;for(let o of s.getAudioTracks())o.enabled=!1,a.addTransceiver(o,{direction:"sendonly"});await He(n,a),await Le(a,zr),a.onconnectionstatechange=()=>{if(a.connectionState==="failed"||a.connectionState==="closed")os.warn(`The talk connection to ${e.stream} was lost (${a.connectionState})`),this.close(),this.onUpdate({phase:"idle",level:0})}}setMicrophone(e){for(let t of this.microphone?.getAudioTracks()??[])t.enabled=e}startMeter(){let e=this.microphone;if(!e||this.meterFrame!==void 0)return;this.audio??=new AudioContext;let t=this.audio.createAnalyser();t.fftSize=512,this.audio.createMediaStreamSource(e).connect(t);let i=new Uint8Array(t.fftSize),s=()=>{t.getByteTimeDomainData(i);let r=0;for(let n of i)r=Math.max(r,Math.abs(n-128));this.onUpdate({phase:"talking",level:Math.min(1,r/64)}),this.meterFrame=requestAnimationFrame(s)};this.meterFrame=requestAnimationFrame(s)}stopMeter(){if(this.meterFrame!==void 0)cancelAnimationFrame(this.meterFrame);this.meterFrame=void 0}}function Ur(e){let t=e.name;if(t==="NotAllowedError")return"Allow the microphone for Home Assistant to talk";if(t==="NotFoundError")return"No microphone found";return b(e)}var Ir=[0.15,0.35,0.55,0.75,0.9];class cs extends v{static properties={talk:{attribute:!1}};render(){let e=this.talk;if(!e||e.phase==="idle")return d;if(e.phase==="error")return c`<div class="banner error">
        <ha-icon icon="mdi:microphone-off"></ha-icon>${e.message}
      </div>`;return c`
      <div class="banner">
        <ha-icon icon="mdi:microphone"></ha-icon>
        <span>${e.phase==="connecting"?"Connecting microphone…":"Talking"}</span>
        <span class="meter" aria-hidden="true">
          ${Ir.map((t)=>c`<span class="bar ${e.level>=t?"lit":""}"></span>`)}
        </span>
        <span class="hint">Release to stop</span>
      </div>
    `}static styles=[x,y`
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
    `]}customElements.define("camera-hub-talk-banner",cs);var Nr=k("doorbell"),Ct=60000;class ls extends v{static properties={hass:{attribute:!1},camera:{attribute:!1},activeEntity:{attribute:!1},snapshotRefresh:{attribute:!1},status:{state:!0},talkUpdate:{state:!0},muted:{state:!0},now:{state:!0}};constructor(){super();this.talk=new we(()=>this.hass,(e)=>this.talkUpdate=e);this.closeAt=Date.now()+Ct;this.status={state:"connecting"},this.talkUpdate={phase:"idle",level:0},this.muted=!0,this.now=Date.now(),this.addEventListener("pointerdown",()=>this.keepOpen())}connectedCallback(){super.connectedCallback(),this.keepOpen(),this.clock=setInterval(()=>this.tick(),250)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock),this.player?.stop(),this.zoomPan?.destroy(),this.talk.close()}firstUpdated(){let e=this.renderRoot.querySelector("video");this.zoomPan=new Y(this.renderRoot.querySelector(".frame"),this.renderRoot.querySelector(".stage")),this.player=new H(()=>this.hass,e,(t)=>this.status=t),this.player.play({instanceId:this.camera.instance_id,stream:this.camera.stream,iceEntityId:this.camera.entity_id},this.camera.fallback_stream)}willUpdate(e){let t=this.attribute("started_at");if(e.has("hass")&&t!==this.startedAt)this.startedAt=t,this.keepOpen()}updated(){let e=this.renderRoot.querySelector("video");if(e)e.muted=this.muted}attribute(e){let t=this.hass.states[this.activeEntity]?.attributes[e];return typeof t==="string"?t:void 0}keepOpen(){this.closeAt=Date.now()+Ct}tick(){if(this.now=Date.now(),this.talkUpdate.phase==="talking"||this.talkUpdate.phase==="connecting")this.keepOpen();else if(this.now>=this.closeAt)this.dismiss()}dismiss(){clearInterval(this.clock),this.hass.callService("camera_hub","dismiss_doorbell").catch((e)=>Nr.error(`camera_hub.dismiss_doorbell failed: ${b(e)}`))}startTalking(e){e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId);let t=Z();if(t){this.talkUpdate={phase:"error",level:0,message:t};return}this.talk.press({instanceId:this.camera.instance_id,stream:this.camera.stream,iceEntityId:this.camera.entity_id})}stopTalking(){if(this.talk.release(),this.talkUpdate.phase==="error")setTimeout(()=>this.talkUpdate={phase:"idle",level:0},4000)}headline(){let e=this.attribute("trigger"),t=Date.parse(this.attribute("started_at")??""),i=Number.isNaN(t)?0:Math.max(0,Math.floor((this.now-t)/1000)),s=`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")} ago`;return e==="ring"?`The doorbell rang · ${s}`:`Someone is at the door · ${s}`}render(){let e=this.status.state==="playing",t=e?void 0:C(this.hass,this.camera.entity_id,this.snapshotRefresh??0),i=Math.max(0,Math.min(1,(this.closeAt-this.now)/Ct)),s=this.talkUpdate.phase==="talking"||this.talkUpdate.phase==="connecting";return c`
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
            ${t?c`<img class="snapshot" src=${t} alt="" draggable="false" />`:d}
          </div>
          ${!e?c`<div class="spinner"></div>`:d}
          <camera-hub-talk-banner .talk=${this.talkUpdate}></camera-hub-talk-banner>
        </div>
        <div class="actions">
          ${this.camera.talk?c`<button
                class="action talk ${s?"active":""} ${Z()?"unavailable":""}"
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
          <button class="action dismiss" @click=${this.dismiss}>
            <ha-icon icon="mdi:close"></ha-icon>
            Dismiss
          </button>
        </div>
        <div class="countdown" style="transform: scaleX(${i})"></div>
      </div>
    `}static styles=[x,K,y`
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
    `]}customElements.define("camera-hub-doorbell-overlay",ls);async function ds(e,t,i){let s=await e.callWS({type:"frigate/ptz/info",instance_id:t,camera:i}),r=typeof s==="string"?JSON.parse(s):s;return{features:r.features??[],presets:r.presets??[]}}function hs(e,t,i,s=""){return e.callService("frigate","ptz",{action:i,argument:s},{entity_id:t})}var ps=k("ptz"),Vr=[{move:"up",icon:"mdi:chevron-up",label:"Tilt up"},{move:"left",icon:"mdi:chevron-left",label:"Pan left"},{move:"right",icon:"mdi:chevron-right",label:"Pan right"},{move:"down",icon:"mdi:chevron-down",label:"Tilt down"}];class us extends v{static properties={hass:{attribute:!1},camera:{attribute:!1},info:{state:!0},moving:{state:!0}};willUpdate(e){let t=e.get("camera");if(e.has("camera")&&t?.entity_id!==this.camera.entity_id)this.info=void 0,ds(this.hass,this.camera.instance_id,this.camera.frigate_name).then((i)=>this.info=i,(i)=>{ps.warn(`The PTZ features of ${this.camera.frigate_name} did not load: ${b(i)}`),this.info={features:["pt"],presets:[]}})}disconnectedCallback(){if(super.disconnectedCallback(),this.moving)this.stop()}start(e,t,i){e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),this.moving=`${t}-${i}`,this.send(t,i)}stop(e){if(e?.stopPropagation(),!this.moving)return;this.moving=void 0,this.send("stop")}holdButton(e,t,i,s,r=""){return c`<button
      class="hold ${r} ${this.moving===`${e}-${t}`?"pressed":""}"
      aria-label=${s}
      @pointerdown=${(n)=>this.start(n,e,t)}
      @pointerup=${(n)=>this.stop(n)}
      @pointercancel=${(n)=>this.stop(n)}
      @contextmenu=${(n)=>n.preventDefault()}
      @click=${(n)=>n.stopPropagation()}
    >
      <ha-icon icon=${i}></ha-icon>
    </button>`}goToPreset(e,t){e.stopPropagation(),this.send("preset",t)}send(e,t=""){hs(this.hass,this.camera.entity_id,e,t).catch((i)=>ps.error(`PTZ ${e} ${t} on ${this.camera.frigate_name} failed: ${b(i)}`))}render(){let e=this.info?.features.includes("zoom")??!1,t=this.info?.presets??[],i=t.find((r)=>r.toLowerCase()==="home"),s=t.filter((r)=>r!==i);return c`
      <div class="pad" @pointerdown=${(r)=>r.stopPropagation()}>
        <div class="dpad">
          ${Vr.map((r)=>this.holdButton("move",r.move,r.icon,r.label,r.move))}
          ${i?c`<button
                class="home"
                aria-label="Go to the home position"
                @click=${(r)=>this.goToPreset(r,i)}
              >
                <ha-icon icon="mdi:home"></ha-icon>
              </button>`:d}
        </div>
        ${e?c`<div class="zoom">
              ${this.holdButton("zoom","in","mdi:plus","Zoom in")}
              ${this.holdButton("zoom","out","mdi:minus","Zoom out")}
            </div>`:d}
        ${s.length?c`<div class="presets">
              ${s.map((r)=>c`<button class="preset" @click=${(n)=>this.goToPreset(n,r)}>
                  <ha-icon icon="mdi:crosshairs-gps"></ha-icon>
                  ${r}
                </button>`)}
            </div>`:d}
      </div>
    `}static styles=[x,y`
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
    `]}customElements.define("camera-hub-ptz-pad",us);var Tt=k("main-view"),ms=180,Br=4000,Fe=1800,xe=15,Fr=1800,Wr=[{seconds:30,label:"30 s"},{seconds:60,label:"1 min"},{seconds:300,label:"5 min"},{seconds:900,label:"15 min"}];class fs extends v{static properties={hass:{attribute:!1},camera:{attribute:!1},snapshotRefresh:{attribute:!1},timelineOpen:{attribute:!1},pinned:{attribute:!1},statuses:{state:!0},shown:{state:!0},playback:{state:!0},vodState:{state:!0},vodMessage:{state:!0},muted:{state:!0},paused:{state:!0},position:{state:!0},duration:{state:!0},rate:{state:!0},controlsVisible:{state:!0},talkUpdate:{state:!0},ptzOpen:{state:!0},suspended:{attribute:!1},zoom:{state:!0},recording:{state:!0},now:{state:!0},savePanelOpen:{state:!0},notice:{state:!0}};constructor(){super();this.talk=new we(()=>this.hass,(e)=>this.talkUpdate=e);this.players=[];this.target=0;this.onVisibilityChange=()=>{if(document.hidden)this.stopLive(),this.vodVideo?.pause();else if(!this.playback&&!this.suspended)this.startLive()};this.timelineOpen=!1,this.statuses=[{state:"connecting"},{state:"connecting"}],this.shown=0,this.vodState="loading",this.muted=!0,this.paused=!1,this.position=0,this.duration=0,this.rate=1,this.controlsVisible=!1,this.talkUpdate={phase:"idle",level:0},this.ptzOpen=!1,this.suspended=!1,this.zoom=se,this.now=Date.now()/1000,this.savePanelOpen=!1}get frame(){return this.renderRoot.querySelector(".frame")}get vodVideo(){return this.renderRoot.querySelector("video.vod")}connectedCallback(){if(super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibilityChange),this.players.length)this.startLive(),this.reportPosition(null)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibilityChange),clearTimeout(this.hideTimer),clearTimeout(this.noticeTimer),clearInterval(this.recordTimer),this.stopLive(),this.closeVod(),this.playback=void 0,this.talk.close()}firstUpdated(){let e=[...this.renderRoot.querySelectorAll("video.live")];this.players=e.map((i,s)=>new H(()=>this.hass,i,(r)=>this.onStatus(s,r)));let t=this.vodVideo;t.addEventListener("timeupdate",()=>{if(this.position=t.currentTime,this.playback)this.reportPosition(this.playback.windowStart+t.currentTime)}),t.addEventListener("durationchange",()=>this.duration=t.duration||0),t.addEventListener("play",()=>this.paused=!1),t.addEventListener("pause",()=>this.paused=!0),t.addEventListener("ended",()=>this.onPlaybackEnded()),this.zoomPan=new Y(this.frame,this.renderRoot.querySelector(".stage"),(i)=>{this.zoom=i}),this.startLive(),this.reportPosition(null)}willUpdate(e){if(!this.hasUpdated)return;let t=e.get("camera");if(e.has("camera")&&t&&t.entity_id!==this.camera?.entity_id){if(this.playback)this.goLive();else if(!this.suspended)this.switchCamera();this.ptzOpen=!1,this.savePanelOpen=!1,this.zoomPan?.reset(),this.talk.close(),this.talkUpdate={phase:"idle",level:0},this.stopRecordingTimer(),this.recording=void 0}if(e.has("suspended")&&e.get("suspended")!==void 0){if(this.suspended)this.stopLive();else if(!this.playback)this.startLive()}}updated(){for(let e of this.renderRoot.querySelectorAll("video"))e.muted=this.muted}showControls(){this.controlsVisible=!0,clearTimeout(this.hideTimer),this.hideTimer=setTimeout(()=>{if(!(this.timelineOpen||this.ptzOpen||this.savePanelOpen||this.talkUpdate.phase!=="idle"||this.playback&&this.paused))this.controlsVisible=!1},Br)}onStatus(e,t){if(t.state==="connecting"&&this.statuses[e].state==="connecting")return;let i=[...this.statuses];if(i[e]=t,this.statuses=i,e===this.target&&t.state==="playing"&&this.shown!==e){let s=this.shown;this.shown=e,setTimeout(()=>{if(this.target!==s)this.players[s]?.stop()},ms+50)}}source(){if(!this.camera)return;return{instanceId:this.camera.instance_id,stream:this.camera.stream,iceEntityId:this.camera.entity_id}}startLive(){let e=this.source();if(!e||document.hidden||this.suspended)return;this.target=this.shown,this.players[this.target]?.play(e,this.camera?.fallback_stream)}switchCamera(){let e=this.source();if(!e||document.hidden)return;if(this.statuses[this.shown].state!=="playing"){this.startLive();return}this.target=this.shown===0?1:0,this.players[this.target]?.play(e,this.camera?.fallback_stream)}stopLive(){for(let e of this.players)e.stop();this.statuses=[{state:"connecting"},{state:"connecting"}]}rewindTo(e){let t=this.camera,i=this.vodVideo;if(!t||!i)return;let s=Date.now()/1000-xe;if(e>=s-5){this.goLive();return}let{windowStart:r,path:n}=this.window(t,e),a=Math.floor(Math.min(s,r+Fe));if(this.stopLive(),this.closeVod(),!this.playback)this.zoomPan?.reset();this.playback={windowStart:r,windowEnd:a},this.position=e-r,this.duration=a-r,i.playbackRate=this.rate;let o=new ye(i,(l,u)=>{this.vodState=l,this.vodMessage=u});this.vod=o,S.get(this.hass,n).then((l)=>{if(this.vod===o)o.load(l,e-r)},(l)=>{this.vodState="error",this.vodMessage=b(l),Tt.error(`Home Assistant did not sign the recording link: ${this.vodMessage}`,{path:n})})}window(e,t){let i=Math.floor(t/Fe)*Fe,s=gt(e.instance_id,e.frigate_name,i,i+Fe);return{windowStart:i,path:s}}prefetchRecording(e){let t=this.camera;if(!t||e>=Date.now()/1000-xe-5)return;if(this.playback&&e>=this.playback.windowStart&&e<this.playback.windowEnd)return;let{windowStart:i,path:s}=this.window(t,e);S.get(this.hass,s).then((r)=>Ie(r,e-i)).catch(()=>{return})}playRecording(e){if(!this.seekInWindow(e))this.rewindTo(e)}previewRecording(e){this.seekInWindow(e)}seekInWindow(e){let t=this.playback,i=this.vodVideo;if(!t||!i||this.vodState!=="ready")return!1;if(e<t.windowStart||e>t.windowEnd-5)return!1;return i.currentTime=e-t.windowStart,!0}reportPosition(e){this.dispatchEvent(new CustomEvent("playback-position",{detail:e,bubbles:!0,composed:!0}))}onPlaybackEnded(){let e=this.playback;if(!e)return;this.rewindTo(e.windowEnd)}goLive(){if(this.closeVod(),this.savePanelOpen=!1,this.playback)this.zoomPan?.reset();this.playback=void 0,this.reportPosition(null),this.rate=1,this.startLive()}closeVod(){this.vod?.close(),this.vod=void 0}onControl(e){this.showControls();let t=this.vodVideo,i=e.detail;switch(i.action){case"mute":this.muted=!0;break;case"unmute":this.muted=!1;break;case"play":t?.play();break;case"pause":t?.pause();break;case"seek":if(t)t.currentTime=i.seconds;break;case"skip":if(t)t.currentTime=Math.max(0,t.currentTime+i.seconds);break;case"rate":if(this.rate=i.rate,t)t.playbackRate=i.rate;break;case"rewind":this.dispatchEvent(new CustomEvent("timeline-toggle",{bubbles:!0,composed:!0}));break;case"live":this.goLive();break;case"talk-start":{let s=this.source(),r=Z();if(clearTimeout(this.talkErrorTimer),r)this.talkUpdate={phase:"error",level:0,message:r};else if(s)this.talk.press(s);break}case"talk-stop":if(this.talk.release(),this.talkUpdate.phase==="error")this.talkErrorTimer=setTimeout(()=>this.talkUpdate={phase:"idle",level:0},4000);break;case"ptz":this.ptzOpen=!this.ptzOpen;break;case"pin":if(this.camera)this.dispatchEvent(new CustomEvent("pin-toggle",{detail:this.camera.entity_id,bubbles:!0,composed:!0}));break;case"snapshot":this.saveStill();break;case"record":this.toggleRecording();break;case"save-clip":this.savePanelOpen=!this.savePanelOpen;break}}showNotice(e){this.notice=e,clearTimeout(this.noticeTimer),this.noticeTimer=setTimeout(()=>this.notice=void 0,5000)}shownTime(){return this.playback?this.playback.windowStart+this.position:Date.now()/1000}async saveStill(){let e=this.camera,t=this.playback?this.vodVideo:this.renderRoot.querySelectorAll("video.live")[this.shown];if(!e||!t)return;try{await Ve(t,ie(e.name,this.shownTime(),"jpg"))}catch(i){let s=b(i);Tt.warn(`A still of ${e.name} was not saved: ${s}`),this.showNotice(`The picture was not saved: ${s}`)}}async saveClip(e,t){let i=this.camera;if(!i)return;try{await Be(this.hass,i.instance_id,i.frigate_name,e,t,ie(i.name,e,"mp4")),this.showNotice("The clip is downloading.")}catch(s){let r=b(s);Tt.warn(`A clip of ${i.name} was not saved: ${r}`),this.showNotice(`The clip was not saved: ${r}`)}}saveFromPosition(e){let t=this.playback;if(!t)return;let i=t.windowStart+this.position,s=Math.min(i+e,Date.now()/1000-xe);this.savePanelOpen=!1,this.saveClip(i,s)}toggleRecording(){let e=this.recording;if(e&&e.end===void 0)this.recording={start:e.start,end:Date.now()/1000};else this.recording={start:Date.now()/1000};this.now=Date.now()/1000,clearInterval(this.recordTimer),this.recordTimer=setInterval(()=>this.tickRecording(),1000)}tickRecording(){this.now=Date.now()/1000;let e=this.recording;if(e&&e.end===void 0&&this.now-e.start>=Fr)this.recording={start:e.start,end:this.now};if(e?.end!==void 0&&this.now>=e.end+xe)this.stopRecordingTimer()}stopRecordingTimer(){clearInterval(this.recordTimer),this.recordTimer=void 0}renderRecording(){let e=this.recording;if(!e)return d;let t=(r)=>{let n=Math.max(0,Math.round(r-e.start));return`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`};if(e.end===void 0)return c`<div class="recording-banner" data-no-zoom>
        <span class="rec-dot"></span>Recording ${t(this.now)}
        <button class="banner-button" @click=${()=>this.toggleRecording()}>Stop</button>
      </div>`;let i=Math.ceil(e.end+xe-this.now),s=e.end;return c`<div class="recording-banner" data-no-zoom>
      ${i>0?c`<span>Clip of ${t(s)} · ready in ${i} s</span>`:c`<span>Clip of ${t(s)} ready</span>
            <button class="banner-button" @click=${()=>void this.saveClip(e.start,s)}>
              <ha-icon icon="mdi:download"></ha-icon>Download
            </button>`}
      <button class="banner-button icon" aria-label="Close" @click=${()=>this.recording=void 0}>
        <ha-icon icon="mdi:close"></ha-icon>
      </button>
    </div>`}renderSavePanel(){if(!this.savePanelOpen||!this.playback)return d;let e=new Date(this.shownTime()*1000).toLocaleTimeString([],{hour:"numeric",minute:"2-digit",second:"2-digit"});return c`<div class="save-panel" data-no-zoom>
      <span class="save-title">Save a clip from ${e}</span>
      <div class="save-lengths">
        ${Wr.map((t)=>c`<button class="banner-button" @click=${()=>this.saveFromPosition(t.seconds)}>${t.label}</button>`)}
      </div>
    </div>`}talkState(){if(!this.camera?.talk)return;let e=Z();return{available:!e,active:this.talkUpdate.phase==="talking"||this.talkUpdate.phase==="connecting",reason:e}}render(){let e=this.camera,t=this.statuses[this.target],i=!this.playback,s=i?t.state==="playing":this.vodState==="ready",r=e?P(this.hass,e.entity_id):!1,n=e&&!r&&i?C(this.hass,e.entity_id,this.snapshotRefresh):void 0,a=this.playback?new Date((this.playback.windowStart+this.position)*1000).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}):void 0,o=r?"This camera is offline.":i&&t.state==="retrying"?`${t.reason}. Trying again in ${t.inSeconds} s.`:!i&&this.vodState==="error"?this.vodMessage:void 0,l=this.controlsVisible||this.timelineOpen||this.ptzOpen||this.savePanelOpen||this.talkUpdate.phase!=="idle"||!i&&this.paused;return c`
      <div class="view">
      <div class="frame" @pointerdown=${()=>this.showControls()}>
        <div class="stage">
          <video class="live ${i&&this.shown===0?"on":""}" muted playsinline autoplay></video>
          <video class="live ${i&&this.shown===1?"on":""}" muted playsinline autoplay></video>
          <video class="vod ${i?"":"on"}" muted playsinline></video>
          ${n?c`<img class="snapshot ${s?"faded":""}" src=${n} alt="" draggable="false" />`:d}
        </div>
        <div class="shade top"></div>
        <div class="overlay top">
          ${i?c`<span class="badge ${s?"live":""}">
                <span class=${!s&&!r&&n?"badge-spinner":"dot"}></span>${s?"Live":r?"Offline":"Connecting"}
              </span>`:c`<span class="badge recording"><ha-icon icon="mdi:history"></ha-icon>${a}</span>`}
          <span class="name">${e?.name??""}</span>
          ${this.pinned?c`<ha-icon class="pinned" icon="mdi:pin" title="Pinned"></ha-icon>`:d}
          <div class="end">
            ${this.zoom.scale>1?c`<button class="zoom-chip" aria-label="Show the whole picture" @click=${()=>this.zoomPan?.reset()}>
                  ${this.zoom.scale.toFixed(1)}×<ha-icon icon="mdi:close"></ha-icon>
                </button>`:d}
            <!-- The card's buttons for the layout (show cameras, expand). -->
            <slot name="actions"></slot>
          </div>
        </div>
        ${this.renderRecording()} ${this.renderSavePanel()}
        ${o||this.notice?c`<div class="message">${o??this.notice}</div>`:d}
        <camera-hub-talk-banner .talk=${this.talkUpdate}></camera-hub-talk-banner>
        ${i&&this.ptzOpen&&e?.ptz?c`<camera-hub-ptz-pad class="ptz" .hass=${this.hass} .camera=${e}></camera-hub-ptz-pad>`:d}
        ${!s&&!r&&!o&&!n?c`<div class="spinner"></div>`:d}
      </div>
        <div class="chrome ${l?"visible":""}" @control=${this.onControl}>
          <div class="shade bottom"></div>
          <camera-hub-player-controls
            .mode=${i?"live":"playback"}
            .paused=${this.paused}
            .muted=${this.muted}
            .position=${this.position}
            .duration=${this.duration}
            .clockStart=${this.playback?.windowStart}
            .rate=${this.rate}
            .rewinding=${this.timelineOpen}
            .talk=${i?this.talkState():void 0}
            .ptz=${i&&(e?.ptz??!1)}
            .ptzOpen=${this.ptzOpen}
            .pinned=${this.pinned}
            .recording=${this.recording!==void 0&&this.recording.end===void 0}
            .saveOpen=${this.savePanelOpen}
          ></camera-hub-player-controls>
        </div>
      </div>
    `}static styles=[x,K,y`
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
        transition: opacity ${ms}ms ease;
      }
      .snapshot.faded {
        opacity: 0;
      }
      .shade {
        position: absolute;
        left: 0;
        right: 0;
        pointer-events: none;
      }
      .shade.top {
        top: 0;
        height: 72px;
        background: linear-gradient(rgba(0, 0, 0, 0.55), transparent);
      }
      .shade.bottom {
        bottom: 0;
        height: 160px;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
      }
      .overlay.top {
        position: absolute;
        inset: 14px 16px auto 16px;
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
      .recording-banner,
      .save-panel {
        position: absolute;
        top: 60px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 3;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: calc(100% - 24px);
        padding: 6px 6px 6px 14px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.7);
        font-size: 14px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
      }
      .save-panel {
        flex-direction: column;
        align-items: stretch;
        padding: 12px;
        border-radius: var(--ch-radius-tile);
      }
      .save-title {
        padding: 0 4px;
        color: var(--ch-text-secondary);
      }
      .save-lengths {
        display: flex;
        gap: 6px;
      }
      .banner-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 40px;
        min-width: 40px;
        padding: 0 14px;
        border: 0;
        border-radius: 999px;
        background: var(--ch-surface-raised);
        color: var(--ch-text);
        font: inherit;
        font-weight: 700;
        cursor: pointer;
        touch-action: manipulation;
        --mdc-icon-size: 18px;
      }
      .banner-button.icon {
        padding: 0;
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
    `]}customElements.define("camera-hub-main-view",fs);var jr=k("pause"),Yr=[{minutes:15,label:"15m"},{minutes:30,label:"30m"},{minutes:60,label:"1h"},{minutes:120,label:"2h"}],Zr="all";class gs extends v{static properties={hass:{attribute:!1},zones:{attribute:!1},now:{state:!0}};constructor(){super();this.zones=[],this.now=Date.now()}connectedCallback(){super.connectedCallback(),this.clock=setInterval(()=>this.now=Date.now(),15000)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock)}pausedUntil(e){if((e.switch_entity?this.hass.states[e.switch_entity]?.state:void 0)!=="off")return;let i=e.paused_until_entity?Date.parse(this.hass.states[e.paused_until_entity]?.state??""):Number.NaN;return Number.isNaN(i)?void 0:i}remaining(e){let t=Math.max(1,Math.ceil((e-this.now)/60000));if(t<60)return`${t}m`;let i=Math.floor(t/60),s=t%60;return s?`${i}h ${s}m`:`${i}h`}call(e,t,i){this.hass.callService("camera_hub",e,i?{zone:t,minutes:i}:{zone:t}).catch((s)=>jr.error(`camera_hub.${e} for ${t} failed: ${b(s)}`))}render(){let e=this.zones.filter((i)=>i.notify);if(e.length===0)return d;let t=e.some((i)=>this.pausedUntil(i)!==void 0);return c`
      <p class="intro">Pause the phone notifications of a zone. The cameras keep recording.</p>
      ${e.map((i)=>{let s=this.pausedUntil(i);return c`
          <div class="zone ${s?"paused":""}">
            <div class="zone-head">
              <ha-icon icon=${s?"mdi:bell-sleep":"mdi:bell-ring-outline"}></ha-icon>
              <span class="zone-name">${i.name}</span>
              <span class="zone-state">${s?`Paused · ${this.remaining(s)} left`:"Alerts on"}</span>
            </div>
            ${this.durationButtons(i.id,s!==void 0)}
          </div>
        `})}
      ${e.length>1?c`
            <div class="zone">
              <div class="zone-head">
                <ha-icon icon="mdi:bell-off-outline"></ha-icon>
                <span class="zone-name">All zones</span>
              </div>
              ${this.durationButtons(Zr,t)}
            </div>
          `:d}
    `}durationButtons(e,t){return c`
      <div class="chips wrap">
        ${Yr.map((i)=>c`<button class="chip" @click=${()=>this.call("pause_zone",e,i.minutes)}>
              ${i.label}
            </button>`)}
        ${t?c`<button class="chip resume" @click=${()=>this.call("resume_zone",e)}>
              <ha-icon icon="mdi:bell-ring-outline"></ha-icon>Resume
            </button>`:d}
      </div>
    `}static styles=[x,y`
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
    `]}customElements.define("camera-hub-pause-bar",gs);class vs extends v{static properties={hass:{attribute:!1},cameras:{attribute:!1},selected:{attribute:!1},refresh:{attribute:!1},alerting:{attribute:!1},pinned:{attribute:!1},gridShown:{attribute:!1}};constructor(){super();this.cameras=[],this.refresh=0,this.alerting=new Set,this.pinned=[],this.gridShown=!1}send(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}image(e){return P(this.hass,e.entity_id)?c`<span class="offline">Offline</span>`:c`<img src=${C(this.hass,e.entity_id,this.refresh)} alt="" loading="lazy" />`}renderGridTile(){let e=ue(this.pinned,this.cameras);if(e.length<2)return d;return c`
      <div class="tile ${this.gridShown?"selected":""}">
        <button class="select" @click=${()=>this.send("grid-select")}>
          <span class="name">Pinned</span>
          <span class="image mosaic">${e.slice(0,4).map((t)=>this.image(t))}</span>
        </button>
      </div>
    `}render(){return c`
      <div class="rail">
        ${this.renderGridTile()}
        ${this.cameras.map((e)=>{let t=this.pinned.includes(e.entity_id),i=e.entity_id===this.selected&&!this.gridShown;return c`
            <div class="tile ${i?"selected":""}">
              <button class="select" @click=${()=>this.send("camera-select",e.entity_id)}>
                <span class="name">${e.name}</span>
                <span class="image">
                  ${this.alerting.has(e.frigate_name)?c`<span class="alert" title="Alert now"><ha-icon icon="mdi:walk"></ha-icon></span>`:""}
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
    `}static styles=[x,y`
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
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .mosaic {
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-auto-rows: 1fr;
        gap: 2px;
      }
      .mosaic img,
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
    `]}customElements.define("camera-hub-tile-rail",vs);var qr=60000,Gr=30000,Xr=600000;class At{constructor(e=Date.now){this.now=e;this.entries=new Map}get(e,t,i){let s=this.entries.get(e);if(s&&this.now()-s.at<t)return s.value;let r=i();return this.entries.set(e,{value:r,at:this.now()}),r.catch(()=>{if(this.entries.get(e)?.value===r)this.entries.delete(e)}),r}}var Kr=new At,Jr=new At;function bs(e,t,i){return Kr.get(`${t}/${i}`,qr,()=>hi(e,t,i))}function ys(e,t,i,s){let r=Date.now()/1000-s<86400;return Jr.get(`${t}/${i}/${s}`,r?Gr:Xr,()=>pi(e,t,i,s,s+86400))}function ws(e){return e.map((t)=>({day:t.day,hours:t.hours.map((i)=>Number.parseInt(i.hour,10)).sort((i,s)=>i-s)})).sort((t,i)=>t.day<i.day?1:-1)}function q(e,t=0){let[i,s,r]=e.split("-").map(Number);return new Date(i,s-1,r,t).getTime()/1000}function O(e){let t=new Date(e*1000),i=(s)=>String(s).padStart(2,"0");return`${t.getFullYear()}-${i(t.getMonth()+1)}-${i(t.getDate())}`}function xs(e){let t=e.flatMap((s)=>s.hours.map((r)=>q(s.day,r))).sort((s,r)=>s-r),i=[];for(let s of t){let r=i.at(-1);if(r&&s<=r[1])r[1]=Math.max(r[1],s+3600);else i.push([s,s+3600])}return i.reverse()}function re(e,t){return(e.top-t)/3600*e.pixelsPerHour}function ne(e,t){return e.top-t/e.pixelsPerHour*3600}function $s(e,t){let i=[],s=new Date(e*1000);s.setMinutes(0,0,0);for(let r=s.getTime()/1000;r>=t;r-=3600)i.push(r);return i}var ks=k("timeline"),ae=28,Pt=[30,60,120,240,480],Qr=120,en=250,tn=20,We=800,je=48,Ss=14;class Es extends v{static properties={hass:{attribute:!1},camera:{attribute:!1},position:{attribute:!1},days:{state:!0},reviews:{state:!0},pixelsPerHour:{state:!0},now:{state:!0},view:{state:!0},dragTime:{state:!0},visibleDay:{state:!0}};constructor(){super();this.loadingDays=new Set;this.browsing=!1;this.ignoreScroll=!1;this.lastScrub=0;this.position=null,this.days=[],this.reviews=new Map,this.pixelsPerHour=Qr,this.now=Date.now()/1000,this.view=[0,2000],this.dragTime=null,this.visibleDay=O(this.now)}get viewport(){return this.renderRoot.querySelector(".viewport")}get scale(){return{top:this.now,pixelsPerHour:this.pixelsPerHour}}get oldest(){let e=this.days.at(-1);return e?q(e.day):this.now-86400}y(e){return ae+re(this.scale,e)}timeAtY(e){return Math.min(this.now,Math.max(this.oldest,ne(this.scale,e-ae)))}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{this.now=Date.now()/1000;let e=O(this.now);if(this.reviews.has(e)&&!this.loadingDays.has(e)){let t=new Map(this.reviews);t.delete(e),this.reviews=t}if(this.camera)this.loadSummary()},30000)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clockTimer)}willUpdate(e){let t=e.get("camera");if(e.has("camera")&&t?.entity_id!==this.camera?.entity_id)this.days=[],this.reviews=new Map,this.loadingDays.clear(),this.browsing=!1,this.loadSummary()}updated(e){if(e.has("position")||e.has("days")||e.has("pixelsPerHour"))this.follow();if(e.has("view")||e.has("days"))this.loadVisibleReviews()}firstUpdated(){this.updateView()}async loadSummary(){let e=this.camera;try{let t=ws(await bs(this.hass,e.instance_id,e.frigate_name));if(e===this.camera)this.days=t}catch(t){ks.warn(`The recordings of ${e.frigate_name} did not load: ${b(t)}`),this.days=[]}}loadVisibleReviews(){let e=this.camera;if(!e)return;let t=ne(this.scale,Math.max(0,this.view[0]-ae)),i=ne(this.scale,this.view[1]);for(let s=t;s>=i-86400;s-=86400){let r=O(s);if(this.reviews.has(r)||this.loadingDays.has(r))continue;this.loadingDays.add(r);let n=q(r);ys(this.hass,e.instance_id,e.frigate_name,n).then((a)=>{if(this.loadingDays.delete(r),e!==this.camera)return;this.reviews=new Map(this.reviews).set(r,a)},(a)=>{ks.warn(`The events of ${e.frigate_name} on ${r} did not load: ${b(a)}`),this.loadingDays.delete(r)})}}scrollToY(e){let t=this.viewport;if(!t)return;this.ignoreScroll=!0,t.scrollTop=Math.max(0,e),requestAnimationFrame(()=>this.ignoreScroll=!1),this.updateView()}follow(){let e=this.viewport;if(!e||this.browsing||this.dragTime!==null)return;let t=this.y(this.position??this.now),i=e.scrollTop,s=i+e.clientHeight;if(t>=i+je&&t<=s-je)return;this.scrollToY(t-e.clientHeight/3)}updateView(){let e=this.viewport;if(!e)return;let t=e.scrollTop-We,i=e.scrollTop+e.clientHeight+We;if(Math.abs(t-this.view[0])>We/2||Math.abs(i-this.view[1])>We/2)this.view=[t,i];let s=O(this.timeAtY(e.scrollTop+ae));if(s!==this.visibleDay)this.visibleDay=s}onScroll(){if(this.updateView(),!this.ignoreScroll&&this.dragTime===null)this.browsing=!0}seek(e){this.browsing=!1;let t=e>=Date.now()/1000-tn;this.dispatchEvent(new CustomEvent("timeline-seek",{detail:t?null:e,bubbles:!0,composed:!0}))}contentY(e){let t=this.renderRoot.querySelector(".content");return e.clientY-t.getBoundingClientRect().top}onPress(e){let t=this.timeAtY(this.contentY(e));this.dispatchEvent(new CustomEvent("timeline-prepare",{detail:t,bubbles:!0,composed:!0}))}onTap(e){this.seek(this.timeAtY(this.contentY(e)))}onMarkTap(e,t){e.stopPropagation(),this.seek(Math.max(this.oldest,t.start_time-2))}onDragStart(e){e.preventDefault(),e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),this.browsing=!1,this.dragTime=this.timeAtY(this.contentY(e))}onDragMove(e){if(this.dragTime===null)return;let t=this.viewport,i=t.getBoundingClientRect();if(e.clientY<i.top+je)t.scrollTop-=Ss;else if(e.clientY>i.bottom-je)t.scrollTop+=Ss;let s=this.timeAtY(this.contentY(e));if(this.dragTime=s,Date.now()-this.lastScrub<en)return;this.lastScrub=Date.now(),this.dispatchEvent(new CustomEvent("timeline-scrub",{detail:s,bubbles:!0,composed:!0}))}onDragEnd(){let e=this.dragTime;if(e===null)return;this.dragTime=null,this.seek(e)}showDay(e){let t=e.hours.length?q(e.day,e.hours.at(-1)+1):q(e.day)+86399;this.browsing=!0,this.scrollToY(this.y(Math.min(t,this.now))-ae)}zoom(e){let t=Pt.indexOf(this.pixelsPerHour),i=Pt[Math.min(Pt.length-1,Math.max(0,t+e))];if(i===this.pixelsPerHour)return;let s=this.viewport;if(!s)return;let r=s.clientHeight/2,n=this.timeAtY(s.scrollTop+r);this.pixelsPerHour=i,this.updateComplete.then(()=>this.scrollToY(this.y(n)-r))}dayLabel(e){if(e===O(this.now))return"Today";if(e===O(this.now-86400))return"Yesterday";return new Date(q(e)*1000).toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"})}clock(e,t=!1){return new Date(e*1000).toLocaleTimeString([],{hour:"numeric",minute:"2-digit",...t?{second:"2-digit"}:{}})}render(){let e=this.scale,[t,i]=this.view,s=ne(e,Math.max(0,t-ae)),r=ne(e,i),n=(h)=>this.y(h),a=n(this.oldest)+600,o=this.dragTime??this.position,l=o===null,u=n(o??this.now),m=xs(this.days).filter(([h,g])=>g>=r&&h<=s),p=$s(Math.min(s,this.now),Math.max(r,this.oldest)),f=[...this.reviews.values()].flat().filter((h)=>(h.end_time??this.now)>=r&&h.start_time<=s);return c`
      <div class="bar">
        <div class="days">
          ${this.days.map((h)=>c`<button
              class="day ${h.day===this.visibleDay?"on":""}"
              @click=${()=>this.showDay(h)}
            >
              ${this.dayLabel(h.day)}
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
            ${m.map(([h,g])=>c`<div
                  class="recorded"
                  style="top: ${n(Math.min(g,this.now))}px; height: ${re(e,h)-re(e,Math.min(g,this.now))}px"
                ></div>`)}
            ${p.map((h)=>{let g=new Date(h*1000).getHours()===0;return c`<div class="hour ${g?"midnight":""}" style="top: ${n(h)}px">
                <span>${g?this.dayLabel(O(h)):this.clock(h)}</span>
              </div>`})}
            ${f.map((h)=>{let g=h.end_time??this.now,w=n(g),A=Math.max(6,re(e,h.start_time)-re(e,g));return c`<button
                class="mark ${h.severity}"
                style="top: ${w}px; height: ${A}px"
                title=${`${F(h)} · ${this.clock(h.start_time)}`}
                @click=${(U)=>this.onMarkTap(U,h)}
              ></button>`})}
            <div
              class="playhead ${this.dragTime!==null?"dragging":""}"
              style="top: ${u}px"
              @pointerdown=${this.onDragStart}
              @pointermove=${this.onDragMove}
              @pointerup=${this.onDragEnd}
              @pointercancel=${this.onDragEnd}
              @click=${(h)=>h.stopPropagation()}
            >
              <div class="line"></div>
              <span class="pill ${l?"live":""}">
                <ha-icon icon="mdi:drag-vertical"></ha-icon>
                ${l?"Live":`${this.dayLabel(O(o))} · ${this.clock(o,!0)}`}
              </span>
            </div>
          </div>
        </div>
        ${this.days.length===0?c`<div class="empty">Loading recordings…</div>`:d}
      </div>
    `}static styles=[x,y`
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
         drag from scrolling the timeline. */
      .playhead {
        position: absolute;
        left: 0;
        right: 0;
        height: 40px;
        margin-top: -20px;
        z-index: 2;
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
        background: var(--ch-red);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.4);
      }
      .pill {
        position: absolute;
        right: 8px;
        top: 6px;
        display: flex;
        align-items: center;
        gap: 2px;
        padding: 4px 10px 4px 4px;
        border-radius: 999px;
        background: var(--ch-red);
        color: #fff;
        font-size: 12px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
        --mdc-icon-size: 18px;
      }
      .playhead.dragging .pill {
        transform: scale(1.08);
      }
      .empty {
        position: absolute;
        inset: auto 0 16px 0;
        text-align: center;
        font-size: 13px;
        color: var(--ch-text-secondary);
      }
    `]}customElements.define("camera-hub-vertical-timeline",Es);function _s(e){let t=[];if(e.castEnabled)t.push(e.casting?{action:"cast",icon:"mdi:cast-connected",label:"Casting",dot:!1}:{action:"cast",icon:"mdi:cast",label:"Cast",dot:!1});if(!e.phone){if(!e.timelineOpen)t.push(e.camerasHidden?{action:"cameras",icon:"mdi:dock-right",label:"Show cameras",dot:e.alerting}:{action:"cameras",icon:"mdi:dock-right",label:"Hide cameras",dot:!1});t.push(e.alertsHidden?{action:"alerts",icon:"mdi:dock-bottom",label:"Show recent alerts",dot:e.alerting}:{action:"alerts",icon:"mdi:dock-bottom",label:"Hide recent alerts",dot:!1})}if(!e.fullscreen)t.push(e.expanded?{action:"expand",icon:"mdi:arrow-collapse",label:"Exit expanded view",dot:!1}:{action:"expand",icon:"mdi:arrow-expand",label:"Expand",dot:!1});if(e.fullscreenEnabled)t.push(e.fullscreen?{action:"fullscreen",icon:"mdi:fullscreen-exit",label:"Exit fullscreen",dot:!1}:{action:"fullscreen",icon:"mdi:fullscreen",label:"Fullscreen",dot:!1});return t}var Cs=k("doorbell"),sn=1000;function rn(e,t){return e.a?.[t]?.s??e.c?.[t]?.["+"]?.s}function Ts(){nn().catch((e)=>Cs.warn(`The doorbell cannot open the tablet's dashboard: ${b(e)}`))}async function nn(){let e=await on(),t=(await Ce(e)).doorbell,i=t?.active_entity,s=t?.tablet_path;if(!i||!s||!t.tablet_user_id||t.tablet_user_id!==e.user?.id)return;await e.connection.subscribeMessage((r)=>{if(rn(r,i)==="on"&&location.pathname!==s)Cs.info(`The doorbell takeover started: opening ${s}`),an(s)},{type:"subscribe_entities",entity_ids:[i]})}function an(e){history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}function on(){return new Promise((e)=>{let t=()=>{let i=document.querySelector("home-assistant")?.hass;if(i?.user&&i.connection)e(i);else setTimeout(t,sn)};t()})}function cn(e){let t=e;while(t){if(t instanceof Element&&t.localName==="hui-root")return t.shadowRoot?.querySelector(".header")??void 0;t=t instanceof ShadowRoot?t.host:t.parentNode}return}function As(e){let t=cn(e);if(!t)return()=>{};let i=new ResizeObserver(()=>e.style.setProperty("--ch-header",`${t.offsetHeight}px`));return i.observe(t),()=>{i.disconnect(),e.style.removeProperty("--ch-header")}}var Rt=k("card"),ln=1e4,dn=700,hn=120000;function pn(e){let t=`camera-hub-reloaded-for-${e}`;try{if(sessionStorage.getItem(t))return console.warn(`Camera Hub: the card is 0.13.1, the integration is ${e}.`),!1;sessionStorage.setItem(t,"1")}catch{return!1}return location.reload(),!0}class Ps extends v{static properties={hass:{attribute:!1},load:{state:!0},selected:{state:!0},snapshotRefresh:{state:!0},openClip:{state:!0},reviewsRevision:{state:!0},shift:{state:!0},phone:{state:!0},tab:{state:!0},timelineOpen:{state:!0},playbackPosition:{state:!0},pinned:{state:!0},gridOpen:{state:!0},railCollapsed:{state:!0},alertsCollapsed:{state:!0},expanded:{state:!0},fullscreen:{state:!0},pausesOpen:{state:!0},castChoice:{state:!0}};constructor(){super();this.cardConfig={type:"custom:camera-hub-card"};this.receiver=nt();this.loadStarted=!1;this.loadGeneration=0;this.idle=new ut(()=>this.showHome());this.reviewStore=new wt;this.stopHeaderTracking=()=>{};this.resizeObserver=new ResizeObserver(([e])=>{this.phone=e.contentRect.width<dn});this.onVisibilityChange=()=>{if(clearInterval(this.snapshotTimer),!document.hidden)this.refreshSnapshots()};this.onKeyDown=(e)=>{if(e.key==="Escape"&&this.expanded&&!this.openClip&&!this.pausesOpen&&!this.castChoice)this.setExpanded(!1)};this.onFullscreenChange=()=>{this.fullscreen=this.surface!==null&&this.shadowRoot?.fullscreenElement===this.surface};this.load={state:"loading"},this.pinned=ai(dt),this.gridOpen=!1,this.railCollapsed=ht(ct),this.alertsCollapsed=ht(lt),this.expanded=!1,this.fullscreen=!1,this.pausesOpen=!1,this.snapshotRefresh=Date.now(),this.reviewsRevision=0,this.shift=[0,0],this.phone=!1,this.tab="cameras",this.timelineOpen=!1,this.playbackPosition=null,this.reviewStore.onChange(()=>this.reviewsRevision++),this.addEventListener("pointerdown",()=>this.idle.restart(),{capture:!0}),this.addEventListener("pin-toggle",(e)=>this.togglePin(e.detail)),this.addEventListener("camera-select",(e)=>this.selectCamera(e.detail)),this.addEventListener("grid-select",()=>this.gridOpen=!0),this.addEventListener("clip-open",(e)=>this.onClipOpen(e.detail)),this.addEventListener("clip-close",()=>this.openClip=void 0),this.addEventListener("cast-close",()=>this.castChoice=void 0),this.addEventListener("cast-choose",(e)=>this.castChoice=e.detail),this.addEventListener("clip-prepare",(e)=>this.prepareClip(e.detail)),this.addEventListener("timeline-prepare",(e)=>{this.mainView()?.prefetchRecording(e.detail)}),this.addEventListener("timeline-toggle",()=>{if(this.phone)this.tab=this.tab==="timeline"?"cameras":"timeline";else this.timelineOpen=!this.timelineOpen}),this.addEventListener("playback-position",(e)=>{this.playbackPosition=e.detail}),this.addEventListener("timeline-seek",(e)=>{let t=e.detail,i=this.renderRoot.querySelector("camera-hub-main-view");if(t===null)i?.goLive();else i?.playRecording(t)}),this.addEventListener("timeline-scrub",(e)=>{this.renderRoot.querySelector("camera-hub-main-view")?.previewRecording(e.detail)})}setConfig(e){this.cardConfig=e}getCardSize(){return 8}get surface(){return this.renderRoot.querySelector(".surface")}firstUpdated(){this.resizeObserver.observe(this.surface)}connectedCallback(){if(super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibilityChange),document.addEventListener("keydown",this.onKeyDown),document.addEventListener("fullscreenchange",this.onFullscreenChange),this.surface)this.resizeObserver.observe(this.surface);if(this.stopHeaderTracking=As(this),this.refreshSnapshots(),this.load.state==="ready")this.idle.restart();this.shiftTimer=setInterval(()=>{let e=()=>Math.round(Math.random()*4)-2;this.shift=[e(),e()]},hn)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibilityChange),document.removeEventListener("keydown",this.onKeyDown),document.removeEventListener("fullscreenchange",this.onFullscreenChange),this.surface?.removeAttribute("popover"),this.expanded=!1,clearInterval(this.snapshotTimer),clearInterval(this.shiftTimer),this.resizeObserver.disconnect(),this.stopHeaderTracking(),this.idle.stop(),this.reviewStore.stop(),this.loadStarted=!1,this.loadGeneration++}refreshSnapshots(){this.snapshotRefresh=Date.now(),clearInterval(this.snapshotTimer),this.snapshotTimer=setInterval(()=>this.snapshotRefresh=Date.now(),ln)}updated(){if(this.hass)wi(this.hass);if(this.hass&&!this.loadStarted)this.loadStarted=!0,this.loadConfig()}async loadConfig(){let e=this.loadGeneration;try{let t=await Ce(this.hass,{isCurrent:()=>this.loadGeneration===e});if(this.loadGeneration!==e)return;if(t.version!=="0.13.1"&&pn(t.version))return;if(this.load={state:"ready",config:t},Ri(this.hass,t.cameras.flatMap((s)=>[s.stream,s.fallback_stream].filter((r)=>Boolean(r)).map((r)=>({instanceId:s.instance_id,stream:r})))),this.receiver)return;let i=t.cameras[0]?.instance_id;if(i)this.reviewStore.start(this.hass,i,t.cameras.map((s)=>s.frigate_name));this.showHome(),this.idle.setTimeout(t.return_after_seconds)}catch(t){if(this.loadGeneration!==e)return;let i=b(t);Rt.error(`The card could not load its setup: ${i}`),this.load={state:"error",message:i}}}defaultCamera(e){let t=this.cardConfig.main_camera??e.default_camera;return e.cameras.find((i)=>i.entity_id===t)??e.cameras[0]}async onClipOpen(e){let t=this.cameraByFrigateName(e.camera);if(e.end_time===null||this.phone&&t){if(t)this.selectCamera(t.entity_id);if(e.end_time===null||!t)return;await this.updateComplete;let i=this.renderRoot.querySelector("camera-hub-main-view");await i?.updateComplete,i?.playRecording(e.start_time-2);return}this.openClip=e}mainView(){return this.renderRoot.querySelector("camera-hub-main-view")}prepareClip(e){if(e.end_time===null||this.load.state!=="ready")return;if(this.phone){if(this.cameraByFrigateName(e.camera)?.entity_id===this.selected)this.mainView()?.prefetchRecording(e.start_time-2);return}let t=Pe(this.load.config.cameras[0]?.instance_id??"",e);if(!t)return;S.get(this.hass,t).then((i)=>Ie(i)).catch(()=>{return})}cameraByFrigateName(e){if(this.load.state!=="ready")return;return this.load.config.cameras.find((t)=>t.frigate_name===e)}selectCamera(e){this.selected=e,this.gridOpen=!1}pinnedCameras(){return this.load.state==="ready"?ue(this.pinned,this.load.config.cameras):[]}showHome(){if(this.load.state!=="ready")return;this.showView(mt(this.pinView(),this.load.config.cameras,this.defaultCamera(this.load.config)?.entity_id))}togglePin(e){if(this.load.state!=="ready")return;let t=ci(this.pinView(),e,this.load.config.cameras,this.defaultCamera(this.load.config)?.entity_id);oi(dt,t.pinned),this.showView(t)}pinView(){return{pinned:this.pinned,selected:this.selected,gridOpen:this.gridOpen}}showView(e){if(this.pinned=e.pinned,this.selected=e.selected,this.gridOpen=e.gridOpen,e.gridOpen){if(this.timelineOpen=!1,this.tab==="timeline")this.tab="cameras"}}render(){let e=["surface",this.expanded?"expanded":"",this.expanded||this.fullscreen?"whole-screen":"",this.receiver?"receiver":""];return c`<div class=${e.join(" ")}>
      ${this.renderContent()}
    </div>`}renderContent(){if(this.load.state==="loading")return c`<div class="notice">Loading cameras…</div>`;if(this.load.state==="error")return c`<div class="notice">Camera Hub is not available: ${this.load.message}</div>`;let{cameras:e,doorbell:t}=this.load.config,i=t?.camera&&t.active_entity?this.hass.states[t.active_entity]?.state==="on":!1;if(this.receiver)return c`<camera-hub-cast-screen
        .hass=${this.hass}
        .cameras=${e}
        .snapshotRefresh=${this.snapshotRefresh}
        .doorbell=${i?t?.camera??void 0:void 0}
      ></camera-hub-cast-screen>`;let s=e.find((g)=>g.entity_id===this.selected),r=this.pinnedCameras(),n=this.phone?this.tab==="timeline":this.timelineOpen,a=this.gridOpen&&r.length>1&&!n,o=new Set(this.reviewStore.reviews.filter((g)=>g.end_time===null).map((g)=>g.camera)),l=this.viewActions(o.size>0),u=a?c`<camera-hub-camera-grid
          .hass=${this.hass}
          .cameras=${r}
          .snapshotRefresh=${this.snapshotRefresh}
          .suspended=${i}
          .phone=${this.phone}
          .wholeScreen=${this.expanded||this.fullscreen}
          >${l}</camera-hub-camera-grid
        >`:c`<camera-hub-main-view
          .hass=${this.hass}
          .camera=${s}
          .snapshotRefresh=${this.snapshotRefresh}
          .timelineOpen=${n}
          .pinned=${s!==void 0&&this.pinned.includes(s.entity_id)}
          .suspended=${i}
          >${l}</camera-hub-main-view
        >`,m=c`<camera-hub-tile-rail
      .hass=${this.hass}
      .cameras=${e}
      .selected=${this.selected}
      .refresh=${this.snapshotRefresh}
      .alerting=${o}
      .pinned=${this.pinned}
      .gridShown=${a}
    ></camera-hub-tile-rail>`,p=s?c`<camera-hub-vertical-timeline
          .hass=${this.hass}
          .camera=${s}
          .position=${this.playbackPosition}
        ></camera-hub-vertical-timeline>`:d,f=c`<camera-hub-pause-bar
      .hass=${this.hass}
      .zones=${this.load.config.zones??[]}
    ></camera-hub-pause-bar>`,h=c`<camera-hub-clips-strip
      .hass=${this.hass}
      .cameras=${e}
      .store=${this.reviewStore}
      .layout=${this.phone?"list":"row"}
    >
      ${this.phone?d:this.pausesButton()}
    </camera-hub-clips-strip>`;return c`
      ${this.phone?this.renderPhone(u,m,h,p,f,o.size>0):this.renderTablet(u,m,h,p,f,s)}
      ${this.openClip?c`<camera-hub-clip-modal
            .hass=${this.hass}
            .review=${this.openClip}
            .instanceId=${e[0]?.instance_id??""}
            .cameraName=${this.cameraByFrigateName(this.openClip.camera)?.name??this.openClip.camera}
          ></camera-hub-clip-modal>`:d}
      ${this.castChoice?c`<camera-hub-cast-dialog
            .hass=${this.hass}
            .cameras=${e}
            .targets=${this.load.config.cast_targets}
            .casting=${this.castingPlayers()}
            .chosen=${this.castChoice}
          ></camera-hub-cast-dialog>`:d}
      ${i&&t?.camera&&t.active_entity?c`<camera-hub-doorbell-overlay
            .hass=${this.hass}
            .camera=${t.camera}
            .activeEntity=${t.active_entity}
            .snapshotRefresh=${this.snapshotRefresh}
          ></camera-hub-doorbell-overlay>`:d}
    `}notifyZones(){let t=(this.load.state==="ready"?this.load.config.zones??[]:[]).filter((s)=>s.notify),i=t.filter((s)=>s.switch_entity&&this.hass.states[s.switch_entity]?.state==="off");return{zones:t,paused:i}}pausesButton(){let{zones:e,paused:t}=this.notifyZones();if(e.length===0)return d;let i=t.length===0?"Phone alerts":t.length===1?`${t[0].name} paused`:`${t.length} zones paused`;return c`<button
      slot="actions"
      class="pill-button ${t.length?"paused":""}"
      @click=${()=>this.pausesOpen=!0}
    >
      <ha-icon icon=${t.length?"mdi:bell-sleep":"mdi:bell-outline"}></ha-icon>${i}
    </button>`}setRailCollapsed(e){this.railCollapsed=e,pt(ct,e)}setAlertsCollapsed(e){this.alertsCollapsed=e,pt(lt,e)}setExpanded(e){let t=this.surface;if(!t)return;if(e&&typeof t.showPopover==="function")t.popover="manual",t.showPopover();else if(!e&&t.hasAttribute("popover"))t.hidePopover(),t.removeAttribute("popover");this.expanded=e}toggleFullscreen(){let e=this.surface;if(!e)return;if(this.fullscreen){document.exitFullscreen();return}this.setExpanded(!1),e.requestFullscreen().catch((t)=>{Rt.warn(`The card could not go fullscreen: ${b(t)}`)})}castingPlayers(){return this.load.state==="ready"?Kt(this.hass.states,this.load.config.cast_targets):[]}async openCast(){let e=this.pinnedCameras().map((i)=>i.entity_id);this.castChoice={cameras:e.length>0?e:this.selected?[this.selected]:[],live:null};let t=this.castingPlayers();if(t.length===0)return;try{let i=await Jt(this.hass);if(this.castChoice&&i.player&&t.includes(i.player)&&i.cameras.length>0)this.castChoice={cameras:i.cameras,live:i.live}}catch(i){Rt.warn(`The card could not read the cast cameras: ${b(i)}`)}}onViewAction(e){if(e==="cast")this.openCast();else if(e==="cameras")this.setRailCollapsed(!this.railCollapsed);else if(e==="alerts")this.setAlertsCollapsed(!this.alertsCollapsed);else if(e==="expand")this.setExpanded(!this.expanded);else this.toggleFullscreen()}viewActions(e){let t=_s({phone:this.phone,timelineOpen:this.timelineOpen,camerasHidden:this.railCollapsed,alertsHidden:this.alertsCollapsed,alerting:e,expanded:this.expanded,fullscreen:this.fullscreen,fullscreenEnabled:document.fullscreenEnabled,castEnabled:this.load.state==="ready"&&this.load.config.cast_targets.length>0,casting:this.castingPlayers().length>0});return c`<div slot="actions" class="view-actions">
      ${t.map((i)=>c`<button
          class="view-action"
          aria-label=${i.label}
          title=${i.label}
          @click=${(s)=>{s.stopPropagation(),this.onViewAction(i.action)}}
        >
          <ha-icon icon=${i.icon}></ha-icon>${i.dot?c`<span class="tab-dot red"></span>`:d}
        </button>`)}
    </div>`}renderTablet(e,t,i,s,r,n){let a=this.railCollapsed&&!this.timelineOpen,o=d;if(this.timelineOpen)o=c`<div class="side">
        <div class="side-head">
          <span>Timeline · ${n?.name??""}</span>
          <button class="pill-button" @click=${()=>this.timelineOpen=!1}>
            <ha-icon icon="mdi:view-grid-outline"></ha-icon>Cameras
          </button>
        </div>
        ${s}
      </div>`;else if(!a)o=c`<div class="side">${t}</div>`;let l=this.alertsCollapsed?d:i;return c`
      <div
        class="layout ${a?"collapsed":""} ${this.alertsCollapsed?"alerts-collapsed":""}"
        style="translate: ${this.shift[0]}px ${this.shift[1]}px"
      >
        ${e} ${o} ${l}
      </div>
      ${this.pausesOpen?c`<div class="sheet-backdrop" @click=${()=>this.pausesOpen=!1}>
            <div class="sheet" role="dialog" aria-label="Phone alerts" @click=${(u)=>u.stopPropagation()}>
              <div class="sheet-head">
                <span>Phone alerts</span>
                <button class="icon-button" aria-label="Close" @click=${()=>this.pausesOpen=!1}>
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              </div>
              ${r}
            </div>
          </div>`:d}
    `}renderPhone(e,t,i,s,r,n){let{zones:a,paused:o}=this.notifyZones(),l=o.length>0,u=a.length>0,m=[{id:"cameras",label:"Cameras"},{id:"alerts",label:"Alerts",dot:n?"red":void 0},{id:"timeline",label:"Timeline"},...u?[{id:"pause",label:"Pause",dot:l?"amber":void 0}]:[]];return c`
      <div class="phone">
        <div class="sticky">
          ${e}
          <div class="tabs" role="tablist">
            ${m.map((p)=>c`<button
                role="tab"
                aria-selected=${this.tab===p.id}
                class="tab ${this.tab===p.id?"on":""}"
                @click=${()=>this.tab=p.id}
              >
                ${p.label}${p.dot?c`<span class="tab-dot ${p.dot}"></span>`:d}
              </button>`)}
          </div>
        </div>
        <div class="panel">
          ${this.tab==="alerts"?i:this.tab==="timeline"?s:this.tab==="pause"&&u?r:t}
        </div>
      </div>
    `}static styles=[x,y`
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
      /* Expanded or fullscreen: the card fills the screen and scrolls by
         itself; no header covers it. */
      .surface.whole-screen {
        --ch-header: env(safe-area-inset-top, 0px);
        box-sizing: border-box;
        overflow: auto;
        border-radius: 0;
      }
      /* On a TV (Home Assistant Cast) the cameras fill the screen. Nothing
         around the video clips, contains or moves it (see tv-live.ts). */
      .surface.receiver {
        container-type: normal;
        padding: 0;
        border-radius: 0;
        background: #000;
      }
      .surface.expanded {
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
      .view-action .tab-dot {
        position: absolute;
        top: 4px;
        right: 4px;
      }
      .layout {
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
        .layout {
          grid-template-columns: minmax(0, 1fr) clamp(280px, 30%, 420px);
          grid-template-areas: "main rail" "clips rail";
          grid-template-rows: auto 1fr;
          align-items: start;
          --ch-rail-columns: 2;
          --ch-main-max-height: calc(100dvh - var(--ch-header) - 200px);
        }
        .layout.collapsed {
          grid-template-columns: minmax(0, 1fr);
          grid-template-areas: "main" "clips";
        }
        .layout.alerts-collapsed {
          --ch-main-max-height: calc(100dvh - var(--ch-header) - 2 * var(--ch-gap));
        }
      }
      /* Phone: the video and the tabs stay under Home Assistant's header
         while the open tab scrolls. */
      .phone {
        --ch-rail-columns: 2;
        /* The timeline fills the screen under the video and the tabs. */
        --ch-timeline-height: max(320px, calc(100dvh - var(--ch-header) - 400px));
      }
      .sticky {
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
    `]}customElements.define("camera-hub-card",Ps);var Rs=window;Rs.customCards??=[];Rs.customCards.push({type:"camera-hub-card",name:"Camera Hub",description:"Live cameras, clips and alerts from Frigate."});if(!nt())Ts();console.info("Camera Hub card 0.13.1");export{Ps as CameraHubCard};
