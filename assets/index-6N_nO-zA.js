(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var vh={exports:{}},dl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g_;function r1(){if(g_)return dl;g_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var m in l)m!=="key"&&(f[m]=l[m])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:f}}return dl.Fragment=t,dl.jsx=i,dl.jsxs=i,dl}var x_;function o1(){return x_||(x_=1,vh.exports=r1()),vh.exports}var h=o1(),Sh={exports:{}},pt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var __;function l1(){if(__)return pt;__=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),T=Symbol.iterator;function b(D){return D===null||typeof D!="object"?null:(D=T&&D[T]||D["@@iterator"],typeof D=="function"?D:null)}var L={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function N(D,K,J){this.props=D,this.context=K,this.refs=E,this.updater=J||L}N.prototype.isReactComponent={},N.prototype.setState=function(D,K){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,K,"setState")},N.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function B(){}B.prototype=N.prototype;function U(D,K,J){this.props=D,this.context=K,this.refs=E,this.updater=J||L}var P=U.prototype=new B;P.constructor=U,M(P,N.prototype),P.isPureReactComponent=!0;var O=Array.isArray;function v(){}var w={H:null,A:null,T:null,S:null},k=Object.prototype.hasOwnProperty;function F(D,K,J){var he=J.ref;return{$$typeof:o,type:D,key:K,ref:he!==void 0?he:null,props:J}}function Y(D,K){return F(D.type,K,D.props)}function Z(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function V(D){var K={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(J){return K[J]})}var ne=/\/+/g;function te(D,K){return typeof D=="object"&&D!==null&&D.key!=null?V(""+D.key):K.toString(36)}function j(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(v,v):(D.status="pending",D.then(function(K){D.status==="pending"&&(D.status="fulfilled",D.value=K)},function(K){D.status==="pending"&&(D.status="rejected",D.reason=K)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function G(D,K,J,he,fe){var be=typeof D;(be==="undefined"||be==="boolean")&&(D=null);var We=!1;if(D===null)We=!0;else switch(be){case"bigint":case"string":case"number":We=!0;break;case"object":switch(D.$$typeof){case o:case t:We=!0;break;case y:return We=D._init,G(We(D._payload),K,J,he,fe)}}if(We)return fe=fe(D),We=he===""?"."+te(D,0):he,O(fe)?(J="",We!=null&&(J=We.replace(ne,"$&/")+"/"),G(fe,K,J,"",function(xe){return xe})):fe!=null&&(Z(fe)&&(fe=Y(fe,J+(fe.key==null||D&&D.key===fe.key?"":(""+fe.key).replace(ne,"$&/")+"/")+We)),K.push(fe)),1;We=0;var ye=he===""?".":he+":";if(O(D))for(var De=0;De<D.length;De++)he=D[De],be=ye+te(he,De),We+=G(he,K,J,be,fe);else if(De=b(D),typeof De=="function")for(D=De.call(D),De=0;!(he=D.next()).done;)he=he.value,be=ye+te(he,De++),We+=G(he,K,J,be,fe);else if(be==="object"){if(typeof D.then=="function")return G(j(D),K,J,he,fe);throw K=String(D),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.")}return We}function ae(D,K,J){if(D==null)return D;var he=[],fe=0;return G(D,he,"","",function(be){return K.call(J,be,fe++)}),he}function ie(D){if(D._status===-1){var K=D._result,J=K();J.then(function(he){(D._status===0||D._status===-1)&&(D._status=1,D._result=he,J.status===void 0&&(J.status="fulfilled",J.value=he))},function(he){(D._status===0||D._status===-1)&&(D._status=2,D._result=he,J.status===void 0&&(J.status="rejected",J.reason=he))}),D._status===-1&&(D._status=0,D._result=J)}if(D._status===1)return D._result.default;throw D._result}var ue=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var K=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(K))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function we(D){var K=w.T,J={};J.types=K!==null?K.types:null,w.T=J;try{var he=D(),fe=w.S;fe!==null&&fe(J,he),typeof he=="object"&&he!==null&&typeof he.then=="function"&&he.then(v,ue)}catch(be){ue(be)}finally{K!==null&&J.types!==null&&(K.types=J.types),w.T=K}}function Ne(D){var K=w.T;if(K!==null){var J=K.types;J===null?K.types=[D]:J.indexOf(D)===-1&&J.push(D)}else we(Ne.bind(null,D))}var Fe={map:ae,forEach:function(D,K,J){ae(D,function(){K.apply(this,arguments)},J)},count:function(D){var K=0;return ae(D,function(){K++}),K},toArray:function(D){return ae(D,function(K){return K})||[]},only:function(D){if(!Z(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return pt.Activity=_,pt.Children=Fe,pt.Component=N,pt.Fragment=i,pt.Profiler=l,pt.PureComponent=U,pt.StrictMode=s,pt.Suspense=p,pt.ViewTransition=S,pt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,pt.__COMPILER_RUNTIME={__proto__:null,c:function(D){return w.H.useMemoCache(D)}},pt.addTransitionType=Ne,pt.cache=function(D){return function(){return D.apply(null,arguments)}},pt.cacheSignal=function(){return null},pt.cloneElement=function(D,K,J){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var he=M({},D.props),fe=D.key;if(K!=null)for(be in K.key!==void 0&&(fe=""+K.key),K)!k.call(K,be)||be==="key"||be==="__self"||be==="__source"||be==="ref"&&K.ref===void 0||(he[be]=K[be]);var be=arguments.length-2;if(be===1)he.children=J;else if(1<be){for(var We=Array(be),ye=0;ye<be;ye++)We[ye]=arguments[ye+2];he.children=We}return F(D.type,fe,he)},pt.createContext=function(D){return D={$$typeof:d,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},pt.createElement=function(D,K,J){var he,fe={},be=null;if(K!=null)for(he in K.key!==void 0&&(be=""+K.key),K)k.call(K,he)&&he!=="key"&&he!=="__self"&&he!=="__source"&&(fe[he]=K[he]);var We=arguments.length-2;if(We===1)fe.children=J;else if(1<We){for(var ye=Array(We),De=0;De<We;De++)ye[De]=arguments[De+2];fe.children=ye}if(D&&D.defaultProps)for(he in We=D.defaultProps,We)fe[he]===void 0&&(fe[he]=We[he]);return F(D,be,fe)},pt.createRef=function(){return{current:null}},pt.forwardRef=function(D){return{$$typeof:m,render:D}},pt.isValidElement=Z,pt.lazy=function(D){return{$$typeof:y,_payload:{_status:-1,_result:D},_init:ie}},pt.memo=function(D,K){return{$$typeof:g,type:D,compare:K===void 0?null:K}},pt.startTransition=we,pt.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},pt.use=function(D){return w.H.use(D)},pt.useActionState=function(D,K,J){return w.H.useActionState(D,K,J)},pt.useCallback=function(D,K){return w.H.useCallback(D,K)},pt.useContext=function(D){return w.H.useContext(D)},pt.useDebugValue=function(){},pt.useDeferredValue=function(D,K){return w.H.useDeferredValue(D,K)},pt.useEffect=function(D,K){return w.H.useEffect(D,K)},pt.useEffectEvent=function(D){return w.H.useEffectEvent(D)},pt.useId=function(){return w.H.useId()},pt.useImperativeHandle=function(D,K,J){return w.H.useImperativeHandle(D,K,J)},pt.useInsertionEffect=function(D,K){return w.H.useInsertionEffect(D,K)},pt.useLayoutEffect=function(D,K){return w.H.useLayoutEffect(D,K)},pt.useMemo=function(D,K){return w.H.useMemo(D,K)},pt.useOptimistic=function(D,K){return w.H.useOptimistic(D,K)},pt.useReducer=function(D,K,J){return w.H.useReducer(D,K,J)},pt.useRef=function(D){return w.H.useRef(D)},pt.useState=function(D){return w.H.useState(D)},pt.useSyncExternalStore=function(D,K,J){return w.H.useSyncExternalStore(D,K,J)},pt.useTransition=function(){return w.H.useTransition()},pt.version="19.3.1",pt}var v_;function Wp(){return v_||(v_=1,Sh.exports=l1()),Sh.exports}var ot=Wp(),yh={exports:{}},hl={},Mh={exports:{}},Eh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S_;function c1(){return S_||(S_=1,(function(o){function t(j,G){var ae=j.length;j.push(G);e:for(;0<ae;){var ie=ae-1>>>1,ue=j[ie];if(0<l(ue,G))j[ie]=G,j[ae]=ue,ae=ie;else break e}}function i(j){return j.length===0?null:j[0]}function s(j){if(j.length===0)return null;var G=j[0],ae=j.pop();if(ae!==G){j[0]=ae;e:for(var ie=0,ue=j.length,we=ue>>>1;ie<we;){var Ne=2*(ie+1)-1,Fe=j[Ne],D=Ne+1,K=j[D];if(0>l(Fe,ae))D<ue&&0>l(K,Fe)?(j[ie]=K,j[D]=ae,ie=D):(j[ie]=Fe,j[Ne]=ae,ie=Ne);else if(D<ue&&0>l(K,ae))j[ie]=K,j[D]=ae,ie=D;else break e}}return G}function l(j,G){var ae=j.sortIndex-G.sortIndex;return ae!==0?ae:j.id-G.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,m=d.now();o.unstable_now=function(){return d.now()-m}}var p=[],g=[],y=1,_=null,S=3,T=!1,b=!1,L=!1,M=!1,E=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function U(j){for(var G=i(g);G!==null;){if(G.callback===null)s(g);else if(G.startTime<=j)s(g),G.sortIndex=G.expirationTime,t(p,G);else break;G=i(g)}}function P(j){if(L=!1,U(j),!b)if(i(p)!==null)b=!0,O||(O=!0,Z());else{var G=i(g);G!==null&&te(P,G.startTime-j)}}var O=!1,v=-1,w=5,k=-1;function F(){return M?!0:!(o.unstable_now()-k<w)}function Y(){if(M=!1,O){var j=o.unstable_now();k=j;var G=!0;try{e:{b=!1,L&&(L=!1,N(v),v=-1),T=!0;var ae=S;try{t:{for(U(j),_=i(p);_!==null&&!(_.expirationTime>j&&F());){var ie=_.callback;if(typeof ie=="function"){_.callback=null,S=_.priorityLevel;var ue=ie(_.expirationTime<=j);if(j=o.unstable_now(),typeof ue=="function"){_.callback=ue,U(j),G=!0;break t}_===i(p)&&s(p),U(j)}else s(p);_=i(p)}if(_!==null)G=!0;else{var we=i(g);we!==null&&te(P,we.startTime-j),G=!1}}break e}finally{_=null,S=ae,T=!1}G=void 0}}finally{G?Z():O=!1}}}var Z;if(typeof B=="function")Z=function(){B(Y)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,ne=V.port2;V.port1.onmessage=Y,Z=function(){ne.postMessage(null)}}else Z=function(){E(Y,0)};function te(j,G){v=E(function(){j(o.unstable_now())},G)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(j){switch(S){case 1:case 2:case 3:var G=3;break;default:G=S}var ae=S;S=G;try{return j()}finally{S=ae}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(j,G){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var ae=S;S=j;try{return G()}finally{S=ae}},o.unstable_scheduleCallback=function(j,G,ae){var ie=o.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?ie+ae:ie):ae=ie,j){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=ae+ue,j={id:y++,callback:G,priorityLevel:j,startTime:ae,expirationTime:ue,sortIndex:-1},ae>ie?(j.sortIndex=ae,t(g,j),i(p)===null&&j===i(g)&&(L?(N(v),v=-1):L=!0,te(P,ae-ie))):(j.sortIndex=ue,t(p,j),b||T||(b=!0,O||(O=!0,Z()))),j},o.unstable_shouldYield=F,o.unstable_wrapCallback=function(j){var G=S;return function(){var ae=S;S=G;try{return j.apply(this,arguments)}finally{S=ae}}}})(Eh)),Eh}var y_;function u1(){return y_||(y_=1,Mh.exports=c1()),Mh.exports}var bh={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M_;function f1(){if(M_)return Bn;M_=1;var o=Wp();function t(y){var _="https://react.dev/errors/"+y;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)_+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+y+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function m(y,_,S){var T=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:T==null?null:T===d?d:""+T,children:y,containerInfo:_,implementation:S}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(y,_){if(y==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Bn.browser=function(y){return{$$typeof:f,_reason:y}},Bn.createPortal=function(y,_){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(t(299));return m(y,_,null,S)},Bn.flushSync=function(y){var _=p.T,S=s.p;try{if(p.T=null,s.p=2,y)return y()}finally{p.T=_,s.p=S,s.d.f()}},Bn.preconnect=function(y,_){typeof y=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,s.d.C(y,_))},Bn.prefetchDNS=function(y){typeof y=="string"&&s.d.D(y)},Bn.preinit=function(y,_){if(typeof y=="string"&&_&&typeof _.as=="string"){var S=_.as,T=g(S,_.crossOrigin),b=typeof _.integrity=="string"?_.integrity:void 0,L=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;S==="style"?s.d.S(y,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:T,integrity:b,fetchPriority:L}):S==="script"&&s.d.X(y,{crossOrigin:T,integrity:b,fetchPriority:L,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Bn.preinitModule=function(y,_){if(typeof y=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var S=g(_.as,_.crossOrigin);s.d.M(y,{crossOrigin:S,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&s.d.M(y)},Bn.preload=function(y,_){if(typeof y=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var S=_.as,T=g(S,_.crossOrigin);s.d.L(y,S,{crossOrigin:T,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Bn.preloadModule=function(y,_){if(typeof y=="string")if(_){var S=g(_.as,_.crossOrigin);s.d.m(y,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:S,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else s.d.m(y)},Bn.requestFormReset=function(y){s.d.r(y)},Bn.unstable_batchedUpdates=function(y,_){return y(_)},Bn.useFormState=function(y,_,S){return p.H.useFormState(y,_,S)},Bn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var E_;function d1(){if(E_)return bh.exports;E_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),bh.exports=f1(),bh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b_;function h1(){if(b_)return hl;b_=1;var o=u1(),t=Wp(),i=d1();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(f(e)!==e)throw Error(s(188))}function g(e){var n=e.alternate;if(!n){if(n=f(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return p(c),e;if(u===r)return p(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var x=!1,A=c.child;A;){if(A===a){x=!0,a=c,r=u;break}if(A===r){x=!0,r=c,a=u;break}A=A.sibling}if(!x){for(A=u.child;A;){if(A===a){x=!0,a=u,r=c;break}if(A===r){x=!0,r=u,a=c;break}A=A.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function y(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=y(e),n!==null)return n;e=e.sibling}return null}function _(e,n,a,r,c,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,c,u)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&_(e.child,n,a,r,c,u))return!0;e=e.sibling}return!1}function S(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function T(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function b(e){var n=[null,null],a=S(e);return a===null||L(n,e,a.child,{foundSelf:!1}),n}function L(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&L(e,n,a.child,r))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var E=null,N=null;function B(e,n,a){return e===a?!0:e===n?(E=e,!0):!1}function U(e,n,a){return e===a?(N=e,!1):e===n?(N!==null&&(E=e),!0):!1}function P(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function O(e,n,a){for(var r=0,c=e;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)e=a(e),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var v=Object.assign,w=Symbol.for("react.element"),k=Symbol.for("react.transitional.element"),F=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),V=Symbol.for("react.profiler"),ne=Symbol.for("react.consumer"),te=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),ie=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),we=Symbol.for("react.activity"),Ne=Symbol.for("react.legacy_hidden"),Fe=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),K=Symbol.for("react.recoverable"),J=Symbol.iterator;function he(e){return e===null||typeof e!="object"?null:(e=J&&e[J]||e["@@iterator"],typeof e=="function"?e:null)}var fe=Symbol.for("react.client.reference");function be(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===fe?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Y:return"Fragment";case V:return"Profiler";case Z:return"StrictMode";case G:return"Suspense";case ae:return"SuspenseList";case we:return"Activity";case D:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case F:return"Portal";case te:return e.displayName||"Context";case ne:return(e._context.displayName||"Context")+".Consumer";case j:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ie:return n=e.displayName||null,n!==null?n:be(e.type)||"Memo";case ue:n=e._payload,e=e._init;try{return be(e(n))}catch{}}return null}var We=Array.isArray,ye=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xe={pending:!1,data:null,method:null,action:null},Ce=[],nt=-1;function Ye(e){return{current:e}}function ft(e){0>nt||(e.current=Ce[nt],Ce[nt]=null,nt--)}function Ze(e,n){nt++,Ce[nt]=e.current,e.current=n}var Ct=Ye(null),gt=Ye(null),Ht=Ye(null),cn=Ye(null);function Vt(e,n){switch(Ze(Ht,n),Ze(gt,e),Ze(Ct,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Tx(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Tx(n),e=Ax(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ft(Ct),Ze(Ct,e)}function X(){ft(Ct),ft(gt),ft(Ht)}function $t(e){var n=e.memoizedState;n!==null&&(Wr._currentValue=n.memoizedState,Ze(cn,e)),n=Ct.current;var a=Ax(n,e.type);n!==a&&(Ze(gt,e),Ze(Ct,a))}function Tt(e){gt.current===e&&(ft(Ct),ft(gt)),cn.current===e&&(ft(cn),Wr._currentValue=xe)}var Gt,Ue;function jt(e){if(Gt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Gt=n&&n[1]||"",Ue=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Gt+e+Ue}var st=!1;function dt(e,n){if(!e||st)return"";st=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Ee=function(){throw Error()};if(Object.defineProperty(Ee.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Ee,[])}catch(Ve){var Q=Ve}Reflect.construct(e,[],Ee)}else{try{Ee.call()}catch(Ve){Q=Ve}Ee=!1;try{var le=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Ee=!0,new e}finally{Ee&&(le!==void 0?Object.defineProperty(e.prototype,"props",le):delete e.prototype.props)}}}else{try{throw Error()}catch(Ve){Q=Ve}(Ee=e())&&typeof Ee.catch=="function"&&Ee.catch(function(){})}}catch(Ve){if(Ve&&Q&&typeof Ve.stack=="string")return[Ve.stack,Q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),x=u[0],A=u[1];if(x&&A){var z=x.split(`
`),ee=A.split(`
`);for(c=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;c<ee.length&&!ee[c].includes("DetermineComponentFrameRoot");)c++;if(r===z.length||c===ee.length)for(r=z.length-1,c=ee.length-1;1<=r&&0<=c&&z[r]!==ee[c];)c--;for(;1<=r&&0<=c;r--,c--)if(z[r]!==ee[c]){if(r!==1||c!==1)do if(r--,c--,0>c||z[r]!==ee[c]){var de=`
`+z[r].replace(" at new "," at ");return e.displayName&&de.includes("<anonymous>")&&(de=de.replace("<anonymous>",e.displayName)),de}while(1<=r&&0<=c);break}}}finally{st=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?jt(a):""}function I(e,n){switch(e.tag){case 26:case 27:case 5:return jt(e.type);case 16:return jt("Lazy");case 13:return e.child!==n&&n!==null?jt("Suspense Fallback"):jt("Suspense");case 19:return jt("SuspenseList");case 0:case 15:return dt(e.type,!1);case 11:return dt(e.type.render,!1);case 1:return dt(e.type,!0);case 31:return jt("Activity");case 30:return jt("ViewTransition");default:return""}}function R(e){try{var n="",a=null;do n+=I(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var re=Object.prototype.hasOwnProperty,Ae=o.unstable_scheduleCallback,Me=o.unstable_cancelCallback,Pe=o.unstable_shouldYield,Be=o.unstable_requestPaint,ge=o.unstable_now,ve=o.unstable_getCurrentPriorityLevel,Ie=o.unstable_ImmediatePriority,Je=o.unstable_UserBlockingPriority,H=o.unstable_NormalPriority,_e=o.unstable_LowPriority,Re=o.unstable_IdlePriority,Le=o.log,Ge=o.unstable_setDisableYieldValue,He=null,tt=null;function Te(e){if(typeof Le=="function"&&Ge(e),tt&&typeof tt.setStrictMode=="function")try{tt.setStrictMode(He,e)}catch{}}var lt=Math.clz32?Math.clz32:St,it=Math.log,Xe=Math.LN2;function St(e){return e>>>=0,e===0?32:31-(it(e)/Xe|0)|0}var rn=256,Hn=262144,Ts=4194304;function Li(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function sr(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,u=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var A=r&134217727;return A!==0?(r=A&~u,r!==0?c=Li(r):(x&=A,x!==0?c=Li(x):a||(a=A&~e,a!==0&&(c=Li(a))))):(A=r&~u,A!==0?c=Li(A):x!==0?c=Li(x):a||(a=r&~e,a!==0&&(c=Li(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Ha(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function vo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-lt(a),c=1<<r;n|=e[r],a&=~c}return n}function ha(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rr(){var e=Ts;return Ts<<=1,(Ts&62914560)===0&&(Ts=4194304),e}function or(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Ga(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function lr(e,n,a,r,c,u){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var A=e.entanglements,z=e.expirationTimes,ee=e.hiddenUpdates;for(a=x&~a;0<a;){var de=31-lt(a),Ee=1<<de;A[de]=0,z[de]=-1;var Q=ee[de];if(Q!==null)for(ee[de]=null,de=0;de<Q.length;de++){var le=Q[de];le!==null&&(le.lane&=-536870913)}a&=~Ee}r!==0&&So(e,r,0),u!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=u&~(x&~n))}function So(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-lt(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function yo(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-lt(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function ka(e,n){var a=n&-n;return a=(a&42)!==0?1:Mo(a),(a&(e.suspendedLanes|n))!==0?0:a}function Mo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function cr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Eo(){var e=De.p;return e!==0?e:(e=window.event,e===void 0?32:c_(e.type))}function Ll(e,n){var a=De.p;try{return De.p=e,n()}finally{De.p=a}}var Ui=Math.random().toString(36).slice(2),bn="__reactFiber$"+Ui,Un="__reactProps$"+Ui,C="__reactContainer$"+Ui,q="__reactEvents$"+Ui,me="__reactListeners$"+Ui,oe="__reactHandles$"+Ui,ce="__reactResources$"+Ui,Oe="__reactMarker$"+Ui,Ke="__reactLoad$"+Ui;function ze(e){delete e[bn],delete e[Un],delete e[me],delete e[oe]}function ke(e){var n;if(n=e[bn])return n;for(var a=e.parentNode;a;){if(n=a[C]||a[bn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Vx(e);e!==null;){if(a=e[bn])return a;e=Vx(e)}return n}e=a,a=e.parentNode}return null}function at(e){if(e=e[bn]||e[C]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ct(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function _t(e){var n=e[ce];return n||(n=e[ce]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function je(e){e[Oe]=!0}function Et(e){e[Ke]=void 0}var on=new Set,Yt={};function It(e,n){fn(e,n),fn(e+"Capture",n)}function fn(e,n){for(Yt[e]=n,e=0;e<n.length;e++)on.add(n[e])}var $e=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wn={},Ft={};function pa(e){return re.call(Ft,e)?!0:re.call(wn,e)?!1:$e.test(e)?Ft[e]=!0:(wn[e]=!0,!1)}var ht=!1;function As(){var e=ht;return ht=!1,e}function ri(e,n,a){if(pa(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function vi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function vt(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function kt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Qn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function tn(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,u.call(this,x)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function dn(e){if(!e._valueTracker){var n=Qn(e)?"checked":"value";e._valueTracker=tn(e,n,""+e[n])}}function oi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=Qn(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var Ul=/[\n"\\]/g;function Si(e){return e.replace(Ul,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Zu(e,n,a,r,c,u,x,A){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+kt(n)):e.value!==""+kt(n)&&(e.value=""+kt(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?x==="number"&&e.value==n?Ku(e,kt(e.value)):Ku(e,kt(n)):a!=null?Ku(e,kt(a)):r!=null&&e.removeAttribute("value"),c==null&&u!=null&&(e.defaultChecked=!!u),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+kt(A):e.removeAttribute("name")}function pm(e,n,a,r,c,u,x,A){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){dn(e);return}a=a!=null?""+kt(a):"",n=n!=null?""+kt(n):a,A||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=A?e.checked:!!r,e.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),dn(e)}function Ku(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function ur(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+kt(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function mm(e,n,a){if(n!=null&&(n=""+kt(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+kt(a):""}function gm(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(We(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=kt(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),dn(e)}function fr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var CS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function xm(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||CS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function _m(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",ht=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(xm(e,c,r),ht=!0)}else for(var u in n)n.hasOwnProperty(u)&&xm(e,u,n[u])}function Qu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),NS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ol(e){return NS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function qi(){}var Ju=null;function $u(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dr=null,hr=null;function vm(e){var n=at(e);if(n&&(e=n.stateNode)){var a=e[Un]||null;e:switch(e=n.stateNode,n.type){case"input":if(Zu(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Si(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[Un]||null;if(!c)throw Error(s(90));Zu(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&oi(r)}break e;case"textarea":mm(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&ur(e,!!a.multiple,n,!1)}}}var ef=!1;function Sm(e,n,a){if(ef)return e(n,a);ef=!0;try{var r=e(n);return r}finally{if(ef=!1,(dr!==null||hr!==null)&&(Oc(),dr&&(n=dr,e=hr,hr=dr=null,vm(n),e)))for(n=0;n<e.length;n++)vm(e[n])}}function bo(e,n){var a=e.stateNode;if(a===null)return null;var r=a[Un]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ma=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tf=!1;if(ma)try{var To={};Object.defineProperty(To,"passive",{get:function(){tf=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{tf=!1}var Va=null,nf=null,Pl=null;function ym(){if(Pl)return Pl;var e,n=nf,a=n.length,r,c="value"in Va?Va.value:Va.textContent,u=c.length;for(e=0;e<a&&n[e]===c[e];e++);var x=a-e;for(r=1;r<=x&&n[a-r]===c[u-r];r++);return Pl=c.slice(e,1<r?1-r:void 0)}function Il(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function zl(){return!0}function Mm(){return!1}function Xn(e){function n(a,r,c,u,x){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=x,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(a=e[A],this[A]=a?a(u):u[A]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?zl:Mm,this.isPropagationStopped=Mm,this}return v(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=zl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=zl)},persist:function(){},isPersistent:zl}),n}var ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fl=Xn(ja),Ao=v({},ja,{view:0,detail:0}),DS=Xn(Ao),af,sf,Ro,Bl=v({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:of,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ro&&(Ro&&e.type==="mousemove"?(af=e.screenX-Ro.screenX,sf=e.screenY-Ro.screenY):sf=af=0,Ro=e),af)},movementY:function(e){return"movementY"in e?e.movementY:sf}}),Em=Xn(Bl),LS=v({},Bl,{dataTransfer:0}),US=Xn(LS),OS=v({},Ao,{relatedTarget:0}),rf=Xn(OS),PS=v({},ja,{animationName:0,elapsedTime:0,pseudoElement:0}),IS=Xn(PS),zS=v({},ja,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),FS=Xn(zS),BS=v({},ja,{data:0}),bm=Xn(BS),HS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},GS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function VS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=kS[e])?!!n[e]:!1}function of(){return VS}var jS=v({},Ao,{key:function(e){if(e.key){var n=HS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Il(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?GS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:of,charCode:function(e){return e.type==="keypress"?Il(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Il(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),XS=Xn(jS),WS=v({},Bl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tm=Xn(WS),qS=v({},ja,{submitter:0}),YS=Xn(qS),ZS=v({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:of}),KS=Xn(ZS),QS=v({},ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),JS=Xn(QS),$S=v({},Bl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ey=Xn($S),ty=v({},ja,{newState:0,oldState:0,source:0}),ny=Xn(ty),iy=[9,13,27,32],lf=ma&&"CompositionEvent"in window,Co=null;ma&&"documentMode"in document&&(Co=document.documentMode);var ay=ma&&"TextEvent"in window&&!Co,Am=ma&&(!lf||Co&&8<Co&&11>=Co),Rm=" ",Cm=!1;function wm(e,n){switch(e){case"keyup":return iy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var pr=!1;function sy(e,n){switch(e){case"compositionend":return Nm(n);case"keypress":return n.which!==32?null:(Cm=!0,Rm);case"textInput":return e=n.data,e===Rm&&Cm?null:e;default:return null}}function ry(e,n){if(pr)return e==="compositionend"||!lf&&wm(e,n)?(e=ym(),Pl=nf=Va=null,pr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Am&&n.locale!=="ko"?null:n.data;default:return null}}var oy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!oy[e.type]:n==="textarea"}function Lm(e,n,a,r){dr?hr?hr.push(r):hr=[r]:dr=r,n=Hc(n,"onChange"),0<n.length&&(a=new Fl("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var wo=null,No=null;function ly(e){vx(e,0)}function Hl(e){var n=ct(e);if(oi(n))return e}function Um(e,n){if(e==="change")return n}var Om=!1;if(ma){var cf;if(ma){var uf="oninput"in document;if(!uf){var Pm=document.createElement("div");Pm.setAttribute("oninput","return;"),uf=typeof Pm.oninput=="function"}cf=uf}else cf=!1;Om=cf&&(!document.documentMode||9<document.documentMode)}function Im(){wo&&(wo.detachEvent("onpropertychange",zm),No=wo=null)}function zm(e){if(e.propertyName==="value"&&Hl(No)){var n=[];Lm(n,No,e,$u(e)),Sm(ly,n)}}function cy(e,n,a){e==="focusin"?(Im(),wo=n,No=a,wo.attachEvent("onpropertychange",zm)):e==="focusout"&&Im()}function uy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Hl(No)}function fy(e,n){if(e==="click")return Hl(n)}function dy(e,n){if(e==="input"||e==="change")return Hl(n)}function hy(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var li=typeof Object.is=="function"?Object.is:hy;function Do(e,n){if(li(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!re.call(n,c)||!li(e[c],n[c]))return!1}return!0}function ff(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Fm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Bm(e,n){var a=Fm(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Fm(a)}}function Hm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Hm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Gm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=ff(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=ff(e.document)}return n}function df(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var py=ma&&"documentMode"in document&&11>=document.documentMode,mr=null,hf=null,Lo=null,pf=!1;function km(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;pf||mr==null||mr!==ff(r)||(r=mr,"selectionStart"in r&&df(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Lo&&Do(Lo,r)||(Lo=r,r=Hc(hf,"onSelect"),0<r.length&&(n=new Fl("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=mr)))}function Rs(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var gr={animationend:Rs("Animation","AnimationEnd"),animationiteration:Rs("Animation","AnimationIteration"),animationstart:Rs("Animation","AnimationStart"),transitionrun:Rs("Transition","TransitionRun"),transitionstart:Rs("Transition","TransitionStart"),transitioncancel:Rs("Transition","TransitionCancel"),transitionend:Rs("Transition","TransitionEnd")},mf={},Vm={};ma&&(Vm=document.createElement("div").style,"AnimationEvent"in window||(delete gr.animationend.animation,delete gr.animationiteration.animation,delete gr.animationstart.animation),"TransitionEvent"in window||delete gr.transitionend.transition);function Cs(e){if(mf[e])return mf[e];if(!gr[e])return e;var n=gr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Vm)return mf[e]=n[a];return e}var jm=Cs("animationend"),Xm=Cs("animationiteration"),Wm=Cs("animationstart"),my=Cs("transitionrun"),gy=Cs("transitionstart"),xy=Cs("transitioncancel"),qm=Cs("transitionend"),Ym=new Map,gf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");gf.push("scrollEnd");function Oi(e,n){Ym.set(e,n),It(n,[e])}var _y=0;function ga(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Fi.identifierPrefix;var a=_y++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function Zm(e){if(e==null||typeof e=="string")return e;var n=null,a=Ir;if(a!==null)for(var r=0;r<a.length;r++){var c=e[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function xa(e,n){return e=Zm(e),n=Zm(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Gl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},yi=[],xr=0,xf=0;function kl(){for(var e=xr,n=xf=xr=0;n<e;){var a=yi[n];yi[n++]=null;var r=yi[n];yi[n++]=null;var c=yi[n];yi[n++]=null;var u=yi[n];if(yi[n++]=null,r!==null&&c!==null){var x=r.pending;x===null?c.next=c:(c.next=x.next,x.next=c),r.pending=c}u!==0&&Km(a,c,u)}}function Vl(e,n,a,r){yi[xr++]=e,yi[xr++]=n,yi[xr++]=a,yi[xr++]=r,xf|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function _f(e,n,a,r){return Vl(e,n,a,r),jl(e)}function ws(e,n){return Vl(e,null,null,n),jl(e)}function Km(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=e.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(c=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,c&&n!==null&&(c=31-lt(a),e=u.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function jl(e){if(50<el)throw el=0,Uc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var _r={};function vy(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(e,n,a,r){return new vy(e,n,a,r)}function vf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _a(e,n){var a=e.alternate;return a===null?(a=Jn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Qm(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Xl(e,n,a,r,c,u){var x=0;if(r=e,typeof r=="function")vf(r)&&(x=1);else if(typeof r=="string")x=qM(e,a,Ct.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case we:return e=Jn(31,a,n,c),e.elementType=we,e.lanes=u,e;case Y:return Ns(a.children,c,u,n);case Z:x=8,c|=24;break;case V:return e=Jn(12,a,n,c|2),e.elementType=V,e.lanes=u,e;case G:return e=Jn(13,a,n,c),e.elementType=G,e.lanes=u,e;case ae:return e=Jn(19,a,n,c),e.elementType=ae,e.lanes=u,e;case Ne:case D:return e=c|32,e=Jn(30,a,n,e),e.elementType=D,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case te:x=10;break e;case ne:x=9;break e;case j:x=11;break e;case ie:x=14;break e;case ue:x=16,r=null;break e}x=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=Jn(x,a,n,c),n.elementType=e,n.type=r,n.lanes=u,n}function Ns(e,n,a,r){return e=Jn(7,e,r,n),e.lanes=a,e}function Sf(e,n,a){return e=Jn(6,e,null,n),e.lanes=a,e}function Jm(e){var n=Jn(18,null,null,0);return n.stateNode=e,n}function yf(e,n,a){return n=Jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var $m=new WeakMap;function Mi(e,n){if(typeof e=="object"&&e!==null){var a=$m.get(e);return a!==void 0?a:(n={value:e,source:n,stack:R(n)},$m.set(e,n),n)}return{value:e,source:n,stack:R(n)}}var vr=[],Sr=0,Wl=null,Uo=0,Ei=[],bi=0,Xa=null,Yi=1,Zi="";function va(e,n){vr[Sr++]=Uo,vr[Sr++]=Wl,Wl=e,Uo=n}function e0(e,n,a){Ei[bi++]=Yi,Ei[bi++]=Zi,Ei[bi++]=Xa,Xa=e;var r=Yi;e=Zi;var c=32-lt(r)-1;r&=~(1<<c),a+=1;var u=32-lt(n)+c;if(30<u){var x=c-c%5;u=(r&(1<<x)-1).toString(32),r>>=x,c-=x,Yi=1<<32-lt(n)+c|a<<c|r,Zi=u+e}else Yi=1<<u|a<<c|r,Zi=e}function ql(e){e.return!==null&&(va(e,1),e0(e,1,0))}function Mf(e){for(;e===Wl;)Wl=vr[--Sr],vr[Sr]=null,Uo=vr[--Sr],vr[Sr]=null;for(;e===Xa;)Xa=Ei[--bi],Ei[bi]=null,Zi=Ei[--bi],Ei[bi]=null,Yi=Ei[--bi],Ei[bi]=null}function t0(e,n){Ei[bi++]=Yi,Ei[bi++]=Zi,Ei[bi++]=Xa,Yi=n.id,Zi=n.overflow,Xa=e}var Nn=null,an=null,At=!1,Wa=null,Ti=!1,Ef=Error(s(519));function qa(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oo(Mi(n,e)),Ef}function n0(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[bn]=e,n[Un]=r,a){case"dialog":Dt("cancel",n),Dt("close",n);break;case"iframe":case"object":case"embed":Dt("load",n);break;case"video":case"audio":for(a=0;a<nl.length;a++)Dt(nl[a],n);break;case"source":Dt("error",n);break;case"img":case"image":case"link":Dt("error",n),Dt("load",n);break;case"details":Dt("toggle",n);break;case"input":Dt("invalid",n),pm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Dt("invalid",n);break;case"textarea":Dt("invalid",n),gm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Ex(n.textContent,a)?(r.popover!=null&&(Dt("beforetoggle",n),Dt("toggle",n)),r.onScroll!=null&&Dt("scroll",n),r.onScrollEnd!=null&&Dt("scrollend",n),r.onClick!=null&&(n.onclick=qi),n=!0):n=!1,n||qa(e,!0)}function Yl(e){for(Nn=e.return;Nn;)switch(Nn.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:Nn=Nn.return}}function yr(e){if(e!==Nn)return!1;if(!At)return Yl(e),At=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||$d(e.type,e.memoizedProps)),a=!a),a&&an&&qa(e),Yl(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));an=kx(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));an=kx(e)}else n===27?(n=an,cs(e.type)?(e=lh,lh=null,an=e):an=n):an=Nn?Ri(e.stateNode.nextSibling):null;return!0}function Ds(){an=Nn=null,At=!1}function bf(){var e=Wa;return e!==null&&(ti===null?ti=e:ti.push.apply(ti,e),Wa=null),e}function Oo(e){Wa===null?Wa=[e]:Wa.push(e)}var Tf=Ye(null),Ls=null,Sa=null;function Ya(e,n,a){Ze(Tf,n._currentValue),n._currentValue=a}function ya(e){e._currentValue=Tf.current,ft(Tf)}function Zl(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Af(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var u=c.dependencies;if(u!==null){var x=c.child;u=u.firstContext;e:for(;u!==null;){var A=u;u=c;for(var z=0;z<n.length;z++)if(A.context===n[z]){u.lanes|=a,A=u.alternate,A!==null&&(A.lanes|=a),Zl(u.return,a,e),r||(x=null);break e}u=A.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,u=x.alternate,u!==null&&(u.lanes|=a),Zl(x,a,e),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),Zl(c.return,a,e),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===e){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Us(e,n,a,r){e=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var A=c.type;li(c.pendingProps.value,x.value)||(e!==null?e.push(A):e=[A])}}else if(c===cn.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Wr):e=[Wr])}c=c.return}return e!==null&&Af(n,e,a,r),n.flags|=262144,e!==null}function Kl(e){for(e=e.firstContext;e!==null;){if(!li(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Os(e){Ls=e,Sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function On(e){return i0(Ls,e)}function Ql(e,n){return Ls===null&&Os(e),i0(e,n)}function i0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Sa===null){if(e===null)throw Error(s(308));Sa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Sa=Sa.next=n;return a}var Sy=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},yy=o.unstable_scheduleCallback,My=o.unstable_NormalPriority,vn={$$typeof:te,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Rf(){return{controller:new Sy,data:new Map,refCount:0}}function Po(e){e.refCount--,e.refCount===0&&yy(My,function(){e.controller.abort()})}function a0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Io=null;function Ey(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var zo=null,Cf=0,Ps=0,Mr=null;function by(e,n){if(zo===null){var a=zo=[];Cf=0,Ps=jd(),Mr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Cf++,n.then(s0,s0),n}function s0(){if(--Cf===0&&(Io=null,zo!==null)){Mr!==null&&(Mr.status="fulfilled");var e=zo;zo=null,Ps=0,Mr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Ty(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var r0=ye.S;ye.S=function(e,n){if(Jg=ge(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&by(e,n),Io!==null)for(var a=Hr;a!==null;)a0(a,Io),a=a.next;if(a=e.types,a!==null){for(var r=Hr;r!==null;)a0(r,a),r=r.next;if(Ps!==0){r=Io,r===null&&(r=Io=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}r0!==null&&r0(e,n)};var Is=Ye(null);function wf(){var e=Is.current;return e!==null?e:nn.pooledCache}function Jl(e,n){n===null?Ze(Is,Is.current):Ze(Is,n.pool)}function o0(){var e=wf();return e===null?null:{parent:vn._currentValue,pool:e}}var Er=Error(s(460)),Nf=Error(s(474)),$l=Error(s(542)),ec={then:function(){}};function l0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function c0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(qi,qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,f0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(qi,qi);else{if(e=nn,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,f0(e),e}throw Fs=n,Er}}function zs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Fs=a,Er):a}}var Fs=null;function u0(){if(Fs===null)throw Error(s(459));var e=Fs;return Fs=null,e}function f0(e){if(e===Er||e===$l)throw Error(s(483))}var br=null,Fo=0;function tc(e){var n=Fo;return Fo+=1,br===null&&(br=[]),c0(br,e,n)}function Za(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function nc(e,n){throw n.$$typeof===w?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function d0(e){function n($,W){if(e){var se=$.deletions;se===null?($.deletions=[W],$.flags|=16):se.push(W)}}function a($,W){if(!e)return null;for(;W!==null;)n($,W),W=W.sibling;return null}function r($){for(var W=new Map;$!==null;)$.key===null?W.set($.index,$):W.set($.key,$),$=$.sibling;return W}function c($,W){return $=_a($,W),$.index=0,$.sibling=null,$}function u($,W,se){return $.index=se,e?(se=$.alternate,se!==null?(se=se.index,se<W?($.flags|=2,W):se):($.flags|=134217730,W)):($.flags|=1048576,W)}function x($){return e&&$.alternate===null&&($.flags|=134217730),$}function A($,W,se,Se){return W===null||W.tag!==6?(W=Sf(se,$.mode,Se),W.return=$,W):(W=c(W,se),W.return=$,W)}function z($,W,se,Se){var Qe=se.type;return Qe===Y?($=de($,W,se.props.children,Se,se.key),Za($,se),$):W!==null&&(W.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===ue&&zs(Qe)===W.type)?(W=c(W,se.props),Za(W,se),W.return=$,W):(W=Xl(se.type,se.key,se.props,null,$.mode,Se),Za(W,se),W.return=$,W)}function ee($,W,se,Se){return W===null||W.tag!==4||W.stateNode.containerInfo!==se.containerInfo||W.stateNode.implementation!==se.implementation?(W=yf(se,$.mode,Se),W.return=$,W):(W=c(W,se.children||[]),W.return=$,W)}function de($,W,se,Se,Qe){return W===null||W.tag!==7?(W=Ns(se,$.mode,Se,Qe),W.return=$,W):(W=c(W,se),W.return=$,W)}function Ee($,W,se){if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return W=Sf(""+W,$.mode,se),W.return=$,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case k:return se=Xl(W.type,W.key,W.props,null,$.mode,se),Za(se,W),se.return=$,se;case F:return W=yf(W,$.mode,se),W.return=$,W;case ue:return W=zs(W),Ee($,W,se)}if(We(W)||he(W))return W=Ns(W,$.mode,se,null),W.return=$,W;if(typeof W.then=="function")return Ee($,tc(W),se);if(W.$$typeof===te)return Ee($,Ql($,W),se);nc($,W)}return null}function Q($,W,se,Se){var Qe=W!==null?W.key:null;if(typeof se=="string"&&se!==""||typeof se=="number"||typeof se=="bigint")return Qe!==null?null:A($,W,""+se,Se);if(typeof se=="object"&&se!==null){switch(se.$$typeof){case k:return se.key===Qe?z($,W,se,Se):null;case F:return se.key===Qe?ee($,W,se,Se):null;case ue:return se=zs(se),Q($,W,se,Se)}if(We(se)||he(se))return Qe!==null?null:de($,W,se,Se,null);if(typeof se.then=="function")return Q($,W,tc(se),Se);if(se.$$typeof===te)return Q($,W,Ql($,se),Se);nc($,se)}return null}function le($,W,se,Se,Qe){if(typeof Se=="string"&&Se!==""||typeof Se=="number"||typeof Se=="bigint")return $=$.get(se)||null,A(W,$,""+Se,Qe);if(typeof Se=="object"&&Se!==null){switch(Se.$$typeof){case k:return $=$.get(Se.key===null?se:Se.key)||null,z(W,$,Se,Qe);case F:return $=$.get(Se.key===null?se:Se.key)||null,ee(W,$,Se,Qe);case ue:return Se=zs(Se),le($,W,se,Se,Qe)}if(We(Se)||he(Se))return $=$.get(se)||null,de(W,$,Se,Qe,null);if(typeof Se.then=="function")return le($,W,se,tc(Se),Qe);if(Se.$$typeof===te)return le($,W,se,Ql(W,Se),Qe);nc(W,Se)}return null}function Ve($,W,se,Se){for(var Qe=null,Ot=null,rt=W,ut=W=0,Mn=null;rt!==null&&ut<se.length;ut++){rt.index>ut?(Mn=rt,rt=null):Mn=rt.sibling;var Bt=Q($,rt,se[ut],Se);if(Bt===null){rt===null&&(rt=Mn);break}e&&rt&&Bt.alternate===null&&n($,rt),W=u(Bt,W,ut),Ot===null?Qe=Bt:Ot.sibling=Bt,Ot=Bt,rt=Mn}if(ut===se.length)return a($,rt),At&&va($,ut),Qe;if(rt===null){for(;ut<se.length;ut++)rt=Ee($,se[ut],Se),rt!==null&&(W=u(rt,W,ut),Ot===null?Qe=rt:Ot.sibling=rt,Ot=rt);return At&&va($,ut),Qe}for(rt=r(rt);ut<se.length;ut++)Mn=le(rt,$,ut,se[ut],Se),Mn!==null&&(e&&(Bt=Mn.alternate,Bt!==null&&rt.delete(Bt.key===null?ut:Bt.key)),W=u(Mn,W,ut),Ot===null?Qe=Mn:Ot.sibling=Mn,Ot=Mn);return e&&rt.forEach(function(ps){return n($,ps)}),At&&va($,ut),Qe}function et($,W,se,Se){if(se==null)throw Error(s(151));for(var Qe=null,Ot=null,rt=W,ut=W=0,Mn=null,Bt=se.next();rt!==null&&!Bt.done;ut++,Bt=se.next()){rt.index>ut?(Mn=rt,rt=null):Mn=rt.sibling;var ps=Q($,rt,Bt.value,Se);if(ps===null){rt===null&&(rt=Mn);break}e&&rt&&ps.alternate===null&&n($,rt),W=u(ps,W,ut),Ot===null?Qe=ps:Ot.sibling=ps,Ot=ps,rt=Mn}if(Bt.done)return a($,rt),At&&va($,ut),Qe;if(rt===null){for(;!Bt.done;ut++,Bt=se.next())Bt=Ee($,Bt.value,Se),Bt!==null&&(W=u(Bt,W,ut),Ot===null?Qe=Bt:Ot.sibling=Bt,Ot=Bt);return At&&va($,ut),Qe}for(rt=r(rt);!Bt.done;ut++,Bt=se.next())Bt=le(rt,$,ut,Bt.value,Se),Bt!==null&&(e&&(Mn=Bt.alternate,Mn!==null&&rt.delete(Mn.key===null?ut:Mn.key)),W=u(Bt,W,ut),Ot===null?Qe=Bt:Ot.sibling=Bt,Ot=Bt);return e&&rt.forEach(function(s1){return n($,s1)}),At&&va($,ut),Qe}function Mt($,W,se,Se){if(typeof se=="object"&&se!==null&&se.type===Y&&se.key===null&&se.props.ref===void 0&&(se=se.props.children),typeof se=="object"&&se!==null){switch(se.$$typeof){case k:e:{for(var Qe=se.key;W!==null;){if(W.key===Qe){if(Qe=se.type,Qe===Y){if(W.tag===7){a($,W.sibling),Se=c(W,se.props.children),Za(Se,se),Se.return=$,$=Se;break e}}else if(W.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===ue&&zs(Qe)===W.type){a($,W.sibling),Se=c(W,se.props),Za(Se,se),Se.return=$,$=Se;break e}a($,W);break}else n($,W);W=W.sibling}se.type===Y?(Se=Ns(se.props.children,$.mode,Se,se.key),Za(Se,se),Se.return=$,$=Se):(Se=Xl(se.type,se.key,se.props,null,$.mode,Se),Za(Se,se),Se.return=$,$=Se)}return x($);case F:e:{for(Qe=se.key;W!==null;){if(W.key===Qe)if(W.tag===4&&W.stateNode.containerInfo===se.containerInfo&&W.stateNode.implementation===se.implementation){a($,W.sibling),Se=c(W,se.children||[]),Se.return=$,$=Se;break e}else{a($,W);break}else n($,W);W=W.sibling}Se=yf(se,$.mode,Se),Se.return=$,$=Se}return x($);case ue:return se=zs(se),Mt($,W,se,Se)}if(We(se))return Ve($,W,se,Se);if(he(se)){if(Qe=he(se),typeof Qe!="function")throw Error(s(150));return se=Qe.call(se),et($,W,se,Se)}if(typeof se.then=="function")return Mt($,W,tc(se),Se);if(se.$$typeof===te)return Mt($,W,Ql($,se),Se);nc($,se)}return typeof se=="string"&&se!==""||typeof se=="number"||typeof se=="bigint"?(se=""+se,W!==null&&W.tag===6?(a($,W.sibling),Se=c(W,se),Se.return=$,$=Se):(a($,W),Se=Sf(se,$.mode,Se),Se.return=$,$=Se),x($)):a($,W)}return function($,W,se,Se){try{Fo=0;var Qe=Mt($,W,se,Se);return br=null,Qe}catch(rt){if(rt===Er||rt===$l)throw rt;var Ot=Jn(29,rt,null,$.mode);return Ot.lanes=Se,Ot.return=$,Ot}finally{}}}var Bs=d0(!0),h0=d0(!1),Ka=!1;function Df(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Qa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ja(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Xt&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=jl(e),Km(e,null,a),n}return Vl(e,r,n,a),jl(e)}function Bo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,yo(e,a)}}function Uf(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=x:u=u.next=x,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Of=!1;function Ho(){if(Of){var e=Mr;if(e!==null)throw e}}function Go(e,n,a,r){Of=!1;var c=e.updateQueue;Ka=!1;var u=c.firstBaseUpdate,x=c.lastBaseUpdate,A=c.shared.pending;if(A!==null){c.shared.pending=null;var z=A,ee=z.next;z.next=null,x===null?u=ee:x.next=ee,x=z;var de=e.alternate;de!==null&&(de=de.updateQueue,A=de.lastBaseUpdate,A!==x&&(A===null?de.firstBaseUpdate=ee:A.next=ee,de.lastBaseUpdate=z))}if(u!==null){var Ee=c.baseState;x=0,de=ee=z=null,A=u;do{var Q=A.lane&-536870913,le=Q!==A.lane;if(le?(Ut&Q)===Q:(r&Q)===Q){Q!==0&&Q===Ps&&(Of=!0),de!==null&&(de=de.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var Ve=e,et=A;Q=n;var Mt=a;switch(et.tag){case 1:if(Ve=et.payload,typeof Ve=="function"){Ee=Ve.call(Mt,Ee,Q);break e}Ee=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=et.payload,Q=typeof Ve=="function"?Ve.call(Mt,Ee,Q):Ve,Q==null)break e;Ee=v({},Ee,Q);break e;case 2:Ka=!0}}Q=A.callback,Q!==null&&(e.flags|=64,le&&(e.flags|=8192),le=c.callbacks,le===null?c.callbacks=[Q]:le.push(Q))}else le={lane:Q,tag:A.tag,payload:A.payload,callback:A.callback,next:null},de===null?(ee=de=le,z=Ee):de=de.next=le,x|=Q;if(A=A.next,A===null){if(A=c.shared.pending,A===null)break;le=A,A=le.next,le.next=null,c.lastBaseUpdate=le,c.shared.pending=null}}while(!0);de===null&&(z=Ee),c.baseState=z,c.firstBaseUpdate=ee,c.lastBaseUpdate=de,u===null&&(c.shared.lanes=0),ss|=x,e.lanes=x,e.memoizedState=Ee}}function p0(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function m0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)p0(a[e],n)}var $a=Ye(null),ic=Ye(0);function g0(e,n){e=Aa,Ze(ic,e),Ze($a,n),Aa=e|n.baseLanes}function Pf(){Ze(ic,Aa),Ze($a,$a.current)}function If(){Aa=ic.current,ft($a),ft(ic)}var Pn=Ye(null),Gn=null;function es(e){var n=e.alternate;Ze(In,In.current&1),Ze(Pn,e),Gn===null&&(n===null||$a.current!==null||n.memoizedState!==null)&&(Gn=e)}function zf(e){Ze(In,In.current),Ze(Pn,e),Gn===null&&(Gn=e)}function x0(e){e.tag===22?(Ze(In,In.current),Ze(Pn,e),Gn===null&&(Gn=e)):ts()}function ts(){Ze(In,In.current),Ze(Pn,Pn.current)}function ci(e){ft(Pn),Gn===e&&(Gn=null),ft(In)}var In=Ye(0);function ko(e,n){Ze(Pn,Pn.current),Ze(In,n)}function Ff(e){ft(In),ft(Pn),Gn===e&&(Gn=null)}function ac(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||rh(a)||oh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ma=0,yt=null,en=null,Sn=null,sc=!1,Tr=!1,Hs=!1,rc=0,Vo=0,Ar=null,Ay=0;function mn(){throw Error(s(321))}function Bf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!li(e[a],n[a]))return!1;return!0}function Hf(e,n,a,r,c,u){return Ma=u,yt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ye.H=e===null||e.memoizedState===null?eg:tg,Hs=!1,u=a(r,c),Hs=!1,Tr&&(u=v0(n,a,r,c)),_0(e),u}function _0(e){ye.H=hc;var n=en!==null&&en.next!==null;if(Ma=0,Sn=en=yt=null,sc=!1,Vo=0,Ar=null,n)throw Error(s(300));e===null||yn||(e=e.dependencies,e!==null&&Kl(e)&&(yn=!0))}function v0(e,n,a,r){yt=e;var c=0;do{if(Tr&&(Ar=null),Vo=0,Tr=!1,25<=c)throw Error(s(301));if(c+=1,Sn=en=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}ye.H=Oy,u=n(a,r)}while(Tr);return u}function Ry(){var e=ye.H,n=e.useState()[0];return n=typeof n.then=="function"?jo(n):n,e=e.useState()[0],(en!==null?en.memoizedState:null)!==e&&(yt.flags|=1024),n}function Gf(){var e=rc!==0;return rc=0,e}function kf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Vf(e){if(sc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}sc=!1}Ma=0,Sn=en=yt=null,Tr=!1,Vo=rc=0,Ar=null}function Wn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?yt.memoizedState=Sn=e:Sn=Sn.next=e,Sn}function _n(){if(en===null){var e=yt.alternate;e=e!==null?e.memoizedState:null}else e=en.next;var n=Sn===null?yt.memoizedState:Sn.next;if(n!==null)Sn=n,en=e;else{if(e===null)throw yt.alternate===null?Error(s(467)):Error(s(310));en=e,e={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},Sn===null?yt.memoizedState=Sn=e:Sn=Sn.next=e}return Sn}function oc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(e){var n=Vo;return Vo+=1,Ar===null&&(Ar=[]),e=c0(Ar,e,n),n=yt,(Sn===null?n.memoizedState:Sn.next)===null&&(n=n.alternate,ye.H=n===null||n.memoizedState===null?eg:tg),e}function lc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return jo(e);if(e.$$typeof===K)return;if(e.$$typeof===te)return On(e)}throw Error(s(438,String(e)))}function jf(e){var n=null,a=yt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=yt.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=oc(),yt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=Fe;return n.index++,a}function Ea(e,n){return typeof n=="function"?n(e):n}function cc(e){var n=_n();return Xf(n,en,e)}function Xf(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,u=r.pending;if(u!==null){if(c!==null){var x=c.next;c.next=u.next,u.next=x}n.baseQueue=c=u,r.pending=null}if(u=e.baseState,c===null)e.memoizedState=u;else{n=c.next;var A=x=null,z=null,ee=n,de=!1;do{var Ee=ee.lane&-536870913;if(Ee!==ee.lane?(Ut&Ee)===Ee:(Ma&Ee)===Ee){var Q=ee.revertLane;if(Q===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),Ee===Ps&&(de=!0);else if((Ma&Q)===Q){ee=ee.next,Q===Ps&&(de=!0);continue}else Ee={lane:0,revertLane:ee.revertLane,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},z===null?(A=z=Ee,x=u):z=z.next=Ee,yt.lanes|=Q,ss|=Q;Ee=ee.action,Hs&&a(u,Ee),u=ee.hasEagerState?ee.eagerState:a(u,Ee)}else Q={lane:Ee,revertLane:ee.revertLane,gesture:ee.gesture,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},z===null?(A=z=Q,x=u):z=z.next=Q,yt.lanes|=Ee,ss|=Ee;ee=ee.next}while(ee!==null&&ee!==n);if(z===null?x=u:z.next=A,!li(u,e.memoizedState)&&(yn=!0,de&&(a=Mr,a!==null)))throw a;e.memoizedState=u,e.baseState=x,e.baseQueue=z,r.lastRenderedState=u}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Wf(e){var n=_n(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do u=e(u,x.action),x=x.next;while(x!==c);li(u,n.memoizedState)||(yn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function S0(e,n,a){var r=yt,c=_n(),u=At;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!li((en||c).memoizedState,a);if(x&&(c.memoizedState=a,yn=!0),c=c.queue,Zf(E0.bind(null,r,c,e),[e]),e=c.getSnapshot!==n||x||Sn!==null&&(Sn.memoizedState.tag&1)!==0,Rr(e?9:8,{destroy:void 0},M0.bind(null,r,c,a,n),null),e){if(r.flags|=2048,nn===null)throw Error(s(349));u||(Ma&127)!==0||y0(r,n,a)}return a}function y0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=yt.updateQueue,n===null?(n=oc(),yt.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function M0(e,n,a,r){n.value=a,n.getSnapshot=r,b0(n)&&T0(e)}function E0(e,n,a){return a(function(){b0(n)&&T0(e)})}function b0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!li(e,a)}catch{return!0}}function T0(e){var n=ws(e,2);n!==null&&ni(n,e,2)}function qf(e){var n=Wn();if(typeof e=="function"){var a=e;if(e=a(),Hs){Te(!0);try{a()}finally{Te(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:e},n}function A0(e,n,a,r){return e.baseState=a,Xf(e,en,typeof r=="function"?r:Ea)}function Cy(e,n,a,r,c){if(dc(e))throw Error(s(485));if(e=n.action,e!==null){var u={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){u.listeners.push(x)}};ye.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,R0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function R0(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var u=ye.T,x={};x.types=u!==null?u.types:null,ye.T=x;try{var A=a(c,r),z=ye.S;z!==null&&z(x,A),C0(e,n,A)}catch(ee){Yf(e,n,ee)}finally{u!==null&&x.types!==null&&(u.types=x.types),ye.T=u}}else try{u=a(c,r),C0(e,n,u)}catch(ee){Yf(e,n,ee)}}function C0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){w0(e,n,r)},function(r){return Yf(e,n,r)}):w0(e,n,a)}function w0(e,n,a){n.status="fulfilled",n.value=a,N0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,R0(e,a)))}function Yf(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,N0(n),n=n.next;while(n!==r)}e.action=null}function N0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function D0(e,n){return n}function L0(e,n){if(At){var a=nn.formState;if(a!==null){e:{var r=yt;if(At){if(an){t:{for(var c=an,u=Ti;c.nodeType!==8;){if(!u){c=null;break t}if(c=Ri(c.nextSibling),c===null){c=null;break t}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){an=Ri(c.nextSibling),r=c.data==="F!";break e}}qa(r)}r=!1}r&&(n=a[0])}}return a=Wn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:D0,lastRenderedState:n},a.queue=r,a=Q0.bind(null,yt,r),r.dispatch=a,r=qf(!1),u=ed.bind(null,yt,!1,r.queue),r=Wn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=Cy.bind(null,yt,c,u,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function U0(e){var n=_n();return O0(n,en,e)}function O0(e,n,a){if(n=Xf(e,n,D0)[0],e=cc(Ea)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=jo(n)}catch(x){throw x===Er?$l:x}else r=n;n=_n();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(yt.flags|=2048,Rr(9,{destroy:void 0},wy.bind(null,c,a),null)),[r,u,e]}function wy(e,n){e.action=n}function P0(e){var n=_n(),a=en;if(a!==null)return O0(n,a,e);_n(),n=n.memoizedState,a=_n();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Rr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=yt.updateQueue,n===null&&(n=oc(),yt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function I0(){return _n().memoizedState}function uc(e,n,a,r){var c=Wn();yt.flags|=e,c.memoizedState=Rr(1|n,{destroy:void 0},a,r===void 0?null:r)}function fc(e,n,a,r){var c=_n();r=r===void 0?null:r;var u=c.memoizedState.inst;en!==null&&r!==null&&Bf(r,en.memoizedState.deps)?c.memoizedState=Rr(n,u,a,r):(yt.flags|=e,c.memoizedState=Rr(1|n,u,a,r))}function z0(e,n){uc(8390656,8,e,n)}function Zf(e,n){fc(2048,8,e,n)}function Ny(e){yt.flags|=4;var n=yt.updateQueue;if(n===null)n=oc(),yt.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function F0(e){var n=_n().memoizedState;return Ny({ref:n,nextImpl:e}),function(){if((Xt&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function B0(e,n){return fc(4,2,e,n)}function H0(e,n){return fc(4,4,e,n)}function G0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function k0(e,n,a){a=a!=null?a.concat([e]):null,fc(4,4,G0.bind(null,n,e),a)}function Kf(){}function V0(e,n){var a=_n();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Bf(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function j0(e,n){var a=_n();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Bf(n,r[1]))return r[0];if(r=e(),Hs){Te(!0);try{e()}finally{Te(!1)}}return a.memoizedState=[r,n],r}function Qf(e,n,a){return a===void 0||(Ma&1073741824)!==0&&(Ut&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=ex(),yt.lanes|=e,ss|=e,a)}function X0(e,n,a,r){return li(a,n)?a:$a.current!==null?(e=Qf(e,a,r),li(e,n)||(yn=!0),e):(Ma&106)===0||(Ma&1073741824)!==0&&(Ut&261930)===0?(yn=!0,e.memoizedState=a):(e=ex(),yt.lanes|=e,ss|=e,n)}function W0(e,n,a,r,c){var u=De.p;De.p=u!==0&&8>u?u:8;var x=ye.T,A={};A.types=x!==null?x.types:null,ye.T=A,ed(e,!1,n,a);try{var z=c(),ee=ye.S;if(ee!==null&&ee(A,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var de=Ty(z,r);Xo(e,n,de,hi(e))}else Xo(e,n,r,hi(e))}catch(Ee){Xo(e,n,{then:function(){},status:"rejected",reason:Ee},hi())}finally{De.p=u,x!==null&&A.types!==null&&(x.types=A.types),ye.T=x}}function Dy(){}function Jf(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=q0(e).queue;W0(e,c,n,xe,a===null?Dy:function(){return Y0(e),a(r)})}function q0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:xe,baseState:xe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:xe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Y0(e){var n=q0(e);n.next===null&&(n=e.alternate.memoizedState),Xo(e,n.next.queue,{},hi())}function $f(){return On(Wr)}function Z0(){return _n().memoizedState}function K0(){return _n().memoizedState}function Ly(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=hi();e=Qa(a);var r=Ja(n,e,a);r!==null&&(ni(r,n,a),Bo(r,n,a)),n={cache:Rf()},e.payload=n;return}n=n.return}}function Uy(e,n,a){var r=hi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},dc(e)?J0(n,a):(a=_f(e,n,a,r),a!==null&&(ni(a,e,r),$0(a,n,r)))}function Q0(e,n,a){var r=hi();Xo(e,n,a,r)}function Xo(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(dc(e))J0(n,c);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var x=n.lastRenderedState,A=u(x,a);if(c.hasEagerState=!0,c.eagerState=A,li(A,x))return Vl(e,n,c,0),nn===null&&kl(),!1}catch{}finally{}if(a=_f(e,n,c,r),a!==null)return ni(a,e,r),$0(a,n,r),!0}return!1}function ed(e,n,a,r){if(r={lane:2,revertLane:jd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},dc(e)){if(n)throw Error(s(479))}else n=_f(e,a,r,2),n!==null&&ni(n,e,2)}function dc(e){var n=e.alternate;return e===yt||n!==null&&n===yt}function J0(e,n){Tr=sc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function $0(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,yo(e,a)}}var hc={readContext:On,use:lc,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useLayoutEffect:mn,useInsertionEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useSyncExternalStore:mn,useId:mn,useHostTransitionStatus:mn,useFormState:mn,useActionState:mn,useOptimistic:mn,useMemoCache:mn,useCacheRefresh:mn,useEffectEvent:mn},eg={readContext:On,use:lc,useCallback:function(e,n){return Wn().memoizedState=[e,n===void 0?null:n],e},useContext:On,useEffect:z0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,uc(4194308,4,G0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return uc(4194308,4,e,n)},useInsertionEffect:function(e,n){uc(4,2,e,n)},useMemo:function(e,n){var a=Wn();n=n===void 0?null:n;var r=e();if(Hs){Te(!0);try{e()}finally{Te(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Wn();if(a!==void 0){var c=a(n);if(Hs){Te(!0);try{a(n)}finally{Te(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=Uy.bind(null,yt,e),[r.memoizedState,e]},useRef:function(e){var n=Wn();return e={current:e},n.memoizedState=e},useState:function(e){e=qf(e);var n=e.queue,a=Q0.bind(null,yt,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Kf,useDeferredValue:function(e,n){var a=Wn();return Qf(a,e,n)},useTransition:function(){var e=qf(!1);return e=W0.bind(null,yt,e.queue,!0,!1),Wn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=yt,c=Wn();if(At){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),nn===null)throw Error(s(349));(Ut&127)!==0||y0(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,z0(E0.bind(null,r,u,e),[e]),r.flags|=2048,Rr(9,{destroy:void 0},M0.bind(null,r,u,a,n),null),a},useId:function(){var e=Wn(),n=nn.identifierPrefix;if(At){var a=Zi,r=Yi;a=(r&~(1<<32-lt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=rc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Ay++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:$f,useFormState:L0,useActionState:L0,useOptimistic:function(e){var n=Wn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ed.bind(null,yt,!0,a),a.dispatch=n,[e,n]},useMemoCache:jf,useCacheRefresh:function(){return Wn().memoizedState=Ly.bind(null,yt)},useEffectEvent:function(e){var n=Wn(),a={impl:e};return n.memoizedState=a,function(){if((Xt&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},tg={readContext:On,use:lc,useCallback:V0,useContext:On,useEffect:Zf,useImperativeHandle:k0,useInsertionEffect:B0,useLayoutEffect:H0,useMemo:j0,useReducer:cc,useRef:I0,useState:function(){return cc(Ea)},useDebugValue:Kf,useDeferredValue:function(e,n){var a=_n();return X0(a,en.memoizedState,e,n)},useTransition:function(){var e=cc(Ea)[0],n=_n().memoizedState;return[typeof e=="boolean"?e:jo(e),n]},useSyncExternalStore:S0,useId:Z0,useHostTransitionStatus:$f,useFormState:U0,useActionState:U0,useOptimistic:function(e,n){var a=_n();return A0(a,en,e,n)},useMemoCache:jf,useCacheRefresh:K0,useEffectEvent:F0},Oy={readContext:On,use:lc,useCallback:V0,useContext:On,useEffect:Zf,useImperativeHandle:k0,useInsertionEffect:B0,useLayoutEffect:H0,useMemo:j0,useReducer:Wf,useRef:I0,useState:function(){return Wf(Ea)},useDebugValue:Kf,useDeferredValue:function(e,n){var a=_n();return en===null?Qf(a,e,n):X0(a,en.memoizedState,e,n)},useTransition:function(){var e=Wf(Ea)[0],n=_n().memoizedState;return[typeof e=="boolean"?e:jo(e),n]},useSyncExternalStore:S0,useId:Z0,useHostTransitionStatus:$f,useFormState:P0,useActionState:P0,useOptimistic:function(e,n){var a=_n();return en!==null?A0(a,en,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:jf,useCacheRefresh:K0,useEffectEvent:F0};function td(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:v({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var nd={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=hi(),c=Qa(r);c.payload=n,a!=null&&(c.callback=a),n=Ja(e,c,r),n!==null&&(ni(n,e,r),Bo(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=hi(),c=Qa(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ja(e,c,r),n!==null&&(ni(n,e,r),Bo(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=hi(),r=Qa(a);r.tag=2,n!=null&&(r.callback=n),n=Ja(e,r,a),n!==null&&(ni(n,e,a),Bo(n,e,a))}};function ng(e,n,a,r,c,u,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,u,x):n.prototype&&n.prototype.isPureReactComponent?!Do(a,r)||!Do(c,u):!0}function ig(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&nd.enqueueReplaceState(n,n.state,null)}function Gs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=v({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function ag(e){Gl(e)}function sg(e){console.error(e)}function rg(e){Gl(e)}function pc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function og(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function id(e,n,a){return a=Qa(a),a.tag=3,a.payload={element:null},a.callback=function(){pc(e,n)},a}function lg(e){return e=Qa(e),e.tag=3,e}function cg(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;e.payload=function(){return c(u)},e.callback=function(){og(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){og(n,a,r),typeof c!="function"&&(rs===null?rs=new Set([this]):rs.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function Py(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Us(n,a,c,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?Pc():a.alternate===null&&gn===0&&(gn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===ec?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Gd(e,r,c)),!1;case 22:return a.flags|=65536,r===ec?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Gd(e,r,c)),!1}throw Error(s(435,a.tag))}return Gd(e,r,c),Pc(),!1}if(At)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Ef&&(e=Error(s(422),{cause:r}),Oo(Mi(e,a)))):(r!==Ef&&(n=Error(s(423),{cause:r}),Oo(Mi(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=Mi(r,a),c=id(e.stateNode,r,c),Uf(e,c),gn!==4&&(gn=2)),!1;var u=Error(s(520),{cause:r});if(u=Mi(u,a),$o===null?$o=[u]:$o.push(u),gn!==4&&(gn=2),n===null)return!0;r=Mi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=id(a.stateNode,r,e),Uf(a,e),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(rs===null||!rs.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=lg(c),cg(c,e,a,r),Uf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ad=Error(s(461)),yn=!1;function Tn(e,n,a,r){n.child=e===null?h0(n,null,a,r):Bs(n,e.child,a,r)}function ug(e,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var x={};for(var A in r)A!=="ref"&&(x[A]=r[A])}else x=r;return Os(n),r=Hf(e,n,a,x,u,c),A=Gf(),e!==null&&!yn?(kf(e,n,c),ba(e,n,c)):(At&&A&&ql(n),n.flags|=1,Tn(e,n,r,c),n.child)}function fg(e,n,a,r,c){if(e===null){var u=a.type;return typeof u=="function"&&!vf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,dg(e,n,u,r,c)):(e=Xl(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,!dd(e,c)){var x=u.memoizedProps;if(a=a.compare,a=a!==null?a:Do,a(x,r)&&e.ref===n.ref)return ba(e,n,c)}return n.flags|=1,e=_a(u,r),e.ref=n.ref,e.return=n,n.child=e}function dg(e,n,a,r,c){if(e!==null){var u=e.memoizedProps;if(Do(u,r)&&e.ref===n.ref)if(yn=!1,n.pendingProps=r=u,dd(e,c))(e.flags&131072)!==0&&(yn=!0);else return n.lanes=e.lanes,ba(e,n,c)}return sd(e,n,a,r,c)}function hg(e,n,a,r){var c=r.children,u=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return pg(e,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Jl(n,u!==null?u.cachePool:null),u!==null?g0(n,u):Pf(),x0(n);else return r=n.lanes=536870912,pg(e,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(Jl(n,u.cachePool),g0(n,u),ts(),n.memoizedState=null):(e!==null&&Jl(n,null),Pf(),ts());return Tn(e,n,c,a),n.child}function Wo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function pg(e,n,a,r,c){var u=wf();return u=u===null?null:{parent:vn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},e!==null&&Jl(n,null),Pf(),x0(n),e!==null&&Us(e,n,r,!0),n.childLanes=c,null}function mc(e,n){return n=gc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function mg(e,n,a){return Bs(n,e.child,null,a),e=mc(n,n.pendingProps),e.flags|=2,ci(n),n.memoizedState=null,e}function Iy(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(At){if(r.mode==="hidden")return e=mc(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Wo(null,e);if(zf(n),(e=an)?(e=Gx(e,Ti),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Xa!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=Jm(e),a.return=n,n.child=a,Nn=n,an=null)):e=null,e===null)throw qa(n);return n.lanes=536870912,null}return mc(n,r)}var u=e.memoizedState;if(u!==null){var x=u.dehydrated;if(zf(n),c)if(n.flags&256)n.flags&=-257,n=mg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(yn||Us(e,n,a,!1),c=(a&e.childLanes)!==0,yn||c){if($a.current===null){if(r=nn,r!==null&&(x=ka(r,a),x!==0&&x!==u.retryLane))throw u.retryLane=x,ws(e,x),ni(r,e,x),ad;Pc()}n=mg(e,n,a)}else e=u.treeContext,an=Ri(x.nextSibling),Nn=n,At=!0,Wa=null,Ti=!1,e!==null&&t0(n,e),n=mc(n,r),n.flags|=134221824;return n}return e=_a(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Cr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function sd(e,n,a,r,c){return Os(n),a=Hf(e,n,a,r,void 0,c),r=Gf(),e!==null&&!yn?(kf(e,n,c),ba(e,n,c)):(At&&r&&ql(n),n.flags|=1,Tn(e,n,a,c),n.child)}function gg(e,n,a,r,c,u){return Os(n),n.updateQueue=null,a=v0(n,r,a,c),_0(e),r=Gf(),e!==null&&!yn?(kf(e,n,u),ba(e,n,u)):(At&&r&&ql(n),n.flags|=1,Tn(e,n,a,u),n.child)}function xg(e,n,a,r,c){if(Os(n),n.stateNode===null){var u=_r,x=a.contextType;typeof x=="object"&&x!==null&&(u=On(x)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=nd,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},Df(n),x=a.contextType,u.context=typeof x=="object"&&x!==null?On(x):_r,u.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(td(n,a,x,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(x=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),x!==u.state&&nd.enqueueReplaceState(u,u.state,null),Go(n,r,u,c),Ho(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){u=n.stateNode;var A=n.memoizedProps,z=Gs(a,A);u.props=z;var ee=u.context,de=a.contextType;x=_r,typeof de=="object"&&de!==null&&(x=On(de));var Ee=a.getDerivedStateFromProps;de=typeof Ee=="function"||typeof u.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,de||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(A||ee!==x)&&ig(n,u,r,x),Ka=!1;var Q=n.memoizedState;u.state=Q,Go(n,r,u,c),Ho(),ee=n.memoizedState,A||Q!==ee||Ka?(typeof Ee=="function"&&(td(n,a,Ee,r),ee=n.memoizedState),(z=Ka||ng(n,a,z,r,Q,ee,x))?(de||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=ee),u.props=r,u.state=ee,u.context=x,r=z):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Lf(e,n),x=n.memoizedProps,de=Gs(a,x),u.props=de,Ee=n.pendingProps,Q=u.context,ee=a.contextType,z=_r,typeof ee=="object"&&ee!==null&&(z=On(ee)),A=a.getDerivedStateFromProps,(ee=typeof A=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(x!==Ee||Q!==z)&&ig(n,u,r,z),Ka=!1,Q=n.memoizedState,u.state=Q,Go(n,r,u,c),Ho();var le=n.memoizedState;x!==Ee||Q!==le||Ka||e!==null&&e.dependencies!==null&&Kl(e.dependencies)?(typeof A=="function"&&(td(n,a,A,r),le=n.memoizedState),(de=Ka||ng(n,a,de,r,Q,le,z)||e!==null&&e.dependencies!==null&&Kl(e.dependencies))?(ee||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,le,z),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,le,z)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=le),u.props=r,u.state=le,u.context=z,r=de):(typeof u.componentDidUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),r=!1)}return u=r,Cr(e,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,e!==null&&r?(n.child=Bs(n,e.child,null,c),n.child=Bs(n,null,a,c)):Tn(e,n,a,c),n.memoizedState=u.state,e=n.child):e=ba(e,n,c),e}function _g(e,n,a,r){return Ds(),n.flags|=256,Tn(e,n,a,r),n.child}var rd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function od(e){return{baseLanes:e,cachePool:o0()}}function ld(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=di),e}function vg(e,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,x;if((x=u)||(x=e!==null&&e.memoizedState===null?!1:(In.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(At){if(c?es(n):ts(),(e=an)?(e=Gx(e,Ti),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Xa!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=Jm(e),a.return=n,n.child=a,Nn=n,an=null)):e=null,e===null)throw qa(n);return oh(e)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(ts(),c=n.mode,u=gc({mode:"hidden",children:u},c),r=Ns(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=od(a),r.childLanes=ld(e,x,a),n.memoizedState=rd,Wo(null,r)):(es(n),cd(n,u))}var A=e.memoizedState;if(A!==null){var z=A.dehydrated;if(z!==null)return zy(e,n,u,x,r,z,A,a)}return c?(ts(),c=r.fallback,u=n.mode,A=e.child,z=A.sibling,r=_a(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,z!==null?c=_a(z,c):(c=Ns(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Wo(null,r),r=n.child,c=e.child.memoizedState,c===null?c=od(a):(u=c.cachePool,u!==null?(A=vn._currentValue,u=u.parent!==A?{parent:A,pool:A}:u):u=o0(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=ld(e,x,a),n.memoizedState=rd,Wo(e.child,r)):(es(n),a=e.child,e=a.sibling,a=_a(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function cd(e,n){return n=gc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function gc(e,n){return e=Jn(22,e,null,n),e.lanes=0,e}function xc(e,n,a){return Bs(n,e.child,null,a),e=cd(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function zy(e,n,a,r,c,u,x,A){if(a)return n.flags&256?(es(n),n.flags&=-257,xc(e,n,A)):n.memoizedState!==null?(ts(),n.child=e.child,n.flags|=128,null):(ts(),u=c.fallback,x=n.mode,c=gc({mode:"visible",children:c.children},x),u=Ns(u,x,A,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,Bs(n,e.child,null,A),c=n.child,c.memoizedState=od(A),c.childLanes=ld(e,r,A),n.memoizedState=rd,Wo(null,c));if(es(n),oh(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Oo({value:c,source:null,stack:null})),xc(e,n,A)}if(yn||Us(e,n,A,!1),r=(A&e.childLanes)!==0,yn||r){if($a.current!==null)return xc(e,n,A);if(r=nn,r!==null&&(c=ka(r,A),c!==0&&c!==x.retryLane))throw x.retryLane=c,ws(e,c),ni(r,e,c),ad;return rh(u)||Pc(),xc(e,n,A)}return rh(u)?(n.flags|=192,n.child=e.child,null):(e=x.treeContext,an=Ri(u.nextSibling),Nn=n,At=!0,Wa=null,Ti=!1,e!==null&&t0(n,e),n=cd(n,c.children),n.flags|=134221824,n)}function Sg(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Zl(e.return,n,a)}function yg(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&ac(a)===null&&(n=e),e=e.sibling}return n}function _c(e,n,a,r,c,u){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=c,x.treeForkCount=u)}function ud(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function fd(e,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var x=In.current;if(n.flags&128)return ko(n,x),null;var A=(x&2)!==0;if(A?(x=x&1|2,n.flags|=128):x&=1,ko(n,x),c==="backwards"&&e!==null?(ud(e),Tn(e,n,r,a),ud(e)):Tn(e,n,r,a),r=At?Uo:0,!A&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Sg(e,a,n);else if(e.tag===19)Sg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=yg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,ud(n)),_c(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&ac(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}_c(n,!0,a,null,u,r);break;case"together":_c(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=yg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),_c(n,!1,c,a,u,r)}return n.child}function Mg(e,n,a){var r=n.pendingProps;return Ya(n,n.type,r.value),Tn(e,n,r.children,a),n.child}function ba(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),ss|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Us(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=_a(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=_a(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function dd(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Kl(e)))}function Fy(e,n,a){switch(n.tag){case 3:Vt(n,n.stateNode.containerInfo),Ya(n,vn,e.memoizedState.cache),Ds();break;case 27:case 5:$t(n);break;case 4:Vt(n,n.stateNode.containerInfo);break;case 10:Ya(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,zf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return es(n),n.flags|=128,null;r=Us(e,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?vg(e,n,a):(es(n),e=ba(e,n,a),e!==null?e.sibling:null)}es(n);break;case 19:if(n.flags&128)return fd(e,n,a);if(c=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Us(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return fd(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),ko(n,In.current),r)break;return null;case 22:return n.lanes=0,hg(e,n,a,n.pendingProps);case 24:Ya(n,vn,e.memoizedState.cache)}return ba(e,n,a)}function Eg(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)yn=!0;else{if(!dd(e,a)&&(n.flags&128)===0)return yn=!1,Fy(e,n,a);yn=(e.flags&131072)!==0}else yn=!1,At&&(n.flags&1048576)!==0&&e0(n,Uo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(e=zs(n.elementType),n.type=e,typeof e=="function")vf(e)?(r=Gs(e,r),n.tag=1,n=xg(null,n,e,r,a)):(n.tag=0,n=sd(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===j){n.tag=11,n=ug(null,n,e,r,a);break e}else if(c===ie){n.tag=14,n=fg(null,n,e,r,a);break e}else if(c===te){n.tag=10,n.type=e,n=Mg(null,n,a);break e}}throw n=be(e)||e,Error(s(306,n,""))}}return n;case 0:return sd(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Gs(r,n.pendingProps),xg(e,n,r,c,a);case 3:e:{if(Vt(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,Lf(e,n),Go(n,r,null,a);var x=n.memoizedState;if(r=x.cache,Ya(n,vn,r),r!==u.cache&&Af(n,[vn],a,!0),Ho(),r=x.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=_g(e,n,r,a);break e}else if(r!==c){c=Mi(Error(s(424)),n),Oo(c),n=_g(e,n,r,a);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(an=Ri(e.firstChild),Nn=n,At=!0,Wa=null,Ti=!0,a=h0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ds(),r===c){n=ba(e,n,a);break e}Tn(e,n,r,a)}n=n.child}return n;case 26:return Cr(e,n),e===null?(a=Yx(n.type,null,n.pendingProps,null))?n.memoizedState=a:At||(n.stateNode=Rx(n.type,n.pendingProps,Ht.current,n)):n.memoizedState=Yx(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return $t(n),e===null&&At&&(r=n.stateNode=jx(n.type,n.pendingProps,Ht.current),Nn=n,Ti=!0,c=an,cs(n.type)?(lh=c,an=Ri(r.firstChild)):an=c),Tn(e,n,n.pendingProps.children,a),Cr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&At&&((c=r=an)&&(r=LM(r,n.type,n.pendingProps,Ti),r!==null?(n.stateNode=r,Nn=n,an=Ri(r.firstChild),Ti=!1,c=!0):c=!1),c||qa(n)),$t(n),c=n.type,u=n.pendingProps,x=e!==null?e.memoizedProps:null,r=u.children,$d(c,u)?r=null:x!==null&&$d(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=Hf(e,n,Ry,null,null,a),Wr._currentValue=c),Cr(e,n),Tn(e,n,r,a),n.child;case 6:return e===null&&At&&((e=a=an)&&(a=UM(a,n.pendingProps,Ti),a!==null?(n.stateNode=a,Nn=n,an=null,e=!0):e=!1),e||qa(n)),null;case 13:return vg(e,n,a);case 4:return Vt(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Bs(n,null,r,a):Tn(e,n,r,a),n.child;case 11:return ug(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Cr(e,n),Tn(e,n,r,a),n.child;case 8:return Tn(e,n,n.pendingProps.children,a),n.child;case 12:return Tn(e,n,n.pendingProps.children,a),n.child;case 10:return Mg(e,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Os(n),c=On(c),r=r(c),n.flags|=1,Tn(e,n,r,a),n.child;case 14:return fg(e,n,n.type,n.pendingProps,a);case 15:return dg(e,n,n.type,n.pendingProps,a);case 19:return fd(e,n,a);case 31:return Iy(e,n,a);case 22:return hg(e,n,a,n.pendingProps);case 24:return Os(n),r=On(vn),e===null?(c=wf(),c===null&&(c=nn,u=Rf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},Df(n),Ya(n,vn,c)):((e.lanes&a)!==0&&(Lf(e,n),Go(n,null,null,a),Ho()),c=e.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ya(n,vn,r)):(r=u.cache,Ya(n,vn,r),r!==c.cache&&Af(n,[vn],a,!0))),Tn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:At&&ql(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Cr(e,n),Tn(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ta(e){e.flags|=4}function hd(e,n,a,r,c){var u;if((u=(e.mode&32)!==0)&&(u=a===null?Jx(n,r):Jx(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(ax())e.flags|=8192;else throw Fs=ec,Nf}else e.flags&=-16777217}function bg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!$x(n))if(ax())e.flags|=8192;else throw Fs=ec,Nf}function vc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?rr():536870912,e.lanes|=n,Ur|=n)}function qo(e,n){if(!At)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function sn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function By(e,n,a){var r=n.pendingProps;switch(Mf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(n),null;case 1:return sn(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ya(vn),X(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(yr(n)?Ta(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,bf())),sn(n),null;case 26:var c=n.type,u=n.memoizedState;return e===null?(Ta(n),u!==null?(sn(n),bg(n,u)):(sn(n),hd(n,c,null,r,a))):u?u!==e.memoizedState?(Ta(n),sn(n),bg(n,u)):(sn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Ta(n),sn(n),hd(n,c,e,r,a)),null;case 27:if(Tt(n),a=Ht.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return sn(n),n.subtreeFlags&=-33554433,null}e=Ct.current,yr(n)?n0(n):(e=jx(c,r,a),n.stateNode=e,Ta(n))}return sn(n),n.subtreeFlags&=-33554433,null;case 5:if(Tt(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return sn(n),n.subtreeFlags&=-33554433,null}if(u=Ct.current,yr(n))n0(n);else{var x=al(Ht.current);switch(u){case 1:u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=x.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?x.createElement(c,{is:r.is}):x.createElement(c)}}u[bn]=n,u[Un]=r;e:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)u.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break e;for(;x.sibling===null;){if(x.return===null||x.return===n)break e;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=u;e:switch(Fn(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Ta(n)}}return sn(n),n.subtreeFlags&=-33554433,hd(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=Ht.current,yr(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=Nn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[bn]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Ex(e.nodeValue,a)),e||qa(n,!0)}else e=al(e).createTextNode(r),e[bn]=n,n.stateNode=e}return sn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=yr(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[bn]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),e=!1}else a=bf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(ci(n),n):(ci(n),null);if((n.flags&128)!==0)throw Error(s(558))}return sn(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=yr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[bn]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),c=!1}else c=bf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ci(n),n):(ci(n),null)}return ci(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),vc(n,n.updateQueue),sn(n),null);case 4:return X(),e===null&&Yd(n.stateNode.containerInfo),n.flags|=67108864,sn(n),null;case 10:return ya(n.type),sn(n),null;case 19:if(Ff(n),r=n.memoizedState,r===null)return sn(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)qo(r,!1);else{if(gn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(u=ac(e),u!==null){for(n.flags|=128,qo(r,!1),e=u.updateQueue,n.updateQueue=e,vc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Qm(a,e),a=a.sibling;return ko(n,In.current&1|2),At&&va(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&ge()>Dc&&(n.flags|=128,c=!0,qo(r,!1),n.lanes=4194304)}else{if(!c)if(e=ac(u),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,vc(n,e),qo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!At)return sn(n),null}else 2*ge()-r.renderingStartTime>Dc&&a!==536870912&&(n.flags|=128,c=!0,qo(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(e=r.last,e!==null?e.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){e=r.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=ge(),e.sibling=null,u=In.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||At?ko(n,u):(a=u,Ze(Pn,n),Ze(In,a),Gn===null&&(Gn=n)),At&&va(n,r.treeForkCount),e}return sn(n),null;case 22:case 23:return ci(n),If(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(sn(n),n.subtreeFlags&6&&(n.flags|=8192)):sn(n),a=n.updateQueue,a!==null&&vc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&ft(Is),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ya(vn),sn(n),null;case 25:return null;case 30:return n.flags|=33554432,sn(n),null}throw Error(s(156,n.tag))}function Hy(e,n){switch(Mf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ya(vn),X(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Tt(n),null;case 31:if(n.memoizedState!==null){if(ci(n),n.alternate===null)throw Error(s(340));Ds()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ci(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ds()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Ff(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return X(),null;case 10:return ya(n.type),null;case 22:case 23:return ci(n),If(),e!==null&&ft(Is),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ya(vn),null;case 25:return null;default:return null}}function Tg(e,n){switch(Mf(n),n.tag){case 3:ya(vn),X();break;case 26:case 27:case 5:Tt(n);break;case 4:X();break;case 31:n.memoizedState!==null&&ci(n);break;case 13:ci(n);break;case 19:Ff(n);break;case 10:ya(n.type);break;case 22:case 23:ci(n),If(),e!==null&&ft(Is);break;case 24:ya(vn)}}function Yo(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var u=a.create,x=a.inst;r=u(),x.destroy=r}a=a.next}while(a!==c)}}catch(A){Kt(n,n.return,A)}}function ns(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&e)===e){var x=r.inst,A=x.destroy;if(A!==void 0){x.destroy=void 0,c=n;var z=a,ee=A;try{ee()}catch(de){Kt(c,z,de)}}}r=r.next}while(r!==u)}}catch(de){Kt(n,n.return,de)}}function Ag(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{m0(n,a)}catch(r){Kt(e,e.return,r)}}}function Rg(e,n,a){a.props=Gs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Kt(e,n,r)}}function Ki(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var c=e.stateNode,u=ga(e.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Ox(u)),r=c.ref;break;case 7:if(e.stateNode===null){var x=new pi(e);_(e.child,!1,NM,x,void 0,void 0),e.stateNode=x}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(A){Kt(e,n,A)}}function zn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Kt(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Kt(e,n,c)}else a.current=null}function Sc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Hx(e.stateNode,n[a])}function Cg(e){for(var n=e.return;n!==null&&(md(n)&&Hx(e.stateNode,n.stateNode),!pd(n));)n=n.return}function Zo(e){for(var n=e.return;n!==null&&(md(n)&&DM(e.stateNode,n.stateNode),!pd(n));)n=n.return}function pd(e){return e.tag===5||e.tag===3||e.tag===27}function md(e){return e&&e.tag===7&&e.stateNode!==null}function gd(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Kt(e,e.return,c)}}function xd(e,n,a){try{var r=e.stateNode;dM(r,e.type,a,n),r[Un]=n}catch(c){Kt(e,e.return,c)}}function wg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&cs(e.type)||e.tag===4}function _d(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||wg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&cs(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function vd(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=qi)),Sc(e,r),ht=!0;else if(c!==4&&(c===27&&(Sc(e,r),r=null,cs(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(vd(e,n,a,r),e=e.sibling;e!==null;)vd(e,n,a,r),e=e.sibling}function yc(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Sc(e,r),ht=!0;else if(c!==4&&(c===27&&(Sc(e,r),r=null,cs(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(yc(e,n,a,r),e=e.sibling;e!==null;)yc(e,n,a,r),e=e.sibling}function Ng(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Fn(n,r,a),n[bn]=e,n[Un]=a}catch(u){Kt(e,e.return,u)}}var Mc=!1,ui=null;function Dg(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Mc=!0)}var Qi=null;function Lg(){var e=Qi;return Qi=null,e}var $n=0;function wr(e,n,a,r,c){return $n=0,Ug(e.child,n,a,r,c)}function Ug(e,n,a,r,c){for(var u=!1;e!==null;){if(e.tag===5){var x=e.stateNode;if(r!==null){var A=nh(x);r.push(A),A.view&&(u=!0)}else u||nh(x).view&&(u=!0);Mc=!0,Lx(x,$n===0?n:n+"_"+$n,a),$n++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||Ug(e.child,n,a,r,c)&&(u=!0));e=e.sibling}return u}function Ji(e,n){for(;e!==null;)e.tag===5?Ux(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Ji(e.child,n)),e=e.sibling}function Ec(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Ec(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=xa(n.default,n.share),n!=="none"&&(wr(e,a,n,null,!1)||Ji(e.child,!1))}e=e.sibling}}function Sd(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,c=ga(r,a),u=xa(r.default,a.paired?r.share:r.enter);u!=="none"?wr(e,c,u,null,!1)?(Ec(e),a.paired||n||zr(e,r.onEnter)):Ji(e.child,!1):Ec(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Sd(e,n),e=e.sibling;else Ec(e)}function yd(e){if(ui!==null&&ui.size!==0){var n=ui;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=xa(a.default,a.share);if(u!=="none"&&(wr(e,r,u,null,!1)?(u=e.stateNode,c.paired=u,u.paired=c,zr(e,a.onShare)):Ji(e.child,!1)),n.delete(r),n.size===0)break}}}yd(e)}e=e.sibling}}}function Md(e){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode),r=ui!==null?ui.get(a):void 0,c=xa(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(wr(e,a,c,null,!1)?r!==void 0?(c=e.stateNode,r.paired=c,c.paired=r,ui.delete(a),zr(e,n.onShare)):zr(e,n.onExit):Ji(e.child,!1)),ui!==null&&yd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Md(e),e=e.sibling;else ui!==null&&yd(e)}function Og(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode);n=xa(n.default,n.update),e.flags&=-5,n!=="none"&&wr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Og(e);e=e.sibling}}function Ed(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Ji(e.child,!1))}Ed(e)}e=e.sibling}}function bc(e){if(e.tag===30)e.stateNode.paired=null,Ji(e.child,!1),Ed(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)bc(e),e=e.sibling;else Ed(e)}function Pg(e){for(e=e.child;e!==null;)e.tag===30?Ji(e.child,!1):(e.subtreeFlags&33554432)!==0&&Pg(e),e=e.sibling}function bd(e,n,a,r,c,u,x){for(var A=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(u!==null&&$n<u.length){var ee=u[$n],de=nh(z);(ee.view||de.view)&&(A=!0);var Ee;if(Ee=(e.flags&4)===0)if(de.clip)Ee=!0;else{Ee=ee.rect;var Q=de.rect;Ee=Ee.y!==Q.y||Ee.x!==Q.x||Ee.height!==Q.height||Ee.width!==Q.width}Ee&&(e.flags|=4),de.abs?de=!ee.abs:(ee=ee.rect,de=de.rect,de=ee.height!==de.height||ee.width!==de.width),de&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Lx(z,$n===0?a:a+"_"+$n,c),A&&(e.flags&4)!==0||(Qi===null&&(Qi=[]),Qi.push(z,$n===0?r:r+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?e.flags|=n.flags&32:bd(e,n.child,a,r,c,u,x)&&(A=!0));n=n.sibling}return A}function Ig(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,c=ga(a,r),u=xa(a.default,a.update),x;x=e.memoizedState,e.memoizedState=null,r=e;var A=e.child;$n=0,c=bd(r,A,c,c,u,x,!1),(e.flags&4)!==0&&c&&zr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Ig(e);e=e.sibling}}var Dn=!1,qt=!1,$i=!1,Td=!1,zg=typeof WeakSet=="function"?WeakSet:Set,Ln=null,ea=!1,Ko=!1,Tc=!1,Ad=!1;function Gy(e,n,a){if(e=e.containerInfo,Qd=qr,e=Gm(e),df(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break e}var A=0,z=-1,ee=-1,de=0,Ee=0,Q=e,le=null;t:for(;;){for(var Ve;Q!==r||u!==0&&Q.nodeType!==3||(z=A+u),Q!==x||c!==0&&Q.nodeType!==3||(ee=A+c),Q.nodeType===3&&(A+=Q.nodeValue.length),(Ve=Q.firstChild)!==null;)le=Q,Q=Ve;for(;;){if(Q===e)break t;if(le===r&&++de===u&&(z=A),le===x&&++Ee===c&&(ee=A),(Ve=Q.nextSibling)!==null)break;Q=le,le=Q.parentNode}Q=Ve}r=z===-1||ee===-1?null:{start:z,end:ee}}else r=null}r=r||{start:0,end:0}}else r=null;for(Jd={focusedElem:e,selectionRange:r},qr=!1,a=(a&335544064)===a,Ln=n,n=a?9270:1024;Ln!==null;){if(e=Ln,a&&(r=e.deletions,r!==null))for(u=0;u<r.length;u++)a&&Md(r[u]);if(e.alternate===null&&(e.flags&2)!==0)a&&Dg(e),Ac(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Md(r),Ac(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Dg(e),Ac(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,Ln=r):(a&&Og(e),Ac(a))}}ui=null}function Ac(e){for(;Ln!==null;){var n=Ln,a=e,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var x=Gs(n.type,c);a=u.getSnapshotBeforeUpdate(x,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(A){Kt(n,n.return,A)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)sh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":sh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ga(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=xa(c.default,c.update),c!=="none"&&wr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Ln=r;break}Ln=n.return}}function Fg(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ta(e,a),r&4&&Yo(5,a);break;case 1:if(ta(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){Kt(a,a.return,x)}else{var c=Gs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Kt(a,a.return,x)}}r&64&&Ag(a),r&512&&Ki(a,a.return);break;case 3:if(ta(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{m0(e,n)}catch(x){Kt(a,a.return,x)}}break;case 27:n===null&&r&4&&Ng(a);case 26:case 5:ta(e,a),n===null&&r&4&&gd(a),r&512&&Ki(a,a.return);break;case 12:ta(e,a);break;case 31:ta(e,a),r&4&&kg(e,a);break;case 13:ta(e,a),r&4&&Vg(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=$y.bind(null,a),OM(e,a))));break;case 22:if(r=a.memoizedState!==null||Dn,!r){var u=n!==null&&n.memoizedState!==null||qt;n=Dn,c=qt,Dn=r,(qt=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),zi(e,a,r)):ta(e,a),Dn=n,qt=c}break;case 30:ta(e,a),r&512&&Ki(a,a.return);break;case 7:r&512&&Ki(a,a.return);default:ta(e,a)}}function Rd(e,n){for(e=e.child;e!==null;)Bg(e,n),e=e.sibling}function Bg(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=e.stateNode,u=e.memoizedProps.style,x=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(z){Kt(e,e.return,z)}Cd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,ht=!0}catch(z){Kt(e,e.return,z)}break;case 18:try{var A=e.stateNode;n?Dx(A,!0):Dx(e.stateNode,!1)}catch(z){Kt(e,e.return,z)}break;case 22:case 23:e.memoizedState===null&&Rd(e,n);break;default:Rd(e,n)}}function Cd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,r=n;switch(a.tag){case 4:Bg(a,r);break e;case 22:a.memoizedState===null&&Cd(a,r);break e;default:Cd(a,r)}}e=e.sibling}}function Hg(e){var n=e.alternate;n!==null&&(e.alternate=null,Hg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ze(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var un=null,ei=!1;function Pi(e,n,a){for(a=a.child;a!==null;)Gg(e,n,a),a=a.sibling}function Gg(e,n,a){if(tt&&typeof tt.onCommitFiberUnmount=="function")try{tt.onCommitFiberUnmount(He,a)}catch{}switch(a.tag){case 26:qt||zn(a,n),Pi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!qt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:qt||zn(a,n),Zo(a);var r=un,c=ei;cs(a.type)&&(un=a.stateNode,ei=!1),Pi(e,n,a),Xx(a.stateNode,a.type,a.memoizedProps),un=r,ei=c;break;case 5:qt||zn(a,n),Zo(a);case 6:if(a.tag===6&&Zo(a),r=un,c=ei,un=null,Pi(e,n,a),un=r,ei=c,un!==null)if(ei)try{(un.nodeType===9?un.body:un.nodeName==="HTML"?un.ownerDocument.body:un).removeChild(a.stateNode),ht=!0}catch(u){Kt(a,n,u)}else try{un.removeChild(a.stateNode),ht=!0}catch(u){Kt(a,n,u)}break;case 18:un!==null&&(ei?(e=un,Nx(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Yr(e)):Nx(un,a.stateNode));break;case 4:r=un,c=ei,un=a.stateNode.containerInfo,ei=!0,Pi(e,n,a),un=r,ei=c;break;case 0:case 11:case 14:case 15:ns(2,a,n),qt||ns(4,a,n),Pi(e,n,a);break;case 1:qt||(zn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Rg(a,n,r)),Pi(e,n,a);break;case 21:Pi(e,n,a);break;case 22:qt=(r=qt)||a.memoizedState!==null,Pi(e,n,a),qt=r;break;case 30:zn(a,n),Pi(e,n,a);break;case 7:qt||zn(a,n),Pi(e,n,a);break;default:Pi(e,n,a)}}function kg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Yr(e)}catch(a){Kt(n,n.return,a)}}}function Vg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Yr(e)}catch(a){Kt(n,n.return,a)}}function ky(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new zg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new zg),n;default:throw Error(s(435,e.tag))}}function Rc(e,n){var a=ky(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=eM.bind(null,e,r);r.then(c,c)}})}function qn(e,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],x=e,A=n,z=A;e:for(;z!==null;){switch(z.tag){case 27:if(cs(z.type)){un=z.stateNode,ei=!1;break e}break;case 5:un=z.stateNode,ei=!1;break e;case 3:case 4:un=z.stateNode.containerInfo,ei=!0;break e}z=z.return}if(un===null)throw Error(s(160));Gg(x,A,u),un=null,ei=!1,x=u.alternate,x!==null&&(x.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)jg(n,e,a),n=n.sibling}var Ii=null;function jg(e,n,a){var r=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var x=r[u];x.ref.impl=x.nextImpl}qn(n,e,a),Yn(e),c&4&&(ns(3,e,e.return),Yo(3,e),ns(5,e,e.return));break;case 1:qn(n,e,a),Yn(e),c&512&&(qt||r===null||zn(r,r.return)),c&64&&Dn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Ii,qn(n,e,a),Yn(e),c&512&&(qt||r===null||zn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Dn)e.stateNode=Rx(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,a=e.memoizedProps,c=u.ownerDocument||u;t:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Oe]||r[bn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Fn(r,n,a),r[bn]=e,je(r),n=r;break e;case"link":if(u=Qx("link","href",c).get(n+(a.href||""))){for(x=0;x<u.length;x++)if(r=u[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(x,1);break t}}r=c.createElement(n),Fn(r,n,a),c.head.appendChild(r);break;case"meta":if(u=Qx("meta","content",c).get(n+(a.content||""))){for(x=0;x<u.length;x++)if(r=u[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(x,1);break t}}r=c.createElement(n),Fn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[bn]=e,je(r),n=r}e.stateNode=n}else Dn||dh(u,e.type,e.stateNode);else e.stateNode=Kx(u,a,e.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||qt||n.parentNode.removeChild(n)):c.count--,a===null?Dn||dh(u,e.type,e.stateNode):Kx(u,a,e.memoizedProps)):a===null&&e.stateNode!==null&&xd(e,e.memoizedProps,r.memoizedProps);break;case 27:qn(n,e,a),Yn(e),c&512&&(qt||r===null||zn(r,r.return)),r!==null&&c&4&&xd(e,e.memoizedProps,r.memoizedProps);break;case 5:if(u=$i,$i=!1,qn(n,e,a),$i=u,Yn(e),c&512&&(qt||r===null||zn(r,r.return)),e.flags&32){n=e.stateNode;try{fr(n,""),ht=!0}catch(de){Kt(e,e.return,de)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,xd(e,n,r!==null?r.memoizedProps:n)),c&1024&&(Td=!0);break;case 6:if(qn(n,e,a),Yn(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,ht=!0}catch(de){Kt(e,e.return,de)}}break;case 3:if(ht=!1,kc=null,u=Ii,Ii=sl(n.containerInfo),qn(n,e,a),Ii=u,Yn(e),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Yr(n.containerInfo)}catch(de){Kt(e,e.return,de)}Td&&(Td=!1,Xg(e)),ht=!1;break;case 4:c=$i,$i=Dn,r=As(),u=Ii,Ii=sl(e.stateNode.containerInfo),qn(n,e,a),Yn(e),Ii=u,ht&&Ko&&(Tc=!0),ht=r,$i=c;break;case 12:qn(n,e,a),Yn(e);break;case 31:qn(n,e,a),Yn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Rc(e,n)));break;case 13:qn(n,e,a),Yn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Nc=ge()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Rc(e,n)));break;case 22:u=e.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var A=Dn,z=qt,ee=$i;Dn=A||u,$i=ee||u,qt=z||x,qn(n,e,a),qt=z,$i=ee,Dn=A,Yn(e),c&8192&&(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||x||Dn||qt||(n=x||qt,a=Dn,r=qt,Dn=u||Dn,qt=n,is(e,2),Dn=a,qt=r),!u&&$i||Rd(e,u)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Rc(e,a))));break;case 19:qn(n,e,a),Yn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Rc(e,n)));break;case 30:c&512&&(qt||r===null||zn(r,r.return)),c=As(),u=Ko,x=(a&335544064)===a,A=e.memoizedProps,Ko=x&&xa(A.default,A.update)!=="none",qn(n,e,a),Yn(e),x&&r!==null&&ht&&(e.flags|=4),Ko=u,ht=c;break;case 21:break;case 7:c&512&&(qt||r===null||zn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:qn(n,e,a),Yn(e)}}function Yn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(wg(r)){a=r;break}r=r.return}r=null;for(var c=e.return;c!==null;){if(md(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(pd(c))break;c=c.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,z=_d(e);yc(e,z,A,x);break;case 5:var ee=a.stateNode;a.flags&32&&(fr(ee,""),a.flags&=-33);var de=_d(e);yc(e,de,ee,x);break;case 3:case 4:var Ee=a.stateNode.containerInfo,Q=_d(e);vd(e,Q,Ee,x);break;default:throw Error(s(161))}}catch(le){Kt(e,e.return,le)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Xg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Xg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,qr=!0,n.reset(),qr=!1),e=e.sibling}}function Nr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Wg(n,e),n=n.sibling;else Ig(n)}function Wg(e,n){var a=e.alternate;if(a===null)Sd(e,!1);else switch(e.tag){case 3:if(Ad=ea=!1,Lg(),Nr(n,e),!ea&&!Tc){if(e=Qi,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var c=e[r+1];Ux(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ad=!0}Qi=null;break;case 5:Nr(n,e);break;case 4:r=ea,ea=!1,Nr(n,e),ea&&(Tc=!0),ea=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Sd(e,!1):Nr(n,e));break;case 30:r=ea,c=Lg(),ea=!1,Nr(n,e),ea&&(e.flags|=4);var u=e.memoizedProps,x=e.stateNode;n=ga(u,x),x=ga(a.memoizedProps,x);var A=xa(u.default,u.update);A==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=e.child,$n=0,n=bd(e,a,n,x,A,u,!0),$n!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(zr(e,e.memoizedProps.onUpdate),Qi=c):c!==null&&(c.push.apply(c,Qi),Qi=c),ea=(e.flags&32)!==0?!0:r;break;default:Nr(n,e)}}function ta(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Fg(e,n.alternate,n),n=n.sibling}function is(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ns(4,a,a.return),is(a,r);break;case 1:zn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Rg(a,a.return,c),is(a,r);break;case 27:(r&2)!==0&&Xx(a.stateNode,a.type,a.memoizedProps);case 5:zn(a,a.return),a.tag!==5&&a.tag!==27||Zo(a),is(a,r);break;case 6:Zo(a);break;case 26:zn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||qt||c.parentNode.removeChild(c),is(a,r);break;case 22:a.memoizedState===null&&is(a,r);break;case 30:zn(a,a.return),is(a,r);break;case 7:zn(a,a.return);default:is(a,r)}e=e.sibling}}function zi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=e,u=n,x=u.flags,A=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:zi(c,u,a),Yo(4,u);break;case 1:if(zi(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(de){Kt(r,r.return,de)}if(r=u,c=r.updateQueue,c!==null){var z=r.stateNode;try{var ee=c.shared.hiddenCallbacks;if(ee!==null)for(c.shared.hiddenCallbacks=null,c=0;c<ee.length;c++)p0(ee[c],z)}catch(de){Kt(r,r.return,de)}}A&&x&64&&Ag(u),Ki(u,u.return);break;case 27:(a&2)!==0&&Ng(u);case 5:u.tag!==5&&u.tag!==27||Cg(u),zi(c,u,a),A&&r===null&&x&4&&gd(u),Ki(u,u.return);break;case 6:Cg(u);break;case 26:z=u.stateNode,u.memoizedState!==null||z===null||Dn||dh(sl(z.ownerDocument),u.type,z),zi(c,u,a),A&&r===null&&x&4&&gd(u),Ki(u,u.return);break;case 12:zi(c,u,a);break;case 31:zi(c,u,a),A&&x&4&&kg(c,u);break;case 13:zi(c,u,a),A&&x&4&&Vg(c,u);break;case 22:u.memoizedState===null&&zi(c,u,a),Ki(u,u.return);break;case 30:zi(c,u,a),Ki(u,u.return);break;case 7:Ki(u,u.return);default:zi(c,u,a)}n=n.sibling}}function wd(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Po(a))}function Nd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Po(e))}function Ai(e,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)qg(e,n,a,r),n=n.sibling;else c&&Pg(n)}function qg(e,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&bc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ai(e,n,a,r),u&2048&&Yo(9,n);break;case 1:Ai(e,n,a,r);break;case 3:Ai(e,n,a,r),c&&Ad&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Po(u)));break;case 12:if(u&2048){Ai(e,n,a,r),u=n.stateNode;try{var x=n.memoizedProps,A=x.id,z=x.onPostCommit;typeof z=="function"&&z(A,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(ee){Kt(n,n.return,ee)}}else Ai(e,n,a,r);break;case 31:Ai(e,n,a,r);break;case 13:Ai(e,n,a,r);break;case 23:break;case 22:x=n.stateNode,A=n.alternate,n.memoizedState!==null?(c&&A!==null&&A.memoizedState===null&&bc(A),x._visibility&2?Ai(e,n,a,r):Qo(e,n)):(c&&A!==null&&A.memoizedState!==null&&bc(n),x._visibility&2?Ai(e,n,a,r):(x._visibility|=2,Dr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&wd(A,n);break;case 24:Ai(e,n,a,r),u&2048&&Nd(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(Ji(u.child,!0),Ji(n.child,!0))),Ai(e,n,a,r);break;default:Ai(e,n,a,r)}}function Dr(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=e,x=n,A=a,z=r,ee=x.flags;switch(x.tag){case 0:case 11:case 15:Dr(u,x,A,z,c),Yo(8,x);break;case 23:break;case 22:var de=x.stateNode;x.memoizedState!==null?de._visibility&2?Dr(u,x,A,z,c):Qo(u,x):(de._visibility|=2,Dr(u,x,A,z,c)),c&&ee&2048&&wd(x.alternate,x);break;case 24:Dr(u,x,A,z,c),c&&ee&2048&&Nd(x.alternate,x);break;default:Dr(u,x,A,z,c)}n=n.sibling}}function Qo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:Qo(a,r),c&2048&&wd(r.alternate,r);break;case 24:Qo(a,r),c&2048&&Nd(r.alternate,r);break;default:Qo(a,r)}n=n.sibling}}var ks=8192;function Vs(e,n,a){if(e.subtreeFlags&ks)for(e=e.child;e!==null;)Yg(e,n,a),e=e.sibling}function Yg(e,n,a){switch(e.tag){case 26:Vs(e,n,a),e.flags&ks&&(e.memoizedState!==null?YM(a,Ii,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&t_(a,e)));break;case 5:Vs(e,n,a),e.flags&ks&&(e=e.stateNode,(n&335544128)===n&&t_(a,e));break;case 3:case 4:var r=Ii;Ii=sl(e.stateNode.containerInfo),Vs(e,n,a),Ii=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=ks,ks=16777216,Vs(e,n,a),ks=r):Vs(e,n,a));break;case 30:if((e.flags&ks)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var c=e.stateNode;c.paired=null,ui===null&&(ui=new Map),ui.set(r,c)}Vs(e,n,a);break;default:Vs(e,n,a)}}function Zg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Jo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Ln=r,Qg(r,e)}Zg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Kg(e),e=e.sibling}function Kg(e){switch(e.tag){case 0:case 11:case 15:Jo(e),e.flags&2048&&ns(9,e,e.return);break;case 3:Jo(e);break;case 12:Jo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Cc(e)):Jo(e);break;default:Jo(e)}}function Cc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Ln=r,Qg(r,e)}Zg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ns(8,n,n.return),Cc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Cc(n));break;default:Cc(n)}e=e.sibling}}function Qg(e,n){for(;Ln!==null;){var a=Ln;switch(a.tag){case 0:case 11:case 15:ns(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Po(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Ln=r;else e:for(a=e;Ln!==null;){r=Ln;var c=r.sibling,u=r.return;if(Hg(r),r===a){Ln=null;break e}if(c!==null){c.return=u,Ln=c;break e}Ln=u}}}var Vy={getCacheForType:function(e){var n=On(vn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return On(vn).controller.signal}},jy=typeof WeakMap=="function"?WeakMap:Map,Xt=0,nn=null,Nt=null,Ut=0,Zt=0,fi=null,as=!1,Lr=!1,Dd=!1,Aa=0,gn=0,ss=0,js=0,wc=0,di=0,Ur=0,$o=null,ti=null,Ld=!1,Nc=0,Jg=0,Dc=1/0,Lc=null,rs=null,hn=0,Fi=null,Xs=null,na=0,Ud=0,Od=null,$g=null,Or=null,Pr=null,Ir=null,el=0,Uc=null;function hi(){return(Xt&2)!==0&&Ut!==0?Ut&-Ut:ye.T!==null?jd():Eo()}function ex(){if(di===0)if((Ut&536870912)===0||At){var e=Hn;Hn<<=1,(Hn&3932160)===0&&(Hn=262144),di=e}else di=536870912;return e=Pn.current,e!==null&&(e.flags|=32),di}function zr(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=Ox(ga(e.memoizedProps,a))),Pr===null&&(Pr=[]),Pr.push(n.bind(null,r))}}function ni(e,n,a){(e===nn&&(Zt===2||Zt===9)||e.cancelPendingCommit!==null)&&(Fr(e,0),os(e,Ut,di,!1)),Ga(e,a),((Xt&2)===0||e!==nn)&&(e===nn&&((Xt&2)===0&&(js|=a),gn===4&&os(e,Ut,di,!1)),ia(e))}function tx(e,n,a){if((Xt&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ha(e,n),c=r?qy(e,n):Id(e,n,!0),u=r;do{if(c===0){Lr&&!r&&os(e,n,0,!1);break}else{if(a=e.current.alternate,u&&!Xy(a)){c=Id(e,n,!1),u=!1;continue}if(c===2){if(u=n,e.errorRecoveryDisabledLanes&u)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;e:{var A=e;c=$o;var z=A.current.memoizedState.isDehydrated;if(z&&(Fr(A,x).flags|=256),x=Id(A,x,!1),x!==2&&x!==6){if(Dd&&!z){A.errorRecoveryDisabledLanes|=u,js|=u,c=4;break e}u=ti,ti=c,u!==null&&(ti===null?ti=u:ti.push.apply(ti,u))}c=x}if(u=!1,c!==2)continue}}if(c===1){Fr(e,0),os(e,n,0,!0);break}e:{switch(r=e,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:os(r,n,di,!as);break e;case 2:ti=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Nc+300-ge(),10<c)){if(os(r,n,di,!as),sr(r,0,!0)!==0)break e;na=n,r.timeoutHandle=th(nx.bind(null,r,a,ti,Lc,Ld,n,di,js,Ur,as,u,"Throttled",-0,0),c);break e}nx(r,a,ti,Lc,Ld,n,di,js,Ur,as,u,null,-0,0)}}break}while(!0);ia(e)}function nx(e,n,a,r,c,u,x,A,z,ee,de,Ee,Q,le){e.timeoutHandle=-1;var Ve=n.subtreeFlags,et=(u&335544064)===u;if(Ee=null,(et||Ve&8192||(Ve&16785408)===16785408)&&(Ee={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},ui=null,Yg(n,u,Ee),et&&(Ve=Ee,et=e.containerInfo,et=(et.nodeType===9?et:et.ownerDocument).__reactViewTransition,et!=null&&(Ve.count++,Ve.waitingForViewTransition=!0,Ve=ll.bind(Ve),et.finished.then(Ve,Ve))),Ve=(u&62914560)===u?Nc-ge():(u&4194048)===u?Jg-ge():0,Ve=ZM(Ee,Ve),Ve!==null)){na=u,e.cancelPendingCommit=Ve(ux.bind(null,e,n,u,a,r,c,x,A,z,ee,de,Ee,null,Q,le)),os(e,u,x,!ee);return}ux(e,n,u,a,r,c,x,A,z,ee,de,Ee)}function Xy(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!li(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function os(e,n,a,r){n=vo(e,n),n&=~wc,n&=~js,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var u=31-lt(c),x=1<<u;r[u]=-1,c&=~x}a!==0&&So(e,a,n)}function Oc(){return(Xt&6)===0?(tl(0),!1):!0}function Pd(){if(Nt!==null){if(Zt===0)var e=Nt.return;else e=Nt,Sa=Ls=null,Vf(e),br=null,Fo=0,e=Nt;for(;e!==null;)Tg(e.alternate,e),e=e.return;Nt=null}}function Fr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,mM(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),na=0,Pd(),nn=e,Nt=a=_a(e.current,null),Ut=n,Zt=0,fi=null,as=!1,Lr=Ha(e,n),Dd=!1,Ur=di=wc=js=ss=gn=0,ti=$o=null,Ld=!1,Aa=vo(e,n),kl(),a}function ix(e,n){yt=null,ye.H=hc,n===Er||n===$l?(n=u0(),Zt=3):n===Nf?(n=u0(),Zt=4):Zt=n===ad?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,fi=n,Nt===null&&(gn=1,pc(e,Mi(n,e.current)))}function ax(){var e=Pn.current;return e===null?!0:(Ut&4194048)===Ut?Gn===null:(Ut&62914560)===Ut||(Ut&536870912)!==0?e===Gn:!1}function sx(){var e=ye.H;return ye.H=hc,e===null?hc:e}function rx(){var e=ye.A;return ye.A=Vy,e}function Pc(){gn=4,as||(Ut&4194048)!==Ut&&Pn.current!==null||(Lr=!0),(ss&134217727)===0&&(js&134217727)===0||nn===null||os(nn,Ut,di,!1)}function Id(e,n,a){var r=Xt;Xt|=2;var c=sx(),u=rx();(nn!==e||Ut!==n)&&(Lc=null,Fr(e,n)),n=!1;var x=gn;e:do try{if(Zt!==0&&Nt!==null){var A=Nt,z=fi;switch(Zt){case 8:Pd(),x=6;break e;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var ee=Zt;if(Zt=0,fi=null,Br(e,A,z,ee),a&&Lr){x=0;break e}break;default:ee=Zt,Zt=0,fi=null,Br(e,A,z,ee)}}Wy(),x=gn;break}catch(de){ix(e,de)}while(!0);return n&&e.shellSuspendCounter++,Sa=Ls=null,Xt=r,ye.H=c,ye.A=u,Nt===null&&(nn=null,Ut=0,kl()),x}function Wy(){for(;Nt!==null;)ox(Nt)}function qy(e,n){var a=Xt;Xt|=2;var r=sx(),c=rx();nn!==e||Ut!==n?(Lc=null,Dc=ge()+500,Fr(e,n)):Lr=Ha(e,n);e:do try{if(Zt!==0&&Nt!==null){n=Nt;var u=fi;t:switch(Zt){case 1:Zt=0,fi=null,Br(e,n,u,1);break;case 2:case 9:if(l0(u)){Zt=0,fi=null,lx(n);break}n=function(){Zt!==2&&Zt!==9||nn!==e||(Zt=7),ia(e)},u.then(n,n);break e;case 3:Zt=7;break e;case 4:Zt=5;break e;case 7:l0(u)?(Zt=0,fi=null,lx(n)):(Zt=0,fi=null,Br(e,n,u,7));break;case 5:var x=null;switch(Nt.tag){case 26:x=Nt.memoizedState;case 5:case 27:var A=Nt;if(x?$x(x):A.stateNode.complete){Zt=0,fi=null;var z=A.sibling;if(z!==null)Nt=z;else{var ee=A.return;ee!==null?(Nt=ee,Ic(ee)):Nt=null}break t}}Zt=0,fi=null,Br(e,n,u,5);break;case 6:Zt=0,fi=null,Br(e,n,u,6);break;case 8:Pd(),gn=6;break e;default:throw Error(s(462))}}Yy();break}catch(de){ix(e,de)}while(!0);return Sa=Ls=null,ye.H=r,ye.A=c,Xt=a,Nt!==null?0:(nn=null,Ut=0,kl(),gn)}function Yy(){for(;Nt!==null&&!Pe();)ox(Nt)}function ox(e){var n=Eg(e.alternate,e,Aa);e.memoizedProps=e.pendingProps,n===null?Ic(e):Nt=n}function lx(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=gg(a,n,n.pendingProps,n.type,void 0,Ut);break;case 11:n=gg(a,n,n.pendingProps,n.type.render,n.ref,Ut);break;case 5:Vf(n);var r=n;r===Nn&&(At?(Yl(r),r.tag===5&&r.stateNode!=null&&(an=r.stateNode)):(Yl(r),At=!0));default:Tg(a,n),n=Nt=Qm(n,Aa),n=Eg(a,n,Aa)}e.memoizedProps=e.pendingProps,n===null?Ic(e):Nt=n}function Br(e,n,a,r){Sa=Ls=null,Vf(n),br=null,Fo=0;var c=n.return;try{if(Py(e,c,n,a,Ut)){gn=1,pc(e,Mi(a,e.current)),Nt=null;return}}catch(u){if(c!==null)throw Nt=c,u;gn=1,pc(e,Mi(a,e.current)),Nt=null;return}n.flags&32768?(At||r===1?e=!0:Lr||(Ut&536870912)!==0?e=!1:(as=e=!0,(r===2||r===9||r===3||r===6)&&(r=Pn.current,r!==null&&r.tag===13&&(r.flags|=16384))),cx(n,e)):Ic(n)}function Ic(e){var n=e;do{if((n.flags&32768)!==0){cx(n,as);return}e=n.return;var a=By(n.alternate,n,Aa);if(a!==null){Nt=a;return}if(n=n.sibling,n!==null){Nt=n;return}Nt=n=e}while(n!==null);gn===0&&(gn=5)}function cx(e,n){do{var a=Hy(e.alternate,e);if(a!==null){a.flags&=32767,Nt=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Nt=e;return}Nt=e=a}while(e!==null);gn=6,Nt=null}function ux(e,n,a,r,c,u,x,A,z,ee,de,Ee){e.cancelPendingCommit=null;do zc();while(hn!==0);if((Xt&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===nn&&(Nt=nn=null,Ut=0),Xs=n,Fi=e,na=a,Od=c,$g=r,Zy(e,n,a,x,A,z,Ee)}}function Zy(e,n,a,r,c,u,x){var A=n.lanes|n.childLanes;if(Ud=A,A|=xf,lr(e,a,A,r,c,u),Pr=null,(a&335544064)===a?(Ir=Ey(e),r=10262):(Ir=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,tM(H,function(){return Hd(),null})):(e.callbackNode=null,e.callbackPriority=0),Mc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=ye.T,ye.T=null,c=De.p,De.p=2,u=Xt,Xt|=4;try{Gy(e,n,a)}finally{Xt=u,De.p=c,ye.T=r}}hn=1,Mc?Or=yM(x,e.containerInfo,Ir,zd,Fd,Qy,Bd,Hd,Ky):(zd(),Fd(),Bd())}function Ky(e){if(hn!==0){var n=Fi.onRecoverableError;n(e,{componentStack:null})}}function Qy(){hn===3&&(hn=0,Wg(Xs,Fi),hn=4)}function zd(){if(hn===1){hn=0;var e=Fi,n=Xs,a=na,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=ye.T,ye.T=null;var c=De.p;De.p=2;var u=Xt;Xt|=4;try{Ko=Tc=!1,jg(n,e,a),a=Jd;var x=Gm(e.containerInfo),A=a.focusedElem,z=a.selectionRange;if(x!==A&&A&&A.ownerDocument&&Hm(A.ownerDocument.documentElement,A)){if(z!==null&&df(A)){var ee=z.start,de=z.end;if(de===void 0&&(de=ee),"selectionStart"in A)A.selectionStart=ee,A.selectionEnd=Math.min(de,A.value.length);else{var Ee=A.ownerDocument||document,Q=Ee&&Ee.defaultView||window;if(Q.getSelection){var le=Q.getSelection(),Ve=A.textContent.length,et=Math.min(z.start,Ve),Mt=z.end===void 0?et:Math.min(z.end,Ve);!le.extend&&et>Mt&&(x=Mt,Mt=et,et=x);var $=Bm(A,et),W=Bm(A,Mt);if($&&W&&(le.rangeCount!==1||le.anchorNode!==$.node||le.anchorOffset!==$.offset||le.focusNode!==W.node||le.focusOffset!==W.offset)){var se=Ee.createRange();se.setStart($.node,$.offset),le.removeAllRanges(),et>Mt?(le.addRange(se),le.extend(W.node,W.offset)):(se.setEnd(W.node,W.offset),le.addRange(se))}}}}for(Ee=[],le=A;le=le.parentNode;)le.nodeType===1&&Ee.push({element:le,left:le.scrollLeft,top:le.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<Ee.length;A++){var Se=Ee[A];Se.element.scrollLeft=Se.left,Se.element.scrollTop=Se.top}}qr=!!Qd,Jd=Qd=null}finally{Xt=u,De.p=c,ye.T=r}}e.current=n,hn=2}}function Fd(){if(hn===2){hn=0;var e=Fi,n=Xs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=ye.T,ye.T=null;var r=De.p;De.p=2;var c=Xt;Xt|=4;try{Fg(e,n.alternate,n)}finally{Xt=c,De.p=r,ye.T=a}}hn=3}}function Bd(){if(hn===4||hn===3){hn=0;var e=Or;Or=null,Be();var n=Fi,a=Xs,r=na,c=$g,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?hn=5:(hn=0,Xs=Fi=null,fx(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(rs=null),cr(r),a=a.stateNode,tt&&typeof tt.onCommitFiberRoot=="function")try{tt.onCommitFiberRoot(He,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=ye.T,u=De.p,De.p=2,ye.T=null;try{for(var x=n.onRecoverableError,A=0;A<c.length;A++){var z=c[A];x(z.value,{componentStack:z.stack})}}finally{ye.T=a,De.p=u}}if(c=Pr,x=Ir,Ir=null,c!==null&&(Pr=null,x===null&&(x=[]),e!==null))for(z=0;z<c.length;z++)a=(0,c[z])(x),a!==void 0&&e.finished.finally(a);(na&3)!==0&&zc(),ia(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Uc?el++:(el=0,Uc=n):(el=0,Uc=null),tl(0)}}function fx(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Po(n)))}function zc(){return Or!==null&&(Or.skipTransition(),Or=null),zd(),Fd(),Bd(),Hd()}function Hd(){if(hn!==5)return!1;var e=Fi,n=Ud;Ud=0;var a=cr(na),r=ye.T,c=De.p;try{De.p=32>a?32:a,ye.T=null,a=Od,Od=null;var u=Fi,x=na;if(hn=0,Xs=Fi=null,na=0,(Xt&6)!==0)throw Error(s(331));var A=Xt;if(Xt|=4,Kg(u.current),qg(u,u.current,x,a),Xt=A,tl(0,!1),tt&&typeof tt.onPostCommitFiberRoot=="function")try{tt.onPostCommitFiberRoot(He,u)}catch{}return!0}finally{De.p=c,ye.T=r,fx(e,n)}}function dx(e,n,a){n=Mi(a,n),n=id(e.stateNode,n,2),e=Ja(e,n,2),e!==null&&(Ga(e,2),ia(e))}function Kt(e,n,a){if(e.tag===3)dx(e,e,a);else for(;n!==null;){if(n.tag===3){dx(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(rs===null||!rs.has(r))){e=Mi(a,e),a=lg(2),r=Ja(n,a,2),r!==null&&(cg(a,r,n,e),Ga(r,2),ia(r));break}}n=n.return}}function Gd(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new jy;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Dd=!0,c.add(a),e=Jy.bind(null,e,n,a),n.then(e,e))}function Jy(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,nn===e&&(Ut&a)===a&&((gn===4||gn===3&&(Ut&62914560)===Ut&&300>ge()-Nc)&&(Xt&2)===0?Fr(e,0):wc|=a,Ur===Ut&&(Ur=0)),ia(e)}function hx(e,n){n===0&&(n=rr()),e=ws(e,n),e!==null&&(Ga(e,n),ia(e))}function $y(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),hx(e,a)}function eM(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),hx(e,a)}function tM(e,n){return Ae(e,n)}var Hr=null,Gr=null,kd=!1,Fc=!1,Vd=!1,ls=0;function ia(e){e!==Gr&&e.next===null&&(Gr===null?Hr=Gr=e:Gr=Gr.next=e),Fc=!0,kd||(kd=!0,iM())}function tl(e,n){if(!Vd&&Fc){Vd=!0;do for(var a=!1,r=Hr;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var x=r.suspendedLanes,A=r.pingedLanes;u=(1<<31-lt(42|e)+1)-1,u&=c&~(x&~A),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,xx(r,u))}else u=Ut,u=sr(r,r===nn?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Ha(r,u)||(a=!0,xx(r,u));r=r.next}while(a);Vd=!1}}function nM(){px()}function px(){Fc=kd=!1;var e=0;ls!==0&&pM()&&(e=ls);for(var n=ge(),a=null,r=Hr;r!==null;){var c=r.next,u=mx(r,n);u===0?(r.next=null,a===null?Hr=c:a.next=c,c===null&&(Gr=a)):(a=r,(e!==0||(u&3)!==0)&&(Fc=!0)),r=c}hn!==0&&hn!==5||tl(e),ls!==0&&(ls=0)}function mx(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var x=31-lt(u),A=1<<x,z=c[x];z===-1?((A&a)===0||(A&r)!==0)&&(c[x]=ha(A,n)):z<=n&&(e.expiredLanes|=A),u&=~A}if(n=nn,a=Ut,a=sr(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Zt===2||Zt===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Me(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ha(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&Me(r),cr(a)){case 2:case 8:a=Je;break;case 32:a=H;break;case 268435456:a=Re;break;default:a=H}return r=gx.bind(null,e),a=Ae(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&Me(r),e.callbackPriority=2,e.callbackNode=null,2}function gx(e,n){if(hn!==0&&hn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(zc()&&e.callbackNode!==a)return null;var r=Ut;return r=sr(e,e===nn?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(tx(e,r,n),mx(e,ge()),e.callbackNode!=null&&e.callbackNode===a?gx.bind(null,e):null)}function xx(e,n){if(zc())return null;tx(e,n,!0)}function iM(){gM(function(){(Xt&6)!==0?Ae(Ie,nM):px()})}function jd(){if(ls===0){var e=Ps;e===0&&(e=rn,rn<<=1,(rn&261888)===0&&(rn=256)),ls=e}return ls}function _x(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ol(e)}function aM(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=_x((c[Un]||null).action),x=r.submitter;x&&(n=(n=x[Un]||null)?_x(n.formAction):x.getAttribute("formAction"),n!==null&&(u=n,x=null));var A=new Fl("action","action",null,r,c);e.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ls!==0){var z=new FormData(c,x);Jf(a,{pending:!0,data:z,method:c.method,action:u},null,z)}}else typeof u=="function"&&(A.preventDefault(),z=new FormData(c,x),Jf(a,{pending:!0,data:z,method:c.method,action:u},u,z))},currentTarget:c}]})}}for(var Xd=0;Xd<gf.length;Xd++){var Wd=gf[Xd],sM=Wd.toLowerCase(),rM=Wd[0].toUpperCase()+Wd.slice(1);Oi(sM,"on"+rM)}Oi(jm,"onAnimationEnd"),Oi(Xm,"onAnimationIteration"),Oi(Wm,"onAnimationStart"),Oi("dblclick","onDoubleClick"),Oi("focusin","onFocus"),Oi("focusout","onBlur"),Oi(my,"onTransitionRun"),Oi(gy,"onTransitionStart"),Oi(xy,"onTransitionCancel"),Oi(qm,"onTransitionEnd"),fn("onMouseEnter",["mouseout","mouseover"]),fn("onMouseLeave",["mouseout","mouseover"]),fn("onPointerEnter",["pointerout","pointerover"]),fn("onPointerLeave",["pointerout","pointerover"]),It("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),It("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),It("onBeforeInput",["compositionend","keypress","textInput","paste"]),It("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),It("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),It("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nl));function vx(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;e:{var u=void 0;if(n)for(var x=r.length-1;0<=x;x--){var A=r[x],z=A.instance,ee=A.currentTarget;if(A=A.listener,z!==u&&c.isPropagationStopped())break e;u=A,c.currentTarget=ee;try{u(c)}catch(de){Gl(de)}c.currentTarget=null,u=z}else for(x=0;x<r.length;x++){if(A=r[x],z=A.instance,ee=A.currentTarget,A=A.listener,z!==u&&c.isPropagationStopped())break e;u=A,c.currentTarget=ee;try{u(c)}catch(de){Gl(de)}c.currentTarget=null,u=z}}}}function Dt(e,n){var a=n[q];a===void 0&&(a=n[q]=new Set);var r=e+"__bubble";a.has(r)||(Sx(n,e,2,!1),a.add(r))}function qd(e,n,a){var r=0;n&&(r|=4),Sx(a,e,r,n)}var Bc="_reactListening"+Math.random().toString(36).slice(2);function Yd(e){if(!e[Bc]){e[Bc]=!0,on.forEach(function(a){a!=="selectionchange"&&(oM.has(a)||qd(a,!1,e),qd(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Bc]||(n[Bc]=!0,qd("selectionchange",!1,n))}}function Sx(e,n,a,r){switch(c_(n)){case 2:var c=$M;break;case 8:c=e1;break;default:c=ph}a=c.bind(null,n,a,e),c=void 0,!tf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function Zd(e,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var A=r.stateNode.containerInfo;if(A===c)break;if(x===4)for(x=r.return;x!==null;){var z=x.tag;if((z===3||z===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;A!==null;){if(x=ke(A),x===null)return;if(z=x.tag,z===5||z===6||z===26||z===27){r=u=x;continue e}A=A.parentNode}}r=r.return}Sm(function(){var ee=u,de=$u(a),Ee=[];e:{var Q=Ym.get(e);if(Q!==void 0){var le=Fl,Ve=e;switch(e){case"keypress":if(Il(a)===0)break e;case"keydown":case"keyup":le=XS;break;case"focusin":Ve="focus",le=rf;break;case"focusout":Ve="blur",le=rf;break;case"beforeblur":case"afterblur":le=rf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=Em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=US;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=KS;break;case jm:case Xm:case Wm:le=IS;break;case qm:le=JS;break;case"scroll":case"scrollend":le=DS;break;case"wheel":le=ey;break;case"copy":case"cut":case"paste":le=FS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=Tm;break;case"submit":le=YS;break;case"toggle":case"beforetoggle":le=ny}var et=(n&4)!==0,Mt=!et&&(e==="scroll"||e==="scrollend"),$=et?Q!==null?Q+"Capture":null:Q;et=[];for(var W=ee,se;W!==null;){var Se=W;if(se=Se.stateNode,Se=Se.tag,Se!==5&&Se!==26&&Se!==27||se===null||$===null||(Se=bo(W,$),Se!=null&&et.push(il(W,Se,se))),Mt)break;W=W.return}0<et.length&&(Q=new le(Q,Ve,null,a,de),Ee.push({event:Q,listeners:et}))}}if((n&7)===0){e:{if(le=e==="mouseover"||e==="pointerover",Q=e==="mouseout"||e==="pointerout",le&&a!==Ju&&(Ve=a.relatedTarget||a.fromElement)&&(ke(Ve)||Ve[C]))break e;(Q||le)&&(Ve=de.window===de?de:(le=de.ownerDocument)?le.defaultView||le.parentWindow:window,Q?(le=a.relatedTarget||a.toElement,Q=ee,le=le?ke(le):null,le!==null&&(Mt=f(le),et=le.tag,le!==Mt||et!==5&&et!==27&&et!==6)&&(le=null)):(Q=null,le=ee),Q!==le&&(et=Em,Se="onMouseLeave",$="onMouseEnter",W="mouse",(e==="pointerout"||e==="pointerover")&&(et=Tm,Se="onPointerLeave",$="onPointerEnter",W="pointer"),Mt=Q==null?Ve:ct(Q),se=le==null?Ve:ct(le),Ve=new et(Se,W+"leave",Q,a,de),Ve.target=Mt,Ve.relatedTarget=se,Se=null,ke(de)===ee&&(et=new et($,W+"enter",le,a,de),et.target=se,et.relatedTarget=Mt,Se=et),Mt=Se,et=Q&&le?O(Q,le,lM):null,Q!==null&&yx(Ee,Ve,Q,et,!1),le!==null&&Mt!==null&&yx(Ee,Mt,le,et,!0)))}e:{if(Q=ee?ct(ee):window,le=Q.nodeName&&Q.nodeName.toLowerCase(),le==="select"||le==="input"&&Q.type==="file")var Qe=Um;else if(Dm(Q))if(Om)Qe=dy;else{Qe=uy;var Ot=cy}else le=Q.nodeName,!le||le.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?ee&&Qu(ee.elementType)&&(Qe=Um):Qe=fy;if(Qe&&(Qe=Qe(e,ee))){Lm(Ee,Qe,a,de);break e}Ot&&Ot(e,Q,ee)}switch(Ot=ee?ct(ee):window,e){case"focusin":(Dm(Ot)||Ot.contentEditable==="true")&&(mr=Ot,hf=ee,Lo=null);break;case"focusout":Lo=hf=mr=null;break;case"mousedown":pf=!0;break;case"contextmenu":case"mouseup":case"dragend":pf=!1,km(Ee,a,de);break;case"selectionchange":if(py)break;case"keydown":case"keyup":km(Ee,a,de)}var rt;if(lf)e:{switch(e){case"compositionstart":var ut="onCompositionStart";break e;case"compositionend":ut="onCompositionEnd";break e;case"compositionupdate":ut="onCompositionUpdate";break e}ut=void 0}else pr?wm(e,a)&&(ut="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ut="onCompositionStart");ut&&(Am&&a.locale!=="ko"&&(pr||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&pr&&(rt=ym()):(Va=de,nf="value"in Va?Va.value:Va.textContent,pr=!0)),Ot=Hc(ee,ut),0<Ot.length&&(ut=new bm(ut,e,null,a,de),Ee.push({event:ut,listeners:Ot}),rt?ut.data=rt:(rt=Nm(a),rt!==null&&(ut.data=rt)))),(rt=ay?sy(e,a):ry(e,a))&&(ut=Hc(ee,"onBeforeInput"),0<ut.length&&(Ot=new bm("onBeforeInput","beforeinput",null,a,de),Ee.push({event:Ot,listeners:ut}),Ot.data=rt)),aM(Ee,e,ee,a,de)}vx(Ee,n)})}function il(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Hc(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=bo(e,a),c!=null&&r.unshift(il(e,c,u)),c=bo(e,n),c!=null&&r.push(il(e,c,u))),e.tag===3)return r;e=e.return}return[]}function lM(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function yx(e,n,a,r,c){for(var u=n._reactName,x=[];a!==null&&a!==r;){var A=a,z=A.alternate,ee=A.stateNode;if(A=A.tag,z!==null&&z===r)break;A!==5&&A!==26&&A!==27||ee===null||(z=ee,c?(ee=bo(a,u),ee!=null&&x.unshift(il(a,ee,z))):c||(ee=bo(a,u),ee!=null&&x.push(il(a,ee,z)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var cM=/\r\n?/g,uM=/\u0000|\uFFFD/g;function Mx(e){return(typeof e=="string"?e:""+e).replace(cM,`
`).replace(uM,"")}function Ex(e,n){return n=Mx(n),Mx(e)===n}function Qt(e,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||fr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&fr(e,""+r);else return;break;case"className":vi(e,"class",r);break;case"tabIndex":vi(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":vi(e,a,r);break;case"style":_m(e,r,u);return;case"data":if(n!=="object"){vi(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Ol(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Qt(e,n,"name",c.name,c,null),Qt(e,n,"formEncType",c.formEncType,c,null),Qt(e,n,"formMethod",c.formMethod,c,null),Qt(e,n,"formTarget",c.formTarget,c,null)):(Qt(e,n,"encType",c.encType,c,null),Qt(e,n,"method",c.method,c,null),Qt(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Ol(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=qi);return;case"onScroll":r!=null&&Dt("scroll",e);return;case"onScrollEnd":r!=null&&Dt("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Ol(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Dt("beforetoggle",e),Dt("toggle",e),ri(e,"popover",r);break;case"xlinkActuate":vt(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":vt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":vt(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":vt(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":vt(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":vt(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":vt(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":vt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":vt(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ri(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=wS.get(a)||a,ri(e,a,r);else return}ht=!0}function Kd(e,n,a,r,c,u){switch(a){case"style":_m(e,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")fr(e,r);else if(typeof r=="number"||typeof r=="bigint")fr(e,""+r);else return;break;case"onScroll":r!=null&&Dt("scroll",e);return;case"onScrollEnd":r!=null&&Dt("scrollend",e);return;case"onClick":r!=null&&(e.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Yt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=e[Un]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(u,r,c);break e}ht=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):ri(e,a,r)}return}ht=!0}function Fn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Dt("error",e),Dt("load",e);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var x=a[u];if(x!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Qt(e,n,u,x,a,null)}}c&&Qt(e,n,"srcSet",a.srcSet,a,null),r&&Qt(e,n,"src",a.src,a,null);return;case"input":Dt("invalid",e);var A=u=x=c=null,z=null,ee=null;for(r in a)if(a.hasOwnProperty(r)){var de=a[r];if(de!=null)switch(r){case"name":c=de;break;case"type":x=de;break;case"checked":z=de;break;case"defaultChecked":ee=de;break;case"value":u=de;break;case"defaultValue":A=de;break;case"children":case"dangerouslySetInnerHTML":if(de!=null)throw Error(s(137,n));break;default:Qt(e,n,r,de,a,null)}}pm(e,u,A,z,ee,x,c,!1);return;case"select":Dt("invalid",e),r=x=u=null;for(c in a)if(a.hasOwnProperty(c)&&(A=a[c],A!=null))switch(c){case"value":u=A;break;case"defaultValue":x=A;break;case"multiple":r=A;default:Qt(e,n,c,A,a,null)}n=u,a=x,e.multiple=!!r,n!=null?ur(e,!!r,n,!1):a!=null&&ur(e,!!r,a,!0);return;case"textarea":Dt("invalid",e),u=c=r=null;for(x in a)if(a.hasOwnProperty(x)&&(A=a[x],A!=null))switch(x){case"value":r=A;break;case"defaultValue":c=A;break;case"children":u=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Qt(e,n,x,A,a,null)}gm(e,r,c,u);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(r=a[z],r!=null))switch(z){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Qt(e,n,z,r,a,null)}return;case"dialog":Dt("beforetoggle",e),Dt("toggle",e),Dt("cancel",e),Dt("close",e);break;case"iframe":case"object":Dt("load",e);break;case"video":case"audio":for(r=0;r<nl.length;r++)Dt(nl[r],e);break;case"image":Dt("error",e),Dt("load",e);break;case"details":Dt("toggle",e);break;case"embed":case"source":case"link":Dt("error",e),Dt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ee in a)if(a.hasOwnProperty(ee)&&(r=a[ee],r!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Qt(e,n,ee,r,a,null)}return;default:if(Qu(n)){for(de in a)a.hasOwnProperty(de)&&(r=a[de],r!==void 0&&Kd(e,n,de,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&Qt(e,n,A,r,a,null))}var fM={};function dM(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,x=null,A=null,z=null,ee=null,de=null;for(le in a){var Ee=a[le];if(a.hasOwnProperty(le)&&Ee!=null)switch(le){case"checked":break;case"value":break;case"defaultValue":z=Ee;default:r.hasOwnProperty(le)||Qt(e,n,le,null,r,Ee)}}for(var Q in r){var le=r[Q];if(Ee=a[Q],r.hasOwnProperty(Q)&&(le!=null||Ee!=null))switch(Q){case"type":le!==Ee&&(ht=!0),u=le;break;case"name":le!==Ee&&(ht=!0),c=le;break;case"checked":le!==Ee&&(ht=!0),ee=le;break;case"defaultChecked":le!==Ee&&(ht=!0),de=le;break;case"value":le!==Ee&&(ht=!0),x=le;break;case"defaultValue":le!==Ee&&(ht=!0),A=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(s(137,n));break;default:le!==Ee&&Qt(e,n,Q,le,r,Ee)}}Zu(e,x,A,z,ee,de,u,c);return;case"select":le=x=A=Q=null;for(u in a)if(z=a[u],a.hasOwnProperty(u)&&z!=null)switch(u){case"value":break;case"multiple":le=z;default:r.hasOwnProperty(u)||Qt(e,n,u,null,r,z)}for(c in r)if(u=r[c],z=a[c],r.hasOwnProperty(c)&&(u!=null||z!=null))switch(c){case"value":u!==z&&(ht=!0),Q=u;break;case"defaultValue":u!==z&&(ht=!0),A=u;break;case"multiple":u!==z&&(ht=!0),x=u;default:u!==z&&Qt(e,n,c,u,r,z)}n=A,a=x,r=le,Q!=null?ur(e,!!a,Q,!1):!!r!=!!a&&(n!=null?ur(e,!!a,n,!0):ur(e,!!a,a?[]:"",!1));return;case"textarea":le=Q=null;for(A in a)if(c=a[A],a.hasOwnProperty(A)&&c!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Qt(e,n,A,null,r,c)}for(x in r)if(c=r[x],u=a[x],r.hasOwnProperty(x)&&(c!=null||u!=null))switch(x){case"value":c!==u&&(ht=!0),Q=c;break;case"defaultValue":c!==u&&(ht=!0),le=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&Qt(e,n,x,c,r,u)}mm(e,Q,le);return;case"option":for(var Ve in a)if(Q=a[Ve],a.hasOwnProperty(Ve)&&Q!=null&&!r.hasOwnProperty(Ve))switch(Ve){case"selected":e.selected=!1;break;default:Qt(e,n,Ve,null,r,Q)}for(z in r)if(Q=r[z],le=a[z],r.hasOwnProperty(z)&&Q!==le&&(Q!=null||le!=null))switch(z){case"selected":Q!==le&&(ht=!0),e.selected=Q&&typeof Q!="function"&&typeof Q!="symbol";break;default:Qt(e,n,z,Q,r,le)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var et in a)Q=a[et],a.hasOwnProperty(et)&&Q!=null&&!r.hasOwnProperty(et)&&Qt(e,n,et,null,r,Q);for(ee in r)if(Q=r[ee],le=a[ee],r.hasOwnProperty(ee)&&Q!==le&&(Q!=null||le!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(s(137,n));break;default:Qt(e,n,ee,Q,r,le)}return;default:if(Qu(n)){for(var Mt in a)Q=a[Mt],a.hasOwnProperty(Mt)&&Q!==void 0&&!r.hasOwnProperty(Mt)&&Kd(e,n,Mt,void 0,r,Q);for(de in r)Q=r[de],le=a[de],!r.hasOwnProperty(de)||Q===le||Q===void 0&&le===void 0||Kd(e,n,de,Q,r,le);return}}for(var $ in a)Q=a[$],a.hasOwnProperty($)&&Q!=null&&!r.hasOwnProperty($)&&Qt(e,n,$,null,r,Q);for(Ee in r)Q=r[Ee],le=a[Ee],!r.hasOwnProperty(Ee)||Q===le||Q==null&&le==null||Qt(e,n,Ee,Q,r,le)}function bx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hM(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,x=c.initiatorType,A=c.duration;if(u&&A&&bx(x)){for(x=0,A=c.responseEnd,r+=1;r<a.length;r++){var z=a[r],ee=z.startTime;if(ee>A)break;var de=z.transferSize,Ee=z.initiatorType;de&&bx(Ee)&&(z=z.responseEnd,x+=de*(z<A?1:(A-ee)/(z-ee)))}if(--r,n+=8*(u+x)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Qd=null,Jd=null;function al(e){return e.nodeType===9?e:e.ownerDocument}function Tx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ax(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Rx(e,n,a,r){return a=al(a).createElement(e),a[bn]=r,a[Un]=n,Fn(a,e,n),je(a),a}function $d(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var eh=null;function pM(){var e=window.event;return e&&e.type==="popstate"?e===eh?!1:(eh=e,!0):(eh=null,!1)}var th=typeof setTimeout=="function"?setTimeout:void 0,mM=typeof clearTimeout=="function"?clearTimeout:void 0,Cx=typeof Promise=="function"?Promise:void 0,wx=typeof requestAnimationFrame=="function"?requestAnimationFrame:th,gM=typeof queueMicrotask=="function"?queueMicrotask:typeof Cx<"u"?function(e){return Cx.resolve(null).then(e).catch(xM)}:th;function xM(e){setTimeout(function(){throw e})}function cs(e){return e==="head"}function Nx(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),Yr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")ch(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ch(a);for(var u=a.firstChild;u;){var x=u.nextSibling,A=u.nodeName;u[Oe]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=x}}else a==="body"&&ch(e.ownerDocument.body);a=c}while(a);Yr(n)}function Dx(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function Lx(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Ux(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function _M(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function nh(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return _M(n,a,e)}function vM(e){return e.documentElement.clientHeight}function SM(e){this.addEventListener("load",e),this.addEventListener("error",e)}function yM(e,n,a,r,c,u,x,A,z){var ee=n.nodeType===9?n:n.ownerDocument;try{var de=ee.startViewTransition({update:function(){var Q=ee.defaultView,le=Q.navigation&&Q.navigation.transition,Ve=ee.fonts.status;r();var et=[];if(Ve==="loaded"&&(vM(ee),ee.fonts.status==="loading"&&et.push(ee.fonts.ready)),Ve=et.length,e!==null)for(var Mt=e.suspenseyImages,$=0,W=0;W<Mt.length;W++){var se=Mt[W];if(!se.complete){var Se=se.getBoundingClientRect();if(0<Se.bottom&&0<Se.right&&Se.top<Q.innerHeight&&Se.left<Q.innerWidth){if($+=e_(se),$>Vc){et.length=Ve;break}se=new Promise(SM.bind(se)),et.push(se)}}}if(0<et.length)return Q=Promise.race([Promise.all(et),new Promise(function(Qe){return setTimeout(Qe,500)})]).then(c,c),(le?Promise.allSettled([le.finished,Q]):Q).then(u,u);if(c(),le)return le.finished.then(u,u);u()},types:a});ee.__reactViewTransition=de;var Ee=[];return de.ready.then(function(){for(var Q=ee.documentElement.getAnimations({subtree:!0}),le=0;le<Q.length;le++){var Ve=Q[le],et=Ve.effect,Mt=et.pseudoElement;if(Mt!=null&&Mt.startsWith("::view-transition")){Ee.push(Ve),Ve=et.getKeyframes();for(var $=Mt=void 0,W=!0,se=0;se<Ve.length;se++){var Se=Ve[se],Qe=Se.width;if(Mt===void 0)Mt=Qe;else if(Mt!==Qe){W=!1;break}if(Qe=Se.height,$===void 0)$=Qe;else if($!==Qe){W=!1;break}delete Se.width,delete Se.height,Se.transform==="none"&&delete Se.transform}W&&Mt!==void 0&&$!==void 0&&(et.setKeyframes(Ve),W=getComputedStyle(et.target,et.pseudoElement),W.width!==Mt||W.height!==$)&&(W=Ve[0],W.width=Mt,W.height=$,W=Ve[Ve.length-1],W.width=Mt,W.height=$,et.setKeyframes(Ve))}}x()},function(Q){ee.__reactViewTransition===de&&(ee.__reactViewTransition=null);try{if(typeof Q=="object"&&Q!==null)switch(Q.name){case"InvalidStateError":(Q.message==="View transition was skipped because document visibility state is hidden."||Q.message==="Skipping view transition because document visibility state has become hidden."||Q.message==="Skipping view transition because viewport size changed."||Q.message==="Transition was aborted because of invalid state")&&(Q=null)}Q!==null&&z(Q)}finally{r(),c(),x()}}),de.finished.finally(function(){for(var Q=0;Q<Ee.length;Q++)Ee[Q].cancel();ee.__reactViewTransition===de&&(ee.__reactViewTransition=null),A()}),de}catch{return r(),c(),x(),null}}function Ws(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Ws.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:v({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Ws.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===e&&u.pseudoElement===n&&r.push(a[c])}return r},Ws.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Ox(e){return{name:e,group:new Ws("group",e),imagePair:new Ws("image-pair",e),old:new Ws("old",e),new:new Ws("new",e)}}function pi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}pi.prototype.addEventListener=function(e,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Ix(u,e,n,a)===-1){var x=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(z){x.removeEventListener(e,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(c=x.removeEventListener.bind(x,e,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=kr(a),u.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:c}),_(this._fragmentFiber.child,!1,MM,e,A,r)}this._eventListeners=u}};function MM(e,n,a,r){return M(e).addEventListener(n,a,r),!1}pi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=Ix(r,e,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=kr(c.optionsOrUseCapture),_(this._fragmentFiber.child,!1,EM,e,a,c),r.splice(n,1),u!==null&&u()}};function EM(e,n,a,r){return M(e).removeEventListener(n,a,r),!1}function kr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Px(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Ix(e,n,a,r){if(e.length===0)return-1;r=Px(r);for(var c=0;c<e.length;c++){var u=e[c];if(u.type===n&&u.listener===a&&Px(u.optionsOrUseCapture)===r)return c}return-1}pi.prototype.dispatchEvent=function(e){var n=S(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,kr(u.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,kr(u.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},pi.prototype.focus=function(e){_(this._fragmentFiber.child,!0,zx,e,void 0,void 0)};function zx(e,n){return e.tag===6?!1:(e=M(e),PM(e,n))}pi.prototype.focusLast=function(e){var n=[];_(this._fragmentFiber.child,!0,ih,n,void 0,void 0);for(var a=n.length-1;0<=a&&!zx(n[a],e);a--);};function ih(e,n){return n.push(e),!1}pi.prototype.blur=function(){var e=S(this._fragmentFiber);e!==null&&(e=M(e),e=al(e).activeElement,e!==null&&_(this._fragmentFiber.child,!1,bM,e,void 0,void 0))};function bM(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}pi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),_(this._fragmentFiber.child,!1,TM,e,void 0,void 0)};function TM(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}pi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),_(this._fragmentFiber.child,!1,AM,e,void 0,void 0);for(var a=n=0;a<Bi.length;a++){var r=Bi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Bi[n++]=r}Bi.length=n}};function AM(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var Bi=[],ah=!1;function RM(e,n,a){Bi.push({fragmentInstance:e,observer:n,instance:a}),ah||(ah=!0,IM(function(){ah=!1;var r=Bi;Bi=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}pi.prototype.getClientRects=function(){var e=[];return _(this._fragmentFiber.child,!1,CM,e,void 0,void 0),e};function CM(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}pi.prototype.getRootNode=function(e){var n=S(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},pi.prototype.compareDocumentPosition=function(e){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,ih,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,T(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var u=T(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(e),A=c.compareDocumentPosition(e),z=x&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&u&&x&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||u&&c===e||z||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!u&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||wM(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function wM(e,n,a,r,c){var u=ke(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break e}u=u.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;e:{for(u=n,n=S(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=O(a,u,P),n===null?n=!1:(_(n,!0,B,u,a),u=E,E=null,n=u!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=O(r,u,P),n===null?n=!1:(_(n,!0,U,u,r),u=E,N=E=null,n=u!==null)),n):!1}function Fx(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}pi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];_(this._fragmentFiber.child,!1,ih,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=M(r),Fx(e,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),Fx(c,a)):M(c).scrollIntoView(e),r+=a?-1:1}};function NM(e,n){return e=M(e),Bx(e,n),!1}function Bx(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Hx(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.addEventListener(c.type,c.attachedListener,kr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var x=0,A=0;A<Bi.length;A++){var z=Bi[A];(z.fragmentInstance!==n||z.observer!==u||z.instance!==e)&&(Bi[x++]=z)}Bi.length=x,u.observe(e)}),Bx(e,n))}function DM(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.removeEventListener(c.type,c.attachedListener,kr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?RM(n,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function sh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":sh(a),ze(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function LM(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Oe])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=Ri(e.nextSibling),e===null)break}return null}function UM(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ri(e.nextSibling),e===null))return null;return e}function Gx(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ri(e.nextSibling),e===null))return null;return e}function rh(e){return e.data==="$?"||e.data==="$~"}function oh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function OM(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Ri(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var lh=null;function kx(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ri(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Vx(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function PM(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function IM(e){wx(function(){wx(function(n){return e(n)})})}function jx(e,n,a){switch(n=al(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Xx(e,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Qt(e,n,r,null,fM,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===qi&&(e.onclick=null),ze(e)}function ch(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ze(e)}var Ci=new Map,Wx=new Set;function sl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ra=De.d;De.d={f:zM,r:FM,D:BM,C:HM,L:GM,m:kM,X:jM,S:VM,M:XM};function zM(){var e=Ra.f(),n=Oc();return e||n}function FM(e){var n=at(e);n!==null&&n.tag===5&&n.type==="form"?Y0(n):Ra.r(e)}var Vr=typeof document>"u"?null:document;function qx(e,n,a){var r=Vr;if(r&&typeof n=="string"&&n){var c=Si(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Wx.has(c)||(Wx.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Fn(n,"link",e),je(n),r.head.appendChild(n)))}}function BM(e){Ra.D(e),qx("dns-prefetch",e,null)}function HM(e,n){Ra.C(e,n),qx("preconnect",e,n)}function GM(e,n,a){Ra.L(e,n,a);var r=Vr;if(r&&e&&n){var c='link[rel="preload"][as="'+Si(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Si(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Si(a.imageSizes)+'"]')):c+='[href="'+Si(e)+'"]';var u=c;switch(n){case"style":u=jr(e);break;case"script":u=Xr(e)}if(!(Ci.has(u)||(e=v({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ci.set(u,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(rl(u))||n==="script"&&r.querySelector(ol(u))))){var x=r.createElement("link");Fn(x,"link",e),n==="style"&&(x[Ke]=!0,x.onload=x.onerror=function(){Et(x)}),je(x),r.head.appendChild(x)}}}function kM(e,n){Ra.m(e,n);var a=Vr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Si(r)+'"][href="'+Si(e)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Xr(e)}if(!Ci.has(u)&&(e=v({rel:"modulepreload",href:e},n),Ci.set(u,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ol(u)))return}r=a.createElement("link"),Fn(r,"link",e),je(r),a.head.appendChild(r)}}}function VM(e,n,a){Ra.S(e,n,a);var r=Vr;if(r&&e){var c=_t(r).hoistableStyles,u=jr(e);n=n||"default";var x=c.get(u);if(!x){var A={loading:0,preload:null};if(x=r.querySelector(rl(u)))A.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ci.get(u))&&uh(e,a);var z=x=r.createElement("link");je(z),Fn(z,"link",e),z._p=new Promise(function(ee,de){z.onload=ee,z.onerror=de}),z.addEventListener("load",function(){A.loading|=1}),z.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Gc(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:A},c.set(u,x)}}}function jM(e,n){Ra.X(e,n);var a=Vr;if(a&&e){var r=_t(a).hoistableScripts,c=Xr(e),u=r.get(c);u||(u=a.querySelector(ol(c)),u||(e=v({src:e,async:!0},n),(n=Ci.get(c))&&fh(e,n),u=a.createElement("script"),je(u),Fn(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function XM(e,n){Ra.M(e,n);var a=Vr;if(a&&e){var r=_t(a).hoistableScripts,c=Xr(e),u=r.get(c);u||(u=a.querySelector(ol(c)),u||(e=v({src:e,async:!0,type:"module"},n),(n=Ci.get(c))&&fh(e,n),u=a.createElement("script"),je(u),Fn(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function Yx(e,n,a,r){var c=(c=Ht.current)?sl(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=jr(a.href),n=_t(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=jr(a.href);var u=_t(c).hoistableStyles,x=u.get(e);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,x),(u=c.querySelector(rl(e)))?u._p||(x.instance=u,x.state.loading=5):(u=Ci.get(e),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ci.set(e,u)),WM(c,e,u,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Xr(a),n=_t(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function jr(e){return'href="'+Si(e)+'"'}function rl(e){return'link[rel="stylesheet"]['+e+"]"}function Zx(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function WM(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ke]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[Ke]=!0,n.onload=n.onerror=Et.bind(null,n),Fn(n,"link",a),je(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Xr(e){return'[src="'+Si(e)+'"]'}function ol(e){return"script[async]"+e}function Kx(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+Si(a.href)+'"]');if(r)return n.instance=r,je(r),r;var c=v({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),je(r),Fn(r,"style",c),Gc(r,a.precedence,e),n.instance=r;case"stylesheet":c=jr(a.href);var u=e.querySelector(rl(c));if(u)return n.state.loading|=4,n.instance=u,je(u),u;r=Zx(a),(c=Ci.get(c))&&uh(r,c),u=(e.ownerDocument||e).createElement("link"),je(u);var x=u;return x._p=new Promise(function(A,z){x.onload=A,x.onerror=z}),Fn(u,"link",r),n.state.loading|=4,Gc(u,a.precedence,e),n.instance=u;case"script":return u=Xr(a.src),(c=e.querySelector(ol(u)))?(n.instance=c,je(c),c):(r=a,(c=Ci.get(u))&&(r=v({},a),fh(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),je(c),Fn(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Gc(r,a.precedence,e));return n.instance}function Gc(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,x=0;x<r.length;x++){var A=r[x];if(A.dataset.precedence===n)u=A;else if(u!==c)break}u?u.parentNode.insertBefore(e,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function uh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function fh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var kc=null;function Qx(e,n,a){if(kc===null){var r=new Map,c=kc=new Map;c.set(a,r)}else c=kc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var u=a[c];if(!(u[Oe]||u[bn]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var x=u.getAttribute(n)||"";x=e+x;var A=r.get(x);A?A.push(u):r.set(x,[u])}}return r}function dh(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function qM(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Jx(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function $x(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function e_(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function t_(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=e_(n),e.suspenseyImages.push(n)),e=KM.bind(e),n.decode().then(e,e))}function YM(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=jr(r.href),u=n.querySelector(rl(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=ll.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=u,je(u);return}u=n.ownerDocument||n,r=Zx(r),(c=Ci.get(c))&&uh(r,c),u=u.createElement("link"),je(u);var x=u;x._p=new Promise(function(A,z){x.onload=A,x.onerror=z}),Fn(u,"link",r),a.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=ll.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Vc=0;function ZM(e,n){return e.stylesheets&&e.count===0&&Xc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Xc(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+n);0<e.imgBytes&&Vc===0&&(Vc=62500*hM());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xc(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>Vc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function n_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Xc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function ll(){this.count--,n_(this)}function KM(){this.imgCount--,n_(this)}var jc=null;function Xc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,jc=new Map,n.forEach(QM,e),jc=null,ll.call(e))}function QM(e,n){if(!(n.state.loading&4)){var a=jc.get(e);if(a)var r=a.get(null);else{a=new Map,jc.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var x=c[u];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}c=n.instance,x=c.getAttribute("data-precedence"),u=a.get(x)||r,u===r&&a.set(null,c),a.set(x,c),this.count++,r=ll.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Wr={$$typeof:te,Provider:null,Consumer:null,_currentValue:xe,_currentValue2:xe,_threadCount:0};function JM(e,n,a,r,c,u,x,A,z){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=or(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=or(0),this.hiddenUpdates=or(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function i_(e,n,a,r,c,u,x,A,z,ee,de,Ee){return e=new JM(e,n,a,x,z,ee,de,Ee,A),n=1,u===!0&&(n|=24),u=Jn(3,null,null,n),e.current=u,u.stateNode=e,n=Rf(),n.refCount++,e.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},Df(u),e}function a_(e){return e?(e=_r,e):_r}function s_(e,n,a,r,c,u){c=a_(c),r.context===null?r.context=c:r.pendingContext=c,r=Qa(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=Ja(e,r,n),a!==null&&(ni(a,e,n),Bo(a,e,n))}function r_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function hh(e,n){r_(e,n),(e=e.alternate)&&r_(e,n)}function o_(e){if(e.tag===13||e.tag===31){var n=ws(e,67108864);n!==null&&ni(n,e,67108864),hh(e,67108864)}}function l_(e){if(e.tag===13||e.tag===31){var n=hi();n=Mo(n);var a=ws(e,n);a!==null&&ni(a,e,n),hh(e,n)}}var qr=!0;function $M(e,n,a,r){var c=ye.T;ye.T=null;var u=De.p;try{De.p=2,ph(e,n,a,r)}finally{De.p=u,ye.T=c}}function e1(e,n,a,r){var c=ye.T;ye.T=null;var u=De.p;try{De.p=8,ph(e,n,a,r)}finally{De.p=u,ye.T=c}}function ph(e,n,a,r){if(qr){var c=mh(r);if(c===null)Zd(e,n,r,Wc,a),u_(e,r);else if(n1(c,e,n,a,r))r.stopPropagation();else if(u_(e,r),n&4&&-1<t1.indexOf(e)){for(;c!==null;){var u=at(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var x=Li(u.pendingLanes);if(x!==0){var A=u;for(A.pendingLanes|=2,A.entangledLanes|=2;x;){var z=1<<31-lt(x);A.entanglements[1]|=z,x&=~z}ia(u),(Xt&6)===0&&(Dc=ge()+500,tl(0))}}break;case 31:case 13:A=ws(u,2),A!==null&&ni(A,u,2),Oc(),hh(u,2)}if(u=mh(r),u===null&&Zd(e,n,r,Wc,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else Zd(e,n,r,null,a)}}function mh(e){return e=$u(e),gh(e)}var Wc=null;function gh(e){if(Wc=null,e=ke(e),e!==null){var n=f(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=m(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Wc=e,null}function c_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ve()){case Ie:return 2;case Je:return 8;case H:case _e:return 32;case Re:return 268435456;default:return 32}default:return 32}}var xh=!1,us=null,fs=null,ds=null,cl=new Map,ul=new Map,hs=[],t1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function u_(e,n){switch(e){case"focusin":case"focusout":us=null;break;case"dragenter":case"dragleave":fs=null;break;case"mouseover":case"mouseout":ds=null;break;case"pointerover":case"pointerout":cl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ul.delete(n.pointerId)}}function fl(e,n,a,r,c,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=at(n),n!==null&&o_(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function n1(e,n,a,r,c){switch(n){case"focusin":return us=fl(us,e,n,a,r,c),!0;case"dragenter":return fs=fl(fs,e,n,a,r,c),!0;case"mouseover":return ds=fl(ds,e,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return cl.set(u,fl(cl.get(u)||null,e,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,ul.set(u,fl(ul.get(u)||null,e,n,a,r,c)),!0}return!1}function f_(e){var n=ke(e.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Ll(e.priority,function(){l_(a)});return}}else if(n===31){if(n=m(a),n!==null){e.blockedOn=n,Ll(e.priority,function(){l_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function qc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=mh(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Ju=r,a.target.dispatchEvent(r),Ju=null}else return n=at(a),n!==null&&o_(n),e.blockedOn=a,!1;n.shift()}return!0}function d_(e,n,a){qc(e)&&a.delete(n)}function i1(){xh=!1,us!==null&&qc(us)&&(us=null),fs!==null&&qc(fs)&&(fs=null),ds!==null&&qc(ds)&&(ds=null),cl.forEach(d_),ul.forEach(d_)}function Yc(e,n){e.blockedOn===n&&(e.blockedOn=null,xh||(xh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,i1)))}var Zc=null;function h_(e){Zc!==e&&(Zc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Zc===e&&(Zc=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(gh(r||a)===null)continue;break}var u=at(a);u!==null&&(e.splice(n,3),n-=3,Jf(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Yr(e){function n(z){return Yc(z,e)}us!==null&&Yc(us,e),fs!==null&&Yc(fs,e),ds!==null&&Yc(ds,e),cl.forEach(n),ul.forEach(n);for(var a=0;a<hs.length;a++){var r=hs[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<hs.length&&(a=hs[0],a.blockedOn===null);)f_(a),a.blockedOn===null&&hs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],x=c[Un]||null;if(typeof u=="function")x||h_(a);else if(x){var A=null;if(u&&u.hasAttribute("formAction")){if(c=u,x=u[Un]||null)A=x.formAction;else if(gh(c)!==null)continue}else A=x.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),h_(a)}}}function p_(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function _h(e){this._internalRoot=e}Kc.prototype.render=_h.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=hi();s_(a,r,e,n,null,null)},Kc.prototype.unmount=_h.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;s_(e.current,2,null,e,null,null),Oc(),n[C]=null}};function Kc(e){this._internalRoot=e}Kc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Eo();e={blockedOn:null,target:e,priority:n};for(var a=0;a<hs.length&&n!==0&&n<hs[a].priority;a++);hs.splice(a,0,e),a===0&&f_(e)}};var m_=t.version;if(m_!=="19.3.1")throw Error(s(527,m_,"19.3.1"));De.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=g(n),e=e!==null?y(e):null,e=e===null?null:e.stateNode,e};var a1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ye,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qc.isDisabled&&Qc.supportsFiber)try{He=Qc.inject(a1),tt=Qc}catch{}}return hl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",c=ag,u=sg,x=rg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=i_(e,1,!1,null,null,a,r,null,c,u,x,p_),e[C]=n.current,Yd(e),new _h(n)},hl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,c="",u=ag,x=sg,A=rg,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=i_(e,1,!0,n,a??null,r,c,z,u,x,A,p_),n.context=a_(null),a=n.current,r=hi(),r=Mo(r),c=Qa(r),c.callback=null,Ja(a,c,r),a=r,n.current.lanes=a,Ga(n,a),ia(n),e[C]=n.current,Yd(e),new Kc(n)},hl.version="19.3.1",hl}var T_;function p1(){if(T_)return yh.exports;T_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),yh.exports=h1(),yh.exports}var m1=p1();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Rv=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var x1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=ot.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:f,iconNode:d,...m},p)=>ot.createElement("svg",{ref:p,...x1,width:t,height:t,stroke:o,strokeWidth:s?Number(i)*24/Number(t):i,className:Rv("lucide",l),...m},[...d.map(([g,y])=>ot.createElement(g,y)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pt=(o,t)=>{const i=ot.forwardRef(({className:s,...l},f)=>ot.createElement(_1,{ref:f,iconNode:t,className:Rv(`lucide-${g1(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=Pt("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Th=Pt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=Pt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=Pt("CameraOff",[["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}],["path",{d:"M7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16",key:"qmtpty"}],["path",{d:"M9.5 4h5L17 7h3a2 2 0 0 1 2 2v7.5",key:"1ufyfc"}],["path",{d:"M14.121 15.121A3 3 0 1 1 9.88 10.88",key:"11zox6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pu=Pt("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=Pt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M1=Pt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Js=Pt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=Pt("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=Pt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b1=Pt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bl=Pt("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=Pt("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=Pt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=Pt("FileCode2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=Pt("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dv=Pt("Gamepad2",[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=Pt("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=Pt("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=Pt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iu=Pt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=Pt("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=Pt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=Pt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=Pt("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U1=Pt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O1=Pt("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=Pt("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uv=Pt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I1=Pt("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z1=Pt("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F1=Pt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=Pt("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B1=Pt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H1=Pt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G1=Pt("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]),Au=[{id:"nominal",label:"Nominal Latch",shortTag:"PASS",description:"Clean synchronous register-to-register path with healthy setup and hold margins.",params:{tClk:10,tComb:4.2,tC2q:.8,tSkew:.2,tSetup:.6,tHold:.4,topology:"single_ff",tJitter:.15,ocvDeratePct:5,mcp:1,tauPs:45,isAsyncDomain:!1}},{id:"setup_fail",label:"Overclock Setup Fail",shortTag:"SETUP",description:"High clock frequency + deep combinational logic causes data to arrive inside the setup window.",params:{tClk:4,tComb:3.8,tC2q:.8,tSkew:-.3,tSetup:.7,tHold:.4,topology:"single_ff",tJitter:.2,ocvDeratePct:6,mcp:1,tauPs:45,isAsyncDomain:!1}},{id:"hold_fail",label:"Fast-Path Hold Fail",shortTag:"HOLD",description:"Short combinational path with positive capture clock skew violates hold time at t=0.",params:{tClk:10,tComb:.2,tC2q:.4,tSkew:1.4,tSetup:.6,tHold:.7,topology:"single_ff",tJitter:.15,ocvDeratePct:5,mcp:1,tauPs:45,isAsyncDomain:!1}},{id:"mcp_2",label:"Multi-Cycle Path (MCP=2)",shortTag:"MCP×2",description:"Slow 12.5 ns datapath intentionally given 2 clock cycles (N=2) to settle cleanly.",params:{tClk:8,tComb:12.2,tC2q:.9,tSkew:.1,tSetup:.7,tHold:.4,topology:"single_ff",tJitter:.2,ocvDeratePct:5,mcp:2,tauPs:45,isAsyncDomain:!1}},{id:"async_cdc",label:"Async CDC Metastability",shortTag:"CDC",description:"Unsynchronized single-FF crossing between asynchronous clocks causes catastrophic metastability.",params:{tClk:6,tComb:1.4,tC2q:.7,tSkew:2.3,tSetup:.8,tHold:.6,topology:"single_ff",tJitter:.35,ocvDeratePct:8,mcp:1,tauPs:110,isAsyncDomain:!0}},{id:"two_ff_mtbf",label:"2-FF Sync + MTBF Fix",shortTag:"MTBF",description:"Dual-flop synchronizer provides a full resolution cycle Tr, boosting MTBF to >10^9 years.",params:{tClk:8,tComb:1,tC2q:.6,tSkew:0,tSetup:.5,tHold:.4,topology:"two_ff_sync",tJitter:.2,ocvDeratePct:5,mcp:1,tauPs:45,isAsyncDomain:!0}}];function k1(o){if(!Number.isFinite(o)||o>1e24)return"> 10¹⁶ yrs";if(o<.001)return`${(o*1e6).toFixed(1)} µs`;if(o<1)return`${(o*1e3).toFixed(1)} ms`;if(o<60)return`${o.toFixed(2)} s`;if(o<3600)return`${(o/60).toFixed(1)} min`;if(o<86400)return`${(o/3600).toFixed(1)} hrs`;const t=o/(86400*365.25);if(t<1e3)return`${t.toFixed(1)} yrs`;const i=Math.floor(Math.log10(t));return`${(t/Math.pow(10,i)).toFixed(1)} × 10^${i} yrs`}function V1(o,t){const i=t==="senior"?o.ocvDeratePct/100:0,s=t==="senior"?o.tJitter:0,l=t==="senior"?o.mcp:Math.max(1,o.mcp),f=1e3/o.tClk,d=o.tC2q+o.tComb,m=d*(1+i),p=l*o.tClk+o.tSkew,g=p-o.tSetup-s,y=g-m,_=y>=0,S=d*(1-i),T=o.tSkew,b=T+o.tHold+s,L=S-b,M=L>=0,E=1/(o.tClk*1e-9),N=E*.25,B=Math.max(.08,(o.tSetup+o.tHold)*.18)*1e-9,U=o.tauPs*1e-12,P=o.topology!=="single_ff",O=P?Math.max(.15,o.tClk-o.tC2q-o.tSetup-s):Math.max(.05,Math.min(.45,Math.max(0,y)*.25)),v=Math.min(60,O*1e-9/U),w=Math.exp(v)/(E*N*B),k=k1(w),F=w>=86400*365.25*100,Y=o.isAsyncDomain&&!P,Z=_&&M&&!Y,V=!Z||o.isAsyncDomain&&!F;let ne="none";return Y?ne="cdc_boundary":_?M||(ne="clock_skew"):ne="logic_cloud",{freqMhz:f,derateFactor:i,effectiveJitter:s,effectiveMcp:l,maxArrivalNs:m,captureEdgeSetupNs:p,requiredSetupNs:g,setupSlackNs:y,setupMet:_,minArrivalNs:S,captureEdgeHoldNs:T,requiredHoldNs:b,holdSlackNs:L,holdMet:M,timingMet:Z,metastableRisk:V,offendingSegment:ne,resolutionTimeNs:O,mtbfSeconds:w,mtbfFormatted:k,mtbfSafe:F,apertureStartNs:p-o.tSetup-s,apertureEndNs:p+o.tHold+s,holdApertureStartNs:T-o.tSetup-s,holdApertureEndNs:T+o.tHold+s}}function j1(o,t,i){const s=["# ============================================================","# ChronoGate Signoff Constraints (.sdc)",`# Target Frequency: ${t.freqMhz.toFixed(1)} MHz (Period: ${o.tClk.toFixed(2)} ns)`,"# ============================================================","",`create_clock -name clk_launch -period ${o.tClk.toFixed(3)} [get_ports clk_launch]`];if(o.isAsyncDomain?(s.push(`create_clock -name clk_capture -period ${(o.tClk*1.13).toFixed(3)} [get_ports clk_capture]`),s.push("set_clock_groups -asynchronous -group {clk_launch} -group {clk_capture}")):s.push(`create_clock -name clk_capture -period ${o.tClk.toFixed(3)} [get_ports clk_capture]`),s.push(""),Math.abs(o.tSkew)>.001&&s.push(`set_clock_latency -source ${o.tSkew.toFixed(3)} [get_clocks clk_capture]`),i==="senior"&&o.tJitter>0&&(s.push(`set_clock_uncertainty -setup ${o.tJitter.toFixed(3)} [get_clocks clk_capture]`),s.push(`set_clock_uncertainty -hold ${o.tJitter.toFixed(3)} [get_clocks clk_capture]`)),i==="senior"&&o.ocvDeratePct>0){const l=(1+o.ocvDeratePct/100).toFixed(3),f=(1-o.ocvDeratePct/100).toFixed(3);s.push(`set_timing_derate -late ${l} [current_design]`),s.push(`set_timing_derate -early ${f} [current_design]`)}return t.effectiveMcp>1&&(s.push(""),s.push(`set_multicycle_path -setup ${t.effectiveMcp} -from [get_clocks clk_launch] -to [get_clocks clk_capture]`),s.push(`set_multicycle_path -hold ${t.effectiveMcp-1} -from [get_clocks clk_launch] -to [get_clocks clk_capture]`)),o.topology==="two_ff_sync"?(s.push(""),s.push("# 2-FF Synchronizer CDC Constraints"),s.push("set_property ASYNC_REG TRUE [get_cells {u_sync_ff1 u_sync_ff2}]"),s.push(`set_max_delay -datapath_only -from [get_pins u_launch/C] -to [get_pins u_sync_ff1/D] ${(o.tClk*.8).toFixed(2)}`)):o.topology==="toggle_pulse_sync"&&(s.push(""),s.push("# Toggle-Pulse CDC Synchronizer Constraints"),s.push("set_property ASYNC_REG TRUE [get_cells {u_toggle_sync*}]"),s.push(`set_max_delay -datapath_only -from [get_cells u_launch_toggle] -to [get_cells u_toggle_sync_ff1] ${(o.tClk*.75).toFixed(2)}`)),s.join(`
`)}const A_=[{id:"ch_setup",title:"1. Close Setup Timing at 200+ MHz",difficulty:"Beginner",scenarioId:"setup_fail",objective:"Eliminate the Setup Violation while keeping Clock Period ≤ 5.0 ns (≥ 200 MHz).",hint:"Reduce Combinational Logic Delay (T_comb) via pipelining, or add useful positive Clock Skew.",criteriaText:"T_clk ≤ 5.0 ns, Setup Slack ≥ 0 ns, Hold Slack ≥ 0 ns",checkPassed:(o,t)=>o.tClk<=5&&t.setupMet&&t.holdMet&&!o.isAsyncDomain},{id:"ch_hold",title:"2. Fix Fast-Path Hold Violation",difficulty:"Intermediate",scenarioId:"hold_fail",objective:"Resolve the Hold Violation without changing the clock period (keep T_clk = 10.0 ns).",hint:"Insert delay buffers to increase T_comb or reduce excessive positive Clock Skew (T_skew).",criteriaText:"T_clk = 10.0 ns, Hold Slack ≥ +0.20 ns, Setup Slack ≥ 0 ns",checkPassed:(o,t)=>Math.abs(o.tClk-10)<.05&&t.holdSlackNs>=.2&&t.setupMet},{id:"ch_cdc",title:"3. Harden Async CDC to > 100 Yr MTBF",difficulty:"Signoff",scenarioId:"async_cdc",objective:"Fix the asynchronous crossing so MTBF exceeds 100 years and both Setup & Hold pass.",hint:"Switch topology to 2-FF CDC Sync (or Toggle Pulse Sync) and give FF1 enough resolution time (T_clk).",criteriaText:"Topology = 2-FF or Toggle Sync, MTBF ≥ 100 yrs, Setup & Hold Met",checkPassed:(o,t)=>o.topology!=="single_ff"&&t.mtbfSafe&&t.setupMet&&t.holdMet}],Jc=({className:o=""})=>h.jsxs("svg",{viewBox:"0 0 12 12",className:`h-2.5 w-2.5 ${o}`,fill:"none",children:[h.jsx("circle",{cx:"6",cy:"6",r:"5",fill:"#d4d0c7",stroke:"#9e998e",strokeWidth:"1"}),h.jsx("line",{x1:"3.5",y1:"3.5",x2:"8.5",y2:"8.5",stroke:"#78746b",strokeWidth:"1.3",strokeLinecap:"round"})]}),X1=({mode:o,onModeChange:t,activeScenario:i,onSelectScenario:s,analysis:l,isPlaying:f,onTogglePlay:d,gameActive:m,onToggleGame:p,gameScore:g,onGoHome:y})=>h.jsxs("header",{className:"obsidian-glass relative z-20 rounded-md px-4 py-3 mb-3.5",children:[h.jsx(Jc,{className:"absolute top-1.5 left-1.5"}),h.jsx(Jc,{className:"absolute top-1.5 right-1.5"}),h.jsx(Jc,{className:"absolute bottom-1.5 left-1.5"}),h.jsx(Jc,{className:"absolute bottom-1.5 right-1.5"}),h.jsxs("div",{className:"flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between px-2",children:[h.jsxs("button",{type:"button",onClick:y,title:"Return to ChronoGate Main Page",className:"flex items-center gap-3.5 text-left group cursor-pointer focus:outline-none",children:[h.jsx("div",{className:"oled-well flex h-10 w-10 shrink-0 items-center justify-center rounded group-hover:border-orange-500 transition-colors",children:h.jsxs("svg",{viewBox:"0 0 40 40",className:"h-7 w-7",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[h.jsx("path",{d:"M9 8 H20 C27.5 8 32 13 32 20 C32 27 27.5 32 20 32 H9 Z",stroke:"#2dd4bf",strokeWidth:"2",strokeLinejoin:"round",fill:"rgba(45, 212, 191, 0.1)"}),h.jsx("path",{d:"M9 24 L13.5 27 L9 30",stroke:"#2dd4bf",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),h.jsx("path",{d:"M4 20 H13 L16.5 13 L21 26 L24.5 17 L27.5 20 H36",stroke:"#f97316",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round"}),h.jsx("circle",{cx:"24.5",cy:"17",r:"1.6",fill:"#fb923c"})]})}),h.jsxs("div",{className:"min-w-0",children:[h.jsxs("div",{className:"flex items-center gap-2.5",children:[h.jsx("h1",{className:"text-sm sm:text-base font-extrabold tracking-[0.08em] text-zinc-900 group-hover:text-orange-700 transition-colors uppercase",children:"ChronoGate"}),h.jsx("span",{className:"hidden sm:inline-flex items-center rounded border border-zinc-400 bg-zinc-200 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase",children:"CG-4000 STA/CDC"})]}),h.jsx("p",{className:"font-mono text-[10.5px] tracking-wide text-zinc-600 truncate uppercase",children:"Live Animated STA, Optical Probe & Timing Blitz Studio"})]})]}),h.jsxs("div",{className:"flex flex-wrap items-center justify-between sm:justify-end gap-2.5",children:[h.jsxs("button",{type:"button",onClick:y,className:"hw-key flex items-center gap-1.5 rounded px-2.5 py-1.5 font-mono text-[10.5px] font-bold text-zinc-800 uppercase",title:"Back to Main Page",children:[h.jsx(w1,{className:"h-3.5 w-3.5"}),h.jsx("span",{children:"HOME"})]}),h.jsxs("button",{type:"button",onClick:d,className:`flex items-center gap-1.5 rounded px-2.5 py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${f?"hw-key-active text-emerald-400":"hw-key text-zinc-800"}`,children:[f?h.jsx(D1,{className:"h-3.5 w-3.5"}):h.jsx(Lv,{className:"h-3.5 w-3.5"}),h.jsx("span",{children:f?"LIVE RUN":"PAUSED"})]}),h.jsxs("button",{type:"button",onClick:p,className:`flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${m?"bg-orange-600 text-white border border-orange-700 shadow-inner":"hw-key text-orange-700 hover:text-orange-900"}`,children:[m?h.jsx(Ov,{className:"h-3.5 w-3.5"}):h.jsx(Dv,{className:"h-3.5 w-3.5"}),h.jsx("span",{children:m?`BLITZ: ${g} PTS`:"TIMING BLITZ"})]}),h.jsxs("div",{className:"obsidian-subpanel inline-flex rounded p-1 gap-1",children:[h.jsxs("button",{type:"button",onClick:()=>t("student"),className:`flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase transition-all ${o==="student"?"hw-key-active text-teal-300":"hw-key text-zinc-700 hover:text-zinc-950"}`,children:[h.jsx(np,{className:"h-3.5 w-3.5"}),h.jsx("span",{children:"Guided"})]}),h.jsxs("button",{type:"button",onClick:()=>t("senior"),className:`flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase transition-all ${o==="senior"?"hw-key-active text-amber-300":"hw-key text-zinc-700 hover:text-zinc-950"}`,children:[h.jsx(bl,{className:"h-3.5 w-3.5"}),h.jsx("span",{children:"Signoff"})]})]}),h.jsxs("div",{className:"oled-well flex items-center gap-2 rounded px-3 py-1.5 font-mono text-xs font-bold tabular-nums tracking-wider",children:[h.jsxs("span",{className:"relative flex h-2.5 w-2.5",children:[h.jsx("span",{className:`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping ${l.timingMet?"bg-emerald-400":"bg-rose-500"}`}),h.jsx("span",{className:`relative inline-flex h-2.5 w-2.5 rounded-full ${l.timingMet?"bg-emerald-400":"bg-rose-500"}`})]}),h.jsx("span",{className:l.timingMet?"text-emerald-400":"text-rose-400",children:l.timingMet?"TIMING MET":"VIOLATION"})]})]})]}),h.jsx("div",{className:"mt-3 pt-2.5 border-t border-[#c5c1b7] px-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2",children:Au.map(_=>{const S=i===_.id,T=_.id==="setup_fail"||_.id==="hold_fail"||_.id==="async_cdc";return h.jsxs("button",{type:"button",onClick:()=>s(_.id),title:_.description,className:`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 text-left text-[11px] font-bold transition-all ${S?"hw-key-active text-white":"hw-key text-zinc-800 hover:text-black"}`,children:[h.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[h.jsx("span",{className:`h-2.5 w-1 shrink-0 rounded-full ${S?T?"bg-rose-500":"bg-teal-400":"bg-zinc-400"}`}),h.jsx("span",{className:"truncate",children:_.label})]}),h.jsx("span",{className:`shrink-0 font-mono text-[9.5px] font-bold tracking-wider ${T?S?"text-rose-400":"text-rose-700":S?"text-emerald-400":"text-emerald-700"}`,children:_.shortTag})]},_.id)})})]}),$c=({title:o,icon:t,defaultOpen:i=!0,badge:s,children:l})=>{const[f,d]=ot.useState(i);return h.jsxs("div",{className:"obsidian-subpanel rounded overflow-hidden transition-all",children:[h.jsxs("button",{type:"button",onClick:()=>d(m=>!m),className:"flex w-full items-center justify-between px-3 py-2 text-left hover:bg-black/[0.03] transition-colors border-b border-[#c5c1b7]",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[t,h.jsx("span",{className:"font-mono text-[10.5px] font-bold tracking-[0.12em] text-zinc-800 uppercase",children:o}),s&&h.jsx("span",{className:"rounded border border-purple-700/30 bg-purple-600/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-purple-800",children:s})]}),h.jsx(M1,{className:`h-3.5 w-3.5 text-zinc-600 transition-transform duration-150 ${f?"rotate-180":""}`})]}),f&&h.jsx("div",{className:"px-3 pb-3 pt-2.5 space-y-3",children:l})]})},aa=({label:o,symbol:t,value:i,min:s,max:l,step:f,unit:d,accent:m="#0f766e",extraBadge:p,hint:g,centerZero:y,onChange:_})=>{const S=f>=1?`${i.toFixed(0)}`:f>=.1?`${i.toFixed(1)}`:`${i.toFixed(2)}`,T=y&&i>0?"+":"",b=Math.max(0,Math.min(100,(i-s)/(l-s)*100));return h.jsxs("div",{className:"space-y-1.5",children:[h.jsxs("div",{className:"flex items-center justify-between gap-2",children:[h.jsxs("div",{className:"flex items-center gap-1.5 min-w-0",children:[h.jsx("span",{className:"text-[11px] font-bold tracking-wide text-zinc-800 truncate",children:o}),h.jsx("span",{className:"font-mono text-[10px] text-zinc-500",children:t})]}),h.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[p&&h.jsx("span",{className:"oled-well rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold text-teal-300 tabular-nums",children:p}),h.jsxs("span",{className:"oled-well rounded px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300 tabular-nums min-w-[66px] text-right",children:[T,S," ",d]})]})]}),h.jsxs("div",{className:"relative pt-1 pb-2",children:[y&&h.jsx("div",{className:"pointer-events-none absolute left-1/2 top-0.5 h-3 w-0.5 -translate-x-1/2 bg-orange-600 z-10"}),h.jsx("input",{type:"range",min:s,max:l,step:f,value:i,onChange:L=>_(parseFloat(L.target.value)),className:"chrono-slider relative z-20",style:{"--slider-accent":m,"--slider-pct":`${b}%`}}),h.jsx("div",{className:"mt-1 flex justify-between px-0.5 pointer-events-none",children:[0,1,2,3,4,5,6,7,8].map(L=>h.jsx("span",{className:`w-px ${L%4===0?"h-1.5 bg-zinc-600":"h-1 bg-zinc-400"}`},L))})]}),g&&h.jsx("p",{className:"text-[10.5px] leading-snug text-zinc-600",children:g})]})},W1=({params:o,analysis:t,mode:i,onChange:s})=>{const l=[{id:"single_ff",label:"1-FF"},{id:"two_ff_sync",label:"2-FF CDC"},{id:"toggle_pulse_sync",label:"TOGGLE"}];return h.jsxs("aside",{className:"obsidian-glass rounded-md p-3 flex flex-col gap-2.5 h-full",children:[h.jsxs("div",{className:"flex items-center justify-between px-1 pb-2 border-b border-[#c5c1b7]",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx(I1,{className:"h-3.5 w-3.5 text-orange-600"}),h.jsx("h2",{className:"font-mono text-[11px] font-bold tracking-[0.14em] text-zinc-900 uppercase",children:"Signal Controls"})]}),h.jsxs("span",{className:"oled-well rounded px-2 py-0.5 font-mono text-[10.5px] font-bold text-teal-300 tabular-nums",children:[t.freqMhz.toFixed(1)," MHz"]})]}),h.jsxs("div",{className:"obsidian-subpanel rounded p-2.5 space-y-2",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsxs("span",{className:"font-mono text-[10px] font-bold text-zinc-800 uppercase tracking-[0.12em] flex items-center gap-1.5",children:[h.jsx(Iu,{className:"h-3.5 w-3.5 text-teal-700"}),"Capture Stage"]}),h.jsxs("label",{className:"inline-flex items-center gap-1.5 cursor-pointer font-mono text-[10px] font-bold text-zinc-700 hover:text-zinc-950 uppercase",children:[h.jsx("input",{type:"checkbox",checked:o.isAsyncDomain,onChange:f=>s({isAsyncDomain:f.target.checked}),className:"h-3.5 w-3.5 rounded-sm border-zinc-500 accent-orange-600"}),h.jsx("span",{children:"Async"})]})]}),h.jsx("div",{className:"grid grid-cols-3 gap-1",children:l.map(f=>{const d=o.topology===f.id;return h.jsxs("button",{type:"button",onClick:()=>s({topology:f.id}),className:`flex items-center justify-center gap-1.5 rounded py-1.5 px-1 font-mono text-[10.5px] font-bold transition-all ${d?"hw-key-active text-teal-300":"hw-key text-zinc-700 hover:text-black"}`,children:[h.jsx("span",{className:`h-1.5 w-1.5 rounded-full ${d?"bg-teal-400":"bg-zinc-400"}`}),h.jsx("span",{children:f.label})]},f.id)})})]}),h.jsxs($c,{title:"Clock & Skew",icon:h.jsx(E1,{className:"h-3.5 w-3.5 text-teal-700"}),defaultOpen:!0,children:[h.jsx(aa,{label:"Clock Period",symbol:"T_clk",value:o.tClk,min:2,max:20,step:.1,unit:"ns",accent:"#0f766e",extraBadge:`${t.freqMhz.toFixed(0)} MHz`,hint:i==="student"?"Time between consecutive rising clock edges (1 / Frequency).":void 0,onChange:f=>s({tClk:f})}),h.jsx(aa,{label:"Clock Skew",symbol:"T_skew",value:o.tSkew,min:-3,max:3,step:.05,unit:"ns",centerZero:!0,accent:"#d97706",hint:i==="student"?"Positive skew delays capture clock (helps Setup, hurts Hold).":void 0,onChange:f=>s({tSkew:f})})]}),h.jsxs($c,{title:"Datapath Delays",icon:h.jsx(bl,{className:"h-3.5 w-3.5 text-emerald-700"}),defaultOpen:!0,children:[h.jsx(aa,{label:"Comb. Logic",symbol:"T_comb",value:o.tComb,min:.1,max:25,step:.1,unit:"ns",accent:"#15803d",hint:i==="student"?"Propagation delay through logic gates between Flip-Flops.":void 0,onChange:f=>s({tComb:f})}),h.jsx(aa,{label:"Clock-to-Q",symbol:"T_c2q",value:o.tC2q,min:.2,max:2.5,step:.05,unit:"ns",accent:"#0f766e",onChange:f=>s({tC2q:f})})]}),h.jsxs($c,{title:"FF Cell Timing",icon:h.jsx(Iu,{className:"h-3.5 w-3.5 text-amber-700"}),defaultOpen:!0,children:[h.jsx(aa,{label:"Setup Time",symbol:"T_setup",value:o.tSetup,min:.2,max:2.5,step:.05,unit:"ns",accent:"#d97706",onChange:f=>s({tSetup:f})}),h.jsx(aa,{label:"Hold Time",symbol:"T_hold",value:o.tHold,min:.2,max:2.5,step:.05,unit:"ns",accent:"#d97706",onChange:f=>s({tHold:f})})]}),i==="senior"&&h.jsxs($c,{title:"Signoff & CDC",icon:h.jsx(P1,{className:"h-3.5 w-3.5 text-purple-700"}),badge:"RTL",defaultOpen:!0,children:[h.jsx(aa,{label:"Clock Jitter",symbol:"T_jit",value:o.tJitter,min:0,max:1,step:.02,unit:"ns",accent:"#7e22ce",onChange:f=>s({tJitter:f})}),h.jsx(aa,{label:"OCV Derate",symbol:"OCV",value:o.ocvDeratePct,min:0,max:15,step:1,unit:"%",accent:"#7e22ce",onChange:f=>s({ocvDeratePct:f})}),h.jsx(aa,{label:"Multi-Cycle",symbol:"MCP",value:o.mcp,min:1,max:4,step:1,unit:"cyc",accent:"#7e22ce",onChange:f=>s({mcp:f})}),h.jsx(aa,{label:"CDC Tau",symbol:"τ",value:o.tauPs,min:20,max:150,step:5,unit:"ps",accent:"#be123c",onChange:f=>s({tauPs:f})})]})]})},pl=({x:o,y:t,w:i,h:s,accent:l,title:f,lines:d,hasClockNotch:m=!1,isLogicDie:p=!1,isAlert:g=!1,isHovered:y=!1,onHover:_})=>h.jsxs("g",{transform:`translate(${o}, ${t})`,onMouseEnter:()=>_==null?void 0:_(!0),onMouseLeave:()=>_==null?void 0:_(!1),className:"cursor-pointer",children:[h.jsx("rect",{x:"-12",y:"-11",width:i+24,height:s+22,rx:"2",fill:"none",stroke:y?l:"rgba(244, 243, 239, 0.22)",strokeWidth:y?1.2:.8,strokeDasharray:"3 2"}),h.jsx("polygon",{points:`14,15 ${i+10+4},15 ${i+10+4},${s+10+5} 14,${s+10+5}`,fill:"rgba(0, 0, 0, 0.52)"}),Array.from({length:4}).map((L,M)=>{const E=14+(s-28)*M/3;return h.jsxs("g",{children:[h.jsx("rect",{x:"-8",y:E-2,width:"8",height:"4.5",rx:"0.8",fill:"url(#leadTin)"}),h.jsx("rect",{x:i,y:E-2,width:"8",height:"4.5",rx:"0.8",fill:"url(#leadTin)"})]},`pv-${M}`)}),Array.from({length:5}).map((L,M)=>{const E=14+(i-28)*M/4;return h.jsxs("g",{children:[h.jsx("rect",{x:E-2,y:"-7",width:"4.5",height:"7",rx:"0.8",fill:"url(#leadTin)"}),h.jsx("rect",{x:E-2,y:s,width:"4.5",height:"7",rx:"0.8",fill:"url(#leadTin)"})]},`ph-${M}`)}),h.jsx("polygon",{points:`${i},0 ${i+10},10 ${i+10},${s+10} ${i},${s}`,fill:"#141416",stroke:"#27272a",strokeWidth:"0.8"}),h.jsx("polygon",{points:`0,${s} ${i},${s} ${i+10},${s+10} 10,${s+10}`,fill:"#1e1f24",stroke:"#27272a",strokeWidth:"0.8"}),h.jsx("rect",{width:i,height:s,rx:"4",fill:g?"url(#chipEpoxyAlert)":"url(#chipEpoxy)",stroke:l,strokeWidth:y||g?1.9:1.2}),p&&h.jsxs("g",{transform:`translate(${i*.12}, ${s*.42})`,children:[h.jsx("rect",{width:i*.76,height:s*.46,rx:"2",fill:"#11221b",stroke:"rgba(244, 243, 239, 0.35)",strokeWidth:"0.9"}),h.jsx("line",{x1:"4",y1:"9",x2:i*.76-4,y2:"9",stroke:"rgba(45,212,191,0.4)",strokeWidth:"1"}),h.jsx("line",{x1:"4",y1:"16",x2:i*.76-4,y2:"16",stroke:"rgba(249,115,22,0.45)",strokeWidth:"1"}),h.jsx("line",{x1:"4",y1:"23",x2:i*.76-4,y2:"23",stroke:"rgba(45,212,191,0.4)",strokeWidth:"1"})]}),h.jsx("circle",{cx:"10",cy:"10",r:"2.6",fill:"#09090b",stroke:"#52525b",strokeWidth:"0.8"}),m&&h.jsx("polygon",{points:`${i/2-6},${s} ${i/2},${s-9} ${i/2+6},${s}`,fill:"none",stroke:l,strokeWidth:"1.4"}),h.jsx("text",{x:i/2,y:"21",textAnchor:"middle",fill:"#f4f3ef",fontSize:"10",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:f}),d.map((L,M)=>h.jsx("text",{x:i/2,y:(p?55:41)+M*14,textAnchor:"middle",fill:L.color,fontSize:"9.5",fontWeight:"600",fontFamily:"JetBrains Mono, monospace",children:L.text},M))]}),q1=({params:o,analysis:t,mode:i,simPhase:s,isPlaying:l})=>{const[f,d]=ot.useState(null),m=o.topology==="two_ff_sync",p=o.topology==="toggle_pulse_sync",g=m||p,y=t.offendingSegment==="logic_cloud",_=t.offendingSegment==="clock_skew",S=t.offendingSegment==="cdc_boundary",T=t.timingMet,b=y||S?"#f43f5e":T?"#2dd4bf":"#14b8a6",L=_?"#f43f5e":"#f97316",M=y?`SETUP FAIL (${t.setupSlackNs.toFixed(2)} ns)`:_?`HOLD FAIL (${t.holdSlackNs.toFixed(2)} ns)`:S?"UNSYNCHRONIZED CDC":g?`SYNC SAFE • MTBF ${t.mtbfFormatted}`:`PATH CLEAN • SLACK +${Math.min(t.setupSlackNs,t.holdSlackNs).toFixed(2)} ns`,E=f==="U1"?`U1 Launch FF: Clock-to-Q = ${o.tC2q.toFixed(2)} ns`:f==="U2"?`U2 Comb LUT: Propagation = ${o.tComb.toFixed(1)} ns (Max Arrival ${t.maxArrivalNs.toFixed(2)} ns)`:f==="U3"?`U3 Capture FF: Setup = ${o.tSetup.toFixed(2)} ns, Hold = ${o.tHold.toFixed(2)} ns`:"Hover any IC package on the 3D PCB to inspect stage delay";return h.jsxs("div",{className:"space-y-2",children:[h.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[h.jsx("span",{className:"font-mono text-[10px] font-bold tracking-wider text-zinc-600 uppercase",children:E}),h.jsx("div",{className:`oled-well inline-flex items-center gap-1.5 rounded px-2.5 py-0.5 font-mono text-[10.5px] font-bold tabular-nums ${T?"text-emerald-400":"text-rose-400"}`,children:h.jsx("span",{children:M})})]}),h.jsx("div",{className:"rounded border border-[#8e8b82] bg-[#14281f] p-2 overflow-hidden shadow-[inset_0_3px_12px_rgba(0,0,0,0.55)]",style:{perspective:"1100px"},children:h.jsx("div",{style:{transform:"rotateX(12deg)",transformOrigin:"center center"},children:h.jsxs("svg",{viewBox:"0 0 760 205",className:"w-full h-auto max-h-[200px]",xmlns:"http://www.w3.org/2000/svg",children:[h.jsxs("defs",{children:[h.jsx("pattern",{id:"pcbGrid3d",width:"18",height:"18",patternUnits:"userSpaceOnUse",children:h.jsx("circle",{cx:"1",cy:"1",r:"0.7",fill:"rgba(244, 243, 239, 0.14)"})}),h.jsxs("linearGradient",{id:"chipEpoxy",x1:"0",y1:"0",x2:"1",y2:"1",children:[h.jsx("stop",{offset:"0%",stopColor:"#2e3036"}),h.jsx("stop",{offset:"100%",stopColor:"#1b1c20"})]}),h.jsxs("linearGradient",{id:"chipEpoxyAlert",x1:"0",y1:"0",x2:"1",y2:"1",children:[h.jsx("stop",{offset:"0%",stopColor:"#451a22"}),h.jsx("stop",{offset:"100%",stopColor:"#240d12"})]}),h.jsxs("linearGradient",{id:"leadTin",x1:"0",y1:"0",x2:"0",y2:"1",children:[h.jsx("stop",{offset:"0%",stopColor:"#f4f4f5"}),h.jsx("stop",{offset:"50%",stopColor:"#d4d4d8"}),h.jsx("stop",{offset:"100%",stopColor:"#71717a"})]}),h.jsxs("linearGradient",{id:"oscMetal",x1:"0",y1:"0",x2:"0",y2:"1",children:[h.jsx("stop",{offset:"0%",stopColor:"#f4f4f5"}),h.jsx("stop",{offset:"55%",stopColor:"#d4d4d8"}),h.jsx("stop",{offset:"100%",stopColor:"#71717a"})]})]}),h.jsx("rect",{width:"760",height:"205",fill:"url(#pcbGrid3d)"}),h.jsx("rect",{x:"38",y:"16",width:"684",height:"173",rx:"8",fill:"rgba(255, 255, 255, 0.025)",stroke:"rgba(212, 167, 74, 0.2)",strokeWidth:"1"}),[[16,16],[744,16],[16,189],[744,189]].map(([N,B],U)=>h.jsxs("g",{children:[h.jsx("circle",{cx:N,cy:B,r:"5.5",fill:"#102018",stroke:"#eab308",strokeWidth:"1.6"}),h.jsx("circle",{cx:N,cy:B,r:"2",fill:"#eab308"})]},U)),h.jsxs("g",{transform:"translate(22, 134)",children:[h.jsx("rect",{x:"3",y:"3",width:"46",height:"28",rx:"4",fill:"rgba(0,0,0,0.45)"}),h.jsx("rect",{width:"46",height:"28",rx:"4",fill:"url(#oscMetal)",stroke:"#e4e4e7",strokeWidth:"1"}),h.jsx("text",{x:"23",y:"13",textAnchor:"middle",fill:"#18181b",fontSize:"7.5",fontWeight:"800",fontFamily:"JetBrains Mono, monospace",children:"Y1:OSC"}),h.jsxs("text",{x:"23",y:"22",textAnchor:"middle",fill:"#3f3f46",fontSize:"7",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:[t.freqMhz.toFixed(0),"MHz"]})]}),[[172,146],[396,146]].map(([N,B],U)=>h.jsxs("g",{transform:`translate(${N}, ${B})`,children:[h.jsx("rect",{x:"0",y:"0",width:"4",height:"10",fill:"#e4e4e7"}),h.jsx("rect",{x:"4",y:"0",width:"12",height:"10",fill:"#c2410c"}),h.jsx("rect",{x:"16",y:"0",width:"4",height:"10",fill:"#e4e4e7"}),h.jsxs("text",{x:"10",y:"19",textAnchor:"middle",fill:"#e7e5df",fontSize:"7",fontFamily:"JetBrains Mono, monospace",children:["C",U+1]})]},`cap-${U}`)),h.jsx("path",{d:"M 68 148 L 104 148 L 118 134 L 118 122",fill:"none",stroke:"#5eead4",strokeWidth:"2.4",strokeDasharray:"6 5",className:"animate-wire-flow"}),h.jsx("text",{x:"74",y:"166",fill:"#99f6e4",fontSize:"9",fontFamily:"JetBrains Mono, monospace",children:"CLK_LAUNCH"}),h.jsx("path",{d:g?"M 422 156 L 474 156 L 488 142 L 488 122 M 474 156 L 622 156 L 636 142 L 636 122":"M 422 156 L 548 156 L 562 142 L 562 122",fill:"none",stroke:L,strokeWidth:_?3:2.3,strokeDasharray:"6 5",className:"animate-wire-flow"}),h.jsx("circle",{cx:"422",cy:"156",r:"3",fill:"#eab308"}),h.jsxs("text",{x:"428",y:"172",fill:"#fed7aa",fontSize:"9",fontFamily:"JetBrains Mono, monospace",children:["CLK_CAPTURE (",o.tSkew>=0?"+":"",o.tSkew.toFixed(2),"ns)"]}),h.jsx(pl,{x:76,y:30,w:84,h:88,accent:"#5eead4",title:p?"U1:T_FF":"U1:DFF_L",hasClockNotch:!0,isHovered:f==="U1",onHover:N=>d(N?"U1":null),lines:[{text:`Tc2q=${o.tC2q.toFixed(2)}`,color:"#5eead4"},{text:"LAUNCH",color:"#a1a1aa"}]}),h.jsx("line",{x1:"168",y1:"74",x2:"230",y2:"74",stroke:b,strokeWidth:"2.8",strokeDasharray:"8 5",className:y?"animate-wire-flow-fast":"animate-wire-flow"}),h.jsx(pl,{x:238,y:32,w:114,h:84,accent:y?"#f43f5e":"#86efac",title:"U2:COMB_LUT",isLogicDie:!0,isAlert:y,isHovered:f==="U2",onHover:N=>d(N?"U2":null),lines:[{text:`${o.tComb.toFixed(1)} ns`,color:y?"#fda4af":"#bbf7d0"}]}),o.isAsyncDomain&&h.jsxs("g",{children:[h.jsx("line",{x1:"406",y1:"20",x2:"406",y2:"138",stroke:S?"#f43f5e":"#d8b4fe",strokeWidth:"1.5",strokeDasharray:"4 4"}),h.jsx("text",{x:"406",y:"14",textAnchor:"middle",fill:S?"#fda4af":"#e9d5ff",fontSize:"8.5",fontFamily:"JetBrains Mono, monospace",children:"ASYNC CDC"})]}),h.jsx("line",{x1:"360",y1:"74",x2:g?"440":"510",y2:"74",stroke:b,strokeWidth:"2.8",strokeDasharray:"8 5",className:y||S?"animate-wire-flow-fast":"animate-wire-flow"}),g?h.jsxs(h.Fragment,{children:[h.jsx(pl,{x:448,y:30,w:80,h:88,accent:"#fb923c",title:"U3A:SYNC1",hasClockNotch:!0,isHovered:f==="U3",onHover:N=>d(N?"U3":null),lines:[{text:`Tr=${t.resolutionTimeNs.toFixed(2)}`,color:"#fdba74"}]}),h.jsx("line",{x1:"536",y1:"74",x2:"588",y2:"74",stroke:"#d8b4fe",strokeWidth:"2.5",strokeDasharray:"6 4",className:"animate-wire-flow"}),h.jsx(pl,{x:596,y:30,w:80,h:88,accent:"#86efac",title:p?"U3B:EDGE":"U3B:SYNC2",hasClockNotch:!0,isHovered:f==="U3",onHover:N=>d(N?"U3":null),lines:[{text:"LATCHED",color:"#bbf7d0"}]}),h.jsx("line",{x1:"684",y1:"74",x2:"732",y2:"74",stroke:T?"#4ade80":"#f43f5e",strokeWidth:"2.8"}),h.jsx("circle",{cx:"732",cy:"74",r:"3.5",fill:"#eab308"}),h.jsx("text",{x:"708",y:"64",textAnchor:"middle",fill:T?"#86efac":"#fda4af",fontSize:"9",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:"FF2_Q"})]}):h.jsxs(h.Fragment,{children:[h.jsx(pl,{x:518,y:30,w:88,h:88,accent:S||y||_?"#f43f5e":"#fb923c",title:"U3:DFF_C",hasClockNotch:!0,isAlert:S||y||_,isHovered:f==="U3",onHover:N=>d(N?"U3":null),lines:[{text:`Ts=${o.tSetup.toFixed(2)}`,color:"#fdba74"},{text:`Th=${o.tHold.toFixed(2)}`,color:"#fdba74"}]}),h.jsx("line",{x1:"614",y1:"74",x2:"718",y2:"74",stroke:T?"#4ade80":"#f43f5e",strokeWidth:"2.8"}),h.jsx("circle",{cx:"718",cy:"74",r:"3.5",fill:"#eab308"}),h.jsx("text",{x:"666",y:"64",textAnchor:"middle",fill:T?"#86efac":"#fda4af",fontSize:"9.5",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:T?"VALID Q":"META X"})]}),i==="senior"&&h.jsxs("text",{x:"28",y:"18",fill:"#e9d5ff",fontSize:"9.5",fontFamily:"JetBrains Mono, monospace",children:["OCV ±",o.ocvDeratePct,"% • JIT ",o.tJitter.toFixed(2),"ns • MCP=",t.effectiveMcp]}),l&&(()=>{const U=160+((g?726:714)-160)*s,P=T?"#4ade80":"#fb7185";return h.jsxs("g",{children:[h.jsx("circle",{cx:U,cy:74,r:"7",fill:P,opacity:"0.28"}),h.jsx("circle",{cx:U,cy:74,r:"4",fill:P,stroke:"#ffffff",strokeWidth:"1.2"}),h.jsx("text",{x:U,y:24,textAnchor:"middle",fill:P,fontSize:"8",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:T?"PKT OK":"GLITCH!"})]})})()]})})})]})},Y1=({params:o,analysis:t,mode:i,simPhase:s,isPlaying:l})=>{const f=ot.useRef(null),[d,m]=ot.useState(null),[p,g]=ot.useState(!0),[y,_]=ot.useState(!1),S=820,T=408,b=116,L=24,M=S-b-L,E=ot.useMemo(()=>{const xe=Math.max(o.tClk*2.5,t.captureEdgeSetupNs+o.tClk*.85,t.maxArrivalNs+3),Ce=Math.ceil(xe/2)*2;return y?Math.max(6,Math.ceil(Ce*.55)):Ce},[o.tClk,t.captureEdgeSetupNs,t.maxArrivalNs,y]),N=-1.5,B=E-N,U=xe=>b+(xe-N)/B*M,P=xe=>N+(xe-b)/M*B,O=(xe,Ce,nt,Ye,ft=!1)=>{const Ze=xe/2,Ct=1.6;let gt="";const Ht=Math.floor((N-Ce)/xe)-1,cn=Math.ceil((E-Ce)/xe)+1;for(let Vt=Ht;Vt<=cn;Vt++){const X=Ce+Vt*xe,$t=X+Ze,Tt=X+xe,Gt=U(X),Ue=U($t),jt=U(Math.min(E,Tt));if(X>=N&&X<=E)gt?gt+=` L ${Math.max(b,Gt-Ct)} ${nt}`:gt+=`M ${Math.max(b,Gt-Ct)} ${nt}`,gt+=` L ${Math.min(S-L,Gt+Ct)} ${Ye}`;else if(!gt){const st=X<N&&$t>N;gt+=`M ${b} ${st?Ye:nt}`}if($t>N&&$t<E&&(gt+=` L ${Math.max(b,Ue-Ct)} ${Ye} L ${Math.min(S-L,Ue+Ct)} ${nt}`),Tt>N&&jt>Math.max(b,Gt)){const st=Tt<=E?nt:$t>E?Ye:nt;gt+=` L ${jt} ${st}`}}return ft&&(gt+=` L ${S-L} ${nt} L ${b} ${nt} Z`),gt},v={launch:{top:44,bot:86},capture:{top:126,bot:168},data:{top:214,bot:260},output:{top:304,bot:348}},w=o.isAsyncDomain?o.tClk*1.13:o.tClk,k=O(o.tClk,0,v.launch.bot,v.launch.top),F=O(o.tClk,0,v.launch.bot,v.launch.top,!0),Y=O(w,o.tSkew,v.capture.bot,v.capture.top),Z=O(w,o.tSkew,v.capture.bot,v.capture.top,!0),V=[];for(let xe=0;xe<=E;xe+=o.tClk)xe>=N&&V.push(xe);const ne=[];for(let xe=-1;xe<=10;xe++){const Ce=o.tSkew+xe*w;Ce>=N&&Ce<=E&&ne.push(Ce)}const te=Math.min(E,Math.max(N,o.tC2q)),j=Math.min(E,Math.max(te+.15,t.minArrivalNs)),G=Math.min(E,Math.max(j+.15,t.maxArrivalNs)),ae=U(N),ie=U(j),ue=U(G),we=U(E),Ne=t.captureEdgeSetupNs,Fe=o.topology!=="single_ff",D=Ne+w,K=(xe,Ce,nt,Ye)=>{const ft=U(Math.max(N,xe)),Ze=U(Math.min(E,Ce));if(Ze<=ft)return"";let Ct=`M ${ft} ${nt}`;const gt=18;for(let Ht=1;Ht<=gt;Ht++){const cn=ft+(Ze-ft)*Ht/gt,Vt=nt+(Ht%2===0?-Ye:Ye)*(1-Ht/gt*.25);Ct+=` L ${cn.toFixed(1)} ${Vt.toFixed(1)}`}return Ct},J=B<=10?1:B<=20?2:4,he=[];for(let xe=Math.ceil(N/J)*J;xe<=E;xe+=J)he.push(xe);const fe=xe=>{if(!f.current)return;const Ce=f.current.getBoundingClientRect(),nt=S/Ce.width,Ye=(xe.clientX-Ce.left)*nt;Ye>=b&&Ye<=S-L?m(P(Ye)):m(null)},be=ot.useMemo(()=>{if(d===null)return null;const xe=d,Ce=(xe%o.tClk+o.tClk)%o.tClk<o.tClk/2,Ye=((xe-o.tSkew)%w+w)%w<w/2,ft=xe<j?"0 (PRE)":xe<=G?"SLEW / OCV":"1 (SETTLED)",Ze=xe>=t.apertureStartNs&&xe<=t.apertureEndNs||xe>=t.holdApertureStartNs&&xe<=t.holdApertureEndNs;return{tNs:xe,tPs:Math.round(xe*1e3),launchHigh:Ce,captureHigh:Ye,dataState:ft,inAperture:Ze}},[d,o.tClk,o.tSkew,w,j,G,t]),We=[{id:"CH1",name:"CLK_L",sub:"1.0V/div",y:65,color:"#2dd4bf"},{id:"CH2",name:"CLK_C",sub:"1.0V/div",y:147,color:"#fb923c"},{id:"CH3",name:"DATA_D",sub:"BUS",y:237,color:"#f4f3ef"},{id:"CH4",name:Fe?"SYNC_Q":"OUT_Q",sub:"LATCH",y:326,color:"#4ade80"}],ye=194,De=40;return h.jsxs("div",{className:"obsidian-glass rounded-md p-3 relative flex-1 flex flex-col",children:[h.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-2.5 pb-2 border-b border-[#c5c1b7]",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx(Cv,{className:"h-3.5 w-3.5 text-orange-600"}),h.jsx("h2",{className:"font-mono text-[11px] font-bold tracking-[0.14em] text-zinc-900 uppercase",children:"4-Ch Mixed-Signal Oscilloscope (MSO)"})]}),h.jsxs("div",{className:"flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider",children:[h.jsxs("button",{type:"button",onClick:()=>g(xe=>!xe),className:`inline-flex items-center gap-1 rounded px-2 py-0.5 font-bold transition-all ${p?"hw-key-active text-teal-300":"hw-key text-zinc-700"}`,children:[h.jsx(O1,{className:"h-3 w-3"}),h.jsx("span",{children:"ΔT CURSORS"})]}),h.jsxs("button",{type:"button",onClick:()=>_(xe=>!xe),className:`inline-flex items-center gap-1 rounded px-2 py-0.5 font-bold transition-all ${y?"hw-key-active text-amber-300":"hw-key text-zinc-700"}`,children:[h.jsx(G1,{className:"h-3 w-3"}),h.jsx("span",{children:y?"2× ZOOM":"1× FULL"})]}),h.jsxs("span",{className:"text-zinc-600 hidden sm:inline",children:["TB: ",h.jsxs("strong",{className:"text-zinc-900",children:[J,".0 ns/div"]})]})]})]}),h.jsxs("div",{className:"rounded border border-[#8e8b82] bg-[#14171a] p-2 relative overflow-hidden flex-1 flex flex-col justify-between shadow-[inset_0_2px_10px_rgba(0,0,0,0.65)]",children:[h.jsxs("svg",{ref:f,viewBox:`0 0 ${S} ${T}`,className:"w-full h-auto cursor-crosshair select-none",onMouseMove:fe,onMouseLeave:()=>m(null),xmlns:"http://www.w3.org/2000/svg",children:[h.jsxs("defs",{children:[h.jsx("pattern",{id:"apertureHatch",width:"6",height:"6",patternTransform:"rotate(45 0 0)",patternUnits:"userSpaceOnUse",children:h.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"6",stroke:"rgba(244, 63, 94, 0.45)",strokeWidth:"2"})}),h.jsxs("linearGradient",{id:"apertureGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[h.jsx("stop",{offset:"0%",stopColor:"rgba(249, 115, 22, 0.22)"}),h.jsx("stop",{offset:"100%",stopColor:"rgba(244, 63, 94, 0.22)"})]}),h.jsxs("linearGradient",{id:"tealTraceFill",x1:"0",y1:"0",x2:"0",y2:"1",children:[h.jsx("stop",{offset:"0%",stopColor:"rgba(45, 212, 191, 0.16)"}),h.jsx("stop",{offset:"100%",stopColor:"rgba(45, 212, 191, 0.01)"})]}),h.jsxs("linearGradient",{id:"orangeTraceFill",x1:"0",y1:"0",x2:"0",y2:"1",children:[h.jsx("stop",{offset:"0%",stopColor:"rgba(251, 146, 60, 0.16)"}),h.jsx("stop",{offset:"100%",stopColor:"rgba(251, 146, 60, 0.01)"})]}),h.jsxs("linearGradient",{id:"greenTraceFill",x1:"0",y1:"0",x2:"0",y2:"1",children:[h.jsx("stop",{offset:"0%",stopColor:"rgba(74, 222, 128, 0.16)"}),h.jsx("stop",{offset:"100%",stopColor:"rgba(74, 222, 128, 0.01)"})]})]}),h.jsx("rect",{x:b,y:22,width:M,height:346,fill:"#101316",stroke:"#2a3038",strokeWidth:"1.2"}),[22,65,108,151,194,237,280,323,368].map((xe,Ce)=>h.jsx("line",{x1:b,y1:xe,x2:S-L,y2:xe,stroke:Ce===4?"#2d353f":"#1d2228",strokeWidth:"1"},`hg-${Ce}`)),Array.from({length:De+1}).map((xe,Ce)=>{const nt=b+M*Ce/De;return h.jsx("line",{x1:nt,y1:ye-2.5,x2:nt,y2:ye+2.5,stroke:"#374151",strokeWidth:"1"},`sub-${Ce}`)}),he.map(xe=>{const Ce=U(xe),nt=Math.abs(xe)<.001;return h.jsxs("g",{children:[h.jsx("line",{x1:Ce,y1:22,x2:Ce,y2:368,stroke:nt?"rgba(45,212,191,0.4)":"#1d2228",strokeWidth:nt?1.2:1}),h.jsxs("text",{x:Ce,y:386,textAnchor:"middle",fill:nt?"#5eead4":"#9ca3af",fontSize:"9.5",fontFamily:"JetBrains Mono, monospace",children:[xe,"ns"]})]},xe)}),We.map(xe=>h.jsxs("g",{transform:`translate(8, ${xe.y-16})`,children:[h.jsx("rect",{width:"98",height:"32",rx:"3",fill:"#22262c",stroke:"#373c44",strokeWidth:"1"}),h.jsx("rect",{x:"0",y:"0",width:"3.5",height:"32",rx:"1",fill:xe.color}),h.jsxs("text",{x:"10",y:"13",fill:xe.color,fontSize:"9.5",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:[xe.id," ",xe.name]}),h.jsx("text",{x:"10",y:"25",fill:"#9ca3af",fontSize:"8.5",fontFamily:"JetBrains Mono, monospace",children:xe.sub})]},xe.id)),h.jsx("polygon",{points:`${S-L+2},65 ${S-L+10},60 ${S-L+10},70`,fill:"#f97316"}),p&&t.maxArrivalNs<=E&&t.requiredSetupNs<=E&&h.jsxs("g",{children:[h.jsx("line",{x1:ue,y1:206,x2:ue,y2:288,stroke:"#5eead4",strokeWidth:"1",strokeDasharray:"2 2"}),h.jsx("line",{x1:U(t.requiredSetupNs),y1:206,x2:U(t.requiredSetupNs),y2:288,stroke:"#fb923c",strokeWidth:"1",strokeDasharray:"2 2"}),h.jsx("line",{x1:Math.min(ue,U(t.requiredSetupNs)),y1:282,x2:Math.max(ue,U(t.requiredSetupNs)),y2:282,stroke:t.setupMet?"#4ade80":"#fb7185",strokeWidth:"1.5"}),h.jsx("rect",{x:(ue+U(t.requiredSetupNs))/2-42,y:274,width:"84",height:"14",rx:"2",fill:"#181c20",stroke:t.setupMet?"#4ade80":"#fb7185",strokeWidth:"0.8"}),h.jsxs("text",{x:(ue+U(t.requiredSetupNs))/2,y:284,textAnchor:"middle",fill:t.setupMet?"#86efac":"#fda4af",fontSize:"8.5",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:["ΔT ",t.setupSlackNs>=0?"+":"",t.setupSlackNs.toFixed(2),"ns"]})]}),i==="senior"&&o.tJitter>0&&ne.map((xe,Ce)=>{const nt=Math.max(b,U(xe-o.tJitter)),Ye=Math.min(S-L,U(xe+o.tJitter));return Ye<=nt?null:h.jsx("rect",{x:nt,y:v.capture.top-4,width:Ye-nt,height:v.capture.bot-v.capture.top+8,fill:"rgba(192, 132, 252, 0.22)",stroke:"rgba(192, 132, 252, 0.55)",strokeWidth:"0.8"},`jit-${Ce}`)}),(()=>{const xe=Math.max(b,U(t.holdApertureStartNs)),Ce=Math.min(S-L,U(t.holdApertureEndNs));return Ce<=xe?null:h.jsxs("g",{children:[h.jsx("rect",{x:xe,y:v.data.top-6,width:Ce-xe,height:v.data.bot-v.data.top+12,fill:"url(#apertureHatch)",stroke:t.holdMet?"rgba(251,146,60,0.55)":"#f43f5e",strokeWidth:t.holdMet?1:1.5}),h.jsx("rect",{x:(xe+Ce)/2-22,y:v.data.top-20,width:"44",height:"12",rx:"2",fill:"#181c20"}),h.jsx("text",{x:(xe+Ce)/2,y:v.data.top-11,textAnchor:"middle",fill:t.holdMet?"#fdba74":"#fb7185",fontSize:"8.5",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:"HOLD"})]})})(),(()=>{const xe=Math.max(b,U(t.apertureStartNs)),Ce=Math.min(S-L,U(t.apertureEndNs));if(Ce<=xe)return null;const nt=t.effectiveMcp>1?`MCP×${t.effectiveMcp}`:"APERTURE";return h.jsxs("g",{children:[h.jsx("rect",{x:xe,y:v.data.top-6,width:Ce-xe,height:v.data.bot-v.data.top+12,fill:"url(#apertureGrad)",stroke:t.setupMet?"rgba(251,146,60,0.75)":"#f43f5e",strokeWidth:t.setupMet?1.1:1.8}),h.jsx("rect",{x:xe,y:v.data.top-6,width:Ce-xe,height:v.data.bot-v.data.top+12,fill:"url(#apertureHatch)"}),h.jsx("rect",{x:(xe+Ce)/2-28,y:v.data.top-20,width:"56",height:"12",rx:"2",fill:"#181c20"}),h.jsx("text",{x:(xe+Ce)/2,y:v.data.top-11,textAnchor:"middle",fill:t.setupMet?"#fdba74":"#fb7185",fontSize:"8.5",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:nt})]})})(),h.jsx("path",{d:F,fill:"url(#tealTraceFill)"}),h.jsx("path",{d:k,fill:"none",stroke:"#2dd4bf",strokeWidth:"2.1"}),V.map((xe,Ce)=>h.jsx("circle",{cx:U(xe),cy:v.launch.top,r:"2.5",fill:"#5eead4"},`le-${Ce}`)),h.jsx("path",{d:Z,fill:"url(#orangeTraceFill)"}),h.jsx("path",{d:Y,fill:"none",stroke:"#fb923c",strokeWidth:"2.1"}),ne.map((xe,Ce)=>h.jsx("circle",{cx:U(xe),cy:v.capture.top,r:"2.5",fill:"#fdba74"},`ce-${Ce}`)),h.jsx("path",{d:`M ${ae} ${v.data.bot} L ${ie} ${v.data.bot} L ${ue} ${v.data.top} L ${we} ${v.data.top}`,fill:"none",stroke:t.setupMet&&t.holdMet?"#f4f3ef":"#fb7185",strokeWidth:"2.3"}),i==="senior"&&o.ocvDeratePct>0&&ue>ie+2&&h.jsx("polygon",{points:`${ie},${v.data.bot} ${ue},${v.data.top} ${ie},${v.data.top}`,fill:"rgba(192, 132, 252, 0.25)"}),(()=>{const xe=v.output.bot,Ce=v.output.top,nt=(xe+Ce)/2,Ye=Math.min(S-L,Math.max(b,U(Ne))),ft=U(E);if(!Fe){if(t.timingMet)return h.jsxs("g",{children:[h.jsx("path",{d:`M ${Ye+3} ${xe} L ${Ye+3} ${Ce} L ${ft} ${Ce} L ${ft} ${xe} Z`,fill:"url(#greenTraceFill)"}),h.jsx("path",{d:`M ${b} ${xe} L ${Ye} ${xe} L ${Ye+3} ${Ce} L ${ft} ${Ce}`,fill:"none",stroke:"#4ade80",strokeWidth:"2.2"})]});const gt=K(Ne,E,nt,16);return h.jsxs("g",{children:[h.jsx("path",{d:`M ${b} ${xe} L ${Ye} ${xe}`,fill:"none",stroke:"#4ade80",strokeWidth:"1.8"}),h.jsx("path",{d:gt,fill:"none",stroke:"#fb7185",strokeWidth:"2.2"}),h.jsx("text",{x:Math.min(S-130,Ye+14),y:Ce-4,fill:"#fda4af",fontSize:"9.5",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:"METASTABLE X"})]})}const Ze=Math.min(S-L,Math.max(Ye+12,U(D))),Ct=K(Ne,D,nt,10);return h.jsxs("g",{children:[h.jsx("path",{d:`M ${b} ${xe} L ${Ye} ${xe}`,fill:"none",stroke:"#c084fc",strokeWidth:"1.5",strokeDasharray:"4 3"}),o.isAsyncDomain?h.jsx("path",{d:Ct,fill:"none",stroke:"#fb7185",strokeWidth:"1.8"}):h.jsx("path",{d:`M ${Ye} ${xe} L ${Ye+3} ${Ce+8} L ${ft} ${Ce+8}`,fill:"none",stroke:"#c084fc",strokeWidth:"1.5",strokeDasharray:"4 3"}),h.jsx("path",{d:`M ${b} ${xe} L ${Ze} ${xe} L ${Ze+3} ${Ce} L ${ft} ${Ce}`,fill:"none",stroke:"#4ade80",strokeWidth:"2.3"}),h.jsx("text",{x:Math.min(S-130,Ze+8),y:Ce-4,fill:"#86efac",fontSize:"9",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:"FF2_Q RESOLVED"})]})})(),d!==null&&h.jsx("line",{x1:U(d),y1:22,x2:U(d),y2:368,stroke:"rgba(251, 146, 60, 0.85)",strokeWidth:"1.2",strokeDasharray:"3 3"}),l&&h.jsxs("g",{children:[h.jsx("line",{x1:b+M*s,y1:22,x2:b+M*s,y2:368,stroke:t.timingMet?"rgba(74, 222, 128, 0.65)":"rgba(244, 63, 94, 0.75)",strokeWidth:"1.6"}),h.jsx("polygon",{points:`${b+M*s-4},22 ${b+M*s+4},22 ${b+M*s},28`,fill:t.timingMet?"#4ade80":"#f43f5e"})]})]}),h.jsx("div",{className:"mt-1.5 pt-2 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-2 px-2 font-mono text-[10.5px] tabular-nums text-zinc-400",children:be?h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsxs("span",{className:"text-orange-400 font-bold",children:["CUR: ",be.tNs.toFixed(2),"ns (",be.tPs,"ps)"]}),h.jsxs("span",{className:"text-teal-300",children:["CH1:",be.launchHigh?"H":"L"]}),h.jsxs("span",{className:"text-orange-300",children:["CH2:",be.captureHigh?"H":"L"]}),h.jsxs("span",{className:"text-zinc-200",children:["D:",be.dataState]})]}),h.jsx("span",{className:be.inAperture?"text-rose-400 font-bold":"text-emerald-400",children:be.inAperture?"APERTURE VIOLATION ZONE":"STABLE"})]}):h.jsxs(h.Fragment,{children:[h.jsx("span",{children:"MOVE CURSOR OVER GRATICULE FOR PS/NS MEASUREMENTS"}),h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsxs("span",{children:["SETUP:"," ",h.jsxs("strong",{className:t.setupMet?"text-emerald-400":"text-rose-400",children:[t.setupSlackNs>=0?"+":"",t.setupSlackNs.toFixed(2),"ns"]})]}),h.jsxs("span",{children:["HOLD:"," ",h.jsxs("strong",{className:t.holdMet?"text-emerald-400":"text-rose-400",children:[t.holdSlackNs>=0?"+":"",t.holdSlackNs.toFixed(2),"ns"]})]})]})]})})]})]})},Z1=({params:o,analysis:t,mode:i,onSelectScenario:s})=>{const[l,f]=ot.useState("timing"),[d,m]=ot.useState(!1),[p,g]=ot.useState(null),y=ot.useMemo(()=>j1(o,t,i),[o,t,i]),_=async()=>{try{await navigator.clipboard.writeText(y),m(!0),setTimeout(()=>m(!1),1800)}catch{}},S=()=>{const b=new Blob([y],{type:"text/plain;charset=utf-8"}),L=URL.createObjectURL(b),M=document.createElement("a");M.href=L,M.download="chronogate_signoff.sdc",M.click(),URL.revokeObjectURL(L)},T=A_.filter(b=>b.checkPassed(o,t)).length;return h.jsxs("aside",{className:"obsidian-glass rounded-md p-3 flex flex-col gap-3 h-full justify-between",children:[h.jsxs("div",{className:"space-y-3",children:[h.jsxs("div",{className:"obsidian-subpanel grid grid-cols-3 gap-1 rounded p-1",children:[h.jsxs("button",{type:"button",onClick:()=>f("timing"),className:`flex items-center justify-center gap-1.5 rounded py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${l==="timing"?"hw-key-active text-teal-300":"hw-key text-zinc-700 hover:text-black"}`,children:[h.jsx(C1,{className:"h-3.5 w-3.5"}),h.jsx("span",{children:"STA"})]}),h.jsxs("button",{type:"button",onClick:()=>f("sdc"),className:`flex items-center justify-center gap-1.5 rounded py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${l==="sdc"?"hw-key-active text-purple-300":"hw-key text-zinc-700 hover:text-black"}`,children:[h.jsx(Nv,{className:"h-3.5 w-3.5"}),h.jsx("span",{children:".SDC"})]}),h.jsxs("button",{type:"button",onClick:()=>f("challenges"),className:`flex items-center justify-center gap-1.5 rounded py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${l==="challenges"?"hw-key-active text-amber-300":"hw-key text-zinc-700 hover:text-black"}`,children:[h.jsx(v1,{className:"h-3.5 w-3.5"}),h.jsxs("span",{children:["LAB ",T,"/3"]})]})]}),l==="timing"&&h.jsxs("div",{className:"space-y-2.5",children:[h.jsxs("div",{className:"obsidian-subpanel rounded p-3",children:[h.jsxs("div",{className:"flex items-center justify-between mb-2",children:[h.jsx("span",{className:"font-mono text-[10.5px] font-bold tracking-[0.12em] text-zinc-800 uppercase",children:"Setup Slack (Max)"}),h.jsxs("span",{className:`oled-well rounded px-2.5 py-0.5 font-mono text-sm font-bold tabular-nums ${t.setupMet?"text-emerald-400":"text-rose-400"}`,children:[t.setupSlackNs>=0?"+":"",t.setupSlackNs.toFixed(2)," ns"]})]}),i==="student"?h.jsx("p",{className:"text-[11.5px] text-zinc-700 leading-relaxed",children:t.setupMet?"Data arrives cleanly before the capture clock edge minus setup time.":"Data arrives too late. Lower T_comb, increase T_clk, or use Multi-Cycle Path."}):h.jsxs("div",{className:"oled-well rounded p-2 font-mono text-[10.5px] tabular-nums space-y-1 text-zinc-300",children:[h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-zinc-500",children:"REQ (N·Tclk+Tsk-Tsu-Jit)"}),h.jsxs("span",{className:"text-amber-300",children:[t.requiredSetupNs.toFixed(2)," ns"]})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-zinc-500",children:"ARR ((Tc2q+Tcomb)·OCV+)"}),h.jsxs("span",{className:"text-teal-300",children:[t.maxArrivalNs.toFixed(2)," ns"]})]})]})]}),h.jsxs("div",{className:"obsidian-subpanel rounded p-3",children:[h.jsxs("div",{className:"flex items-center justify-between mb-2",children:[h.jsx("span",{className:"font-mono text-[10.5px] font-bold tracking-[0.12em] text-zinc-800 uppercase",children:"Hold Slack (Min)"}),h.jsxs("span",{className:`oled-well rounded px-2.5 py-0.5 font-mono text-sm font-bold tabular-nums ${t.holdMet?"text-emerald-400":"text-rose-400"}`,children:[t.holdSlackNs>=0?"+":"",t.holdSlackNs.toFixed(2)," ns"]})]}),i==="student"?h.jsx("p",{className:"text-[11.5px] text-zinc-700 leading-relaxed",children:t.holdMet?"New data holds steady long enough after the clock edge.":"Hold race condition! New data overwrites FF too fast. Increase T_comb or reduce +T_skew."}):h.jsxs("div",{className:"oled-well rounded p-2 font-mono text-[10.5px] tabular-nums space-y-1 text-zinc-300",children:[h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-zinc-500",children:"ARR ((Tc2q+Tcomb)·OCV-)"}),h.jsxs("span",{className:"text-teal-300",children:[t.minArrivalNs.toFixed(2)," ns"]})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-zinc-500",children:"REQ (Tskew+Thold+Jit)"}),h.jsxs("span",{className:"text-amber-300",children:[t.requiredHoldNs.toFixed(2)," ns"]})]})]})]}),h.jsxs("div",{className:"obsidian-subpanel rounded p-3",children:[h.jsxs("div",{className:"flex items-center justify-between mb-2",children:[h.jsx("span",{className:"font-mono text-[10.5px] font-bold tracking-[0.12em] text-zinc-800 uppercase",children:"CDC MTBF Meter"}),h.jsx("span",{className:`oled-well rounded px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums ${t.mtbfSafe?"text-emerald-400":"text-rose-400"}`,children:t.mtbfFormatted})]}),h.jsxs("div",{className:"oled-well rounded p-2 font-mono text-[10.5px] tabular-nums space-y-1 text-zinc-300",children:[h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-zinc-500",children:"Resolution Tr"}),h.jsxs("span",{className:"text-purple-300",children:[t.resolutionTimeNs.toFixed(2)," ns"]})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-zinc-500",children:"Flop Tau (τ)"}),h.jsxs("span",{children:[o.tauPs," ps"]})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-zinc-500",children:"CDC Signoff"}),h.jsx("span",{className:t.mtbfSafe?"text-emerald-400":"text-rose-400",children:o.isAsyncDomain&&o.topology==="single_ff"?"UNSYNCHRONIZED FAIL":t.mtbfSafe?"PASS (≥100 YRS)":"LOW MTBF RISK"})]})]})]}),i==="student"&&h.jsxs("div",{className:"obsidian-subpanel rounded p-2.5 flex items-start gap-2 border-l-4 border-l-orange-600",children:[h.jsx(N1,{className:"h-4 w-4 text-orange-600 shrink-0 mt-0.5"}),h.jsxs("p",{className:"text-[11px] text-zinc-700 leading-relaxed",children:["Use ",h.jsx("strong",{className:"text-zinc-900",children:"CAMERA ON"})," or"," ",h.jsx("strong",{className:"text-zinc-900",children:"UPLOAD CIRCUIT"})," in the Optical Probe to extract live signals from any circuit photo, or switch to"," ",h.jsx("strong",{className:"text-orange-700",children:"SIGNOFF RTL"})," for `.sdc` export."]})]})]}),l==="sdc"&&h.jsxs("div",{className:"space-y-2.5",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsx("span",{className:"font-mono text-[10.5px] font-bold text-zinc-800 uppercase tracking-[0.12em]",children:"Synopsys .SDC Output"}),h.jsxs("div",{className:"flex items-center gap-1.5",children:[h.jsxs("button",{type:"button",onClick:_,className:"hw-key inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-[10.5px] font-bold text-zinc-800",children:[d?h.jsx(y1,{className:"h-3 w-3 text-emerald-600"}):h.jsx(b1,{className:"h-3 w-3"}),h.jsx("span",{children:d?"COPIED":"COPY"})]}),h.jsxs("button",{type:"button",onClick:S,className:"hw-key inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-[10.5px] font-bold text-purple-800",children:[h.jsx(A1,{className:"h-3 w-3"}),h.jsx("span",{children:"SAVE .SDC"})]})]})]}),h.jsx("pre",{className:"oled-well rounded p-3 font-mono text-[10.5px] leading-relaxed text-emerald-300/90 overflow-x-auto whitespace-pre",children:y})]}),l==="challenges"&&h.jsx("div",{className:"space-y-2.5",children:A_.map(b=>{const L=b.checkPassed(o,t),M=p===b.id;return h.jsxs("div",{className:`obsidian-subpanel rounded p-2.5 space-y-2 border ${L?"border-emerald-600/50 bg-emerald-500/10":"border-[#c2beb4]"}`,children:[h.jsxs("div",{className:"flex items-start justify-between gap-2",children:[h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center gap-1.5",children:[L?h.jsx(Js,{className:"h-3.5 w-3.5 text-emerald-600 shrink-0"}):h.jsx(F1,{className:"h-3.5 w-3.5 text-orange-600 shrink-0"}),h.jsx("h3",{className:"text-xs font-bold text-zinc-900",children:b.title})]}),h.jsxs("span",{className:"inline-block mt-1 font-mono text-[9.5px] text-zinc-600 uppercase",children:["[",b.difficulty,"]"]})]}),h.jsxs("button",{type:"button",onClick:()=>s(b.scenarioId),className:"hw-key inline-flex shrink-0 items-center gap-1 rounded px-2 py-1 font-mono text-[10px] font-bold text-teal-800 uppercase",children:[h.jsx(Lv,{className:"h-3 w-3"}),h.jsx("span",{children:"LOAD"})]})]}),h.jsx("p",{className:"text-[11px] text-zinc-700 leading-relaxed",children:b.objective}),h.jsxs("div",{className:"font-mono text-[10px] text-zinc-600 flex items-center gap-1.5",children:[h.jsx(Uv,{className:"h-3 w-3 text-emerald-700 shrink-0"}),h.jsx("span",{children:b.criteriaText})]}),h.jsxs("div",{children:[h.jsxs("button",{type:"button",onClick:()=>g(M?null:b.id),className:"inline-flex items-center gap-1 font-mono text-[10px] font-bold text-orange-700 hover:text-orange-900 uppercase",children:[h.jsx(wv,{className:"h-3 w-3"}),h.jsx("span",{children:M?"HIDE HINT":"SHOW HINT"})]}),M&&h.jsx("p",{className:"oled-well mt-1.5 rounded p-2 text-[11px] text-amber-200/90 leading-relaxed",children:b.hint})]})]},b.id)})})]}),h.jsxs("div",{className:"oled-well rounded px-2.5 py-1.5 flex items-center justify-between font-mono text-[10px] text-zinc-400 tabular-nums uppercase",children:[h.jsxs("span",{children:["MODE: ",i==="senior"?"SIGNOFF_RTL":"GUIDED"]}),h.jsxs("span",{className:"text-teal-300",children:["F_MAX:"," ",(1e3/Math.max(.5,t.maxArrivalNs+o.tSetup+t.effectiveJitter-o.tSkew)).toFixed(0)," ","MHz"]})]})]})},K1=({onApplyDetectedSignals:o})=>{const t=ot.useRef(null),i=ot.useRef(null),s=ot.useRef(null),l=ot.useRef(null),f=ot.useRef(null),d=ot.useRef(null),m=ot.useRef(0),[p,g]=ot.useState(!1),[y,_]=ot.useState(!0),[S,T]=ot.useState({edgeDensityPct:0,nodeCount:0,estTcomb:4.2,estTclk:10,estJitter:.15,status:"IDLE"}),b=ot.useCallback((N,B)=>{const U=i.current;if(!U)return;const P=U.getContext("2d",{willReadFrequently:!0});if(!P)return;const O=U.width,v=U.height;P.drawImage(N,0,0,O,v);const k=P.getImageData(0,0,O,v).data,F=16,Y=10,Z=Math.floor(O/F),V=Math.floor(v/Y),ne=[];let te=0;for(let J=0;J<Y;J++)for(let he=0;he<F;he++){let fe=0;const be=he*Z,We=J*V;for(let ye=We+2;ye<We+V-2;ye+=3)for(let De=be+2;De<be+Z-2;De+=3){const xe=(ye*O+De)*4,Ce=(ye*O+(De+2))*4,nt=((ye+2)*O+De)*4,Ye=.299*k[xe]+.587*k[xe+1]+.114*k[xe+2],ft=.299*k[Ce]+.587*k[Ce+1]+.114*k[Ce+2],Ze=.299*k[nt]+.587*k[nt+1]+.114*k[nt+2],Ct=Math.abs(Ye-ft)+Math.abs(Ye-Ze);Ct>36&&(fe+=Ct)}te+=fe,ne.push({cx:be+Z/2,cy:We+V/2,score:fe})}P.fillStyle="rgba(4, 7, 6, 0.28)",P.fillRect(0,0,O,v),P.strokeStyle="rgba(45, 212, 191, 0.14)",P.lineWidth=1;for(let J=1;J<4;J++)P.beginPath(),P.moveTo(O*J/4,0),P.lineTo(O*J/4,v),P.stroke();const j=[...ne].sort((J,he)=>he.score-J.score),G=[],ae=["TP1: CLK_L","TP2: DATA_D","TP3: OUT_Q"],ie=["#2dd4bf","#f59e0b","#4ade80"];for(const J of j){if(G.length>=3)break;if(!G.some(fe=>Math.hypot(fe.cx-J.cx,fe.cy-J.cy)<55)&&J.score>120){const fe=G.length;G.push({cx:J.cx,cy:J.cy,label:ae[fe],color:ie[fe]})}}if(G.length>=2){P.save(),P.strokeStyle="rgba(245, 158, 11, 0.75)",P.lineWidth=1.5,P.setLineDash([5,4]),P.lineDashOffset=-(B*18),P.beginPath(),P.moveTo(G[0].cx,G[0].cy);for(let J=1;J<G.length;J++)P.lineTo(G[J].cx,G[J].cy);P.stroke(),P.restore()}G.forEach((J,he)=>{P.strokeStyle=J.color,P.lineWidth=1.5,P.strokeRect(J.cx-14,J.cy-14,28,28),P.beginPath(),P.arc(J.cx,J.cy,3,0,Math.PI*2),P.fillStyle=J.color,P.fill(),P.fillStyle="rgba(7, 10, 9, 0.88)",P.fillRect(J.cx-32,J.cy-32,68,15),P.strokeStyle=J.color,P.strokeRect(J.cx-32,J.cy-32,68,15),P.fillStyle=J.color,P.font='bold 9px "JetBrains Mono", monospace',P.fillText(J.label,J.cx-28,J.cy-21),P.beginPath();for(let fe=0;fe<=28;fe+=2){const be=(fe+Math.floor(B*10)+he*4)%12<6,We=J.cy+20+(be?-4:4);fe===0?P.moveTo(J.cx-14+fe,We):P.lineTo(J.cx-14+fe,We)}P.strokeStyle=J.color,P.lineWidth=1.4,P.stroke()});const ue=ne.filter(J=>J.score>450).length,we=Math.min(98,Math.round(te/12e4*100)),Ne=Number((1.2+we/100*8.4).toFixed(1)),Fe=Number(Math.max(4,Ne+2.4).toFixed(1)),D=Number((.06+we/100*.28).toFixed(2));T(J=>({...J,edgeDensityPct:we,nodeCount:ue,estTcomb:Ne,estTclk:Fe,estJitter:D}));const K=performance.now();y&&K-m.current>450&&(m.current=K,o({tComb:Ne,tClk:Fe,tJitter:D}))},[o,y]),L=ot.useCallback(()=>{d.current&&cancelAnimationFrame(d.current),d.current=null,l.current&&(l.current.getTracks().forEach(N=>N.stop()),l.current=null),g(!1)},[]),M=async()=>{L(),f.current=null;try{const N=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:640},height:{ideal:360}},audio:!1});l.current=N,t.current&&(t.current.srcObject=N,await t.current.play()),g(!0),T(B=>({...B,status:"CAM_LIVE",errorMsg:void 0}))}catch(N){g(!1),T(B=>({...B,status:"CAM_DENIED",errorMsg:N instanceof Error?`Camera unavailable (${N.message}). Use Upload Circuit Image instead.`:"Camera unavailable. Use Upload Circuit Image instead."}))}};ot.useEffect(()=>{if(!p&&!f.current)return;let N=!0,B=0;const U=()=>{if(N){if(B+=1,B%4===0){const P=B*.05;p&&t.current&&t.current.readyState>=2?b(t.current,P):f.current&&b(f.current,P)}d.current=requestAnimationFrame(U)}};return d.current=requestAnimationFrame(U),()=>{N=!1,d.current&&cancelAnimationFrame(d.current)}},[p,b]),ot.useEffect(()=>()=>L(),[L]);const E=N=>{var O;const B=(O=N.target.files)==null?void 0:O[0];if(!B)return;L();const U=URL.createObjectURL(B),P=new Image;P.onload=()=>{f.current=P,T(v=>({...v,status:"IMAGE_LOADED",errorMsg:void 0})),b(P,0),URL.revokeObjectURL(U)},P.src=U};return h.jsxs("div",{className:"obsidian-glass rounded-md p-3 space-y-2.5",children:[h.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#c5c1b7]",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx(T1,{className:"h-3.5 w-3.5 text-orange-600"}),h.jsx("h2",{className:"font-mono text-[11px] font-bold tracking-[0.12em] text-zinc-800 uppercase",children:"Optical Circuit Probe (Camera / Image)"})]}),h.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[h.jsxs("button",{type:"button",onClick:p?L:M,className:`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase ${p?"bg-orange-600 text-white border border-orange-700 shadow-inner":"hw-key text-zinc-800"}`,children:[p?h.jsx(S1,{className:"h-3.5 w-3.5"}):h.jsx(Pu,{className:"h-3.5 w-3.5"}),h.jsx("span",{children:p?"STOP CAM":"CAMERA ON"})]}),h.jsxs("button",{type:"button",onClick:()=>{var N;return(N=s.current)==null?void 0:N.click()},className:"hw-key inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10.5px] font-bold text-zinc-800 uppercase",children:[h.jsx(B1,{className:"h-3.5 w-3.5"}),h.jsx("span",{children:"UPLOAD CIRCUIT"})]}),h.jsxs("label",{className:"hw-key inline-flex items-center gap-1.5 rounded px-2 py-1 cursor-pointer font-mono text-[10px] font-bold text-zinc-700 uppercase",children:[h.jsx("input",{type:"checkbox",checked:y,onChange:N=>_(N.target.checked),className:"h-3 w-3 accent-orange-600"}),h.jsx(L1,{className:"h-3 w-3 text-teal-700"}),h.jsx("span",{children:"SYNC SCOPE"})]}),h.jsx("input",{ref:s,type:"file",accept:"image/*",onChange:E,className:"hidden"})]})]}),h.jsx("video",{ref:t,playsInline:!0,muted:!0,className:"hidden"}),h.jsxs("div",{className:"oled-well rounded relative overflow-hidden",children:[h.jsx("canvas",{ref:i,width:560,height:180,className:"w-full h-[160px] object-cover block"}),S.status==="IDLE"&&h.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center text-center px-4",children:[h.jsx("p",{className:"font-mono text-[11px] font-semibold text-teal-400 uppercase tracking-wider",children:"OPTICAL PROBE STANDBY"}),h.jsxs("p",{className:"font-mono text-[10px] text-zinc-400 mt-1 max-w-md",children:["Turn on ",h.jsx("strong",{className:"text-zinc-200",children:"CAMERA ON"})," and show a PCB, breadboard, or hand-drawn logic circuit — or click"," ",h.jsx("strong",{className:"text-zinc-200",children:"UPLOAD CIRCUIT"})," to extract live probe signals onto the oscilloscope."]})]}),S.status==="CAM_DENIED"&&S.errorMsg&&h.jsx("div",{className:"absolute inset-0 flex flex-col items-center justify-center text-center px-4 bg-black/80",children:h.jsx("p",{className:"font-mono text-[10.5px] text-rose-400",children:S.errorMsg})})]}),h.jsxs("div",{className:"oled-well rounded px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tabular-nums text-zinc-300 uppercase",children:[h.jsxs("span",{children:["NODES: ",h.jsx("strong",{className:"text-teal-400",children:S.nodeCount})]}),h.jsxs("span",{children:["TRACE DENSITY: ",h.jsxs("strong",{className:"text-amber-400",children:[S.edgeDensityPct,"%"]})]}),h.jsxs("span",{children:["EST T_COMB: ",h.jsxs("strong",{className:"text-emerald-400",children:[S.estTcomb.toFixed(1)," ns"]})]}),h.jsxs("span",{children:["EST T_CLK: ",h.jsxs("strong",{className:"text-teal-300",children:[S.estTclk.toFixed(1)," ns"]})]})]})]})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qp="188",Q1=0,R_=1,J1=2,Ru=1,Pv=2,Sl=3,er=0,si=1,Ua=2,co=0,El=1,C_=2,w_=3,N_=4,$1=5,oo=100,eE=101,tE=102,nE=103,iE=104,aE=200,sE=201,rE=202,oE=203,Iv=204,zv=205,lE=206,cE=207,uE=208,fE=209,dE=210,hE=211,pE=212,mE=213,gE=214,ip=0,ap=1,sp=2,Tl=3,rp=4,op=5,lp=6,cp=7,Fv=0,xE=1,_E=2,Ia=0,Bv=1,Hv=2,Gv=3,Yp=4,kv=5,Vv=6,jv=7,Xv=300,Es=301,tr=302,Cu=303,wu=304,up=1e3,Pa=1001,fp=1002,xn=1003,Ah=1004,D_=1005,ai=1006,vE=1007,fo=1008,xi=1009,Wv=1010,qv=1011,Al=1012,Zp=1013,fa=1014,ji=1015,da=1016,Kp=1017,Qp=1018,ho=1020,Yv=35902,Zv=35899,Kv=1021,Qv=1022,ca=1023,Fa=1026,Oa=1027,Jv=1028,Jp=1029,nr=1030,$p=1031,em=1033,Nu=33776,Du=33777,Lu=33778,Uu=33779,dp=35840,hp=35841,pp=35842,mp=35843,gp=36196,xp=37492,_p=37496,vp=37488,Sp=37489,zu=37490,yp=37491,Mp=37808,Ep=37809,bp=37810,Tp=37811,Ap=37812,Rp=37813,Cp=37814,wp=37815,Np=37816,Dp=37817,Lp=37818,Up=37819,Op=37820,Pp=37821,Ip=36492,zp=36494,Fp=36495,Bp=36283,Hp=36284,Fu=36285,Gp=36286,SE=3200,kp=0,yE=1,ys="",Ni="srgb",Bu="srgb-linear",Hu="linear",Jt="srgb",Rh=7680,ME=519,EE=512,bE=513,TE=514,$v=515,AE=516,RE=517,eS=518,tS=519,CE=35044,L_="300 es",Xi=2e3,Rl=2001;function wE(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Gu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function NE(){const o=Gu("canvas");return o.style.display="block",o}const U_={};function O_(...o){const t="THREE."+o.shift();console.log(t,...o)}function nS(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function mt(...o){o=nS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Wt(...o){o=nS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function Wi(...o){const t=o.join(" ");t in U_||(U_[t]=!0,mt(...o))}function DE(o,t,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const LE={[ip]:ip,[sp]:lp,[rp]:rp,[Tl]:op,[ap]:ap,[lp]:sp,[cp]:cp,[op]:Tl};class ar{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,t);t.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ch=Math.PI/180,Vp=180/Math.PI;function wl(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(kn[o&255]+kn[o>>8&255]+kn[o>>16&255]+kn[o>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[i&63|128]+kn[i>>8&255]+"-"+kn[i>>16&255]+kn[i>>24&255]+kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]).toLowerCase()}function Lt(o,t,i){return Math.max(t,Math.min(i,o))}function UE(o,t){return(o%t+t)%t}function wh(o,t,i){return(1-i)*o+i*t}function jp(o){return Math.pow(2,Math.floor(Math.log2(o)))}function tm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function OE(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;const i=tm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function PE(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;const i=tm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const um=class um{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Lt(this.x,t.x,i.x),this.y=Lt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Lt(this.x,t,i),this.y=Lt(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Lt(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Lt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-t.x,d=this.y-t.y;return this.x=f*s-d*l+t.x,this.y=f*l+d*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};um.prototype.isVector2=!0;let Rt=um;class go{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,f,d,m){let p=s[l+0],g=s[l+1],y=s[l+2],_=s[l+3],S=f[d+0],T=f[d+1],b=f[d+2],L=f[d+3];if(_!==L||p!==S||g!==T||y!==b){let M=p*S+g*T+y*b+_*L;M<0&&(S=-S,T=-T,b=-b,L=-L,M=-M);let E=1-m;if(M<.9995){const N=Math.acos(M),B=Math.sin(N);E=Math.sin(E*N)/B,m=Math.sin(m*N)/B,p=p*E+S*m,g=g*E+T*m,y=y*E+b*m,_=_*E+L*m}else{p=p*E+S*m,g=g*E+T*m,y=y*E+b*m,_=_*E+L*m;const N=1/Math.sqrt(p*p+g*g+y*y+_*_);p*=N,g*=N,y*=N,_*=N}}t[i]=p,t[i+1]=g,t[i+2]=y,t[i+3]=_}static multiplyQuaternionsFlat(t,i,s,l,f,d){const m=s[l],p=s[l+1],g=s[l+2],y=s[l+3],_=f[d],S=f[d+1],T=f[d+2],b=f[d+3];return t[i]=m*b+y*_+p*T-g*S,t[i+1]=p*b+y*S+g*_-m*T,t[i+2]=g*b+y*T+m*S-p*_,t[i+3]=y*b-m*_-p*S-g*T,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,f=t._z,d=t._order,m=Math.cos,p=Math.sin,g=m(s/2),y=m(l/2),_=m(f/2),S=p(s/2),T=p(l/2),b=p(f/2);switch(d){case"XYZ":this._x=S*y*_+g*T*b,this._y=g*T*_-S*y*b,this._z=g*y*b+S*T*_,this._w=g*y*_-S*T*b;break;case"YXZ":this._x=S*y*_+g*T*b,this._y=g*T*_-S*y*b,this._z=g*y*b-S*T*_,this._w=g*y*_+S*T*b;break;case"ZXY":this._x=S*y*_-g*T*b,this._y=g*T*_+S*y*b,this._z=g*y*b+S*T*_,this._w=g*y*_-S*T*b;break;case"ZYX":this._x=S*y*_-g*T*b,this._y=g*T*_+S*y*b,this._z=g*y*b-S*T*_,this._w=g*y*_+S*T*b;break;case"YZX":this._x=S*y*_+g*T*b,this._y=g*T*_+S*y*b,this._z=g*y*b-S*T*_,this._w=g*y*_-S*T*b;break;case"XZY":this._x=S*y*_-g*T*b,this._y=g*T*_-S*y*b,this._z=g*y*b+S*T*_,this._w=g*y*_+S*T*b;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],f=i[8],d=i[1],m=i[5],p=i[9],g=i[2],y=i[6],_=i[10],S=s+m+_;if(S>0){const T=.5/Math.sqrt(S+1);this._w=.25/T,this._x=(y-p)*T,this._y=(f-g)*T,this._z=(d-l)*T}else if(s>m&&s>_){const T=2*Math.sqrt(1+s-m-_);this._w=(y-p)/T,this._x=.25*T,this._y=(l+d)/T,this._z=(f+g)/T}else if(m>_){const T=2*Math.sqrt(1+m-s-_);this._w=(f-g)/T,this._x=(l+d)/T,this._y=.25*T,this._z=(p+y)/T}else{const T=2*Math.sqrt(1+_-s-m);this._w=(d-l)/T,this._x=(f+g)/T,this._y=(p+y)/T,this._z=.25*T}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Lt(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,f=t._z,d=t._w,m=i._x,p=i._y,g=i._z,y=i._w;return this._x=s*y+d*m+l*g-f*p,this._y=l*y+d*p+f*m-s*g,this._z=f*y+d*g+s*p-l*m,this._w=d*y-s*m-l*p-f*g,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,f=t._z,d=t._w,m=this.dot(t);m<0&&(s=-s,l=-l,f=-f,d=-d,m=-m);let p=1-i;if(m<.9995){const g=Math.acos(m),y=Math.sin(g);p=Math.sin(p*g)/y,i=Math.sin(i*g)/y,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+f*i,this._w=this._w*p+d*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+f*i,this._w=this._w*p+d*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),f*Math.sin(i),f*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const fm=class fm{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(P_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(P_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,f=t.elements,d=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*d,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,f=t.x,d=t.y,m=t.z,p=t.w,g=2*(d*l-m*s),y=2*(m*i-f*l),_=2*(f*s-d*i);return this.x=i+p*g+d*_-m*y,this.y=s+p*y+m*g-f*_,this.z=l+p*_+f*y-d*g,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Lt(this.x,t.x,i.x),this.y=Lt(this.y,t.y,i.y),this.z=Lt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Lt(this.x,t,i),this.y=Lt(this.y,t,i),this.z=Lt(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Lt(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,f=t.z,d=i.x,m=i.y,p=i.z;return this.x=l*p-f*m,this.y=f*d-s*p,this.z=s*m-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Nh.copy(this).projectOnVector(t),this.sub(Nh)}reflect(t){return this.sub(Nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Lt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fm.prototype.isVector3=!0;let pe=fm;const Nh=new pe,P_=new go,dm=class dm{constructor(t,i,s,l,f,d,m,p,g){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,f,d,m,p,g)}set(t,i,s,l,f,d,m,p,g){const y=this.elements;return y[0]=t,y[1]=l,y[2]=m,y[3]=i,y[4]=f,y[5]=p,y[6]=s,y[7]=d,y[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,f=this.elements,d=s[0],m=s[3],p=s[6],g=s[1],y=s[4],_=s[7],S=s[2],T=s[5],b=s[8],L=l[0],M=l[3],E=l[6],N=l[1],B=l[4],U=l[7],P=l[2],O=l[5],v=l[8];return f[0]=d*L+m*N+p*P,f[3]=d*M+m*B+p*O,f[6]=d*E+m*U+p*v,f[1]=g*L+y*N+_*P,f[4]=g*M+y*B+_*O,f[7]=g*E+y*U+_*v,f[2]=S*L+T*N+b*P,f[5]=S*M+T*B+b*O,f[8]=S*E+T*U+b*v,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],m=t[5],p=t[6],g=t[7],y=t[8];return i*d*y-i*m*g-s*f*y+s*m*p+l*f*g-l*d*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],m=t[5],p=t[6],g=t[7],y=t[8],_=y*d-m*g,S=m*p-y*f,T=g*f-d*p,b=i*_+s*S+l*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const L=1/b;return t[0]=_*L,t[1]=(l*g-y*s)*L,t[2]=(m*s-l*d)*L,t[3]=S*L,t[4]=(y*i-l*p)*L,t[5]=(l*f-m*i)*L,t[6]=T*L,t[7]=(s*p-g*i)*L,t[8]=(d*i-s*f)*L,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,f,d,m){const p=Math.cos(f),g=Math.sin(f);return this.set(s*p,s*g,-s*(p*d+g*m)+d+t,-l*g,l*p,-l*(-g*d+p*m)+m+i,0,0,1),this}scale(t,i){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(t,i)),this}rotate(t){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-t)),this}translate(t,i){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};dm.prototype.isMatrix3=!0;let xt=dm;const Dh=new xt,I_=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),z_=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function IE(){const o={enabled:!0,workingColorSpace:Bu,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Jt&&(l.r=za(l.r),l.g=za(l.g),l.b=za(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Jt&&(l.r=uo(l.r),l.g=uo(l.g),l.b=uo(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ys?Hu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Bu]:{primaries:t,whitePoint:s,transfer:Hu,toXYZ:I_,fromXYZ:z_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ni},outputColorSpaceConfig:{drawingBufferColorSpace:Ni}},[Ni]:{primaries:t,whitePoint:s,transfer:Jt,toXYZ:I_,fromXYZ:z_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ni}}}),o}const zt=IE();function za(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function uo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Zr;class zE{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Zr===void 0&&(Zr=Gu("canvas")),Zr.width=t.width,Zr.height=t.height;const l=Zr.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=Zr}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Gu("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=za(f[d]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(za(i[s]/255)*255):i[s]=za(i[s]);return{data:i,width:t.width,height:t.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let FE=0;class nm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:FE++}),this.uuid=wl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,m=l.length;d<m;d++)l[d].isDataTexture?f.push(Lh(l[d].image)):f.push(Lh(l[d]))}else f=Lh(l);s.url=f}return i||(t.images[this.uuid]=s),s}}function Lh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?zE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}let BE=0;const Uh=new pe;class jn extends ar{constructor(t=jn.DEFAULT_IMAGE,i=jn.DEFAULT_MAPPING,s=Pa,l=Pa,f=ai,d=fo,m=ca,p=xi,g=jn.DEFAULT_ANISOTROPY,y=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:BE++}),this.uuid=wl(),this.name="",this.source=new nm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=g,this.format=m,this.internalFormat=null,this.type=p,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){mt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){mt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case up:t.x=t.x-Math.floor(t.x);break;case Pa:t.x=t.x<0?0:1;break;case fp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case up:t.y=t.y-Math.floor(t.y);break;case Pa:t.y=t.y<0?0:1;break;case fp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Xv;jn.DEFAULT_ANISOTROPY=1;const hm=class hm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,f=this.w,d=t.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*f,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const i=Lt(t.w,-1,1);this.w=2*Math.acos(i);const s=Math.sqrt(1-i*i);return s<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/s,this.y=t.y/s,this.z=t.z/s),this}setAxisAngleFromRotationMatrix(t){let i,s,l,f;const p=t.elements,g=p[0],y=p[4],_=p[8],S=p[1],T=p[5],b=p[9],L=p[2],M=p[6],E=p[10];if(Math.abs(y-S)<.01&&Math.abs(_-L)<.01&&Math.abs(b-M)<.01){if(Math.abs(y+S)<.1&&Math.abs(_+L)<.1&&Math.abs(b+M)<.1&&Math.abs(g+T+E-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const B=(g+1)/2,U=(T+1)/2,P=(E+1)/2,O=(y+S)/4,v=(_+L)/4,w=(b+M)/4;return B>U&&B>P?B<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(B),l=O/s,f=v/s):U>P?U<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(U),s=O/l,f=w/l):P<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(P),s=v/f,l=w/f),this.set(s,l,f,i),this}let N=Math.sqrt((M-b)*(M-b)+(_-L)*(_-L)+(S-y)*(S-y));return Math.abs(N)<.001&&(N=1),this.x=(M-b)/N,this.y=(_-L)/N,this.z=(S-y)/N,this.w=Math.acos((g+T+E-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Lt(this.x,t.x,i.x),this.y=Lt(this.y,t.y,i.y),this.z=Lt(this.z,t.z,i.z),this.w=Lt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Lt(this.x,t,i),this.y=Lt(this.y,t,i),this.z=Lt(this.z,t,i),this.w=Lt(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Lt(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hm.prototype.isVector4=!0;let ln=hm;class HE extends ar{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new ln(0,0,t,i),this.scissorTest=!1,this.viewport=new ln(0,0,t,i),this.textures=[];const l=s.count;for(let f=0;f<l;f++)this.textures[f]=new jn({width:t,height:i,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let f=0,d=this.textures.length;f<d;f++){const m=this.textures[f],p=m.images?m.images[0]:m.image;p.width=t,p.height=i,p.depth=s,m.isData3DTexture!==!0&&(m.isArrayTexture=p.depth>1)}const l=this._depthTexture;this.textures.length===0&&l!==null&&l.renderTarget===this&&(l.image.width=t,l.image.height=i,l.image.depth=s),this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new nm(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ua extends HE{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class iS extends jn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=xn,this.minFilter=xn,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class GE extends jn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=xn,this.minFilter=xn,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Xu=class Xu{constructor(t,i,s,l,f,d,m,p,g,y,_,S,T,b,L,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,f,d,m,p,g,y,_,S,T,b,L,M)}set(t,i,s,l,f,d,m,p,g,y,_,S,T,b,L,M){const E=this.elements;return E[0]=t,E[4]=i,E[8]=s,E[12]=l,E[1]=f,E[5]=d,E[9]=m,E[13]=p,E[2]=g,E[6]=y,E[10]=_,E[14]=S,E[3]=T,E[7]=b,E[11]=L,E[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xu().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/Kr.setFromMatrixColumn(t,0).length(),f=1/Kr.setFromMatrixColumn(t,1).length(),d=1/Kr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,f=t.z,d=Math.cos(s),m=Math.sin(s),p=Math.cos(l),g=Math.sin(l),y=Math.cos(f),_=Math.sin(f);if(t.order==="XYZ"){const S=d*y,T=d*_,b=m*y,L=m*_;i[0]=p*y,i[4]=-p*_,i[8]=g,i[1]=T+b*g,i[5]=S-L*g,i[9]=-m*p,i[2]=L-S*g,i[6]=b+T*g,i[10]=d*p}else if(t.order==="YXZ"){const S=p*y,T=p*_,b=g*y,L=g*_;i[0]=S+L*m,i[4]=b*m-T,i[8]=d*g,i[1]=d*_,i[5]=d*y,i[9]=-m,i[2]=T*m-b,i[6]=L+S*m,i[10]=d*p}else if(t.order==="ZXY"){const S=p*y,T=p*_,b=g*y,L=g*_;i[0]=S-L*m,i[4]=-d*_,i[8]=b+T*m,i[1]=T+b*m,i[5]=d*y,i[9]=L-S*m,i[2]=-d*g,i[6]=m,i[10]=d*p}else if(t.order==="ZYX"){const S=d*y,T=d*_,b=m*y,L=m*_;i[0]=p*y,i[4]=b*g-T,i[8]=S*g+L,i[1]=p*_,i[5]=L*g+S,i[9]=T*g-b,i[2]=-g,i[6]=m*p,i[10]=d*p}else if(t.order==="YZX"){const S=d*p,T=d*g,b=m*p,L=m*g;i[0]=p*y,i[4]=L-S*_,i[8]=b*_+T,i[1]=_,i[5]=d*y,i[9]=-m*y,i[2]=-g*y,i[6]=T*_+b,i[10]=S-L*_}else if(t.order==="XZY"){const S=d*p,T=d*g,b=m*p,L=m*g;i[0]=p*y,i[4]=-_,i[8]=g*y,i[1]=S*_+L,i[5]=d*y,i[9]=T*_-b,i[2]=b*_-T,i[6]=m*y,i[10]=L*_+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kE,t,VE)}lookAt(t,i,s){const l=this.elements;return mi.subVectors(t,i),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),ms.crossVectors(s,mi),ms.lengthSq()===0&&(Math.abs(s.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),ms.crossVectors(s,mi)),ms.normalize(),eu.crossVectors(mi,ms),l[0]=ms.x,l[4]=eu.x,l[8]=mi.x,l[1]=ms.y,l[5]=eu.y,l[9]=mi.y,l[2]=ms.z,l[6]=eu.z,l[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,f=this.elements,d=s[0],m=s[4],p=s[8],g=s[12],y=s[1],_=s[5],S=s[9],T=s[13],b=s[2],L=s[6],M=s[10],E=s[14],N=s[3],B=s[7],U=s[11],P=s[15],O=l[0],v=l[4],w=l[8],k=l[12],F=l[1],Y=l[5],Z=l[9],V=l[13],ne=l[2],te=l[6],j=l[10],G=l[14],ae=l[3],ie=l[7],ue=l[11],we=l[15];return f[0]=d*O+m*F+p*ne+g*ae,f[4]=d*v+m*Y+p*te+g*ie,f[8]=d*w+m*Z+p*j+g*ue,f[12]=d*k+m*V+p*G+g*we,f[1]=y*O+_*F+S*ne+T*ae,f[5]=y*v+_*Y+S*te+T*ie,f[9]=y*w+_*Z+S*j+T*ue,f[13]=y*k+_*V+S*G+T*we,f[2]=b*O+L*F+M*ne+E*ae,f[6]=b*v+L*Y+M*te+E*ie,f[10]=b*w+L*Z+M*j+E*ue,f[14]=b*k+L*V+M*G+E*we,f[3]=N*O+B*F+U*ne+P*ae,f[7]=N*v+B*Y+U*te+P*ie,f[11]=N*w+B*Z+U*j+P*ue,f[15]=N*k+B*V+U*G+P*we,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],f=t[12],d=t[1],m=t[5],p=t[9],g=t[13],y=t[2],_=t[6],S=t[10],T=t[14],b=t[3],L=t[7],M=t[11],E=t[15],N=p*T-g*S,B=m*T-g*_,U=m*S-p*_,P=d*T-g*y,O=d*S-p*y,v=d*_-m*y;return i*(L*N-M*B+E*U)-s*(b*N-M*P+E*O)+l*(b*B-L*P+E*v)-f*(b*U-L*O+M*v)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],f=t[1],d=t[5],m=t[9],p=t[2],g=t[6],y=t[10];return i*(d*y-m*g)-s*(f*y-m*p)+l*(f*g-d*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],m=t[5],p=t[6],g=t[7],y=t[8],_=t[9],S=t[10],T=t[11],b=t[12],L=t[13],M=t[14],E=t[15],N=i*m-s*d,B=i*p-l*d,U=i*g-f*d,P=s*p-l*m,O=s*g-f*m,v=l*g-f*p,w=y*L-_*b,k=y*M-S*b,F=y*E-T*b,Y=_*M-S*L,Z=_*E-T*L,V=S*E-T*M,ne=N*V-B*Z+U*Y+P*F-O*k+v*w;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const te=1/ne;return t[0]=(m*V-p*Z+g*Y)*te,t[1]=(l*Z-s*V-f*Y)*te,t[2]=(L*v-M*O+E*P)*te,t[3]=(S*O-_*v-T*P)*te,t[4]=(p*F-d*V-g*k)*te,t[5]=(i*V-l*F+f*k)*te,t[6]=(M*U-b*v-E*B)*te,t[7]=(y*v-S*U+T*B)*te,t[8]=(d*Z-m*F+g*w)*te,t[9]=(s*F-i*Z-f*w)*te,t[10]=(b*O-L*U+E*N)*te,t[11]=(_*U-y*O-T*N)*te,t[12]=(m*k-d*Y-p*w)*te,t[13]=(i*Y-s*k+l*w)*te,t[14]=(L*B-b*P-M*N)*te,t[15]=(y*P-_*B+S*N)*te,this}scale(t){const i=this.elements,s=t.x,l=t.y,f=t.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,d=t.x,m=t.y,p=t.z,g=f*d,y=f*m;return this.set(g*d+s,g*m-l*p,g*p+l*m,0,g*m+l*p,y*m+s,y*p-l*d,0,g*p-l*m,y*p+l*d,f*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,f,d){return this.set(1,s,f,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,f=i._x,d=i._y,m=i._z,p=i._w,g=f+f,y=d+d,_=m+m,S=f*g,T=f*y,b=f*_,L=d*y,M=d*_,E=m*_,N=p*g,B=p*y,U=p*_,P=s.x,O=s.y,v=s.z;return l[0]=(1-(L+E))*P,l[1]=(T+U)*P,l[2]=(b-B)*P,l[3]=0,l[4]=(T-U)*O,l[5]=(1-(S+E))*O,l[6]=(M+N)*O,l[7]=0,l[8]=(b+B)*v,l[9]=(M-N)*v,l[10]=(1-(S+L))*v,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),i.identity(),this;let d=Kr.set(l[0],l[1],l[2]).length();const m=Kr.set(l[4],l[5],l[6]).length(),p=Kr.set(l[8],l[9],l[10]).length();f<0&&(d=-d),Hi.copy(this);const g=1/d,y=1/m,_=1/p;return Hi.elements[0]*=g,Hi.elements[1]*=g,Hi.elements[2]*=g,Hi.elements[4]*=y,Hi.elements[5]*=y,Hi.elements[6]*=y,Hi.elements[8]*=_,Hi.elements[9]*=_,Hi.elements[10]*=_,i.setFromRotationMatrix(Hi),s.x=d,s.y=m,s.z=p,this}makePerspective(t,i,s,l,f,d,m=Xi,p=!1){const g=this.elements,y=2*f/(i-t),_=2*f/(s-l),S=(i+t)/(i-t),T=(s+l)/(s-l);let b,L;if(p)b=f/(d-f),L=d*f/(d-f);else if(m===Xi)b=-(d+f)/(d-f),L=-2*d*f/(d-f);else if(m===Rl)b=-d/(d-f),L=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+m);return g[0]=y,g[4]=0,g[8]=S,g[12]=0,g[1]=0,g[5]=_,g[9]=T,g[13]=0,g[2]=0,g[6]=0,g[10]=b,g[14]=L,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(t,i,s,l,f,d,m=Xi,p=!1){const g=this.elements,y=2/(i-t),_=2/(s-l),S=-(i+t)/(i-t),T=-(s+l)/(s-l);let b,L;if(p)b=1/(d-f),L=d/(d-f);else if(m===Xi)b=-2/(d-f),L=-(d+f)/(d-f);else if(m===Rl)b=-1/(d-f),L=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+m);return g[0]=y,g[4]=0,g[8]=0,g[12]=S,g[1]=0,g[5]=_,g[9]=0,g[13]=T,g[2]=0,g[6]=0,g[10]=b,g[14]=L,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Xu.prototype.isMatrix4=!0;let pn=Xu;const Kr=new pe,Hi=new pn,kE=new pe(0,0,0),VE=new pe(1,1,1),ms=new pe,eu=new pe,mi=new pe,F_=new pn,B_=new go;class bs{constructor(t=0,i=0,s=0,l=bs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,f=l[0],d=l[4],m=l[8],p=l[1],g=l[5],y=l[9],_=l[2],S=l[6],T=l[10];switch(i){case"XYZ":this._y=Math.asin(Lt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-y,T),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(m,T),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-_,T),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Lt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(S,T),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Lt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-y,g),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(m,T));break;case"XZY":this._z=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(m,f)):(this._x=Math.atan2(-y,T),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return F_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(F_,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return B_.setFromEuler(this),this.setFromQuaternion(B_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bs.DEFAULT_ORDER="XYZ";class aS{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let jE=0;const H_=new pe,Qr=new go,Ca=new pn,tu=new pe,ml=new pe,XE=new pe,WE=new go,G_=new pe(1,0,0),k_=new pe(0,1,0),V_=new pe(0,0,1),j_={type:"added"},qE={type:"removed"},Jr={type:"childadded",child:null},Oh={type:"childremoved",child:null};let Ph=!0,Ih=!0;class _i extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=wl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_i.DEFAULT_UP.clone();const t=new pe,i=new bs,s=new go,l=new pe(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new pn},normalMatrix:{value:new xt}}),this.matrix=new pn,this.matrixWorld=new pn,this.matrixAutoUpdate=Ph,this.matrixWorldAutoUpdate=Ih,this.matrixWorldNeedsUpdate=!1,this.layers=new aS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Qr.setFromAxisAngle(t,i),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(t,i){return Qr.setFromAxisAngle(t,i),this.quaternion.premultiply(Qr),this}rotateX(t){return this.rotateOnAxis(G_,t)}rotateY(t){return this.rotateOnAxis(k_,t)}rotateZ(t){return this.rotateOnAxis(V_,t)}translateOnAxis(t,i){return H_.copy(t).applyQuaternion(this.quaternion),this.position.add(H_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(G_,t)}translateY(t){return this.translateOnAxis(k_,t)}translateZ(t){return this.translateOnAxis(V_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?tu.copy(t):tu.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(ml,tu,this.up):Ca.lookAt(tu,ml,this.up),this.quaternion.setFromRotationMatrix(Ca),l&&(Ca.extractRotation(l.matrixWorld),Qr.setFromRotationMatrix(Ca),this.quaternion.premultiply(Qr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(j_),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(qE),Oh.child=t,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ca.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ca),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(j_),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,t,XE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,WE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*s-f[8]*l,f[13]+=s-f[1]*i-f[5]*s-f[9]*l,f[14]+=l-f[2]*i-f[6]*s-f[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1)===!0&&(s=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const f=this.children;for(let d=0,m=f.length;d<m;d++)f[d].updateWorldMatrix(!1,!0,s)}return s}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,l.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(l.count=this.count),this.isInstancedMesh&&(l.type="InstancedMesh",l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(l.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(m=>({...m,boundingBox:m.boundingBox?m.boundingBox.toJSON():void 0,boundingSphere:m.boundingSphere?m.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(m=>({...m})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(m,p){return m[p.uuid]===void 0&&(m[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(t.geometries,this.geometry);const m=this.geometry.parameters;if(m!==void 0&&m.shapes!==void 0){const p=m.shapes;if(Array.isArray(p))for(let g=0,y=p.length;g<y;g++){const _=p[g];f(t.shapes,_)}else f(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const m=[];for(let p=0,g=this.material.length;p<g;p++)m.push(f(t.materials,this.material[p]));l.material=m}else l.material=f(t.materials,this.material);if(this.children.length>0){l.children=[];for(let m=0;m<this.children.length;m++)l.children.push(this.children[m].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let m=0;m<this.animations.length;m++){const p=this.animations[m];l.animations.push(f(t.animations,p))}}if(i){const m=d(t.geometries),p=d(t.materials),g=d(t.textures),y=d(t.images),_=d(t.shapes),S=d(t.skeletons),T=d(t.animations),b=d(t.nodes);m.length>0&&(s.geometries=m),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),y.length>0&&(s.images=y),_.length>0&&(s.shapes=_),S.length>0&&(s.skeletons=S),T.length>0&&(s.animations=T),b.length>0&&(s.nodes=b)}return s.object=l,s;function d(m){const p=[];for(const g in m){const y=m[g];delete y.metadata,p.push(y)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih=t}}_i.DEFAULT_UP=new pe(0,1,0);class lo extends _i{constructor(){super(),this.isGroup=!0,this.type="Group"}}const YE={type:"move"};class zh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new pe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new pe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new pe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new pe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,f=null,d=null;const m=this._targetRay,p=this._grip,g=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(g&&t.hand){d=!0;for(const L of t.hand.values()){const M=i.getJointPose(L,s),E=this._getHandJoint(g,L);M!==null&&(E.matrix.fromArray(M.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=M.radius),E.visible=M!==null}const y=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],S=y.position.distanceTo(_.position),T=.02,b=.005;g.inputState.pinching&&S>T+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!g.inputState.pinching&&S<=T-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(f=i.getPose(t.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));m!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(m.matrix.fromArray(l.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,l.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(l.linearVelocity)):m.hasLinearVelocity=!1,l.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(l.angularVelocity)):m.hasAngularVelocity=!1,this.dispatchEvent(YE)))}return m!==null&&(m.visible=l!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new lo;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const sS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},qs={h:0,s:0,l:0};function Fh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class wt{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,zt.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=zt.workingColorSpace){return this.r=t,this.g=i,this.b=s,zt.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=zt.workingColorSpace){if(t=UE(t,1),i=Lt(i,0,1),s=Lt(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Fh(d,f,t+1/3),this.g=Fh(d,f,t),this.b=Fh(d,f,t-1/3)}return zt.colorSpaceToWorking(this,l),this}setStyle(t,i=Ni){function s(f){f!==void 0&&parseFloat(f)<1&&mt("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let f;const d=l[1],m=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(m))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(m))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(m))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:mt("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);mt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ni){const s=sS[t.toLowerCase()];return s!==void 0?this.setHex(s,i):mt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=za(t.r),this.g=za(t.g),this.b=za(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ni){return zt.workingToColorSpace(Vn.copy(this),t),Math.round(Lt(Vn.r*255,0,255))*65536+Math.round(Lt(Vn.g*255,0,255))*256+Math.round(Lt(Vn.b*255,0,255))}getHexString(t=Ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=zt.workingColorSpace){zt.workingToColorSpace(Vn.copy(this),i);const s=Vn.r,l=Vn.g,f=Vn.b,d=Math.max(s,l,f),m=Math.min(s,l,f);let p,g;const y=(m+d)/2;if(m===d)p=0,g=0;else{const _=d-m;switch(g=y<=.5?_/(d+m):_/(2-d-m),d){case s:p=(l-f)/_+(l<f?6:0);break;case l:p=(f-s)/_+2;break;case f:p=(s-l)/_+4;break}p/=6}return t.h=p,t.s=g,t.l=y,t}getRGB(t,i=zt.workingColorSpace){return zt.workingToColorSpace(Vn.copy(this),i),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Ni){zt.workingToColorSpace(Vn.copy(this),t);const i=Vn.r,s=Vn.g,l=Vn.b;return t!==Ni?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+i,Gi.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Gi),t.getHSL(qs),Gi.s===0&&(Gi.h=qs.h),qs.s===0&&(qs.h=Gi.h);const s=wh(Gi.h,qs.h,i),l=wh(Gi.s,qs.s,i),f=wh(Gi.l,qs.l,i);return this.setHSL(s,l,f),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,f=t.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new wt;wt.NAMES=sS;class im{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=i}clone(){return new im(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ZE extends _i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bs,this.environmentIntensity=1,this.environmentRotation=new bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ki=new pe,wa=new pe,Bh=new pe,Na=new pe,$r=new pe,eo=new pe,X_=new pe,Hh=new pe,Gh=new pe,kh=new pe,Vh=new ln,jh=new ln,Xh=new ln;class Ms{constructor(t=new pe,i=new pe,s=new pe){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),ki.subVectors(t,i),l.cross(ki);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(t,i,s,l,f){ki.subVectors(l,i),wa.subVectors(s,i),Bh.subVectors(t,i);const d=ki.dot(ki),m=ki.dot(wa),p=ki.dot(Bh),g=wa.dot(wa),y=wa.dot(Bh),_=d*g-m*m;if(_===0)return f.set(0,0,0),null;const S=1/_,T=(g*p-m*y)*S,b=(d*y-m*p)*S;return f.set(1-T-b,b,T)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Na)===null?!1:Na.x>=0&&Na.y>=0&&Na.x+Na.y<=1}static getInterpolation(t,i,s,l,f,d,m,p){return this.getBarycoord(t,i,s,l,Na)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Na.x),p.addScaledVector(d,Na.y),p.addScaledVector(m,Na.z),p)}static getInterpolatedAttribute(t,i,s,l,f,d){return Vh.setScalar(0),jh.setScalar(0),Xh.setScalar(0),Vh.fromBufferAttribute(t,i),jh.fromBufferAttribute(t,s),Xh.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(Vh,f.x),d.addScaledVector(jh,f.y),d.addScaledVector(Xh,f.z),d}static isFrontFacing(t,i,s,l){return ki.subVectors(s,i),wa.subVectors(t,i),ki.cross(wa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),ki.cross(wa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ms.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ms.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,f){return Ms.getInterpolation(t,this.a,this.b,this.c,i,s,l,f)}containsPoint(t){return Ms.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ms.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,f=this.c;let d,m;$r.subVectors(l,s),eo.subVectors(f,s),Hh.subVectors(t,s);const p=$r.dot(Hh),g=eo.dot(Hh);if(p<=0&&g<=0)return i.copy(s);Gh.subVectors(t,l);const y=$r.dot(Gh),_=eo.dot(Gh);if(y>=0&&_<=y)return i.copy(l);const S=p*_-y*g;if(S<=0&&p>=0&&y<=0&&p-y>0)return d=p/(p-y),i.copy(s).addScaledVector($r,d);kh.subVectors(t,f);const T=$r.dot(kh),b=eo.dot(kh);if(b>=0&&T<=b)return i.copy(f);const L=T*g-p*b;if(L<=0&&g>=0&&b<=0)return m=g/(g-b),i.copy(s).addScaledVector(eo,m);const M=y*b-T*_;if(M<=0&&_-y>=0&&T-b>=0)return X_.subVectors(f,l),m=(_-y)/(_-y+(T-b)),i.copy(l).addScaledVector(X_,m);const E=1/(M+L+S);return d=L*E,m=S*E,i.copy(s).addScaledVector($r,d).addScaledVector(eo,m)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Nl{constructor(t=new pe(1/0,1/0,1/0),i=new pe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Vi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Vi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Vi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,m=f.count;d<m;d++)t.isMesh===!0?t.getVertexPosition(d,Vi):Vi.fromBufferAttribute(f,d),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nu.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),nu.copy(s.boundingBox)),nu.applyMatrix4(t.matrixWorld),this.union(nu)}const l=t.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(gl),iu.subVectors(this.max,gl),to.subVectors(t.a,gl),no.subVectors(t.b,gl),io.subVectors(t.c,gl),!Wh(KE,to,no,io,iu)))return!1;gs.subVectors(no,to),xs.subVectors(io,no),Ys.subVectors(to,io);let i=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Ys.z,Ys.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Ys.z,0,-Ys.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Ys.y,Ys.x,0];return Wh(i,to,no,io,iu)?(au.crossVectors(gs,xs),i=[au.x,au.y,au.z],Wh(i,to,no,io,iu)):!1}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Da),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Da=[new pe,new pe,new pe,new pe,new pe,new pe,new pe,new pe],Vi=new pe,nu=new Nl,to=new pe,no=new pe,io=new pe,gs=new pe,xs=new pe,Ys=new pe,gl=new pe,iu=new pe,au=new pe,Zs=new pe,KE=[1,0,0,0,1,0,0,0,1];function Wh(o,t,i,s,l){for(let f=0,d=o.length-3;f<=d;f+=3){Zs.fromArray(o,f);const m=l.x*Math.abs(Zs.x)+l.y*Math.abs(Zs.y)+l.z*Math.abs(Zs.z),p=t.dot(Zs),g=i.dot(Zs),y=s.dot(Zs);if(Math.max(-Math.max(p,g,y),Math.min(p,g,y))>m)return!1}return!0}const En=new pe,su=new Rt;let QE=0;class $s extends ar{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:QE++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=CE,this.updateRanges=[],this.gpuType=ji,this.version=0,this._normalizationScale=t!==void 0?tm(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)su.fromBufferAttribute(this,i),su.applyMatrix3(t),this.setXY(i,su.x,su.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyMatrix3(t),this.setXYZ(i,En.x,En.y,En.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyMatrix4(t),this.setXYZ(i,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyNormalMatrix(t),this.setXYZ(i,En.x,En.y,En.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.transformDirection(t),this.setXYZ(i,En.x,En.y,En.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,f){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),f=this._normalize(f)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=f,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):OE(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):PE(t,this.array)}}class rS extends $s{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class oS extends $s{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Kn extends $s{constructor(t,i,s){super(new Float32Array(t),i,s)}}const JE=new Nl,xl=new pe,qh=new pe;class am{constructor(t=new pe,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):JE.setFromPoints(t).getCenter(s);let l=0;for(let f=0,d=t.length;f<d;f++)l=Math.max(l,s.distanceToSquared(t[f]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xl.subVectors(t,this.center);const i=xl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(xl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xl.copy(t.center).add(qh)),this.expandByPoint(xl.copy(t.center).sub(qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let $E=0;const wi=new pn,Yh=new _i,ao=new pe,gi=new Nl,_l=new Nl,sa=new pe,ru=new pe,ou=new pe;class Ba extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$E++}),this.uuid=wl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wE(t)?oS:rS)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new xt().getNormalMatrix(t);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,i,s){return wi.makeTranslation(t,i,s),this.applyMatrix4(wi),this}scale(t,i,s){return wi.makeScale(t,i,s),this.applyMatrix4(wi),this}lookAt(t){return Yh.lookAt(t),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=t.length;l<f;l++){const d=t[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Kn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const f=t[l];i.setXYZ(l,f.x,f.y,f.z||0)}t.length>i.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new pe(-1/0,-1/0,-1/0),new pe(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];gi.setFromBufferAttribute(f),this.morphTargetsRelative?(ru.addVectors(this.boundingBox.min,gi.min),ou.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(ru),this.boundingBox.expandByPoint(ou)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new am);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new pe,1/0);return}if(t){const s=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),i)for(let f=0,d=i.length;f<d;f++){const m=i[f];_l.setFromBufferAttribute(m),this.morphTargetsRelative?(ru.addVectors(gi.min,_l.min),ou.addVectors(gi.max,_l.max),gi.expandByPoint(ru),gi.expandByPoint(ou)):(gi.expandByPoint(_l.min),gi.expandByPoint(_l.max))}gi.getCenter(s);let l=0;for(let f=0,d=t.count;f<d;f++)sa.fromBufferAttribute(t,f),l=Math.max(l,s.distanceToSquared(sa));if(i)for(let f=0,d=i.length;f<d;f++){const m=i[f],p=this.morphTargetsRelative;for(let g=0,y=m.count;g<y;g++)sa.fromBufferAttribute(m,g),p&&(ao.fromBufferAttribute(t,g),sa.add(ao)),l=Math.max(l,s.distanceToSquared(sa))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new $s(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const m=[],p=[],g=new Uint8Array(s.count);for(let k=0;k<s.count;k++)m[k]=new pe,p[k]=new pe;const y=new pe,_=new pe,S=new pe,T=new Rt,b=new Rt,L=new Rt,M=new pe,E=new pe;function N(k,F,Y){g[k]=g[F]=g[Y]=1,y.fromBufferAttribute(s,k),_.fromBufferAttribute(s,F),S.fromBufferAttribute(s,Y),T.fromBufferAttribute(f,k),b.fromBufferAttribute(f,F),L.fromBufferAttribute(f,Y),_.sub(y),S.sub(y),b.sub(T),L.sub(T);const Z=1/(b.x*L.y-L.x*b.y);isFinite(Z)&&(M.copy(_).multiplyScalar(L.y).addScaledVector(S,-b.y).multiplyScalar(Z),E.copy(S).multiplyScalar(b.x).addScaledVector(_,-L.x).multiplyScalar(Z),m[k].add(M),m[F].add(M),m[Y].add(M),p[k].add(E),p[F].add(E),p[Y].add(E))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let k=0,F=B.length;k<F;++k){const Y=B[k],Z=Y.start,V=Y.count;for(let ne=Z,te=Math.min(t.count,Z+V);ne<te;ne+=3)N(t.getX(ne+0),t.getX(ne+1),t.getX(ne+2))}const U=new pe,P=new pe,O=new pe,v=new pe;function w(k){O.fromBufferAttribute(l,k),v.copy(O);const F=m[k];U.copy(F),U.sub(O.multiplyScalar(O.dot(F))).normalize(),U.lengthSq()===0&&(Math.abs(v.x)<.9?U.set(1,0,0):U.set(0,1,0),U.crossVectors(v,U).normalize()),P.crossVectors(v,F);const Z=P.dot(p[k])<0?-1:1;d.setXYZW(k,U.x,U.y,U.z,Z)}for(let k=0,F=s.count;k<F;++k)g[k]&&w(k);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new $s(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,T=s.count;S<T;S++)s.setXYZ(S,0,0,0);const l=new pe,f=new pe,d=new pe,m=new pe,p=new pe,g=new pe,y=new pe,_=new pe;if(t)for(let S=0,T=t.count;S<T;S+=3){const b=t.getX(S+0),L=t.getX(S+1),M=t.getX(S+2);l.fromBufferAttribute(i,b),f.fromBufferAttribute(i,L),d.fromBufferAttribute(i,M),y.subVectors(d,f),_.subVectors(l,f),y.cross(_),m.fromBufferAttribute(s,b),p.fromBufferAttribute(s,L),g.fromBufferAttribute(s,M),m.add(y),p.add(y),g.add(y),s.setXYZ(b,m.x,m.y,m.z),s.setXYZ(L,p.x,p.y,p.z),s.setXYZ(M,g.x,g.y,g.z)}else for(let S=0,T=i.count;S<T;S+=3)l.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),d.fromBufferAttribute(i,S+2),y.subVectors(d,f),_.subVectors(l,f),y.cross(_),s.setXYZ(S+0,y.x,y.y,y.z),s.setXYZ(S+1,y.x,y.y,y.z),s.setXYZ(S+2,y.x,y.y,y.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)sa.fromBufferAttribute(t,i),sa.normalize(),t.setXYZ(i,sa.x,sa.y,sa.z)}toNonIndexed(){function t(m,p){const g=m.array,y=m.itemSize,_=m.normalized,S=new g.constructor(p.length*y);let T=0,b=0;for(let L=0,M=p.length;L<M;L++){m.isInterleavedBufferAttribute?T=p[L]*m.data.stride+m.offset:T=p[L]*y;for(let E=0;E<y;E++)S[b++]=g[T++]}return new $s(S,y,_)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ba,s=this.index.array,l=this.attributes;for(const m in l){const p=l[m],g=t(p,s);i.setAttribute(m,g)}const f=this.morphAttributes;for(const m in f){const p=[],g=f[m];for(let y=0,_=g.length;y<_;y++){const S=g[y],T=t(S,s);p.push(T)}i.morphAttributes[m]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let m=0,p=d.length;m<p;m++){const g=d[m];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(t[g]=p[g]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];t.data.attributes[p]=g.toJSON(t.data)}const l={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],y=[];for(let _=0,S=g.length;_<S;_++){const T=g[_];y.push(T.toJSON(t.data))}y.length>0&&(l[p]=y,f=!0)}f&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const m=this.boundingSphere;return m!==null&&(t.data.boundingSphere=m.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const g in l){const y=l[g];this.setAttribute(g,y.clone(i))}const f=t.morphAttributes;for(const g in f){const y=[],_=f[g];for(let S=0,T=_.length;S<T;S++)y.push(_[S].clone(i));this.morphAttributes[g]=y}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let g=0,y=d.length;g<y;g++){const _=d[g];this.addGroup(_.start,_.count,_.materialIndex)}const m=t.boundingBox;m!==null&&(this.boundingBox=m.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zh=new pe,eb=new pe,tb=new xt;class Ss{constructor(t=new pe(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Zh.subVectors(s,i).cross(eb.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(Zh),f=this.normal.dot(l);if(f===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/f;return s===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||tb.getNormalMatrix(t),l=this.coplanarPoint(Zh).applyMatrix4(t),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let nb=0;class Dl extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=wl(),this.name="",this.type="Material",this.blending=El,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iv,this.blendDst=zv,this.blendEquation=oo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ME,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rh,this.stencilZFail=Rh,this.stencilZPass=Rh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){mt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){mt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const d=[];for(const m in f){const p=f[m];delete p.metadata,d.push(p)}return d}if(i){const f=l(t.textures),d=l(t.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new Ss().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Rt().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const La=new pe,Kh=new pe,lu=new pe,cu=new pe;class ib{constructor(t=new pe,i=new pe(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,La)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=La.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(La.copy(this.origin).addScaledVector(this.direction,i),La.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Kh.copy(t).add(i).multiplyScalar(.5),lu.copy(i).sub(t).normalize(),cu.copy(this.origin).sub(Kh);const f=t.distanceTo(i)*.5,d=-this.direction.dot(lu),m=cu.dot(this.direction),p=-cu.dot(lu),g=cu.lengthSq(),y=Math.abs(1-d*d);let _,S,T,b;if(y>0)if(_=d*p-m,S=d*m-p,b=f*y,_>=0)if(S>=-b)if(S<=b){const L=1/y;_*=L,S*=L,T=_*(_+d*S+2*m)+S*(d*_+S+2*p)+g}else S=f,_=Math.max(0,-(d*S+m)),T=-_*_+S*(S+2*p)+g;else S=-f,_=Math.max(0,-(d*S+m)),T=-_*_+S*(S+2*p)+g;else S<=-b?(_=Math.max(0,-(-d*f+m)),S=_>0?-f:Math.min(Math.max(-f,-p),f),T=-_*_+S*(S+2*p)+g):S<=b?(_=0,S=Math.min(Math.max(-f,-p),f),T=S*(S+2*p)+g):(_=Math.max(0,-(d*f+m)),S=_>0?f:Math.min(Math.max(-f,-p),f),T=-_*_+S*(S+2*p)+g);else S=d>0?-f:f,_=Math.max(0,-(d*S+m)),T=-_*_+S*(S+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Kh).addScaledVector(lu,S),T}intersectSphere(t,i){if(t.radius<0)return null;La.subVectors(t.center,this.origin);const s=La.dot(this.direction),l=La.dot(La)-s*s,f=t.radius*t.radius;if(l>f)return null;const d=Math.sqrt(f-l),m=s-d,p=s+d;return p<0?null:m<0?this.at(p,i):this.at(m,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,f,d,m,p;const g=1/this.direction.x,y=1/this.direction.y,_=1/this.direction.z,S=this.origin;return g>=0?(s=(t.min.x-S.x)*g,l=(t.max.x-S.x)*g):(s=(t.max.x-S.x)*g,l=(t.min.x-S.x)*g),y>=0?(f=(t.min.y-S.y)*y,d=(t.max.y-S.y)*y):(f=(t.max.y-S.y)*y,d=(t.min.y-S.y)*y),s>d||f>l||((f>s||isNaN(s))&&(s=f),(d<l||isNaN(l))&&(l=d),_>=0?(m=(t.min.z-S.z)*_,p=(t.max.z-S.z)*_):(m=(t.max.z-S.z)*_,p=(t.min.z-S.z)*_),s>p||m>l)||((m>s||s!==s)&&(s=m),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,La)!==null}intersectTriangle(t,i,s,l,f){const d=this.origin,m=this.direction,p=m.x,g=m.y,y=m.z,_=t.x-d.x,S=t.y-d.y,T=t.z-d.z,b=i.x-d.x,L=i.y-d.y,M=i.z-d.z,E=s.x-d.x,N=s.y-d.y,B=s.z-d.z,U=Math.abs(p),P=Math.abs(g),O=Math.abs(y);let v,w,k,F,Y,Z,V,ne,te,j,G,ae;if(U>=P&&U>=O?(k=p,Z=_,te=b,ae=E,p>=0?(v=g,w=y,F=S,Y=T,V=L,ne=M,j=N,G=B):(v=y,w=g,F=T,Y=S,V=M,ne=L,j=B,G=N)):P>=O?(k=g,Z=S,te=L,ae=N,g>=0?(v=y,w=p,F=T,Y=_,V=M,ne=b,j=B,G=E):(v=p,w=y,F=_,Y=T,V=b,ne=M,j=E,G=B)):(k=y,Z=T,te=M,ae=B,y>=0?(v=p,w=g,F=_,Y=S,V=b,ne=L,j=E,G=N):(v=g,w=p,F=S,Y=_,V=L,ne=b,j=N,G=E)),k===0)return null;const ie=v/k,ue=w/k,we=1/k,Ne=F-ie*Z,Fe=Y-ue*Z,D=V-ie*te,K=ne-ue*te,J=j-ie*ae,he=G-ue*ae,fe=J*K-he*D,be=Ne*he-Fe*J,We=D*Fe-K*Ne;if(l){if(fe<0||be<0||We<0)return null}else if((fe<0||be<0||We<0)&&(fe>0||be>0||We>0))return null;const ye=fe+be+We;if(ye===0)return null;const De=we*(fe*Z+be*te+We*ae);return(ye>0?De<0:De>0)?null:this.at(De/ye,f)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ab extends Dl{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=Fv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const W_=new pn,Ks=new ib,uu=new am,q_=new pe,fu=new pe,du=new pe,hu=new pe,Y_=new pe,Z_=new pe,K_=new pe,pu=new Rt,mu=new Rt,gu=new Rt,Qh=new ln,xu=new ln,Q_=new pe,_u=new pe;class An extends _i{constructor(t=new Ba,i=new ab){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const m=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[m]=f}}}}getVertexPosition(t,i){return this.getVertexAttribute("position",t,i)}getVertexAttribute(t,i,s){const l=this.geometry,f=l.attributes[t],d=l.morphAttributes[t],m=l.morphTargetsRelative;s.fromBufferAttribute(f,i);const p=this.morphTargetInfluences;if(d&&p){xu.setScalar(0);for(let g=0,y=d.length;g<y;g++){const _=p[g];_!==0&&(Qh.fromBufferAttribute(d[g],i),m?xu.addScaledVector(Qh,_):xu.addScaledVector(Qh.sub(s),_))}s.add(xu)}return s}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),uu.copy(s.boundingSphere),uu.applyMatrix4(f),Ks.copy(t.ray).recast(t.near),!(uu.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(uu,q_)===null||Ks.origin.distanceToSquared(q_)>(t.far-t.near)**2))&&(W_.copy(f).invert(),Ks.copy(t.ray).applyMatrix4(W_),!(s.boundingBox!==null&&Ks.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Ks)))}_computeIntersections(t,i,s){let l;const f=this.geometry,d=this.material,m=f.index,p=f.attributes.position,g=f.attributes.uv,y=f.attributes.uv1,_=f.attributes.normal,S=f.groups,T=f.drawRange;if(m!==null)if(Array.isArray(d))for(let b=0,L=S.length;b<L;b++){const M=S[b],E=d[M.materialIndex],N=Math.max(M.start,T.start),B=Math.min(m.count,Math.min(M.start+M.count,T.start+T.count));for(let U=N,P=B;U<P;U+=3){const O=m.getX(U),v=m.getX(U+1),w=m.getX(U+2);l=vu(this,E,t,s,g,y,_,O,v,w),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,T.start),L=Math.min(m.count,T.start+T.count);for(let M=b,E=L;M<E;M+=3){const N=m.getX(M),B=m.getX(M+1),U=m.getX(M+2);l=vu(this,d,t,s,g,y,_,N,B,U),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,L=S.length;b<L;b++){const M=S[b],E=d[M.materialIndex],N=Math.max(M.start,T.start),B=Math.min(p.count,Math.min(M.start+M.count,T.start+T.count));for(let U=N,P=B;U<P;U+=3){const O=U,v=U+1,w=U+2;l=vu(this,E,t,s,g,y,_,O,v,w),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,T.start),L=Math.min(p.count,T.start+T.count);for(let M=b,E=L;M<E;M+=3){const N=M,B=M+1,U=M+2;l=vu(this,d,t,s,g,y,_,N,B,U),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function sb(o,t,i,s,l,f,d,m){let p;if(t.side===si?p=s.intersectTriangle(d,f,l,!0,m):p=s.intersectTriangle(l,f,d,t.side===er,m),p===null)return null;_u.copy(m),_u.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(_u);return g<i.near||g>i.far?null:{distance:g,point:_u.clone(),object:o}}function vu(o,t,i,s,l,f,d,m,p,g){o.getVertexAttribute("position",m,fu),o.getVertexAttribute("position",p,du),o.getVertexAttribute("position",g,hu);const y=sb(o,t,i,s,fu,du,hu,Q_);if(y){const _=new pe;Ms.getBarycoord(Q_,fu,du,hu,_),l&&(o.getVertexAttribute("uv",m,pu),o.getVertexAttribute("uv",p,mu),o.getVertexAttribute("uv",g,gu),y.uv=new Rt().addScaledVector(pu,_.x).addScaledVector(mu,_.y).addScaledVector(gu,_.z)),f&&(o.getVertexAttribute("uv1",m,pu),o.getVertexAttribute("uv1",p,mu),o.getVertexAttribute("uv1",g,gu),y.uv1=new Rt().addScaledVector(pu,_.x).addScaledVector(mu,_.y).addScaledVector(gu,_.z)),d&&(o.getVertexAttribute("normal",m,Y_),o.getVertexAttribute("normal",p,Z_),o.getVertexAttribute("normal",g,K_),y.normal=new pe().addScaledVector(Y_,_.x).addScaledVector(Z_,_.y).addScaledVector(K_,_.z),y.normal.dot(s.direction)>0&&y.normal.multiplyScalar(-1));const S={a:m,b:p,c:g,normal:new pe,materialIndex:0};Ms.getNormal(fu,du,hu,S.normal),y.face=S,y.barycoord=_}return y}class rb extends jn{constructor(t=null,i=1,s=1,l,f,d,m,p,g=xn,y=xn,_,S){super(null,d,m,p,g,y,l,f,_,S),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qs=new am,ob=new Rt(.5,.5),Su=new pe;class Cl{constructor(t=new Ss,i=new Ss,s=new Ss,l=new Ss,f=new Ss,d=new Ss){this.planes=[t,i,s,l,f,d]}set(t,i,s,l,f,d){const m=this.planes;return m[0].copy(t),m[1].copy(i),m[2].copy(s),m[3].copy(l),m[4].copy(f),m[5].copy(d),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Xi,s=!1){const l=this.planes,f=t.elements,d=f[0],m=f[1],p=f[2],g=f[3],y=f[4],_=f[5],S=f[6],T=f[7],b=f[8],L=f[9],M=f[10],E=f[11],N=f[12],B=f[13],U=f[14],P=f[15];if(l[0].setComponents(g-d,T-y,E-b,P-N).normalize(),l[1].setComponents(g+d,T+y,E+b,P+N).normalize(),l[2].setComponents(g+m,T+_,E+L,P+B).normalize(),l[3].setComponents(g-m,T-_,E-L,P-B).normalize(),s)l[4].setComponents(p,S,M,U).normalize(),l[5].setComponents(g-p,T-S,E-M,P-U).normalize();else if(l[4].setComponents(g-p,T-S,E-M,P-U).normalize(),i===Xi)l[5].setComponents(g+p,T+S,E+M,P+U).normalize();else if(i===Rl)l[5].setComponents(p,S,M,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);const i=ob.distanceTo(t.center);return Qs.radius=.7071067811865476+i,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Su.x=l.normal.x>0?t.max.x:t.min.x,Su.y=l.normal.y>0?t.max.y:t.min.y,Su.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Su)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const J_=new pn;class sm{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const f=i[l];J_.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[l]===void 0&&(s[l]=new Cl),s[l].setFromProjectionMatrix(J_,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Cl),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new sm().copy(this)}}class lS extends jn{constructor(t=[],i=Es,s,l,f,d,m,p,g,y){super(t,i,s,l,f,d,m,p,g,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cS extends jn{constructor(t,i,s,l,f,d,m,p,g){super(t,i,s,l,f,d,m,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class po extends jn{constructor(t,i,s=fa,l,f,d,m=xn,p=xn,g,y=Fa,_=1){if(y!==Fa&&y!==Oa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:t,height:i,depth:_};super(S,l,f,d,m,p,y,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class uS extends po{constructor(t,i=fa,s=Es,l,f,d=xn,m=xn,p,g=Fa){const y={width:t,height:t,depth:1},_=[y,y,y,y,y,y];super(t,t,i,s,l,f,d,m,p,g),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class fS extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ii extends Ba{constructor(t=1,i=1,s=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:d};const m=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const p=[],g=[],y=[],_=[];let S=0,T=0;b("z","y","x",-1,-1,s,i,t,d,f,0),b("z","y","x",1,-1,s,i,-t,d,f,1),b("x","z","y",1,1,t,s,i,l,d,2),b("x","z","y",1,-1,t,s,-i,l,d,3),b("x","y","z",1,-1,t,i,s,l,f,4),b("x","y","z",-1,-1,t,i,-s,l,f,5),this.setIndex(p),this.setAttribute("position",new Kn(g,3)),this.setAttribute("normal",new Kn(y,3)),this.setAttribute("uv",new Kn(_,2));function b(L,M,E,N,B,U,P,O,v,w,k){const F=U/v,Y=P/w,Z=U/2,V=P/2,ne=O/2,te=v+1,j=w+1;let G=0,ae=0;const ie=new pe;for(let ue=0;ue<j;ue++){const we=ue*Y-V;for(let Ne=0;Ne<te;Ne++){const Fe=Ne*F-Z;ie[L]=Fe*N,ie[M]=we*B,ie[E]=ne,g.push(ie.x,ie.y,ie.z),ie[L]=0,ie[M]=0,ie[E]=O>0?1:-1,y.push(ie.x,ie.y,ie.z),_.push(Ne/v),_.push(1-ue/w),G+=1}}for(let ue=0;ue<w;ue++)for(let we=0;we<v;we++){const Ne=S+we+te*ue,Fe=S+we+te*(ue+1),D=S+(we+1)+te*(ue+1),K=S+(we+1)+te*ue;p.push(Ne,Fe,K),p.push(Fe,D,K),ae+=6}m.addGroup(T,ae,k),T+=ae,S+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ii(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ku extends Ba{constructor(t=1,i=1,s=1,l=32,f=1,d=!1,m=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:f,openEnded:d,thetaStart:m,thetaLength:p};const g=this;l=Math.floor(l),f=Math.floor(f);const y=[],_=[],S=[],T=[];let b=0;const L=[],M=s/2;let E=0;N(),d===!1&&(t>0&&B(!0),i>0&&B(!1)),this.setIndex(y),this.setAttribute("position",new Kn(_,3)),this.setAttribute("normal",new Kn(S,3)),this.setAttribute("uv",new Kn(T,2));function N(){const U=new pe,P=new pe;let O=0;const v=(i-t)/s;for(let w=0;w<=f;w++){const k=[],F=w/f,Y=F*(i-t)+t;for(let Z=0;Z<=l;Z++){const V=Z/l,ne=V*p+m,te=Math.sin(ne),j=Math.cos(ne);P.x=Y*te,P.y=-F*s+M,P.z=Y*j,_.push(P.x,P.y,P.z),U.set(te,v,j).normalize(),S.push(U.x,U.y,U.z),T.push(V,1-F),k.push(b++)}L.push(k)}for(let w=0;w<l;w++)for(let k=0;k<f;k++){const F=L[k][w],Y=L[k+1][w],Z=L[k+1][w+1],V=L[k][w+1];(t>0||k!==0)&&(y.push(F,Y,V),O+=3),(i>0||k!==f-1)&&(y.push(Y,Z,V),O+=3)}g.addGroup(E,O,0),E+=O}function B(U){const P=b,O=new Rt,v=new pe;let w=0;const k=U===!0?t:i,F=U===!0?1:-1;for(let Z=1;Z<=l;Z++)_.push(0,M*F,0),S.push(0,F,0),T.push(.5,.5),b++;const Y=b;for(let Z=0;Z<=l;Z++){const ne=Z/l*p+m,te=Math.cos(ne),j=Math.sin(ne);v.x=k*j,v.y=M*F,v.z=k*te,_.push(v.x,v.y,v.z),S.push(0,F,0),O.x=te*.5+.5,O.y=j*.5*F+.5,T.push(O.x,O.y),b++}for(let Z=0;Z<l;Z++){const V=P+Z,ne=Y+Z;U===!0?y.push(ne,ne+1,V):y.push(ne+1,ne,V),w+=3}g.addGroup(E,w,U===!0?1:2),E+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ku(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wu extends Ba{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const f=t/2,d=i/2,m=Math.floor(s),p=Math.floor(l),g=m+1,y=p+1,_=t/m,S=i/p,T=[],b=[],L=[],M=[];for(let E=0;E<y;E++){const N=E*S-d;for(let B=0;B<g;B++){const U=B*_-f;b.push(U,-N,0),L.push(0,0,1),M.push(B/m),M.push(1-E/p)}}for(let E=0;E<p;E++)for(let N=0;N<m;N++){const B=N+g*E,U=N+g*(E+1),P=N+1+g*(E+1),O=N+1+g*E;T.push(B,U,O),T.push(U,P,O)}this.setIndex(T),this.setAttribute("position",new Kn(b,3)),this.setAttribute("normal",new Kn(L,3)),this.setAttribute("uv",new Kn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wu(t.width,t.height,t.widthSegments,t.heightSegments)}}class rm extends Ba{constructor(t=1,i=32,s=16,l=0,f=Math.PI*2,d=0,m=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:f,thetaStart:d,thetaLength:m},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(d+m,Math.PI);let g=0;const y=[],_=new pe,S=new pe,T=[],b=[],L=[],M=[];for(let E=0;E<=s;E++){const N=[],B=E/s,U=d+B*m,P=t*Math.cos(U),O=Math.sqrt(t*t-P*P);let v=0;E===0&&d===0?v=.5/i:E===s&&p===Math.PI&&(v=-.5/i);for(let w=0;w<=i;w++){const k=w/i,F=l+k*f;_.x=-O*Math.cos(F),_.y=P,_.z=O*Math.sin(F),b.push(_.x,_.y,_.z),S.copy(_).normalize(),L.push(S.x,S.y,S.z),M.push(k+v,1-B),N.push(g++)}y.push(N)}for(let E=0;E<s;E++)for(let N=0;N<i;N++){const B=y[E][N+1],U=y[E][N],P=y[E+1][N],O=y[E+1][N+1];(E!==0||d>0)&&T.push(B,U,O),(E!==s-1||p<Math.PI)&&T.push(U,P,O)}this.setIndex(T),this.setAttribute("position",new Kn(b,3)),this.setAttribute("normal",new Kn(L,3)),this.setAttribute("uv",new Kn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function mo(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if($_(l))l.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if($_(l[0])){const f=[];for(let d=0,m=l.length;d<m;d++)f[d]=l[d].clone();t[i][s]=f}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Zn(o){const t={};for(let i=0;i<o.length;i++){const s=mo(o[i]);for(const l in s)t[l]=s[l]}return t}function $_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function lb(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function dS(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:zt.workingColorSpace}const cb={clone:mo,merge:Zn};var ub=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ir extends Dl{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ub,this.fragmentShader=fb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mo(t.uniforms),this.uniformsGroups=lb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new wt().setHex(l.value);break;case"v2":this.uniforms[s].value=new Rt().fromArray(l.value);break;case"v3":this.uniforms[s].value=new pe().fromArray(l.value);break;case"v4":this.uniforms[s].value=new ln().fromArray(l.value);break;case"m3":this.uniforms[s].value=new xt().fromArray(l.value);break;case"m4":this.uniforms[s].value=new pn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class db extends ir{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class yl extends Dl{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kp,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jh extends yl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class hb extends Dl{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=SE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pb extends Dl{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class om extends _i{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class mb extends om{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const $h=new pn,ev=new pe,tv=new pe;class hS{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new pn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cl,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;ev.setFromMatrixPosition(t.matrixWorld),i.position.copy(ev),tv.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(tv),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){$h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix($h,t.coordinateSystem,t.reversedDepth);const f=this._frameExtents,d=l?l.z/f.x:1,m=l?l.w/f.y:1,p=l?l.x/f.x:0,g=l?l.y/f.y:0;t.coordinateSystem===Rl||t.reversedDepth?i.set(.5*d,0,0,.5*d+p,0,.5*m,0,.5*m+g,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+p,0,.5*m,0,.5*m+g,0,0,.5,.5,0,0,0,1),i.multiply($h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yu=new pe,Mu=new go,ra=new pe;class pS extends _i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pn,this.projectionMatrix=new pn,this.projectionMatrixInverse=new pn,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yu,Mu,ra),ra.x===1&&ra.y===1&&ra.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yu,Mu,ra.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){const l=super.updateWorldMatrix(t,i,s);return this.matrixWorld.decompose(yu,Mu,ra),ra.x===1&&ra.y===1&&ra.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yu,Mu,ra.set(1,1,1)).invert(),l}clone(){return new this.constructor().copy(this)}}const _s=new pe,nv=new Rt,iv=new Rt;class Di extends pS{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Vp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ch*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vp*2*Math.atan(Math.tan(Ch*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,i){return this.getViewBounds(t,nv,iv),i.subVectors(iv,nv)}setViewOffset(t,i,s,l,f,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Ch*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,g=d.fullHeight;f+=d.offsetX*l/p,i-=d.offsetY*s/g,l*=d.width/p,s*=d.height/g}const m=this.filmOffset;m!==0&&(f+=t*m/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class gb extends hS{constructor(){super(new Di(90,1,.5,500)),this.isPointLightShadow=!0}}class av extends om{constructor(t,i,s=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new gb}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class mS extends pS{constructor(t=-1,i=1,s=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-t,d=s+t,m=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,d=f+g*this.view.width,m-=y*this.view.offsetY,p=m-y*this.view.height}this.projectionMatrix.makeOrthographic(f,d,m,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class xb extends hS{constructor(){super(new mS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _b extends om{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.target=new _i,this.shadow=new xb}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const so=-90,ro=1;class lm extends _i{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Di(so,ro,t,i);l.layers=this.layers,this.add(l);const f=new Di(so,ro,t,i);f.layers=this.layers,this.add(f);const d=new Di(so,ro,t,i);d.layers=this.layers,this.add(d);const m=new Di(so,ro,t,i);m.layers=this.layers,this.add(m);const p=new Di(so,ro,t,i);p.layers=this.layers,this.add(p);const g=new Di(so,ro,t,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,f,d,m,p]=i;for(const g of i)this.remove(g);if(t===Xi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),m.up.set(0,1,0),m.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Rl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),m.up.set(0,-1,0),m.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const g of i)this.add(g),g.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[f,d,m,p,g,y]=this.children,_=t.getRenderTarget(),S=t.getActiveCubeFace(),T=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const L=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,f),t.setRenderTarget(s,1,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,2,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),t.setRenderTarget(s,3,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,g),s.texture.mipmapsAutoUpdate=L,t.setRenderTarget(s,5,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,y),t.setRenderTarget(_,S,T),t.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class vb extends Di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Sb{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,mt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}function sv(o,t,i,s){const l=yb(s);switch(i){case Kv:return o*t;case Jv:return o*t/l.components*l.byteLength;case Jp:return o*t/l.components*l.byteLength;case nr:return o*t*2/l.components*l.byteLength;case $p:return o*t*2/l.components*l.byteLength;case Qv:return o*t*3/l.components*l.byteLength;case ca:return o*t*4/l.components*l.byteLength;case em:return o*t*4/l.components*l.byteLength;case Nu:case Du:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Lu:case Uu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case hp:case mp:return Math.max(o,16)*Math.max(t,8)/4;case dp:case pp:return Math.max(o,8)*Math.max(t,8)/2;case gp:case xp:case vp:case Sp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case _p:case zu:case yp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Mp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Ep:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case bp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Ap:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case wp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Up:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Op:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Pp:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Ip:case zp:case Fp:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Bp:case Hp:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Fu:case Gp:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function yb(o){switch(o){case xi:case Wv:return{byteLength:1,components:1};case Al:case qv:case da:return{byteLength:2,components:1};case Kp:case Qp:return{byteLength:2,components:4};case fa:case Zp:case ji:return{byteLength:4,components:1};case Yv:case Zv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qp}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gS(){let o=null,t=!1,i=null,s=null;function l(f,d){s=o.requestAnimationFrame(l),i(f,d)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Mb(o){const t=new WeakMap;function i(p,g){const y=p.array,_=p.usage,S=y.byteLength,T=o.createBuffer();o.bindBuffer(g,T),o.bufferData(g,y,_),p.onUploadCallback();let b;if(y instanceof Float32Array)b=o.FLOAT;else if(typeof Float16Array<"u"&&y instanceof Float16Array)b=o.HALF_FLOAT;else if(y instanceof Uint16Array)b=o.UNSIGNED_SHORT;else if(y instanceof Int16Array)b=o.SHORT;else if(y instanceof Uint32Array)b=o.UNSIGNED_INT;else if(y instanceof Int32Array)b=o.INT;else if(y instanceof Int8Array)b=o.BYTE;else if(y instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(y instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+y);return{buffer:T,type:b,bytesPerElement:y.BYTES_PER_ELEMENT,version:p.version,size:S}}function s(p,g,y){const _=g.array,S=g.updateRanges;if(o.bindBuffer(y,p),S.length===0)o.bufferSubData(y,0,_);else{S.sort(l);let T=0;for(let b=1;b<S.length;b++){const L=S[T],M=S[b];M.start<=L.start+L.count+1?L.count=Math.max(L.count,M.start+M.count-L.start):(++T,S[T]=M)}S.length=T+1;for(let b=0,L=S.length;b<L;b++){const M=S[b];o.bufferSubData(y,M.start*_.BYTES_PER_ELEMENT,_,M.start,M.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(p,g){return p.start-g.start}function f(p){return p.isInterleavedBufferAttribute&&(p=p.data),t.get(p)}function d(p){p.isInterleavedBufferAttribute&&(p=p.data);const g=t.get(p);g&&(o.deleteBuffer(g.buffer),t.delete(p))}function m(p,g){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const _=t.get(p);(!_||_.version<p.version)&&t.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const y=t.get(p);if(y===void 0)t.set(p,i(p,g));else if(y.version<p.version){if(y.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(y.buffer,p,g),y.version=p.version}}return{get:f,remove:d,update:m}}var Eb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bb=`#ifdef USE_ALPHAHASH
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
#endif`,Tb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ab=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Nb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Db=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Lb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ub=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ob=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ib=`#ifdef USE_IRIDESCENCE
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
#endif`,zb=`#ifdef USE_BUMPMAP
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
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Wb=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,qb=`vec3 transformedNormal = objectNormal;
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
#endif`,Yb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jb="gl_FragColor = linearToOutputTexel( gl_FragColor );",$b=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,tT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nT=`#ifdef USE_ENVMAP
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
#endif`,iT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,aT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,uT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,pT=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,mT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_T=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,ST=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,yT=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,MT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ET=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,TT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,AT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,NT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,DT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LT=`#if defined( USE_POINTS_UV )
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
#endif`,UT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,PT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FT=`#ifdef USE_MORPHTARGETS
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
#endif`,BT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,GT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,XT=`#ifdef USE_NORMALMAP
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
#endif`,WT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ZT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,QT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,JT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$T=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,s2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,r2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,o2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,l2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c2=`#ifdef USE_SKINNING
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
#endif`,u2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f2=`#ifdef USE_SKINNING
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
#endif`,d2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g2=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,x2=`#ifdef USE_TRANSMISSION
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
#endif`,_2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,v2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,y2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E2=`uniform sampler2D t2D;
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
}`,b2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C2=`#include <common>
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
}`,w2=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,N2=`#define DISTANCE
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
}`,D2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O2=`uniform float scale;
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
}`,P2=`uniform vec3 diffuse;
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
}`,I2=`#include <common>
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
}`,z2=`uniform vec3 diffuse;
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
}`,F2=`#define LAMBERT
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
}`,B2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,H2=`#define MATCAP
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
}`,G2=`#define MATCAP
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
}`,k2=`#define NORMAL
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
}`,V2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,j2=`#define PHONG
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
}`,X2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,W2=`#define STANDARD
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
}`,q2=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Y2=`#define TOON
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
}`,Z2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,K2=`uniform float size;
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
}`,Q2=`uniform vec3 diffuse;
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
}`,J2=`#include <common>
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
}`,$2=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,eA=`uniform float rotation;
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
}`,tA=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Eb,alphahash_pars_fragment:bb,alphamap_fragment:Tb,alphamap_pars_fragment:Ab,alphatest_fragment:Rb,alphatest_pars_fragment:Cb,aomap_fragment:wb,aomap_pars_fragment:Nb,batching_pars_vertex:Db,batching_vertex:Lb,begin_vertex:Ub,beginnormal_vertex:Ob,bsdfs:Pb,iridescence_fragment:Ib,bumpmap_pars_fragment:zb,clipping_planes_fragment:Fb,clipping_planes_pars_fragment:Bb,clipping_planes_pars_vertex:Hb,clipping_planes_vertex:Gb,color_fragment:kb,color_pars_fragment:Vb,color_pars_vertex:jb,color_vertex:Xb,common:Wb,defaultnormal_vertex:qb,displacementmap_pars_vertex:Yb,displacementmap_vertex:Zb,emissivemap_fragment:Kb,emissivemap_pars_fragment:Qb,colorspace_fragment:Jb,colorspace_pars_fragment:$b,envmap_fragment:eT,envmap_common_pars_fragment:tT,envmap_pars_fragment:nT,envmap_pars_vertex:iT,envmap_physical_pars_fragment:pT,envmap_vertex:aT,fog_vertex:sT,fog_pars_vertex:rT,fog_fragment:oT,fog_pars_fragment:lT,gradientmap_pars_fragment:cT,lightmap_pars_fragment:uT,lights_lambert_fragment:fT,lights_lambert_pars_fragment:dT,lights_pars_begin:hT,lights_toon_fragment:mT,lights_toon_pars_fragment:gT,lights_phong_fragment:xT,lights_phong_pars_fragment:_T,lights_physical_fragment:vT,lights_physical_pars_fragment:ST,lights_fragment_begin:yT,lights_fragment_maps:MT,lights_fragment_end:ET,lightprobes_pars_fragment:bT,logdepthbuf_fragment:TT,logdepthbuf_pars_fragment:AT,logdepthbuf_pars_vertex:RT,logdepthbuf_vertex:CT,map_fragment:wT,map_pars_fragment:NT,map_particle_fragment:DT,map_particle_pars_fragment:LT,metalnessmap_fragment:UT,metalnessmap_pars_fragment:OT,morphinstance_vertex:PT,morphcolor_vertex:IT,morphnormal_vertex:zT,morphtarget_pars_vertex:FT,morphtarget_vertex:BT,normal_fragment_begin:HT,normal_fragment_maps:GT,normal_pars_fragment:kT,normal_pars_vertex:VT,normal_vertex:jT,normalmap_pars_fragment:XT,clearcoat_normal_fragment_begin:WT,clearcoat_normal_fragment_maps:qT,clearcoat_pars_fragment:YT,iridescence_pars_fragment:ZT,opaque_fragment:KT,packing:QT,premultiplied_alpha_fragment:JT,project_vertex:$T,dithering_fragment:e2,dithering_pars_fragment:t2,roughnessmap_fragment:n2,roughnessmap_pars_fragment:i2,shadowmap_pars_fragment:a2,shadowmap_pars_vertex:s2,shadowmap_vertex:r2,shadowmask_pars_fragment:o2,skinbase_vertex:l2,skinning_pars_vertex:c2,skinning_vertex:u2,skinnormal_vertex:f2,specularmap_fragment:d2,specularmap_pars_fragment:h2,tonemapping_fragment:p2,tonemapping_pars_fragment:m2,transmission_fragment:g2,transmission_pars_fragment:x2,uv_pars_fragment:_2,uv_pars_vertex:v2,uv_vertex:S2,worldpos_vertex:y2,background_vert:M2,background_frag:E2,backgroundCube_vert:b2,backgroundCube_frag:T2,cube_vert:A2,cube_frag:R2,depth_vert:C2,depth_frag:w2,distance_vert:N2,distance_frag:D2,equirect_vert:L2,equirect_frag:U2,linedashed_vert:O2,linedashed_frag:P2,meshbasic_vert:I2,meshbasic_frag:z2,meshlambert_vert:F2,meshlambert_frag:B2,meshmatcap_vert:H2,meshmatcap_frag:G2,meshnormal_vert:k2,meshnormal_frag:V2,meshphong_vert:j2,meshphong_frag:X2,meshphysical_vert:W2,meshphysical_frag:q2,meshtoon_vert:Y2,meshtoon_frag:Z2,points_vert:K2,points_frag:Q2,shadow_vert:J2,shadow_frag:$2,sprite_vert:eA,sprite_frag:tA};class cm extends ua{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new lS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ii(5,5,5),f=new ir({name:"CubemapFromEquirect",uniforms:mo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:si,blending:co});f.uniforms.tEquirect.value=i;const d=new An(l,f),m=i.minFilter;return i.minFilter===fo&&(i.minFilter=ai),new lm(1,10,this).update(t,d),i.minFilter=m,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const f=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,s,l);t.setRenderTarget(f)}}class xS{constructor(t,i){this._renderer=t,this._name=i,this._cubeCamera=new lm(1,10,null),this._boxMesh=new An(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,i){let s;return t.mapping===Es||t.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ov(this._name)),s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rv(this._name)),s=this._equirectMaterial),s.uniforms.envMap.value=t,this.render(i,0,s),i}render(t,i,s){const l=this._boxMesh,f=this._cubeCamera;l.material=s,f.renderTarget=t,f.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),f.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ov(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Vu(o,t,i){return new cm(o,{minFilter:fo,generateMipmaps:t,type:da,colorSpace:Bu,depthBuffer:i})}function xo(o,t,i){return new ir({name:o,uniforms:t,vertexShader:bt.cube_vert,fragmentShader:i,side:si,blending:co,depthTest:!1,depthWrite:!1})}function rv(o){return xo(o+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ov(o){return xo(o+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const nA=256,lv=256,iA=512;class aA{constructor(t){this._cubeMapGenerator=new xS(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,i,s=null){const l=i*9-1,f=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,d=Math.min(Math.max(jp(6/f),16),nA),m=Math.min(2*d,lv),p=2/m,g=2/d,y=Math.max(Math.sqrt(Math.max(f*f-g*g/3-p*p/6,0)),.25*g);s!==null&&s.width!==d&&(s.dispose(),s=null),s===null&&(s=Vu(d,!1,!1),s.texture.minFilter=ai);const _=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sA());const S=this._blurMaterial.uniforms;return S.envMap.value=_.texture,S.falloff.value=-.5/(y*y),S.level.value=Math.log2(_.width/m),S.sourceSize.value=m,S.radius.value=d>16?Math.ceil(4*y/p):0,this._cubeMapGenerator.render(s,0,this._blurMaterial),s}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const i=t.image,l=t.mapping===Es||t.mapping===tr?i[0].width||i[0].image.width:i.width/8,f=Math.min(Math.max(jp(l),lv),iA);return this._sourceTarget!==null&&this._sourceTarget.width!==f&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vu(f,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function sA(){return xo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const qe={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},la={basic:{uniforms:Zn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Zn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Zn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Zn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Zn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new wt(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Zn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Zn([qe.points,qe.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Zn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Zn([qe.common,qe.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Zn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Zn([qe.sprite,qe.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:Zn([qe.common,qe.displacementmap,{referencePosition:{value:new pe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:Zn([qe.lights,qe.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};la.physical={uniforms:Zn([la.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};const Eu={r:0,b:0,g:0},rA=new pn,_S=new xt;_S.set(-1,0,0,0,1,0,0,0,1);function oA(o,t,i,s,l,f){const d=new wt(0);let m=l===!0?0:1,p,g,y=null,_=0,S=null,T=new WeakMap,b=null;function L(P){let O=P.isScene===!0?P.background:null;if(O&&O.isTexture){const v=O.mapping;(v===Es||v===tr||v===Cu||v===wu)&&P.backgroundBlurriness>0&&O.isPMREMTexture===!1?O=M(P):O=t.get(O)}return O}function M(P){const O=P.background;let v=T.get(P);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},T.set(P,v));const w=P.backgroundBlurriness;if(v.texture!==O||v.version!==O.pmremVersion||v.blurriness!==w){const k=O.image;if(!(k&&(O.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;b===null&&(b=new aA(o)),v.renderTarget=b.fromTexture(O,w,v.renderTarget),v.texture!==O&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),O.addEventListener("dispose",v.onTextureDispose),v.texture=O),v.version=O.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function E(P){let O=!1;const v=L(P);v===null?B(d,m):v&&v.isColor&&(B(v,1),O=!0);const w=o.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,f):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||O)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function N(P,O){const v=L(O);v&&v.isCubeTexture?(g===void 0&&(g=new An(new ii(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:mo(la.backgroundCube.uniforms),vertexShader:la.backgroundCube.vertexShader,fragmentShader:la.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(w,k,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(g)),g.material.uniforms.envMap.value=v,g.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(rA.makeRotationFromEuler(O.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(_S),g.material.toneMapped=zt.getTransfer(v.colorSpace)!==Jt,(y!==v||_!==v.version||S!==o.toneMapping)&&(g.material.needsUpdate=!0,y=v,_=v.version,S=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null)):v&&v.isTexture&&(p===void 0&&(p=new An(new Wu(2,2),new ir({name:"BackgroundMaterial",uniforms:mo(la.background.uniforms),vertexShader:la.background.vertexShader,fragmentShader:la.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=v,p.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,p.material.toneMapped=zt.getTransfer(v.colorSpace)!==Jt,v.matrixAutoUpdate===!0&&v.updateMatrix(),p.material.uniforms.uvTransform.value.copy(v.matrix),(y!==v||_!==v.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,y=v,_=v.version,S=o.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null))}function B(P,O){P.getRGB(Eu,dS(o)),i.buffers.color.setClear(Eu.r,Eu.g,Eu.b,O,f)}function U(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),T=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return d},setClearColor:function(P,O=1){d.set(P),m=O,B(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(P){m=P,B(d,m)},render:E,addToRenderList:N,dispose:U}}function lA(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=S(null);let f=l,d=!1;function m(Y,Z,V,ne,te){let j=!1;const G=_(Y,ne,V,Z);f!==G&&(f=G,g(f.object)),j=T(Y,ne,V,te),j&&b(Y,ne,V,te),te!==null&&t.update(te,o.ELEMENT_ARRAY_BUFFER),(j||d)&&(d=!1,U(Y,Z,V,ne),te!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(te).buffer))}function p(){return o.createVertexArray()}function g(Y){return o.bindVertexArray(Y)}function y(Y){return o.deleteVertexArray(Y)}function _(Y,Z,V,ne){const te=ne.wireframe===!0;let j=s[Z.id];j===void 0&&(j={},s[Z.id]=j);const G=Y.isInstancedMesh===!0?Y.id:0;let ae=j[G];ae===void 0&&(ae={},j[G]=ae);let ie=ae[V.id];ie===void 0&&(ie={},ae[V.id]=ie);let ue=ie[te];return ue===void 0&&(ue=S(p()),ie[te]=ue),ue}function S(Y){const Z=[],V=[],ne=[];for(let te=0;te<i;te++)Z[te]=0,V[te]=0,ne[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:V,attributeDivisors:ne,object:Y,attributes:{},index:null}}function T(Y,Z,V,ne){const te=f.attributes,j=Z.attributes;let G=0;const ae=V.getAttributes();for(const ie in ae)if(ae[ie].location>=0){const we=te[ie];let Ne=j[ie];if(Ne===void 0&&(ie==="instanceMatrix"&&Y.instanceMatrix&&(Ne=Y.instanceMatrix),ie==="instanceColor"&&Y.instanceColor&&(Ne=Y.instanceColor)),we===void 0||we.attribute!==Ne||Ne&&we.data!==Ne.data)return!0;G++}return f.attributesNum!==G||f.index!==ne}function b(Y,Z,V,ne){const te={},j=Z.attributes;let G=0;const ae=V.getAttributes();for(const ie in ae)if(ae[ie].location>=0){let we=j[ie];we===void 0&&(ie==="instanceMatrix"&&Y.instanceMatrix&&(we=Y.instanceMatrix),ie==="instanceColor"&&Y.instanceColor&&(we=Y.instanceColor));const Ne={};Ne.attribute=we,we&&we.data&&(Ne.data=we.data),te[ie]=Ne,G++}f.attributes=te,f.attributesNum=G,f.index=ne}function L(){const Y=f.newAttributes;for(let Z=0,V=Y.length;Z<V;Z++)Y[Z]=0}function M(Y){E(Y,0)}function E(Y,Z){const V=f.newAttributes,ne=f.enabledAttributes,te=f.attributeDivisors;V[Y]=1,ne[Y]===0&&(o.enableVertexAttribArray(Y),ne[Y]=1),te[Y]!==Z&&(o.vertexAttribDivisor(Y,Z),te[Y]=Z)}function N(){const Y=f.newAttributes,Z=f.enabledAttributes;for(let V=0,ne=Z.length;V<ne;V++)Z[V]!==Y[V]&&(o.disableVertexAttribArray(V),Z[V]=0)}function B(Y,Z,V,ne,te,j,G){G===!0?o.vertexAttribIPointer(Y,Z,V,te,j):o.vertexAttribPointer(Y,Z,V,ne,te,j)}function U(Y,Z,V,ne){L();const te=ne.attributes,j=V.getAttributes(),G=Z.defaultAttributeValues;for(const ae in j){const ie=j[ae];if(ie.location>=0){let ue=te[ae];if(ue===void 0&&(ae==="instanceMatrix"&&Y.instanceMatrix&&(ue=Y.instanceMatrix),ae==="instanceColor"&&Y.instanceColor&&(ue=Y.instanceColor)),ue!==void 0){const we=ue.normalized,Ne=ue.itemSize,Fe=t.get(ue);if(Fe===void 0)continue;const D=Fe.buffer,K=Fe.type,J=Fe.bytesPerElement,he=K===o.INT||K===o.UNSIGNED_INT||ue.gpuType===Zp;if(ue.isInterleavedBufferAttribute){const fe=ue.data,be=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,We=ue.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let ye=0;ye<ie.locationSize;ye++)E(ie.location+ye,fe.meshPerAttribute);Y.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ye=0;ye<ie.locationSize;ye++)M(ie.location+ye);o.bindBuffer(o.ARRAY_BUFFER,D);for(let ye=0;ye<ie.locationSize;ye++)B(ie.location+ye,Ne/ie.locationSize,K,we,be*J,(We+Ne/ie.locationSize*ye)*J,he)}else{if(ue.isInstancedBufferAttribute){for(let fe=0;fe<ie.locationSize;fe++)E(ie.location+fe,ue.meshPerAttribute);Y.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let fe=0;fe<ie.locationSize;fe++)M(ie.location+fe);o.bindBuffer(o.ARRAY_BUFFER,D);for(let fe=0;fe<ie.locationSize;fe++)B(ie.location+fe,Ne/ie.locationSize,K,we,Ne*J,Ne/ie.locationSize*fe*J,he)}}else if(G!==void 0){const we=G[ae];if(we!==void 0)switch(we.length){case 2:o.vertexAttrib2fv(ie.location,we);break;case 3:o.vertexAttrib3fv(ie.location,we);break;case 4:o.vertexAttrib4fv(ie.location,we);break;default:o.vertexAttrib1fv(ie.location,we)}}}}N()}function P(){k();for(const Y in s){const Z=s[Y];for(const V in Z){const ne=Z[V];for(const te in ne){const j=ne[te];for(const G in j)y(j[G].object),delete j[G];delete ne[te]}}delete s[Y]}}function O(Y){if(s[Y.id]===void 0)return;const Z=s[Y.id];for(const V in Z){const ne=Z[V];for(const te in ne){const j=ne[te];for(const G in j)y(j[G].object),delete j[G];delete ne[te]}}delete s[Y.id]}function v(Y){for(const Z in s){const V=s[Z];for(const ne in V){const te=V[ne];if(te[Y.id]===void 0)continue;const j=te[Y.id];for(const G in j)y(j[G].object),delete j[G];delete te[Y.id]}}}function w(Y){for(const Z in s){const V=s[Z],ne=Y.isInstancedMesh===!0?Y.id:0,te=V[ne];if(te!==void 0){for(const j in te){const G=te[j];for(const ae in G)y(G[ae].object),delete G[ae];delete te[j]}delete V[ne],Object.keys(V).length===0&&delete s[Z]}}}function k(){F(),d=!0,f!==l&&(f=l,g(f.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:m,reset:k,resetDefaultState:F,dispose:P,releaseStatesOfGeometry:O,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:L,enableAttribute:M,disableUnusedAttributes:N}}function cA(o,t,i){let s;function l(p){s=p}function f(p,g){o.drawArrays(s,p,g),i.update(g,s,1)}function d(p,g,y){y!==0&&(o.drawArraysInstanced(s,p,g,y),i.update(g,s,y))}function m(p,g,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,g,0,y);let S=0;for(let T=0;T<y;T++)S+=g[T];i.update(S,s,1)}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=m}function uA(o,t,i,s){let l;function f(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(v){return!(v!==ca&&s.convert(v)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function m(v){const w=v===da&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==xi&&v!==ji&&!w&&s.convert(v)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(v){if(v==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const y=p(g);y!==g&&(mt("WebGLRenderer:",g,"not supported, using",y,"instead."),g=y);const _=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),S=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const T=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),E=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),B=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:m,precision:g,logarithmicDepthBuffer:S,reversedDepthBuffer:_,maxTextures:T,maxVertexTextures:b,maxTextureSize:L,maxCubemapSize:M,maxAttributes:E,maxVertexUniforms:N,maxVaryings:B,maxFragmentUniforms:U,maxSamples:P,samples:O}}function fA(o){const t=this;let i=null,s=0,l=!1,f=!1;const d=new Ss,m=new xt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,S){const T=_.length!==0||S||s!==0||l;return l=S,s=_.length,T},this.beginShadows=function(){f=!0,y(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,S){i=y(_,S,0)},this.setState=function(_,S,T){const b=_.clippingPlanes,L=_.clipIntersection,M=_.clipShadows,E=o.get(_);if(!l||b===null||b.length===0||f&&!M)f?y(null):g();else{const N=f?0:s,B=N*4;let U=E.clippingState||null;p.value=U,U=y(b,S,B,T);for(let P=0;P!==B;++P)U[P]=i[P];E.clippingState=U,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=N}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function y(_,S,T,b){const L=_!==null?_.length:0;let M=null;if(L!==0){if(M=p.value,b!==!0||M===null){const E=T+L*4,N=S.matrixWorldInverse;m.getNormalMatrix(N),(M===null||M.length<E)&&(M=new Float32Array(E));for(let B=0,U=T;B!==L;++B,U+=4)d.copy(_[B]).applyMatrix4(N,m),d.normal.toArray(M,U),M[U+3]=d.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=L,t.numIntersection=0,M}}const cv=256,dA=3,hA=20,vS=256,SS=16,pA=3,mA=new pe,gA=new wt;class ju{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xS(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,f={}){const{size:d=256,position:m=mA}=f,p=this._renderer;this._setSize(d);const g=this._allocateTarget(),y=this._getSourceTarget(!0);i>0&&(y.texture.mipmapsAutoUpdate=!1);const _=p.autoClear,S=p.autoClearColor,T=p.autoClearDepth,b=p.autoClearStencil,L=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,L===null&&(t.background=p.getClearColor(gA));const M=new lm(s,l,y);return M.position.copy(m),M.update(p,t),p.autoClear=_,p.autoClearColor=S,p.autoClearDepth=T,p.autoClearStencil=b,t.background=L,i>0&&(y.texture.mipmapsAutoUpdate=!0,this._blur(g,i)),this._applyPMREM(g),g}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(cv,jp(t))}_fromTexture(t,i){t.mapping===Es||t.mapping===tr?this._setSize(t.image.length===0?cv:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=Vu(t,!1,!1),s=Math.log2(t)-dA;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=Vu(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xA(),this._integrationMaterial=_A());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/SS);for(let d=0;d<=s;d++){const m=ju.lodToRoughness(d,s);if(d>s-pA)f.roughness.value=m,this._cubeMapGenerator.render(t,d,this._integrationMaterial);else{const p=m>0?Math.log2(i)+.5*Math.log2(6/(vS*Math.pow(m,4)))+.5:0;l.roughness.value=m,l.lodBias.value=p,this._cubeMapGenerator.render(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=vA());const s=this._blurMaterial,l=s.uniforms,f=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=f.texture,this._cubeMapGenerator.render(t,0,s),l.envMap.value=t.texture,this._cubeMapGenerator.render(f,0,s)}}function xA(){return xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vS}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _A(){return xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:SS}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vA(){return xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function SA(o){let t=new WeakMap,i=new WeakMap,s=null;function l(S,T=!1){return S==null?null:T?d(S):f(S)}function f(S){if(S&&S.isTexture){const T=S.mapping;if(T===Cu||T===wu)if(t.has(S)){const b=t.get(S).texture;return m(b,S.mapping)}else{const b=S.image;if(b&&b.height>0){const L=new cm(b.height);return L.fromEquirectangularTexture(o,S),t.set(S,L),S.addEventListener("dispose",g),m(L.texture,S.mapping)}else return null}}return S}function d(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const T=S.mapping,b=T===Cu||T===wu,L=T===Es||T===tr;if(b||L){let M=i.get(S);const E=M!==void 0?M.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==E)return s===null&&(s=new ju(o)),M=b?s.fromEquirectangular(S,M):s.fromCubemap(S,M),M.texture.pmremVersion=S.pmremVersion,i.set(S,M),M.texture;if(M!==void 0)return M.texture;{const N=S.image;return b&&N&&N.height>0||L&&N&&p(N)?(s===null&&(s=new ju(o)),M=b?s.fromEquirectangular(S):s.fromCubemap(S),M.texture.pmremVersion=S.pmremVersion,i.set(S,M),S.addEventListener("dispose",y),M.texture):null}}}return S}function m(S,T){return T===Cu?S.mapping=Es:T===wu&&(S.mapping=tr),S}function p(S){let T=0;const b=6;for(let L=0;L<b;L++)S[L]!==void 0&&T++;return T===b}function g(S){const T=S.target;T.removeEventListener("dispose",g);const b=t.get(T);b!==void 0&&(t.delete(T),b.dispose())}function y(S){const T=S.target;T.removeEventListener("dispose",y);const b=i.get(T);b!==void 0&&(i.delete(T),b.dispose())}function _(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:_}}function yA(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Wi("WebGLRenderer: "+s+" extension not supported."),l}}}function MA(o,t,i,s){const l={},f=new WeakMap,d=new FinalizationRegistry(b=>delete l[b]);function m(b){p(b.target)}function p(b){b.index!==null&&t.remove(b.index);for(const M in b.attributes)t.remove(b.attributes[M]);b.removeEventListener("dispose",m),delete l[b.id],d.unregister(b);const L=f.get(b);L&&(t.remove(L),f.delete(b)),s.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function g(b,L){return l[L.id]!==void 0||(L.addEventListener("dispose",m),l[L.id]=new WeakRef(L),d.register(L,L.id,L),i.memory.geometries++),L}function y(b){const L=b.attributes;for(const M in L)t.update(L[M],o.ARRAY_BUFFER)}function _(b){const L=b.index,M=b.attributes.position;let E=0;if(M===void 0)return;const N=L!==null?L.count:M.count-1,B=M.count>=65535?oS:rS,U=new B(Math.ceil(N/3)*6,1),P=U.array;if(L!==null){const v=L.array;E=L.version;for(let w=0,k=0;w<N;w+=3){const F=v[w+0],Y=v[w+1],Z=v[w+2];P[k++]=F,P[k++]=Y,P[k++]=Y,P[k++]=Z,P[k++]=Z,P[k++]=F}}else{E=M.version;for(let v=0,w=0;v<N;v+=3){const k=v+0,F=v+1,Y=v+2;P[w++]=k,P[w++]=F,P[w++]=F,P[w++]=Y,P[w++]=Y,P[w++]=k}}U.version=E;const O=f.get(b);O&&t.remove(O),f.set(b,U)}function S(b){const L=f.get(b);if(L){const M=b.index;M!==null&&L.version<M.version&&_(b)}else _(b);return f.get(b)}function T(){for(const b in l){const L=l[b].deref();L!==void 0&&p(L)}}return{get:g,update:y,getWireframeAttribute:S,dispose:T}}function EA(o,t,i){let s;function l(_){s=_}let f,d;function m(_){f=_.type,d=_.bytesPerElement}function p(_,S){o.drawElements(s,S,f,_*d),i.update(S,s,1)}function g(_,S,T){T!==0&&(o.drawElementsInstanced(s,S,f,_*d,T),i.update(S,s,T))}function y(_,S,T){if(T===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,f,_,0,T);let L=0;for(let M=0;M<T;M++)L+=S[M];i.update(L,s,1)}this.setMode=l,this.setIndex=m,this.render=p,this.renderInstances=g,this.renderMultiDraw=y}function bA(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,m){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=m*(f/3);break;case o.LINES:i.lines+=m*(f/2);break;case o.LINE_STRIP:i.lines+=m*(f-1);break;case o.LINE_LOOP:i.lines+=m*f;break;case o.POINTS:i.points+=m*f;break;default:Wt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function TA(o,t,i){const s=new WeakMap,l=new ln;function f(d,m,p){const g=d.morphTargetInfluences,y=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,_=y!==void 0?y.length:0;let S=s.get(m);if(S===void 0||S.count!==_){let F=function(){w.dispose(),s.delete(m),m.removeEventListener("dispose",F)};var T=F;S!==void 0&&S.texture.dispose();const b=m.morphAttributes.position!==void 0,L=m.morphAttributes.normal!==void 0,M=m.morphAttributes.color!==void 0,E=m.morphAttributes.position||[],N=m.morphAttributes.normal||[],B=m.morphAttributes.color||[];let U=0;b===!0&&(U=1),L===!0&&(U=2),M===!0&&(U=3);let P=m.attributes.position.count*U,O=1;P>t.maxTextureSize&&(O=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const v=new Float32Array(P*O*4*_),w=new iS(v,P,O,_);w.type=ji,w.needsUpdate=!0;const k=U*4;for(let Y=0;Y<_;Y++){const Z=E[Y],V=N[Y],ne=B[Y],te=P*O*4*Y;for(let j=0;j<Z.count;j++){const G=j*k;b===!0&&(l.fromBufferAttribute(Z,j),v[te+G+0]=l.x,v[te+G+1]=l.y,v[te+G+2]=l.z,v[te+G+3]=0),L===!0&&(l.fromBufferAttribute(V,j),v[te+G+4]=l.x,v[te+G+5]=l.y,v[te+G+6]=l.z,v[te+G+7]=0),M===!0&&(l.fromBufferAttribute(ne,j),v[te+G+8]=l.x,v[te+G+9]=l.y,v[te+G+10]=l.z,v[te+G+11]=ne.itemSize===4?l.w:1)}}S={count:_,texture:w,size:new Rt(P,O)},s.set(m,S),m.addEventListener("dispose",F)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let b=0;for(let M=0;M<g.length;M++)b+=g[M];const L=m.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",L),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function AA(o,t,i,s,l){let f=new WeakMap;function d(g){const y=l.render.frame,_=g.geometry,S=t.get(g,_);if(f.get(S)!==y&&(t.update(S),f.set(S,y)),g.isInstancedMesh&&(g.hasEventListener("dispose",p)===!1&&g.addEventListener("dispose",p),f.get(g)!==y&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),f.set(g,y))),g.isSkinnedMesh){const T=g.skeleton;f.get(T)!==y&&(T.update(),f.set(T,y))}return S}function m(){f=new WeakMap}function p(g){const y=g.target;y.removeEventListener("dispose",p),s.releaseStatesOfObject(y),i.remove(y.instanceMatrix),y.instanceColor!==null&&i.remove(y.instanceColor)}return{update:d,dispose:m}}const RA={[Bv]:"LINEAR_TONE_MAPPING",[Hv]:"REINHARD_TONE_MAPPING",[Gv]:"CINEON_TONE_MAPPING",[Yp]:"ACES_FILMIC_TONE_MAPPING",[Vv]:"AGX_TONE_MAPPING",[jv]:"NEUTRAL_TONE_MAPPING",[kv]:"CUSTOM_TONE_MAPPING"};function CA(o,t,i,s,l,f){const d=new ua(t,i,{type:o,depthBuffer:l,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let m=null,p=null,g=null;const y=new Ba;y.setAttribute("position",new Kn([-1,3,0,-1,-1,0,3,-1,0],3)),y.setAttribute("uv",new Kn([0,2,0,0,2,0],2));const _=new db({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),S=new An(y,_),T=new mS(-1,1,1,-1,0,1);let b=null,L=null,M=!1,E,N=null,B=[],U=!1,P=performance.now();this.setSize=function(O,v){d.setSize(O,v),m!==null&&m.setSize(O,v),p!==null&&p.setSize(O,v);for(let w=0;w<B.length;w++){const k=B[w];k.setSize&&k.setSize(O,v)}},this.setEffects=function(O){B=O,U=B.length>0&&B[0].isRenderPass===!0;const v=d.width,w=d.height;B.length>0&&m===null&&(m=new ua(v,w,{type:da,depthBuffer:!1,stencilBuffer:!1}),p=new ua(v,w,{type:da,depthBuffer:!1,stencilBuffer:!1}));const k=l===!0&&B.some(F=>F.needsDepthTexture===!0);k!==(d.depthTexture!==null)&&(k===!0&&g===null&&(g=new po(v,w),f===!0&&(g.format=Oa,g.type=ho)),d.dispose(),d.depthTexture=k?g:null,d.resolveDepthBuffer=k,d.storeMultisampledDepthBuffer=k);for(let F=0;F<B.length;F++){const Y=B[F];Y.setSize&&Y.setSize(v,w),k&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(g)}},this.begin=function(O,v){if(M||O.toneMapping===Ia&&B.length===0)return!1;if(N=v,v!==null){const w=v.width,k=v.height;(d.width!==w||d.height!==k)&&this.setSize(w,k)}return U===!1&&O.setRenderTarget(d),E=O.toneMapping,O.toneMapping=Ia,!0},this.hasRenderPass=function(){return U},this.end=function(O){O.toneMapping=E,M=!0;const v=performance.now(),w=(v-P)/1e3;P=v;let k=d,F=m;for(let Y=0;Y<B.length;Y++){const Z=B[Y];Z.enabled!==!1&&(Z.render(O,F,k,w),Z.needsSwap!==!1&&(k=F,F=F===m?p:m))}if(b!==O.outputColorSpace||L!==O.toneMapping){b=O.outputColorSpace,L=O.toneMapping,_.defines={},zt.getTransfer(b)===Jt&&(_.defines.SRGB_TRANSFER="");const Y=RA[L];Y&&(_.defines[Y]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=k.texture,O.setRenderTarget(N),O.render(S,T),N=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){d.dispose(),m!==null&&m.dispose(),p!==null&&p.dispose(),g!==null&&g.dispose(),y.dispose(),_.dispose()}}const yS=new jn,MS=new po(1,1),ES=new uS(1),bS=new iS,TS=new GE,AS=new lS,uv=[],fv=[],dv=new Float32Array(16),hv=new Float32Array(9),pv=new Float32Array(4);function _o(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let f=uv[l];if(f===void 0&&(f=new Float32Array(l),uv[l]=f),t!==0){s.toArray(f,0);for(let d=1,m=0;d!==t;++d)m+=i,o[d].toArray(f,m)}return f}function Rn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Cn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function qu(o,t){let i=fv[t];i===void 0&&(i=new Int32Array(t),fv[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function wA(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function NA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Rn(i,t))return;o.uniform2fv(this.addr,t),Cn(i,t)}}function DA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Rn(i,t))return;o.uniform3fv(this.addr,t),Cn(i,t)}}function LA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Rn(i,t))return;o.uniform4fv(this.addr,t),Cn(i,t)}}function UA(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Rn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Cn(i,t)}else{if(Rn(i,s))return;pv.set(s),o.uniformMatrix2fv(this.addr,!1,pv),Cn(i,s)}}function OA(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Rn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Cn(i,t)}else{if(Rn(i,s))return;hv.set(s),o.uniformMatrix3fv(this.addr,!1,hv),Cn(i,s)}}function PA(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Rn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Cn(i,t)}else{if(Rn(i,s))return;dv.set(s),o.uniformMatrix4fv(this.addr,!1,dv),Cn(i,s)}}function IA(o,t){const i=this.cache;t=Number(t),i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function zA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Rn(i,t))return;o.uniform2iv(this.addr,t),Cn(i,t)}}function FA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Rn(i,t))return;o.uniform3iv(this.addr,t),Cn(i,t)}}function BA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Rn(i,t))return;o.uniform4iv(this.addr,t),Cn(i,t)}}function HA(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function GA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Rn(i,t))return;o.uniform2uiv(this.addr,t),Cn(i,t)}}function kA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Rn(i,t))return;o.uniform3uiv(this.addr,t),Cn(i,t)}}function VA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Rn(i,t))return;o.uniform4uiv(this.addr,t),Cn(i,t)}}function Yu(o){return o.version===0&&(o.compareFunction=tS,o.needsUpdate=!0),o}function jA(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?f=Yu(MS):f=yS,i.setTexture2D(t||f,l)}function XA(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||TS,l)}function WA(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Yu(ES):f=AS,i.setTextureCube(t||f,l)}function qA(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||bS,l)}function YA(o){switch(o){case 5126:return wA;case 35664:return NA;case 35665:return DA;case 35666:return LA;case 35674:return UA;case 35675:return OA;case 35676:return PA;case 5124:case 35670:return IA;case 35667:case 35671:return zA;case 35668:case 35672:return FA;case 35669:case 35673:return BA;case 5125:return HA;case 36294:return GA;case 36295:return kA;case 36296:return VA;case 35678:case 36198:case 36298:case 36306:case 35682:return jA;case 35679:case 36299:case 36307:return XA;case 35680:case 36300:case 36308:case 36293:return WA;case 36289:case 36303:case 36311:case 36292:return qA}}function ZA(o,t){o.uniform1fv(this.addr,t)}function KA(o,t){const i=_o(t,this.size,2);o.uniform2fv(this.addr,i)}function QA(o,t){const i=_o(t,this.size,3);o.uniform3fv(this.addr,i)}function JA(o,t){const i=_o(t,this.size,4);o.uniform4fv(this.addr,i)}function $A(o,t){const i=_o(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function e3(o,t){const i=_o(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function t3(o,t){const i=_o(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function n3(o,t){o.uniform1iv(this.addr,t)}function i3(o,t){o.uniform2iv(this.addr,t)}function a3(o,t){o.uniform3iv(this.addr,t)}function s3(o,t){o.uniform4iv(this.addr,t)}function r3(o,t){o.uniform1uiv(this.addr,t)}function o3(o,t){o.uniform2uiv(this.addr,t)}function l3(o,t){o.uniform3uiv(this.addr,t)}function c3(o,t){o.uniform4uiv(this.addr,t)}function u3(o,t,i){const s=this.cache,l=t.length,f=qu(i,l);Rn(s,f)||(o.uniform1iv(this.addr,f),Cn(s,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Yu(MS):d=yS;for(let m=0;m!==l;++m)i.setTexture2D(t[m]||d,f[m])}function f3(o,t,i){const s=this.cache,l=t.length,f=qu(i,l);Rn(s,f)||(o.uniform1iv(this.addr,f),Cn(s,f));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||TS,f[d])}function d3(o,t,i){const s=this.cache,l=t.length,f=qu(i,l);Rn(s,f)||(o.uniform1iv(this.addr,f),Cn(s,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Yu(ES):d=AS;for(let m=0;m!==l;++m)i.setTextureCube(t[m]||d,f[m])}function h3(o,t,i){const s=this.cache,l=t.length,f=qu(i,l);Rn(s,f)||(o.uniform1iv(this.addr,f),Cn(s,f));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||bS,f[d])}function p3(o){switch(o){case 5126:return ZA;case 35664:return KA;case 35665:return QA;case 35666:return JA;case 35674:return $A;case 35675:return e3;case 35676:return t3;case 5124:case 35670:return n3;case 35667:case 35671:return i3;case 35668:case 35672:return a3;case 35669:case 35673:return s3;case 5125:return r3;case 36294:return o3;case 36295:return l3;case 36296:return c3;case 35678:case 36198:case 36298:case 36306:case 35682:return u3;case 35679:case 36299:case 36307:return f3;case 35680:case 36300:case 36308:case 36293:return d3;case 36289:case 36303:case 36311:case 36292:return h3}}class m3{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=YA(i.type)}}class g3{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=p3(i.type)}}class x3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const m=l[f];m.setValue(t,i[m.id],s)}}}const ep=/(\w+)(\])?(\[|\.)?/g;function mv(o,t){o.seq.push(t),o.map[t.id]=t}function _3(o,t,i){const s=o.name,l=s.length;for(ep.lastIndex=0;;){const f=ep.exec(s),d=ep.lastIndex;let m=f[1];const p=f[2]==="]",g=f[3];if(p&&(m=m|0),g===void 0||g==="["&&d+2===l){mv(i,g===void 0?new m3(m,o,t):new g3(m,o,t));break}else{let _=i.map[m];_===void 0&&(_=new x3(m),mv(i,_)),i=_}}}class Ou{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const m=t.getActiveUniform(i,d),p=t.getUniformLocation(i,m.name);_3(m,p,this)}const l=[],f=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):f.push(d);l.length>0&&(this.seq=l.concat(f))}setValue(t,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let f=0,d=i.length;f!==d;++f){const m=i[f],p=s[m.id];p.needsUpdate!==!1&&m.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,f=t.length;l!==f;++l){const d=t[l];d.id in i&&s.push(d)}return s}}function gv(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const v3=37297;let S3=0;function y3(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),f=Math.min(t+6,i.length);for(let d=l;d<f;d++){const m=d+1;s.push(`${m===t?">":" "} ${m}: ${i[d]}`)}return s.join(`
`)}const xv=new xt;function M3(o){zt._getMatrix(xv,zt.workingColorSpace,o);const t=`mat3( ${xv.elements.map(i=>i.toFixed(4))} )`;switch(zt.getTransfer(o)){case Hu:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function _v(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),f=(o.getShaderInfoLog(t)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const m=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+y3(o.getShaderSource(t),m)}else return f}function E3(o,t){const i=M3(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const b3={[Bv]:"Linear",[Hv]:"Reinhard",[Gv]:"Cineon",[Yp]:"ACESFilmic",[Vv]:"AgX",[jv]:"Neutral",[kv]:"Custom"};function T3(o,t){const i=b3[t];return i===void 0?(mt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const bu=new pe;function A3(){zt.getLuminanceCoefficients(bu);const o=bu.x.toFixed(4),t=bu.y.toFixed(4),i=bu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ml).join(`
`)}function C3(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function w3(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(t,l),d=f.name;let m=1;f.type===o.FLOAT_MAT2&&(m=2),f.type===o.FLOAT_MAT3&&(m=3),f.type===o.FLOAT_MAT4&&(m=4),i[d]={type:f.type,location:o.getAttribLocation(t,d),locationSize:m}}return i}function Ml(o){return o!==""}function vv(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sv(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const N3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xp(o){return o.replace(N3,D3)}function D3(o,t){const i=bt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xp(i)}const L3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yv(o){return o.replace(L3,U3)}function U3(o,t,i,s){let l="";for(let f=parseInt(t);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Mv(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const O3={[Ru]:"SHADOWMAP_TYPE_PCF",[Sl]:"SHADOWMAP_TYPE_VSM"};function P3(o){return O3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const I3={[tr]:"ENVMAP_MODE_REFRACTION"};function z3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":I3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const F3={[Fv]:"ENVMAP_BLENDING_MULTIPLY",[xE]:"ENVMAP_BLENDING_MIX",[_E]:"ENVMAP_BLENDING_ADD"};function B3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":F3[o.combine]||"ENVMAP_BLENDING_NONE"}function H3(o,t,i,s){const l=o.getContext(),f=i.defines;let d=i.vertexShader,m=i.fragmentShader;const p=P3(i),g=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",y=z3(i),_=B3(i),S=R3(i),T=C3(f),b=l.createProgram();let L,M,E=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(L=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Ml).join(`
`),L.length>0&&(L+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Ml).join(`
`),M.length>0&&(M+=`
`)):(L=[Mv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+y:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ml).join(`
`),M=[Mv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+y:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ia?"#define TONE_MAPPING":"",i.toneMapping!==Ia?bt.tonemapping_pars_fragment:"",i.toneMapping!==Ia?T3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,E3("linearToOutputTexel",i.outputColorSpace),A3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ml).join(`
`)),d=Xp(d),d=vv(d,i),d=Sv(d,i),m=Xp(m),m=vv(m,i),m=Sv(m,i),d=yv(d),m=yv(m),i.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,L=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,M=["#define varying in",i.glslVersion===L_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===L_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const N=E+L+d,B=E+M+m,U=gv(l,l.VERTEX_SHADER,N),P=gv(l,l.FRAGMENT_SHADER,B);l.attachShader(b,U),l.attachShader(b,P),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function O(F){if(o.debug.checkShaderErrors){const Y=l.getProgramInfoLog(b)||"",Z=l.getShaderInfoLog(U)||"",V=l.getShaderInfoLog(P)||"",ne=Y.trim(),te=Z.trim(),j=V.trim();let G=!0,ae=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(G=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,U,P);else{const ie=_v(l,U,"vertex"),ue=_v(l,P,"fragment");Wt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ne+`
`+ie+`
`+ue)}else ne!==""?mt("WebGLProgram: Program Info Log:",ne):(te===""||j==="")&&(ae=!1);ae&&(F.diagnostics={runnable:G,programLog:ne,vertexShader:{log:te,prefix:L},fragmentShader:{log:j,prefix:M}})}l.deleteShader(U),l.deleteShader(P),v=new Ou(l,b),w=w3(l,b)}let v;this.getUniforms=function(){return v===void 0&&O(this),v};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let k=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=l.getProgramParameter(b,v3)),k},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=S3++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=U,this.fragmentShader=P,this}let G3=0;class k3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new V3(t),i.set(t,s)),s}}class V3{constructor(t){this.id=G3++,this.code=t,this.usedTimes=0}}function j3(o){return o===nr||o===zu||o===Fu}function X3(o,t,i,s,l,f){const d=new aS,m=new k3,p=new Set,g=[],y=new Map,_=s.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(v){return p.add(v),v===0?"uv":`uv${v}`}function b(v,w,k,F,Y,Z){const V=F.fog,ne=Y.geometry,te=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?F.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||te,j),ae=S[v.type];let ie=s.precision;v.precision!==null&&(ie=s.getMaxPrecision(v.precision),ie!==v.precision&&mt("WebGLProgram.getParameters:",v.precision,"not supported, using",ie,"instead."));const ue=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,we=ue!==void 0?ue.length:0;let Ne=0;ne.morphAttributes.position!==void 0&&(Ne=1),ne.morphAttributes.normal!==void 0&&(Ne=2),ne.morphAttributes.color!==void 0&&(Ne=3);let Fe,D,K,J;if(ae){const Xe=la[ae];Fe=Xe.vertexShader,D=Xe.fragmentShader}else{Fe=v.vertexShader,D=v.fragmentShader;const Xe=m.getVertexShaderStage(v),St=m.getFragmentShaderStage(v);m.update(v,Xe,St),K=Xe.id,J=St.id}const he=o.getRenderTarget(),fe=o.state.buffers.depth.getReversed(),be=Y.isInstancedMesh===!0,We=Y.isBatchedMesh===!0,ye=!!v.map,De=!!v.matcap,xe=!!G,Ce=xe&&G.isPMREMTexture===!0,nt=!!v.aoMap,Ye=!!v.lightMap,ft=!!v.bumpMap&&v.wireframe===!1,Ze=!!v.normalMap,Ct=!!v.displacementMap,gt=!!v.emissiveMap,Ht=!!v.metalnessMap,cn=!!v.roughnessMap,Vt=v.anisotropy>0,X=v.clearcoat>0,$t=v.diffuseRoughness>0,Tt=v.dispersion>0,Gt=v.retroreflectivity>0,Ue=v.iridescence>0,jt=v.sheen>0,st=v.transmission>0,dt=Vt&&!!v.anisotropyMap,I=X&&!!v.clearcoatMap,R=X&&!!v.clearcoatNormalMap,re=X&&!!v.clearcoatRoughnessMap,Ae=$t&&!!v.diffuseRoughnessMap,Me=Ue&&!!v.iridescenceMap,Pe=Ue&&!!v.iridescenceThicknessMap,Be=jt&&!!v.sheenColorMap,ge=jt&&!!v.sheenRoughnessMap,ve=!!v.specularMap,Ie=!!v.specularColorMap,Je=!!v.specularIntensityMap,H=st&&!!v.transmissionMap,_e=st&&!!v.thicknessMap,Re=!!v.gradientMap,Le=!!v.alphaMap,Ge=v.alphaTest>0,He=!!v.alphaHash,tt=!!v.extensions;let Te=Ia;v.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Te=o.toneMapping);const lt=Ce?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,it={shaderID:ae,shaderType:v.type,shaderName:v.name,vertexShader:Fe,fragmentShader:D,defines:v.defines,customVertexShaderID:K,customFragmentShaderID:J,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:ie,batching:We,batchingColor:We&&Y._colorsTexture!==null,instancing:be,instancingColor:be&&Y.instanceColor!==null,instancingMorph:be&&Y.morphTexture!==null,outputColorSpace:he===null?o.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ye,matcap:De,envMap:xe,envMapMode:xe&&G.mapping,envMapPMREM:Ce,envMapMaxLod:Ce?lt.length-1:null,envMapSize:Ce?lt[0].width:null,aoMap:nt,lightMap:Ye,bumpMap:ft,normalMap:Ze,displacementMap:Ct,emissiveMap:gt,normalMapObjectSpace:Ze&&v.normalMapType===yE,normalMapTangentSpace:Ze&&v.normalMapType===kp,packedNormalMap:Ze&&v.normalMapType===kp&&j3(v.normalMap.format),metalnessMap:Ht,roughnessMap:cn,anisotropy:Vt,anisotropyMap:dt,clearcoat:X,clearcoatMap:I,clearcoatNormalMap:R,clearcoatRoughnessMap:re,diffuseRoughness:$t,diffuseRoughnessMap:Ae,dispersion:Tt,retroreflection:Gt,iridescence:Ue,iridescenceMap:Me,iridescenceThicknessMap:Pe,sheen:jt,sheenColorMap:Be,sheenRoughnessMap:ge,specularMap:ve,specularColorMap:Ie,specularIntensityMap:Je,transmission:st,transmissionMap:H,thicknessMap:_e,gradientMap:Re,opaque:v.transparent===!1&&v.blending===El&&v.alphaToCoverage===!1,alphaMap:Le,alphaTest:Ge,alphaHash:He,combine:v.combine,mapUv:ye&&T(v.map.channel),aoMapUv:nt&&T(v.aoMap.channel),lightMapUv:Ye&&T(v.lightMap.channel),bumpMapUv:ft&&T(v.bumpMap.channel),normalMapUv:Ze&&T(v.normalMap.channel),displacementMapUv:Ct&&T(v.displacementMap.channel),emissiveMapUv:gt&&T(v.emissiveMap.channel),metalnessMapUv:Ht&&T(v.metalnessMap.channel),roughnessMapUv:cn&&T(v.roughnessMap.channel),anisotropyMapUv:dt&&T(v.anisotropyMap.channel),clearcoatMapUv:I&&T(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&T(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&T(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&T(v.diffuseRoughnessMap.channel),iridescenceMapUv:Me&&T(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&T(v.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&T(v.sheenColorMap.channel),sheenRoughnessMapUv:ge&&T(v.sheenRoughnessMap.channel),specularMapUv:ve&&T(v.specularMap.channel),specularColorMapUv:Ie&&T(v.specularColorMap.channel),specularIntensityMapUv:Je&&T(v.specularIntensityMap.channel),transmissionMapUv:H&&T(v.transmissionMap.channel),thicknessMapUv:_e&&T(v.thicknessMap.channel),alphaMapUv:Le&&T(v.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Ze||Vt),vertexNormals:!!ne.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ne.attributes.uv&&(ye||Le),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||ne.attributes.normal===void 0&&Ze===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:fe,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:ne.attributes.position!==void 0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ne,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:v.dithering,shadowMapEnabled:o.shadowMap.enabled&&k.length>0,shadowMapType:o.shadowMap.type,toneMapping:Te,decodeVideoTexture:ye&&v.map.isVideoTexture===!0&&zt.getTransfer(v.map.colorSpace)===Jt,decodeVideoTextureEmissive:gt&&v.emissiveMap.isVideoTexture===!0&&zt.getTransfer(v.emissiveMap.colorSpace)===Jt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ua,flipSided:v.side===si,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:tt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&v.extensions.multiDraw===!0||We)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return it.vertexUv1s=p.has(1),it.vertexUv2s=p.has(2),it.vertexUv3s=p.has(3),p.clear(),it}function L(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const k in v.defines)w.push(k),w.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(M(w,v),E(w,v)),w.push(v.customProgramCacheKey),w.join()}function M(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function E(v,w){d.disableAll(),w.instancing&&d.enable(0),w.instancingColor&&d.enable(1),w.instancingMorph&&d.enable(2),w.matcap&&d.enable(3),w.envMap&&d.enable(4),w.normalMapObjectSpace&&d.enable(5),w.normalMapTangentSpace&&d.enable(6),w.clearcoat&&d.enable(7),w.iridescence&&d.enable(8),w.alphaTest&&d.enable(9),w.vertexColors&&d.enable(10),w.vertexAlphas&&d.enable(11),w.vertexUv1s&&d.enable(12),w.vertexUv2s&&d.enable(13),w.vertexUv3s&&d.enable(14),w.vertexTangents&&d.enable(15),w.anisotropy&&d.enable(16),w.alphaHash&&d.enable(17),w.batching&&d.enable(18),w.dispersion&&d.enable(19),w.retroreflection&&d.enable(24),w.diffuseRoughness&&d.enable(25),w.batchingColor&&d.enable(20),w.gradientMap&&d.enable(21),w.packedNormalMap&&d.enable(22),w.vertexNormals&&d.enable(23),v.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),w.numLightProbeGrids>0&&d.enable(22),w.hasPositionAttribute&&d.enable(23),v.push(d.mask)}function N(v){const w=S[v.type];let k;if(w){const F=la[w];k=cb.clone(F.uniforms)}else k=v.uniforms;return k}function B(v,w){let k=y.get(w);return k!==void 0?++k.usedTimes:(k=new H3(o,w,v,l),g.push(k),y.set(w,k)),k}function U(v){if(--v.usedTimes===0){const w=g.indexOf(v);g[w]=g[g.length-1],g.pop(),y.delete(v.cacheKey),v.destroy()}}function P(v){m.remove(v)}function O(){m.dispose()}return{getParameters:b,getProgramCacheKey:L,getUniforms:N,acquireProgram:B,releaseProgram:U,releaseShaderCache:P,programs:g,dispose:O}}function W3(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let m=o.get(d);return m===void 0&&(m={},o.set(d,m)),m}function s(d){o.delete(d)}function l(d,m,p){o.get(d)[m]=p}function f(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:f}}function q3(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function Ev(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function bv(){const o=[];let t=0;const i=[],s=[],l=[];function f(){t=0,i.length=0,s.length=0,l.length=0}function d(S){let T=0;return S.isInstancedMesh&&(T+=2),S.isSkinnedMesh&&(T+=1),T}function m(S,T,b,L,M,E){let N=o[t];return N===void 0?(N={id:S.id,object:S,geometry:T,material:b,materialVariant:d(S),groupOrder:L,renderOrder:S.renderOrder,z:M,group:E},o[t]=N):(N.id=S.id,N.object=S,N.geometry=T,N.material=b,N.materialVariant=d(S),N.groupOrder=L,N.renderOrder=S.renderOrder,N.z=M,N.group=E),t++,N}function p(S,T,b,L,M,E,N){N.reversedDepth===!0&&(M=-M);const B=m(S,T,b,L,M,E);b.transmission>0?s.push(B):b.transparent===!0?l.push(B):i.push(B)}function g(S,T,b,L,M,E){const N=m(S,T,b,L,M,E);b.transmission>0?s.unshift(N):b.transparent===!0?l.unshift(N):i.unshift(N)}function y(S,T){i.length>1&&i.sort(S||q3),s.length>1&&s.sort(T||Ev),l.length>1&&l.sort(T||Ev)}function _(){for(let S=t,T=o.length;S<T;S++){const b=o[S];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:p,unshift:g,finish:_,sort:y}}function Y3(){let o=new WeakMap;function t(s,l){const f=o.get(s);let d;return f===void 0?(d=new bv,o.set(s,[d])):l>=f.length?(d=new bv,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function Z3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new pe,color:new wt};break;case"SpotLight":i={position:new pe,direction:new pe,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new pe,color:new wt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new pe,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":i={color:new wt,position:new pe,halfWidth:new pe,halfHeight:new pe};break}return o[t.id]=i,i}}}function K3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let Q3=0;function J3(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function $3(o){const t=new Z3,i=K3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new pe,f=new pn,d=new pn;function m(g){let y=0,_=0,S=0,T=0,b=0,L=0,M=0,E=0,N=0,B=0,U=0,P=0,O=0,v=0,w=0,k=0;g.sort(J3);for(let Y=0,Z=g.length;Y<Z;Y++){const V=g[Y],ne=V.color,te=V.intensity,j=V.distance;let G=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===nr?G=V.shadow.map.texture:G=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)y+=ne.r*te,_+=ne.g*te,S+=ne.b*te;else if(V.isSunLight){const ae=t.get(V);if(ae.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const ie=V.shadow,ue=i.get(V);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),s.sunShadow[b]=ue,s.sunShadowMap[b]=G;const we=ie.getViewportCount();for(let Ne=0;Ne<we;Ne++)s.sunShadowMatrix[L+Ne]=ie.getMatrix(Ne),s.sunShadowCascade[L+Ne]=ie._cascadeData[Ne];L+=we,b++}s.sun[T]=ae,T++}else if(V.isDirectionalLight){const ae=t.get(V);if(ae.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const ie=V.shadow,ue=i.get(V);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,s.directionalShadow[M]=ue,s.directionalShadowMap[M]=G,s.directionalShadowMatrix[M]=V.shadow.matrix,P++}s.directional[M]=ae,M++}else if(V.isSpotLight){const ae=t.get(V);ae.position.setFromMatrixPosition(V.matrixWorld),ae.color.copy(ne).multiplyScalar(te),ae.distance=j,ae.coneCos=Math.cos(V.angle),ae.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),ae.decay=V.decay,s.spot[N]=ae;const ie=V.shadow;if(V.map&&(s.spotLightMap[w]=V.map,w++,ie.updateMatrices(V),V.castShadow&&k++),s.spotLightMatrix[N]=ie.matrix,V.castShadow){const ue=i.get(V);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,s.spotShadow[N]=ue,s.spotShadowMap[N]=G,v++}N++}else if(V.isRectAreaLight){const ae=t.get(V);ae.color.copy(ne).multiplyScalar(te),ae.halfWidth.set(V.width*.5,0,0),ae.halfHeight.set(0,V.height*.5,0),s.rectArea[B]=ae,B++}else if(V.isPointLight){const ae=t.get(V);if(ae.color.copy(V.color).multiplyScalar(V.intensity),ae.distance=V.distance,ae.decay=V.decay,V.castShadow){const ie=V.shadow,ue=i.get(V);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,ue.shadowCameraNear=ie.camera.near,ue.shadowCameraFar=ie.camera.far,s.pointShadow[E]=ue,s.pointShadowMap[E]=G,s.pointShadowMatrix[E]=V.shadow.matrix,O++}s.point[E]=ae,E++}else if(V.isHemisphereLight){const ae=t.get(V);ae.skyColor.copy(V.color).multiplyScalar(te),ae.groundColor.copy(V.groundColor).multiplyScalar(te),s.hemi[U]=ae,U++}}B>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=qe.LTC_FLOAT_1,s.rectAreaLTC2=qe.LTC_FLOAT_2):(s.rectAreaLTC1=qe.LTC_HALF_1,s.rectAreaLTC2=qe.LTC_HALF_2)),s.ambient[0]=y,s.ambient[1]=_,s.ambient[2]=S;const F=s.hash;(F.sunLength!==T||F.directionalLength!==M||F.pointLength!==E||F.spotLength!==N||F.rectAreaLength!==B||F.hemiLength!==U||F.numSunShadows!==b||F.numDirectionalShadows!==P||F.numPointShadows!==O||F.numSpotShadows!==v||F.numSpotMaps!==w)&&(s.sun.length=T,s.directional.length=M,s.spot.length=N,s.rectArea.length=B,s.point.length=E,s.hemi.length=U,s.sunShadow.length=b,s.sunShadowMap.length=b,s.sunShadowMatrix.length=L,s.sunShadowCascade.length=L,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.directionalShadowMatrix.length=P,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=v,s.spotShadowMap.length=v,s.spotLightMatrix.length=v+w-k,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=k,F.sunLength=T,F.directionalLength=M,F.pointLength=E,F.spotLength=N,F.rectAreaLength=B,F.hemiLength=U,F.numSunShadows=b,F.numDirectionalShadows=P,F.numPointShadows=O,F.numSpotShadows=v,F.numSpotMaps=w,s.version=Q3++)}function p(g,y){let _=0,S=0,T=0,b=0,L=0,M=0;const E=y.matrixWorldInverse;for(let N=0,B=g.length;N<B;N++){const U=g[N];if(U.isSunLight){const P=s.sun[_];P.direction.setFromMatrixPosition(U.matrixWorld),P.direction.transformDirection(E),_++}else if(U.isDirectionalLight){const P=s.directional[S];P.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),P.direction.sub(l),P.direction.transformDirection(E),S++}else if(U.isSpotLight){const P=s.spot[b];P.position.setFromMatrixPosition(U.matrixWorld),P.position.applyMatrix4(E),P.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),P.direction.sub(l),P.direction.transformDirection(E),b++}else if(U.isRectAreaLight){const P=s.rectArea[L];P.position.setFromMatrixPosition(U.matrixWorld),P.position.applyMatrix4(E),d.identity(),f.copy(U.matrixWorld),f.premultiply(E),d.extractRotation(f),P.halfWidth.set(U.width*.5,0,0),P.halfHeight.set(0,U.height*.5,0),P.halfWidth.applyMatrix4(d),P.halfHeight.applyMatrix4(d),L++}else if(U.isPointLight){const P=s.point[T];P.position.setFromMatrixPosition(U.matrixWorld),P.position.applyMatrix4(E),T++}else if(U.isHemisphereLight){const P=s.hemi[M];P.direction.setFromMatrixPosition(U.matrixWorld),P.direction.transformDirection(E),M++}}}return{setup:m,setupView:p,state:s}}function Tv(o){const t=new $3(o),i=[],s=[],l=[];function f(_){y.camera=_,i.length=0,s.length=0,l.length=0}function d(_){_.isLightProbeGrid?l.push(_):i.push(_)}function m(_){s.push(_)}function p(){t.setup(i),l.sort((_,S)=>_.priority-S.priority||_.id-S.id)}function g(_){t.setupView(i,_)}const y={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:y,setupLights:p,setupLightsView:g,pushLight:d,pushShadow:m}}function eR(o){let t=new WeakMap;function i(l,f=0){const d=t.get(l);let m;return d===void 0?(m=new Tv(o),t.set(l,[m])):f>=d.length?(m=new Tv(o),d.push(m)):m=d[f],m}function s(){t=new WeakMap}return{get:i,dispose:s}}const tR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,iR=[new pe(1,0,0),new pe(-1,0,0),new pe(0,1,0),new pe(0,-1,0),new pe(0,0,1),new pe(0,0,-1)],aR=[new pe(0,-1,0),new pe(0,-1,0),new pe(0,0,1),new pe(0,0,-1),new pe(0,-1,0),new pe(0,-1,0)],Av=new pn,vl=new pe,tp=new pe;function sR(o,t,i){let s=new Cl;const l=new Rt,f=new Rt,d=new ln,m=new hb,p=new pb,g={},y=i.maxTextureSize,_={[er]:si,[si]:er,[Ua]:Ua},S=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:tR,fragmentShader:nR}),T=S.clone();T.defines.HORIZONTAL_PASS=1;const b=new Ba;b.setAttribute("position",new $s(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new An(b,S),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let E=this.type;this.render=function(O,v,w){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||O.length===0)return;this.type===Pv&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ru);const k=o.getRenderTarget(),F=o.getActiveCubeFace(),Y=o.getActiveMipmapLevel(),Z=o.state;Z.setBlending(co),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const V=E!==this.type;V&&v.traverse(function(ne){ne.material&&(Array.isArray(ne.material)?ne.material.forEach(te=>te.needsUpdate=!0):ne.material.needsUpdate=!0)});for(let ne=0,te=O.length;ne<te;ne++){const j=O[ne],G=j.shadow;if(G===void 0){mt("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;l.copy(G.mapSize);const ae=G.getFrameExtents();l.multiply(ae),f.copy(G.mapSize),(l.x>y||l.y>y)&&(l.x>y&&(f.x=Math.floor(y/ae.x),l.x=f.x*ae.x,G.mapSize.x=f.x),l.y>y&&(f.y=Math.floor(y/ae.y),l.y=f.y*ae.y,G.mapSize.y=f.y));const ie=o.state.buffers.depth.getReversed();if(G.camera._reversedDepth=ie,G.map===null||V===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Sl){if(j.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ua(l.x,l.y,{format:nr,type:da,minFilter:ai,magFilter:ai,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new po(l.x,l.y,ji),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=Fa,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=xn,G.map.depthTexture.magFilter=xn}else j.isPointLight?(G.map=new cm(l.x),G.map.depthTexture=new uS(l.x,fa)):(G.map=new ua(l.x,l.y),G.map.depthTexture=new po(l.x,l.y,fa)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=Fa,this.type===Ru?(G.map.depthTexture.compareFunction=ie?eS:$v,G.map.depthTexture.minFilter=ai,G.map.depthTexture.magFilter=ai):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=xn,G.map.depthTexture.magFilter=xn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==l.x||G.map.height!==l.y)&&G.map.setSize(l.x,l.y);const ue=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,w);const we=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Ne=0;Ne<ue;Ne++){const Fe=G.getCamera(Ne);if(j.isPointLight){const D=G.camera,K=G.matrix,J=j.distance||D.far;J!==D.far&&(D.far=J,D.updateProjectionMatrix()),vl.setFromMatrixPosition(j.matrixWorld),D.position.copy(vl),tp.copy(D.position),tp.add(iR[Ne]),D.up.copy(aR[Ne]),D.lookAt(tp),D.updateMatrixWorld(),K.makeTranslation(-vl.x,-vl.y,-vl.z),Av.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Av,D.coordinateSystem,D.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)o.setRenderTarget(G.map,Ne),o.clear();else{Ne===0&&(o.setRenderTarget(G.map),o.clear());const D=G.getViewport(Ne);d.set(f.x*D.x,f.y*D.y,f.x*D.z,f.y*D.w),Z.viewport(d)}s=G.getFrustum(Ne),U(v,w,Fe,j,we,this.type)}G.isPointLightShadow!==!0&&this.type===Sl&&N(G,w),G.needsUpdate=!1}E=this.type,M.needsUpdate=!1,o.setRenderTarget(k,F,Y)};function N(O,v){const w=t.update(L);S.defines.VSM_SAMPLES!==O.blurSamples&&(S.defines.VSM_SAMPLES=O.blurSamples,T.defines.VSM_SAMPLES=O.blurSamples,S.needsUpdate=!0,T.needsUpdate=!0),O.mapPass===null?O.mapPass=new ua(l.x,l.y,{format:nr,type:da}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),S.uniforms.shadow_pass.value=O.map.depthTexture,S.uniforms.resolution.value.set(O.map.width,O.map.height),S.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(v,null,w,S,L,null),T.uniforms.shadow_pass.value=O.mapPass.texture,T.uniforms.resolution.value.set(O.map.width,O.map.height),T.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(v,null,w,T,L,null)}function B(O,v,w,k){let F=null;const Y=w.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(Y!==void 0)F=Y;else if(F=w.isPointLight===!0?p:m,o.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const Z=F.uuid,V=v.uuid;let ne=g[Z];ne===void 0&&(ne={},g[Z]=ne);let te=ne[V];te===void 0&&(te=F.clone(),ne[V]=te,v.addEventListener("dispose",P)),F=te}if(F.visible=v.visible,F.wireframe=v.wireframe,k===Sl?F.side=v.shadowSide!==null?v.shadowSide:v.side:F.side=v.shadowSide!==null?v.shadowSide:_[v.side],F.alphaMap=v.alphaMap,F.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,F.map=v.map,F.clipShadows=v.clipShadows,F.clippingPlanes=v.clippingPlanes,F.clipIntersection=v.clipIntersection,F.displacementMap=v.displacementMap,F.displacementScale=v.displacementScale,F.displacementBias=v.displacementBias,F.wireframeLinewidth=v.wireframeLinewidth,F.linewidth=v.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const Z=o.properties.get(F);Z.light=w}return F}function U(O,v,w,k,F,Y){if(O.visible===!1)return;if(O.layers.test(F)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&Y===Sl)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,O.matrixWorld);const ne=t.update(O),te=O.material;if(Array.isArray(te)){const j=ne.groups;for(let G=0,ae=j.length;G<ae;G++){const ie=j[G],ue=te[ie.materialIndex];if(ue&&ue.visible){const we=B(O,ue,k,Y);O.onBeforeShadow(o,O,v,w,ne,we,ie),o.renderBufferDirect(w,null,ne,we,O,ie),O.onAfterShadow(o,O,v,w,ne,we,ie)}}}else if(te.visible){const j=B(O,te,k,Y);O.onBeforeShadow(o,O,v,w,ne,j,null),o.renderBufferDirect(w,null,ne,j,O,null),O.onAfterShadow(o,O,v,w,ne,j,null)}}const V=O.children;for(let ne=0,te=V.length;ne<te;ne++)U(V[ne],v,w,k,F,Y)}function P(O){O.target.removeEventListener("dispose",P);for(const w in g){const k=g[w],F=O.target.uuid;F in k&&(k[F].dispose(),delete k[F])}}}function rR(o,t){function i(){let H=!1;const _e=new ln;let Re=null;const Le=new ln(0,0,0,0);return{setMask:function(Ge){Re!==Ge&&!H&&(o.colorMask(Ge,Ge,Ge,Ge),Re=Ge)},setLocked:function(Ge){H=Ge},setClear:function(Ge,He,tt,Te,lt){lt===!0&&(Ge*=Te,He*=Te,tt*=Te),_e.set(Ge,He,tt,Te),Le.equals(_e)===!1&&(o.clearColor(Ge,He,tt,Te),Le.copy(_e))},reset:function(){H=!1,Re=null,Le.set(-1,0,0,0)}}}function s(){let H=!1,_e=!1,Re=null,Le=null,Ge=null;return{setReversed:function(He){if(_e!==He){const tt=t.get("EXT_clip_control");He?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),_e=He;const Te=Ge;Ge=null,this.setClear(Te)}},getReversed:function(){return _e},setTest:function(He){He?fe(o.DEPTH_TEST):be(o.DEPTH_TEST)},setMask:function(He){Re!==He&&!H&&(o.depthMask(He),Re=He)},setFunc:function(He){if(_e&&(He=LE[He]),Le!==He){switch(He){case ip:o.depthFunc(o.NEVER);break;case ap:o.depthFunc(o.ALWAYS);break;case sp:o.depthFunc(o.LESS);break;case Tl:o.depthFunc(o.LEQUAL);break;case rp:o.depthFunc(o.EQUAL);break;case op:o.depthFunc(o.GEQUAL);break;case lp:o.depthFunc(o.GREATER);break;case cp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Le=He}},setLocked:function(He){H=He},setClear:function(He){Ge!==He&&(Ge=He,_e&&(He=1-He),o.clearDepth(He))},reset:function(){H=!1,Re=null,Le=null,Ge=null,_e=!1}}}function l(){let H=!1,_e=null,Re=null,Le=null,Ge=null,He=null,tt=null,Te=null,lt=null;return{setTest:function(it){H||(it?fe(o.STENCIL_TEST):be(o.STENCIL_TEST))},setMask:function(it){_e!==it&&!H&&(o.stencilMask(it),_e=it)},setFunc:function(it,Xe,St){(Re!==it||Le!==Xe||Ge!==St)&&(o.stencilFunc(it,Xe,St),Re=it,Le=Xe,Ge=St)},setOp:function(it,Xe,St){(He!==it||tt!==Xe||Te!==St)&&(o.stencilOp(it,Xe,St),He=it,tt=Xe,Te=St)},setLocked:function(it){H=it},setClear:function(it){lt!==it&&(o.clearStencil(it),lt=it)},reset:function(){H=!1,_e=null,Re=null,Le=null,Ge=null,He=null,tt=null,Te=null,lt=null}}}const f=new i,d=new s,m=new l;let p={};const g=new WeakMap;let y={},_={},S={},T=new WeakMap,b=[],L=null,M=!1,E=null,N=null,B=null,U=null,P=null,O=null,v=null,w=new wt(0,0,0),k=0,F=!1,Y=null,Z=null,V=null,ne=null,te=null;const j=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ae=0;const ie=o.getParameter(o.VERSION);ie.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(ie)[1]),G=ae>=1):ie.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),G=ae>=2);let ue=null,we={};const Ne=o.getParameter(o.SCISSOR_BOX),Fe=o.getParameter(o.VIEWPORT),D=new ln().fromArray(Ne),K=new ln().fromArray(Fe);function J(H,_e,Re,Le){const Ge=new Uint8Array(4),He=o.createTexture();o.bindTexture(H,He),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let tt=0;tt<Re;tt++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(_e,0,o.RGBA,1,1,Le,0,o.RGBA,o.UNSIGNED_BYTE,Ge):o.texImage2D(_e+tt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ge);return He}const he={};he[o.TEXTURE_2D]=J(o.TEXTURE_2D,o.TEXTURE_2D,1),he[o.TEXTURE_CUBE_MAP]=J(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[o.TEXTURE_2D_ARRAY]=J(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),he[o.TEXTURE_3D]=J(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),m.setClear(0),fe(o.DEPTH_TEST),d.setFunc(Tl),Ze(!1),Ct(R_),fe(o.CULL_FACE),Ye(co);function fe(H){y[H]!==!0&&(o.enable(H),y[H]=!0)}function be(H){y[H]!==!1&&(o.disable(H),y[H]=!1)}function We(H,_e){return H===o.FRAMEBUFFER?S[o.DRAW_FRAMEBUFFER]===_e&&S[o.READ_FRAMEBUFFER]===_e?!1:(o.bindFramebuffer(o.FRAMEBUFFER,_e),S[o.DRAW_FRAMEBUFFER]=_e,S[o.READ_FRAMEBUFFER]=_e,!0):S[H]===_e?!1:(o.bindFramebuffer(H,_e),S[H]=_e,!0)}function ye(H){return H===o.FRAMEBUFFER&&(H=o.DRAW_FRAMEBUFFER),S[H]||null}function De(H,_e){let Re=b,Le=!1;if(H){Re=T.get(_e),Re===void 0&&(Re=[],T.set(_e,Re));const Ge=H.textures;if(Re.length!==Ge.length||Re[0]!==o.COLOR_ATTACHMENT0){for(let He=0,tt=Ge.length;He<tt;He++)Re[He]=o.COLOR_ATTACHMENT0+He;Re.length=Ge.length,Le=!0}}else Re[0]!==o.BACK&&(Re[0]=o.BACK,Le=!0);Le&&o.drawBuffers(Re)}function xe(H){return L!==H?(o.useProgram(H),L=H,!0):!1}const Ce={[oo]:o.FUNC_ADD,[eE]:o.FUNC_SUBTRACT,[tE]:o.FUNC_REVERSE_SUBTRACT};Ce[nE]=o.MIN,Ce[iE]=o.MAX;const nt={[aE]:o.ZERO,[sE]:o.ONE,[rE]:o.SRC_COLOR,[Iv]:o.SRC_ALPHA,[dE]:o.SRC_ALPHA_SATURATE,[uE]:o.DST_COLOR,[lE]:o.DST_ALPHA,[oE]:o.ONE_MINUS_SRC_COLOR,[zv]:o.ONE_MINUS_SRC_ALPHA,[fE]:o.ONE_MINUS_DST_COLOR,[cE]:o.ONE_MINUS_DST_ALPHA,[hE]:o.CONSTANT_COLOR,[pE]:o.ONE_MINUS_CONSTANT_COLOR,[mE]:o.CONSTANT_ALPHA,[gE]:o.ONE_MINUS_CONSTANT_ALPHA};function Ye(H,_e,Re,Le,Ge,He,tt,Te,lt,it){if(H===co){M===!0&&(be(o.BLEND),M=!1);return}if(M===!1&&(fe(o.BLEND),M=!0),H!==$1){if(H!==E||it!==F){if((N!==oo||P!==oo)&&(o.blendEquation(o.FUNC_ADD),N=oo,P=oo),it)switch(H){case El:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case C_:o.blendFunc(o.ONE,o.ONE);break;case w_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case N_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Wt("WebGLState: Invalid blending: ",H);break}else switch(H){case El:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case C_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case w_:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case N_:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",H);break}B=null,U=null,O=null,v=null,w.set(0,0,0),k=0,E=H,F=it}return}Ge=Ge||_e,He=He||Re,tt=tt||Le,(_e!==N||Ge!==P)&&(o.blendEquationSeparate(Ce[_e],Ce[Ge]),N=_e,P=Ge),(Re!==B||Le!==U||He!==O||tt!==v)&&(o.blendFuncSeparate(nt[Re],nt[Le],nt[He],nt[tt]),B=Re,U=Le,O=He,v=tt),(Te.equals(w)===!1||lt!==k)&&(o.blendColor(Te.r,Te.g,Te.b,lt),w.copy(Te),k=lt),E=H,F=!1}function ft(H,_e){H.side===Ua?be(o.CULL_FACE):fe(o.CULL_FACE);let Re=H.side===si;_e&&(Re=!Re),Ze(Re),H.blending===El&&H.transparent===!1?Ye(co):Ye(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),d.setFunc(H.depthFunc),d.setTest(H.depthTest),d.setMask(H.depthWrite),f.setMask(H.colorWrite);const Le=H.stencilWrite;m.setTest(Le),Le&&(m.setMask(H.stencilWriteMask),m.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),m.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ht(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?fe(o.SAMPLE_ALPHA_TO_COVERAGE):be(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(H){Y!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),Y=H)}function Ct(H){H!==Q1?(fe(o.CULL_FACE),H!==Z&&(H===R_?o.cullFace(o.BACK):H===J1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):be(o.CULL_FACE),Z=H}function gt(H){H!==V&&(G&&o.lineWidth(H),V=H)}function Ht(H,_e,Re){H?(fe(o.POLYGON_OFFSET_FILL),(ne!==_e||te!==Re)&&(ne=_e,te=Re,d.getReversed()&&(_e=-_e,Re=-Re),o.polygonOffset(_e,Re))):be(o.POLYGON_OFFSET_FILL)}function cn(H){H?fe(o.SCISSOR_TEST):be(o.SCISSOR_TEST)}function Vt(H){H===void 0&&(H=o.TEXTURE0+j-1),ue!==H&&(o.activeTexture(H),ue=H)}function X(H,_e,Re){Re===void 0&&(ue===null?Re=o.TEXTURE0+j-1:Re=ue);let Le=we[Re];Le===void 0&&(Le={type:void 0,texture:void 0},we[Re]=Le),(Le.type!==H||Le.texture!==_e)&&(ue!==Re&&(o.activeTexture(Re),ue=Re),o.bindTexture(H,_e||he[H]),Le.type=H,Le.texture=_e)}function $t(){const H=we[ue];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Tt(){try{o.compressedTexImage2D(...arguments)}catch(H){Wt("WebGLState:",H)}}function Gt(){try{o.compressedTexImage3D(...arguments)}catch(H){Wt("WebGLState:",H)}}function Ue(){try{o.texSubImage2D(...arguments)}catch(H){Wt("WebGLState:",H)}}function jt(){try{o.texSubImage3D(...arguments)}catch(H){Wt("WebGLState:",H)}}function st(){try{o.compressedTexSubImage2D(...arguments)}catch(H){Wt("WebGLState:",H)}}function dt(){try{o.compressedTexSubImage3D(...arguments)}catch(H){Wt("WebGLState:",H)}}function I(){try{o.texStorage2D(...arguments)}catch(H){Wt("WebGLState:",H)}}function R(){try{o.texStorage3D(...arguments)}catch(H){Wt("WebGLState:",H)}}function re(){try{o.texImage2D(...arguments)}catch(H){Wt("WebGLState:",H)}}function Ae(){try{o.texImage3D(...arguments)}catch(H){Wt("WebGLState:",H)}}function Me(H){return _[H]!==void 0?_[H]:o.getParameter(H)}function Pe(H,_e){_[H]!==_e&&(o.pixelStorei(H,_e),_[H]=_e)}function Be(H){D.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),D.copy(H))}function ge(H){K.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),K.copy(H))}function ve(H,_e){let Re=g.get(_e);Re===void 0&&(Re=new WeakMap,g.set(_e,Re));let Le=Re.get(H);Le===void 0&&(Le=o.getUniformBlockIndex(_e,H.name),o.uniformBlockBinding(_e,Le,Le),Re.set(H,Le))}function Ie(H,_e,Re){const Ge=g.get(_e).get(H);p[Ge]!==Re&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ge,Re),p[Ge]=Re)}function Je(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),y={},_={},ue=null,we={},S={},p={},T=new WeakMap,b=[],L=null,M=!1,E=null,N=null,B=null,U=null,P=null,O=null,v=null,w=new wt(0,0,0),k=0,F=!1,Y=null,Z=null,V=null,ne=null,te=null,D.set(0,0,o.canvas.width,o.canvas.height),K.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),m.reset()}return{buffers:{color:f,depth:d,stencil:m},enable:fe,disable:be,bindFramebuffer:We,getBoundFramebuffer:ye,drawBuffers:De,useProgram:xe,setBlending:Ye,setMaterial:ft,setFlipSided:Ze,setCullFace:Ct,setLineWidth:gt,setPolygonOffset:Ht,setScissorTest:cn,activeTexture:Vt,bindTexture:X,unbindTexture:$t,compressedTexImage2D:Tt,compressedTexImage3D:Gt,texImage2D:re,texImage3D:Ae,pixelStorei:Pe,getParameter:Me,updateUBOMapping:ve,uniformBlockBinding:Ie,texStorage2D:I,texStorage3D:R,texSubImage2D:Ue,texSubImage3D:jt,compressedTexSubImage2D:st,compressedTexSubImage3D:dt,scissor:Be,viewport:ge,reset:Je}}function oR(o,t,i,s,l,f,d){const m=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Rt,y=new WeakMap,_=new Set;let S;const T=new WeakMap,b=new Set,L=new FinalizationRegistry(I=>b.delete(I));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(I,R){return M?new OffscreenCanvas(I,R):Gu("canvas")}function N(I,R,re){let Ae=1;const Me=dt(I);if((Me.width>re||Me.height>re)&&(Ae=re/Math.max(Me.width,Me.height)),Ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Pe=Math.floor(Ae*Me.width),Be=Math.floor(Ae*Me.height);S===void 0&&(S=E(Pe,Be));const ge=R?E(Pe,Be):S;return ge.width=Pe,ge.height=Be,ge.getContext("2d").drawImage(I,0,0,Pe,Be),mt("WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+Pe+"x"+Be+")."),ge}else return"data"in I&&mt("WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),I;return I}function B(I){return I.type===ji&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function U(I){o.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(I,R,re,Ae,Me,Pe=!1){if(I!==null){if(o[I]!==void 0)return o[I];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Be;Ae&&(Be=t.get("EXT_texture_norm16"),Be||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=R;if(R===o.RED&&(re===o.FLOAT&&(ge=o.R32F),re===o.HALF_FLOAT&&(ge=o.R16F),re===o.UNSIGNED_BYTE&&(ge=o.R8),re===o.UNSIGNED_SHORT&&Be&&(ge=Be.R16_EXT),re===o.SHORT&&Be&&(ge=Be.R16_SNORM_EXT)),R===o.RED_INTEGER&&(re===o.UNSIGNED_BYTE&&(ge=o.R8UI),re===o.UNSIGNED_SHORT&&(ge=o.R16UI),re===o.UNSIGNED_INT&&(ge=o.R32UI),re===o.BYTE&&(ge=o.R8I),re===o.SHORT&&(ge=o.R16I),re===o.INT&&(ge=o.R32I)),R===o.RG&&(re===o.FLOAT&&(ge=o.RG32F),re===o.HALF_FLOAT&&(ge=o.RG16F),re===o.UNSIGNED_BYTE&&(ge=o.RG8),re===o.UNSIGNED_SHORT&&Be&&(ge=Be.RG16_EXT),re===o.SHORT&&Be&&(ge=Be.RG16_SNORM_EXT)),R===o.RG_INTEGER&&(re===o.UNSIGNED_BYTE&&(ge=o.RG8UI),re===o.UNSIGNED_SHORT&&(ge=o.RG16UI),re===o.UNSIGNED_INT&&(ge=o.RG32UI),re===o.BYTE&&(ge=o.RG8I),re===o.SHORT&&(ge=o.RG16I),re===o.INT&&(ge=o.RG32I)),R===o.RGB_INTEGER&&(re===o.UNSIGNED_BYTE&&(ge=o.RGB8UI),re===o.UNSIGNED_SHORT&&(ge=o.RGB16UI),re===o.UNSIGNED_INT&&(ge=o.RGB32UI),re===o.BYTE&&(ge=o.RGB8I),re===o.SHORT&&(ge=o.RGB16I),re===o.INT&&(ge=o.RGB32I)),R===o.RGBA_INTEGER&&(re===o.UNSIGNED_BYTE&&(ge=o.RGBA8UI),re===o.UNSIGNED_SHORT&&(ge=o.RGBA16UI),re===o.UNSIGNED_INT&&(ge=o.RGBA32UI),re===o.BYTE&&(ge=o.RGBA8I),re===o.SHORT&&(ge=o.RGBA16I),re===o.INT&&(ge=o.RGBA32I)),R===o.RGB&&(re===o.UNSIGNED_SHORT&&Be&&(ge=Be.RGB16_EXT),re===o.SHORT&&Be&&(ge=Be.RGB16_SNORM_EXT),re===o.UNSIGNED_INT_5_9_9_9_REV&&(ge=o.RGB9_E5),re===o.UNSIGNED_INT_10F_11F_11F_REV&&(ge=o.R11F_G11F_B10F)),R===o.RGBA){const ve=Pe?Hu:zt.getTransfer(Me);re===o.FLOAT&&(ge=o.RGBA32F),re===o.HALF_FLOAT&&(ge=o.RGBA16F),re===o.UNSIGNED_BYTE&&(ge=ve===Jt?o.SRGB8_ALPHA8:o.RGBA8),re===o.UNSIGNED_SHORT&&Be&&(ge=Be.RGBA16_EXT),re===o.SHORT&&Be&&(ge=Be.RGBA16_SNORM_EXT),re===o.UNSIGNED_SHORT_4_4_4_4&&(ge=o.RGBA4),re===o.UNSIGNED_SHORT_5_5_5_1&&(ge=o.RGB5_A1)}return(ge===o.R16F||ge===o.R32F||ge===o.RG16F||ge===o.RG32F||ge===o.RGBA16F||ge===o.RGBA32F)&&t.get("EXT_color_buffer_float"),ge}function v(I,R){let re;return I?R===null||R===fa||R===ho?re=o.DEPTH24_STENCIL8:R===ji?re=o.DEPTH32F_STENCIL8:R===Al&&(re=o.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===fa||R===ho?re=o.DEPTH_COMPONENT24:R===ji?re=o.DEPTH_COMPONENT32F:R===Al&&(re=o.DEPTH_COMPONENT16),re}function w(I,R){return B(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==ai?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function k(I){const R=new WeakRef(I);s.get(I).__ref=R,b.add(R),L.register(I,R,R)}function F(I){const R=s.get(I).__ref;R!==void 0&&(b.delete(R),L.unregister(R))}function Y(I){V(I.target)}function Z(I){ne(I.target)}function V(I){I.removeEventListener("dispose",Y),F(I),j(I),I.isVideoTexture&&y.delete(I),I.isHTMLTexture&&_.delete(I)}function ne(I){I.removeEventListener("dispose",Z),F(I),ae(I)}function te(){for(const I of b){const R=I.deref();R!==void 0&&(R.isRenderTarget===!0?ne(R):V(R))}b.clear(),_.clear()}function j(I){const R=s.get(I);if(R.__webglInit===void 0)return;const re=I.source,Ae=T.get(re);if(Ae){const Me=Ae[R.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&G(I),Object.keys(Ae).length===0&&T.delete(re)}s.remove(I)}function G(I){const R=s.get(I);o.deleteTexture(R.__webglTexture);const re=I.source,Ae=T.get(re);delete Ae[R.__cacheKey],d.memory.textures--}function ae(I){const R=s.get(I);R.__depthDisposeCallback&&R.__depthDisposeCallback();const re=I.depthTexture;if(re&&re.renderTarget===I&&V(re),I.isWebGLCubeRenderTarget)for(let Me=0;Me<6;Me++){if(Array.isArray(R.__webglFramebuffer[Me]))for(let Pe=0;Pe<R.__webglFramebuffer[Me].length;Pe++)o.deleteFramebuffer(R.__webglFramebuffer[Me][Pe]);else o.deleteFramebuffer(R.__webglFramebuffer[Me]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[Me])}else{if(Array.isArray(R.__webglFramebuffer))for(let Me=0;Me<R.__webglFramebuffer.length;Me++)o.deleteFramebuffer(R.__webglFramebuffer[Me]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Me=0;Me<R.__webglColorRenderbuffer.length;Me++)R.__webglColorRenderbuffer[Me]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[Me]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Ae=I.textures;for(let Me=0,Pe=Ae.length;Me<Pe;Me++){const Be=s.get(Ae[Me]);Be.__webglTexture&&(o.deleteTexture(Be.__webglTexture),d.memory.textures--),s.remove(Ae[Me])}s.remove(I)}let ie=0;function ue(){ie=0}function we(){return ie}function Ne(I){ie=I}function Fe(){const I=ie;return I>=l.maxTextures&&mt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+l.maxTextures),ie+=1,I}function D(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.mipmapsAutoUpdate),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function K(I,R){const re=s.get(I);if(I.isVideoTexture&&jt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&re.__version!==I.version){const Ae=I.image;if(Ae===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ye(re,I,R);return}}else I.isExternalTexture&&(re.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,re.__webglTexture,o.TEXTURE0+R)}function J(I,R){const re=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){Ye(re,I,R);return}else I.isExternalTexture&&(re.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,re.__webglTexture,o.TEXTURE0+R)}function he(I,R){const re=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){Ye(re,I,R);return}i.bindTexture(o.TEXTURE_3D,re.__webglTexture,o.TEXTURE0+R)}function fe(I,R){const re=s.get(I);if(I.version>0&&re.__version!==I.version){ft(re,I,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,re.__webglTexture,o.TEXTURE0+R)}const be={[up]:o.REPEAT,[Pa]:o.CLAMP_TO_EDGE,[fp]:o.MIRRORED_REPEAT},We={[xn]:o.NEAREST,[Ah]:o.NEAREST_MIPMAP_NEAREST,[D_]:o.NEAREST_MIPMAP_LINEAR,[ai]:o.LINEAR,[vE]:o.LINEAR_MIPMAP_NEAREST,[fo]:o.LINEAR_MIPMAP_LINEAR},ye={[EE]:o.NEVER,[tS]:o.ALWAYS,[bE]:o.LESS,[$v]:o.LEQUAL,[TE]:o.EQUAL,[eS]:o.GEQUAL,[AE]:o.GREATER,[RE]:o.NOTEQUAL};function De(I,R){let re=R.magFilter,Ae=R.minFilter;if(R.type===ji&&R.format!==Fa&&R.format!==Oa&&t.has("OES_texture_float_linear")===!1&&((re!==xn||Ae!==xn&&Ae!==Ah)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),re=xn,Ae=Ae!==xn&&Ae!==ai&&R.mipmaps.length>0?Ah:xn),o.texParameteri(I,o.TEXTURE_WRAP_S,be[R.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,be[R.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,be[R.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,We[re]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,We[Ae]),R.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,ye[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===xn||R.minFilter!==D_&&R.minFilter!==fo||R.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const Me=t.get("EXT_texture_filter_anisotropic");o.texParameterf(I,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function xe(I,R){let re=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",Y),k(R));const Ae=R.source;let Me=T.get(Ae);Me===void 0&&(Me={},T.set(Ae,Me));const Pe=D(R);if(Pe!==I.__cacheKey){Me[Pe]===void 0&&(Me[Pe]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,re=!0),Me[Pe].usedTimes++;const Be=Me[I.__cacheKey];Be!==void 0&&(Me[I.__cacheKey].usedTimes--,Be.usedTimes===0&&G(R)),I.__cacheKey=Pe,I.__webglTexture=Me[Pe].texture}return re}function Ce(I,R,re){return Math.floor(Math.floor(I/re)/R)}function nt(I,R,re,Ae){const Pe=I.updateRanges;if(Pe.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,re,Ae,R.data);else{Pe.sort((Je,H)=>Je.start-H.start);let Be=0;for(let Je=1;Je<Pe.length;Je++){const H=Pe[Be],_e=Pe[Je],Re=H.start+H.count,Le=Ce(_e.start,R.width,4),Ge=Ce(H.start,R.width,4);_e.start<=Re+1&&Le===Ge&&Ce(_e.start+_e.count-1,R.width,4)===Le?H.count=Math.max(H.count,_e.start+_e.count-H.start):(++Be,Pe[Be]=_e)}Pe.length=Be+1;const ge=i.getParameter(o.UNPACK_ROW_LENGTH),ve=i.getParameter(o.UNPACK_SKIP_PIXELS),Ie=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let Je=0,H=Pe.length;Je<H;Je++){const _e=Pe[Je],Re=Math.floor(_e.start/4),Le=Math.ceil(_e.count/4),Ge=Re%R.width,He=Math.floor(Re/R.width),tt=Le,Te=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(o.UNPACK_SKIP_ROWS,He),i.texSubImage2D(o.TEXTURE_2D,0,Ge,He,tt,Te,re,Ae,R.data)}I.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ge),i.pixelStorei(o.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ie)}}function Ye(I,R,re){let Ae=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Ae=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Ae=o.TEXTURE_3D);const Me=xe(I,R),Pe=R.source;i.bindTexture(Ae,I.__webglTexture,o.TEXTURE0+re);const Be=s.get(Pe);if(Pe.version!==Be.__version||Me===!0){if(i.activeTexture(o.TEXTURE0+re),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const Te=zt.getPrimaries(zt.workingColorSpace),lt=R.colorSpace===ys?null:zt.getPrimaries(R.colorSpace),it=R.colorSpace===ys||Te===lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}i.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment);let ve=N(R.image,!1,l.maxTextureSize);ve=st(R,ve);const Ie=f.convert(R.format,R.colorSpace),Je=f.convert(R.type);let H=O(R.internalFormat,Ie,Je,R.normalized,R.colorSpace,R.isVideoTexture);De(Ae,R);let _e;const Re=R.mipmaps,Le=R.isVideoTexture!==!0,Ge=Be.__version===void 0||Me===!0,He=Pe.dataReady,tt=w(R,ve);if(R.isDepthTexture)H=v(R.format===Oa,R.type),Ge&&(Le?i.texStorage2D(o.TEXTURE_2D,1,H,ve.width,ve.height):i.texImage2D(o.TEXTURE_2D,0,H,ve.width,ve.height,0,Ie,Je,null));else if(R.isDataTexture)if(Re.length>0){Le&&Ge&&i.texStorage2D(o.TEXTURE_2D,tt,H,Re[0].width,Re[0].height);for(let Te=0,lt=Re.length;Te<lt;Te++)_e=Re[Te],Le?He&&i.texSubImage2D(o.TEXTURE_2D,Te,0,0,_e.width,_e.height,Ie,Je,_e.data):i.texImage2D(o.TEXTURE_2D,Te,H,_e.width,_e.height,0,Ie,Je,_e.data);R.generateMipmaps=!1}else Le?(Ge&&i.texStorage2D(o.TEXTURE_2D,tt,H,ve.width,ve.height),He&&nt(R,ve,Ie,Je)):i.texImage2D(o.TEXTURE_2D,0,H,ve.width,ve.height,0,Ie,Je,ve.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Le&&Ge&&i.texStorage3D(o.TEXTURE_2D_ARRAY,tt,H,Re[0].width,Re[0].height,ve.depth);for(let Te=0,lt=Re.length;Te<lt;Te++)if(_e=Re[Te],R.format!==ca)if(Ie!==null)if(Le){if(He)if(R.layerUpdates.size>0){const it=sv(_e.width,_e.height,R.format,R.type);for(const Xe of R.layerUpdates){const St=_e.data.subarray(Xe*it/_e.data.BYTES_PER_ELEMENT,(Xe+1)*it/_e.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Te,0,0,Xe,_e.width,_e.height,1,Ie,St)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Te,0,0,0,_e.width,_e.height,ve.depth,Ie,_e.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Te,H,_e.width,_e.height,ve.depth,0,_e.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?He&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Te,0,0,0,_e.width,_e.height,ve.depth,Ie,Je,_e.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Te,H,_e.width,_e.height,ve.depth,0,Ie,Je,_e.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Le&&Ge&&i.texStorage2D(o.TEXTURE_2D,tt,H,Re[0].width,Re[0].height);for(let Te=0,lt=Re.length;Te<lt;Te++)_e=Re[Te],R.format!==ca?Ie!==null?Le?He&&i.compressedTexSubImage2D(o.TEXTURE_2D,Te,0,0,_e.width,_e.height,Ie,_e.data):i.compressedTexImage2D(o.TEXTURE_2D,Te,H,_e.width,_e.height,0,_e.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?He&&i.texSubImage2D(o.TEXTURE_2D,Te,0,0,_e.width,_e.height,Ie,Je,_e.data):i.texImage2D(o.TEXTURE_2D,Te,H,_e.width,_e.height,0,Ie,Je,_e.data)}else if(R.isDataArrayTexture)if(Le){if(Ge&&i.texStorage3D(o.TEXTURE_2D_ARRAY,tt,H,ve.width,ve.height,ve.depth),He)if(R.layerUpdates.size>0){const Te=sv(ve.width,ve.height,R.format,R.type);for(const lt of R.layerUpdates){const it=ve.data.subarray(lt*Te/ve.data.BYTES_PER_ELEMENT,(lt+1)*Te/ve.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,lt,ve.width,ve.height,1,Ie,Je,it)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ie,Je,ve.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,H,ve.width,ve.height,ve.depth,0,Ie,Je,ve.data);else if(R.isData3DTexture)Le?(Ge&&i.texStorage3D(o.TEXTURE_3D,tt,H,ve.width,ve.height,ve.depth),He&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ie,Je,ve.data)):i.texImage3D(o.TEXTURE_3D,0,H,ve.width,ve.height,ve.depth,0,Ie,Je,ve.data);else if(R.isFramebufferTexture){if(Ge)if(Le)i.texStorage2D(o.TEXTURE_2D,tt,H,ve.width,ve.height);else{let Te=ve.width,lt=ve.height;for(let it=0;it<tt;it++)i.texImage2D(o.TEXTURE_2D,it,H,Te,lt,0,Ie,Je,null),Te>>=1,lt>>=1}}else if(R.isHTMLTexture){if(typeof o.texElementSubImage2D=="function"){const Te=o.canvas;if(Te.getAttribute("content")!=="drawable"&&Te.setAttribute("content","drawable"),ve.hasAttribute("drawable")||ve.setAttribute("drawable",""),ve.parentNode!==Te){Te.appendChild(ve),_.add(R),Te.onpaint=St=>{const rn=St.changedElements;for(const Hn of _)rn.includes(Hn.image)&&(Hn.needsUpdate=!0)},Te.requestPaint();return}let lt;try{lt=Te.getElementImageDefaultSize(ve)}catch(St){if(St.name!=="InvalidStateError")throw St;Te.requestPaint();return}const it=Math.ceil(lt.width),Xe=Math.ceil(lt.height);if(it===0||Xe===0)return;(Ge||I.__width!==it||I.__height!==Xe)&&(i.texImage2D(o.TEXTURE_2D,0,o.RGBA8,it,Xe,0,o.RGBA,o.UNSIGNED_BYTE,null),I.__width=it,I.__height=Xe),o.texElementSubImage2D(o.TEXTURE_2D,0,0,0,ve,{width:it,height:Xe}),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Le&&Ge){const Te=dt(Re[0]);i.texStorage2D(o.TEXTURE_2D,tt,H,Te.width,Te.height)}for(let Te=0,lt=Re.length;Te<lt;Te++)_e=Re[Te],Le?He&&i.texSubImage2D(o.TEXTURE_2D,Te,0,0,Ie,Je,_e):i.texImage2D(o.TEXTURE_2D,Te,H,Ie,Je,_e);R.generateMipmaps=!1}else if(Le){if(Ge){const Te=dt(ve);i.texStorage2D(o.TEXTURE_2D,tt,H,Te.width,Te.height)}He&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ie,Je,ve)}else i.texImage2D(o.TEXTURE_2D,0,H,Ie,Je,ve);B(R)&&R.mipmapsAutoUpdate===!0&&U(Ae),Be.__version=Pe.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ft(I,R,re){if(R.image.length!==6)return;const Ae=xe(I,R),Me=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+re);const Pe=s.get(Me);if(Me.version!==Pe.__version||Ae===!0){i.activeTexture(o.TEXTURE0+re);const Be=zt.getPrimaries(zt.workingColorSpace),ge=R.colorSpace===ys?null:zt.getPrimaries(R.colorSpace),ve=R.colorSpace===ys||Be===ge?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ie=R.isCompressedTexture||R.image[0].isCompressedTexture,Je=R.image[0]&&R.image[0].isDataTexture,H=[];for(let Xe=0;Xe<6;Xe++)!Ie&&!Je?H[Xe]=N(R.image[Xe],!0,l.maxCubemapSize):H[Xe]=Je?R.image[Xe].image:R.image[Xe],H[Xe]=st(R,H[Xe]);const _e=H[0],Re=f.convert(R.format,R.colorSpace),Le=f.convert(R.type);let Ge=O(R.internalFormat,Re,Le,R.normalized,R.colorSpace);const He=R.isVideoTexture!==!0,tt=Pe.__version===void 0||Ae===!0,Te=Me.dataReady;let lt=w(R,_e);De(o.TEXTURE_CUBE_MAP,R);let it;if(R.isDepthTexture){if(Ge=v(R.format===Oa,R.type),tt)if(He)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ge,_e.width,_e.height);else for(let Xe=0;Xe<6;Xe++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Ge,_e.width,_e.height,0,Re,Le,null)}else if(Ie){He&&tt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,lt,Ge,_e.width,_e.height);for(let Xe=0;Xe<6;Xe++){it=H[Xe].mipmaps;for(let St=0;St<it.length;St++){const rn=it[St];R.format!==ca?Re!==null?He?Te&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,St,0,0,rn.width,rn.height,Re,rn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,St,Ge,rn.width,rn.height,0,rn.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,St,0,0,rn.width,rn.height,Re,Le,rn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,St,Ge,rn.width,rn.height,0,Re,Le,rn.data)}}}else{if(it=R.mipmaps,He&&tt){it.length>0&&lt++;const Xe=dt(H[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,lt,Ge,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(Je){He?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,H[Xe].width,H[Xe].height,Re,Le,H[Xe].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Ge,H[Xe].width,H[Xe].height,0,Re,Le,H[Xe].data);for(let St=0;St<it.length;St++){const Hn=it[St].image[Xe].image;He?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,St+1,0,0,Hn.width,Hn.height,Re,Le,Hn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,St+1,Ge,Hn.width,Hn.height,0,Re,Le,Hn.data)}}else{He?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Re,Le,H[Xe]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Ge,Re,Le,H[Xe]);for(let St=0;St<it.length;St++){const rn=it[St];He?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,St+1,0,0,Re,Le,rn.image[Xe]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,St+1,Ge,Re,Le,rn.image[Xe])}}}B(R)&&R.mipmapsAutoUpdate===!0&&U(o.TEXTURE_CUBE_MAP),Pe.__version=Me.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Ze(I,R,re,Ae,Me,Pe){const Be=f.convert(re.format,re.colorSpace),ge=f.convert(re.type),ve=O(re.internalFormat,Be,ge,re.normalized,re.colorSpace),Ie=s.get(R),Je=s.get(re);if(Je.__renderTarget=R,!Ie.__hasExternalTextures){const H=Math.max(1,R.width>>Pe),_e=Math.max(1,R.height>>Pe);Me===o.TEXTURE_3D||Me===o.TEXTURE_2D_ARRAY?i.texImage3D(Me,Pe,ve,H,_e,R.depth,0,Be,ge,null):i.texImage2D(Me,Pe,ve,H,_e,0,Be,ge,null)}i.bindFramebuffer(o.FRAMEBUFFER,I),Ue(R)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ae,Me,Je.__webglTexture,0,Gt(R)):(Me===o.TEXTURE_2D||Me>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Ae,Me,Je.__webglTexture,Pe),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ct(I,R,re){if(o.bindRenderbuffer(o.RENDERBUFFER,I),R.depthBuffer){const Ae=R.depthTexture,Me=Ae&&Ae.isDepthTexture?Ae.type:null,Pe=v(R.stencilBuffer,Me),Be=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ue(R)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Gt(R),Pe,R.width,R.height):re?o.renderbufferStorageMultisample(o.RENDERBUFFER,Gt(R),Pe,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Pe,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Be,o.RENDERBUFFER,I)}else{const Ae=R.textures;for(let Me=0;Me<Ae.length;Me++){const Pe=Ae[Me],Be=f.convert(Pe.format,Pe.colorSpace),ge=f.convert(Pe.type),ve=O(Pe.internalFormat,Be,ge,Pe.normalized,Pe.colorSpace);Ue(R)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Gt(R),ve,R.width,R.height):re?o.renderbufferStorageMultisample(o.RENDERBUFFER,Gt(R),ve,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,ve,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function gt(I,R,re){const Ae=R.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Me=s.get(R.depthTexture);Me.__renderTarget=R;const Pe=Ae?R.depthTexture.image[0]:R.depthTexture.image;(!Me.__webglTexture||Pe.width!==R.width||Pe.height!==R.height)&&(Pe.width=R.width,Pe.height=R.height,R.depthTexture.needsUpdate=!0),Ae?fe(R.depthTexture,0):K(R.depthTexture,0);const Be=Me.__webglTexture,ge=Gt(R),ve=Ae?o.TEXTURE_CUBE_MAP_POSITIVE_X+re:o.TEXTURE_2D,Ie=R.depthTexture.format===Oa?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(R.depthTexture.format===Fa)Ue(R)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ie,ve,Be,0,ge):o.framebufferTexture2D(o.FRAMEBUFFER,Ie,ve,Be,0);else if(R.depthTexture.format===Oa)Ue(R)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ie,ve,Be,0,ge):o.framebufferTexture2D(o.FRAMEBUFFER,Ie,ve,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(I){const R=s.get(I),re=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const Ae=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Ae){const Me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Ae.removeEventListener("dispose",Me)};Ae.addEventListener("dispose",Me),R.__depthDisposeCallback=Me}R.__boundDepthTexture=Ae}if(I.depthTexture&&!R.__autoAllocateDepthBuffer)if(re)for(let Ae=0;Ae<6;Ae++)gt(R.__webglFramebuffer[Ae],I,Ae);else I.texture.mipmaps.length>0?gt(R.__webglFramebuffer[0],I,0):gt(R.__webglFramebuffer,I,0);else if(re){R.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[Ae]),R.__webglDepthbuffer[Ae]===void 0)R.__webglDepthbuffer[Ae]=o.createRenderbuffer(),Ct(R.__webglDepthbuffer[Ae],I,!1);else{const Me=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pe=R.__webglDepthbuffer[Ae];o.bindRenderbuffer(o.RENDERBUFFER,Pe),o.framebufferRenderbuffer(o.FRAMEBUFFER,Me,o.RENDERBUFFER,Pe)}}else if(I.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),Ct(R.__webglDepthbuffer,I,!1);else{const Me=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pe=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Pe),o.framebufferRenderbuffer(o.FRAMEBUFFER,Me,o.RENDERBUFFER,Pe)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function cn(I,R,re){const Ae=s.get(I);R!==void 0&&Ze(Ae.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),re!==void 0&&Ht(I)}function Vt(I){const R=I.texture,re=s.get(I),Ae=s.get(R);I.addEventListener("dispose",Z),k(I);const Me=I.textures,Pe=I.isWebGLCubeRenderTarget===!0,Be=Me.length>1;if(Be||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=o.createTexture()),Ae.__version=R.version,d.memory.textures++),Pe){re.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(R.mipmaps.length>0){re.__webglFramebuffer[ge]=[];for(let ve=0;ve<R.mipmaps.length;ve++)re.__webglFramebuffer[ge][ve]=o.createFramebuffer()}else re.__webglFramebuffer[ge]=o.createFramebuffer()}else{if(R.mipmaps.length>0){re.__webglFramebuffer=[];for(let ge=0;ge<R.mipmaps.length;ge++)re.__webglFramebuffer[ge]=o.createFramebuffer()}else re.__webglFramebuffer=o.createFramebuffer();if(Be)for(let ge=0,ve=Me.length;ge<ve;ge++){const Ie=s.get(Me[ge]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=o.createTexture(),d.memory.textures++)}if(I.samples>0&&Ue(I)===!1){re.__webglMultisampledFramebuffer=o.createFramebuffer(),re.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let ge=0;ge<Me.length;ge++){const ve=Me[ge];re.__webglColorRenderbuffer[ge]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,re.__webglColorRenderbuffer[ge]);const Ie=f.convert(ve.format,ve.colorSpace),Je=f.convert(ve.type),H=O(ve.internalFormat,Ie,Je,ve.normalized,ve.colorSpace,I.isXRRenderTarget===!0),_e=Gt(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,_e,H,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ge,o.RENDERBUFFER,re.__webglColorRenderbuffer[ge])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(re.__webglDepthRenderbuffer=o.createRenderbuffer(),Ct(re.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Pe){i.bindTexture(o.TEXTURE_CUBE_MAP,Ae.__webglTexture),De(o.TEXTURE_CUBE_MAP,R);for(let ge=0;ge<6;ge++)if(R.mipmaps.length>0)for(let ve=0;ve<R.mipmaps.length;ve++)Ze(re.__webglFramebuffer[ge][ve],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ve);else Ze(re.__webglFramebuffer[ge],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);B(R)?U(o.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}else if(Be){for(let ge=0,ve=Me.length;ge<ve;ge++){const Ie=Me[ge],Je=s.get(Ie);let H=o.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(H=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(H,Je.__webglTexture),De(H,Ie),Ze(re.__webglFramebuffer,I,Ie,o.COLOR_ATTACHMENT0+ge,H,0),B(Ie)&&U(H)}i.unbindTexture()}else{let ge=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ge,Ae.__webglTexture),De(ge,R),R.mipmaps.length>0)for(let ve=0;ve<R.mipmaps.length;ve++)Ze(re.__webglFramebuffer[ve],I,R,o.COLOR_ATTACHMENT0,ge,ve);else Ze(re.__webglFramebuffer,I,R,o.COLOR_ATTACHMENT0,ge,0);B(R)?U(ge):R.mipmaps.length>0&&o.texParameteri(ge,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}I.depthBuffer&&Ht(I)}function X(I){const R=I.textures;for(let re=0,Ae=R.length;re<Ae;re++){const Me=R[re];if(B(Me)&&Me.mipmapsAutoUpdate===!0){const Pe=P(I),Be=s.get(Me).__webglTexture;i.bindTexture(Pe,Be),U(Pe),i.unbindTexture()}}}const $t=[];function Tt(I){if(I.samples>0){if(Ue(I)===!1){const R=I.textures,re=I.width,Ae=I.height;let Me=o.COLOR_BUFFER_BIT;const Pe=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Be=s.get(I),ge=R.length>1;if(ge)for(let Ie=0;Ie<R.length;Ie++)i.bindFramebuffer(o.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ie,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Be.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ie,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ie=0;Ie<R.length;Ie++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Me|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Me|=o.STENCIL_BUFFER_BIT)),ge){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Be.__webglColorRenderbuffer[Ie]);const Je=s.get(R[Ie]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Je,0)}o.blitFramebuffer(0,0,re,Ae,0,0,re,Ae,Me,o.NEAREST),p===!0&&($t.length=0,$t.push(o.COLOR_ATTACHMENT0+Ie),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&$t.push(Pe),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,$t))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ge)for(let Ie=0;Ie<R.length;Ie++){i.bindFramebuffer(o.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ie,o.RENDERBUFFER,Be.__webglColorRenderbuffer[Ie]);const Je=s.get(R[Ie]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Be.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ie,o.TEXTURE_2D,Je,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&p){const R=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function Gt(I){return Math.min(l.maxSamples,I.samples)}function Ue(I){const R=s.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function jt(I){const R=d.render.frame;y.get(I)!==R&&(y.set(I,R),I.update())}function st(I,R){const re=I.colorSpace,Ae=I.format,Me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||re!==Bu&&re!==ys&&(zt.getTransfer(re)===Jt?(Ae!==ca||Me!==xi)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",re)),R}function dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(g.width=I.naturalWidth||I.width,g.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(g.width=I.displayWidth,g.height=I.displayHeight):(g.width=I.width,g.height=I.height),g}this.allocateTextureUnit=Fe,this.resetTextureUnits=ue,this.getTextureUnits=we,this.setTextureUnits=Ne,this.setTexture2D=K,this.setTexture2DArray=J,this.setTexture3D=he,this.setTextureCube=fe,this.rebindTextures=cn,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=Ue,this.dispose=te}function lR(o,t){function i(s,l=ys){let f;const d=zt.getTransfer(l);if(s===xi)return o.UNSIGNED_BYTE;if(s===Kp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Qp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Yv)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Zv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Wv)return o.BYTE;if(s===qv)return o.SHORT;if(s===Al)return o.UNSIGNED_SHORT;if(s===Zp)return o.INT;if(s===fa)return o.UNSIGNED_INT;if(s===ji)return o.FLOAT;if(s===da)return o.HALF_FLOAT;if(s===Kv)return o.ALPHA;if(s===Qv)return o.RGB;if(s===ca)return o.RGBA;if(s===Fa)return o.DEPTH_COMPONENT;if(s===Oa)return o.DEPTH_STENCIL;if(s===Jv)return o.RED;if(s===Jp)return o.RED_INTEGER;if(s===nr)return o.RG;if(s===$p)return o.RG_INTEGER;if(s===em)return o.RGBA_INTEGER;if(s===Nu||s===Du||s===Lu||s===Uu)if(d===Jt)if(f=t.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Nu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Du)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Lu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Uu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=t.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Nu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Du)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Lu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Uu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===dp||s===hp||s===pp||s===mp)if(f=t.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===dp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===hp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===pp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===mp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===gp||s===xp||s===_p||s===vp||s===Sp||s===zu||s===yp)if(f=t.get("WEBGL_compressed_texture_etc"),f!==null){if(s===gp||s===xp)return d===Jt?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===_p)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===vp)return f.COMPRESSED_R11_EAC;if(s===Sp)return f.COMPRESSED_SIGNED_R11_EAC;if(s===zu)return f.COMPRESSED_RG11_EAC;if(s===yp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Mp||s===Ep||s===bp||s===Tp||s===Ap||s===Rp||s===Cp||s===wp||s===Np||s===Dp||s===Lp||s===Up||s===Op||s===Pp)if(f=t.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Mp)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ep)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===bp)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Tp)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Ap)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Rp)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Cp)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===wp)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Np)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Dp)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Lp)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Up)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Op)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Pp)return d===Jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ip||s===zp||s===Fp)if(f=t.get("EXT_texture_compression_bptc"),f!==null){if(s===Ip)return d===Jt?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===zp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Fp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Bp||s===Hp||s===Fu||s===Gp)if(f=t.get("EXT_texture_compression_rgtc"),f!==null){if(s===Bp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Hp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Fu)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Gp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ho?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const cR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uR=`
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

}`;class fR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new fS(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new ir({vertexShader:cR,fragmentShader:uR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new An(new Wu(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dR extends ar{constructor(t,i){super();const s=this;let l=null,f=1,d=null,m="local-floor",p=1,g=null,y=null,_=null,S=null,T=null,b=null;const L=typeof XRWebGLBinding<"u",M=new fR,E={},N=i.getContextAttributes();let B=null,U=null;const P=[],O=[],v=new Rt;let w=null,k=null;const F=new Di;F.viewport=new ln;const Y=new Di;Y.viewport=new ln;const Z=[F,Y],V=new vb;let ne=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let K=P[D];return K===void 0&&(K=new zh,P[D]=K),K.getTargetRaySpace()},this.getControllerGrip=function(D){let K=P[D];return K===void 0&&(K=new zh,P[D]=K),K.getGripSpace()},this.getHand=function(D){let K=P[D];return K===void 0&&(K=new zh,P[D]=K),K.getHandSpace()};function j(D){const K=O.indexOf(D.inputSource);if(K===-1)return;const J=P[K];J!==void 0&&(J.update(D.inputSource,D.frame,g||d),J.dispatchEvent({type:D.type,data:D.inputSource}))}function G(){l.removeEventListener("select",j),l.removeEventListener("selectstart",j),l.removeEventListener("selectend",j),l.removeEventListener("squeeze",j),l.removeEventListener("squeezestart",j),l.removeEventListener("squeezeend",j),l.removeEventListener("end",G),l.removeEventListener("inputsourceschange",ae);for(let D=0;D<P.length;D++){const K=O[D];K!==null&&(O[D]=null,P[D].disconnect(K))}ne=null,te=null,M.reset();for(const D in E)delete E[D];if(t.setRenderTarget(B),T=null,S=null,_=null,l=null,U=null,Fe.stop(),s.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),k!==null){const D=k.camera;D.fov=k.fov,D.zoom=k.zoom,D.updateProjectionMatrix(),k=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){f=D,s.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){m=D,s.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(D){g=D},this.getBaseLayer=function(){return S!==null?S:T},this.getBinding=function(){return _===null&&L&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(D){if(l=D,l!==null){if(B=t.getRenderTarget(),l.addEventListener("select",j),l.addEventListener("selectstart",j),l.addEventListener("selectend",j),l.addEventListener("squeeze",j),l.addEventListener("squeezestart",j),l.addEventListener("squeezeend",j),l.addEventListener("end",G),l.addEventListener("inputsourceschange",ae),N.xrCompatible!==!0&&await i.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,he=null,fe=null;N.depth&&(fe=N.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,J=N.stencil?Oa:Fa,he=N.stencil?ho:fa);const be={colorFormat:i.RGBA8,depthFormat:fe,scaleFactor:f};_=this.getBinding(),S=_.createProjectionLayer(be),l.updateRenderState({layers:[S]}),t.setPixelRatio(1),t.setSize(S.textureWidth,S.textureHeight,!1),U=new ua(S.textureWidth,S.textureHeight,{format:ca,type:xi,depthTexture:new po(S.textureWidth,S.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:N.stencil,colorSpace:t.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const J={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:f};T=new XRWebGLLayer(l,i,J),l.updateRenderState({baseLayer:T}),t.setPixelRatio(1),t.setSize(T.framebufferWidth,T.framebufferHeight,!1),U=new ua(T.framebufferWidth,T.framebufferHeight,{format:ca,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:T.ignoreDepthValues===!1,resolveStencilBuffer:T.ignoreDepthValues===!1,storeMultisampledDepthBuffer:T.ignoreDepthValues===!1,storeMultisampledStencilBuffer:T.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),g=null,d=await l.requestReferenceSpace(m),Fe.setContext(l),Fe.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ae(D){for(let K=0;K<D.removed.length;K++){const J=D.removed[K],he=O.indexOf(J);he>=0&&(O[he]=null,P[he].disconnect(J))}for(let K=0;K<D.added.length;K++){const J=D.added[K];let he=O.indexOf(J);if(he===-1){for(let be=0;be<P.length;be++)if(be>=O.length){O.push(J),he=be;break}else if(O[be]===null){O[be]=J,he=be;break}if(he===-1)break}const fe=P[he];fe&&fe.connect(J)}}function ie(D,K){K===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(K.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(l===null)return;let K=D.near,J=D.far;M.texture!==null&&(M.depthNear>0&&(K=M.depthNear),M.depthFar>0&&(J=M.depthFar)),V.near=Y.near=F.near=K,V.far=Y.far=F.far=J,(ne!==V.near||te!==V.far)&&(l.updateRenderState({depthNear:V.near,depthFar:V.far}),ne=V.near,te=V.far),V.layers.mask=D.layers.mask|6,F.layers.mask=V.layers.mask&-5,Y.layers.mask=V.layers.mask&-3;const he=D.parent,fe=V.cameras;ie(V,he);for(let be=0;be<fe.length;be++)ie(fe[be],he);V.projectionMatrix.copy(F.projectionMatrix),V.projectionMatrixInverse.copy(F.projectionMatrixInverse),k===null&&D.isPerspectiveCamera&&(k={camera:D,fov:D.fov,zoom:D.zoom}),ue(D,V,he)};function ue(D,K,J){J===null?D.matrix.copy(K.matrixWorld):(D.matrix.copy(J.matrixWorld),D.matrix.invert(),D.matrix.multiply(K.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(K.projectionMatrix),D.projectionMatrixInverse.copy(K.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Vp*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(S===null&&T===null))return p},this.setFoveation=function(D){p=D,S!==null&&(S.fixedFoveation=D),T!==null&&T.fixedFoveation!==void 0&&(T.fixedFoveation=D)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(V)},this.getCameraTexture=function(D){return E[D]};let we=null;function Ne(D,K){if(y=K.getViewerPose(g||d),b=K,y!==null){const J=y.views;T!==null&&(t.setRenderTargetFramebuffer(U,T.framebuffer),t.setRenderTarget(U));let he=!1;J.length!==V.cameras.length&&(V.cameras.length=0,he=!0);for(let ye=0;ye<J.length;ye++){const De=J[ye];let xe=null;if(T!==null)xe=T.getViewport(De);else{const nt=_.getViewSubImage(S,De);xe=nt.viewport,ye===0&&(t.setRenderTargetTextures(U,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(U))}let Ce=Z[ye];Ce===void 0&&(Ce=new Di,Ce.layers.enable(ye),Ce.viewport=new ln,Z[ye]=Ce),Ce.matrix.fromArray(De.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(De.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(xe.x,xe.y,xe.width,xe.height),ye===0&&(V.matrix.copy(Ce.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),he===!0&&V.cameras.push(Ce)}const fe=l.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&L){_=s.getBinding();const ye=_.getDepthInformation(J[0]);ye&&ye.isValid&&ye.texture&&M.init(ye,l.renderState)}if(fe&&fe.includes("camera-access")&&L){t.state.unbindTexture(),_=s.getBinding();for(let ye=0;ye<J.length;ye++){const De=J[ye].camera;if(De){let xe=E[De];xe||(xe=new fS,E[De]=xe);const Ce=_.getCameraImage(De);xe.sourceTexture=Ce}}}}for(let J=0;J<P.length;J++){const he=O[J],fe=P[J];he!==null&&fe!==void 0&&fe.update(he,K,g||d)}we&&we(D,K),K.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:K}),b=null}const Fe=new gS;Fe.setAnimationLoop(Ne),this.setAnimationLoop=function(D){we=D},this.dispose=function(){}}}const hR=new pn,RS=new xt;RS.set(-1,0,0,0,1,0,0,0,1);function pR(o,t){function i(M,E){M.matrixAutoUpdate===!0&&M.updateMatrix(),E.value.copy(M.matrix)}function s(M,E){E.color.getRGB(M.fogColor.value,dS(o)),E.isFog?(M.fogNear.value=E.near,M.fogFar.value=E.far):E.isFogExp2&&(M.fogDensity.value=E.density)}function l(M,E,N,B,U){E.isNodeMaterial?E.uniformsNeedUpdate=!1:E.isMeshBasicMaterial?f(M,E):E.isMeshLambertMaterial?(f(M,E),E.envMap&&(M.envMapIntensity.value=E.envMapIntensity)):E.isMeshToonMaterial?(f(M,E),_(M,E)):E.isMeshPhongMaterial?(f(M,E),y(M,E),E.envMap&&(M.envMapIntensity.value=E.envMapIntensity)):E.isMeshStandardMaterial?(f(M,E),S(M,E),E.isMeshPhysicalMaterial&&T(M,E,U)):E.isMeshMatcapMaterial?(f(M,E),b(M,E)):E.isMeshDepthMaterial?f(M,E):E.isMeshDistanceMaterial?(f(M,E),L(M,E)):E.isMeshNormalMaterial?f(M,E):E.isLineBasicMaterial?(d(M,E),E.isLineDashedMaterial&&m(M,E)):E.isPointsMaterial?p(M,E,N,B):E.isSpriteMaterial?g(M,E):E.isShadowMaterial?(M.color.value.copy(E.color),M.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function f(M,E){M.opacity.value=E.opacity,E.color&&M.diffuse.value.copy(E.color),E.emissive&&M.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(M.map.value=E.map,i(E.map,M.mapTransform)),E.alphaMap&&(M.alphaMap.value=E.alphaMap,i(E.alphaMap,M.alphaMapTransform)),E.bumpMap&&(M.bumpMap.value=E.bumpMap,i(E.bumpMap,M.bumpMapTransform),M.bumpScale.value=E.bumpScale,E.side===si&&(M.bumpScale.value*=-1)),E.normalMap&&(M.normalMap.value=E.normalMap,i(E.normalMap,M.normalMapTransform),M.normalScale.value.copy(E.normalScale),E.side===si&&M.normalScale.value.negate()),E.displacementMap&&(M.displacementMap.value=E.displacementMap,i(E.displacementMap,M.displacementMapTransform),M.displacementScale.value=E.displacementScale,M.displacementBias.value=E.displacementBias),E.emissiveMap&&(M.emissiveMap.value=E.emissiveMap,i(E.emissiveMap,M.emissiveMapTransform)),E.specularMap&&(M.specularMap.value=E.specularMap,i(E.specularMap,M.specularMapTransform)),E.alphaTest>0&&(M.alphaTest.value=E.alphaTest);const N=t.get(E),B=N.envMap,U=N.envMapRotation;B&&(M.envMap.value=B,M.envMapRotation.value.setFromMatrix4(hR.makeRotationFromEuler(U)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(RS),M.reflectivity.value=E.reflectivity,M.ior.value=E.ior,M.refractionRatio.value=E.refractionRatio),E.lightMap&&(M.lightMap.value=E.lightMap,M.lightMapIntensity.value=E.lightMapIntensity,i(E.lightMap,M.lightMapTransform)),E.aoMap&&(M.aoMap.value=E.aoMap,M.aoMapIntensity.value=E.aoMapIntensity,i(E.aoMap,M.aoMapTransform))}function d(M,E){M.diffuse.value.copy(E.color),M.opacity.value=E.opacity,E.map&&(M.map.value=E.map,i(E.map,M.mapTransform))}function m(M,E){M.dashSize.value=E.dashSize,M.totalSize.value=E.dashSize+E.gapSize,M.scale.value=E.scale}function p(M,E,N,B){M.diffuse.value.copy(E.color),M.opacity.value=E.opacity,M.size.value=E.size*N,M.scale.value=B*.5,E.map&&(M.map.value=E.map,i(E.map,M.uvTransform)),E.alphaMap&&(M.alphaMap.value=E.alphaMap,i(E.alphaMap,M.alphaMapTransform)),E.alphaTest>0&&(M.alphaTest.value=E.alphaTest)}function g(M,E){M.diffuse.value.copy(E.color),M.opacity.value=E.opacity,M.rotation.value=E.rotation,E.map&&(M.map.value=E.map,i(E.map,M.mapTransform)),E.alphaMap&&(M.alphaMap.value=E.alphaMap,i(E.alphaMap,M.alphaMapTransform)),E.alphaTest>0&&(M.alphaTest.value=E.alphaTest)}function y(M,E){M.specular.value.copy(E.specular),M.shininess.value=Math.max(E.shininess,1e-4)}function _(M,E){E.gradientMap&&(M.gradientMap.value=E.gradientMap)}function S(M,E){M.metalness.value=E.metalness,E.metalnessMap&&(M.metalnessMap.value=E.metalnessMap,i(E.metalnessMap,M.metalnessMapTransform)),M.roughness.value=E.roughness,E.roughnessMap&&(M.roughnessMap.value=E.roughnessMap,i(E.roughnessMap,M.roughnessMapTransform)),E.envMap&&(M.envMapIntensity.value=E.envMapIntensity)}function T(M,E,N){M.ior.value=E.ior,E.diffuseRoughness>0&&(M.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=E.diffuseRoughnessMap,i(E.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),E.sheen>0&&(M.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),M.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(M.sheenColorMap.value=E.sheenColorMap,i(E.sheenColorMap,M.sheenColorMapTransform)),E.sheenRoughnessMap&&(M.sheenRoughnessMap.value=E.sheenRoughnessMap,i(E.sheenRoughnessMap,M.sheenRoughnessMapTransform))),E.clearcoat>0&&(M.clearcoat.value=E.clearcoat,M.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(M.clearcoatMap.value=E.clearcoatMap,i(E.clearcoatMap,M.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,i(E.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(M.clearcoatNormalMap.value=E.clearcoatNormalMap,i(E.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===si&&M.clearcoatNormalScale.value.negate())),E.dispersion>0&&(M.dispersion.value=E.dispersion),E.retroreflectivity>0&&(M.retroreflectivity.value=E.retroreflectivity),E.iridescence>0&&(M.iridescence.value=E.iridescence,M.iridescenceIOR.value=E.iridescenceIOR,M.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap&&(M.iridescenceMap.value=E.iridescenceMap,i(E.iridescenceMap,M.iridescenceMapTransform)),E.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=E.iridescenceThicknessMap,i(E.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),E.transmission>0&&(M.transmission.value=E.transmission,M.transmissionSamplerMap.value=N.texture,M.transmissionSamplerSize.value.set(N.width,N.height),E.transmissionMap&&(M.transmissionMap.value=E.transmissionMap,i(E.transmissionMap,M.transmissionMapTransform)),M.thickness.value=E.thickness,E.thicknessMap&&(M.thicknessMap.value=E.thicknessMap,i(E.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=E.attenuationDistance,M.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(M.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(M.anisotropyMap.value=E.anisotropyMap,i(E.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=E.specularIntensity,M.specularColor.value.copy(E.specularColor),E.specularColorMap&&(M.specularColorMap.value=E.specularColorMap,i(E.specularColorMap,M.specularColorMapTransform)),E.specularIntensityMap&&(M.specularIntensityMap.value=E.specularIntensityMap,i(E.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,E){E.matcap&&(M.matcap.value=E.matcap)}function L(M,E){const N=t.get(E).light;M.referencePosition.value.setFromMatrixPosition(N.matrixWorld),M.nearDistance.value=N.shadow.camera.near,M.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function mR(o,t,i,s){let l={},f={};function d(N,B){const U=B.program;s.uniformBlockBinding(N,U,l[N.id])}function m(N,B){let U=l[N.id];U===void 0&&(b(N),U=p(N),l[N.id]=U,N.addEventListener("dispose",M));const P=B.program;s.updateUBOMapping(N,P);const O=t.render.frame;f[N.id]!==O&&(g(N),f[N.id]=O)}function p(N){const B=o.createBuffer(),U=N.__size,P=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,B),o.bufferData(o.UNIFORM_BUFFER,U,P),o.bindBuffer(o.UNIFORM_BUFFER,null),B}function g(N){const B=l[N.id],U=N.uniforms,P=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,B);for(let O=0,v=U.length;O<v;O++){const w=U[O];if(Array.isArray(w))for(let k=0,F=w.length;k<F;k++)y(w[k],O,k,P);else y(w,O,0,P)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(N,B,U,P){if(S(N,B,U,P)===!0){const O=N.__offset,v=N.value;if(Array.isArray(v)){let w=0;for(let k=0;k<v.length;k++){const F=v[k],Y=L(F,!0);_(F,N.__data,w),w+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else _(v,N.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,N.__data)}}function _(N,B,U){typeof N=="number"||typeof N=="boolean"?B[U]=N:N.isMatrix3?(B[U]=N.elements[0],B[U+1]=N.elements[1],B[U+2]=N.elements[2],B[U+3]=0,B[U+4]=N.elements[3],B[U+5]=N.elements[4],B[U+6]=N.elements[5],B[U+7]=0,B[U+8]=N.elements[6],B[U+9]=N.elements[7],B[U+10]=N.elements[8],B[U+11]=0):ArrayBuffer.isView(N)?B.set(N.subarray(0,B.length-U),U):N.toArray(B,U)}function S(N,B,U,P){const O=N.value,v=B+"_"+U;if(Array.isArray(O)){P[v]===void 0&&(P[v]=[]);const w=P[v];let k=!1;for(let F=0;F<O.length;F++)T(O[F],w,F)===!0&&(k=!0);return k}return T(O,P,v)}function T(N,B,U){if(B[U]===void 0)return typeof N=="number"||typeof N=="boolean"?B[U]=N:ArrayBuffer.isView(N)?B[U]=N.slice():B[U]=N.clone(),!0;{const P=B[U];if(typeof N=="number"||typeof N=="boolean"){if(P!==N)return B[U]=N,!0}else{if(ArrayBuffer.isView(N))return!0;if(P.equals(N)===!1)return P.copy(N),!0}}return!1}function b(N){const B=N.uniforms;let U=0;const P=16;for(let v=0,w=B.length;v<w;v++){const k=Array.isArray(B[v])?B[v]:[B[v]];for(let F=0,Y=k.length;F<Y;F++){const Z=k[F],V=Array.isArray(Z.value)?Z.value:[Z.value],ne=Array.isArray(B[v])||Array.isArray(Z.value);let te=U;for(let G=0,ae=V.length;G<ae;G++){const ie=V[G],ue=L(ie,ne),we=U%P,Ne=we%ue.boundary,Fe=we+Ne;U+=Ne,Fe!==0&&P-Fe<ue.storage&&(U+=P-Fe),G===0&&(te=U),U+=ue.storage}const j=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new j((U-te)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=te}}const O=U%P;return O>0&&(U+=P-O),N.__size=U,N.__cache={},this}function L(N,B){const U={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(U.boundary=4,U.storage=4):N.isVector2?(U.boundary=8,U.storage=8):N.isVector3||N.isColor?(U.boundary=16,U.storage=12):N.isVector4?(U.boundary=16,U.storage=16):N.isMatrix3?(U.boundary=16,U.storage=48):N.isMatrix4?(U.boundary=16,U.storage=64):N.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(N)?(U.boundary=16,U.storage=N.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",N),B===!0&&(U.boundary=16,U.storage=Math.ceil(U.storage/16)*16),U}function M(N){const B=N.target;B.removeEventListener("dispose",M),o.deleteBuffer(l[B.id]),delete l[B.id],delete f[B.id]}function E(){for(const N in l)o.deleteBuffer(l[N]);l={},f={}}return{bind:d,update:m,dispose:E}}const gR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let oa=null;function xR(){return oa===null&&(oa=new rb(gR,16,16,nr,da),oa.name="DFG_LUT",oa.minFilter=ai,oa.magFilter=ai,oa.wrapS=Pa,oa.wrapT=Pa,oa.generateMipmaps=!1,oa.needsUpdate=!0),oa}class _R{constructor(t={}){const{canvas:i=NE(),context:s=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:m=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:S=!1,outputBufferType:T=xi}=t;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=d;const L=T,M=new Set([em,$p,Jp]),E=new Set([xi,fa,Al,ho,Kp,Qp]),N=new Uint32Array(4),B=new Int32Array(4),U={textures:[],min:[],max:[],resolution:[],intensity:[]};let P=null,O=null;const v=[],w=[];let k=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ia,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let Y=!1,Z=null,V=null,ne=null,te=null;this._outputColorSpace=Ni;let j=0,G=0,ae=null,ie=-1,ue=null;const we=new ln,Ne=new ln;let Fe=null;const D=new wt(0);let K=0,J=i.width,he=i.height,fe=1,be=null,We=null;const ye=new ln(0,0,J,he),De=new ln(0,0,J,he);let xe=!1;const Ce=new Cl,nt=new sm;let Ye=!1,ft=!1;const Ze=new pn,Ct=new pe,gt=new ln,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let cn=!1;function Vt(){return ae===null?fe:1}let X=s;function $t(C,q){return i.getContext(C,q)}let Tt,Gt,Ue,jt,st,dt,I,R,re,Ae,Me,Pe,Be,ge,ve,Ie,Je,H,_e,Re,Le,Ge,He;try{const C={alpha:!0,depth:l,stencil:f,antialias:m,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:y,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${qp}`),i.addEventListener("webglcontextlost",lt,!1),i.addEventListener("webglcontextrestored",it,!1),i.addEventListener("webglcontextcreationerror",Xe,!1),X===null){const q="webgl2";if(X=$t(q,C),X===null)throw $t(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(C){throw i.removeEventListener("webglcontextlost",lt,!1),i.removeEventListener("webglcontextrestored",it,!1),i.removeEventListener("webglcontextcreationerror",Xe,!1),Wt("WebGLRenderer: "+C.message),C}function tt(){Tt=new yA(X),Tt.init(),Le=new lR(X,Tt),Gt=new uA(X,Tt,t,Le),Ue=new rR(X,Tt),Gt.reversedDepthBuffer&&S&&Ue.buffers.depth.setReversed(!0),V=X.createFramebuffer(),ne=X.createFramebuffer(),te=X.createFramebuffer(),jt=new bA(X),st=new W3,dt=new oR(X,Tt,Ue,st,Gt,Le,jt),I=new SA(F),R=new Mb(X),Ge=new lA(X,R),re=new MA(X,R,jt,Ge),Ae=new AA(X,re,R,Ge,jt),H=new TA(X,Gt,dt),ve=new fA(st),Me=new X3(F,I,Tt,Gt,Ge,ve),Pe=new pR(F,st),Be=new Y3,ge=new eR(Tt),Je=new oA(F,I,Ue,Ae,b,p),Ie=new sR(F,Ae,Gt),He=new mR(X,jt,Gt,Ue),_e=new cA(X,Tt,jt),Re=new EA(X,Tt,jt),jt.programs=Me.programs,F.capabilities=Gt,F.extensions=Tt,F.properties=st,F.renderLists=Be,F.shadowMap=Ie,F.state=Ue,F.info=jt}L!==xi&&(k=new CA(L,i.width,i.height,m,l,f));const Te=new dR(F,X);this.xr=Te,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const C=Tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(C){C===void 0||C===fe||(fe=C,this.setSize(J,he,!1))},this.getSize=function(C){return C.set(J,he)},this.setSize=function(C,q,me=!0){if(Te.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=C,he=q,i.width=Math.floor(C*fe),i.height=Math.floor(q*fe),me===!0&&(i.style.width=C+"px",i.style.height=q+"px"),k!==null&&k.setSize(i.width,i.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(J*fe,he*fe).floor()},this.setDrawingBufferSize=function(C,q,me){J=C,he=q,fe=me,i.width=Math.floor(C*me),i.height=Math.floor(q*me),k!==null&&k.setSize(i.width,i.height),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(L===xi){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(we)},this.getViewport=function(C){return C.copy(ye)},this.setViewport=function(C,q,me,oe){C.isVector4?ye.set(C.x,C.y,C.z,C.w):ye.set(C,q,me,oe),Ue.viewport(we.copy(ye).multiplyScalar(Vt()).round())},this.getScissor=function(C){return C.copy(De)},this.setScissor=function(C,q,me,oe){C.isVector4?De.set(C.x,C.y,C.z,C.w):De.set(C,q,me,oe),Ue.scissor(Ne.copy(De).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(C){Ue.setScissorTest(xe=C)},this.setOpaqueSort=function(C){be=C},this.setTransparentSort=function(C){We=C},this.getClearColor=function(C){return C.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,me=!0){let oe=0;if(C){let ce=!1;if(ae!==null){const Oe=ae.texture.format;ce=M.has(Oe)}if(ce){const Oe=ae.texture.type,Ke=E.has(Oe),ze=Je.getClearColor(),ke=Je.getClearAlpha(),at=ze.r,ct=ze.g,_t=ze.b;Ke?(N[0]=at,N[1]=ct,N[2]=_t,N[3]=ke,X.clearBufferuiv(X.COLOR,0,N)):(B[0]=at,B[1]=ct,B[2]=_t,B[3]=ke,X.clearBufferiv(X.COLOR,0,B))}else oe|=X.COLOR_BUFFER_BIT}q&&(oe|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(oe|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&X.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),Z=C},this.dispose=function(){i.removeEventListener("webglcontextlost",lt,!1),i.removeEventListener("webglcontextrestored",it,!1),i.removeEventListener("webglcontextcreationerror",Xe,!1),k!==null&&k.dispose(),Je.dispose(),Be.dispose(),ge.dispose(),dt.dispose(),st.dispose(),I.dispose(),Ae.dispose(),re.dispose(),Ge.dispose(),He.dispose(),Me.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Ha),Te.removeEventListener("sessionend",vo),ha.stop()};function lt(C){C.preventDefault(),O_("WebGLRenderer: Context Lost."),Y=!0}function it(){O_("WebGLRenderer: Context Restored."),Y=!1;const C=jt.autoReset,q=Ie.enabled,me=Ie.autoUpdate,oe=Ie.needsUpdate,ce=Ie.type;tt(),jt.autoReset=C,Ie.enabled=q,Ie.autoUpdate=me,Ie.needsUpdate=oe,Ie.type=ce}function Xe(C){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function St(C){const q=C.target;q.removeEventListener("dispose",St),rn(q)}function rn(C){Hn(C),st.remove(C)}function Hn(C){const q=st.get(C).programs;q!==void 0&&(q.forEach(function(me){Me.releaseProgram(me)}),(C.isShaderMaterial||C.isNodeMaterial)&&Me.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,me,oe,ce,Oe){q===null&&(q=Ht);const Ke=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,ze=Ll(C,q,me,oe,ce);Ue.setMaterial(oe,Ke);let ke=me.index,at=1;if(oe.wireframe===!0){if(ke=re.getWireframeAttribute(me),ke===void 0)return;at=2}const ct=me.drawRange,_t=me.attributes.position;let je=ct.start*at,Et=(ct.start+ct.count)*at;Oe!==null&&(je=Math.max(je,Oe.start*at),Et=Math.min(Et,(Oe.start+Oe.count)*at)),ke!==null?(je=Math.max(je,0),Et=Math.min(Et,ke.count)):_t!=null&&(je=Math.max(je,0),Et=Math.min(Et,_t.count));const on=Et-je;if(on<0||on===1/0)return;Ge.setup(ce,oe,ze,me,ke);let Yt,It=_e;if(ke!==null&&(Yt=R.get(ke),It=Re,It.setIndex(Yt)),ce.isMesh)oe.wireframe===!0?(Ue.setLineWidth(oe.wireframeLinewidth*Vt()),It.setMode(X.LINES)):It.setMode(X.TRIANGLES);else if(ce.isLine){let fn=oe.linewidth;fn===void 0&&(fn=1),Ue.setLineWidth(fn*Vt()),ce.isLineSegments?It.setMode(X.LINES):ce.isLineLoop?It.setMode(X.LINE_LOOP):It.setMode(X.LINE_STRIP)}else ce.isPoints?It.setMode(X.POINTS):ce.isSprite&&It.setMode(X.TRIANGLES);if(ce.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))It.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{const fn=ce._multiDrawStarts,$e=ce._multiDrawCounts,wn=ce._multiDrawCount,Ft=ke?R.get(ke).bytesPerElement:1,pa=st.get(oe).currentProgram.getUniforms();for(let ht=0;ht<wn;ht++)pa.setValue(X,"_gl_DrawID",ht),It.render(fn[ht]/Ft,$e[ht])}else if(ce.isInstancedMesh)It.renderInstances(je,on,ce.count);else if(me.isInstancedBufferGeometry){const fn=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,$e=Math.min(me.instanceCount,fn);It.renderInstances(je,on,$e)}else It.render(je,on)};function Ts(C,q,me,oe){Z!==null&&C.isNodeMaterial&&Z.setObject(oe,C),Ye===!0&&ve.setState(C,me,!1),C.transparent===!0&&C.side===Ua&&C.forceSinglePass===!1?(C.side=si,C.needsUpdate=!0,ka(C,q,oe),C.side=er,C.needsUpdate=!0,ka(C,q,oe),C.side=Ua):ka(C,q,oe)}this.compile=function(C,q,me=null){me===null&&(me=C),Z!==null&&Z.renderStart(C,q,me),O=ge.get(me),O.init(q),w.push(O),me.traverseVisible(function(ce){ce.isLight&&ce.layers.test(q.layers)&&(O.pushLight(ce),ce.castShadow&&O.pushShadow(ce))}),C!==me&&C.traverseVisible(function(ce){ce.isLight&&ce.layers.test(q.layers)&&(O.pushLight(ce),ce.castShadow&&O.pushShadow(ce))}),O.setupLights(),Z!==null&&Z.updateLights(O.state.lightsArray),ft=this.localClippingEnabled,Ye=ve.init(this.clippingPlanes,ft),Ye===!0&&ve.setGlobalState(this.clippingPlanes,q),Z!==null&&Ie.render(O.state.shadowsArray,me,q);const oe=new Set;return C.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;const Oe=ce.material;if(Oe)if(Array.isArray(Oe))for(let Ke=0;Ke<Oe.length;Ke++){const ze=Oe[Ke];Ts(ze,me,q,ce),oe.add(ze)}else Ts(Oe,me,q,ce),oe.add(Oe)}),O=w.pop(),Z!==null&&Z.renderEnd(),oe},this.compileAsync=function(C,q,me=null){const oe=this.compile(C,q,me);return new Promise(ce=>{function Oe(){if(oe.forEach(function(Ke){const ke=st.get(Ke).currentProgram;(ke===void 0||ke.isReady())&&oe.delete(Ke)}),oe.size===0){ce(C);return}setTimeout(Oe,10)}Tt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Li=null;function sr(C){Li&&Li(C)}function Ha(){ha.stop()}function vo(){ha.start()}const ha=new gS;ha.setAnimationLoop(sr),typeof self<"u"&&ha.setContext(self),this.setAnimationLoop=function(C){Li=C,Te.setAnimationLoop(C),C===null?ha.stop():ha.start()},Te.addEventListener("sessionstart",Ha),Te.addEventListener("sessionend",vo),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;Z!==null&&Z.renderStart(C,q);const me=Te.enabled===!0&&Te.isPresenting===!0,oe=k!==null&&(ae===null||me)&&k.begin(F,ae);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(q),q=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(F,C,q,ae),O=ge.get(C,w.length),O.init(q),O.state.textureUnits=dt.getTextureUnits(),w.push(O),Ze.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?nt.setFromArrayCamera(q):Ce.setFromProjectionMatrix(Ze,Xi,q.reversedDepth),ft=this.localClippingEnabled,Ye=ve.init(this.clippingPlanes,ft),P=Be.get(C,v.length),P.init(),v.push(P),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){const Ke=F.xr.getDepthSensingMesh();Ke!==null&&rr(Ke,q,-1/0,F.sortObjects)}rr(C,q,0,F.sortObjects),P.finish(),Z!==null&&Z.updateLights(O.state.lightsArray),F.sortObjects===!0&&P.sort(be,We),cn=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,cn&&Je.addToRenderList(P,C),this.info.autoReset===!0&&this.info.reset(),Ye===!0&&ve.beginShadows();const ce=O.state.shadowsArray;if(Ie.render(ce,C,q),Ye===!0&&ve.endShadows(),(oe&&k.hasRenderPass())===!1){const Ke=P.opaque,ze=P.transmissive;if(O.setupLights(),q.isArrayCamera){const ke=q.cameras;if(ze.length>0)for(let at=0,ct=ke.length;at<ct;at++){const _t=ke[at];Ga(Ke,ze,C,_t)}cn&&Je.render(C);for(let at=0,ct=ke.length;at<ct;at++){const _t=ke[at];or(P,C,_t,_t.viewport)}}else ze.length>0&&Ga(Ke,ze,C,q),cn&&Je.render(C),or(P,C,q)}ae!==null&&G===0&&(dt.updateMultisampleRenderTarget(ae),dt.updateRenderTargetMipmap(ae)),oe&&k.end(F),C.isScene===!0&&C.onAfterRender(F,C,q),Ge.resetDefaultState(),ie=-1,ue=null,w.pop(),w.length>0?(O=w[w.length-1],dt.setTextureUnits(O.state.textureUnits),Ye===!0&&ve.setGlobalState(F.clippingPlanes,O.state.camera)):O=null,v.pop(),v.length>0?P=v[v.length-1]:P=null,Z!==null&&Z.renderEnd()};function rr(C,q,me,oe){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)me=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)O.pushLight(C),C.castShadow&&O.pushShadow(C);else if(C.isSprite){const Ke=q.isArrayCamera?nt:Ce;if(!C.frustumCulled||C.intersectsFrustum(Ke)){oe&&gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ze);const ze=Ae.update(C),ke=C.material;ke.visible&&P.push(C,ze,ke,me,gt.z,null,q)}}else if(C.isMesh||C.isLine||C.isPoints){const Ke=q.isArrayCamera?nt:Ce;if(!C.frustumCulled||C.intersectsFrustum(Ke)){const ze=Ae.update(C),ke=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),gt.copy(C.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),gt.copy(ze.boundingSphere.center)),gt.applyMatrix4(C.matrixWorld).applyMatrix4(Ze)),Array.isArray(ke)){const at=ze.groups;for(let ct=0,_t=at.length;ct<_t;ct++){const je=at[ct],Et=ke[je.materialIndex];Et&&Et.visible&&P.push(C,ze,Et,me,gt.z,je,q)}}else ke.visible&&P.push(C,ze,ke,me,gt.z,null,q)}}}const Oe=C.children;for(let Ke=0,ze=Oe.length;Ke<ze;Ke++)rr(Oe[Ke],q,me,oe)}function or(C,q,me,oe){const{opaque:ce,transmissive:Oe,transparent:Ke}=C;O.setupLightsView(me),Ye===!0&&ve.setGlobalState(F.clippingPlanes,me),oe&&Ue.viewport(we.copy(oe)),ce.length>0&&lr(ce,q,me),Oe.length>0&&lr(Oe,q,me),Ke.length>0&&lr(Ke,q,me),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Ga(C,q,me,oe){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[oe.id]===void 0){const je=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[oe.id]=new ua(1,1,{generateMipmaps:!0,type:je?da:xi,minFilter:fo,samples:Math.max(4,Gt.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}const Oe=O.state.transmissionRenderTarget[oe.id],Ke=oe.viewport||we;Oe.setSize(Ke.z*F.transmissionResolutionScale,Ke.w*F.transmissionResolutionScale);const ze=F.getRenderTarget(),ke=F.getActiveCubeFace(),at=F.getActiveMipmapLevel();F.setRenderTarget(Oe),F.getClearColor(D),K=F.getClearAlpha(),K<1&&F.setClearColor(16777215,.5),F.clear(),cn&&Je.render(me);const ct=F.toneMapping;F.toneMapping=Ia;const _t=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),O.setupLightsView(oe),Ye===!0&&ve.setGlobalState(F.clippingPlanes,oe),lr(C,me,oe),dt.updateMultisampleRenderTarget(Oe),dt.updateRenderTargetMipmap(Oe),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Et=0,on=q.length;Et<on;Et++){const Yt=q[Et],{object:It,geometry:fn,material:$e,group:wn}=Yt;if($e.side===Ua&&It.layers.test(oe.layers)){const Ft=$e.side;$e.side=si,$e.needsUpdate=!0,So(It,me,oe,fn,$e,wn),$e.side=Ft,$e.needsUpdate=!0,je=!0}}je===!0&&(dt.updateMultisampleRenderTarget(Oe),dt.updateRenderTargetMipmap(Oe))}F.setRenderTarget(ze,ke,at),F.setClearColor(D,K),_t!==void 0&&(oe.viewport=_t),F.toneMapping=ct}function lr(C,q,me){const oe=q.isScene===!0?q.overrideMaterial:null;for(let ce=0,Oe=C.length;ce<Oe;ce++){const Ke=C[ce],{object:ze,geometry:ke,group:at}=Ke;let ct=Ke.material;ct.allowOverride===!0&&oe!==null&&(ct=oe),ze.layers.test(me.layers)&&So(ze,q,me,ke,ct,at)}}function So(C,q,me,oe,ce,Oe){Z!==null&&ce.isNodeMaterial&&Z.setObject(C,ce),C.onBeforeRender(F,q,me,oe,ce,Oe),C.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ce.onBeforeRender(F,q,me,oe,C,Oe),ce.transparent===!0&&ce.side===Ua&&ce.forceSinglePass===!1?(ce.side=si,ce.needsUpdate=!0,F.renderBufferDirect(me,q,oe,ce,C,Oe),ce.side=er,ce.needsUpdate=!0,F.renderBufferDirect(me,q,oe,ce,C,Oe),ce.side=Ua):F.renderBufferDirect(me,q,oe,ce,C,Oe),C.onAfterRender(F,q,me,oe,ce,Oe)}function yo(C){let q=0;for(const me of C)me.texture!==null&&q++;return q}function ka(C,q,me){q.isScene!==!0&&(q=Ht);const oe=st.get(C),ce=O.state.lights,Oe=O.state.shadowsArray,Ke=ce.state.version,ze=Me.getParameters(C,ce.state,Oe,q,me,O.state.lightProbeGridArray),ke=Me.getProgramCacheKey(ze);let at=oe.programs;oe.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,oe.fog=q.fog;const ct=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;oe.envMap=I.get(C.envMap||oe.environment,ct),oe.envMapRotation=oe.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,at===void 0&&(C.addEventListener("dispose",St),at=new Map,oe.programs=at,oe.programVariants=new Map);let _t=at.get(ke);if(_t!==void 0){if(oe.currentProgram===_t&&oe.lightsStateVersion===Ke)return Eo(C,ze),_t}else ze.uniforms=Me.getUniforms(C),Z!==null&&C.isNodeMaterial&&Z.build(C,me,ze),C.onBeforeCompile(ze,F),_t=Me.acquireProgram(ze,ke),at.set(ke,_t),oe.uniforms=ze.uniforms;const je=oe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(je.clippingPlanes=ve.uniform),Eo(C,ze),oe.needsLights=bn(C),oe.lightsStateVersion=Ke,oe.needsLights&&(je.ambientLightColor.value=ce.state.ambient,je.sunLights.value=ce.state.sun,je.sunLightShadows.value=ce.state.sunShadow,je.directionalLights.value=ce.state.directional,je.directionalLightShadows.value=ce.state.directionalShadow,je.spotLights.value=ce.state.spot,je.spotLightShadows.value=ce.state.spotShadow,je.rectAreaLights.value=ce.state.rectArea,je.ltc_1.value=ce.state.rectAreaLTC1,je.ltc_2.value=ce.state.rectAreaLTC2,je.pointLights.value=ce.state.point,je.pointLightShadows.value=ce.state.pointShadow,je.hemisphereLights.value=ce.state.hemi,je.sunShadowMatrix.value=ce.state.sunShadowMatrix,je.sunShadowCascade.value=ce.state.sunShadowCascade,je.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,je.spotLightMatrix.value=ce.state.spotLightMatrix,je.spotLightMap.value=ce.state.spotLightMap,je.pointShadowMatrix.value=ce.state.pointShadowMatrix),oe.numLightProbeGrids=yo(O.state.lightProbeGridArray),oe.currentProgram=_t,oe.uniformsList=null,_t}function Mo(C,q,me,oe,ce){const Oe=st.get(C),Ke=Oe.currentProgram.id+","+oe+","+ce;let ze=Oe.programVariants.get(Ke);return ze===void 0?(ze=ka(C,q,me),Oe.programVariants.set(Ke,ze)):(Oe.currentProgram=ze,Oe.uniformsList=null,Oe.outputColorSpace=oe,Oe.toneMapping=ce),ze}function cr(C){if(C.uniformsList===null){const q=C.currentProgram.getUniforms();C.uniformsList=Ou.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Eo(C,q){const me=st.get(C);me.outputColorSpace=q.outputColorSpace,me.batching=q.batching,me.batchingColor=q.batchingColor,me.instancing=q.instancing,me.instancingColor=q.instancingColor,me.instancingMorph=q.instancingMorph,me.skinning=q.skinning,me.morphTargets=q.morphTargets,me.morphNormals=q.morphNormals,me.morphColors=q.morphColors,me.morphTargetsCount=q.morphTargetsCount,me.numClippingPlanes=q.numClippingPlanes,me.numIntersection=q.numClipIntersection,me.vertexAlphas=q.vertexAlphas,me.vertexTangents=q.vertexTangents,me.toneMapping=q.toneMapping}function Ll(C,q,me,oe,ce){q.isScene!==!0&&(q=Ht),dt.resetTextureUnits();const Oe=q.fog,Ke=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?q.environment:null,ze=ae===null?F.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:zt.workingColorSpace,ke=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,at=I.get(oe.envMap||Ke,ke),ct=oe.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,_t=!!me.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),je=!!me.morphAttributes.position,Et=!!me.morphAttributes.normal,on=!!me.morphAttributes.color;let Yt=Ia;oe.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Yt=F.toneMapping);const It=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,fn=It!==void 0?It.length:0,$e=st.get(oe),wn=O.state.lights;if(Ye===!0&&(ft===!0||C!==ue)){const tn=C===ue&&oe.id===ie;ve.setState(oe,C,tn)}let Ft=!1,pa=!1;oe.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==wn.state.version||ce.isBatchedMesh&&$e.batching===!1||!ce.isBatchedMesh&&$e.batching===!0||ce.isBatchedMesh&&$e.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&$e.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&$e.instancing===!1||!ce.isInstancedMesh&&$e.instancing===!0||ce.isSkinnedMesh&&$e.skinning===!1||!ce.isSkinnedMesh&&$e.skinning===!0||ce.isInstancedMesh&&$e.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&$e.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&$e.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&$e.instancingMorph===!1&&ce.morphTexture!==null||$e.envMap!==at||oe.fog===!0&&$e.fog!==Oe||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ve.numPlanes||$e.numIntersection!==ve.numIntersection)||$e.vertexAlphas!==ct||$e.vertexTangents!==_t||$e.morphTargets!==je||$e.morphNormals!==Et||$e.morphColors!==on||$e.morphTargetsCount!==fn||$e.numLightProbeGrids!==yo(O.state.lightProbeGridArray)?Ft=!0:($e.outputColorSpace!==ze||$e.toneMapping!==Yt)&&(pa=!0):(Ft=!0,$e.__version=oe.version);let ht=$e.currentProgram;(Ft===!0||pa===!0)&&(ht=pa===!0?Mo(oe,q,ce,ze,Yt):ka(oe,q,ce),Z&&oe.isNodeMaterial&&Z.onUpdateProgram(oe,ht,$e));let As=!1,ri=!1,vi=!1;const vt=ht.getUniforms(),kt=$e.uniforms;if(Ue.useProgram(ht.program)&&(As=!0,ri=!0,vi=!0),oe.id!==ie&&(ie=oe.id,ri=!0),As||ue!==C){Ue.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(X,"projectionMatrix",C.projectionMatrix),vt.setValue(X,"viewMatrix",C.matrixWorldInverse);const dn=vt.map.cameraPosition;dn!==void 0&&dn.setValue(X,Ct.setFromMatrixPosition(C.matrixWorld)),Gt.logarithmicDepthBuffer&&vt.setValue(X,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&vt.setValue(X,"isOrthographic",C.isOrthographicCamera===!0),ue!==C&&(ue=C,ri=!0,vi=!0)}if($e.needsLights&&(wn.state.sunShadowMap.length>0&&vt.setValue(X,"sunShadowMap",wn.state.sunShadowMap,dt),wn.state.directionalShadowMap.length>0&&vt.setValue(X,"directionalShadowMap",wn.state.directionalShadowMap,dt),wn.state.spotShadowMap.length>0&&vt.setValue(X,"spotShadowMap",wn.state.spotShadowMap,dt),wn.state.pointShadowMap.length>0&&vt.setValue(X,"pointShadowMap",wn.state.pointShadowMap,dt)),ce.isSkinnedMesh){vt.setOptional(X,ce,"bindMatrix"),vt.setOptional(X,ce,"bindMatrixInverse");const tn=ce.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),vt.setValue(X,"boneTexture",tn.boneTexture,dt))}ce.isBatchedMesh&&(vt.setOptional(X,ce,"batchingTexture"),vt.setValue(X,"batchingTexture",ce._matricesTexture,dt),vt.setOptional(X,ce,"batchingIdTexture"),vt.setValue(X,"batchingIdTexture",ce._indirectTexture,dt),vt.setOptional(X,ce,"batchingColorTexture"),ce._colorsTexture!==null&&vt.setValue(X,"batchingColorTexture",ce._colorsTexture,dt));const Qn=me.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&H.update(ce,me,ht),(ri||$e.receiveShadow!==ce.receiveShadow)&&($e.receiveShadow=ce.receiveShadow,vt.setValue(X,"receiveShadow",ce.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&q.environment!==null&&(kt.envMapIntensity.value=q.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=xR()),ri){if(vt.setValue(X,"toneMappingExposure",F.toneMappingExposure),$e.needsLights&&Ui(kt,vi),Oe&&oe.fog===!0&&Pe.refreshFogUniforms(kt,Oe),Pe.refreshMaterialUniforms(kt,oe,fe,he,O.state.transmissionRenderTarget[C.id]),$e.needsLights&&$e.numLightProbeGrids>0){const tn=U;let dn=0;for(const oi of O.state.lightProbeGridArray)oi.texture!==null&&(tn.textures[dn]=oi.texture,tn.min[dn]=oi.boundingBox.min,tn.max[dn]=oi.boundingBox.max,tn.resolution[dn]=oi.resolution,tn.intensity[dn]=oi.intensity,dn++);for(const oi in tn)tn[oi].length=dn;kt.probesSH.value=tn.textures,kt.probesMin.value=tn.min,kt.probesMax.value=tn.max,kt.probesResolution.value=tn.resolution,kt.probesIntensity.value=tn.intensity}Ou.upload(X,cr($e),kt,dt)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Ou.upload(X,cr($e),kt,dt),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&vt.setValue(X,"center",ce.center),vt.setValue(X,"modelViewMatrix",ce.modelViewMatrix),vt.setValue(X,"normalMatrix",ce.normalMatrix),vt.setValue(X,"modelMatrix",ce.matrixWorld),oe.uniformsGroups!==void 0){const tn=oe.uniformsGroups;for(let dn=0,oi=tn.length;dn<oi;dn++){const Ul=tn[dn];He.update(Ul,ht),He.bind(Ul,ht)}}return ht}function Ui(C,q){C.ambientLightColor.needsUpdate=q,C.sunLights.needsUpdate=q,C.sunLightShadows.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function bn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(C,q,me){const oe=st.get(C);oe.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),st.get(C.texture).__webglTexture=q,st.get(C.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:me,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){const me=st.get(C);me.__webglFramebuffer=q,me.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,me=0){ae=C,j=q,G=me;let oe=null,ce=!1,Oe=!1;if(C){const ze=st.get(C);if(ze.__useDefaultFramebuffer!==void 0){Ue.bindFramebuffer(X.FRAMEBUFFER,ze.__webglFramebuffer),we.copy(C.viewport),Ne.copy(C.scissor),Fe=C.scissorTest,Ue.viewport(we),Ue.scissor(Ne),Ue.setScissorTest(Fe),ie=-1;return}else if(ze.__webglFramebuffer===void 0)dt.setupRenderTarget(C);else if(ze.__hasExternalTextures)dt.rebindTextures(C,st.get(C.texture).__webglTexture,st.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ct=C.depthTexture;if(ze.__boundDepthTexture!==ct){if(ct!==null&&st.has(ct)&&(C.width!==ct.image.width||C.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(C)}}const ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Oe=!0);const at=st.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(at[q])?oe=at[q][me]:oe=at[q],ce=!0):C.samples>0&&dt.useMultisampledRTT(C)===!1?oe=st.get(C).__webglMultisampledFramebuffer:Array.isArray(at)?oe=at[me]:oe=at,we.copy(C.viewport),Ne.copy(C.scissor),Fe=C.scissorTest}else we.copy(ye).multiplyScalar(fe).round(),Ne.copy(De).multiplyScalar(fe).round(),Fe=xe;if(me!==0&&(oe=V),Ue.bindFramebuffer(X.FRAMEBUFFER,oe)&&Ue.drawBuffers(C,oe),Ue.viewport(we),Ue.scissor(Ne),Ue.setScissorTest(Fe),ce){const ze=st.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze.__webglTexture,me)}else if(Oe){const ze=q;for(let ke=0;ke<C.textures.length;ke++){const at=st.get(C.textures[ke]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+ke,at.__webglTexture,me,ze)}}else if(C!==null&&me!==0){const ze=st.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ze.__webglTexture,me)}ie=-1};function Un(C){const q=st.get(C);return(q.__readFormat!==C.format||q.__readType!==C.type)&&(q.__readFormat=C.format,q.__readType=C.type,q.__formatReadable=Gt.textureFormatReadable(C.format),q.__typeReadable=Gt.textureTypeReadable(C.type)),q}this.readRenderTargetPixels=function(C,q,me,oe,ce,Oe,Ke,ze=0){if(!(C&&C.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=st.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ke!==void 0&&(ke=ke[Ke]),Array.isArray(ke)&&(ke=ke[0]),ke){const at=Ue.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ue.bindFramebuffer(X.READ_FRAMEBUFFER,ke);try{const ct=C.textures[ze],_t=ct.format,je=ct.type;C.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+ze);const Et=Un(ct);if(Et.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-oe&&me>=0&&me<=C.height-ce&&X.readPixels(q,me,oe,ce,Le.convert(_t),Le.convert(je),Oe)}finally{Ue.bindFramebuffer(X.READ_FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(C,q,me,oe,ce,Oe,Ke,ze=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=st.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ke!==void 0&&(ke=ke[Ke]),Array.isArray(ke)&&(ke=ke[0]),ke)if(q>=0&&q<=C.width-oe&&me>=0&&me<=C.height-ce){const at=Ue.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ue.bindFramebuffer(X.READ_FRAMEBUFFER,ke);const ct=C.textures[ze],_t=ct.format,je=ct.type;C.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+ze);const Et=Un(ct);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const on=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,on),X.bufferData(X.PIXEL_PACK_BUFFER,Oe.byteLength,X.STREAM_READ),X.readPixels(q,me,oe,ce,Le.convert(_t),Le.convert(je),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Ue.bindFramebuffer(X.READ_FRAMEBUFFER,at);const Yt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await DE(X,Yt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,on),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Oe),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(on),X.deleteSync(Yt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,me=0){const oe=Math.pow(2,-me),ce=Math.floor(C.image.width*oe),Oe=Math.floor(C.image.height*oe),Ke=q!==null?q.x:0,ze=q!==null?q.y:0;dt.setTexture2D(C,0),Ue.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,me,0,0,Ke,ze,ce,Oe),Ue.unbindTexture()},this.copyTextureToTexture=function(C,q,me=null,oe=null,ce=0,Oe=0){let Ke,ze,ke,at,ct,_t,je,Et,on;const Yt=C.isCompressedTexture?C.mipmaps[Oe]:C.image;if(me!==null)Ke=me.max.x-me.min.x,ze=me.max.y-me.min.y,ke=me.isBox3?me.max.z-me.min.z:1,at=me.min.x,ct=me.min.y,_t=me.isBox3?me.min.z:0;else{const vt=Math.pow(2,-ce);Ke=Math.floor(C.width*vt),ze=Math.floor(C.height*vt),C.isDataArrayTexture?ke=Yt.depth:C.isData3DTexture?ke=Math.floor(Yt.depth*vt):ke=1,at=0,ct=0,_t=0}oe!==null?(je=oe.x,Et=oe.y,on=oe.z):(je=0,Et=0,on=0);const It=Le.convert(q.format),fn=Le.convert(q.type);let $e;q.isData3DTexture?(dt.setTexture3D(q,0),$e=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(dt.setTexture2DArray(q,0),$e=X.TEXTURE_2D_ARRAY):(dt.setTexture2D(q,0),$e=X.TEXTURE_2D),Ue.activeTexture(X.TEXTURE0),Ue.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),Ue.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ue.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);const wn=Ue.getParameter(X.UNPACK_ROW_LENGTH),Ft=Ue.getParameter(X.UNPACK_IMAGE_HEIGHT),pa=Ue.getParameter(X.UNPACK_SKIP_PIXELS),ht=Ue.getParameter(X.UNPACK_SKIP_ROWS),As=Ue.getParameter(X.UNPACK_SKIP_IMAGES);Ue.pixelStorei(X.UNPACK_ROW_LENGTH,Yt.width),Ue.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Yt.height),Ue.pixelStorei(X.UNPACK_SKIP_PIXELS,at),Ue.pixelStorei(X.UNPACK_SKIP_ROWS,ct),Ue.pixelStorei(X.UNPACK_SKIP_IMAGES,_t);const ri=C.isDataArrayTexture||C.isData3DTexture,vi=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){const vt=st.get(C),kt=st.get(q),Qn=st.get(vt.__renderTarget),tn=st.get(kt.__renderTarget);Ue.bindFramebuffer(X.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Ue.bindFramebuffer(X.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let dn=0;dn<ke;dn++)ri&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,st.get(C).__webglTexture,ce,_t+dn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,st.get(q).__webglTexture,Oe,on+dn)),X.blitFramebuffer(at,ct,at+Ke,ct+ze,je,Et,je+Ke,Et+ze,X.DEPTH_BUFFER_BIT,X.NEAREST);Ue.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ce!==0||C.isRenderTargetTexture||st.has(C)){const vt=st.get(C),kt=st.get(q);Ue.bindFramebuffer(X.READ_FRAMEBUFFER,ne),Ue.bindFramebuffer(X.DRAW_FRAMEBUFFER,te);for(let Qn=0;Qn<ke;Qn++)ri?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,vt.__webglTexture,ce,_t+Qn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,vt.__webglTexture,ce),vi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,kt.__webglTexture,Oe,on+Qn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,kt.__webglTexture,Oe),ce!==0?X.blitFramebuffer(at,ct,at+Ke,ct+ze,je,Et,je+Ke,Et+ze,X.COLOR_BUFFER_BIT,X.NEAREST):vi?X.copyTexSubImage3D($e,Oe,je,Et,on+Qn,at,ct,Ke,ze):X.copyTexSubImage2D($e,Oe,je,Et,at,ct,Ke,ze);Ue.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else vi?C.isDataTexture||C.isData3DTexture?X.texSubImage3D($e,Oe,je,Et,on,Ke,ze,ke,It,fn,Yt.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D($e,Oe,je,Et,on,Yt.width,Yt.height,ke,It,Yt.data):X.texSubImage3D($e,Oe,je,Et,on,Ke,ze,ke,It,fn,Yt):C.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Oe,je,Et,Ke,ze,It,fn,Yt.data):C.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Oe,je,Et,Yt.width,Yt.height,It,Yt.data):X.texSubImage2D(X.TEXTURE_2D,Oe,je,Et,Ke,ze,It,fn,Yt);Ue.pixelStorei(X.UNPACK_ROW_LENGTH,wn),Ue.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ft),Ue.pixelStorei(X.UNPACK_SKIP_PIXELS,pa),Ue.pixelStorei(X.UNPACK_SKIP_ROWS,ht),Ue.pixelStorei(X.UNPACK_SKIP_IMAGES,As),Oe===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap($e),Ue.unbindTexture()},this.initRenderTarget=function(C){st.get(C).__webglFramebuffer===void 0&&dt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?dt.setTextureCube(C,0):C.isData3DTexture?dt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?dt.setTexture2DArray(C,0):dt.setTexture2D(C,0),Ue.unbindTexture()},this.resetState=function(){j=0,G=0,ae=null,Ue.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(t),i.unpackColorSpace=zt._getUnpackColorSpace()}}function vR(){const o=document.createElement("canvas");o.width=1024,o.height=512;const t=o.getContext("2d");t.fillStyle="#0e2d1f",t.fillRect(0,0,1024,512),t.fillStyle="rgba(22, 68, 46, 0.55)",t.fillRect(48,36,928,440),t.strokeStyle="rgba(255, 255, 255, 0.035)",t.lineWidth=1;for(let s=0;s<1024;s+=16)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke();for(let s=0;s<512;s+=16)t.beginPath(),t.moveTo(0,s),t.lineTo(1024,s),t.stroke();t.strokeStyle="#fbbf24",t.lineWidth=3.5,t.strokeRect(24,24,976,464),t.fillStyle="#ffffff",t.font='700 20px "Plus Jakarta Sans", Inter, sans-serif',t.fillText("CHRONOGATE CG-4000  •  SILICON TIMING BENCH",48,62),t.font='700 16px "JetBrains Mono", monospace',t.fillStyle="#5eead4",t.fillText("U1: LAUNCH_FF",168,378),t.fillStyle="#86efac",t.fillText("U2: COMB_LUT",454,386),t.fillStyle="#fdba74",t.fillText("U3: CAPTURE_FF",750,378),t.fillStyle="#fde68a",t.fillText("Y1: 100MHz",62,442);const i=new cS(o);return i.anisotropy=8,i}function SR(o,t,i){const s=document.createElement("canvas");s.width=512,s.height=512;const l=s.getContext("2d");l.fillStyle="#181a1f",l.fillRect(0,0,512,512),l.strokeStyle=i,l.lineWidth=10,l.strokeRect(22,22,468,468),l.beginPath(),l.arc(68,68,18,0,Math.PI*2),l.fillStyle="#09090b",l.fill(),l.strokeStyle=i,l.lineWidth=4,l.stroke(),l.fillStyle="#ffffff",l.font='800 52px "Plus Jakarta Sans", Inter, sans-serif',l.textAlign="center",l.fillText(o,256,236),l.fillStyle=i,l.font='700 40px "JetBrains Mono", monospace',l.fillText(t,256,312);const f=new cS(s);return f.anisotropy=8,f}const yR=({faultInjected:o,onToggleFault:t})=>{const i=ot.useRef(null),s=ot.useRef(o);return ot.useEffect(()=>{s.current=o},[o]),ot.useEffect(()=>{const l=i.current;if(!l)return;const f=new ZE;f.fog=new im(726545,.032);const d=l.clientWidth||640,m=l.clientHeight||400,p=new Di(d<500?48:38,d/m,.1,100);p.position.set(0,d<500?6.2:5.4,d<500?11.2:8.8),p.lookAt(0,.15,0);const g=new _R({antialias:!0,alpha:!0,powerPreference:"high-performance"});g.setSize(d,m),g.setPixelRatio(Math.min(window.devicePixelRatio,2)),g.shadowMap.enabled=!0,g.shadowMap.type=Pv,g.toneMapping=Yp,g.toneMappingExposure=1.15,l.appendChild(g.domElement);const y=new mb(14874862,594446,.85);f.add(y);const _=new _b(16776434,2.2);_.position.set(5,11,6),_.castShadow=!0,_.shadow.mapSize.set(1024,1024),_.shadow.bias=-5e-4,f.add(_);const S=new av(3003583,2.6,16);S.position.set(-4.5,3.2,-3.5),f.add(S);const T=new av(16347926,2.4,16);T.position.set(4.5,3.2,3.5),f.add(T);const b=new lo;f.add(b);const L=vR(),M=new ii(10.8,.24,5.4),E=new Jh({map:L,roughness:.42,metalness:.12,clearcoat:.45,clearcoatRoughness:.28}),N=new An(M,E);N.receiveShadow=!0,b.add(N);const B=new yl({color:16498468,roughness:.2,metalness:.92}),U=new yl({color:15000807,roughness:.22,metalness:.9});function P(he,fe,be,We,ye,De,xe,Ce,nt){const Ye=new lo;Ye.position.set(he,.12,fe);const ft=SR(De,xe,Ce),Ze=new Jh({color:1711137,roughness:.35,metalness:.15,clearcoat:.3}),Ct=new Jh({map:ft,roughness:.32,metalness:.2,clearcoat:.4}),gt=new An(new ii(be,ye,We),[Ze,Ze,Ct,Ze,Ze,Ze]);gt.position.y=ye/2+.04,gt.castShadow=!0,gt.receiveShadow=!0,Ye.add(gt);const Ht=new yl({color:nt,emissive:nt,emissiveIntensity:.8,roughness:.2}),cn=new An(new ii(be+.06,.04,We+.06),Ht);cn.position.y=.03,Ye.add(cn);for(let Vt=-3;Vt<=3;Vt++){const X=Vt/3.5*(We*.44),$t=new An(new ii(.24,.06,.09),U);$t.position.set(-be/2-.1,.06,X),Ye.add($t);const Tt=new An(new ii(.24,.06,.09),U);Tt.position.set(be/2+.1,.06,X),Ye.add(Tt)}for(let Vt=-3;Vt<=3;Vt++){const X=Vt/3.5*(be*.44),$t=new An(new ii(.09,.06,.24),U);$t.position.set(X,.06,We/2+.1),Ye.add($t);const Tt=new An(new ii(.09,.06,.24),U);Tt.position.set(X,.06,-We/2-.1),Ye.add(Tt)}return b.add(Ye),{chip:Ye,glowMat:Ht}}const O=P(-3.2,0,1.55,1.55,.34,"U1:DFF_L","LAUNCH","#2dd4bf",3003583),v=P(0,0,2.05,1.75,.4,"U2:LUT","4.2 ns","#4ade80",4906624),w=P(3.2,0,1.55,1.55,.34,"U3:DFF_C","CAPTURE","#fb923c",16347926);[[-4.95,-2.25],[4.95,-2.25],[-4.95,2.25],[4.95,2.25]].forEach(([he,fe])=>{const be=new An(new ku(.16,.16,.36,24),B);be.position.set(he,.18,fe),be.castShadow=!0,b.add(be)});const k=new An(new ku(.26,.26,.46,28),U);k.position.set(-3.2,.35,1.55),k.castShadow=!0,b.add(k);const F=new An(new ii(1.7,.035,.14),B);F.position.set(-1.6,.14,0),b.add(F);const Y=new An(new ii(1.7,.035,.14),B);Y.position.set(1.6,.14,0),b.add(Y);const Z=new yl({color:4906624,emissive:4906624,emissiveIntensity:1.8,roughness:.1}),V=[];for(let he=0;he<3;he++){const fe=new An(new rm(.13,24,24),Z);fe.position.set(-3.2,.34,0),b.add(fe),V.push(fe)}let ne=.08,te=-.12,j=!1,G=0,ae=0;const ie=he=>{const fe=g.domElement.getBoundingClientRect();if(j){const be=he.clientX-G,We=he.clientY-ae;te+=be*.007,ne=Math.max(-.4,Math.min(.5,ne+We*.005)),G=he.clientX,ae=he.clientY}else{const be=(he.clientX-fe.left)/fe.width-.5,We=(he.clientY-fe.top)/fe.height-.5;te=be*.42,ne=.08+We*.25}},ue=he=>{j=!0,G=he.clientX,ae=he.clientY},we=()=>{j=!1},Ne=g.domElement;Ne.addEventListener("pointermove",ie),Ne.addEventListener("pointerdown",ue),window.addEventListener("pointerup",we);const Fe=()=>{if(!l)return;const he=l.clientWidth,fe=l.clientHeight;p.fov=he<500?48:38,p.position.set(0,he<500?6.2:5.4,he<500?11.2:8.8),p.aspect=he/fe,p.updateProjectionMatrix(),g.setSize(he,fe)};window.addEventListener("resize",Fe);let D=0;const K=new Sb,J=()=>{D=requestAnimationFrame(J);const he=K.getElapsedTime(),fe=s.current;b.rotation.x+=(ne-b.rotation.x)*.055,b.rotation.y+=(te-b.rotation.y)*.055,b.position.y=Math.sin(he*1.1)*.05;const be=fe?16007006:4906624;Z.color.setHex(be),Z.emissive.setHex(be),v.glowMat.color.setHex(fe?16007006:4906624),v.glowMat.emissive.setHex(fe?16007006:4906624),w.glowMat.color.setHex(fe?16007006:16347926),w.glowMat.emissive.setHex(fe?16007006:16347926),O.glowMat.emissiveIntensity=.65+Math.sin(he*3.5)*.2,V.forEach((We,ye)=>{const De=(he*(fe?.85:.45)+ye*.333)%1;We.position.x=-3.2+De*6.4,We.position.y=.3+Math.sin(De*Math.PI)*.12,We.position.z=fe&&De>.68?Math.sin(he*28)*.14:0}),g.render(f,p)};return J(),()=>{cancelAnimationFrame(D),Ne.removeEventListener("pointermove",ie),Ne.removeEventListener("pointerdown",ue),window.removeEventListener("pointerup",we),window.removeEventListener("resize",Fe),L.dispose(),g.dispose(),Ne.parentNode===l&&l.removeChild(Ne)}},[]),h.jsxs("div",{className:"relative w-full h-[270px] sm:h-[360px] lg:h-[430px] rounded-md overflow-hidden border border-[#2d4a3b] bg-[#0b1611] shadow-[inset_0_4px_20px_rgba(0,0,0,0.75)]",children:[h.jsx("div",{ref:i,className:"w-full h-full cursor-grab active:cursor-grabbing touch-none"}),h.jsx("div",{className:"pointer-events-none absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-center gap-2",children:h.jsx("span",{className:"rounded bg-black/75 border border-emerald-500/35 px-2 py-1 font-mono text-[9px] sm:text-[10px] font-bold text-teal-300 uppercase backdrop-blur",children:"LIVE WEBGL 3D SILICON STAGE • DRAG TO ORBIT"})}),t&&h.jsx("button",{type:"button",onClick:t,className:`absolute bottom-3 right-3 rounded px-3 py-1.5 font-mono text-[10.5px] font-bold uppercase shadow-lg transition-all ${o?"bg-rose-600 hover:bg-rose-700 text-white border border-rose-400":"bg-zinc-900/90 hover:bg-zinc-800 text-amber-300 border border-amber-400/50"}`,children:o?"FAULT ACTIVE: CLICK TO FIX":"INJECT 3D TIMING FAULT"})]})},vs=({className:o=""})=>h.jsxs("svg",{viewBox:"0 0 12 12",className:`h-2.5 w-2.5 ${o}`,fill:"none",children:[h.jsx("circle",{cx:"6",cy:"6",r:"5",fill:"#d4d0c7",stroke:"#9e998e",strokeWidth:"1"}),h.jsx("line",{x1:"3.5",y1:"3.5",x2:"8.5",y2:"8.5",stroke:"#78746b",strokeWidth:"1.3",strokeLinecap:"round"})]}),MR=({onEnterStudio:o})=>{const[t,i]=ot.useState(!1),s=[{num:"01",title:"3D Silicon PCB & Die View",desc:"Inspect extruded QFP IC packages, gull-wing leads, crystal oscillators, and live racing data packets.",icon:h.jsx(Iu,{className:"h-4 w-4 text-teal-700"}),action:()=>o({mode:"student"}),cta:"Open 3D PCB"},{num:"02",title:"4-Ch MSO Oscilloscope",desc:"Sweep live square waves with ΔT slack cursors, 2× zoom, setup/hold apertures, and metastable X alerts.",icon:h.jsx(Cv,{className:"h-4 w-4 text-orange-600"}),action:()=>o({mode:"senior"}),cta:"Open MSO Scope"},{num:"03",title:"Optical Camera Circuit Probe",desc:"Point your webcam or upload any circuit photo to detect active nodes and stream signals to the scope.",icon:h.jsx(Pu,{className:"h-4 w-4 text-emerald-700"}),action:()=>o({openProbe:!0}),cta:"Launch Camera Probe"},{num:"04",title:"Timing Blitz & .SDC Signoff",desc:"Race 4 live silicon defense waves with step-by-step hints or export Synopsys .sdc constraints.",icon:h.jsx(Nv,{className:"h-4 w-4 text-purple-700"}),action:()=>o({startGame:!0}),cta:"Play Timing Blitz"}];return h.jsx("div",{className:"silicon-wafer-bg min-h-screen w-full overflow-x-hidden text-zinc-900",children:h.jsxs("div",{className:"w-full px-3 sm:px-6 py-4 space-y-4",children:[h.jsxs("header",{className:"obsidian-glass relative rounded-md px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3",children:[h.jsx(vs,{className:"absolute top-1.5 left-1.5"}),h.jsx(vs,{className:"absolute top-1.5 right-1.5"}),h.jsx(vs,{className:"absolute bottom-1.5 left-1.5"}),h.jsx(vs,{className:"absolute bottom-1.5 right-1.5"}),h.jsxs("div",{className:"flex items-center gap-3 px-1",children:[h.jsx("div",{className:"oled-well flex h-9 w-9 shrink-0 items-center justify-center rounded",children:h.jsxs("svg",{viewBox:"0 0 40 40",className:"h-6 w-6",fill:"none",children:[h.jsx("path",{d:"M9 8 H20 C27.5 8 32 13 32 20 C32 27 27.5 32 20 32 H9 Z",stroke:"#2dd4bf",strokeWidth:"2",strokeLinejoin:"round",fill:"rgba(45, 212, 191, 0.1)"}),h.jsx("path",{d:"M4 20 H13 L16.5 13 L21 26 L24.5 17 L27.5 20 H36",stroke:"#f97316",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}),h.jsxs("div",{className:"min-w-0",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("span",{className:"font-extrabold tracking-[0.08em] text-zinc-900 uppercase text-sm sm:text-base",children:"ChronoGate"}),h.jsx("span",{className:"rounded border border-zinc-400 bg-zinc-200 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-orange-700 uppercase",children:"CG-4000"})]}),h.jsx("p",{className:"font-mono text-[9.5px] sm:text-[10px] text-zinc-600 uppercase tracking-wider truncate",children:"STA • CDC • Optical Circuit Analyzer"})]})]}),h.jsxs("div",{className:"flex items-center gap-2.5 px-1 ml-auto",children:[h.jsxs("div",{className:"oled-well hidden md:flex items-center gap-2 rounded px-3 py-1.5 font-mono text-[10.5px] font-bold text-emerald-400 uppercase",children:[h.jsx("span",{className:"h-2 w-2 rounded-full bg-emerald-400 animate-pulse"}),h.jsx("span",{children:"3D ENGINE READY"})]}),h.jsxs("button",{type:"button",onClick:()=>o({mode:"student"}),className:"inline-flex items-center gap-2 rounded bg-orange-600 hover:bg-orange-700 text-white border border-orange-700 px-3.5 sm:px-4 py-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow transition-all",children:[h.jsx("span",{children:"Enter Studio"}),h.jsx(Th,{className:"h-3.5 w-3.5"})]})]})]}),h.jsxs("section",{className:"obsidian-glass relative rounded-md p-4 sm:p-6",children:[h.jsx(vs,{className:"absolute top-2 left-2"}),h.jsx(vs,{className:"absolute top-2 right-2"}),h.jsx(vs,{className:"absolute bottom-2 left-2"}),h.jsx(vs,{className:"absolute bottom-2 right-2"}),h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-center",children:[h.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[h.jsxs("div",{className:"inline-flex items-center gap-2 rounded border border-zinc-400 bg-zinc-200/80 px-2.5 py-1 font-mono text-[10px] sm:text-[10.5px] font-bold text-zinc-800 uppercase tracking-widest",children:[h.jsx(Uv,{className:"h-3.5 w-3.5 text-teal-700 shrink-0"}),h.jsx("span",{children:"3D Static Timing & CDC Bench"})]}),h.jsxs("h1",{className:"text-2xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-zinc-900 leading-[1.08]",children:["Precision Silicon Timing."," ",h.jsx("span",{className:"text-orange-600",children:"Zero Metastability."})]}),h.jsxs("p",{className:"text-xs sm:text-sm text-zinc-700 leading-relaxed",children:["Explore real-time 3D chip propagation, OCV derating, Clock Jitter, 2-FF CDC MTBF physics, live camera circuit probing, and Synopsys ",h.jsx("code",{children:".sdc"})," constraints."]}),h.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1",children:[h.jsxs("button",{type:"button",onClick:()=>o({mode:"student"}),className:"inline-flex items-center justify-center gap-2 rounded bg-orange-600 hover:bg-orange-700 text-white border border-orange-800 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-md transition-all",children:[h.jsx(np,{className:"h-4 w-4 shrink-0"}),h.jsx("span",{children:"Guided Studio"}),h.jsx(Th,{className:"h-3.5 w-3.5 shrink-0"})]}),h.jsxs("button",{type:"button",onClick:()=>o({mode:"senior"}),className:"hw-key inline-flex items-center justify-center gap-2 rounded px-4 py-2.5 font-mono text-xs font-bold text-zinc-900 uppercase tracking-wider",children:[h.jsx(bl,{className:"h-4 w-4 text-teal-700 shrink-0"}),h.jsx("span",{children:"Signoff RTL"})]}),h.jsxs("button",{type:"button",onClick:()=>o({startGame:!0}),className:"hw-key inline-flex items-center justify-center gap-2 rounded px-4 py-2.5 font-mono text-xs font-bold text-orange-700 uppercase tracking-wider",children:[h.jsx(Dv,{className:"h-4 w-4 shrink-0"}),h.jsx("span",{children:"Play Timing Blitz"})]}),h.jsxs("button",{type:"button",onClick:()=>o({openProbe:!0}),className:"hw-key inline-flex items-center justify-center gap-2 rounded px-4 py-2.5 font-mono text-xs font-bold text-emerald-800 uppercase tracking-wider",children:[h.jsx(Pu,{className:"h-4 w-4 shrink-0"}),h.jsx("span",{children:"Camera Probe"})]})]})]}),h.jsx("div",{className:"lg:col-span-7",children:h.jsx(yR,{faultInjected:t,onToggleFault:()=>i(l=>!l)})})]})]}),h.jsx("section",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5",children:s.map(l=>h.jsxs("div",{className:"obsidian-glass rounded-md p-4 flex flex-col justify-between gap-3 h-full",children:[h.jsxs("div",{className:"space-y-2",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsxs("span",{className:"font-mono text-xs font-bold text-zinc-500",children:[l.num," //"]}),l.icon]}),h.jsx("h2",{className:"text-sm font-extrabold text-zinc-900",children:l.title}),h.jsx("p",{className:"text-xs text-zinc-700 leading-relaxed",children:l.desc})]}),h.jsxs("button",{type:"button",onClick:l.action,className:"hw-key w-full rounded py-2 px-3 font-mono text-[11px] font-bold text-zinc-900 uppercase flex items-center justify-between",children:[h.jsx("span",{children:l.cta}),h.jsx(Th,{className:"h-3.5 w-3.5 text-orange-600"})]})]},l.num))}),h.jsxs("section",{className:"grid grid-cols-1 lg:grid-cols-2 gap-3.5",children:[h.jsxs("div",{className:"obsidian-glass rounded-md p-5 space-y-3",children:[h.jsxs("div",{className:"flex items-center justify-between border-b border-[#c5c1b7] pb-2",children:[h.jsx("span",{className:"font-mono text-xs font-bold text-teal-800 uppercase tracking-wider",children:"MODE 01 // STUDENT & GUIDED LEARNING"}),h.jsx(np,{className:"h-4 w-4 text-teal-700"})]}),h.jsxs("ul",{className:"space-y-2 text-xs text-zinc-700",children:[h.jsxs("li",{className:"flex items-start gap-2",children:[h.jsx(Js,{className:"h-4 w-4 text-teal-700 shrink-0 mt-0.5"}),h.jsx("span",{children:"Visual Setup & Hold aperture windows with plain-English timing diagnostics."})]}),h.jsxs("li",{className:"flex items-start gap-2",children:[h.jsx(Js,{className:"h-4 w-4 text-teal-700 shrink-0 mt-0.5"}),h.jsx("span",{children:"4-Wave Timing Blitz game with live actionable slider hints and streak scoring."})]}),h.jsxs("li",{className:"flex items-start gap-2",children:[h.jsx(Js,{className:"h-4 w-4 text-teal-700 shrink-0 mt-0.5"}),h.jsx("span",{children:"Optical Camera & Image Circuit Probe to measure real breadboard/PCB circuits."})]})]})]}),h.jsxs("div",{className:"obsidian-glass rounded-md p-5 space-y-3",children:[h.jsxs("div",{className:"flex items-center justify-between border-b border-[#c5c1b7] pb-2",children:[h.jsx("span",{className:"font-mono text-xs font-bold text-orange-700 uppercase tracking-wider",children:"MODE 02 // SIGNOFF & SENIOR RTL ENGINEER"}),h.jsx(bl,{className:"h-4 w-4 text-orange-600"})]}),h.jsxs("ul",{className:"space-y-2 text-xs text-zinc-700",children:[h.jsxs("li",{className:"flex items-start gap-2",children:[h.jsx(Js,{className:"h-4 w-4 text-orange-600 shrink-0 mt-0.5"}),h.jsx("span",{children:"OCV late/early derating (0–15%), Clock Jitter uncertainty bands, and Multi-Cycle Paths (MCP 1–4)."})]}),h.jsxs("li",{className:"flex items-start gap-2",children:[h.jsx(Js,{className:"h-4 w-4 text-orange-600 shrink-0 mt-0.5"}),h.jsx("span",{children:"2-FF & Toggle-Pulse CDC MTBF reliability calculator with tunable flop Tau (τ = 20–150 ps)."})]}),h.jsxs("li",{className:"flex items-start gap-2",children:[h.jsx(Js,{className:"h-4 w-4 text-orange-600 shrink-0 mt-0.5"}),h.jsxs("span",{children:["One-click Copy & Download of PrimeTime-ready Synopsys ",h.jsx("code",{children:".sdc"})," constraint files."]})]})]})]})]}),h.jsxs("footer",{className:"obsidian-subpanel rounded-md px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-zinc-600 uppercase",children:[h.jsx("span",{children:"CHRONOGATE CG-4000 // INTERACTIVE STA & CDC STUDIO"}),h.jsx("span",{children:"WEBGL 3D • 4-CH MSO • OPTICAL PROBE • SYNOPSYS .SDC"})]})]})})},Tu=[{title:"WAVE 1: OVERCLOCK SETUP",scenarioId:"setup_fail",brief:"Eliminate the Setup Violation! Lower T_comb or increase T_clk until TIMING MET.",check:(o,t)=>t},{title:"WAVE 2: HOLD RACE CONDITION",scenarioId:"hold_fail",brief:"Fix the Fast-Path Hold Fail! Increase T_comb or reduce positive T_skew.",check:(o,t)=>t},{title:"WAVE 3: ASYNC CDC STORM",scenarioId:"async_cdc",brief:"Switch Capture Stage to 2-FF CDC (or TOGGLE) and reach MTBF ≥ 100 yrs!",check:(o,t,i)=>o.topology!=="single_ff"&&t&&i},{title:"WAVE 4: SLOW DATAPATH (MCP)",scenarioId:"setup_fail",brief:"Close timing while keeping Clock Period ≤ 5.0 ns!",check:(o,t)=>o.tClk<=5&&t}];function ER(){const[o,t]=ot.useState("landing"),[i,s]=ot.useState("student"),[l,f]=ot.useState("nominal"),[d,m]=ot.useState(Au[0].params),[p,g]=ot.useState("pcb"),[y,_]=ot.useState(!0),[S,T]=ot.useState(0),[b,L]=ot.useState(!1),[M,E]=ot.useState(!0),[N,B]=ot.useState(!1),[U,P]=ot.useState(0),[O,v]=ot.useState(0),[w,k]=ot.useState(1),[F,Y]=ot.useState(30),[Z,V]=ot.useState(0),[ne,te]=ot.useState(null),j=ot.useMemo(()=>V1(d,i),[d,i]);ot.useEffect(()=>{if(!y)return;let Fe=0,D=performance.now();const K=J=>{const he=(J-D)/1e3;D=J,T(fe=>(fe+he*.42)%1),Fe=requestAnimationFrame(K)};return Fe=requestAnimationFrame(K),()=>cancelAnimationFrame(Fe)},[y]);const G=Fe=>{if(Fe>=Tu.length){B(!0);return}const D=Tu[Fe],K=Au.find(J=>J.id===D.scenarioId);P(Fe),f(D.scenarioId),m({...K.params}),Y(30),V(0)},ae=()=>{b?(L(!1),te(null),B(!1)):(L(!0),E(!0),B(!1),v(0),k(1),_(!0),g("pcb"),G(0))};ot.useEffect(()=>{if(!b||M||N)return;const D=Tu[U].check(d,j.timingMet,j.mtbfSafe),K=setInterval(()=>{Y(J=>J<=.1?(k(1),te("TIME UP — RETRYING WAVE!"),setTimeout(()=>te(null),1800),G(U),30):Number((J-.1).toFixed(1))),V(J=>{if(D){const he=J+10;if(he>=100){const fe=250*w;return v(be=>be+fe),k(be=>be+1),te(`WAVE CLEARED! +${fe} PTS`),setTimeout(()=>te(null),1800),G(U+1),0}return he}return Math.max(0,J-8)})},100);return()=>clearInterval(K)},[b,M,N,U,d,j.timingMet,j.mtbfSafe,w]);const ie=Fe=>{const D=Au.find(K=>K.id===Fe);D&&(f(Fe),m({...D.params}))},ue=Fe=>{f(null),m(D=>({...D,...Fe}))},we=Tu[U],Ne=Fe=>{Fe!=null&&Fe.mode&&s(Fe.mode),Fe!=null&&Fe.openProbe?g("probe"):g("pcb"),Fe!=null&&Fe.startGame?(L(!0),v(0),k(1),_(!0),G(0)):L(!1),t("studio")};return o==="landing"?h.jsx(MR,{onEnterStudio:Ne}):h.jsx("div",{className:"silicon-wafer-bg min-h-screen w-full overflow-x-hidden text-zinc-900",children:h.jsxs("div",{className:"w-full px-3 sm:px-5 py-3.5",children:[h.jsx(X1,{mode:i,onModeChange:s,activeScenario:l,onSelectScenario:ie,analysis:j,isPlaying:y,onTogglePlay:()=>_(Fe=>!Fe),gameActive:b,onToggleGame:ae,gameScore:O,onGoHome:()=>t("landing")}),b&&h.jsxs("div",{className:"oled-well rounded-md px-4 py-3 mb-3.5 space-y-2.5 border-2 border-orange-500/80",children:[h.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[h.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[h.jsx("span",{className:"rounded bg-orange-600 px-2 py-0.5 font-mono text-[10.5px] font-bold text-white uppercase",children:N?"ALL 4 WAVES CLEARED!":`${we.title} (${U+1}/4)`}),h.jsx("span",{className:"font-mono text-xs text-zinc-200 truncate",children:ne?h.jsx("strong",{className:"text-emerald-400",children:ne}):N?h.jsxs("strong",{className:"text-amber-300",children:["FINAL SCORE: ",O," PTS — SILICON SIGNOFF CHAMPION!"]}):we.brief})]}),h.jsxs("div",{className:"flex items-center gap-3 font-mono text-xs tabular-nums shrink-0",children:[h.jsxs("button",{type:"button",onClick:()=>E(Fe=>!Fe),className:"inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[10px] text-amber-300 hover:text-white",children:[h.jsx(wv,{className:"h-3 w-3"}),h.jsx("span",{children:M?"HIDE GUIDE":"HOW TO PLAY"})]}),h.jsxs("button",{type:"button",onClick:()=>{B(!1),v(0),k(1),G(0)},className:"inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[10px] text-teal-300 hover:text-white",children:[h.jsx(U1,{className:"h-3 w-3"}),h.jsx("span",{children:"RESTART"})]}),h.jsxs("div",{className:"flex items-center gap-1 text-amber-300",children:[h.jsx(Ov,{className:"h-3.5 w-3.5"}),h.jsx("span",{children:O})]}),h.jsxs("div",{className:"flex items-center gap-1 text-orange-400",children:[h.jsx(R1,{className:"h-3.5 w-3.5"}),h.jsxs("span",{children:["×",w]})]}),h.jsxs("div",{className:"flex items-center gap-1 text-teal-300",children:[h.jsx(z1,{className:"h-3.5 w-3.5"}),h.jsxs("span",{children:[F.toFixed(0),"s"]})]}),h.jsx("div",{className:"w-24 h-2.5 rounded bg-zinc-800 overflow-hidden border border-zinc-700",title:"Hold TIMING MET to fill Lock Bar",children:h.jsx("div",{className:"h-full bg-emerald-400 transition-all duration-100",style:{width:`${Z}%`}})}),h.jsx("button",{type:"button",onClick:ae,className:"text-zinc-400 hover:text-white",title:"Exit Timing Blitz",children:h.jsx(H1,{className:"h-4 w-4"})})]})]}),M&&h.jsxs("div",{className:"rounded bg-zinc-900/90 border border-zinc-700 p-3 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-200",children:[h.jsxs("div",{className:"space-y-1 font-mono text-[11px]",children:[h.jsx("div",{className:"text-amber-300 font-bold uppercase",children:"HOW TO PLAY TIMING BLITZ:"}),h.jsxs("div",{children:["1. Look at the ",h.jsx("strong",{className:"text-rose-400",children:"VIOLATION"})," badge on the top-right."]}),h.jsxs("div",{children:["2. Use the ",h.jsx("strong",{children:"Left Signal Controls"})," (slide"," ",h.jsx("span",{className:"text-emerald-300",children:"Comb. Logic"}),","," ",h.jsx("span",{className:"text-teal-300",children:"Clock Period"}),","," ",h.jsx("span",{className:"text-amber-300",children:"Clock Skew"}),", or click"," ",h.jsx("span",{className:"text-teal-300",children:"2-FF CDC"}),") until the status turns"," ",h.jsx("strong",{className:"text-emerald-400",children:"TIMING MET"}),"."]}),h.jsxs("div",{children:["3. Hold ",h.jsx("strong",{className:"text-emerald-400",children:"TIMING MET"})," for 1 second so the green Lock Bar hits 100% to clear the wave!"]})]}),h.jsx("button",{type:"button",onClick:()=>E(!1),className:"rounded bg-orange-600 hover:bg-orange-700 px-4 py-2 font-mono text-xs font-bold text-white uppercase",children:"START WAVE!"})]}),!M&&!N&&h.jsxs("div",{className:"font-mono text-[10.5px] text-teal-300 flex items-center justify-between border-t border-zinc-800 pt-1.5",children:[h.jsxs("span",{children:["LIVE HINT:"," ",we.check(d,j.timingMet,j.mtbfSafe)?"✓ LOCKING SIGNAL... HOLD STEADY!":j.setupMet?j.holdMet?d.isAsyncDomain&&d.topology==="single_ff"?"Async CDC Hazard → Click [2-FF CDC] button under Capture Stage on the left panel.":"Keep Clock Period ≤ 5.0 ns and fix Setup Slack ≥ 0!":"Hold Violation → Slide [Comb. Logic T_comb] RIGHT or reduce [Clock Skew T_skew] on the left panel.":"Setup Violation → Slide [Comb. Logic T_comb] LEFT or [Clock Period T_clk] RIGHT on the left panel."]}),h.jsxs("span",{className:"text-zinc-400",children:["LOCK: ",Z,"%"]})]})]}),h.jsxs("main",{className:"grid grid-cols-1 gap-3.5 xl:grid-cols-[310px_minmax(0,1fr)_360px] items-stretch",children:[h.jsx(W1,{params:d,analysis:j,mode:i,onChange:ue}),h.jsxs("section",{className:"flex flex-col gap-3.5 min-w-0 h-full",children:[h.jsxs("div",{className:"obsidian-glass rounded-md p-3",children:[h.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-2.5 pb-2 border-b border-[#c5c1b7]",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx(bl,{className:"h-3.5 w-3.5 text-teal-700"}),h.jsx("h2",{className:"font-mono text-[11px] font-bold tracking-[0.14em] text-zinc-900 uppercase",children:"Hardware Stage & Optical Probe"})]}),h.jsxs("div",{className:"obsidian-subpanel inline-flex rounded p-1 gap-1",children:[h.jsxs("button",{type:"button",onClick:()=>g("pcb"),className:`flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition-all ${p==="pcb"?"hw-key-active text-teal-300":"hw-key text-zinc-700 hover:text-black"}`,children:[h.jsx(Iu,{className:"h-3 w-3"}),h.jsx("span",{children:"3D Silicon PCB"})]}),h.jsxs("button",{type:"button",onClick:()=>g("probe"),className:`flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition-all ${p==="probe"?"hw-key-active text-orange-400":"hw-key text-zinc-700 hover:text-black"}`,children:[h.jsx(Pu,{className:"h-3 w-3"}),h.jsx("span",{children:"Camera / Upload Probe"})]})]})]}),p==="pcb"?h.jsx(q1,{params:d,analysis:j,mode:i,simPhase:S,isPlaying:y}):h.jsx(K1,{onApplyDetectedSignals:ue})]}),h.jsx(Y1,{params:d,analysis:j,mode:i,simPhase:S,isPlaying:y})]}),h.jsx(Z1,{params:d,analysis:j,mode:i,onSelectScenario:ie})]})]})})}m1.createRoot(document.getElementById("root")).render(h.jsx(ot.StrictMode,{children:h.jsx(ER,{})}));
