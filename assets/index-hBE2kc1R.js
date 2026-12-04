(function(){const T=document.createElement("link").relList;if(T&&T.supports&&T.supports("modulepreload"))return;for(const S of document.querySelectorAll('link[rel="modulepreload"]'))d(S);new MutationObserver(S=>{for(const z of S)if(z.type==="childList")for(const M of z.addedNodes)M.tagName==="LINK"&&M.rel==="modulepreload"&&d(M)}).observe(document,{childList:!0,subtree:!0});function O(S){const z={};return S.integrity&&(z.integrity=S.integrity),S.referrerPolicy&&(z.referrerPolicy=S.referrerPolicy),S.crossOrigin==="use-credentials"?z.credentials="include":S.crossOrigin==="anonymous"?z.credentials="omit":z.credentials="same-origin",z}function d(S){if(S.ep)return;S.ep=!0;const z=O(S);fetch(S.href,z)}})();var jo={exports:{}},oi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oh;function zp(){if(oh)return oi;oh=1;var f=Symbol.for("react.transitional.element"),T=Symbol.for("react.fragment");function O(d,S,z){var M=null;if(z!==void 0&&(M=""+z),S.key!==void 0&&(M=""+S.key),"key"in S){z={};for(var le in S)le!=="key"&&(z[le]=S[le])}else z=S;return S=z.ref,{$$typeof:f,type:d,key:M,ref:S!==void 0?S:null,props:z}}return oi.Fragment=T,oi.jsx=O,oi.jsxs=O,oi}var fh;function jp(){return fh||(fh=1,jo.exports=zp()),jo.exports}var s=jp(),Ao={exports:{}},V={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rh;function Ap(){if(rh)return V;rh=1;var f=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),z=Symbol.for("react.consumer"),M=Symbol.for("react.context"),le=Symbol.for("react.forward_ref"),U=Symbol.for("react.suspense"),F=Symbol.for("react.memo"),A=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),R=Symbol.for("react.view_transition"),De=Symbol.iterator;function Oe(m){return m===null||typeof m!="object"?null:(m=De&&m[De]||m["@@iterator"],typeof m=="function"?m:null)}var ze={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ue=Object.assign,xt={};function ut(m,k,H){this.props=m,this.context=k,this.refs=xt,this.updater=H||ze}ut.prototype.isReactComponent={},ut.prototype.setState=function(m,k){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,k,"setState")},ut.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function Fl(){}Fl.prototype=ut.prototype;function Bt(m,k,H){this.props=m,this.context=k,this.refs=xt,this.updater=H||ze}var Yt=Bt.prototype=new Fl;Yt.constructor=Bt,ue(Yt,ut.prototype),Yt.isPureReactComponent=!0;var ct=Array.isArray;function $(){}var ce={H:null,A:null,T:null,S:null},Lt=Object.prototype.hasOwnProperty;function bt(m,k,H){var B=H.ref;return{$$typeof:f,type:m,key:k,ref:B!==void 0?B:null,props:H}}function Nt(m,k){return bt(m.type,k,m.props)}function st(m){return typeof m=="object"&&m!==null&&m.$$typeof===f}function vl(m){var k={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(H){return k[H]})}var $l=/\/+/g;function we(m,k){return typeof m=="object"&&m!==null&&m.key!=null?vl(""+m.key):k.toString(36)}function j(m){switch(m.status){case"fulfilled":return m.value;case"rejected":throw m.reason;default:switch(typeof m.status=="string"?m.then($,$):(m.status="pending",m.then(function(k){m.status==="pending"&&(m.status="fulfilled",m.value=k)},function(k){m.status==="pending"&&(m.status="rejected",m.reason=k)})),m.status){case"fulfilled":return m.value;case"rejected":throw m.reason}}throw m}function L(m,k,H,B,ne){var ae=typeof m;(ae==="undefined"||ae==="boolean")&&(m=null);var se=!1;if(m===null)se=!0;else switch(ae){case"bigint":case"string":case"number":se=!0;break;case"object":switch(m.$$typeof){case f:case T:se=!0;break;case A:return se=m._init,L(se(m._payload),k,H,B,ne)}}if(se)return ne=ne(m),se=B===""?"."+we(m,0):B,ct(ne)?(H="",se!=null&&(H=se.replace($l,"$&/")+"/"),L(ne,k,H,"",function(ll){return ll})):ne!=null&&(st(ne)&&(ne=Nt(ne,H+(ne.key==null||m&&m.key===ne.key?"":(""+ne.key).replace($l,"$&/")+"/")+se)),k.push(ne)),1;se=0;var C=B===""?".":B+":";if(ct(m))for(var Q=0;Q<m.length;Q++)B=m[Q],ae=C+we(B,Q),se+=L(B,k,H,ae,ne);else if(Q=Oe(m),typeof Q=="function")for(m=Q.call(m),Q=0;!(B=m.next()).done;)B=B.value,ae=C+we(B,Q++),se+=L(B,k,H,ae,ne);else if(ae==="object"){if(typeof m.then=="function")return L(j(m),k,H,B,ne);throw k=String(m),Error("Objects are not valid as a React child (found: "+(k==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":k)+"). If you meant to render a collection of children, use an array instead.")}return se}function G(m,k,H){if(m==null)return m;var B=[],ne=0;return L(m,B,"","",function(ae){return k.call(H,ae,ne++)}),B}function _e(m){if(m._status===-1){var k=m._result,H=k();H.then(function(B){(m._status===0||m._status===-1)&&(m._status=1,m._result=B,H.status===void 0&&(H.status="fulfilled",H.value=B))},function(B){(m._status===0||m._status===-1)&&(m._status=2,m._result=B,H.status===void 0&&(H.status="rejected",H.reason=B))}),m._status===-1&&(m._status=0,m._result=H)}if(m._status===1)return m._result.default;throw m._result}var fe=typeof reportError=="function"?reportError:function(m){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var k=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof m=="object"&&m!==null&&typeof m.message=="string"?String(m.message):String(m),error:m});if(!window.dispatchEvent(k))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",m);return}console.error(m)};function Mt(m){var k=ce.T,H={};H.types=k!==null?k.types:null,ce.T=H;try{var B=m(),ne=ce.S;ne!==null&&ne(H,B),typeof B=="object"&&B!==null&&typeof B.then=="function"&&B.then($,fe)}catch(ae){fe(ae)}finally{k!==null&&H.types!==null&&(k.types=H.types),ce.T=k}}function tl(m){var k=ce.T;if(k!==null){var H=k.types;H===null?k.types=[m]:H.indexOf(m)===-1&&H.push(m)}else Mt(tl.bind(null,m))}var Wl={map:G,forEach:function(m,k,H){G(m,function(){k.apply(this,arguments)},H)},count:function(m){var k=0;return G(m,function(){k++}),k},toArray:function(m){return G(m,function(k){return k})||[]},only:function(m){if(!st(m))throw Error("React.Children.only expected to receive a single React element child.");return m}};return V.Activity=x,V.Children=Wl,V.Component=ut,V.Fragment=O,V.Profiler=S,V.PureComponent=Bt,V.StrictMode=d,V.Suspense=U,V.ViewTransition=R,V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ce,V.__COMPILER_RUNTIME={__proto__:null,c:function(m){return ce.H.useMemoCache(m)}},V.addTransitionType=tl,V.cache=function(m){return function(){return m.apply(null,arguments)}},V.cacheSignal=function(){return null},V.cloneElement=function(m,k,H){if(m==null)throw Error("The argument must be a React element, but you passed "+m+".");var B=ue({},m.props),ne=m.key;if(k!=null)for(ae in k.key!==void 0&&(ne=""+k.key),k)!Lt.call(k,ae)||ae==="key"||ae==="__self"||ae==="__source"||ae==="ref"&&k.ref===void 0||(B[ae]=k[ae]);var ae=arguments.length-2;if(ae===1)B.children=H;else if(1<ae){for(var se=Array(ae),C=0;C<ae;C++)se[C]=arguments[C+2];B.children=se}return bt(m.type,ne,B)},V.createContext=function(m){return m={$$typeof:M,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null},m.Provider=m,m.Consumer={$$typeof:z,_context:m},m},V.createElement=function(m,k,H){var B,ne={},ae=null;if(k!=null)for(B in k.key!==void 0&&(ae=""+k.key),k)Lt.call(k,B)&&B!=="key"&&B!=="__self"&&B!=="__source"&&(ne[B]=k[B]);var se=arguments.length-2;if(se===1)ne.children=H;else if(1<se){for(var C=Array(se),Q=0;Q<se;Q++)C[Q]=arguments[Q+2];ne.children=C}if(m&&m.defaultProps)for(B in se=m.defaultProps,se)ne[B]===void 0&&(ne[B]=se[B]);return bt(m,ae,ne)},V.createRef=function(){return{current:null}},V.forwardRef=function(m){return{$$typeof:le,render:m}},V.isValidElement=st,V.lazy=function(m){return{$$typeof:A,_payload:{_status:-1,_result:m},_init:_e}},V.memo=function(m,k){return{$$typeof:F,type:m,compare:k===void 0?null:k}},V.startTransition=Mt,V.unstable_useCacheRefresh=function(){return ce.H.useCacheRefresh()},V.use=function(m){return ce.H.use(m)},V.useActionState=function(m,k,H){return ce.H.useActionState(m,k,H)},V.useCallback=function(m,k){return ce.H.useCallback(m,k)},V.useContext=function(m){return ce.H.useContext(m)},V.useDebugValue=function(){},V.useDeferredValue=function(m,k){return ce.H.useDeferredValue(m,k)},V.useEffect=function(m,k){return ce.H.useEffect(m,k)},V.useEffectEvent=function(m){return ce.H.useEffectEvent(m)},V.useId=function(){return ce.H.useId()},V.useImperativeHandle=function(m,k,H){return ce.H.useImperativeHandle(m,k,H)},V.useInsertionEffect=function(m,k){return ce.H.useInsertionEffect(m,k)},V.useLayoutEffect=function(m,k){return ce.H.useLayoutEffect(m,k)},V.useMemo=function(m,k){return ce.H.useMemo(m,k)},V.useOptimistic=function(m,k){return ce.H.useOptimistic(m,k)},V.useReducer=function(m,k,H){return ce.H.useReducer(m,k,H)},V.useRef=function(m){return ce.H.useRef(m)},V.useState=function(m){return ce.H.useState(m)},V.useSyncExternalStore=function(m,k,H){return ce.H.useSyncExternalStore(m,k,H)},V.useTransition=function(){return ce.H.useTransition()},V.version="19.3.1",V}var dh;function Ro(){return dh||(dh=1,Ao.exports=Ap()),Ao.exports}var be=Ro(),qo={exports:{}},fi={},Mo={exports:{}},Do={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mh;function qp(){return mh||(mh=1,(function(f){function T(j,L){var G=j.length;j.push(L);e:for(;0<G;){var _e=G-1>>>1,fe=j[_e];if(0<S(fe,L))j[_e]=L,j[G]=fe,G=_e;else break e}}function O(j){return j.length===0?null:j[0]}function d(j){if(j.length===0)return null;var L=j[0],G=j.pop();if(G!==L){j[0]=G;e:for(var _e=0,fe=j.length,Mt=fe>>>1;_e<Mt;){var tl=2*(_e+1)-1,Wl=j[tl],m=tl+1,k=j[m];if(0>S(Wl,G))m<fe&&0>S(k,Wl)?(j[_e]=k,j[m]=G,_e=m):(j[_e]=Wl,j[tl]=G,_e=tl);else if(m<fe&&0>S(k,G))j[_e]=k,j[m]=G,_e=m;else break e}}return L}function S(j,L){var G=j.sortIndex-L.sortIndex;return G!==0?G:j.id-L.id}if(f.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var z=performance;f.unstable_now=function(){return z.now()}}else{var M=Date,le=M.now();f.unstable_now=function(){return M.now()-le}}var U=[],F=[],A=1,x=null,R=3,De=!1,Oe=!1,ze=!1,ue=!1,xt=typeof setTimeout=="function"?setTimeout:null,ut=typeof clearTimeout=="function"?clearTimeout:null,Fl=typeof setImmediate<"u"?setImmediate:null;function Bt(j){for(var L=O(F);L!==null;){if(L.callback===null)d(F);else if(L.startTime<=j)d(F),L.sortIndex=L.expirationTime,T(U,L);else break;L=O(F)}}function Yt(j){if(ze=!1,Bt(j),!Oe)if(O(U)!==null)Oe=!0,ct||(ct=!0,st());else{var L=O(F);L!==null&&we(Yt,L.startTime-j)}}var ct=!1,$=-1,ce=5,Lt=-1;function bt(){return ue?!0:!(f.unstable_now()-Lt<ce)}function Nt(){if(ue=!1,ct){var j=f.unstable_now();Lt=j;var L=!0;try{e:{Oe=!1,ze&&(ze=!1,ut($),$=-1),De=!0;var G=R;try{t:{for(Bt(j),x=O(U);x!==null&&!(x.expirationTime>j&&bt());){var _e=x.callback;if(typeof _e=="function"){x.callback=null,R=x.priorityLevel;var fe=_e(x.expirationTime<=j);if(j=f.unstable_now(),typeof fe=="function"){x.callback=fe,Bt(j),L=!0;break t}x===O(U)&&d(U),Bt(j)}else d(U);x=O(U)}if(x!==null)L=!0;else{var Mt=O(F);Mt!==null&&we(Yt,Mt.startTime-j),L=!1}}break e}finally{x=null,R=G,De=!1}L=void 0}}finally{L?st():ct=!1}}}var st;if(typeof Fl=="function")st=function(){Fl(Nt)};else if(typeof MessageChannel<"u"){var vl=new MessageChannel,$l=vl.port2;vl.port1.onmessage=Nt,st=function(){$l.postMessage(null)}}else st=function(){xt(Nt,0)};function we(j,L){$=xt(function(){j(f.unstable_now())},L)}f.unstable_IdlePriority=5,f.unstable_ImmediatePriority=1,f.unstable_LowPriority=4,f.unstable_NormalPriority=3,f.unstable_Profiling=null,f.unstable_UserBlockingPriority=2,f.unstable_cancelCallback=function(j){j.callback=null},f.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ce=0<j?Math.floor(1e3/j):5},f.unstable_getCurrentPriorityLevel=function(){return R},f.unstable_next=function(j){switch(R){case 1:case 2:case 3:var L=3;break;default:L=R}var G=R;R=L;try{return j()}finally{R=G}},f.unstable_requestPaint=function(){ue=!0},f.unstable_runWithPriority=function(j,L){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var G=R;R=j;try{return L()}finally{R=G}},f.unstable_scheduleCallback=function(j,L,G){var _e=f.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?_e+G:_e):G=_e,j){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=G+fe,j={id:A++,callback:L,priorityLevel:j,startTime:G,expirationTime:fe,sortIndex:-1},G>_e?(j.sortIndex=G,T(F,j),O(U)===null&&j===O(F)&&(ze?(ut($),$=-1):ze=!0,we(Yt,G-_e))):(j.sortIndex=fe,T(U,j),Oe||De||(Oe=!0,ct||(ct=!0,st()))),j},f.unstable_shouldYield=bt,f.unstable_wrapCallback=function(j){var L=R;return function(){var G=R;R=L;try{return j.apply(this,arguments)}finally{R=G}}}})(Do)),Do}var hh;function Mp(){return hh||(hh=1,Mo.exports=qp()),Mo.exports}var Co={exports:{}},Ke={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ph;function Dp(){if(ph)return Ke;ph=1;var f=Ro();function T(A){var x="https://react.dev/errors/"+A;if(1<arguments.length){x+="?args[]="+encodeURIComponent(arguments[1]);for(var R=2;R<arguments.length;R++)x+="&args[]="+encodeURIComponent(arguments[R])}return"Minified React error #"+A+"; visit "+x+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function O(){}var d={d:{f:O,r:function(){throw Error(T(522))},D:O,C:O,L:O,m:O,X:O,S:O,M:O},p:0,findDOMNode:null},S=Symbol.for("react.portal"),z=Symbol.for("react.recoverable"),M=Symbol.for("react.optimistic_key");function le(A,x,R){var De=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:S,key:De==null?null:De===M?M:""+De,children:A,containerInfo:x,implementation:R}}var U=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function F(A,x){if(A==="font")return"";if(typeof x=="string")return x==="use-credentials"?x:""}return Ke.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,Ke.browser=function(A){return{$$typeof:z,_reason:A}},Ke.createPortal=function(A,x){var R=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!x||x.nodeType!==1&&x.nodeType!==9&&x.nodeType!==11)throw Error(T(299));return le(A,x,null,R)},Ke.flushSync=function(A){var x=U.T,R=d.p;try{if(U.T=null,d.p=2,A)return A()}finally{U.T=x,d.p=R,d.d.f()}},Ke.preconnect=function(A,x){typeof A=="string"&&(x?(x=x.crossOrigin,x=typeof x=="string"?x==="use-credentials"?x:"":void 0):x=null,d.d.C(A,x))},Ke.prefetchDNS=function(A){typeof A=="string"&&d.d.D(A)},Ke.preinit=function(A,x){if(typeof A=="string"&&x&&typeof x.as=="string"){var R=x.as,De=F(R,x.crossOrigin),Oe=typeof x.integrity=="string"?x.integrity:void 0,ze=typeof x.fetchPriority=="string"?x.fetchPriority:void 0;R==="style"?d.d.S(A,typeof x.precedence=="string"?x.precedence:void 0,{crossOrigin:De,integrity:Oe,fetchPriority:ze}):R==="script"&&d.d.X(A,{crossOrigin:De,integrity:Oe,fetchPriority:ze,nonce:typeof x.nonce=="string"?x.nonce:void 0})}},Ke.preinitModule=function(A,x){if(typeof A=="string")if(typeof x=="object"&&x!==null){if(x.as==null||x.as==="script"){var R=F(x.as,x.crossOrigin);d.d.M(A,{crossOrigin:R,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}}else x==null&&d.d.M(A)},Ke.preload=function(A,x){if(typeof A=="string"&&typeof x=="object"&&x!==null&&typeof x.as=="string"){var R=x.as,De=F(R,x.crossOrigin);d.d.L(A,R,{crossOrigin:De,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,type:typeof x.type=="string"?x.type:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0,referrerPolicy:typeof x.referrerPolicy=="string"?x.referrerPolicy:void 0,imageSrcSet:typeof x.imageSrcSet=="string"?x.imageSrcSet:void 0,imageSizes:typeof x.imageSizes=="string"?x.imageSizes:void 0,media:typeof x.media=="string"?x.media:void 0})}},Ke.preloadModule=function(A,x){if(typeof A=="string")if(x){var R=F(x.as,x.crossOrigin);d.d.m(A,{as:typeof x.as=="string"&&x.as!=="script"?x.as:void 0,crossOrigin:R,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}else d.d.m(A)},Ke.requestFormReset=function(A){d.d.r(A)},Ke.unstable_batchedUpdates=function(A,x){return A(x)},Ke.useFormState=function(A,x,R){return U.H.useFormState(A,x,R)},Ke.useFormStatus=function(){return U.H.useHostTransitionStatus()},Ke.version="19.3.1",Ke}var _h;function Cp(){if(_h)return Co.exports;_h=1;function f(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f)}catch(T){console.error(T)}}return f(),Co.exports=Dp(),Co.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yh;function wp(){if(yh)return fi;yh=1;var f=Mp(),T=Ro(),O=Cp();function d(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)t+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function S(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function z(e){for(var t=e,l=t;l&&!l.alternate;)t=l,(t.flags&4098)!==0&&(e=t.return),l=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function M(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function le(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function U(e){if(z(e)!==e)throw Error(d(188))}function F(e){var t=e.alternate;if(!t){if(t=z(e),t===null)throw Error(d(188));return t!==e?null:e}for(var l=e,n=t;;){var a=l.return;if(a===null)break;var i=a.alternate;if(i===null){if(n=a.return,n!==null){l=n;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===l)return U(a),e;if(i===n)return U(a),t;i=i.sibling}throw Error(d(188))}if(l.return!==n.return)l=a,n=i;else{for(var u=!1,c=a.child;c;){if(c===l){u=!0,l=a,n=i;break}if(c===n){u=!0,n=a,l=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===l){u=!0,l=i,n=a;break}if(c===n){u=!0,n=i,l=a;break}c=c.sibling}if(!u)throw Error(d(189))}}if(l.alternate!==n)throw Error(d(190))}if(l.tag!==3)throw Error(d(188));return l.stateNode.current===l?e:t}function A(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=A(e),t!==null)return t;e=e.sibling}return null}function x(e,t,l,n,a,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&l(e,n,a,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&x(e.child,t,l,n,a,i))return!0;e=e.sibling}return!1}function R(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function De(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Oe(e){var t=[null,null],l=R(e);return l===null||ze(t,e,l.child,{foundSelf:!1}),t}function ze(e,t,l,n){for(;l!==null;){if(l===t)n.foundSelf=!0;else if(l.tag===5||l.tag===27||l.tag===6){if(n.foundSelf)return e[1]=l,!0;e[0]=l}else if((l.tag!==22||l.memoizedState===null)&&ze(e,t,l.child,n))return!0;l=l.sibling}return!1}function ue(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(d(559))}}var xt=null,ut=null;function Fl(e,t,l){return e===l?!0:e===t?(xt=e,!0):!1}function Bt(e,t,l){return e===l?(ut=e,!1):e===t?(ut!==null&&(xt=e),!0):!1}function Yt(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ct(e,t,l){for(var n=0,a=e;a;a=l(a))n++;a=0;for(var i=t;i;i=l(i))a++;for(;0<n-a;)e=l(e),n--;for(;0<a-n;)t=l(t),a--;for(;n--;){if(e===t||t!==null&&e===t.alternate)return e;e=l(e),t=l(t)}return null}var $=Object.assign,ce=Symbol.for("react.element"),Lt=Symbol.for("react.transitional.element"),bt=Symbol.for("react.portal"),Nt=Symbol.for("react.fragment"),st=Symbol.for("react.strict_mode"),vl=Symbol.for("react.profiler"),$l=Symbol.for("react.consumer"),we=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),G=Symbol.for("react.suspense_list"),_e=Symbol.for("react.memo"),fe=Symbol.for("react.lazy"),Mt=Symbol.for("react.activity"),tl=Symbol.for("react.legacy_hidden"),Wl=Symbol.for("react.memo_cache_sentinel"),m=Symbol.for("react.view_transition"),k=Symbol.for("react.recoverable"),H=Symbol.iterator;function B(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var ne=Symbol.for("react.client.reference");function ae(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ne?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Nt:return"Fragment";case vl:return"Profiler";case st:return"StrictMode";case L:return"Suspense";case G:return"SuspenseList";case Mt:return"Activity";case m:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case bt:return"Portal";case we:return e.displayName||"Context";case $l:return(e._context.displayName||"Context")+".Consumer";case j:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case _e:return t=e.displayName||null,t!==null?t:ae(e.type)||"Memo";case fe:t=e._payload,e=e._init;try{return ae(e(t))}catch{}}return null}var se=Array.isArray,C=T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=O.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ll={pending:!1,data:null,method:null,action:null},Ku=[],Tn=-1;function Gt(e){return{current:e}}function Ye(e){0>Tn||(e.current=Ku[Tn],Ku[Tn]=null,Tn--)}function ve(e,t){Tn++,Ku[Tn]=e.current,e.current=t}var Qt=Gt(null),pa=Gt(null),gl=Gt(null),ri=Gt(null);function di(e,t){switch(ve(gl,t),ve(pa,e),ve(Qt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?vm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=vm(t),e=gm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ye(Qt),ve(Qt,e)}function On(){Ye(Qt),Ye(pa),Ye(gl)}function Ju(e){var t=e.memoizedState;t!==null&&(ra._currentValue=t.memoizedState,ve(ri,e)),t=Qt.current;var l=gm(t,e.type);t!==l&&(ve(pa,e),ve(Qt,l))}function mi(e){pa.current===e&&(Ye(Qt),Ye(pa)),ri.current===e&&(Ye(ri),ra._currentValue=ll)}var Fu,Ho;function xl(e){if(Fu===void 0)try{throw Error()}catch(l){var t=l.stack.trim().match(/\n( *(at )?)/);Fu=t&&t[1]||"",Ho=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Fu+e+Ho}var $u=!1;function Wu(e,t){if(!e||$u)return"";$u=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var N=function(){throw Error()};if(Object.defineProperty(N.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(N,[])}catch(E){var h=E}Reflect.construct(e,[],N)}else{try{N.call()}catch(E){h=E}N=!1;try{var v=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),N=!0,new e}finally{N&&(v!==void 0?Object.defineProperty(e.prototype,"props",v):delete e.prototype.props)}}}else{try{throw Error()}catch(E){h=E}(N=e())&&typeof N.catch=="function"&&N.catch(function(){})}}catch(E){if(E&&h&&typeof E.stack=="string")return[E.stack,h.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var o=u.split(`
`),_=c.split(`
`);for(a=n=0;n<o.length&&!o[n].includes("DetermineComponentFrameRoot");)n++;for(;a<_.length&&!_[a].includes("DetermineComponentFrameRoot");)a++;if(n===o.length||a===_.length)for(n=o.length-1,a=_.length-1;1<=n&&0<=a&&o[n]!==_[a];)a--;for(;1<=n&&0<=a;n--,a--)if(o[n]!==_[a]){if(n!==1||a!==1)do if(n--,a--,0>a||o[n]!==_[a]){var g=`
`+o[n].replace(" at new "," at ");return e.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",e.displayName)),g}while(1<=n&&0<=a);break}}}finally{$u=!1,Error.prepareStackTrace=l}return(l=e?e.displayName||e.name:"")?xl(l):""}function Mh(e,t){switch(e.tag){case 26:case 27:case 5:return xl(e.type);case 16:return xl("Lazy");case 13:return e.child!==t&&t!==null?xl("Suspense Fallback"):xl("Suspense");case 19:return xl("SuspenseList");case 0:case 15:return Wu(e.type,!1);case 11:return Wu(e.type.render,!1);case 1:return Wu(e.type,!0);case 31:return xl("Activity");case 30:return xl("ViewTransition");default:return""}}function Bo(e){try{var t="",l=null;do t+=Mh(e,l),l=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Iu=Object.prototype.hasOwnProperty,Pu=f.unstable_scheduleCallback,ec=f.unstable_cancelCallback,Dh=f.unstable_shouldYield,Ch=f.unstable_requestPaint,ot=f.unstable_now,wh=f.unstable_getCurrentPriorityLevel,Yo=f.unstable_ImmediatePriority,Lo=f.unstable_UserBlockingPriority,hi=f.unstable_NormalPriority,Uh=f.unstable_LowPriority,Go=f.unstable_IdlePriority,Rh=f.log,Hh=f.unstable_setDisableYieldValue,_a=null,ft=null;function bl(e){if(typeof Rh=="function"&&Hh(e),ft&&typeof ft.setStrictMode=="function")try{ft.setStrictMode(_a,e)}catch{}}var rt=Math.clz32?Math.clz32:Lh,Bh=Math.log,Yh=Math.LN2;function Lh(e){return e>>>=0,e===0?32:31-(Bh(e)/Yh|0)|0}var pi=256,_i=262144,yi=4194304;function Il(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function vi(e,t,l){var n=e.pendingLanes;if(n===0)return 0;var a=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var c=n&134217727;return c!==0?(n=c&~i,n!==0?a=Il(n):(u&=c,u!==0?a=Il(u):l||(l=c&~e,l!==0&&(a=Il(l))))):(c=n&~i,c!==0?a=Il(c):u!==0?a=Il(u):l||(l=n&~e,l!==0&&(a=Il(l)))),a===0?0:t!==0&&t!==a&&(t&i)===0&&(i=a&-a,l=t&-t,i>=l||i===32&&(l&4194048)!==0)?t:a}function ya(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Qo(e,t){(t&8)!==0&&(t|=t&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=t;0<l;){var n=31-rt(l),a=1<<n;t|=e[n],l&=~a}return t}function Gh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vo(){var e=yi;return yi<<=1,(yi&62914560)===0&&(yi=4194304),e}function tc(e){for(var t=[],l=0;31>l;l++)t.push(e);return t}function va(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Qh(e,t,l,n,a,i){var u=e.pendingLanes;e.pendingLanes=l,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=l,e.entangledLanes&=l,e.errorRecoveryDisabledLanes&=l,e.shellSuspendCounter=0;var c=e.entanglements,o=e.expirationTimes,_=e.hiddenUpdates;for(l=u&~l;0<l;){var g=31-rt(l),N=1<<g;c[g]=0,o[g]=-1;var h=_[g];if(h!==null)for(_[g]=null,g=0;g<h.length;g++){var v=h[g];v!==null&&(v.lane&=-536870913)}l&=~N}n!==0&&Xo(e,n,0),i!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function Xo(e,t,l){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-rt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|l&261930}function Zo(e,t){var l=e.entangledLanes|=t;for(e=e.entanglements;l;){var n=31-rt(l),a=1<<n;a&t|e[n]&t&&(e[n]|=t),l&=~a}}function Ko(e,t){var l=t&-t;return l=(l&42)!==0?1:lc(l),(l&(e.suspendedLanes|t))!==0?0:l}function lc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function nc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Jo(){var e=Q.p;return e!==0?e:(e=window.event,e===void 0?32:lh(e.type))}function Fo(e,t){var l=Q.p;try{return Q.p=e,t()}finally{Q.p=l}}var nl=Math.random().toString(36).slice(2),Le="__reactFiber$"+nl,Pe="__reactProps$"+nl,Sn="__reactContainer$"+nl,$o="__reactEvents$"+nl,Vh="__reactListeners$"+nl,Xh="__reactHandles$"+nl,Wo="__reactResources$"+nl,ga="__reactMarker$"+nl,gi="__reactLoad$"+nl;function xi(e){delete e[Le],delete e[Pe],delete e[Vh],delete e[Xh]}function Pl(e){var t;if(t=e[Le])return t;for(var l=e.parentNode;l;){if(t=l[Sn]||l[Le]){if(l=t.alternate,t.child!==null||l!==null&&l.child!==null)for(e=Um(e);e!==null;){if(l=e[Le])return l;e=Um(e)}return t}e=l,l=e.parentNode}return null}function kn(e){if(e=e[Le]||e[Sn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function xa(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(d(33))}function En(e){var t=e[Wo];return t||(t=e[Wo]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ue(e){e[ga]=!0}function Io(e){e[gi]=void 0}var Po=new Set,ef={};function en(e,t){zn(e,t),zn(e+"Capture",t)}function zn(e,t){for(ef[e]=t,e=0;e<t.length;e++)Po.add(t[e])}var Zh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),tf={},lf={};function Kh(e){return Iu.call(lf,e)?!0:Iu.call(tf,e)?!1:Zh.test(e)?lf[e]=!0:(tf[e]=!0,!1)}var ie=!1;function nf(){var e=ie;return ie=!1,e}function bi(e,t,l){if(Kh(t))if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,l)}}function Ni(e,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,l)}}function al(e,t,l,n){if(n===null)e.removeAttribute(l);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(l);return}e.setAttributeNS(t,l,n)}}function dt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function af(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Jh(e,t,l){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(u){l=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return l},setValue:function(u){l=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ac(e){if(!e._valueTracker){var t=af(e)?"checked":"value";e._valueTracker=Jh(e,t,""+e[t])}}function uf(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var l=t.getValue(),n="";return e&&(n=af(e)?e.checked?"true":"false":e.value),e=n,e!==l?(t.setValue(e),!0):!1}var Fh=/[\n"\\]/g;function Tt(e){return e.replace(Fh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function ic(e,t,l,n,a,i,u,c){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+dt(t)):e.value!==""+dt(t)&&(e.value=""+dt(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?u==="number"&&e.value==t?uc(e,dt(e.value)):uc(e,dt(t)):l!=null?uc(e,dt(l)):n!=null&&e.removeAttribute("value"),a==null&&i!=null&&(e.defaultChecked=!!i),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+dt(c):e.removeAttribute("name")}function cf(e,t,l,n,a,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||l!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){ac(e);return}l=l!=null?""+dt(l):"",t=t!=null?""+dt(t):l,c||t===e.value||(e.value=t),e.defaultValue=t}n=n??a,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=c?e.checked:!!n,e.defaultChecked=!!n,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),ac(e)}function uc(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function jn(e,t,l,n){if(e=e.options,t){t={};for(var a=0;a<l.length;a++)t["$"+l[a]]=!0;for(l=0;l<e.length;l++)a=t.hasOwnProperty("$"+e[l].value),e[l].selected!==a&&(e[l].selected=a),a&&n&&(e[l].defaultSelected=!0)}else{for(l=""+dt(l),t=null,a=0;a<e.length;a++){if(e[a].value===l){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function sf(e,t,l){if(t!=null&&(t=""+dt(t),t!==e.value&&(e.value=t),l==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=l!=null?""+dt(l):""}function of(e,t,l,n){if(t==null){if(n!=null){if(l!=null)throw Error(d(92));if(se(n)){if(1<n.length)throw Error(d(93));n=n[0]}l=n}l==null&&(l=""),t=l}l=dt(t),e.defaultValue=l,n=e.textContent,n===l&&n!==""&&n!==null&&(e.value=n),ac(e)}function An(e,t){if(t){var l=e.firstChild;if(l&&l===e.lastChild&&l.nodeType===3){l.nodeValue=t;return}}e.textContent=t}var $h=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ff(e,t,l){var n=t.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,l):typeof l!="number"||l===0||$h.has(t)?t==="float"?e.cssFloat=l:e[t]=(""+l).trim():e[t]=l+"px"}function rf(e,t,l){if(t!=null&&typeof t!="object")throw Error(d(62));if(e=e.style,l!=null){for(var n in l)!l.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="",ie=!0);for(var a in t)n=t[a],t.hasOwnProperty(a)&&l[a]!==n&&(ff(e,a,n),ie=!0)}else for(var i in t)t.hasOwnProperty(i)&&ff(e,i,t[i])}function cc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Wh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ih=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ti(e){return Ih.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Vt(){}var sc=null;function oc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var qn=null,Mn=null;function df(e){var t=kn(e);if(t&&(e=t.stateNode)){var l=e[Pe]||null;e:switch(e=t.stateNode,t.type){case"input":if(ic(e,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),t=l.name,l.type==="radio"&&t!=null){for(l=e;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Tt(""+t)+'"][type="radio"]'),t=0;t<l.length;t++){var n=l[t];if(n!==e&&n.form===e.form){var a=n[Pe]||null;if(!a)throw Error(d(90));ic(n,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<l.length;t++)n=l[t],n.form===e.form&&uf(n)}break e;case"textarea":sf(e,l.value,l.defaultValue);break e;case"select":t=l.value,t!=null&&jn(e,!!l.multiple,t,!1)}}}var fc=!1;function mf(e,t,l){if(fc)return e(t,l);fc=!0;try{var n=e(t);return n}finally{if(fc=!1,(qn!==null||Mn!==null)&&(Tu(),qn&&(t=qn,e=Mn,Mn=qn=null,df(t),e)))for(t=0;t<e.length;t++)df(e[t])}}function ba(e,t){var l=e.stateNode;if(l===null)return null;var n=l[Pe]||null;if(n===null)return null;l=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(l&&typeof l!="function")throw Error(d(231,t,typeof l));return l}var il=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),rc=!1;if(il)try{var Na={};Object.defineProperty(Na,"passive",{get:function(){rc=!0}}),window.addEventListener("test",Na,Na),window.removeEventListener("test",Na,Na)}catch{rc=!1}var Nl=null,dc=null,Oi=null;function hf(){if(Oi)return Oi;var e,t=dc,l=t.length,n,a="value"in Nl?Nl.value:Nl.textContent,i=a.length;for(e=0;e<l&&t[e]===a[e];e++);var u=l-e;for(n=1;n<=u&&t[l-n]===a[i-n];n++);return Oi=a.slice(e,1<n?1-n:void 0)}function Si(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ki(){return!0}function pf(){return!1}function Fe(e){function t(l,n,a,i,u){this._reactName=l,this._targetInst=a,this.type=n,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(l=e[c],this[c]=l?l(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ki:pf,this.isPropagationStopped=pf,this}return $(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=ki)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=ki)},persist:function(){},isPersistent:ki}),t}var Tl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ei=Fe(Tl),Ta=$({},Tl,{view:0,detail:0}),Ph=Fe(Ta),mc,hc,Oa,zi=$({},Ta,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_c,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Oa&&(Oa&&e.type==="mousemove"?(mc=e.screenX-Oa.screenX,hc=e.screenY-Oa.screenY):hc=mc=0,Oa=e),mc)},movementY:function(e){return"movementY"in e?e.movementY:hc}}),_f=Fe(zi),e0=$({},zi,{dataTransfer:0}),t0=Fe(e0),l0=$({},Ta,{relatedTarget:0}),pc=Fe(l0),n0=$({},Tl,{animationName:0,elapsedTime:0,pseudoElement:0}),a0=Fe(n0),i0=$({},Tl,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),u0=Fe(i0),c0=$({},Tl,{data:0}),yf=Fe(c0),s0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},o0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},f0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function r0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=f0[e])?!!t[e]:!1}function _c(){return r0}var d0=$({},Ta,{key:function(e){if(e.key){var t=s0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Si(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?o0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_c,charCode:function(e){return e.type==="keypress"?Si(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Si(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),m0=Fe(d0),h0=$({},zi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vf=Fe(h0),p0=$({},Tl,{submitter:0}),_0=Fe(p0),y0=$({},Ta,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_c}),v0=Fe(y0),g0=$({},Tl,{propertyName:0,elapsedTime:0,pseudoElement:0}),x0=Fe(g0),b0=$({},zi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),N0=Fe(b0),T0=$({},Tl,{newState:0,oldState:0,source:0}),O0=Fe(T0),S0=[9,13,27,32],yc=il&&"CompositionEvent"in window,Sa=null;il&&"documentMode"in document&&(Sa=document.documentMode);var k0=il&&"TextEvent"in window&&!Sa,gf=il&&(!yc||Sa&&8<Sa&&11>=Sa),xf=" ",bf=!1;function Nf(e,t){switch(e){case"keyup":return S0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Tf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Dn=!1;function E0(e,t){switch(e){case"compositionend":return Tf(t);case"keypress":return t.which!==32?null:(bf=!0,xf);case"textInput":return e=t.data,e===xf&&bf?null:e;default:return null}}function z0(e,t){if(Dn)return e==="compositionend"||!yc&&Nf(e,t)?(e=hf(),Oi=dc=Nl=null,Dn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return gf&&t.locale!=="ko"?null:t.data;default:return null}}var j0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Of(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!j0[e.type]:t==="textarea"}function Sf(e,t,l,n){qn?Mn?Mn.push(n):Mn=[n]:qn=n,t=ju(t,"onChange"),0<t.length&&(l=new Ei("onChange","change",null,l,n),e.push({event:l,listeners:t}))}var ka=null,Ea=null;function A0(e){dm(e,0)}function ji(e){var t=xa(e);if(uf(t))return e}function kf(e,t){if(e==="change")return t}var Ef=!1;if(il){var vc;if(il){var gc="oninput"in document;if(!gc){var zf=document.createElement("div");zf.setAttribute("oninput","return;"),gc=typeof zf.oninput=="function"}vc=gc}else vc=!1;Ef=vc&&(!document.documentMode||9<document.documentMode)}function jf(){ka&&(ka.detachEvent("onpropertychange",Af),Ea=ka=null)}function Af(e){if(e.propertyName==="value"&&ji(Ea)){var t=[];Sf(t,Ea,e,oc(e)),mf(A0,t)}}function q0(e,t,l){e==="focusin"?(jf(),ka=t,Ea=l,ka.attachEvent("onpropertychange",Af)):e==="focusout"&&jf()}function M0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ji(Ea)}function D0(e,t){if(e==="click")return ji(t)}function C0(e,t){if(e==="input"||e==="change")return ji(t)}function w0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var mt=typeof Object.is=="function"?Object.is:w0;function za(e,t){if(mt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var l=Object.keys(e),n=Object.keys(t);if(l.length!==n.length)return!1;for(n=0;n<l.length;n++){var a=l[n];if(!Iu.call(t,a)||!mt(e[a],t[a]))return!1}return!0}function xc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function qf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mf(e,t){var l=qf(e);e=0;for(var n;l;){if(l.nodeType===3){if(n=e+l.textContent.length,e<=t&&n>=t)return{node:l,offset:t-e};e=n}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=qf(l)}}function Df(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Df(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Cf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=xc(e.document);t instanceof e.HTMLIFrameElement;){try{var l=typeof t.contentWindow.location.href=="string"}catch{l=!1}if(l)e=t.contentWindow;else break;t=xc(e.document)}return t}function bc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var U0=il&&"documentMode"in document&&11>=document.documentMode,Cn=null,Nc=null,ja=null,Tc=!1;function wf(e,t,l){var n=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Tc||Cn==null||Cn!==xc(n)||(n=Cn,"selectionStart"in n&&bc(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),ja&&za(ja,n)||(ja=n,n=ju(Nc,"onSelect"),0<n.length&&(t=new Ei("onSelect","select",null,t,l),e.push({event:t,listeners:n}),t.target=Cn)))}function tn(e,t){var l={};return l[e.toLowerCase()]=t.toLowerCase(),l["Webkit"+e]="webkit"+t,l["Moz"+e]="moz"+t,l}var wn={animationend:tn("Animation","AnimationEnd"),animationiteration:tn("Animation","AnimationIteration"),animationstart:tn("Animation","AnimationStart"),transitionrun:tn("Transition","TransitionRun"),transitionstart:tn("Transition","TransitionStart"),transitioncancel:tn("Transition","TransitionCancel"),transitionend:tn("Transition","TransitionEnd")},Oc={},Uf={};il&&(Uf=document.createElement("div").style,"AnimationEvent"in window||(delete wn.animationend.animation,delete wn.animationiteration.animation,delete wn.animationstart.animation),"TransitionEvent"in window||delete wn.transitionend.transition);function ln(e){if(Oc[e])return Oc[e];if(!wn[e])return e;var t=wn[e],l;for(l in t)if(t.hasOwnProperty(l)&&l in Uf)return Oc[e]=t[l];return e}var Rf=ln("animationend"),Hf=ln("animationiteration"),Bf=ln("animationstart"),R0=ln("transitionrun"),H0=ln("transitionstart"),B0=ln("transitioncancel"),Yf=ln("transitionend"),Lf=new Map,Sc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Sc.push("scrollEnd");function Dt(e,t){Lf.set(e,t),en(t,[e])}var Y0=0;function ul(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Rt.identifierPrefix;var l=Y0++;return e="_"+e+"t_"+l.toString(32)+"_",t.autoName=e}function Gf(e){if(e==null||typeof e=="string")return e;var t=null,l=ta;if(l!==null)for(var n=0;n<l.length;n++){var a=e[l[n]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function cl(e,t){return e=Gf(e),t=Gf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ai=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ot=[],Un=0,kc=0;function qi(){for(var e=Un,t=kc=Un=0;t<e;){var l=Ot[t];Ot[t++]=null;var n=Ot[t];Ot[t++]=null;var a=Ot[t];Ot[t++]=null;var i=Ot[t];if(Ot[t++]=null,n!==null&&a!==null){var u=n.pending;u===null?a.next=a:(a.next=u.next,u.next=a),n.pending=a}i!==0&&Qf(l,a,i)}}function Mi(e,t,l,n){Ot[Un++]=e,Ot[Un++]=t,Ot[Un++]=l,Ot[Un++]=n,kc|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Ec(e,t,l,n){return Mi(e,t,l,n),Di(e)}function nn(e,t){return Mi(e,null,null,t),Di(e)}function Qf(e,t,l){e.lanes|=l;var n=e.alternate;n!==null&&(n.lanes|=l);for(var a=!1,i=e.return;i!==null;)i.childLanes|=l,n=i.alternate,n!==null&&(n.childLanes|=l),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(a=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,a&&t!==null&&(a=31-rt(l),e=i.hiddenUpdates,n=e[a],n===null?e[a]=[t]:n.push(t),t.lane=l|536870912),i):null}function Di(e){if(50<Wa)throw Wa=0,Nu=null,Error(d(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Rn={};function L0(e,t,l,n){this.tag=e,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function et(e,t,l,n){return new L0(e,t,l,n)}function zc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function sl(e,t){var l=e.alternate;return l===null?(l=et(e.tag,t,e.key,e.mode),l.elementType=e.elementType,l.type=e.type,l.stateNode=e.stateNode,l.alternate=e,e.alternate=l):(l.pendingProps=t,l.type=e.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=e.flags&1206910976,l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,t=e.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},l.sibling=e.sibling,l.index=e.index,l.ref=e.ref,l.refCleanup=e.refCleanup,l}function Vf(e,t){e.flags&=1206910978;var l=e.alternate;return l===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=l.childLanes,e.lanes=l.lanes,e.child=l.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=l.memoizedProps,e.memoizedState=l.memoizedState,e.updateQueue=l.updateQueue,e.type=l.type,t=l.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ci(e,t,l,n,a,i){var u=0;if(n=e,typeof n=="function")zc(n)&&(u=1);else if(typeof n=="string")u=pp(e,l,Qt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(n){case Mt:return e=et(31,l,t,a),e.elementType=Mt,e.lanes=i,e;case Nt:return an(l.children,a,i,t);case st:u=8,a|=24;break;case vl:return e=et(12,l,t,a|2),e.elementType=vl,e.lanes=i,e;case L:return e=et(13,l,t,a),e.elementType=L,e.lanes=i,e;case G:return e=et(19,l,t,a),e.elementType=G,e.lanes=i,e;case tl:case m:return e=a|32,e=et(30,l,t,e),e.elementType=m,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case we:u=10;break e;case $l:u=9;break e;case j:u=11;break e;case _e:u=14;break e;case fe:u=16,n=null;break e}u=29,l=Error(d(130,e===null?"null":typeof e,"")),n=null}return t=et(u,l,t,a),t.elementType=e,t.type=n,t.lanes=i,t}function an(e,t,l,n){return e=et(7,e,n,t),e.lanes=l,e}function jc(e,t,l){return e=et(6,e,null,t),e.lanes=l,e}function Xf(e){var t=et(18,null,null,0);return t.stateNode=e,t}function Ac(e,t,l){return t=et(4,e.children!==null?e.children:[],e.key,t),t.lanes=l,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Zf=new WeakMap;function St(e,t){if(typeof e=="object"&&e!==null){var l=Zf.get(e);return l!==void 0?l:(t={value:e,source:t,stack:Bo(t)},Zf.set(e,t),t)}return{value:e,source:t,stack:Bo(t)}}var Hn=[],Bn=0,wi=null,Aa=0,kt=[],Et=0,Ol=null,Xt=1,Zt="";function ol(e,t){Hn[Bn++]=Aa,Hn[Bn++]=wi,wi=e,Aa=t}function Kf(e,t,l){kt[Et++]=Xt,kt[Et++]=Zt,kt[Et++]=Ol,Ol=e;var n=Xt;e=Zt;var a=32-rt(n)-1;n&=~(1<<a),l+=1;var i=32-rt(t)+a;if(30<i){var u=a-a%5;i=(n&(1<<u)-1).toString(32),n>>=u,a-=u,Xt=1<<32-rt(t)+a|l<<a|n,Zt=i+e}else Xt=1<<i|l<<a|n,Zt=e}function Ui(e){e.return!==null&&(ol(e,1),Kf(e,1,0))}function qc(e){for(;e===wi;)wi=Hn[--Bn],Hn[Bn]=null,Aa=Hn[--Bn],Hn[Bn]=null;for(;e===Ol;)Ol=kt[--Et],kt[Et]=null,Zt=kt[--Et],kt[Et]=null,Xt=kt[--Et],kt[Et]=null}function Jf(e,t){kt[Et++]=Xt,kt[Et++]=Zt,kt[Et++]=Ol,Xt=t.id,Zt=t.overflow,Ol=e}var Re=null,ge=null,J=!1,Sl=null,zt=!1,Mc=Error(d(519));function kl(e){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw qa(St(t,e)),Mc}function Ff(e){var t=e.stateNode,l=e.type,n=e.memoizedProps;switch(t[Le]=e,t[Pe]=n,l){case"dialog":I("cancel",t),I("close",t);break;case"iframe":case"object":case"embed":I("load",t);break;case"video":case"audio":for(l=0;l<Pa.length;l++)I(Pa[l],t);break;case"source":I("error",t);break;case"img":case"image":case"link":I("error",t),I("load",t);break;case"details":I("toggle",t);break;case"input":I("invalid",t),cf(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":I("invalid",t);break;case"textarea":I("invalid",t),of(t,n.value,n.defaultValue,n.children)}l=n.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||t.textContent===""+l||n.suppressHydrationWarning===!0||_m(t.textContent,l)?(n.popover!=null&&(I("beforetoggle",t),I("toggle",t)),n.onScroll!=null&&I("scroll",t),n.onScrollEnd!=null&&I("scrollend",t),n.onClick!=null&&(t.onclick=Vt),t=!0):t=!1,t||kl(e,!0)}function Ri(e){for(Re=e.return;Re;)switch(Re.tag){case 5:case 31:case 13:zt=!1;return;case 27:case 3:zt=!0;return;default:Re=Re.return}}function Yn(e){if(e!==Re)return!1;if(!J)return Ri(e),J=!0,!1;var t=e.tag,l;if((l=t!==3&&t!==27)&&((l=t===5)&&(l=e.type,l=!(l!=="form"&&l!=="button")||so(e.type,e.memoizedProps)),l=!l),l&&ge&&kl(e),Ri(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));ge=wm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));ge=wm(e)}else t===27?(t=ge,Gl(e.type)?(e=vo,vo=null,ge=e):ge=t):ge=Re?At(e.stateNode.nextSibling):null;return!0}function un(){ge=Re=null,J=!1}function Dc(){var e=Sl;return e!==null&&(nt===null?nt=e:nt.push.apply(nt,e),Sl=null),e}function qa(e){Sl===null?Sl=[e]:Sl.push(e)}var Cc=Gt(null),cn=null,fl=null;function El(e,t,l){ve(Cc,t._currentValue),t._currentValue=l}function rl(e){e._currentValue=Cc.current,Ye(Cc)}function Hi(e,t,l){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===l)break;e=e.return}}function wc(e,t,l,n){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var i=a.dependencies;if(i!==null){var u=a.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=a;for(var o=0;o<t.length;o++)if(c.context===t[o]){i.lanes|=l,c=i.alternate,c!==null&&(c.lanes|=l),Hi(i.return,l,e),n||(u=null);break e}i=c.next}}else if(a.tag===18){if(u=a.return,u===null)throw Error(d(341));u.lanes|=l,i=u.alternate,i!==null&&(i.lanes|=l),Hi(u,l,e),u=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=l,u=a.alternate,u!==null&&(u.lanes|=l),Hi(a.return,l,e),u=a.child,u=u!==null?u.sibling:null):u=a.child;if(u!==null)u.return=a;else for(u=a;u!==null;){if(u===e){u=null;break}if(a=u.sibling,a!==null){a.return=u.return,u=a;break}u=u.return}a=u}}function sn(e,t,l,n){e=null;for(var a=t,i=!1;a!==null;){if(!i){if((a.flags&524288)!==0)i=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var u=a.alternate;if(u===null)throw Error(d(387));if(u=u.memoizedProps,u!==null){var c=a.type;mt(a.pendingProps.value,u.value)||(e!==null?e.push(c):e=[c])}}else if(a===ri.current){if(u=a.alternate,u===null)throw Error(d(387));u.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(ra):e=[ra])}a=a.return}return e!==null&&wc(t,e,l,n),t.flags|=262144,e!==null}function Bi(e){for(e=e.firstContext;e!==null;){if(!mt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function on(e){cn=e,fl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ge(e){return $f(cn,e)}function Yi(e,t){return cn===null&&on(e),$f(e,t)}function $f(e,t){var l=t._currentValue;if(t={context:t,memoizedValue:l,next:null},fl===null){if(e===null)throw Error(d(308));fl=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else fl=fl.next=t;return l}var G0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(l,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(l){return l()})}},Q0=f.unstable_scheduleCallback,V0=f.unstable_NormalPriority,je={$$typeof:we,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Uc(){return{controller:new G0,data:new Map,refCount:0}}function Ma(e){e.refCount--,e.refCount===0&&Q0(V0,function(){e.controller.abort()})}function Wf(e,t){if((e.pendingLanes&4194048)!==0){var l=e.transitionTypes;for(l===null&&(l=e.transitionTypes=[]),e=0;e<t.length;e++){var n=t[e];l.indexOf(n)===-1&&l.push(n)}}}var Da=null;function X0(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ca=null,Rc=0,fn=0,Ln=null;function Z0(e,t){if(Ca===null){var l=Ca=[];Rc=0,fn=Ps(),Ln={status:"pending",value:void 0,then:function(n){l.push(n)}}}return Rc++,t.then(If,If),t}function If(){if(--Rc===0&&(Da=null,Ca!==null)){Ln!==null&&(Ln.status="fulfilled");var e=Ca;Ca=null,fn=0,Ln=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function K0(e,t){var l=[],n={status:"pending",value:null,reason:null,then:function(a){l.push(a)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var a=0;a<l.length;a++)(0,l[a])(t)},function(a){for(n.status="rejected",n.reason=a,a=0;a<l.length;a++)(0,l[a])(void 0)}),n}var Pf=C.S;C.S=function(e,t){if(Xd=ot(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Z0(e,t),Da!==null)for(var l=ia;l!==null;)Wf(l,Da),l=l.next;if(l=e.types,l!==null){for(var n=ia;n!==null;)Wf(n,l),n=n.next;if(fn!==0){n=Da,n===null&&(n=Da=[]);for(var a=0;a<l.length;a++){var i=l[a];n.indexOf(i)===-1&&n.push(i)}}}Pf!==null&&Pf(e,t)};var rn=Gt(null);function Hc(){var e=rn.current;return e!==null?e:ye.pooledCache}function Li(e,t){t===null?ve(rn,rn.current):ve(rn,t.pool)}function er(){var e=Hc();return e===null?null:{parent:je._currentValue,pool:e}}var Gn=Error(d(460)),Bc=Error(d(474)),Gi=Error(d(542)),Qi={then:function(){}};function tr(e){return e=e.status,e==="fulfilled"||e==="rejected"}function lr(e,t,l){switch(l=e[l],l===void 0?e.push(t):l!==t&&(t.then(Vt,Vt),t=l),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ar(e),e===void 0&&!("reason"in t)?Error(d(600)):e;default:if(typeof t.status=="string")t.then(Vt,Vt);else{if(e=ye,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=n}},function(n){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ar(e),e}throw mn=t,Gn}}function dn(e){try{var t=e._init;return t(e._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(mn=l,Gn):l}}var mn=null;function nr(){if(mn===null)throw Error(d(459));var e=mn;return mn=null,e}function ar(e){if(e===Gn||e===Gi)throw Error(d(483))}var Qn=null,wa=0;function Vi(e){var t=wa;return wa+=1,Qn===null&&(Qn=[]),lr(Qn,e,t)}function zl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Xi(e,t){throw t.$$typeof===ce?Error(d(525)):(e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function ir(e){function t(p,r){if(e){var y=p.deletions;y===null?(p.deletions=[r],p.flags|=16):y.push(r)}}function l(p,r){if(!e)return null;for(;r!==null;)t(p,r),r=r.sibling;return null}function n(p){for(var r=new Map;p!==null;)p.key===null?r.set(p.index,p):r.set(p.key,p),p=p.sibling;return r}function a(p,r){return p=sl(p,r),p.index=0,p.sibling=null,p}function i(p,r,y){return p.index=y,e?(y=p.alternate,y!==null?(y=y.index,y<r?(p.flags|=2,r):y):(p.flags|=134217730,r)):(p.flags|=1048576,r)}function u(p){return e&&p.alternate===null&&(p.flags|=134217730),p}function c(p,r,y,b){return r===null||r.tag!==6?(r=jc(y,p.mode,b),r.return=p,r):(r=a(r,y),r.return=p,r)}function o(p,r,y,b){var q=y.type;return q===Nt?(p=g(p,r,y.props.children,b,y.key),zl(p,y),p):r!==null&&(r.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===fe&&dn(q)===r.type)?(r=a(r,y.props),zl(r,y),r.return=p,r):(r=Ci(y.type,y.key,y.props,null,p.mode,b),zl(r,y),r.return=p,r)}function _(p,r,y,b){return r===null||r.tag!==4||r.stateNode.containerInfo!==y.containerInfo||r.stateNode.implementation!==y.implementation?(r=Ac(y,p.mode,b),r.return=p,r):(r=a(r,y.children||[]),r.return=p,r)}function g(p,r,y,b,q){return r===null||r.tag!==7?(r=an(y,p.mode,b,q),r.return=p,r):(r=a(r,y),r.return=p,r)}function N(p,r,y){if(typeof r=="string"&&r!==""||typeof r=="number"||typeof r=="bigint")return r=jc(""+r,p.mode,y),r.return=p,r;if(typeof r=="object"&&r!==null){switch(r.$$typeof){case Lt:return y=Ci(r.type,r.key,r.props,null,p.mode,y),zl(y,r),y.return=p,y;case bt:return r=Ac(r,p.mode,y),r.return=p,r;case fe:return r=dn(r),N(p,r,y)}if(se(r)||B(r))return r=an(r,p.mode,y,null),r.return=p,r;if(typeof r.then=="function")return N(p,Vi(r),y);if(r.$$typeof===we)return N(p,Yi(p,r),y);Xi(p,r)}return null}function h(p,r,y,b){var q=r!==null?r.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return q!==null?null:c(p,r,""+y,b);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Lt:return y.key===q?o(p,r,y,b):null;case bt:return y.key===q?_(p,r,y,b):null;case fe:return y=dn(y),h(p,r,y,b)}if(se(y)||B(y))return q!==null?null:g(p,r,y,b,null);if(typeof y.then=="function")return h(p,r,Vi(y),b);if(y.$$typeof===we)return h(p,r,Yi(p,y),b);Xi(p,y)}return null}function v(p,r,y,b,q){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return p=p.get(y)||null,c(r,p,""+b,q);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Lt:return p=p.get(b.key===null?y:b.key)||null,o(r,p,b,q);case bt:return p=p.get(b.key===null?y:b.key)||null,_(r,p,b,q);case fe:return b=dn(b),v(p,r,y,b,q)}if(se(b)||B(b))return p=p.get(y)||null,g(r,p,b,q,null);if(typeof b.then=="function")return v(p,r,y,Vi(b),q);if(b.$$typeof===we)return v(p,r,y,Yi(r,b),q);Xi(r,b)}return null}function E(p,r,y,b){for(var q=null,ee=null,w=r,Y=r=0,Me=null;w!==null&&Y<y.length;Y++){w.index>Y?(Me=w,w=null):Me=w.sibling;var te=h(p,w,y[Y],b);if(te===null){w===null&&(w=Me);break}e&&w&&te.alternate===null&&t(p,w),r=i(te,r,Y),ee===null?q=te:ee.sibling=te,ee=te,w=Me}if(Y===y.length)return l(p,w),J&&ol(p,Y),q;if(w===null){for(;Y<y.length;Y++)w=N(p,y[Y],b),w!==null&&(r=i(w,r,Y),ee===null?q=w:ee.sibling=w,ee=w);return J&&ol(p,Y),q}for(w=n(w);Y<y.length;Y++)Me=v(w,p,Y,y[Y],b),Me!==null&&(e&&(te=Me.alternate,te!==null&&w.delete(te.key===null?Y:te.key)),r=i(Me,r,Y),ee===null?q=Me:ee.sibling=Me,ee=Me);return e&&w.forEach(function(Kl){return t(p,Kl)}),J&&ol(p,Y),q}function D(p,r,y,b){if(y==null)throw Error(d(151));for(var q=null,ee=null,w=r,Y=r=0,Me=null,te=y.next();w!==null&&!te.done;Y++,te=y.next()){w.index>Y?(Me=w,w=null):Me=w.sibling;var Kl=h(p,w,te.value,b);if(Kl===null){w===null&&(w=Me);break}e&&w&&Kl.alternate===null&&t(p,w),r=i(Kl,r,Y),ee===null?q=Kl:ee.sibling=Kl,ee=Kl,w=Me}if(te.done)return l(p,w),J&&ol(p,Y),q;if(w===null){for(;!te.done;Y++,te=y.next())te=N(p,te.value,b),te!==null&&(r=i(te,r,Y),ee===null?q=te:ee.sibling=te,ee=te);return J&&ol(p,Y),q}for(w=n(w);!te.done;Y++,te=y.next())te=v(w,p,Y,te.value,b),te!==null&&(e&&(Me=te.alternate,Me!==null&&w.delete(Me.key===null?Y:Me.key)),r=i(te,r,Y),ee===null?q=te:ee.sibling=te,ee=te);return e&&w.forEach(function(Ep){return t(p,Ep)}),J&&ol(p,Y),q}function Z(p,r,y,b){if(typeof y=="object"&&y!==null&&y.type===Nt&&y.key===null&&y.props.ref===void 0&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Lt:e:{for(var q=y.key;r!==null;){if(r.key===q){if(q=y.type,q===Nt){if(r.tag===7){l(p,r.sibling),b=a(r,y.props.children),zl(b,y),b.return=p,p=b;break e}}else if(r.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===fe&&dn(q)===r.type){l(p,r.sibling),b=a(r,y.props),zl(b,y),b.return=p,p=b;break e}l(p,r);break}else t(p,r);r=r.sibling}y.type===Nt?(b=an(y.props.children,p.mode,b,y.key),zl(b,y),b.return=p,p=b):(b=Ci(y.type,y.key,y.props,null,p.mode,b),zl(b,y),b.return=p,p=b)}return u(p);case bt:e:{for(q=y.key;r!==null;){if(r.key===q)if(r.tag===4&&r.stateNode.containerInfo===y.containerInfo&&r.stateNode.implementation===y.implementation){l(p,r.sibling),b=a(r,y.children||[]),b.return=p,p=b;break e}else{l(p,r);break}else t(p,r);r=r.sibling}b=Ac(y,p.mode,b),b.return=p,p=b}return u(p);case fe:return y=dn(y),Z(p,r,y,b)}if(se(y))return E(p,r,y,b);if(B(y)){if(q=B(y),typeof q!="function")throw Error(d(150));return y=q.call(y),D(p,r,y,b)}if(typeof y.then=="function")return Z(p,r,Vi(y),b);if(y.$$typeof===we)return Z(p,r,Yi(p,y),b);Xi(p,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,r!==null&&r.tag===6?(l(p,r.sibling),b=a(r,y),b.return=p,p=b):(l(p,r),b=jc(y,p.mode,b),b.return=p,p=b),u(p)):l(p,r)}return function(p,r,y,b){try{wa=0;var q=Z(p,r,y,b);return Qn=null,q}catch(w){if(w===Gn||w===Gi)throw w;var ee=et(29,w,null,p.mode);return ee.lanes=b,ee.return=p,ee}finally{}}}var hn=ir(!0),ur=ir(!1),jl=!1;function Yc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Al(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ql(e,t,l){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(oe&2)!==0){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,t=Di(e),Qf(e,null,l),t}return Mi(e,n,t,l),Di(e)}function Ua(e,t,l){if(t=t.updateQueue,t!==null&&(t=t.shared,(l&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,l|=n,t.lanes=l,Zo(e,l)}}function Gc(e,t){var l=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,l===n)){var a=null,i=null;if(l=l.firstBaseUpdate,l!==null){do{var u={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};i===null?a=i=u:i=i.next=u,l=l.next}while(l!==null);i===null?a=i=t:i=i.next=t}else a=i=t;l={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=l;return}e=l.lastBaseUpdate,e===null?l.firstBaseUpdate=t:e.next=t,l.lastBaseUpdate=t}var Qc=!1;function Ra(){if(Qc){var e=Ln;if(e!==null)throw e}}function Ha(e,t,l,n){Qc=!1;var a=e.updateQueue;jl=!1;var i=a.firstBaseUpdate,u=a.lastBaseUpdate,c=a.shared.pending;if(c!==null){a.shared.pending=null;var o=c,_=o.next;o.next=null,u===null?i=_:u.next=_,u=o;var g=e.alternate;g!==null&&(g=g.updateQueue,c=g.lastBaseUpdate,c!==u&&(c===null?g.firstBaseUpdate=_:c.next=_,g.lastBaseUpdate=o))}if(i!==null){var N=a.baseState;u=0,g=_=o=null,c=i;do{var h=c.lane&-536870913,v=h!==c.lane;if(v?(P&h)===h:(n&h)===h){h!==0&&h===fn&&(Qc=!0),g!==null&&(g=g.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var E=e,D=c;h=t;var Z=l;switch(D.tag){case 1:if(E=D.payload,typeof E=="function"){N=E.call(Z,N,h);break e}N=E;break e;case 3:E.flags=E.flags&-65537|128;case 0:if(E=D.payload,h=typeof E=="function"?E.call(Z,N,h):E,h==null)break e;N=$({},N,h);break e;case 2:jl=!0}}h=c.callback,h!==null&&(e.flags|=64,v&&(e.flags|=8192),v=a.callbacks,v===null?a.callbacks=[h]:v.push(h))}else v={lane:h,tag:c.tag,payload:c.payload,callback:c.callback,next:null},g===null?(_=g=v,o=N):g=g.next=v,u|=h;if(c=c.next,c===null){if(c=a.shared.pending,c===null)break;v=c,c=v.next,v.next=null,a.lastBaseUpdate=v,a.shared.pending=null}}while(!0);g===null&&(o=N),a.baseState=o,a.firstBaseUpdate=_,a.lastBaseUpdate=g,i===null&&(a.shared.lanes=0),Hl|=u,e.lanes=u,e.memoizedState=N}}function cr(e,t){if(typeof e!="function")throw Error(d(191,e));e.call(t)}function sr(e,t){var l=e.callbacks;if(l!==null)for(e.callbacks=null,e=0;e<l.length;e++)cr(l[e],t)}var Ml=Gt(null),Zi=Gt(0);function or(e,t){e=_l,ve(Zi,e),ve(Ml,t),_l=e|t.baseLanes}function Vc(){ve(Zi,_l),ve(Ml,Ml.current)}function Xc(){_l=Zi.current,Ye(Ml),Ye(Zi)}var Qe=Gt(null),Je=null;function Dl(e){var t=e.alternate;ve(Ve,Ve.current&1),ve(Qe,e),Je===null&&(t===null||Ml.current!==null||t.memoizedState!==null)&&(Je=e)}function Zc(e){ve(Ve,Ve.current),ve(Qe,e),Je===null&&(Je=e)}function fr(e){e.tag===22?(ve(Ve,Ve.current),ve(Qe,e),Je===null&&(Je=e)):Cl()}function Cl(){ve(Ve,Ve.current),ve(Qe,Qe.current)}function ht(e){Ye(Qe),Je===e&&(Je=null),Ye(Ve)}var Ve=Gt(0);function Ba(e,t){ve(Qe,Qe.current),ve(Ve,t)}function Kc(e){Ye(Ve),Ye(Qe),Je===e&&(Je=null)}function Ki(e){for(var t=e;t!==null;){if(t.tag===13){var l=t.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||_o(l)||yo(l)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var dl=0,X=null,pe=null,Ae=null,Ji=!1,Vn=!1,pn=!1,Fi=0,Ya=0,Xn=null,J0=0;function Se(){throw Error(d(321))}function Jc(e,t){if(t===null)return!1;for(var l=0;l<t.length&&l<e.length;l++)if(!mt(e[l],t[l]))return!1;return!0}function Fc(e,t,l,n,a,i){return dl=i,X=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,C.H=e===null||e.memoizedState===null?Kr:Jr,pn=!1,i=l(n,a),pn=!1,Vn&&(i=dr(t,l,n,a)),rr(e),i}function rr(e){C.H=lu;var t=pe!==null&&pe.next!==null;if(dl=0,Ae=pe=X=null,Ji=!1,Ya=0,Xn=null,t)throw Error(d(300));e===null||qe||(e=e.dependencies,e!==null&&Bi(e)&&(qe=!0))}function dr(e,t,l,n){X=e;var a=0;do{if(Vn&&(Xn=null),Ya=0,Vn=!1,25<=a)throw Error(d(301));if(a+=1,Ae=pe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}C.H=l1,i=t(l,n)}while(Vn);return i}function F0(){var e=C.H,t=e.useState()[0];return t=typeof t.then=="function"?La(t):t,e=e.useState()[0],(pe!==null?pe.memoizedState:null)!==e&&(X.flags|=1024),t}function $c(){var e=Fi!==0;return Fi=0,e}function Wc(e,t,l){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l}function Ic(e){if(Ji){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ji=!1}dl=0,Ae=pe=X=null,Vn=!1,Ya=Fi=0,Xn=null}function $e(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ae===null?X.memoizedState=Ae=e:Ae=Ae.next=e,Ae}function Ee(){if(pe===null){var e=X.alternate;e=e!==null?e.memoizedState:null}else e=pe.next;var t=Ae===null?X.memoizedState:Ae.next;if(t!==null)Ae=t,pe=e;else{if(e===null)throw X.alternate===null?Error(d(467)):Error(d(310));pe=e,e={memoizedState:pe.memoizedState,baseState:pe.baseState,baseQueue:pe.baseQueue,queue:pe.queue,next:null},Ae===null?X.memoizedState=Ae=e:Ae=Ae.next=e}return Ae}function $i(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function La(e){var t=Ya;return Ya+=1,Xn===null&&(Xn=[]),e=lr(Xn,e,t),t=X,(Ae===null?t.memoizedState:Ae.next)===null&&(t=t.alternate,C.H=t===null||t.memoizedState===null?Kr:Jr),e}function Wi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return La(e);if(e.$$typeof===k)return;if(e.$$typeof===we)return Ge(e)}throw Error(d(438,String(e)))}function Pc(e){var t=null,l=X.updateQueue;if(l!==null&&(t=l.memoCache),t==null){var n=X.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),l===null&&(l=$i(),X.updateQueue=l),l.memoCache=t,l=t.data[t.index],l===void 0)for(l=t.data[t.index]=Array(e),n=0;n<e;n++)l[n]=Wl;return t.index++,l}function ml(e,t){return typeof t=="function"?t(e):t}function Ii(e){var t=Ee();return es(t,pe,e)}function es(e,t,l){var n=e.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=l;var a=e.baseQueue,i=n.pending;if(i!==null){if(a!==null){var u=a.next;a.next=i.next,i.next=u}t.baseQueue=a=i,n.pending=null}if(i=e.baseState,a===null)e.memoizedState=i;else{t=a.next;var c=u=null,o=null,_=t,g=!1;do{var N=_.lane&-536870913;if(N!==_.lane?(P&N)===N:(dl&N)===N){var h=_.revertLane;if(h===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null}),N===fn&&(g=!0);else if((dl&h)===h){_=_.next,h===fn&&(g=!0);continue}else N={lane:0,revertLane:_.revertLane,gesture:null,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null},o===null?(c=o=N,u=i):o=o.next=N,X.lanes|=h,Hl|=h;N=_.action,pn&&l(i,N),i=_.hasEagerState?_.eagerState:l(i,N)}else h={lane:N,revertLane:_.revertLane,gesture:_.gesture,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null},o===null?(c=o=h,u=i):o=o.next=h,X.lanes|=N,Hl|=N;_=_.next}while(_!==null&&_!==t);if(o===null?u=i:o.next=c,!mt(i,e.memoizedState)&&(qe=!0,g&&(l=Ln,l!==null)))throw l;e.memoizedState=i,e.baseState=u,e.baseQueue=o,n.lastRenderedState=i}return a===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function ts(e){var t=Ee(),l=t.queue;if(l===null)throw Error(d(311));l.lastRenderedReducer=e;var n=l.dispatch,a=l.pending,i=t.memoizedState;if(a!==null){l.pending=null;var u=a=a.next;do i=e(i,u.action),u=u.next;while(u!==a);mt(i,t.memoizedState)||(qe=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),l.lastRenderedState=i}return[i,n]}function mr(e,t,l){var n=X,a=Ee(),i=J;if(i){if(l===void 0)throw Error(d(407));l=l()}else l=t();var u=!mt((pe||a).memoizedState,l);if(u&&(a.memoizedState=l,qe=!0),a=a.queue,as(_r.bind(null,n,a,e),[e]),e=a.getSnapshot!==t||u||Ae!==null&&(Ae.memoizedState.tag&1)!==0,Zn(e?9:8,{destroy:void 0},pr.bind(null,n,a,l,t),null),e){if(n.flags|=2048,ye===null)throw Error(d(349));i||(dl&127)!==0||hr(n,t,l)}return l}function hr(e,t,l){e.flags|=16384,e={getSnapshot:t,value:l},t=X.updateQueue,t===null?(t=$i(),X.updateQueue=t,t.stores=[e]):(l=t.stores,l===null?t.stores=[e]:l.push(e))}function pr(e,t,l,n){t.value=l,t.getSnapshot=n,yr(t)&&vr(e)}function _r(e,t,l){return l(function(){yr(t)&&vr(e)})}function yr(e){var t=e.getSnapshot;e=e.value;try{var l=t();return!mt(e,l)}catch{return!0}}function vr(e){var t=nn(e,2);t!==null&&at(t,e,2)}function ls(e){var t=$e();if(typeof e=="function"){var l=e;if(e=l(),pn){bl(!0);try{l()}finally{bl(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ml,lastRenderedState:e},t}function gr(e,t,l,n){return e.baseState=l,es(e,pe,typeof n=="function"?n:ml)}function $0(e,t,l,n,a){if(tu(e))throw Error(d(485));if(e=t.action,e!==null){var i={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};C.T!==null?l(!0):i.isTransition=!1,n(i),l=t.pending,l===null?(i.next=t.pending=i,xr(t,i)):(i.next=l.next,t.pending=l.next=i)}}function xr(e,t){var l=t.action,n=t.payload,a=e.state;if(t.isTransition){var i=C.T,u={};u.types=i!==null?i.types:null,C.T=u;try{var c=l(a,n),o=C.S;o!==null&&o(u,c),br(e,t,c)}catch(_){ns(e,t,_)}finally{i!==null&&u.types!==null&&(i.types=u.types),C.T=i}}else try{i=l(a,n),br(e,t,i)}catch(_){ns(e,t,_)}}function br(e,t,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(n){Nr(e,t,n)},function(n){return ns(e,t,n)}):Nr(e,t,l)}function Nr(e,t,l){t.status="fulfilled",t.value=l,Tr(t),e.state=l,t=e.pending,t!==null&&(l=t.next,l===t?e.pending=null:(l=l.next,t.next=l,xr(e,l)))}function ns(e,t,l){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=l,Tr(t),t=t.next;while(t!==n)}e.action=null}function Tr(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Or(e,t){return t}function Sr(e,t){if(J){var l=ye.formState;if(l!==null){e:{var n=X;if(J){if(ge){t:{for(var a=ge,i=zt;a.nodeType!==8;){if(!i){a=null;break t}if(a=At(a.nextSibling),a===null){a=null;break t}}i=a.data,a=i==="F!"||i==="F"?a:null}if(a){ge=At(a.nextSibling),n=a.data==="F!";break e}}kl(n)}n=!1}n&&(t=l[0])}}return l=$e(),l.memoizedState=l.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Or,lastRenderedState:t},l.queue=n,l=Vr.bind(null,X,n),n.dispatch=l,n=ls(!1),i=os.bind(null,X,!1,n.queue),n=$e(),a={state:t,dispatch:null,action:e,pending:null},n.queue=a,l=$0.bind(null,X,a,i,l),a.dispatch=l,n.memoizedState=e,[t,l,!1]}function kr(e){var t=Ee();return Er(t,pe,e)}function Er(e,t,l){if(t=es(e,t,Or)[0],e=Ii(ml)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=La(t)}catch(u){throw u===Gn?Gi:u}else n=t;t=Ee();var a=t.queue,i=a.dispatch;return l!==t.memoizedState&&(X.flags|=2048,Zn(9,{destroy:void 0},W0.bind(null,a,l),null)),[n,i,e]}function W0(e,t){e.action=t}function zr(e){var t=Ee(),l=pe;if(l!==null)return Er(t,l,e);Ee(),t=t.memoizedState,l=Ee();var n=l.queue.dispatch;return l.memoizedState=e,[t,n,!1]}function Zn(e,t,l,n){return e={tag:e,create:l,deps:n,inst:t,next:null},t=X.updateQueue,t===null&&(t=$i(),X.updateQueue=t),l=t.lastEffect,l===null?t.lastEffect=e.next=e:(n=l.next,l.next=e,e.next=n,t.lastEffect=e),e}function jr(){return Ee().memoizedState}function Pi(e,t,l,n){var a=$e();X.flags|=e,a.memoizedState=Zn(1|t,{destroy:void 0},l,n===void 0?null:n)}function eu(e,t,l,n){var a=Ee();n=n===void 0?null:n;var i=a.memoizedState.inst;pe!==null&&n!==null&&Jc(n,pe.memoizedState.deps)?a.memoizedState=Zn(t,i,l,n):(X.flags|=e,a.memoizedState=Zn(1|t,i,l,n))}function Ar(e,t){Pi(8390656,8,e,t)}function as(e,t){eu(2048,8,e,t)}function I0(e){X.flags|=4;var t=X.updateQueue;if(t===null)t=$i(),X.updateQueue=t,t.events=[e];else{var l=t.events;l===null?t.events=[e]:l.push(e)}}function qr(e){var t=Ee().memoizedState;return I0({ref:t,nextImpl:e}),function(){if((oe&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function Mr(e,t){return eu(4,2,e,t)}function Dr(e,t){return eu(4,4,e,t)}function Cr(e,t){if(typeof t=="function"){e=e();var l=t(e);return function(){typeof l=="function"?l():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function wr(e,t,l){l=l!=null?l.concat([e]):null,eu(4,4,Cr.bind(null,t,e),l)}function is(){}function Ur(e,t){var l=Ee();t=t===void 0?null:t;var n=l.memoizedState;return t!==null&&Jc(t,n[1])?n[0]:(l.memoizedState=[e,t],e)}function Rr(e,t){var l=Ee();t=t===void 0?null:t;var n=l.memoizedState;if(t!==null&&Jc(t,n[1]))return n[0];if(n=e(),pn){bl(!0);try{e()}finally{bl(!1)}}return l.memoizedState=[n,t],n}function us(e,t,l){return l===void 0||(dl&1073741824)!==0&&(P&261930)===0?e.memoizedState=t:(e.memoizedState=l,e=Kd(),X.lanes|=e,Hl|=e,l)}function Hr(e,t,l,n){return mt(l,t)?l:Ml.current!==null?(e=us(e,l,n),mt(e,t)||(qe=!0),e):(dl&106)===0||(dl&1073741824)!==0&&(P&261930)===0?(qe=!0,e.memoizedState=l):(e=Kd(),X.lanes|=e,Hl|=e,t)}function Br(e,t,l,n,a){var i=Q.p;Q.p=i!==0&&8>i?i:8;var u=C.T,c={};c.types=u!==null?u.types:null,C.T=c,os(e,!1,t,l);try{var o=a(),_=C.S;if(_!==null&&_(c,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var g=K0(o,n);Ga(e,t,g,vt(e))}else Ga(e,t,n,vt(e))}catch(N){Ga(e,t,{then:function(){},status:"rejected",reason:N},vt())}finally{Q.p=i,u!==null&&c.types!==null&&(u.types=c.types),C.T=u}}function P0(){}function cs(e,t,l,n){if(e.tag!==5)throw Error(d(476));var a=Yr(e).queue;Br(e,a,t,ll,l===null?P0:function(){return Lr(e),l(n)})}function Yr(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ll,baseState:ll,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ml,lastRenderedState:ll},next:null};var l={};return t.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ml,lastRenderedState:l},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Lr(e){var t=Yr(e);t.next===null&&(t=e.alternate.memoizedState),Ga(e,t.next.queue,{},vt())}function ss(){return Ge(ra)}function Gr(){return Ee().memoizedState}function Qr(){return Ee().memoizedState}function e1(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var l=vt();e=Al(l);var n=ql(t,e,l);n!==null&&(at(n,t,l),Ua(n,t,l)),t={cache:Uc()},e.payload=t;return}t=t.return}}function t1(e,t,l){var n=vt();l={lane:n,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},tu(e)?Xr(t,l):(l=Ec(e,t,l,n),l!==null&&(at(l,e,n),Zr(l,t,n)))}function Vr(e,t,l){var n=vt();Ga(e,t,l,n)}function Ga(e,t,l,n){var a={lane:n,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(tu(e))Xr(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,c=i(u,l);if(a.hasEagerState=!0,a.eagerState=c,mt(c,u))return Mi(e,t,a,0),ye===null&&qi(),!1}catch{}finally{}if(l=Ec(e,t,a,n),l!==null)return at(l,e,n),Zr(l,t,n),!0}return!1}function os(e,t,l,n){if(n={lane:2,revertLane:Ps(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},tu(e)){if(t)throw Error(d(479))}else t=Ec(e,l,n,2),t!==null&&at(t,e,2)}function tu(e){var t=e.alternate;return e===X||t!==null&&t===X}function Xr(e,t){Vn=Ji=!0;var l=e.pending;l===null?t.next=t:(t.next=l.next,l.next=t),e.pending=t}function Zr(e,t,l){if((l&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,l|=n,t.lanes=l,Zo(e,l)}}var lu={readContext:Ge,use:Wi,useCallback:Se,useContext:Se,useEffect:Se,useImperativeHandle:Se,useLayoutEffect:Se,useInsertionEffect:Se,useMemo:Se,useReducer:Se,useRef:Se,useState:Se,useDebugValue:Se,useDeferredValue:Se,useTransition:Se,useSyncExternalStore:Se,useId:Se,useHostTransitionStatus:Se,useFormState:Se,useActionState:Se,useOptimistic:Se,useMemoCache:Se,useCacheRefresh:Se,useEffectEvent:Se},Kr={readContext:Ge,use:Wi,useCallback:function(e,t){return $e().memoizedState=[e,t===void 0?null:t],e},useContext:Ge,useEffect:Ar,useImperativeHandle:function(e,t,l){l=l!=null?l.concat([e]):null,Pi(4194308,4,Cr.bind(null,t,e),l)},useLayoutEffect:function(e,t){return Pi(4194308,4,e,t)},useInsertionEffect:function(e,t){Pi(4,2,e,t)},useMemo:function(e,t){var l=$e();t=t===void 0?null:t;var n=e();if(pn){bl(!0);try{e()}finally{bl(!1)}}return l.memoizedState=[n,t],n},useReducer:function(e,t,l){var n=$e();if(l!==void 0){var a=l(t);if(pn){bl(!0);try{l(t)}finally{bl(!1)}}}else a=t;return n.memoizedState=n.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},n.queue=e,e=e.dispatch=t1.bind(null,X,e),[n.memoizedState,e]},useRef:function(e){var t=$e();return e={current:e},t.memoizedState=e},useState:function(e){e=ls(e);var t=e.queue,l=Vr.bind(null,X,t);return t.dispatch=l,[e.memoizedState,l]},useDebugValue:is,useDeferredValue:function(e,t){var l=$e();return us(l,e,t)},useTransition:function(){var e=ls(!1);return e=Br.bind(null,X,e.queue,!0,!1),$e().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,l){var n=X,a=$e();if(J){if(l===void 0)throw Error(d(407));l=l()}else{if(l=t(),ye===null)throw Error(d(349));(P&127)!==0||hr(n,t,l)}a.memoizedState=l;var i={value:l,getSnapshot:t};return a.queue=i,Ar(_r.bind(null,n,i,e),[e]),n.flags|=2048,Zn(9,{destroy:void 0},pr.bind(null,n,i,l,t),null),l},useId:function(){var e=$e(),t=ye.identifierPrefix;if(J){var l=Zt,n=Xt;l=(n&~(1<<32-rt(n)-1)).toString(32)+l,t="_"+t+"R_"+l,l=Fi++,0<l&&(t+="H"+l.toString(32)),t+="_"}else l=J0++,t="_"+t+"r_"+l.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:ss,useFormState:Sr,useActionState:Sr,useOptimistic:function(e){var t=$e();t.memoizedState=t.baseState=e;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=l,t=os.bind(null,X,!0,l),l.dispatch=t,[e,t]},useMemoCache:Pc,useCacheRefresh:function(){return $e().memoizedState=e1.bind(null,X)},useEffectEvent:function(e){var t=$e(),l={impl:e};return t.memoizedState=l,function(){if((oe&2)!==0)throw Error(d(440));return l.impl.apply(void 0,arguments)}}},Jr={readContext:Ge,use:Wi,useCallback:Ur,useContext:Ge,useEffect:as,useImperativeHandle:wr,useInsertionEffect:Mr,useLayoutEffect:Dr,useMemo:Rr,useReducer:Ii,useRef:jr,useState:function(){return Ii(ml)},useDebugValue:is,useDeferredValue:function(e,t){var l=Ee();return Hr(l,pe.memoizedState,e,t)},useTransition:function(){var e=Ii(ml)[0],t=Ee().memoizedState;return[typeof e=="boolean"?e:La(e),t]},useSyncExternalStore:mr,useId:Gr,useHostTransitionStatus:ss,useFormState:kr,useActionState:kr,useOptimistic:function(e,t){var l=Ee();return gr(l,pe,e,t)},useMemoCache:Pc,useCacheRefresh:Qr,useEffectEvent:qr},l1={readContext:Ge,use:Wi,useCallback:Ur,useContext:Ge,useEffect:as,useImperativeHandle:wr,useInsertionEffect:Mr,useLayoutEffect:Dr,useMemo:Rr,useReducer:ts,useRef:jr,useState:function(){return ts(ml)},useDebugValue:is,useDeferredValue:function(e,t){var l=Ee();return pe===null?us(l,e,t):Hr(l,pe.memoizedState,e,t)},useTransition:function(){var e=ts(ml)[0],t=Ee().memoizedState;return[typeof e=="boolean"?e:La(e),t]},useSyncExternalStore:mr,useId:Gr,useHostTransitionStatus:ss,useFormState:zr,useActionState:zr,useOptimistic:function(e,t){var l=Ee();return pe!==null?gr(l,pe,e,t):(l.baseState=e,[e,l.queue.dispatch])},useMemoCache:Pc,useCacheRefresh:Qr,useEffectEvent:qr};function fs(e,t,l,n){t=e.memoizedState,l=l(n,t),l=l==null?t:$({},t,l),e.memoizedState=l,e.lanes===0&&(e.updateQueue.baseState=l)}var rs={enqueueSetState:function(e,t,l){e=e._reactInternals;var n=vt(),a=Al(n);a.payload=t,l!=null&&(a.callback=l),t=ql(e,a,n),t!==null&&(at(t,e,n),Ua(t,e,n))},enqueueReplaceState:function(e,t,l){e=e._reactInternals;var n=vt(),a=Al(n);a.tag=1,a.payload=t,l!=null&&(a.callback=l),t=ql(e,a,n),t!==null&&(at(t,e,n),Ua(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var l=vt(),n=Al(l);n.tag=2,t!=null&&(n.callback=t),t=ql(e,n,l),t!==null&&(at(t,e,l),Ua(t,e,l))}};function Fr(e,t,l,n,a,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,u):t.prototype&&t.prototype.isPureReactComponent?!za(l,n)||!za(a,i):!0}function $r(e,t,l,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(l,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(l,n),t.state!==e&&rs.enqueueReplaceState(t,t.state,null)}function _n(e,t){var l=t;if("ref"in t){l={};for(var n in t)n!=="ref"&&(l[n]=t[n])}if(e=e.defaultProps){l===t&&(l=$({},l));for(var a in e)l[a]===void 0&&(l[a]=e[a])}return l}function Wr(e){Ai(e)}function Ir(e){console.error(e)}function Pr(e){Ai(e)}function nu(e,t){try{var l=e.onUncaughtError;l(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function ed(e,t,l){try{var n=e.onCaughtError;n(l.value,{componentStack:l.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function ds(e,t,l){return l=Al(l),l.tag=3,l.payload={element:null},l.callback=function(){nu(e,t)},l}function td(e){return e=Al(e),e.tag=3,e}function ld(e,t,l,n){var a=l.type.getDerivedStateFromError;if(typeof a=="function"){var i=n.value;e.payload=function(){return a(i)},e.callback=function(){ed(t,l,n)}}var u=l.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){ed(t,l,n),typeof a!="function"&&(Bl===null?Bl=new Set([this]):Bl.add(this));var c=n.stack;this.componentDidCatch(n.value,{componentStack:c!==null?c:""})})}function n1(e,t,l,n,a){if(l.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=l.alternate,t!==null&&sn(t,l,a,!0),l=Qe.current,l!==null){switch(l.tag){case 31:case 13:case 19:return Je===null?Ou():l.alternate===null&&ke===0&&(ke=3),l.flags&=-257,l.flags|=65536,l.lanes=a,n===Qi?l.flags|=16384:(t=l.updateQueue,t===null?l.updateQueue=new Set([n]):t.add(n),$s(e,n,a)),!1;case 22:return l.flags|=65536,n===Qi?l.flags|=16384:(t=l.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},l.updateQueue=t):(l=t.retryQueue,l===null?t.retryQueue=new Set([n]):l.add(n)),$s(e,n,a)),!1}throw Error(d(435,l.tag))}return $s(e,n,a),Ou(),!1}if(J)return t=Qe.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,n!==Mc&&(e=Error(d(422),{cause:n}),qa(St(e,l)))):(n!==Mc&&(t=Error(d(423),{cause:n}),qa(St(t,l))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,n=St(n,l),a=ds(e.stateNode,n,a),Gc(e,a),ke!==4&&(ke=2)),!1;var i=Error(d(520),{cause:n});if(i=St(i,l),$a===null?$a=[i]:$a.push(i),ke!==4&&(ke=2),t===null)return!0;n=St(n,l),l=t;do{switch(l.tag){case 3:return l.flags|=65536,e=a&-a,l.lanes|=e,e=ds(l.stateNode,n,e),Gc(l,e),!1;case 1:if(t=l.type,i=l.stateNode,(l.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Bl===null||!Bl.has(i))))return l.flags|=65536,a&=-a,l.lanes|=a,a=td(a),ld(a,e,l,n),Gc(l,a),!1;break;case 22:if(l.memoizedState!==null)return l.flags|=65536,!1}l=l.return}while(l!==null);return!1}var ms=Error(d(461)),qe=!1;function Ce(e,t,l,n){t.child=e===null?ur(t,null,l,n):hn(t,e.child,l,n)}function nd(e,t,l,n,a){l=l.render;var i=t.ref;if("ref"in n){var u={};for(var c in n)c!=="ref"&&(u[c]=n[c])}else u=n;return on(t),n=Fc(e,t,l,u,i,a),c=$c(),e!==null&&!qe?(Wc(e,t,a),hl(e,t,a)):(J&&c&&Ui(t),t.flags|=1,Ce(e,t,n,a),t.child)}function ad(e,t,l,n,a){if(e===null){var i=l.type;return typeof i=="function"&&!zc(i)&&i.defaultProps===void 0&&l.compare===null?(t.tag=15,t.type=i,id(e,t,i,n,a)):(e=Ci(l.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!bs(e,a)){var u=i.memoizedProps;if(l=l.compare,l=l!==null?l:za,l(u,n)&&e.ref===t.ref)return hl(e,t,a)}return t.flags|=1,e=sl(i,n),e.ref=t.ref,e.return=t,t.child=e}function id(e,t,l,n,a){if(e!==null){var i=e.memoizedProps;if(za(i,n)&&e.ref===t.ref)if(qe=!1,t.pendingProps=n=i,bs(e,a))(e.flags&131072)!==0&&(qe=!0);else return t.lanes=e.lanes,hl(e,t,a)}return hs(e,t,l,n,a)}function ud(e,t,l,n){var a=n.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|l:l,e!==null){for(n=t.child=e.child,a=0;n!==null;)a=a|n.lanes|n.childLanes,n=n.sibling;n=a&~i}else n=0,t.child=null;return cd(e,t,i,l,n)}if((l&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Li(t,i!==null?i.cachePool:null),i!==null?or(t,i):Vc(),fr(t);else return n=t.lanes=536870912,cd(e,t,i!==null?i.baseLanes|l:l,l,n)}else i!==null?(Li(t,i.cachePool),or(t,i),Cl(),t.memoizedState=null):(e!==null&&Li(t,null),Vc(),Cl());return Ce(e,t,a,l),t.child}function Qa(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function cd(e,t,l,n,a){var i=Hc();return i=i===null?null:{parent:je._currentValue,pool:i},t.memoizedState={baseLanes:l,cachePool:i},e!==null&&Li(t,null),Vc(),fr(t),e!==null&&sn(e,t,n,!0),t.childLanes=a,null}function au(e,t){return t=iu({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function sd(e,t,l){return hn(t,e.child,null,l),e=au(t,t.pendingProps),e.flags|=2,ht(t),t.memoizedState=null,e}function a1(e,t,l){var n=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(J){if(n.mode==="hidden")return e=au(t,n),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Qa(null,e);if(Zc(t),(e=ge)?(e=Cm(e,zt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ol!==null?{id:Xt,overflow:Zt}:null,retryLane:536870912,hydrationErrors:null},l=Xf(e),l.return=t,t.child=l,Re=t,ge=null)):e=null,e===null)throw kl(t);return t.lanes=536870912,null}return au(t,n)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(Zc(t),a)if(t.flags&256)t.flags&=-257,t=sd(e,t,l);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(d(558));else if(qe||sn(e,t,l,!1),a=(l&e.childLanes)!==0,qe||a){if(Ml.current===null){if(n=ye,n!==null&&(u=Ko(n,l),u!==0&&u!==i.retryLane))throw i.retryLane=u,nn(e,u),at(n,e,u),ms;Ou()}t=sd(e,t,l)}else e=i.treeContext,ge=At(u.nextSibling),Re=t,J=!0,Sl=null,zt=!1,e!==null&&Jf(t,e),t=au(t,n),t.flags|=134221824;return t}return e=sl(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Kn(e,t){var l=t.ref;if(l===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(d(284));(e===null||e.ref!==l)&&(t.flags|=4194816)}}function hs(e,t,l,n,a){return on(t),l=Fc(e,t,l,n,void 0,a),n=$c(),e!==null&&!qe?(Wc(e,t,a),hl(e,t,a)):(J&&n&&Ui(t),t.flags|=1,Ce(e,t,l,a),t.child)}function od(e,t,l,n,a,i){return on(t),t.updateQueue=null,l=dr(t,n,l,a),rr(e),n=$c(),e!==null&&!qe?(Wc(e,t,i),hl(e,t,i)):(J&&n&&Ui(t),t.flags|=1,Ce(e,t,l,i),t.child)}function fd(e,t,l,n,a){if(on(t),t.stateNode===null){var i=Rn,u=l.contextType;typeof u=="object"&&u!==null&&(i=Ge(u)),i=new l(n,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=rs,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=n,i.state=t.memoizedState,i.refs={},Yc(t),u=l.contextType,i.context=typeof u=="object"&&u!==null?Ge(u):Rn,i.state=t.memoizedState,u=l.getDerivedStateFromProps,typeof u=="function"&&(fs(t,l,u,n),i.state=t.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&rs.enqueueReplaceState(i,i.state,null),Ha(t,n,i,a),Ra(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,o=_n(l,c);i.props=o;var _=i.context,g=l.contextType;u=Rn,typeof g=="object"&&g!==null&&(u=Ge(g));var N=l.getDerivedStateFromProps;g=typeof N=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,g||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||_!==u)&&$r(t,i,n,u),jl=!1;var h=t.memoizedState;i.state=h,Ha(t,n,i,a),Ra(),_=t.memoizedState,c||h!==_||jl?(typeof N=="function"&&(fs(t,l,N,n),_=t.memoizedState),(o=jl||Fr(t,l,o,n,h,_,u))?(g||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=_),i.props=n,i.state=_,i.context=u,n=o):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{i=t.stateNode,Lc(e,t),u=t.memoizedProps,g=_n(l,u),i.props=g,N=t.pendingProps,h=i.context,_=l.contextType,o=Rn,typeof _=="object"&&_!==null&&(o=Ge(_)),c=l.getDerivedStateFromProps,(_=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==N||h!==o)&&$r(t,i,n,o),jl=!1,h=t.memoizedState,i.state=h,Ha(t,n,i,a),Ra();var v=t.memoizedState;u!==N||h!==v||jl||e!==null&&e.dependencies!==null&&Bi(e.dependencies)?(typeof c=="function"&&(fs(t,l,c,n),v=t.memoizedState),(g=jl||Fr(t,l,g,n,h,v,o)||e!==null&&e.dependencies!==null&&Bi(e.dependencies))?(_||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,v,o),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,v,o)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=v),i.props=n,i.state=v,i.context=o,n=g):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),n=!1)}return i=n,Kn(e,t),n=(t.flags&128)!==0,i||n?(i=t.stateNode,l=n&&typeof l.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&n?(t.child=hn(t,e.child,null,a),t.child=hn(t,null,l,a)):Ce(e,t,l,a),t.memoizedState=i.state,e=t.child):e=hl(e,t,a),e}function rd(e,t,l,n){return un(),t.flags|=256,Ce(e,t,l,n),t.child}var ps={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _s(e){return{baseLanes:e,cachePool:er()}}function ys(e,t,l){return e=e!==null?e.childLanes&~l:0,t&&(e|=yt),e}function dd(e,t,l){var n=t.pendingProps,a=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(Ve.current&2)!==0),u&&(a=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(J){if(a?Dl(t):Cl(),(e=ge)?(e=Cm(e,zt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ol!==null?{id:Xt,overflow:Zt}:null,retryLane:536870912,hydrationErrors:null},l=Xf(e),l.return=t,t.child=l,Re=t,ge=null)):e=null,e===null)throw kl(t);return yo(e)?t.lanes=32:t.lanes=536870912,null}return i=n.children,n=n.fallback,a?(Cl(),a=t.mode,i=iu({mode:"hidden",children:i},a),n=an(n,a,l,null),i.return=t,n.return=t,i.sibling=n,t.child=i,n=t.child,n.memoizedState=_s(l),n.childLanes=ys(e,u,l),t.memoizedState=ps,Qa(null,n)):(Dl(t),vs(t,i))}var c=e.memoizedState;if(c!==null){var o=c.dehydrated;if(o!==null)return i1(e,t,i,u,n,o,c,l)}return a?(Cl(),a=n.fallback,i=t.mode,c=e.child,o=c.sibling,n=sl(c,{mode:"hidden",children:n.children}),n.subtreeFlags=c.subtreeFlags&1206910976,o!==null?a=sl(o,a):(a=an(a,i,l,null),a.flags|=2),a.return=t,n.return=t,n.sibling=a,t.child=n,Qa(null,n),n=t.child,a=e.child.memoizedState,a===null?a=_s(l):(i=a.cachePool,i!==null?(c=je._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=er(),a={baseLanes:a.baseLanes|l,cachePool:i}),n.memoizedState=a,n.childLanes=ys(e,u,l),t.memoizedState=ps,Qa(e.child,n)):(Dl(t),l=e.child,e=l.sibling,l=sl(l,{mode:"visible",children:n.children}),l.return=t,l.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=l,t.memoizedState=null,l)}function vs(e,t){return t=iu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function iu(e,t){return e=et(22,e,null,t),e.lanes=0,e}function uu(e,t,l){return hn(t,e.child,null,l),e=vs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function i1(e,t,l,n,a,i,u,c){if(l)return t.flags&256?(Dl(t),t.flags&=-257,uu(e,t,c)):t.memoizedState!==null?(Cl(),t.child=e.child,t.flags|=128,null):(Cl(),i=a.fallback,u=t.mode,a=iu({mode:"visible",children:a.children},u),i=an(i,u,c,null),i.flags|=2,a.return=t,i.return=t,a.sibling=i,t.child=a,hn(t,e.child,null,c),a=t.child,a.memoizedState=_s(c),a.childLanes=ys(e,n,c),t.memoizedState=ps,Qa(null,a));if(Dl(t),yo(i)){if(n=i.nextSibling&&i.nextSibling.dataset,n)var o=n.dgst;return n=o,n!==""&&(a=Error(d(419)),a.stack="",a.digest=n,qa({value:a,source:null,stack:null})),uu(e,t,c)}if(qe||sn(e,t,c,!1),n=(c&e.childLanes)!==0,qe||n){if(Ml.current!==null)return uu(e,t,c);if(n=ye,n!==null&&(a=Ko(n,c),a!==0&&a!==u.retryLane))throw u.retryLane=a,nn(e,a),at(n,e,a),ms;return _o(i)||Ou(),uu(e,t,c)}return _o(i)?(t.flags|=192,t.child=e.child,null):(e=u.treeContext,ge=At(i.nextSibling),Re=t,J=!0,Sl=null,zt=!1,e!==null&&Jf(t,e),t=vs(t,a.children),t.flags|=134221824,t)}function md(e,t,l){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Hi(e.return,t,l)}function hd(e){for(var t=null;e!==null;){var l=e.alternate;l!==null&&Ki(l)===null&&(t=e),e=e.sibling}return t}function cu(e,t,l,n,a,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:l,tailMode:a,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=n,u.tail=l,u.tailMode=a,u.treeForkCount=i)}function gs(e){var t=e.child;for(e.child=null;t!==null;){var l=t.sibling;t.sibling=e.child,e.child=t,t=l}}function xs(e,t,l){var n=t.pendingProps,a=n.revealOrder,i=n.tail;n=n.children;var u=Ve.current;if(t.flags&128)return Ba(t,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,t.flags|=128):u&=1,Ba(t,u),a==="backwards"&&e!==null?(gs(e),Ce(e,t,n,l),gs(e)):Ce(e,t,n,l),n=J?Aa:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&md(e,l,t);else if(e.tag===19)md(e,l,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":l=hd(t.child),l===null?(a=t.child,t.child=null):(a=l.sibling,l.sibling=null,gs(t)),cu(t,!0,a,null,i,n);break;case"unstable_legacy-backwards":for(l=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Ki(e)===null){t.child=a;break}e=a.sibling,a.sibling=l,l=a,a=e}cu(t,!0,l,null,i,n);break;case"together":cu(t,!1,null,null,void 0,n);break;case"independent":t.memoizedState=null;break;default:l=hd(t.child),l===null?(a=t.child,t.child=null):(a=l.sibling,l.sibling=null),cu(t,!1,a,l,i,n)}return t.child}function pd(e,t,l){var n=t.pendingProps;return El(t,t.type,n.value),Ce(e,t,n.children,l),t.child}function hl(e,t,l){if(e!==null&&(t.dependencies=e.dependencies),Hl|=t.lanes,(l&t.childLanes)===0)if(e!==null){if(sn(e,t,l,!1),(l&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,l=sl(e,e.pendingProps),t.child=l,l.return=t;e.sibling!==null;)e=e.sibling,l=l.sibling=sl(e,e.pendingProps),l.return=t;l.sibling=null}return t.child}function bs(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Bi(e)))}function u1(e,t,l){switch(t.tag){case 3:di(t,t.stateNode.containerInfo),El(t,je,e.memoizedState.cache),un();break;case 27:case 5:Ju(t);break;case 4:di(t,t.stateNode.containerInfo);break;case 10:El(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Zc(t),null;break;case 13:var n=t.memoizedState;if(n!==null){if(n.dehydrated!==null)return Dl(t),t.flags|=128,null;n=sn(e,t,l,!1);var a=t.child.childLanes;return n||(l&a)!==0?dd(e,t,l):(Dl(t),e=hl(e,t,l),e!==null?e.sibling:null)}Dl(t);break;case 19:if(t.flags&128)return xs(e,t,l);if(a=(e.flags&128)!==0,n=(l&t.childLanes)!==0,n||(sn(e,t,l,!1),n=(l&t.childLanes)!==0),a){if(n)return xs(e,t,l);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ba(t,Ve.current),n)break;return null;case 22:return t.lanes=0,ud(e,t,l,t.pendingProps);case 24:El(t,je,e.memoizedState.cache)}return hl(e,t,l)}function _d(e,t,l){if(e!==null)if(e.memoizedProps!==t.pendingProps)qe=!0;else{if(!bs(e,l)&&(t.flags&128)===0)return qe=!1,u1(e,t,l);qe=(e.flags&131072)!==0}else qe=!1,J&&(t.flags&1048576)!==0&&Kf(t,Aa,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=dn(t.elementType),t.type=e,typeof e=="function")zc(e)?(n=_n(e,n),t.tag=1,t=fd(null,t,e,n,l)):(t.tag=0,t=hs(null,t,e,n,l));else{if(e!=null){var a=e.$$typeof;if(a===j){t.tag=11,t=nd(null,t,e,n,l);break e}else if(a===_e){t.tag=14,t=ad(null,t,e,n,l);break e}else if(a===we){t.tag=10,t.type=e,t=pd(null,t,l);break e}}throw t=ae(e)||e,Error(d(306,t,""))}}return t;case 0:return hs(e,t,t.type,t.pendingProps,l);case 1:return n=t.type,a=_n(n,t.pendingProps),fd(e,t,n,a,l);case 3:e:{if(di(t,t.stateNode.containerInfo),e===null)throw Error(d(387));n=t.pendingProps;var i=t.memoizedState;a=i.element,Lc(e,t),Ha(t,n,null,l);var u=t.memoizedState;if(n=u.cache,El(t,je,n),n!==i.cache&&wc(t,[je],l,!0),Ra(),n=u.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=rd(e,t,n,l);break e}else if(n!==a){a=St(Error(d(424)),t),qa(a),t=rd(e,t,n,l);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ge=At(e.firstChild),Re=t,J=!0,Sl=null,zt=!0,l=ur(t,null,n,l),t.child=l;l;)l.flags=l.flags&-3|134221824,l=l.sibling}else{if(un(),n===a){t=hl(e,t,l);break e}Ce(e,t,n,l)}t=t.child}return t;case 26:return Kn(e,t),e===null?(l=Lm(t.type,null,t.pendingProps,null))?t.memoizedState=l:J||(t.stateNode=xm(t.type,t.pendingProps,gl.current,t)):t.memoizedState=Lm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ju(t),e===null&&J&&(n=t.stateNode=Rm(t.type,t.pendingProps,gl.current),Re=t,zt=!0,a=ge,Gl(t.type)?(vo=a,ge=At(n.firstChild)):ge=a),Ce(e,t,t.pendingProps.children,l),Kn(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&J&&((a=n=ge)&&(n=ep(n,t.type,t.pendingProps,zt),n!==null?(t.stateNode=n,Re=t,ge=At(n.firstChild),zt=!1,a=!0):a=!1),a||kl(t)),Ju(t),a=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,n=i.children,so(a,i)?n=null:u!==null&&so(a,u)&&(t.flags|=32),t.memoizedState!==null&&(a=Fc(e,t,F0,null,null,l),ra._currentValue=a),Kn(e,t),Ce(e,t,n,l),t.child;case 6:return e===null&&J&&((e=l=ge)&&(l=tp(l,t.pendingProps,zt),l!==null?(t.stateNode=l,Re=t,ge=null,e=!0):e=!1),e||kl(t)),null;case 13:return dd(e,t,l);case 4:return di(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=hn(t,null,n,l):Ce(e,t,n,l),t.child;case 11:return nd(e,t,t.type,t.pendingProps,l);case 7:return n=t.pendingProps,Kn(e,t),Ce(e,t,n,l),t.child;case 8:return Ce(e,t,t.pendingProps.children,l),t.child;case 12:return Ce(e,t,t.pendingProps.children,l),t.child;case 10:return pd(e,t,l);case 9:return a=t.type._context,n=t.pendingProps.children,on(t),a=Ge(a),n=n(a),t.flags|=1,Ce(e,t,n,l),t.child;case 14:return ad(e,t,t.type,t.pendingProps,l);case 15:return id(e,t,t.type,t.pendingProps,l);case 19:return xs(e,t,l);case 31:return a1(e,t,l);case 22:return ud(e,t,l,t.pendingProps);case 24:return on(t),n=Ge(je),e===null?(a=Hc(),a===null&&(a=ye,i=Uc(),a.pooledCache=i,i.refCount++,i!==null&&(a.pooledCacheLanes|=l),a=i),t.memoizedState={parent:n,cache:a},Yc(t),El(t,je,a)):((e.lanes&l)!==0&&(Lc(e,t),Ha(t,null,null,l),Ra()),a=e.memoizedState,i=t.memoizedState,a.parent!==n?(a={parent:n,cache:n},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),El(t,je,n)):(n=i.cache,El(t,je,n),n!==a.cache&&wc(t,[je],l,!0))),Ce(e,t,t.pendingProps.children,l),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=t.pendingProps,n.name!=null&&n.name!=="auto"?t.flags|=e===null?18882560:18874368:J&&Ui(t),e!==null&&e.memoizedProps.name!==n.name?t.flags|=4194816:Kn(e,t),Ce(e,t,n.children,l),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function pl(e){e.flags|=4}function Ns(e,t,l,n,a){var i;if((i=(e.mode&32)!==0)&&(i=l===null?Xm(t,n):Xm(t,n)&&(n.src!==l.src||n.srcSet!==l.srcSet)),i){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(Wd())e.flags|=8192;else throw mn=Qi,Bc}else e.flags&=-16777217}function yd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Zm(t))if(Wd())e.flags|=8192;else throw mn=Qi,Bc}function su(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Vo():536870912,e.lanes|=t,In|=t)}function Va(e,t){if(!J)switch(e.tailMode){case"visible":break;case"collapsed":for(var l=e.tail,n=null;l!==null;)l.alternate!==null&&(n=l),l=l.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null;break;default:for(t=e.tail,l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e.tail=null:l.sibling=null}}function xe(e){var t=e.alternate!==null&&e.alternate.child===e.child,l=0,n=0;if(t)for(var a=e.child;a!==null;)l|=a.lanes|a.childLanes,n|=a.subtreeFlags&1206910976,n|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)l|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=l,t}function c1(e,t,l){var n=t.pendingProps;switch(qc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xe(t),null;case 1:return xe(t),null;case 3:return l=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),rl(je),On(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(e===null||e.child===null)&&(Yn(t)?pl(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Dc())),xe(t),null;case 26:var a=t.type,i=t.memoizedState;return e===null?(pl(t),i!==null?(xe(t),yd(t,i)):(xe(t),Ns(t,a,null,n,l))):i?i!==e.memoizedState?(pl(t),xe(t),yd(t,i)):(xe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&pl(t),xe(t),Ns(t,a,e,n,l)),null;case 27:if(mi(t),l=gl.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&pl(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return xe(t),t.subtreeFlags&=-33554433,null}e=Qt.current,Yn(t)?Ff(t):(e=Rm(a,n,l),t.stateNode=e,pl(t))}return xe(t),t.subtreeFlags&=-33554433,null;case 5:if(mi(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&pl(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return xe(t),t.subtreeFlags&=-33554433,null}if(i=Qt.current,Yn(t))Ff(t);else{var u=ti(gl.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?u.createElement("select",{is:n.is}):u.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?u.createElement(a,{is:n.is}):u.createElement(a)}}i[Le]=t,i[Pe]=n;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch(Ze(i,a,n),a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&pl(t)}}return xe(t),t.subtreeFlags&=-33554433,Ns(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,l),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&pl(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(d(166));if(e=gl.current,Yn(t)){if(e=t.stateNode,l=t.memoizedProps,n=null,a=Re,a!==null)switch(a.tag){case 27:case 5:n=a.memoizedProps}e[Le]=t,e=!!(e.nodeValue===l||n!==null&&n.suppressHydrationWarning===!0||_m(e.nodeValue,l)),e||kl(t,!0)}else e=ti(e).createTextNode(n),e[Le]=t,t.stateNode=e}return xe(t),null;case 31:if(l=t.memoizedState,e===null||e.memoizedState!==null){if(n=Yn(t),l!==null){if(e===null){if(!n)throw Error(d(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[Le]=t}else un(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;xe(t),e=!1}else l=Dc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),e=!0;if(!e)return t.flags&256?(ht(t),t):(ht(t),null);if((t.flags&128)!==0)throw Error(d(558))}return xe(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Yn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(d(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(d(317));a[Le]=t}else un(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;xe(t),a=!1}else a=Dc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(ht(t),t):(ht(t),null)}return ht(t),(t.flags&128)!==0?(t.lanes=l,t):(l=n!==null,e=e!==null&&e.memoizedState!==null,l&&(n=t.child,a=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(a=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==a&&(n.flags|=2048)),l!==e&&l&&(t.child.flags|=8192),su(t,t.updateQueue),xe(t),null);case 4:return On(),e===null&&no(t.stateNode.containerInfo),t.flags|=67108864,xe(t),null;case 10:return rl(t.type),xe(t),null;case 19:if(Kc(t),n=t.memoizedState,n===null)return xe(t),null;if(a=(t.flags&128)!==0,i=n.rendering,i===null)if(a)Va(n,!1);else{if(ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Ki(e),i!==null){for(t.flags|=128,Va(n,!1),e=i.updateQueue,t.updateQueue=e,su(t,e),t.subtreeFlags=0,e=l,l=t.child;l!==null;)Vf(l,e),l=l.sibling;return Ba(t,Ve.current&1|2),J&&ol(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&ot()>xu&&(t.flags|=128,a=!0,Va(n,!1),t.lanes=4194304)}else{if(!a)if(e=Ki(i),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,su(t,e),Va(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!i.alternate&&!J)return xe(t),null}else 2*ot()-n.renderingStartTime>xu&&l!==536870912&&(t.flags|=128,a=!0,Va(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}if(n.tail!==null){e=n.tail;e:{for(l=e;l!==null;){if(l.alternate!==null){l=!1;break e}l=l.sibling}l=!0}return n.rendering=e,n.tail=e.sibling,n.renderingStartTime=ot(),e.sibling=null,i=Ve.current,i=a?i&1|2:i&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!l||J?Ba(t,i):(l=i,ve(Qe,t),ve(Ve,l),Je===null&&(Je=t)),J&&ol(t,n.treeForkCount),e}return xe(t),null;case 22:case 23:return ht(t),Xc(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(l&536870912)!==0&&(t.flags&128)===0&&(xe(t),t.subtreeFlags&6&&(t.flags|=8192)):xe(t),l=t.updateQueue,l!==null&&su(t,l.retryQueue),l=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==l&&(t.flags|=2048),e!==null&&Ye(rn),null;case 24:return l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),rl(je),xe(t),null;case 25:return null;case 30:return t.flags|=33554432,xe(t),null}throw Error(d(156,t.tag))}function s1(e,t){switch(qc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return rl(je),On(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return mi(t),null;case 31:if(t.memoizedState!==null){if(ht(t),t.alternate===null)throw Error(d(340));un()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ht(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));un()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Kc(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return On(),null;case 10:return rl(t.type),null;case 22:case 23:return ht(t),Xc(),e!==null&&Ye(rn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return rl(je),null;case 25:return null;default:return null}}function vd(e,t){switch(qc(t),t.tag){case 3:rl(je),On();break;case 26:case 27:case 5:mi(t);break;case 4:On();break;case 31:t.memoizedState!==null&&ht(t);break;case 13:ht(t);break;case 19:Kc(t);break;case 10:rl(t.type);break;case 22:case 23:ht(t),Xc(),e!==null&&Ye(rn);break;case 24:rl(je)}}function Xa(e,t){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var a=n.next;l=a;do{if((l.tag&e)===e){n=void 0;var i=l.create,u=l.inst;n=i(),u.destroy=n}l=l.next}while(l!==a)}}catch(c){me(t,t.return,c)}}function wl(e,t,l){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){var u=n.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,a=t;var o=l,_=c;try{_()}catch(g){me(a,o,g)}}}n=n.next}while(n!==i)}}catch(g){me(t,t.return,g)}}function gd(e){var t=e.updateQueue;if(t!==null){var l=e.stateNode;try{sr(t,l)}catch(n){me(e,e.return,n)}}}function xd(e,t,l){l.props=_n(e.type,e.memoizedProps),l.state=e.memoizedState;try{l.componentWillUnmount()}catch(n){me(e,t,n)}}function Kt(e,t){try{var l=e.ref;if(l!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:var a=e.stateNode,i=ul(e.memoizedProps,a);(a.ref===null||a.ref.name!==i)&&(a.ref=Em(i)),n=a.ref;break;case 7:if(e.stateNode===null){var u=new gt(e);x(e.child,!1,I1,u,void 0,void 0),e.stateNode=u}n=e.stateNode;break;default:n=e.stateNode}typeof l=="function"?e.refCleanup=l(n):l.current=n}}catch(c){me(e,t,c)}}function Xe(e,t){var l=e.ref,n=e.refCleanup;if(l!==null)if(typeof n=="function")try{n()}catch(a){me(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(a){me(e,t,a)}else l.current=null}function ou(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var l=0;l<t.length;l++)Dm(e.stateNode,t[l])}function bd(e){for(var t=e.return;t!==null&&(Os(t)&&Dm(e.stateNode,t.stateNode),!Ts(t));)t=t.return}function Za(e){for(var t=e.return;t!==null&&(Os(t)&&P1(e.stateNode,t.stateNode),!Ts(t));)t=t.return}function Ts(e){return e.tag===5||e.tag===3||e.tag===27}function Os(e){return e&&e.tag===7&&e.stateNode!==null}function Ss(e){var t=e.type,l=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break e;case"img":l.src?n.src=l.src:l.srcSet&&(n.srcset=l.srcSet)}}catch(a){me(e,e.return,a)}}function ks(e,t,l){try{var n=e.stateNode;C1(n,e.type,l,t),n[Pe]=t}catch(a){me(e,e.return,a)}}function Nd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Gl(e.type)||e.tag===4}function Es(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Nd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Gl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zs(e,t,l,n){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(a,t):(t=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,t.appendChild(a),l=l._reactRootContainer,l!=null||t.onclick!==null||(t.onclick=Vt)),ou(e,n),ie=!0;else if(a!==4&&(a===27&&(ou(e,n),n=null,Gl(e.type)&&(l=e.stateNode,t=null)),e=e.child,e!==null))for(zs(e,t,l,n),e=e.sibling;e!==null;)zs(e,t,l,n),e=e.sibling}function fu(e,t,l,n){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?l.insertBefore(a,t):l.appendChild(a),ou(e,n),ie=!0;else if(a!==4&&(a===27&&(ou(e,n),n=null,Gl(e.type)&&(l=e.stateNode)),e=e.child,e!==null))for(fu(e,t,l,n),e=e.sibling;e!==null;)fu(e,t,l,n),e=e.sibling}function Td(e){var t=e.stateNode,l=e.memoizedProps;try{for(var n=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Ze(t,n,l),t[Le]=e,t[Pe]=l}catch(i){me(e,e.return,i)}}var ru=!1,pt=null;function Od(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(ru=!0)}var Jt=null;function Sd(){var e=Jt;return Jt=null,e}var tt=0;function Jn(e,t,l,n,a){return tt=0,kd(e.child,t,l,n,a)}function kd(e,t,l,n,a){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(n!==null){var c=ro(u);n.push(c),c.view&&(i=!0)}else i||ro(u).view&&(i=!0);ru=!0,Sm(u,tt===0?t:t+"_"+tt,l),tt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||kd(e.child,t,l,n,a)&&(i=!0));e=e.sibling}return i}function Ft(e,t){for(;e!==null;)e.tag===5?km(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ft(e.child,t)),e=e.sibling}function du(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(du(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(d(544));var l=t.name;t=cl(t.default,t.share),t!=="none"&&(Jn(e,l,t,null,!1)||Ft(e.child,!1))}e=e.sibling}}function js(e,t){if(e.tag===30){var l=e.stateNode,n=e.memoizedProps,a=ul(n,l),i=cl(n.default,l.paired?n.share:n.enter);i!=="none"?Jn(e,a,i,null,!1)?(du(e),l.paired||t||la(e,n.onEnter)):Ft(e.child,!1):du(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)js(e,t),e=e.sibling;else du(e)}function As(e){if(pt!==null&&pt.size!==0){var t=pt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var l=e.memoizedProps,n=l.name;if(n!=null&&n!=="auto"){var a=t.get(n);if(a!==void 0){var i=cl(l.default,l.share);if(i!=="none"&&(Jn(e,n,i,null,!1)?(i=e.stateNode,a.paired=i,i.paired=a,la(e,l.onShare)):Ft(e.child,!1)),t.delete(n),t.size===0)break}}}As(e)}e=e.sibling}}}function qs(e){if(e.tag===30){var t=e.memoizedProps,l=ul(t,e.stateNode),n=pt!==null?pt.get(l):void 0,a=cl(t.default,n!==void 0?t.share:t.exit);a!=="none"&&(Jn(e,l,a,null,!1)?n!==void 0?(a=e.stateNode,n.paired=a,a.paired=n,pt.delete(l),la(e,t.onShare)):la(e,t.onExit):Ft(e.child,!1)),pt!==null&&As(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)qs(e),e=e.sibling;else pt!==null&&As(e)}function Ed(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,l=ul(t,e.stateNode);t=cl(t.default,t.update),e.flags&=-5,t!=="none"&&Jn(e,l,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Ed(e);e=e.sibling}}function Ms(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ft(e.child,!1))}Ms(e)}e=e.sibling}}function mu(e){if(e.tag===30)e.stateNode.paired=null,Ft(e.child,!1),Ms(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)mu(e),e=e.sibling;else Ms(e)}function zd(e){for(e=e.child;e!==null;)e.tag===30?Ft(e.child,!1):(e.subtreeFlags&33554432)!==0&&zd(e),e=e.sibling}function Ds(e,t,l,n,a,i,u){for(var c=!1;t!==null;){if(t.tag===5){var o=t.stateNode;if(i!==null&&tt<i.length){var _=i[tt],g=ro(o);(_.view||g.view)&&(c=!0);var N;if(N=(e.flags&4)===0)if(g.clip)N=!0;else{N=_.rect;var h=g.rect;N=N.y!==h.y||N.x!==h.x||N.height!==h.height||N.width!==h.width}N&&(e.flags|=4),g.abs?g=!_.abs:(_=_.rect,g=g.rect,g=_.height!==g.height||_.width!==g.width),g&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Sm(o,tt===0?l:l+"_"+tt,a),c&&(e.flags&4)!==0||(Jt===null&&(Jt=[]),Jt.push(o,tt===0?n:n+"_"+tt,t.memoizedProps)),tt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u?e.flags|=t.flags&32:Ds(e,t.child,l,n,a,i,u)&&(c=!0));t=t.sibling}return c}function jd(e,t){for(e=e.child;e!==null;){if(e.tag===30){var l=e.memoizedProps,n=e.stateNode,a=ul(l,n),i=cl(l.default,l.update),u;u=e.memoizedState,e.memoizedState=null,n=e;var c=e.child;tt=0,a=Ds(n,c,a,a,i,u,!1),(e.flags&4)!==0&&a&&la(e,l.onUpdate)}else(e.subtreeFlags&33554432)!==0&&jd(e);e=e.sibling}}var He=!1,re=!1,$t=!1,Cs=!1,Ad=typeof WeakSet=="function"?WeakSet:Set,Be=null,Wt=!1,Ka=!1,hu=!1,ws=!1;function o1(e,t,l){if(e=e.containerInfo,uo=da,e=Cf(e),bc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var i=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{n.nodeType,u.nodeType}catch{n=null;break e}var c=0,o=-1,_=-1,g=0,N=0,h=e,v=null;t:for(;;){for(var E;h!==n||i!==0&&h.nodeType!==3||(o=c+i),h!==u||a!==0&&h.nodeType!==3||(_=c+a),h.nodeType===3&&(c+=h.nodeValue.length),(E=h.firstChild)!==null;)v=h,h=E;for(;;){if(h===e)break t;if(v===n&&++g===i&&(o=c),v===u&&++N===a&&(_=c),(E=h.nextSibling)!==null)break;h=v,v=h.parentNode}h=E}n=o===-1||_===-1?null:{start:o,end:_}}else n=null}n=n||{start:0,end:0}}else n=null;for(co={focusedElem:e,selectionRange:n},da=!1,l=(l&335544064)===l,Be=t,t=l?9270:1024;Be!==null;){if(e=Be,l&&(n=e.deletions,n!==null))for(i=0;i<n.length;i++)l&&qs(n[i]);if(e.alternate===null&&(e.flags&2)!==0)l&&Od(e),pu(l);else{if(e.tag===22){if(n=e.alternate,e.memoizedState!==null){n!==null&&n.memoizedState===null&&l&&qs(n),pu(l);continue}else if(n!==null&&n.memoizedState!==null){l&&Od(e),pu(l);continue}}n=e.child,(e.subtreeFlags&t)!==0&&n!==null?(n.return=e,Be=n):(l&&Ed(e),pu(l))}}pt=null}function pu(e){for(;Be!==null;){var t=Be,l=e,n=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&n!==null){l=void 0,a=n.memoizedProps,n=n.memoizedState;var i=t.stateNode;try{var u=_n(t.type,a);l=i.getSnapshotBeforeUpdate(u,n),i.__reactInternalSnapshotBeforeUpdate=l}catch(c){me(t,t.return,c)}}break;case 3:if((a&1024)!==0){if(n=t.stateNode.containerInfo,l=n.nodeType,l===9)po(n);else if(l===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":po(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:l&&n!==null&&(l=ul(n.memoizedProps,n.stateNode),a=t.memoizedProps,a=cl(a.default,a.update),a!=="none"&&Jn(n,l,a,n.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(d(163))}if(n=t.sibling,n!==null){n.return=t.return,Be=n;break}Be=t.return}}function qd(e,t,l){var n=l.flags;switch(l.tag){case 0:case 11:case 15:It(e,l),n&4&&Xa(5,l);break;case 1:if(It(e,l),n&4)if(e=l.stateNode,t===null)try{e.componentDidMount()}catch(u){me(l,l.return,u)}else{var a=_n(l.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){me(l,l.return,u)}}n&64&&gd(l),n&512&&Kt(l,l.return);break;case 3:if(It(e,l),n&64&&(e=l.updateQueue,e!==null)){if(t=null,l.child!==null)switch(l.child.tag){case 27:case 5:t=l.child.stateNode;break;case 1:t=l.child.stateNode}try{sr(e,t)}catch(u){me(l,l.return,u)}}break;case 27:t===null&&n&4&&Td(l);case 26:case 5:It(e,l),t===null&&n&4&&Ss(l),n&512&&Kt(l,l.return);break;case 12:It(e,l);break;case 31:It(e,l),n&4&&wd(e,l);break;case 13:It(e,l),n&4&&Ud(e,l),n&64&&(e=l.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(l=b1.bind(null,l),lp(e,l))));break;case 22:if(n=l.memoizedState!==null||He,!n){var i=t!==null&&t.memoizedState!==null||re;t=He,a=re,He=n,(re=i)&&!a?(n=2,(l.subtreeFlags&8772)!==0&&(n|=1),Ut(e,l,n)):It(e,l),He=t,re=a}break;case 30:It(e,l),n&512&&Kt(l,l.return);break;case 7:n&512&&Kt(l,l.return);default:It(e,l)}}function Us(e,t){for(e=e.child;e!==null;)Md(e,t),e=e.sibling}function Md(e,t){switch(e.tag){case 5:case 26:try{var l=e.stateNode;if(t){var n=l.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var a=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;a.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(o){me(e,e.return,o)}Rs(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ie=!0}catch(o){me(e,e.return,o)}break;case 18:try{var c=e.stateNode;t?Om(c,!0):Om(e.stateNode,!1)}catch(o){me(e,e.return,o)}break;case 22:case 23:e.memoizedState===null&&Us(e,t);break;default:Us(e,t)}}function Rs(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var l=e,n=t;switch(l.tag){case 4:Md(l,n);break e;case 22:l.memoizedState===null&&Rs(l,n);break e;default:Rs(l,n)}}e=e.sibling}}function Dd(e){var t=e.alternate;t!==null&&(e.alternate=null,Dd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&xi(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ne=null,lt=!1;function Ct(e,t,l){for(l=l.child;l!==null;)Cd(e,t,l),l=l.sibling}function Cd(e,t,l){if(ft&&typeof ft.onCommitFiberUnmount=="function")try{ft.onCommitFiberUnmount(_a,l)}catch{}switch(l.tag){case 26:re||Xe(l,t),Ct(e,t,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&!re&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:re||Xe(l,t),Za(l);var n=Ne,a=lt;Gl(l.type)&&(Ne=l.stateNode,lt=!1),Ct(e,t,l),Hm(l.stateNode,l.type,l.memoizedProps),Ne=n,lt=a;break;case 5:re||Xe(l,t),Za(l);case 6:if(l.tag===6&&Za(l),n=Ne,a=lt,Ne=null,Ct(e,t,l),Ne=n,lt=a,Ne!==null)if(lt)try{(Ne.nodeType===9?Ne.body:Ne.nodeName==="HTML"?Ne.ownerDocument.body:Ne).removeChild(l.stateNode),ie=!0}catch(i){me(l,t,i)}else try{Ne.removeChild(l.stateNode),ie=!0}catch(i){me(l,t,i)}break;case 18:Ne!==null&&(lt?(e=Ne,Tm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.stateNode),ma(e)):Tm(Ne,l.stateNode));break;case 4:n=Ne,a=lt,Ne=l.stateNode.containerInfo,lt=!0,Ct(e,t,l),Ne=n,lt=a;break;case 0:case 11:case 14:case 15:wl(2,l,t),re||wl(4,l,t),Ct(e,t,l);break;case 1:re||(Xe(l,t),n=l.stateNode,typeof n.componentWillUnmount=="function"&&xd(l,t,n)),Ct(e,t,l);break;case 21:Ct(e,t,l);break;case 22:re=(n=re)||l.memoizedState!==null,Ct(e,t,l),re=n;break;case 30:Xe(l,t),Ct(e,t,l);break;case 7:re||Xe(l,t),Ct(e,t,l);break;default:Ct(e,t,l)}}function wd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ma(e)}catch(l){me(t,t.return,l)}}}function Ud(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ma(e)}catch(l){me(t,t.return,l)}}function f1(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ad),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ad),t;default:throw Error(d(435,e.tag))}}function _u(e,t){var l=f1(e);t.forEach(function(n){if(!l.has(n)){l.add(n);var a=N1.bind(null,e,n);n.then(a,a)}})}function We(e,t,l){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a],u=e,c=t,o=c;e:for(;o!==null;){switch(o.tag){case 27:if(Gl(o.type)){Ne=o.stateNode,lt=!1;break e}break;case 5:Ne=o.stateNode,lt=!1;break e;case 3:case 4:Ne=o.stateNode.containerInfo,lt=!0;break e}o=o.return}if(Ne===null)throw Error(d(160));Cd(u,c,i),Ne=null,lt=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Rd(t,e,l),t=t.sibling}var wt=null;function Rd(e,t,l){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(var i=0;i<n.length;i++){var u=n[i];u.ref.impl=u.nextImpl}We(t,e,l),Ie(e),a&4&&(wl(3,e,e.return),Xa(3,e),wl(5,e,e.return));break;case 1:We(t,e,l),Ie(e),a&512&&(re||n===null||Xe(n,n.return)),a&64&&He&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(l=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=l===null?t:l.concat(t))));break;case 26:if(i=wt,We(t,e,l),Ie(e),a&512&&(re||n===null||Xe(n,n.return)),a&4)if(a=n!==null?n.memoizedState:null,l=e.memoizedState,n===null)if(l===null)if(e.stateNode===null)if(He)e.stateNode=xm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,l=e.memoizedProps,a=i.ownerDocument||i;t:switch(t){case"title":n=a.getElementsByTagName("title")[0],(!n||n[ga]||n[Le]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=a.createElement(t),a.head.insertBefore(n,a.querySelector("head > title"))),Ze(n,t,l),n[Le]=e,Ue(n),t=n;break e;case"link":if(i=Vm("link","href",a).get(t+(l.href||""))){for(u=0;u<i.length;u++)if(n=i[u],n.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&n.getAttribute("rel")===(l.rel==null?null:l.rel)&&n.getAttribute("title")===(l.title==null?null:l.title)&&n.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){i.splice(u,1);break t}}n=a.createElement(t),Ze(n,t,l),a.head.appendChild(n);break;case"meta":if(i=Vm("meta","content",a).get(t+(l.content||""))){for(u=0;u<i.length;u++)if(n=i[u],n.getAttribute("content")===(l.content==null?null:""+l.content)&&n.getAttribute("name")===(l.name==null?null:l.name)&&n.getAttribute("property")===(l.property==null?null:l.property)&&n.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&n.getAttribute("charset")===(l.charSet==null?null:l.charSet)){i.splice(u,1);break t}}n=a.createElement(t),Ze(n,t,l),a.head.appendChild(n);break;default:throw Error(d(468,t))}n[Le]=e,Ue(n),t=n}e.stateNode=t}else He||No(i,e.type,e.stateNode);else e.stateNode=Qm(i,l,e.memoizedProps);else a!==l?(a===null?(t=n.stateNode,t===null||re||t.parentNode.removeChild(t)):a.count--,l===null?He||No(i,e.type,e.stateNode):Qm(i,l,e.memoizedProps)):l===null&&e.stateNode!==null&&ks(e,e.memoizedProps,n.memoizedProps);break;case 27:We(t,e,l),Ie(e),a&512&&(re||n===null||Xe(n,n.return)),n!==null&&a&4&&ks(e,e.memoizedProps,n.memoizedProps);break;case 5:if(i=$t,$t=!1,We(t,e,l),$t=i,Ie(e),a&512&&(re||n===null||Xe(n,n.return)),e.flags&32){t=e.stateNode;try{An(t,""),ie=!0}catch(g){me(e,e.return,g)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,ks(e,t,n!==null?n.memoizedProps:t)),a&1024&&(Cs=!0);break;case 6:if(We(t,e,l),Ie(e),a&4){if(e.stateNode===null)throw Error(d(162));t=e.memoizedProps,l=e.stateNode;try{l.nodeValue=t,ie=!0}catch(g){me(e,e.return,g)}}break;case 3:if(ie=!1,qu=null,i=wt,wt=li(t.containerInfo),We(t,e,l),wt=i,Ie(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{ma(t.containerInfo)}catch(g){me(e,e.return,g)}Cs&&(Cs=!1,Hd(e)),ie=!1;break;case 4:a=$t,$t=He,n=nf(),i=wt,wt=li(e.stateNode.containerInfo),We(t,e,l),Ie(e),wt=i,ie&&Ka&&(hu=!0),ie=n,$t=a;break;case 12:We(t,e,l),Ie(e);break;case 31:We(t,e,l),Ie(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,_u(e,t)));break;case 13:We(t,e,l),Ie(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(gu=ot()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,_u(e,t)));break;case 22:i=e.memoizedState!==null,u=n!==null&&n.memoizedState!==null;var c=He,o=re,_=$t;He=c||i,$t=_||i,re=o||u,We(t,e,l),re=o,$t=_,He=c,Ie(e),a&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||n===null||u||He||re||(t=u||re,l=He,n=re,He=i||He,re=t,Ul(e,2),He=l,re=n),!i&&$t||Us(e,i)),a&4&&(t=e.updateQueue,t!==null&&(l=t.retryQueue,l!==null&&(t.retryQueue=null,_u(e,l))));break;case 19:We(t,e,l),Ie(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,_u(e,t)));break;case 30:a&512&&(re||n===null||Xe(n,n.return)),a=nf(),i=Ka,u=(l&335544064)===l,c=e.memoizedProps,Ka=u&&cl(c.default,c.update)!=="none",We(t,e,l),Ie(e),u&&n!==null&&ie&&(e.flags|=4),Ka=i,ie=a;break;case 21:break;case 7:a&512&&(re||n===null||Xe(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=e);default:We(t,e,l),Ie(e)}}function Ie(e){var t=e.flags;if(t&2){try{for(var l,n=e.return;n!==null;){if(Nd(n)){l=n;break}n=n.return}n=null;for(var a=e.return;a!==null;){if(Os(a)){var i=a.stateNode;n===null?n=[i]:n.push(i)}if(Ts(a))break;a=a.return}var u=n;if(l==null)throw Error(d(160));switch(l.tag){case 27:var c=l.stateNode,o=Es(e);fu(e,o,c,u);break;case 5:var _=l.stateNode;l.flags&32&&(An(_,""),l.flags&=-33);var g=Es(e);fu(e,g,_,u);break;case 3:case 4:var N=l.stateNode.containerInfo,h=Es(e);zs(e,h,N,u);break;default:throw Error(d(161))}}catch(v){me(e,e.return,v)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Hd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Hd(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,da=!0,t.reset(),da=!1),e=e.sibling}}function Fn(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Bd(t,e),t=t.sibling;else jd(t)}function Bd(e,t){var l=e.alternate;if(l===null)js(e,!1);else switch(e.tag){case 3:if(ws=Wt=!1,Sd(),Fn(t,e),!Wt&&!hu){if(e=Jt,e!==null)for(var n=0;n<e.length;n+=3){l=e[n];var a=e[n+1];km(l,e[n+2]),l=l.ownerDocument.documentElement,l!==null&&l.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ws=!0}Jt=null;break;case 5:Fn(t,e);break;case 4:n=Wt,Wt=!1,Fn(t,e),Wt&&(hu=!0),Wt=n;break;case 22:e.memoizedState===null&&(l.memoizedState!==null?js(e,!1):Fn(t,e));break;case 30:n=Wt,a=Sd(),Wt=!1,Fn(t,e),Wt&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;t=ul(i,u),u=ul(l.memoizedProps,u);var c=cl(i.default,i.update);c==="none"?t=!1:(i=l.memoizedState,l.memoizedState=null,l=e.child,tt=0,t=Ds(e,l,t,u,c,i,!0),tt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(la(e,e.memoizedProps.onUpdate),Jt=a):a!==null&&(a.push.apply(a,Jt),Jt=a),Wt=(e.flags&32)!==0?!0:n;break;default:Fn(t,e)}}function It(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)qd(e,t.alternate,t),t=t.sibling}function Ul(e,t){for(e=e.child;e!==null;){var l=e,n=t;switch(l.tag){case 0:case 11:case 14:case 15:wl(4,l,l.return),Ul(l,n);break;case 1:Xe(l,l.return);var a=l.stateNode;typeof a.componentWillUnmount=="function"&&xd(l,l.return,a),Ul(l,n);break;case 27:(n&2)!==0&&Hm(l.stateNode,l.type,l.memoizedProps);case 5:Xe(l,l.return),l.tag!==5&&l.tag!==27||Za(l),Ul(l,n);break;case 6:Za(l);break;case 26:Xe(l,l.return),a=l.stateNode,l.memoizedState!==null||a===null||re||a.parentNode.removeChild(a),Ul(l,n);break;case 22:l.memoizedState===null&&Ul(l,n);break;case 30:Xe(l,l.return),Ul(l,n);break;case 7:Xe(l,l.return);default:Ul(l,n)}e=e.sibling}}function Ut(e,t,l){for(l=(t.subtreeFlags&8772)!==0?l:l&-2,t=t.child;t!==null;){var n=t.alternate,a=e,i=t,u=i.flags,c=(l&1)!==0;switch(i.tag){case 0:case 11:case 15:Ut(a,i,l),Xa(4,i);break;case 1:if(Ut(a,i,l),n=i,a=n.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(g){me(n,n.return,g)}if(n=i,a=n.updateQueue,a!==null){var o=n.stateNode;try{var _=a.shared.hiddenCallbacks;if(_!==null)for(a.shared.hiddenCallbacks=null,a=0;a<_.length;a++)cr(_[a],o)}catch(g){me(n,n.return,g)}}c&&u&64&&gd(i),Kt(i,i.return);break;case 27:(l&2)!==0&&Td(i);case 5:i.tag!==5&&i.tag!==27||bd(i),Ut(a,i,l),c&&n===null&&u&4&&Ss(i),Kt(i,i.return);break;case 6:bd(i);break;case 26:o=i.stateNode,i.memoizedState!==null||o===null||He||No(li(o.ownerDocument),i.type,o),Ut(a,i,l),c&&n===null&&u&4&&Ss(i),Kt(i,i.return);break;case 12:Ut(a,i,l);break;case 31:Ut(a,i,l),c&&u&4&&wd(a,i);break;case 13:Ut(a,i,l),c&&u&4&&Ud(a,i);break;case 22:i.memoizedState===null&&Ut(a,i,l),Kt(i,i.return);break;case 30:Ut(a,i,l),Kt(i,i.return);break;case 7:Kt(i,i.return);default:Ut(a,i,l)}t=t.sibling}}function Hs(e,t){var l=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==l&&(e!=null&&e.refCount++,l!=null&&Ma(l))}function Bs(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ma(e))}function jt(e,t,l,n){var a=(l&335544064)===l;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)Yd(e,t,l,n),t=t.sibling;else a&&zd(t)}function Yd(e,t,l,n){var a=(l&335544064)===l;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&mu(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:jt(e,t,l,n),i&2048&&Xa(9,t);break;case 1:jt(e,t,l,n);break;case 3:jt(e,t,l,n),a&&ws&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&Ma(i)));break;case 12:if(i&2048){jt(e,t,l,n),i=t.stateNode;try{var u=t.memoizedProps,c=u.id,o=u.onPostCommit;typeof o=="function"&&o(c,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(_){me(t,t.return,_)}}else jt(e,t,l,n);break;case 31:jt(e,t,l,n);break;case 13:jt(e,t,l,n);break;case 23:break;case 22:u=t.stateNode,c=t.alternate,t.memoizedState!==null?(a&&c!==null&&c.memoizedState===null&&mu(c),u._visibility&2?jt(e,t,l,n):Ja(e,t)):(a&&c!==null&&c.memoizedState!==null&&mu(t),u._visibility&2?jt(e,t,l,n):(u._visibility|=2,$n(e,t,l,n,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Hs(c,t);break;case 24:jt(e,t,l,n),i&2048&&Bs(t.alternate,t);break;case 30:a&&(i=t.alternate,i!==null&&(Ft(i.child,!0),Ft(t.child,!0))),jt(e,t,l,n);break;default:jt(e,t,l,n)}}function $n(e,t,l,n,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,c=l,o=n,_=u.flags;switch(u.tag){case 0:case 11:case 15:$n(i,u,c,o,a),Xa(8,u);break;case 23:break;case 22:var g=u.stateNode;u.memoizedState!==null?g._visibility&2?$n(i,u,c,o,a):Ja(i,u):(g._visibility|=2,$n(i,u,c,o,a)),a&&_&2048&&Hs(u.alternate,u);break;case 24:$n(i,u,c,o,a),a&&_&2048&&Bs(u.alternate,u);break;default:$n(i,u,c,o,a)}t=t.sibling}}function Ja(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var l=e,n=t,a=n.flags;switch(n.tag){case 22:Ja(l,n),a&2048&&Hs(n.alternate,n);break;case 24:Ja(l,n),a&2048&&Bs(n.alternate,n);break;default:Ja(l,n)}t=t.sibling}}var yn=8192;function vn(e,t,l){if(e.subtreeFlags&yn)for(e=e.child;e!==null;)Ld(e,t,l),e=e.sibling}function Ld(e,t,l){switch(e.tag){case 26:vn(e,t,l),e.flags&yn&&(e.memoizedState!==null?_p(l,wt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Jm(l,e)));break;case 5:vn(e,t,l),e.flags&yn&&(e=e.stateNode,(t&335544128)===t&&Jm(l,e));break;case 3:case 4:var n=wt;wt=li(e.stateNode.containerInfo),vn(e,t,l),wt=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=yn,yn=16777216,vn(e,t,l),yn=n):vn(e,t,l));break;case 30:if((e.flags&yn)!==0&&(n=e.memoizedProps.name,n!=null&&n!=="auto")){var a=e.stateNode;a.paired=null,pt===null&&(pt=new Map),pt.set(n,a)}vn(e,t,l);break;default:vn(e,t,l)}}function Gd(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Fa(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var n=t[l];Be=n,Vd(n,e)}Gd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Qd(e),e=e.sibling}function Qd(e){switch(e.tag){case 0:case 11:case 15:Fa(e),e.flags&2048&&wl(9,e,e.return);break;case 3:Fa(e);break;case 12:Fa(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,yu(e)):Fa(e);break;default:Fa(e)}}function yu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var n=t[l];Be=n,Vd(n,e)}Gd(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:wl(8,t,t.return),yu(t);break;case 22:l=t.stateNode,l._visibility&2&&(l._visibility&=-3,yu(t));break;default:yu(t)}e=e.sibling}}function Vd(e,t){for(;Be!==null;){var l=Be;switch(l.tag){case 0:case 11:case 15:wl(8,l,t);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var n=l.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Ma(l.memoizedState.cache)}if(n=l.child,n!==null)n.return=l,Be=n;else e:for(l=e;Be!==null;){n=Be;var a=n.sibling,i=n.return;if(Dd(n),n===l){Be=null;break e}if(a!==null){a.return=i,Be=a;break e}Be=i}}}var r1={getCacheForType:function(e){var t=Ge(je),l=t.data.get(e);return l===void 0&&(l=e(),t.data.set(e,l)),l},cacheSignal:function(){return Ge(je).controller.signal}},d1=typeof WeakMap=="function"?WeakMap:Map,oe=0,ye=null,W=null,P=0,de=0,_t=null,Rl=!1,Wn=!1,Ys=!1,_l=0,ke=0,Hl=0,gn=0,vu=0,yt=0,In=0,$a=null,nt=null,Ls=!1,gu=0,Xd=0,xu=1/0,bu=null,Bl=null,Te=0,Rt=null,xn=null,Pt=0,Gs=0,Qs=null,Zd=null,Pn=null,ea=null,ta=null,Wa=0,Nu=null;function vt(){return(oe&2)!==0&&P!==0?P&-P:C.T!==null?Ps():Jo()}function Kd(){if(yt===0)if((P&536870912)===0||J){var e=_i;_i<<=1,(_i&3932160)===0&&(_i=262144),yt=e}else yt=536870912;return e=Qe.current,e!==null&&(e.flags|=32),yt}function la(e,t){if(t!=null){var l=e.stateNode,n=l.ref;n===null&&(n=l.ref=Em(ul(e.memoizedProps,l))),ea===null&&(ea=[]),ea.push(t.bind(null,n))}}function at(e,t,l){(e===ye&&(de===2||de===9)||e.cancelPendingCommit!==null)&&(na(e,0),Yl(e,P,yt,!1)),va(e,l),((oe&2)===0||e!==ye)&&(e===ye&&((oe&2)===0&&(gn|=l),ke===4&&Yl(e,P,yt,!1)),el(e))}function Jd(e,t,l){if((oe&6)!==0)throw Error(d(327));var n=!l&&(t&127)===0&&(t&e.expiredLanes)===0||ya(e,t),a=n?p1(e,t):Xs(e,t,!0),i=n;do{if(a===0){Wn&&!n&&Yl(e,t,0,!1);break}else{if(l=e.current.alternate,i&&!m1(l)){a=Xs(e,t,!1),i=!1;continue}if(a===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var c=e;a=$a;var o=c.current.memoizedState.isDehydrated;if(o&&(na(c,u).flags|=256),u=Xs(c,u,!1),u!==2&&u!==6){if(Ys&&!o){c.errorRecoveryDisabledLanes|=i,gn|=i,a=4;break e}i=nt,nt=a,i!==null&&(nt===null?nt=i:nt.push.apply(nt,i))}a=u}if(i=!1,a!==2)continue}}if(a===1){na(e,0),Yl(e,t,0,!0);break}e:{switch(n=e,i=a,i){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Yl(n,t,yt,!Rl);break e;case 2:nt=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(a=gu+300-ot(),10<a)){if(Yl(n,t,yt,!Rl),vi(n,0,!0)!==0)break e;Pt=t,n.timeoutHandle=fo(Fd.bind(null,n,l,nt,bu,Ls,t,yt,gn,In,Rl,i,"Throttled",-0,0),a);break e}Fd(n,l,nt,bu,Ls,t,yt,gn,In,Rl,i,null,-0,0)}}break}while(!0);el(e)}function Fd(e,t,l,n,a,i,u,c,o,_,g,N,h,v){e.timeoutHandle=-1;var E=t.subtreeFlags,D=(i&335544064)===i;if(N=null,(D||E&8192||(E&16785408)===16785408)&&(N={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vt},pt=null,Ld(t,i,N),D&&(E=N,D=e.containerInfo,D=(D.nodeType===9?D:D.ownerDocument).__reactViewTransition,D!=null&&(E.count++,E.waitingForViewTransition=!0,E=ii.bind(E),D.finished.then(E,E))),E=(i&62914560)===i?gu-ot():(i&4194048)===i?Xd-ot():0,E=yp(N,E),E!==null)){Pt=i,e.cancelPendingCommit=E(nm.bind(null,e,t,i,l,n,a,u,c,o,_,g,N,null,h,v)),Yl(e,i,u,!_);return}nm(e,t,i,l,n,a,u,c,o,_,g,N)}function m1(e){for(var t=e;;){var l=t.tag;if((l===0||l===11||l===15)&&t.flags&16384&&(l=t.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var n=0;n<l.length;n++){var a=l[n],i=a.getSnapshot;a=a.value;try{if(!mt(i(),a))return!1}catch{return!1}}if(l=t.child,t.subtreeFlags&16384&&l!==null)l.return=t,t=l;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Yl(e,t,l,n){t=Qo(e,t),t&=~vu,t&=~gn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var a=t;0<a;){var i=31-rt(a),u=1<<i;n[i]=-1,a&=~u}l!==0&&Xo(e,l,t)}function Tu(){return(oe&6)===0?(Ia(0),!1):!0}function Vs(){if(W!==null){if(de===0)var e=W.return;else e=W,fl=cn=null,Ic(e),Qn=null,wa=0,e=W;for(;e!==null;)vd(e.alternate,e),e=e.return;W=null}}function na(e,t){var l=e.timeoutHandle;return l!==-1&&(e.timeoutHandle=-1,R1(l)),l=e.cancelPendingCommit,l!==null&&(e.cancelPendingCommit=null,l()),Pt=0,Vs(),ye=e,W=l=sl(e.current,null),P=t,de=0,_t=null,Rl=!1,Wn=ya(e,t),Ys=!1,In=yt=vu=gn=Hl=ke=0,nt=$a=null,Ls=!1,_l=Qo(e,t),qi(),l}function $d(e,t){X=null,C.H=lu,t===Gn||t===Gi?(t=nr(),de=3):t===Bc?(t=nr(),de=4):de=t===ms?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,_t=t,W===null&&(ke=1,nu(e,St(t,e.current)))}function Wd(){var e=Qe.current;return e===null?!0:(P&4194048)===P?Je===null:(P&62914560)===P||(P&536870912)!==0?e===Je:!1}function Id(){var e=C.H;return C.H=lu,e===null?lu:e}function Pd(){var e=C.A;return C.A=r1,e}function Ou(){ke=4,Rl||(P&4194048)!==P&&Qe.current!==null||(Wn=!0),(Hl&134217727)===0&&(gn&134217727)===0||ye===null||Yl(ye,P,yt,!1)}function Xs(e,t,l){var n=oe;oe|=2;var a=Id(),i=Pd();(ye!==e||P!==t)&&(bu=null,na(e,t)),t=!1;var u=ke;e:do try{if(de!==0&&W!==null){var c=W,o=_t;switch(de){case 8:Vs(),u=6;break e;case 3:case 2:case 9:case 6:Qe.current===null&&(t=!0);var _=de;if(de=0,_t=null,aa(e,c,o,_),l&&Wn){u=0;break e}break;default:_=de,de=0,_t=null,aa(e,c,o,_)}}h1(),u=ke;break}catch(g){$d(e,g)}while(!0);return t&&e.shellSuspendCounter++,fl=cn=null,oe=n,C.H=a,C.A=i,W===null&&(ye=null,P=0,qi()),u}function h1(){for(;W!==null;)em(W)}function p1(e,t){var l=oe;oe|=2;var n=Id(),a=Pd();ye!==e||P!==t?(bu=null,xu=ot()+500,na(e,t)):Wn=ya(e,t);e:do try{if(de!==0&&W!==null){t=W;var i=_t;t:switch(de){case 1:de=0,_t=null,aa(e,t,i,1);break;case 2:case 9:if(tr(i)){de=0,_t=null,tm(t);break}t=function(){de!==2&&de!==9||ye!==e||(de=7),el(e)},i.then(t,t);break e;case 3:de=7;break e;case 4:de=5;break e;case 7:tr(i)?(de=0,_t=null,tm(t)):(de=0,_t=null,aa(e,t,i,7));break;case 5:var u=null;switch(W.tag){case 26:u=W.memoizedState;case 5:case 27:var c=W;if(u?Zm(u):c.stateNode.complete){de=0,_t=null;var o=c.sibling;if(o!==null)W=o;else{var _=c.return;_!==null?(W=_,Su(_)):W=null}break t}}de=0,_t=null,aa(e,t,i,5);break;case 6:de=0,_t=null,aa(e,t,i,6);break;case 8:Vs(),ke=6;break e;default:throw Error(d(462))}}_1();break}catch(g){$d(e,g)}while(!0);return fl=cn=null,C.H=n,C.A=a,oe=l,W!==null?0:(ye=null,P=0,qi(),ke)}function _1(){for(;W!==null&&!Dh();)em(W)}function em(e){var t=_d(e.alternate,e,_l);e.memoizedProps=e.pendingProps,t===null?Su(e):W=t}function tm(e){var t=e,l=t.alternate;switch(t.tag){case 15:case 0:t=od(l,t,t.pendingProps,t.type,void 0,P);break;case 11:t=od(l,t,t.pendingProps,t.type.render,t.ref,P);break;case 5:Ic(t);var n=t;n===Re&&(J?(Ri(n),n.tag===5&&n.stateNode!=null&&(ge=n.stateNode)):(Ri(n),J=!0));default:vd(l,t),t=W=Vf(t,_l),t=_d(l,t,_l)}e.memoizedProps=e.pendingProps,t===null?Su(e):W=t}function aa(e,t,l,n){fl=cn=null,Ic(t),Qn=null,wa=0;var a=t.return;try{if(n1(e,a,t,l,P)){ke=1,nu(e,St(l,e.current)),W=null;return}}catch(i){if(a!==null)throw W=a,i;ke=1,nu(e,St(l,e.current)),W=null;return}t.flags&32768?(J||n===1?e=!0:Wn||(P&536870912)!==0?e=!1:(Rl=e=!0,(n===2||n===9||n===3||n===6)&&(n=Qe.current,n!==null&&n.tag===13&&(n.flags|=16384))),lm(t,e)):Su(t)}function Su(e){var t=e;do{if((t.flags&32768)!==0){lm(t,Rl);return}e=t.return;var l=c1(t.alternate,t,_l);if(l!==null){W=l;return}if(t=t.sibling,t!==null){W=t;return}W=t=e}while(t!==null);ke===0&&(ke=5)}function lm(e,t){do{var l=s1(e.alternate,e);if(l!==null){l.flags&=32767,W=l;return}if(l=e.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!t&&(e=e.sibling,e!==null)){W=e;return}W=e=l}while(e!==null);ke=6,W=null}function nm(e,t,l,n,a,i,u,c,o,_,g,N){e.cancelPendingCommit=null;do ku();while(Te!==0);if((oe&6)!==0)throw Error(d(327));if(t!==null){if(t===e.current)throw Error(d(177));e===ye&&(W=ye=null,P=0),xn=t,Rt=e,Pt=l,Qs=a,Zd=n,y1(e,t,l,u,c,o,N)}}function y1(e,t,l,n,a,i,u){var c=t.lanes|t.childLanes;if(Gs=c,c|=kc,Qh(e,l,c,n,a,i),ea=null,(l&335544064)===l?(ta=X0(e),n=10262):(ta=null,n=10256),(t.subtreeFlags&n)!==0||(t.flags&n)!==0?(e.callbackNode=null,e.callbackPriority=0,T1(hi,function(){return Fs(),null})):(e.callbackNode=null,e.callbackPriority=0),ru=!1,n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=C.T,C.T=null,a=Q.p,Q.p=2,i=oe,oe|=4;try{o1(e,t,l)}finally{oe=i,Q.p=a,C.T=n}}Te=1,ru?Pn=Q1(u,e.containerInfo,ta,Zs,Ks,g1,Js,Fs,v1):(Zs(),Ks(),Js())}function v1(e){if(Te!==0){var t=Rt.onRecoverableError;t(e,{componentStack:null})}}function g1(){Te===3&&(Te=0,Bd(xn,Rt),Te=4)}function Zs(){if(Te===1){Te=0;var e=Rt,t=xn,l=Pt,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=C.T,C.T=null;var a=Q.p;Q.p=2;var i=oe;oe|=4;try{Ka=hu=!1,Rd(t,e,l),l=co;var u=Cf(e.containerInfo),c=l.focusedElem,o=l.selectionRange;if(u!==c&&c&&c.ownerDocument&&Df(c.ownerDocument.documentElement,c)){if(o!==null&&bc(c)){var _=o.start,g=o.end;if(g===void 0&&(g=_),"selectionStart"in c)c.selectionStart=_,c.selectionEnd=Math.min(g,c.value.length);else{var N=c.ownerDocument||document,h=N&&N.defaultView||window;if(h.getSelection){var v=h.getSelection(),E=c.textContent.length,D=Math.min(o.start,E),Z=o.end===void 0?D:Math.min(o.end,E);!v.extend&&D>Z&&(u=Z,Z=D,D=u);var p=Mf(c,D),r=Mf(c,Z);if(p&&r&&(v.rangeCount!==1||v.anchorNode!==p.node||v.anchorOffset!==p.offset||v.focusNode!==r.node||v.focusOffset!==r.offset)){var y=N.createRange();y.setStart(p.node,p.offset),v.removeAllRanges(),D>Z?(v.addRange(y),v.extend(r.node,r.offset)):(y.setEnd(r.node,r.offset),v.addRange(y))}}}}for(N=[],v=c;v=v.parentNode;)v.nodeType===1&&N.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<N.length;c++){var b=N[c];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}da=!!uo,co=uo=null}finally{oe=i,Q.p=a,C.T=n}}e.current=t,Te=2}}function Ks(){if(Te===2){Te=0;var e=Rt,t=xn,l=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||l){l=C.T,C.T=null;var n=Q.p;Q.p=2;var a=oe;oe|=4;try{qd(e,t.alternate,t)}finally{oe=a,Q.p=n,C.T=l}}Te=3}}function Js(){if(Te===4||Te===3){Te=0;var e=Pn;Pn=null,Ch();var t=Rt,l=xn,n=Pt,a=Zd,i=(n&335544064)===n?10262:10256;if((l.subtreeFlags&i)!==0||(l.flags&i)!==0?Te=5:(Te=0,xn=Rt=null,am(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(Bl=null),nc(n),l=l.stateNode,ft&&typeof ft.onCommitFiberRoot=="function")try{ft.onCommitFiberRoot(_a,l,void 0,(l.current.flags&128)===128)}catch{}if(a!==null){l=C.T,i=Q.p,Q.p=2,C.T=null;try{for(var u=t.onRecoverableError,c=0;c<a.length;c++){var o=a[c];u(o.value,{componentStack:o.stack})}}finally{C.T=l,Q.p=i}}if(a=ea,u=ta,ta=null,a!==null&&(ea=null,u===null&&(u=[]),e!==null))for(o=0;o<a.length;o++)l=(0,a[o])(u),l!==void 0&&e.finished.finally(l);(Pt&3)!==0&&ku(),el(t),i=t.pendingLanes,(n&261930)!==0&&(i&42)!==0?t===Nu?Wa++:(Wa=0,Nu=t):(Wa=0,Nu=null),Ia(0)}}function am(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ma(t)))}function ku(){return Pn!==null&&(Pn.skipTransition(),Pn=null),Zs(),Ks(),Js(),Fs()}function Fs(){if(Te!==5)return!1;var e=Rt,t=Gs;Gs=0;var l=nc(Pt),n=C.T,a=Q.p;try{Q.p=32>l?32:l,C.T=null,l=Qs,Qs=null;var i=Rt,u=Pt;if(Te=0,xn=Rt=null,Pt=0,(oe&6)!==0)throw Error(d(331));var c=oe;if(oe|=4,Qd(i.current),Yd(i,i.current,u,l),oe=c,Ia(0,!1),ft&&typeof ft.onPostCommitFiberRoot=="function")try{ft.onPostCommitFiberRoot(_a,i)}catch{}return!0}finally{Q.p=a,C.T=n,am(e,t)}}function im(e,t,l){t=St(l,t),t=ds(e.stateNode,t,2),e=ql(e,t,2),e!==null&&(va(e,2),el(e))}function me(e,t,l){if(e.tag===3)im(e,e,l);else for(;t!==null;){if(t.tag===3){im(t,e,l);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Bl===null||!Bl.has(n))){e=St(l,e),l=td(2),n=ql(t,l,2),n!==null&&(ld(l,n,t,e),va(n,2),el(n));break}}t=t.return}}function $s(e,t,l){var n=e.pingCache;if(n===null){n=e.pingCache=new d1;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(l)||(Ys=!0,a.add(l),e=x1.bind(null,e,t,l),t.then(e,e))}function x1(e,t,l){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&l,e.warmLanes&=~l,ye===e&&(P&l)===l&&((ke===4||ke===3&&(P&62914560)===P&&300>ot()-gu)&&(oe&2)===0?na(e,0):vu|=l,In===P&&(In=0)),el(e)}function um(e,t){t===0&&(t=Vo()),e=nn(e,t),e!==null&&(va(e,t),el(e))}function b1(e){var t=e.memoizedState,l=0;t!==null&&(l=t.retryLane),um(e,l)}function N1(e,t){var l=0;switch(e.tag){case 31:case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(l=a.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(d(314))}n!==null&&n.delete(t),um(e,l)}function T1(e,t){return Pu(e,t)}var ia=null,ua=null,Ws=!1,Eu=!1,Is=!1,Ll=0;function el(e){e!==ua&&e.next===null&&(ua===null?ia=ua=e:ua=ua.next=e),Eu=!0,Ws||(Ws=!0,S1())}function Ia(e,t){if(!Is&&Eu){Is=!0;do for(var l=!1,n=ia;n!==null;){if(e!==0){var a=n.pendingLanes;if(a===0)var i=0;else{var u=n.suspendedLanes,c=n.pingedLanes;i=(1<<31-rt(42|e)+1)-1,i&=a&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(l=!0,fm(n,i))}else i=P,i=vi(n,n===ye?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||ya(n,i)||(l=!0,fm(n,i));n=n.next}while(l);Is=!1}}function O1(){cm()}function cm(){Eu=Ws=!1;var e=0;Ll!==0&&U1()&&(e=Ll);for(var t=ot(),l=null,n=ia;n!==null;){var a=n.next,i=sm(n,t);i===0?(n.next=null,l===null?ia=a:l.next=a,a===null&&(ua=l)):(l=n,(e!==0||(i&3)!==0)&&(Eu=!0)),n=a}Te!==0&&Te!==5||Ia(e),Ll!==0&&(Ll=0)}function sm(e,t){for(var l=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-rt(i),c=1<<u,o=a[u];o===-1?((c&l)===0||(c&n)!==0)&&(a[u]=Gh(c,t)):o<=t&&(e.expiredLanes|=c),i&=~c}if(t=ye,l=P,l=vi(e,e===t?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,l===0||e===t&&(de===2||de===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&ec(n),e.callbackNode=null,e.callbackPriority=0;if((l&3)===0||ya(e,l)){if(t=l&-l,t===e.callbackPriority)return t;switch(n!==null&&ec(n),nc(l)){case 2:case 8:l=Lo;break;case 32:l=hi;break;case 268435456:l=Go;break;default:l=hi}return n=om.bind(null,e),l=Pu(l,n),e.callbackPriority=t,e.callbackNode=l,t}return n!==null&&n!==null&&ec(n),e.callbackPriority=2,e.callbackNode=null,2}function om(e,t){if(Te!==0&&Te!==5)return e.callbackNode=null,e.callbackPriority=0,null;var l=e.callbackNode;if(ku()&&e.callbackNode!==l)return null;var n=P;return n=vi(e,e===ye?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Jd(e,n,t),sm(e,ot()),e.callbackNode!=null&&e.callbackNode===l?om.bind(null,e):null)}function fm(e,t){if(ku())return null;Jd(e,t,!0)}function S1(){H1(function(){(oe&6)!==0?Pu(Yo,O1):cm()})}function Ps(){if(Ll===0){var e=fn;e===0&&(e=pi,pi<<=1,(pi&261888)===0&&(pi=256)),Ll=e}return Ll}function rm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ti(e)}function k1(e,t,l,n,a){if(t==="submit"&&l&&l.stateNode===a){var i=rm((a[Pe]||null).action),u=n.submitter;u&&(t=(t=u[Pe]||null)?rm(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var c=new Ei("action","action",null,n,a);e.push({event:c,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Ll!==0){var o=new FormData(a,u);cs(l,{pending:!0,data:o,method:a.method,action:i},null,o)}}else typeof i=="function"&&(c.preventDefault(),o=new FormData(a,u),cs(l,{pending:!0,data:o,method:a.method,action:i},i,o))},currentTarget:a}]})}}for(var eo=0;eo<Sc.length;eo++){var to=Sc[eo],E1=to.toLowerCase(),z1=to[0].toUpperCase()+to.slice(1);Dt(E1,"on"+z1)}Dt(Rf,"onAnimationEnd"),Dt(Hf,"onAnimationIteration"),Dt(Bf,"onAnimationStart"),Dt("dblclick","onDoubleClick"),Dt("focusin","onFocus"),Dt("focusout","onBlur"),Dt(R0,"onTransitionRun"),Dt(H0,"onTransitionStart"),Dt(B0,"onTransitionCancel"),Dt(Yf,"onTransitionEnd"),zn("onMouseEnter",["mouseout","mouseover"]),zn("onMouseLeave",["mouseout","mouseover"]),zn("onPointerEnter",["pointerout","pointerover"]),zn("onPointerLeave",["pointerout","pointerover"]),en("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),en("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),en("onBeforeInput",["compositionend","keypress","textInput","paste"]),en("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),en("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),en("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),j1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pa));function dm(e,t){t=(t&4)!==0;for(var l=0;l<e.length;l++){var n=e[l],a=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var u=n.length-1;0<=u;u--){var c=n[u],o=c.instance,_=c.currentTarget;if(c=c.listener,o!==i&&a.isPropagationStopped())break e;i=c,a.currentTarget=_;try{i(a)}catch(g){Ai(g)}a.currentTarget=null,i=o}else for(u=0;u<n.length;u++){if(c=n[u],o=c.instance,_=c.currentTarget,c=c.listener,o!==i&&a.isPropagationStopped())break e;i=c,a.currentTarget=_;try{i(a)}catch(g){Ai(g)}a.currentTarget=null,i=o}}}}function I(e,t){var l=t[$o];l===void 0&&(l=t[$o]=new Set);var n=e+"__bubble";l.has(n)||(mm(t,e,2,!1),l.add(n))}function lo(e,t,l){var n=0;t&&(n|=4),mm(l,e,n,t)}var zu="_reactListening"+Math.random().toString(36).slice(2);function no(e){if(!e[zu]){e[zu]=!0,Po.forEach(function(l){l!=="selectionchange"&&(j1.has(l)||lo(l,!1,e),lo(l,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[zu]||(t[zu]=!0,lo("selectionchange",!1,t))}}function mm(e,t,l,n){switch(lh(t)){case 2:var a=bp;break;case 8:a=Np;break;default:a=Oo}l=a.bind(null,t,l,e),a=void 0,!rc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,l,{capture:!0,passive:a}):e.addEventListener(t,l,!0):a!==void 0?e.addEventListener(t,l,{passive:a}):e.addEventListener(t,l,!1)}function ao(e,t,l,n,a){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var c=n.stateNode.containerInfo;if(c===a)break;if(u===4)for(u=n.return;u!==null;){var o=u.tag;if((o===3||o===4)&&u.stateNode.containerInfo===a)return;u=u.return}for(;c!==null;){if(u=Pl(c),u===null)return;if(o=u.tag,o===5||o===6||o===26||o===27){n=i=u;continue e}c=c.parentNode}}n=n.return}mf(function(){var _=i,g=oc(l),N=[];e:{var h=Lf.get(e);if(h!==void 0){var v=Ei,E=e;switch(e){case"keypress":if(Si(l)===0)break e;case"keydown":case"keyup":v=m0;break;case"focusin":E="focus",v=pc;break;case"focusout":E="blur",v=pc;break;case"beforeblur":case"afterblur":v=pc;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=_f;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=t0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=v0;break;case Rf:case Hf:case Bf:v=a0;break;case Yf:v=x0;break;case"scroll":case"scrollend":v=Ph;break;case"wheel":v=N0;break;case"copy":case"cut":case"paste":v=u0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=vf;break;case"submit":v=_0;break;case"toggle":case"beforetoggle":v=O0}var D=(t&4)!==0,Z=!D&&(e==="scroll"||e==="scrollend"),p=D?h!==null?h+"Capture":null:h;D=[];for(var r=_,y;r!==null;){var b=r;if(y=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||y===null||p===null||(b=ba(r,p),b!=null&&D.push(ei(r,b,y))),Z)break;r=r.return}0<D.length&&(h=new v(h,E,null,l,g),N.push({event:h,listeners:D}))}}if((t&7)===0){e:{if(v=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",v&&l!==sc&&(E=l.relatedTarget||l.fromElement)&&(Pl(E)||E[Sn]))break e;(h||v)&&(E=g.window===g?g:(v=g.ownerDocument)?v.defaultView||v.parentWindow:window,h?(v=l.relatedTarget||l.toElement,h=_,v=v?Pl(v):null,v!==null&&(Z=z(v),D=v.tag,v!==Z||D!==5&&D!==27&&D!==6)&&(v=null)):(h=null,v=_),h!==v&&(D=_f,b="onMouseLeave",p="onMouseEnter",r="mouse",(e==="pointerout"||e==="pointerover")&&(D=vf,b="onPointerLeave",p="onPointerEnter",r="pointer"),Z=h==null?E:xa(h),y=v==null?E:xa(v),E=new D(b,r+"leave",h,l,g),E.target=Z,E.relatedTarget=y,b=null,Pl(g)===_&&(D=new D(p,r+"enter",v,l,g),D.target=y,D.relatedTarget=Z,b=D),Z=b,D=h&&v?ct(h,v,A1):null,h!==null&&hm(N,E,h,D,!1),v!==null&&Z!==null&&hm(N,Z,v,D,!0)))}e:{if(h=_?xa(_):window,v=h.nodeName&&h.nodeName.toLowerCase(),v==="select"||v==="input"&&h.type==="file")var q=kf;else if(Of(h))if(Ef)q=C0;else{q=M0;var ee=q0}else v=h.nodeName,!v||v.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?_&&cc(_.elementType)&&(q=kf):q=D0;if(q&&(q=q(e,_))){Sf(N,q,l,g);break e}ee&&ee(e,h,_)}switch(ee=_?xa(_):window,e){case"focusin":(Of(ee)||ee.contentEditable==="true")&&(Cn=ee,Nc=_,ja=null);break;case"focusout":ja=Nc=Cn=null;break;case"mousedown":Tc=!0;break;case"contextmenu":case"mouseup":case"dragend":Tc=!1,wf(N,l,g);break;case"selectionchange":if(U0)break;case"keydown":case"keyup":wf(N,l,g)}var w;if(yc)e:{switch(e){case"compositionstart":var Y="onCompositionStart";break e;case"compositionend":Y="onCompositionEnd";break e;case"compositionupdate":Y="onCompositionUpdate";break e}Y=void 0}else Dn?Nf(e,l)&&(Y="onCompositionEnd"):e==="keydown"&&l.keyCode===229&&(Y="onCompositionStart");Y&&(gf&&l.locale!=="ko"&&(Dn||Y!=="onCompositionStart"?Y==="onCompositionEnd"&&Dn&&(w=hf()):(Nl=g,dc="value"in Nl?Nl.value:Nl.textContent,Dn=!0)),ee=ju(_,Y),0<ee.length&&(Y=new yf(Y,e,null,l,g),N.push({event:Y,listeners:ee}),w?Y.data=w:(w=Tf(l),w!==null&&(Y.data=w)))),(w=k0?E0(e,l):z0(e,l))&&(Y=ju(_,"onBeforeInput"),0<Y.length&&(ee=new yf("onBeforeInput","beforeinput",null,l,g),N.push({event:ee,listeners:Y}),ee.data=w)),k1(N,e,_,l,g)}dm(N,t)})}function ei(e,t,l){return{instance:e,listener:t,currentTarget:l}}function ju(e,t){for(var l=t+"Capture",n=[];e!==null;){var a=e,i=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||i===null||(a=ba(e,l),a!=null&&n.unshift(ei(e,a,i)),a=ba(e,t),a!=null&&n.push(ei(e,a,i))),e.tag===3)return n;e=e.return}return[]}function A1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function hm(e,t,l,n,a){for(var i=t._reactName,u=[];l!==null&&l!==n;){var c=l,o=c.alternate,_=c.stateNode;if(c=c.tag,o!==null&&o===n)break;c!==5&&c!==26&&c!==27||_===null||(o=_,a?(_=ba(l,i),_!=null&&u.unshift(ei(l,_,o))):a||(_=ba(l,i),_!=null&&u.push(ei(l,_,o)))),l=l.return}u.length!==0&&e.push({event:t,listeners:u})}var q1=/\r\n?/g,M1=/\u0000|\uFFFD/g;function pm(e){return(typeof e=="string"?e:""+e).replace(q1,`
`).replace(M1,"")}function _m(e,t){return t=pm(t),pm(e)===t}function he(e,t,l,n,a,i){switch(l){case"children":if(typeof n=="string")t==="body"||t==="textarea"&&n===""||An(e,n);else if(typeof n=="number"||typeof n=="bigint")t!=="body"&&An(e,""+n);else return;break;case"className":Ni(e,"class",n);break;case"tabIndex":Ni(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Ni(e,l,n);break;case"style":rf(e,n,i);return;case"data":if(t!=="object"){Ni(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||l!=="href")){e.removeAttribute(l);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(l);break}n=Ti(n),e.setAttribute(l,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(l==="formAction"?(t!=="input"&&he(e,t,"name",a.name,a,null),he(e,t,"formEncType",a.formEncType,a,null),he(e,t,"formMethod",a.formMethod,a,null),he(e,t,"formTarget",a.formTarget,a,null)):(he(e,t,"encType",a.encType,a,null),he(e,t,"method",a.method,a,null),he(e,t,"target",a.target,a,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(l);break}n=Ti(n),e.setAttribute(l,n);break;case"onClick":n!=null&&(e.onclick=Vt);return;case"onScroll":n!=null&&I("scroll",e);return;case"onScrollEnd":n!=null&&I("scrollend",e);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(l=n.__html,l!=null){if(a.children!=null)throw Error(d(60));(i!=null?i.__html:void 0)!==l&&(e.innerHTML=l)}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}l=Ti(n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(l,n):e.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(l,""):e.removeAttribute(l);break;case"capture":case"download":n===!0?e.setAttribute(l,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(l,n):e.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(l,n):e.removeAttribute(l);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(l):e.setAttribute(l,n);break;case"popover":I("beforetoggle",e),I("toggle",e),bi(e,"popover",n);break;case"xlinkActuate":al(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":al(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":al(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":al(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":al(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":al(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":al(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":al(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":al(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":bi(e,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")l=Wh.get(l)||l,bi(e,l,n);else return}ie=!0}function io(e,t,l,n,a,i){switch(l){case"style":rf(e,n,i);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(l=n.__html,l!=null){if(a.children!=null)throw Error(d(60));(i!=null?i.__html:void 0)!==l&&(e.innerHTML=l)}}break;case"children":if(typeof n=="string")An(e,n);else if(typeof n=="number"||typeof n=="bigint")An(e,""+n);else return;break;case"onScroll":n!=null&&I("scroll",e);return;case"onScrollEnd":n!=null&&I("scrollend",e);return;case"onClick":n!=null&&(e.onclick=Vt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ef.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(a=l.endsWith("Capture"),i=l.slice(2,a?l.length-7:void 0),t=e[Pe]||null,t=t!=null?t[l]:null,typeof t=="function"&&e.removeEventListener(i,t,a),typeof n=="function")){typeof t!="function"&&t!==null&&(l in e?e[l]=null:e.hasAttribute(l)&&e.removeAttribute(l)),e.addEventListener(i,n,a);break e}ie=!0,l in e?e[l]=n:n===!0?e.setAttribute(l,""):bi(e,l,n)}return}ie=!0}function Ze(e,t,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":I("error",e),I("load",e);var n=!1,a=!1,i;for(i in l)if(l.hasOwnProperty(i)){var u=l[i];if(u!=null)switch(i){case"src":n=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:he(e,t,i,u,l,null)}}a&&he(e,t,"srcSet",l.srcSet,l,null),n&&he(e,t,"src",l.src,l,null);return;case"input":I("invalid",e);var c=i=u=a=null,o=null,_=null;for(n in l)if(l.hasOwnProperty(n)){var g=l[n];if(g!=null)switch(n){case"name":a=g;break;case"type":u=g;break;case"checked":o=g;break;case"defaultChecked":_=g;break;case"value":i=g;break;case"defaultValue":c=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(d(137,t));break;default:he(e,t,n,g,l,null)}}cf(e,i,c,o,_,u,a,!1);return;case"select":I("invalid",e),n=u=i=null;for(a in l)if(l.hasOwnProperty(a)&&(c=l[a],c!=null))switch(a){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":n=c;default:he(e,t,a,c,l,null)}t=i,l=u,e.multiple=!!n,t!=null?jn(e,!!n,t,!1):l!=null&&jn(e,!!n,l,!0);return;case"textarea":I("invalid",e),i=a=n=null;for(u in l)if(l.hasOwnProperty(u)&&(c=l[u],c!=null))switch(u){case"value":n=c;break;case"defaultValue":a=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(d(91));break;default:he(e,t,u,c,l,null)}of(e,n,a,i);return;case"option":for(o in l)if(l.hasOwnProperty(o)&&(n=l[o],n!=null))switch(o){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:he(e,t,o,n,l,null)}return;case"dialog":I("beforetoggle",e),I("toggle",e),I("cancel",e),I("close",e);break;case"iframe":case"object":I("load",e);break;case"video":case"audio":for(n=0;n<Pa.length;n++)I(Pa[n],e);break;case"image":I("error",e),I("load",e);break;case"details":I("toggle",e);break;case"embed":case"source":case"link":I("error",e),I("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(_ in l)if(l.hasOwnProperty(_)&&(n=l[_],n!=null))switch(_){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:he(e,t,_,n,l,null)}return;default:if(cc(t)){for(g in l)l.hasOwnProperty(g)&&(n=l[g],n!==void 0&&io(e,t,g,n,l,void 0));return}}for(c in l)l.hasOwnProperty(c)&&(n=l[c],n!=null&&he(e,t,c,n,l,null))}var D1={};function C1(e,t,l,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,i=null,u=null,c=null,o=null,_=null,g=null;for(v in l){var N=l[v];if(l.hasOwnProperty(v)&&N!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":o=N;default:n.hasOwnProperty(v)||he(e,t,v,null,n,N)}}for(var h in n){var v=n[h];if(N=l[h],n.hasOwnProperty(h)&&(v!=null||N!=null))switch(h){case"type":v!==N&&(ie=!0),i=v;break;case"name":v!==N&&(ie=!0),a=v;break;case"checked":v!==N&&(ie=!0),_=v;break;case"defaultChecked":v!==N&&(ie=!0),g=v;break;case"value":v!==N&&(ie=!0),u=v;break;case"defaultValue":v!==N&&(ie=!0),c=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(d(137,t));break;default:v!==N&&he(e,t,h,v,n,N)}}ic(e,u,c,o,_,g,i,a);return;case"select":v=u=c=h=null;for(i in l)if(o=l[i],l.hasOwnProperty(i)&&o!=null)switch(i){case"value":break;case"multiple":v=o;default:n.hasOwnProperty(i)||he(e,t,i,null,n,o)}for(a in n)if(i=n[a],o=l[a],n.hasOwnProperty(a)&&(i!=null||o!=null))switch(a){case"value":i!==o&&(ie=!0),h=i;break;case"defaultValue":i!==o&&(ie=!0),c=i;break;case"multiple":i!==o&&(ie=!0),u=i;default:i!==o&&he(e,t,a,i,n,o)}t=c,l=u,n=v,h!=null?jn(e,!!l,h,!1):!!n!=!!l&&(t!=null?jn(e,!!l,t,!0):jn(e,!!l,l?[]:"",!1));return;case"textarea":v=h=null;for(c in l)if(a=l[c],l.hasOwnProperty(c)&&a!=null&&!n.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:he(e,t,c,null,n,a)}for(u in n)if(a=n[u],i=l[u],n.hasOwnProperty(u)&&(a!=null||i!=null))switch(u){case"value":a!==i&&(ie=!0),h=a;break;case"defaultValue":a!==i&&(ie=!0),v=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(d(91));break;default:a!==i&&he(e,t,u,a,n,i)}sf(e,h,v);return;case"option":for(var E in l)if(h=l[E],l.hasOwnProperty(E)&&h!=null&&!n.hasOwnProperty(E))switch(E){case"selected":e.selected=!1;break;default:he(e,t,E,null,n,h)}for(o in n)if(h=n[o],v=l[o],n.hasOwnProperty(o)&&h!==v&&(h!=null||v!=null))switch(o){case"selected":h!==v&&(ie=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol";break;default:he(e,t,o,h,n,v)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var D in l)h=l[D],l.hasOwnProperty(D)&&h!=null&&!n.hasOwnProperty(D)&&he(e,t,D,null,n,h);for(_ in n)if(h=n[_],v=l[_],n.hasOwnProperty(_)&&h!==v&&(h!=null||v!=null))switch(_){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(d(137,t));break;default:he(e,t,_,h,n,v)}return;default:if(cc(t)){for(var Z in l)h=l[Z],l.hasOwnProperty(Z)&&h!==void 0&&!n.hasOwnProperty(Z)&&io(e,t,Z,void 0,n,h);for(g in n)h=n[g],v=l[g],!n.hasOwnProperty(g)||h===v||h===void 0&&v===void 0||io(e,t,g,h,n,v);return}}for(var p in l)h=l[p],l.hasOwnProperty(p)&&h!=null&&!n.hasOwnProperty(p)&&he(e,t,p,null,n,h);for(N in n)h=n[N],v=l[N],!n.hasOwnProperty(N)||h===v||h==null&&v==null||he(e,t,N,h,n,v)}function ym(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function w1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,l=performance.getEntriesByType("resource"),n=0;n<l.length;n++){var a=l[n],i=a.transferSize,u=a.initiatorType,c=a.duration;if(i&&c&&ym(u)){for(u=0,c=a.responseEnd,n+=1;n<l.length;n++){var o=l[n],_=o.startTime;if(_>c)break;var g=o.transferSize,N=o.initiatorType;g&&ym(N)&&(o=o.responseEnd,u+=g*(o<c?1:(c-_)/(o-_)))}if(--n,t+=8*(i+u)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var uo=null,co=null;function ti(e){return e.nodeType===9?e:e.ownerDocument}function vm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function gm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function xm(e,t,l,n){return l=ti(l).createElement(e),l[Le]=n,l[Pe]=t,Ze(l,e,t),Ue(l),l}function so(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var oo=null;function U1(){var e=window.event;return e&&e.type==="popstate"?e===oo?!1:(oo=e,!0):(oo=null,!1)}var fo=typeof setTimeout=="function"?setTimeout:void 0,R1=typeof clearTimeout=="function"?clearTimeout:void 0,bm=typeof Promise=="function"?Promise:void 0,Nm=typeof requestAnimationFrame=="function"?requestAnimationFrame:fo,H1=typeof queueMicrotask=="function"?queueMicrotask:typeof bm<"u"?function(e){return bm.resolve(null).then(e).catch(B1)}:fo;function B1(e){setTimeout(function(){throw e})}function Gl(e){return e==="head"}function Tm(e,t){var l=t,n=0;do{var a=l.nextSibling;if(e.removeChild(l),a&&a.nodeType===8)if(l=a.data,l==="/$"||l==="/&"){if(n===0){e.removeChild(a),ma(t);return}n--}else if(l==="$"||l==="$?"||l==="$~"||l==="$!"||l==="&")n++;else if(l==="html")go(e.ownerDocument.documentElement);else if(l==="head"){l=e.ownerDocument.head,go(l);for(var i=l.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[ga]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||l.removeChild(i),i=u}}else l==="body"&&go(e.ownerDocument.body);l=a}while(l);ma(t)}function Om(e,t){var l=e;e=0;do{var n=l.nextSibling;if(l.nodeType===1?t?(l._stashedDisplay=l.style.display,l.style.display="none"):(l.style.display=l._stashedDisplay||"",l.getAttribute("style")===""&&l.removeAttribute("style")):l.nodeType===3&&(t?(l._stashedText=l.nodeValue,l.nodeValue=""):l.nodeValue=l._stashedText||""),n&&n.nodeType===8)if(l=n.data,l==="/$"){if(e===0)break;e--}else l!=="$"&&l!=="$?"&&l!=="$~"&&l!=="$!"||e++;l=n}while(l)}function Sm(e,t,l){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,l!=null&&(e.style.viewTransitionClass=l),l=getComputedStyle(e),l.display==="inline"){if(t=e.getClientRects(),t.length===1)var n=1;else for(var a=n=0;a<t.length;a++){var i=t[a];0<i.width&&0<i.height&&n++}n===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+l.paddingTop,e.marginBottom="-"+l.paddingBottom)}}function km(e,t){e=e.style,t=t.style;var l=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=l==null||typeof l=="boolean"?"":(""+l).trim(),l=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=l==null||typeof l=="boolean"?"":(""+l).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(l=t.display,e.display=l==null||typeof l=="boolean"?"":l,l=t.margin,l!=null?e.margin=l:(l=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=l==null||typeof l=="boolean"?"":l,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Y1(e,t,l){return l=l.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=l.innerHeight&&e.left<=l.innerWidth}}function ro(e){var t=e.getBoundingClientRect(),l=getComputedStyle(e);return Y1(t,l,e)}function L1(e){return e.documentElement.clientHeight}function G1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Q1(e,t,l,n,a,i,u,c,o){var _=t.nodeType===9?t:t.ownerDocument;try{var g=_.startViewTransition({update:function(){var h=_.defaultView,v=h.navigation&&h.navigation.transition,E=_.fonts.status;n();var D=[];if(E==="loaded"&&(L1(_),_.fonts.status==="loading"&&D.push(_.fonts.ready)),E=D.length,e!==null)for(var Z=e.suspenseyImages,p=0,r=0;r<Z.length;r++){var y=Z[r];if(!y.complete){var b=y.getBoundingClientRect();if(0<b.bottom&&0<b.right&&b.top<h.innerHeight&&b.left<h.innerWidth){if(p+=Km(y),p>Mu){D.length=E;break}y=new Promise(G1.bind(y)),D.push(y)}}}if(0<D.length)return h=Promise.race([Promise.all(D),new Promise(function(q){return setTimeout(q,500)})]).then(a,a),(v?Promise.allSettled([v.finished,h]):h).then(i,i);if(a(),v)return v.finished.then(i,i);i()},types:l});_.__reactViewTransition=g;var N=[];return g.ready.then(function(){for(var h=_.documentElement.getAnimations({subtree:!0}),v=0;v<h.length;v++){var E=h[v],D=E.effect,Z=D.pseudoElement;if(Z!=null&&Z.startsWith("::view-transition")){N.push(E),E=D.getKeyframes();for(var p=Z=void 0,r=!0,y=0;y<E.length;y++){var b=E[y],q=b.width;if(Z===void 0)Z=q;else if(Z!==q){r=!1;break}if(q=b.height,p===void 0)p=q;else if(p!==q){r=!1;break}delete b.width,delete b.height,b.transform==="none"&&delete b.transform}r&&Z!==void 0&&p!==void 0&&(D.setKeyframes(E),r=getComputedStyle(D.target,D.pseudoElement),r.width!==Z||r.height!==p)&&(r=E[0],r.width=Z,r.height=p,r=E[E.length-1],r.width=Z,r.height=p,D.setKeyframes(E))}}u()},function(h){_.__reactViewTransition===g&&(_.__reactViewTransition=null);try{if(typeof h=="object"&&h!==null)switch(h.name){case"InvalidStateError":(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null)}h!==null&&o(h)}finally{n(),a(),u()}}),g.finished.finally(function(){for(var h=0;h<N.length;h++)N[h].cancel();_.__reactViewTransition===g&&(_.__reactViewTransition=null),c()}),g}catch{return n(),a(),u(),null}}function bn(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}bn.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:$({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},bn.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,l=e.getAnimations({subtree:!0}),n=[],a=0;a<l.length;a++){var i=l[a].effect;i!==null&&i.target===e&&i.pseudoElement===t&&n.push(l[a])}return n},bn.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Em(e){return{name:e,group:new bn("group",e),imagePair:new bn("image-pair",e),old:new bn("old",e),new:new bn("new",e)}}function gt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}gt.prototype.addEventListener=function(e,t,l){var n=null,a=null;if(!(l!=null&&typeof l!="boolean"&&(n=l.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(jm(i,e,t,l)===-1){var u=this,c=t;l!=null&&typeof l!="boolean"&&l.once===!0&&(c=function(o){u.removeEventListener(e,t,l),typeof t=="function"?t.call(this,o):t.handleEvent(o)}),n!==null&&(a=u.removeEventListener.bind(u,e,t,l),n.addEventListener("abort",a,{once:!0}),a=n.removeEventListener.bind(n,"abort",a)),n=ca(l),i.push({type:e,listener:t,optionsOrUseCapture:l,attachedListener:c,cleanup:a}),x(this._fragmentFiber.child,!1,V1,e,c,n)}this._eventListeners=i}};function V1(e,t,l,n){return ue(e).addEventListener(t,l,n),!1}gt.prototype.removeEventListener=function(e,t,l){var n=this._eventListeners;if(n!==null&&(t=jm(n,e,t,l),t!==-1)){var a=n[t];l=a.attachedListener;var i=a.cleanup;a=ca(a.optionsOrUseCapture),x(this._fragmentFiber.child,!1,X1,e,l,a),n.splice(t,1),i!==null&&i()}};function X1(e,t,l,n){return ue(e).removeEventListener(t,l,n),!1}function ca(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function jm(e,t,l,n){if(e.length===0)return-1;n=zm(n);for(var a=0;a<e.length;a++){var i=e[a];if(i.type===t&&i.listener===l&&zm(i.optionsOrUseCapture)===n)return a}return-1}gt.prototype.dispatchEvent=function(e){var t=R(this._fragmentFiber);if(t===null)return!0;t=ue(t);var l=this._eventListeners;if(l!==null&&0<l.length||!e.bubbles){var n=t.nodeType===9?t.createComment(""):document.createTextNode("");if(l)for(var a=0;a<l.length;a++){var i=l[a];n.addEventListener(i.type,i.attachedListener,ca(i.optionsOrUseCapture))}if(t.appendChild(n),e=n.dispatchEvent(e),l)for(a=0;a<l.length;a++)i=l[a],n.removeEventListener(i.type,i.attachedListener,ca(i.optionsOrUseCapture));return t.removeChild(n),e}return t.dispatchEvent(e)},gt.prototype.focus=function(e){x(this._fragmentFiber.child,!0,Am,e,void 0,void 0)};function Am(e,t){return e.tag===6?!1:(e=ue(e),np(e,t))}gt.prototype.focusLast=function(e){var t=[];x(this._fragmentFiber.child,!0,mo,t,void 0,void 0);for(var l=t.length-1;0<=l&&!Am(t[l],e);l--);};function mo(e,t){return t.push(e),!1}gt.prototype.blur=function(){var e=R(this._fragmentFiber);e!==null&&(e=ue(e),e=ti(e).activeElement,e!==null&&x(this._fragmentFiber.child,!1,Z1,e,void 0,void 0))};function Z1(e,t){return e.tag===6?!1:(e=ue(e),e===t||e.contains(t)?(t.blur(),!0):!1)}gt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),x(this._fragmentFiber.child,!1,K1,e,void 0,void 0)};function K1(e,t){return e.tag===6||(e=ue(e),t.observe(e)),!1}gt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),x(this._fragmentFiber.child,!1,J1,e,void 0,void 0);for(var l=t=0;l<Ht.length;l++){var n=Ht[l];n.fragmentInstance===this&&n.observer===e?e.unobserve(n.instance):Ht[t++]=n}Ht.length=t}};function J1(e,t){return e.tag===6||(e=ue(e),t.unobserve(e)),!1}var Ht=[],ho=!1;function F1(e,t,l){Ht.push({fragmentInstance:e,observer:t,instance:l}),ho||(ho=!0,ap(function(){ho=!1;var n=Ht;Ht=[];for(var a=0;a<n.length;a++){var i=n[a];i.observer.unobserve(i.instance)}}))}gt.prototype.getClientRects=function(){var e=[];return x(this._fragmentFiber.child,!1,$1,e,void 0,void 0),e};function $1(e,t){if(e.tag===6){e=e.stateNode;var l=e.ownerDocument.createRange();l.selectNodeContents(e),t.push.apply(t,l.getClientRects())}else e=ue(e),t.push.apply(t,e.getClientRects());return!1}gt.prototype.getRootNode=function(e){var t=R(this._fragmentFiber);return t===null?this:ue(t).getRootNode(e)},gt.prototype.compareDocumentPosition=function(e){var t=R(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var l=[];x(this._fragmentFiber.child,!1,mo,l,void 0,void 0);var n=ue(t);if(l.length===0){if(l=n,De(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(l=t)}t=this._fragmentFiber;var a=n=l.compareDocumentPosition(e);return l===e?a=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(l=Oe(t)[1],l===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=ue(l).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=ue(l[0]),a=ue(l[l.length-1]);var i=De(this._fragmentFiber)?t.parentElement:n;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=t.compareDocumentPosition(e),c=a.compareDocumentPosition(e),o=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=n&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=n&&t===e||i&&a===e||o||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&t===e||!i&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||W1(t,this._fragmentFiber,l[0],l[l.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function W1(e,t,l,n,a){var i=Pl(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(l=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){l=!0;break e}i=i.return}l=!1}return l}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=a.ownerDocument,a===i||a===i.documentElement||a===i.body;e:{for(i=t,t=R(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===l)&&(t=ct(l,i,Yt),t===null?t=!1:(x(t,!0,Fl,i,l),i=xt,xt=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===n)&&(t=ct(n,i,Yt),t===null?t=!1:(x(t,!0,Bt,i,n),i=xt,ut=xt=null,t=i!==null)),t):!1}function qm(e,t){var l=e.ownerDocument.createRange();l.selectNodeContents(e),e=l.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}gt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(d(566));var t=[];x(this._fragmentFiber.child,!1,mo,t,void 0,void 0);var l=e!==!1;if(t.length===0){var n=Oe(this._fragmentFiber);if(n=l?n[1]||n[0]||R(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){e=ue(n),qm(e,l);return}if(n=ue(n),n.nodeType!==9){if(n.nodeType===11){l="host"in n?n.host:null,l!==null&&l.scrollIntoView(e);return}n.scrollIntoView(e)}}for(n=l?t.length-1:0;n!==(l?-1:t.length);){var a=t[n];a.tag===6?(a=ue(a),qm(a,l)):ue(a).scrollIntoView(e),n+=l?-1:1}};function I1(e,t){return e=ue(e),Mm(e,t),!1}function Mm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Dm(e,t){var l=t._eventListeners;if(l!==null)for(var n=0;n<l.length;n++){var a=l[n];e.addEventListener(a.type,a.attachedListener,ca(a.optionsOrUseCapture))}e.nodeType!==3&&(l=t._observers,l!==null&&l.forEach(function(i){for(var u=0,c=0;c<Ht.length;c++){var o=Ht[c];(o.fragmentInstance!==t||o.observer!==i||o.instance!==e)&&(Ht[u++]=o)}Ht.length=u,i.observe(e)}),Mm(e,t))}function P1(e,t){var l=t._eventListeners;if(l!==null)for(var n=0;n<l.length;n++){var a=l[n];e.removeEventListener(a.type,a.attachedListener,ca(a.optionsOrUseCapture))}e.nodeType!==3&&(l=t._observers,l!==null&&l.forEach(function(i){typeof i.rootMargin=="string"?F1(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function po(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var l=t;switch(t=t.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":po(l),xi(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}e.removeChild(l)}}function ep(e,t,l,n){for(;e.nodeType===1;){var a=l;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[ga])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=At(e.nextSibling),e===null)break}return null}function tp(e,t,l){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!l||(e=At(e.nextSibling),e===null))return null;return e}function Cm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=At(e.nextSibling),e===null))return null;return e}function _o(e){return e.data==="$?"||e.data==="$~"}function yo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function lp(e,t){var l=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||l.readyState!=="loading")t();else{var n=function(){t(),l.removeEventListener("DOMContentLoaded",n)};l.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function At(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var vo=null;function wm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="/$"||l==="/&"){if(t===0)return At(e.nextSibling);t--}else l!=="$"&&l!=="$!"&&l!=="$?"&&l!=="$~"&&l!=="&"||t++}e=e.nextSibling}return null}function Um(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"){if(t===0)return e;t--}else l!=="/$"&&l!=="/&"||t++}e=e.previousSibling}return null}function np(e,t){function l(){n=!0}if(e.ownerDocument.activeElement===e)return!0;var n=!1;try{e.ownerDocument.addEventListener("focus",l,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",l,!0)}return n}function ap(e){Nm(function(){Nm(function(t){return e(t)})})}function Rm(e,t,l){switch(t=ti(l),e){case"html":if(e=t.documentElement,!e)throw Error(d(452));return e;case"head":if(e=t.head,!e)throw Error(d(453));return e;case"body":if(e=t.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function Hm(e,t,l){for(var n in l){var a=l[n];l.hasOwnProperty(n)&&a!=null&&he(e,t,n,null,D1,a)}l.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Vt&&(e.onclick=null),xi(e)}function go(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);xi(e)}var qt=new Map,Bm=new Set;function li(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var yl=Q.d;Q.d={f:ip,r:up,D:cp,C:sp,L:op,m:fp,X:dp,S:rp,M:mp};function ip(){var e=yl.f(),t=Tu();return e||t}function up(e){var t=kn(e);t!==null&&t.tag===5&&t.type==="form"?Lr(t):yl.r(e)}var sa=typeof document>"u"?null:document;function Ym(e,t,l){var n=sa;if(n&&typeof t=="string"&&t){var a=Tt(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof l=="string"&&(a+='[crossorigin="'+l+'"]'),Bm.has(a)||(Bm.add(a),e={rel:e,crossOrigin:l,href:t},n.querySelector(a)===null&&(t=n.createElement("link"),Ze(t,"link",e),Ue(t),n.head.appendChild(t)))}}function cp(e){yl.D(e),Ym("dns-prefetch",e,null)}function sp(e,t){yl.C(e,t),Ym("preconnect",e,t)}function op(e,t,l){yl.L(e,t,l);var n=sa;if(n&&e&&t){var a='link[rel="preload"][as="'+Tt(t)+'"]';t==="image"&&l&&l.imageSrcSet?(a+='[imagesrcset="'+Tt(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(a+='[imagesizes="'+Tt(l.imageSizes)+'"]')):a+='[href="'+Tt(e)+'"]';var i=a;switch(t){case"style":i=oa(e);break;case"script":i=fa(e)}if(!(qt.has(i)||(e=$({rel:"preload",href:t==="image"&&l&&l.imageSrcSet?void 0:e,as:t},l),qt.set(i,e),n.querySelector(a)!==null||t==="style"&&n.querySelector(ni(i))||t==="script"&&n.querySelector(ai(i))))){var u=n.createElement("link");Ze(u,"link",e),t==="style"&&(u[gi]=!0,u.onload=u.onerror=function(){Io(u)}),Ue(u),n.head.appendChild(u)}}}function fp(e,t){yl.m(e,t);var l=sa;if(l&&e){var n=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Tt(n)+'"][href="'+Tt(e)+'"]',i=a;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=fa(e)}if(!qt.has(i)&&(e=$({rel:"modulepreload",href:e},t),qt.set(i,e),l.querySelector(a)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(ai(i)))return}n=l.createElement("link"),Ze(n,"link",e),Ue(n),l.head.appendChild(n)}}}function rp(e,t,l){yl.S(e,t,l);var n=sa;if(n&&e){var a=En(n).hoistableStyles,i=oa(e);t=t||"default";var u=a.get(i);if(!u){var c={loading:0,preload:null};if(u=n.querySelector(ni(i)))c.loading=5;else{e=$({rel:"stylesheet",href:e,"data-precedence":t},l),(l=qt.get(i))&&xo(e,l);var o=u=n.createElement("link");Ue(o),Ze(o,"link",e),o._p=new Promise(function(_,g){o.onload=_,o.onerror=g}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Au(u,t,n)}u={type:"stylesheet",instance:u,count:1,state:c},a.set(i,u)}}}function dp(e,t){yl.X(e,t);var l=sa;if(l&&e){var n=En(l).hoistableScripts,a=fa(e),i=n.get(a);i||(i=l.querySelector(ai(a)),i||(e=$({src:e,async:!0},t),(t=qt.get(a))&&bo(e,t),i=l.createElement("script"),Ue(i),Ze(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(a,i))}}function mp(e,t){yl.M(e,t);var l=sa;if(l&&e){var n=En(l).hoistableScripts,a=fa(e),i=n.get(a);i||(i=l.querySelector(ai(a)),i||(e=$({src:e,async:!0,type:"module"},t),(t=qt.get(a))&&bo(e,t),i=l.createElement("script"),Ue(i),Ze(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(a,i))}}function Lm(e,t,l,n){var a=(a=gl.current)?li(a):null;if(!a)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(l=oa(l.href),t=En(a).hoistableStyles,n=t.get(l),n||(n={type:"style",instance:null,count:0,state:null},t.set(l,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){e=oa(l.href);var i=En(a).hoistableStyles,u=i.get(e);if(u||(a=a.ownerDocument||a,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=a.querySelector(ni(e)))?i._p||(u.instance=i,u.state.loading=5):(i=qt.get(e),i||(i={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},qt.set(e,i)),hp(a,e,i,u.state))),t&&n===null)throw Error(d(528,""));return u}if(t&&n!==null)throw Error(d(529,""));return null;case"script":return t=l.async,l=l.src,typeof l=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(l=fa(l),t=En(a).hoistableScripts,n=t.get(l),n||(n={type:"script",instance:null,count:0,state:null},t.set(l,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function oa(e){return'href="'+Tt(e)+'"'}function ni(e){return'link[rel="stylesheet"]['+e+"]"}function Gm(e){return $({},e,{"data-precedence":e.precedence,precedence:null})}function hp(e,t,l,n){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[gi]!==!0){n.loading=1;return}}else t=e.createElement("link"),t[gi]=!0,t.onload=t.onerror=Io.bind(null,t),Ze(t,"link",l),Ue(t),e.head.appendChild(t);n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2})}function fa(e){return'[src="'+Tt(e)+'"]'}function ai(e){return"script[async]"+e}function Qm(e,t,l){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Tt(l.href)+'"]');if(n)return t.instance=n,Ue(n),n;var a=$({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),Ue(n),Ze(n,"style",a),Au(n,l.precedence,e),t.instance=n;case"stylesheet":a=oa(l.href);var i=e.querySelector(ni(a));if(i)return t.state.loading|=4,t.instance=i,Ue(i),i;n=Gm(l),(a=qt.get(a))&&xo(n,a),i=(e.ownerDocument||e).createElement("link"),Ue(i);var u=i;return u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),Ze(i,"link",n),t.state.loading|=4,Au(i,l.precedence,e),t.instance=i;case"script":return i=fa(l.src),(a=e.querySelector(ai(i)))?(t.instance=a,Ue(a),a):(n=l,(a=qt.get(i))&&(n=$({},l),bo(n,a)),e=e.ownerDocument||e,a=e.createElement("script"),Ue(a),Ze(a,"link",n),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,Au(n,l.precedence,e));return t.instance}function Au(e,t,l){for(var n=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=n.length?n[n.length-1]:null,i=a,u=0;u<n.length;u++){var c=n[u];if(c.dataset.precedence===t)i=c;else if(i!==a)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=l.nodeType===9?l.head:l,t.insertBefore(e,t.firstChild))}function xo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function bo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var qu=null;function Vm(e,t,l){if(qu===null){var n=new Map,a=qu=new Map;a.set(l,n)}else a=qu,n=a.get(l),n||(n=new Map,a.set(l,n));if(n.has(e))return n;for(n.set(e,null),l=l.getElementsByTagName(e),a=0;a<l.length;a++){var i=l[a];if(!(i[ga]||i[Le]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var c=n.get(u);c?c.push(i):n.set(u,[i])}}return n}function No(e,t,l){e=e.ownerDocument||e,e.head.insertBefore(l,t==="title"?e.querySelector("head > title"):null)}function pp(e,t,l){if(l===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Xm(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Zm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Km(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Jm(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Km(t),e.suspenseyImages.push(t)),e=vp.bind(e),t.decode().then(e,e))}function _p(e,t,l,n){if(l.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var a=oa(n.href),i=t.querySelector(ni(a));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ii.bind(e),t.then(e,e)),l.state.loading|=4,l.instance=i,Ue(i);return}i=t.ownerDocument||t,n=Gm(n),(a=qt.get(a))&&xo(n,a),i=i.createElement("link"),Ue(i);var u=i;u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),Ze(i,"link",n),l.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(l,t),(t=l.state.preload)&&(l.state.loading&3)===0&&(e.count++,l=ii.bind(e),t.addEventListener("load",l),t.addEventListener("error",l))}}var Mu=0;function yp(e,t){return e.stylesheets&&e.count===0&&Cu(e,e.stylesheets),0<e.count||0<e.imgCount?function(l){var n=setTimeout(function(){if(e.stylesheets&&Cu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Mu===0&&(Mu=62500*w1());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Cu(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Mu?50:800)+t);return e.unsuspend=l,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(a)}}:null}function Fm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Cu(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ii(){this.count--,Fm(this)}function vp(){this.imgCount--,Fm(this)}var Du=null;function Cu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Du=new Map,t.forEach(gp,e),Du=null,ii.call(e))}function gp(e,t){if(!(t.state.loading&4)){var l=Du.get(e);if(l)var n=l.get(null);else{l=new Map,Du.set(e,l);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<a.length;i++){var u=a[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(l.set(u.dataset.precedence,u),n=u)}n&&l.set(null,n)}a=t.instance,u=a.getAttribute("data-precedence"),i=l.get(u)||n,i===n&&l.set(null,a),l.set(u,a),this.count++,n=ii.bind(this),a.addEventListener("load",n),a.addEventListener("error",n),i?i.parentNode.insertBefore(a,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var ra={$$typeof:we,Provider:null,Consumer:null,_currentValue:ll,_currentValue2:ll,_threadCount:0};function xp(e,t,l,n,a,i,u,c,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=tc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=tc(0),this.hiddenUpdates=tc(null),this.identifierPrefix=n,this.onUncaughtError=a,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.transitionTypes=null,this.incompleteTransitions=new Map}function $m(e,t,l,n,a,i,u,c,o,_,g,N){return e=new xp(e,t,l,u,o,_,g,N,c),t=1,i===!0&&(t|=24),i=et(3,null,null,t),e.current=i,i.stateNode=e,t=Uc(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:n,isDehydrated:l,cache:t},Yc(i),e}function Wm(e){return e?(e=Rn,e):Rn}function Im(e,t,l,n,a,i){a=Wm(a),n.context===null?n.context=a:n.pendingContext=a,n=Al(t),n.payload={element:l},i=i===void 0?null:i,i!==null&&(n.callback=i),l=ql(e,n,t),l!==null&&(at(l,e,t),Ua(l,e,t))}function Pm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var l=e.retryLane;e.retryLane=l!==0&&l<t?l:t}}function To(e,t){Pm(e,t),(e=e.alternate)&&Pm(e,t)}function eh(e){if(e.tag===13||e.tag===31){var t=nn(e,67108864);t!==null&&at(t,e,67108864),To(e,67108864)}}function th(e){if(e.tag===13||e.tag===31){var t=vt();t=lc(t);var l=nn(e,t);l!==null&&at(l,e,t),To(e,t)}}var da=!0;function bp(e,t,l,n){var a=C.T;C.T=null;var i=Q.p;try{Q.p=2,Oo(e,t,l,n)}finally{Q.p=i,C.T=a}}function Np(e,t,l,n){var a=C.T;C.T=null;var i=Q.p;try{Q.p=8,Oo(e,t,l,n)}finally{Q.p=i,C.T=a}}function Oo(e,t,l,n){if(da){var a=So(n);if(a===null)ao(e,t,n,wu,l),nh(e,n);else if(Op(a,e,t,l,n))n.stopPropagation();else if(nh(e,n),t&4&&-1<Tp.indexOf(e)){for(;a!==null;){var i=kn(a);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Il(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var o=1<<31-rt(u);c.entanglements[1]|=o,u&=~o}el(i),(oe&6)===0&&(xu=ot()+500,Ia(0))}}break;case 31:case 13:c=nn(i,2),c!==null&&at(c,i,2),Tu(),To(i,2)}if(i=So(n),i===null&&ao(e,t,n,wu,l),i===a)break;a=i}a!==null&&n.stopPropagation()}else ao(e,t,n,null,l)}}function So(e){return e=oc(e),ko(e)}var wu=null;function ko(e){if(wu=null,e=Pl(e),e!==null){var t=z(e);if(t===null)e=null;else{var l=t.tag;if(l===13){if(e=M(t),e!==null)return e;e=null}else if(l===31){if(e=le(t),e!==null)return e;e=null}else if(l===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return wu=e,null}function lh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wh()){case Yo:return 2;case Lo:return 8;case hi:case Uh:return 32;case Go:return 268435456;default:return 32}default:return 32}}var Eo=!1,Ql=null,Vl=null,Xl=null,ui=new Map,ci=new Map,Zl=[],Tp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function nh(e,t){switch(e){case"focusin":case"focusout":Ql=null;break;case"dragenter":case"dragleave":Vl=null;break;case"mouseover":case"mouseout":Xl=null;break;case"pointerover":case"pointerout":ui.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ci.delete(t.pointerId)}}function si(e,t,l,n,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:l,eventSystemFlags:n,nativeEvent:i,targetContainers:[a]},t!==null&&(t=kn(t),t!==null&&eh(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Op(e,t,l,n,a){switch(t){case"focusin":return Ql=si(Ql,e,t,l,n,a),!0;case"dragenter":return Vl=si(Vl,e,t,l,n,a),!0;case"mouseover":return Xl=si(Xl,e,t,l,n,a),!0;case"pointerover":var i=a.pointerId;return ui.set(i,si(ui.get(i)||null,e,t,l,n,a)),!0;case"gotpointercapture":return i=a.pointerId,ci.set(i,si(ci.get(i)||null,e,t,l,n,a)),!0}return!1}function ah(e){var t=Pl(e.target);if(t!==null){var l=z(t);if(l!==null){if(t=l.tag,t===13){if(t=M(l),t!==null){e.blockedOn=t,Fo(e.priority,function(){th(l)});return}}else if(t===31){if(t=le(l),t!==null){e.blockedOn=t,Fo(e.priority,function(){th(l)});return}}else if(t===3&&l.stateNode.current.memoizedState.isDehydrated){e.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Uu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var l=So(e.nativeEvent);if(l===null){l=e.nativeEvent;var n=new l.constructor(l.type,l);sc=n,l.target.dispatchEvent(n),sc=null}else return t=kn(l),t!==null&&eh(t),e.blockedOn=l,!1;t.shift()}return!0}function ih(e,t,l){Uu(e)&&l.delete(t)}function Sp(){Eo=!1,Ql!==null&&Uu(Ql)&&(Ql=null),Vl!==null&&Uu(Vl)&&(Vl=null),Xl!==null&&Uu(Xl)&&(Xl=null),ui.forEach(ih),ci.forEach(ih)}function Ru(e,t){e.blockedOn===t&&(e.blockedOn=null,Eo||(Eo=!0,f.unstable_scheduleCallback(f.unstable_NormalPriority,Sp)))}var Hu=null;function uh(e){Hu!==e&&(Hu=e,f.unstable_scheduleCallback(f.unstable_NormalPriority,function(){Hu===e&&(Hu=null);for(var t=0;t<e.length;t+=3){var l=e[t],n=e[t+1],a=e[t+2];if(typeof n!="function"){if(ko(n||l)===null)continue;break}var i=kn(l);i!==null&&(e.splice(t,3),t-=3,cs(i,{pending:!0,data:a,method:l.method,action:n},n,a))}}))}function ma(e){function t(o){return Ru(o,e)}Ql!==null&&Ru(Ql,e),Vl!==null&&Ru(Vl,e),Xl!==null&&Ru(Xl,e),ui.forEach(t),ci.forEach(t);for(var l=0;l<Zl.length;l++){var n=Zl[l];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Zl.length&&(l=Zl[0],l.blockedOn===null);)ah(l),l.blockedOn===null&&Zl.shift();if(l=(e.ownerDocument||e).$$reactFormReplay,l!=null)for(n=0;n<l.length;n+=3){var a=l[n],i=l[n+1],u=a[Pe]||null;if(typeof i=="function")u||uh(l);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(a=i,u=i[Pe]||null)c=u.formAction;else if(ko(a)!==null)continue}else c=u.action;typeof c=="function"?l[n+1]=c:(l.splice(n,3),n-=3),uh(l)}}}function ch(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return a=u})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),n||setTimeout(l,20)}function l(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(l,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function zo(e){this._internalRoot=e}Bu.prototype.render=zo.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));var l=t.current,n=vt();Im(l,n,e,t,null,null)},Bu.prototype.unmount=zo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Im(e.current,2,null,e,null,null),Tu(),t[Sn]=null}};function Bu(e){this._internalRoot=e}Bu.prototype.unstable_scheduleHydration=function(e){if(e){var t=Jo();e={blockedOn:null,target:e,priority:t};for(var l=0;l<Zl.length&&t!==0&&t<Zl[l].priority;l++);Zl.splice(l,0,e),l===0&&ah(e)}};var sh=T.version;if(sh!=="19.3.1")throw Error(d(527,sh,"19.3.1"));Q.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=F(t),e=e!==null?A(e):null,e=e===null?null:e.stateNode,e};var kp={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:C,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Yu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yu.isDisabled&&Yu.supportsFiber)try{_a=Yu.inject(kp),ft=Yu}catch{}}return fi.createRoot=function(e,t){if(!S(e))throw Error(d(299));var l=!1,n="",a=Wr,i=Ir,u=Pr;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=$m(e,1,!1,null,null,l,n,null,a,i,u,ch),e[Sn]=t.current,no(e),new zo(t)},fi.hydrateRoot=function(e,t,l){if(!S(e))throw Error(d(299));var n=!1,a="",i=Wr,u=Ir,c=Pr,o=null;return l!=null&&(l.unstable_strictMode===!0&&(n=!0),l.identifierPrefix!==void 0&&(a=l.identifierPrefix),l.onUncaughtError!==void 0&&(i=l.onUncaughtError),l.onCaughtError!==void 0&&(u=l.onCaughtError),l.onRecoverableError!==void 0&&(c=l.onRecoverableError),l.formState!==void 0&&(o=l.formState)),t=$m(e,1,!0,t,l??null,n,a,o,i,u,c,ch),t.context=Wm(null),l=t.current,n=vt(),n=lc(n),a=Al(n),a.callback=null,ql(l,a,n),l=n,t.current.lanes=l,va(t,l),el(t),e[Sn]=t.current,no(e),new Bu(t)},fi.version="19.3.1",fi}var vh;function Up(){if(vh)return qo.exports;vh=1;function f(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f)}catch(T){console.error(T)}}return f(),qo.exports=wp(),qo.exports}var Rp=Up();const Hp="modulepreload",Bp=function(f,T){return new URL(f,T).href},gh={},Yp=function(T,O,d){let S=Promise.resolve();if(O&&O.length>0){let M=function(A){return Promise.all(A.map(x=>Promise.resolve(x).then(R=>({status:"fulfilled",value:R}),R=>({status:"rejected",reason:R}))))};const le=document.getElementsByTagName("link"),U=document.querySelector("meta[property=csp-nonce]"),F=(U==null?void 0:U.nonce)||(U==null?void 0:U.getAttribute("nonce"));S=M(O.map(A=>{if(A=Bp(A,d),A in gh)return;gh[A]=!0;const x=A.endsWith(".css"),R=x?'[rel="stylesheet"]':"";if(!!d)for(let ze=le.length-1;ze>=0;ze--){const ue=le[ze];if(ue.href===A&&(!x||ue.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${A}"]${R}`))return;const Oe=document.createElement("link");if(Oe.rel=x?"stylesheet":Hp,x||(Oe.as="script"),Oe.crossOrigin="",Oe.href=A,F&&Oe.setAttribute("nonce",F),document.head.appendChild(Oe),x)return new Promise((ze,ue)=>{Oe.addEventListener("load",ze),Oe.addEventListener("error",()=>ue(new Error(`Unable to preload CSS for ${A}`)))})}))}function z(M){const le=new Event("vite:preloadError",{cancelable:!0});if(le.payload=M,window.dispatchEvent(le),!le.defaultPrevented)throw M}return S.then(M=>{for(const le of M||[])le.status==="rejected"&&z(le.reason);return T().catch(z)})};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lp=f=>f.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Th=(...f)=>f.filter((T,O,d)=>!!T&&T.trim()!==""&&d.indexOf(T)===O).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Gp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qp=be.forwardRef(({color:f="currentColor",size:T=24,strokeWidth:O=2,absoluteStrokeWidth:d,className:S="",children:z,iconNode:M,...le},U)=>be.createElement("svg",{ref:U,...Gp,width:T,height:T,stroke:f,strokeWidth:d?Number(O)*24/Number(T):O,className:Th("lucide",S),...le},[...M.map(([F,A])=>be.createElement(F,A)),...Array.isArray(z)?z:[z]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K=(f,T)=>{const O=be.forwardRef(({className:d,...S},z)=>be.createElement(Qp,{ref:z,iconNode:T,className:Th(`lucide-${Lp(f)}`,d),...S}));return O.displayName=`${f}`,O};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vu=K("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xu=K("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wo=K("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vp=K("Boxes",[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=K("Braces",[["path",{d:"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1",key:"ezmyqa"}],["path",{d:"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",key:"e1hn23"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zu=K("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=K("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=K("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jp=K("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oh=K("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=K("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $p=K("Earth",[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54",key:"1djwo0"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",key:"1tzkfa"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",key:"14pb5j"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wp=K("Folders",[["path",{d:"M20 17a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.9a2 2 0 0 1-1.69-.9l-.81-1.2a2 2 0 0 0-1.67-.9H8a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2Z",key:"4u7rpt"}],["path",{d:"M2 8v11a2 2 0 0 0 2 2h14",key:"1eicx1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ip=K("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pp=K("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e_=K("Hash",[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t_=K("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=K("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n_=K("Link2",[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=K("ListChecks",[["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}],["path",{d:"M13 6h8",key:"15sg57"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 18h8",key:"oe0vm4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i_=K("List",[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u_=K("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=K("Map",[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s_=K("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=K("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=K("MousePointer2",[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=K("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d_=K("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=K("ScanSearch",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"m16 16-1.9-1.9",key:"1dq9hf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h_=K("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=K("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=K("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=K("Table2",[["path",{d:"M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",key:"gugj83"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p_=K("Tag",[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __=K("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=K("TreePine",[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z",key:"cpyugq"}],["path",{d:"M12 22v-3",key:"kmzjlo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=K("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_=K("Waypoints",[["circle",{cx:"12",cy:"4.5",r:"2.5",key:"r5ysbb"}],["path",{d:"m10.2 6.3-3.9 3.9",key:"1nzqf6"}],["circle",{cx:"4.5",cy:"12",r:"2.5",key:"jydg6v"}],["path",{d:"M7 12h10",key:"b7w52i"}],["circle",{cx:"19.5",cy:"12",r:"2.5",key:"1piiel"}],["path",{d:"m13.8 17.7 3.9-3.9",key:"1wyg1y"}],["circle",{cx:"12",cy:"19.5",r:"2.5",key:"13o1pw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x_=K("Workflow",[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2",key:"by2w9f"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4",key:"xkn7yn"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2",key:"1cgmvn"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=K("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=K("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),T_={id:"array",number:"01",title:"数组与列表",en:"Array & List",level:"基础",accent:"mint",minutes:22,tagline:"连续、可索引、能扩容的线性容器。",summary:"从内存里的连续格子出发，理解索引、扩容与 O(n) 搬移，掌握 Python list 的高频操作与双指针套路。",definition:{lead:"数组是一段连续的内存，元素按顺序排排坐。Python 的 list 是「动态数组」：对外看起来能随意变长，背后仍是连续存储，只是偶尔需要整体搬家。",blocks:[{type:"h",text:"一句话模型"},{type:"p",text:"数组把第 `i` 个元素放在 `起始地址 + i × 元素大小` 的位置，所以按下标访问是 O(1)。代价是：在中间插入或删除时，后面的元素必须整体挪位。"},{type:"table",headers:["操作","平均复杂度","原因"],rows:[["按下标访问 nums[i]","O(1)","地址可以直接算出来"],["尾部追加 append","O(1) 均摊","偶尔扩容，但长期平均很便宜"],["中间插入 / 删除","O(n)","后面的元素要腾位置或补位"],["按值查找 x in nums","O(n)","只能从头扫一遍"],["切片 nums[a:b]","O(k)","复制 k 个元素到新列表"]]},{type:"h",text:"Python 的 list 是怎么变长的？"},{type:"p",text:"当容量不够时，解释器会申请一块更大的连续空间，把旧元素复制过去。容量通常按比例增长，而不是每次只加一个位置，因此连续 append 的**均摊**复杂度是 O(1)。也正因为要扩容并复制，list 无法做到真正的「原地无限增长」。"},{type:"code",caption:"list-basics.py",code:`nums = [3, 1, 4, 1, 5]

nums.append(9)        # 尾部追加
nums.insert(2, 7)     # 在下标 2 前插入，后面元素右移
last = nums.pop()     # 删除并返回末尾元素
first = nums[0]       # O(1) 随机访问
window = nums[1:4]    # 切片：创建一个新列表

print(nums, last, first, window)`},{type:"note",tone:"key",text:"复杂度看「搬了多少元素」。尾部操作几乎不搬，中间操作平均要搬半个数组，所以是 O(n)。"},{type:"h",text:"双指针：数组题的第一把钥匙"},{type:"p",text:"很多数组题不需要额外空间：用左右两个指针从两端向中间收缩，或用快慢指针把「保留区」和「扫描区」分开，就能把 O(n²) 的暴力枚举压成 O(n)。"},{type:"steps",items:[{title:"左右指针",text:"有序数组求和、反转、判断回文。每次移动一个指针，搜索空间减半或缩小。"},{title:"快慢指针",text:"原地删除、去重。慢指针指向最后一个保留位置，快指针负责扫描。"},{title:"滑动窗口",text:"连续子数组 / 子串。用一个窗口维护当前区间，按条件扩张或收缩。"}]},{type:"note",tone:"warn",text:"`list.remove(x)` 只删除第一个匹配项，并且是 O(n)；`x in nums` 也是 O(n)。需要频繁判断存在性时，换成 set 或 dict。"}]},applications:[{icon:"table",title:"图像与音频缓冲区",text:"图像在内存里是一块按行列排列的像素数组；音频是随时间排列的采样数组。按下标访问正是它们需要的能力。",example:"image[row][col] → RGB"},{icon:"gauge",title:"滑动窗口统计",text:"监控系统只关心「最近一段时间」的数据，用数组或环形缓冲区保存窗口内的样本，就能计算均值、峰值和限流额度。",example:"最近 60 秒的请求数"},{icon:"boxes",title:"表格与批量计算",text:"NumPy、Pandas 在底层用连续内存组织同类型数据，把循环交给向量化指令，比 Python 逐个元素遍历快几个数量级。",example:"ndarray + 广播运算"}],complexity:[{operation:"按下标访问",time:"O(1)",note:"连续内存"},{operation:"尾部追加",time:"O(1)*",note:"均摊"},{operation:"中间插入 / 删除",time:"O(n)",note:"需要搬移"},{operation:"按值查找",time:"O(n)",note:"线性扫描"},{operation:"切片",time:"O(k)",note:"k 为长度"}],tools:[{name:"list",desc:"动态数组，日常首选容器"},{name:"array.array",desc:"紧凑存储同类型数字"},{name:"numpy.ndarray",desc:"向量化数值计算"},{name:"collections.deque",desc:"两端操作 O(1)，队列章节见"}],pitfalls:["切片是浅拷贝：b = a[:] 只复制第一层，嵌套对象仍会互相影响。","遍历列表的同时删除元素会跳过元素；应从后往前遍历，或构造新列表。","list 的 in 和 remove 都是 O(n)，高频查询请换 set / dict。"],viz:"array",exercises:[{id:"array-1",title:"原地反转数组",difficulty:1,prompt:"给定一个列表，把元素**原地**反转，并返回同一个列表对象。不要创建新的列表，也不要把结果赋给 nums 以外的对象。",points:["使用左右两个指针，向中间靠拢","每次交换两个元素","返回 nums 本身，而不是它的副本"],signature:"def reverse_in_place(nums: list[int]) -> list[int]:",examples:[{input:"[1, 2, 3, 4, 5]",output:"[5, 4, 3, 2, 1]",explain:"首尾交换，再做 2 次"},{input:"[]",output:"[]",explain:"空列表直接返回"},{input:"[7, 7, 1]",output:"[1, 7, 7]"}],constraints:["0 <= len(nums) <= 10^5","只允许使用下标交换，不要调用 nums.reverse() 或切片反转"],starter:`def reverse_in_place(nums: list[int]) -> list[int]:
    """原地反转 nums，并返回它。"""
    # TODO: 用左右指针交换元素
    pass


if __name__ == "__main__":
    print(reverse_in_place([1, 2, 3, 4, 5]))`,tests:[{name:"奇数长度",code:`a = [1, 2, 3, 4, 5]
r = reverse_in_place(a)
_check(r, [5, 4, 3, 2, 1], "反转结果")
assert r is a, "必须原地修改并返回同一个列表"`},{name:"偶数长度",code:`a = [10, 20, 30, 40]
r = reverse_in_place(a)
_check(r, [40, 30, 20, 10], "反转结果")
assert r is a, "必须原地修改并返回同一个列表"`},{name:"空列表与单元素",code:`a = []
_check(reverse_in_place(a), [], "空列表")
b = [9]
_check(reverse_in_place(b), [9], "单元素")`},{name:"重复元素",code:'_check(reverse_in_place([7, 7, 1, 7]), [7, 1, 7, 7], "重复元素")'}],hints:["设 left = 0，right = len(nums) - 1。","交换 nums[left] 与 nums[right]，然后 left += 1、right -= 1，直到 left >= right。","循环结束时返回 nums。"],solution:`def reverse_in_place(nums: list[int]) -> list[int]:
    left, right = 0, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
    return nums`,solutionNote:"只用了常数空间，时间 O(n)。"},{id:"array-2",title:"轮转数组",difficulty:2,prompt:"把列表向右轮转 `k` 个位置，原地修改并返回同一个列表。`k` 可能大于数组长度。要求使用 O(1) 额外空间。",points:["先对 k 取模，避免无效轮转","三次反转是经典 O(1) 空间做法","注意空数组和 k = 0 的边界"],signature:"def rotate(nums: list[int], k: int) -> list[int]:",examples:[{input:"nums = [1,2,3,4,5,6,7], k = 3",output:"[5,6,7,1,2,3,4]",explain:"每个元素向右移动 3 位"},{input:"nums = [-1,-100,3,99], k = 2",output:"[3,99,-1,-100]"}],constraints:["0 <= len(nums) <= 10^5","0 <= k <= 10^9"],starter:`def rotate(nums: list[int], k: int) -> list[int]:
    """原地向右轮转 k 位，并返回 nums。"""
    # TODO: 三次反转，或使用环形替换
    pass


if __name__ == "__main__":
    print(rotate([1, 2, 3, 4, 5, 6, 7], 3))`,tests:[{name:"基础轮转",code:`a = [1, 2, 3, 4, 5, 6, 7]
r = rotate(a, 3)
_check(r, [5, 6, 7, 1, 2, 3, 4], "轮转结果")
assert r is a, "应原地修改并返回同一个列表"`},{name:"k 大于数组长度",code:`a = [1, 2]
_check(rotate(a, 5), [2, 1], "k 取模后等价于轮转 1 位")`},{name:"k 为 0",code:'_check(rotate([1, 2, 3], 0), [1, 2, 3], "k=0")'},{name:"空数组与单元素",code:`_check(rotate([], 4), [], "空数组")
_check(rotate([8], 100), [8], "单元素")`},{name:"负数",code:'_check(rotate([-1, -100, 3, 99], 2), [3, 99, -1, -100], "含负数")'}],hints:["k 先对 len(nums) 取模；n = 0 时直接返回。","整体反转一次：整个数组倒序。","反转前 k 个，再反转后 n-k 个，就能得到右轮转的结果。"],solution:`def rotate(nums: list[int], k: int) -> list[int]:
    n = len(nums)
    if n == 0:
        return nums
    k %= n

    def reverse(left: int, right: int) -> None:
        while left < right:
            nums[left], nums[right] = nums[right], nums[left]
            left += 1
            right -= 1

    reverse(0, n - 1)
    reverse(0, k - 1)
    reverse(k, n - 1)
    return nums`,solutionNote:"三次反转各 O(n)，总计 O(n) 时间、O(1) 空间。"},{id:"array-3",title:"删除有序数组中的重复项",difficulty:2,prompt:"给定一个**升序**列表，原地删除重复元素，使每个元素只出现一次，并返回新的长度 `k`。列表的前 `k` 个位置应保存去重后的结果，后面的内容无关紧要。不要使用额外数组。",points:["快慢指针：慢指针指向最后一个保留位置","遇到新值才移动慢指针并覆盖","返回的是长度，不是去重后的列表"],signature:"def remove_duplicates(nums: list[int]) -> int:",examples:[{input:"[1, 1, 2]",output:"2, nums[:2] = [1, 2]",explain:"前两个位置有效"},{input:"[0,0,1,1,1,2,2,3,3,4]",output:"5, nums[:5] = [0,1,2,3,4]"}],constraints:["0 <= len(nums) <= 10^5","nums 已按非递减顺序排列"],starter:`def remove_duplicates(nums: list[int]) -> int:
    """原地去重，返回新长度 k。"""
    # TODO: 快慢指针
    pass


if __name__ == "__main__":
    a = [1, 1, 2]
    k = remove_duplicates(a)
    print(k, a[:k])`,tests:[{name:"基础去重",code:`a = [1, 1, 2]
k = remove_duplicates(a)
_check(k, 2, "新长度")
_check(a[:k], [1, 2], "前 k 个元素")`},{name:"多组重复",code:`a = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]
k = remove_duplicates(a)
_check(k, 5, "新长度")
_check(a[:k], [0, 1, 2, 3, 4], "前 k 个元素")`},{name:"没有重复",code:`a = [1, 2, 3]
k = remove_duplicates(a)
_check(k, 3)
_check(a[:k], [1, 2, 3])`},{name:"空列表与单元素",code:`_check(remove_duplicates([]), 0, "空列表")
a = [5]
k = remove_duplicates(a)
_check(k, 1)
_check(a[:k], [5])`},{name:"全部相同",code:`a = [-2, -2, -2, -2]
k = remove_duplicates(a)
_check(k, 1)
_check(a[:k], [-2])`}],hints:["如果列表为空，直接返回 0。","slow 指向最后一个已保留元素，初始为 0；fast 从 1 开始扫描。","当 nums[fast] != nums[slow] 时，先 slow += 1，再赋值 nums[slow] = nums[fast]。","最后返回 slow + 1。"],solution:`def remove_duplicates(nums: list[int]) -> int:
    if not nums:
        return 0

    slow = 0
    for fast in range(1, len(nums)):
        if nums[fast] != nums[slow]:
            slow += 1
            nums[slow] = nums[fast]
    return slow + 1`,solutionNote:"每个元素只扫描一次，O(n) 时间、O(1) 空间。"},{id:"array-4",title:"最大子数组和",difficulty:3,prompt:"给定一个整数列表，找出一个**连续子数组**，使其元素之和最大，并返回这个最大和。子数组至少包含一个元素。",points:["用 Kadane 算法，遍历一次即可","思考「以当前元素结尾的最大和」如何递推","全负数时也要返回最大的那个负数"],signature:"def max_subarray_sum(nums: list[int]) -> int:",examples:[{input:"[-2,1,-3,4,-1,2,1,-5,4]",output:"6",explain:"[4, -1, 2, 1] 的和最大"},{input:"[1]",output:"1"},{input:"[-3,-1,-2]",output:"-1",explain:"不能选择空数组"}],constraints:["1 <= len(nums) <= 10^5","-10^4 <= nums[i] <= 10^4"],starter:`def max_subarray_sum(nums: list[int]) -> int:
    """返回连续子数组的最大和。"""
    # TODO: Kadane 算法
    pass


if __name__ == "__main__":
    print(max_subarray_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4]))`,tests:[{name:"经典用例",code:"_check(max_subarray_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6)"},{name:"单个元素",code:`_check(max_subarray_sum([1]), 1)
_check(max_subarray_sum([-7]), -7)`},{name:"全部为负数",code:`_check(max_subarray_sum([-3, -1, -2]), -1, "应返回最大的负数")
_check(max_subarray_sum([-5, -4, -3, -2]), -2)`},{name:"全部为正数",code:'_check(max_subarray_sum([1, 2, 3, 4]), 10, "整段相加")'},{name:"跨越零点的组合",code:`_check(max_subarray_sum([5, -3, 5]), 7, "应舍去中间的 -3")
_check(max_subarray_sum([-2, 1]), 1)`}],hints:["令 current 表示「以当前位置结尾」的最大子数组和。","current = max(nums[i], current + nums[i])。如果之前的和是负的，不如从当前元素重新开始。","用 best 记录遍历过程中出现过的最大 current。"],solution:`def max_subarray_sum(nums: list[int]) -> int:
    current = best = nums[0]
    for value in nums[1:]:
        current = max(value, current + value)
        best = max(best, current)
    return best`,solutionNote:"一次遍历，O(n) 时间、O(1) 空间。"}]},O_={id:"stack",number:"02",title:"栈",en:"Stack",level:"基础",accent:"amber",minutes:20,tagline:"后进先出，把最近发生的事情放在手边。",summary:"用 LIFO 解决括号匹配、表达式求值和单调栈问题，理解「最近的、未完成的、可撤销的」为什么总想到栈。",definition:{lead:"栈只允许在一端进出：最后压入的元素最先弹出。它像一摞盘子，你只能从顶部拿取，也只在顶部放回。",blocks:[{type:"h",text:"一句话模型"},{type:"p",text:"栈是**后进先出（LIFO, Last In First Out）**的线性结构。所有操作都围绕栈顶进行，所以入栈、出栈、查看栈顶都是 O(1)。"},{type:"table",headers:["操作","复杂度","Python 写法"],rows:[["入栈 push","O(1)","stack.append(x)"],["出栈 pop","O(1)","stack.pop()"],["查看栈顶 peek","O(1)","stack[-1]"],["判空 is_empty","O(1)","not stack"],["查找元素","O(n)","x in stack"]]},{type:"p",text:"Python 的 list 已经是一个完美栈：尾部就是栈顶。不要用 `insert(0, x)` 入栈、`pop(0)` 出栈，那会让每次操作退化成 O(n)。"},{type:"code",caption:"stack-basics.py",code:`stack = []

stack.append("A")     # 入栈
stack.append("B")
top = stack[-1]       # 查看栈顶 "B"
item = stack.pop()    # 出栈 "B"

print(top, item, stack)   # B B ['A']`},{type:"note",tone:"key",text:"题目里出现「最近的、未匹配的、可以撤销的、嵌套的」，先想栈。栈保存的是「还没处理完的上下文」。"},{type:"h",text:"单调栈：下一个更大元素"},{type:"p",text:"当需要找「左边或右边第一个更大 / 更小的元素」时，维护一个从栈底到栈顶单调的栈。新元素到来时，不断弹出被它「解决」的元素并结算答案；每个元素最多入栈、出栈一次，所以整体是 O(n)。"},{type:"steps",items:[{title:"遍历每个元素",text:"用下标或值作为栈中元素，按问题需要选择。"},{title:"维护单调性",text:"当新元素破坏单调性时，循环弹出栈顶，并在弹出时记录答案。"},{title:"当前元素入栈",text:"让当前元素成为后面元素的「候选答案」。"}]},{type:"note",tone:"warn",text:"对空栈执行 `pop()` 或访问 `stack[-1]` 会抛 IndexError。弹出前先判断 `if stack:`，这是栈题最常见的崩溃点。"}]},applications:[{icon:"workflow",title:"撤销与重做",text:"编辑器把每次操作压入撤销栈，按 Ctrl+Z 时弹出最近一次操作并反向执行。撤销栈与重做栈配合，就能实现完整的历史记录。",example:"Ctrl+Z / Ctrl+Y"},{icon:"braces",title:"括号匹配与语法解析",text:"编译器、JSON 解析器、模板引擎都需要检查嵌套结构是否闭合。遇到左符号入栈，遇到右符号与栈顶配对。",example:"{[()]} ✓   {[(])} ✗"},{icon:"route",title:"函数调用栈",text:"每次函数调用都会压入一个栈帧，保存参数、局部变量和返回地址；函数返回时弹出。递归太深导致栈溢出，说的就是它。",example:"RecursionError"}],complexity:[{operation:"入栈 push",time:"O(1)"},{operation:"出栈 pop",time:"O(1)"},{operation:"查看栈顶",time:"O(1)"},{operation:"查找元素",time:"O(n)"},{operation:"空间",time:"O(n)"}],tools:[{name:"list",desc:"append / pop 即标准栈"},{name:"collections.deque",desc:"两端 O(1)，也可当栈"},{name:"辅助栈",desc:"同步维护最小值、最大值等"},{name:"递归",desc:"由调用栈隐式实现"}],pitfalls:["空栈取栈顶或弹出前要检查，否则 IndexError。","用 insert(0, x) + pop(0) 模拟栈是 O(n)，方向还反了。","单调栈通常存下标而不是值，因为还要计算距离。"],viz:"stack",exercises:[{id:"stack-1",title:"有效的括号",difficulty:1,prompt:"给定一个只包含 `()[]{}` 的字符串，判断括号是否有效。有效意味着：每个左括号都有对应类型的右括号，并且嵌套顺序正确。",points:["遇到左括号就入栈","遇到右括号时，栈顶必须是同类型的左括号","遍历结束后栈必须为空"],signature:"def is_valid(s: str) -> bool:",examples:[{input:'"()[]{}"',output:"True"},{input:'"(]"',output:"False",explain:"类型不匹配"},{input:'"([{}])"',output:"True",explain:"正确嵌套"},{input:'""',output:"True",explain:"空字符串视为有效"}],constraints:["0 <= len(s) <= 10^4","s 仅由括号字符组成"],starter:`def is_valid(s: str) -> bool:
    """判断括号字符串是否有效。"""
    # TODO: 左括号入栈，右括号匹配栈顶
    pass


if __name__ == "__main__":
    print(is_valid("([{}])"))`,tests:[{name:"基础有效组合",code:`_check(is_valid("()"), True)
_check(is_valid("()[]{}"), True)
_check(is_valid("([{}])"), True)`},{name:"类型不匹配",code:`_check(is_valid("(]"), False)
_check(is_valid("([)]"), False)`},{name:"多余或缺失的括号",code:`_check(is_valid("(("), False, "未闭合")
_check(is_valid("())"), False, "多余的右括号")
_check(is_valid("]"), False)`},{name:"空字符串与单对",code:`_check(is_valid(""), True, "空字符串")
_check(is_valid("{}"), True)`},{name:"深层嵌套",code:`_check(is_valid("{[()()]}"), True)
_check(is_valid("{[(()]}"), False)`}],hints:['用一个字典把右括号映射到对应的左括号：{")": "(", "]": "[", "}": "{"}。',"遇到左括号就 append；遇到右括号时，如果栈为空或栈顶不匹配，立即返回 False。","循环结束后返回 not stack，确保没有未闭合的左括号。"],solution:`def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for char in s:
        if char in "([{":
            stack.append(char)
        else:
            if not stack or stack[-1] != pairs[char]:
                return False
            stack.pop()
    return not stack`,solutionNote:"每个字符进出栈一次，O(n) 时间、O(n) 空间。"},{id:"stack-2",title:"逆波兰表达式求值",difficulty:2,prompt:"给定一个逆波兰表达式（后缀表达式）的 token 列表，计算它的值。运算符包括 `+ - * /`，除法需要**向零截断**。",points:["数字直接入栈","遇到运算符时弹出两个数","先弹出的是右操作数，后弹出的是左操作数"],signature:"def eval_rpn(tokens: list[str]) -> int:",examples:[{input:'["2","1","+","3","*"]',output:"9",explain:"((2 + 1) * 3) = 9"},{input:'["4","13","5","/","+"]',output:"6",explain:"(4 + (13 / 5)) = 4 + 2 = 6"},{input:'["-7","2","/"]',output:"-3",explain:"向零截断，而不是向下取整"}],constraints:["1 <= len(tokens) <= 10^4","表达式保证合法"],starter:`def eval_rpn(tokens: list[str]) -> int:
    """计算逆波兰表达式的值。"""
    # TODO: 数字入栈，运算符弹出两个数计算
    pass


if __name__ == "__main__":
    print(eval_rpn(["2", "1", "+", "3", "*"]))`,tests:[{name:"基础运算",code:`_check(eval_rpn(["2", "1", "+", "3", "*"]), 9)
_check(eval_rpn(["4", "13", "5", "/", "+"]), 6)`},{name:"减法顺序",code:`_check(eval_rpn(["3", "4", "-"]), -1, "应是 3 - 4")
_check(eval_rpn(["10", "3", "-"]), 7)`},{name:"除法向零截断",code:`_check(eval_rpn(["-7", "2", "/"]), -3)
_check(eval_rpn(["7", "-2", "/"]), -3)
_check(eval_rpn(["6", "3", "/"]), 2)`},{name:"单个数字",code:`_check(eval_rpn(["42"]), 42)
_check(eval_rpn(["-8"]), -8)`},{name:"复杂表达式",code:`_check(
    eval_rpn(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]),
    22,
)`}],hints:['判断 token 是否属于 {"+", "-", "*", "/"}。',"遇到运算符时，先 b = stack.pop()，再 a = stack.pop()，结果按 a op b 计算。","除法用 int(a / b) 实现向零截断；也可以根据符号用整数除法处理。"],solution:`def eval_rpn(tokens: list[str]) -> int:
    stack = []
    for token in tokens:
        if token in {"+", "-", "*", "/"}:
            b = stack.pop()
            a = stack.pop()
            if token == "+":
                stack.append(a + b)
            elif token == "-":
                stack.append(a - b)
            elif token == "*":
                stack.append(a * b)
            else:
                stack.append(int(a / b))
        else:
            stack.append(int(token))
    return stack[0]`,solutionNote:"每个 token 处理一次，O(n) 时间、O(n) 空间。"},{id:"stack-3",title:"每日温度",difficulty:3,prompt:"给定每天的温度列表，返回一个列表：第 `i` 个位置表示「从第 i 天起，至少还要等几天才会出现更高的温度」。如果之后都不会更高，填 0。",points:["用单调栈保存「还没有遇到更暖天气」的下标","栈内温度从栈底到栈顶递减","当前温度大于栈顶温度时，结算栈顶"],signature:"def daily_temperatures(temperatures: list[int]) -> list[int]:",examples:[{input:"[73,74,75,71,69,72,76,73]",output:"[1,1,4,2,1,1,0,0]",explain:"75 要等 4 天到 76"},{input:"[30,40,50,60]",output:"[1,1,1,0]"},{input:"[30,30,30]",output:"[0,0,0]",explain:"相等不算更高"}],constraints:["1 <= len(temperatures) <= 10^5","0 <= temperatures[i] <= 100"],starter:`def daily_temperatures(temperatures: list[int]) -> list[int]:
    """返回每天等待更高温度的天数。"""
    # TODO: 单调递减栈，存下标
    pass


if __name__ == "__main__":
    print(daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]))`,tests:[{name:"经典用例",code:`_check(
    daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]),
    [1, 1, 4, 2, 1, 1, 0, 0],
)`},{name:"持续升温",code:"_check(daily_temperatures([30, 40, 50, 60]), [1, 1, 1, 0])"},{name:"持续降温",code:"_check(daily_temperatures([70, 60, 50, 40]), [0, 0, 0, 0])"},{name:"相同温度",code:"_check(daily_temperatures([30, 30, 30]), [0, 0, 0])"},{name:"单元素与波动",code:`_check(daily_temperatures([50]), [0])
_check(daily_temperatures([50, 45, 55, 40, 60]), [2, 1, 2, 1, 0])`}],hints:["答案列表先全部初始化为 0，栈里保存下标。","遍历当前温度时，只要栈非空且当前温度 > 栈顶温度，就弹出栈顶下标 j，答案 ans[j] = i - j。","把当前下标 i 入栈。栈内温度保持递减，因此每个下标最多进出一次。"],solution:`def daily_temperatures(temperatures: list[int]) -> list[int]:
    answer = [0] * len(temperatures)
    stack = []
    for i, temp in enumerate(temperatures):
        while stack and temp > temperatures[stack[-1]]:
            j = stack.pop()
            answer[j] = i - j
        stack.append(i)
    return answer`,solutionNote:"每个下标最多入栈、出栈一次，O(n) 时间、O(n) 空间。"},{id:"stack-4",title:"最小栈",difficulty:2,prompt:"设计一个栈，支持 `push`、`pop`、`top` 和 `get_min`，并且每个操作都必须是 O(1)。`get_min` 返回当前栈中的最小元素。",points:["辅助栈与主栈同步增长","辅助栈的栈顶始终是当前最小值","重复最小值也要重复压入，保证弹出后仍然正确"],signature:`class MinStack:
    def push(self, val: int) -> None: ...
    def pop(self) -> None: ...
    def top(self) -> int: ...
    def get_min(self) -> int: ...`,examples:[{input:"push(-2), push(0), push(-3), get_min()",output:"-3",explain:"当前最小值为 -3"},{input:"pop(), top(), get_min()",output:"0, -2",explain:"弹出 -3 后，最小值回到 -2"}],constraints:["方法只会在栈非空时调用 pop / top / get_min"],starter:`class MinStack:
    def __init__(self):
        # TODO: 初始化主栈和辅助栈
        pass

    def push(self, val: int) -> None:
        pass

    def pop(self) -> None:
        pass

    def top(self) -> int:
        pass

    def get_min(self) -> int:
        pass


if __name__ == "__main__":
    s = MinStack()
    s.push(-2)
    s.push(0)
    s.push(-3)
    print(s.get_min())`,tests:[{name:"经典操作序列",code:`s = MinStack()
s.push(-2)
s.push(0)
s.push(-3)
_check(s.get_min(), -3)
s.pop()
_check(s.top(), 0)
_check(s.get_min(), -2)`},{name:"重复最小值",code:`s = MinStack()
s.push(5)
s.push(5)
_check(s.get_min(), 5)
s.pop()
_check(s.get_min(), 5, "弹出一个 5 后最小值仍是 5")
s.pop()`},{name:"最小值在底部",code:`s = MinStack()
s.push(1)
s.push(3)
s.push(2)
_check(s.get_min(), 1)
_check(s.top(), 2)
s.pop()
_check(s.top(), 3)`},{name:"交替更新",code:`s = MinStack()
s.push(2)
s.push(1)
s.push(4)
_check(s.get_min(), 1)
s.pop()
s.pop()
_check(s.get_min(), 2)
_check(s.top(), 2)`}],hints:["维护两个栈：items 保存所有元素，mins 保存「到当前为止的最小值」。","push(x) 时，items.append(x)；mins 为空或 x <= mins[-1] 时，把 x 也压入 mins。","pop() 时，如果弹出的值等于 mins[-1]，mins 也要弹出。这样 get_min 就是 mins[-1]。","也可以用「存差值」的单栈技巧，但辅助栈更容易理解。"],solution:`class MinStack:
    def __init__(self):
        self._items = []
        self._mins = []

    def push(self, val: int) -> None:
        self._items.append(val)
        if not self._mins or val <= self._mins[-1]:
            self._mins.append(val)

    def pop(self) -> None:
        value = self._items.pop()
        if value == self._mins[-1]:
            self._mins.pop()

    def top(self) -> int:
        return self._items[-1]

    def get_min(self) -> int:
        return self._mins[-1]`,solutionNote:"所有操作 O(1)，额外空间 O(n)。"}]},S_={id:"queue",number:"03",title:"队列",en:"Queue",level:"基础",accent:"sky",minutes:22,tagline:"先进先出，让任务按到达顺序流动。",summary:"掌握 FIFO、循环队列与双端队列，理解 Python 为什么应该用 deque 而不是 list 来做队列。",definition:{lead:"队列在一端进、另一端出：最早到达的元素最先离开。它像排队买咖啡，先来的人先被服务，秩序就是它的价值。",blocks:[{type:"h",text:"一句话模型"},{type:"p",text:"队列是**先进先出（FIFO, First In First Out）**的线性结构。入队在队尾，出队在队头。它天然适合处理「按到达顺序、逐层展开」的问题。"},{type:"table",headers:["操作","复杂度","Python 写法"],rows:[["入队 enqueue","O(1)","q.append(x)"],["出队 dequeue","O(1)","q.popleft()"],["查看队头","O(1)","q[0]"],["判空","O(1)","not q"],["按值查找","O(n)","x in q"]]},{type:"note",tone:"warn",text:"用 list 实现队列时，`pop(0)` 是 O(n)，因为后面的所有元素都要前移。应该使用 `collections.deque`，它的两端操作都是 O(1)。"},{type:"code",caption:"deque-basics.py",code:`from collections import deque

q = deque()
q.append("A")       # 从队尾入队
q.append("B")
front = q[0]        # 查看队头
item = q.popleft()  # 从队头出队

print(front, item, list(q))   # A A ['B']`},{type:"h",text:"两个栈，如何拼成一个队列？"},{type:"p",text:"准备一个入队栈和一个出队栈。入队只压入 in_stack；出队时，如果 out_stack 为空，就把 in_stack 的全部元素倒过去，再弹出 out_stack 的栈顶。每个元素最多被搬运一次，所以**均摊** O(1)。"},{type:"h",text:"循环队列与滑动窗口"},{type:"p",text:"固定容量的队列可以用数组实现成环形：尾指针走到末尾后回到 0，避免整体搬移。双端队列（deque）则允许两端进出，是滑动窗口最值、BFS 等场景的常用工具。"},{type:"note",tone:"key",text:"BFS 的「逐层展开」依赖队列；一旦把队列换成栈，遍历顺序就会变成深度优先。"}]},applications:[{icon:"workflow",title:"任务调度与消息队列",text:"打印机、后台任务、消息中间件都用 FIFO 保证「先提交的先处理」。多个消费者可以共享同一个任务队列，实现削峰与解耦。",example:"RabbitMQ / 打印队列"},{icon:"network",title:"广度优先搜索",text:"BFS 从起点开始逐层扩展，第一次到达某个节点时的距离就是无权图的最短距离。队列保证了「层序」。",example:"迷宫最短步数"},{icon:"gauge",title:"滑动窗口与实时统计",text:"用双端队列维护窗口内的数据，淘汰过期元素，实时计算最大值、均值或请求数。",example:"最近 3 秒的请求数"}],complexity:[{operation:"入队",time:"O(1)"},{operation:"出队",time:"O(1)"},{operation:"查看队头",time:"O(1)"},{operation:"按值查找",time:"O(n)"},{operation:"空间",time:"O(n)"}],tools:[{name:"collections.deque",desc:"双端队列，队列首选"},{name:"queue.Queue",desc:"线程安全队列"},{name:"list",desc:"不推荐做队列，pop(0) 是 O(n)"},{name:"单调队列",desc:"维护滑动窗口最值"}],pitfalls:["用 list.pop(0) 出队会退化为 O(n)，请改用 deque.popleft()。","BFS 要在入队时标记已访问，否则同一节点可能被重复入队。","循环队列要区分「队空」和「队满」，用计数变量最简单。"],viz:"queue",exercises:[{id:"queue-1",title:"用两个栈实现队列",difficulty:2,prompt:"只使用两个栈实现一个队列，支持 `push`、`pop`、`peek` 和 `empty`。所有操作的**均摊**时间复杂度应为 O(1)。",points:["in_stack 负责入队","out_stack 负责出队","只有 out_stack 为空时，才把 in_stack 全部倒入"],signature:`class MyQueue:
    def push(self, x: int) -> None: ...
    def pop(self) -> int: ...
    def peek(self) -> int: ...
    def empty(self) -> bool: ...`,examples:[{input:"push(1), push(2), peek(), pop(), empty()",output:"1, 1, False",explain:"队头是 1，弹出 1 后仍不空"}],constraints:["1 <= x <= 9","所有操作均合法（不会从空队列弹出）"],starter:`class MyQueue:
    def __init__(self):
        # TODO: 两个栈
        pass

    def push(self, x: int) -> None:
        pass

    def pop(self) -> int:
        pass

    def peek(self) -> int:
        pass

    def empty(self) -> bool:
        pass


if __name__ == "__main__":
    q = MyQueue()
    q.push(1)
    q.push(2)
    print(q.peek(), q.pop(), q.empty())`,tests:[{name:"基础顺序",code:`q = MyQueue()
q.push(1)
q.push(2)
_check(q.peek(), 1, "队头")
_check(q.pop(), 1, "出队")
_check(q.empty(), False)
_check(q.pop(), 2)
_check(q.empty(), True)`},{name:"连续入队后出队",code:`q = MyQueue()
for i in range(5):
    q.push(i)
values = [q.pop() for _ in range(5)]
_check(values, [0, 1, 2, 3, 4], "FIFO 顺序")`},{name:"交替操作",code:`q = MyQueue()
q.push(1)
q.push(2)
_check(q.pop(), 1)
q.push(3)
_check(q.peek(), 2)
_check(q.pop(), 2)
_check(q.pop(), 3)
_check(q.empty(), True)`},{name:"倒入后继续入队",code:`q = MyQueue()
q.push(1)
q.push(2)
q.push(3)
_check(q.pop(), 1)
q.push(4)
_check(q.pop(), 2)
_check(q.pop(), 3)
_check(q.pop(), 4)`}],hints:["self._in = [] 用于 push，self._out = [] 用于 pop / peek。","push 直接 append 到 _in。","pop / peek 前，如果 _out 为空，就把 _in 的元素逐个 pop 到 _out。这样顺序反转两次，正好变成 FIFO。","empty 返回 not self._in and not self._out。"],solution:`class MyQueue:
    def __init__(self):
        self._in = []
        self._out = []

    def _move(self) -> None:
        if not self._out:
            while self._in:
                self._out.append(self._in.pop())

    def push(self, x: int) -> None:
        self._in.append(x)

    def pop(self) -> int:
        self._move()
        return self._out.pop()

    def peek(self) -> int:
        self._move()
        return self._out[-1]

    def empty(self) -> bool:
        return not self._in and not self._out`,solutionNote:"每个元素最多被搬运一次，均摊 O(1)。"},{id:"queue-2",title:"设计循环队列",difficulty:2,prompt:"设计一个容量为 `k` 的循环队列，支持入队、出队、查看队头 / 队尾和判空 / 判满。队列满了以后，新元素不能覆盖旧元素，入队应返回 False。",points:["用固定长度数组和头指针表示队列","尾位置可以由 (head + count) % k 算出","空队列的 front / rear 返回 -1"],signature:`class MyCircularQueue:
    def __init__(self, k: int): ...
    def enqueue(self, value: int) -> bool: ...
    def dequeue(self) -> bool: ...
    def front(self) -> int: ...
    def rear(self) -> int: ...
    def is_empty(self) -> bool: ...
    def is_full(self) -> bool: ...`,examples:[{input:"k=3, enqueue(1), enqueue(2), enqueue(3), enqueue(4)",output:"True, True, True, False",explain:"容量已满，第 4 次入队失败"},{input:"dequeue(), enqueue(4), rear()",output:"True, True, 4",explain:"新元素从环形缺口写回"}],constraints:["1 <= k <= 1000","0 <= value <= 1000"],starter:`class MyCircularQueue:
    def __init__(self, k: int):
        # TODO: 固定容量数组、head、count
        pass

    def enqueue(self, value: int) -> bool:
        pass

    def dequeue(self) -> bool:
        pass

    def front(self) -> int:
        pass

    def rear(self) -> int:
        pass

    def is_empty(self) -> bool:
        pass

    def is_full(self) -> bool:
        pass


if __name__ == "__main__":
    q = MyCircularQueue(3)
    print(q.enqueue(1), q.enqueue(2), q.enqueue(3), q.enqueue(4))`,tests:[{name:"基础入队与出队",code:`q = MyCircularQueue(3)
_check(q.enqueue(1), True)
_check(q.enqueue(2), True)
_check(q.front(), 1)
_check(q.rear(), 2)
_check(q.dequeue(), True)
_check(q.front(), 2)`},{name:"队满与拒绝覆盖",code:`q = MyCircularQueue(2)
_check(q.enqueue(1), True)
_check(q.enqueue(2), True)
_check(q.is_full(), True)
_check(q.enqueue(3), False, "队满时不应覆盖")
_check(q.front(), 1, "旧元素保持")`},{name:"环形回绕",code:`q = MyCircularQueue(3)
q.enqueue(1)
q.enqueue(2)
q.enqueue(3)
q.dequeue()
_check(q.enqueue(4), True, "空出的位置可以复用")
_check(q.rear(), 4)
_check(q.front(), 2)`},{name:"空队列",code:`q = MyCircularQueue(2)
_check(q.is_empty(), True)
_check(q.front(), -1)
_check(q.rear(), -1)
_check(q.dequeue(), False)`},{name:"反复回绕保持顺序",code:`q = MyCircularQueue(2)
q.enqueue(1)
q.enqueue(2)
_check(q.dequeue(), True)
q.enqueue(3)
_check(q.front(), 2)
_check(q.rear(), 3)
_check(q.dequeue(), True)
_check(q.dequeue(), True)
_check(q.is_empty(), True)`}],hints:["维护 self._data = [0] * k、self._head = 0、self._count = 0。","尾位置 = (head + count) % k；入队时写入该位置，然后 count += 1。","出队时 head = (head + 1) % k，count -= 1。","判满看 count == k，判空看 count == 0。"],solution:`class MyCircularQueue:
    def __init__(self, k: int):
        self._data = [0] * k
        self._cap = k
        self._head = 0
        self._count = 0

    def enqueue(self, value: int) -> bool:
        if self.is_full():
            return False
        index = (self._head + self._count) % self._cap
        self._data[index] = value
        self._count += 1
        return True

    def dequeue(self) -> bool:
        if self.is_empty():
            return False
        self._head = (self._head + 1) % self._cap
        self._count -= 1
        return True

    def front(self) -> int:
        if self.is_empty():
            return -1
        return self._data[self._head]

    def rear(self) -> int:
        if self.is_empty():
            return -1
        index = (self._head + self._count - 1) % self._cap
        return self._data[index]

    def is_empty(self) -> bool:
        return self._count == 0

    def is_full(self) -> bool:
        return self._count == self._cap`,solutionNote:"所有操作 O(1)，空间 O(k)。"},{id:"queue-3",title:"滑动窗口最大值",difficulty:3,prompt:"给定整数列表和窗口大小 `k`，窗口从最左端滑到最右端，每次向右移动一位。返回每个窗口中的最大值。",points:["朴素做法每个窗口扫一遍，是 O(nk)","用双端队列保存「可能成为最大值」的下标","队列中的值从队头到队尾递减"],signature:"def sliding_window_max(nums: list[int], k: int) -> list[int]:",examples:[{input:"nums = [1,3,-1,-3,5,3,6,7], k = 3",output:"[3,3,5,5,6,7]"},{input:"nums = [9,8,7,6], k = 2",output:"[9,8,7]"}],constraints:["1 <= len(nums) <= 10^5","1 <= k <= len(nums)"],starter:`def sliding_window_max(nums: list[int], k: int) -> list[int]:
    """返回每个长度为 k 的窗口的最大值。"""
    # TODO: 单调队列，存下标
    pass


if __name__ == "__main__":
    print(sliding_window_max([1, 3, -1, -3, 5, 3, 6, 7], 3))`,tests:[{name:"经典用例",code:`_check(
    sliding_window_max([1, 3, -1, -3, 5, 3, 6, 7], 3),
    [3, 3, 5, 5, 6, 7],
)`},{name:"递减序列",code:"_check(sliding_window_max([9, 8, 7, 6], 2), [9, 8, 7])"},{name:"递增序列",code:"_check(sliding_window_max([1, 2, 3, 4], 2), [2, 3, 4])"},{name:"k 等于 1 或数组长度",code:`_check(sliding_window_max([4, 2, 7], 1), [4, 2, 7])
_check(sliding_window_max([4, 2, 7], 3), [7])`},{name:"重复值",code:"_check(sliding_window_max([2, 2, 2, 1, 4], 3), [2, 2, 4])"}],hints:["队列里保存下标，不保存值。","新元素 nums[i] 到来时，从队尾弹出所有「值不大于它」的下标；它们不可能再成为最大值。","把 i 放入队尾；如果队头下标已经滑出窗口（<= i - k），就从队头弹出。","当 i >= k - 1 时，队头对应的值就是当前窗口最大值。"],solution:`from collections import deque


def sliding_window_max(nums: list[int], k: int) -> list[int]:
    dq = deque()
    result = []
    for i, value in enumerate(nums):
        while dq and nums[dq[-1]] <= value:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            result.append(nums[dq[0]])
    return result`,solutionNote:"每个下标最多入队、出队一次，O(n) 时间、O(k) 空间。"},{id:"queue-4",title:"最近的请求次数",difficulty:1,prompt:"实现 `RecentCounter` 类，记录最近 3000 毫秒内发生的请求数。`ping(t)` 会在时间 `t` 收到一个新请求，返回过去 3000 毫秒内（包含 `t - 3000`）的请求总数。时间严格递增。",points:["队列保存请求时间戳","每次 ping 先入队","把早于 t - 3000 的请求从队头移除"],signature:`class RecentCounter:
    def __init__(self): ...
    def ping(self, t: int) -> int: ...`,examples:[{input:"ping(1), ping(100), ping(3001), ping(3002)",output:"1, 2, 3, 3",explain:"3002 时，1 已经过期，剩下 100、3001、3002"}],constraints:["1 <= t <= 10^9","每次 ping 的 t 严格递增","最多调用 10^4 次"],starter:`class RecentCounter:
    def __init__(self):
        # TODO: 初始化队列
        pass

    def ping(self, t: int) -> int:
        pass


if __name__ == "__main__":
    c = RecentCounter()
    for t in [1, 100, 3001, 3002]:
        print(c.ping(t))`,tests:[{name:"经典序列",code:`c = RecentCounter()
_check(c.ping(1), 1)
_check(c.ping(100), 2)
_check(c.ping(3001), 3)
_check(c.ping(3002), 3)`},{name:"边界包含",code:`c = RecentCounter()
c.ping(1)
_check(c.ping(3000), 2, "t-3000 的请求仍有效")
_check(c.ping(3001), 3, "3001 时 1 仍在窗口内")
_check(c.ping(3002), 3, "3002 时 1 才过期")`},{name:"稀疏请求",code:`c = RecentCounter()
_check(c.ping(10), 1)
_check(c.ping(5000), 1, "之前的请求全部过期")`},{name:"连续请求",code:`c = RecentCounter()
for i in range(1, 6):
    last = c.ping(i)
_check(last, 5)`}],hints:["用 deque 保存时间戳。ping 时先 append(t)。","while 队头 < t - 3000: popleft()，把过期请求移出。","返回 len(self._q)。每个请求最多进出一次，均摊 O(1)。"],solution:`from collections import deque


class RecentCounter:
    def __init__(self):
        self._q = deque()

    def ping(self, t: int) -> int:
        self._q.append(t)
        while self._q[0] < t - 3000:
            self._q.popleft()
        return len(self._q)`,solutionNote:"均摊 O(1)：每个请求最多入队、出队一次。"}]},Lu=`class _Node:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def _build(values):
    dummy = _Node()
    tail = dummy
    for value in values:
        tail.next = _Node(value)
        tail = tail.next
    return dummy.next


def _to_list(head):
    values = []
    while head is not None:
        values.append(head.val)
        head = head.next
    return values
`,k_={id:"linked-list",number:"04",title:"链表",en:"Linked List",level:"核心",accent:"violet",minutes:25,tagline:"用指针把分散的节点串成一条链。",summary:"理解节点、指针与哨兵，掌握反转、快慢指针、合并与删除，写出不丢链的链表代码。",definition:{lead:"链表由一个个节点组成，每个节点保存值和指向下一个节点的指针。节点在内存里不必相邻，靠指针串成一条链。",blocks:[{type:"h",text:"一句话模型"},{type:"p",text:"数组的代价是「插入要搬移」，链表的代价是「访问要走路」。已知前驱节点时，链表插入 / 删除只需改几条指针，是 O(1)；但想拿到第 k 个节点，必须从头走 k 步。"},{type:"table",headers:["操作","数组","链表"],rows:[["访问第 k 个","O(1)","O(n)"],["头部插入","O(n)","O(1)"],["已知节点后插入","O(n)","O(1)"],["删除已知前驱后的节点","O(n)","O(1)"],["按值查找","O(n)","O(n)"],["额外空间","低（连续）","高（每节点存指针）"]]},{type:"code",caption:"linked-list-basics.py",code:`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


a = ListNode(1)
b = ListNode(2)
c = ListNode(3)
a.next = b
b.next = c

current = a
while current:
    print(current.val)
    current = current.next`},{type:"h",text:"哨兵节点：让头节点不再特殊"},{type:"p",text:"当头节点可能被删除或替换时，代码里会出现大量 `if head is None` 分支。加一个不存业务数据的 `dummy` 节点指向 head，最后返回 `dummy.next`，就能统一处理所有位置。"},{type:"h",text:"快慢指针"},{type:"p",text:"两个指针以不同速度前进：快指针一次两步，慢指针一次一步。它们能判断环、找中点、找倒数第 k 个节点，而且不需要知道链表长度。"},{type:"note",tone:"warn",text:"改指针前先保存 `next`。如果先执行 `curr.next = prev`，又没有提前存下原来的下一个节点，后半条链就永久丢失了。"}]},applications:[{icon:"zap",title:"LRU 缓存",text:"哈希表负责 O(1) 定位，双向链表负责 O(1) 调整顺序。访问一个键就把它移到链表头部，容量满时删除尾部。",example:"dict + 双向链表"},{icon:"list",title:"历史记录与播放列表",text:"浏览器历史、音乐播放队列需要在任意位置插入、删除和移动节点，链表不需要搬移其他元素。",example:"上一条 / 下一条"},{icon:"boxes",title:"内存分配与文件系统",text:"操作系统用空闲块链表管理不连续的内存；文件系统用链式结构把分散的磁盘块串起来。",example:"free list / inode"}],complexity:[{operation:"访问第 k 个",time:"O(n)",note:"从头走"},{operation:"头部插入",time:"O(1)"},{operation:"已知节点后插入",time:"O(1)"},{operation:"删除（已知前驱）",time:"O(1)"},{operation:"查找",time:"O(n)"}],tools:[{name:"ListNode",desc:"手写节点类，val + next"},{name:"dummy 哨兵",desc:"统一处理头部边界"},{name:"快慢指针",desc:"环检测、找中点"},{name:"OrderedDict",desc:"内部是哈希表 + 双向链表"}],pitfalls:["改指针前不保存 next，导致断链。","删除节点时忘记找前驱；单链表无法直接回头。","遍历时没有判断 None，访问 .next 触发 AttributeError。"],viz:"linked-list",exercises:[{id:"linked-list-1",title:"反转链表",difficulty:1,prompt:"给定单链表的头节点 `head`，反转整条链表，并返回新的头节点。要求原地修改指针，不要创建新的节点。",points:["维护 prev、curr 两个指针","每次先用 next_node 保存 curr.next","遍历结束后 prev 就是新的头节点"],signature:"def reverse_list(head: ListNode | None) -> ListNode | None:",examples:[{input:"1 → 2 → 3 → 4 → 5",output:"5 → 4 → 3 → 2 → 1"},{input:"None",output:"None"},{input:"1",output:"1"}],constraints:["0 <= 节点数 <= 5000"],starter:`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def reverse_list(head: ListNode | None) -> ListNode | None:
    # TODO: 迭代反转指针
    pass


if __name__ == "__main__":
    # 构造 1 -> 2 -> 3
    head = ListNode(1, ListNode(2, ListNode(3)))
    result = reverse_list(head)
    while result:
        print(result.val, end=" ")
        result = result.next`,testSetup:Lu,tests:[{name:"五个节点",code:"_check(_to_list(reverse_list(_build([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1])"},{name:"空链表与单节点",code:`_check(_to_list(reverse_list(None)), [])
_check(_to_list(reverse_list(_build([7]))), [7])`},{name:"两个节点",code:"_check(_to_list(reverse_list(_build([1, 2]))), [2, 1])"},{name:"重复值",code:"_check(_to_list(reverse_list(_build([1, 1, 2, 1]))), [1, 2, 1, 1])"}],hints:["初始化 prev = None，curr = head。","循环条件为 while curr: 先保存 next_node = curr.next。","执行 curr.next = prev，然后 prev = curr、curr = next_node。","循环结束后返回 prev。"],solution:`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def reverse_list(head: ListNode | None) -> ListNode | None:
    prev = None
    curr = head
    while curr:
        next_node = curr.next
        curr.next = prev
        prev = curr
        curr = next_node
    return prev`,solutionNote:"一次遍历，O(n) 时间、O(1) 空间。"},{id:"linked-list-2",title:"环形链表",difficulty:2,prompt:"给定一个链表的头节点，判断链表中是否有环。如果有某个节点可以通过连续跟随 `next` 再次到达，就说明有环。",points:["使用 Floyd 快慢指针","快指针每次走两步，慢指针每次走一步","如果快指针遇到 None，说明没有环"],signature:"def has_cycle(head: ListNode | None) -> bool:",examples:[{input:"3 → 2 → 0 → -4，尾部指回 2",output:"True"},{input:"1 → 2，无环",output:"False"},{input:"1，指向自己",output:"True"}],constraints:["0 <= 节点数 <= 10^4"],starter:`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def has_cycle(head: ListNode | None) -> bool:
    # TODO: 快慢指针
    pass


if __name__ == "__main__":
    # 构造一个环
    a = ListNode(1)
    b = ListNode(2)
    a.next = b
    b.next = a
    print(has_cycle(a))`,testSetup:Lu,tests:[{name:"有环",code:`head = _build([3, 2, 0, -4])
tail = head.next.next.next
tail.next = head.next
_check(has_cycle(head), True)`},{name:"无环",code:`_check(has_cycle(_build([1, 2, 3])), False)
_check(has_cycle(_build([1, 2])), False)`},{name:"自环",code:`head = _build([1])
head.next = head
_check(has_cycle(head), True)`},{name:"空链表与单节点无环",code:`_check(has_cycle(None), False)
_check(has_cycle(_build([5])), False)`},{name:"长链表成环",code:`head = _build(list(range(20)))
tail = head
while tail.next:
    tail = tail.next
tail.next = head.next.next.next
_check(has_cycle(head), True)`}],hints:["慢指针 slow 每次走 1 步，快指针 fast 每次走 2 步。","如果链表无环，fast 或 fast.next 会先变成 None，此时返回 False。","如果有环，fast 一定会在环内追上 slow，此时返回 True。"],solution:`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def has_cycle(head: ListNode | None) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,solutionNote:"O(n) 时间、O(1) 空间，不需要额外的 visited 集合。"},{id:"linked-list-3",title:"合并两个有序链表",difficulty:2,prompt:"给定两个升序单链表，把它们合并成一个新的升序链表，并返回新链表的头节点。新链表应由原来的节点拼接而成。",points:["用 dummy 哨兵简化头节点处理","每次选择较小的节点接到结果尾部","其中一个链表走完后，直接接上另一个"],signature:"def merge_two_lists(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:",examples:[{input:"1 → 2 → 4，1 → 3 → 4",output:"1 → 1 → 2 → 3 → 4 → 4"},{input:"None，0",output:"0"},{input:"None，None",output:"None"}],constraints:["0 <= 每个链表节点数 <= 50","节点值按非递减顺序排列"],starter:`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def merge_two_lists(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:
    # TODO: dummy 节点 + 双指针
    pass


if __name__ == "__main__":
    a = ListNode(1, ListNode(2, ListNode(4)))
    b = ListNode(1, ListNode(3, ListNode(4)))
    result = merge_two_lists(a, b)
    while result:
        print(result.val, end=" ")
        result = result.next`,testSetup:Lu,tests:[{name:"交错合并",code:`result = merge_two_lists(_build([1, 2, 4]), _build([1, 3, 4]))
_check(_to_list(result), [1, 1, 2, 3, 4, 4])`},{name:"一边为空",code:`_check(_to_list(merge_two_lists(None, _build([0]))), [0])
_check(_to_list(merge_two_lists(_build([1, 2]), None)), [1, 2])`},{name:"两边都为空",code:"_check(_to_list(merge_two_lists(None, None)), [])"},{name:"一边整体更小",code:`_check(
    _to_list(merge_two_lists(_build([1, 2, 3]), _build([4, 5, 6]))),
    [1, 2, 3, 4, 5, 6],
)`},{name:"大量重复值",code:`_check(
    _to_list(merge_two_lists(_build([1, 1, 1]), _build([2, 2]))),
    [1, 1, 1, 2, 2],
)`}],hints:["创建 dummy = ListNode()，用 tail 指向结果链表的末尾。","当 l1 和 l2 都非空时，比较值，把较小的节点接到 tail.next，并移动对应指针。","循环结束后，把未走完的链表直接接到 tail.next。","返回 dummy.next。"],solution:`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def merge_two_lists(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:
    dummy = ListNode()
    tail = dummy
    while l1 and l2:
        if l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next
    tail.next = l1 if l1 else l2
    return dummy.next`,solutionNote:"每个节点只访问一次，O(m + n) 时间、O(1) 额外空间（忽略返回链表本身）。"},{id:"linked-list-4",title:"删除倒数第 N 个节点",difficulty:3,prompt:"给定链表头节点和整数 `n`，删除链表的倒数第 `n` 个节点，并返回头节点。`n` 一定在 1 到链表长度之间。",points:["使用 dummy 处理删除头节点的情况","快指针先走 n + 1 步","快指针到末尾时，慢指针正好在待删除节点的前一个"],signature:"def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:",examples:[{input:"1 → 2 → 3 → 4 → 5，n = 2",output:"1 → 2 → 3 → 5"},{input:"1，n = 1",output:"None"},{input:"1 → 2，n = 1",output:"1"}],constraints:["1 <= 链表长度 <= 30","1 <= n <= 链表长度"],starter:`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:
    # TODO: dummy + 快慢指针
    pass


if __name__ == "__main__":
    head = ListNode(1, ListNode(2, ListNode(3, ListNode(4, ListNode(5)))))
    result = remove_nth_from_end(head, 2)
    while result:
        print(result.val, end=" ")
        result = result.next`,testSetup:Lu,tests:[{name:"删除中间节点",code:"_check(_to_list(remove_nth_from_end(_build([1, 2, 3, 4, 5]), 2)), [1, 2, 3, 5])"},{name:"删除头节点",code:"_check(_to_list(remove_nth_from_end(_build([1, 2, 3, 4, 5]), 5)), [2, 3, 4, 5])"},{name:"删除尾节点",code:"_check(_to_list(remove_nth_from_end(_build([1, 2, 3, 4, 5]), 1)), [1, 2, 3, 4])"},{name:"单节点链表",code:"_check(_to_list(remove_nth_from_end(_build([7]), 1)), [])"},{name:"两个节点",code:`_check(_to_list(remove_nth_from_end(_build([1, 2]), 1)), [1])
_check(_to_list(remove_nth_from_end(_build([1, 2]), 2)), [2])`}],hints:["dummy.next = head，快慢指针都从 dummy 出发。","让 fast 先走 n + 1 步，这样 fast 到 None 时，slow 正好停在待删除节点的前一个。","执行 slow.next = slow.next.next 完成删除。","返回 dummy.next，即使删除的是原头节点也正确。"],solution:`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n + 1):
        fast = fast.next
    while fast:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next
    return dummy.next`,solutionNote:"一次遍历，O(n) 时间、O(1) 空间。"}]},E_={id:"hash-table",number:"05",title:"哈希表",en:"Hash Table",level:"核心",accent:"rose",minutes:25,tagline:"用哈希函数，把查找变成一次跳转。",summary:"从哈希函数、冲突处理到 Python dict / set，理解平均 O(1) 从何而来，以及它最坏什么时候退化。",definition:{lead:"哈希表先用哈希函数把 key 变成一个桶的下标，再把 value 放进去。理想情况下，查找不需要遍历，直接跳到对应的桶。",blocks:[{type:"h",text:"一句话模型"},{type:"p",text:"哈希表的核心是映射：`key → 哈希值 → 桶下标`。两个不同的 key 可能落到同一个桶，这叫**哈希冲突**。冲突无法完全避免，工程上用链地址法或开放寻址法处理。"},{type:"code",caption:"hash-basics.py",code:`scores = {"Ada": 98, "Linus": 95}

scores["Grace"] = 100     # 插入 / 更新
ada = scores["Ada"]       # 按 key 查找
scores.pop("Linus")       # 删除
exists = "Grace" in scores

print(ada, exists, len(scores))`},{type:"h",text:"冲突处理：链地址法"},{type:"p",text:"每个桶保存一个链表（或列表）。多个 key 哈希到同一个位置时，就依次挂在桶后面。查找时先定位桶，再在桶内比较 key。只要哈希分布均匀、桶内元素少，平均查找仍是 O(1)。"},{type:"steps",items:[{title:"计算哈希值",text:"用哈希函数把任意 key 转换成一个整数。"},{title:"映射到桶",text:"对桶的数量取模，得到数组下标。"},{title:"桶内比较",text:"遍历桶中的键值对，用 == 判断 key 是否相等。"},{title:"扩容与再哈希",text:"元素变多、负载因子过高时，扩大桶数组并重新分布元素，维持 O(1) 均摊。"}]},{type:"h",text:"Python 的 dict 与 set"},{type:"p",text:"`dict` 是哈希表的工程实现：插入顺序被保留（3.7+），平均查找 O(1)，最坏 O(n)。`set` 是只有 key、没有 value 的哈希表。作为 key 的对象必须可哈希，因此 list 不能当 key，tuple 可以。"},{type:"note",tone:"warn",text:"哈希表的 O(1) 是**平均**复杂度。极端冲突时（例如所有 key 都落到同一个桶）会退化为 O(n)。Python 的字符串哈希带随机盐，同一个字符串在不同进程里的哈希值通常不同。"},{type:"note",tone:"key",text:"「判断是否出现过」「统计次数」「两数之和」「分组」——看到这些信号，先想 dict / set。"}]},applications:[{icon:"database",title:"缓存与索引",text:"缓存用 key 快速找到已计算的结果；数据库的哈希索引用哈希表定位记录。O(1) 的查找是这些系统的性能基础。",example:"Redis SET / GET"},{icon:"scan",title:"去重与计数",text:"set 天然去重；Counter 统计词频、访问次数、投票结果。两行代码就能完成过去需要双重循环的统计。",example:"set(words) / Counter(words)"},{icon:"globe",title:"路由、会话与符号表",text:"Web 路由把路径映射到处理函数；会话表用 session id 找用户；编译器用符号表把变量名映射到类型和地址。",example:"/users/:id → handler"}],complexity:[{operation:"查找",time:"O(1)",note:"平均；最坏 O(n)"},{operation:"插入",time:"O(1)",note:"均摊"},{operation:"删除",time:"O(1)",note:"平均"},{operation:"遍历",time:"O(n)"},{operation:"空间",time:"O(n)",note:"通常有负载因子"}],tools:[{name:"dict",desc:"键值映射，保留插入顺序"},{name:"set",desc:"去重与成员判断"},{name:"collections.Counter",desc:"计数器，统计频次"},{name:"collections.defaultdict",desc:"自动初始化缺失的 key"}],pitfalls:["遍历 dict 时修改它，会抛 RuntimeError；先 list(d.items()) 或改完再遍历。","list 不可哈希，不能作为 dict 的 key；需要时转成 tuple。","哈希值可能随进程变化，不要把它持久化或用于跨进程比较。"],viz:"hash-table",exercises:[{id:"hash-table-1",title:"两数之和",difficulty:1,prompt:"给定整数列表 `nums` 和目标值 `target`，找出两个不同的下标，使它们对应的元素之和等于 target。返回这两个下标，并且**按升序排列**。保证恰好存在一组答案。",points:["用字典记录「已经见过的值 → 下标」","对每个数，先查 target - x 是否见过","返回前排序，保证结果稳定"],signature:"def two_sum(nums: list[int], target: int) -> list[int]:",examples:[{input:"nums = [2,7,11,15], target = 9",output:"[0, 1]"},{input:"nums = [3,2,4], target = 6",output:"[1, 2]"},{input:"nums = [3,3], target = 6",output:"[0, 1]"}],constraints:["2 <= len(nums) <= 10^4","只有一个有效答案","不能重复使用同一个下标"],starter:`def two_sum(nums: list[int], target: int) -> list[int]:
    """返回和为 target 的两个下标（升序）。"""
    # TODO: 哈希表记录已访问的值
    pass


if __name__ == "__main__":
    print(two_sum([2, 7, 11, 15], 9))`,tests:[{name:"基础用例",code:"_check(two_sum([2, 7, 11, 15], 9), [0, 1])"},{name:"答案不在开头",code:`_check(two_sum([3, 2, 4], 6), [1, 2])
_check(two_sum([-3, 4, 3, 90], 0), [0, 2])`},{name:"相同值不同下标",code:'_check(two_sum([3, 3], 6), [0, 1], "同一个值可以使用两次，但下标不同")'},{name:"负数与零",code:`_check(two_sum([-1, -2, -3, -4, -5], -8), [2, 4])
_check(two_sum([0, 4, 3, 0], 0), [0, 3])`},{name:"长列表",code:`nums = list(range(1000)) + [5000]
_check(two_sum(nums, 5000 + 999), [999, 1000])`}],hints:["创建一个空字典 seen，key 是数字，value 是下标。","遍历 nums，对于每个 x，先检查 target - x 是否在 seen 中。","如果存在，返回排序后的两个下标；否则把 x 和当前下标存入 seen。"],solution:`def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, value in enumerate(nums):
        need = target - value
        if need in seen:
            return sorted([seen[need], i])
        seen[value] = i
    return []`,solutionNote:"一次遍历，O(n) 时间、O(n) 空间。"},{id:"hash-table-2",title:"设计哈希映射",difficulty:2,prompt:"不使用 Python 内置的 dict，设计一个哈希映射，支持 `put(key, value)`、`get(key)` 和 `remove(key)`。`get` 在 key 不存在时返回 -1。请使用**链地址法**处理冲突。",points:["桶数组 + 每个桶一个列表","桶下标可以用 key % 桶数量","put 已存在的 key 是更新，不是重复插入"],signature:`class MyHashMap:
    def put(self, key: int, value: int) -> None: ...
    def get(self, key: int) -> int: ...
    def remove(self, key: int) -> None: ...`,examples:[{input:"put(1, 1), put(2, 2), get(1), get(3)",output:"None, None, 1, -1"},{input:"put(2, 1), get(2), remove(2), get(2)",output:"None, 1, None, -1"}],constraints:["0 <= key, value <= 10^6","最多调用 10^4 次","不要直接使用 dict 作为底层存储"],starter:`class MyHashMap:
    def __init__(self):
        # TODO: 创建固定数量的桶
        pass

    def put(self, key: int, value: int) -> None:
        pass

    def get(self, key: int) -> int:
        pass

    def remove(self, key: int) -> None:
        pass


if __name__ == "__main__":
    m = MyHashMap()
    m.put(1, 1)
    m.put(2, 2)
    print(m.get(1), m.get(3))`,tests:[{name:"基础增查改",code:`m = MyHashMap()
m.put(1, 1)
m.put(2, 2)
_check(m.get(1), 1)
_check(m.get(2), 2)
_check(m.get(3), -1, "不存在的 key")
m.put(2, 20)
_check(m.get(2), 20, "更新已有 key")`},{name:"删除",code:`m = MyHashMap()
m.put(5, 50)
m.remove(5)
_check(m.get(5), -1)
m.remove(5)
_check(m.get(5), -1, "重复删除不应报错")`},{name:"冲突桶",code:`m = MyHashMap()
m.put(1, 10)
m.put(770, 20)   # 1 和 770 在 769 个桶时同余
m.put(1539, 30)
_check(m.get(1), 10)
_check(m.get(770), 20)
_check(m.get(1539), 30)
m.remove(770)
_check(m.get(1), 10, "删除冲突项不应影响同桶其他 key")`},{name:"负数与零",code:`m = MyHashMap()
m.put(0, 7)
m.put(-5, 9)
_check(m.get(0), 7)
_check(m.get(-5), 9)
m.remove(-5)
_check(m.get(-5), -1)`},{name:"大量键值",code:`m = MyHashMap()
for i in range(200):
    m.put(i * 7, i)
for i in range(200):
    _check(m.get(i * 7), i)
for i in range(0, 200, 2):
    m.remove(i * 7)
for i in range(200):
    expected = -1 if i % 2 == 0 else i
    _check(m.get(i * 7), expected)`}],hints:["在 __init__ 中创建 self._buckets = [[] for _ in range(769)]。","用一个辅助方法 _index(key) 返回 key % len(self._buckets)。","put：遍历桶，如果找到相同 key 就更新 value；否则 append([key, value])。","get / remove：遍历桶，用 enumerate 找到位置；remove 时 pop。"],solution:`class MyHashMap:
    def __init__(self):
        self._size = 769
        self._buckets = [[] for _ in range(self._size)]

    def _index(self, key: int) -> int:
        return key % self._size

    def put(self, key: int, value: int) -> None:
        bucket = self._buckets[self._index(key)]
        for pair in bucket:
            if pair[0] == key:
                pair[1] = value
                return
        bucket.append([key, value])

    def get(self, key: int) -> int:
        bucket = self._buckets[self._index(key)]
        for k, v in bucket:
            if k == key:
                return v
        return -1

    def remove(self, key: int) -> None:
        bucket = self._buckets[self._index(key)]
        for i, (k, _value) in enumerate(bucket):
            if k == key:
                bucket.pop(i)
                return`,solutionNote:"固定 769 个桶只是教学简化；真实实现会根据负载因子动态扩容。"},{id:"hash-table-3",title:"字母异位词分组",difficulty:2,prompt:"给定一个字符串列表，把互为字母异位词的字符串分到同一组。字母异位词由相同字母重新排列而成。返回分组列表，**组内和组间顺序都不限**。",points:["异位词排序后得到相同的字符串","用排序后的字符串作为哈希表的 key","也可以统计 26 个字母的出现次数作为 key"],signature:"def group_anagrams(words: list[str]) -> list[list[str]]:",examples:[{input:'["eat","tea","tan","ate","nat","bat"]',output:'[["eat","tea","ate"], ["tan","nat"], ["bat"]]（顺序不限）'},{input:'[""]',output:'[[""]]'},{input:'["a"]',output:'[["a"]]'}],constraints:["0 <= len(words) <= 10^4","words[i] 只包含小写英文字母"],starter:`def group_anagrams(words: list[str]) -> list[list[str]]:
    """把字母异位词分组。"""
    # TODO: 用排序后的字符串做 key
    pass


if __name__ == "__main__":
    print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))`,tests:[{name:"经典用例",code:`result = group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
_normalized = sorted([sorted(group) for group in result])
_expected = sorted(
    [sorted(group) for group in [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]]
)
_check(_normalized, _expected)`},{name:"空字符串",code:'_check(group_anagrams([""]), [[""]])'},{name:"没有异位词",code:`result = group_anagrams(["abc", "def"])
_check(sorted([sorted(g) for g in result]), sorted([["abc"], ["def"]]))`},{name:"多个同组",code:`result = group_anagrams(["aab", "aba", "baa", "abb"])
_check(sorted([sorted(g) for g in result]), [["aab", "aba", "baa"], ["abb"]])`},{name:"空列表",code:"_check(group_anagrams([]), [])"}],hints:["两个词是异位词，当且仅当它们排序后的字符串相同。",'用字典 groups：key 是 "".join(sorted(word))，value 是这一组的单词列表。',"遍历结束后返回 list(groups.values())。"],solution:`def group_anagrams(words: list[str]) -> list[list[str]]:
    groups = {}
    for word in words:
        key = "".join(sorted(word))
        groups.setdefault(key, []).append(word)
    return list(groups.values())`,solutionNote:"每个单词排序 O(m log m)，总体 O(n · m log m)。若用 26 位计数当 key，可降到 O(n · m)。"},{id:"hash-table-4",title:"最长连续序列",difficulty:3,prompt:"给定一个未排序的整数列表，找出最长的连续数字序列的长度。元素在序列中不必相邻，例如 `[100, 4, 200, 1, 3, 2]` 的最长连续序列是 `[1, 2, 3, 4]`，长度为 4。要求 O(n) 时间复杂度。",points:["先把所有数字放进 set，实现 O(1) 查询","只从序列的起点开始扩展：x - 1 不在 set 中","每个数字最多被访问常数次"],signature:"def longest_consecutive(nums: list[int]) -> int:",examples:[{input:"[100, 4, 200, 1, 3, 2]",output:"4"},{input:"[0,3,7,2,5,8,4,6,0,1]",output:"9",explain:"0..8 连续"},{input:"[]",output:"0"}],constraints:["0 <= len(nums) <= 10^5","-10^9 <= nums[i] <= 10^9"],starter:`def longest_consecutive(nums: list[int]) -> int:
    """返回最长连续序列的长度。"""
    # TODO: set + 只从序列起点扩展
    pass


if __name__ == "__main__":
    print(longest_consecutive([100, 4, 200, 1, 3, 2]))`,tests:[{name:"基础用例",code:"_check(longest_consecutive([100, 4, 200, 1, 3, 2]), 4)"},{name:"包含重复值",code:"_check(longest_consecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9)"},{name:"空列表与单元素",code:`_check(longest_consecutive([]), 0)
_check(longest_consecutive([10]), 1)`},{name:"负数序列",code:`_check(longest_consecutive([-3, -2, -1, 5, 6]), 3)
_check(longest_consecutive([-3, -2, -1, 0, 1]), 5)`},{name:"无相邻元素",code:`_check(longest_consecutive([1, 3, 5, 7]), 1)
_check(longest_consecutive([2, 4, 6, 8, 10]), 1)`}],hints:["用 values = set(nums)，既去重又获得 O(1) 查询。","只对「序列起点」x 启动扩展：如果 x - 1 不在 values 中。","从 x 开始不断检查 x + 1、x + 2……直到断掉，记录长度。","每个数字只会作为某个序列的成员被访问一次，整体 O(n)。"],solution:`def longest_consecutive(nums: list[int]) -> int:
    values = set(nums)
    best = 0
    for value in values:
        if value - 1 not in values:
            current = value
            length = 1
            while current + 1 in values:
                current += 1
                length += 1
            best = max(best, length)
    return best`,solutionNote:"O(n) 时间、O(n) 空间。外层循环只从起点扩展，所以每个元素最多被访问两次。"}]},Gu=`class _Node:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def _build(values):
    if not values or values[0] is None:
        return None
    root = _Node(values[0])
    queue = [root]
    head = 0
    i = 1
    while head < len(queue) and i < len(values):
        node = queue[head]
        head += 1
        if i < len(values) and values[i] is not None:
            node.left = _Node(values[i])
            queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = _Node(values[i])
            queue.append(node.right)
        i += 1
    return root
`,z_={id:"binary-tree",number:"06",title:"二叉树",en:"Binary Tree",level:"核心",accent:"lime",minutes:28,tagline:"一对左右分叉，把层级关系写进结构。",summary:"掌握四种遍历、递归思维与 BST 的有序性，学会用边界而不是父子关系验证二叉搜索树。",definition:{lead:"二叉树是每个节点最多有两个孩子的树。它用「左 / 右」两个指针表达层级关系，是文件系统、数据库索引、表达式解析的共同骨架。",blocks:[{type:"h",text:"一句话模型"},{type:"p",text:"树是递归定义的：一个节点，加上左子树和右子树，而子树本身也是树。绝大多数树题都可以写成「处理当前节点 + 递归处理左右子树」。"},{type:"code",caption:"tree-basics.py",code:`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


root = TreeNode(2,
    TreeNode(1),
    TreeNode(3),
)

print(root.val)          # 2
print(root.left.val)     # 1
print(root.right.val)    # 3`},{type:"h",text:"四种遍历"},{type:"table",headers:["遍历","顺序","典型用途"],rows:[["前序 preorder","根 → 左 → 右","复制树、序列化、前缀表达式"],["中序 inorder","左 → 根 → 右","BST 得到升序序列"],["后序 postorder","左 → 右 → 根","释放内存、计算子树结果"],["层序 level-order","按层从左到右","按层处理、最短路、打印树"]]},{type:"p",text:"前序、中序、后序本质是 DFS，可以用递归或显式栈；层序是 BFS，需要队列。遍历所有节点的时间都是 O(n)，递归空间是 O(h)，h 为树高。"},{type:"h",text:"二叉搜索树（BST）"},{type:"p",text:"BST 规定：左子树所有节点都小于根，右子树所有节点都大于根。于是查找时可以每次排除一半子树，平均 O(log n)。**注意是对整棵子树约束，而不只是父子节点比较。**"},{type:"note",tone:"warn",text:"验证 BST 时，只检查 `左孩子 < 根 < 右孩子` 是不够的。必须把允许的上下界一路传下去，或者利用「中序遍历必须严格递增」。"},{type:"note",tone:"key",text:"写递归先定义清楚函数含义：它接收什么、返回什么、对左右子树做了什么。把这三件事写清楚，代码通常只要几行。"}]},applications:[{icon:"folders",title:"文件系统与组织架构",text:"目录树、DOM 树、公司组织架构都是层级结构。遍历、查找、统计子树大小，本质都是树上的递归。",example:"/home/user/project"},{icon:"database",title:"数据库索引",text:"B 树 / B+ 树是二叉搜索树的多路变体，用有序性把磁盘查找从全表扫描降到对数级。",example:"MySQL InnoDB 索引"},{icon:"git",title:"表达式树与决策树",text:"编译器把 `a + b * c` 解析成表达式树；机器学习用决策树按条件分叉；游戏 AI 用行为树组织决策。",example:"AST / decision tree"}],complexity:[{operation:"遍历所有节点",time:"O(n)"},{operation:"BST 查找",time:"O(log n)*",note:"平均；最坏 O(n)"},{operation:"BST 插入 / 删除",time:"O(log n)*",note:"平均"},{operation:"递归空间",time:"O(h)",note:"h 为树高"},{operation:"层序遍历空间",time:"O(w)",note:"w 为最大宽度"}],tools:[{name:"TreeNode",desc:"手写节点：val + left + right"},{name:"递归",desc:"最自然的树遍历方式"},{name:"deque",desc:"层序遍历的队列"},{name:"上下界",desc:"验证 BST 的关键技巧"}],pitfalls:["验证 BST 只比较父子节点，忽略祖先约束。","递归没有处理空节点，或空树返回了错误的基础值。","深度很大时递归可能超过 Python 默认递归限制。"],viz:"binary-tree",exercises:[{id:"binary-tree-1",title:"二叉树的中序遍历",difficulty:1,prompt:"给定二叉树的根节点，返回它的中序遍历结果：先遍历左子树，再访问根，最后遍历右子树。",points:["递归顺序是 左 → 根 → 右","空节点返回空列表","也可以使用显式栈做迭代"],signature:"def inorder_traversal(root: TreeNode | None) -> list[int]:",examples:[{input:"[1, null, 2, 3]",output:"[1, 3, 2]"},{input:"[1, 2, 3, 4, 5]",output:"[4, 2, 5, 1, 3]"},{input:"[]",output:"[]"}],constraints:["0 <= 节点数 <= 100"],starter:`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def inorder_traversal(root: TreeNode | None) -> list[int]:
    # TODO: 左 -> 根 -> 右
    pass


if __name__ == "__main__":
    # 手动构造一棵小树
    root = TreeNode(2, TreeNode(1), TreeNode(3))
    print(inorder_traversal(root))`,testSetup:Gu,tests:[{name:"右子树带左孩子",code:"_check(inorder_traversal(_build([1, None, 2, 3])), [1, 3, 2])"},{name:"普通二叉树",code:"_check(inorder_traversal(_build([1, 2, 3, 4, 5])), [4, 2, 5, 1, 3])"},{name:"空树与单节点",code:`_check(inorder_traversal(_build([])), [])
_check(inorder_traversal(_build([1])), [1])`},{name:"BST 得到升序",code:"_check(inorder_traversal(_build([4, 2, 6, 1, 3, 5, 7])), [1, 2, 3, 4, 5, 6, 7])"}],hints:["递归函数接收节点，返回这个子树的中序列表。","空节点返回 []。","返回 inorder(root.left) + [root.val] + inorder(root.right)。"],solution:`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def inorder_traversal(root: TreeNode | None) -> list[int]:
    if root is None:
        return []
    return inorder_traversal(root.left) + [root.val] + inorder_traversal(root.right)`,solutionNote:"O(n) 时间。列表拼接会产生额外复制，数据量大时可改用结果列表 + 递归填充。"},{id:"binary-tree-2",title:"二叉树的最大深度",difficulty:1,prompt:"给定二叉树的根节点，返回它的最大深度。深度是根节点到最远叶子节点的节点数。",points:["空树的深度是 0","当前节点的深度 = 1 + 左右子树深度的较大值","这是后序思路的典型应用"],signature:"def max_depth(root: TreeNode | None) -> int:",examples:[{input:"[3, 9, 20, null, null, 15, 7]",output:"3"},{input:"[1, null, 2]",output:"2"},{input:"[]",output:"0"}],constraints:["0 <= 节点数 <= 10^4"],starter:`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def max_depth(root: TreeNode | None) -> int:
    # TODO: 1 + max(左, 右)
    pass


if __name__ == "__main__":
    root = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
    print(max_depth(root))`,testSetup:Gu,tests:[{name:"标准用例",code:"_check(max_depth(_build([3, 9, 20, None, None, 15, 7])), 3)"},{name:"空树与单节点",code:`_check(max_depth(_build([])), 0)
_check(max_depth(_build([1])), 1)`},{name:"单链树",code:"_check(max_depth(_build([1, 2, None, 3, None, 4])), 4)"},{name:"左右不平衡",code:"_check(max_depth(_build([1, 2, 3, 4, None, None, 5, 6])), 4)"}],hints:["如果 root 是 None，返回 0。","分别求 max_depth(root.left) 和 max_depth(root.right)。","返回 1 + max(左深度, 右深度)。"],solution:`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def max_depth(root: TreeNode | None) -> int:
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,solutionNote:"O(n) 时间、O(h) 递归空间。"},{id:"binary-tree-3",title:"验证二叉搜索树",difficulty:2,prompt:"给定二叉树的根节点，判断它是否是有效的二叉搜索树：任意节点的左子树都只包含小于它的值，右子树都只包含大于它的值。**不允许重复值。**",points:["不能只比较父子，要传递上下界","左子树的上界是当前值，右子树的下界是当前值","也可以检查中序遍历是否严格递增"],signature:"def is_valid_bst(root: TreeNode | None) -> bool:",examples:[{input:"[2, 1, 3]",output:"True"},{input:"[5, 1, 4, null, null, 3, 6]",output:"False",explain:"3 在 5 的右子树中，却小于 5"},{input:"[1, 1]",output:"False",explain:"不允许相等"}],constraints:["0 <= 节点数 <= 10^4"],starter:`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def is_valid_bst(root: TreeNode | None) -> bool:
    # TODO: 带上下界的递归，或中序遍历
    pass


if __name__ == "__main__":
    root = TreeNode(2, TreeNode(1), TreeNode(3))
    print(is_valid_bst(root))`,testSetup:Gu,tests:[{name:"有效 BST",code:`_check(is_valid_bst(_build([2, 1, 3])), True)
_check(is_valid_bst(_build([5, 3, 8, 1, 4, 7, 9])), True)`},{name:"深层节点违反祖先约束",code:`_check(is_valid_bst(_build([5, 1, 4, None, None, 3, 6])), False)
_check(is_valid_bst(_build([5, 4, 6, None, None, 3, 7])), False)`},{name:"重复值",code:`_check(is_valid_bst(_build([1, 1])), False)
_check(is_valid_bst(_build([2, 2, 2])), False)`},{name:"空树与单节点",code:`_check(is_valid_bst(_build([])), True)
_check(is_valid_bst(_build([7])), True)`},{name:"只有一侧的树",code:`_check(is_valid_bst(_build([3, 2, None, 1])), True)
_check(is_valid_bst(_build([3, None, 2, None, 1])), False)`}],hints:["定义 helper(node, low, high)：节点值必须严格大于 low 且严格小于 high。","向左递归时上界变成 node.val，向右递归时下界变成 node.val。",'初始上下界用 float("-inf") 和 float("inf")。',"也可以用中序遍历，检查序列是否严格递增。"],solution:`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def is_valid_bst(root: TreeNode | None) -> bool:
    def valid(node, low, high):
        if node is None:
            return True
        if not (low < node.val < high):
            return False
        return valid(node.left, low, node.val) and valid(
            node.right, node.val, high
        )

    return valid(root, float("-inf"), float("inf"))`,solutionNote:"每个节点访问一次，O(n) 时间、O(h) 空间。"},{id:"binary-tree-4",title:"二叉树的层序遍历",difficulty:2,prompt:"给定二叉树的根节点，返回它的层序遍历结果：每一层作为一个子列表，从左到右排列。",points:["使用队列逐层处理","每一轮先记录当前队列长度","当前层出队的同时，把下一层节点入队"],signature:"def level_order(root: TreeNode | None) -> list[list[int]]:",examples:[{input:"[3, 9, 20, null, null, 15, 7]",output:"[[3], [9, 20], [15, 7]]"},{input:"[]",output:"[]"},{input:"[1]",output:"[[1]]"}],constraints:["0 <= 节点数 <= 2000"],starter:`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def level_order(root: TreeNode | None) -> list[list[int]]:
    # TODO: 队列 + 每层计数
    pass


if __name__ == "__main__":
    root = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
    print(level_order(root))`,testSetup:Gu,tests:[{name:"标准用例",code:"_check(level_order(_build([3, 9, 20, None, None, 15, 7])), [[3], [9, 20], [15, 7]])"},{name:"空树与单节点",code:`_check(level_order(_build([])), [])
_check(level_order(_build([1])), [[1]])`},{name:"不平衡树",code:"_check(level_order(_build([1, 2, 3, 4, 5, None, 6])), [[1], [2, 3], [4, 5, 6]])"},{name:"只有左链",code:"_check(level_order(_build([1, 2, None, 3])), [[1], [2], [3]])"}],hints:["用 deque 保存节点，先把 root 放进去（如果非空）。","每一轮开始记录 size = len(queue)，循环 size 次，正好处理完当前一层。","节点出队时把值加入当前层列表，并把非空左右孩子入队。","每层结束后把当前层列表加入结果。"],solution:`from collections import deque


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def level_order(root: TreeNode | None) -> list[list[int]]:
    if root is None:
        return []
    result = []
    queue = deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(level)
    return result`,solutionNote:"每个节点入队、出队一次，O(n) 时间、O(w) 空间（w 为最大宽度）。"}]},j_={id:"heap",number:"07",title:"堆",en:"Heap / Priority Queue",level:"核心",accent:"amber",minutes:24,tagline:"永远把最小（或最大）的那个放在最上面。",summary:"用完全二叉树与数组实现优先队列，掌握上浮、下沉、heapq 与 Top-K 问题的标准解法。",definition:{lead:"堆是一棵「完全二叉树 + 偏序」的结构：每个父节点都不大于（小顶堆）或不小于（大顶堆）它的孩子。它不保证整体有序，只保证堆顶是极值。",blocks:[{type:"h",text:"一句话模型"},{type:"p",text:"堆不追求「全部排好」，只维护一条局部规则：父节点 ≤ 子节点（小顶堆）。这条规则足够让最小值稳定地待在根上，也足够让插入和弹出在 O(log n) 内完成。"},{type:"h",text:"完全二叉树可以塞进数组"},{type:"p",text:"完全二叉树只有最后一层可能不满，而且节点靠左排列，所以它能直接映射到列表，不需要存左右指针。"},{type:"code",caption:"heap-index.py",code:`# 下标 i 的节点：
left = 2 * i + 1
right = 2 * i + 2
parent = (i - 1) // 2

# 小顶堆
heap = [1, 3, 2, 7, 4, 5]`},{type:"h",text:"上浮与下沉"},{type:"steps",items:[{title:"push：放到末尾，然后上浮",text:"新元素与父节点比较，比父节点小就交换，直到满足堆性质。O(log n)。"},{title:"pop：取出堆顶，把末尾放上来",text:"用最后一个元素填补根，然后不断与较小的孩子交换，直到沉到正确位置。O(log n)。"},{title:"heapify：自底向上建堆",text:"从最后一个非叶节点开始依次下沉，整体 O(n)，比逐个 push 的 O(n log n) 更快。"}]},{type:"code",caption:"heapq-basics.py",code:`import heapq

heap = []
heapq.heappush(heap, 5)
heapq.heappush(heap, 1)
heapq.heappush(heap, 3)

print(heapq.heappop(heap))   # 1
print(heap[0])               # 3，查看堆顶

# Python 的 heapq 是最小堆；最大堆可以存负数
max_heap = []
for value in [5, 1, 3]:
    heapq.heappush(max_heap, -value)
print(-heapq.heappop(max_heap))   # 5`},{type:"note",tone:"key",text:"需要「反复取当前最优 / 最小 / 最大」时，用堆。Top-K 问题通常维护一个大小为 k 的反向堆，把复杂度从 O(n log n) 降到 O(n log k)。"},{type:"note",tone:"warn",text:"堆不是排序结构。遍历整个堆数组得到的不是有序序列；只有连续 pop 才能得到有序结果。"}]},applications:[{icon:"clock",title:"优先队列与任务调度",text:"操作系统按优先级调度进程；事件模拟按时间顺序处理事件。每次只需要取出当前最紧急的任务，堆正好合适。",example:"PriorityQueue"},{icon:"gauge",title:"Top-K 与实时排行",text:"从海量数据中找最大 / 最小的 k 个，维护一个大小为 k 的堆即可，不必把所有数据排序。",example:"热搜榜 / 推荐候选"},{icon:"route",title:"最短路径与贪心",text:"Dijkstra 每次从堆中取出距离最小的节点；Prim 最小生成树也依赖优先队列。",example:"Dijkstra / Prim"}],complexity:[{operation:"查看堆顶",time:"O(1)"},{operation:"插入 push",time:"O(log n)"},{operation:"弹出 pop",time:"O(log n)"},{operation:"建堆 heapify",time:"O(n)"},{operation:"查找任意元素",time:"O(n)",note:"堆不支持快速查找"}],tools:[{name:"heapq",desc:"最小堆的标准实现"},{name:"queue.PriorityQueue",desc:"线程安全的优先队列"},{name:"负值技巧",desc:"用 -x 模拟最大堆"},{name:"heapq.nlargest",desc:"取最大的 k 个元素"}],pitfalls:["heapq.heapify 原地修改列表，不会返回新列表。","堆中存元组时，第一个元素相同会继续比较第二个；第二个不可比较会报错，可加计数器。","把堆数组直接遍历当成有序是错误的。"],viz:"heap",exercises:[{id:"heap-1",title:"实现最小堆",difficulty:2,prompt:"用数组实现一个最小堆，支持 `push(val)`、`pop()` 返回最小值、`peek()` 查看最小值。所有操作必须保持在 O(log n) 或更好。",points:["用列表保存完全二叉树","push 后上浮，pop 后下沉","下标 i 的孩子是 2i+1 和 2i+2，父节点是 (i-1)//2"],signature:`class MinHeap:
    def push(self, val: int) -> None: ...
    def pop(self) -> int: ...
    def peek(self) -> int: ...`,examples:[{input:"push(5), push(3), push(8), push(1), peek()",output:"1",explain:"最小值始终在堆顶"},{input:"pop(), pop(), pop()",output:"1, 3, 5",explain:"连续弹出得到升序"}],constraints:["最多 10^4 次操作","pop / peek 只在堆非空时调用"],starter:`class MinHeap:
    def __init__(self):
        self._data = []

    def push(self, val: int) -> None:
        # TODO: 追加后上浮
        pass

    def pop(self) -> int:
        # TODO: 取出堆顶，末尾补位后下沉
        pass

    def peek(self) -> int:
        pass


if __name__ == "__main__":
    h = MinHeap()
    for x in [5, 3, 8, 1]:
        h.push(x)
    print(h.peek(), h.pop())`,tests:[{name:"基本顺序",code:`h = MinHeap()
for x in [5, 3, 8, 1, 9, 2]:
    h.push(x)
_check(h.peek(), 1, "堆顶")
values = [h.pop() for _ in range(6)]
_check(values, [1, 2, 3, 5, 8, 9], "连续弹出应为升序")`},{name:"随机顺序",code:`import random
values = [random.randint(-100, 100) for _ in range(50)]
h = MinHeap()
for x in values:
    h.push(x)
popped = [h.pop() for _ in range(len(values))]
_check(popped, sorted(values), "任意顺序入堆后应有序弹出")`},{name:"重复值",code:`h = MinHeap()
for x in [4, 4, 2, 2, 7]:
    h.push(x)
_check([h.pop() for _ in range(5)], [2, 2, 4, 4, 7])`},{name:"插入与弹出交替",code:`h = MinHeap()
h.push(10)
h.push(1)
_check(h.pop(), 1)
h.push(0)
_check(h.peek(), 0)
h.push(5)
_check(h.pop(), 0)
_check(h.pop(), 5)
_check(h.pop(), 10)`},{name:"单元素",code:`h = MinHeap()
h.push(-7)
_check(h.peek(), -7)
_check(h.pop(), -7)`}],hints:["写两个辅助方法：_sift_up(i) 和 _sift_down(i)。","push：把值追加到末尾，然后和父节点 (i-1)//2 比较，直到父节点更小。","pop：保存根值，把末尾元素移到根，删除末尾，然后不断与较小的孩子交换。","peek 返回 self._data[0]。"],solution:`class MinHeap:
    def __init__(self):
        self._data = []

    def _sift_up(self, index: int) -> None:
        while index > 0:
            parent = (index - 1) // 2
            if self._data[parent] <= self._data[index]:
                break
            self._data[parent], self._data[index] = (
                self._data[index],
                self._data[parent],
            )
            index = parent

    def _sift_down(self, index: int) -> None:
        size = len(self._data)
        while True:
            smallest = index
            left = 2 * index + 1
            right = 2 * index + 2
            if left < size and self._data[left] < self._data[smallest]:
                smallest = left
            if right < size and self._data[right] < self._data[smallest]:
                smallest = right
            if smallest == index:
                break
            self._data[index], self._data[smallest] = (
                self._data[smallest],
                self._data[index],
            )
            index = smallest

    def push(self, val: int) -> None:
        self._data.append(val)
        self._sift_up(len(self._data) - 1)

    def pop(self) -> int:
        if not self._data:
            raise IndexError("空堆")
        root = self._data[0]
        last = self._data.pop()
        if self._data:
            self._data[0] = last
            self._sift_down(0)
        return root

    def peek(self) -> int:
        if not self._data:
            raise IndexError("空堆")
        return self._data[0]`,solutionNote:"push / pop 都是 O(log n)，peek O(1)。"},{id:"heap-2",title:"数组中的第 K 个最大元素",difficulty:2,prompt:"给定整数列表和整数 `k`，返回数组中第 `k` 大的元素。请注意是排序后的第 k 个，不是第 k 个不同的元素。",points:["维护一个大小为 k 的小顶堆","堆顶就是当前 k 个最大元素中最小的那个","最终堆顶就是第 k 大"],signature:"def kth_largest(nums: list[int], k: int) -> int:",examples:[{input:"nums = [3,2,1,5,6,4], k = 2",output:"5"},{input:"nums = [3,2,3,1,2,4,5,5,6], k = 4",output:"4"},{input:"nums = [1], k = 1",output:"1"}],constraints:["1 <= k <= len(nums) <= 10^5"],starter:`import heapq


def kth_largest(nums: list[int], k: int) -> int:
    """返回第 k 大的元素。"""
    # TODO: 大小为 k 的小顶堆
    pass


if __name__ == "__main__":
    print(kth_largest([3, 2, 1, 5, 6, 4], 2))`,tests:[{name:"基础用例",code:`_check(kth_largest([3, 2, 1, 5, 6, 4], 2), 5)
_check(kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 4)`},{name:"k 为 1 或长度",code:`_check(kth_largest([7, 1, 9, 3], 1), 9, "最大值")
_check(kth_largest([7, 1, 9, 3], 4), 1, "最小值")`},{name:"重复值",code:`_check(kth_largest([2, 2, 2, 2], 2), 2)
_check(kth_largest([5, 5, 4, 4, 3], 3), 4)`},{name:"负数",code:`_check(kth_largest([-1, -2, -3, -4], 2), -2)
_check(kth_largest([0, -1, 1], 3), -1)`}],hints:["遍历 nums，把元素压入小顶堆。","当堆的大小超过 k 时，弹出堆顶（当前 k 个最大元素里最小的）。","遍历结束后，堆顶就是第 k 大。","也可以直接用 heapq.nlargest(k, nums)[-1]，但面试中常要求手写堆思路。"],solution:`import heapq


def kth_largest(nums: list[int], k: int) -> int:
    heap = []
    for value in nums:
        heapq.heappush(heap, value)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`,solutionNote:"O(n log k) 时间、O(k) 空间。"},{id:"heap-3",title:"前 K 个高频元素",difficulty:2,prompt:"给定整数列表和整数 `k`，返回出现频率最高的 `k` 个元素。请按**频率从高到低**排序；频率相同时，按**数值从小到大**排序，以保证结果唯一。",points:["先用哈希表统计频率","再按 (-频率, 数值) 排序，或使用大小为 k 的堆","返回的是元素本身，不是频率"],signature:"def top_k_frequent(nums: list[int], k: int) -> list[int]:",examples:[{input:"nums = [1,1,1,2,2,3], k = 2",output:"[1, 2]"},{input:"nums = [1], k = 1",output:"[1]"},{input:"nums = [4,4,5,5,6,6], k = 3",output:"[4, 5, 6]",explain:"频率相同，按数值升序"}],constraints:["1 <= len(nums) <= 10^5","1 <= k <= 不同元素的个数"],starter:`from collections import Counter


def top_k_frequent(nums: list[int], k: int) -> list[int]:
    """返回频率最高的 k 个元素（按频率降序，频率相同按值升序）。"""
    # TODO: 统计频率后排序或使用堆
    pass


if __name__ == "__main__":
    print(top_k_frequent([1, 1, 1, 2, 2, 3], 2))`,tests:[{name:"基础用例",code:"_check(top_k_frequent([1, 1, 1, 2, 2, 3], 2), [1, 2])"},{name:"频率相同按值升序",code:`_check(top_k_frequent([4, 4, 5, 5, 6, 6], 3), [4, 5, 6])
_check(top_k_frequent([3, 3, 2, 2, 1, 1], 2), [1, 2])`},{name:"k 等于不同元素个数",code:"_check(top_k_frequent([1, 2, 2, 3, 3, 3], 3), [3, 2, 1])"},{name:"负数",code:"_check(top_k_frequent([-1, -1, -2, -3, -3, -3], 2), [-3, -1])"},{name:"单元素",code:"_check(top_k_frequent([9], 1), [9])"}],hints:["counts = Counter(nums) 得到每个元素的频率。","把 counts.items() 按 key=lambda item: (-item[1], item[0]) 排序。","取前 k 个的 key。","如果数据量很大，可以用大小为 k 的小顶堆维护候选，复杂度 O(n log k)。"],solution:`from collections import Counter


def top_k_frequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return [value for value, _count in ordered[:k]]`,solutionNote:"计数 O(n)，排序 O(d log d)，d 为不同元素个数。"},{id:"heap-4",title:"合并 K 个有序数组",difficulty:3,prompt:"给定 `k` 个升序整数数组，把它们合并成一个升序数组并返回。要求利用每个数组已经有序的特点，不要把所有元素直接拼起来再排序。",points:["堆中保存每个数组当前最小的元素","堆元素需要包含数组下标，才能继续推进","某个数组耗尽后不再入堆"],signature:"def merge_k_sorted(lists: list[list[int]]) -> list[int]:",examples:[{input:"[[1,4,7], [2,5,8], [3,6,9]]",output:"[1,2,3,4,5,6,7,8,9]"},{input:"[[], [1, 3], []]",output:"[1, 3]"},{input:"[]",output:"[]"}],constraints:["0 <= k <= 10^4","每个数组长度不超过 500","所有数组元素总数不超过 10^4"],starter:`import heapq


def merge_k_sorted(lists: list[list[int]]) -> list[int]:
    """合并 k 个升序数组。"""
    # TODO: 堆中保存 (值, 数组下标, 元素下标)
    pass


if __name__ == "__main__":
    print(merge_k_sorted([[1, 4, 7], [2, 5, 8], [3, 6, 9]]))`,tests:[{name:"交错合并",code:`_check(
    merge_k_sorted([[1, 4, 7], [2, 5, 8], [3, 6, 9]]),
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
)`},{name:"包含空数组",code:`_check(merge_k_sorted([[], [1, 3], []]), [1, 3])
_check(merge_k_sorted([]), [])`},{name:"只有一个数组",code:"_check(merge_k_sorted([[2, 4, 6]]), [2, 4, 6])"},{name:"重复值与负数",code:`_check(
    merge_k_sorted([[-5, 1, 1], [-3, 1], [-5, 9]]),
    [-5, -5, -3, 1, 1, 1, 9],
)`},{name:"长度差异很大",code:`_check(
    merge_k_sorted([[1, 100, 1000, 10000], [2], [3, 4, 5, 6, 7]]),
    [1, 2, 3, 4, 5, 6, 7, 100, 1000, 10000],
)`}],hints:["堆的每个元素存 (当前值, 数组下标, 元素下标)。","初始化时，把每个非空数组的第一个元素入堆。","每次 pop 出最小值，加入结果；如果它所在的数组还有下一个元素，就把下一个入堆。","堆的大小最多为 k，整体 O(N log k)，N 为总元素数。"],solution:`import heapq


def merge_k_sorted(lists: list[list[int]]) -> list[int]:
    heap = []
    for list_index, values in enumerate(lists):
        if values:
            heapq.heappush(heap, (values[0], list_index, 0))

    result = []
    while heap:
        value, list_index, element_index = heapq.heappop(heap)
        result.append(value)
        next_index = element_index + 1
        if next_index < len(lists[list_index]):
            heapq.heappush(
                heap,
                (lists[list_index][next_index], list_index, next_index),
            )
    return result`,solutionNote:"O(N log k) 时间、O(k) 堆空间，N 为元素总数。"}]},A_={id:"graph",number:"08",title:"图",en:"Graph",level:"进阶",accent:"sky",minutes:30,tagline:"用节点和边，描述万物之间的连接。",summary:"掌握邻接表、BFS / DFS、连通性与拓扑排序，建立「把关系建模成图」的直觉。",definition:{lead:"图由顶点（vertex）和边（edge）组成，用来描述对象之间的关系：谁认识谁、哪座城市通向哪座城市、哪个任务依赖哪个任务。",blocks:[{type:"h",text:"先分清图的类型"},{type:"table",headers:["类型","特点","例子"],rows:[["无向图","边没有方向，A-B 等价于 B-A","好友关系、道路"],["有向图","边有方向，A→B 不代表 B→A","关注、网页链接、依赖"],["带权图","边上带有成本 / 距离","导航、网络延迟"],["有环 / 无环","能否沿边回到自己","任务依赖必须是 DAG"]]},{type:"h",text:"怎么存一张图？"},{type:"p",text:"最常用的是**邻接表**：每个顶点对应一个列表，保存它能到达的邻居。它只存实际存在的边，空间是 O(V + E)，遍历邻居也很快。"},{type:"code",caption:"adjacency-list.py",code:`from collections import defaultdict

graph = defaultdict(list)
edges = [(0, 1), (0, 2), (1, 3), (2, 3)]

for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)   # 无向图要双向添加

print(dict(graph))`},{type:"p",text:"另一种是**邻接矩阵**：`matrix[i][j]` 表示 i 到 j 是否有边。它查询一条边是 O(1)，但空间是 O(V²)，适合稠密图。"},{type:"h",text:"BFS 与 DFS"},{type:"p",text:"BFS 用队列，按层扩展，第一次到达某个节点时的步数就是无权图的最短距离。DFS 用栈（或递归），一路走到底再回溯，适合连通性、环检测和拓扑排序。"},{type:"steps",items:[{title:"BFS 初始化",text:"起点入队并标记已访问；队列非空时循环。"},{title:"逐层扩展",text:"出队一个节点，把它未访问的邻居入队并标记。"},{title:"记录距离",text:"邻居的距离 = 当前节点距离 + 1，第一次到达即最短。"},{title:"处理不连通",text:"图可能分成多个连通块；外层循环要覆盖所有未访问的起点。"}]},{type:"note",tone:"warn",text:"访问标记要在**入队时**做。如果等出队才标记，同一个节点可能被多个邻居重复入队，复杂度会变差。"},{type:"h",text:"拓扑排序：给依赖排个先后"},{type:"p",text:"对有向无环图（DAG），拓扑排序给出一个线性顺序，使每条边都从前指向后。Kahn 算法：统计入度，把入度为 0 的节点入队；每次取出一个节点，把它的邻居入度减 1，减到 0 就入队。如果最终输出的节点数少于总数，说明图中有环。"},{type:"note",tone:"key",text:"拿到题先问三件事：有向还是无向？有没有环？边有没有权重？答案会直接决定该用 BFS、DFS、拓扑排序还是 Dijkstra。"}]},applications:[{icon:"users",title:"社交网络与推荐",text:"用户是节点，关注 / 好友是边。共同好友、二度人脉、社区发现，本质都是图上的遍历与聚类。",example:"你可能认识的人"},{icon:"map",title:"地图导航",text:"路口是节点，道路是带权边。BFS 解决无权最少步数，Dijkstra / A* 解决带权最短路径。",example:"最短路线规划"},{icon:"workflow",title:"依赖调度与构建",text:"课程先修关系、软件包依赖、构建任务都是 DAG。拓扑排序给出可执行顺序，并能检测循环依赖。",example:"npm / make / 课程表"}],complexity:[{operation:"邻接表空间",time:"O(V + E)"},{operation:"邻接矩阵空间",time:"O(V²)"},{operation:"BFS / DFS",time:"O(V + E)"},{operation:"拓扑排序",time:"O(V + E)"},{operation:"判断一条边",time:"O(1) / O(deg)",note:"矩阵 / 邻接表"}],tools:[{name:"dict[str, list]",desc:"最常用的邻接表"},{name:"defaultdict(list)",desc:"自动初始化邻居列表"},{name:"deque",desc:"BFS 的队列"},{name:"入度数组",desc:"Kahn 拓扑排序的核心"}],pitfalls:["无向图只加了一条边，遍历时只能走单向。","忘记 visited，环上无限循环。","图可能不连通，只从一个起点遍历会漏掉其他连通块。","拓扑排序输出节点数少于 n 时，图中存在环。"],viz:"graph",exercises:[{id:"graph-1",title:"广度优先遍历",difficulty:1,prompt:"给定邻接表形式的图和起点，返回从起点开始的 BFS 访问顺序。邻居按它们在列表中的顺序访问。图可能不连通，只遍历起点能到达的部分。",points:["用队列保存待访问节点","入队时立即标记 visited","起点不存在时返回空列表"],signature:"def bfs_order(graph: dict[str, list[str]], start: str) -> list[str]:",examples:[{input:'graph = {"A":["B","C"],"B":["D"],"C":["D"],"D":[]}, start = "A"',output:'["A", "B", "C", "D"]'},{input:'graph = {}, start = "A"',output:"[]"}],constraints:["0 <= 节点数 <= 10^4","图中可能有环"],starter:`from collections import deque


def bfs_order(graph: dict[str, list[str]], start: str) -> list[str]:
    """返回从 start 出发的 BFS 访问顺序。"""
    # TODO: 队列 + visited
    pass


if __name__ == "__main__":
    g = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}
    print(bfs_order(g, "A"))`,tests:[{name:"基础图",code:`g = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}
_check(bfs_order(g, "A"), ["A", "B", "C", "D"])`},{name:"逐层顺序",code:`g = {
    "A": ["B", "C"],
    "B": ["D", "E"],
    "C": ["F"],
    "D": [],
    "E": [],
    "F": [],
}
_check(bfs_order(g, "A"), ["A", "B", "C", "D", "E", "F"])`},{name:"有环图",code:`g = {"A": ["B"], "B": ["C"], "C": ["A"]}
_check(bfs_order(g, "A"), ["A", "B", "C"], "不能无限循环")`},{name:"起点不存在",code:'_check(bfs_order({"A": []}, "Z"), [])'},{name:"只访问连通部分",code:`g = {"A": ["B"], "B": [], "C": ["D"], "D": []}
_check(bfs_order(g, "C"), ["C", "D"])`}],hints:["如果 start 不在 graph 中，返回 []。","queue = deque([start])，visited = {start}，order = []。","循环中 popleft 一个节点，加入 order；遍历它的邻居，未访问的加入 visited 和队列。"],solution:`from collections import deque


def bfs_order(graph: dict[str, list[str]], start: str) -> list[str]:
    if start not in graph:
        return []
    queue = deque([start])
    visited = {start}
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return order`,solutionNote:"每个节点和每条边各访问一次，O(V + E)。"},{id:"graph-2",title:"无权图最短路径",difficulty:2,prompt:"给定邻接表和起点、终点，返回从起点到终点的最少边数。如果不可达，返回 -1。起点等于终点时返回 0。",points:["BFS 第一次到达终点时的距离就是最短距离","用 distance 字典记录距离","不可达时返回 -1"],signature:"def shortest_path(graph: dict[str, list[str]], start: str, target: str) -> int:",examples:[{input:"A→B→D→F，求 A 到 F",output:"3"},{input:'start = "A", target = "A"',output:"0"},{input:"两个不连通的分量",output:"-1"}],constraints:["0 <= 节点数 <= 10^4","图是无向、无权图"],starter:`from collections import deque


def shortest_path(graph: dict[str, list[str]], start: str, target: str) -> int:
    """返回 start 到 target 的最少边数，不可达返回 -1。"""
    # TODO: BFS + distance
    pass


if __name__ == "__main__":
    g = {"A": ["B"], "B": ["C"], "C": []}
    print(shortest_path(g, "A", "C"))`,tests:[{name:"基础最短路径",code:`g = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["D", "E"],
    "D": ["F"],
    "E": ["F"],
    "F": [],
}
_check(shortest_path(g, "A", "F"), 3)`},{name:"起点等于终点",code:'_check(shortest_path({"A": ["B"], "B": []}, "A", "A"), 0)'},{name:"不可达",code:`g = {"A": ["B"], "B": [], "C": ["D"], "D": []}
_check(shortest_path(g, "A", "D"), -1)`},{name:"有环图",code:`g = {"A": ["B", "C"], "B": ["D"], "C": ["A"], "D": ["E"], "E": []}
_check(shortest_path(g, "A", "E"), 3)`},{name:"起点不存在",code:'_check(shortest_path({"A": []}, "Z", "A"), -1)'}],hints:["如果 start == target，直接返回 0。","BFS 队列存节点，distance 存起点到节点的距离。","当从当前节点走到邻居时，distance[neighbor] = distance[node] + 1。","第一次弹出 target 时返回距离；队列耗尽仍未到达则返回 -1。"],solution:`from collections import deque


def shortest_path(graph: dict[str, list[str]], start: str, target: str) -> int:
    if start == target:
        return 0
    if start not in graph:
        return -1

    queue = deque([start])
    distance = {start: 0}
    while queue:
        node = queue.popleft()
        for neighbor in graph.get(node, []):
            if neighbor in distance:
                continue
            distance[neighbor] = distance[node] + 1
            if neighbor == target:
                return distance[neighbor]
            queue.append(neighbor)
    return -1`,solutionNote:"BFS 每个节点最多入队一次，O(V + E)。"},{id:"graph-3",title:"连通分量个数",difficulty:2,prompt:"给定 `n` 个节点（编号 0 到 n-1）和无向边列表，返回图中连通分量的个数。没有边的孤立节点也算一个分量。",points:["构建邻接表","用一个 visited 集合记录已访问节点","外层循环遍历所有节点，遇到未访问的就启动一次遍历"],signature:"def count_components(n: int, edges: list[tuple[int, int]]) -> int:",examples:[{input:"n = 5, edges = [(0,1),(1,2),(3,4)]",output:"2"},{input:"n = 4, edges = []",output:"4"},{input:"n = 3, edges = [(0,1),(1,2),(2,0)]",output:"1"}],constraints:["1 <= n <= 2000","0 <= len(edges) <= 5000","没有重复边和自环"],starter:`def count_components(n: int, edges: list[tuple[int, int]]) -> int:
    """返回无向图的连通分量个数。"""
    # TODO: 邻接表 + DFS / BFS
    pass


if __name__ == "__main__":
    print(count_components(5, [(0, 1), (1, 2), (3, 4)]))`,tests:[{name:"两个分量",code:"_check(count_components(5, [(0, 1), (1, 2), (3, 4)]), 2)"},{name:"没有边",code:"_check(count_components(4, []), 4)"},{name:"单个连通环",code:"_check(count_components(3, [(0, 1), (1, 2), (2, 0)]), 1)"},{name:"单节点",code:"_check(count_components(1, []), 1)"},{name:"链式连接",code:`_check(count_components(6, [(0, 1), (1, 2), (2, 3), (4, 5)]), 2)
_check(count_components(5, [(0, 1), (1, 2), (2, 3), (3, 4)]), 1)`}],hints:["用 defaultdict(list) 构建邻接表，每条无向边要添加两次。","visited = set()，components = 0。","for node in range(n): 如果未访问，components += 1，然后用栈或队列遍历整个分量。"],solution:`from collections import defaultdict


def count_components(n: int, edges: list[tuple[int, int]]) -> int:
    graph = defaultdict(list)
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)

    visited = set()
    components = 0

    def visit(start):
        stack = [start]
        visited.add(start)
        while stack:
            node = stack.pop()
            for neighbor in graph[node]:
                if neighbor not in visited:
                    visited.add(neighbor)
                    stack.append(neighbor)

    for node in range(n):
        if node not in visited:
            components += 1
            visit(node)
    return components`,solutionNote:"每个节点和边访问一次，O(V + E) 时间、O(V + E) 空间。"},{id:"graph-4",title:"课程表",difficulty:3,prompt:"你需要修完 `num_courses` 门课。先修关系用 `prerequisites` 表示，其中 `[a, b]` 表示修课程 `a` 之前必须先修课程 `b`。判断是否可以完成所有课程。",points:["把先修关系转成有向图 b → a","统计每门课的入度","Kahn 拓扑排序：能处理完所有课程就没有环"],signature:"def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:",examples:[{input:"num_courses = 2, prerequisites = [[1,0]]",output:"True"},{input:"num_courses = 2, prerequisites = [[1,0],[0,1]]",output:"False",explain:"互相依赖形成环"},{input:"num_courses = 3, prerequisites = [[1,0],[2,1]]",output:"True"}],constraints:["1 <= num_courses <= 2000","0 <= len(prerequisites) <= 5000"],starter:`from collections import deque


def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    """判断课程依赖是否无环。"""
    # TODO: 邻接表 + 入度 + Kahn
    pass


if __name__ == "__main__":
    print(can_finish(2, [[1, 0]]))
    print(can_finish(2, [[1, 0], [0, 1]]))`,tests:[{name:"简单依赖",code:`_check(can_finish(2, [[1, 0]]), True)
_check(can_finish(3, [[1, 0], [2, 1]]), True)`},{name:"两门课互相依赖",code:"_check(can_finish(2, [[1, 0], [0, 1]]), False)"},{name:"没有先修要求",code:"_check(can_finish(4, []), True)"},{name:"三节点环",code:"_check(can_finish(3, [[1, 0], [2, 1], [0, 2]]), False)"},{name:"部分有环",code:`_check(can_finish(4, [[1, 0], [2, 1], [3, 2], [1, 3]]), False)
_check(can_finish(5, [[1, 0], [2, 0], [3, 1], [4, 3]]), True)`}],hints:["对于 [a, b]，建立 graph[b].append(a)，并让 indegree[a] += 1。","把所有入度为 0 的课程放入队列。","每次出队一门课，计数加一，把它指向的课程入度减一；减到 0 时入队。","最后比较计数与 num_courses，相等说明无环。"],solution:`from collections import deque


def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    graph = [[] for _ in range(num_courses)]
    indegree = [0] * num_courses
    for course, prereq in prerequisites:
        graph[prereq].append(course)
        indegree[course] += 1

    queue = deque(i for i in range(num_courses) if indegree[i] == 0)
    finished = 0
    while queue:
        course = queue.popleft()
        finished += 1
        for nxt in graph[course]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return finished == num_courses`,solutionNote:"Kahn 拓扑排序，O(V + E) 时间与空间。"}]},q_={id:"trie",number:"09",title:"前缀树",en:"Trie",level:"进阶",accent:"violet",minutes:25,tagline:"把字符串拆成字符路径，共享前缀，共享空间。",summary:"用树的分叉表示字符，实现 O(m) 的插入、查找与前缀匹配，理解自动补全和敏感词过滤的底层结构。",definition:{lead:"Trie（前缀树 / 字典树）把字符串按字符逐层挂到树上。根节点不代表字符，从根到某个节点的路径就是一个前缀；共享前缀的单词会共享同一段路径。",blocks:[{type:"h",text:"一句话模型"},{type:"p",text:"每个节点保存一个「字符 → 子节点」的映射，以及一个布尔标记 `is_end`，表示从根走到这里是否构成一个完整单词。插入和查找都只需要沿着字符走，时间只与字符串长度有关，与词库大小无关。"},{type:"code",caption:"trie-structure.py",code:`class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


# 插入 "cat" 和 "car"
# root -> c -> a -> t (结束)
#                -> r (结束)
#
# 两条路径共享 c -> a 两个节点`},{type:"h",text:"三个核心操作"},{type:"table",headers:["操作","过程","复杂度"],rows:[["insert(word)","沿字符走，缺失就建节点，末尾标记 is_end","O(m)"],["search(word)","沿字符走到底，检查 is_end","O(m)"],["starts_with(prefix)","沿字符走到底，不要求 is_end","O(m)"],["列出前缀候选","找到前缀节点后 DFS 收集所有 is_end","O(m + 结果)"]]},{type:"code",caption:"trie-operations.py",code:`class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word: str) -> None:
        node = self.root
        for char in word:
            node = node.setdefault(char, {})
        node["#"] = True   # 用 "#" 标记单词结束

    def search(self, word: str) -> bool:
        node = self.root
        for char in word:
            if char not in node:
                return False
            node = node[char]
        return node.get("#", False)`},{type:"note",tone:"key",text:'Trie 的核心优势是**前缀共享**：查询 "app" 不需要扫描整个词典，只需要走 3 步。代价是空间，每个字符都可能对应一个节点。'},{type:"note",tone:"warn",text:'`search("app")` 为 False 不代表 `starts_with("app")` 为 False。"app" 可能只是 "apple" 的前缀，而不是一个完整单词。一定要用 `is_end` 区分。'},{type:"p",text:"工程上还会使用压缩前缀树（radix tree / Patricia trie），把只有一个孩子的链合并成一个边，减少节点数量。"}]},applications:[{icon:"search",title:"搜索自动补全",text:"输入框每输入一个字符，就沿 Trie 走到前缀节点，再收集下面的候选词。搜索引擎、IDE 补全、输入法都会用到类似结构。",example:'输入 "py" → python, pytest'},{icon:"shield",title:"敏感词过滤与词法分析",text:"把敏感词库建成 Trie，扫描文本时沿树匹配，可以高效发现所有命中的词；编译器也用 Trie 组织关键字。",example:"AC 自动机的基础"},{icon:"globe",title:"IP 路由与域名匹配",text:"路由表把 IP 前缀组织成 Trie，按最长前缀匹配决定下一跳；域名系统也需要前缀 / 后缀匹配。",example:"最长前缀匹配"}],complexity:[{operation:"插入",time:"O(m)",note:"m 为单词长度"},{operation:"精确查找",time:"O(m)"},{operation:"前缀判断",time:"O(m)"},{operation:"前缀枚举",time:"O(m + 输出)"},{operation:"空间",time:"O(总字符数)",note:"共享前缀可节省"}],tools:[{name:"嵌套 dict",desc:"最轻量的 Trie 节点"},{name:"TrieNode 类",desc:"children + is_end"},{name:"defaultdict",desc:"简化子节点创建"},{name:"压缩前缀树",desc:"合并单链，减少节点"}],pitfalls:["忘记 is_end，把前缀误判为完整单词。","删除单词后不清理节点，导致空间只增不减（可选优化）。","大小写、全角半角、Unicode 规范化不统一，导致查不到。"],viz:"trie",exercises:[{id:"trie-1",title:"实现 Trie",difficulty:2,prompt:"实现一个前缀树，支持 `insert(word)`、`search(word)` 和 `starts_with(prefix)`。`search` 判断完整单词是否存在，`starts_with` 判断是否存在以该前缀开头的单词。",points:["节点保存 children 字典和 is_end 标记","插入时缺失的字符要创建节点","search 和 starts_with 的区别只在最后是否检查 is_end"],signature:`class Trie:
    def insert(self, word: str) -> None: ...
    def search(self, word: str) -> bool: ...
    def starts_with(self, prefix: str) -> bool: ...`,examples:[{input:'insert("apple"), search("apple"), search("app"), starts_with("app")',output:"None, True, False, True"},{input:'insert("app"), search("app")',output:"None, True",explain:"插入 app 后，它成为完整单词"}],constraints:["1 <= len(word) <= 2000","单词只包含小写英文字母","最多调用 3 × 10^4 次"],starter:`class Trie:
    def __init__(self):
        # TODO: 初始化根节点
        pass

    def insert(self, word: str) -> None:
        pass

    def search(self, word: str) -> bool:
        pass

    def starts_with(self, prefix: str) -> bool:
        pass


if __name__ == "__main__":
    t = Trie()
    t.insert("apple")
    print(t.search("apple"), t.search("app"), t.starts_with("app"))`,tests:[{name:"基础插入与查找",code:`t = Trie()
t.insert("apple")
_check(t.search("apple"), True)
_check(t.search("app"), False, "app 只是前缀")
_check(t.starts_with("app"), True)
_check(t.search("banana"), False)`},{name:"插入前缀本身",code:`t = Trie()
t.insert("apple")
t.insert("app")
_check(t.search("app"), True, "app 现在是完整单词")
_check(t.starts_with("app"), True)`},{name:"共享前缀",code:`t = Trie()
for word in ["car", "card", "care", "cat"]:
    t.insert(word)
_check(t.search("car"), True)
_check(t.search("ca"), False)
_check(t.starts_with("ca"), True)
_check(t.starts_with("car"), True)
_check(t.search("cards"), False)`},{name:"单字符与不存在的前缀",code:`t = Trie()
t.insert("a")
_check(t.search("a"), True)
_check(t.starts_with("a"), True)
_check(t.starts_with("b"), False)
_check(t.search("ab"), False)`}],hints:["定义内部节点：children = {}，is_end = False。self.root 是一个空节点。","insert：从 root 开始，对每个字符 node = node.children.setdefault(char, TrieNode())，最后 node.is_end = True。","search：沿字符走，走不通返回 False；走完后返回 node.is_end。","starts_with：沿字符走，走不通返回 False；走完直接返回 True。"],solution:`class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True

    def search(self, word: str) -> bool:
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.is_end

    def starts_with(self, prefix: str) -> bool:
        node = self.root
        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]
        return True`,solutionNote:"每个操作只走 m 步，O(m) 时间；空间与插入的字符总数成正比。"},{id:"trie-2",title:"最长公共前缀",difficulty:1,prompt:"给定一个字符串列表，找出它们的最长公共前缀。如果没有公共前缀，返回空字符串。",points:["把所有字符串逐列比较","或者先排序，只需比较第一个和最后一个","注意空列表和空字符串"],signature:"def longest_common_prefix(words: list[str]) -> str:",examples:[{input:'["flower","flow","flight"]',output:'"fl"'},{input:'["dog","racecar","car"]',output:'""'},{input:'["abc"]',output:'"abc"'}],constraints:["0 <= len(words) <= 10^4","0 <= len(words[i]) <= 200"],starter:`def longest_common_prefix(words: list[str]) -> str:
    """返回所有字符串的最长公共前缀。"""
    # TODO: 逐列比较，或排序后比较首尾
    pass


if __name__ == "__main__":
    print(longest_common_prefix(["flower", "flow", "flight"]))`,tests:[{name:"有公共前缀",code:`_check(longest_common_prefix(["flower", "flow", "flight"]), "fl")
_check(longest_common_prefix(["interview", "internet", "internal"]), "inter")`},{name:"没有公共前缀",code:`_check(longest_common_prefix(["dog", "racecar", "car"]), "")
_check(longest_common_prefix(["a", "b"]), "")`},{name:"单个与完全相同的词",code:`_check(longest_common_prefix(["abc"]), "abc")
_check(longest_common_prefix(["same", "same", "same"]), "same")`},{name:"包含空字符串",code:`_check(longest_common_prefix([""]), "")
_check(longest_common_prefix(["", "abc"]), "")
_check(longest_common_prefix([]), "")`},{name:"前缀就是某个单词",code:'_check(longest_common_prefix(["ab", "abc", "abcd"]), "ab")'}],hints:['如果列表为空，返回 ""。',"逐列扫描：取第一个单词的第 i 个字符，检查所有单词是否也有这个字符。","一旦某个单词长度不足或字符不同，返回第一个单词的 [0:i]。","另一种写法：排序后只比较第一个和最后一个单词。"],solution:`def longest_common_prefix(words: list[str]) -> str:
    if not words:
        return ""
    first = words[0]
    for i, char in enumerate(first):
        for word in words[1:]:
            if i >= len(word) or word[i] != char:
                return first[:i]
    return first`,solutionNote:"最坏 O(n · m)，n 为单词数，m 为最短单词长度。"},{id:"trie-3",title:"自动补全",difficulty:2,prompt:"给定词表和一个前缀，返回所有以该前缀开头的单词，按字典序升序排列，并**去重**。如果没有任何候选，返回空列表。",points:["先把词表插入 Trie","沿前缀走到对应节点","从该节点开始 DFS 收集完整单词"],signature:"def autocomplete(words: list[str], prefix: str) -> list[str]:",examples:[{input:'words = ["car","card","care","cat","dog"], prefix = "car"',output:'["car", "card", "care"]'},{input:'words = ["car","card"], prefix = "do"',output:"[]"},{input:'words = ["b","a","c"], prefix = ""',output:'["a", "b", "c"]'}],constraints:["0 <= len(words) <= 2000","0 <= len(prefix) <= 100"],starter:`def autocomplete(words: list[str], prefix: str) -> list[str]:
    """返回以 prefix 开头的所有单词，按字典序排列。"""
    # TODO: 构建 Trie，在前缀节点上 DFS
    pass


if __name__ == "__main__":
    print(autocomplete(["car", "card", "care", "cat", "dog"], "car"))`,tests:[{name:"基础前缀",code:`_check(
    autocomplete(["car", "card", "care", "cat", "dog"], "car"),
    ["car", "card", "care"],
)`},{name:"没有匹配",code:'_check(autocomplete(["car", "card"], "do"), [])'},{name:"空前缀返回全部",code:'_check(autocomplete(["b", "a", "c"], ""), ["a", "b", "c"])'},{name:"去重与排序",code:`_check(
    autocomplete(["app", "apple", "app", "apply", "ape"], "app"),
    ["app", "apple", "apply"],
)`},{name:"前缀本身就是完整单词",code:`_check(
    autocomplete(["he", "hello", "help", "helm"], "hel"),
    ["hello", "helm", "help"],
)`},{name:"词表为空",code:'_check(autocomplete([], "a"), [])'}],hints:["为每个节点保存 children 和 is_end；插入时把每个 word 去重后插入。","沿 prefix 的字符向下走，走不通就返回 []。","从当前节点做 DFS，维护当前路径；遇到 is_end 就加入结果。","最后对结果排序，或者按字符顺序 DFS 自然有序。"],solution:`class _TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


def autocomplete(words: list[str], prefix: str) -> list[str]:
    root = _TrieNode()
    for word in set(words):
        node = root
        for char in word:
            if char not in node.children:
                node.children[char] = _TrieNode()
            node = node.children[char]
        node.is_end = True

    node = root
    for char in prefix:
        if char not in node.children:
            return []
        node = node.children[char]

    result = []

    def dfs(current, path):
        if current.is_end:
            result.append(prefix + path)
        for char in sorted(current.children):
            dfs(current.children[char], path + char)

    dfs(node, "")
    return result`,solutionNote:"建树 O(总字符数)，查询 O(m + 结果)。按字符顺序 DFS 可以省去最后排序。"},{id:"trie-4",title:"单词拆分",difficulty:3,prompt:"给定字符串 `s` 和单词列表 `word_dict`，判断 `s` 能否被拆分成一个或多个字典中的单词。字典中的单词可以重复使用。",points:["dp[i] 表示 s 的前 i 个字符能否被拆分","从每个可达位置出发，沿 Trie 匹配后续字符","匹配到单词结尾时，把对应的 dp 位置设为 True"],signature:"def word_break(s: str, word_dict: list[str]) -> bool:",examples:[{input:'s = "leetcode", word_dict = ["leet","code"]',output:"True"},{input:'s = "applepenapple", word_dict = ["apple","pen"]',output:"True",explain:"apple + pen + apple"},{input:'s = "catsandog", word_dict = ["cats","dog","sand","and","cat"]',output:"False"}],constraints:["1 <= len(s) <= 300","1 <= len(word_dict) <= 1000","单词只包含小写字母"],starter:`def word_break(s: str, word_dict: list[str]) -> bool:
    """判断 s 能否由字典中的单词拼接而成。"""
    # TODO: Trie + 动态规划
    pass


if __name__ == "__main__":
    print(word_break("leetcode", ["leet", "code"]))`,tests:[{name:"基础拆分",code:`_check(word_break("leetcode", ["leet", "code"]), True)
_check(word_break("applepenapple", ["apple", "pen"]), True)`},{name:"无法拆分",code:`_check(
    word_break("catsandog", ["cats", "dog", "sand", "and", "cat"]),
    False,
)`},{name:"单字符与重复使用",code:`_check(word_break("a", ["a"]), True)
_check(word_break("aaaa", ["a", "aa"]), True)
_check(word_break("aaaaa", ["aaaa"]), False)`},{name:"需要多种组合",code:`_check(word_break("cars", ["car", "ca", "rs"]), True)
_check(word_break("ab", ["a"]), False)`},{name:"单词比字符串长",code:'_check(word_break("a", ["aaaaaaaa"]), False)'}],hints:["先把 word_dict 建成 Trie，便于快速匹配从某个位置开始的所有单词。","dp = [False] * (len(s) + 1)，dp[0] = True。","对每个 i，如果 dp[i] 为 True，就从 Trie 根节点开始匹配 s[i:]。","每匹配到一个 is_end，就把对应结束位置 j+1 的 dp 设为 True。","最后返回 dp[len(s)]。"],solution:`class _TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


def word_break(s: str, word_dict: list[str]) -> bool:
    root = _TrieNode()
    for word in word_dict:
        node = root
        for char in word:
            if char not in node.children:
                node.children[char] = _TrieNode()
            node = node.children[char]
        node.is_end = True

    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True

    for start in range(n):
        if not dp[start]:
            continue
        node = root
        end = start
        while end < n and s[end] in node.children:
            node = node.children[s[end]]
            end += 1
            if node.is_end:
                dp[end] = True

    return dp[n]`,solutionNote:"最坏 O(n²)，但 Trie 会在没有匹配时提前停止；空间 O(总字符数 + n)。"}]},M_={id:"union-find",number:"10",title:"并查集",en:"Union-Find / DSU",level:"进阶",accent:"mint",minutes:22,tagline:"只回答一个问题：我们是不是一伙的？",summary:"用父指针森林维护动态连通性，掌握路径压缩与按大小合并，解决连通分量、冗余连接与 Kruskal。",definition:{lead:"并查集（Disjoint Set Union）维护一组不相交的集合，只支持两种操作：找到元素所属的集合（find），把两个集合合并（union）。它不关心集合内部长什么样，只关心谁和谁连通。",blocks:[{type:"h",text:"一句话模型"},{type:"p",text:"每个集合用一棵树表示，树的根就是集合的代表元。`find(x)` 沿父指针一路走到根；`union(a, b)` 把一棵树的根挂到另一棵树的根下面。判断两个元素是否连通，只需比较它们的根是否相同。"},{type:"code",caption:"union-find.py",code:`class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        return True`},{type:"h",text:"两个关键优化"},{type:"steps",items:[{title:"路径压缩",text:"find 时把路径上的节点直接指向根。下次查找几乎一步到位，树变得越来越扁。"},{title:"按大小 / 按秩合并",text:"总是把较小的树挂到较大的树下，避免退化成一条长链。"},{title:"组合效果",text:"两个优化一起使用，单次操作的均摊复杂度是 O(α(n))，α 是反阿克曼函数，实际可视为常数。"}]},{type:"note",tone:"key",text:"并查集擅长「动态连通性」：边一条条加进来，随时回答两个点是否连通。它**不支持拆分集合**，也不擅长删除边。"},{type:"h",text:"什么时候用并查集？"},{type:"p",text:"无向图的连通分量、判断加入一条边是否成环、Kruskal 最小生成树、账户合并、网络节点连通性。只要问题里出现「合并」「是否属于同一组」「不断加边」，就可以考虑它。"},{type:"note",tone:"warn",text:"并查集只关心连通性，不保存路径或距离。如果题目要求最短路径、具体路径或边权最小路径，请用 BFS / Dijkstra。"}]},applications:[{icon:"network",title:"网络连通性",text:"不断有设备加入网络，需要快速判断两台设备是否互通。并查集可以在近乎 O(1) 的时间内回答。",example:"动态连通图"},{icon:"mail",title:"账号与实体合并",text:"同一个人的多个邮箱、同一实体的多条记录，可以通过共同属性逐步合并。最终每个集合就是一个真实对象。",example:"accounts merge"},{icon:"git",title:"Kruskal 最小生成树",text:"边按权重排序，依次尝试加入；用并查集判断这条边是否会成环。不会成环就加入，直到选够 n-1 条边。",example:"MST / 网络布线"}],complexity:[{operation:"初始化",time:"O(n)"},{operation:"find",time:"O(α(n))",note:"路径压缩后"},{operation:"union",time:"O(α(n))",note:"按大小合并"},{operation:"判断连通",time:"O(α(n))"},{operation:"空间",time:"O(n)"}],tools:[{name:"parent 数组",desc:"每个节点的父指针"},{name:"size / rank",desc:"决定谁挂到谁下面"},{name:"路径压缩",desc:"find 时顺手把树压扁"},{name:"连通分量计数",desc:"union 成功时减一"}],pitfalls:["union 前忘记先 find，直接比较 parent 数组。","没有路径压缩，树可能退化成链表。","节点编号从 0 还是 1 开始不统一，导致越界或错位。","并查集不支持删除边或拆分集合，别用错场景。"],viz:"union-find",exercises:[{id:"union-find-1",title:"实现并查集",difficulty:2,prompt:"实现一个并查集，支持 `find(x)` 返回 x 所在集合的代表元，`union(a, b)` 合并两个集合并返回是否发生了合并，`connected(a, b)` 判断是否连通，`count()` 返回当前集合数量。",points:["parent 数组初始化为自己","find 时做路径压缩","union 时按集合大小合并，成功合并则 count 减一"],signature:`class UnionFind:
    def find(self, x: int) -> int: ...
    def union(self, a: int, b: int) -> bool: ...
    def connected(self, a: int, b: int) -> bool: ...
    def count(self) -> int: ...`,examples:[{input:"n = 5, union(0,1), connected(0,1), union(0,1)",output:"True, True, False",explain:"第二次合并已经是同一集合，返回 False"},{input:"count() after union(0,1), union(2,3)",output:"3"}],constraints:["1 <= n <= 10^4","0 <= a, b < n"],starter:`class UnionFind:
    def __init__(self, n: int):
        # TODO: parent、size、集合数量
        pass

    def find(self, x: int) -> int:
        pass

    def union(self, a: int, b: int) -> bool:
        pass

    def connected(self, a: int, b: int) -> bool:
        pass

    def count(self) -> int:
        pass


if __name__ == "__main__":
    u = UnionFind(5)
    print(u.union(0, 1), u.connected(0, 1), u.count())`,tests:[{name:"基础合并",code:`u = UnionFind(5)
_check(u.count(), 5)
_check(u.union(0, 1), True)
_check(u.connected(0, 1), True)
_check(u.count(), 4)
_check(u.union(0, 1), False, "重复合并")
_check(u.count(), 4)`},{name:"传递连通",code:`u = UnionFind(6)
u.union(0, 1)
u.union(1, 2)
u.union(3, 4)
_check(u.connected(0, 2), True)
_check(u.connected(2, 3), False)
_check(u.count(), 3)`},{name:"合并后已有集合",code:`u = UnionFind(4)
u.union(0, 1)
u.union(2, 3)
_check(u.union(1, 3), True)
_check(u.connected(0, 2), True)
_check(u.count(), 1)`},{name:"大量合并",code:`u = UnionFind(100)
for i in range(0, 99, 2):
    u.union(i, i + 1)
for i in range(1, 99, 2):
    u.union(i, i + 1)
_check(u.count(), 1)
_check(all(u.connected(0, i) for i in range(100)), True)`},{name:"单元素集合",code:`u = UnionFind(1)
_check(u.count(), 1)
_check(u.connected(0, 0), True)
_check(u.find(0), 0)`}],hints:["parent = list(range(n))，size = [1] * n，components = n。","find(x)：如果 parent[x] != x，就递归或循环向上找根；顺手把路径上的节点指向根。","union(a,b)：ra = find(a)，rb = find(b)；相同返回 False；否则把较小的树挂到较大的树下，components -= 1，返回 True。","connected 直接比较 find(a) == find(b)；count 返回 components。"],solution:`class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.size = [1] * n
        self.components = n

    def find(self, x: int) -> int:
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != x:
            next_node = self.parent[x]
            self.parent[x] = root
            x = next_node
        return root

    def union(self, a: int, b: int) -> bool:
        ra = self.find(a)
        rb = self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        self.components -= 1
        return True

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)

    def count(self) -> int:
        return self.components`,solutionNote:"路径压缩 + 按大小合并，均摊 O(α(n))，可视为常数。"},{id:"union-find-2",title:"省份数量",difficulty:2,prompt:"有 `n` 个城市，`is_connected[i][j] = 1` 表示城市 i 和城市 j 直接相连。连通关系具有传递性。返回省份（连通分量）的数量。",points:["邻接矩阵的每一行描述一个城市的连接","遍历矩阵上三角，把相连的城市 union 起来","最终并查集的集合数量就是答案"],signature:"def find_circle_num(is_connected: list[list[int]]) -> int:",examples:[{input:"[[1,1,0],[1,1,0],[0,0,1]]",output:"2",explain:"{0,1} 和 {2}"},{input:"[[1,1,0],[1,1,1],[0,1,1]]",output:"1"}],constraints:["1 <= n <= 200","is_connected[i][j] 为 0 或 1","矩阵对称，对角线为 1"],starter:`def find_circle_num(is_connected: list[list[int]]) -> int:
    """返回省份数量。"""
    # TODO: 并查集，把相连的城市合并
    pass


if __name__ == "__main__":
    print(find_circle_num([[1, 1, 0], [1, 1, 0], [0, 0, 1]]))`,tests:[{name:"两个省份",code:"_check(find_circle_num([[1, 1, 0], [1, 1, 0], [0, 0, 1]]), 2)"},{name:"全部独立",code:"_check(find_circle_num([[1, 0, 0], [0, 1, 0], [0, 0, 1]]), 3)"},{name:"全部连通",code:`_check(find_circle_num([[1, 1, 0], [1, 1, 1], [0, 1, 1]]), 1)
_check(find_circle_num([[1, 1, 1], [1, 1, 1], [1, 1, 1]]), 1)`},{name:"单个城市",code:"_check(find_circle_num([[1]]), 1)"},{name:"链式连接",code:`_check(
    find_circle_num([
        [1, 1, 0, 0],
        [1, 1, 0, 0],
        [0, 0, 1, 1],
        [0, 0, 1, 1],
    ]),
    2,
)`}],hints:["用 parent = list(range(n)) 初始化并查集。","遍历 i 从 0 到 n-1，j 从 i+1 到 n-1；如果 is_connected[i][j] == 1，就 union(i, j)。","每成功合并一次，省份数量减一；或者最后统计不同根的数量。"],solution:`def find_circle_num(is_connected: list[list[int]]) -> int:
    n = len(is_connected)
    parent = list(range(n))
    size = [1] * n
    components = n

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a, b):
        nonlocal components
        ra, rb = find(a), find(b)
        if ra == rb:
            return
        if size[ra] < size[rb]:
            ra, rb = rb, ra
        parent[rb] = ra
        size[ra] += size[rb]
        components -= 1

    for i in range(n):
        for j in range(i + 1, n):
            if is_connected[i][j] == 1:
                union(i, j)
    return components`,solutionNote:"O(n²) 时间（必须检查矩阵）、O(n) 空间。"},{id:"union-find-3",title:"冗余连接",difficulty:3,prompt:"给定一个包含 `n` 个节点（编号 1 到 n）的无向图，它由一棵树加上一条额外的边组成。找出那条多余的边：如果删除它，图仍然连通且无环。如果有多个答案，返回**输入中最后出现**的那条。",points:["按输入顺序逐条尝试加边","如果边的两个端点已经连通，这条边就会成环","并查集判断连通最快"],signature:"def find_redundant_connection(edges: list[list[int]]) -> list[int]:",examples:[{input:"[[1,2],[1,3],[2,3]]",output:"[2, 3]",explain:"加入 [2,3] 时已经连通"},{input:"[[1,2],[2,3],[3,4],[1,4],[1,5]]",output:"[1, 4]"}],constraints:["3 <= n <= 1000","edges.length == n","没有重复边和自环"],starter:`def find_redundant_connection(edges: list[list[int]]) -> list[int]:
    """返回使图成环的那条边。"""
    # TODO: 并查集逐条加边
    pass


if __name__ == "__main__":
    print(find_redundant_connection([[1, 2], [1, 3], [2, 3]]))`,tests:[{name:"基础三角形",code:"_check(find_redundant_connection([[1, 2], [1, 3], [2, 3]]), [2, 3])"},{name:"最后出现的环边",code:`_check(
    find_redundant_connection([[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]),
    [1, 4],
)`},{name:"长链闭环",code:`_check(
    find_redundant_connection([[1, 2], [2, 3], [3, 1]]),
    [3, 1],
)`},{name:"无环部分在前",code:`_check(
    find_redundant_connection([[1, 2], [2, 3], [3, 4], [4, 2]]),
    [4, 2],
)`}],hints:["节点编号是 1..n，注意 parent 数组大小和下标偏移。","按顺序遍历 edges，对每条边 (u, v) 先判断 find(u) == find(v)。","如果已经连通，说明这条边会形成环，直接返回 [u, v]。","否则 union(u, v)，继续下一条。"],solution:`def find_redundant_connection(edges: list[list[int]]) -> list[int]:
    n = len(edges)
    parent = list(range(n + 1))
    size = [1] * (n + 1)

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a, b):
        ra, rb = find(a), find(b)
        if ra == rb:
            return False
        if size[ra] < size[rb]:
            ra, rb = rb, ra
        parent[rb] = ra
        size[ra] += size[rb]
        return True

    for u, v in edges:
        if not union(u, v):
            return [u, v]
    return []`,solutionNote:"每条边 O(α(n))，总体 O(n α(n))。"},{id:"union-find-4",title:"以图判树",difficulty:2,prompt:"给定 `n` 个节点（编号 0 到 n-1）和无向边列表，判断这些边是否恰好构成一棵树。树必须连通且没有环。",points:["一棵树恰好有 n - 1 条边","边数正确后，用并查集检查是否所有节点连通","任何一条边连接已连通的两个点，就说明有环"],signature:"def valid_tree(n: int, edges: list[list[int]]) -> bool:",examples:[{input:"n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]",output:"True"},{input:"n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]",output:"False",explain:"有且仅有一条多余的边"},{input:"n = 4, edges = [[0,1],[2,3]]",output:"False",explain:"不连通"}],constraints:["1 <= n <= 2000","edges 中的节点编号在 0..n-1"],starter:`def valid_tree(n: int, edges: list[list[int]]) -> bool:
    """判断边集是否构成一棵树。"""
    # TODO: 边数检查 + 并查集
    pass


if __name__ == "__main__":
    print(valid_tree(5, [[0, 1], [0, 2], [0, 3], [1, 4]]))`,tests:[{name:"有效树",code:"_check(valid_tree(5, [[0, 1], [0, 2], [0, 3], [1, 4]]), True)"},{name:"有环",code:`_check(
    valid_tree(5, [[0, 1], [1, 2], [2, 3], [1, 3], [1, 4]]),
    False,
)`},{name:"不连通",code:"_check(valid_tree(4, [[0, 1], [2, 3]]), False)"},{name:"单节点与两个节点",code:`_check(valid_tree(1, []), True, "单个节点也是树")
_check(valid_tree(2, [[0, 1]]), True)
_check(valid_tree(2, []), False)`},{name:"边数不对",code:`_check(valid_tree(3, [[0, 1]]), False, "少一条边")
_check(valid_tree(3, [[0, 1], [1, 2]]), True)`}],hints:["树的第一判据：edges 长度必须恰好是 n - 1。","如果边数正确，再用并查集把每条边合并。","如果某条边的两个端点已经连通，说明有环，返回 False。","最后检查所有节点是否在同一个集合中（或合并次数是否等于 n - 1）。"],solution:`def valid_tree(n: int, edges: list[list[int]]) -> bool:
    if len(edges) != n - 1:
        return False
    parent = list(range(n))
    size = [1] * n
    components = n

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:
            return False
        if size[ru] < size[rv]:
            ru, rv = rv, ru
        parent[rv] = ru
        size[ru] += size[rv]
        components -= 1

    return components == 1`,solutionNote:"O(n α(n)) 时间、O(n) 空间。边数检查让很多无效输入提前返回。"}]},it=[T_,O_,S_,k_,E_,z_,j_,A_,q_,M_],D_=new Map(it.map(f=>[f.id,f])),Jl=it.reduce((f,T)=>f+T.exercises.length,0);Object.fromEntries(it.map(f=>[f.id,f.exercises.length]));function uy(f){const T=it.findIndex(O=>O.id===f);return T<0?{previous:void 0,next:void 0}:{previous:T>0?it[T-1]:void 0,next:T<it.length-1?it[T+1]:void 0}}function xh(f){const T=f.replace(/^#/,"").split("?")[0].replace(/\/+$/,"");if(!T||T==="/")return{name:"home"};const O=T.split("/").filter(Boolean);if(O[0]==="cheatsheet")return{name:"cheatsheet"};if(O[0]==="chapter"&&O[1]){const d=decodeURIComponent(O[1]),S=O[2]==="practice";if(O[2]&&O[2]!=="practice"&&O[2]!=="learn")return{name:"not-found",path:T};if(S){const z=O[3],M=z?Number.parseInt(z,10):NaN;return{name:"chapter",chapterId:d,tab:"practice",exerciseIndex:Number.isFinite(M)&&M>0?M-1:null}}return{name:"chapter",chapterId:d,tab:"learn",exerciseIndex:null}}return{name:"not-found",path:T}}function C_(){const[f,T]=be.useState(()=>xh(window.location.hash));return be.useEffect(()=>{const O=()=>T(xh(window.location.hash));return window.addEventListener("hashchange",O),()=>window.removeEventListener("hashchange",O)},[]),f}function cy(f){const T=f.startsWith("#")?f:`#${f}`;if(window.location.hash===T){window.scrollTo({top:0,behavior:"smooth"});return}window.location.hash=T}function zh(f){return f.name==="chapter"?`chapter:${f.chapterId}:${f.tab}:${f.exerciseIndex??"auto"}`:f.name==="not-found"?`not-found:${f.path}`:f.name}function Nn(...f){return f.filter(Boolean).join(" ")}function w_(f,T){try{const O=localStorage.getItem(f);return O?JSON.parse(O):T}catch{return T}}function U_(f,T){try{localStorage.setItem(f,JSON.stringify(T))}catch{}}function sy(f,T){try{return localStorage.getItem(f)??T}catch{return T}}function oy(f,T){try{localStorage.setItem(f,T)}catch{}}const bh="pystruct:progress:v1",jh=be.createContext(null);function R_({children:f}){const[T,O]=be.useState(()=>{const U=w_(bh,[]);return new Set(Array.isArray(U)?U:[])});be.useEffect(()=>{U_(bh,Array.from(T))},[T]);const d=be.useCallback(U=>{O(F=>{if(F.has(U))return F;const A=new Set(F);return A.add(U),A})},[]),S=be.useCallback(U=>T.has(U),[T]),z=be.useCallback(U=>U.filter(F=>T.has(F)).length,[T]),M=be.useCallback(()=>O(new Set),[]),le=be.useMemo(()=>({completed:T,isComplete:S,markComplete:d,completedIn:z,totalCompleted:T.size,resetAll:M}),[T,S,d,z,M]);return s.jsx(jh.Provider,{value:le,children:f})}function Ah(){const f=be.useContext(jh);if(!f)throw new Error("useProgress must be used inside ProgressProvider");return f}const ha={mint:"#74f2c0",amber:"#ffcf7a",sky:"#8ab8ff",rose:"#ff9a9a",violet:"#c3a6ff",lime:"#d7f77a"};function H_({size:f=34,className:T}){return s.jsxs("svg",{width:f,height:f,viewBox:"0 0 64 64",fill:"none",className:T,"aria-hidden":"true",children:[s.jsx("rect",{x:"1",y:"1",width:"62",height:"62",rx:"16",fill:"#0b1119"}),s.jsx("rect",{x:"1",y:"1",width:"62",height:"62",rx:"16",stroke:"rgba(116,242,192,0.24)",strokeWidth:"1.5"}),s.jsx("path",{d:"M20 20v24M20 20h9a6 6 0 0 1 0 12h-9",stroke:"#74f2c0",strokeWidth:"3.4",strokeLinecap:"round",strokeLinejoin:"round"}),s.jsx("circle",{cx:"42",cy:"20",r:"3.6",fill:"#ffcf7a"}),s.jsx("circle",{cx:"42",cy:"32",r:"3.6",fill:"#8ab8ff"}),s.jsx("circle",{cx:"42",cy:"44",r:"3.6",fill:"#c3a6ff"}),s.jsx("path",{d:"M29 24h9M29 32h9M29 40h9",stroke:"rgba(116,242,192,0.42)",strokeWidth:"1.8",strokeLinecap:"round"})]})}function qh({compact:f=!1}){return s.jsxs("span",{className:"flex items-center gap-3",children:[s.jsx(H_,{size:f?30:34}),s.jsxs("span",{className:"flex flex-col leading-none",children:[s.jsx("span",{className:Nn("font-display font-semibold tracking-[0.16em] text-mist-50",f?"text-[12px]":"text-[13px]"),children:"PYSTRUCT"}),s.jsx("span",{className:"mt-1.5 font-mono text-[8px] tracking-[0.18em] text-mist-500",children:"DATA STRUCTURES · PYTHON"})]})]})}function Uo({value:f,total:T,accent:O="var(--mint)",className:d,height:S=4}){const z=T>0?Math.min(100,Math.round(f/T*100)):0;return s.jsx("div",{className:Nn("w-full overflow-hidden rounded-full bg-white/[0.07]",d),style:{height:S},role:"progressbar","aria-valuenow":f,"aria-valuemin":0,"aria-valuemax":T,children:s.jsx("div",{className:"h-full rounded-full transition-[width] duration-500 ease-out",style:{width:`${z}%`,background:O,boxShadow:`0 0 14px ${O}55`}})})}function fy({difficulty:f}){const T={1:"热身",2:"进阶",3:"挑战"},O={1:"#8ab8ff",2:"#ffcf7a",3:"#ff9a9a"};return s.jsxs("span",{className:"inline-flex items-center gap-1.5 font-mono text-[10px]",style:{color:O[f]},children:[s.jsx("span",{className:"flex items-end gap-[2px]","aria-hidden":"true",children:[1,2,3].map(d=>s.jsx("span",{className:"w-[3px] rounded-sm",style:{height:4+d*2,background:d<=f?O[f]:"rgba(255,255,255,0.14)"}},d))}),T[f]]})}const B_=[{label:"基础",start:0,end:3,hint:"先建立直觉"},{label:"核心",start:3,end:7,hint:"面试高频"},{label:"进阶",start:7,end:10,hint:"拉开差距"}];function Nh({activeChapterId:f,activeCheatsheet:T,onNavigate:O}){const d=Ah(),S=Jl>0?Math.round(d.totalCompleted/Jl*100):0;return s.jsxs("div",{className:"flex h-full flex-col",children:[s.jsx("div",{className:"px-5 pb-5 pt-6",children:s.jsx("a",{href:"#/",onClick:O,"aria-label":"返回首页",children:s.jsx(qh,{})})}),s.jsxs("div",{className:"mx-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("span",{className:"eyebrow",children:"总进度"}),s.jsxs("span",{className:"font-mono text-[10px] text-mint",children:[S,"%"]})]}),s.jsxs("div",{className:"mb-2.5 mt-1.5 flex items-baseline gap-1",children:[s.jsx("span",{className:"font-mono text-[24px] font-medium leading-none text-mist-50",children:d.totalCompleted}),s.jsxs("span",{className:"font-mono text-[10px] text-mist-500",children:["/ ",Jl," 道练习"]})]}),s.jsx(Uo,{value:d.totalCompleted,total:Jl,height:3})]}),s.jsxs("nav",{className:"no-scrollbar mt-5 flex-1 overflow-y-auto px-3 pb-6","aria-label":"章节导航",children:[s.jsxs("div",{className:"mb-2 flex items-center justify-between px-2",children:[s.jsx("span",{className:"font-mono text-[9px] uppercase tracking-[0.16em] text-mist-600",children:"学习路径"}),s.jsx("span",{className:"font-mono text-[8px] text-mist-600",children:"10 CHAPTERS"})]}),s.jsx("div",{className:"space-y-4",children:B_.map(z=>s.jsxs("div",{children:[s.jsxs("div",{className:"mb-1 flex items-center gap-2 px-2",children:[s.jsx("span",{className:"font-mono text-[8px] uppercase tracking-[0.14em] text-mist-600",children:z.label}),s.jsx("span",{className:"h-px flex-1 bg-white/[0.05]"}),s.jsx("span",{className:"font-mono text-[7.5px] text-mist-600/70",children:z.hint})]}),s.jsx("div",{className:"space-y-0.5",children:it.slice(z.start,z.end).map(M=>{const le=d.completedIn(M.exercises.map(A=>A.id)),U=f===M.id,F=le===M.exercises.length;return s.jsxs("a",{href:`#/chapter/${M.id}`,onClick:O,className:Nn("group relative flex items-center gap-2.5 rounded-lg px-2 py-[7px] transition-colors",U?"bg-white/[0.065]":"hover:bg-white/[0.035]"),"aria-current":U?"page":void 0,children:[U&&s.jsx("span",{className:"absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full",style:{background:ha[M.accent]}}),s.jsx("span",{className:"w-4 font-mono text-[8.5px]",style:{color:U?ha[M.accent]:"var(--text-3)"},children:M.number}),s.jsx("span",{className:Nn("min-w-0 flex-1 truncate text-[12px]",U?"font-medium text-mist-100":"text-mist-400 group-hover:text-mist-200"),children:M.title}),F?s.jsx("span",{className:"flex h-3.5 w-3.5 items-center justify-center rounded-full bg-mint/15 text-mint",children:s.jsx(Zu,{size:8,strokeWidth:3})}):s.jsxs("span",{className:"font-mono text-[8px] text-mist-600",children:[le,"/",M.exercises.length]})]},M.id)})})]},z.label))})]}),s.jsxs("div",{className:"border-t border-white/[0.07] p-3",children:[s.jsxs("a",{href:"#/cheatsheet",onClick:O,className:Nn("flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] transition-colors",T?"bg-white/[0.06] text-mist-100":"text-mist-400 hover:bg-white/[0.035] hover:text-mist-200"),"aria-current":T?"page":void 0,children:[s.jsx(Eh,{size:13,className:T?"text-mint":"text-mist-500"}),"复杂度速查表",s.jsx(Xu,{size:11,className:"ml-auto text-mist-600"})]}),s.jsxs("div",{className:"mt-2 rounded-lg border border-white/[0.06] bg-white/[0.018] p-2.5",children:[s.jsxs("div",{className:"flex items-center gap-1.5 text-[9.5px] text-mist-400",children:[s.jsx(Sh,{size:11,className:"text-mint/70"}),"代码只在浏览器内运行"]}),s.jsxs("div",{className:"mt-1 flex items-center justify-between",children:[s.jsx("span",{className:"font-mono text-[8px] text-mist-600",children:"Python 3.12 · Pyodide"}),s.jsx("a",{href:"https://github.com/zhouheiya415/DataStructure",target:"_blank",rel:"noreferrer",className:"font-mono text-[8px] text-mist-600 transition-colors hover:text-mist-300",children:"GitHub ↗"})]})]})]})]})}function Y_({route:f,children:T}){const[O,d]=be.useState(!1),S=f.name==="chapter"?f.chapterId:null,z=f.name==="cheatsheet";return be.useEffect(()=>{d(!1)},[zh(f)]),be.useEffect(()=>{if(!O)return;const M=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=M}},[O]),s.jsxs("div",{className:"min-h-screen",children:[s.jsx("div",{className:"app-backdrop","aria-hidden":"true"}),s.jsx("div",{className:"noise","aria-hidden":"true"}),s.jsx("aside",{className:"fixed inset-y-0 left-0 z-40 hidden w-[272px] border-r border-white/[0.07] bg-[#080c11]/90 backdrop-blur-xl lg:block",children:s.jsx(Nh,{activeChapterId:S,activeCheatsheet:z})}),O&&s.jsxs("div",{className:"fixed inset-0 z-50 lg:hidden",role:"dialog","aria-modal":"true","aria-label":"导航菜单",children:[s.jsx("button",{type:"button",className:"absolute inset-0 bg-black/65 backdrop-blur-sm",onClick:()=>d(!1),"aria-label":"关闭菜单"}),s.jsxs("div",{className:"absolute inset-y-0 left-0 w-[290px] border-r border-white/[0.08] bg-[#080c11] shadow-2xl",children:[s.jsx("button",{type:"button",onClick:()=>d(!1),className:"btn btn-ghost btn-icon absolute right-2 top-2 z-10","aria-label":"关闭菜单",children:s.jsx(b_,{size:16})}),s.jsx(Nh,{activeChapterId:S,activeCheatsheet:z,onNavigate:()=>d(!1)})]})]}),s.jsxs("div",{className:"relative z-10 lg:pl-[272px]",children:[s.jsxs("header",{className:"sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.06] bg-[#070a0f]/85 px-5 backdrop-blur-xl lg:hidden",children:[s.jsx("a",{href:"#/","aria-label":"返回首页",children:s.jsx(qh,{compact:!0})}),s.jsx("button",{type:"button",onClick:()=>d(!0),className:"btn btn-secondary btn-icon","aria-label":"打开导航菜单",children:s.jsx(s_,{size:17})})]}),s.jsx("main",{className:"mx-auto w-full max-w-[1220px] px-5 pb-16 pt-6 sm:px-8 lg:pt-10",children:T}),s.jsxs("footer",{className:"mx-auto flex w-full max-w-[1220px] flex-col gap-3 border-t border-white/[0.06] px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8",children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsx("span",{className:"h-1 w-1 rounded-full bg-mint/70"}),s.jsx("span",{className:"text-[11px] text-mist-500",children:"PyStruct · 用 Python 把结构写出来"})]}),s.jsxs("div",{className:"flex items-center gap-4 font-mono text-[9px] text-mist-600",children:[s.jsx("span",{children:"10 CHAPTERS"}),s.jsx("span",{className:"text-white/15",children:"/"}),s.jsxs("span",{children:[Jl," EXERCISES"]}),s.jsx("span",{className:"text-white/15",children:"/"}),s.jsx("span",{children:"100% IN BROWSER"})]})]})]})]})}const L_=[{id:"array",structure:"数组 / 列表",en:"Array",python:"list",access:"O(1)",search:"O(n)",insert:"O(n)",remove:"O(n)",scene:"按索引访问、滑动窗口"},{id:"stack",structure:"栈",en:"Stack",python:"list",access:"O(1) 栈顶",search:"O(n)",insert:"O(1)",remove:"O(1)",scene:"括号匹配、撤销、单调栈"},{id:"queue",structure:"队列",en:"Queue",python:"collections.deque",access:"O(1) 队头",search:"O(n)",insert:"O(1)",remove:"O(1)",scene:"BFS、任务调度、滑动窗口"},{id:"linked-list",structure:"链表",en:"Linked List",python:"ListNode",access:"O(n)",search:"O(n)",insert:"O(1)*",remove:"O(1)*",scene:"LRU、历史记录、频繁增删"},{id:"hash-table",structure:"哈希表",en:"Hash Table",python:"dict / set",access:"—",search:"O(1)",insert:"O(1)",remove:"O(1)",scene:"去重、计数、两数之和、缓存"},{id:"binary-tree",structure:"二叉树 / BST",en:"Binary Tree",python:"TreeNode",access:"O(n)",search:"O(log n)*",insert:"O(log n)*",remove:"O(log n)*",scene:"层级数据、索引、表达式树"},{id:"heap",structure:"堆",en:"Heap",python:"heapq",access:"O(1) 堆顶",search:"O(n)",insert:"O(log n)",remove:"O(log n)",scene:"Top-K、优先队列、Dijkstra"},{id:"graph",structure:"图",en:"Graph",python:"dict[list]",access:"—",search:"O(V+E)",insert:"O(1)",remove:"O(deg)",scene:"关系网络、路径、依赖调度"},{id:"trie",structure:"前缀树",en:"Trie",python:"嵌套 dict",access:"O(m)",search:"O(m)",insert:"O(m)",remove:"O(m)",scene:"自动补全、敏感词、IP 路由"},{id:"union-find",structure:"并查集",en:"Union-Find",python:"parent 数组",access:"—",search:"O(α(n))",insert:"O(α(n))",remove:"不支持",scene:"动态连通性、Kruskal、账户合并"}],G_=[{icon:"table",question:"需要按下标快速访问？",answer:"数组 / list。连续内存让索引计算直接完成。",chapterId:"array",chapterTitle:"数组与列表"},{icon:"layers",question:"只关心最近发生的事？",answer:"栈。撤销、括号匹配、单调栈都是 LIFO。",chapterId:"stack",chapterTitle:"栈"},{icon:"clock",question:"要按到达顺序处理？",answer:"队列 / deque。BFS 和任务调度都靠它保序。",chapterId:"queue",chapterTitle:"队列"},{icon:"search",question:"要快速判断「出现过吗」？",answer:"哈希表。dict / set 把查找变成一次跳转。",chapterId:"hash-table",chapterTitle:"哈希表"},{icon:"gauge",question:"要反复取最大 / 最小？",answer:"堆。只维护极值，不必把所有元素排好。",chapterId:"heap",chapterTitle:"堆"},{icon:"network",question:"要处理对象之间的关系？",answer:"图。先想清楚有向 / 无向、有没有环。",chapterId:"graph",chapterTitle:"图"},{icon:"tag",question:"要按前缀找单词？",answer:"Trie。共享前缀，查询长度只与单词有关。",chapterId:"trie",chapterTitle:"前缀树"},{icon:"waypoints",question:"要动态合并集合？",answer:"并查集。只回答连通性，几乎 O(1)。",chapterId:"union-find",chapterTitle:"并查集"}],Q_={database:Fp,search:h_,layers:l_,route:d_,globe:$p,cpu:Oh,network:r_,shield:Sh,zap:N_,list:i_,tree:y_,git:Pp,box:wo,braces:Xp,compass:Kp,workflow:x_,message:o_,map:c_,table:Eh,clock:Zp,hash:e_,link:n_,gauge:Ip,scan:m_,dot:wo,boxes:Vp,folders:Wp,tag:p_,mail:u_,users:v_,waypoints:g_};function V_({name:f,size:T=16,className:O}){const d=Q_[f]??wo;return s.jsx(d,{size:T,className:O,"aria-hidden":"true"})}const X_=new Set(["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","match","case","nonlocal","not","or","pass","raise","return","try","while","with","yield"]),Z_=new Set(["print","len","range","list","dict","set","tuple","int","str","float","bool","sum","min","max","abs","sorted","enumerate","zip","reversed","any","all","isinstance","super","type","map","filter","iter","next","open","input","hasattr","getattr","setattr","deque","heapq","Counter","defaultdict"]),K_=/#[^\n]*|(?:[rRbBfFuU]{0,2})(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|@[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*|\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/g;function J_(f){const T=[];let O=0;for(const d of f.matchAll(K_)){const S=d[0],z=d.index??0;z>O&&T.push({text:f.slice(O,z)});let M;S.startsWith("#")?M="tok-comment":S.startsWith("@")?M="tok-decorator":/^(?:[rRbBfFuU]{0,2})(?:"""|'''|"|')/.test(S)?M="tok-string":X_.has(S)?M="tok-keyword":S==="self"||S==="cls"?M="tok-self":Z_.has(S)?M="tok-builtin":/^\d/.test(S)?M="tok-number":/^[A-Z]/.test(S)&&(M="tok-class"),M?T.push({text:S,cls:M}):T.push({text:S}),O=z+S.length}return O<f.length&&T.push({text:f.slice(O)}),T}function F_({code:f,caption:T="python",className:O,compact:d=!1,showCopy:S=!0}){const[z,M]=be.useState(!1),le=J_(f.replace(/\s+$/,"")),U=async()=>{try{await navigator.clipboard.writeText(f),M(!0),window.setTimeout(()=>M(!1),1600)}catch{M(!1)}};return s.jsxs("div",{className:Nn("code-shell group",O),children:[s.jsxs("div",{className:"code-head",children:[s.jsxs("div",{className:"code-dots","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{})]}),s.jsx(__,{size:12,className:"text-mist-500","aria-hidden":"true"}),s.jsx("span",{className:"font-mono text-[10px] tracking-wide text-mist-500",children:T}),S&&s.jsxs("button",{type:"button",onClick:U,className:"ml-auto flex h-6 items-center gap-1.5 rounded-md px-2 font-mono text-[10px] text-mist-500 opacity-0 transition-all hover:bg-white/5 hover:text-mist-200 group-hover:opacity-100 focus-visible:opacity-100","aria-label":"复制代码",children:[z?s.jsx(Zu,{size:11}):s.jsx(Jp,{size:11}),z?"已复制":"复制"]})]}),s.jsx("pre",{className:Nn("code-body",d&&"py-3 text-[11.5px] leading-[1.7]"),children:s.jsx("code",{children:le.map((F,A)=>F.cls?s.jsx("span",{className:F.cls,children:F.text},A):s.jsx("span",{children:F.text},A))})})]})}function Qu(f){return f.includes("α")||f.startsWith("O(1)")?"text-mint":f.includes("log")?"text-amber":f==="O(n)"||f==="O(n²)"?"text-mist-300":f==="—"||f==="不支持"?"text-mist-600":"text-sky"}const $_=[{title:"栈",chapterId:"stack",caption:"stack.py",code:`stack = []
stack.append(x)     # push
top = stack[-1]     # peek
item = stack.pop()  # pop`},{title:"队列 / 双端队列",chapterId:"queue",caption:"queue.py",code:`from collections import deque

q = deque()
q.append(x)         # enqueue
front = q[0]        # peek
item = q.popleft()  # dequeue`},{title:"堆 / 优先队列",chapterId:"heap",caption:"heap.py",code:`import heapq

heap = []
heapq.heappush(heap, x)
smallest = heap[0]
item = heapq.heappop(heap)`},{title:"哈希表 / 计数",chapterId:"hash-table",caption:"hash.py",code:`seen = {}
for i, x in enumerate(nums):
    if target - x in seen:
        return [seen[target - x], i]
    seen[x] = i`}];function W_(){return s.jsxs("div",{className:"animate-fade-in",children:[s.jsxs("header",{className:"relative pb-8 pt-2",children:[s.jsxs("div",{className:"eyebrow flex items-center gap-2",children:[s.jsx(kh,{size:11,className:"text-mint/70"}),"REFERENCE · 10 STRUCTURES"]}),s.jsxs("div",{className:"mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",children:[s.jsxs("div",{children:[s.jsxs("h1",{className:"display max-w-[640px] text-[38px] leading-[1.12] text-mist-50 sm:text-[48px]",children:["一页看懂，",s.jsx("span",{className:"text-mint",children:"何时用什么。"})]}),s.jsx("p",{className:"mt-3 max-w-[600px] text-[13.5px] leading-[1.85] text-mist-400",children:"下面是最常用的 10 种结构在 Python 里的对应实现、平均复杂度和典型场景。 选型时先问自己：数据怎么进来、怎么出去、最常做哪个操作。"})]}),s.jsxs("div",{className:"flex shrink-0 gap-2",children:[s.jsx("span",{className:"chip",children:"AVG. COMPLEXITY"}),s.jsx("span",{className:"chip",children:"PYTHON 3.12"})]})]})]}),s.jsxs("section",{className:"overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.018]",children:[s.jsxs("div",{className:"flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3",children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-mint"}),s.jsx("span",{className:"font-mono text-[9px] uppercase tracking-[0.14em] text-mist-400",children:"structure index"})]}),s.jsx("span",{className:"font-mono text-[8.5px] text-mist-600",children:"* 为平均 / 特定条件；最坏情况见章节"})]}),s.jsx("div",{className:"overflow-x-auto",children:s.jsxs("table",{className:"study-table min-w-[860px] !border-0 !border-spacing-0",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"结构"}),s.jsx("th",{children:"Python"}),s.jsx("th",{children:"访问"}),s.jsx("th",{children:"查找"}),s.jsx("th",{children:"插入"}),s.jsx("th",{children:"删除"}),s.jsx("th",{children:"典型场景"}),s.jsx("th",{})]})}),s.jsx("tbody",{children:L_.map(f=>{const T=it.find(d=>d.id===f.id),O=T?ha[T.accent]:"#74f2c0";return s.jsxs("tr",{className:"group",children:[s.jsx("td",{className:"whitespace-nowrap",children:s.jsxs("a",{href:`#/chapter/${f.id}`,className:"flex items-center gap-2.5 transition-colors hover:text-mist-100",style:{color:O},children:[s.jsx("span",{className:"h-1.5 w-1.5 rounded-full",style:{background:O}}),s.jsx("span",{className:"font-medium text-mist-200 group-hover:text-mist-100",children:f.structure}),s.jsx("span",{className:"font-mono text-[8px] text-mist-600",children:f.en})]})}),s.jsx("td",{children:s.jsx("code",{className:"rounded border border-white/[0.06] bg-black/20 px-1.5 py-0.5 font-mono text-[10px] text-mist-300",children:f.python})}),s.jsx("td",{className:`font-mono text-[10.5px] ${Qu(f.access)}`,children:f.access}),s.jsx("td",{className:`font-mono text-[10.5px] ${Qu(f.search)}`,children:f.search}),s.jsx("td",{className:`font-mono text-[10.5px] ${Qu(f.insert)}`,children:f.insert}),s.jsx("td",{className:`font-mono text-[10.5px] ${Qu(f.remove)}`,children:f.remove}),s.jsx("td",{className:"text-[11.5px]",children:f.scene}),s.jsx("td",{className:"w-8",children:s.jsx("a",{href:`#/chapter/${f.id}/practice`,className:"text-mist-600 transition-colors hover:text-mint","aria-label":`练习${f.structure}`,children:s.jsx(Xu,{size:13})})})]},f.id)})})]})})]}),s.jsxs("section",{className:"mt-12",children:[s.jsxs("div",{className:"mb-5 flex items-end justify-between gap-3",children:[s.jsxs("div",{children:[s.jsx("div",{className:"eyebrow",children:"DECISION GUIDE"}),s.jsx("h2",{className:"display mt-2 text-[26px] text-mist-50",children:"按问题选结构"})]}),s.jsx("span",{className:"hidden font-mono text-[8.5px] text-mist-600 sm:block",children:"8 QUESTIONS · 8 STRUCTURES"})]}),s.jsx("div",{className:"grid gap-2.5 sm:grid-cols-2",children:G_.map(f=>{const T=it.find(d=>d.id===f.chapterId),O=T?ha[T.accent]:"#74f2c0";return s.jsxs("a",{href:`#/chapter/${f.chapterId}`,className:"group flex gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-all hover:border-white/[0.13] hover:bg-white/[0.035]",style:{"--accent":O},children:[s.jsx("span",{className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",style:{borderColor:`${O}2e`,background:`${O}0d`,color:O},children:s.jsx(V_,{name:f.icon,size:15})}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("div",{className:"text-[12.5px] font-medium text-mist-100",children:f.question}),s.jsx("p",{className:"mt-1 text-[11px] leading-[1.75] text-mist-500",children:f.answer}),s.jsxs("div",{className:"mt-2 flex items-center gap-1 font-mono text-[9px]",style:{color:O},children:[f.chapterTitle,s.jsx(Vu,{size:10,className:"transition-transform group-hover:translate-x-0.5"})]})]})]},f.chapterId)})})]}),s.jsxs("section",{className:"mt-12",children:[s.jsxs("div",{className:"mb-5 flex items-end justify-between gap-3",children:[s.jsxs("div",{children:[s.jsx("div",{className:"eyebrow",children:"SNIPPETS"}),s.jsx("h2",{className:"display mt-2 text-[26px] text-mist-50",children:"四段最常用的模板"})]}),s.jsx("span",{className:"hidden font-mono text-[8.5px] text-mist-600 sm:block",children:"COPY & PASTE READY"})]}),s.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:$_.map(f=>{const T=it.find(d=>d.id===f.chapterId),O=T?ha[T.accent]:"#74f2c0";return s.jsxs("div",{children:[s.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[s.jsx("span",{className:"text-[12px] font-medium text-mist-200",children:f.title}),s.jsxs("a",{href:`#/chapter/${f.chapterId}`,className:"flex items-center gap-1 font-mono text-[8.5px]",style:{color:O},children:["章节",s.jsx(Xu,{size:10})]})]}),s.jsx(F_,{code:f.code,caption:f.caption,compact:!0})]},f.title)})})]}),s.jsx("section",{className:"mt-12",children:s.jsxs("div",{className:"flex flex-col gap-4 rounded-2xl border border-sky/15 bg-sky/[0.035] p-5 sm:flex-row sm:items-start",children:[s.jsx(t_,{size:16,className:"mt-0.5 shrink-0 text-sky/80"}),s.jsxs("div",{children:[s.jsx("h3",{className:"text-[13px] font-medium text-mist-100",children:"读表之前，记住三件事"}),s.jsxs("ul",{className:"mt-2 space-y-1.5 text-[11.5px] leading-[1.8] text-mist-400",children:[s.jsx("li",{children:"· 大 O 描述增长趋势，不描述绝对速度。n 很小时，常数因子可能更重要。"}),s.jsx("li",{children:"· 哈希表和 BST 的 O(1) / O(log n) 都是平均情况，最坏会退化到 O(n)。"}),s.jsx("li",{children:"· 先明确最频繁的操作，再选结构；没有一种结构在所有操作上都最优。"})]})]}),s.jsxs("a",{href:"#/chapter/array/practice",className:"btn btn-secondary btn-sm shrink-0 sm:ml-auto",children:["去练习",s.jsx(Vu,{size:12})]})]})})]})}function I_(){const f=[s.jsxs("span",{children:[s.jsx("span",{className:"tok-keyword",children:"def"})," ",s.jsx("span",{className:"tok-class",children:"two_sum"}),"(nums, target):"]},"1"),s.jsxs("span",{children:["    ","seen = ","{}"]},"2"),s.jsxs("span",{children:["    ",s.jsx("span",{className:"tok-keyword",children:"for"})," i, x ",s.jsx("span",{className:"tok-keyword",children:"in"})," ",s.jsx("span",{className:"tok-builtin",children:"enumerate"}),"(nums):"]},"3"),s.jsxs("span",{children:["        ",s.jsx("span",{className:"tok-keyword",children:"if"})," target - x ",s.jsx("span",{className:"tok-keyword",children:"in"})," ","seen:"]},"4"),s.jsxs("span",{children:["            ",s.jsx("span",{className:"tok-keyword",children:"return"})," [seen[target - x], i]"]},"5"),s.jsxs("span",{children:["        ","seen[x] = i"]},"6")];return s.jsxs("div",{className:"relative mx-auto w-full max-w-[480px] animate-fade-up [animation-delay:120ms]",children:[s.jsx("div",{className:"pointer-events-none absolute -inset-8 rounded-[36px] opacity-70 blur-3xl",style:{background:"radial-gradient(60% 60% at 40% 20%, rgba(116,242,192,0.18), transparent 70%), radial-gradient(50% 50% at 80% 80%, rgba(138,184,255,0.13), transparent 70%)"},"aria-hidden":"true"}),s.jsxs("div",{className:"panel relative overflow-hidden p-2 shadow-panel",children:[s.jsxs("div",{className:"flex items-center gap-2 px-2 py-1.5",children:[s.jsxs("div",{className:"code-dots",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{})]}),s.jsx("span",{className:"font-mono text-[9px] text-mist-500",children:"playground.py"}),s.jsxs("span",{className:"ml-auto inline-flex items-center gap-1.5 rounded-full border border-mint/15 bg-mint/[0.05] px-2 py-0.5 font-mono text-[8px] text-mint/80",children:[s.jsx("span",{className:"h-1 w-1 rounded-full bg-mint"}),"runtime ready"]})]}),s.jsx("div",{className:"rounded-xl border border-white/[0.07] bg-[#080d13] p-4",children:s.jsx("div",{className:"space-y-0.5 font-mono text-[11px] leading-[1.85] text-mist-200",children:f.map((T,O)=>s.jsxs("div",{className:"flex gap-3",children:[s.jsx("span",{className:"w-3 shrink-0 select-none text-right text-[9px] text-mist-600/70",children:O+1}),s.jsx("span",{className:"whitespace-pre",children:T})]},O))})}),s.jsxs("div",{className:"mt-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3",children:[s.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[s.jsx("span",{className:"font-mono text-[8px] uppercase tracking-[0.14em] text-mist-600",children:"linked list · memory view"}),s.jsx("span",{className:"font-mono text-[8px] text-violet/80",children:"3 nodes"})]}),s.jsx("div",{className:"flex items-center",children:[12,7,24].map((T,O)=>s.jsxs("div",{className:"flex items-center",children:[s.jsxs("div",{className:"rounded-md border border-violet/25 bg-violet/[0.06] px-2.5 py-1.5 text-center font-mono text-[11px] text-mist-100",children:[T,s.jsx("span",{className:"ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-violet/70 align-middle"})]}),s.jsx("div",{className:"flex w-6 items-center justify-center",children:s.jsx("div",{className:"relative h-px w-full bg-white/20",children:s.jsx("span",{className:"absolute -right-0.5 -top-[3px] h-[6px] w-[6px] rotate-45 border-r border-t border-white/30"})})}),O===2&&s.jsx("span",{className:"rounded-md border border-dashed border-white/10 px-2 py-1 font-mono text-[8px] text-mist-600",children:"NULL"})]},T))})]}),s.jsxs("div",{className:"mt-2 flex items-center justify-between px-1.5 py-1",children:[s.jsxs("span",{className:"flex items-center gap-1.5 font-mono text-[8.5px] text-mint/80",children:[s.jsx("span",{className:"flex h-3.5 w-3.5 items-center justify-center rounded-full bg-mint text-[#06130d]",children:s.jsx(Zu,{size:8,strokeWidth:3})}),"4 / 4 tests passed"]}),s.jsx("span",{className:"font-mono text-[8px] text-mist-600",children:"python 3.12 · wasm"})]})]}),s.jsxs("div",{className:"absolute -right-4 -top-3 hidden rotate-2 rounded-lg border border-mint/20 bg-[#0d1714]/95 px-3 py-2 shadow-panel backdrop-blur sm:block",children:[s.jsx("div",{className:"font-mono text-[8px] uppercase tracking-[0.14em] text-mist-500",children:"access"}),s.jsx("div",{className:"mt-0.5 font-mono text-[11px] text-mint",children:"array[i] → O(1)"})]})]})}function P_(){const f=Ah(),T=Math.round(f.totalCompleted/Jl*100)||0,O=it.find(S=>f.completedIn(S.exercises.map(z=>z.id))<S.exercises.length)??it[0],d=f.totalCompleted>0;return s.jsxs("div",{children:[s.jsx("section",{className:"relative pb-14 pt-2 sm:pt-6 lg:pb-20 lg:pt-8",children:s.jsxs("div",{className:"grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10",children:[s.jsxs("div",{className:"animate-fade-up",children:[s.jsxs("div",{className:"eyebrow flex items-center gap-2.5",children:[s.jsx("span",{className:"accent-dot"}),"PYTHON × DATA STRUCTURES"]}),s.jsxs("h1",{className:"display mt-5 text-balance text-[42px] leading-[1.06] text-mist-50 sm:text-[56px] lg:text-[64px]",children:["把数据结构",s.jsx("br",{}),s.jsx("span",{className:"text-mint",children:"写进肌肉记忆。"})]}),s.jsx("p",{className:"mt-5 max-w-[540px] text-[14.5px] leading-[1.95] text-mist-400 sm:text-[15.5px]",children:"10 个章节，从数组到并查集。先看懂模型，再在浏览器里直接写 Python、跑测试。 每一个数据结构都有可交互的演示，每一道练习都有逐条用例反馈。"}),s.jsxs("div",{className:"mt-8 flex flex-wrap items-center gap-3",children:[s.jsxs("a",{className:"btn btn-primary btn-lg",href:`#/chapter/${O.id}/practice`,children:[d?`继续学习 · ${O.title}`:"开始练习 · 数组",s.jsx(Vu,{size:15})]}),s.jsx("button",{type:"button",className:"btn btn-secondary btn-lg",onClick:()=>{var S;return(S=document.getElementById("learning-path"))==null?void 0:S.scrollIntoView({behavior:"smooth"})},children:"查看学习路径"})]}),s.jsx("div",{className:"mt-9 flex flex-wrap items-center gap-x-7 gap-y-3",children:[["10","个章节"],["40","道练习"],["0","次安装"],["100%","浏览器内运行"]].map(([S,z])=>s.jsxs("div",{className:"flex items-baseline gap-1.5",children:[s.jsx("span",{className:"font-mono text-[17px] text-mist-100",children:S}),s.jsx("span",{className:"text-[10.5px] text-mist-500",children:z})]},z))})]}),s.jsx(I_,{})]})}),s.jsx("section",{className:"border-y border-white/[0.06] py-10",children:s.jsx("div",{className:"grid gap-3 sm:grid-cols-3",children:[{icon:Oh,title:"浏览器里的 Python",text:"Pyodide 把 CPython 编译成 WebAssembly。代码在你的浏览器里执行，不上传、不等待环境配置。",tag:"WASM"},{icon:f_,title:"每一步都看得见",text:"栈怎么进出、堆怎么上浮、图怎么扩散。不是静态示意图，是能点、能改、会动的结构。",tag:"INTERACTIVE"},{icon:a_,title:"测试就是反馈",text:"每个练习都有多组用例，逐条显示通过与否和失败原因。全部通过，自动记录进度。",tag:"FEEDBACK"}].map((S,z)=>{const M=S.icon;return s.jsxs("div",{className:"group rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-colors hover:border-white/[0.13] hover:bg-white/[0.035]",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("span",{className:"flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-mint/80",children:s.jsx(M,{size:15})}),s.jsxs("span",{className:"font-mono text-[8px] tracking-[0.14em] text-mist-600",children:["0",z+1," / ",S.tag]})]}),s.jsx("h3",{className:"mt-4 text-[14px] font-medium text-mist-100",children:S.title}),s.jsx("p",{className:"mt-2 text-[12px] leading-[1.8] text-mist-500",children:S.text})]},S.title)})})}),s.jsxs("section",{id:"learning-path",className:"scroll-mt-24 py-12 lg:py-16",children:[s.jsxs("div",{className:"mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"eyebrow flex items-center gap-2",children:[s.jsx(kh,{size:11,className:"text-mint/70"}),"LEARNING PATH"]}),s.jsx("h2",{className:"display mt-3 text-[30px] leading-tight text-mist-50 sm:text-[36px]",children:"一条从直觉到熟练的路径"}),s.jsx("p",{className:"mt-2 max-w-[520px] text-[13px] leading-relaxed text-mist-500",children:"按顺序学最稳，也可以直接从你感兴趣的结构开始。每章包含定义、应用、交互演示与 4 道练习。"})]}),s.jsxs("div",{className:"flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3",children:[s.jsxs("div",{children:[s.jsx("div",{className:"font-mono text-[8px] uppercase tracking-[0.14em] text-mist-600",children:"OVERALL"}),s.jsxs("div",{className:"mt-0.5 font-mono text-[16px] text-mist-100",children:[T,"%"]})]}),s.jsx(Uo,{value:f.totalCompleted,total:Jl,className:"w-24",height:3}),s.jsxs("span",{className:"font-mono text-[9px] text-mist-500",children:[f.totalCompleted,"/",Jl]})]})]}),s.jsx("div",{className:"grid gap-3.5 md:grid-cols-2",children:it.map(S=>{const z=f.completedIn(S.exercises.map(F=>F.id)),M=z===S.exercises.length,le=S.id===O.id&&!M,U=ha[S.accent];return s.jsxs("a",{href:`#/chapter/${S.id}`,className:"group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.022] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.15] hover:bg-white/[0.04]",style:{"--accent":U},children:[s.jsx("span",{className:"pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-100",style:{background:`${U}18`},"aria-hidden":"true"}),s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("span",{className:"font-mono text-[11px] tracking-[0.18em]",style:{color:U},children:S.number}),s.jsx("span",{className:"h-3 w-px bg-white/10"}),s.jsx("span",{className:"font-mono text-[8.5px] uppercase tracking-[0.12em] text-mist-600",children:S.en}),le&&s.jsx("span",{className:"rounded-full border px-2 py-0.5 font-mono text-[8px]",style:{borderColor:`${U}35`,background:`${U}10`,color:U},children:"继续学习"})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("span",{className:"chip",children:S.level}),M?s.jsx("span",{className:"flex h-5 w-5 items-center justify-center rounded-full bg-mint/15 text-mint",children:s.jsx(Zu,{size:11,strokeWidth:3})}):s.jsx(Xu,{size:14,className:"text-mist-600 transition-colors group-hover:text-mist-300"})]})]}),s.jsx("h3",{className:"mt-4 text-[19px] font-semibold tracking-[-0.02em] text-mist-100",children:S.title}),s.jsx("p",{className:"mt-1.5 line-clamp-2 min-h-[38px] text-[12px] leading-[1.7] text-mist-500",children:S.summary}),s.jsxs("div",{className:"mt-4 flex items-center gap-3",children:[s.jsx(Uo,{value:z,total:S.exercises.length,accent:U,height:2,className:"max-w-[160px]"}),s.jsxs("span",{className:"font-mono text-[8.5px] text-mist-600",children:[z,"/",S.exercises.length," EX"]}),s.jsxs("span",{className:"ml-auto font-mono text-[8.5px] text-mist-600",children:["~",S.minutes," MIN"]})]})]},S.id)})})]}),s.jsx("section",{className:"pb-8",children:s.jsxs("div",{className:"relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#0f1a18] via-[#0c1319] to-[#0b1017] p-6 sm:p-9",children:[s.jsx("div",{className:"pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full blur-3xl",style:{background:"rgba(116,242,192,0.09)"},"aria-hidden":"true"}),s.jsxs("div",{className:"relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between",children:[s.jsxs("div",{children:[s.jsx("div",{className:"eyebrow",children:"NO SETUP REQUIRED"}),s.jsx("h2",{className:"display mt-2.5 text-[26px] text-mist-50",children:"不需要装 Python，也不需要开 IDE。"}),s.jsx("p",{className:"mt-2 max-w-[540px] text-[12.5px] leading-[1.8] text-mist-400",children:"打开一个章节，读五分钟，写十行代码。所有的运行、测试和进度记录都在这个页面里完成。"})]}),s.jsxs("a",{className:"btn btn-primary btn-lg shrink-0",href:`#/chapter/${O.id}/practice`,children:[d?"继续下一道练习":"现在就写第一行",s.jsx(Vu,{size:15})]})]})]})})]})}const ey=be.lazy(()=>Yp(()=>import("./ChapterPage-QvC-wzcE.js"),[],import.meta.url).then(f=>({default:f.ChapterPage})));function ty(){return s.jsx("div",{className:"flex min-h-[55vh] items-center justify-center",children:s.jsxs("div",{className:"flex items-center gap-2.5 font-mono text-[10px] text-mist-500",children:[s.jsx("span",{className:"h-1.5 w-1.5 animate-pulse rounded-full bg-mint"}),"正在打开章节…"]})})}function ly(){return s.jsxs("div",{className:"flex min-h-[62vh] flex-col items-center justify-center text-center",children:[s.jsx("div",{className:"font-mono text-[10px] tracking-[0.2em] text-mist-600",children:"404 / LOST IN THE TREE"}),s.jsx("h1",{className:"display mt-4 text-[34px] text-mist-50 sm:text-[42px]",children:"这个页面不在树里"}),s.jsx("p",{className:"mt-2 max-w-[400px] text-[13px] leading-relaxed text-mist-500",children:"你访问的地址没有对应的节点。回到根节点重新出发吧。"}),s.jsxs("div",{className:"mt-7 flex gap-2",children:[s.jsx("a",{href:"#/",className:"btn btn-primary",children:"回到首页"}),s.jsx("a",{href:"#/chapter/array/practice",className:"btn btn-secondary",children:"去练习"})]})]})}function ny({route:f}){return f.name==="home"?s.jsx(P_,{}):f.name==="cheatsheet"?s.jsx(W_,{}):f.name==="chapter"?s.jsx(be.Suspense,{fallback:s.jsx(ty,{}),children:s.jsx(ey,{chapterId:f.chapterId,tab:f.tab,exerciseIndex:f.exerciseIndex})}):s.jsx(ly,{})}function ay(f){return f.name==="chapter"?`chapter:${f.chapterId}:${f.tab}`:f.name==="not-found"?`not-found:${f.path}`:f.name}function iy(){const f=C_();return be.useEffect(()=>{window.scrollTo({top:0,behavior:"auto"})},[ay(f)]),be.useEffect(()=>{if(f.name==="chapter"){const T=D_.get(f.chapterId);document.title=T?`${T.title} · PyStruct`:"未找到章节 · PyStruct"}else f.name==="cheatsheet"?document.title="复杂度速查表 · PyStruct":document.title="PyStruct · 数据结构 Python 训练场"},[zh(f)]),s.jsx(Y_,{route:f,children:s.jsx(ny,{route:f})})}Rp.createRoot(document.getElementById("root")).render(s.jsx(be.StrictMode,{children:s.jsx(R_,{children:s.jsx(iy,{})})}));export{Vu as A,F_ as C,fy as D,a_ as L,Uo as P,kh as S,__ as T,b_ as X,h_ as a,sy as b,K as c,Zu as d,Nn as e,Zp as f,it as g,ha as h,V_ as i,s as j,uy as k,Xu as l,cy as n,be as r,Ah as u,oy as w};
