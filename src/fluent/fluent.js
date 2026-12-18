/*! Fluent UI Web Components 3.2.8 and @fluentui/tokens, (c) Microsoft Corporation, MIT licence. Bundled with a Firefox-coloured theme; source: src/fluent/entry.js */
(()=>{function b(t,e,r,o){var n=arguments.length,a=n<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,r):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(t,e,r,o);else for(var l=t.length-1;l>=0;l--)(i=t[l])&&(a=(n<3?i(a):n>3?i(e,r,a):i(e,r))||a);return n>3&&a&&Object.defineProperty(e,r,a),a}var se=class{constructor(e,r,o=!1){this.evaluate=e,this.policy=r,this.isVolatile=o}};var w;(function(t){t[t.needsArrayObservation=1101]="needsArrayObservation",t[t.onlySetDOMPolicyOnce=1201]="onlySetDOMPolicyOnce",t[t.bindingInnerHTMLRequiresTrustedTypes=1202]="bindingInnerHTMLRequiresTrustedTypes",t[t.twoWayBindingRequiresObservables=1203]="twoWayBindingRequiresObservables",t[t.hostBindingWithoutHost=1204]="hostBindingWithoutHost",t[t.unsupportedBindingBehavior=1205]="unsupportedBindingBehavior",t[t.directCallToHTMLTagNotAllowed=1206]="directCallToHTMLTagNotAllowed",t[t.onlySetTemplatePolicyOnce=1207]="onlySetTemplatePolicyOnce",t[t.cannotSetTemplatePolicyAfterCompilation=1208]="cannotSetTemplatePolicyAfterCompilation",t[t.blockedByDOMPolicy=1209]="blockedByDOMPolicy",t[t.invalidHydrationAttributeMarker=1210]="invalidHydrationAttributeMarker",t[t.duplicateRenderInstruction=1211]="duplicateRenderInstruction",t[t.missingElementDefinition=1401]="missingElementDefinition",t[t.noRegistrationForContext=1501]="noRegistrationForContext",t[t.noFactoryForResolver=1502]="noFactoryForResolver",t[t.invalidResolverStrategy=1503]="invalidResolverStrategy",t[t.cannotAutoregisterDependency=1504]="cannotAutoregisterDependency",t[t.cannotResolveKey=1505]="cannotResolveKey",t[t.cannotConstructNativeFunction=1506]="cannotConstructNativeFunction",t[t.cannotJITRegisterNonConstructor=1507]="cannotJITRegisterNonConstructor",t[t.cannotJITRegisterIntrinsic=1508]="cannotJITRegisterIntrinsic",t[t.cannotJITRegisterInterface=1509]="cannotJITRegisterInterface",t[t.invalidResolver=1510]="invalidResolver",t[t.invalidKey=1511]="invalidKey",t[t.noDefaultResolver=1512]="noDefaultResolver",t[t.cyclicDependency=1513]="cyclicDependency",t[t.connectUpdateRequiresController=1514]="connectUpdateRequiresController"})(w||(w={}));var U=t=>typeof t=="function",D=t=>typeof t=="string",So=()=>{};var yi=Object.create(null),A={warn(t,e){},error(t,e){return new Error(`Error ${t}`)},addMessages(t){Object.assign(yi,t)}};var xo=Object.freeze([]);function we(){let t=new Map;return Object.freeze({register(e){return t.has(e.type)?!1:(t.set(e.type,e),!0)},getByType(e){return t.get(e)},getForInstance(e){if(e!=null)return t.get(e.constructor)}})}function Dt(){let t=new WeakMap;return function(e){let r=t.get(e);if(r===void 0){let o=Reflect.getPrototypeOf(e);for(;r===void 0&&o!==null;)r=t.get(o),o=Reflect.getPrototypeOf(o);r=r===void 0?[]:r.slice(0),t.set(e,r)}return r}}function R(t){t.prototype.toJSON=So}var Lt=class extends se{createObserver(){return this}bind(e){return this.evaluate(e.source,e.context)}};R(Lt);function Ot(t,e){return new Lt(t,e)}var Te=class{constructor(e,r){this.sub1=void 0,this.sub2=void 0,this.spillover=void 0,this.subject=e,this.sub1=r}has(e){return this.spillover===void 0?this.sub1===e||this.sub2===e:this.spillover.indexOf(e)!==-1}subscribe(e){let r=this.spillover;if(r===void 0){if(this.has(e))return;if(this.sub1===void 0){this.sub1=e;return}if(this.sub2===void 0){this.sub2=e;return}this.spillover=[this.sub1,this.sub2,e],this.sub1=void 0,this.sub2=void 0}else r.indexOf(e)===-1&&r.push(e)}unsubscribe(e){let r=this.spillover;if(r===void 0)this.sub1===e?this.sub1=void 0:this.sub2===e&&(this.sub2=void 0);else{let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}notify(e){let r=this.spillover,o=this.subject;if(r===void 0){let n=this.sub1,a=this.sub2;n!==void 0&&n.handleChange(o,e),a!==void 0&&a.handleChange(o,e)}else for(let n=0,a=r.length;n<a;++n)r[n].handleChange(o,e)}},Ae=class{constructor(e){this.subscribers={},this.subjectSubscribers=null,this.subject=e}notify(e){var r,o;(r=this.subscribers[e])===null||r===void 0||r.notify(e),(o=this.subjectSubscribers)===null||o===void 0||o.notify(e)}subscribe(e,r){var o,n;let a;r?a=(o=this.subscribers[r])!==null&&o!==void 0?o:this.subscribers[r]=new Te(this.subject):a=(n=this.subjectSubscribers)!==null&&n!==void 0?n:this.subjectSubscribers=new Te(this.subject),a.subscribe(e)}unsubscribe(e,r){var o,n;r?(o=this.subscribers[r])===null||o===void 0||o.unsubscribe(e):(n=this.subjectSubscribers)===null||n===void 0||n.unsubscribe(e)}};var K=[],Ir=[],Pi=globalThis.requestAnimationFrame,Lr=!0;function Ni(){if(Ir.length)throw Ir.shift()}function Fi(t){try{t.call()}catch(e){if(Lr)Ir.push(e),setTimeout(Ni,0);else throw K.length=0,e}}function Dr(){let e=0;for(;e<K.length;)if(Fi(K[e]),e++,e>1024){for(let r=0,o=K.length-e;r<o;r++)K[r]=K[r+e];K.length-=e,e=0}K.length=0}function yo(t){K.push(t),K.length<2&&(Lr?Pi(Dr):Dr())}var Z=Object.freeze({enqueue:yo,next:()=>new Promise(yo),process:Dr,setMode:t=>Lr=t});var le=Object.freeze({unknown:void 0,coupled:1}),x=(()=>{let t=Z.enqueue,e=/(:|&&|\|\||if|\?\.)/,r=new WeakMap,o,n=u=>{throw A.error(w.needsArrayObservation)};function a(u){var c;let g=(c=u.$fastController)!==null&&c!==void 0?c:r.get(u);return g===void 0&&(Array.isArray(u)?g=n(u):r.set(u,g=new Ae(u))),g}let i=Dt();class l{constructor(c){this.name=c,this.field=`_${c}`,this.callback=`${c}Changed`}getValue(c){return o!==void 0&&o.watch(c,this.name),c[this.field]}setValue(c,g){let f=this.field,B=c[f];if(B!==g){c[f]=g;let P=c[this.callback];U(P)&&P.call(c,B,g),a(c).notify(this.name)}}}class d extends Te{constructor(c,g,f=!1){super(c,g),this.expression=c,this.isVolatileBinding=f,this.needsRefresh=!0,this.needsQueue=!0,this.isAsync=!0,this.first=this,this.last=null,this.propertySource=void 0,this.propertyName=void 0,this.notifier=void 0,this.next=void 0}setMode(c){this.isAsync=this.needsQueue=c}bind(c){let g=this.observe(c.source,c.context);return!c.isBound&&this.requiresUnbind(c)&&c.onUnbind(this),g}requiresUnbind(c){return c.sourceLifetime!==le.coupled||this.first!==this.last||this.first.propertySource!==c.source}unbind(c){this.dispose()}observe(c,g){this.needsRefresh&&this.last!==null&&this.dispose();let f=o;o=this.needsRefresh?this:void 0,this.needsRefresh=this.isVolatileBinding;let B;try{B=this.expression(c,g)}finally{o=f}return B}disconnect(){this.dispose()}dispose(){if(this.last!==null){let c=this.first;for(;c!==void 0;)c.notifier.unsubscribe(this,c.propertyName),c=c.next;this.last=null,this.needsRefresh=this.needsQueue=this.isAsync}}watch(c,g){let f=this.last,B=a(c),P=f===null?this.first:{};if(P.propertySource=c,P.propertyName=g,P.notifier=B,B.subscribe(this,g),f!==null){if(!this.needsRefresh){let $;o=void 0,$=f.propertySource[f.propertyName],o=this,c===$&&(this.needsRefresh=!0)}f.next=P}this.last=P}handleChange(){this.needsQueue?(this.needsQueue=!1,t(this)):this.isAsync||this.call()}call(){this.last!==null&&(this.needsQueue=this.isAsync,this.notify(this))}*records(){let c=this.first;for(;c!==void 0;)yield c,c=c.next}}return R(d),Object.freeze({setArrayObserverFactory(u){n=u},getNotifier:a,track(u,c){o&&o.watch(u,c)},trackVolatile(){o&&(o.needsRefresh=!0)},notify(u,c){a(u).notify(c)},defineProperty(u,c){D(c)&&(c=new l(c)),i(u).push(c),Reflect.defineProperty(u,c.name,{enumerable:!0,get(){return c.getValue(this)},set(g){c.setValue(this,g)}})},getAccessors:i,binding(u,c,g=this.isVolatileBinding(u)){return new d(u,c,g)},isVolatileBinding(u){return e.test(u.toString())}})})();function Ce(t,e){x.defineProperty(t,e)}var Po=(()=>{let t=null;return{get(){return t},set(e){t=e}}})(),ee=Object.freeze({default:{index:0,length:0,get event(){return ee.getEvent()},eventDetail(){return this.event.detail},eventTarget(){return this.event.target}},getEvent(){return Po.get()},setEvent(t){Po.set(t)}});var Or=class extends se{createObserver(e){return x.binding(this.evaluate,e,this.isVolatile)}};function $t(t,e,r=x.isVolatileBinding(t)){return new Or(t,e,r)}var y=Object.freeze({none:0,attribute:1,booleanAttribute:2,property:3,content:4,tokenList:5,event:6});var wi=/^[\u0000-\u0020\u007F]+|[\u0000-\u0020\u007F]+$/g,Ti=/[\u0000-\u0020\u007F]+/g,Ai=/^(?:javascript|vbscript|data):/;function $r(t){return t.replace(wi,"")}function Ci(t){try{return decodeURIComponent(t)}catch{return t}}function Hi(t){let e=$r(t);for(let r=0;r<3;++r){let o=Ci(e);if(o===e)break;e=$r(o)}return e=e.replace(Ti,"").toLowerCase(),Ai.test(e)}function Ii(t){let e=$r(t);return Hi(e)?"":e}function te(t,e,r,o){return(n,a,i,...l)=>{i!=null&&(i=Ii(`${i}`)),o(n,a,i,...l)}}function p(t,e,r,o){throw A.error(w.blockedByDOMPolicy,{aspectName:r,tagName:t??"text"})}var Di={"a.href":te,"area.href":te,"embed.src":p,"form.action":te,"frame.src":te,"iframe.src":te,"iframe.srcdoc":p,"link.href":p,"object.data":p,"script.src":p,"script.text":p},Li={"button.formaction":te,"input.formaction":te,"object.codebase":p},Oi={"button.formAction":te,"input.formAction":te,"object.codeBase":p,"script.innerText":p,"script.textContent":p,"style.innerText":p,"style.textContent":p};function $i(t,e,r){var o;let n=e===y.attribute?Li:e===y.property?Oi:void 0;if(n){let a=`${t}.${r}`;return(o=n[a])!==null&&o!==void 0?o:Di[a]}}var Ri={onabort:p,onauxclick:p,onbeforeinput:p,onbeforematch:p,onblur:p,oncancel:p,oncanplay:p,oncanplaythrough:p,onchange:p,onclick:p,onclose:p,oncontextlost:p,oncontextmenu:p,oncontextrestored:p,oncopy:p,oncuechange:p,oncut:p,ondblclick:p,ondrag:p,ondragend:p,ondragenter:p,ondragleave:p,ondragover:p,ondragstart:p,ondrop:p,ondurationchange:p,onemptied:p,onended:p,onerror:p,onfocus:p,onformdata:p,oninput:p,oninvalid:p,onkeydown:p,onkeypress:p,onkeyup:p,onload:p,onloadeddata:p,onloadedmetadata:p,onloadstart:p,onmousedown:p,onmouseenter:p,onmouseleave:p,onmousemove:p,onmouseout:p,onmouseover:p,onmouseup:p,onpaste:p,onpause:p,onplay:p,onplaying:p,onprogress:p,onratechange:p,onreset:p,onresize:p,onscroll:p,onsecuritypolicyviolation:p,onseeked:p,onseeking:p,onselect:p,onslotchange:p,onstalled:p,onsubmit:p,onsuspend:p,ontimeupdate:p,ontoggle:p,onvolumechange:p,onwaiting:p,onwebkitanimationend:p,onwebkitanimationiteration:p,onwebkitanimationstart:p,onwebkittransitionend:p,onwheel:p};function Ei(t,e){if(t===y.property&&e==="innerHTML")return p;if(t===y.attribute||t===y.property||t===y.event)return Ri[e]}function No(t,e,r,o){var n;let a=(n=$i((t??"").toLowerCase(),e,r))!==null&&n!==void 0?n:Ei(e,r);return a?a(t,e,r,o):o}var Fo=t=>t,Mi=globalThis.trustedTypes?globalThis.trustedTypes.createPolicy("fast-html",{createHTML:Fo}):{createHTML:Fo},wo=Object.freeze({createHTML(t){return Mi.createHTML(t)},protect:No}),Rr=wo,re=Object.freeze({get policy(){return Rr},setPolicy(t){if(Rr!==wo)throw A.error(w.onlySetDOMPolicyOnce);Rr=t},setAttribute(t,e,r){r==null?t.removeAttribute(e):t.setAttribute(e,r)},setBooleanAttribute(t,e,r){r?t.setAttribute(e,""):t.removeAttribute(e)}});var Er="boolean",To="reflect",He=Object.freeze({locate:Dt()}),Ao={toView(t){return t?"":null},fromView(t){return!!t}};var tt=class t{constructor(e,r,o=r.toLowerCase(),n=To,a){this.guards=new Set,this.Owner=e,this.name=r,this.attribute=o,this.mode=n,this.converter=a,this.fieldName=`_${r}`,this.callbackName=`${r}Changed`,this.hasCallback=this.callbackName in e.prototype,n===Er&&a===void 0&&(this.converter=Ao)}setValue(e,r){let o=e[this.fieldName],n=this.converter;n!==void 0&&(r=n.fromView(r)),o!==r&&(e[this.fieldName]=r,this.tryReflectToAttribute(e),this.hasCallback&&e[this.callbackName](o,r),e.$fastController.notify(this.name))}getValue(e){return x.track(e,this.name),e[this.fieldName]}onAttributeChangedCallback(e,r){this.guards.has(e)||(this.guards.add(e),this.mode===Er?this.setValue(e,r!==null):this.setValue(e,r),this.guards.delete(e))}tryReflectToAttribute(e){let r=this.mode,o=this.guards;o.has(e)||r==="fromView"||Z.enqueue(()=>{o.add(e);let n=e[this.fieldName];switch(r){case To:{let a=this.converter;re.setAttribute(e,this.attribute,a!==void 0?a.toView(n):n);break}case Er:re.setBooleanAttribute(e,this.attribute,n);break}o.delete(e)})}static collect(e,...r){let o=[];r.push(He.locate(e));for(let n=0,a=r.length;n<a;++n){let i=r[n];if(i!==void 0)for(let l=0,d=i.length;l<d;++l){let u=i[l];D(u)?o.push(new t(e,u)):o.push(new t(e,u.property,u.attribute,u.mode,u.converter))}}return o}};function k(t,e){let r;function o(n,a){arguments.length>1&&(r.property=a),He.locate(n.constructor).push(r)}if(arguments.length>1){r={},o(t,e);return}return r=t===void 0?{}:t,o}var Mr;function Co(t){return t.reduce((e,r)=>(r instanceof E?e.push(...Co(r.styles)):e.push(r),e),[])}var E=class t{get strategy(){return this._strategy===null&&(Mr||t.setDefaultStrategy(t.supportsAdoptedStyleSheets?_i():ji()),this.withStrategy(Mr)),this._strategy}constructor(e){this.styles=e,this.targets=new WeakSet,this._strategy=null}addStylesTo(e){this.strategy.addStylesTo(e),this.targets.add(e)}removeStylesFrom(e){this.strategy.removeStylesFrom(e),this.targets.delete(e)}isAttachedTo(e){return this.targets.has(e)}withStrategy(e){return this._strategy=new e(Co(this.styles)),this}static setDefaultStrategy(e){Mr=e}static normalize(e){return e===void 0?void 0:Array.isArray(e)?new t(e):e instanceof t?e:new t([e])}};E.supportsAdoptedStyleSheets=Array.isArray(document.adoptedStyleSheets)&&"replace"in CSSStyleSheet.prototype;function _i(){let t=new Map;return class{constructor(r){this.sheets=r.map(o=>{if(o instanceof CSSStyleSheet)return o;let n=t.get(o);return n===void 0&&(n=new CSSStyleSheet,n.replaceSync(o),t.set(o,n)),n})}addStylesTo(r){let o=r;o.adoptedStyleSheets=[...o.adoptedStyleSheets,...this.sheets]}removeStylesFrom(r){let o=r;o.adoptedStyleSheets=o.adoptedStyleSheets.filter(n=>this.sheets.indexOf(n)===-1)}}}var zi=0;function ji(){return class{constructor(e){this.styles=e,this.styleClass=`fast-${++zi}`}addStylesTo(e){let r=e===document?document.body:e;for(let o=0;o<this.styles.length;o++){let n=document.createElement("style");n.innerHTML=this.styles[o],n.className=this.styleClass,r.append(n)}}removeStylesFrom(e){let r=e===document?document.body:e,o=r.querySelectorAll(`.${this.styleClass}`);for(let n=0,a=o.length;n<a;++n)r.removeChild(o[n])}}}var _r={define(t,e,r,o,n){o.define(t,e,r)}};var Vi={},Ho=new WeakMap,zr=we(),Rt=new WeakMap,Io=new WeakMap,Ie=Object.freeze({register(t){if(!zr.register(t))return!1;let e=Lo(t.registry);return Object.prototype.hasOwnProperty.call(e,t.name)||x.defineProperty(e,t.name),e[t.name]=t.type,!0},getByType:zr.getByType,getForInstance:zr.getForInstance,whenRegistered:Gi});function Lo(t=customElements){if(t===customElements)return Vi;let e=Ho.get(t);return e||(e={},Ho.set(t,e)),e}function Do(t){return t===void 0?void 0:Ie.getByType(t)}function Gi(t,e=customElements){let r=Lo(e);Object.prototype.hasOwnProperty.call(r,t)||x.defineProperty(r,t);let o=Do(r[t]);return o!==void 0?Promise.resolve(o):new Promise(n=>{let a=x.getNotifier(r),i={handleChange:()=>{let l=Do(r[t]);l!==void 0&&(a.unsubscribe(i,t),n(l))}};a.subscribe(i,t)})}function Oo(t,e){if(Io.has(e))return!1;let r=Rt.get(t),o=r===void 0;r===void 0&&(r=new Set,Rt.set(t,r));let n=new WeakRef(e);return r.add(n),Io.set(e,n),o}function $o(t,e){let r=Rt.get(t);if(r!==void 0){Rt.delete(t);for(let o of r){let n=o.deref();n!==void 0&&e(n)}}}var Ro={mode:"open"},Eo={},Mo=new Set,Mt=new WeakMap,Et=new WeakMap,fe=new WeakMap,_o=new WeakMap,Wi=new WeakMap;function Xi(t){return U(t)}function Ui(t){return typeof t?.then=="function"}function zo(t,e){if(Et.delete(t),t.template===void 0&&e!==void 0&&(t.template=e),t.template!==void 0)return fe.delete(t),Mt.delete(t),t.template}function jr(t,e=t.registry,r){if(!r?.length)return;let o=t,n=_o.get(o);if(!n?.has(e)){n===void 0&&(n=new WeakSet,_o.set(o,n)),n.add(e);for(let a of r)a(t)}}function _t(t){var e;return(e=Wi.get(t))!==null&&e!==void 0?e:null}function Vr(t){if(t.template!==void 0)return fe.delete(t),t.template;let e=Et.get(t);if(e)return e;let r=Mt.get(t);if(!r)return;fe.delete(t);let o;try{o=r(t)}catch(n){throw fe.set(t,n),n}if(Ui(o)){let n=Promise.resolve(o).then(a=>zo(t,a)).catch(a=>{throw Et.delete(t),fe.set(t,a),a});return Et.set(t,n),n}return zo(t,o)}function Ki(t,e){let r=t;if(e===void 0){fe.delete(r);return}fe.set(r,e)}var G=class t{get isDefined(){return this.platformDefined}constructor(e,r=e.definition){var o;this.platformDefined=!1,D(r)&&(r={name:r}),this.type=e,this.name=r.name,this.registry=(o=r.registry)!==null&&o!==void 0?o:customElements,Xi(r.template)?Mt.set(this,r.template):this.template=r.template;let n=e.prototype,a=tt.collect(e,r.attributes),i=new Array(a.length),l={},d={};for(let u=0,c=a.length;u<c;++u){let g=a[u];i[u]=g.attribute,l[g.name]=g,d[g.attribute]=g,x.defineProperty(n,g)}Reflect.defineProperty(e,"observedAttributes",{value:i,enumerable:!0}),this.attributes=a,this.propertyLookup=l,this.attributeLookup=d,this.shadowOptions=r.shadowOptions===void 0?Ro:r.shadowOptions===null?void 0:Object.assign(Object.assign({},Ro),r.shadowOptions),this.elementOptions=r.elementOptions===void 0?Eo:Object.assign(Object.assign({},Eo),r.elementOptions),this.styles=E.normalize(r.styles),this.schema=r.schema,Ie.register(this)}define(e=this.registry,r){let o=this.type;if(!e.get(this.name)){if(jr(this,e,r),this.template===void 0&&Mt.has(this))return Promise.resolve().then(()=>Vr(this)).then(a=>{if(a!==void 0&&!e.get(this.name)){let i=this.platformDefined;this.platformDefined=!0,_r.define(this.name,o,this.elementOptions,e,i)}}).catch(a=>{Ki(this,a),x.notify(this,"template")}),this;let n=this.platformDefined;this.platformDefined=!0,_r.define(this.name,o,this.elementOptions,e,n)}return this}static compose(e,r){let o=Mo.has(e)||Ie.getByType(e)?new t(class extends e{},r):new t(e,r);return Promise.resolve(o)}static registerBaseType(e){Mo.add(e)}};G.getByType=Ie.getByType;G.getForInstance=Ie.getForInstance;x.defineProperty(G.prototype,"template");var qi={bubbles:!0,composed:!0,cancelable:!0},Gr="isConnected",Go=new WeakMap,Wr=Symbol("fast-late-attribute-observer");function zt(t){var e,r;return(r=(e=t.shadowRoot)!==null&&e!==void 0?e:Go.get(t))!==null&&r!==void 0?r:null}var jo,M;(function(t){t[t.connecting=0]="connecting",t[t.connected=1]="connected",t[t.disconnecting=2]="disconnecting",t[t.disconnected=3]="disconnected"})(M||(M={}));var ce=class t{get isConnected(){return x.track(this,Gr),this.stage===M.connected}get context(){var e,r;return(r=(e=this.view)===null||e===void 0?void 0:e.context)!==null&&r!==void 0?r:ee.default}get isBound(){var e,r;return(r=(e=this.view)===null||e===void 0?void 0:e.isBound)!==null&&r!==void 0?r:!1}get sourceLifetime(){var e;return(e=this.view)===null||e===void 0?void 0:e.sourceLifetime}get template(){var e;if(this._template===null){let r=this.definition;this.source.resolveTemplate?this._template=this.source.resolveTemplate():r.template&&(this._template=(e=r.template)!==null&&e!==void 0?e:null)}return this._template}set template(e){this._template!==e&&(this._template=e,this.needsInitialization||this.renderTemplate(e))}get shadowOptions(){return this._shadowRootOptions}set shadowOptions(e){if(this._shadowRootOptions===void 0&&e!==void 0){this._shadowRootOptions=e;let r=this.source.shadowRoot;r?this.hasExistingShadowRoot=!0:(r=this.source.attachShadow(e),e.mode==="closed"&&Go.set(this.source,r))}}get mainStyles(){var e;if(this._mainStyles===null){let r=this.definition;this.source.resolveStyles?this._mainStyles=this.source.resolveStyles():r.styles&&(this._mainStyles=(e=r.styles)!==null&&e!==void 0?e:null)}return this._mainStyles}set mainStyles(e){this._mainStyles!==e&&(this._mainStyles!==null&&this.removeStyles(this._mainStyles),this._mainStyles=e,this.needsInitialization||this.addStyles(e))}constructor(e,r){this.boundObservables=null,this.needsInitialization=!0,this.hasExistingShadowRoot=!1,this.isPrerendered=new Promise(a=>{this._resolvePrerendered=a}),this.isHydrated=new Promise(a=>{this._resolveHydrated=a}),this._template=null,this.stage=M.disconnected,this.guardBehaviorConnection=!1,this.behaviors=null,this.behaviorsConnected=!1,this._mainStyles=null,this.$fastController=this,this.view=null,this._notifier=new Ae(e),this.source=e,this.definition=r,this.shadowOptions=r.shadowOptions;let o=Reflect.getPrototypeOf(e),n=o===null?[]:x.getAccessors(o);if(n.length>0){let a=this.boundObservables=Object.create(null);for(let i=0,l=n.length;i<l;++i){let d=n[i].name,u=e[d];u!==void 0&&(delete e[d],a[d]=u)}Object.keys(a).length===0&&(this.boundObservables=null)}this.captureBoundObservables()}get subject(){return this._notifier.subject}notify(e){this._notifier.notify(e)}subscribe(e,r){this._notifier.subscribe(e,r)}unsubscribe(e,r){this._notifier.unsubscribe(e,r)}onUnbind(e){var r;(r=this.view)===null||r===void 0||r.onUnbind(e)}addBehavior(e){var r,o;let n=(r=this.behaviors)!==null&&r!==void 0?r:this.behaviors=new Map,a=(o=n.get(e))!==null&&o!==void 0?o:0;a===0?(n.set(e,1),e.addedCallback&&e.addedCallback(this),e.connectedCallback&&!this.guardBehaviorConnection&&(this.stage===M.connected||this.stage===M.connecting)&&e.connectedCallback(this)):n.set(e,a+1)}removeBehavior(e,r=!1){let o=this.behaviors;if(o===null)return;let n=o.get(e);n!==void 0&&(n===1||r?(o.delete(e),e.disconnectedCallback&&this.stage!==M.disconnected&&e.disconnectedCallback(this),e.removedCallback&&e.removedCallback(this)):o.set(e,n-1))}addStyles(e){var r;if(!e)return;let o=this.source;e instanceof HTMLElement?((r=zt(o))!==null&&r!==void 0?r:this.source).append(e):e.isAttachedTo(o)||e.addStylesTo(o)}removeStyles(e){var r;if(!e)return;let o=this.source;e instanceof HTMLElement?((r=zt(o))!==null&&r!==void 0?r:o).removeChild(e):e.isAttachedTo(o)&&e.removeStylesFrom(o)}connect(){this.stage===M.disconnected&&(this.stage=M.connecting,this.captureBoundObservables(),this.syncLateAttributes(),this.observeLateAttributes(),this.bindObservables(),this.connectBehaviors(),this.needsInitialization?(this.renderTemplate(this.template),this.addStyles(this.mainStyles),this.needsInitialization=!1):this.view!==null&&this.view.bind(this.source),this.stage=M.connected,x.notify(this,Gr))}bindObservables(){if(this.boundObservables!==null){let e=this.source,r=this.boundObservables,o=Object.keys(r);for(let n=0,a=o.length;n<a;++n){let i=o[n];e[i]=r[i]}this.boundObservables=null}}captureBoundObservables(){let e=this.source,r=Object.getOwnPropertyNames(e),o=a=>{let i=Reflect.getPrototypeOf(e);for(;i!==null;){let l=Reflect.getOwnPropertyDescriptor(i,a);if(l?.get||l?.set)return!0;i=Reflect.getPrototypeOf(i)}return!1},n=this.boundObservables;for(let a=0,i=r.length;a<i;++a){let d=r[a];if(!o(d))continue;let u=e[d];if(u===void 0){delete e[d];continue}delete e[d],(n??(n=this.boundObservables=Object.create(null)))[d]=u}}syncLateAttributes(){let e=_t(this.definition);if(e!==null)for(let r of Object.keys(e))this.source.hasAttribute(r)&&this.onAttributeChangedCallback(r,null,this.source.getAttribute(r))}observeLateAttributes(){let e=_t(this.definition);if(e===null)return;let r=this.source;r[Wr]===void 0&&(r[Wr]=new MutationObserver(o=>{let n=r.$fastController,a=_t(n.definition);if(a!==null)for(let i=0,l=o.length;i<l;++i){let d=o[i].attributeName;d===null||a[d]===void 0||n.onAttributeChangedCallback(d,null,r.getAttribute(d))}}),r[Wr].observe(r,{attributes:!0,attributeFilter:Object.keys(e)}))}connectBehaviors(){if(this.behaviorsConnected===!1){let e=this.behaviors;if(e!==null){this.guardBehaviorConnection=!0;for(let r of e.keys())r.connectedCallback&&r.connectedCallback(this);this.guardBehaviorConnection=!1}this.behaviorsConnected=!0}}disconnectBehaviors(){if(this.behaviorsConnected===!0){let e=this.behaviors;if(e!==null)for(let r of e.keys())r.disconnectedCallback&&r.disconnectedCallback(this);this.behaviorsConnected=!1}}disconnect(){this.stage===M.connected&&(this.stage=M.disconnecting,x.notify(this,Gr),this.view!==null&&this.view.unbind(),this.disconnectBehaviors(),this.stage=M.disconnected)}onAttributeChangedCallback(e,r,o){let n=this.definition.attributeLookup[e];n!==void 0&&n.onAttributeChangedCallback(this.source,o)}emit(e,r,o){return this.stage===M.connected?this.source.dispatchEvent(new CustomEvent(e,Object.assign(Object.assign({detail:r},qi),o))):!1}renderTemplate(e){var r;let o=this.source,n=(r=zt(o))!==null&&r!==void 0?r:o;if(this.view!==null)this.view.dispose(),this.view=null;else if((!this.needsInitialization||this.hasExistingShadowRoot)&&(!this.hasExistingShadowRoot||!this.needsInitialization))for(let a=n.firstChild;a!==null;a=n.firstChild)n.removeChild(a);if(e){let a=this.hasExistingShadowRoot&&this.needsInitialization,i=!1;a&&t.hydrationHook&&(i=t.hydrationHook(this,e,o,n)),i||this.renderClientSide(e,o,n),this._resolvePrerendered(a),this._resolveHydrated(i)}else this.needsInitialization&&(this._resolvePrerendered(!1),this._resolveHydrated(!1))}renderClientSide(e,r,o){if(this.hasExistingShadowRoot){for(let n=o.firstChild;n!==null;n=o.firstChild)o.removeChild(n);this.hasExistingShadowRoot=!1}this.view=e.render(r,o,r),this.view.sourceLifetime=le.coupled}static forCustomElement(e,r=!1){let o=e.$fastController;if(o!==void 0&&!r)return o;let n=G.getForInstance(e);if(n===void 0)throw A.error(w.missingElementDefinition);if(n.template===void 0&&Oo(n,e)){let a=x.getNotifier(n),i={handleChange:()=>{a.unsubscribe(i,"template"),$o(n,l=>{let d=l;t.forCustomElement(d,!0),d.isConnected&&d.$fastController.connect()})}};a.subscribe(i,"template")}return e.$fastController=new jo(e,n)}static setStrategy(e){jo=e}static installHydrationHook(e){t.hydrationHook=e}};ce.hydrationHook=null;R(ce);ce.setStrategy(ce);function jt(t){var e;return"adoptedStyleSheets"in t?t:(e=zt(t))!==null&&e!==void 0?e:t.getRootNode()}var Vt=class t{constructor(e){let r=t.styleSheetCache;this.sheets=e.map(o=>{if(o instanceof CSSStyleSheet)return o;let n=r.get(o);return n===void 0&&(n=new CSSStyleSheet,n.replaceSync(o),r.set(o,n)),n})}addStylesTo(e){Wo(jt(e),this.sheets)}removeStylesFrom(e){Xo(jt(e),this.sheets)}};Vt.styleSheetCache=new Map;var Yi=0,Ji=()=>`fast-${++Yi}`;function Vo(t){return t===document?document.body:t}var Xr=class{constructor(e){this.styles=e,this.styleClass=Ji()}addStylesTo(e){e=Vo(jt(e));let r=this.styles,o=this.styleClass;for(let n=0;n<r.length;n++){let a=document.createElement("style");a.innerHTML=r[n],a.className=o,e.append(a)}}removeStylesFrom(e){e=Vo(jt(e));let r=e.querySelectorAll(`.${this.styleClass}`);for(let o=0,n=r.length;o<n;++o)e.removeChild(r[o])}},Wo=(t,e)=>{t.adoptedStyleSheets=[...t.adoptedStyleSheets,...e]},Xo=(t,e)=>{t.adoptedStyleSheets=t.adoptedStyleSheets.filter(r=>e.indexOf(r)===-1)};if(E.supportsAdoptedStyleSheets){try{document.adoptedStyleSheets.push(),document.adoptedStyleSheets.splice(),Wo=(t,e)=>{t.adoptedStyleSheets.push(...e)},Xo=(t,e)=>{for(let r of e){let o=t.adoptedStyleSheets.indexOf(r);o!==-1&&t.adoptedStyleSheets.splice(o,1)}}}catch{}E.setDefaultStrategy(Vt)}else E.setDefaultStrategy(Xr);function Uo(t){let e=class extends t{constructor(){super(),ce.forCustomElement(this)}$emit(r,o,n){return this.$fastController.emit(r,o,n)}connectedCallback(){this.$fastController.connect()}disconnectedCallback(){this.$fastController.disconnect()}attributeChangedCallback(r,o,n){this.$fastController.onAttributeChangedCallback(r,o,n)}};return G.registerBaseType(e),e}function Qi(t){return typeof t?.then=="function"}function Zi(t,e,r){return Array.isArray(e)&&(r=e,e=void 0),(U(t)?G.compose(t,e):G.compose(this,t)).then(n=>{jr(n,n.registry,r);let a=Vr(n);return Qi(a)?a.then(()=>n.define().type):n.define().type})}function es(t){return Uo(t)}var oe=Object.assign(Uo(HTMLElement),{from:es,define:Zi});var Ur=we(),Kr=Object.freeze({getForInstance:Ur.getForInstance,getByType:Ur.getByType,define(t){return Ur.register({type:t}),t}});function Ko(t,e){let r=[],o="";for(let n=0,a=t.length-1;n<a;++n){o+=t[n];let i=e[n];Kr.getForInstance(i)!==void 0&&(i=i.createCSS()),i instanceof E||i instanceof CSSStyleSheet?(o.trim()!==""&&(r.push(o),o=""),r.push(i)):o+=i}return o+=t[t.length-1],o.trim()!==""&&r.push(o),r}var L=((t,...e)=>new E(Ko(t,e))),Gt=class{constructor(e){this.value=e.length===0?"":e.length===1?e[0]:new E(e)}createCSS(){return this.value}};Kr.define(Gt);L.partial=(t,...e)=>new Gt(Ko(t,e));var qr=`fast-${Math.random().toString(36).substring(2,8)}`,Wt=`${qr}{`,rt=`}${qr}`,ts=rt.length,rs=0,ot=()=>`${qr}-${++rs}`,Xt=Object.freeze({interpolation:t=>`${Wt}${t}${rt}`,attribute:t=>`${ot()}="${Wt}${t}${rt}"`,comment:t=>`<!--${Wt}${t}${rt}-->`}),nt=Object.freeze({parse(t,e){let r=t.split(Wt);if(r.length===1)return null;let o=[];for(let n=0,a=r.length;n<a;++n){let i=r[n],l=i.indexOf(rt),d;if(l===-1)d=i;else{let u=i.substring(0,l);o.push(e[u]),d=i.substring(l+ts)}d!==""&&o.push(d)}return o}});var Yr=we(),O=Object.freeze({getForInstance:Yr.getForInstance,getByType:Yr.getByType,define(t,e){return e=e||{},e.type=t,Yr.register(e),t},assignAspect(t,e){if(!e){t.aspectType=y.content;return}switch(t.sourceAspect=e,e[0]){case":":t.targetAspect=e.substring(1),t.aspectType=t.targetAspect==="classList"?y.tokenList:y.property;break;case"?":t.targetAspect=e.substring(1),t.aspectType=y.booleanAttribute;break;case"@":t.targetAspect=e.substring(1),t.aspectType=y.event;break;default:t.targetAspect=e,t.aspectType=y.attribute;break}}});var me=class{constructor(e){this.options=e}createHTML(e){return Xt.attribute(e(this))}createBehavior(){return this}};R(me);var Ut=class extends me{get id(){return this._id}set id(e){this._id=e,this._controllerProperty=`${e}-c`}bind(e){let r=e.targets[this.targetNodeId];r[this._controllerProperty]=e,this.updateTarget(e.source,this.computeNodes(r)),this.observe(r),e.onUnbind(this)}unbind(e){let r=e.targets[this.targetNodeId];this.updateTarget(e.source,xo),this.disconnect(r),r[this._controllerProperty]=null}getSource(e){return e[this._controllerProperty].source}updateTarget(e,r){e[this.options.property]=r}computeNodes(e){let r=this.getNodes(e);return"filter"in this.options&&(r=r.filter(this.options.filter)),r}};var os=Symbol(),Jo=new WeakMap;function ns(t){let e=Object.freeze(Object.assign(Object.assign({},t),{[os]:!0}));return Jo.set(e,e),e}function qo(t){return t.nodeType===Node.COMMENT_NODE}function Yo(t){let e=t.getAttribute("data-fe");if(e===null)return null;let r=e.trim();if(!/^\d+$/.test(r))throw A.error(w.invalidHydrationAttributeMarker,{value:e});let o=parseInt(r,10);if(o<1)throw A.error(w.invalidHydrationAttributeMarker,{value:e});return o}var De=ns({attributeMarkerName:"data-fe",contentBindingStartMarker(){return"fe:b"},contentBindingEndMarker(){return"fe:/b"},repeatStartMarker(){return"fe:r"},repeatEndMarker(){return"fe:/r"},elementBoundaryStartMarker(){return"fe:e"},elementBoundaryEndMarker(){return"fe:/e"},parseAttributeBindingCount:Yo,resolveAttributeBindings(t,e,r){let o=Yo(t);return o!==null?{factoryIndices:Array.from({length:o},(a,i)=>e+i),nextFactoryPointer:e+o,cleanup:()=>t.removeAttribute("data-fe")}:null},resolveContentBinding(t,e,r){return t==="fe:b"?{factoryIndices:[e],nextFactoryPointer:e+1}:null},isContentBindingStartMarker(t){return t==="fe:b"},isContentBindingEndMarker(t){return t==="fe:/b"},isRepeatViewStartMarker(t){return t==="fe:r"},isRepeatViewEndMarker(t){return t==="fe:/r"},isElementBoundaryStartMarker(t){return qo(t)&&t.data==="fe:e"},isElementBoundaryEndMarker(t){return qo(t)&&t.data==="fe:/e"}}),as=Jo.get(De);function Qo(){return as}var at=Symbol.for("fe-hydration");function Kt(t){return t[at]===at}var Zo="unknown",en="content following `<!--fe:b-->` content binding marker",tn="matching `<!--fe:/b-->` content binding close marker",rn="matching `<!--fe:/e-->` element boundary close marker";function on(t,e){let r=e?`: ${e}`:"";return`Hydration mismatch in <${t}>${r}. Install hydrationDebugger() from "@microsoft/fast-element/hydration.js" and pass it as enableHydration({ debugger: hydrationDebugger() }) for an "Expected / Received" report including the SSR HTML snippet.`}function Jr(t){return`no more attribute bindings (template defines ${t})`}function nn(t){return`no more content bindings (template defines ${t})`}function an(t,e){let r=(t??Zo).toLowerCase();return on(r,e)}var is={formatBindingMismatch(t,e,r,o){return{message:an(o,void 0)}},formatStructuralError(t,e,r){return{message:an(e,r)}}},ss=is;function qt(){return ss}function Yt(t){var e;return t?(e=t.getRootNode().host)===null||e===void 0?void 0:e.nodeName:void 0}var Qr,Zr,Sc=(Qr=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(customElements),"define"))===null||Qr===void 0?void 0:Qr.value,xc=(Zr=Object.getOwnPropertyDescriptor(Array.prototype,Symbol.iterator))===null||Zr===void 0?void 0:Zr.value,ls=new WeakMap;function sn(t){return ls.get(Object.getPrototypeOf(t))===!0}function Jt(t){return t.nodeType===8}function cs(t){return t.nodeType===3}function cn(t){return Jt(t)||cs(t)?t.data.length:t.childNodes.length}var dn=133;function eo(t,e){let r=document.createRange();return r.setStart(t,0),r.setEnd(e,cn(e)),r}function ln(t,e,r=t){let o=eo(t,e),n=o.startContainer===t?document.createTreeWalker(o.commonAncestorContainer,dn):null,a=e.contains(r),i=!1;n!==null&&(n.currentNode=r);function l(d){if(n===null||!i&&d&&n.currentNode.contains(e))return null;let u=n.currentNode,c=d?n.nextSibling():n.nextNode();return i||!a||e.contains(c)?(c===e&&(a=!0),c):(n.currentNode=u,null)}return[l,()=>{if(n!==null&&!i&&(o.startContainer!==t||o.endContainer!==e||o.endOffset!==cn(e)||n.currentNode!==t&&n.currentNode!==e&&!o.intersectsNode(n.currentNode))){let d=n.currentNode;n=document.createTreeWalker(n.root,n.whatToShow,{acceptNode:u=>o.comparePoint(u,0)===0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}),n.currentNode=d,i=!0}}]}function un(t,e){let r=t.parentNode;if(r===null||r!==e.parentNode||t!==e&&!(t.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)){let[i,l]=ln(t,e);return[i,l,()=>{}]}let o=t,n=null;function a(i=!1){if(n!==null)return n[0](i);if(i&&o===e)return null;let l=o;do if(i){if(l===e)return null;l=l.nextSibling}else{let d=l;for(l=l.firstChild;l===null;){if(d===e)return null;if(l=d.nextSibling,d=d.parentNode,d===r||d===null)break}}while(l!==null&&!(dn&1<<l.nodeType-1));return l!==null&&(o=l),l}return[a,()=>n?.[1](),()=>{n??(n=ln(t,e,o))}]}var it=class extends Error{constructor(e,r,o,n,a){super(e),this.factories=r,this.node=o,this.expected=n,this.received=a}},pn=Element.prototype.removeAttribute,gn=Element.prototype.getAttribute,ds=Element.prototype.hasAttribute;function fn(t,e,r){let o=t;for(;o!==null;){let n=Object.getOwnPropertyDescriptor(o,e);if(n!==void 0)return n.value===r;o=Object.getPrototypeOf(o)}return!1}function hn(t,e){return e?ds.call(t,"is")||!fn(t,"removeAttribute",pn):t.localName.includes("-")||t.hasAttribute("is")||"attributeChangedCallback"in t||t.removeAttribute!==pn}function Le(t,e,r){let o=qt().formatStructuralError(t,Yt(t),r);throw new it(o.message,e,t,o.expected,o.received)}function mn(t,e,r){var o;let[n,a,i]=un(t,e),l={},d={},u=Qo(),c=u===De;u!==De&&i();let g=gs(r),f=g,B=t;for(;B!==null;){switch(B.nodeType){case Node.ELEMENT_NODE:{let P=B,$=c&&P.localName.includes("-"),It=$&&sn(P);if(($?!fn(P,"getAttribute",gn):P.getAttribute!==gn)&&i(),c){let Ze=De.parseAttributeBindingCount(P);if(Ze!==null){Ze>4294967295&&De.resolveAttributeBindings(P,f,g);for(let et=0;et<Ze;et++){let ko=r[f++];ko||Le(B,r,Jr(r.length)),st(ko,B,l)}hn(P,It)&&i(),P.removeAttribute("data-fe"),a()}break}let Q=u.resolveAttributeBindings(P,f,g);if(Q!==null){f=Q.nextFactoryPointer;for(let Ze of Q.factoryIndices){let et=r[Ze];et||Le(B,r,Jr(r.length)),st(et,B,l)}hn(P,!1)&&i(),(o=Q.cleanup)===null||o===void 0||o.call(Q),a()}break}case 8:{let P=B.data;if(c?P==="fe:e":u.isElementBoundaryStartMarker(B))B.data="",ps(n,r,B,u,c);else{let $;if(c){if(P!=="fe:b")break;$=f++}else{let Q=u.resolveContentBinding(P,f,g);if(Q===null)break;f=Q.nextFactoryPointer,$=Q.factoryIndices[0]}let It=r[$];It||Le(B,r,nn(r.length)),us(B,n,It,r,l,d,u,c)}break}}B=n()}return{targets:l,boundaries:d}}function us(t,e,r,o,n,a,i,l){let d=e(!0);t.data="",d===null&&Le(t,o,en);let u=d,c=0;for(;d!==null;){if(Jt(d)){if(l?d.data==="fe:b":i.isContentBindingStartMarker(d.data))c++;else if(l?d.data==="fe:/b":i.isContentBindingEndMarker(d.data)){if(c===0)break;c--}}d=e(!0)}d===null&&Le(t,o,tn),d.data="",d!==u&&d.previousSibling!==null&&(a[r.targetNodeId]={first:u,last:d.previousSibling}),st(r,d,n)}function ps(t,e,r,o,n){let a=0,i=t(!0);for(;i!==null;){if(Jt(i)){if(n?i.data==="fe:e":o.isElementBoundaryStartMarker(i))i.data="",a++;else if((n?i.data==="fe:/e":o.isElementBoundaryEndMarker(i))&&(i.data="",a--===0))return}i=t(!0)}Le(r,e,rn)}function gs(t){let e=0;for(;e<t.length&&t[e].targetNodeId==="h";)e++;return e}function st(t,e,r){let o=t.targetNodeId;if(o===void 0)throw new Error("Factory could not be target to the node");r[o]=e}function Oe(t,e){let r=t.parentNode,o=t,n;for(;o!==e;){if(n=o.nextSibling,!n)throw new Error(`Unmatched first/last child inside "${e.getRootNode().host.nodeName}".`);r.removeChild(o),o=n}r.removeChild(e)}var lt=class{constructor(){this.index=0,this.length=0}get event(){return ee.getEvent()}get isEven(){return this.index%2===0}get isOdd(){return this.index%2!==0}get isFirst(){return this.index===0}get isInMiddle(){return!this.isFirst&&!this.isLast}get isLast(){return this.index===this.length-1}eventDetail(){return this.event.detail}eventTarget(){return this.event.target}},be=class extends lt{constructor(e,r,o){super(),this.fragment=e,this.factories=r,this.targets=o,this.behaviors=null,this.unbindables=[],this.source=null,this.isBound=!1,this.sourceLifetime=le.unknown,this._skipAttrUpdates=!1,this.isPrerendered=Promise.resolve(!1),this.isHydrated=Promise.resolve(!1),this.context=this,this.firstChild=e.firstChild,this.lastChild=e.lastChild}appendTo(e){e.appendChild(this.fragment)}insertBefore(e){if(this.fragment.hasChildNodes())e.parentNode.insertBefore(this.fragment,e);else{let r=this.lastChild;if(e.previousSibling===r)return;let o=e.parentNode,n=this.firstChild,a;for(;n!==r;)a=n.nextSibling,o.insertBefore(n,e),n=a;o.insertBefore(r,e)}}remove(){let e=this.fragment,r=this.lastChild,o=this.firstChild,n;for(;o!==r;)n=o.nextSibling,e.appendChild(o),o=n;e.appendChild(r)}dispose(){Oe(this.firstChild,this.lastChild),this.unbind()}onUnbind(e){this.unbindables.push(e)}bind(e,r=this){if(this.source===e&&this.context===r)return;let o=this.behaviors;if(o===null){this.source=e,this.context=r,this.behaviors=o=new Array(this.factories.length);let n=this.factories;for(let a=0,i=n.length;a<i;++a){let l=n[a].createBehavior();l.bind(this),o[a]=l}}else{this.source!==null&&this.evaluateUnbindables(),this.isBound=!1,this.source=e,this.context=r;for(let n=0,a=o.length;n<a;++n)o[n].bind(this)}this.isBound=!0}unbind(){!this.isBound||this.source===null||(this.evaluateUnbindables(),this.source=null,this.context=this,this.isBound=!1)}evaluateUnbindables(){let e=this.unbindables;for(let r=0,o=e.length;r<o;++r)e[r].unbind(this);e.length=0}static disposeContiguousBatch(e){if(e.length!==0){Oe(e[0].firstChild,e[e.length-1].lastChild);for(let r=0,o=e.length;r<o;++r)e[r].unbind()}}};R(be);x.defineProperty(be.prototype,"index");x.defineProperty(be.prototype,"length");var bn,ve={unhydrated:"unhydrated",hydrating:"hydrating",hydrated:"hydrated"},to=class extends Error{constructor(e,r,o,n,a,i){super(e),this.factory=r,this.fragment=o,this.templateString=n,this.expected=a,this.received=i}},ro=class extends lt{get hydrationStage(){return this._hydrationStage}get targets(){return this._targets}get bindingViewBoundaries(){return this._bindingViewBoundaries}constructor(e,r,o,n){super(),this.firstChild=e,this.lastChild=r,this.sourceTemplate=o,this.hostBindingTarget=n,this[bn]=at,this.context=this,this.source=null,this.isBound=!1,this.sourceLifetime=le.unknown,this.unbindables=[],this.fragment=null,this.behaviors=null,this._hydrationStage=ve.unhydrated,this._bindingViewBoundaries={},this._targets={},this.factories=o.compile().factories}insertBefore(e){if(this.fragment!==null)if(this.fragment.hasChildNodes())e.parentNode.insertBefore(this.fragment,e);else{let r=this.lastChild;if(e.previousSibling===r)return;let o=e.parentNode,n=this.firstChild,a;for(;n!==r;)a=n.nextSibling,o.insertBefore(n,e),n=a;o.insertBefore(r,e)}}appendTo(e){this.fragment!==null&&e.appendChild(this.fragment)}remove(){let e=this.fragment||(this.fragment=document.createDocumentFragment()),r=this.lastChild,o=this.firstChild,n;for(;o!==r;){if(n=o.nextSibling,!n)throw new Error(`Unmatched first/last child inside "${r.getRootNode().host.nodeName}".`);e.appendChild(o),o=n}e.appendChild(r)}bind(e,r=this){if(this.source===e&&this.context===r)return;this.hydrationStage!==ve.hydrated&&(this._hydrationStage=ve.hydrating);let o=this.behaviors;if(o===null){this.source=e,this.context=r;try{let{targets:a,boundaries:i}=mn(this.firstChild,this.lastChild,this.factories);this._targets=a,this._bindingViewBoundaries=i}catch(a){if(a instanceof it){let i=this.sourceTemplate.html;typeof i!="string"&&(i=i.innerHTML),a.templateString=i}throw a}this.behaviors=o=new Array(this.factories.length);let n=this.factories;for(let a=0,i=n.length;a<i;++a){let l=n[a];if(l.targetNodeId==="h"&&this.hostBindingTarget&&st(l,this.hostBindingTarget,this._targets),l.targetNodeId in this.targets){let d=l.createBehavior();d.bind(this),o[a]=d}else{let d=this.sourceTemplate.html;typeof d!="string"&&(d=d.innerHTML);let u=eo(this.firstChild,this.lastChild).cloneContents(),c=qt().formatBindingMismatch(l,this.firstChild,this.lastChild,Yt(this.firstChild));throw new to(c.message,l,u,d,c.expected,c.received)}}}else{this.source!==null&&this.evaluateUnbindables(),this.isBound=!1,this.source=e,this.context=r;for(let n=0,a=o.length;n<a;++n)o[n].bind(this)}this.isBound=!0,this._hydrationStage=ve.hydrated}unbind(){!this.isBound||this.source===null||(this.evaluateUnbindables(),this.source=null,this.context=this,this.isBound=!1)}dispose(){Oe(this.firstChild,this.lastChild),this.unbind()}onUnbind(e){this.unbindables.push(e)}evaluateUnbindables(){let e=this.unbindables;for(let r=0,o=e.length;r<o;++r)e[r].unbind(this);e.length=0}};bn=at;R(ro);function hs(t){return t.create!==void 0}function vn(t,e){if(t.nodeType!==8){t.textContent=e;return}let r=t.$fastText;r!==void 0&&(r.textContent=e),e===""?r?.remove():(r===void 0&&(t.$fastText=r=document.createTextNode(e)),r.parentNode!==t.parentNode&&t.parentNode.insertBefore(r,t))}function fs(t,e,r,o){if(r==null&&(r=""),hs(r)){vn(t,"");let n=t.$fastView;if(n===void 0)if(Kt(o)&&Kt(r)&&o.bindingViewBoundaries[this.targetNodeId]!==void 0&&o.hydrationStage!==ve.hydrated){let a=o.bindingViewBoundaries[this.targetNodeId];n=r.hydrate(a.first,a.last)}else n=r.create();else t.$fastTemplate!==r&&(n.isComposed&&(n.remove(),n.unbind()),n=r.create());n.isComposed?n.needsBindOnly&&(n.needsBindOnly=!1,n.bind(o.source,o.context)):(n.isComposed=!0,n.bind(o.source,o.context),n.insertBefore(t),t.$fastView=n,t.$fastTemplate=r)}else{let n=t.$fastView;if(n!==void 0&&n.isComposed&&(n.isComposed=!1,n.remove(),n.needsBindOnly?n.needsBindOnly=!1:n.unbind()),n===void 0&&Kt(o)&&o.hydrationStage!==ve.hydrated){let a=o.bindingViewBoundaries[this.targetNodeId];a!==void 0&&(t.nodeType===8&&a.first===a.last&&a.first.nodeType===3?t.$fastText=a.first:Oe(a.first,a.last),delete o.bindingViewBoundaries[this.targetNodeId])}vn(t,r)}}function ms(t,e,r){var o;let n=`${this.id}-t`,a=(o=t[n])!==null&&o!==void 0?o:t[n]={v:0,cv:Object.create(null)},i=a.cv,l=a.v,d=t[e];if(r!=null&&r.length){let u=r.split(/\s+/);for(let c=0,g=u.length;c<g;++c){let f=u[c];f!==""&&(i[f]=l,d.add(f))}}if(a.v=l+1,l!==0){l-=1;for(let u in i)i[u]===l&&d.remove(u)}}var bs={[y.attribute]:re.setAttribute,[y.booleanAttribute]:re.setBooleanAttribute,[y.property]:(t,e,r)=>t[e]=r,[y.content]:fs,[y.tokenList]:ms,[y.event]:()=>{}},W=class{constructor(e){this.updateTarget=null,this.aspectType=y.content,this.dataBinding=e}createHTML(e){return Xt.interpolation(e(this))}createBehavior(){var e;if(this.updateTarget===null){let r=bs[this.aspectType],o=(e=this.dataBinding.policy)!==null&&e!==void 0?e:this.policy;if(!r)throw A.error(w.unsupportedBindingBehavior);this.data=`${this.id}-d`,this.updateTarget=o.protect(this.targetTagName,this.aspectType,this.targetAspect,r)}return this}bind(e){var r;let o=e.targets[this.targetNodeId];switch(this.aspectType){case y.event:o[this.data]=e,o.addEventListener(this.targetAspect,this,this.dataBinding.options);break;case y.content:e.onUnbind(this);default:{let n=(r=o[this.data])!==null&&r!==void 0?r:o[this.data]=this.dataBinding.createObserver(this,this);n.target=o,n.controller=e;let a=n.bind(e);if(e._skipAttrUpdates&&(this.aspectType===y.attribute||this.aspectType===y.booleanAttribute))break;this.updateTarget(o,this.targetAspect,a,e);break}}}unbind(e){let o=e.targets[this.targetNodeId].$fastView;o!==void 0&&o.isComposed&&(o.unbind(),o.needsBindOnly=!0)}handleEvent(e){let r=e.currentTarget[this.data];if(r.isBound){ee.setEvent(e);let o=this.dataBinding.evaluate(r.source,r.context);ee.setEvent(null),o!==!0&&e.preventDefault()}}handleChange(e,r){let o=r.controller;if(!o.isBound)return;let n=r.target;this.updateTarget(n,this.targetAspect,r.bind(o),o)}};O.define(W,{aspected:!0});var xn=(t,e)=>`${t}.${e}`,Bn={},q={index:0,node:null};function kn(t){t.startsWith("fast-")||A.warn(w.hostBindingWithoutHost,{name:t})}var vs=new Proxy(document.createElement("div"),{get(t,e){kn(e);let r=Reflect.get(t,e);return U(r)?r.bind(t):r},set(t,e,r){return kn(e),Reflect.set(t,e,r)}}),oo=class{constructor(e,r,o){this.fragment=e,this.directives=r,this.policy=o,this.proto=null,this.nodeIds=new Set,this.descriptors={},this.factories=[]}addFactory(e,r,o,n,a){var i,l;this.nodeIds.has(o)||(this.nodeIds.add(o),this.addTargetDescriptor(r,o,n)),e.id=(i=e.id)!==null&&i!==void 0?i:ot(),e.targetNodeId=o,e.targetTagName=a,e.policy=(l=e.policy)!==null&&l!==void 0?l:this.policy,this.factories.push(e)}freeze(){return this.proto=Object.create(null,this.descriptors),this}addTargetDescriptor(e,r,o){let n=this.descriptors;if(r==="r"||r==="h"||n[r])return;if(!n[e]){let i=e.lastIndexOf("."),l=e.substring(0,i),d=parseInt(e.substring(i+1),10);this.addTargetDescriptor(l,e,d)}let a=Bn[r];if(!a){let i=`_${r}`;Bn[r]=a={get(){var l;return(l=this[i])!==null&&l!==void 0?l:this[i]=this[e].childNodes[o]}}}n[r]=a}createView(e){let r=this.fragment.cloneNode(!0),o=Object.create(this.proto);o.r=r,o.h=e??vs;for(let n of this.nodeIds)Reflect.get(o,n);return new be(r,this.factories,o)}};function yn(t,e,r,o,n,a=!1){let i=r.attributes,l=t.directives;for(let d=0,u=i.length;d<u;++d){let c=i[d],g=c.value,f=nt.parse(g,l),B=null;f===null?a&&(B=new W(Ot(()=>g,t.policy)),O.assignAspect(B,c.name)):B=Qt.aggregate(f,t.policy),B!==null&&(r.removeAttributeNode(c),d--,u--,t.addFactory(B,e,o,n,r.tagName))}}function Bs(t,e,r,o,n){let a=nt.parse(e.textContent,t.directives);if(a===null)return q.node=e.nextSibling,q.index=n+1,q;let i,l=i=e;for(let d=0,u=a.length;d<u;++d){let c=a[d];if(d!==0&&(n++,o=xn(r,n),i=l.parentNode.insertBefore(document.createTextNode(""),l.nextSibling)),D(c))i.textContent=c;else{if(O.assignAspect(c),c instanceof W){let g=document.createComment("");i.parentNode.replaceChild(g,i),i=g}else i.textContent=" ";t.addFactory(c,r,o,n,null)}l=i}return q.index=n+1,q.node=l.nextSibling,q}function Pn(t,e,r){let o=0,n=e.firstChild;for(;n;){let a=ks(t,r,n,o);n=a.node,o=a.index}}function ks(t,e,r,o){let n=xn(e,o);switch(r.nodeType){case 1:yn(t,e,r,n,o),Pn(t,r,n);break;case 3:return Bs(t,r,e,n,o);case 8:{let a=nt.parse(r.data,t.directives);a!==null&&t.addFactory(Qt.aggregate(a),e,n,o,null);break}}return q.index=o+1,q.node=r.nextSibling,q}function Ss(t,e){if(!t||t.nodeType!==8&&t.nodeType!==3)return!1;let r=nt.parse(t.data,e);return r!==null&&(t.nodeType===8||!D(r[0]))}var Sn="TEMPLATE",Qt={compile(t,e,r=re.policy){let o;if(D(t)){o=document.createElement(Sn),o.innerHTML=r.createHTML(t);let i=o.content.firstElementChild;i!==null&&i.tagName===Sn&&(o=i)}else o=t;!o.content.firstChild&&!o.content.lastChild&&o.content.appendChild(document.createComment(""));let n=document.adoptNode(o.content),a=new oo(n,e,r);return yn(a,"",o,"h",0,!0),(Ss(n.firstChild,e)||n.childNodes.length===1&&Object.keys(e).length>0)&&n.insertBefore(document.createComment(""),n.firstChild),Pn(a,n,"r"),q.node=null,a.freeze()},setDefaultStrategy(t){this.compile=t},aggregate(t,e=re.policy){if(t.length===1)return t[0];let r,o=!1,n,a=t.length,i=t.map(u=>D(u)?()=>u:(r=u.sourceAspect||r,o=o||u.dataBinding.isVolatile,n=n||u.dataBinding.policy,u.dataBinding.evaluate)),l=(u,c)=>{let g="";for(let f=0;f<a;++f)g+=i[f](u,c);return g},d=new W($t(l,n??e,o));return O.assignAspect(d,r),d}};var ct=class extends me{bind(e){e.source[this.options]=e.targets[this.targetNodeId]}};O.define(ct);var Zt=t=>new ct(t);var xs=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/,ys=Object.create(null),X=class{constructor(e,r=ys){this.html=e,this.factories=r}createHTML(e){let r=this.factories;for(let o in r)e(r[o]);return this.html}};X.empty=new X("");O.define(X);function Ps(t,e,r,o=O.getForInstance(t)){if(o.aspected){let n=xs.exec(e);n!==null&&O.assignAspect(t,n[2])}return t.createHTML(r)}var dt=class t{constructor(e,r={},o){this.policy=o,this.result=null,this.html=e,this.factories=r}compile(){return this.result===null&&(this.result=Qt.compile(this.html,this.factories,this.policy)),this.result}inline(){return new X(D(this.html)?this.html:this.html.innerHTML,this.factories)}withPolicy(e){if(this.result)throw A.error(w.cannotSetTemplatePolicyAfterCompilation);if(this.policy)throw A.error(w.onlySetTemplatePolicyOnce);return this.policy=e,this}render(e,r,o){let n=this.create(o);return n.bind(e),n.appendTo(r),n}create(e){return this.compile().createView(e)}static create(e,r,o){let n="",a=Object.create(null),i=l=>{var d;let u=(d=l.id)!==null&&d!==void 0?d:l.id=ot();return a[u]=l,u};for(let l=0,d=e.length-1;l<d;++l){let u=e[l],c=r[l],g;if(n+=u,U(c))c=new W($t(c));else if(c instanceof se)c=new W(c);else if(!(g=O.getForInstance(c))){let f=c;c=new W(Ot(()=>f))}n+=Ps(c,u,i,g)}return new t(n+e[e.length-1],a,o)}};R(dt);var z=((t,...e)=>{if(Array.isArray(t)&&Array.isArray(t.raw))return dt.create(t,e);throw A.error(w.directCallToHTMLTagNotAllowed)});z.partial=t=>new X(t);var Nn="slotchange",ut=class extends Ut{observe(e){e.addEventListener(Nn,this)}disconnect(e){e.removeEventListener(Nn,this)}getNodes(e){return e.assignedNodes(this.options)}handleEvent(e){let r=e.currentTarget;this.updateTarget(this.getSource(r),this.computeNodes(r))}};O.define(ut);function pt(t){return D(t)&&(t={property:t}),new ut(t)}function no(t){return t?typeof t=="string"?new X(t):"inline"in t?t.inline():t:X.empty}var de=class{};function $e(t){return z` <slot name="end" ${Zt("end")}>${no(t.end)}</slot> `.inline()}function Re(t){return z` <slot name="start" ${Zt("start")}>${no(t.start)}</slot> `.inline()}function Ee(t,...e){let r=He.locate(t);e.forEach(o=>{Object.getOwnPropertyNames(o.prototype).forEach(a=>{a!=="constructor"&&Object.defineProperty(t.prototype,a,Object.getOwnPropertyDescriptor(o.prototype,a))}),He.locate(o).forEach(a=>r.push(a))})}var T=Object.freeze({prefix:"fluent",shadowRootMode:"open",registry:globalThis.customElements});var Ns=":host([hidden]){display:none}";function Me(t){return`${Ns}:host{display:${t}}`}var ue="var(--colorNeutralForeground1)",er="var(--colorNeutralForeground1Hover)",Fn="var(--colorNeutralForeground1Pressed)";var Be="var(--colorNeutralForeground2)",tr="var(--colorNeutralForeground2Hover)",rr="var(--colorNeutralForeground2Pressed)",wn="var(--colorNeutralForeground2Selected)",gt="var(--colorNeutralForeground2BrandHover)",ht="var(--colorNeutralForeground2BrandPressed)",Tn="var(--colorNeutralForeground2BrandSelected)";var j="var(--colorNeutralForegroundDisabled)";var An="var(--colorCompoundBrandForeground1Hover)";var _e="var(--colorNeutralForegroundOnBrand)";var Cn="var(--colorNeutralBackground1)",or="var(--colorNeutralBackground1Hover)",nr="var(--colorNeutralBackground1Pressed)",Hn="var(--colorNeutralBackground1Selected)";var In="var(--colorSubtleBackground)",ze="var(--colorSubtleBackgroundHover)",ke="var(--colorSubtleBackgroundPressed)",Dn="var(--colorSubtleBackgroundSelected)";var je="var(--colorTransparentBackground)",ft="var(--colorTransparentBackgroundHover)",mt="var(--colorTransparentBackgroundPressed)",Ln="var(--colorTransparentBackgroundSelected)",On="var(--colorNeutralBackgroundDisabled)";var $n="var(--colorBrandBackground)",ar="var(--colorBrandBackgroundHover)",ir="var(--colorBrandBackgroundPressed)",Rn="var(--colorBrandBackgroundSelected)";var sr="var(--colorNeutralStroke1)",Se="var(--colorNeutralStroke1Hover)",lr="var(--colorNeutralStroke1Pressed)";var cr="var(--colorCompoundBrandStroke)";var En="var(--colorNeutralStrokeDisabled)";var ao="var(--colorTransparentStroke)";var Mn="var(--colorStrokeFocus1)",bt="var(--colorStrokeFocus2)";var _n="var(--borderRadiusNone)",dr="var(--borderRadiusSmall)",ur="var(--borderRadiusMedium)",zn="var(--borderRadiusLarge)";var pe="var(--borderRadiusCircular)",pr="var(--fontFamilyBase)";var jn="var(--fontSizeBase200)",Ve="var(--fontSizeBase300)",gr="var(--fontSizeBase400)";var Vn="var(--fontWeightRegular)";var vt="var(--fontWeightSemibold)";var Gn="var(--lineHeightBase200)",xe="var(--lineHeightBase300)",hr="var(--lineHeightBase400)";var Wn="var(--shadow2)",Xn="var(--shadow4)";var fr="var(--strokeWidthThin)",Un="var(--strokeWidthThick)",ge="var(--strokeWidthThicker)";var Kn="var(--spacingHorizontalXS)",mr="var(--spacingHorizontalSNudge)",qn="var(--spacingHorizontalS)",ye="var(--spacingHorizontalMNudge)",Ge="var(--spacingHorizontalM)",Yn="var(--spacingHorizontalL)";var Jn="var(--spacingVerticalXXS)";var io="var(--spacingVerticalSNudge)",br="var(--spacingVerticalS)",Qn="var(--spacingVerticalMNudge)";var Zn="var(--spacingVerticalL)";var ea="var(--durationFaster)";var ta="var(--durationSlow)";var ra="var(--curveDecelerateMax)";var oa="var(--curveEasyEase)";function na(t,e){if("requestIdleCallback"in globalThis)return globalThis.requestIdleCallback(t,e);let r=Date.now();return setTimeout(()=>{t({didTimeout:e?.timeout?Date.now()-r>=e.timeout:!1,timeRemaining:()=>0})},e?.timeout??1)}function aa(t,e,r){let o=r?.shallow??!1,n=r?.timeout??50,a=r?.idleCallback??!1,i=`${o?":scope > ":""}:not(:defined)`,l=d=>{if(t.querySelector(i)===null||d&&d.timeRemaining()<=0){a?na(e,{timeout:n}):e();return}na(l,{timeout:n})};l()}var Bt={submit:"submit",reset:"reset",button:"button"};var ia=`${T.prefix}-button`;var sa={download:"download",href:"href",hreflang:"hreflang",ping:"ping",referrerpolicy:"referrerpolicy",rel:"rel",target:"target",type:"type"},la=`${T.prefix}-anchor-button`;var V=class extends oe{constructor(){super(),this.isMac=navigator.userAgent.includes("Mac"),this.elementInternals=this.attachInternals(),this.internalProxyAnchor=this.createProxyElement(),this.elementInternals.role="link"}connectedCallback(){super.connectedCallback(),this.tabIndex=Number(this.getAttribute("tabindex")??0)<0?-1:0,x.getNotifier(this).subscribe(this),Object.keys(this.$fastController.definition.attributeLookup).forEach(e=>{this.handleChange(this,e)}),this.append(this.internalProxyAnchor)}disconnectedCallback(){super.disconnectedCallback(),x.getNotifier(this).unsubscribe(this)}handleChange(e,r){if(r in sa){let o=this.$fastController.definition.attributeLookup[r]?.attribute;o&&this.handleProxyAttributeChange(o,this[r])}}clickHandler(e){if(e.composedPath()[0]===this.internalProxyAnchor)return e.stopImmediatePropagation(),!0;if(this.href){let r=e.ctrlKey||e.metaKey;this.handleNavigation(r)}return!0}keydownHandler(e){if(this.href&&e.key==="Enter"){let r=this.isMac&&e.metaKey||e.ctrlKey;this.handleNavigation(r);return}return!0}handleNavigation(e){e?window.open(this.href,"_blank"):this.internalProxyAnchor.click()}handleProxyAttributeChange(e,r){r?this.internalProxyAnchor.setAttribute(e,r):this.internalProxyAnchor.removeAttribute(e)}createProxyElement(){let e=this.internalProxyAnchor??document.createElement("a");return e.inert=!0,e}};b([k],V.prototype,"download",void 0);b([k],V.prototype,"href",void 0);b([k],V.prototype,"hreflang",void 0);b([k],V.prototype,"ping",void 0);b([k],V.prototype,"referrerpolicy",void 0);b([k],V.prototype,"rel",void 0);b([k],V.prototype,"target",void 0);b([k],V.prototype,"type",void 0);var so=L`
  ${Me("inline-flex")}

  :host {
    --icon-spacing: ${mr};
    position: relative;
    contain: layout style;
    vertical-align: middle;
    align-items: center;
    box-sizing: border-box;
    justify-content: center;
    text-align: center;
    text-decoration-line: none;
    margin: 0;
    min-height: 32px;
    outline-style: none;
    background-color: ${Cn};
    color: ${ue};
    border: ${fr} solid ${sr};
    padding: 0 ${Ge};
    min-width: 96px;
    border-radius: ${ur};
    font-size: ${Ve};
    font-family: ${pr};
    font-weight: ${vt};
    line-height: ${xe};
    transition-duration: ${ea};
    transition-property: background, border, color;
    transition-timing-function: ${oa};
    cursor: pointer;
    user-select: none;
  }

  .content {
    display: inherit;
  }

  :host(:hover) {
    background-color: ${or};
    color: ${er};
    border-color: ${Se};
  }

  :host(:hover:active) {
    background-color: ${nr};
    border-color: ${lr};
    color: ${Fn};
    outline-style: none;
  }

  :host(:focus-visible) {
    border-color: ${ao};
    outline: ${Un} solid ${ao};
    box-shadow: ${Xn}, 0 0 0 2px ${bt};
  }

  @media screen and (prefers-reduced-motion: reduce) {
    :host {
      transition-duration: 0.01ms;
    }
  }

  ::slotted(svg) {
    font-size: 20px;
    height: 20px;
    width: 20px;
    fill: currentColor;
  }

  ::slotted([slot='start']) {
    margin-inline-end: var(--icon-spacing);
  }

  ::slotted([slot='end']),
  [slot='end'] {
    flex-shrink: 0;
    margin-inline-start: var(--icon-spacing);
  }

  :host([icon-only]) {
    min-width: 32px;
    max-width: 32px;
  }

  :host([size='small']) {
    --icon-spacing: ${Kn};
    min-height: 24px;
    min-width: 64px;
    padding: 0 ${qn};
    border-radius: ${dr};
    font-size: ${jn};
    line-height: ${Gn};
    font-weight: ${Vn};
  }

  :host([size='small'][icon-only]) {
    min-width: 24px;
    max-width: 24px;
  }

  :host([size='large']) {
    min-height: 40px;
    border-radius: ${zn};
    padding: 0 ${Yn};
    font-size: ${gr};
    line-height: ${hr};
  }

  :host([size='large'][icon-only]) {
    min-width: 40px;
    max-width: 40px;
  }

  :host([size='large']) ::slotted(svg) {
    font-size: 24px;
    height: 24px;
    width: 24px;
  }

  :host(:is([shape='circular'], [shape='circular']:focus-visible)) {
    border-radius: ${pe};
  }

  :host(:is([shape='square'], [shape='square']:focus-visible)) {
    border-radius: ${_n};
  }

  :host([appearance='primary']) {
    background-color: ${$n};
    color: ${_e};
    border-color: transparent;
  }

  :host([appearance='primary']:hover) {
    background-color: ${ar};
  }

  :host([appearance='primary']:is(:hover, :hover:active):not(:focus-visible)) {
    border-color: transparent;
  }

  :host([appearance='primary']:is(:hover, :hover:active)) {
    color: ${_e};
  }

  :host([appearance='primary']:hover:active) {
    background-color: ${ir};
  }

  :host([appearance='primary']:focus-visible) {
    border-color: ${_e};
    box-shadow: ${Wn}, 0 0 0 2px ${bt};
  }

  :host([appearance='outline']) {
    background-color: ${je};
  }

  :host([appearance='outline']:hover) {
    background-color: ${ft};
  }

  :host([appearance='outline']:hover:active) {
    background-color: ${mt};
  }

  :host([appearance='subtle']) {
    background-color: ${In};
    color: ${Be};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover) {
    background-color: ${ze};
    color: ${tr};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover:active) {
    background-color: ${ke};
    color: ${rr};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover) ::slotted(svg) {
    fill: ${gt};
  }

  :host([appearance='subtle']:hover:active) ::slotted(svg) {
    fill: ${ht};
  }

  :host([appearance='transparent']) {
    background-color: ${je};
    color: ${Be};
  }

  :host([appearance='transparent']:hover) {
    background-color: ${ft};
    color: ${gt};
  }

  :host([appearance='transparent']:hover:active) {
    background-color: ${mt};
    color: ${ht};
  }

  :host(:is([appearance='transparent'], [appearance='transparent']:is(:hover, :active))) {
    border-color: transparent;
  }
`,vr=L`
  ${so}

  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable])),
  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable]):hover),
  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable]):hover:active) {
    background-color: ${On};
    border-color: ${En};
    color: ${j};
    cursor: not-allowed;
  }

  :host([appearance='primary']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='primary']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    border-color: transparent;
  }

  :host([appearance='outline']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='outline']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    background-color: ${je};
  }

  :host([appearance='subtle']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='subtle']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    background-color: ${je};
    border-color: transparent;
  }

  :host([appearance='transparent']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='transparent']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    border-color: transparent;
    background-color: ${je};
  }

  @media (forced-colors: active) {
    :host {
      background-color: ButtonFace;
      color: ButtonText;
    }

    :host(:is(:hover, :focus-visible)) {
      border-color: Highlight !important;
    }

    :host([appearance='primary']:not(:is(:hover, :focus-visible))) {
      background-color: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }

    :host(
        :is(
            :disabled,
            [disabled],
            [disabled-focusable],
            [appearance]:disabled,
            [appearance][disabled],
            [appearance][disabled-focusable]
          )
      ) {
      background-color: ButtonFace;
      color: GrayText;
      border-color: ButtonText;
    }
  }
`;function lo(t={}){return z`
    <template
      @click="${(e,r)=>e.clickHandler(r.event)}"
      @keypress="${(e,r)=>e.keypressHandler(r.event)}"
    >
      ${Re(t)}
      <span class="content" part="content">
        <slot ${pt("defaultSlottedContent")}></slot>
      </span>
      ${$e(t)}
    </template>
  `}var ca=lo();var da={name:ia,registry:T.registry,styles:vr,template:ca};function Br(t){let e=t.ownerDocument;t?.isConnected&&t?.hasAttribute("autofocus")&&t?.checkVisibility?.({contentVisibilityAuto:!0,visibilityProperty:!0})&&[null,t,e.body,e.documentElement].includes(e.activeElement)&&Z.enqueue(()=>{t.focus()})}var H=class extends oe{disabledChanged(){this.setTabIndex()}disabledFocusableChanged(e,r){this.elementInternals&&(this.elementInternals.ariaDisabled=`${!!r}`)}get form(){return this.elementInternals.form}static{this.formAssociated=!0}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}typeChanged(e,r){r!==Bt.submit&&(this.formSubmissionFallbackControl?.remove(),this.shadowRoot?.querySelector('slot[name="internal"]')?.remove())}clickHandler(e){if(e&&this.disabledFocusable){e.stopImmediatePropagation();return}return this.press(),!0}connectedCallback(){super.connectedCallback(),this.elementInternals.ariaDisabled=`${!!this.disabledFocusable}`,this.setTabIndex(),Br(this)}constructor(){super(),this.disabledFocusable=!1,this.elementInternals=this.attachInternals(),this.elementInternals.role="button"}createAndInsertFormSubmissionFallbackControl(){let e=this.formSubmissionFallbackControlSlot??document.createElement("slot");e.setAttribute("name","internal"),this.shadowRoot?.appendChild(e),this.formSubmissionFallbackControlSlot=e;let r=this.formSubmissionFallbackControl??document.createElement("button");r.style.display="none",r.setAttribute("type","submit"),r.setAttribute("slot","internal"),this.formNoValidate&&r.toggleAttribute("formnovalidate",!0),this.elementInternals.form?.id&&r.setAttribute("form",this.elementInternals.form.id),this.name&&r.setAttribute("name",this.name),this.value&&r.setAttribute("value",this.value),this.formAction&&r.setAttribute("formaction",this.formAction??""),this.formEnctype&&r.setAttribute("formenctype",this.formEnctype??""),this.formMethod&&r.setAttribute("formmethod",this.formMethod??""),this.formTarget&&r.setAttribute("formtarget",this.formTarget??""),this.append(r),this.formSubmissionFallbackControl=r}formDisabledCallback(e){this.disabled=e}keypressHandler(e){if(e&&this.disabledFocusable){e.stopImmediatePropagation();return}if(e.key==="Enter"||e.key===" "){this.click();return}return!0}press(){switch(this.type){case Bt.reset:{this.resetForm();break}case Bt.submit:{this.submitForm();break}}}resetForm(){this.elementInternals.form?.reset()}setTabIndex(){if(this.disabled){this.removeAttribute("tabindex");return}this.tabIndex=Number(this.getAttribute("tabindex")??0)<0?-1:0}submitForm(){if(!(!this.elementInternals.form||this.disabled||this.type!==Bt.submit)){if(!this.name&&!this.formAction&&!this.formEnctype&&!this.formAttribute&&!this.formMethod&&!this.formNoValidate&&!this.formTarget){this.elementInternals.form.requestSubmit();return}try{this.elementInternals.setFormValue(this.value??""),this.elementInternals.form.requestSubmit(this)}catch{this.createAndInsertFormSubmissionFallbackControl(),this.elementInternals.setFormValue(null),this.elementInternals.form.requestSubmit(this.formSubmissionFallbackControl)}}}};b([Ce],H.prototype,"defaultSlottedContent",void 0);b([k({mode:"boolean"})],H.prototype,"disabled",void 0);b([k({attribute:"disabled-focusable",mode:"boolean"})],H.prototype,"disabledFocusable",void 0);b([k({attribute:"formaction"})],H.prototype,"formAction",void 0);b([k({attribute:"form"})],H.prototype,"formAttribute",void 0);b([k({attribute:"formenctype"})],H.prototype,"formEnctype",void 0);b([k({attribute:"formmethod"})],H.prototype,"formMethod",void 0);b([k({attribute:"formnovalidate",mode:"boolean"})],H.prototype,"formNoValidate",void 0);b([k({attribute:"formtarget"})],H.prototype,"formTarget",void 0);b([k],H.prototype,"name",void 0);b([k],H.prototype,"type",void 0);b([k],H.prototype,"value",void 0);var Pe=class extends H{};Ee(Pe,de);var Fu=CSS.supports("anchor-name: --a"),wu="anchor"in HTMLElement.prototype,co=CSS.supports("selector(:state(g))");var ua=new Map;function S(t){return ua.get(t)??ua.set(t,co?`:state(${t})`:`[state--${t}]`).get(t)}function We(t,e,r){if(!(!e||!t)){if(!co){t.shadowRoot.host.toggleAttribute(`state--${e}`,r);return}if(r??!t.states.has(e)){t.states.add(e);return}t.states.delete(e)}}var uo=new WeakMap;function Fs(t,e){if(!t||!e)return!1;if(uo.has(t))return uo.get(t).has(e);let r=new Set(Object.values(t));return uo.set(t,r),r.has(e)}function pa(t,e="",r="",o,n=""){We(t,`${n}${e}`,!1),(!o||Fs(o,r))&&We(t,`${n}${r}`,!0)}var Iu=S("active"),Du=S("bad-input"),Lu=S("checked"),Ou=S("custom-error"),$u=S("description"),Ru=S("disabled");var Eu=S("error"),Mu=S("flip-block"),_u=S("focus-visible"),zu=S("has-message"),ju=S("indeterminate"),Vu=S("multiple"),Gu=S("open"),Wu=S("pattern-mismatch"),Xu=S("placeholder-shown"),N=S("pressed"),Uu=S("range-overflow"),Ku=S("range-underflow"),qu=S("required"),Yu=S("selected"),Ju=S("step-mismatch"),Qu=S("submenu"),Zu=S("too-long"),ep=S("too-short"),tp=S("type-mismatch"),rp=S("user-invalid"),op=S("valid"),np=S("value-missing");var ga={horizontal:"horizontal",vertical:"vertical"};var ws=0;function kt(t="id-"){let e=`${t}${ws++}`;return document.getElementById(e)?kt(t):e}var ha=L`
  ${so}

  ::slotted(a) {
    position: absolute;
    inset: 0;
  }

  @media (forced-colors: active) {
    :host {
      border-color: LinkText;
      color: LinkText;
    }
  }
`;function Ts(t={}){return z`
    <template
      @click="${(e,r)=>e.clickHandler(r.event)}"
      @keydown="${(e,r)=>e.keydownHandler(r.event)}"
    >
      ${Re(t)}
      <span class="content" part="content">
        <slot></slot>
      </span>
      ${$e(t)}
    </template>
  `}var fa=Ts();var ma={name:la,registry:T.registry,styles:ha,template:fa};var St=class extends V{};Ee(St,de);var Xe={INFERRED_ROLE:"data-fg-ir",ITEM:"data-fg-item",AUTHOR_TABINDEX:"data-fg-ati",SEGMENT:"data-fg-seg",SEGMENT_START:"data-fg-segs"},ne={TOOLBAR:"toolbar",TABLIST:"tablist",RADIOGROUP:"radiogroup",LISTBOX:"listbox",MENU:"menu",MENUBAR:"menubar",NONE:"none"},yp=[ne.TOOLBAR,ne.TABLIST,ne.RADIOGROUP,ne.LISTBOX,ne.MENU,ne.MENUBAR,ne.NONE];function kr(t,e){return t.contains(e)}function ba(){return"focusgroup"in(globalThis?.HTMLElement?.prototype??{})||"focusGroup"in(globalThis?.HTMLElement?.prototype??{})}function va(t,e,r){let o="forward",n="backward",a="block",i="inline";if(As(t.composedPath()[0]))return t.key==="Tab"?t.shiftKey?n:o:null;if(t.shiftKey||t.ctrlKey||t.metaKey)return null;let{writingMode:l,direction:d}=window.getComputedStyle(e),u=!l.startsWith("horizontal-"),c=d==="rtl",g=u?a:i,f=u?i:a,B=u?l.endsWith("-rl")!==c:c,P=u&&c,$={ArrowUp:{axis:f,dir:P?o:n},ArrowDown:{axis:f,dir:P?n:o},ArrowLeft:{axis:g,dir:B?o:n},ArrowRight:{axis:g,dir:B?n:o},Home:{dir:"start"},End:{dir:"end"}}[t.key];return!$||r&&$.axis&&$.axis!==r?null:$.dir}function As(t){return t?.nodeType===Node.ELEMENT_NODE&&(["INPUT","TEXTAREA","SELECT"].includes(t.nodeName)&&!["checkbox","radio"].includes(t.getAttribute("type"))||t.isContentEditable||["AUDIO","VIDEO"].includes(t.nodeName)&&t.hasAttribute("controls")||["IFRAME","OBJECT"].includes(t.nodeName))}globalThis.__FOCUSGROUP_POLYFILL__??={o:new Set,b:!1};var Ba=globalThis.__FOCUSGROUP_POLYFILL__;var Cs=Ba.o;function Sr(){for(let t of Cs)t.takeRecords()}var po=class{#t;#e;#n=null;#p=void 0;#c=!1;#s=!0;#o;#r=null;#a=!1;#l=null;#g=new AbortController;#d;#u;constructor(t,e,r={}){if(ba()||!t)return;this.#t=t,this.#e=e,this.#d=r.decorateOwner,this.#u=r.decorateItem,this.#h(r.definition),this.#d?.(this.#t,this.#n),this.#f();let o={signal:this.#g.signal};this.#t.addEventListener("keydown",this.#B.bind(this),o),this.#t.addEventListener("focusin",this.#k.bind(this),o),this.#t.addEventListener("focusout",this.#S.bind(this),o)}disconnect(){this.#i(),this.#g.abort(),this.#e?.disconnect?.(),this.#t=null}update(t={}){if(this.#t){if(t.definition!==void 0&&(this.#h(t.definition),this.#d?.(this.#t,this.#n)),t.authorTabindexChanges)for(let e of t.authorTabindexChanges)e.setAttribute(Xe.AUTHOR_TABINDEX,e.getAttribute("tabindex")??"none");this.#m(),this.#f()}}#h(t){this.#n=t?.behavior??null,this.#c=t?.wrap??!1,this.#p=t?.axis,this.#s=t?.memory??!0,this.#s||(this.#r=null)}#f(){if(!this.#n||this.#n===ne.NONE){this.#m();return}this.#e.decorate?.();for(let{element:e,segmentBoundary:r}of this.#e.items())this.#u?.(e,this.#n),e.setAttribute(Xe.AUTHOR_TABINDEX,e.getAttribute("tabindex")??"none"),e.tabIndex=r?0:-1;(!this.#r?.isConnected||!(this.#e.isItem?.(this.#r)??this.#e.contains(this.#r)))&&(this.#r=null);let t=this.#r??this.#e.start??this.#e.first?.()??null;t&&(t.tabIndex=0,this.#o=t,this.#i(),this.#b(t)),this.#e.flush?.()}#m(){this.#i();let t=!1;for(let{element:e}of this.#e.items()){t=!0,this.#u?.(e,null);let r=e.getAttribute(Xe.AUTHOR_TABINDEX);r&&(r==="none"?e.removeAttribute("tabindex"):e.setAttribute("tabindex",r),e.removeAttribute(Xe.AUTHOR_TABINDEX))}this.#e.undecorate?.(),t&&this.#e.flush?.()}#B(t){let e=t.composedPath()[0];if(t.defaultPrevented||e===this.#t||!this.#e.contains(e))return;let r;switch(va(t,e,this.#p)){case"start":r=this.#e.first();break;case"end":r=this.#e.last();break;case"forward":r=this.#e.next(e),!r&&this.#c&&(r=this.#e.first());break;case"backward":r=this.#e.previous(e),!r&&this.#c&&(r=this.#e.last());break}r&&r!==e&&(this.#v(e,r,!0),this.#r=r,t.preventDefault())}#k(t){let e=t.composedPath()[0];if(e===this.#t&&this.#a&&(!t.relatedTarget||!kr(this.#t,t.relatedTarget))){let o=this.#r||this.#o;this.#i(),o&&o.focus(),t.stopPropagation();return}if(!this.#e.contains(e))return;this.#a&&this.#i();let r=this.#r;if(this.#r=e,r!==e&&e.tabIndex<0){let o=r??this.#o;o&&this.#v(o,e)}}#S(t){if(!t.relatedTarget||!kr(this.#t,t.relatedTarget)){let o=this.#s?this.#r||this.#o:this.#o;o&&this.#b(o)}if(t.relatedTarget&&kr(this.#t,t.relatedTarget)||this.#s||!this.#o)return;let e=this.#r;this.#r=null;let r=this.#e.start??this.#e.first?.()??null;if(e!==this.#o||r!==this.#o){for(let{element:o,segmentBoundary:n}of this.#e.items())o.tabIndex=n?0:-1;r&&(r.tabIndex=0,this.#o=r),this.#e.flush?.()}}#b(t){let e=(t.assignedSlot??t).getRootNode(),r=e instanceof ShadowRoot&&e.host.hasAttribute(Xe.AUTHOR_TABINDEX);this.#a||!r||(this.#l=this.#t.getAttribute("tabindex"),this.#t.tabIndex=0,this.#a=!0,Sr())}#i(){this.#a&&(this.#l!==null?this.#t.setAttribute("tabindex",this.#l):this.#t.removeAttribute("tabindex"),this.#a=!1,this.#l=null,this.#e.flush?.(),Sr())}#v(t,e,r=!1){e.tabIndex=0,r&&e.focus(),t.tabIndex=this.#e.sameSegment?.(t,e)??!0?-1:0,this.#i(),Sr()}};var xr=class{constructor(e,r){this.getItems=e,this.getStart=r}get start(){return this.getStart?.()??null}first(){return this.getItems()[0]??null}last(){let e=this.getItems();return e[e.length-1]??null}next(e){let r=this.getItems(),o=r.indexOf(e);return o===-1?null:r[o+1]??null}previous(e){let r=this.getItems(),o=r.indexOf(e);return o<=0?null:r[o-1]??null}*items(){for(let e of this.getItems())yield{element:e}}contains(e){return this.getItems().includes(e)}};function Ue(t,e="-tab"){return t?.nodeType!==Node.ELEMENT_NODE?!1:t.tagName.toLowerCase().endsWith(e)}var ka=`${T.prefix}-tab`;var Sa=L`
  ${Me("inline-flex")}

  :host {
    position: relative;
    flex-direction: row;
    align-items: center;
    cursor: pointer;
    box-sizing: border-box;
    justify-content: center;
    line-height: ${xe};
    font-family: ${pr};
    font-size: ${Ve};
    color: ${Be};
    fill: currentcolor;
    grid-row: 1;
    padding: ${Ge} ${ye};
    border-radius: ${ur};
    gap: 4px;
  }

  :host .tab-content {
    display: inline-flex;
    flex-direction: column;
    padding: 0 2px;
    grid-column: 3;
  }

  :host([aria-selected='true']) {
    color: ${ue};
    font-weight: ${vt};
  }

  /* adds hidden textContent to prevent shifting ui on bold / unbolding of text */
  :host .tab-content::after {
    content: var(--textContent);
    visibility: hidden;
    height: 0;
    line-height: ${xe};
    font-weight: ${vt};
  }

  :host([aria-selected='true'])::after {
    background-color: ${cr};
    border-radius: ${pe};
    content: '';
    inset: 0;
    position: absolute;
    z-index: 2;
  }

  :host([aria-selected='false']:hover)::after {
    background-color: ${Se};
    border-radius: ${pe};
    content: '';
    inset: 0;
    position: absolute;
    z-index: 1;
  }

  /*
   * TODO: Remove '(text-size-adjust: auto)' after this bug is fixed:
   * https://bugs.webkit.org/show_bug.cgi?id=298646
   * Also remove the same trick from tablist.styles.ts.
   * Using '@supports (text-size-adjust: auto)' here to exclude Safari 26 from
   * using CSS Anchor Positioning here because it crashes.
   */
  @supports (anchor-name: --a) and (text-size-adjust: auto) {
    :host([aria-selected='true'])::after {
      background-color: transparent;
    }

    :host([aria-selected='true']:hover)::after {
      background-color: ${Se};
    }
  }

  :host([aria-selected='true'][disabled])::after {
    background-color: ${j};
  }

  ::slotted([slot='start']) {
    grid-column: 2;
  }

  ::slotted([slot='end']) {
    grid-column: -1;
  }

  ::slotted([slot='start']),
  ::slotted([slot='end']) {
    display: flex;
  }
  :host([disabled]) {
    cursor: not-allowed;
    fill: ${j};
    color: ${j};
    pointer-events: none;
  }

  :host([disabled]:hover)::after {
    background-color: unset;
  }

  :host(:focus) {
    outline: none;
  }

  :host(:focus-visible) {
    border-radius: ${dr};
    box-shadow: 0 0 0 3px ${bt};
    outline: 1px solid ${Mn};
  }

  @media (forced-colors: active) {
    :host([aria-selected='true'])::after {
      background-color: Highlight;
    }
  }
`;function Hs(t={}){return z`
    <template>
      ${Re(t)}
      <span class="tab-content"><slot></slot></span>
      ${$e(t)}
    </template>
  `}var xa=Hs({});var ya={name:ka,registry:T.registry,styles:Sa,template:xa};var Ke=class extends oe{disabledChanged(e,r){this.setDisabledSideEffect(r)}constructor(){super(),this.elementInternals=this.attachInternals(),this.elementInternals.role="tab"}connectedCallback(){super.connectedCallback(),this.slot||="tab",this.role??="tab",this.setDisabledSideEffect(this.disabled),this.styles&&this.$fastController.removeStyles(this.styles),this.styles=L`
      :host {
        --textContent: '${this.textContent}';
      }
    `,this.$fastController.addStyles(this.styles),Br(this)}setDisabledSideEffect(e){e?this.setAttribute("aria-disabled","true"):this.removeAttribute("aria-disabled"),this.tabIndex=e&&this.getAttribute("aria-selected")!=="true"?-1:0}};b([k({mode:"boolean"})],Ke.prototype,"disabled",void 0);Ee(Ke,de);var xt=ga,Pa=`${T.prefix}-tablist`;var Na=L`
  ${Me("flex")}

  :host {
    --tabPaddingInline: ${ye};
    --tabPaddingBlock: ${Ge};
    --tabIndicatorInsetInline: var(--tabPaddingInline);
    --tabIndicatorInsetBlock: 0;
    box-sizing: border-box;
    color: ${Be};
    flex-direction: row;
    position: relative;
  }

  :host([size='small']) {
    --tabPaddingBlock: ${io};
    --tabPaddingInline: ${mr};
  }

  :host([size='large']) {
    --tabPaddingBlock: ${Zn};
    --tabPaddingInline: ${ye};
  }

  :host([orientation='vertical']) {
    --tabPaddingBlock: ${br};
    --tabIndicatorInsetBlock: ${br};
    --_col-start-width: 0px;
    display: grid;
    grid-template-columns: ${ye} var(--_col-start-width) 1fr auto ${ye};
  }

  :host(:has([slot='start'])) {
    --_col-start-width: 24px;
  }

  @scope {
    :scope:has([slot='start']) {
      --_col-start-width: 24px;
    }
  }

  :host([orientation='vertical'][size='small']) {
    --tabPaddingBlock: ${Jn};
    --tabIndicatorInsetBlock: ${io};
  }

  :host([orientation='vertical'][size='large']) {
    --tabPaddingBlock: ${br};
    --tabIndicatorInsetBlock: ${Qn};
  }

  ::slotted([slot='tab']) {
    padding-inline: var(--tabPaddingInline);
    padding-block: var(--tabPaddingBlock);
  }

  :host([orientation='vertical']) ::slotted([role='tab']) {
    justify-content: flex-start;
    display: grid;
    gap: 0;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    grid-row: unset;
    padding-inline: 0;
  }

  :host ::slotted([slot='tab'])::after {
    height: ${ge};
    margin-block-start: auto;
  }

  :host([orientation='vertical']) ::slotted([slot='tab'])::after {
    width: ${ge};
    height: unset;
    margin-block-start: unset;
  }

  /* ::before adds a secondary indicator placeholder that appears right after click on the active tab */
  :host ::slotted([slot='tab'])::before {
    height: ${ge};
    border-radius: ${pe};
    content: '';
    inset-inline: var(--tabIndicatorInsetInline);
    inset-block: var(--tabIndicatorInsetBlock);
    position: absolute;
    margin-top: auto;
  }

  :host ::slotted([slot='tab'])::before {
    inset-inline: var(--tabIndicatorInsetInline);
    inset-block: var(--tabIndicatorInsetBlock);
  }

  :host ::slotted([slot='tab'][aria-selected='true'])::before {
    background-color: ${j};
  }

  :host ::slotted([slot='tab'][aria-selected='false']:hover)::after {
    height: ${ge};
    margin-block-start: auto;
    transform-origin: left;
  }

  :host([orientation='vertical']) ::slotted([slot='tab'])::before,
  :host([orientation='vertical']) ::slotted([slot='tab'][aria-selected='false']:hover)::after {
    height: unset;
    width: ${ge};
    margin-inline-end: auto;
    transform-origin: top;
  }

  :host([size='small']) ::slotted([slot='tab']) {
    font-size: ${Ve};
    line-height: ${xe};
  }

  :host([size='large']) ::slotted([slot='tab']) {
    font-size: ${gr};
    line-height: ${hr};
  }

  /* horizontal spacing for indicator */
  :host ::slotted([slot='tab'])::after,
  :host ::slotted([slot='tab'])::before,
  :host ::slotted([slot='tab']:hover)::after {
    inset-inline: var(--tabIndicatorInsetInline);
  }

  :host([orientation='vertical']) ::slotted([slot='tab'])::after,
  :host([orientation='vertical']) ::slotted([slot='tab'])::before,
  :host([orientation='vertical']) ::slotted([slot='tab']:hover)::after {
    inset-inline: 0;
    inset-block: var(--tabIndicatorInsetBlock);
  }

  /* disabled styles */
  :host([disabled]) {
    cursor: not-allowed;
    color: ${j};
  }

  :host([disabled]) ::slotted([slot='tab']) {
    pointer-events: none;
    cursor: not-allowed;
    color: ${j};
  }

  :host([disabled]) ::slotted([slot='tab']:after) {
    background-color: ${j};
  }

  :host([disabled]) ::slotted([slot='tab'][aria-selected='true'])::after {
    background-color: ${j};
  }

  :host([disabled]) ::slotted([slot='tab']:hover):before {
    content: unset;
  }

  :host([appearance='subtle']) ::slotted([slot='tab']:hover) {
    background-color: ${ze};
    color: ${er};
    fill: ${An};
  }

  :host([appearance='subtle']) ::slotted([slot='tab']:active) {
    background-color: ${ke};
    fill: ${ke};
    color: ${ue};
  }

  /*
   * TODO: Remove '(text-size-adjust: auto)' after this bug is fixed:
   * https://bugs.webkit.org/show_bug.cgi?id=298646
   * Also remove the same trick from tab.styles.ts.
   * Using '@supports (text-size-adjust: auto)' here to exclude Safari 26.0 from
   * using CSS Anchor Positioning here because it crashes.
   */
  @supports (anchor-name: --a) and (text-size-adjust: auto) {
    ::slotted([slot='tab'][aria-selected='true']) {
      anchor-name: --tab;
    }

    :host::after {
      background-color: ${cr};
      content: '';
      inline-size: 100%;
      inset-block: auto anchor(end);
      inset-inline: anchor(center) auto;
      position: fixed;
      position-anchor: --tab;
      transform: translateX(-50%);
      transition-property: inset-inline, width;
      transition-duration: ${ta};
      transition-timing-function: ${ra};
      z-index: 3;

      /* These styles should be in sync with tab.styles.ts’s :host::after */
      border-radius: ${pe};
      width: calc(anchor-size() - var(--tabIndicatorInsetInline) * 2);
      height: ${ge};
    }

    :host(:dir(rtl))::after {
      transform: translateX(50%);
    }

    :host([orientation='vertical'])::after {
      inset-block: anchor(center) auto;
      inset-inline: anchor(start) auto;
      transform: translateY(-50%);
      transition-property: inset-block, height;

      /* These styles should be in sync with #vertical-tab-highlight above */
      width: ${ge};
      height: calc(anchor-size() - var(--tabIndicatorInsetBlock) * 2);
    }

    :host([disabled])::after {
      background-color: ${j};
    }
  }
`;var Fa=z`
  <template
    @click="${(t,e)=>t.handleClick(e.event)}"
    @focusin="${(t,e)=>t.handleFocusIn(e.event)}"
  >
    <slot name="tab" ${pt("slottedTabs")}></slot>
  </template>
`;var wa={name:Pa,registry:T.registry,styles:Na,template:Fa};var ae=class extends oe{disabledChanged(e,r){this.elementInternals&&We(this.elementInternals,"disabled",r),this.setTabs({forceDisabled:!0})}orientationChanged(e,r){this.elementInternals&&(this.elementInternals.ariaOrientation=r??xt.horizontal,pa(this.elementInternals,e,r,xt)),this.setTabs()}activeidChanged(e,r){this.tabs?.length>0&&this.changeTab(e,r)}slottedTabsChanged(e,r){this.tabs=r?.filter(o=>Ue(o))??[]}tabsChanged(e,r){this.tabs?.length>0&&this.setTabs({connectToPanel:!0})}setTabs({connectToPanel:e=!1,forceDisabled:r=!1}={}){if(!this.tabs)return;let o=this.getRootNode(),n="";for(let a of this.tabs){if(a.slot!=="tab")continue;a.id||=kt("tab-"),r?a.disabled=this.disabled:a.disabled=a.disabled||this.disabled,!n&&!a.disabled&&(n=a.id);let i=this.activeid===a.id;if(a.toggleAttribute("focusgroupstart",i),a.setAttribute("aria-selected",i.toString()),e){let l=a.getAttribute("aria-controls")??"",d=o.getElementById(l);l&&d&&(d.role??="tabpanel",d.hidden=this.activeid!==a.id,this.tabPanelMap.set(a,d))}}this.disabled||(this.activeid?this.changeTab(void 0,this.activeid):n&&(this.activeid=n))}handleFocusIn(e){let r=e.target;!Ue(r)||r.disabled||(this.activeid=r.id)}handleClick(e){if(e.isTrusted)return;let r=e.target;!Ue(r)||r.disabled||(this.activeid=r.id)}changeTab(e,r){let o=this.getRootNode(),n=e?o.getElementById(e):null,a=o.getElementById(r);if(!Ue(a)||a.disabled||!this.contains(a))return;if(n){n.setAttribute("aria-selected","false"),Ue(n)&&n.disabled&&(n.tabIndex=-1);let l=this.tabPanelMap.get(n);l&&(l.hidden=!0)}a.setAttribute("aria-selected","true");let i=this.tabPanelMap.get(a);i&&(i.hidden=!1),this.activetab=a,this.change()}constructor(){super(),this.elementInternals=this.attachInternals(),this.disabled=!1,this.orientation=xt.horizontal,this.tabs=[],this.tabPanelMap=new WeakMap,this.change=()=>{this.$emit("change",this.activetab)},this.elementInternals.role="tablist",this.elementInternals.ariaOrientation=this.orientation??xt.horizontal}connectedCallback(){super.connectedCallback(),this.role??="tablist",this.hasAttribute("focusgroup")||this.setAttribute("focusgroup","tablist inline block"),aa(this,()=>{this.setTabs()},{shallow:!0})}};b([k({mode:"boolean"})],ae.prototype,"disabled",void 0);b([k],ae.prototype,"orientation",void 0);b([k],ae.prototype,"activeid",void 0);b([Ce],ae.prototype,"slottedTabs",void 0);b([Ce],ae.prototype,"tabs",void 0);var yr=class extends ae{disconnectedCallback(){this.fg?.disconnect(),super.disconnectedCallback()}tabsChanged(e,r){super.tabsChanged(e,r),this.fgItems??=new xr(()=>this.tabs?.filter(o=>(o.getAttribute("aria-selected")==="true"||!o.disabled)&&!o.hidden)??[],()=>this.activetab??null),this.fg?this.fg.update():this.fg=new po(this,this.fgItems,{definition:{behavior:"tablist",axis:void 0,memory:!1,wrap:!0}})}};var Is="adoptedStyleSheets"in document,Ds="CSSScopeRule"in window,Ta=new WeakMap,Aa=new Map,Pt=new WeakMap,go=new WeakMap,yt=new CSSStyleSheet;function Pr(t,e=document){if(!(!e||!Es(e))){if(!Is||e instanceof HTMLElement&&!e.shadowRoot&&!Ds){let r=e===document?document.documentElement:e;Vs(t,r);return}[document,document.documentElement,document.body].includes(e)?Ms(t):_s(t,e)}}var Ls=/^[a-zA-Z_-][a-zA-Z0-9_-]*$/;function Os(t){return Ls.test(t)?t:""}var $s=/(;|{|}|\/\*|\*\/|@import|url\s*\(|expression\s*\(|javascript:)/i;function Rs(t){return $s.test(t)?"":t}function ho(t){let e=Ta.get(t);return e===void 0&&(e=Object.keys(t).reduce((r,o)=>{let n=Os(o),a=Rs(t[o].toString());return n&&a?`${r}--${n}:${a};`:r},""),Ta.set(t,e)),e}function Es(t){return[document,document.documentElement].includes(t)||t instanceof HTMLElement&&!!t.closest("body")}function Ms(t){if(t===null){document.adoptedStyleSheets.includes(yt)&&yt.replaceSync("");return}yt.replaceSync(`
    html {
      ${ho(t)}
    }
  `),document.adoptedStyleSheets.includes(yt)||document.adoptedStyleSheets.push(yt)}function _s(t,e){if(t===null){e.shadowRoot&&Pt.has(e)?Pt.get(e).replaceSync(""):(delete e.dataset.fluentTheme,Ca(e));return}e.shadowRoot?zs(e).replaceSync(`
      :host {
        ${ho(t)}
      }
    `):(e.dataset.fluentTheme=js(ho(t)),Ca(e))}function zs(t){if(!Pt.has(t)){let e=new CSSStyleSheet;Pt.set(t,e),t.shadowRoot?.adoptedStyleSheets.push(e)}return Pt.get(t)}function js(t){let e=Aa.get(t);if(e===void 0){e=kt("fluent-theme-");let r=new CSSStyleSheet;Aa.set(t,e),r.replaceSync(`
      @scope ([data-fluent-theme="${e}"]) {
        :scope {
          ${t}
        }
      }
    `),document.adoptedStyleSheets.push(r)}return e}function Vs(t,e){let r;if(t===null){if(!go.has(e))return;r=go.get(e)}else go.set(e,t),r=t;for(let[o,n]of Object.entries(r))t===null?e.style.removeProperty(`--${o}`):e.style.setProperty(`--${o}`,n.toString())}var{userAgent:Gs}=navigator,Ws=/\bAppleWebKit\/[\d+\.]+\b/.test(Gs);function Ca(t){if(!Ws)return;let e="visibility",r="hidden",o=t.style.getPropertyValue(e);t.style.setProperty(e,r),Z.process(),t.style.setProperty(e,o)}var Ha=`${T.prefix}-toggle-button`;var Ia=L`
  ${vr}

  :host(${N}) {
    border-color: ${sr};
    background-color: ${Hn};
    color: ${ue};
    border-width: ${fr};
  }

  :host(${N}:hover) {
    border-color: ${Se};
    background-color: ${or};
  }

  :host(${N}:active) {
    border-color: ${lr};
    background-color: ${nr};
  }

  :host(${N}[appearance='primary']:not(:focus-visible)) {
    border-color: transparent;
  }

  :host(${N}[appearance='primary']) {
    background-color: ${Rn};
    color: ${_e};
  }

  :host(${N}[appearance='primary']:hover) {
    background-color: ${ar};
  }

  :host(${N}[appearance='primary']:active) {
    background-color: ${ir};
  }

  :host(${N}[appearance='subtle']) {
    border-color: transparent;
    background-color: ${Dn};
    color: ${wn};
  }

  :host(${N}[appearance='subtle']:hover) {
    background-color: ${ze};
    color: ${tr};
  }

  :host(${N}[appearance='subtle']:active) {
    background-color: ${ke};
    color: ${rr};
  }

  :host(${N}[appearance='outline']),
  :host(${N}[appearance='transparent']) {
    background-color: ${Ln};
  }

  :host(${N}[appearance='outline']:hover),
  :host(${N}[appearance='transparent']:hover) {
    background-color: ${ft};
  }

  :host(${N}[appearance='outline']:active),
  :host(${N}[appearance='transparent']:active) {
    background-color: ${mt};
  }

  :host(${N}[appearance='transparent']) {
    border-color: transparent;
    color: ${Tn};
  }

  :host(${N}[appearance='transparent']:hover) {
    color: ${gt};
  }

  :host(${N}[appearance='transparent']:active) {
    color: ${ht};
  }

  @media (forced-colors: active) {
    :host(${N}),
    :host(
        ${N}:is([appearance='primary'], [appearance='subtle'], [appearance='outline'], [appearance='transparent'])
      ) {
      background: SelectedItem;
    }

    :host(${N}[appearance='primary']) {
      color: SelectedItemText;
    }
  }
`;var Da=lo();var La={name:Ha,registry:T.registry,styles:Ia,template:Da};var qe=class extends Pe{pressedChanged(){this.setPressedState()}mixedChanged(){this.setPressedState()}press(){this.pressed=!this.pressed}connectedCallback(){super.connectedCallback(),this.setPressedState()}setPressedState(){this.elementInternals&&(this.elementInternals.ariaPressed=`${this.mixed?"mixed":!!this.pressed}`,We(this.elementInternals,"pressed",!!this.pressed||!!this.mixed))}};b([k({mode:"boolean"})],qe.prototype,"pressed",void 0);b([k({mode:"boolean"})],qe.prototype,"mixed",void 0);Pe.define(da);St.define(ma);qe.define(La);yr.define(wa);Ke.define(ya);var s={2:"#050505",4:"#0a0a0a",6:"#0f0f0f",8:"#141414",10:"#1a1a1a",12:"#1f1f1f",14:"#242424",16:"#292929",18:"#2e2e2e",20:"#333333",22:"#383838",24:"#3d3d3d",26:"#424242",28:"#474747",30:"#4d4d4d",32:"#525252",34:"#575757",36:"#5c5c5c",38:"#616161",40:"#666666",42:"#6b6b6b",44:"#707070",46:"#757575",48:"#7a7a7a",50:"#808080",52:"#858585",54:"#8a8a8a",56:"#8f8f8f",58:"#949494",60:"#999999",62:"#9e9e9e",64:"#a3a3a3",66:"#a8a8a8",68:"#adadad",70:"#b3b3b3",72:"#b8b8b8",74:"#bdbdbd",76:"#c2c2c2",78:"#c7c7c7",80:"#cccccc",82:"#d1d1d1",84:"#d6d6d6",86:"#dbdbdb",88:"#e0e0e0",90:"#e6e6e6",92:"#ebebeb",94:"#f0f0f0",96:"#f5f5f5",98:"#fafafa",99:"#fcfcfc"},C={5:"rgba(255, 255, 255, 0.05)",10:"rgba(255, 255, 255, 0.1)",20:"rgba(255, 255, 255, 0.2)",30:"rgba(255, 255, 255, 0.3)",40:"rgba(255, 255, 255, 0.4)",50:"rgba(255, 255, 255, 0.5)",60:"rgba(255, 255, 255, 0.6)",70:"rgba(255, 255, 255, 0.7)",80:"rgba(255, 255, 255, 0.8)",90:"rgba(255, 255, 255, 0.9)"},_={5:"rgba(0, 0, 0, 0.05)",10:"rgba(0, 0, 0, 0.1)",20:"rgba(0, 0, 0, 0.2)",30:"rgba(0, 0, 0, 0.3)",40:"rgba(0, 0, 0, 0.4)",50:"rgba(0, 0, 0, 0.5)",60:"rgba(0, 0, 0, 0.6)",70:"rgba(0, 0, 0, 0.7)",80:"rgba(0, 0, 0, 0.8)",90:"rgba(0, 0, 0, 0.9)"},Oa={5:"rgba(26, 26, 26, 0.05)",10:"rgba(26, 26, 26, 0.1)",20:"rgba(26, 26, 26, 0.2)",30:"rgba(26, 26, 26, 0.3)",40:"rgba(26, 26, 26, 0.4)",50:"rgba(26, 26, 26, 0.5)",60:"rgba(26, 26, 26, 0.6)",70:"rgba(26, 26, 26, 0.7)",80:"rgba(26, 26, 26, 0.8)",90:"rgba(26, 26, 26, 0.9)"},$a={5:"rgba(31, 31, 31, 0.05)",10:"rgba(31, 31, 31, 0.1)",20:"rgba(31, 31, 31, 0.2)",30:"rgba(31, 31, 31, 0.3)",40:"rgba(31, 31, 31, 0.4)",50:"rgba(31, 31, 31, 0.5)",60:"rgba(31, 31, 31, 0.6)",70:"rgba(31, 31, 31, 0.7)",80:"rgba(31, 31, 31, 0.8)",90:"rgba(31, 31, 31, 0.9)"},fo={5:"rgba(36, 36, 36, 0.05)",10:"rgba(36, 36, 36, 0.1)",20:"rgba(36, 36, 36, 0.2)",30:"rgba(36, 36, 36, 0.3)",40:"rgba(36, 36, 36, 0.4)",50:"rgba(36, 36, 36, 0.5)",60:"rgba(36, 36, 36, 0.6)",70:"rgba(36, 36, 36, 0.7)",80:"rgba(36, 36, 36, 0.8)",90:"rgba(36, 36, 36, 0.9)"},h="#ffffff",Ye="#000000";var Ra={shade50:"#130204",shade40:"#230308",shade30:"#420610",shade20:"#590815",shade10:"#690a19",primary:"#750b1c",tint10:"#861b2c",tint20:"#962f3f",tint30:"#ac4f5e",tint40:"#d69ca5",tint50:"#e9c7cd",tint60:"#f9f0f2"};var mo={shade50:"#200205",shade40:"#3b0509",shade30:"#6e0811",shade20:"#960b18",shade10:"#b10e1c",primary:"#c50f1f",tint10:"#cc2635",tint20:"#d33f4c",tint30:"#dc626d",tint40:"#eeacb2",tint50:"#f6d1d5",tint60:"#fdf3f4"},Ea={shade50:"#210809",shade40:"#3f1011",shade30:"#751d1f",shade20:"#9f282b",shade10:"#bc2f32",primary:"#d13438",tint10:"#d7494c",tint20:"#dc5e62",tint30:"#e37d80",tint40:"#f1bbbc",tint50:"#f8dadb",tint60:"#fdf6f6"},Ma={shade50:"#230900",shade40:"#411200",shade30:"#7a2101",shade20:"#a62d01",shade10:"#c43501",primary:"#da3b01",tint10:"#de501c",tint20:"#e36537",tint30:"#e9835e",tint40:"#f4bfab",tint50:"#f9dcd1",tint60:"#fdf6f3"};var _a={shade50:"#200d03",shade40:"#3d1805",shade30:"#712d09",shade20:"#9a3d0c",shade10:"#b6480e",primary:"#ca5010",tint10:"#d06228",tint20:"#d77440",tint30:"#df8e64",tint40:"#efc4ad",tint50:"#f7dfd2",tint60:"#fdf7f4"},za={shade50:"#271002",shade40:"#4a1e04",shade30:"#8a3707",shade20:"#bc4b09",shade10:"#de590b",primary:"#f7630c",tint10:"#f87528",tint20:"#f98845",tint30:"#faa06b",tint40:"#fdcfb4",tint50:"#fee5d7",tint60:"#fff9f5"},ja={shade50:"#291600",shade40:"#4d2a00",shade30:"#8f4e00",shade20:"#c26a00",shade10:"#e67e00",primary:"#ff8c00",tint10:"#ff9a1f",tint20:"#ffa83d",tint30:"#ffba66",tint40:"#ffddb3",tint50:"#ffedd6",tint60:"#fffaf5"},Va={shade50:"#251a00",shade40:"#463100",shade30:"#835b00",shade20:"#b27c00",shade10:"#d39300",primary:"#eaa300",tint10:"#edad1c",tint20:"#efb839",tint30:"#f2c661",tint40:"#f9e2ae",tint50:"#fcefd3",tint60:"#fefbf4"},Ga={shade50:"#282400",shade40:"#4c4400",shade30:"#817400",shade20:"#c0ad00",shade10:"#e4cc00",primary:"#fde300",tint10:"#fde61e",tint20:"#fdea3d",tint30:"#feee66",tint40:"#fef7b2",tint50:"#fffad6",tint60:"#fffef5"},Wa={shade50:"#1f1900",shade40:"#3a2f00",shade30:"#6c5700",shade20:"#937700",shade10:"#ae8c00",primary:"#c19c00",tint10:"#c8a718",tint20:"#d0b232",tint30:"#dac157",tint40:"#ecdfa5",tint50:"#f5eece",tint60:"#fdfbf2"},Xa={shade50:"#181202",shade40:"#2e2103",shade30:"#553e06",shade20:"#745408",shade10:"#89640a",primary:"#986f0b",tint10:"#a47d1e",tint20:"#b18c34",tint30:"#c1a256",tint40:"#e0cea2",tint50:"#efe4cb",tint60:"#fbf8f2"},Ua={shade50:"#170e07",shade40:"#2b1a0e",shade30:"#50301a",shade20:"#6c4123",shade10:"#804d29",primary:"#8e562e",tint10:"#9c663f",tint20:"#a97652",tint30:"#bb8f6f",tint40:"#ddc3b0",tint50:"#edded3",tint60:"#faf7f4"};var Ka={shade50:"#0c1501",shade40:"#162702",shade30:"#294903",shade20:"#376304",shade10:"#427505",primary:"#498205",tint10:"#599116",tint20:"#6ba02b",tint30:"#85b44c",tint40:"#bdd99b",tint50:"#dbebc7",tint60:"#f6faf0"},qa={shade50:"#002111",shade40:"#003d20",shade30:"#00723b",shade20:"#009b51",shade10:"#00b85f",primary:"#00cc6a",tint10:"#19d279",tint20:"#34d889",tint30:"#5ae0a0",tint40:"#a8f0cd",tint50:"#cff7e4",tint60:"#f3fdf8"},Ya={shade50:"#031a02",shade40:"#063004",shade30:"#0b5a08",shade20:"#0e7a0b",shade10:"#11910d",primary:"#13a10e",tint10:"#27ac22",tint20:"#3db838",tint30:"#5ec75a",tint40:"#a7e3a5",tint50:"#cef0cd",tint60:"#f2fbf2"},bo={shade50:"#031403",shade40:"#052505",shade30:"#094509",shade20:"#0c5e0c",shade10:"#0e700e",primary:"#107c10",tint10:"#218c21",tint20:"#359b35",tint30:"#54b054",tint40:"#9fd89f",tint50:"#c9eac9",tint60:"#f1faf1"},Ja={shade50:"#021102",shade40:"#032003",shade30:"#063b06",shade20:"#085108",shade10:"#0a5f0a",primary:"#0b6a0b",tint10:"#1a7c1a",tint20:"#2d8e2d",tint30:"#4da64d",tint40:"#9ad29a",tint50:"#c6e7c6",tint60:"#f0f9f0"},Qa={shade50:"#001d1f",shade40:"#00373a",shade30:"#00666d",shade20:"#008b94",shade10:"#00a5af",primary:"#00b7c3",tint10:"#18bfca",tint20:"#32c8d1",tint30:"#58d3db",tint40:"#a6e9ed",tint50:"#cef3f5",tint60:"#f2fcfd"},Za={shade50:"#001516",shade40:"#012728",shade30:"#02494c",shade20:"#026467",shade10:"#037679",primary:"#038387",tint10:"#159195",tint20:"#2aa0a4",tint30:"#4cb4b7",tint40:"#9bd9db",tint50:"#c7ebec",tint60:"#f0fafa"};var ei={shade50:"#000f12",shade40:"#001b22",shade30:"#00333f",shade20:"#004555",shade10:"#005265",primary:"#005b70",tint10:"#0f6c81",tint20:"#237d92",tint30:"#4496a9",tint40:"#94c8d4",tint50:"#c3e1e8",tint60:"#eff7f9"};var ti={shade50:"#001322",shade40:"#002440",shade30:"#004377",shade20:"#005ba1",shade10:"#006cbf",primary:"#0078d4",tint10:"#1a86d9",tint20:"#3595de",tint30:"#5caae5",tint40:"#a9d3f2",tint50:"#d0e7f8",tint60:"#f3f9fd"},ri={shade50:"#000c16",shade40:"#00172a",shade30:"#002c4e",shade20:"#003b6a",shade10:"#00467e",primary:"#004e8c",tint10:"#125e9a",tint20:"#286fa8",tint30:"#4a89ba",tint40:"#9abfdc",tint50:"#c7dced",tint60:"#f0f6fa"};var oi={shade50:"#0d1126",shade40:"#182047",shade30:"#2c3c85",shade20:"#3c51b4",shade10:"#4760d5",primary:"#4f6bed",tint10:"#637cef",tint20:"#778df1",tint30:"#93a4f4",tint40:"#c8d1fa",tint50:"#e1e6fc",tint60:"#f7f9fe"},ni={shade50:"#00061d",shade40:"#000c36",shade30:"#001665",shade20:"#001e89",shade10:"#0023a2",primary:"#0027b4",tint10:"#173bbd",tint20:"#3050c6",tint30:"#546fd2",tint40:"#a3b2e8",tint50:"#ccd5f3",tint60:"#f2f4fc"},ai={shade50:"#120f25",shade40:"#221d46",shade30:"#3f3682",shade20:"#5649b0",shade10:"#6656d1",primary:"#7160e8",tint10:"#8172eb",tint20:"#9184ee",tint30:"#a79cf1",tint40:"#d2ccf8",tint50:"#e7e4fb",tint60:"#f9f8fe"},ii={shade50:"#0f0717",shade40:"#1c0e2b",shade30:"#341a51",shade20:"#46236e",shade10:"#532982",primary:"#5c2e91",tint10:"#6b3f9e",tint20:"#7c52ab",tint30:"#9470bd",tint40:"#c6b1de",tint50:"#e0d3ed",tint60:"#f7f4fb"};var si={shade50:"#160418",shade40:"#29072e",shade30:"#4c0d55",shade20:"#671174",shade10:"#7a1589",primary:"#881798",tint10:"#952aa4",tint20:"#a33fb1",tint30:"#b55fc1",tint40:"#d9a7e0",tint50:"#eaceef",tint60:"#faf2fb"},li={shade50:"#1f091d",shade40:"#3a1136",shade30:"#6d2064",shade20:"#932b88",shade10:"#af33a1",primary:"#c239b3",tint10:"#c94cbc",tint20:"#d161c4",tint30:"#da7ed0",tint40:"#edbbe7",tint50:"#f5daf2",tint60:"#fdf5fc"},ci={shade50:"#1c0b1f",shade40:"#35153a",shade30:"#63276d",shade20:"#863593",shade10:"#9f3faf",primary:"#b146c2",tint10:"#ba58c9",tint20:"#c36bd1",tint30:"#cf87da",tint40:"#e6bfed",tint50:"#f2dcf5",tint60:"#fcf6fd"},di={shade50:"#24091b",shade40:"#441232",shade30:"#80215d",shade20:"#ad2d7e",shade10:"#cd3595",primary:"#e43ba6",tint10:"#e750b0",tint20:"#ea66ba",tint30:"#ef85c8",tint40:"#f7c0e3",tint50:"#fbddf0",tint60:"#fef6fb"};var ui={shade50:"#1f0013",shade40:"#390024",shade30:"#6b0043",shade20:"#91005a",shade10:"#ac006b",primary:"#bf0077",tint10:"#c71885",tint20:"#ce3293",tint30:"#d957a8",tint40:"#eca5d1",tint50:"#f5cee6",tint60:"#fcf2f9"},pi={shade50:"#13000c",shade40:"#240017",shade30:"#43002b",shade20:"#5a003b",shade10:"#6b0045",primary:"#77004d",tint10:"#87105d",tint20:"#98246f",tint30:"#ad4589",tint40:"#d696c0",tint50:"#e9c4dc",tint60:"#faf0f6"},gi={shade50:"#141313",shade40:"#252323",shade30:"#444241",shade20:"#5d5958",shade10:"#6e6968",primary:"#7a7574",tint10:"#8a8584",tint20:"#9a9594",tint30:"#afabaa",tint40:"#d7d4d4",tint50:"#eae8e8",tint60:"#faf9f9"},hi={shade50:"#0f0e0e",shade40:"#1c1b1a",shade30:"#343231",shade20:"#474443",shade10:"#54514f",primary:"#5d5a58",tint10:"#706d6b",tint20:"#84817e",tint30:"#9e9b99",tint40:"#cecccb",tint50:"#e5e4e3",tint60:"#f8f8f8"};var fi={shade50:"#111314",shade40:"#1f2426",shade30:"#3b4447",shade20:"#505c60",shade10:"#5f6d71",primary:"#69797e",tint10:"#79898d",tint20:"#89989d",tint30:"#a0adb2",tint40:"#cdd6d8",tint50:"#e4e9ea",tint60:"#f8f9fa"},mi={shade50:"#090a0b",shade40:"#111315",shade30:"#202427",shade20:"#2b3135",shade10:"#333a3f",primary:"#394146",tint10:"#4d565c",tint20:"#626c72",tint30:"#808a90",tint40:"#bcc3c7",tint50:"#dbdfe1",tint60:"#f6f7f8"};var v={red:Ea,green:bo,darkOrange:Ma,yellow:Ga,berry:li,lightGreen:Ya,marigold:Va},Y={darkRed:Ra,cranberry:mo,pumpkin:_a,peach:ja,gold:Wa,brass:Xa,brown:Ua,forest:Ka,seafoam:qa,darkGreen:Ja,lightTeal:Qa,teal:Za,steel:ei,blue:ti,royalBlue:ri,cornflower:oi,navy:ni,lavender:ai,purple:ii,grape:si,lilac:ci,pink:di,magenta:ui,plum:pi,beige:gi,mink:hi,platinum:fi,anchor:mi},m={cranberry:mo,green:bo,orange:za};var Nr=["red","green","darkOrange","yellow","berry","lightGreen","marigold"],Fr=["darkRed","cranberry","pumpkin","peach","gold","brass","brown","forest","seafoam","darkGreen","lightTeal","teal","steel","blue","royalBlue","cornflower","navy","lavender","purple","grape","lilac","pink","magenta","plum","beige","mink","platinum","anchor"];var I={success:"green",warning:"orange",danger:"cranberry"};var Nt=Nr.reduce((t,e)=>{let r=e.slice(0,1).toUpperCase()+e.slice(1),o={[`colorPalette${r}Background1`]:v[e].tint60,[`colorPalette${r}Background2`]:v[e].tint40,[`colorPalette${r}Background3`]:v[e].primary,[`colorPalette${r}Foreground1`]:v[e].shade10,[`colorPalette${r}Foreground2`]:v[e].shade30,[`colorPalette${r}Foreground3`]:v[e].primary,[`colorPalette${r}BorderActive`]:v[e].primary,[`colorPalette${r}Border1`]:v[e].tint40,[`colorPalette${r}Border2`]:v[e].primary};return Object.assign(t,o)},{});Nt.colorPaletteYellowForeground1=v.yellow.shade30;Nt.colorPaletteRedForegroundInverted=v.red.tint20;Nt.colorPaletteGreenForegroundInverted=v.green.tint20;Nt.colorPaletteYellowForegroundInverted=v.yellow.tint40;var Xs=Fr.reduce((t,e)=>{let r=e.slice(0,1).toUpperCase()+e.slice(1),o={[`colorPalette${r}Background2`]:Y[e].tint40,[`colorPalette${r}Foreground2`]:Y[e].shade30,[`colorPalette${r}BorderActive`]:Y[e].primary};return Object.assign(t,o)},{}),bi={...Nt,...Xs},Ne=Object.entries(I).reduce((t,[e,r])=>{let o=e.slice(0,1).toUpperCase()+e.slice(1),n={[`colorStatus${o}Background1`]:m[r].tint60,[`colorStatus${o}Background2`]:m[r].tint40,[`colorStatus${o}Background3`]:m[r].primary,[`colorStatus${o}Foreground1`]:m[r].shade10,[`colorStatus${o}Foreground2`]:m[r].shade30,[`colorStatus${o}Foreground3`]:m[r].primary,[`colorStatus${o}ForegroundInverted`]:m[r].tint30,[`colorStatus${o}BorderActive`]:m[r].primary,[`colorStatus${o}Border1`]:m[r].tint40,[`colorStatus${o}Border2`]:m[r].primary};return Object.assign(t,n)},{});Ne.colorStatusDangerBackground3Hover=m[I.danger].shade10;Ne.colorStatusDangerBackground3Pressed=m[I.danger].shade20;Ne.colorStatusWarningForeground1=m[I.warning].shade20;Ne.colorStatusWarningForeground3=m[I.warning].shade20;Ne.colorStatusWarningBorder2=m[I.warning].shade20;var vi=t=>({colorNeutralForeground1:s[14],colorNeutralForeground1Hover:s[14],colorNeutralForeground1Pressed:s[14],colorNeutralForeground1Selected:s[14],colorNeutralForeground2:s[26],colorNeutralForeground2Hover:s[14],colorNeutralForeground2Pressed:s[14],colorNeutralForeground2Selected:s[14],colorNeutralForeground2BrandHover:t[80],colorNeutralForeground2BrandPressed:t[70],colorNeutralForeground2BrandSelected:t[80],colorNeutralForeground3:s[38],colorNeutralForeground3Hover:s[26],colorNeutralForeground3Pressed:s[26],colorNeutralForeground3Selected:s[26],colorNeutralForeground3BrandHover:t[80],colorNeutralForeground3BrandPressed:t[70],colorNeutralForeground3BrandSelected:t[80],colorNeutralForeground4:s[44],colorNeutralForeground5:s[38],colorNeutralForeground5Hover:s[14],colorNeutralForeground5Pressed:s[14],colorNeutralForeground5Selected:s[14],colorNeutralForegroundDisabled:s[74],colorNeutralForegroundInvertedDisabled:C[40],colorBrandForegroundLink:t[70],colorBrandForegroundLinkHover:t[60],colorBrandForegroundLinkPressed:t[40],colorBrandForegroundLinkSelected:t[70],colorNeutralForeground2Link:s[26],colorNeutralForeground2LinkHover:s[14],colorNeutralForeground2LinkPressed:s[14],colorNeutralForeground2LinkSelected:s[14],colorCompoundBrandForeground1:t[80],colorCompoundBrandForeground1Hover:t[70],colorCompoundBrandForeground1Pressed:t[60],colorBrandForeground1:t[80],colorBrandForeground2:t[70],colorBrandForeground2Hover:t[60],colorBrandForeground2Pressed:t[30],colorNeutralForeground1Static:s[14],colorNeutralForegroundStaticInverted:h,colorNeutralForegroundInverted:h,colorNeutralForegroundInvertedHover:h,colorNeutralForegroundInvertedPressed:h,colorNeutralForegroundInvertedSelected:h,colorNeutralForegroundInverted2:h,colorNeutralForegroundOnBrand:h,colorNeutralForegroundInvertedLink:h,colorNeutralForegroundInvertedLinkHover:h,colorNeutralForegroundInvertedLinkPressed:h,colorNeutralForegroundInvertedLinkSelected:h,colorBrandForegroundInverted:t[100],colorBrandForegroundInvertedHover:t[110],colorBrandForegroundInvertedPressed:t[100],colorBrandForegroundOnLight:t[80],colorBrandForegroundOnLightHover:t[70],colorBrandForegroundOnLightPressed:t[50],colorBrandForegroundOnLightSelected:t[60],colorNeutralBackground1:h,colorNeutralBackground1Hover:s[96],colorNeutralBackground1Pressed:s[88],colorNeutralBackground1Selected:s[92],colorNeutralBackground2:s[98],colorNeutralBackground2Hover:s[94],colorNeutralBackground2Pressed:s[86],colorNeutralBackground2Selected:s[90],colorNeutralBackground3:s[96],colorNeutralBackground3Hover:s[92],colorNeutralBackground3Pressed:s[84],colorNeutralBackground3Selected:s[88],colorNeutralBackground4:s[94],colorNeutralBackground4Hover:s[98],colorNeutralBackground4Pressed:s[96],colorNeutralBackground4Selected:h,colorNeutralBackground5:s[92],colorNeutralBackground5Hover:s[96],colorNeutralBackground5Pressed:s[94],colorNeutralBackground5Selected:s[98],colorNeutralBackground6:s[90],colorNeutralBackground7:"#00000000",colorNeutralBackground7Hover:s[92],colorNeutralBackground7Pressed:s[84],colorNeutralBackground7Selected:"#00000000",colorNeutralBackground8:s[99],colorNeutralBackgroundInverted:s[16],colorNeutralBackgroundInvertedHover:s[24],colorNeutralBackgroundInvertedPressed:s[12],colorNeutralBackgroundInvertedSelected:s[22],colorNeutralBackgroundStatic:s[20],colorNeutralBackgroundAlpha:C[50],colorNeutralBackgroundAlpha2:C[80],colorSubtleBackground:"transparent",colorSubtleBackgroundHover:s[96],colorSubtleBackgroundPressed:s[88],colorSubtleBackgroundSelected:s[92],colorSubtleBackgroundLightAlphaHover:C[70],colorSubtleBackgroundLightAlphaPressed:C[50],colorSubtleBackgroundLightAlphaSelected:"transparent",colorSubtleBackgroundInverted:"transparent",colorSubtleBackgroundInvertedHover:_[10],colorSubtleBackgroundInvertedPressed:_[30],colorSubtleBackgroundInvertedSelected:_[20],colorTransparentBackground:"transparent",colorTransparentBackgroundHover:"transparent",colorTransparentBackgroundPressed:"transparent",colorTransparentBackgroundSelected:"transparent",colorNeutralBackgroundDisabled:s[94],colorNeutralBackgroundDisabled2:h,colorNeutralBackgroundInvertedDisabled:C[10],colorNeutralStencil1:s[90],colorNeutralStencil2:s[98],colorNeutralStencil1Alpha:_[10],colorNeutralStencil2Alpha:_[5],colorBackgroundOverlay:_[40],colorScrollbarOverlay:_[50],colorBrandBackground:t[80],colorBrandBackgroundHover:t[70],colorBrandBackgroundPressed:t[40],colorBrandBackgroundSelected:t[60],colorCompoundBrandBackground:t[80],colorCompoundBrandBackgroundHover:t[70],colorCompoundBrandBackgroundPressed:t[60],colorBrandBackgroundStatic:t[80],colorBrandBackground2:t[160],colorBrandBackground2Hover:t[150],colorBrandBackground2Pressed:t[130],colorBrandBackground3Static:t[60],colorBrandBackground4Static:t[40],colorBrandBackgroundInverted:h,colorBrandBackgroundInvertedHover:t[160],colorBrandBackgroundInvertedPressed:t[140],colorBrandBackgroundInvertedSelected:t[150],colorNeutralCardBackground:s[98],colorNeutralCardBackgroundHover:h,colorNeutralCardBackgroundPressed:s[96],colorNeutralCardBackgroundSelected:s[92],colorNeutralCardBackgroundDisabled:s[94],colorNeutralStrokeAccessible:s[38],colorNeutralStrokeAccessibleHover:s[34],colorNeutralStrokeAccessiblePressed:s[30],colorNeutralStrokeAccessibleSelected:t[80],colorNeutralStroke1:s[82],colorNeutralStroke1Hover:s[78],colorNeutralStroke1Pressed:s[70],colorNeutralStroke1Selected:s[74],colorNeutralStroke2:s[88],colorNeutralStroke3:s[94],colorNeutralStroke4:s[92],colorNeutralStroke4Hover:s[88],colorNeutralStroke4Pressed:s[84],colorNeutralStroke4Selected:s[92],colorNeutralStrokeSubtle:s[88],colorNeutralStrokeOnBrand:h,colorNeutralStrokeOnBrand2:h,colorNeutralStrokeOnBrand2Hover:h,colorNeutralStrokeOnBrand2Pressed:h,colorNeutralStrokeOnBrand2Selected:h,colorBrandStroke1:t[80],colorBrandStroke2:t[140],colorBrandStroke2Hover:t[120],colorBrandStroke2Pressed:t[80],colorBrandStroke2Contrast:t[140],colorCompoundBrandStroke:t[80],colorCompoundBrandStrokeHover:t[70],colorCompoundBrandStrokePressed:t[60],colorNeutralStrokeDisabled:s[88],colorNeutralStrokeDisabled2:s[92],colorNeutralStrokeInvertedDisabled:C[40],colorTransparentStroke:"transparent",colorTransparentStrokeInteractive:"transparent",colorTransparentStrokeDisabled:"transparent",colorNeutralStrokeAlpha:_[5],colorNeutralStrokeAlpha2:C[20],colorStrokeFocus1:h,colorStrokeFocus2:Ye,colorNeutralShadowAmbient:"rgba(0,0,0,0.12)",colorNeutralShadowKey:"rgba(0,0,0,0.14)",colorNeutralShadowAmbientLighter:"rgba(0,0,0,0.06)",colorNeutralShadowKeyLighter:"rgba(0,0,0,0.07)",colorNeutralShadowAmbientDarker:"rgba(0,0,0,0.20)",colorNeutralShadowKeyDarker:"rgba(0,0,0,0.24)",colorBrandShadowAmbient:"rgba(0,0,0,0.30)",colorBrandShadowKey:"rgba(0,0,0,0.25)"});var Ft={borderRadiusNone:"0",borderRadiusSmall:"2px",borderRadiusMedium:"4px",borderRadiusLarge:"6px",borderRadiusXLarge:"8px",borderRadius2XLarge:"12px",borderRadius3XLarge:"16px",borderRadius4XLarge:"24px",borderRadius5XLarge:"32px",borderRadius6XLarge:"40px",borderRadiusCircular:"10000px"};var wr={curveAccelerateMax:"cubic-bezier(0.9,0.1,1,0.2)",curveAccelerateMid:"cubic-bezier(1,0,1,1)",curveAccelerateMin:"cubic-bezier(0.8,0,0.78,1)",curveDecelerateMax:"cubic-bezier(0.1,0.9,0.2,1)",curveDecelerateMid:"cubic-bezier(0,0,0,1)",curveDecelerateMin:"cubic-bezier(0.33,0,0.1,1)",curveEasyEaseMax:"cubic-bezier(0.8,0,0.2,1)",curveEasyEase:"cubic-bezier(0.33,0,0.67,1)",curveLinear:"cubic-bezier(0,0,1,1)"};var Tr={durationUltraFast:"50ms",durationFaster:"100ms",durationFast:"150ms",durationNormal:"200ms",durationGentle:"250ms",durationSlow:"300ms",durationSlower:"400ms",durationUltraSlow:"500ms"};var wt={fontSizeBase100:"10px",fontSizeBase200:"12px",fontSizeBase300:"14px",fontSizeBase400:"16px",fontSizeBase500:"20px",fontSizeBase600:"24px",fontSizeHero700:"28px",fontSizeHero800:"32px",fontSizeHero900:"40px",fontSizeHero1000:"68px"},Tt={lineHeightBase100:"14px",lineHeightBase200:"16px",lineHeightBase300:"20px",lineHeightBase400:"22px",lineHeightBase500:"28px",lineHeightBase600:"32px",lineHeightHero700:"36px",lineHeightHero800:"40px",lineHeightHero900:"52px",lineHeightHero1000:"92px"},At={fontWeightRegular:400,fontWeightMedium:500,fontWeightSemibold:600,fontWeightBold:700},Ct={fontFamilyBase:"'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif",fontFamilyMonospace:"Consolas, 'Courier New', Courier, monospace",fontFamilyNumeric:"Bahnschrift, 'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif"};var F={none:"0",xxs:"2px",xs:"4px",sNudge:"6px",s:"8px",mNudge:"10px",m:"12px",l:"16px",xl:"20px",xxl:"24px",xxxl:"32px"},Ar={spacingHorizontalNone:F.none,spacingHorizontalXXS:F.xxs,spacingHorizontalXS:F.xs,spacingHorizontalSNudge:F.sNudge,spacingHorizontalS:F.s,spacingHorizontalMNudge:F.mNudge,spacingHorizontalM:F.m,spacingHorizontalL:F.l,spacingHorizontalXL:F.xl,spacingHorizontalXXL:F.xxl,spacingHorizontalXXXL:F.xxxl},Cr={spacingVerticalNone:F.none,spacingVerticalXXS:F.xxs,spacingVerticalXS:F.xs,spacingVerticalSNudge:F.sNudge,spacingVerticalS:F.s,spacingVerticalMNudge:F.mNudge,spacingVerticalM:F.m,spacingVerticalL:F.l,spacingVerticalXL:F.xl,spacingVerticalXXL:F.xxl,spacingVerticalXXXL:F.xxxl};var Ht={strokeWidthThin:"1px",strokeWidthThick:"2px",strokeWidthThicker:"3px",strokeWidthThickest:"4px"};function Je(t,e,r=""){return{[`shadow2${r}`]:`0 0 2px ${t}, 0 1px 2px ${e}`,[`shadow4${r}`]:`0 0 2px ${t}, 0 2px 4px ${e}`,[`shadow8${r}`]:`0 0 2px ${t}, 0 4px 8px ${e}`,[`shadow16${r}`]:`0 0 2px ${t}, 0 8px 16px ${e}`,[`shadow28${r}`]:`0 0 8px ${t}, 0 14px 28px ${e}`,[`shadow64${r}`]:`0 0 8px ${t}, 0 32px 64px ${e}`}}var Bi=t=>{let e=vi(t);return{...Ft,...wt,...Tt,...Ct,...At,...Ht,...Ar,...Cr,...Tr,...wr,...e,...bi,...Ne,...Je(e.colorNeutralShadowAmbient,e.colorNeutralShadowKey),...Je(e.colorBrandShadowAmbient,e.colorBrandShadowKey,"Brand")}};var Hr={10:"#061724",20:"#082338",30:"#0a2e4a",40:"#0c3b5e",50:"#0e4775",60:"#0f548c",70:"#115ea3",80:"#0f6cbd",90:"#2886de",100:"#479ef5",110:"#62abf5",120:"#77b7f7",130:"#96c6fa",140:"#b4d6fa",150:"#cfe4fa",160:"#ebf3fc"};var J=Nr.reduce((t,e)=>{let r=e.slice(0,1).toUpperCase()+e.slice(1),o={[`colorPalette${r}Background1`]:v[e].shade40,[`colorPalette${r}Background2`]:v[e].shade30,[`colorPalette${r}Background3`]:v[e].primary,[`colorPalette${r}Foreground1`]:v[e].tint30,[`colorPalette${r}Foreground2`]:v[e].tint40,[`colorPalette${r}Foreground3`]:v[e].tint20,[`colorPalette${r}BorderActive`]:v[e].tint30,[`colorPalette${r}Border1`]:v[e].primary,[`colorPalette${r}Border2`]:v[e].tint20};return Object.assign(t,o)},{});J.colorPaletteRedForeground3=v.red.tint30;J.colorPaletteRedBorder2=v.red.tint30;J.colorPaletteGreenForeground3=v.green.tint40;J.colorPaletteGreenBorder2=v.green.tint40;J.colorPaletteDarkOrangeForeground3=v.darkOrange.tint30;J.colorPaletteDarkOrangeBorder2=v.darkOrange.tint30;J.colorPaletteRedForegroundInverted=v.red.primary;J.colorPaletteGreenForegroundInverted=v.green.primary;J.colorPaletteYellowForegroundInverted=v.yellow.shade30;var vo=Fr.reduce((t,e)=>{let r=e.slice(0,1).toUpperCase()+e.slice(1),o={[`colorPalette${r}Background2`]:Y[e].shade30,[`colorPalette${r}Foreground2`]:Y[e].tint40,[`colorPalette${r}BorderActive`]:Y[e].tint30};return Object.assign(t,o)},{});vo.colorPaletteDarkRedBackground2=Y.darkRed.shade20;vo.colorPalettePlumBackground2=Y.plum.shade20;var ki={...J,...vo},ie=Object.entries(I).reduce((t,[e,r])=>{let o=e.slice(0,1).toUpperCase()+e.slice(1),n={[`colorStatus${o}Background1`]:m[r].shade40,[`colorStatus${o}Background2`]:m[r].shade30,[`colorStatus${o}Background3`]:m[r].primary,[`colorStatus${o}Foreground1`]:m[r].tint30,[`colorStatus${o}Foreground2`]:m[r].tint40,[`colorStatus${o}Foreground3`]:m[r].tint20,[`colorStatus${o}BorderActive`]:m[r].tint30,[`colorStatus${o}ForegroundInverted`]:m[r].shade10,[`colorStatus${o}Border1`]:m[r].primary,[`colorStatus${o}Border2`]:m[r].tint20};return Object.assign(t,n)},{});ie.colorStatusDangerBackground3Hover=m[I.danger].shade10;ie.colorStatusDangerBackground3Pressed=m[I.danger].shade20;ie.colorStatusDangerForeground3=m[I.danger].tint40;ie.colorStatusDangerBorder2=m[I.danger].tint30;ie.colorStatusSuccessForeground3=m[I.success].tint40;ie.colorStatusSuccessBorder2=m[I.success].tint40;ie.colorStatusWarningForegroundInverted=m[I.warning].shade20;var he=Bi(Hr);var Si=t=>({colorNeutralForeground1:h,colorNeutralForeground1Hover:h,colorNeutralForeground1Pressed:h,colorNeutralForeground1Selected:h,colorNeutralForeground2:s[84],colorNeutralForeground2Hover:h,colorNeutralForeground2Pressed:h,colorNeutralForeground2Selected:h,colorNeutralForeground2BrandHover:t[100],colorNeutralForeground2BrandPressed:t[90],colorNeutralForeground2BrandSelected:t[100],colorNeutralForeground3:s[68],colorNeutralForeground3Hover:s[84],colorNeutralForeground3Pressed:s[84],colorNeutralForeground3Selected:s[84],colorNeutralForeground3BrandHover:t[100],colorNeutralForeground3BrandPressed:t[90],colorNeutralForeground3BrandSelected:t[100],colorNeutralForeground4:s[60],colorNeutralForeground5:s[68],colorNeutralForeground5Hover:h,colorNeutralForeground5Pressed:h,colorNeutralForeground5Selected:h,colorNeutralForegroundDisabled:s[36],colorNeutralForegroundInvertedDisabled:C[40],colorBrandForegroundLink:t[100],colorBrandForegroundLinkHover:t[110],colorBrandForegroundLinkPressed:t[90],colorBrandForegroundLinkSelected:t[100],colorNeutralForeground2Link:s[84],colorNeutralForeground2LinkHover:h,colorNeutralForeground2LinkPressed:h,colorNeutralForeground2LinkSelected:h,colorCompoundBrandForeground1:t[100],colorCompoundBrandForeground1Hover:t[110],colorCompoundBrandForeground1Pressed:t[90],colorBrandForeground1:t[100],colorBrandForeground2:t[110],colorBrandForeground2Hover:t[130],colorBrandForeground2Pressed:t[160],colorNeutralForeground1Static:s[14],colorNeutralForegroundStaticInverted:h,colorNeutralForegroundInverted:s[14],colorNeutralForegroundInvertedHover:s[14],colorNeutralForegroundInvertedPressed:s[14],colorNeutralForegroundInvertedSelected:s[14],colorNeutralForegroundInverted2:s[14],colorNeutralForegroundOnBrand:h,colorNeutralForegroundInvertedLink:h,colorNeutralForegroundInvertedLinkHover:h,colorNeutralForegroundInvertedLinkPressed:h,colorNeutralForegroundInvertedLinkSelected:h,colorBrandForegroundInverted:t[80],colorBrandForegroundInvertedHover:t[70],colorBrandForegroundInvertedPressed:t[60],colorBrandForegroundOnLight:t[80],colorBrandForegroundOnLightHover:t[70],colorBrandForegroundOnLightPressed:t[50],colorBrandForegroundOnLightSelected:t[60],colorNeutralBackground1:s[16],colorNeutralBackground1Hover:s[24],colorNeutralBackground1Pressed:s[12],colorNeutralBackground1Selected:s[22],colorNeutralBackground2:s[12],colorNeutralBackground2Hover:s[20],colorNeutralBackground2Pressed:s[8],colorNeutralBackground2Selected:s[18],colorNeutralBackground3:s[8],colorNeutralBackground3Hover:s[16],colorNeutralBackground3Pressed:s[4],colorNeutralBackground3Selected:s[14],colorNeutralBackground4:s[4],colorNeutralBackground4Hover:s[12],colorNeutralBackground4Pressed:Ye,colorNeutralBackground4Selected:s[10],colorNeutralBackground5:Ye,colorNeutralBackground5Hover:s[8],colorNeutralBackground5Pressed:s[2],colorNeutralBackground5Selected:s[6],colorNeutralBackground6:s[20],colorNeutralBackground7:"#00000000",colorNeutralBackground7Hover:s[10],colorNeutralBackground7Pressed:s[4],colorNeutralBackground7Selected:"#00000000",colorNeutralBackground8:s[16],colorNeutralBackgroundInverted:h,colorNeutralBackgroundInvertedHover:s[96],colorNeutralBackgroundInvertedPressed:s[88],colorNeutralBackgroundInvertedSelected:s[92],colorNeutralBackgroundStatic:s[24],colorNeutralBackgroundAlpha:Oa[50],colorNeutralBackgroundAlpha2:$a[70],colorSubtleBackground:"transparent",colorSubtleBackgroundHover:s[22],colorSubtleBackgroundPressed:s[18],colorSubtleBackgroundSelected:s[20],colorSubtleBackgroundLightAlphaHover:fo[80],colorSubtleBackgroundLightAlphaPressed:fo[50],colorSubtleBackgroundLightAlphaSelected:"transparent",colorSubtleBackgroundInverted:"transparent",colorSubtleBackgroundInvertedHover:_[10],colorSubtleBackgroundInvertedPressed:_[30],colorSubtleBackgroundInvertedSelected:_[20],colorTransparentBackground:"transparent",colorTransparentBackgroundHover:"transparent",colorTransparentBackgroundPressed:"transparent",colorTransparentBackgroundSelected:"transparent",colorNeutralBackgroundDisabled:s[8],colorNeutralBackgroundDisabled2:s[16],colorNeutralBackgroundInvertedDisabled:C[10],colorNeutralStencil1:s[34],colorNeutralStencil2:s[20],colorNeutralStencil1Alpha:C[10],colorNeutralStencil2Alpha:C[5],colorBackgroundOverlay:_[50],colorScrollbarOverlay:C[60],colorBrandBackground:t[70],colorBrandBackgroundHover:t[80],colorBrandBackgroundPressed:t[40],colorBrandBackgroundSelected:t[60],colorCompoundBrandBackground:t[100],colorCompoundBrandBackgroundHover:t[110],colorCompoundBrandBackgroundPressed:t[90],colorBrandBackgroundStatic:t[80],colorBrandBackground2:t[20],colorBrandBackground2Hover:t[40],colorBrandBackground2Pressed:t[10],colorBrandBackground3Static:t[60],colorBrandBackground4Static:t[40],colorBrandBackgroundInverted:h,colorBrandBackgroundInvertedHover:t[160],colorBrandBackgroundInvertedPressed:t[140],colorBrandBackgroundInvertedSelected:t[150],colorNeutralCardBackground:s[20],colorNeutralCardBackgroundHover:s[24],colorNeutralCardBackgroundPressed:s[18],colorNeutralCardBackgroundSelected:s[22],colorNeutralCardBackgroundDisabled:s[8],colorNeutralStrokeAccessible:s[68],colorNeutralStrokeAccessibleHover:s[74],colorNeutralStrokeAccessiblePressed:s[70],colorNeutralStrokeAccessibleSelected:t[100],colorNeutralStroke1:s[40],colorNeutralStroke1Hover:s[46],colorNeutralStroke1Pressed:s[42],colorNeutralStroke1Selected:s[44],colorNeutralStroke2:s[32],colorNeutralStroke3:s[24],colorNeutralStroke4:s[24],colorNeutralStroke4Hover:s[18],colorNeutralStroke4Pressed:s[14],colorNeutralStroke4Selected:s[24],colorNeutralStrokeSubtle:s[4],colorNeutralStrokeOnBrand:s[16],colorNeutralStrokeOnBrand2:h,colorNeutralStrokeOnBrand2Hover:h,colorNeutralStrokeOnBrand2Pressed:h,colorNeutralStrokeOnBrand2Selected:h,colorBrandStroke1:t[100],colorBrandStroke2:t[50],colorBrandStroke2Hover:t[50],colorBrandStroke2Pressed:t[30],colorBrandStroke2Contrast:t[50],colorCompoundBrandStroke:t[100],colorCompoundBrandStrokeHover:t[110],colorCompoundBrandStrokePressed:t[90],colorNeutralStrokeDisabled:s[26],colorNeutralStrokeDisabled2:s[24],colorNeutralStrokeInvertedDisabled:C[40],colorTransparentStroke:"transparent",colorTransparentStrokeInteractive:"transparent",colorTransparentStrokeDisabled:"transparent",colorNeutralStrokeAlpha:C[10],colorNeutralStrokeAlpha2:C[20],colorStrokeFocus1:Ye,colorStrokeFocus2:h,colorNeutralShadowAmbient:"rgba(0,0,0,0.24)",colorNeutralShadowKey:"rgba(0,0,0,0.28)",colorNeutralShadowAmbientLighter:"rgba(0,0,0,0.12)",colorNeutralShadowKeyLighter:"rgba(0,0,0,0.14)",colorNeutralShadowAmbientDarker:"rgba(0,0,0,0.40)",colorNeutralShadowKeyDarker:"rgba(0,0,0,0.48)",colorBrandShadowAmbient:"rgba(0,0,0,0.30)",colorBrandShadowKey:"rgba(0,0,0,0.25)"});var xi=t=>{let e=Si(t);return{...Ft,...wt,...Tt,...Ct,...At,...Ht,...Ar,...Cr,...Tr,...wr,...e,...ki,...ie,...Je(e.colorNeutralShadowAmbient,e.colorNeutralShadowKey),...Je(e.colorBrandShadowAmbient,e.colorBrandShadowKey,"Brand")}};var Qe=xi(Hr);var Bo={};for(let t in he)Bo[t]=t.startsWith("color")&&he[t]!==Qe[t]?`light-dark(${he[t]},${Qe[t]})`:he[t];var Fe=(t,e)=>`color-mix(in srgb,${t} ${e}%,var(--ink))`;Object.assign(Bo,{fontFamilyBase:"var(--ff)",colorBrandBackground:"var(--lapis)",colorBrandBackgroundHover:Fe("var(--lapis)",88),colorBrandBackgroundPressed:Fe("var(--lapis)",76),colorBrandBackgroundSelected:Fe("var(--lapis)",82),colorCompoundBrandBackground:"var(--lapis2)",colorCompoundBrandBackgroundHover:Fe("var(--lapis2)",88),colorCompoundBrandBackgroundPressed:Fe("var(--lapis2)",76),colorBrandForeground1:"var(--lapis2)",colorBrandForeground2:"var(--lapis2)",colorBrandForegroundLink:"var(--lapis2)",colorCompoundBrandForeground1:"var(--lapis2)",colorCompoundBrandForeground1Hover:Fe("var(--lapis2)",88),colorCompoundBrandForeground1Pressed:Fe("var(--lapis2)",76),colorCompoundBrandStroke:"var(--lapis2)",colorCompoundBrandStrokeHover:"var(--lapis2)",colorCompoundBrandStrokePressed:"var(--lapis2)",colorBrandStroke1:"var(--lapis2)",colorNeutralForegroundOnBrand:"var(--on-acc)",colorNeutralForeground1:"var(--ink)",colorNeutralForeground1Hover:"var(--ink)",colorNeutralForeground1Pressed:"var(--ink)",colorNeutralForeground2:"var(--ink)",colorNeutralForeground2Hover:"var(--ink)",colorNeutralForeground2Pressed:"var(--ink)",colorNeutralForeground2BrandHover:"var(--lapis2)",colorNeutralForeground2BrandPressed:"var(--lapis2)",colorNeutralForeground2BrandSelected:"var(--lapis2)",colorNeutralForeground3:"var(--mute)",colorNeutralBackground1:"var(--card)",colorNeutralBackground1Hover:"var(--chip)",colorNeutralBackground1Pressed:"var(--chip)",colorNeutralBackground1Selected:"var(--chip)",colorSubtleBackgroundHover:"var(--chip)",colorSubtleBackgroundPressed:"var(--chip)",colorSubtleBackgroundSelected:"var(--chip)",colorNeutralStroke1:"var(--line)",colorNeutralStroke1Hover:"var(--lapis2)",colorNeutralStroke1Pressed:"var(--lapis2)",colorStrokeFocus2:"var(--acc)"});Pr(Bo);})();
