(function(){const y=document.createElement("link").relList;if(y&&y.supports&&y.supports("modulepreload"))return;for(const O of document.querySelectorAll('link[rel="modulepreload"]'))f(O);new MutationObserver(O=>{for(const M of O)if(M.type==="childList")for(const j of M.addedNodes)j.tagName==="LINK"&&j.rel==="modulepreload"&&f(j)}).observe(document,{childList:!0,subtree:!0});function g(O){const M={};return O.integrity&&(M.integrity=O.integrity),O.referrerPolicy&&(M.referrerPolicy=O.referrerPolicy),O.crossOrigin==="use-credentials"?M.credentials="include":O.crossOrigin==="anonymous"?M.credentials="omit":M.credentials="same-origin",M}function f(O){if(O.ep)return;O.ep=!0;const M=g(O);fetch(O.href,M)}})();var Uo={exports:{}},fi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bm;function Qp(){if(bm)return fi;bm=1;var o=Symbol.for("react.transitional.element"),y=Symbol.for("react.fragment");function g(f,O,M){var j=null;if(M!==void 0&&(j=""+M),O.key!==void 0&&(j=""+O.key),"key"in O){M={};for(var Y in O)Y!=="key"&&(M[Y]=O[Y])}else M=O;return O=M.ref,{$$typeof:o,type:f,key:j,ref:O!==void 0?O:null,props:M}}return fi.Fragment=y,fi.jsx=g,fi.jsxs=g,fi}var Nm;function Vp(){return Nm||(Nm=1,Uo.exports=Qp()),Uo.exports}var s=Vp(),Ro={exports:{}},J={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tm;function Zp(){if(Tm)return J;Tm=1;var o=Symbol.for("react.transitional.element"),y=Symbol.for("react.portal"),g=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),O=Symbol.for("react.profiler"),M=Symbol.for("react.consumer"),j=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),W=Symbol.for("react.memo"),A=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),w=Symbol.for("react.view_transition"),C=Symbol.iterator;function L(m){return m===null||typeof m!="object"?null:(m=C&&m[C]||m["@@iterator"],typeof m=="function"?m:null)}var ve={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ae=Object.assign,et={};function st(m,k,H){this.props=m,this.context=k,this.refs=et,this.updater=H||ve}st.prototype.isReactComponent={},st.prototype.setState=function(m,k){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,k,"setState")},st.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function Wl(){}Wl.prototype=st.prototype;function Yt(m,k,H){this.props=m,this.context=k,this.refs=et,this.updater=H||ve}var Lt=Yt.prototype=new Wl;Lt.constructor=Yt,ae(Lt,st.prototype),Lt.isPureReactComponent=!0;var ct=Array.isArray;function P(){}var oe={H:null,A:null,T:null,S:null},Xt=Object.prototype.hasOwnProperty;function bt(m,k,H){var B=H.ref;return{$$typeof:o,type:m,key:k,ref:B!==void 0?B:null,props:H}}function Nt(m,k){return bt(m.type,k,m.props)}function ot(m){return typeof m=="object"&&m!==null&&m.$$typeof===o}function gl(m){var k={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(H){return k[H]})}var Il=/\/+/g;function Ue(m,k){return typeof m=="object"&&m!==null&&m.key!=null?gl(""+m.key):k.toString(36)}function E(m){switch(m.status){case"fulfilled":return m.value;case"rejected":throw m.reason;default:switch(typeof m.status=="string"?m.then(P,P):(m.status="pending",m.then(function(k){m.status==="pending"&&(m.status="fulfilled",m.value=k)},function(k){m.status==="pending"&&(m.status="rejected",m.reason=k)})),m.status){case"fulfilled":return m.value;case"rejected":throw m.reason}}throw m}function Q(m,k,H,B,ue){var se=typeof m;(se==="undefined"||se==="boolean")&&(m=null);var re=!1;if(m===null)re=!0;else switch(se){case"bigint":case"string":case"number":re=!0;break;case"object":switch(m.$$typeof){case o:case y:re=!0;break;case A:return re=m._init,Q(re(m._payload),k,H,B,ue)}}if(re)return ue=ue(m),re=B===""?"."+Ue(m,0):B,ct(ue)?(H="",re!=null&&(H=re.replace(Il,"$&/")+"/"),Q(ue,k,H,"",function(al){return al})):ue!=null&&(ot(ue)&&(ue=Nt(ue,H+(ue.key==null||m&&m.key===ue.key?"":(""+ue.key).replace(Il,"$&/")+"/")+re)),k.push(ue)),1;re=0;var U=B===""?".":B+":";if(ct(m))for(var K=0;K<m.length;K++)B=m[K],se=U+Ue(B,K),re+=Q(B,k,H,se,ue);else if(K=L(m),typeof K=="function")for(m=K.call(m),K=0;!(B=m.next()).done;)B=B.value,se=U+Ue(B,K++),re+=Q(B,k,H,se,ue);else if(se==="object"){if(typeof m.then=="function")return Q(E(m),k,H,B,ue);throw k=String(m),Error("Objects are not valid as a React child (found: "+(k==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":k)+"). If you meant to render a collection of children, use an array instead.")}return re}function V(m,k,H){if(m==null)return m;var B=[],ue=0;return Q(m,B,"","",function(se){return k.call(H,se,ue++)}),B}function ge(m){if(m._status===-1){var k=m._result,H=k();H.then(function(B){(m._status===0||m._status===-1)&&(m._status=1,m._result=B,H.status===void 0&&(H.status="fulfilled",H.value=B))},function(B){(m._status===0||m._status===-1)&&(m._status=2,m._result=B,H.status===void 0&&(H.status="rejected",H.reason=B))}),m._status===-1&&(m._status=0,m._result=H)}if(m._status===1)return m._result.default;throw m._result}var de=typeof reportError=="function"?reportError:function(m){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var k=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof m=="object"&&m!==null&&typeof m.message=="string"?String(m.message):String(m),error:m});if(!window.dispatchEvent(k))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",m);return}console.error(m)};function wt(m){var k=oe.T,H={};H.types=k!==null?k.types:null,oe.T=H;try{var B=m(),ue=oe.S;ue!==null&&ue(H,B),typeof B=="object"&&B!==null&&typeof B.then=="function"&&B.then(P,de)}catch(se){de(se)}finally{k!==null&&H.types!==null&&(k.types=H.types),oe.T=k}}function nl(m){var k=oe.T;if(k!==null){var H=k.types;H===null?k.types=[m]:H.indexOf(m)===-1&&H.push(m)}else wt(nl.bind(null,m))}var Pl={map:V,forEach:function(m,k,H){V(m,function(){k.apply(this,arguments)},H)},count:function(m){var k=0;return V(m,function(){k++}),k},toArray:function(m){return V(m,function(k){return k})||[]},only:function(m){if(!ot(m))throw Error("React.Children.only expected to receive a single React element child.");return m}};return J.Activity=N,J.Children=Pl,J.Component=st,J.Fragment=g,J.Profiler=O,J.PureComponent=Yt,J.StrictMode=f,J.Suspense=G,J.ViewTransition=w,J.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=oe,J.__COMPILER_RUNTIME={__proto__:null,c:function(m){return oe.H.useMemoCache(m)}},J.addTransitionType=nl,J.cache=function(m){return function(){return m.apply(null,arguments)}},J.cacheSignal=function(){return null},J.cloneElement=function(m,k,H){if(m==null)throw Error("The argument must be a React element, but you passed "+m+".");var B=ae({},m.props),ue=m.key;if(k!=null)for(se in k.key!==void 0&&(ue=""+k.key),k)!Xt.call(k,se)||se==="key"||se==="__self"||se==="__source"||se==="ref"&&k.ref===void 0||(B[se]=k[se]);var se=arguments.length-2;if(se===1)B.children=H;else if(1<se){for(var re=Array(se),U=0;U<se;U++)re[U]=arguments[U+2];B.children=re}return bt(m.type,ue,B)},J.createContext=function(m){return m={$$typeof:j,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null},m.Provider=m,m.Consumer={$$typeof:M,_context:m},m},J.createElement=function(m,k,H){var B,ue={},se=null;if(k!=null)for(B in k.key!==void 0&&(se=""+k.key),k)Xt.call(k,B)&&B!=="key"&&B!=="__self"&&B!=="__source"&&(ue[B]=k[B]);var re=arguments.length-2;if(re===1)ue.children=H;else if(1<re){for(var U=Array(re),K=0;K<re;K++)U[K]=arguments[K+2];ue.children=U}if(m&&m.defaultProps)for(B in re=m.defaultProps,re)ue[B]===void 0&&(ue[B]=re[B]);return bt(m,se,ue)},J.createRef=function(){return{current:null}},J.forwardRef=function(m){return{$$typeof:Y,render:m}},J.isValidElement=ot,J.lazy=function(m){return{$$typeof:A,_payload:{_status:-1,_result:m},_init:ge}},J.memo=function(m,k){return{$$typeof:W,type:m,compare:k===void 0?null:k}},J.startTransition=wt,J.unstable_useCacheRefresh=function(){return oe.H.useCacheRefresh()},J.use=function(m){return oe.H.use(m)},J.useActionState=function(m,k,H){return oe.H.useActionState(m,k,H)},J.useCallback=function(m,k){return oe.H.useCallback(m,k)},J.useContext=function(m){return oe.H.useContext(m)},J.useDebugValue=function(){},J.useDeferredValue=function(m,k){return oe.H.useDeferredValue(m,k)},J.useEffect=function(m,k){return oe.H.useEffect(m,k)},J.useEffectEvent=function(m){return oe.H.useEffectEvent(m)},J.useId=function(){return oe.H.useId()},J.useImperativeHandle=function(m,k,H){return oe.H.useImperativeHandle(m,k,H)},J.useInsertionEffect=function(m,k){return oe.H.useInsertionEffect(m,k)},J.useLayoutEffect=function(m,k){return oe.H.useLayoutEffect(m,k)},J.useMemo=function(m,k){return oe.H.useMemo(m,k)},J.useOptimistic=function(m,k){return oe.H.useOptimistic(m,k)},J.useReducer=function(m,k,H){return oe.H.useReducer(m,k,H)},J.useRef=function(m){return oe.H.useRef(m)},J.useState=function(m){return oe.H.useState(m)},J.useSyncExternalStore=function(m,k,H){return oe.H.useSyncExternalStore(m,k,H)},J.useTransition=function(){return oe.H.useTransition()},J.version="19.3.1",J}var Sm;function Ko(){return Sm||(Sm=1,Ro.exports=Zp()),Ro.exports}var he=Ko(),Ho={exports:{}},di={},Bo={exports:{}},Yo={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Om;function Kp(){return Om||(Om=1,(function(o){function y(E,Q){var V=E.length;E.push(Q);e:for(;0<V;){var ge=V-1>>>1,de=E[ge];if(0<O(de,Q))E[ge]=Q,E[V]=de,V=ge;else break e}}function g(E){return E.length===0?null:E[0]}function f(E){if(E.length===0)return null;var Q=E[0],V=E.pop();if(V!==Q){E[0]=V;e:for(var ge=0,de=E.length,wt=de>>>1;ge<wt;){var nl=2*(ge+1)-1,Pl=E[nl],m=nl+1,k=E[m];if(0>O(Pl,V))m<de&&0>O(k,Pl)?(E[ge]=k,E[m]=V,ge=m):(E[ge]=Pl,E[nl]=V,ge=nl);else if(m<de&&0>O(k,V))E[ge]=k,E[m]=V,ge=m;else break e}}return Q}function O(E,Q){var V=E.sortIndex-Q.sortIndex;return V!==0?V:E.id-Q.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var M=performance;o.unstable_now=function(){return M.now()}}else{var j=Date,Y=j.now();o.unstable_now=function(){return j.now()-Y}}var G=[],W=[],A=1,N=null,w=3,C=!1,L=!1,ve=!1,ae=!1,et=typeof setTimeout=="function"?setTimeout:null,st=typeof clearTimeout=="function"?clearTimeout:null,Wl=typeof setImmediate<"u"?setImmediate:null;function Yt(E){for(var Q=g(W);Q!==null;){if(Q.callback===null)f(W);else if(Q.startTime<=E)f(W),Q.sortIndex=Q.expirationTime,y(G,Q);else break;Q=g(W)}}function Lt(E){if(ve=!1,Yt(E),!L)if(g(G)!==null)L=!0,ct||(ct=!0,ot());else{var Q=g(W);Q!==null&&Ue(Lt,Q.startTime-E)}}var ct=!1,P=-1,oe=5,Xt=-1;function bt(){return ae?!0:!(o.unstable_now()-Xt<oe)}function Nt(){if(ae=!1,ct){var E=o.unstable_now();Xt=E;var Q=!0;try{e:{L=!1,ve&&(ve=!1,st(P),P=-1),C=!0;var V=w;try{t:{for(Yt(E),N=g(G);N!==null&&!(N.expirationTime>E&&bt());){var ge=N.callback;if(typeof ge=="function"){N.callback=null,w=N.priorityLevel;var de=ge(N.expirationTime<=E);if(E=o.unstable_now(),typeof de=="function"){N.callback=de,Yt(E),Q=!0;break t}N===g(G)&&f(G),Yt(E)}else f(G);N=g(G)}if(N!==null)Q=!0;else{var wt=g(W);wt!==null&&Ue(Lt,wt.startTime-E),Q=!1}}break e}finally{N=null,w=V,C=!1}Q=void 0}}finally{Q?ot():ct=!1}}}var ot;if(typeof Wl=="function")ot=function(){Wl(Nt)};else if(typeof MessageChannel<"u"){var gl=new MessageChannel,Il=gl.port2;gl.port1.onmessage=Nt,ot=function(){Il.postMessage(null)}}else ot=function(){et(Nt,0)};function Ue(E,Q){P=et(function(){E(o.unstable_now())},Q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(E){E.callback=null},o.unstable_forceFrameRate=function(E){0>E||125<E?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):oe=0<E?Math.floor(1e3/E):5},o.unstable_getCurrentPriorityLevel=function(){return w},o.unstable_next=function(E){switch(w){case 1:case 2:case 3:var Q=3;break;default:Q=w}var V=w;w=Q;try{return E()}finally{w=V}},o.unstable_requestPaint=function(){ae=!0},o.unstable_runWithPriority=function(E,Q){switch(E){case 1:case 2:case 3:case 4:case 5:break;default:E=3}var V=w;w=E;try{return Q()}finally{w=V}},o.unstable_scheduleCallback=function(E,Q,V){var ge=o.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?ge+V:ge):V=ge,E){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=V+de,E={id:A++,callback:Q,priorityLevel:E,startTime:V,expirationTime:de,sortIndex:-1},V>ge?(E.sortIndex=V,y(W,E),g(G)===null&&E===g(W)&&(ve?(st(P),P=-1):ve=!0,Ue(Lt,V-ge))):(E.sortIndex=de,y(G,E),L||C||(L=!0,ct||(ct=!0,ot()))),E},o.unstable_shouldYield=bt,o.unstable_wrapCallback=function(E){var Q=w;return function(){var V=w;w=Q;try{return E.apply(this,arguments)}finally{w=V}}}})(Yo)),Yo}var km;function Jp(){return km||(km=1,Bo.exports=Kp()),Bo.exports}var Lo={exports:{}},Je={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mm;function Fp(){if(Mm)return Je;Mm=1;var o=Ko();function y(A){var N="https://react.dev/errors/"+A;if(1<arguments.length){N+="?args[]="+encodeURIComponent(arguments[1]);for(var w=2;w<arguments.length;w++)N+="&args[]="+encodeURIComponent(arguments[w])}return"Minified React error #"+A+"; visit "+N+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function g(){}var f={d:{f:g,r:function(){throw Error(y(522))},D:g,C:g,L:g,m:g,X:g,S:g,M:g},p:0,findDOMNode:null},O=Symbol.for("react.portal"),M=Symbol.for("react.recoverable"),j=Symbol.for("react.optimistic_key");function Y(A,N,w){var C=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:C==null?null:C===j?j:""+C,children:A,containerInfo:N,implementation:w}}var G=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function W(A,N){if(A==="font")return"";if(typeof N=="string")return N==="use-credentials"?N:""}return Je.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=f,Je.browser=function(A){return{$$typeof:M,_reason:A}},Je.createPortal=function(A,N){var w=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!N||N.nodeType!==1&&N.nodeType!==9&&N.nodeType!==11)throw Error(y(299));return Y(A,N,null,w)},Je.flushSync=function(A){var N=G.T,w=f.p;try{if(G.T=null,f.p=2,A)return A()}finally{G.T=N,f.p=w,f.d.f()}},Je.preconnect=function(A,N){typeof A=="string"&&(N?(N=N.crossOrigin,N=typeof N=="string"?N==="use-credentials"?N:"":void 0):N=null,f.d.C(A,N))},Je.prefetchDNS=function(A){typeof A=="string"&&f.d.D(A)},Je.preinit=function(A,N){if(typeof A=="string"&&N&&typeof N.as=="string"){var w=N.as,C=W(w,N.crossOrigin),L=typeof N.integrity=="string"?N.integrity:void 0,ve=typeof N.fetchPriority=="string"?N.fetchPriority:void 0;w==="style"?f.d.S(A,typeof N.precedence=="string"?N.precedence:void 0,{crossOrigin:C,integrity:L,fetchPriority:ve}):w==="script"&&f.d.X(A,{crossOrigin:C,integrity:L,fetchPriority:ve,nonce:typeof N.nonce=="string"?N.nonce:void 0})}},Je.preinitModule=function(A,N){if(typeof A=="string")if(typeof N=="object"&&N!==null){if(N.as==null||N.as==="script"){var w=W(N.as,N.crossOrigin);f.d.M(A,{crossOrigin:w,integrity:typeof N.integrity=="string"?N.integrity:void 0,nonce:typeof N.nonce=="string"?N.nonce:void 0,fetchPriority:typeof N.fetchPriority=="string"?N.fetchPriority:void 0})}}else N==null&&f.d.M(A)},Je.preload=function(A,N){if(typeof A=="string"&&typeof N=="object"&&N!==null&&typeof N.as=="string"){var w=N.as,C=W(w,N.crossOrigin);f.d.L(A,w,{crossOrigin:C,integrity:typeof N.integrity=="string"?N.integrity:void 0,nonce:typeof N.nonce=="string"?N.nonce:void 0,type:typeof N.type=="string"?N.type:void 0,fetchPriority:typeof N.fetchPriority=="string"?N.fetchPriority:void 0,referrerPolicy:typeof N.referrerPolicy=="string"?N.referrerPolicy:void 0,imageSrcSet:typeof N.imageSrcSet=="string"?N.imageSrcSet:void 0,imageSizes:typeof N.imageSizes=="string"?N.imageSizes:void 0,media:typeof N.media=="string"?N.media:void 0})}},Je.preloadModule=function(A,N){if(typeof A=="string")if(N){var w=W(N.as,N.crossOrigin);f.d.m(A,{as:typeof N.as=="string"&&N.as!=="script"?N.as:void 0,crossOrigin:w,integrity:typeof N.integrity=="string"?N.integrity:void 0,nonce:typeof N.nonce=="string"?N.nonce:void 0,fetchPriority:typeof N.fetchPriority=="string"?N.fetchPriority:void 0})}else f.d.m(A)},Je.requestFormReset=function(A){f.d.r(A)},Je.unstable_batchedUpdates=function(A,N){return A(N)},Je.useFormState=function(A,N,w){return G.H.useFormState(A,N,w)},Je.useFormStatus=function(){return G.H.useHostTransitionStatus()},Je.version="19.3.1",Je}var zm;function $p(){if(zm)return Lo.exports;zm=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(y){console.error(y)}}return o(),Lo.exports=Fp(),Lo.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jm;function Wp(){if(jm)return di;jm=1;var o=Jp(),y=Ko(),g=$p();function f(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)t+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function O(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function M(e){for(var t=e,l=t;l&&!l.alternate;)t=l,(t.flags&4098)!==0&&(e=t.return),l=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function j(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Y(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function G(e){if(M(e)!==e)throw Error(f(188))}function W(e){var t=e.alternate;if(!t){if(t=M(e),t===null)throw Error(f(188));return t!==e?null:e}for(var l=e,n=t;;){var a=l.return;if(a===null)break;var i=a.alternate;if(i===null){if(n=a.return,n!==null){l=n;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===l)return G(a),e;if(i===n)return G(a),t;i=i.sibling}throw Error(f(188))}if(l.return!==n.return)l=a,n=i;else{for(var u=!1,c=a.child;c;){if(c===l){u=!0,l=a,n=i;break}if(c===n){u=!0,n=a,l=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===l){u=!0,l=i,n=a;break}if(c===n){u=!0,n=i,l=a;break}c=c.sibling}if(!u)throw Error(f(189))}}if(l.alternate!==n)throw Error(f(190))}if(l.tag!==3)throw Error(f(188));return l.stateNode.current===l?e:t}function A(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=A(e),t!==null)return t;e=e.sibling}return null}function N(e,t,l,n,a,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&l(e,n,a,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&N(e.child,t,l,n,a,i))return!0;e=e.sibling}return!1}function w(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function C(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function L(e){var t=[null,null],l=w(e);return l===null||ve(t,e,l.child,{foundSelf:!1}),t}function ve(e,t,l,n){for(;l!==null;){if(l===t)n.foundSelf=!0;else if(l.tag===5||l.tag===27||l.tag===6){if(n.foundSelf)return e[1]=l,!0;e[0]=l}else if((l.tag!==22||l.memoizedState===null)&&ve(e,t,l.child,n))return!0;l=l.sibling}return!1}function ae(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(f(559))}}var et=null,st=null;function Wl(e,t,l){return e===l?!0:e===t?(et=e,!0):!1}function Yt(e,t,l){return e===l?(st=e,!1):e===t?(st!==null&&(et=e),!0):!1}function Lt(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ct(e,t,l){for(var n=0,a=e;a;a=l(a))n++;a=0;for(var i=t;i;i=l(i))a++;for(;0<n-a;)e=l(e),n--;for(;0<a-n;)t=l(t),a--;for(;n--;){if(e===t||t!==null&&e===t.alternate)return e;e=l(e),t=l(t)}return null}var P=Object.assign,oe=Symbol.for("react.element"),Xt=Symbol.for("react.transitional.element"),bt=Symbol.for("react.portal"),Nt=Symbol.for("react.fragment"),ot=Symbol.for("react.strict_mode"),gl=Symbol.for("react.profiler"),Il=Symbol.for("react.consumer"),Ue=Symbol.for("react.context"),E=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),ge=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),wt=Symbol.for("react.activity"),nl=Symbol.for("react.legacy_hidden"),Pl=Symbol.for("react.memo_cache_sentinel"),m=Symbol.for("react.view_transition"),k=Symbol.for("react.recoverable"),H=Symbol.iterator;function B(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var ue=Symbol.for("react.client.reference");function se(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ue?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Nt:return"Fragment";case gl:return"Profiler";case ot:return"StrictMode";case Q:return"Suspense";case V:return"SuspenseList";case wt:return"Activity";case m:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case bt:return"Portal";case Ue:return e.displayName||"Context";case Il:return(e._context.displayName||"Context")+".Consumer";case E:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ge:return t=e.displayName||null,t!==null?t:se(e.type)||"Memo";case de:t=e._payload,e=e._init;try{return se(e(t))}catch{}}return null}var re=Array.isArray,U=y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=g.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,al={pending:!1,data:null,method:null,action:null},es=[],kn=-1;function Gt(e){return{current:e}}function Le(e){0>kn||(e.current=es[kn],es[kn]=null,kn--)}function Ne(e,t){kn++,es[kn]=e.current,e.current=t}var Qt=Gt(null),ya=Gt(null),bl=Gt(null),hi=Gt(null);function pi(e,t){switch(Ne(bl,t),Ne(ya,e),Ne(Qt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?E0(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=E0(t),e=A0(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Le(Qt),Ne(Qt,e)}function Mn(){Le(Qt),Le(ya),Le(bl)}function ts(e){var t=e.memoizedState;t!==null&&(ha._currentValue=t.memoizedState,Ne(hi,e)),t=Qt.current;var l=A0(t,e.type);t!==l&&(Ne(ya,e),Ne(Qt,l))}function _i(e){ya.current===e&&(Le(Qt),Le(ya)),hi.current===e&&(Le(hi),ha._currentValue=al)}var ls,$o;function Nl(e){if(ls===void 0)try{throw Error()}catch(l){var t=l.stack.trim().match(/\n( *(at )?)/);ls=t&&t[1]||"",$o=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ls+e+$o}var ns=!1;function as(e,t){if(!e||ns)return"";ns=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var S=function(){throw Error()};if(Object.defineProperty(S.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(S,[])}catch(z){var h=z}Reflect.construct(e,[],S)}else{try{S.call()}catch(z){h=z}S=!1;try{var v=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),S=!0,new e}finally{S&&(v!==void 0?Object.defineProperty(e.prototype,"props",v):delete e.prototype.props)}}}else{try{throw Error()}catch(z){h=z}(S=e())&&typeof S.catch=="function"&&S.catch(function(){})}}catch(z){if(z&&h&&typeof z.stack=="string")return[z.stack,h.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var r=u.split(`
`),_=c.split(`
`);for(a=n=0;n<r.length&&!r[n].includes("DetermineComponentFrameRoot");)n++;for(;a<_.length&&!_[a].includes("DetermineComponentFrameRoot");)a++;if(n===r.length||a===_.length)for(n=r.length-1,a=_.length-1;1<=n&&0<=a&&r[n]!==_[a];)a--;for(;1<=n&&0<=a;n--,a--)if(r[n]!==_[a]){if(n!==1||a!==1)do if(n--,a--,0>a||r[n]!==_[a]){var b=`
`+r[n].replace(" at new "," at ");return e.displayName&&b.includes("<anonymous>")&&(b=b.replace("<anonymous>",e.displayName)),b}while(1<=n&&0<=a);break}}}finally{ns=!1,Error.prepareStackTrace=l}return(l=e?e.displayName||e.name:"")?Nl(l):""}function Jm(e,t){switch(e.tag){case 26:case 27:case 5:return Nl(e.type);case 16:return Nl("Lazy");case 13:return e.child!==t&&t!==null?Nl("Suspense Fallback"):Nl("Suspense");case 19:return Nl("SuspenseList");case 0:case 15:return as(e.type,!1);case 11:return as(e.type.render,!1);case 1:return as(e.type,!0);case 31:return Nl("Activity");case 30:return Nl("ViewTransition");default:return""}}function Wo(e){try{var t="",l=null;do t+=Jm(e,l),l=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var is=Object.prototype.hasOwnProperty,us=o.unstable_scheduleCallback,ss=o.unstable_cancelCallback,Fm=o.unstable_shouldYield,$m=o.unstable_requestPaint,rt=o.unstable_now,Wm=o.unstable_getCurrentPriorityLevel,Io=o.unstable_ImmediatePriority,Po=o.unstable_UserBlockingPriority,yi=o.unstable_NormalPriority,Im=o.unstable_LowPriority,er=o.unstable_IdlePriority,Pm=o.log,eh=o.unstable_setDisableYieldValue,xa=null,ft=null;function Tl(e){if(typeof Pm=="function"&&eh(e),ft&&typeof ft.setStrictMode=="function")try{ft.setStrictMode(xa,e)}catch{}}var dt=Math.clz32?Math.clz32:nh,th=Math.log,lh=Math.LN2;function nh(e){return e>>>=0,e===0?32:31-(th(e)/lh|0)|0}var xi=256,vi=262144,gi=4194304;function en(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function bi(e,t,l){var n=e.pendingLanes;if(n===0)return 0;var a=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var c=n&134217727;return c!==0?(n=c&~i,n!==0?a=en(n):(u&=c,u!==0?a=en(u):l||(l=c&~e,l!==0&&(a=en(l))))):(c=n&~i,c!==0?a=en(c):u!==0?a=en(u):l||(l=n&~e,l!==0&&(a=en(l)))),a===0?0:t!==0&&t!==a&&(t&i)===0&&(i=a&-a,l=t&-t,i>=l||i===32&&(l&4194048)!==0)?t:a}function va(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function tr(e,t){(t&8)!==0&&(t|=t&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=t;0<l;){var n=31-dt(l),a=1<<n;t|=e[n],l&=~a}return t}function ah(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function lr(){var e=gi;return gi<<=1,(gi&62914560)===0&&(gi=4194304),e}function cs(e){for(var t=[],l=0;31>l;l++)t.push(e);return t}function ga(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ih(e,t,l,n,a,i){var u=e.pendingLanes;e.pendingLanes=l,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=l,e.entangledLanes&=l,e.errorRecoveryDisabledLanes&=l,e.shellSuspendCounter=0;var c=e.entanglements,r=e.expirationTimes,_=e.hiddenUpdates;for(l=u&~l;0<l;){var b=31-dt(l),S=1<<b;c[b]=0,r[b]=-1;var h=_[b];if(h!==null)for(_[b]=null,b=0;b<h.length;b++){var v=h[b];v!==null&&(v.lane&=-536870913)}l&=~S}n!==0&&nr(e,n,0),i!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function nr(e,t,l){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-dt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|l&261930}function ar(e,t){var l=e.entangledLanes|=t;for(e=e.entanglements;l;){var n=31-dt(l),a=1<<n;a&t|e[n]&t&&(e[n]|=t),l&=~a}}function ir(e,t){var l=t&-t;return l=(l&42)!==0?1:os(l),(l&(e.suspendedLanes|t))!==0?0:l}function os(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function rs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ur(){var e=K.p;return e!==0?e:(e=window.event,e===void 0?32:hm(e.type))}function sr(e,t){var l=K.p;try{return K.p=e,t()}finally{K.p=l}}var il=Math.random().toString(36).slice(2),Xe="__reactFiber$"+il,tt="__reactProps$"+il,zn="__reactContainer$"+il,cr="__reactEvents$"+il,uh="__reactListeners$"+il,sh="__reactHandles$"+il,or="__reactResources$"+il,ba="__reactMarker$"+il,Ni="__reactLoad$"+il;function Ti(e){delete e[Xe],delete e[tt],delete e[uh],delete e[sh]}function tn(e){var t;if(t=e[Xe])return t;for(var l=e.parentNode;l;){if(t=l[zn]||l[Xe]){if(l=t.alternate,t.child!==null||l!==null&&l.child!==null)for(e=J0(e);e!==null;){if(l=e[Xe])return l;e=J0(e)}return t}e=l,l=e.parentNode}return null}function jn(e){if(e=e[Xe]||e[zn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Na(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(f(33))}function En(e){var t=e[or];return t||(t=e[or]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Re(e){e[ba]=!0}function rr(e){e[Ni]=void 0}var fr=new Set,dr={};function ln(e,t){An(e,t),An(e+"Capture",t)}function An(e,t){for(dr[e]=t,e=0;e<t.length;e++)fr.add(t[e])}var ch=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),mr={},hr={};function oh(e){return is.call(hr,e)?!0:is.call(mr,e)?!1:ch.test(e)?hr[e]=!0:(mr[e]=!0,!1)}var ce=!1;function pr(){var e=ce;return ce=!1,e}function Si(e,t,l){if(oh(t))if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,l)}}function Oi(e,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,l)}}function ul(e,t,l,n){if(n===null)e.removeAttribute(l);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(l);return}e.setAttributeNS(t,l,n)}}function mt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function _r(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function rh(e,t,l){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(u){l=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return l},setValue:function(u){l=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function fs(e){if(!e._valueTracker){var t=_r(e)?"checked":"value";e._valueTracker=rh(e,t,""+e[t])}}function yr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var l=t.getValue(),n="";return e&&(n=_r(e)?e.checked?"true":"false":e.value),e=n,e!==l?(t.setValue(e),!0):!1}var fh=/[\n"\\]/g;function Tt(e){return e.replace(fh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function ds(e,t,l,n,a,i,u,c){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+mt(t)):e.value!==""+mt(t)&&(e.value=""+mt(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?u==="number"&&e.value==t?ms(e,mt(e.value)):ms(e,mt(t)):l!=null?ms(e,mt(l)):n!=null&&e.removeAttribute("value"),a==null&&i!=null&&(e.defaultChecked=!!i),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+mt(c):e.removeAttribute("name")}function xr(e,t,l,n,a,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||l!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){fs(e);return}l=l!=null?""+mt(l):"",t=t!=null?""+mt(t):l,c||t===e.value||(e.value=t),e.defaultValue=t}n=n??a,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=c?e.checked:!!n,e.defaultChecked=!!n,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),fs(e)}function ms(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function qn(e,t,l,n){if(e=e.options,t){t={};for(var a=0;a<l.length;a++)t["$"+l[a]]=!0;for(l=0;l<e.length;l++)a=t.hasOwnProperty("$"+e[l].value),e[l].selected!==a&&(e[l].selected=a),a&&n&&(e[l].defaultSelected=!0)}else{for(l=""+mt(l),t=null,a=0;a<e.length;a++){if(e[a].value===l){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function vr(e,t,l){if(t!=null&&(t=""+mt(t),t!==e.value&&(e.value=t),l==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=l!=null?""+mt(l):""}function gr(e,t,l,n){if(t==null){if(n!=null){if(l!=null)throw Error(f(92));if(re(n)){if(1<n.length)throw Error(f(93));n=n[0]}l=n}l==null&&(l=""),t=l}l=mt(t),e.defaultValue=l,n=e.textContent,n===l&&n!==""&&n!==null&&(e.value=n),fs(e)}function wn(e,t){if(t){var l=e.firstChild;if(l&&l===e.lastChild&&l.nodeType===3){l.nodeValue=t;return}}e.textContent=t}var dh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function br(e,t,l){var n=t.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,l):typeof l!="number"||l===0||dh.has(t)?t==="float"?e.cssFloat=l:e[t]=(""+l).trim():e[t]=l+"px"}function Nr(e,t,l){if(t!=null&&typeof t!="object")throw Error(f(62));if(e=e.style,l!=null){for(var n in l)!l.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="",ce=!0);for(var a in t)n=t[a],t.hasOwnProperty(a)&&l[a]!==n&&(br(e,a,n),ce=!0)}else for(var i in t)t.hasOwnProperty(i)&&br(e,i,t[i])}function hs(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),hh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ki(e){return hh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Vt(){}var ps=null;function _s(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Dn=null,Cn=null;function Tr(e){var t=jn(e);if(t&&(e=t.stateNode)){var l=e[tt]||null;e:switch(e=t.stateNode,t.type){case"input":if(ds(e,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),t=l.name,l.type==="radio"&&t!=null){for(l=e;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Tt(""+t)+'"][type="radio"]'),t=0;t<l.length;t++){var n=l[t];if(n!==e&&n.form===e.form){var a=n[tt]||null;if(!a)throw Error(f(90));ds(n,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<l.length;t++)n=l[t],n.form===e.form&&yr(n)}break e;case"textarea":vr(e,l.value,l.defaultValue);break e;case"select":t=l.value,t!=null&&qn(e,!!l.multiple,t,!1)}}}var ys=!1;function Sr(e,t,l){if(ys)return e(t,l);ys=!0;try{var n=e(t);return n}finally{if(ys=!1,(Dn!==null||Cn!==null)&&(ku(),Dn&&(t=Dn,e=Cn,Cn=Dn=null,Tr(t),e)))for(t=0;t<e.length;t++)Tr(e[t])}}function Ta(e,t){var l=e.stateNode;if(l===null)return null;var n=l[tt]||null;if(n===null)return null;l=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(l&&typeof l!="function")throw Error(f(231,t,typeof l));return l}var sl=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xs=!1;if(sl)try{var Sa={};Object.defineProperty(Sa,"passive",{get:function(){xs=!0}}),window.addEventListener("test",Sa,Sa),window.removeEventListener("test",Sa,Sa)}catch{xs=!1}var Sl=null,vs=null,Mi=null;function Or(){if(Mi)return Mi;var e,t=vs,l=t.length,n,a="value"in Sl?Sl.value:Sl.textContent,i=a.length;for(e=0;e<l&&t[e]===a[e];e++);var u=l-e;for(n=1;n<=u&&t[l-n]===a[i-n];n++);return Mi=a.slice(e,1<n?1-n:void 0)}function zi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ji(){return!0}function kr(){return!1}function $e(e){function t(l,n,a,i,u){this._reactName=l,this._targetInst=a,this.type=n,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(l=e[c],this[c]=l?l(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ji:kr,this.isPropagationStopped=kr,this}return P(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=ji)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=ji)},persist:function(){},isPersistent:ji}),t}var Ol={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ei=$e(Ol),Oa=P({},Ol,{view:0,detail:0}),ph=$e(Oa),gs,bs,ka,Ai=P({},Oa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ts,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ka&&(ka&&e.type==="mousemove"?(gs=e.screenX-ka.screenX,bs=e.screenY-ka.screenY):bs=gs=0,ka=e),gs)},movementY:function(e){return"movementY"in e?e.movementY:bs}}),Mr=$e(Ai),_h=P({},Ai,{dataTransfer:0}),yh=$e(_h),xh=P({},Oa,{relatedTarget:0}),Ns=$e(xh),vh=P({},Ol,{animationName:0,elapsedTime:0,pseudoElement:0}),gh=$e(vh),bh=P({},Ol,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Nh=$e(bh),Th=P({},Ol,{data:0}),zr=$e(Th),Sh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Oh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Mh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=kh[e])?!!t[e]:!1}function Ts(){return Mh}var zh=P({},Oa,{key:function(e){if(e.key){var t=Sh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=zi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Oh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ts,charCode:function(e){return e.type==="keypress"?zi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?zi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),jh=$e(zh),Eh=P({},Ai,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jr=$e(Eh),Ah=P({},Ol,{submitter:0}),qh=$e(Ah),wh=P({},Oa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ts}),Dh=$e(wh),Ch=P({},Ol,{propertyName:0,elapsedTime:0,pseudoElement:0}),Uh=$e(Ch),Rh=P({},Ai,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Hh=$e(Rh),Bh=P({},Ol,{newState:0,oldState:0,source:0}),Yh=$e(Bh),Lh=[9,13,27,32],Ss=sl&&"CompositionEvent"in window,Ma=null;sl&&"documentMode"in document&&(Ma=document.documentMode);var Xh=sl&&"TextEvent"in window&&!Ma,Er=sl&&(!Ss||Ma&&8<Ma&&11>=Ma),Ar=" ",qr=!1;function wr(e,t){switch(e){case"keyup":return Lh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Dr(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Un=!1;function Gh(e,t){switch(e){case"compositionend":return Dr(t);case"keypress":return t.which!==32?null:(qr=!0,Ar);case"textInput":return e=t.data,e===Ar&&qr?null:e;default:return null}}function Qh(e,t){if(Un)return e==="compositionend"||!Ss&&wr(e,t)?(e=Or(),Mi=vs=Sl=null,Un=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Er&&t.locale!=="ko"?null:t.data;default:return null}}var Vh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Vh[e.type]:t==="textarea"}function Ur(e,t,l,n){Dn?Cn?Cn.push(n):Cn=[n]:Dn=n,t=qu(t,"onChange"),0<t.length&&(l=new Ei("onChange","change",null,l,n),e.push({event:l,listeners:t}))}var za=null,ja=null;function Zh(e){S0(e,0)}function qi(e){var t=Na(e);if(yr(t))return e}function Rr(e,t){if(e==="change")return t}var Hr=!1;if(sl){var Os;if(sl){var ks="oninput"in document;if(!ks){var Br=document.createElement("div");Br.setAttribute("oninput","return;"),ks=typeof Br.oninput=="function"}Os=ks}else Os=!1;Hr=Os&&(!document.documentMode||9<document.documentMode)}function Yr(){za&&(za.detachEvent("onpropertychange",Lr),ja=za=null)}function Lr(e){if(e.propertyName==="value"&&qi(ja)){var t=[];Ur(t,ja,e,_s(e)),Sr(Zh,t)}}function Kh(e,t,l){e==="focusin"?(Yr(),za=t,ja=l,za.attachEvent("onpropertychange",Lr)):e==="focusout"&&Yr()}function Jh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return qi(ja)}function Fh(e,t){if(e==="click")return qi(t)}function $h(e,t){if(e==="input"||e==="change")return qi(t)}function Wh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ht=typeof Object.is=="function"?Object.is:Wh;function Ea(e,t){if(ht(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var l=Object.keys(e),n=Object.keys(t);if(l.length!==n.length)return!1;for(n=0;n<l.length;n++){var a=l[n];if(!is.call(t,a)||!ht(e[a],t[a]))return!1}return!0}function Ms(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Xr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Gr(e,t){var l=Xr(e);e=0;for(var n;l;){if(l.nodeType===3){if(n=e+l.textContent.length,e<=t&&n>=t)return{node:l,offset:t-e};e=n}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Xr(l)}}function Qr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Qr(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Vr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ms(e.document);t instanceof e.HTMLIFrameElement;){try{var l=typeof t.contentWindow.location.href=="string"}catch{l=!1}if(l)e=t.contentWindow;else break;t=Ms(e.document)}return t}function zs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Ih=sl&&"documentMode"in document&&11>=document.documentMode,Rn=null,js=null,Aa=null,Es=!1;function Zr(e,t,l){var n=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Es||Rn==null||Rn!==Ms(n)||(n=Rn,"selectionStart"in n&&zs(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Aa&&Ea(Aa,n)||(Aa=n,n=qu(js,"onSelect"),0<n.length&&(t=new Ei("onSelect","select",null,t,l),e.push({event:t,listeners:n}),t.target=Rn)))}function nn(e,t){var l={};return l[e.toLowerCase()]=t.toLowerCase(),l["Webkit"+e]="webkit"+t,l["Moz"+e]="moz"+t,l}var Hn={animationend:nn("Animation","AnimationEnd"),animationiteration:nn("Animation","AnimationIteration"),animationstart:nn("Animation","AnimationStart"),transitionrun:nn("Transition","TransitionRun"),transitionstart:nn("Transition","TransitionStart"),transitioncancel:nn("Transition","TransitionCancel"),transitionend:nn("Transition","TransitionEnd")},As={},Kr={};sl&&(Kr=document.createElement("div").style,"AnimationEvent"in window||(delete Hn.animationend.animation,delete Hn.animationiteration.animation,delete Hn.animationstart.animation),"TransitionEvent"in window||delete Hn.transitionend.transition);function an(e){if(As[e])return As[e];if(!Hn[e])return e;var t=Hn[e],l;for(l in t)if(t.hasOwnProperty(l)&&l in Kr)return As[e]=t[l];return e}var Jr=an("animationend"),Fr=an("animationiteration"),$r=an("animationstart"),Ph=an("transitionrun"),e1=an("transitionstart"),t1=an("transitioncancel"),Wr=an("transitionend"),Ir=new Map,qs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qs.push("scrollEnd");function Dt(e,t){Ir.set(e,t),ln(t,[e])}var l1=0;function cl(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Ht.identifierPrefix;var l=l1++;return e="_"+e+"t_"+l.toString(32)+"_",t.autoName=e}function Pr(e){if(e==null||typeof e=="string")return e;var t=null,l=aa;if(l!==null)for(var n=0;n<l.length;n++){var a=e[l[n]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function ol(e,t){return e=Pr(e),t=Pr(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var wi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},St=[],Bn=0,ws=0;function Di(){for(var e=Bn,t=ws=Bn=0;t<e;){var l=St[t];St[t++]=null;var n=St[t];St[t++]=null;var a=St[t];St[t++]=null;var i=St[t];if(St[t++]=null,n!==null&&a!==null){var u=n.pending;u===null?a.next=a:(a.next=u.next,u.next=a),n.pending=a}i!==0&&ef(l,a,i)}}function Ci(e,t,l,n){St[Bn++]=e,St[Bn++]=t,St[Bn++]=l,St[Bn++]=n,ws|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Ds(e,t,l,n){return Ci(e,t,l,n),Ui(e)}function un(e,t){return Ci(e,null,null,t),Ui(e)}function ef(e,t,l){e.lanes|=l;var n=e.alternate;n!==null&&(n.lanes|=l);for(var a=!1,i=e.return;i!==null;)i.childLanes|=l,n=i.alternate,n!==null&&(n.childLanes|=l),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(a=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,a&&t!==null&&(a=31-dt(l),e=i.hiddenUpdates,n=e[a],n===null?e[a]=[t]:n.push(t),t.lane=l|536870912),i):null}function Ui(e){if(50<Pa)throw Pa=0,Ou=null,Error(f(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Yn={};function n1(e,t,l,n){this.tag=e,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function lt(e,t,l,n){return new n1(e,t,l,n)}function Cs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function rl(e,t){var l=e.alternate;return l===null?(l=lt(e.tag,t,e.key,e.mode),l.elementType=e.elementType,l.type=e.type,l.stateNode=e.stateNode,l.alternate=e,e.alternate=l):(l.pendingProps=t,l.type=e.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=e.flags&1206910976,l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,t=e.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},l.sibling=e.sibling,l.index=e.index,l.ref=e.ref,l.refCleanup=e.refCleanup,l}function tf(e,t){e.flags&=1206910978;var l=e.alternate;return l===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=l.childLanes,e.lanes=l.lanes,e.child=l.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=l.memoizedProps,e.memoizedState=l.memoizedState,e.updateQueue=l.updateQueue,e.type=l.type,t=l.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ri(e,t,l,n,a,i){var u=0;if(n=e,typeof n=="function")Cs(n)&&(u=1);else if(typeof n=="string")u=Ap(e,l,Qt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(n){case wt:return e=lt(31,l,t,a),e.elementType=wt,e.lanes=i,e;case Nt:return sn(l.children,a,i,t);case ot:u=8,a|=24;break;case gl:return e=lt(12,l,t,a|2),e.elementType=gl,e.lanes=i,e;case Q:return e=lt(13,l,t,a),e.elementType=Q,e.lanes=i,e;case V:return e=lt(19,l,t,a),e.elementType=V,e.lanes=i,e;case nl:case m:return e=a|32,e=lt(30,l,t,e),e.elementType=m,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Ue:u=10;break e;case Il:u=9;break e;case E:u=11;break e;case ge:u=14;break e;case de:u=16,n=null;break e}u=29,l=Error(f(130,e===null?"null":typeof e,"")),n=null}return t=lt(u,l,t,a),t.elementType=e,t.type=n,t.lanes=i,t}function sn(e,t,l,n){return e=lt(7,e,n,t),e.lanes=l,e}function Us(e,t,l){return e=lt(6,e,null,t),e.lanes=l,e}function lf(e){var t=lt(18,null,null,0);return t.stateNode=e,t}function Rs(e,t,l){return t=lt(4,e.children!==null?e.children:[],e.key,t),t.lanes=l,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var nf=new WeakMap;function Ot(e,t){if(typeof e=="object"&&e!==null){var l=nf.get(e);return l!==void 0?l:(t={value:e,source:t,stack:Wo(t)},nf.set(e,t),t)}return{value:e,source:t,stack:Wo(t)}}var Ln=[],Xn=0,Hi=null,qa=0,kt=[],Mt=0,kl=null,Zt=1,Kt="";function fl(e,t){Ln[Xn++]=qa,Ln[Xn++]=Hi,Hi=e,qa=t}function af(e,t,l){kt[Mt++]=Zt,kt[Mt++]=Kt,kt[Mt++]=kl,kl=e;var n=Zt;e=Kt;var a=32-dt(n)-1;n&=~(1<<a),l+=1;var i=32-dt(t)+a;if(30<i){var u=a-a%5;i=(n&(1<<u)-1).toString(32),n>>=u,a-=u,Zt=1<<32-dt(t)+a|l<<a|n,Kt=i+e}else Zt=1<<i|l<<a|n,Kt=e}function Bi(e){e.return!==null&&(fl(e,1),af(e,1,0))}function Hs(e){for(;e===Hi;)Hi=Ln[--Xn],Ln[Xn]=null,qa=Ln[--Xn],Ln[Xn]=null;for(;e===kl;)kl=kt[--Mt],kt[Mt]=null,Kt=kt[--Mt],kt[Mt]=null,Zt=kt[--Mt],kt[Mt]=null}function uf(e,t){kt[Mt++]=Zt,kt[Mt++]=Kt,kt[Mt++]=kl,Zt=t.id,Kt=t.overflow,kl=e}var He=null,Te=null,I=!1,Ml=null,zt=!1,Bs=Error(f(519));function zl(e){var t=Error(f(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw wa(Ot(t,e)),Bs}function sf(e){var t=e.stateNode,l=e.type,n=e.memoizedProps;switch(t[Xe]=e,t[tt]=n,l){case"dialog":te("cancel",t),te("close",t);break;case"iframe":case"object":case"embed":te("load",t);break;case"video":case"audio":for(l=0;l<ti.length;l++)te(ti[l],t);break;case"source":te("error",t);break;case"img":case"image":case"link":te("error",t),te("load",t);break;case"details":te("toggle",t);break;case"input":te("invalid",t),xr(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":te("invalid",t);break;case"textarea":te("invalid",t),gr(t,n.value,n.defaultValue,n.children)}l=n.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||t.textContent===""+l||n.suppressHydrationWarning===!0||z0(t.textContent,l)?(n.popover!=null&&(te("beforetoggle",t),te("toggle",t)),n.onScroll!=null&&te("scroll",t),n.onScrollEnd!=null&&te("scrollend",t),n.onClick!=null&&(t.onclick=Vt),t=!0):t=!1,t||zl(e,!0)}function Yi(e){for(He=e.return;He;)switch(He.tag){case 5:case 31:case 13:zt=!1;return;case 27:case 3:zt=!0;return;default:He=He.return}}function Gn(e){if(e!==He)return!1;if(!I)return Yi(e),I=!0,!1;var t=e.tag,l;if((l=t!==3&&t!==27)&&((l=t===5)&&(l=e.type,l=!(l!=="form"&&l!=="button")||_o(e.type,e.memoizedProps)),l=!l),l&&Te&&zl(e),Yi(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(f(317));Te=K0(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(f(317));Te=K0(e)}else t===27?(t=Te,Ql(e.type)?(e=Oo,Oo=null,Te=e):Te=t):Te=He?Et(e.stateNode.nextSibling):null;return!0}function cn(){Te=He=null,I=!1}function Ys(){var e=Ml;return e!==null&&(it===null?it=e:it.push.apply(it,e),Ml=null),e}function wa(e){Ml===null?Ml=[e]:Ml.push(e)}var Ls=Gt(null),on=null,dl=null;function jl(e,t,l){Ne(Ls,t._currentValue),t._currentValue=l}function ml(e){e._currentValue=Ls.current,Le(Ls)}function Li(e,t,l){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===l)break;e=e.return}}function Xs(e,t,l,n){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var i=a.dependencies;if(i!==null){var u=a.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=a;for(var r=0;r<t.length;r++)if(c.context===t[r]){i.lanes|=l,c=i.alternate,c!==null&&(c.lanes|=l),Li(i.return,l,e),n||(u=null);break e}i=c.next}}else if(a.tag===18){if(u=a.return,u===null)throw Error(f(341));u.lanes|=l,i=u.alternate,i!==null&&(i.lanes|=l),Li(u,l,e),u=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=l,u=a.alternate,u!==null&&(u.lanes|=l),Li(a.return,l,e),u=a.child,u=u!==null?u.sibling:null):u=a.child;if(u!==null)u.return=a;else for(u=a;u!==null;){if(u===e){u=null;break}if(a=u.sibling,a!==null){a.return=u.return,u=a;break}u=u.return}a=u}}function rn(e,t,l,n){e=null;for(var a=t,i=!1;a!==null;){if(!i){if((a.flags&524288)!==0)i=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var u=a.alternate;if(u===null)throw Error(f(387));if(u=u.memoizedProps,u!==null){var c=a.type;ht(a.pendingProps.value,u.value)||(e!==null?e.push(c):e=[c])}}else if(a===hi.current){if(u=a.alternate,u===null)throw Error(f(387));u.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(ha):e=[ha])}a=a.return}return e!==null&&Xs(t,e,l,n),t.flags|=262144,e!==null}function Xi(e){for(e=e.firstContext;e!==null;){if(!ht(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function fn(e){on=e,dl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ge(e){return cf(on,e)}function Gi(e,t){return on===null&&fn(e),cf(e,t)}function cf(e,t){var l=t._currentValue;if(t={context:t,memoizedValue:l,next:null},dl===null){if(e===null)throw Error(f(308));dl=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else dl=dl.next=t;return l}var a1=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(l,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(l){return l()})}},i1=o.unstable_scheduleCallback,u1=o.unstable_NormalPriority,Ae={$$typeof:Ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Gs(){return{controller:new a1,data:new Map,refCount:0}}function Da(e){e.refCount--,e.refCount===0&&i1(u1,function(){e.controller.abort()})}function of(e,t){if((e.pendingLanes&4194048)!==0){var l=e.transitionTypes;for(l===null&&(l=e.transitionTypes=[]),e=0;e<t.length;e++){var n=t[e];l.indexOf(n)===-1&&l.push(n)}}}var Ca=null;function s1(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ua=null,Qs=0,dn=0,Qn=null;function c1(e,t){if(Ua===null){var l=Ua=[];Qs=0,dn=uo(),Qn={status:"pending",value:void 0,then:function(n){l.push(n)}}}return Qs++,t.then(rf,rf),t}function rf(){if(--Qs===0&&(Ca=null,Ua!==null)){Qn!==null&&(Qn.status="fulfilled");var e=Ua;Ua=null,dn=0,Qn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function o1(e,t){var l=[],n={status:"pending",value:null,reason:null,then:function(a){l.push(a)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var a=0;a<l.length;a++)(0,l[a])(t)},function(a){for(n.status="rejected",n.reason=a,a=0;a<l.length;a++)(0,l[a])(void 0)}),n}var ff=U.S;U.S=function(e,t){if(n0=rt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&c1(e,t),Ca!==null)for(var l=ca;l!==null;)of(l,Ca),l=l.next;if(l=e.types,l!==null){for(var n=ca;n!==null;)of(n,l),n=n.next;if(dn!==0){n=Ca,n===null&&(n=Ca=[]);for(var a=0;a<l.length;a++){var i=l[a];n.indexOf(i)===-1&&n.push(i)}}}ff!==null&&ff(e,t)};var mn=Gt(null);function Vs(){var e=mn.current;return e!==null?e:be.pooledCache}function Qi(e,t){t===null?Ne(mn,mn.current):Ne(mn,t.pool)}function df(){var e=Vs();return e===null?null:{parent:Ae._currentValue,pool:e}}var Vn=Error(f(460)),Zs=Error(f(474)),Vi=Error(f(542)),Zi={then:function(){}};function mf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function hf(e,t,l){switch(l=e[l],l===void 0?e.push(t):l!==t&&(t.then(Vt,Vt),t=l),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,_f(e),e===void 0&&!("reason"in t)?Error(f(600)):e;default:if(typeof t.status=="string")t.then(Vt,Vt);else{if(e=be,e!==null&&100<e.shellSuspendCounter)throw Error(f(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=n}},function(n){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,_f(e),e}throw pn=t,Vn}}function hn(e){try{var t=e._init;return t(e._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(pn=l,Vn):l}}var pn=null;function pf(){if(pn===null)throw Error(f(459));var e=pn;return pn=null,e}function _f(e){if(e===Vn||e===Vi)throw Error(f(483))}var Zn=null,Ra=0;function Ki(e){var t=Ra;return Ra+=1,Zn===null&&(Zn=[]),hf(Zn,e,t)}function El(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ji(e,t){throw t.$$typeof===oe?Error(f(525)):(e=Object.prototype.toString.call(t),Error(f(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function yf(e){function t(p,d){if(e){var x=p.deletions;x===null?(p.deletions=[d],p.flags|=16):x.push(d)}}function l(p,d){if(!e)return null;for(;d!==null;)t(p,d),d=d.sibling;return null}function n(p){for(var d=new Map;p!==null;)p.key===null?d.set(p.index,p):d.set(p.key,p),p=p.sibling;return d}function a(p,d){return p=rl(p,d),p.index=0,p.sibling=null,p}function i(p,d,x){return p.index=x,e?(x=p.alternate,x!==null?(x=x.index,x<d?(p.flags|=2,d):x):(p.flags|=134217730,d)):(p.flags|=1048576,d)}function u(p){return e&&p.alternate===null&&(p.flags|=134217730),p}function c(p,d,x,T){return d===null||d.tag!==6?(d=Us(x,p.mode,T),d.return=p,d):(d=a(d,x),d.return=p,d)}function r(p,d,x,T){var q=x.type;return q===Nt?(p=b(p,d,x.props.children,T,x.key),El(p,x),p):d!==null&&(d.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===de&&hn(q)===d.type)?(d=a(d,x.props),El(d,x),d.return=p,d):(d=Ri(x.type,x.key,x.props,null,p.mode,T),El(d,x),d.return=p,d)}function _(p,d,x,T){return d===null||d.tag!==4||d.stateNode.containerInfo!==x.containerInfo||d.stateNode.implementation!==x.implementation?(d=Rs(x,p.mode,T),d.return=p,d):(d=a(d,x.children||[]),d.return=p,d)}function b(p,d,x,T,q){return d===null||d.tag!==7?(d=sn(x,p.mode,T,q),d.return=p,d):(d=a(d,x),d.return=p,d)}function S(p,d,x){if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return d=Us(""+d,p.mode,x),d.return=p,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Xt:return x=Ri(d.type,d.key,d.props,null,p.mode,x),El(x,d),x.return=p,x;case bt:return d=Rs(d,p.mode,x),d.return=p,d;case de:return d=hn(d),S(p,d,x)}if(re(d)||B(d))return d=sn(d,p.mode,x,null),d.return=p,d;if(typeof d.then=="function")return S(p,Ki(d),x);if(d.$$typeof===Ue)return S(p,Gi(p,d),x);Ji(p,d)}return null}function h(p,d,x,T){var q=d!==null?d.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return q!==null?null:c(p,d,""+x,T);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Xt:return x.key===q?r(p,d,x,T):null;case bt:return x.key===q?_(p,d,x,T):null;case de:return x=hn(x),h(p,d,x,T)}if(re(x)||B(x))return q!==null?null:b(p,d,x,T,null);if(typeof x.then=="function")return h(p,d,Ki(x),T);if(x.$$typeof===Ue)return h(p,d,Gi(p,x),T);Ji(p,x)}return null}function v(p,d,x,T,q){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return p=p.get(x)||null,c(d,p,""+T,q);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Xt:return p=p.get(T.key===null?x:T.key)||null,r(d,p,T,q);case bt:return p=p.get(T.key===null?x:T.key)||null,_(d,p,T,q);case de:return T=hn(T),v(p,d,x,T,q)}if(re(T)||B(T))return p=p.get(x)||null,b(d,p,T,q,null);if(typeof T.then=="function")return v(p,d,x,Ki(T),q);if(T.$$typeof===Ue)return v(p,d,x,Gi(d,T),q);Ji(d,T)}return null}function z(p,d,x,T){for(var q=null,ne=null,R=d,X=d=0,De=null;R!==null&&X<x.length;X++){R.index>X?(De=R,R=null):De=R.sibling;var ie=h(p,R,x[X],T);if(ie===null){R===null&&(R=De);break}e&&R&&ie.alternate===null&&t(p,R),d=i(ie,d,X),ne===null?q=ie:ne.sibling=ie,ne=ie,R=De}if(X===x.length)return l(p,R),I&&fl(p,X),q;if(R===null){for(;X<x.length;X++)R=S(p,x[X],T),R!==null&&(d=i(R,d,X),ne===null?q=R:ne.sibling=R,ne=R);return I&&fl(p,X),q}for(R=n(R);X<x.length;X++)De=v(R,p,X,x[X],T),De!==null&&(e&&(ie=De.alternate,ie!==null&&R.delete(ie.key===null?X:ie.key)),d=i(De,d,X),ne===null?q=De:ne.sibling=De,ne=De);return e&&R.forEach(function(Fl){return t(p,Fl)}),I&&fl(p,X),q}function D(p,d,x,T){if(x==null)throw Error(f(151));for(var q=null,ne=null,R=d,X=d=0,De=null,ie=x.next();R!==null&&!ie.done;X++,ie=x.next()){R.index>X?(De=R,R=null):De=R.sibling;var Fl=h(p,R,ie.value,T);if(Fl===null){R===null&&(R=De);break}e&&R&&Fl.alternate===null&&t(p,R),d=i(Fl,d,X),ne===null?q=Fl:ne.sibling=Fl,ne=Fl,R=De}if(ie.done)return l(p,R),I&&fl(p,X),q;if(R===null){for(;!ie.done;X++,ie=x.next())ie=S(p,ie.value,T),ie!==null&&(d=i(ie,d,X),ne===null?q=ie:ne.sibling=ie,ne=ie);return I&&fl(p,X),q}for(R=n(R);!ie.done;X++,ie=x.next())ie=v(R,p,X,ie.value,T),ie!==null&&(e&&(De=ie.alternate,De!==null&&R.delete(De.key===null?X:De.key)),d=i(ie,d,X),ne===null?q=ie:ne.sibling=ie,ne=ie);return e&&R.forEach(function(Gp){return t(p,Gp)}),I&&fl(p,X),q}function $(p,d,x,T){if(typeof x=="object"&&x!==null&&x.type===Nt&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Xt:e:{for(var q=x.key;d!==null;){if(d.key===q){if(q=x.type,q===Nt){if(d.tag===7){l(p,d.sibling),T=a(d,x.props.children),El(T,x),T.return=p,p=T;break e}}else if(d.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===de&&hn(q)===d.type){l(p,d.sibling),T=a(d,x.props),El(T,x),T.return=p,p=T;break e}l(p,d);break}else t(p,d);d=d.sibling}x.type===Nt?(T=sn(x.props.children,p.mode,T,x.key),El(T,x),T.return=p,p=T):(T=Ri(x.type,x.key,x.props,null,p.mode,T),El(T,x),T.return=p,p=T)}return u(p);case bt:e:{for(q=x.key;d!==null;){if(d.key===q)if(d.tag===4&&d.stateNode.containerInfo===x.containerInfo&&d.stateNode.implementation===x.implementation){l(p,d.sibling),T=a(d,x.children||[]),T.return=p,p=T;break e}else{l(p,d);break}else t(p,d);d=d.sibling}T=Rs(x,p.mode,T),T.return=p,p=T}return u(p);case de:return x=hn(x),$(p,d,x,T)}if(re(x))return z(p,d,x,T);if(B(x)){if(q=B(x),typeof q!="function")throw Error(f(150));return x=q.call(x),D(p,d,x,T)}if(typeof x.then=="function")return $(p,d,Ki(x),T);if(x.$$typeof===Ue)return $(p,d,Gi(p,x),T);Ji(p,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,d!==null&&d.tag===6?(l(p,d.sibling),T=a(d,x),T.return=p,p=T):(l(p,d),T=Us(x,p.mode,T),T.return=p,p=T),u(p)):l(p,d)}return function(p,d,x,T){try{Ra=0;var q=$(p,d,x,T);return Zn=null,q}catch(R){if(R===Vn||R===Vi)throw R;var ne=lt(29,R,null,p.mode);return ne.lanes=T,ne.return=p,ne}finally{}}}var _n=yf(!0),xf=yf(!1),Al=!1;function Ks(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Js(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ql(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wl(e,t,l){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(fe&2)!==0){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,t=Ui(e),ef(e,null,l),t}return Ci(e,n,t,l),Ui(e)}function Ha(e,t,l){if(t=t.updateQueue,t!==null&&(t=t.shared,(l&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,l|=n,t.lanes=l,ar(e,l)}}function Fs(e,t){var l=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,l===n)){var a=null,i=null;if(l=l.firstBaseUpdate,l!==null){do{var u={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};i===null?a=i=u:i=i.next=u,l=l.next}while(l!==null);i===null?a=i=t:i=i.next=t}else a=i=t;l={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=l;return}e=l.lastBaseUpdate,e===null?l.firstBaseUpdate=t:e.next=t,l.lastBaseUpdate=t}var $s=!1;function Ba(){if($s){var e=Qn;if(e!==null)throw e}}function Ya(e,t,l,n){$s=!1;var a=e.updateQueue;Al=!1;var i=a.firstBaseUpdate,u=a.lastBaseUpdate,c=a.shared.pending;if(c!==null){a.shared.pending=null;var r=c,_=r.next;r.next=null,u===null?i=_:u.next=_,u=r;var b=e.alternate;b!==null&&(b=b.updateQueue,c=b.lastBaseUpdate,c!==u&&(c===null?b.firstBaseUpdate=_:c.next=_,b.lastBaseUpdate=r))}if(i!==null){var S=a.baseState;u=0,b=_=r=null,c=i;do{var h=c.lane&-536870913,v=h!==c.lane;if(v?(le&h)===h:(n&h)===h){h!==0&&h===dn&&($s=!0),b!==null&&(b=b.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var z=e,D=c;h=t;var $=l;switch(D.tag){case 1:if(z=D.payload,typeof z=="function"){S=z.call($,S,h);break e}S=z;break e;case 3:z.flags=z.flags&-65537|128;case 0:if(z=D.payload,h=typeof z=="function"?z.call($,S,h):z,h==null)break e;S=P({},S,h);break e;case 2:Al=!0}}h=c.callback,h!==null&&(e.flags|=64,v&&(e.flags|=8192),v=a.callbacks,v===null?a.callbacks=[h]:v.push(h))}else v={lane:h,tag:c.tag,payload:c.payload,callback:c.callback,next:null},b===null?(_=b=v,r=S):b=b.next=v,u|=h;if(c=c.next,c===null){if(c=a.shared.pending,c===null)break;v=c,c=v.next,v.next=null,a.lastBaseUpdate=v,a.shared.pending=null}}while(!0);b===null&&(r=S),a.baseState=r,a.firstBaseUpdate=_,a.lastBaseUpdate=b,i===null&&(a.shared.lanes=0),Yl|=u,e.lanes=u,e.memoizedState=S}}function vf(e,t){if(typeof e!="function")throw Error(f(191,e));e.call(t)}function gf(e,t){var l=e.callbacks;if(l!==null)for(e.callbacks=null,e=0;e<l.length;e++)vf(l[e],t)}var Dl=Gt(null),Fi=Gt(0);function bf(e,t){e=xl,Ne(Fi,e),Ne(Dl,t),xl=e|t.baseLanes}function Ws(){Ne(Fi,xl),Ne(Dl,Dl.current)}function Is(){xl=Fi.current,Le(Dl),Le(Fi)}var Qe=Gt(null),Fe=null;function Cl(e){var t=e.alternate;Ne(Ve,Ve.current&1),Ne(Qe,e),Fe===null&&(t===null||Dl.current!==null||t.memoizedState!==null)&&(Fe=e)}function Ps(e){Ne(Ve,Ve.current),Ne(Qe,e),Fe===null&&(Fe=e)}function Nf(e){e.tag===22?(Ne(Ve,Ve.current),Ne(Qe,e),Fe===null&&(Fe=e)):Ul()}function Ul(){Ne(Ve,Ve.current),Ne(Qe,Qe.current)}function pt(e){Le(Qe),Fe===e&&(Fe=null),Le(Ve)}var Ve=Gt(0);function La(e,t){Ne(Qe,Qe.current),Ne(Ve,t)}function ec(e){Le(Ve),Le(Qe),Fe===e&&(Fe=null)}function $i(e){for(var t=e;t!==null;){if(t.tag===13){var l=t.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||To(l)||So(l)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var hl=0,F=null,xe=null,qe=null,Wi=!1,Kn=!1,yn=!1,Ii=0,Xa=0,Jn=null,r1=0;function Me(){throw Error(f(321))}function tc(e,t){if(t===null)return!1;for(var l=0;l<t.length&&l<e.length;l++)if(!ht(e[l],t[l]))return!1;return!0}function lc(e,t,l,n,a,i){return hl=i,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,U.H=e===null||e.memoizedState===null?id:ud,yn=!1,i=l(n,a),yn=!1,Kn&&(i=Sf(t,l,n,a)),Tf(e),i}function Tf(e){U.H=iu;var t=xe!==null&&xe.next!==null;if(hl=0,qe=xe=F=null,Wi=!1,Xa=0,Jn=null,t)throw Error(f(300));e===null||we||(e=e.dependencies,e!==null&&Xi(e)&&(we=!0))}function Sf(e,t,l,n){F=e;var a=0;do{if(Kn&&(Jn=null),Xa=0,Kn=!1,25<=a)throw Error(f(301));if(a+=1,qe=xe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}U.H=x1,i=t(l,n)}while(Kn);return i}function f1(){var e=U.H,t=e.useState()[0];return t=typeof t.then=="function"?Ga(t):t,e=e.useState()[0],(xe!==null?xe.memoizedState:null)!==e&&(F.flags|=1024),t}function nc(){var e=Ii!==0;return Ii=0,e}function ac(e,t,l){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l}function ic(e){if(Wi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Wi=!1}hl=0,qe=xe=F=null,Kn=!1,Xa=Ii=0,Jn=null}function We(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qe===null?F.memoizedState=qe=e:qe=qe.next=e,qe}function je(){if(xe===null){var e=F.alternate;e=e!==null?e.memoizedState:null}else e=xe.next;var t=qe===null?F.memoizedState:qe.next;if(t!==null)qe=t,xe=e;else{if(e===null)throw F.alternate===null?Error(f(467)):Error(f(310));xe=e,e={memoizedState:xe.memoizedState,baseState:xe.baseState,baseQueue:xe.baseQueue,queue:xe.queue,next:null},qe===null?F.memoizedState=qe=e:qe=qe.next=e}return qe}function Pi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ga(e){var t=Xa;return Xa+=1,Jn===null&&(Jn=[]),e=hf(Jn,e,t),t=F,(qe===null?t.memoizedState:qe.next)===null&&(t=t.alternate,U.H=t===null||t.memoizedState===null?id:ud),e}function eu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ga(e);if(e.$$typeof===k)return;if(e.$$typeof===Ue)return Ge(e)}throw Error(f(438,String(e)))}function uc(e){var t=null,l=F.updateQueue;if(l!==null&&(t=l.memoCache),t==null){var n=F.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),l===null&&(l=Pi(),F.updateQueue=l),l.memoCache=t,l=t.data[t.index],l===void 0)for(l=t.data[t.index]=Array(e),n=0;n<e;n++)l[n]=Pl;return t.index++,l}function pl(e,t){return typeof t=="function"?t(e):t}function tu(e){var t=je();return sc(t,xe,e)}function sc(e,t,l){var n=e.queue;if(n===null)throw Error(f(311));n.lastRenderedReducer=l;var a=e.baseQueue,i=n.pending;if(i!==null){if(a!==null){var u=a.next;a.next=i.next,i.next=u}t.baseQueue=a=i,n.pending=null}if(i=e.baseState,a===null)e.memoizedState=i;else{t=a.next;var c=u=null,r=null,_=t,b=!1;do{var S=_.lane&-536870913;if(S!==_.lane?(le&S)===S:(hl&S)===S){var h=_.revertLane;if(h===0)r!==null&&(r=r.next={lane:0,revertLane:0,gesture:null,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null}),S===dn&&(b=!0);else if((hl&h)===h){_=_.next,h===dn&&(b=!0);continue}else S={lane:0,revertLane:_.revertLane,gesture:null,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null},r===null?(c=r=S,u=i):r=r.next=S,F.lanes|=h,Yl|=h;S=_.action,yn&&l(i,S),i=_.hasEagerState?_.eagerState:l(i,S)}else h={lane:S,revertLane:_.revertLane,gesture:_.gesture,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null},r===null?(c=r=h,u=i):r=r.next=h,F.lanes|=S,Yl|=S;_=_.next}while(_!==null&&_!==t);if(r===null?u=i:r.next=c,!ht(i,e.memoizedState)&&(we=!0,b&&(l=Qn,l!==null)))throw l;e.memoizedState=i,e.baseState=u,e.baseQueue=r,n.lastRenderedState=i}return a===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function cc(e){var t=je(),l=t.queue;if(l===null)throw Error(f(311));l.lastRenderedReducer=e;var n=l.dispatch,a=l.pending,i=t.memoizedState;if(a!==null){l.pending=null;var u=a=a.next;do i=e(i,u.action),u=u.next;while(u!==a);ht(i,t.memoizedState)||(we=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),l.lastRenderedState=i}return[i,n]}function Of(e,t,l){var n=F,a=je(),i=I;if(i){if(l===void 0)throw Error(f(407));l=l()}else l=t();var u=!ht((xe||a).memoizedState,l);if(u&&(a.memoizedState=l,we=!0),a=a.queue,fc(zf.bind(null,n,a,e),[e]),e=a.getSnapshot!==t||u||qe!==null&&(qe.memoizedState.tag&1)!==0,Fn(e?9:8,{destroy:void 0},Mf.bind(null,n,a,l,t),null),e){if(n.flags|=2048,be===null)throw Error(f(349));i||(hl&127)!==0||kf(n,t,l)}return l}function kf(e,t,l){e.flags|=16384,e={getSnapshot:t,value:l},t=F.updateQueue,t===null?(t=Pi(),F.updateQueue=t,t.stores=[e]):(l=t.stores,l===null?t.stores=[e]:l.push(e))}function Mf(e,t,l,n){t.value=l,t.getSnapshot=n,jf(t)&&Ef(e)}function zf(e,t,l){return l(function(){jf(t)&&Ef(e)})}function jf(e){var t=e.getSnapshot;e=e.value;try{var l=t();return!ht(e,l)}catch{return!0}}function Ef(e){var t=un(e,2);t!==null&&ut(t,e,2)}function oc(e){var t=We();if(typeof e=="function"){var l=e;if(e=l(),yn){Tl(!0);try{l()}finally{Tl(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pl,lastRenderedState:e},t}function Af(e,t,l,n){return e.baseState=l,sc(e,xe,typeof n=="function"?n:pl)}function d1(e,t,l,n,a){if(au(e))throw Error(f(485));if(e=t.action,e!==null){var i={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};U.T!==null?l(!0):i.isTransition=!1,n(i),l=t.pending,l===null?(i.next=t.pending=i,qf(t,i)):(i.next=l.next,t.pending=l.next=i)}}function qf(e,t){var l=t.action,n=t.payload,a=e.state;if(t.isTransition){var i=U.T,u={};u.types=i!==null?i.types:null,U.T=u;try{var c=l(a,n),r=U.S;r!==null&&r(u,c),wf(e,t,c)}catch(_){rc(e,t,_)}finally{i!==null&&u.types!==null&&(i.types=u.types),U.T=i}}else try{i=l(a,n),wf(e,t,i)}catch(_){rc(e,t,_)}}function wf(e,t,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(n){Df(e,t,n)},function(n){return rc(e,t,n)}):Df(e,t,l)}function Df(e,t,l){t.status="fulfilled",t.value=l,Cf(t),e.state=l,t=e.pending,t!==null&&(l=t.next,l===t?e.pending=null:(l=l.next,t.next=l,qf(e,l)))}function rc(e,t,l){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=l,Cf(t),t=t.next;while(t!==n)}e.action=null}function Cf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Uf(e,t){return t}function Rf(e,t){if(I){var l=be.formState;if(l!==null){e:{var n=F;if(I){if(Te){t:{for(var a=Te,i=zt;a.nodeType!==8;){if(!i){a=null;break t}if(a=Et(a.nextSibling),a===null){a=null;break t}}i=a.data,a=i==="F!"||i==="F"?a:null}if(a){Te=Et(a.nextSibling),n=a.data==="F!";break e}}zl(n)}n=!1}n&&(t=l[0])}}return l=We(),l.memoizedState=l.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Uf,lastRenderedState:t},l.queue=n,l=ld.bind(null,F,n),n.dispatch=l,n=oc(!1),i=_c.bind(null,F,!1,n.queue),n=We(),a={state:t,dispatch:null,action:e,pending:null},n.queue=a,l=d1.bind(null,F,a,i,l),a.dispatch=l,n.memoizedState=e,[t,l,!1]}function Hf(e){var t=je();return Bf(t,xe,e)}function Bf(e,t,l){if(t=sc(e,t,Uf)[0],e=tu(pl)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Ga(t)}catch(u){throw u===Vn?Vi:u}else n=t;t=je();var a=t.queue,i=a.dispatch;return l!==t.memoizedState&&(F.flags|=2048,Fn(9,{destroy:void 0},m1.bind(null,a,l),null)),[n,i,e]}function m1(e,t){e.action=t}function Yf(e){var t=je(),l=xe;if(l!==null)return Bf(t,l,e);je(),t=t.memoizedState,l=je();var n=l.queue.dispatch;return l.memoizedState=e,[t,n,!1]}function Fn(e,t,l,n){return e={tag:e,create:l,deps:n,inst:t,next:null},t=F.updateQueue,t===null&&(t=Pi(),F.updateQueue=t),l=t.lastEffect,l===null?t.lastEffect=e.next=e:(n=l.next,l.next=e,e.next=n,t.lastEffect=e),e}function Lf(){return je().memoizedState}function lu(e,t,l,n){var a=We();F.flags|=e,a.memoizedState=Fn(1|t,{destroy:void 0},l,n===void 0?null:n)}function nu(e,t,l,n){var a=je();n=n===void 0?null:n;var i=a.memoizedState.inst;xe!==null&&n!==null&&tc(n,xe.memoizedState.deps)?a.memoizedState=Fn(t,i,l,n):(F.flags|=e,a.memoizedState=Fn(1|t,i,l,n))}function Xf(e,t){lu(8390656,8,e,t)}function fc(e,t){nu(2048,8,e,t)}function h1(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=Pi(),F.updateQueue=t,t.events=[e];else{var l=t.events;l===null?t.events=[e]:l.push(e)}}function Gf(e){var t=je().memoizedState;return h1({ref:t,nextImpl:e}),function(){if((fe&2)!==0)throw Error(f(440));return t.impl.apply(void 0,arguments)}}function Qf(e,t){return nu(4,2,e,t)}function Vf(e,t){return nu(4,4,e,t)}function Zf(e,t){if(typeof t=="function"){e=e();var l=t(e);return function(){typeof l=="function"?l():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Kf(e,t,l){l=l!=null?l.concat([e]):null,nu(4,4,Zf.bind(null,t,e),l)}function dc(){}function Jf(e,t){var l=je();t=t===void 0?null:t;var n=l.memoizedState;return t!==null&&tc(t,n[1])?n[0]:(l.memoizedState=[e,t],e)}function Ff(e,t){var l=je();t=t===void 0?null:t;var n=l.memoizedState;if(t!==null&&tc(t,n[1]))return n[0];if(n=e(),yn){Tl(!0);try{e()}finally{Tl(!1)}}return l.memoizedState=[n,t],n}function mc(e,t,l){return l===void 0||(hl&1073741824)!==0&&(le&261930)===0?e.memoizedState=t:(e.memoizedState=l,e=i0(),F.lanes|=e,Yl|=e,l)}function $f(e,t,l,n){return ht(l,t)?l:Dl.current!==null?(e=mc(e,l,n),ht(e,t)||(we=!0),e):(hl&106)===0||(hl&1073741824)!==0&&(le&261930)===0?(we=!0,e.memoizedState=l):(e=i0(),F.lanes|=e,Yl|=e,t)}function Wf(e,t,l,n,a){var i=K.p;K.p=i!==0&&8>i?i:8;var u=U.T,c={};c.types=u!==null?u.types:null,U.T=c,_c(e,!1,t,l);try{var r=a(),_=U.S;if(_!==null&&_(c,r),r!==null&&typeof r=="object"&&typeof r.then=="function"){var b=o1(r,n);Qa(e,t,b,vt(e))}else Qa(e,t,n,vt(e))}catch(S){Qa(e,t,{then:function(){},status:"rejected",reason:S},vt())}finally{K.p=i,u!==null&&c.types!==null&&(u.types=c.types),U.T=u}}function p1(){}function hc(e,t,l,n){if(e.tag!==5)throw Error(f(476));var a=If(e).queue;Wf(e,a,t,al,l===null?p1:function(){return Pf(e),l(n)})}function If(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:al,baseState:al,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pl,lastRenderedState:al},next:null};var l={};return t.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pl,lastRenderedState:l},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Pf(e){var t=If(e);t.next===null&&(t=e.alternate.memoizedState),Qa(e,t.next.queue,{},vt())}function pc(){return Ge(ha)}function ed(){return je().memoizedState}function td(){return je().memoizedState}function _1(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var l=vt();e=ql(l);var n=wl(t,e,l);n!==null&&(ut(n,t,l),Ha(n,t,l)),t={cache:Gs()},e.payload=t;return}t=t.return}}function y1(e,t,l){var n=vt();l={lane:n,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},au(e)?nd(t,l):(l=Ds(e,t,l,n),l!==null&&(ut(l,e,n),ad(l,t,n)))}function ld(e,t,l){var n=vt();Qa(e,t,l,n)}function Qa(e,t,l,n){var a={lane:n,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(au(e))nd(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,c=i(u,l);if(a.hasEagerState=!0,a.eagerState=c,ht(c,u))return Ci(e,t,a,0),be===null&&Di(),!1}catch{}finally{}if(l=Ds(e,t,a,n),l!==null)return ut(l,e,n),ad(l,t,n),!0}return!1}function _c(e,t,l,n){if(n={lane:2,revertLane:uo(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},au(e)){if(t)throw Error(f(479))}else t=Ds(e,l,n,2),t!==null&&ut(t,e,2)}function au(e){var t=e.alternate;return e===F||t!==null&&t===F}function nd(e,t){Kn=Wi=!0;var l=e.pending;l===null?t.next=t:(t.next=l.next,l.next=t),e.pending=t}function ad(e,t,l){if((l&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,l|=n,t.lanes=l,ar(e,l)}}var iu={readContext:Ge,use:eu,useCallback:Me,useContext:Me,useEffect:Me,useImperativeHandle:Me,useLayoutEffect:Me,useInsertionEffect:Me,useMemo:Me,useReducer:Me,useRef:Me,useState:Me,useDebugValue:Me,useDeferredValue:Me,useTransition:Me,useSyncExternalStore:Me,useId:Me,useHostTransitionStatus:Me,useFormState:Me,useActionState:Me,useOptimistic:Me,useMemoCache:Me,useCacheRefresh:Me,useEffectEvent:Me},id={readContext:Ge,use:eu,useCallback:function(e,t){return We().memoizedState=[e,t===void 0?null:t],e},useContext:Ge,useEffect:Xf,useImperativeHandle:function(e,t,l){l=l!=null?l.concat([e]):null,lu(4194308,4,Zf.bind(null,t,e),l)},useLayoutEffect:function(e,t){return lu(4194308,4,e,t)},useInsertionEffect:function(e,t){lu(4,2,e,t)},useMemo:function(e,t){var l=We();t=t===void 0?null:t;var n=e();if(yn){Tl(!0);try{e()}finally{Tl(!1)}}return l.memoizedState=[n,t],n},useReducer:function(e,t,l){var n=We();if(l!==void 0){var a=l(t);if(yn){Tl(!0);try{l(t)}finally{Tl(!1)}}}else a=t;return n.memoizedState=n.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},n.queue=e,e=e.dispatch=y1.bind(null,F,e),[n.memoizedState,e]},useRef:function(e){var t=We();return e={current:e},t.memoizedState=e},useState:function(e){e=oc(e);var t=e.queue,l=ld.bind(null,F,t);return t.dispatch=l,[e.memoizedState,l]},useDebugValue:dc,useDeferredValue:function(e,t){var l=We();return mc(l,e,t)},useTransition:function(){var e=oc(!1);return e=Wf.bind(null,F,e.queue,!0,!1),We().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,l){var n=F,a=We();if(I){if(l===void 0)throw Error(f(407));l=l()}else{if(l=t(),be===null)throw Error(f(349));(le&127)!==0||kf(n,t,l)}a.memoizedState=l;var i={value:l,getSnapshot:t};return a.queue=i,Xf(zf.bind(null,n,i,e),[e]),n.flags|=2048,Fn(9,{destroy:void 0},Mf.bind(null,n,i,l,t),null),l},useId:function(){var e=We(),t=be.identifierPrefix;if(I){var l=Kt,n=Zt;l=(n&~(1<<32-dt(n)-1)).toString(32)+l,t="_"+t+"R_"+l,l=Ii++,0<l&&(t+="H"+l.toString(32)),t+="_"}else l=r1++,t="_"+t+"r_"+l.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:pc,useFormState:Rf,useActionState:Rf,useOptimistic:function(e){var t=We();t.memoizedState=t.baseState=e;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=l,t=_c.bind(null,F,!0,l),l.dispatch=t,[e,t]},useMemoCache:uc,useCacheRefresh:function(){return We().memoizedState=_1.bind(null,F)},useEffectEvent:function(e){var t=We(),l={impl:e};return t.memoizedState=l,function(){if((fe&2)!==0)throw Error(f(440));return l.impl.apply(void 0,arguments)}}},ud={readContext:Ge,use:eu,useCallback:Jf,useContext:Ge,useEffect:fc,useImperativeHandle:Kf,useInsertionEffect:Qf,useLayoutEffect:Vf,useMemo:Ff,useReducer:tu,useRef:Lf,useState:function(){return tu(pl)},useDebugValue:dc,useDeferredValue:function(e,t){var l=je();return $f(l,xe.memoizedState,e,t)},useTransition:function(){var e=tu(pl)[0],t=je().memoizedState;return[typeof e=="boolean"?e:Ga(e),t]},useSyncExternalStore:Of,useId:ed,useHostTransitionStatus:pc,useFormState:Hf,useActionState:Hf,useOptimistic:function(e,t){var l=je();return Af(l,xe,e,t)},useMemoCache:uc,useCacheRefresh:td,useEffectEvent:Gf},x1={readContext:Ge,use:eu,useCallback:Jf,useContext:Ge,useEffect:fc,useImperativeHandle:Kf,useInsertionEffect:Qf,useLayoutEffect:Vf,useMemo:Ff,useReducer:cc,useRef:Lf,useState:function(){return cc(pl)},useDebugValue:dc,useDeferredValue:function(e,t){var l=je();return xe===null?mc(l,e,t):$f(l,xe.memoizedState,e,t)},useTransition:function(){var e=cc(pl)[0],t=je().memoizedState;return[typeof e=="boolean"?e:Ga(e),t]},useSyncExternalStore:Of,useId:ed,useHostTransitionStatus:pc,useFormState:Yf,useActionState:Yf,useOptimistic:function(e,t){var l=je();return xe!==null?Af(l,xe,e,t):(l.baseState=e,[e,l.queue.dispatch])},useMemoCache:uc,useCacheRefresh:td,useEffectEvent:Gf};function yc(e,t,l,n){t=e.memoizedState,l=l(n,t),l=l==null?t:P({},t,l),e.memoizedState=l,e.lanes===0&&(e.updateQueue.baseState=l)}var xc={enqueueSetState:function(e,t,l){e=e._reactInternals;var n=vt(),a=ql(n);a.payload=t,l!=null&&(a.callback=l),t=wl(e,a,n),t!==null&&(ut(t,e,n),Ha(t,e,n))},enqueueReplaceState:function(e,t,l){e=e._reactInternals;var n=vt(),a=ql(n);a.tag=1,a.payload=t,l!=null&&(a.callback=l),t=wl(e,a,n),t!==null&&(ut(t,e,n),Ha(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var l=vt(),n=ql(l);n.tag=2,t!=null&&(n.callback=t),t=wl(e,n,l),t!==null&&(ut(t,e,l),Ha(t,e,l))}};function sd(e,t,l,n,a,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,u):t.prototype&&t.prototype.isPureReactComponent?!Ea(l,n)||!Ea(a,i):!0}function cd(e,t,l,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(l,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(l,n),t.state!==e&&xc.enqueueReplaceState(t,t.state,null)}function xn(e,t){var l=t;if("ref"in t){l={};for(var n in t)n!=="ref"&&(l[n]=t[n])}if(e=e.defaultProps){l===t&&(l=P({},l));for(var a in e)l[a]===void 0&&(l[a]=e[a])}return l}function od(e){wi(e)}function rd(e){console.error(e)}function fd(e){wi(e)}function uu(e,t){try{var l=e.onUncaughtError;l(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function dd(e,t,l){try{var n=e.onCaughtError;n(l.value,{componentStack:l.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function vc(e,t,l){return l=ql(l),l.tag=3,l.payload={element:null},l.callback=function(){uu(e,t)},l}function md(e){return e=ql(e),e.tag=3,e}function hd(e,t,l,n){var a=l.type.getDerivedStateFromError;if(typeof a=="function"){var i=n.value;e.payload=function(){return a(i)},e.callback=function(){dd(t,l,n)}}var u=l.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){dd(t,l,n),typeof a!="function"&&(Ll===null?Ll=new Set([this]):Ll.add(this));var c=n.stack;this.componentDidCatch(n.value,{componentStack:c!==null?c:""})})}function v1(e,t,l,n,a){if(l.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=l.alternate,t!==null&&rn(t,l,a,!0),l=Qe.current,l!==null){switch(l.tag){case 31:case 13:case 19:return Fe===null?Mu():l.alternate===null&&ze===0&&(ze=3),l.flags&=-257,l.flags|=65536,l.lanes=a,n===Zi?l.flags|=16384:(t=l.updateQueue,t===null?l.updateQueue=new Set([n]):t.add(n),no(e,n,a)),!1;case 22:return l.flags|=65536,n===Zi?l.flags|=16384:(t=l.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},l.updateQueue=t):(l=t.retryQueue,l===null?t.retryQueue=new Set([n]):l.add(n)),no(e,n,a)),!1}throw Error(f(435,l.tag))}return no(e,n,a),Mu(),!1}if(I)return t=Qe.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,n!==Bs&&(e=Error(f(422),{cause:n}),wa(Ot(e,l)))):(n!==Bs&&(t=Error(f(423),{cause:n}),wa(Ot(t,l))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,n=Ot(n,l),a=vc(e.stateNode,n,a),Fs(e,a),ze!==4&&(ze=2)),!1;var i=Error(f(520),{cause:n});if(i=Ot(i,l),Ia===null?Ia=[i]:Ia.push(i),ze!==4&&(ze=2),t===null)return!0;n=Ot(n,l),l=t;do{switch(l.tag){case 3:return l.flags|=65536,e=a&-a,l.lanes|=e,e=vc(l.stateNode,n,e),Fs(l,e),!1;case 1:if(t=l.type,i=l.stateNode,(l.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Ll===null||!Ll.has(i))))return l.flags|=65536,a&=-a,l.lanes|=a,a=md(a),hd(a,e,l,n),Fs(l,a),!1;break;case 22:if(l.memoizedState!==null)return l.flags|=65536,!1}l=l.return}while(l!==null);return!1}var gc=Error(f(461)),we=!1;function Ce(e,t,l,n){t.child=e===null?xf(t,null,l,n):_n(t,e.child,l,n)}function pd(e,t,l,n,a){l=l.render;var i=t.ref;if("ref"in n){var u={};for(var c in n)c!=="ref"&&(u[c]=n[c])}else u=n;return fn(t),n=lc(e,t,l,u,i,a),c=nc(),e!==null&&!we?(ac(e,t,a),_l(e,t,a)):(I&&c&&Bi(t),t.flags|=1,Ce(e,t,n,a),t.child)}function _d(e,t,l,n,a){if(e===null){var i=l.type;return typeof i=="function"&&!Cs(i)&&i.defaultProps===void 0&&l.compare===null?(t.tag=15,t.type=i,yd(e,t,i,n,a)):(e=Ri(l.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!zc(e,a)){var u=i.memoizedProps;if(l=l.compare,l=l!==null?l:Ea,l(u,n)&&e.ref===t.ref)return _l(e,t,a)}return t.flags|=1,e=rl(i,n),e.ref=t.ref,e.return=t,t.child=e}function yd(e,t,l,n,a){if(e!==null){var i=e.memoizedProps;if(Ea(i,n)&&e.ref===t.ref)if(we=!1,t.pendingProps=n=i,zc(e,a))(e.flags&131072)!==0&&(we=!0);else return t.lanes=e.lanes,_l(e,t,a)}return bc(e,t,l,n,a)}function xd(e,t,l,n){var a=n.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|l:l,e!==null){for(n=t.child=e.child,a=0;n!==null;)a=a|n.lanes|n.childLanes,n=n.sibling;n=a&~i}else n=0,t.child=null;return vd(e,t,i,l,n)}if((l&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Qi(t,i!==null?i.cachePool:null),i!==null?bf(t,i):Ws(),Nf(t);else return n=t.lanes=536870912,vd(e,t,i!==null?i.baseLanes|l:l,l,n)}else i!==null?(Qi(t,i.cachePool),bf(t,i),Ul(),t.memoizedState=null):(e!==null&&Qi(t,null),Ws(),Ul());return Ce(e,t,a,l),t.child}function Va(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function vd(e,t,l,n,a){var i=Vs();return i=i===null?null:{parent:Ae._currentValue,pool:i},t.memoizedState={baseLanes:l,cachePool:i},e!==null&&Qi(t,null),Ws(),Nf(t),e!==null&&rn(e,t,n,!0),t.childLanes=a,null}function su(e,t){return t=cu({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function gd(e,t,l){return _n(t,e.child,null,l),e=su(t,t.pendingProps),e.flags|=2,pt(t),t.memoizedState=null,e}function g1(e,t,l){var n=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(I){if(n.mode==="hidden")return e=su(t,n),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Va(null,e);if(Ps(t),(e=Te)?(e=Z0(e,zt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:kl!==null?{id:Zt,overflow:Kt}:null,retryLane:536870912,hydrationErrors:null},l=lf(e),l.return=t,t.child=l,He=t,Te=null)):e=null,e===null)throw zl(t);return t.lanes=536870912,null}return su(t,n)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(Ps(t),a)if(t.flags&256)t.flags&=-257,t=gd(e,t,l);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(f(558));else if(we||rn(e,t,l,!1),a=(l&e.childLanes)!==0,we||a){if(Dl.current===null){if(n=be,n!==null&&(u=ir(n,l),u!==0&&u!==i.retryLane))throw i.retryLane=u,un(e,u),ut(n,e,u),gc;Mu()}t=gd(e,t,l)}else e=i.treeContext,Te=Et(u.nextSibling),He=t,I=!0,Ml=null,zt=!1,e!==null&&uf(t,e),t=su(t,n),t.flags|=134221824;return t}return e=rl(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function $n(e,t){var l=t.ref;if(l===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(f(284));(e===null||e.ref!==l)&&(t.flags|=4194816)}}function bc(e,t,l,n,a){return fn(t),l=lc(e,t,l,n,void 0,a),n=nc(),e!==null&&!we?(ac(e,t,a),_l(e,t,a)):(I&&n&&Bi(t),t.flags|=1,Ce(e,t,l,a),t.child)}function bd(e,t,l,n,a,i){return fn(t),t.updateQueue=null,l=Sf(t,n,l,a),Tf(e),n=nc(),e!==null&&!we?(ac(e,t,i),_l(e,t,i)):(I&&n&&Bi(t),t.flags|=1,Ce(e,t,l,i),t.child)}function Nd(e,t,l,n,a){if(fn(t),t.stateNode===null){var i=Yn,u=l.contextType;typeof u=="object"&&u!==null&&(i=Ge(u)),i=new l(n,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=xc,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=n,i.state=t.memoizedState,i.refs={},Ks(t),u=l.contextType,i.context=typeof u=="object"&&u!==null?Ge(u):Yn,i.state=t.memoizedState,u=l.getDerivedStateFromProps,typeof u=="function"&&(yc(t,l,u,n),i.state=t.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&xc.enqueueReplaceState(i,i.state,null),Ya(t,n,i,a),Ba(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,r=xn(l,c);i.props=r;var _=i.context,b=l.contextType;u=Yn,typeof b=="object"&&b!==null&&(u=Ge(b));var S=l.getDerivedStateFromProps;b=typeof S=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,b||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||_!==u)&&cd(t,i,n,u),Al=!1;var h=t.memoizedState;i.state=h,Ya(t,n,i,a),Ba(),_=t.memoizedState,c||h!==_||Al?(typeof S=="function"&&(yc(t,l,S,n),_=t.memoizedState),(r=Al||sd(t,l,r,n,h,_,u))?(b||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=_),i.props=n,i.state=_,i.context=u,n=r):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{i=t.stateNode,Js(e,t),u=t.memoizedProps,b=xn(l,u),i.props=b,S=t.pendingProps,h=i.context,_=l.contextType,r=Yn,typeof _=="object"&&_!==null&&(r=Ge(_)),c=l.getDerivedStateFromProps,(_=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==S||h!==r)&&cd(t,i,n,r),Al=!1,h=t.memoizedState,i.state=h,Ya(t,n,i,a),Ba();var v=t.memoizedState;u!==S||h!==v||Al||e!==null&&e.dependencies!==null&&Xi(e.dependencies)?(typeof c=="function"&&(yc(t,l,c,n),v=t.memoizedState),(b=Al||sd(t,l,b,n,h,v,r)||e!==null&&e.dependencies!==null&&Xi(e.dependencies))?(_||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,v,r),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,v,r)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=v),i.props=n,i.state=v,i.context=r,n=b):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),n=!1)}return i=n,$n(e,t),n=(t.flags&128)!==0,i||n?(i=t.stateNode,l=n&&typeof l.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&n?(t.child=_n(t,e.child,null,a),t.child=_n(t,null,l,a)):Ce(e,t,l,a),t.memoizedState=i.state,e=t.child):e=_l(e,t,a),e}function Td(e,t,l,n){return cn(),t.flags|=256,Ce(e,t,l,n),t.child}var Nc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Tc(e){return{baseLanes:e,cachePool:df()}}function Sc(e,t,l){return e=e!==null?e.childLanes&~l:0,t&&(e|=xt),e}function Sd(e,t,l){var n=t.pendingProps,a=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(Ve.current&2)!==0),u&&(a=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(I){if(a?Cl(t):Ul(),(e=Te)?(e=Z0(e,zt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:kl!==null?{id:Zt,overflow:Kt}:null,retryLane:536870912,hydrationErrors:null},l=lf(e),l.return=t,t.child=l,He=t,Te=null)):e=null,e===null)throw zl(t);return So(e)?t.lanes=32:t.lanes=536870912,null}return i=n.children,n=n.fallback,a?(Ul(),a=t.mode,i=cu({mode:"hidden",children:i},a),n=sn(n,a,l,null),i.return=t,n.return=t,i.sibling=n,t.child=i,n=t.child,n.memoizedState=Tc(l),n.childLanes=Sc(e,u,l),t.memoizedState=Nc,Va(null,n)):(Cl(t),Oc(t,i))}var c=e.memoizedState;if(c!==null){var r=c.dehydrated;if(r!==null)return b1(e,t,i,u,n,r,c,l)}return a?(Ul(),a=n.fallback,i=t.mode,c=e.child,r=c.sibling,n=rl(c,{mode:"hidden",children:n.children}),n.subtreeFlags=c.subtreeFlags&1206910976,r!==null?a=rl(r,a):(a=sn(a,i,l,null),a.flags|=2),a.return=t,n.return=t,n.sibling=a,t.child=n,Va(null,n),n=t.child,a=e.child.memoizedState,a===null?a=Tc(l):(i=a.cachePool,i!==null?(c=Ae._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=df(),a={baseLanes:a.baseLanes|l,cachePool:i}),n.memoizedState=a,n.childLanes=Sc(e,u,l),t.memoizedState=Nc,Va(e.child,n)):(Cl(t),l=e.child,e=l.sibling,l=rl(l,{mode:"visible",children:n.children}),l.return=t,l.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=l,t.memoizedState=null,l)}function Oc(e,t){return t=cu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function cu(e,t){return e=lt(22,e,null,t),e.lanes=0,e}function ou(e,t,l){return _n(t,e.child,null,l),e=Oc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function b1(e,t,l,n,a,i,u,c){if(l)return t.flags&256?(Cl(t),t.flags&=-257,ou(e,t,c)):t.memoizedState!==null?(Ul(),t.child=e.child,t.flags|=128,null):(Ul(),i=a.fallback,u=t.mode,a=cu({mode:"visible",children:a.children},u),i=sn(i,u,c,null),i.flags|=2,a.return=t,i.return=t,a.sibling=i,t.child=a,_n(t,e.child,null,c),a=t.child,a.memoizedState=Tc(c),a.childLanes=Sc(e,n,c),t.memoizedState=Nc,Va(null,a));if(Cl(t),So(i)){if(n=i.nextSibling&&i.nextSibling.dataset,n)var r=n.dgst;return n=r,n!==""&&(a=Error(f(419)),a.stack="",a.digest=n,wa({value:a,source:null,stack:null})),ou(e,t,c)}if(we||rn(e,t,c,!1),n=(c&e.childLanes)!==0,we||n){if(Dl.current!==null)return ou(e,t,c);if(n=be,n!==null&&(a=ir(n,c),a!==0&&a!==u.retryLane))throw u.retryLane=a,un(e,a),ut(n,e,a),gc;return To(i)||Mu(),ou(e,t,c)}return To(i)?(t.flags|=192,t.child=e.child,null):(e=u.treeContext,Te=Et(i.nextSibling),He=t,I=!0,Ml=null,zt=!1,e!==null&&uf(t,e),t=Oc(t,a.children),t.flags|=134221824,t)}function Od(e,t,l){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Li(e.return,t,l)}function kd(e){for(var t=null;e!==null;){var l=e.alternate;l!==null&&$i(l)===null&&(t=e),e=e.sibling}return t}function ru(e,t,l,n,a,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:l,tailMode:a,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=n,u.tail=l,u.tailMode=a,u.treeForkCount=i)}function kc(e){var t=e.child;for(e.child=null;t!==null;){var l=t.sibling;t.sibling=e.child,e.child=t,t=l}}function Mc(e,t,l){var n=t.pendingProps,a=n.revealOrder,i=n.tail;n=n.children;var u=Ve.current;if(t.flags&128)return La(t,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,t.flags|=128):u&=1,La(t,u),a==="backwards"&&e!==null?(kc(e),Ce(e,t,n,l),kc(e)):Ce(e,t,n,l),n=I?qa:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Od(e,l,t);else if(e.tag===19)Od(e,l,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":l=kd(t.child),l===null?(a=t.child,t.child=null):(a=l.sibling,l.sibling=null,kc(t)),ru(t,!0,a,null,i,n);break;case"unstable_legacy-backwards":for(l=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&$i(e)===null){t.child=a;break}e=a.sibling,a.sibling=l,l=a,a=e}ru(t,!0,l,null,i,n);break;case"together":ru(t,!1,null,null,void 0,n);break;case"independent":t.memoizedState=null;break;default:l=kd(t.child),l===null?(a=t.child,t.child=null):(a=l.sibling,l.sibling=null),ru(t,!1,a,l,i,n)}return t.child}function Md(e,t,l){var n=t.pendingProps;return jl(t,t.type,n.value),Ce(e,t,n.children,l),t.child}function _l(e,t,l){if(e!==null&&(t.dependencies=e.dependencies),Yl|=t.lanes,(l&t.childLanes)===0)if(e!==null){if(rn(e,t,l,!1),(l&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(f(153));if(t.child!==null){for(e=t.child,l=rl(e,e.pendingProps),t.child=l,l.return=t;e.sibling!==null;)e=e.sibling,l=l.sibling=rl(e,e.pendingProps),l.return=t;l.sibling=null}return t.child}function zc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Xi(e)))}function N1(e,t,l){switch(t.tag){case 3:pi(t,t.stateNode.containerInfo),jl(t,Ae,e.memoizedState.cache),cn();break;case 27:case 5:ts(t);break;case 4:pi(t,t.stateNode.containerInfo);break;case 10:jl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ps(t),null;break;case 13:var n=t.memoizedState;if(n!==null){if(n.dehydrated!==null)return Cl(t),t.flags|=128,null;n=rn(e,t,l,!1);var a=t.child.childLanes;return n||(l&a)!==0?Sd(e,t,l):(Cl(t),e=_l(e,t,l),e!==null?e.sibling:null)}Cl(t);break;case 19:if(t.flags&128)return Mc(e,t,l);if(a=(e.flags&128)!==0,n=(l&t.childLanes)!==0,n||(rn(e,t,l,!1),n=(l&t.childLanes)!==0),a){if(n)return Mc(e,t,l);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),La(t,Ve.current),n)break;return null;case 22:return t.lanes=0,xd(e,t,l,t.pendingProps);case 24:jl(t,Ae,e.memoizedState.cache)}return _l(e,t,l)}function zd(e,t,l){if(e!==null)if(e.memoizedProps!==t.pendingProps)we=!0;else{if(!zc(e,l)&&(t.flags&128)===0)return we=!1,N1(e,t,l);we=(e.flags&131072)!==0}else we=!1,I&&(t.flags&1048576)!==0&&af(t,qa,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=hn(t.elementType),t.type=e,typeof e=="function")Cs(e)?(n=xn(e,n),t.tag=1,t=Nd(null,t,e,n,l)):(t.tag=0,t=bc(null,t,e,n,l));else{if(e!=null){var a=e.$$typeof;if(a===E){t.tag=11,t=pd(null,t,e,n,l);break e}else if(a===ge){t.tag=14,t=_d(null,t,e,n,l);break e}else if(a===Ue){t.tag=10,t.type=e,t=Md(null,t,l);break e}}throw t=se(e)||e,Error(f(306,t,""))}}return t;case 0:return bc(e,t,t.type,t.pendingProps,l);case 1:return n=t.type,a=xn(n,t.pendingProps),Nd(e,t,n,a,l);case 3:e:{if(pi(t,t.stateNode.containerInfo),e===null)throw Error(f(387));n=t.pendingProps;var i=t.memoizedState;a=i.element,Js(e,t),Ya(t,n,null,l);var u=t.memoizedState;if(n=u.cache,jl(t,Ae,n),n!==i.cache&&Xs(t,[Ae],l,!0),Ba(),n=u.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Td(e,t,n,l);break e}else if(n!==a){a=Ot(Error(f(424)),t),wa(a),t=Td(e,t,n,l);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Te=Et(e.firstChild),He=t,I=!0,Ml=null,zt=!0,l=xf(t,null,n,l),t.child=l;l;)l.flags=l.flags&-3|134221824,l=l.sibling}else{if(cn(),n===a){t=_l(e,t,l);break e}Ce(e,t,n,l)}t=t.child}return t;case 26:return $n(e,t),e===null?(l=P0(t.type,null,t.pendingProps,null))?t.memoizedState=l:I||(t.stateNode=q0(t.type,t.pendingProps,bl.current,t)):t.memoizedState=P0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ts(t),e===null&&I&&(n=t.stateNode=F0(t.type,t.pendingProps,bl.current),He=t,zt=!0,a=Te,Ql(t.type)?(Oo=a,Te=Et(n.firstChild)):Te=a),Ce(e,t,t.pendingProps.children,l),$n(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&I&&((a=n=Te)&&(n=_p(n,t.type,t.pendingProps,zt),n!==null?(t.stateNode=n,He=t,Te=Et(n.firstChild),zt=!1,a=!0):a=!1),a||zl(t)),ts(t),a=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,n=i.children,_o(a,i)?n=null:u!==null&&_o(a,u)&&(t.flags|=32),t.memoizedState!==null&&(a=lc(e,t,f1,null,null,l),ha._currentValue=a),$n(e,t),Ce(e,t,n,l),t.child;case 6:return e===null&&I&&((e=l=Te)&&(l=yp(l,t.pendingProps,zt),l!==null?(t.stateNode=l,He=t,Te=null,e=!0):e=!1),e||zl(t)),null;case 13:return Sd(e,t,l);case 4:return pi(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=_n(t,null,n,l):Ce(e,t,n,l),t.child;case 11:return pd(e,t,t.type,t.pendingProps,l);case 7:return n=t.pendingProps,$n(e,t),Ce(e,t,n,l),t.child;case 8:return Ce(e,t,t.pendingProps.children,l),t.child;case 12:return Ce(e,t,t.pendingProps.children,l),t.child;case 10:return Md(e,t,l);case 9:return a=t.type._context,n=t.pendingProps.children,fn(t),a=Ge(a),n=n(a),t.flags|=1,Ce(e,t,n,l),t.child;case 14:return _d(e,t,t.type,t.pendingProps,l);case 15:return yd(e,t,t.type,t.pendingProps,l);case 19:return Mc(e,t,l);case 31:return g1(e,t,l);case 22:return xd(e,t,l,t.pendingProps);case 24:return fn(t),n=Ge(Ae),e===null?(a=Vs(),a===null&&(a=be,i=Gs(),a.pooledCache=i,i.refCount++,i!==null&&(a.pooledCacheLanes|=l),a=i),t.memoizedState={parent:n,cache:a},Ks(t),jl(t,Ae,a)):((e.lanes&l)!==0&&(Js(e,t),Ya(t,null,null,l),Ba()),a=e.memoizedState,i=t.memoizedState,a.parent!==n?(a={parent:n,cache:n},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),jl(t,Ae,n)):(n=i.cache,jl(t,Ae,n),n!==a.cache&&Xs(t,[Ae],l,!0))),Ce(e,t,t.pendingProps.children,l),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=t.pendingProps,n.name!=null&&n.name!=="auto"?t.flags|=e===null?18882560:18874368:I&&Bi(t),e!==null&&e.memoizedProps.name!==n.name?t.flags|=4194816:$n(e,t),Ce(e,t,n.children,l),t.child;case 29:throw t.pendingProps}throw Error(f(156,t.tag))}function yl(e){e.flags|=4}function jc(e,t,l,n,a){var i;if((i=(e.mode&32)!==0)&&(i=l===null?nm(t,n):nm(t,n)&&(n.src!==l.src||n.srcSet!==l.srcSet)),i){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(o0())e.flags|=8192;else throw pn=Zi,Zs}else e.flags&=-16777217}function jd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!am(t))if(o0())e.flags|=8192;else throw pn=Zi,Zs}function fu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?lr():536870912,e.lanes|=t,ta|=t)}function Za(e,t){if(!I)switch(e.tailMode){case"visible":break;case"collapsed":for(var l=e.tail,n=null;l!==null;)l.alternate!==null&&(n=l),l=l.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null;break;default:for(t=e.tail,l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e.tail=null:l.sibling=null}}function Se(e){var t=e.alternate!==null&&e.alternate.child===e.child,l=0,n=0;if(t)for(var a=e.child;a!==null;)l|=a.lanes|a.childLanes,n|=a.subtreeFlags&1206910976,n|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)l|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=l,t}function T1(e,t,l){var n=t.pendingProps;switch(Hs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Se(t),null;case 1:return Se(t),null;case 3:return l=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ml(Ae),Mn(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(e===null||e.child===null)&&(Gn(t)?yl(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ys())),Se(t),null;case 26:var a=t.type,i=t.memoizedState;return e===null?(yl(t),i!==null?(Se(t),jd(t,i)):(Se(t),jc(t,a,null,n,l))):i?i!==e.memoizedState?(yl(t),Se(t),jd(t,i)):(Se(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&yl(t),Se(t),jc(t,a,e,n,l)),null;case 27:if(_i(t),l=bl.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&yl(t);else{if(!n){if(t.stateNode===null)throw Error(f(166));return Se(t),t.subtreeFlags&=-33554433,null}e=Qt.current,Gn(t)?sf(t):(e=F0(a,n,l),t.stateNode=e,yl(t))}return Se(t),t.subtreeFlags&=-33554433,null;case 5:if(_i(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&yl(t);else{if(!n){if(t.stateNode===null)throw Error(f(166));return Se(t),t.subtreeFlags&=-33554433,null}if(i=Qt.current,Gn(t))sf(t);else{var u=ni(bl.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?u.createElement("select",{is:n.is}):u.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?u.createElement(a,{is:n.is}):u.createElement(a)}}i[Xe]=t,i[tt]=n;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch(Ke(i,a,n),a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&yl(t)}}return Se(t),t.subtreeFlags&=-33554433,jc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,l),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&yl(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(f(166));if(e=bl.current,Gn(t)){if(e=t.stateNode,l=t.memoizedProps,n=null,a=He,a!==null)switch(a.tag){case 27:case 5:n=a.memoizedProps}e[Xe]=t,e=!!(e.nodeValue===l||n!==null&&n.suppressHydrationWarning===!0||z0(e.nodeValue,l)),e||zl(t,!0)}else e=ni(e).createTextNode(n),e[Xe]=t,t.stateNode=e}return Se(t),null;case 31:if(l=t.memoizedState,e===null||e.memoizedState!==null){if(n=Gn(t),l!==null){if(e===null){if(!n)throw Error(f(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(f(557));e[Xe]=t}else cn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Se(t),e=!1}else l=Ys(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),e=!0;if(!e)return t.flags&256?(pt(t),t):(pt(t),null);if((t.flags&128)!==0)throw Error(f(558))}return Se(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Gn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(f(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(f(317));a[Xe]=t}else cn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Se(t),a=!1}else a=Ys(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(pt(t),t):(pt(t),null)}return pt(t),(t.flags&128)!==0?(t.lanes=l,t):(l=n!==null,e=e!==null&&e.memoizedState!==null,l&&(n=t.child,a=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(a=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==a&&(n.flags|=2048)),l!==e&&l&&(t.child.flags|=8192),fu(t,t.updateQueue),Se(t),null);case 4:return Mn(),e===null&&ro(t.stateNode.containerInfo),t.flags|=67108864,Se(t),null;case 10:return ml(t.type),Se(t),null;case 19:if(ec(t),n=t.memoizedState,n===null)return Se(t),null;if(a=(t.flags&128)!==0,i=n.rendering,i===null)if(a)Za(n,!1);else{if(ze!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=$i(e),i!==null){for(t.flags|=128,Za(n,!1),e=i.updateQueue,t.updateQueue=e,fu(t,e),t.subtreeFlags=0,e=l,l=t.child;l!==null;)tf(l,e),l=l.sibling;return La(t,Ve.current&1|2),I&&fl(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&rt()>Tu&&(t.flags|=128,a=!0,Za(n,!1),t.lanes=4194304)}else{if(!a)if(e=$i(i),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,fu(t,e),Za(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!i.alternate&&!I)return Se(t),null}else 2*rt()-n.renderingStartTime>Tu&&l!==536870912&&(t.flags|=128,a=!0,Za(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}if(n.tail!==null){e=n.tail;e:{for(l=e;l!==null;){if(l.alternate!==null){l=!1;break e}l=l.sibling}l=!0}return n.rendering=e,n.tail=e.sibling,n.renderingStartTime=rt(),e.sibling=null,i=Ve.current,i=a?i&1|2:i&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!l||I?La(t,i):(l=i,Ne(Qe,t),Ne(Ve,l),Fe===null&&(Fe=t)),I&&fl(t,n.treeForkCount),e}return Se(t),null;case 22:case 23:return pt(t),Is(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(l&536870912)!==0&&(t.flags&128)===0&&(Se(t),t.subtreeFlags&6&&(t.flags|=8192)):Se(t),l=t.updateQueue,l!==null&&fu(t,l.retryQueue),l=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==l&&(t.flags|=2048),e!==null&&Le(mn),null;case 24:return l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),ml(Ae),Se(t),null;case 25:return null;case 30:return t.flags|=33554432,Se(t),null}throw Error(f(156,t.tag))}function S1(e,t){switch(Hs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ml(Ae),Mn(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return _i(t),null;case 31:if(t.memoizedState!==null){if(pt(t),t.alternate===null)throw Error(f(340));cn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(pt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(f(340));cn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ec(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Mn(),null;case 10:return ml(t.type),null;case 22:case 23:return pt(t),Is(),e!==null&&Le(mn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ml(Ae),null;case 25:return null;default:return null}}function Ed(e,t){switch(Hs(t),t.tag){case 3:ml(Ae),Mn();break;case 26:case 27:case 5:_i(t);break;case 4:Mn();break;case 31:t.memoizedState!==null&&pt(t);break;case 13:pt(t);break;case 19:ec(t);break;case 10:ml(t.type);break;case 22:case 23:pt(t),Is(),e!==null&&Le(mn);break;case 24:ml(Ae)}}function Ka(e,t){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var a=n.next;l=a;do{if((l.tag&e)===e){n=void 0;var i=l.create,u=l.inst;n=i(),u.destroy=n}l=l.next}while(l!==a)}}catch(c){_e(t,t.return,c)}}function Rl(e,t,l){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){var u=n.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,a=t;var r=l,_=c;try{_()}catch(b){_e(a,r,b)}}}n=n.next}while(n!==i)}}catch(b){_e(t,t.return,b)}}function Ad(e){var t=e.updateQueue;if(t!==null){var l=e.stateNode;try{gf(t,l)}catch(n){_e(e,e.return,n)}}}function qd(e,t,l){l.props=xn(e.type,e.memoizedProps),l.state=e.memoizedState;try{l.componentWillUnmount()}catch(n){_e(e,t,n)}}function Jt(e,t){try{var l=e.ref;if(l!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:var a=e.stateNode,i=cl(e.memoizedProps,a);(a.ref===null||a.ref.name!==i)&&(a.ref=B0(i)),n=a.ref;break;case 7:if(e.stateNode===null){var u=new gt(e);N(e.child,!1,hp,u,void 0,void 0),e.stateNode=u}n=e.stateNode;break;default:n=e.stateNode}typeof l=="function"?e.refCleanup=l(n):l.current=n}}catch(c){_e(e,t,c)}}function Ze(e,t){var l=e.ref,n=e.refCleanup;if(l!==null)if(typeof n=="function")try{n()}catch(a){_e(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(a){_e(e,t,a)}else l.current=null}function du(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var l=0;l<t.length;l++)V0(e.stateNode,t[l])}function wd(e){for(var t=e.return;t!==null&&(Ac(t)&&V0(e.stateNode,t.stateNode),!Ec(t));)t=t.return}function Ja(e){for(var t=e.return;t!==null&&(Ac(t)&&pp(e.stateNode,t.stateNode),!Ec(t));)t=t.return}function Ec(e){return e.tag===5||e.tag===3||e.tag===27}function Ac(e){return e&&e.tag===7&&e.stateNode!==null}function qc(e){var t=e.type,l=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break e;case"img":l.src?n.src=l.src:l.srcSet&&(n.srcset=l.srcSet)}}catch(a){_e(e,e.return,a)}}function wc(e,t,l){try{var n=e.stateNode;$1(n,e.type,l,t),n[tt]=t}catch(a){_e(e,e.return,a)}}function Dd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ql(e.type)||e.tag===4}function Dc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Dd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ql(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Cc(e,t,l,n){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(a,t):(t=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,t.appendChild(a),l=l._reactRootContainer,l!=null||t.onclick!==null||(t.onclick=Vt)),du(e,n),ce=!0;else if(a!==4&&(a===27&&(du(e,n),n=null,Ql(e.type)&&(l=e.stateNode,t=null)),e=e.child,e!==null))for(Cc(e,t,l,n),e=e.sibling;e!==null;)Cc(e,t,l,n),e=e.sibling}function mu(e,t,l,n){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?l.insertBefore(a,t):l.appendChild(a),du(e,n),ce=!0;else if(a!==4&&(a===27&&(du(e,n),n=null,Ql(e.type)&&(l=e.stateNode)),e=e.child,e!==null))for(mu(e,t,l,n),e=e.sibling;e!==null;)mu(e,t,l,n),e=e.sibling}function Cd(e){var t=e.stateNode,l=e.memoizedProps;try{for(var n=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Ke(t,n,l),t[Xe]=e,t[tt]=l}catch(i){_e(e,e.return,i)}}var hu=!1,_t=null;function Ud(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(hu=!0)}var Ft=null;function Rd(){var e=Ft;return Ft=null,e}var nt=0;function Wn(e,t,l,n,a){return nt=0,Hd(e.child,t,l,n,a)}function Hd(e,t,l,n,a){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(n!==null){var c=vo(u);n.push(c),c.view&&(i=!0)}else i||vo(u).view&&(i=!0);hu=!0,R0(u,nt===0?t:t+"_"+nt,l),nt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||Hd(e.child,t,l,n,a)&&(i=!0));e=e.sibling}return i}function $t(e,t){for(;e!==null;)e.tag===5?H0(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||$t(e.child,t)),e=e.sibling}function pu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(pu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(f(544));var l=t.name;t=ol(t.default,t.share),t!=="none"&&(Wn(e,l,t,null,!1)||$t(e.child,!1))}e=e.sibling}}function Uc(e,t){if(e.tag===30){var l=e.stateNode,n=e.memoizedProps,a=cl(n,l),i=ol(n.default,l.paired?n.share:n.enter);i!=="none"?Wn(e,a,i,null,!1)?(pu(e),l.paired||t||ia(e,n.onEnter)):$t(e.child,!1):pu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Uc(e,t),e=e.sibling;else pu(e)}function Rc(e){if(_t!==null&&_t.size!==0){var t=_t;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var l=e.memoizedProps,n=l.name;if(n!=null&&n!=="auto"){var a=t.get(n);if(a!==void 0){var i=ol(l.default,l.share);if(i!=="none"&&(Wn(e,n,i,null,!1)?(i=e.stateNode,a.paired=i,i.paired=a,ia(e,l.onShare)):$t(e.child,!1)),t.delete(n),t.size===0)break}}}Rc(e)}e=e.sibling}}}function Hc(e){if(e.tag===30){var t=e.memoizedProps,l=cl(t,e.stateNode),n=_t!==null?_t.get(l):void 0,a=ol(t.default,n!==void 0?t.share:t.exit);a!=="none"&&(Wn(e,l,a,null,!1)?n!==void 0?(a=e.stateNode,n.paired=a,a.paired=n,_t.delete(l),ia(e,t.onShare)):ia(e,t.onExit):$t(e.child,!1)),_t!==null&&Rc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Hc(e),e=e.sibling;else _t!==null&&Rc(e)}function Bd(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,l=cl(t,e.stateNode);t=ol(t.default,t.update),e.flags&=-5,t!=="none"&&Wn(e,l,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Bd(e);e=e.sibling}}function Bc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,$t(e.child,!1))}Bc(e)}e=e.sibling}}function _u(e){if(e.tag===30)e.stateNode.paired=null,$t(e.child,!1),Bc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)_u(e),e=e.sibling;else Bc(e)}function Yd(e){for(e=e.child;e!==null;)e.tag===30?$t(e.child,!1):(e.subtreeFlags&33554432)!==0&&Yd(e),e=e.sibling}function Yc(e,t,l,n,a,i,u){for(var c=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(i!==null&&nt<i.length){var _=i[nt],b=vo(r);(_.view||b.view)&&(c=!0);var S;if(S=(e.flags&4)===0)if(b.clip)S=!0;else{S=_.rect;var h=b.rect;S=S.y!==h.y||S.x!==h.x||S.height!==h.height||S.width!==h.width}S&&(e.flags|=4),b.abs?b=!_.abs:(_=_.rect,b=b.rect,b=_.height!==b.height||_.width!==b.width),b&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&R0(r,nt===0?l:l+"_"+nt,a),c&&(e.flags&4)!==0||(Ft===null&&(Ft=[]),Ft.push(r,nt===0?n:n+"_"+nt,t.memoizedProps)),nt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u?e.flags|=t.flags&32:Yc(e,t.child,l,n,a,i,u)&&(c=!0));t=t.sibling}return c}function Ld(e,t){for(e=e.child;e!==null;){if(e.tag===30){var l=e.memoizedProps,n=e.stateNode,a=cl(l,n),i=ol(l.default,l.update),u;u=e.memoizedState,e.memoizedState=null,n=e;var c=e.child;nt=0,a=Yc(n,c,a,a,i,u,!1),(e.flags&4)!==0&&a&&ia(e,l.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Ld(e);e=e.sibling}}var Be=!1,me=!1,Wt=!1,Lc=!1,Xd=typeof WeakSet=="function"?WeakSet:Set,Ye=null,It=!1,Fa=!1,yu=!1,Xc=!1;function O1(e,t,l){if(e=e.containerInfo,ho=pa,e=Vr(e),zs(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var i=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{n.nodeType,u.nodeType}catch{n=null;break e}var c=0,r=-1,_=-1,b=0,S=0,h=e,v=null;t:for(;;){for(var z;h!==n||i!==0&&h.nodeType!==3||(r=c+i),h!==u||a!==0&&h.nodeType!==3||(_=c+a),h.nodeType===3&&(c+=h.nodeValue.length),(z=h.firstChild)!==null;)v=h,h=z;for(;;){if(h===e)break t;if(v===n&&++b===i&&(r=c),v===u&&++S===a&&(_=c),(z=h.nextSibling)!==null)break;h=v,v=h.parentNode}h=z}n=r===-1||_===-1?null:{start:r,end:_}}else n=null}n=n||{start:0,end:0}}else n=null;for(po={focusedElem:e,selectionRange:n},pa=!1,l=(l&335544064)===l,Ye=t,t=l?9270:1024;Ye!==null;){if(e=Ye,l&&(n=e.deletions,n!==null))for(i=0;i<n.length;i++)l&&Hc(n[i]);if(e.alternate===null&&(e.flags&2)!==0)l&&Ud(e),xu(l);else{if(e.tag===22){if(n=e.alternate,e.memoizedState!==null){n!==null&&n.memoizedState===null&&l&&Hc(n),xu(l);continue}else if(n!==null&&n.memoizedState!==null){l&&Ud(e),xu(l);continue}}n=e.child,(e.subtreeFlags&t)!==0&&n!==null?(n.return=e,Ye=n):(l&&Bd(e),xu(l))}}_t=null}function xu(e){for(;Ye!==null;){var t=Ye,l=e,n=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&n!==null){l=void 0,a=n.memoizedProps,n=n.memoizedState;var i=t.stateNode;try{var u=xn(t.type,a);l=i.getSnapshotBeforeUpdate(u,n),i.__reactInternalSnapshotBeforeUpdate=l}catch(c){_e(t,t.return,c)}}break;case 3:if((a&1024)!==0){if(n=t.stateNode.containerInfo,l=n.nodeType,l===9)No(n);else if(l===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":No(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:l&&n!==null&&(l=cl(n.memoizedProps,n.stateNode),a=t.memoizedProps,a=ol(a.default,a.update),a!=="none"&&Wn(n,l,a,n.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(f(163))}if(n=t.sibling,n!==null){n.return=t.return,Ye=n;break}Ye=t.return}}function Gd(e,t,l){var n=l.flags;switch(l.tag){case 0:case 11:case 15:Pt(e,l),n&4&&Ka(5,l);break;case 1:if(Pt(e,l),n&4)if(e=l.stateNode,t===null)try{e.componentDidMount()}catch(u){_e(l,l.return,u)}else{var a=xn(l.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){_e(l,l.return,u)}}n&64&&Ad(l),n&512&&Jt(l,l.return);break;case 3:if(Pt(e,l),n&64&&(e=l.updateQueue,e!==null)){if(t=null,l.child!==null)switch(l.child.tag){case 27:case 5:t=l.child.stateNode;break;case 1:t=l.child.stateNode}try{gf(e,t)}catch(u){_e(l,l.return,u)}}break;case 27:t===null&&n&4&&Cd(l);case 26:case 5:Pt(e,l),t===null&&n&4&&qc(l),n&512&&Jt(l,l.return);break;case 12:Pt(e,l);break;case 31:Pt(e,l),n&4&&Kd(e,l);break;case 13:Pt(e,l),n&4&&Jd(e,l),n&64&&(e=l.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(l=R1.bind(null,l),xp(e,l))));break;case 22:if(n=l.memoizedState!==null||Be,!n){var i=t!==null&&t.memoizedState!==null||me;t=Be,a=me,Be=n,(me=i)&&!a?(n=2,(l.subtreeFlags&8772)!==0&&(n|=1),Rt(e,l,n)):Pt(e,l),Be=t,me=a}break;case 30:Pt(e,l),n&512&&Jt(l,l.return);break;case 7:n&512&&Jt(l,l.return);default:Pt(e,l)}}function Gc(e,t){for(e=e.child;e!==null;)Qd(e,t),e=e.sibling}function Qd(e,t){switch(e.tag){case 5:case 26:try{var l=e.stateNode;if(t){var n=l.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var a=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;a.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(r){_e(e,e.return,r)}Qc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ce=!0}catch(r){_e(e,e.return,r)}break;case 18:try{var c=e.stateNode;t?U0(c,!0):U0(e.stateNode,!1)}catch(r){_e(e,e.return,r)}break;case 22:case 23:e.memoizedState===null&&Gc(e,t);break;default:Gc(e,t)}}function Qc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var l=e,n=t;switch(l.tag){case 4:Qd(l,n);break e;case 22:l.memoizedState===null&&Qc(l,n);break e;default:Qc(l,n)}}e=e.sibling}}function Vd(e){var t=e.alternate;t!==null&&(e.alternate=null,Vd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ti(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Oe=null,at=!1;function Ct(e,t,l){for(l=l.child;l!==null;)Zd(e,t,l),l=l.sibling}function Zd(e,t,l){if(ft&&typeof ft.onCommitFiberUnmount=="function")try{ft.onCommitFiberUnmount(xa,l)}catch{}switch(l.tag){case 26:me||Ze(l,t),Ct(e,t,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&!me&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:me||Ze(l,t),Ja(l);var n=Oe,a=at;Ql(l.type)&&(Oe=l.stateNode,at=!1),Ct(e,t,l),$0(l.stateNode,l.type,l.memoizedProps),Oe=n,at=a;break;case 5:me||Ze(l,t),Ja(l);case 6:if(l.tag===6&&Ja(l),n=Oe,a=at,Oe=null,Ct(e,t,l),Oe=n,at=a,Oe!==null)if(at)try{(Oe.nodeType===9?Oe.body:Oe.nodeName==="HTML"?Oe.ownerDocument.body:Oe).removeChild(l.stateNode),ce=!0}catch(i){_e(l,t,i)}else try{Oe.removeChild(l.stateNode),ce=!0}catch(i){_e(l,t,i)}break;case 18:Oe!==null&&(at?(e=Oe,C0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.stateNode),_a(e)):C0(Oe,l.stateNode));break;case 4:n=Oe,a=at,Oe=l.stateNode.containerInfo,at=!0,Ct(e,t,l),Oe=n,at=a;break;case 0:case 11:case 14:case 15:Rl(2,l,t),me||Rl(4,l,t),Ct(e,t,l);break;case 1:me||(Ze(l,t),n=l.stateNode,typeof n.componentWillUnmount=="function"&&qd(l,t,n)),Ct(e,t,l);break;case 21:Ct(e,t,l);break;case 22:me=(n=me)||l.memoizedState!==null,Ct(e,t,l),me=n;break;case 30:Ze(l,t),Ct(e,t,l);break;case 7:me||Ze(l,t),Ct(e,t,l);break;default:Ct(e,t,l)}}function Kd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{_a(e)}catch(l){_e(t,t.return,l)}}}function Jd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{_a(e)}catch(l){_e(t,t.return,l)}}function k1(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Xd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Xd),t;default:throw Error(f(435,e.tag))}}function vu(e,t){var l=k1(e);t.forEach(function(n){if(!l.has(n)){l.add(n);var a=H1.bind(null,e,n);n.then(a,a)}})}function Ie(e,t,l){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a],u=e,c=t,r=c;e:for(;r!==null;){switch(r.tag){case 27:if(Ql(r.type)){Oe=r.stateNode,at=!1;break e}break;case 5:Oe=r.stateNode,at=!1;break e;case 3:case 4:Oe=r.stateNode.containerInfo,at=!0;break e}r=r.return}if(Oe===null)throw Error(f(160));Zd(u,c,i),Oe=null,at=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Fd(t,e,l),t=t.sibling}var Ut=null;function Fd(e,t,l){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(var i=0;i<n.length;i++){var u=n[i];u.ref.impl=u.nextImpl}Ie(t,e,l),Pe(e),a&4&&(Rl(3,e,e.return),Ka(3,e),Rl(5,e,e.return));break;case 1:Ie(t,e,l),Pe(e),a&512&&(me||n===null||Ze(n,n.return)),a&64&&Be&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(l=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=l===null?t:l.concat(t))));break;case 26:if(i=Ut,Ie(t,e,l),Pe(e),a&512&&(me||n===null||Ze(n,n.return)),a&4)if(a=n!==null?n.memoizedState:null,l=e.memoizedState,n===null)if(l===null)if(e.stateNode===null)if(Be)e.stateNode=q0(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,l=e.memoizedProps,a=i.ownerDocument||i;t:switch(t){case"title":n=a.getElementsByTagName("title")[0],(!n||n[ba]||n[Xe]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=a.createElement(t),a.head.insertBefore(n,a.querySelector("head > title"))),Ke(n,t,l),n[Xe]=e,Re(n),t=n;break e;case"link":if(i=lm("link","href",a).get(t+(l.href||""))){for(u=0;u<i.length;u++)if(n=i[u],n.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&n.getAttribute("rel")===(l.rel==null?null:l.rel)&&n.getAttribute("title")===(l.title==null?null:l.title)&&n.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){i.splice(u,1);break t}}n=a.createElement(t),Ke(n,t,l),a.head.appendChild(n);break;case"meta":if(i=lm("meta","content",a).get(t+(l.content||""))){for(u=0;u<i.length;u++)if(n=i[u],n.getAttribute("content")===(l.content==null?null:""+l.content)&&n.getAttribute("name")===(l.name==null?null:l.name)&&n.getAttribute("property")===(l.property==null?null:l.property)&&n.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&n.getAttribute("charset")===(l.charSet==null?null:l.charSet)){i.splice(u,1);break t}}n=a.createElement(t),Ke(n,t,l),a.head.appendChild(n);break;default:throw Error(f(468,t))}n[Xe]=e,Re(n),t=n}e.stateNode=t}else Be||jo(i,e.type,e.stateNode);else e.stateNode=tm(i,l,e.memoizedProps);else a!==l?(a===null?(t=n.stateNode,t===null||me||t.parentNode.removeChild(t)):a.count--,l===null?Be||jo(i,e.type,e.stateNode):tm(i,l,e.memoizedProps)):l===null&&e.stateNode!==null&&wc(e,e.memoizedProps,n.memoizedProps);break;case 27:Ie(t,e,l),Pe(e),a&512&&(me||n===null||Ze(n,n.return)),n!==null&&a&4&&wc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(i=Wt,Wt=!1,Ie(t,e,l),Wt=i,Pe(e),a&512&&(me||n===null||Ze(n,n.return)),e.flags&32){t=e.stateNode;try{wn(t,""),ce=!0}catch(b){_e(e,e.return,b)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,wc(e,t,n!==null?n.memoizedProps:t)),a&1024&&(Lc=!0);break;case 6:if(Ie(t,e,l),Pe(e),a&4){if(e.stateNode===null)throw Error(f(162));t=e.memoizedProps,l=e.stateNode;try{l.nodeValue=t,ce=!0}catch(b){_e(e,e.return,b)}}break;case 3:if(ce=!1,Du=null,i=Ut,Ut=ai(t.containerInfo),Ie(t,e,l),Ut=i,Pe(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{_a(t.containerInfo)}catch(b){_e(e,e.return,b)}Lc&&(Lc=!1,$d(e)),ce=!1;break;case 4:a=Wt,Wt=Be,n=pr(),i=Ut,Ut=ai(e.stateNode.containerInfo),Ie(t,e,l),Pe(e),Ut=i,ce&&Fa&&(yu=!0),ce=n,Wt=a;break;case 12:Ie(t,e,l),Pe(e);break;case 31:Ie(t,e,l),Pe(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,vu(e,t)));break;case 13:Ie(t,e,l),Pe(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Nu=rt()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,vu(e,t)));break;case 22:i=e.memoizedState!==null,u=n!==null&&n.memoizedState!==null;var c=Be,r=me,_=Wt;Be=c||i,Wt=_||i,me=r||u,Ie(t,e,l),me=r,Wt=_,Be=c,Pe(e),a&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||n===null||u||Be||me||(t=u||me,l=Be,n=me,Be=i||Be,me=t,Hl(e,2),Be=l,me=n),!i&&Wt||Gc(e,i)),a&4&&(t=e.updateQueue,t!==null&&(l=t.retryQueue,l!==null&&(t.retryQueue=null,vu(e,l))));break;case 19:Ie(t,e,l),Pe(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,vu(e,t)));break;case 30:a&512&&(me||n===null||Ze(n,n.return)),a=pr(),i=Fa,u=(l&335544064)===l,c=e.memoizedProps,Fa=u&&ol(c.default,c.update)!=="none",Ie(t,e,l),Pe(e),u&&n!==null&&ce&&(e.flags|=4),Fa=i,ce=a;break;case 21:break;case 7:a&512&&(me||n===null||Ze(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=e);default:Ie(t,e,l),Pe(e)}}function Pe(e){var t=e.flags;if(t&2){try{for(var l,n=e.return;n!==null;){if(Dd(n)){l=n;break}n=n.return}n=null;for(var a=e.return;a!==null;){if(Ac(a)){var i=a.stateNode;n===null?n=[i]:n.push(i)}if(Ec(a))break;a=a.return}var u=n;if(l==null)throw Error(f(160));switch(l.tag){case 27:var c=l.stateNode,r=Dc(e);mu(e,r,c,u);break;case 5:var _=l.stateNode;l.flags&32&&(wn(_,""),l.flags&=-33);var b=Dc(e);mu(e,b,_,u);break;case 3:case 4:var S=l.stateNode.containerInfo,h=Dc(e);Cc(e,h,S,u);break;default:throw Error(f(161))}}catch(v){_e(e,e.return,v)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function $d(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;$d(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,pa=!0,t.reset(),pa=!1),e=e.sibling}}function In(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Wd(t,e),t=t.sibling;else Ld(t)}function Wd(e,t){var l=e.alternate;if(l===null)Uc(e,!1);else switch(e.tag){case 3:if(Xc=It=!1,Rd(),In(t,e),!It&&!yu){if(e=Ft,e!==null)for(var n=0;n<e.length;n+=3){l=e[n];var a=e[n+1];H0(l,e[n+2]),l=l.ownerDocument.documentElement,l!==null&&l.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Xc=!0}Ft=null;break;case 5:In(t,e);break;case 4:n=It,It=!1,In(t,e),It&&(yu=!0),It=n;break;case 22:e.memoizedState===null&&(l.memoizedState!==null?Uc(e,!1):In(t,e));break;case 30:n=It,a=Rd(),It=!1,In(t,e),It&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;t=cl(i,u),u=cl(l.memoizedProps,u);var c=ol(i.default,i.update);c==="none"?t=!1:(i=l.memoizedState,l.memoizedState=null,l=e.child,nt=0,t=Yc(e,l,t,u,c,i,!0),nt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ia(e,e.memoizedProps.onUpdate),Ft=a):a!==null&&(a.push.apply(a,Ft),Ft=a),It=(e.flags&32)!==0?!0:n;break;default:In(t,e)}}function Pt(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Gd(e,t.alternate,t),t=t.sibling}function Hl(e,t){for(e=e.child;e!==null;){var l=e,n=t;switch(l.tag){case 0:case 11:case 14:case 15:Rl(4,l,l.return),Hl(l,n);break;case 1:Ze(l,l.return);var a=l.stateNode;typeof a.componentWillUnmount=="function"&&qd(l,l.return,a),Hl(l,n);break;case 27:(n&2)!==0&&$0(l.stateNode,l.type,l.memoizedProps);case 5:Ze(l,l.return),l.tag!==5&&l.tag!==27||Ja(l),Hl(l,n);break;case 6:Ja(l);break;case 26:Ze(l,l.return),a=l.stateNode,l.memoizedState!==null||a===null||me||a.parentNode.removeChild(a),Hl(l,n);break;case 22:l.memoizedState===null&&Hl(l,n);break;case 30:Ze(l,l.return),Hl(l,n);break;case 7:Ze(l,l.return);default:Hl(l,n)}e=e.sibling}}function Rt(e,t,l){for(l=(t.subtreeFlags&8772)!==0?l:l&-2,t=t.child;t!==null;){var n=t.alternate,a=e,i=t,u=i.flags,c=(l&1)!==0;switch(i.tag){case 0:case 11:case 15:Rt(a,i,l),Ka(4,i);break;case 1:if(Rt(a,i,l),n=i,a=n.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(b){_e(n,n.return,b)}if(n=i,a=n.updateQueue,a!==null){var r=n.stateNode;try{var _=a.shared.hiddenCallbacks;if(_!==null)for(a.shared.hiddenCallbacks=null,a=0;a<_.length;a++)vf(_[a],r)}catch(b){_e(n,n.return,b)}}c&&u&64&&Ad(i),Jt(i,i.return);break;case 27:(l&2)!==0&&Cd(i);case 5:i.tag!==5&&i.tag!==27||wd(i),Rt(a,i,l),c&&n===null&&u&4&&qc(i),Jt(i,i.return);break;case 6:wd(i);break;case 26:r=i.stateNode,i.memoizedState!==null||r===null||Be||jo(ai(r.ownerDocument),i.type,r),Rt(a,i,l),c&&n===null&&u&4&&qc(i),Jt(i,i.return);break;case 12:Rt(a,i,l);break;case 31:Rt(a,i,l),c&&u&4&&Kd(a,i);break;case 13:Rt(a,i,l),c&&u&4&&Jd(a,i);break;case 22:i.memoizedState===null&&Rt(a,i,l),Jt(i,i.return);break;case 30:Rt(a,i,l),Jt(i,i.return);break;case 7:Jt(i,i.return);default:Rt(a,i,l)}t=t.sibling}}function Vc(e,t){var l=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==l&&(e!=null&&e.refCount++,l!=null&&Da(l))}function Zc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Da(e))}function jt(e,t,l,n){var a=(l&335544064)===l;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)Id(e,t,l,n),t=t.sibling;else a&&Yd(t)}function Id(e,t,l,n){var a=(l&335544064)===l;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&_u(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:jt(e,t,l,n),i&2048&&Ka(9,t);break;case 1:jt(e,t,l,n);break;case 3:jt(e,t,l,n),a&&Xc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&Da(i)));break;case 12:if(i&2048){jt(e,t,l,n),i=t.stateNode;try{var u=t.memoizedProps,c=u.id,r=u.onPostCommit;typeof r=="function"&&r(c,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(_){_e(t,t.return,_)}}else jt(e,t,l,n);break;case 31:jt(e,t,l,n);break;case 13:jt(e,t,l,n);break;case 23:break;case 22:u=t.stateNode,c=t.alternate,t.memoizedState!==null?(a&&c!==null&&c.memoizedState===null&&_u(c),u._visibility&2?jt(e,t,l,n):$a(e,t)):(a&&c!==null&&c.memoizedState!==null&&_u(t),u._visibility&2?jt(e,t,l,n):(u._visibility|=2,Pn(e,t,l,n,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Vc(c,t);break;case 24:jt(e,t,l,n),i&2048&&Zc(t.alternate,t);break;case 30:a&&(i=t.alternate,i!==null&&($t(i.child,!0),$t(t.child,!0))),jt(e,t,l,n);break;default:jt(e,t,l,n)}}function Pn(e,t,l,n,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,c=l,r=n,_=u.flags;switch(u.tag){case 0:case 11:case 15:Pn(i,u,c,r,a),Ka(8,u);break;case 23:break;case 22:var b=u.stateNode;u.memoizedState!==null?b._visibility&2?Pn(i,u,c,r,a):$a(i,u):(b._visibility|=2,Pn(i,u,c,r,a)),a&&_&2048&&Vc(u.alternate,u);break;case 24:Pn(i,u,c,r,a),a&&_&2048&&Zc(u.alternate,u);break;default:Pn(i,u,c,r,a)}t=t.sibling}}function $a(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var l=e,n=t,a=n.flags;switch(n.tag){case 22:$a(l,n),a&2048&&Vc(n.alternate,n);break;case 24:$a(l,n),a&2048&&Zc(n.alternate,n);break;default:$a(l,n)}t=t.sibling}}var vn=8192;function gn(e,t,l){if(e.subtreeFlags&vn)for(e=e.child;e!==null;)Pd(e,t,l),e=e.sibling}function Pd(e,t,l){switch(e.tag){case 26:gn(e,t,l),e.flags&vn&&(e.memoizedState!==null?qp(l,Ut,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&um(l,e)));break;case 5:gn(e,t,l),e.flags&vn&&(e=e.stateNode,(t&335544128)===t&&um(l,e));break;case 3:case 4:var n=Ut;Ut=ai(e.stateNode.containerInfo),gn(e,t,l),Ut=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=vn,vn=16777216,gn(e,t,l),vn=n):gn(e,t,l));break;case 30:if((e.flags&vn)!==0&&(n=e.memoizedProps.name,n!=null&&n!=="auto")){var a=e.stateNode;a.paired=null,_t===null&&(_t=new Map),_t.set(n,a)}gn(e,t,l);break;default:gn(e,t,l)}}function e0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Wa(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var n=t[l];Ye=n,l0(n,e)}e0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)t0(e),e=e.sibling}function t0(e){switch(e.tag){case 0:case 11:case 15:Wa(e),e.flags&2048&&Rl(9,e,e.return);break;case 3:Wa(e);break;case 12:Wa(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,gu(e)):Wa(e);break;default:Wa(e)}}function gu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var n=t[l];Ye=n,l0(n,e)}e0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Rl(8,t,t.return),gu(t);break;case 22:l=t.stateNode,l._visibility&2&&(l._visibility&=-3,gu(t));break;default:gu(t)}e=e.sibling}}function l0(e,t){for(;Ye!==null;){var l=Ye;switch(l.tag){case 0:case 11:case 15:Rl(8,l,t);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var n=l.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Da(l.memoizedState.cache)}if(n=l.child,n!==null)n.return=l,Ye=n;else e:for(l=e;Ye!==null;){n=Ye;var a=n.sibling,i=n.return;if(Vd(n),n===l){Ye=null;break e}if(a!==null){a.return=i,Ye=a;break e}Ye=i}}}var M1={getCacheForType:function(e){var t=Ge(Ae),l=t.data.get(e);return l===void 0&&(l=e(),t.data.set(e,l)),l},cacheSignal:function(){return Ge(Ae).controller.signal}},z1=typeof WeakMap=="function"?WeakMap:Map,fe=0,be=null,ee=null,le=0,pe=0,yt=null,Bl=!1,ea=!1,Kc=!1,xl=0,ze=0,Yl=0,bn=0,bu=0,xt=0,ta=0,Ia=null,it=null,Jc=!1,Nu=0,n0=0,Tu=1/0,Su=null,Ll=null,ke=0,Ht=null,Nn=null,el=0,Fc=0,$c=null,a0=null,la=null,na=null,aa=null,Pa=0,Ou=null;function vt(){return(fe&2)!==0&&le!==0?le&-le:U.T!==null?uo():ur()}function i0(){if(xt===0)if((le&536870912)===0||I){var e=vi;vi<<=1,(vi&3932160)===0&&(vi=262144),xt=e}else xt=536870912;return e=Qe.current,e!==null&&(e.flags|=32),xt}function ia(e,t){if(t!=null){var l=e.stateNode,n=l.ref;n===null&&(n=l.ref=B0(cl(e.memoizedProps,l))),na===null&&(na=[]),na.push(t.bind(null,n))}}function ut(e,t,l){(e===be&&(pe===2||pe===9)||e.cancelPendingCommit!==null)&&(ua(e,0),Xl(e,le,xt,!1)),ga(e,l),((fe&2)===0||e!==be)&&(e===be&&((fe&2)===0&&(bn|=l),ze===4&&Xl(e,le,xt,!1)),tl(e))}function u0(e,t,l){if((fe&6)!==0)throw Error(f(327));var n=!l&&(t&127)===0&&(t&e.expiredLanes)===0||va(e,t),a=n?A1(e,t):Ic(e,t,!0),i=n;do{if(a===0){ea&&!n&&Xl(e,t,0,!1);break}else{if(l=e.current.alternate,i&&!j1(l)){a=Ic(e,t,!1),i=!1;continue}if(a===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var c=e;a=Ia;var r=c.current.memoizedState.isDehydrated;if(r&&(ua(c,u).flags|=256),u=Ic(c,u,!1),u!==2&&u!==6){if(Kc&&!r){c.errorRecoveryDisabledLanes|=i,bn|=i,a=4;break e}i=it,it=a,i!==null&&(it===null?it=i:it.push.apply(it,i))}a=u}if(i=!1,a!==2)continue}}if(a===1){ua(e,0),Xl(e,t,0,!0);break}e:{switch(n=e,i=a,i){case 0:case 1:throw Error(f(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Xl(n,t,xt,!Bl);break e;case 2:it=null;break;case 3:case 5:break;default:throw Error(f(329))}if((t&62914560)===t&&(a=Nu+300-rt(),10<a)){if(Xl(n,t,xt,!Bl),bi(n,0,!0)!==0)break e;el=t,n.timeoutHandle=xo(s0.bind(null,n,l,it,Su,Jc,t,xt,bn,ta,Bl,i,"Throttled",-0,0),a);break e}s0(n,l,it,Su,Jc,t,xt,bn,ta,Bl,i,null,-0,0)}}break}while(!0);tl(e)}function s0(e,t,l,n,a,i,u,c,r,_,b,S,h,v){e.timeoutHandle=-1;var z=t.subtreeFlags,D=(i&335544064)===i;if(S=null,(D||z&8192||(z&16785408)===16785408)&&(S={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vt},_t=null,Pd(t,i,S),D&&(z=S,D=e.containerInfo,D=(D.nodeType===9?D:D.ownerDocument).__reactViewTransition,D!=null&&(z.count++,z.waitingForViewTransition=!0,z=si.bind(z),D.finished.then(z,z))),z=(i&62914560)===i?Nu-rt():(i&4194048)===i?n0-rt():0,z=wp(S,z),z!==null)){el=i,e.cancelPendingCommit=z(p0.bind(null,e,t,i,l,n,a,u,c,r,_,b,S,null,h,v)),Xl(e,i,u,!_);return}p0(e,t,i,l,n,a,u,c,r,_,b,S)}function j1(e){for(var t=e;;){var l=t.tag;if((l===0||l===11||l===15)&&t.flags&16384&&(l=t.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var n=0;n<l.length;n++){var a=l[n],i=a.getSnapshot;a=a.value;try{if(!ht(i(),a))return!1}catch{return!1}}if(l=t.child,t.subtreeFlags&16384&&l!==null)l.return=t,t=l;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Xl(e,t,l,n){t=tr(e,t),t&=~bu,t&=~bn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var a=t;0<a;){var i=31-dt(a),u=1<<i;n[i]=-1,a&=~u}l!==0&&nr(e,l,t)}function ku(){return(fe&6)===0?(ei(0),!1):!0}function Wc(){if(ee!==null){if(pe===0)var e=ee.return;else e=ee,dl=on=null,ic(e),Zn=null,Ra=0,e=ee;for(;e!==null;)Ed(e.alternate,e),e=e.return;ee=null}}function ua(e,t){var l=e.timeoutHandle;return l!==-1&&(e.timeoutHandle=-1,P1(l)),l=e.cancelPendingCommit,l!==null&&(e.cancelPendingCommit=null,l()),el=0,Wc(),be=e,ee=l=rl(e.current,null),le=t,pe=0,yt=null,Bl=!1,ea=va(e,t),Kc=!1,ta=xt=bu=bn=Yl=ze=0,it=Ia=null,Jc=!1,xl=tr(e,t),Di(),l}function c0(e,t){F=null,U.H=iu,t===Vn||t===Vi?(t=pf(),pe=3):t===Zs?(t=pf(),pe=4):pe=t===gc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,yt=t,ee===null&&(ze=1,uu(e,Ot(t,e.current)))}function o0(){var e=Qe.current;return e===null?!0:(le&4194048)===le?Fe===null:(le&62914560)===le||(le&536870912)!==0?e===Fe:!1}function r0(){var e=U.H;return U.H=iu,e===null?iu:e}function f0(){var e=U.A;return U.A=M1,e}function Mu(){ze=4,Bl||(le&4194048)!==le&&Qe.current!==null||(ea=!0),(Yl&134217727)===0&&(bn&134217727)===0||be===null||Xl(be,le,xt,!1)}function Ic(e,t,l){var n=fe;fe|=2;var a=r0(),i=f0();(be!==e||le!==t)&&(Su=null,ua(e,t)),t=!1;var u=ze;e:do try{if(pe!==0&&ee!==null){var c=ee,r=yt;switch(pe){case 8:Wc(),u=6;break e;case 3:case 2:case 9:case 6:Qe.current===null&&(t=!0);var _=pe;if(pe=0,yt=null,sa(e,c,r,_),l&&ea){u=0;break e}break;default:_=pe,pe=0,yt=null,sa(e,c,r,_)}}E1(),u=ze;break}catch(b){c0(e,b)}while(!0);return t&&e.shellSuspendCounter++,dl=on=null,fe=n,U.H=a,U.A=i,ee===null&&(be=null,le=0,Di()),u}function E1(){for(;ee!==null;)d0(ee)}function A1(e,t){var l=fe;fe|=2;var n=r0(),a=f0();be!==e||le!==t?(Su=null,Tu=rt()+500,ua(e,t)):ea=va(e,t);e:do try{if(pe!==0&&ee!==null){t=ee;var i=yt;t:switch(pe){case 1:pe=0,yt=null,sa(e,t,i,1);break;case 2:case 9:if(mf(i)){pe=0,yt=null,m0(t);break}t=function(){pe!==2&&pe!==9||be!==e||(pe=7),tl(e)},i.then(t,t);break e;case 3:pe=7;break e;case 4:pe=5;break e;case 7:mf(i)?(pe=0,yt=null,m0(t)):(pe=0,yt=null,sa(e,t,i,7));break;case 5:var u=null;switch(ee.tag){case 26:u=ee.memoizedState;case 5:case 27:var c=ee;if(u?am(u):c.stateNode.complete){pe=0,yt=null;var r=c.sibling;if(r!==null)ee=r;else{var _=c.return;_!==null?(ee=_,zu(_)):ee=null}break t}}pe=0,yt=null,sa(e,t,i,5);break;case 6:pe=0,yt=null,sa(e,t,i,6);break;case 8:Wc(),ze=6;break e;default:throw Error(f(462))}}q1();break}catch(b){c0(e,b)}while(!0);return dl=on=null,U.H=n,U.A=a,fe=l,ee!==null?0:(be=null,le=0,Di(),ze)}function q1(){for(;ee!==null&&!Fm();)d0(ee)}function d0(e){var t=zd(e.alternate,e,xl);e.memoizedProps=e.pendingProps,t===null?zu(e):ee=t}function m0(e){var t=e,l=t.alternate;switch(t.tag){case 15:case 0:t=bd(l,t,t.pendingProps,t.type,void 0,le);break;case 11:t=bd(l,t,t.pendingProps,t.type.render,t.ref,le);break;case 5:ic(t);var n=t;n===He&&(I?(Yi(n),n.tag===5&&n.stateNode!=null&&(Te=n.stateNode)):(Yi(n),I=!0));default:Ed(l,t),t=ee=tf(t,xl),t=zd(l,t,xl)}e.memoizedProps=e.pendingProps,t===null?zu(e):ee=t}function sa(e,t,l,n){dl=on=null,ic(t),Zn=null,Ra=0;var a=t.return;try{if(v1(e,a,t,l,le)){ze=1,uu(e,Ot(l,e.current)),ee=null;return}}catch(i){if(a!==null)throw ee=a,i;ze=1,uu(e,Ot(l,e.current)),ee=null;return}t.flags&32768?(I||n===1?e=!0:ea||(le&536870912)!==0?e=!1:(Bl=e=!0,(n===2||n===9||n===3||n===6)&&(n=Qe.current,n!==null&&n.tag===13&&(n.flags|=16384))),h0(t,e)):zu(t)}function zu(e){var t=e;do{if((t.flags&32768)!==0){h0(t,Bl);return}e=t.return;var l=T1(t.alternate,t,xl);if(l!==null){ee=l;return}if(t=t.sibling,t!==null){ee=t;return}ee=t=e}while(t!==null);ze===0&&(ze=5)}function h0(e,t){do{var l=S1(e.alternate,e);if(l!==null){l.flags&=32767,ee=l;return}if(l=e.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!t&&(e=e.sibling,e!==null)){ee=e;return}ee=e=l}while(e!==null);ze=6,ee=null}function p0(e,t,l,n,a,i,u,c,r,_,b,S){e.cancelPendingCommit=null;do ju();while(ke!==0);if((fe&6)!==0)throw Error(f(327));if(t!==null){if(t===e.current)throw Error(f(177));e===be&&(ee=be=null,le=0),Nn=t,Ht=e,el=l,$c=a,a0=n,w1(e,t,l,u,c,r,S)}}function w1(e,t,l,n,a,i,u){var c=t.lanes|t.childLanes;if(Fc=c,c|=ws,ih(e,l,c,n,a,i),na=null,(l&335544064)===l?(aa=s1(e),n=10262):(aa=null,n=10256),(t.subtreeFlags&n)!==0||(t.flags&n)!==0?(e.callbackNode=null,e.callbackPriority=0,B1(yi,function(){return lo(),null})):(e.callbackNode=null,e.callbackPriority=0),hu=!1,n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=U.T,U.T=null,a=K.p,K.p=2,i=fe,fe|=4;try{O1(e,t,l)}finally{fe=i,K.p=a,U.T=n}}ke=1,hu?la=ip(u,e.containerInfo,aa,Pc,eo,C1,to,lo,D1):(Pc(),eo(),to())}function D1(e){if(ke!==0){var t=Ht.onRecoverableError;t(e,{componentStack:null})}}function C1(){ke===3&&(ke=0,Wd(Nn,Ht),ke=4)}function Pc(){if(ke===1){ke=0;var e=Ht,t=Nn,l=el,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=U.T,U.T=null;var a=K.p;K.p=2;var i=fe;fe|=4;try{Fa=yu=!1,Fd(t,e,l),l=po;var u=Vr(e.containerInfo),c=l.focusedElem,r=l.selectionRange;if(u!==c&&c&&c.ownerDocument&&Qr(c.ownerDocument.documentElement,c)){if(r!==null&&zs(c)){var _=r.start,b=r.end;if(b===void 0&&(b=_),"selectionStart"in c)c.selectionStart=_,c.selectionEnd=Math.min(b,c.value.length);else{var S=c.ownerDocument||document,h=S&&S.defaultView||window;if(h.getSelection){var v=h.getSelection(),z=c.textContent.length,D=Math.min(r.start,z),$=r.end===void 0?D:Math.min(r.end,z);!v.extend&&D>$&&(u=$,$=D,D=u);var p=Gr(c,D),d=Gr(c,$);if(p&&d&&(v.rangeCount!==1||v.anchorNode!==p.node||v.anchorOffset!==p.offset||v.focusNode!==d.node||v.focusOffset!==d.offset)){var x=S.createRange();x.setStart(p.node,p.offset),v.removeAllRanges(),D>$?(v.addRange(x),v.extend(d.node,d.offset)):(x.setEnd(d.node,d.offset),v.addRange(x))}}}}for(S=[],v=c;v=v.parentNode;)v.nodeType===1&&S.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<S.length;c++){var T=S[c];T.element.scrollLeft=T.left,T.element.scrollTop=T.top}}pa=!!ho,po=ho=null}finally{fe=i,K.p=a,U.T=n}}e.current=t,ke=2}}function eo(){if(ke===2){ke=0;var e=Ht,t=Nn,l=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||l){l=U.T,U.T=null;var n=K.p;K.p=2;var a=fe;fe|=4;try{Gd(e,t.alternate,t)}finally{fe=a,K.p=n,U.T=l}}ke=3}}function to(){if(ke===4||ke===3){ke=0;var e=la;la=null,$m();var t=Ht,l=Nn,n=el,a=a0,i=(n&335544064)===n?10262:10256;if((l.subtreeFlags&i)!==0||(l.flags&i)!==0?ke=5:(ke=0,Nn=Ht=null,_0(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(Ll=null),rs(n),l=l.stateNode,ft&&typeof ft.onCommitFiberRoot=="function")try{ft.onCommitFiberRoot(xa,l,void 0,(l.current.flags&128)===128)}catch{}if(a!==null){l=U.T,i=K.p,K.p=2,U.T=null;try{for(var u=t.onRecoverableError,c=0;c<a.length;c++){var r=a[c];u(r.value,{componentStack:r.stack})}}finally{U.T=l,K.p=i}}if(a=na,u=aa,aa=null,a!==null&&(na=null,u===null&&(u=[]),e!==null))for(r=0;r<a.length;r++)l=(0,a[r])(u),l!==void 0&&e.finished.finally(l);(el&3)!==0&&ju(),tl(t),i=t.pendingLanes,(n&261930)!==0&&(i&42)!==0?t===Ou?Pa++:(Pa=0,Ou=t):(Pa=0,Ou=null),ei(0)}}function _0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Da(t)))}function ju(){return la!==null&&(la.skipTransition(),la=null),Pc(),eo(),to(),lo()}function lo(){if(ke!==5)return!1;var e=Ht,t=Fc;Fc=0;var l=rs(el),n=U.T,a=K.p;try{K.p=32>l?32:l,U.T=null,l=$c,$c=null;var i=Ht,u=el;if(ke=0,Nn=Ht=null,el=0,(fe&6)!==0)throw Error(f(331));var c=fe;if(fe|=4,t0(i.current),Id(i,i.current,u,l),fe=c,ei(0,!1),ft&&typeof ft.onPostCommitFiberRoot=="function")try{ft.onPostCommitFiberRoot(xa,i)}catch{}return!0}finally{K.p=a,U.T=n,_0(e,t)}}function y0(e,t,l){t=Ot(l,t),t=vc(e.stateNode,t,2),e=wl(e,t,2),e!==null&&(ga(e,2),tl(e))}function _e(e,t,l){if(e.tag===3)y0(e,e,l);else for(;t!==null;){if(t.tag===3){y0(t,e,l);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ll===null||!Ll.has(n))){e=Ot(l,e),l=md(2),n=wl(t,l,2),n!==null&&(hd(l,n,t,e),ga(n,2),tl(n));break}}t=t.return}}function no(e,t,l){var n=e.pingCache;if(n===null){n=e.pingCache=new z1;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(l)||(Kc=!0,a.add(l),e=U1.bind(null,e,t,l),t.then(e,e))}function U1(e,t,l){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&l,e.warmLanes&=~l,be===e&&(le&l)===l&&((ze===4||ze===3&&(le&62914560)===le&&300>rt()-Nu)&&(fe&2)===0?ua(e,0):bu|=l,ta===le&&(ta=0)),tl(e)}function x0(e,t){t===0&&(t=lr()),e=un(e,t),e!==null&&(ga(e,t),tl(e))}function R1(e){var t=e.memoizedState,l=0;t!==null&&(l=t.retryLane),x0(e,l)}function H1(e,t){var l=0;switch(e.tag){case 31:case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(l=a.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(f(314))}n!==null&&n.delete(t),x0(e,l)}function B1(e,t){return us(e,t)}var ca=null,oa=null,ao=!1,Eu=!1,io=!1,Gl=0;function tl(e){e!==oa&&e.next===null&&(oa===null?ca=oa=e:oa=oa.next=e),Eu=!0,ao||(ao=!0,L1())}function ei(e,t){if(!io&&Eu){io=!0;do for(var l=!1,n=ca;n!==null;){if(e!==0){var a=n.pendingLanes;if(a===0)var i=0;else{var u=n.suspendedLanes,c=n.pingedLanes;i=(1<<31-dt(42|e)+1)-1,i&=a&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(l=!0,N0(n,i))}else i=le,i=bi(n,n===be?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||va(n,i)||(l=!0,N0(n,i));n=n.next}while(l);io=!1}}function Y1(){v0()}function v0(){Eu=ao=!1;var e=0;Gl!==0&&I1()&&(e=Gl);for(var t=rt(),l=null,n=ca;n!==null;){var a=n.next,i=g0(n,t);i===0?(n.next=null,l===null?ca=a:l.next=a,a===null&&(oa=l)):(l=n,(e!==0||(i&3)!==0)&&(Eu=!0)),n=a}ke!==0&&ke!==5||ei(e),Gl!==0&&(Gl=0)}function g0(e,t){for(var l=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-dt(i),c=1<<u,r=a[u];r===-1?((c&l)===0||(c&n)!==0)&&(a[u]=ah(c,t)):r<=t&&(e.expiredLanes|=c),i&=~c}if(t=be,l=le,l=bi(e,e===t?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,l===0||e===t&&(pe===2||pe===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&ss(n),e.callbackNode=null,e.callbackPriority=0;if((l&3)===0||va(e,l)){if(t=l&-l,t===e.callbackPriority)return t;switch(n!==null&&ss(n),rs(l)){case 2:case 8:l=Po;break;case 32:l=yi;break;case 268435456:l=er;break;default:l=yi}return n=b0.bind(null,e),l=us(l,n),e.callbackPriority=t,e.callbackNode=l,t}return n!==null&&n!==null&&ss(n),e.callbackPriority=2,e.callbackNode=null,2}function b0(e,t){if(ke!==0&&ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var l=e.callbackNode;if(ju()&&e.callbackNode!==l)return null;var n=le;return n=bi(e,e===be?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(u0(e,n,t),g0(e,rt()),e.callbackNode!=null&&e.callbackNode===l?b0.bind(null,e):null)}function N0(e,t){if(ju())return null;u0(e,t,!0)}function L1(){ep(function(){(fe&6)!==0?us(Io,Y1):v0()})}function uo(){if(Gl===0){var e=dn;e===0&&(e=xi,xi<<=1,(xi&261888)===0&&(xi=256)),Gl=e}return Gl}function T0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ki(e)}function X1(e,t,l,n,a){if(t==="submit"&&l&&l.stateNode===a){var i=T0((a[tt]||null).action),u=n.submitter;u&&(t=(t=u[tt]||null)?T0(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var c=new Ei("action","action",null,n,a);e.push({event:c,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Gl!==0){var r=new FormData(a,u);hc(l,{pending:!0,data:r,method:a.method,action:i},null,r)}}else typeof i=="function"&&(c.preventDefault(),r=new FormData(a,u),hc(l,{pending:!0,data:r,method:a.method,action:i},i,r))},currentTarget:a}]})}}for(var so=0;so<qs.length;so++){var co=qs[so],G1=co.toLowerCase(),Q1=co[0].toUpperCase()+co.slice(1);Dt(G1,"on"+Q1)}Dt(Jr,"onAnimationEnd"),Dt(Fr,"onAnimationIteration"),Dt($r,"onAnimationStart"),Dt("dblclick","onDoubleClick"),Dt("focusin","onFocus"),Dt("focusout","onBlur"),Dt(Ph,"onTransitionRun"),Dt(e1,"onTransitionStart"),Dt(t1,"onTransitionCancel"),Dt(Wr,"onTransitionEnd"),An("onMouseEnter",["mouseout","mouseover"]),An("onMouseLeave",["mouseout","mouseover"]),An("onPointerEnter",["pointerout","pointerover"]),An("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ti="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),V1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ti));function S0(e,t){t=(t&4)!==0;for(var l=0;l<e.length;l++){var n=e[l],a=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var u=n.length-1;0<=u;u--){var c=n[u],r=c.instance,_=c.currentTarget;if(c=c.listener,r!==i&&a.isPropagationStopped())break e;i=c,a.currentTarget=_;try{i(a)}catch(b){wi(b)}a.currentTarget=null,i=r}else for(u=0;u<n.length;u++){if(c=n[u],r=c.instance,_=c.currentTarget,c=c.listener,r!==i&&a.isPropagationStopped())break e;i=c,a.currentTarget=_;try{i(a)}catch(b){wi(b)}a.currentTarget=null,i=r}}}}function te(e,t){var l=t[cr];l===void 0&&(l=t[cr]=new Set);var n=e+"__bubble";l.has(n)||(O0(t,e,2,!1),l.add(n))}function oo(e,t,l){var n=0;t&&(n|=4),O0(l,e,n,t)}var Au="_reactListening"+Math.random().toString(36).slice(2);function ro(e){if(!e[Au]){e[Au]=!0,fr.forEach(function(l){l!=="selectionchange"&&(V1.has(l)||oo(l,!1,e),oo(l,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Au]||(t[Au]=!0,oo("selectionchange",!1,t))}}function O0(e,t,l,n){switch(hm(t)){case 2:var a=Rp;break;case 8:a=Hp;break;default:a=Ao}l=a.bind(null,t,l,e),a=void 0,!xs||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,l,{capture:!0,passive:a}):e.addEventListener(t,l,!0):a!==void 0?e.addEventListener(t,l,{passive:a}):e.addEventListener(t,l,!1)}function fo(e,t,l,n,a){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var c=n.stateNode.containerInfo;if(c===a)break;if(u===4)for(u=n.return;u!==null;){var r=u.tag;if((r===3||r===4)&&u.stateNode.containerInfo===a)return;u=u.return}for(;c!==null;){if(u=tn(c),u===null)return;if(r=u.tag,r===5||r===6||r===26||r===27){n=i=u;continue e}c=c.parentNode}}n=n.return}Sr(function(){var _=i,b=_s(l),S=[];e:{var h=Ir.get(e);if(h!==void 0){var v=Ei,z=e;switch(e){case"keypress":if(zi(l)===0)break e;case"keydown":case"keyup":v=jh;break;case"focusin":z="focus",v=Ns;break;case"focusout":z="blur",v=Ns;break;case"beforeblur":case"afterblur":v=Ns;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=Mr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=yh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=Dh;break;case Jr:case Fr:case $r:v=gh;break;case Wr:v=Uh;break;case"scroll":case"scrollend":v=ph;break;case"wheel":v=Hh;break;case"copy":case"cut":case"paste":v=Nh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=jr;break;case"submit":v=qh;break;case"toggle":case"beforetoggle":v=Yh}var D=(t&4)!==0,$=!D&&(e==="scroll"||e==="scrollend"),p=D?h!==null?h+"Capture":null:h;D=[];for(var d=_,x;d!==null;){var T=d;if(x=T.stateNode,T=T.tag,T!==5&&T!==26&&T!==27||x===null||p===null||(T=Ta(d,p),T!=null&&D.push(li(d,T,x))),$)break;d=d.return}0<D.length&&(h=new v(h,z,null,l,b),S.push({event:h,listeners:D}))}}if((t&7)===0){e:{if(v=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",v&&l!==ps&&(z=l.relatedTarget||l.fromElement)&&(tn(z)||z[zn]))break e;(h||v)&&(z=b.window===b?b:(v=b.ownerDocument)?v.defaultView||v.parentWindow:window,h?(v=l.relatedTarget||l.toElement,h=_,v=v?tn(v):null,v!==null&&($=M(v),D=v.tag,v!==$||D!==5&&D!==27&&D!==6)&&(v=null)):(h=null,v=_),h!==v&&(D=Mr,T="onMouseLeave",p="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(D=jr,T="onPointerLeave",p="onPointerEnter",d="pointer"),$=h==null?z:Na(h),x=v==null?z:Na(v),z=new D(T,d+"leave",h,l,b),z.target=$,z.relatedTarget=x,T=null,tn(b)===_&&(D=new D(p,d+"enter",v,l,b),D.target=x,D.relatedTarget=$,T=D),$=T,D=h&&v?ct(h,v,Z1):null,h!==null&&k0(S,z,h,D,!1),v!==null&&$!==null&&k0(S,$,v,D,!0)))}e:{if(h=_?Na(_):window,v=h.nodeName&&h.nodeName.toLowerCase(),v==="select"||v==="input"&&h.type==="file")var q=Rr;else if(Cr(h))if(Hr)q=$h;else{q=Jh;var ne=Kh}else v=h.nodeName,!v||v.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?_&&hs(_.elementType)&&(q=Rr):q=Fh;if(q&&(q=q(e,_))){Ur(S,q,l,b);break e}ne&&ne(e,h,_)}switch(ne=_?Na(_):window,e){case"focusin":(Cr(ne)||ne.contentEditable==="true")&&(Rn=ne,js=_,Aa=null);break;case"focusout":Aa=js=Rn=null;break;case"mousedown":Es=!0;break;case"contextmenu":case"mouseup":case"dragend":Es=!1,Zr(S,l,b);break;case"selectionchange":if(Ih)break;case"keydown":case"keyup":Zr(S,l,b)}var R;if(Ss)e:{switch(e){case"compositionstart":var X="onCompositionStart";break e;case"compositionend":X="onCompositionEnd";break e;case"compositionupdate":X="onCompositionUpdate";break e}X=void 0}else Un?wr(e,l)&&(X="onCompositionEnd"):e==="keydown"&&l.keyCode===229&&(X="onCompositionStart");X&&(Er&&l.locale!=="ko"&&(Un||X!=="onCompositionStart"?X==="onCompositionEnd"&&Un&&(R=Or()):(Sl=b,vs="value"in Sl?Sl.value:Sl.textContent,Un=!0)),ne=qu(_,X),0<ne.length&&(X=new zr(X,e,null,l,b),S.push({event:X,listeners:ne}),R?X.data=R:(R=Dr(l),R!==null&&(X.data=R)))),(R=Xh?Gh(e,l):Qh(e,l))&&(X=qu(_,"onBeforeInput"),0<X.length&&(ne=new zr("onBeforeInput","beforeinput",null,l,b),S.push({event:ne,listeners:X}),ne.data=R)),X1(S,e,_,l,b)}S0(S,t)})}function li(e,t,l){return{instance:e,listener:t,currentTarget:l}}function qu(e,t){for(var l=t+"Capture",n=[];e!==null;){var a=e,i=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||i===null||(a=Ta(e,l),a!=null&&n.unshift(li(e,a,i)),a=Ta(e,t),a!=null&&n.push(li(e,a,i))),e.tag===3)return n;e=e.return}return[]}function Z1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function k0(e,t,l,n,a){for(var i=t._reactName,u=[];l!==null&&l!==n;){var c=l,r=c.alternate,_=c.stateNode;if(c=c.tag,r!==null&&r===n)break;c!==5&&c!==26&&c!==27||_===null||(r=_,a?(_=Ta(l,i),_!=null&&u.unshift(li(l,_,r))):a||(_=Ta(l,i),_!=null&&u.push(li(l,_,r)))),l=l.return}u.length!==0&&e.push({event:t,listeners:u})}var K1=/\r\n?/g,J1=/\u0000|\uFFFD/g;function M0(e){return(typeof e=="string"?e:""+e).replace(K1,`
`).replace(J1,"")}function z0(e,t){return t=M0(t),M0(e)===t}function ye(e,t,l,n,a,i){switch(l){case"children":if(typeof n=="string")t==="body"||t==="textarea"&&n===""||wn(e,n);else if(typeof n=="number"||typeof n=="bigint")t!=="body"&&wn(e,""+n);else return;break;case"className":Oi(e,"class",n);break;case"tabIndex":Oi(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Oi(e,l,n);break;case"style":Nr(e,n,i);return;case"data":if(t!=="object"){Oi(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||l!=="href")){e.removeAttribute(l);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(l);break}n=ki(n),e.setAttribute(l,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(l==="formAction"?(t!=="input"&&ye(e,t,"name",a.name,a,null),ye(e,t,"formEncType",a.formEncType,a,null),ye(e,t,"formMethod",a.formMethod,a,null),ye(e,t,"formTarget",a.formTarget,a,null)):(ye(e,t,"encType",a.encType,a,null),ye(e,t,"method",a.method,a,null),ye(e,t,"target",a.target,a,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(l);break}n=ki(n),e.setAttribute(l,n);break;case"onClick":n!=null&&(e.onclick=Vt);return;case"onScroll":n!=null&&te("scroll",e);return;case"onScrollEnd":n!=null&&te("scrollend",e);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(f(61));if(l=n.__html,l!=null){if(a.children!=null)throw Error(f(60));(i!=null?i.__html:void 0)!==l&&(e.innerHTML=l)}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}l=ki(n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(l,n):e.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(l,""):e.removeAttribute(l);break;case"capture":case"download":n===!0?e.setAttribute(l,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(l,n):e.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(l,n):e.removeAttribute(l);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(l):e.setAttribute(l,n);break;case"popover":te("beforetoggle",e),te("toggle",e),Si(e,"popover",n);break;case"xlinkActuate":ul(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ul(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ul(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ul(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ul(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ul(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ul(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ul(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ul(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Si(e,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")l=mh.get(l)||l,Si(e,l,n);else return}ce=!0}function mo(e,t,l,n,a,i){switch(l){case"style":Nr(e,n,i);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(f(61));if(l=n.__html,l!=null){if(a.children!=null)throw Error(f(60));(i!=null?i.__html:void 0)!==l&&(e.innerHTML=l)}}break;case"children":if(typeof n=="string")wn(e,n);else if(typeof n=="number"||typeof n=="bigint")wn(e,""+n);else return;break;case"onScroll":n!=null&&te("scroll",e);return;case"onScrollEnd":n!=null&&te("scrollend",e);return;case"onClick":n!=null&&(e.onclick=Vt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!dr.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(a=l.endsWith("Capture"),i=l.slice(2,a?l.length-7:void 0),t=e[tt]||null,t=t!=null?t[l]:null,typeof t=="function"&&e.removeEventListener(i,t,a),typeof n=="function")){typeof t!="function"&&t!==null&&(l in e?e[l]=null:e.hasAttribute(l)&&e.removeAttribute(l)),e.addEventListener(i,n,a);break e}ce=!0,l in e?e[l]=n:n===!0?e.setAttribute(l,""):Si(e,l,n)}return}ce=!0}function Ke(e,t,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":te("error",e),te("load",e);var n=!1,a=!1,i;for(i in l)if(l.hasOwnProperty(i)){var u=l[i];if(u!=null)switch(i){case"src":n=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(f(137,t));default:ye(e,t,i,u,l,null)}}a&&ye(e,t,"srcSet",l.srcSet,l,null),n&&ye(e,t,"src",l.src,l,null);return;case"input":te("invalid",e);var c=i=u=a=null,r=null,_=null;for(n in l)if(l.hasOwnProperty(n)){var b=l[n];if(b!=null)switch(n){case"name":a=b;break;case"type":u=b;break;case"checked":r=b;break;case"defaultChecked":_=b;break;case"value":i=b;break;case"defaultValue":c=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(f(137,t));break;default:ye(e,t,n,b,l,null)}}xr(e,i,c,r,_,u,a,!1);return;case"select":te("invalid",e),n=u=i=null;for(a in l)if(l.hasOwnProperty(a)&&(c=l[a],c!=null))switch(a){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":n=c;default:ye(e,t,a,c,l,null)}t=i,l=u,e.multiple=!!n,t!=null?qn(e,!!n,t,!1):l!=null&&qn(e,!!n,l,!0);return;case"textarea":te("invalid",e),i=a=n=null;for(u in l)if(l.hasOwnProperty(u)&&(c=l[u],c!=null))switch(u){case"value":n=c;break;case"defaultValue":a=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(f(91));break;default:ye(e,t,u,c,l,null)}gr(e,n,a,i);return;case"option":for(r in l)if(l.hasOwnProperty(r)&&(n=l[r],n!=null))switch(r){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:ye(e,t,r,n,l,null)}return;case"dialog":te("beforetoggle",e),te("toggle",e),te("cancel",e),te("close",e);break;case"iframe":case"object":te("load",e);break;case"video":case"audio":for(n=0;n<ti.length;n++)te(ti[n],e);break;case"image":te("error",e),te("load",e);break;case"details":te("toggle",e);break;case"embed":case"source":case"link":te("error",e),te("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(_ in l)if(l.hasOwnProperty(_)&&(n=l[_],n!=null))switch(_){case"children":case"dangerouslySetInnerHTML":throw Error(f(137,t));default:ye(e,t,_,n,l,null)}return;default:if(hs(t)){for(b in l)l.hasOwnProperty(b)&&(n=l[b],n!==void 0&&mo(e,t,b,n,l,void 0));return}}for(c in l)l.hasOwnProperty(c)&&(n=l[c],n!=null&&ye(e,t,c,n,l,null))}var F1={};function $1(e,t,l,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,i=null,u=null,c=null,r=null,_=null,b=null;for(v in l){var S=l[v];if(l.hasOwnProperty(v)&&S!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":r=S;default:n.hasOwnProperty(v)||ye(e,t,v,null,n,S)}}for(var h in n){var v=n[h];if(S=l[h],n.hasOwnProperty(h)&&(v!=null||S!=null))switch(h){case"type":v!==S&&(ce=!0),i=v;break;case"name":v!==S&&(ce=!0),a=v;break;case"checked":v!==S&&(ce=!0),_=v;break;case"defaultChecked":v!==S&&(ce=!0),b=v;break;case"value":v!==S&&(ce=!0),u=v;break;case"defaultValue":v!==S&&(ce=!0),c=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(f(137,t));break;default:v!==S&&ye(e,t,h,v,n,S)}}ds(e,u,c,r,_,b,i,a);return;case"select":v=u=c=h=null;for(i in l)if(r=l[i],l.hasOwnProperty(i)&&r!=null)switch(i){case"value":break;case"multiple":v=r;default:n.hasOwnProperty(i)||ye(e,t,i,null,n,r)}for(a in n)if(i=n[a],r=l[a],n.hasOwnProperty(a)&&(i!=null||r!=null))switch(a){case"value":i!==r&&(ce=!0),h=i;break;case"defaultValue":i!==r&&(ce=!0),c=i;break;case"multiple":i!==r&&(ce=!0),u=i;default:i!==r&&ye(e,t,a,i,n,r)}t=c,l=u,n=v,h!=null?qn(e,!!l,h,!1):!!n!=!!l&&(t!=null?qn(e,!!l,t,!0):qn(e,!!l,l?[]:"",!1));return;case"textarea":v=h=null;for(c in l)if(a=l[c],l.hasOwnProperty(c)&&a!=null&&!n.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:ye(e,t,c,null,n,a)}for(u in n)if(a=n[u],i=l[u],n.hasOwnProperty(u)&&(a!=null||i!=null))switch(u){case"value":a!==i&&(ce=!0),h=a;break;case"defaultValue":a!==i&&(ce=!0),v=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(f(91));break;default:a!==i&&ye(e,t,u,a,n,i)}vr(e,h,v);return;case"option":for(var z in l)if(h=l[z],l.hasOwnProperty(z)&&h!=null&&!n.hasOwnProperty(z))switch(z){case"selected":e.selected=!1;break;default:ye(e,t,z,null,n,h)}for(r in n)if(h=n[r],v=l[r],n.hasOwnProperty(r)&&h!==v&&(h!=null||v!=null))switch(r){case"selected":h!==v&&(ce=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol";break;default:ye(e,t,r,h,n,v)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var D in l)h=l[D],l.hasOwnProperty(D)&&h!=null&&!n.hasOwnProperty(D)&&ye(e,t,D,null,n,h);for(_ in n)if(h=n[_],v=l[_],n.hasOwnProperty(_)&&h!==v&&(h!=null||v!=null))switch(_){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(f(137,t));break;default:ye(e,t,_,h,n,v)}return;default:if(hs(t)){for(var $ in l)h=l[$],l.hasOwnProperty($)&&h!==void 0&&!n.hasOwnProperty($)&&mo(e,t,$,void 0,n,h);for(b in n)h=n[b],v=l[b],!n.hasOwnProperty(b)||h===v||h===void 0&&v===void 0||mo(e,t,b,h,n,v);return}}for(var p in l)h=l[p],l.hasOwnProperty(p)&&h!=null&&!n.hasOwnProperty(p)&&ye(e,t,p,null,n,h);for(S in n)h=n[S],v=l[S],!n.hasOwnProperty(S)||h===v||h==null&&v==null||ye(e,t,S,h,n,v)}function j0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function W1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,l=performance.getEntriesByType("resource"),n=0;n<l.length;n++){var a=l[n],i=a.transferSize,u=a.initiatorType,c=a.duration;if(i&&c&&j0(u)){for(u=0,c=a.responseEnd,n+=1;n<l.length;n++){var r=l[n],_=r.startTime;if(_>c)break;var b=r.transferSize,S=r.initiatorType;b&&j0(S)&&(r=r.responseEnd,u+=b*(r<c?1:(c-_)/(r-_)))}if(--n,t+=8*(i+u)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ho=null,po=null;function ni(e){return e.nodeType===9?e:e.ownerDocument}function E0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function A0(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function q0(e,t,l,n){return l=ni(l).createElement(e),l[Xe]=n,l[tt]=t,Ke(l,e,t),Re(l),l}function _o(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var yo=null;function I1(){var e=window.event;return e&&e.type==="popstate"?e===yo?!1:(yo=e,!0):(yo=null,!1)}var xo=typeof setTimeout=="function"?setTimeout:void 0,P1=typeof clearTimeout=="function"?clearTimeout:void 0,w0=typeof Promise=="function"?Promise:void 0,D0=typeof requestAnimationFrame=="function"?requestAnimationFrame:xo,ep=typeof queueMicrotask=="function"?queueMicrotask:typeof w0<"u"?function(e){return w0.resolve(null).then(e).catch(tp)}:xo;function tp(e){setTimeout(function(){throw e})}function Ql(e){return e==="head"}function C0(e,t){var l=t,n=0;do{var a=l.nextSibling;if(e.removeChild(l),a&&a.nodeType===8)if(l=a.data,l==="/$"||l==="/&"){if(n===0){e.removeChild(a),_a(t);return}n--}else if(l==="$"||l==="$?"||l==="$~"||l==="$!"||l==="&")n++;else if(l==="html")ko(e.ownerDocument.documentElement);else if(l==="head"){l=e.ownerDocument.head,ko(l);for(var i=l.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[ba]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||l.removeChild(i),i=u}}else l==="body"&&ko(e.ownerDocument.body);l=a}while(l);_a(t)}function U0(e,t){var l=e;e=0;do{var n=l.nextSibling;if(l.nodeType===1?t?(l._stashedDisplay=l.style.display,l.style.display="none"):(l.style.display=l._stashedDisplay||"",l.getAttribute("style")===""&&l.removeAttribute("style")):l.nodeType===3&&(t?(l._stashedText=l.nodeValue,l.nodeValue=""):l.nodeValue=l._stashedText||""),n&&n.nodeType===8)if(l=n.data,l==="/$"){if(e===0)break;e--}else l!=="$"&&l!=="$?"&&l!=="$~"&&l!=="$!"||e++;l=n}while(l)}function R0(e,t,l){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,l!=null&&(e.style.viewTransitionClass=l),l=getComputedStyle(e),l.display==="inline"){if(t=e.getClientRects(),t.length===1)var n=1;else for(var a=n=0;a<t.length;a++){var i=t[a];0<i.width&&0<i.height&&n++}n===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+l.paddingTop,e.marginBottom="-"+l.paddingBottom)}}function H0(e,t){e=e.style,t=t.style;var l=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=l==null||typeof l=="boolean"?"":(""+l).trim(),l=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=l==null||typeof l=="boolean"?"":(""+l).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(l=t.display,e.display=l==null||typeof l=="boolean"?"":l,l=t.margin,l!=null?e.margin=l:(l=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=l==null||typeof l=="boolean"?"":l,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function lp(e,t,l){return l=l.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=l.innerHeight&&e.left<=l.innerWidth}}function vo(e){var t=e.getBoundingClientRect(),l=getComputedStyle(e);return lp(t,l,e)}function np(e){return e.documentElement.clientHeight}function ap(e){this.addEventListener("load",e),this.addEventListener("error",e)}function ip(e,t,l,n,a,i,u,c,r){var _=t.nodeType===9?t:t.ownerDocument;try{var b=_.startViewTransition({update:function(){var h=_.defaultView,v=h.navigation&&h.navigation.transition,z=_.fonts.status;n();var D=[];if(z==="loaded"&&(np(_),_.fonts.status==="loading"&&D.push(_.fonts.ready)),z=D.length,e!==null)for(var $=e.suspenseyImages,p=0,d=0;d<$.length;d++){var x=$[d];if(!x.complete){var T=x.getBoundingClientRect();if(0<T.bottom&&0<T.right&&T.top<h.innerHeight&&T.left<h.innerWidth){if(p+=im(x),p>Cu){D.length=z;break}x=new Promise(ap.bind(x)),D.push(x)}}}if(0<D.length)return h=Promise.race([Promise.all(D),new Promise(function(q){return setTimeout(q,500)})]).then(a,a),(v?Promise.allSettled([v.finished,h]):h).then(i,i);if(a(),v)return v.finished.then(i,i);i()},types:l});_.__reactViewTransition=b;var S=[];return b.ready.then(function(){for(var h=_.documentElement.getAnimations({subtree:!0}),v=0;v<h.length;v++){var z=h[v],D=z.effect,$=D.pseudoElement;if($!=null&&$.startsWith("::view-transition")){S.push(z),z=D.getKeyframes();for(var p=$=void 0,d=!0,x=0;x<z.length;x++){var T=z[x],q=T.width;if($===void 0)$=q;else if($!==q){d=!1;break}if(q=T.height,p===void 0)p=q;else if(p!==q){d=!1;break}delete T.width,delete T.height,T.transform==="none"&&delete T.transform}d&&$!==void 0&&p!==void 0&&(D.setKeyframes(z),d=getComputedStyle(D.target,D.pseudoElement),d.width!==$||d.height!==p)&&(d=z[0],d.width=$,d.height=p,d=z[z.length-1],d.width=$,d.height=p,D.setKeyframes(z))}}u()},function(h){_.__reactViewTransition===b&&(_.__reactViewTransition=null);try{if(typeof h=="object"&&h!==null)switch(h.name){case"InvalidStateError":(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null)}h!==null&&r(h)}finally{n(),a(),u()}}),b.finished.finally(function(){for(var h=0;h<S.length;h++)S[h].cancel();_.__reactViewTransition===b&&(_.__reactViewTransition=null),c()}),b}catch{return n(),a(),u(),null}}function Tn(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Tn.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:P({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Tn.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,l=e.getAnimations({subtree:!0}),n=[],a=0;a<l.length;a++){var i=l[a].effect;i!==null&&i.target===e&&i.pseudoElement===t&&n.push(l[a])}return n},Tn.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function B0(e){return{name:e,group:new Tn("group",e),imagePair:new Tn("image-pair",e),old:new Tn("old",e),new:new Tn("new",e)}}function gt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}gt.prototype.addEventListener=function(e,t,l){var n=null,a=null;if(!(l!=null&&typeof l!="boolean"&&(n=l.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(L0(i,e,t,l)===-1){var u=this,c=t;l!=null&&typeof l!="boolean"&&l.once===!0&&(c=function(r){u.removeEventListener(e,t,l),typeof t=="function"?t.call(this,r):t.handleEvent(r)}),n!==null&&(a=u.removeEventListener.bind(u,e,t,l),n.addEventListener("abort",a,{once:!0}),a=n.removeEventListener.bind(n,"abort",a)),n=ra(l),i.push({type:e,listener:t,optionsOrUseCapture:l,attachedListener:c,cleanup:a}),N(this._fragmentFiber.child,!1,up,e,c,n)}this._eventListeners=i}};function up(e,t,l,n){return ae(e).addEventListener(t,l,n),!1}gt.prototype.removeEventListener=function(e,t,l){var n=this._eventListeners;if(n!==null&&(t=L0(n,e,t,l),t!==-1)){var a=n[t];l=a.attachedListener;var i=a.cleanup;a=ra(a.optionsOrUseCapture),N(this._fragmentFiber.child,!1,sp,e,l,a),n.splice(t,1),i!==null&&i()}};function sp(e,t,l,n){return ae(e).removeEventListener(t,l,n),!1}function ra(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Y0(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function L0(e,t,l,n){if(e.length===0)return-1;n=Y0(n);for(var a=0;a<e.length;a++){var i=e[a];if(i.type===t&&i.listener===l&&Y0(i.optionsOrUseCapture)===n)return a}return-1}gt.prototype.dispatchEvent=function(e){var t=w(this._fragmentFiber);if(t===null)return!0;t=ae(t);var l=this._eventListeners;if(l!==null&&0<l.length||!e.bubbles){var n=t.nodeType===9?t.createComment(""):document.createTextNode("");if(l)for(var a=0;a<l.length;a++){var i=l[a];n.addEventListener(i.type,i.attachedListener,ra(i.optionsOrUseCapture))}if(t.appendChild(n),e=n.dispatchEvent(e),l)for(a=0;a<l.length;a++)i=l[a],n.removeEventListener(i.type,i.attachedListener,ra(i.optionsOrUseCapture));return t.removeChild(n),e}return t.dispatchEvent(e)},gt.prototype.focus=function(e){N(this._fragmentFiber.child,!0,X0,e,void 0,void 0)};function X0(e,t){return e.tag===6?!1:(e=ae(e),vp(e,t))}gt.prototype.focusLast=function(e){var t=[];N(this._fragmentFiber.child,!0,go,t,void 0,void 0);for(var l=t.length-1;0<=l&&!X0(t[l],e);l--);};function go(e,t){return t.push(e),!1}gt.prototype.blur=function(){var e=w(this._fragmentFiber);e!==null&&(e=ae(e),e=ni(e).activeElement,e!==null&&N(this._fragmentFiber.child,!1,cp,e,void 0,void 0))};function cp(e,t){return e.tag===6?!1:(e=ae(e),e===t||e.contains(t)?(t.blur(),!0):!1)}gt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),N(this._fragmentFiber.child,!1,op,e,void 0,void 0)};function op(e,t){return e.tag===6||(e=ae(e),t.observe(e)),!1}gt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),N(this._fragmentFiber.child,!1,rp,e,void 0,void 0);for(var l=t=0;l<Bt.length;l++){var n=Bt[l];n.fragmentInstance===this&&n.observer===e?e.unobserve(n.instance):Bt[t++]=n}Bt.length=t}};function rp(e,t){return e.tag===6||(e=ae(e),t.unobserve(e)),!1}var Bt=[],bo=!1;function fp(e,t,l){Bt.push({fragmentInstance:e,observer:t,instance:l}),bo||(bo=!0,gp(function(){bo=!1;var n=Bt;Bt=[];for(var a=0;a<n.length;a++){var i=n[a];i.observer.unobserve(i.instance)}}))}gt.prototype.getClientRects=function(){var e=[];return N(this._fragmentFiber.child,!1,dp,e,void 0,void 0),e};function dp(e,t){if(e.tag===6){e=e.stateNode;var l=e.ownerDocument.createRange();l.selectNodeContents(e),t.push.apply(t,l.getClientRects())}else e=ae(e),t.push.apply(t,e.getClientRects());return!1}gt.prototype.getRootNode=function(e){var t=w(this._fragmentFiber);return t===null?this:ae(t).getRootNode(e)},gt.prototype.compareDocumentPosition=function(e){var t=w(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var l=[];N(this._fragmentFiber.child,!1,go,l,void 0,void 0);var n=ae(t);if(l.length===0){if(l=n,C(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(l=t)}t=this._fragmentFiber;var a=n=l.compareDocumentPosition(e);return l===e?a=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(l=L(t)[1],l===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=ae(l).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=ae(l[0]),a=ae(l[l.length-1]);var i=C(this._fragmentFiber)?t.parentElement:n;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=t.compareDocumentPosition(e),c=a.compareDocumentPosition(e),r=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=n&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=n&&t===e||i&&a===e||r||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&t===e||!i&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||mp(t,this._fragmentFiber,l[0],l[l.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function mp(e,t,l,n,a){var i=tn(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(l=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){l=!0;break e}i=i.return}l=!1}return l}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=a.ownerDocument,a===i||a===i.documentElement||a===i.body;e:{for(i=t,t=w(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===l)&&(t=ct(l,i,Lt),t===null?t=!1:(N(t,!0,Wl,i,l),i=et,et=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===n)&&(t=ct(n,i,Lt),t===null?t=!1:(N(t,!0,Yt,i,n),i=et,st=et=null,t=i!==null)),t):!1}function G0(e,t){var l=e.ownerDocument.createRange();l.selectNodeContents(e),e=l.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}gt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(f(566));var t=[];N(this._fragmentFiber.child,!1,go,t,void 0,void 0);var l=e!==!1;if(t.length===0){var n=L(this._fragmentFiber);if(n=l?n[1]||n[0]||w(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){e=ae(n),G0(e,l);return}if(n=ae(n),n.nodeType!==9){if(n.nodeType===11){l="host"in n?n.host:null,l!==null&&l.scrollIntoView(e);return}n.scrollIntoView(e)}}for(n=l?t.length-1:0;n!==(l?-1:t.length);){var a=t[n];a.tag===6?(a=ae(a),G0(a,l)):ae(a).scrollIntoView(e),n+=l?-1:1}};function hp(e,t){return e=ae(e),Q0(e,t),!1}function Q0(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function V0(e,t){var l=t._eventListeners;if(l!==null)for(var n=0;n<l.length;n++){var a=l[n];e.addEventListener(a.type,a.attachedListener,ra(a.optionsOrUseCapture))}e.nodeType!==3&&(l=t._observers,l!==null&&l.forEach(function(i){for(var u=0,c=0;c<Bt.length;c++){var r=Bt[c];(r.fragmentInstance!==t||r.observer!==i||r.instance!==e)&&(Bt[u++]=r)}Bt.length=u,i.observe(e)}),Q0(e,t))}function pp(e,t){var l=t._eventListeners;if(l!==null)for(var n=0;n<l.length;n++){var a=l[n];e.removeEventListener(a.type,a.attachedListener,ra(a.optionsOrUseCapture))}e.nodeType!==3&&(l=t._observers,l!==null&&l.forEach(function(i){typeof i.rootMargin=="string"?fp(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function No(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var l=t;switch(t=t.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":No(l),Ti(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}e.removeChild(l)}}function _p(e,t,l,n){for(;e.nodeType===1;){var a=l;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[ba])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Et(e.nextSibling),e===null)break}return null}function yp(e,t,l){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!l||(e=Et(e.nextSibling),e===null))return null;return e}function Z0(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Et(e.nextSibling),e===null))return null;return e}function To(e){return e.data==="$?"||e.data==="$~"}function So(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function xp(e,t){var l=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||l.readyState!=="loading")t();else{var n=function(){t(),l.removeEventListener("DOMContentLoaded",n)};l.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Et(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Oo=null;function K0(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="/$"||l==="/&"){if(t===0)return Et(e.nextSibling);t--}else l!=="$"&&l!=="$!"&&l!=="$?"&&l!=="$~"&&l!=="&"||t++}e=e.nextSibling}return null}function J0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"){if(t===0)return e;t--}else l!=="/$"&&l!=="/&"||t++}e=e.previousSibling}return null}function vp(e,t){function l(){n=!0}if(e.ownerDocument.activeElement===e)return!0;var n=!1;try{e.ownerDocument.addEventListener("focus",l,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",l,!0)}return n}function gp(e){D0(function(){D0(function(t){return e(t)})})}function F0(e,t,l){switch(t=ni(l),e){case"html":if(e=t.documentElement,!e)throw Error(f(452));return e;case"head":if(e=t.head,!e)throw Error(f(453));return e;case"body":if(e=t.body,!e)throw Error(f(454));return e;default:throw Error(f(451))}}function $0(e,t,l){for(var n in l){var a=l[n];l.hasOwnProperty(n)&&a!=null&&ye(e,t,n,null,F1,a)}l.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Vt&&(e.onclick=null),Ti(e)}function ko(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ti(e)}var At=new Map,W0=new Set;function ai(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var vl=K.d;K.d={f:bp,r:Np,D:Tp,C:Sp,L:Op,m:kp,X:zp,S:Mp,M:jp};function bp(){var e=vl.f(),t=ku();return e||t}function Np(e){var t=jn(e);t!==null&&t.tag===5&&t.type==="form"?Pf(t):vl.r(e)}var fa=typeof document>"u"?null:document;function I0(e,t,l){var n=fa;if(n&&typeof t=="string"&&t){var a=Tt(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof l=="string"&&(a+='[crossorigin="'+l+'"]'),W0.has(a)||(W0.add(a),e={rel:e,crossOrigin:l,href:t},n.querySelector(a)===null&&(t=n.createElement("link"),Ke(t,"link",e),Re(t),n.head.appendChild(t)))}}function Tp(e){vl.D(e),I0("dns-prefetch",e,null)}function Sp(e,t){vl.C(e,t),I0("preconnect",e,t)}function Op(e,t,l){vl.L(e,t,l);var n=fa;if(n&&e&&t){var a='link[rel="preload"][as="'+Tt(t)+'"]';t==="image"&&l&&l.imageSrcSet?(a+='[imagesrcset="'+Tt(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(a+='[imagesizes="'+Tt(l.imageSizes)+'"]')):a+='[href="'+Tt(e)+'"]';var i=a;switch(t){case"style":i=da(e);break;case"script":i=ma(e)}if(!(At.has(i)||(e=P({rel:"preload",href:t==="image"&&l&&l.imageSrcSet?void 0:e,as:t},l),At.set(i,e),n.querySelector(a)!==null||t==="style"&&n.querySelector(ii(i))||t==="script"&&n.querySelector(ui(i))))){var u=n.createElement("link");Ke(u,"link",e),t==="style"&&(u[Ni]=!0,u.onload=u.onerror=function(){rr(u)}),Re(u),n.head.appendChild(u)}}}function kp(e,t){vl.m(e,t);var l=fa;if(l&&e){var n=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Tt(n)+'"][href="'+Tt(e)+'"]',i=a;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=ma(e)}if(!At.has(i)&&(e=P({rel:"modulepreload",href:e},t),At.set(i,e),l.querySelector(a)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(ui(i)))return}n=l.createElement("link"),Ke(n,"link",e),Re(n),l.head.appendChild(n)}}}function Mp(e,t,l){vl.S(e,t,l);var n=fa;if(n&&e){var a=En(n).hoistableStyles,i=da(e);t=t||"default";var u=a.get(i);if(!u){var c={loading:0,preload:null};if(u=n.querySelector(ii(i)))c.loading=5;else{e=P({rel:"stylesheet",href:e,"data-precedence":t},l),(l=At.get(i))&&Mo(e,l);var r=u=n.createElement("link");Re(r),Ke(r,"link",e),r._p=new Promise(function(_,b){r.onload=_,r.onerror=b}),r.addEventListener("load",function(){c.loading|=1}),r.addEventListener("error",function(){c.loading|=2}),c.loading|=4,wu(u,t,n)}u={type:"stylesheet",instance:u,count:1,state:c},a.set(i,u)}}}function zp(e,t){vl.X(e,t);var l=fa;if(l&&e){var n=En(l).hoistableScripts,a=ma(e),i=n.get(a);i||(i=l.querySelector(ui(a)),i||(e=P({src:e,async:!0},t),(t=At.get(a))&&zo(e,t),i=l.createElement("script"),Re(i),Ke(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(a,i))}}function jp(e,t){vl.M(e,t);var l=fa;if(l&&e){var n=En(l).hoistableScripts,a=ma(e),i=n.get(a);i||(i=l.querySelector(ui(a)),i||(e=P({src:e,async:!0,type:"module"},t),(t=At.get(a))&&zo(e,t),i=l.createElement("script"),Re(i),Ke(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(a,i))}}function P0(e,t,l,n){var a=(a=bl.current)?ai(a):null;if(!a)throw Error(f(446));switch(e){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(l=da(l.href),t=En(a).hoistableStyles,n=t.get(l),n||(n={type:"style",instance:null,count:0,state:null},t.set(l,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){e=da(l.href);var i=En(a).hoistableStyles,u=i.get(e);if(u||(a=a.ownerDocument||a,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=a.querySelector(ii(e)))?i._p||(u.instance=i,u.state.loading=5):(i=At.get(e),i||(i={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},At.set(e,i)),Ep(a,e,i,u.state))),t&&n===null)throw Error(f(528,""));return u}if(t&&n!==null)throw Error(f(529,""));return null;case"script":return t=l.async,l=l.src,typeof l=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(l=ma(l),t=En(a).hoistableScripts,n=t.get(l),n||(n={type:"script",instance:null,count:0,state:null},t.set(l,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(f(444,e))}}function da(e){return'href="'+Tt(e)+'"'}function ii(e){return'link[rel="stylesheet"]['+e+"]"}function em(e){return P({},e,{"data-precedence":e.precedence,precedence:null})}function Ep(e,t,l,n){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Ni]!==!0){n.loading=1;return}}else t=e.createElement("link"),t[Ni]=!0,t.onload=t.onerror=rr.bind(null,t),Ke(t,"link",l),Re(t),e.head.appendChild(t);n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2})}function ma(e){return'[src="'+Tt(e)+'"]'}function ui(e){return"script[async]"+e}function tm(e,t,l){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Tt(l.href)+'"]');if(n)return t.instance=n,Re(n),n;var a=P({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),Re(n),Ke(n,"style",a),wu(n,l.precedence,e),t.instance=n;case"stylesheet":a=da(l.href);var i=e.querySelector(ii(a));if(i)return t.state.loading|=4,t.instance=i,Re(i),i;n=em(l),(a=At.get(a))&&Mo(n,a),i=(e.ownerDocument||e).createElement("link"),Re(i);var u=i;return u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),Ke(i,"link",n),t.state.loading|=4,wu(i,l.precedence,e),t.instance=i;case"script":return i=ma(l.src),(a=e.querySelector(ui(i)))?(t.instance=a,Re(a),a):(n=l,(a=At.get(i))&&(n=P({},l),zo(n,a)),e=e.ownerDocument||e,a=e.createElement("script"),Re(a),Ke(a,"link",n),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(f(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,wu(n,l.precedence,e));return t.instance}function wu(e,t,l){for(var n=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=n.length?n[n.length-1]:null,i=a,u=0;u<n.length;u++){var c=n[u];if(c.dataset.precedence===t)i=c;else if(i!==a)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=l.nodeType===9?l.head:l,t.insertBefore(e,t.firstChild))}function Mo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function zo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Du=null;function lm(e,t,l){if(Du===null){var n=new Map,a=Du=new Map;a.set(l,n)}else a=Du,n=a.get(l),n||(n=new Map,a.set(l,n));if(n.has(e))return n;for(n.set(e,null),l=l.getElementsByTagName(e),a=0;a<l.length;a++){var i=l[a];if(!(i[ba]||i[Xe]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var c=n.get(u);c?c.push(i):n.set(u,[i])}}return n}function jo(e,t,l){e=e.ownerDocument||e,e.head.insertBefore(l,t==="title"?e.querySelector("head > title"):null)}function Ap(e,t,l){if(l===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function nm(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function am(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function im(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function um(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=im(t),e.suspenseyImages.push(t)),e=Dp.bind(e),t.decode().then(e,e))}function qp(e,t,l,n){if(l.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var a=da(n.href),i=t.querySelector(ii(a));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=si.bind(e),t.then(e,e)),l.state.loading|=4,l.instance=i,Re(i);return}i=t.ownerDocument||t,n=em(n),(a=At.get(a))&&Mo(n,a),i=i.createElement("link"),Re(i);var u=i;u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),Ke(i,"link",n),l.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(l,t),(t=l.state.preload)&&(l.state.loading&3)===0&&(e.count++,l=si.bind(e),t.addEventListener("load",l),t.addEventListener("error",l))}}var Cu=0;function wp(e,t){return e.stylesheets&&e.count===0&&Ru(e,e.stylesheets),0<e.count||0<e.imgCount?function(l){var n=setTimeout(function(){if(e.stylesheets&&Ru(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Cu===0&&(Cu=62500*W1());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ru(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Cu?50:800)+t);return e.unsuspend=l,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(a)}}:null}function sm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Ru(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function si(){this.count--,sm(this)}function Dp(){this.imgCount--,sm(this)}var Uu=null;function Ru(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Uu=new Map,t.forEach(Cp,e),Uu=null,si.call(e))}function Cp(e,t){if(!(t.state.loading&4)){var l=Uu.get(e);if(l)var n=l.get(null);else{l=new Map,Uu.set(e,l);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<a.length;i++){var u=a[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(l.set(u.dataset.precedence,u),n=u)}n&&l.set(null,n)}a=t.instance,u=a.getAttribute("data-precedence"),i=l.get(u)||n,i===n&&l.set(null,a),l.set(u,a),this.count++,n=si.bind(this),a.addEventListener("load",n),a.addEventListener("error",n),i?i.parentNode.insertBefore(a,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var ha={$$typeof:Ue,Provider:null,Consumer:null,_currentValue:al,_currentValue2:al,_threadCount:0};function Up(e,t,l,n,a,i,u,c,r){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=cs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=cs(0),this.hiddenUpdates=cs(null),this.identifierPrefix=n,this.onUncaughtError=a,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.transitionTypes=null,this.incompleteTransitions=new Map}function cm(e,t,l,n,a,i,u,c,r,_,b,S){return e=new Up(e,t,l,u,r,_,b,S,c),t=1,i===!0&&(t|=24),i=lt(3,null,null,t),e.current=i,i.stateNode=e,t=Gs(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:n,isDehydrated:l,cache:t},Ks(i),e}function om(e){return e?(e=Yn,e):Yn}function rm(e,t,l,n,a,i){a=om(a),n.context===null?n.context=a:n.pendingContext=a,n=ql(t),n.payload={element:l},i=i===void 0?null:i,i!==null&&(n.callback=i),l=wl(e,n,t),l!==null&&(ut(l,e,t),Ha(l,e,t))}function fm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var l=e.retryLane;e.retryLane=l!==0&&l<t?l:t}}function Eo(e,t){fm(e,t),(e=e.alternate)&&fm(e,t)}function dm(e){if(e.tag===13||e.tag===31){var t=un(e,67108864);t!==null&&ut(t,e,67108864),Eo(e,67108864)}}function mm(e){if(e.tag===13||e.tag===31){var t=vt();t=os(t);var l=un(e,t);l!==null&&ut(l,e,t),Eo(e,t)}}var pa=!0;function Rp(e,t,l,n){var a=U.T;U.T=null;var i=K.p;try{K.p=2,Ao(e,t,l,n)}finally{K.p=i,U.T=a}}function Hp(e,t,l,n){var a=U.T;U.T=null;var i=K.p;try{K.p=8,Ao(e,t,l,n)}finally{K.p=i,U.T=a}}function Ao(e,t,l,n){if(pa){var a=qo(n);if(a===null)fo(e,t,n,Hu,l),pm(e,n);else if(Yp(a,e,t,l,n))n.stopPropagation();else if(pm(e,n),t&4&&-1<Bp.indexOf(e)){for(;a!==null;){var i=jn(a);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=en(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var r=1<<31-dt(u);c.entanglements[1]|=r,u&=~r}tl(i),(fe&6)===0&&(Tu=rt()+500,ei(0))}}break;case 31:case 13:c=un(i,2),c!==null&&ut(c,i,2),ku(),Eo(i,2)}if(i=qo(n),i===null&&fo(e,t,n,Hu,l),i===a)break;a=i}a!==null&&n.stopPropagation()}else fo(e,t,n,null,l)}}function qo(e){return e=_s(e),wo(e)}var Hu=null;function wo(e){if(Hu=null,e=tn(e),e!==null){var t=M(e);if(t===null)e=null;else{var l=t.tag;if(l===13){if(e=j(t),e!==null)return e;e=null}else if(l===31){if(e=Y(t),e!==null)return e;e=null}else if(l===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Hu=e,null}function hm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Wm()){case Io:return 2;case Po:return 8;case yi:case Im:return 32;case er:return 268435456;default:return 32}default:return 32}}var Do=!1,Vl=null,Zl=null,Kl=null,ci=new Map,oi=new Map,Jl=[],Bp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function pm(e,t){switch(e){case"focusin":case"focusout":Vl=null;break;case"dragenter":case"dragleave":Zl=null;break;case"mouseover":case"mouseout":Kl=null;break;case"pointerover":case"pointerout":ci.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":oi.delete(t.pointerId)}}function ri(e,t,l,n,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:l,eventSystemFlags:n,nativeEvent:i,targetContainers:[a]},t!==null&&(t=jn(t),t!==null&&dm(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Yp(e,t,l,n,a){switch(t){case"focusin":return Vl=ri(Vl,e,t,l,n,a),!0;case"dragenter":return Zl=ri(Zl,e,t,l,n,a),!0;case"mouseover":return Kl=ri(Kl,e,t,l,n,a),!0;case"pointerover":var i=a.pointerId;return ci.set(i,ri(ci.get(i)||null,e,t,l,n,a)),!0;case"gotpointercapture":return i=a.pointerId,oi.set(i,ri(oi.get(i)||null,e,t,l,n,a)),!0}return!1}function _m(e){var t=tn(e.target);if(t!==null){var l=M(t);if(l!==null){if(t=l.tag,t===13){if(t=j(l),t!==null){e.blockedOn=t,sr(e.priority,function(){mm(l)});return}}else if(t===31){if(t=Y(l),t!==null){e.blockedOn=t,sr(e.priority,function(){mm(l)});return}}else if(t===3&&l.stateNode.current.memoizedState.isDehydrated){e.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Bu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var l=qo(e.nativeEvent);if(l===null){l=e.nativeEvent;var n=new l.constructor(l.type,l);ps=n,l.target.dispatchEvent(n),ps=null}else return t=jn(l),t!==null&&dm(t),e.blockedOn=l,!1;t.shift()}return!0}function ym(e,t,l){Bu(e)&&l.delete(t)}function Lp(){Do=!1,Vl!==null&&Bu(Vl)&&(Vl=null),Zl!==null&&Bu(Zl)&&(Zl=null),Kl!==null&&Bu(Kl)&&(Kl=null),ci.forEach(ym),oi.forEach(ym)}function Yu(e,t){e.blockedOn===t&&(e.blockedOn=null,Do||(Do=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Lp)))}var Lu=null;function xm(e){Lu!==e&&(Lu=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Lu===e&&(Lu=null);for(var t=0;t<e.length;t+=3){var l=e[t],n=e[t+1],a=e[t+2];if(typeof n!="function"){if(wo(n||l)===null)continue;break}var i=jn(l);i!==null&&(e.splice(t,3),t-=3,hc(i,{pending:!0,data:a,method:l.method,action:n},n,a))}}))}function _a(e){function t(r){return Yu(r,e)}Vl!==null&&Yu(Vl,e),Zl!==null&&Yu(Zl,e),Kl!==null&&Yu(Kl,e),ci.forEach(t),oi.forEach(t);for(var l=0;l<Jl.length;l++){var n=Jl[l];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Jl.length&&(l=Jl[0],l.blockedOn===null);)_m(l),l.blockedOn===null&&Jl.shift();if(l=(e.ownerDocument||e).$$reactFormReplay,l!=null)for(n=0;n<l.length;n+=3){var a=l[n],i=l[n+1],u=a[tt]||null;if(typeof i=="function")u||xm(l);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(a=i,u=i[tt]||null)c=u.formAction;else if(wo(a)!==null)continue}else c=u.action;typeof c=="function"?l[n+1]=c:(l.splice(n,3),n-=3),xm(l)}}}function vm(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return a=u})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),n||setTimeout(l,20)}function l(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(l,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Co(e){this._internalRoot=e}Xu.prototype.render=Co.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(f(409));var l=t.current,n=vt();rm(l,n,e,t,null,null)},Xu.prototype.unmount=Co.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;rm(e.current,2,null,e,null,null),ku(),t[zn]=null}};function Xu(e){this._internalRoot=e}Xu.prototype.unstable_scheduleHydration=function(e){if(e){var t=ur();e={blockedOn:null,target:e,priority:t};for(var l=0;l<Jl.length&&t!==0&&t<Jl[l].priority;l++);Jl.splice(l,0,e),l===0&&_m(e)}};var gm=y.version;if(gm!=="19.3.1")throw Error(f(527,gm,"19.3.1"));K.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(f(188)):(e=Object.keys(e).join(","),Error(f(268,e)));return e=W(t),e=e!==null?A(e):null,e=e===null?null:e.stateNode,e};var Xp={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:U,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gu.isDisabled&&Gu.supportsFiber)try{xa=Gu.inject(Xp),ft=Gu}catch{}}return di.createRoot=function(e,t){if(!O(e))throw Error(f(299));var l=!1,n="",a=od,i=rd,u=fd;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=cm(e,1,!1,null,null,l,n,null,a,i,u,vm),e[zn]=t.current,ro(e),new Co(t)},di.hydrateRoot=function(e,t,l){if(!O(e))throw Error(f(299));var n=!1,a="",i=od,u=rd,c=fd,r=null;return l!=null&&(l.unstable_strictMode===!0&&(n=!0),l.identifierPrefix!==void 0&&(a=l.identifierPrefix),l.onUncaughtError!==void 0&&(i=l.onUncaughtError),l.onCaughtError!==void 0&&(u=l.onCaughtError),l.onRecoverableError!==void 0&&(c=l.onRecoverableError),l.formState!==void 0&&(r=l.formState)),t=cm(e,1,!0,t,l??null,n,a,r,i,u,c,vm),t.context=om(null),l=t.current,n=vt(),n=os(n),a=ql(n),a.callback=null,wl(l,a,n),l=n,t.current.lanes=l,ga(t,l),tl(t),e[zn]=t.current,ro(e),new Xu(t)},di.version="19.3.1",di}var Em;function Ip(){if(Em)return Ho.exports;Em=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(y){console.error(y)}}return o(),Ho.exports=Wp(),Ho.exports}var Pp=Ip();const e_="modulepreload",t_=function(o,y){return new URL(o,y).href},Am={},l_=function(y,g,f){let O=Promise.resolve();if(g&&g.length>0){let j=function(A){return Promise.all(A.map(N=>Promise.resolve(N).then(w=>({status:"fulfilled",value:w}),w=>({status:"rejected",reason:w}))))};const Y=document.getElementsByTagName("link"),G=document.querySelector("meta[property=csp-nonce]"),W=(G==null?void 0:G.nonce)||(G==null?void 0:G.getAttribute("nonce"));O=j(g.map(A=>{if(A=t_(A,f),A in Am)return;Am[A]=!0;const N=A.endsWith(".css"),w=N?'[rel="stylesheet"]':"";if(!!f)for(let ve=Y.length-1;ve>=0;ve--){const ae=Y[ve];if(ae.href===A&&(!N||ae.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${A}"]${w}`))return;const L=document.createElement("link");if(L.rel=N?"stylesheet":e_,N||(L.as="script"),L.crossOrigin="",L.href=A,W&&L.setAttribute("nonce",W),document.head.appendChild(L),N)return new Promise((ve,ae)=>{L.addEventListener("load",ve),L.addEventListener("error",()=>ae(new Error(`Unable to preload CSS for ${A}`)))})}))}function M(j){const Y=new Event("vite:preloadError",{cancelable:!0});if(Y.payload=j,window.dispatchEvent(Y),!Y.defaultPrevented)throw j}return O.then(j=>{for(const Y of j||[])Y.status==="rejected"&&M(Y.reason);return y().catch(M)})};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n_=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Um=(...o)=>o.filter((y,g,f)=>!!y&&y.trim()!==""&&f.indexOf(y)===g).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var a_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i_=he.forwardRef(({color:o="currentColor",size:y=24,strokeWidth:g=2,absoluteStrokeWidth:f,className:O="",children:M,iconNode:j,...Y},G)=>he.createElement("svg",{ref:G,...a_,width:y,height:y,stroke:o,strokeWidth:f?Number(g)*24/Number(y):g,className:Um("lucide",O),...Y},[...j.map(([W,A])=>he.createElement(W,A)),...Array.isArray(M)?M:[M]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z=(o,y)=>{const g=he.forwardRef(({className:f,...O},M)=>he.createElement(i_,{ref:M,iconNode:y,className:Um(`lucide-${n_(o)}`,f),...O}));return g.displayName=`${o}`,g};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ju=Z("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fu=Z("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u_=Z("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xo=Z("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s_=Z("Boxes",[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=Z("Braces",[["path",{d:"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1",key:"ezmyqa"}],["path",{d:"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",key:"e1hn23"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=Z("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $l=Z("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=Z("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=Z("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d_=Z("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rm=Z("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=Z("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h_=Z("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p_=Z("Earth",[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54",key:"1djwo0"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",key:"1tzkfa"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",key:"14pb5j"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __=Z("Folders",[["path",{d:"M20 17a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.9a2 2 0 0 1-1.69-.9l-.81-1.2a2 2 0 0 0-1.67-.9H8a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2Z",key:"4u7rpt"}],["path",{d:"M2 8v11a2 2 0 0 0 2 2h14",key:"1eicx1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=Z("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x_=Z("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=Z("Hash",[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Go=Z("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_=Z("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=Z("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=Z("Link2",[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hm=Z("ListChecks",[["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}],["path",{d:"M13 6h8",key:"15sg57"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 18h8",key:"oe0vm4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T_=Z("List",[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_=Z("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_=Z("Map",[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=Z("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M_=Z("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_=Z("MousePointer2",[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=Z("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_=Z("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_=Z("ScanSearch",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"m16 16-1.9-1.9",key:"1dq9hf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=Z("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=Z("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ym=Z("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lm=Z("Table2",[["path",{d:"M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",key:"gugj83"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w_=Z("Tag",[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D_=Z("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C_=Z("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_=Z("TreePine",[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z",key:"cpyugq"}],["path",{d:"M12 22v-3",key:"kmzjlo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R_=Z("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=Z("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=Z("Waypoints",[["circle",{cx:"12",cy:"4.5",r:"2.5",key:"r5ysbb"}],["path",{d:"m10.2 6.3-3.9 3.9",key:"1nzqf6"}],["circle",{cx:"4.5",cy:"12",r:"2.5",key:"jydg6v"}],["path",{d:"M7 12h10",key:"b7w52i"}],["circle",{cx:"19.5",cy:"12",r:"2.5",key:"1piiel"}],["path",{d:"m13.8 17.7 3.9-3.9",key:"1wyg1y"}],["circle",{cx:"12",cy:"19.5",r:"2.5",key:"13o1pw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=Z("Workflow",[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2",key:"by2w9f"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4",key:"xkn7yn"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2",key:"1cgmvn"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qo=Z("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=Z("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),X_={"array-1":{label:"O(n) 时间，O(1) 额外空间",checks:[{name:"n = 5000 原地反转",maxMs:250,code:`data = list(range(5000))
expected = list(range(4999, -1, -1))
result = _bench(lambda: reverse_in_place(data), MAX_MS, "n=5000")
assert result == expected, "大输入反转结果不正确"
assert result is data, "应返回同一个列表"`}]},"array-2":{label:"O(n) 时间，O(1) 额外空间",checks:[{name:"n = 5000 轮转",maxMs:250,code:`data = list(range(5000))
expected = data[-1234:] + data[:-1234]
result = _bench(lambda: rotate(data, 1234), MAX_MS, "n=5000")
assert result == expected, "大输入轮转结果不正确"
assert result is data, "应返回同一个列表"`}]},"array-3":{label:"O(n) 时间，O(1) 额外空间",checks:[{name:"n = 5000 原地去重",maxMs:250,code:`data = []
for i in range(2500):
    data.extend([i, i])
k = _bench(lambda: remove_duplicates(data), MAX_MS, "n=5000")
assert k == 2500, "大输入去重长度不正确"
assert data[:k] == list(range(2500)), "大输入去重结果不正确"`}]},"array-4":{label:"O(n) 时间",checks:[{name:"n = 5000 最大子数组和",maxMs:250,code:`data = [1] * 5000
result = _bench(lambda: max_subarray_sum(data), MAX_MS, "n=5000")
_check(result, 5000, "大输入最大子数组和")`}]},"stack-1":{label:"O(n) 时间",checks:[{name:"长度 6000 的括号串",maxMs:200,code:`s = "()" * 3000
_check(_bench(lambda: is_valid(s), MAX_MS, "长度 6000"), True, "大输入括号")`}]},"stack-2":{label:"O(n) 时间",checks:[{name:"2501 个数字的表达式",maxMs:250,code:`tokens = ["1"]
for _ in range(2500):
    tokens.extend(["1", "+"])
result = _bench(lambda: eval_rpn(tokens), MAX_MS, "2501 个数字")
_check(result, 2501, "大输入表达式")`}]},"stack-3":{label:"O(n) 时间",checks:[{name:"n = 6000 每日温度",maxMs:300,code:`temps = [30 + (i % 60) for i in range(6000)]
result = _bench(lambda: daily_temperatures(temps), MAX_MS, "n=6000")
_check(len(result), 6000, "结果长度")
_check(result[-1], 0, "最后一天")`}]},"stack-4":{label:"每次操作 O(1)",checks:[{name:"12000 次栈操作",maxMs:600,code:`def _run():
    s = MinStack()
    for i in range(6000):
        s.push(i)
        s.get_min()
    for _ in range(6000):
        s.pop()
_bench(_run, MAX_MS, "12000 次操作")`}]},"queue-1":{label:"均摊 O(1) 每次操作",checks:[{name:"12000 次队列操作",maxMs:600,code:`def _run():
    q = MyQueue()
    for i in range(6000):
        q.push(i)
    for i in range(6000):
        _check(q.pop(), i, "出队顺序")
_bench(_run, MAX_MS, "12000 次操作")`}]},"queue-2":{label:"每次操作 O(1)",checks:[{name:"8000 次环形队列入队",maxMs:400,code:`def _run():
    q = MyCircularQueue(128)
    for i in range(8000):
        q.enqueue(i)
        if i >= 64:
            q.dequeue()
    while not q.is_empty():
        q.dequeue()
_bench(_run, MAX_MS, "8000 次入队")`}]},"queue-3":{label:"O(n) 时间",checks:[{name:"n = 5000，k = 1500",maxMs:600,code:`data = [(i * 37) % 1000 for i in range(5000)]
result = _bench(lambda: sliding_window_max(data, 1500), MAX_MS, "n=5000, k=1500")
_check(len(result), 3501, "窗口数量")`}]},"queue-4":{label:"均摊 O(1) 每次 ping",checks:[{name:"8000 次 ping",maxMs:500,code:`c = RecentCounter()
def _run():
    for i in range(8000):
        c.ping(i * 10)
_bench(_run, MAX_MS, "8000 次 ping")
_check(c.ping(80000), 301, "窗口内数量")`}]},"linked-list-1":{label:"O(n) 时间，O(1) 额外空间",checks:[{name:"800 个节点反转",maxMs:150,code:`head = _build(range(800))
expected = list(range(799, -1, -1))
result = _bench(lambda: reverse_list(head), MAX_MS, "800 个节点")
assert _to_list(result) == expected, "大输入反转结果不正确"`}]},"linked-list-2":{label:"O(n) 时间，O(n) 或 O(1) 空间",checks:[{name:"5000 个节点的环",maxMs:300,code:`head = _build(range(5000))
tail = head
while tail.next:
    tail = tail.next
tail.next = head
_check(_bench(lambda: has_cycle(head), MAX_MS, "5000 个节点"), True)`}]},"linked-list-3":{label:"O(m + n) 时间",checks:[{name:"800 个节点合并",maxMs:200,code:`a = _build(range(0, 800, 2))
b = _build(range(1, 800, 2))
result = _bench(lambda: merge_two_lists(a, b), MAX_MS, "800 个节点")
assert _to_list(result) == list(range(800)), "大输入合并结果不正确"`}]},"linked-list-4":{label:"O(n) 时间",checks:[{name:"1500 个节点删除倒数第 750 个",maxMs:150,code:`head = _build(range(1500))
result = _bench(lambda: remove_nth_from_end(head, 750), MAX_MS, "1500 个节点")
values = _to_list(result)
_check(len(values), 1499, "节点数")
_check(values[:3], [0, 1, 2], "头部")
_check(values[-1], 1499, "尾部")`}]},"hash-table-1":{label:"O(n) 时间",checks:[{name:"n = 5000 两数之和",maxMs:250,code:`nums = list(range(5000))
result = _bench(lambda: two_sum(nums, 4999), MAX_MS, "n=5000")
_check(result, [2499, 2500], "大输入两数之和")`}]},"hash-table-2":{label:"平均 O(1) 每次操作",checks:[{name:"6000 个键的 put/get",maxMs:700,code:`m = MyHashMap()
def _run():
    for i in range(6000):
        m.put(i, i * 2)
    for i in range(6000):
        _check(m.get(i), i * 2, "读取")
    for i in range(0, 6000, 2):
        m.remove(i)
_bench(_run, MAX_MS, "6000 个键")`}]},"hash-table-3":{label:"O(n · m log m)",checks:[{name:"3000 个单词分组",maxMs:400,code:`words = ["word" + str(i) for i in range(3000)]
result = _bench(lambda: group_anagrams(words), MAX_MS, "3000 个单词")
_check(sum(len(group) for group in result), 3000, "单词总数")`}]},"hash-table-4":{label:"O(n) 时间",checks:[{name:"n = 5000 最长连续序列",maxMs:250,code:`nums = list(range(5000))
result = _bench(lambda: longest_consecutive(nums), MAX_MS, "n=5000")
_check(result, 5000)`}]},"binary-tree-1":{label:"O(n) 时间",checks:[{name:"n = 3000 中序遍历",maxMs:300,code:`root = _build(range(3000))
result = _bench(lambda: inorder_traversal(root), MAX_MS, "n=3000")
_check(len(result), 3000, "节点数")`}]},"binary-tree-2":{label:"O(n) 时间",checks:[{name:"n = 3000 最大深度",maxMs:300,code:`root = _build(range(3000))
result = _bench(lambda: max_depth(root), MAX_MS, "n=3000")
_check(result, 12, "完全二叉树深度")`}]},"binary-tree-3":{label:"O(n) 时间",checks:[{name:"n = 3000 验证 BST",maxMs:300,code:`def _make(lo, hi):
    if lo > hi:
        return None
    mid = (lo + hi) // 2
    return _Node(mid, _make(lo, mid - 1), _make(mid + 1, hi))
root = _make(0, 2999)
_check(_bench(lambda: is_valid_bst(root), MAX_MS, "n=3000"), True)`}]},"binary-tree-4":{label:"O(n) 时间",checks:[{name:"n = 3000 层序遍历",maxMs:300,code:`root = _build(range(3000))
result = _bench(lambda: level_order(root), MAX_MS, "n=3000")
_check(sum(len(level) for level in result), 3000, "节点数")`}]},"heap-1":{label:"每次操作 O(log n)",checks:[{name:"5000 次 push + pop",maxMs:600,code:`values = [(i * 37) % 1000 for i in range(5000)]
h = MinHeap()
def _run():
    for value in values:
        h.push(value)
    return [h.pop() for _ in range(len(values))]
result = _bench(_run, MAX_MS, "5000 次 push + pop")
assert result == sorted(values), "大输入堆排序结果不正确"`}]},"heap-2":{label:"O(n log k)",checks:[{name:"n = 8000，k = 50",maxMs:250,code:`nums = [(i * 37) % 10000 for i in range(8000)]
expected = sorted(nums)[-50]
result = _bench(lambda: kth_largest(nums, 50), MAX_MS, "n=8000, k=50")
_check(result, expected)`}]},"heap-3":{label:"O(n log d) / O(d log d)",checks:[{name:"n = 10000 高频元素",maxMs:350,code:`nums = [i % 1000 for i in range(10000)]
result = _bench(lambda: top_k_frequent(nums, 10), MAX_MS, "n=10000")
_check(len(result), 10, "结果数量")`}]},"heap-4":{label:"O(N log k)",checks:[{name:"20 个数组，共 10000 个元素",maxMs:400,code:`lists = [[i * 500 + j for j in range(500)] for i in range(20)]
result = _bench(lambda: merge_k_sorted(lists), MAX_MS, "20 × 500")
_check(len(result), 10000, "元素总数")
_check(result[0], 0, "最小值")
_check(result[-1], 19 * 500 + 499, "最大值")`}]},"graph-1":{label:"O(V + E)",checks:[{name:"5001 个节点的 BFS",maxMs:400,code:`graph = {"0": [str(i) for i in range(1, 5001)]}
for i in range(1, 5001):
    graph[str(i)] = []
result = _bench(lambda: bfs_order(graph, "0"), MAX_MS, "5001 个节点")
_check(len(result), 5001, "访问节点数")`}]},"graph-2":{label:"O(V + E)",checks:[{name:"5001 个节点的最短路径",maxMs:400,code:`graph = {"0": [str(i) for i in range(1, 5001)]}
for i in range(1, 5001):
    graph[str(i)] = []
result = _bench(lambda: shortest_path(graph, "0", "5000"), MAX_MS, "5001 个节点")
_check(result, 1, "最短距离")`}]},"graph-3":{label:"O(V + E)",checks:[{name:"5000 个节点的连通分量",maxMs:400,code:`n = 5000
edges = [(i, i + 1) for i in range(0, n, 2)]
result = _bench(lambda: count_components(n, edges), MAX_MS, "5000 个节点")
_check(result, 2500)`}]},"graph-4":{label:"O(V + E)",checks:[{name:"5000 门课程的拓扑排序",maxMs:500,code:`n = 5000
prerequisites = [[i, 0] for i in range(1, n)]
result = _bench(lambda: can_finish(n, prerequisites), MAX_MS, "5000 门课程")
_check(result, True)`}]},"trie-1":{label:"每次操作 O(m)",checks:[{name:"5000 个单词的插入与查找",maxMs:600,code:`words = ["word" + str(i).zfill(4) for i in range(5000)]
t = Trie()
def _run():
    for word in words:
        t.insert(word)
    for word in words:
        assert t.search(word)
_bench(_run, MAX_MS, "5000 个单词")`}]},"trie-2":{label:"O(n · m)",checks:[{name:"5000 个单词的最长公共前缀",maxMs:250,code:`words = ["prefix" + str(i).zfill(4) for i in range(5000)]
result = _bench(lambda: longest_common_prefix(words), MAX_MS, "5000 个单词")
_check(result, "prefix")`}]},"trie-3":{label:"O(m + 结果数)",checks:[{name:"2000 个单词的前缀查询",maxMs:600,code:`words = ["word" + str(i).zfill(4) for i in range(2000)]
result = _bench(lambda: autocomplete(words, "word1"), MAX_MS, "2000 个单词")
_check(len(result), 1000, "匹配数量")`}]},"trie-4":{label:"O(n²) 最坏",checks:[{name:"长度 600 的单词拆分",maxMs:1e3,code:`s = "a" * 600
words = ["a", "aa"]
result = _bench(lambda: word_break(s, words), MAX_MS, "长度 600")
_check(result, True)`}]},"union-find-1":{label:"均摊 O(α(n))",checks:[{name:"5000 个节点的合并与查找",maxMs:600,code:`u = UnionFind(5000)
def _run():
    for i in range(0, 5000, 2):
        u.union(i, i + 1)
    for i in range(5000):
        u.find(i)
    for i in range(1, 5000, 2):
        u.union(i, (i + 1) % 5000)
_bench(_run, MAX_MS, "5000 个节点")
_check(u.count(), 1, "最终集合数")`}]},"union-find-2":{label:"O(n²)（矩阵输入）",checks:[{name:"400 × 400 的省份矩阵",maxMs:800,code:`n = 400
matrix = [[0] * n for _ in range(n)]
for i in range(n):
    matrix[i][i] = 1
for i in range(0, n, 2):
    matrix[i][i + 1] = 1
    matrix[i + 1][i] = 1
result = _bench(lambda: find_circle_num(matrix), MAX_MS, "400 x 400")
_check(result, 200)`}]},"union-find-3":{label:"O(n α(n))",checks:[{name:"5000 条边的冗余连接",maxMs:400,code:`n = 5000
edges = [[i, i + 1] for i in range(1, n)]
edges.append([1, n])
result = _bench(lambda: find_redundant_connection(edges), MAX_MS, "5000 条边")
_check(result, [1, n])`}]},"union-find-4":{label:"O(n α(n))",checks:[{name:"5000 个节点的树判断",maxMs:400,code:`n = 5000
edges = [[i, i + 1] for i in range(n - 1)]
result = _bench(lambda: valid_tree(n, edges), MAX_MS, "5000 个节点")
_check(result, True)`}]}},G_={id:"array",number:"01",title:"数组与列表",en:"Array & List",level:"基础",accent:"mint",minutes:22,tagline:"按索引访问的连续存储结构。",summary:"从内存布局出发，理解索引、扩容和 O(n) 搬移，练习 list 操作与双指针。",definition:{lead:"数组是一段连续的内存，元素按顺序存储。Python 的 list 是动态数组：对外看起来可以随意变长，内部仍是连续存储，扩容时需要整体搬移。",blocks:[{type:"h",text:"基本模型"},{type:"p",text:"数组把第 `i` 个元素放在 `起始地址 + i × 元素大小` 的位置，所以按下标访问是 O(1)。代价是：在中间插入或删除时，后面的元素必须整体挪位。"},{type:"table",headers:["操作","平均复杂度","原因"],rows:[["按下标访问 nums[i]","O(1)","地址可以直接算出来"],["尾部追加 append","O(1) 均摊","偶尔扩容，但长期平均很便宜"],["中间插入 / 删除","O(n)","后面的元素要腾位置或补位"],["按值查找 x in nums","O(n)","只能从头扫一遍"],["切片 nums[a:b]","O(k)","复制 k 个元素到新列表"]]},{type:"h",text:"Python 的 list 是怎么变长的？"},{type:"p",text:"当容量不够时，解释器会申请一块更大的连续空间，把旧元素复制过去。容量通常按比例增长，而不是每次只加一个位置，因此连续 append 的**均摊**复杂度是 O(1)。也正因为要扩容并复制，list 无法做到真正的「原地无限增长」。"},{type:"code",caption:"list-basics.py",code:`nums = [3, 1, 4, 1, 5]

nums.append(9)        # 尾部追加
nums.insert(2, 7)     # 在下标 2 前插入，后面元素右移
last = nums.pop()     # 删除并返回末尾元素
first = nums[0]       # O(1) 随机访问
window = nums[1:4]    # 切片：创建一个新列表

print(nums, last, first, window)`},{type:"note",tone:"key",text:"复杂度看「搬了多少元素」。尾部操作几乎不搬，中间操作平均要搬半个数组，所以是 O(n)。"},{type:"h",text:"双指针"},{type:"p",text:"很多数组题不需要额外空间：用左右两个指针从两端向中间收缩，或用快慢指针把「保留区」和「扫描区」分开，就能把 O(n²) 的暴力枚举压成 O(n)。"},{type:"steps",items:[{title:"左右指针",text:"有序数组求和、反转、判断回文。每次移动一个指针，搜索空间减半或缩小。"},{title:"快慢指针",text:"原地删除、去重。慢指针指向最后一个保留位置，快指针负责扫描。"},{title:"滑动窗口",text:"连续子数组 / 子串。用一个窗口维护当前区间，按条件扩张或收缩。"}]},{type:"note",tone:"warn",text:"`list.remove(x)` 只删除第一个匹配项，并且是 O(n)；`x in nums` 也是 O(n)。需要频繁判断存在性时，换成 set 或 dict。"}]},applications:[{icon:"table",title:"图像与音频缓冲区",text:"图像在内存里是一块按行列排列的像素数组；音频是随时间排列的采样数组。按下标访问正是它们需要的能力。",example:"image[row][col] → RGB"},{icon:"gauge",title:"滑动窗口统计",text:"监控系统只关心「最近一段时间」的数据，用数组或环形缓冲区保存窗口内的样本，就能计算均值、峰值和限流额度。",example:"最近 60 秒的请求数"},{icon:"boxes",title:"表格与批量计算",text:"NumPy、Pandas 在底层用连续内存组织同类型数据，把循环交给向量化指令，比 Python 逐个元素遍历快几个数量级。",example:"ndarray + 广播运算"}],complexity:[{operation:"按下标访问",time:"O(1)",note:"连续内存"},{operation:"尾部追加",time:"O(1)*",note:"均摊"},{operation:"中间插入 / 删除",time:"O(n)",note:"需要搬移"},{operation:"按值查找",time:"O(n)",note:"线性扫描"},{operation:"切片",time:"O(k)",note:"k 为长度"}],tools:[{name:"list",desc:"动态数组，日常首选容器"},{name:"array.array",desc:"紧凑存储同类型数字"},{name:"numpy.ndarray",desc:"向量化数值计算"},{name:"collections.deque",desc:"两端操作 O(1)，队列章节见"}],pitfalls:["切片是浅拷贝：b = a[:] 只复制第一层，嵌套对象仍会互相影响。","遍历列表的同时删除元素会跳过元素；应从后往前遍历，或构造新列表。","list 的 in 和 remove 都是 O(n)，高频查询请换 set / dict。"],viz:"array",exercises:[{id:"array-1",title:"原地反转数组",difficulty:1,prompt:"给定一个列表，把元素**原地**反转，并返回同一个列表对象。不要创建新的列表，也不要把结果赋给 nums 以外的对象。",points:["使用左右两个指针，向中间靠拢","每次交换两个元素","返回 nums 本身，而不是它的副本"],signature:"def reverse_in_place(nums: list[int]) -> list[int]:",examples:[{input:"[1, 2, 3, 4, 5]",output:"[5, 4, 3, 2, 1]",explain:"首尾交换，再做 2 次"},{input:"[]",output:"[]",explain:"空列表直接返回"},{input:"[7, 7, 1]",output:"[1, 7, 7]"}],constraints:["0 <= len(nums) <= 10^5","只允许使用下标交换，不要调用 nums.reverse() 或切片反转"],starter:`def reverse_in_place(nums: list[int]) -> list[int]:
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
    return best`,solutionNote:"一次遍历，O(n) 时间、O(1) 空间。"}]},Q_={id:"stack",number:"02",title:"栈",en:"Stack",level:"基础",accent:"amber",minutes:20,tagline:"后进先出（LIFO）的线性结构。",summary:"用 LIFO 解决括号匹配、表达式求值和单调栈问题，练习 Python list 作为栈的用法。",definition:{lead:"栈只允许在一端进出：最后压入的元素最先弹出。入栈和出栈都只发生在栈顶。",blocks:[{type:"h",text:"基本模型"},{type:"p",text:"栈是**后进先出（LIFO, Last In First Out）**的线性结构。所有操作都围绕栈顶进行，所以入栈、出栈、查看栈顶都是 O(1)。"},{type:"table",headers:["操作","复杂度","Python 写法"],rows:[["入栈 push","O(1)","stack.append(x)"],["出栈 pop","O(1)","stack.pop()"],["查看栈顶 peek","O(1)","stack[-1]"],["判空 is_empty","O(1)","not stack"],["查找元素","O(n)","x in stack"]]},{type:"p",text:"Python 的 list 已经是一个完美栈：尾部就是栈顶。不要用 `insert(0, x)` 入栈、`pop(0)` 出栈，那会让每次操作退化成 O(n)。"},{type:"code",caption:"stack-basics.py",code:`stack = []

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
        return self._mins[-1]`,solutionNote:"所有操作 O(1)，额外空间 O(n)。"}]},V_={id:"queue",number:"03",title:"队列",en:"Queue",level:"基础",accent:"sky",minutes:22,tagline:"先进先出（FIFO）的线性结构。",summary:"掌握 FIFO、循环队列与双端队列，练习 Python deque 的用法。",definition:{lead:"队列在一端进、另一端出：最早到达的元素最先离开。入队在队尾，出队在队头。",blocks:[{type:"h",text:"基本模型"},{type:"p",text:"队列是**先进先出（FIFO, First In First Out）**的线性结构。入队在队尾，出队在队头。它天然适合处理「按到达顺序、逐层展开」的问题。"},{type:"table",headers:["操作","复杂度","Python 写法"],rows:[["入队 enqueue","O(1)","q.append(x)"],["出队 dequeue","O(1)","q.popleft()"],["查看队头","O(1)","q[0]"],["判空","O(1)","not q"],["按值查找","O(n)","x in q"]]},{type:"note",tone:"warn",text:"用 list 实现队列时，`pop(0)` 是 O(n)，因为后面的所有元素都要前移。应该使用 `collections.deque`，它的两端操作都是 O(1)。"},{type:"code",caption:"deque-basics.py",code:`from collections import deque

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
        return len(self._q)`,solutionNote:"均摊 O(1)：每个请求最多入队、出队一次。"}]},Qu=`class _Node:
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
`,Z_={id:"linked-list",number:"04",title:"链表",en:"Linked List",level:"核心",accent:"violet",minutes:25,tagline:"由节点和指针组成的链式结构。",summary:"理解节点、指针与哨兵，练习反转、快慢指针、合并与删除。",definition:{lead:"链表由一个个节点组成，每个节点保存值和指向下一个节点的指针。节点在内存里不必相邻，靠指针串成一条链。",blocks:[{type:"h",text:"基本模型"},{type:"p",text:"数组的代价是「插入要搬移」，链表的代价是「访问要走路」。已知前驱节点时，链表插入 / 删除只需改几条指针，是 O(1)；但想拿到第 k 个节点，必须从头走 k 步。"},{type:"table",headers:["操作","数组","链表"],rows:[["访问第 k 个","O(1)","O(n)"],["头部插入","O(n)","O(1)"],["已知节点后插入","O(n)","O(1)"],["删除已知前驱后的节点","O(n)","O(1)"],["按值查找","O(n)","O(n)"],["额外空间","低（连续）","高（每节点存指针）"]]},{type:"code",caption:"linked-list-basics.py",code:`class ListNode:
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
        result = result.next`,testSetup:Qu,tests:[{name:"五个节点",code:"_check(_to_list(reverse_list(_build([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1])"},{name:"空链表与单节点",code:`_check(_to_list(reverse_list(None)), [])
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
    print(has_cycle(a))`,testSetup:Qu,tests:[{name:"有环",code:`head = _build([3, 2, 0, -4])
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
        result = result.next`,testSetup:Qu,tests:[{name:"交错合并",code:`result = merge_two_lists(_build([1, 2, 4]), _build([1, 3, 4]))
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
        result = result.next`,testSetup:Qu,tests:[{name:"删除中间节点",code:"_check(_to_list(remove_nth_from_end(_build([1, 2, 3, 4, 5]), 2)), [1, 2, 3, 5])"},{name:"删除头节点",code:"_check(_to_list(remove_nth_from_end(_build([1, 2, 3, 4, 5]), 5)), [2, 3, 4, 5])"},{name:"删除尾节点",code:"_check(_to_list(remove_nth_from_end(_build([1, 2, 3, 4, 5]), 1)), [1, 2, 3, 4])"},{name:"单节点链表",code:"_check(_to_list(remove_nth_from_end(_build([7]), 1)), [])"},{name:"两个节点",code:`_check(_to_list(remove_nth_from_end(_build([1, 2]), 1)), [1])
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
    return dummy.next`,solutionNote:"一次遍历，O(n) 时间、O(1) 空间。"}]},K_={id:"hash-table",number:"05",title:"哈希表",en:"Hash Table",level:"核心",accent:"rose",minutes:25,tagline:"通过哈希函数快速查找的键值结构。",summary:"从哈希函数、冲突处理到 Python dict / set，理解平均 O(1) 查找。",definition:{lead:"哈希表先用哈希函数把 key 变成一个桶的下标，再把 value 放进去。理想情况下，查找不需要遍历，直接跳到对应的桶。",blocks:[{type:"h",text:"基本模型"},{type:"p",text:"哈希表的核心是映射：`key → 哈希值 → 桶下标`。两个不同的 key 可能落到同一个桶，这叫**哈希冲突**。冲突无法完全避免，工程上用链地址法或开放寻址法处理。"},{type:"code",caption:"hash-basics.py",code:`scores = {"Ada": 98, "Linus": 95}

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
    return best`,solutionNote:"O(n) 时间、O(n) 空间。外层循环只从起点扩展，所以每个元素最多被访问两次。"}]},Vu=`class _Node:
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
`,J_={id:"binary-tree",number:"06",title:"二叉树",en:"Binary Tree",level:"核心",accent:"lime",minutes:28,tagline:"每个节点最多有两个子节点的树。",summary:"练习四种遍历、递归和 BST 边界判断。",definition:{lead:"二叉树是每个节点最多有两个孩子的树。它用「左 / 右」两个指针表达层级关系，是文件系统、数据库索引、表达式解析的共同骨架。",blocks:[{type:"h",text:"基本模型"},{type:"p",text:"树是递归定义的：一个节点，加上左子树和右子树，而子树本身也是树。绝大多数树题都可以写成「处理当前节点 + 递归处理左右子树」。"},{type:"code",caption:"tree-basics.py",code:`class TreeNode:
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
    print(inorder_traversal(root))`,testSetup:Vu,tests:[{name:"右子树带左孩子",code:"_check(inorder_traversal(_build([1, None, 2, 3])), [1, 3, 2])"},{name:"普通二叉树",code:"_check(inorder_traversal(_build([1, 2, 3, 4, 5])), [4, 2, 5, 1, 3])"},{name:"空树与单节点",code:`_check(inorder_traversal(_build([])), [])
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
    print(max_depth(root))`,testSetup:Vu,tests:[{name:"标准用例",code:"_check(max_depth(_build([3, 9, 20, None, None, 15, 7])), 3)"},{name:"空树与单节点",code:`_check(max_depth(_build([])), 0)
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
    print(is_valid_bst(root))`,testSetup:Vu,tests:[{name:"有效 BST",code:`_check(is_valid_bst(_build([2, 1, 3])), True)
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
    print(level_order(root))`,testSetup:Vu,tests:[{name:"标准用例",code:"_check(level_order(_build([3, 9, 20, None, None, 15, 7])), [[3], [9, 20], [15, 7]])"},{name:"空树与单节点",code:`_check(level_order(_build([])), [])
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
    return result`,solutionNote:"每个节点入队、出队一次，O(n) 时间、O(w) 空间（w 为最大宽度）。"}]},F_={id:"heap",number:"07",title:"堆",en:"Heap / Priority Queue",level:"核心",accent:"amber",minutes:24,tagline:"维护极值的完全二叉树。",summary:"用完全二叉树与数组实现优先队列，练习 heapq 与 Top-K。",definition:{lead:"堆是一棵「完全二叉树 + 偏序」的结构：每个父节点都不大于（小顶堆）或不小于（大顶堆）它的孩子。它不保证整体有序，只保证堆顶是极值。",blocks:[{type:"h",text:"基本模型"},{type:"p",text:"堆不追求「全部排好」，只维护一条局部规则：父节点 ≤ 子节点（小顶堆）。这条规则足够让最小值稳定地待在根上，也足够让插入和弹出在 O(log n) 内完成。"},{type:"h",text:"完全二叉树可以塞进数组"},{type:"p",text:"完全二叉树只有最后一层可能不满，而且节点靠左排列，所以它能直接映射到列表，不需要存左右指针。"},{type:"code",caption:"heap-index.py",code:`# 下标 i 的节点：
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
    return result`,solutionNote:"O(N log k) 时间、O(k) 堆空间，N 为元素总数。"}]},$_={id:"graph",number:"08",title:"图",en:"Graph",level:"进阶",accent:"sky",minutes:30,tagline:"由顶点和边组成的结构。",summary:"练习邻接表、BFS / DFS、连通性与拓扑排序。",definition:{lead:"图由顶点（vertex）和边（edge）组成，用来描述对象之间的关系，例如社交关系、道路连接或任务依赖。",blocks:[{type:"h",text:"先分清图的类型"},{type:"table",headers:["类型","特点","例子"],rows:[["无向图","边没有方向，A-B 等价于 B-A","好友关系、道路"],["有向图","边有方向，A→B 不代表 B→A","关注、网页链接、依赖"],["带权图","边上带有成本 / 距离","导航、网络延迟"],["有环 / 无环","能否沿边回到自己","任务依赖必须是 DAG"]]},{type:"h",text:"怎么存一张图？"},{type:"p",text:"最常用的是**邻接表**：每个顶点对应一个列表，保存它能到达的邻居。它只存实际存在的边，空间是 O(V + E)，遍历邻居也很快。"},{type:"code",caption:"adjacency-list.py",code:`from collections import defaultdict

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
    return finished == num_courses`,solutionNote:"Kahn 拓扑排序，O(V + E) 时间与空间。"}]},W_={id:"trie",number:"09",title:"前缀树",en:"Trie",level:"进阶",accent:"violet",minutes:25,tagline:"按字符前缀组织的树。",summary:"用树的分叉表示字符，练习插入、查找与前缀匹配。",definition:{lead:"Trie（前缀树 / 字典树）把字符串按字符逐层挂到树上。根节点不代表字符，从根到某个节点的路径就是一个前缀；共享前缀的单词会共享同一段路径。",blocks:[{type:"h",text:"基本模型"},{type:"p",text:"每个节点保存一个「字符 → 子节点」的映射，以及一个布尔标记 `is_end`，表示从根走到这里是否构成一个完整单词。插入和查找都只需要沿着字符走，时间只与字符串长度有关，与词库大小无关。"},{type:"code",caption:"trie-structure.py",code:`class TrieNode:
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

    return dp[n]`,solutionNote:"最坏 O(n²)，但 Trie 会在没有匹配时提前停止；空间 O(总字符数 + n)。"}]},I_={id:"union-find",number:"10",title:"并查集",en:"Union-Find / DSU",level:"进阶",accent:"mint",minutes:22,tagline:"维护不相交集合的连通性结构。",summary:"练习维护动态连通性的并查集，掌握路径压缩与按大小合并。",definition:{lead:"并查集（Disjoint Set Union）维护一组不相交的集合，只支持两种操作：找到元素所属的集合（find），把两个集合合并（union）。它只维护集合的归属关系，不保存集合内部的顺序。",blocks:[{type:"h",text:"基本模型"},{type:"p",text:"每个集合用一棵树表示，树的根就是集合的代表元。`find(x)` 沿父指针一路走到根；`union(a, b)` 把一棵树的根挂到另一棵树的根下面。判断两个元素是否连通，只需比较它们的根是否相同。"},{type:"code",caption:"union-find.py",code:`class UnionFind:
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

    return components == 1`,solutionNote:"O(n α(n)) 时间、O(n) 空间。边数检查让很多无效输入提前返回。"}]},P_=[G_,Q_,V_,Z_,K_,J_,F_,$_,W_,I_],Ee=P_.map(o=>({...o,exercises:o.exercises.map(y=>({...y,complexity:X_[y.id]??y.complexity}))})),ey=new Map(Ee.map(o=>[o.id,o])),ll=Ee.reduce((o,y)=>o+y.exercises.length,0);Object.fromEntries(Ee.map(o=>[o.id,o.exercises.length]));function Hy(o){const y=Ee.findIndex(g=>g.id===o);return y<0?{previous:void 0,next:void 0}:{previous:y>0?Ee[y-1]:void 0,next:y<Ee.length-1?Ee[y+1]:void 0}}function qm(o){const y=o.replace(/^#/,"").split("?")[0].replace(/\/+$/,"");if(!y||y==="/")return{name:"home"};const g=y.split("/").filter(Boolean);if(g[0]==="cheatsheet")return{name:"cheatsheet"};if(g[0]==="records")return{name:"records"};if(g[0]==="chapter"&&g[1]){const f=decodeURIComponent(g[1]),O=g[2]==="practice";if(g[2]&&g[2]!=="practice"&&g[2]!=="learn")return{name:"not-found",path:y};if(O){const M=g[3],j=M?Number.parseInt(M,10):NaN;return{name:"chapter",chapterId:f,tab:"practice",exerciseIndex:Number.isFinite(j)&&j>0?j-1:null}}return{name:"chapter",chapterId:f,tab:"learn",exerciseIndex:null}}return{name:"not-found",path:y}}function ty(){const[o,y]=he.useState(()=>qm(window.location.hash));return he.useEffect(()=>{const g=()=>y(qm(window.location.hash));return window.addEventListener("hashchange",g),()=>window.removeEventListener("hashchange",g)},[]),o}function By(o){const y=o.startsWith("#")?o:`#${o}`;if(window.location.hash===y){window.scrollTo({top:0,behavior:"smooth"});return}window.location.hash=y}function Xm(o){return o.name==="chapter"?`chapter:${o.chapterId}:${o.tab}:${o.exerciseIndex??"auto"}`:o.name==="not-found"?`not-found:${o.path}`:o.name}const $u="pystruct:progress:v1",Iu="pystruct:history:v1",mi="pystruct:code:v1:",Vo="pystruct-records",Zo=1,Pu=200;function qt(...o){return o.filter(Boolean).join(" ")}function Gm(o,y){try{const g=localStorage.getItem(o);return g?JSON.parse(g):y}catch{return y}}function wm(o,y){try{localStorage.setItem(o,JSON.stringify(y))}catch{}}function Yy(o,y){try{return localStorage.getItem(o)??y}catch{return y}}function Ly(o,y){try{localStorage.setItem(o,y)}catch{}}const Qm=he.createContext(null);function ly(o){if(!o||typeof o!="object")return!1;const y=o;return typeof y.id=="string"&&typeof y.exerciseId=="string"&&typeof y.chapterId=="string"&&typeof y.passed=="boolean"&&typeof y.passedCount=="number"&&typeof y.totalCount=="number"&&typeof y.createdAt=="string"&&!Number.isNaN(new Date(y.createdAt).getTime())&&typeof y.durationMs=="number"}function ny(){const o=Gm(Iu,[]);return Array.isArray(o)?o.filter(ly).slice(0,Pu):[]}function ay(){return`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function iy({children:o}){const[y,g]=he.useState(()=>{const N=Gm($u,[]);return new Set(Array.isArray(N)?N.filter(w=>typeof w=="string"):[])}),[f,O]=he.useState(ny);he.useEffect(()=>{wm($u,Array.from(y))},[y]),he.useEffect(()=>{wm(Iu,f)},[f]);const M=he.useCallback(N=>{g(w=>{if(w.has(N))return w;const C=new Set(w);return C.add(N),C})},[]),j=he.useCallback(N=>{O(w=>[{...N,id:ay()},...w].slice(0,Pu))},[]),Y=he.useCallback(N=>y.has(N),[y]),G=he.useCallback(N=>N.filter(w=>y.has(w)).length,[y]),W=he.useCallback(()=>{g(new Set),O([])},[]),A=he.useMemo(()=>({completed:y,history:f,isComplete:Y,markComplete:M,recordAttempt:j,completedIn:G,totalCompleted:y.size,resetAll:W}),[y,f,Y,M,j,G,W]);return s.jsx(Qm.Provider,{value:A,children:o})}function Jo(){const o=he.useContext(Qm);if(!o)throw new Error("useProgress must be used inside ProgressProvider");return o}const Sn={mint:"#74f2c0",amber:"#ffcf7a",sky:"#8ab8ff",rose:"#ff9a9a",violet:"#c3a6ff",lime:"#d7f77a"};function uy({size:o=34,className:y}){return s.jsxs("svg",{width:o,height:o,viewBox:"0 0 64 64",fill:"none",className:y,"aria-hidden":"true",children:[s.jsx("rect",{x:"1",y:"1",width:"62",height:"62",rx:"16",fill:"#0b1119"}),s.jsx("rect",{x:"1",y:"1",width:"62",height:"62",rx:"16",stroke:"rgba(116,242,192,0.24)",strokeWidth:"1.5"}),s.jsx("path",{d:"M20 20v24M20 20h9a6 6 0 0 1 0 12h-9",stroke:"#74f2c0",strokeWidth:"3.4",strokeLinecap:"round",strokeLinejoin:"round"}),s.jsx("circle",{cx:"42",cy:"20",r:"3.6",fill:"#ffcf7a"}),s.jsx("circle",{cx:"42",cy:"32",r:"3.6",fill:"#8ab8ff"}),s.jsx("circle",{cx:"42",cy:"44",r:"3.6",fill:"#c3a6ff"}),s.jsx("path",{d:"M29 24h9M29 32h9M29 40h9",stroke:"rgba(116,242,192,0.42)",strokeWidth:"1.8",strokeLinecap:"round"})]})}function Vm({compact:o=!1}){return s.jsxs("span",{className:"flex items-center gap-3",children:[s.jsx(uy,{size:o?30:34}),s.jsxs("span",{className:"flex flex-col leading-none",children:[s.jsx("span",{className:qt("font-display font-semibold tracking-[0.16em] text-mist-50",o?"text-[12px]":"text-[13px]"),children:"PYSTRUCT"}),s.jsx("span",{className:"mt-1.5 font-mono text-[8px] tracking-[0.18em] text-mist-500",children:"DATA STRUCTURES · PYTHON"})]})]})}function Wu({value:o,total:y,accent:g="var(--mint)",className:f,height:O=4}){const M=y>0?Math.min(100,Math.round(o/y*100)):0;return s.jsx("div",{className:qt("w-full overflow-hidden rounded-full bg-white/[0.07]",f),style:{height:O},role:"progressbar","aria-valuenow":o,"aria-valuemin":0,"aria-valuemax":y,children:s.jsx("div",{className:"h-full rounded-full transition-[width] duration-500 ease-out",style:{width:`${M}%`,background:g,boxShadow:`0 0 14px ${g}55`}})})}function Xy({difficulty:o}){const y={1:"热身",2:"进阶",3:"挑战"},g={1:"#8ab8ff",2:"#ffcf7a",3:"#ff9a9a"};return s.jsxs("span",{className:"inline-flex items-center gap-1.5 font-mono text-[10px]",style:{color:g[o]},children:[s.jsx("span",{className:"flex items-end gap-[2px]","aria-hidden":"true",children:[1,2,3].map(f=>s.jsx("span",{className:"w-[3px] rounded-sm",style:{height:4+f*2,background:f<=o?g[o]:"rgba(255,255,255,0.14)"}},f))}),y[o]]})}const sy=[{label:"基础",start:0,end:3},{label:"核心",start:3,end:7},{label:"进阶",start:7,end:10}];function Dm({activeChapterId:o,activeCheatsheet:y,activeRecords:g,onNavigate:f}){const O=Jo(),M=ll>0?Math.round(O.totalCompleted/ll*100):0;return s.jsxs("div",{className:"flex h-full flex-col",children:[s.jsx("div",{className:"px-5 pb-5 pt-6",children:s.jsx("a",{href:"#/",onClick:f,"aria-label":"返回首页",children:s.jsx(Vm,{})})}),s.jsxs("div",{className:"mx-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("span",{className:"eyebrow",children:"总进度"}),s.jsxs("span",{className:"font-mono text-[10px] text-mint",children:[M,"%"]})]}),s.jsxs("div",{className:"mb-2.5 mt-1.5 flex items-baseline gap-1",children:[s.jsx("span",{className:"font-mono text-[24px] font-medium leading-none text-mist-50",children:O.totalCompleted}),s.jsxs("span",{className:"font-mono text-[10px] text-mist-500",children:["/ ",ll," 道练习"]})]}),s.jsx(Wu,{value:O.totalCompleted,total:ll,height:3})]}),s.jsxs("nav",{className:"no-scrollbar mt-5 flex-1 overflow-y-auto px-3 pb-6","aria-label":"章节导航",children:[s.jsxs("div",{className:"mb-2 flex items-center justify-between px-2",children:[s.jsx("span",{className:"font-mono text-[9px] uppercase tracking-[0.16em] text-mist-600",children:"章节"}),s.jsx("span",{className:"font-mono text-[8px] text-mist-600",children:"10 章"})]}),s.jsx("div",{className:"space-y-4",children:sy.map(j=>s.jsxs("div",{children:[s.jsxs("div",{className:"mb-1 flex items-center gap-2 px-2",children:[s.jsx("span",{className:"font-mono text-[8px] uppercase tracking-[0.14em] text-mist-600",children:j.label}),s.jsx("span",{className:"h-px flex-1 bg-white/[0.05]"})]}),s.jsx("div",{className:"space-y-0.5",children:Ee.slice(j.start,j.end).map(Y=>{const G=O.completedIn(Y.exercises.map(N=>N.id)),W=o===Y.id,A=G===Y.exercises.length;return s.jsxs("a",{href:`#/chapter/${Y.id}`,onClick:f,className:qt("group relative flex items-center gap-2.5 rounded-lg px-2 py-[7px] transition-colors",W?"bg-white/[0.065]":"hover:bg-white/[0.035]"),"aria-current":W?"page":void 0,children:[W&&s.jsx("span",{className:"absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full",style:{background:Sn[Y.accent]}}),s.jsx("span",{className:"w-4 font-mono text-[8.5px]",style:{color:W?Sn[Y.accent]:"var(--text-3)"},children:Y.number}),s.jsx("span",{className:qt("min-w-0 flex-1 truncate text-[12px]",W?"font-medium text-mist-100":"text-mist-400 group-hover:text-mist-200"),children:Y.title}),A?s.jsx("span",{className:"flex h-3.5 w-3.5 items-center justify-center rounded-full bg-mint/15 text-mint",children:s.jsx($l,{size:8,strokeWidth:3})}):s.jsxs("span",{className:"font-mono text-[8px] text-mist-600",children:[G,"/",Y.exercises.length]})]},Y.id)})})]},j.label))})]}),s.jsxs("div",{className:"border-t border-white/[0.07] p-3",children:[s.jsxs("a",{href:"#/records",onClick:f,className:qt("mb-1 flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] transition-colors",g?"bg-white/[0.06] text-mist-100":"text-mist-400 hover:bg-white/[0.035] hover:text-mist-200"),"aria-current":g?"page":void 0,children:[s.jsx(Go,{size:13,className:g?"text-mint":"text-mist-500"}),"学习记录",s.jsxs("span",{className:"ml-auto font-mono text-[8px] text-mist-600",children:[O.totalCompleted,"/",ll]})]}),s.jsxs("a",{href:"#/cheatsheet",onClick:f,className:qt("flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] transition-colors",y?"bg-white/[0.06] text-mist-100":"text-mist-400 hover:bg-white/[0.035] hover:text-mist-200"),"aria-current":y?"page":void 0,children:[s.jsx(Lm,{size:13,className:y?"text-mint":"text-mist-500"}),"复杂度速查表",s.jsx(Fu,{size:11,className:"ml-auto text-mist-600"})]}),s.jsxs("div",{className:"mt-2 rounded-lg border border-white/[0.06] bg-white/[0.018] p-2.5",children:[s.jsxs("div",{className:"flex items-center gap-1.5 text-[9.5px] text-mist-400",children:[s.jsx(Bm,{size:11,className:"text-mint/70"}),"代码只在浏览器内运行"]}),s.jsxs("div",{className:"mt-1 flex items-center justify-between",children:[s.jsx("span",{className:"font-mono text-[8px] text-mist-600",children:"Python 3.12 · Pyodide"}),s.jsx("a",{href:"https://github.com/zhouheiya415/DataStructure",target:"_blank",rel:"noreferrer",className:"font-mono text-[8px] text-mist-600 transition-colors hover:text-mist-300",children:"GitHub ↗"})]})]})]})]})}function cy({route:o,children:y}){const[g,f]=he.useState(!1),O=o.name==="chapter"?o.chapterId:null,M=o.name==="cheatsheet",j=o.name==="records";return he.useEffect(()=>{f(!1)},[Xm(o)]),he.useEffect(()=>{if(!g)return;const Y=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=Y}},[g]),s.jsxs("div",{className:"min-h-screen",children:[s.jsx("div",{className:"app-backdrop","aria-hidden":"true"}),s.jsx("div",{className:"noise","aria-hidden":"true"}),s.jsx("aside",{className:"fixed inset-y-0 left-0 z-40 hidden w-[272px] border-r border-white/[0.07] bg-[#080c11]/90 backdrop-blur-xl lg:block",children:s.jsx(Dm,{activeChapterId:O,activeCheatsheet:M,activeRecords:j})}),g&&s.jsxs("div",{className:"fixed inset-0 z-50 lg:hidden",role:"dialog","aria-modal":"true","aria-label":"导航菜单",children:[s.jsx("button",{type:"button",className:"absolute inset-0 bg-black/65 backdrop-blur-sm",onClick:()=>f(!1),"aria-label":"关闭菜单"}),s.jsxs("div",{className:"absolute inset-y-0 left-0 w-[290px] border-r border-white/[0.08] bg-[#080c11] shadow-2xl",children:[s.jsx("button",{type:"button",onClick:()=>f(!1),className:"btn btn-ghost btn-icon absolute right-2 top-2 z-10","aria-label":"关闭菜单",children:s.jsx(Qo,{size:16})}),s.jsx(Dm,{activeChapterId:O,activeCheatsheet:M,activeRecords:j,onNavigate:()=>f(!1)})]})]}),s.jsxs("div",{className:"relative z-10 lg:pl-[272px]",children:[s.jsxs("header",{className:"sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.06] bg-[#070a0f]/85 px-5 backdrop-blur-xl lg:hidden",children:[s.jsx("a",{href:"#/","aria-label":"返回首页",children:s.jsx(Vm,{compact:!0})}),s.jsx("button",{type:"button",onClick:()=>f(!0),className:"btn btn-secondary btn-icon","aria-label":"打开导航菜单",children:s.jsx(k_,{size:17})})]}),s.jsx("main",{className:"mx-auto w-full max-w-[1220px] px-5 pb-16 pt-6 sm:px-8 lg:pt-10",children:y}),s.jsxs("footer",{className:"mx-auto flex w-full max-w-[1220px] flex-col gap-3 border-t border-white/[0.06] px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8",children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsx("span",{className:"h-1 w-1 rounded-full bg-mint/70"}),s.jsx("span",{className:"text-[11px] text-mist-500",children:"PyStruct · Python 数据结构练习"})]}),s.jsxs("div",{className:"flex items-center gap-4 font-mono text-[9px] text-mist-600",children:[s.jsx("span",{children:"10 个章节"}),s.jsx("span",{className:"text-white/15",children:"/"}),s.jsxs("span",{children:[ll," 道练习"]}),s.jsx("span",{className:"text-white/15",children:"/"}),s.jsx("span",{children:"浏览器内运行"})]})]})]})]})}const oy=[{id:"array",structure:"数组 / 列表",en:"Array",python:"list",access:"O(1)",search:"O(n)",insert:"O(n)",remove:"O(n)",scene:"按索引访问、滑动窗口"},{id:"stack",structure:"栈",en:"Stack",python:"list",access:"O(1) 栈顶",search:"O(n)",insert:"O(1)",remove:"O(1)",scene:"括号匹配、撤销、单调栈"},{id:"queue",structure:"队列",en:"Queue",python:"collections.deque",access:"O(1) 队头",search:"O(n)",insert:"O(1)",remove:"O(1)",scene:"BFS、任务调度、滑动窗口"},{id:"linked-list",structure:"链表",en:"Linked List",python:"ListNode",access:"O(n)",search:"O(n)",insert:"O(1)*",remove:"O(1)*",scene:"LRU、历史记录、频繁增删"},{id:"hash-table",structure:"哈希表",en:"Hash Table",python:"dict / set",access:"—",search:"O(1)",insert:"O(1)",remove:"O(1)",scene:"去重、计数、两数之和、缓存"},{id:"binary-tree",structure:"二叉树 / BST",en:"Binary Tree",python:"TreeNode",access:"O(n)",search:"O(log n)*",insert:"O(log n)*",remove:"O(log n)*",scene:"层级数据、索引、表达式树"},{id:"heap",structure:"堆",en:"Heap",python:"heapq",access:"O(1) 堆顶",search:"O(n)",insert:"O(log n)",remove:"O(log n)",scene:"Top-K、优先队列、Dijkstra"},{id:"graph",structure:"图",en:"Graph",python:"dict[list]",access:"—",search:"O(V+E)",insert:"O(1)",remove:"O(deg)",scene:"关系网络、路径、依赖调度"},{id:"trie",structure:"前缀树",en:"Trie",python:"嵌套 dict",access:"O(m)",search:"O(m)",insert:"O(m)",remove:"O(m)",scene:"自动补全、敏感词、IP 路由"},{id:"union-find",structure:"并查集",en:"Union-Find",python:"parent 数组",access:"—",search:"O(α(n))",insert:"O(α(n))",remove:"不支持",scene:"动态连通性、Kruskal、账户合并"}],ry=[{icon:"table",question:"需要按下标快速访问？",answer:"数组 / list。连续内存让索引计算直接完成。",chapterId:"array",chapterTitle:"数组与列表"},{icon:"layers",question:"只关心最近发生的事？",answer:"栈。撤销、括号匹配、单调栈都是 LIFO。",chapterId:"stack",chapterTitle:"栈"},{icon:"clock",question:"要按到达顺序处理？",answer:"队列 / deque。BFS 和任务调度都靠它保序。",chapterId:"queue",chapterTitle:"队列"},{icon:"search",question:"要快速判断「出现过吗」？",answer:"哈希表。dict / set 把查找变成一次跳转。",chapterId:"hash-table",chapterTitle:"哈希表"},{icon:"gauge",question:"要反复取最大 / 最小？",answer:"堆。只维护极值，不必把所有元素排好。",chapterId:"heap",chapterTitle:"堆"},{icon:"network",question:"要处理对象之间的关系？",answer:"图。先想清楚有向 / 无向、有没有环。",chapterId:"graph",chapterTitle:"图"},{icon:"tag",question:"要按前缀找单词？",answer:"Trie。共享前缀，查询长度只与单词有关。",chapterId:"trie",chapterTitle:"前缀树"},{icon:"waypoints",question:"要动态合并集合？",answer:"并查集。只回答连通性，几乎 O(1)。",chapterId:"union-find",chapterTitle:"并查集"}],fy={database:m_,search:q_,layers:b_,route:E_,globe:p_,cpu:Rm,network:j_,shield:Bm,zap:L_,list:T_,tree:U_,git:x_,box:Xo,braces:c_,compass:f_,workflow:Y_,message:M_,map:O_,table:Lm,clock:r_,hash:v_,link:N_,gauge:y_,scan:A_,dot:Xo,boxes:s_,folders:__,tag:w_,mail:S_,users:H_,waypoints:B_};function dy({name:o,size:y=16,className:g}){const f=fy[o]??Xo;return s.jsx(f,{size:y,className:g,"aria-hidden":"true"})}const my=new Set(["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","match","case","nonlocal","not","or","pass","raise","return","try","while","with","yield"]),hy=new Set(["print","len","range","list","dict","set","tuple","int","str","float","bool","sum","min","max","abs","sorted","enumerate","zip","reversed","any","all","isinstance","super","type","map","filter","iter","next","open","input","hasattr","getattr","setattr","deque","heapq","Counter","defaultdict"]),py=/#[^\n]*|(?:[rRbBfFuU]{0,2})(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|@[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*|\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/g;function _y(o){const y=[];let g=0;for(const f of o.matchAll(py)){const O=f[0],M=f.index??0;M>g&&y.push({text:o.slice(g,M)});let j;O.startsWith("#")?j="tok-comment":O.startsWith("@")?j="tok-decorator":/^(?:[rRbBfFuU]{0,2})(?:"""|'''|"|')/.test(O)?j="tok-string":my.has(O)?j="tok-keyword":O==="self"||O==="cls"?j="tok-self":hy.has(O)?j="tok-builtin":/^\d/.test(O)?j="tok-number":/^[A-Z]/.test(O)&&(j="tok-class"),j?y.push({text:O,cls:j}):y.push({text:O}),g=M+O.length}return g<o.length&&y.push({text:o.slice(g)}),y}function yy({code:o,caption:y="python",className:g,compact:f=!1,showCopy:O=!0}){const[M,j]=he.useState(!1),Y=_y(o.replace(/\s+$/,"")),G=async()=>{try{await navigator.clipboard.writeText(o),j(!0),window.setTimeout(()=>j(!1),1600)}catch{j(!1)}};return s.jsxs("div",{className:qt("code-shell group",g),children:[s.jsxs("div",{className:"code-head",children:[s.jsxs("div",{className:"code-dots","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{})]}),s.jsx(D_,{size:12,className:"text-mist-500","aria-hidden":"true"}),s.jsx("span",{className:"font-mono text-[10px] tracking-wide text-mist-500",children:y}),O&&s.jsxs("button",{type:"button",onClick:G,className:"ml-auto flex h-6 items-center gap-1.5 rounded-md px-2 font-mono text-[10px] text-mist-500 opacity-0 transition-all hover:bg-white/5 hover:text-mist-200 group-hover:opacity-100 focus-visible:opacity-100","aria-label":"复制代码",children:[M?s.jsx($l,{size:11}):s.jsx(d_,{size:11}),M?"已复制":"复制"]})]}),s.jsx("pre",{className:qt("code-body",f&&"py-3 text-[11.5px] leading-[1.7]"),children:s.jsx("code",{children:Y.map((W,A)=>W.cls?s.jsx("span",{className:W.cls,children:W.text},A):s.jsx("span",{children:W.text},A))})})]})}function Zu(o){return o.includes("α")||o.startsWith("O(1)")?"text-mint":o.includes("log")?"text-amber":o==="O(n)"||o==="O(n²)"?"text-mist-300":o==="—"||o==="不支持"?"text-mist-600":"text-sky"}const xy=[{title:"栈",chapterId:"stack",caption:"stack.py",code:`stack = []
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
    seen[x] = i`}];function vy(){return s.jsxs("div",{className:"animate-fade-in",children:[s.jsxs("header",{className:"relative pb-8 pt-2",children:[s.jsxs("div",{className:"eyebrow flex items-center gap-2",children:[s.jsx(Ym,{size:11,className:"text-mint/70"}),"速查表 · 10 种结构"]}),s.jsxs("div",{className:"mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",children:[s.jsxs("div",{children:[s.jsxs("h1",{className:"display max-w-[640px] text-[38px] leading-[1.12] text-mist-50 sm:text-[48px]",children:["数据结构",s.jsx("br",{}),s.jsx("span",{className:"text-mint",children:"速查表。"})]}),s.jsx("p",{className:"mt-3 max-w-[600px] text-[13.5px] leading-[1.85] text-mist-400",children:"下面是最常用的 10 种结构在 Python 里的对应实现、平均复杂度和典型场景。 选型时先问自己：数据怎么进来、怎么出去、最常做哪个操作。"})]}),s.jsxs("div",{className:"flex shrink-0 gap-2",children:[s.jsx("span",{className:"chip",children:"平均复杂度"}),s.jsx("span",{className:"chip",children:"PYTHON 3.12"})]})]})]}),s.jsxs("section",{className:"overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.018]",children:[s.jsxs("div",{className:"flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3",children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-mint"}),s.jsx("span",{className:"font-mono text-[9px] uppercase tracking-[0.14em] text-mist-400",children:"结构索引"})]}),s.jsx("span",{className:"font-mono text-[8.5px] text-mist-600",children:"* 为平均 / 特定条件；最坏情况见章节"})]}),s.jsx("div",{className:"overflow-x-auto",children:s.jsxs("table",{className:"study-table min-w-[860px] !border-0 !border-spacing-0",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"结构"}),s.jsx("th",{children:"Python"}),s.jsx("th",{children:"访问"}),s.jsx("th",{children:"查找"}),s.jsx("th",{children:"插入"}),s.jsx("th",{children:"删除"}),s.jsx("th",{children:"典型场景"}),s.jsx("th",{})]})}),s.jsx("tbody",{children:oy.map(o=>{const y=Ee.find(f=>f.id===o.id),g=y?Sn[y.accent]:"#74f2c0";return s.jsxs("tr",{className:"group",children:[s.jsx("td",{className:"whitespace-nowrap",children:s.jsxs("a",{href:`#/chapter/${o.id}`,className:"flex items-center gap-2.5 transition-colors hover:text-mist-100",style:{color:g},children:[s.jsx("span",{className:"h-1.5 w-1.5 rounded-full",style:{background:g}}),s.jsx("span",{className:"font-medium text-mist-200 group-hover:text-mist-100",children:o.structure}),s.jsx("span",{className:"font-mono text-[8px] text-mist-600",children:o.en})]})}),s.jsx("td",{children:s.jsx("code",{className:"rounded border border-white/[0.06] bg-black/20 px-1.5 py-0.5 font-mono text-[10px] text-mist-300",children:o.python})}),s.jsx("td",{className:`font-mono text-[10.5px] ${Zu(o.access)}`,children:o.access}),s.jsx("td",{className:`font-mono text-[10.5px] ${Zu(o.search)}`,children:o.search}),s.jsx("td",{className:`font-mono text-[10.5px] ${Zu(o.insert)}`,children:o.insert}),s.jsx("td",{className:`font-mono text-[10.5px] ${Zu(o.remove)}`,children:o.remove}),s.jsx("td",{className:"text-[11.5px]",children:o.scene}),s.jsx("td",{className:"w-8",children:s.jsx("a",{href:`#/chapter/${o.id}/practice`,className:"text-mist-600 transition-colors hover:text-mint","aria-label":`练习${o.structure}`,children:s.jsx(Fu,{size:13})})})]},o.id)})})]})})]}),s.jsxs("section",{className:"mt-12",children:[s.jsxs("div",{className:"mb-5 flex items-end justify-between gap-3",children:[s.jsxs("div",{children:[s.jsx("div",{className:"eyebrow",children:"选型参考"}),s.jsx("h2",{className:"display mt-2 text-[26px] text-mist-50",children:"按问题选结构"})]}),s.jsx("span",{className:"hidden font-mono text-[8.5px] text-mist-600 sm:block",children:"8 个问题"})]}),s.jsx("div",{className:"grid gap-2.5 sm:grid-cols-2",children:ry.map(o=>{const y=Ee.find(f=>f.id===o.chapterId),g=y?Sn[y.accent]:"#74f2c0";return s.jsxs("a",{href:`#/chapter/${o.chapterId}`,className:"group flex gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-all hover:border-white/[0.13] hover:bg-white/[0.035]",style:{"--accent":g},children:[s.jsx("span",{className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",style:{borderColor:`${g}2e`,background:`${g}0d`,color:g},children:s.jsx(dy,{name:o.icon,size:15})}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("div",{className:"text-[12.5px] font-medium text-mist-100",children:o.question}),s.jsx("p",{className:"mt-1 text-[11px] leading-[1.75] text-mist-500",children:o.answer}),s.jsxs("div",{className:"mt-2 flex items-center gap-1 font-mono text-[9px]",style:{color:g},children:[o.chapterTitle,s.jsx(Ju,{size:10,className:"transition-transform group-hover:translate-x-0.5"})]})]})]},o.chapterId)})})]}),s.jsxs("section",{className:"mt-12",children:[s.jsxs("div",{className:"mb-5 flex items-end justify-between gap-3",children:[s.jsxs("div",{children:[s.jsx("div",{className:"eyebrow",children:"常用代码"}),s.jsx("h2",{className:"display mt-2 text-[26px] text-mist-50",children:"四个常用模板"})]}),s.jsx("span",{className:"hidden font-mono text-[8.5px] text-mist-600 sm:block",children:"可直接复制"})]}),s.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:xy.map(o=>{const y=Ee.find(f=>f.id===o.chapterId),g=y?Sn[y.accent]:"#74f2c0";return s.jsxs("div",{children:[s.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[s.jsx("span",{className:"text-[12px] font-medium text-mist-200",children:o.title}),s.jsxs("a",{href:`#/chapter/${o.chapterId}`,className:"flex items-center gap-1 font-mono text-[8.5px]",style:{color:g},children:["章节",s.jsx(Fu,{size:10})]})]}),s.jsx(yy,{code:o.code,caption:o.caption,compact:!0})]},o.title)})})]}),s.jsx("section",{className:"mt-12",children:s.jsxs("div",{className:"flex flex-col gap-4 rounded-2xl border border-sky/15 bg-sky/[0.035] p-5 sm:flex-row sm:items-start",children:[s.jsx(g_,{size:16,className:"mt-0.5 shrink-0 text-sky/80"}),s.jsxs("div",{children:[s.jsx("h3",{className:"text-[13px] font-medium text-mist-100",children:"读表之前，记住三件事"}),s.jsxs("ul",{className:"mt-2 space-y-1.5 text-[11.5px] leading-[1.8] text-mist-400",children:[s.jsx("li",{children:"· 大 O 描述增长趋势，不描述绝对速度。n 很小时，常数因子可能更重要。"}),s.jsx("li",{children:"· 哈希表和 BST 的 O(1) / O(log n) 都是平均情况，最坏会退化到 O(n)。"}),s.jsx("li",{children:"· 先明确最频繁的操作，再选结构；没有一种结构在所有操作上都最优。"})]})]}),s.jsxs("a",{href:"#/chapter/array/practice",className:"btn btn-secondary btn-sm shrink-0 sm:ml-auto",children:["去练习",s.jsx(Ju,{size:12})]})]})})]})}function gy(){const o=[s.jsxs("span",{children:[s.jsx("span",{className:"tok-keyword",children:"def"})," ",s.jsx("span",{className:"tok-class",children:"two_sum"}),"(nums, target):"]},"1"),s.jsxs("span",{children:["    ","seen = ","{}"]},"2"),s.jsxs("span",{children:["    ",s.jsx("span",{className:"tok-keyword",children:"for"})," i, x ",s.jsx("span",{className:"tok-keyword",children:"in"})," ",s.jsx("span",{className:"tok-builtin",children:"enumerate"}),"(nums):"]},"3"),s.jsxs("span",{children:["        ",s.jsx("span",{className:"tok-keyword",children:"if"})," target - x ",s.jsx("span",{className:"tok-keyword",children:"in"})," ","seen:"]},"4"),s.jsxs("span",{children:["            ",s.jsx("span",{className:"tok-keyword",children:"return"})," [seen[target - x], i]"]},"5"),s.jsxs("span",{children:["        ","seen[x] = i"]},"6")];return s.jsxs("div",{className:"relative mx-auto w-full max-w-[480px] animate-fade-up [animation-delay:120ms]",children:[s.jsx("div",{className:"pointer-events-none absolute -inset-8 rounded-[36px] opacity-70 blur-3xl",style:{background:"radial-gradient(60% 60% at 40% 20%, rgba(116,242,192,0.18), transparent 70%), radial-gradient(50% 50% at 80% 80%, rgba(138,184,255,0.13), transparent 70%)"},"aria-hidden":"true"}),s.jsxs("div",{className:"panel relative overflow-hidden p-2 shadow-panel",children:[s.jsxs("div",{className:"flex items-center gap-2 px-2 py-1.5",children:[s.jsxs("div",{className:"code-dots",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{})]}),s.jsx("span",{className:"font-mono text-[9px] text-mist-500",children:"playground.py"}),s.jsxs("span",{className:"ml-auto inline-flex items-center gap-1.5 rounded-full border border-mint/15 bg-mint/[0.05] px-2 py-0.5 font-mono text-[8px] text-mint/80",children:[s.jsx("span",{className:"h-1 w-1 rounded-full bg-mint"}),"Python 就绪"]})]}),s.jsx("div",{className:"rounded-xl border border-white/[0.07] bg-[#080d13] p-4",children:s.jsx("div",{className:"space-y-0.5 font-mono text-[11px] leading-[1.85] text-mist-200",children:o.map((y,g)=>s.jsxs("div",{className:"flex gap-3",children:[s.jsx("span",{className:"w-3 shrink-0 select-none text-right text-[9px] text-mist-600/70",children:g+1}),s.jsx("span",{className:"whitespace-pre",children:y})]},g))})}),s.jsxs("div",{className:"mt-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3",children:[s.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[s.jsx("span",{className:"font-mono text-[8px] uppercase tracking-[0.14em] text-mist-600",children:"链表 · 内存视图"}),s.jsx("span",{className:"font-mono text-[8px] text-violet/80",children:"3 个节点"})]}),s.jsx("div",{className:"flex items-center",children:[12,7,24].map((y,g)=>s.jsxs("div",{className:"flex items-center",children:[s.jsxs("div",{className:"rounded-md border border-violet/25 bg-violet/[0.06] px-2.5 py-1.5 text-center font-mono text-[11px] text-mist-100",children:[y,s.jsx("span",{className:"ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-violet/70 align-middle"})]}),s.jsx("div",{className:"flex w-6 items-center justify-center",children:s.jsx("div",{className:"relative h-px w-full bg-white/20",children:s.jsx("span",{className:"absolute -right-0.5 -top-[3px] h-[6px] w-[6px] rotate-45 border-r border-t border-white/30"})})}),g===2&&s.jsx("span",{className:"rounded-md border border-dashed border-white/10 px-2 py-1 font-mono text-[8px] text-mist-600",children:"NULL"})]},y))})]}),s.jsxs("div",{className:"mt-2 flex items-center justify-between px-1.5 py-1",children:[s.jsxs("span",{className:"flex items-center gap-1.5 font-mono text-[8.5px] text-mint/80",children:[s.jsx("span",{className:"flex h-3.5 w-3.5 items-center justify-center rounded-full bg-mint text-[#06130d]",children:s.jsx($l,{size:8,strokeWidth:3})}),"测试 4 / 4 通过"]}),s.jsx("span",{className:"font-mono text-[8px] text-mist-600",children:"Python 3.12 · WASM"})]})]}),s.jsxs("div",{className:"absolute -right-4 -top-3 hidden rotate-2 rounded-lg border border-mint/20 bg-[#0d1714]/95 px-3 py-2 shadow-panel backdrop-blur sm:block",children:[s.jsx("div",{className:"font-mono text-[8px] uppercase tracking-[0.14em] text-mist-500",children:"访问"}),s.jsx("div",{className:"mt-0.5 font-mono text-[11px] text-mint",children:"array[i] → O(1)"})]})]})}function by(){const o=Jo(),y=Math.round(o.totalCompleted/ll*100)||0,g=Ee.find(O=>o.completedIn(O.exercises.map(M=>M.id))<O.exercises.length)??Ee[0],f=o.totalCompleted>0;return s.jsxs("div",{children:[s.jsx("section",{className:"relative pb-14 pt-2 sm:pt-6 lg:pb-20 lg:pt-8",children:s.jsxs("div",{className:"grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10",children:[s.jsxs("div",{className:"animate-fade-up",children:[s.jsxs("div",{className:"eyebrow flex items-center gap-2.5",children:[s.jsx("span",{className:"accent-dot"}),"PYTHON × DATA STRUCTURES"]}),s.jsxs("h1",{className:"display mt-5 text-balance text-[42px] leading-[1.06] text-mist-50 sm:text-[56px] lg:text-[64px]",children:["用 Python",s.jsx("br",{}),s.jsx("span",{className:"text-mint",children:"练习数据结构。"})]}),s.jsx("p",{className:"mt-5 max-w-[540px] text-[14.5px] leading-[1.95] text-mist-400 sm:text-[15.5px]",children:"10 个章节，从数组到并查集。每章包含定义、应用、交互演示和 4 道练习， 代码可以直接在浏览器里运行。"}),s.jsxs("div",{className:"mt-8 flex flex-wrap items-center gap-3",children:[s.jsxs("a",{className:"btn btn-primary btn-lg",href:`#/chapter/${g.id}/practice`,children:[f?`继续练习 · ${g.title}`:"开始练习 · 数组",s.jsx(Ju,{size:15})]}),s.jsx("button",{type:"button",className:"btn btn-secondary btn-lg",onClick:()=>{var O;return(O=document.getElementById("learning-path"))==null?void 0:O.scrollIntoView({behavior:"smooth"})},children:"查看章节"})]}),s.jsx("div",{className:"mt-9 flex flex-wrap items-center gap-x-7 gap-y-3",children:[["10","个章节"],["40","道练习"],["0","次安装"],["100%","浏览器内运行"]].map(([O,M])=>s.jsxs("div",{className:"flex items-baseline gap-1.5",children:[s.jsx("span",{className:"font-mono text-[17px] text-mist-100",children:O}),s.jsx("span",{className:"text-[10.5px] text-mist-500",children:M})]},M))})]}),s.jsx(gy,{})]})}),s.jsx("section",{className:"border-y border-white/[0.06] py-10",children:s.jsx("div",{className:"grid gap-3 sm:grid-cols-3",children:[{icon:Rm,title:"浏览器内运行",text:"使用 Pyodide 在浏览器中运行 Python，不需要安装环境；代码不会上传到服务器。",tag:"浏览器"},{icon:z_,title:"交互演示",text:"数组、栈、队列、树、图等结构都可以直接操作，观察每一步变化。",tag:"交互"},{icon:Hm,title:"自动测试",text:"每道练习包含多组测试，显示通过情况和失败原因，全部通过后记录进度。",tag:"测试"}].map((O,M)=>{const j=O.icon;return s.jsxs("div",{className:"group rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-colors hover:border-white/[0.13] hover:bg-white/[0.035]",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("span",{className:"flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-mint/80",children:s.jsx(j,{size:15})}),s.jsxs("span",{className:"font-mono text-[8px] tracking-[0.14em] text-mist-600",children:["0",M+1," / ",O.tag]})]}),s.jsx("h3",{className:"mt-4 text-[14px] font-medium text-mist-100",children:O.title}),s.jsx("p",{className:"mt-2 text-[12px] leading-[1.8] text-mist-500",children:O.text})]},O.title)})})}),s.jsxs("section",{id:"learning-path",className:"scroll-mt-24 py-12 lg:py-16",children:[s.jsxs("div",{className:"mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"eyebrow flex items-center gap-2",children:[s.jsx(Ym,{size:11,className:"text-mint/70"}),"章节"]}),s.jsx("h2",{className:"display mt-3 text-[30px] leading-tight text-mist-50 sm:text-[36px]",children:"10 个章节，40 道练习"}),s.jsx("p",{className:"mt-2 max-w-[520px] text-[13px] leading-relaxed text-mist-500",children:"每章包含定义、应用、交互演示和 4 道练习。可以按顺序学习，也可以直接选择需要的章节。"})]}),s.jsxs("div",{className:"flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3",children:[s.jsxs("div",{children:[s.jsx("div",{className:"font-mono text-[8px] uppercase tracking-[0.14em] text-mist-600",children:"总进度"}),s.jsxs("div",{className:"mt-0.5 font-mono text-[16px] text-mist-100",children:[y,"%"]})]}),s.jsx(Wu,{value:o.totalCompleted,total:ll,className:"w-24",height:3}),s.jsxs("span",{className:"font-mono text-[9px] text-mist-500",children:[o.totalCompleted,"/",ll]})]})]}),s.jsx("div",{className:"grid gap-3.5 md:grid-cols-2",children:Ee.map(O=>{const M=o.completedIn(O.exercises.map(W=>W.id)),j=M===O.exercises.length,Y=O.id===g.id&&!j,G=Sn[O.accent];return s.jsxs("a",{href:`#/chapter/${O.id}`,className:"group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.022] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.15] hover:bg-white/[0.04]",style:{"--accent":G},children:[s.jsx("span",{className:"pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-100",style:{background:`${G}18`},"aria-hidden":"true"}),s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("span",{className:"font-mono text-[11px] tracking-[0.18em]",style:{color:G},children:O.number}),s.jsx("span",{className:"h-3 w-px bg-white/10"}),s.jsx("span",{className:"font-mono text-[8.5px] uppercase tracking-[0.12em] text-mist-600",children:O.en}),Y&&s.jsx("span",{className:"rounded-full border px-2 py-0.5 font-mono text-[8px]",style:{borderColor:`${G}35`,background:`${G}10`,color:G},children:"继续练习"})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("span",{className:"chip",children:O.level}),j?s.jsx("span",{className:"flex h-5 w-5 items-center justify-center rounded-full bg-mint/15 text-mint",children:s.jsx($l,{size:11,strokeWidth:3})}):s.jsx(Fu,{size:14,className:"text-mist-600 transition-colors group-hover:text-mist-300"})]})]}),s.jsx("h3",{className:"mt-4 text-[19px] font-semibold tracking-[-0.02em] text-mist-100",children:O.title}),s.jsx("p",{className:"mt-1.5 line-clamp-2 min-h-[38px] text-[12px] leading-[1.7] text-mist-500",children:O.summary}),s.jsxs("div",{className:"mt-4 flex items-center gap-3",children:[s.jsx(Wu,{value:M,total:O.exercises.length,accent:G,height:2,className:"max-w-[160px]"}),s.jsxs("span",{className:"font-mono text-[8.5px] text-mist-600",children:[M,"/",O.exercises.length," 题"]}),s.jsxs("span",{className:"ml-auto font-mono text-[8.5px] text-mist-600",children:[O.minutes," 分钟"]})]})]},O.id)})})]}),s.jsx("section",{className:"pb-8",children:s.jsxs("div",{className:"relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#0f1a18] via-[#0c1319] to-[#0b1017] p-6 sm:p-9",children:[s.jsx("div",{className:"pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full blur-3xl",style:{background:"rgba(116,242,192,0.09)"},"aria-hidden":"true"}),s.jsxs("div",{className:"relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between",children:[s.jsxs("div",{children:[s.jsx("div",{className:"eyebrow",children:"开始使用"}),s.jsx("h2",{className:"display mt-2.5 text-[26px] text-mist-50",children:"不需要安装 Python，也不需要开 IDE。"}),s.jsx("p",{className:"mt-2 max-w-[540px] text-[12.5px] leading-[1.8] text-mist-400",children:"打开一个章节即可阅读和写代码。运行、测试和进度记录都在页面里完成。"})]}),s.jsxs("a",{className:"btn btn-primary btn-lg shrink-0",href:`#/chapter/${g.id}/practice`,children:[f?"继续下一道练习":"开始练习",s.jsx(Ju,{size:15})]})]})]})})]})}const Zm=2e5,Fo=new Map;for(const o of Ee)for(const y of o.exercises)Fo.set(y.id,o.id);const On=new Set(Fo.keys());function Ny(){return`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function Ty(){const o={};try{for(let y=0;y<localStorage.length;y+=1){const g=localStorage.key(y);if(!g||!g.startsWith(mi))continue;const f=g.slice(mi.length);if(!On.has(f))continue;const O=localStorage.getItem(g);typeof O=="string"&&O.length<=Zm&&(o[f]=O)}}catch{}return o}function Sy(o,y){return{format:Vo,version:Zo,exportedAt:new Date().toISOString(),progress:Array.from(o).filter(g=>On.has(g)).sort(),history:y.filter(g=>On.has(g.exerciseId)).slice(0,Pu),code:Ty()}}function Oy(o){const y=new Blob([JSON.stringify(o,null,2)],{type:"application/json"}),g=URL.createObjectURL(y),f=document.createElement("a"),O=new Date,M=[O.getFullYear(),String(O.getMonth()+1).padStart(2,"0"),String(O.getDate()).padStart(2,"0")].join("");f.href=g,f.download=`pystruct-records-${M}.json`,document.body.appendChild(f),f.click(),f.remove(),window.setTimeout(()=>URL.revokeObjectURL(g),1e3)}function ky(o){if(!Array.isArray(o))return[];const y=[];for(const g of o){if(!g||typeof g!="object")continue;const f=g;if(typeof f.exerciseId!="string"||!On.has(f.exerciseId)||typeof f.passed!="boolean"||typeof f.createdAt!="string")continue;const O=new Date(f.createdAt).getTime();if(Number.isNaN(O))continue;const M=Math.max(0,Math.floor(Number(f.totalCount)||0)),j=Math.min(M,Math.max(0,Math.floor(Number(f.passedCount)||0))),Y=Number.isFinite(Number(f.durationMs))?Math.max(0,Number(f.durationMs)):0;y.push({id:typeof f.id=="string"&&f.id.length>0?f.id.slice(0,120):Ny(),exerciseId:f.exerciseId,chapterId:Fo.get(f.exerciseId)??"",passed:f.passed,passedCount:j,totalCount:M,createdAt:f.createdAt,durationMs:Y,complexityPassed:typeof f.complexityPassed=="boolean"?f.complexityPassed:void 0,complexityPassedCount:Number.isFinite(Number(f.complexityPassedCount))?Math.max(0,Math.floor(Number(f.complexityPassedCount))):void 0,complexityTotalCount:Number.isFinite(Number(f.complexityTotalCount))?Math.max(0,Math.floor(Number(f.complexityTotalCount))):void 0})}return y.sort((g,f)=>new Date(f.createdAt).getTime()-new Date(g.createdAt).getTime()).slice(0,Pu)}async function My(o){let y;try{const j=await o.text();if(j.length>5e6)return{ok:!1,error:"文件太大，无法导入。"};y=JSON.parse(j)}catch{return{ok:!1,error:"无法读取这个 JSON 文件。"}}if(!y||typeof y!="object")return{ok:!1,error:"文件内容不是有效的记录数据。"};const g=y;if(g.format!==Vo)return{ok:!1,error:"这不是 PyStruct 导出的记录文件。"};if(typeof g.version!="number"||g.version>Zo)return{ok:!1,error:"记录文件版本不受支持。"};const f=Array.isArray(g.progress)?Array.from(new Set(g.progress.filter(j=>typeof j=="string"&&On.has(j)))).sort():[],O=ky(g.history),M={};if(g.code&&typeof g.code=="object"&&!Array.isArray(g.code))for(const[j,Y]of Object.entries(g.code))On.has(j)&&typeof Y=="string"&&Y.length<=Zm&&(M[j]=Y);return{ok:!0,bundle:{format:Vo,version:Zo,exportedAt:typeof g.exportedAt=="string"?g.exportedAt:new Date().toISOString(),progress:f,history:O,code:M}}}function zy(o){try{localStorage.setItem($u,JSON.stringify(o.progress)),localStorage.setItem(Iu,JSON.stringify(o.history));for(let y=localStorage.length-1;y>=0;y-=1){const g=localStorage.key(y);g!=null&&g.startsWith(mi)&&localStorage.removeItem(g)}for(const[y,g]of Object.entries(o.code))On.has(y)&&localStorage.setItem(`${mi}${y}`,g)}catch{}}function jy(){let o=0;try{localStorage.removeItem($u),localStorage.removeItem(Iu),o+=2;const y=[];for(let g=0;g<localStorage.length;g+=1){const f=localStorage.key(g);f!=null&&f.startsWith(mi)&&y.push(f)}for(const g of y)localStorage.removeItem(g),o+=1}catch{}return o}const Km=new Map;for(const o of Ee)o.exercises.forEach((y,g)=>{Km.set(y.id,{chapter:o,exercise:y,index:g})});function Cm(o){const y=new Date(o);return Number.isNaN(y.getTime())?"":new Intl.DateTimeFormat("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}).format(y)}function Ey(o){return!Number.isFinite(o)||o<=0?"—":o<1e3?`${Math.round(o)} ms`:`${(o/1e3).toFixed(1)} s`}function Ku({icon:o,label:y,value:g,note:f,color:O}){return s.jsxs("div",{className:"rounded-xl border border-white/[0.07] bg-white/[0.022] p-4",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("span",{className:"text-[10.5px] text-mist-500",children:y}),s.jsx("span",{style:{color:O},children:o})]}),s.jsx("div",{className:"mt-2 font-mono text-[21px] text-mist-100",children:g}),f&&s.jsx("div",{className:"mt-1 text-[9.5px] text-mist-600",children:f})]})}function Ay(){const o=Jo(),[y,g]=he.useState(null),f=he.useRef(null),O=Ee.filter(C=>C.exercises.every(L=>o.isComplete(L.id))).length,M=new Set(o.history.map(C=>{const L=new Date(C.createdAt);return Number.isNaN(L.getTime())?"":L.toDateString()}).filter(Boolean)).size,j=o.history[0],Y=Ee.find(C=>o.completedIn(C.exercises.map(L=>L.id))<C.exercises.length)??Ee[0],G=o.history.slice(0,12),W=()=>{Oy(Sy(o.completed,o.history)),g({tone:"info",text:"已导出记录文件。"})},A=()=>{var L;window.confirm("导入会覆盖当前完成进度、练习历史和保存的代码。确定继续吗？")&&(g(null),(L=f.current)==null||L.click())},N=async C=>{const L=await My(C);if(!L.ok){g({tone:"error",text:L.error});return}zy(L.bundle),window.location.reload()},w=()=>{window.confirm("这会删除本机的完成进度、练习历史和全部保存的代码，且无法恢复。确定继续吗？")&&(jy(),window.location.reload())};return s.jsxs("div",{className:"animate-fade-in",children:[s.jsxs("header",{className:"relative pb-7 pt-2",children:[s.jsxs("div",{className:"eyebrow flex items-center gap-2",children:[s.jsx(Go,{size:11,className:"text-mint/70"}),"学习记录"]}),s.jsxs("div",{className:"mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between",children:[s.jsxs("div",{children:[s.jsx("h1",{className:"display text-[36px] leading-tight text-mist-50 sm:text-[44px]",children:"本机练习记录"}),s.jsx("p",{className:"mt-2.5 max-w-[620px] text-[13px] leading-[1.8] text-mist-400",children:"记录保存在当前浏览器，不会上传到服务器，也不会自动同步到其他电脑。 换电脑时可以先导出 JSON，再在新电脑导入。"})]}),s.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[s.jsxs("button",{type:"button",onClick:W,className:"btn btn-primary btn-sm",children:[s.jsx(h_,{size:13}),"导出记录"]}),s.jsxs("button",{type:"button",onClick:A,className:"btn btn-secondary btn-sm",children:[s.jsx(R_,{size:13}),"导入记录"]}),s.jsxs("button",{type:"button",onClick:w,className:"btn btn-danger btn-sm",children:[s.jsx(C_,{size:13}),"清空"]}),s.jsx("input",{ref:f,type:"file",accept:"application/json,.json",className:"hidden",onChange:C=>{var ve;const L=(ve=C.target.files)==null?void 0:ve[0];C.target.value="",L&&N(L)}})]})]}),y&&s.jsxs("div",{className:qt("mt-4 flex items-center gap-2 rounded-lg border px-3 py-2 text-[11px]",y.tone==="error"?"border-rose/20 bg-rose/[0.05] text-rose":"border-mint/15 bg-mint/[0.04] text-mint/90"),children:[y.tone==="error"?s.jsx(Qo,{size:12}):s.jsx($l,{size:12}),y.text]})]}),s.jsxs("section",{className:"grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4",children:[s.jsx(Ku,{icon:s.jsx($l,{size:15}),label:"已完成练习",value:`${o.totalCompleted} / ${ll}`,note:j?`最近一次：${Cm(j.createdAt)}`:"还没有测试记录",color:"#74f2c0"}),s.jsx(Ku,{icon:s.jsx(u_,{size:15}),label:"已完成章节",value:`${O} / ${Ee.length}`,note:"章节内全部练习通过后计入",color:"#8ab8ff"}),s.jsx(Ku,{icon:s.jsx(Hm,{size:15}),label:"测试次数",value:String(o.history.length),note:"只统计点击“运行测试”的次数",color:"#ffcf7a"}),s.jsx(Ku,{icon:s.jsx(o_,{size:15}),label:"练习天数",value:String(M),note:"按本机日期统计",color:"#c3a6ff"})]}),s.jsxs("section",{className:"mt-8",children:[s.jsxs("div",{className:"mb-4 flex flex-wrap items-end justify-between gap-3",children:[s.jsxs("div",{children:[s.jsx("div",{className:"eyebrow",children:"各章进度"}),s.jsx("h2",{className:"display mt-1.5 text-[22px] text-mist-50",children:"章节完成情况"})]}),s.jsx("a",{href:`#/chapter/${Y.id}/practice`,className:"btn btn-secondary btn-sm",children:"继续练习"})]}),s.jsx("div",{className:"grid gap-2 sm:grid-cols-2",children:Ee.map(C=>{const L=o.completedIn(C.exercises.map(et=>et.id)),ve=L===C.exercises.length,ae=Sn[C.accent];return s.jsxs("a",{href:`#/chapter/${C.id}/practice`,className:"group rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 transition-colors hover:border-white/[0.13] hover:bg-white/[0.035]",children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsx("span",{className:"font-mono text-[9px]",style:{color:ae},children:C.number}),s.jsx("span",{className:"min-w-0 flex-1 truncate text-[12px] font-medium text-mist-200",children:C.title}),ve?s.jsxs("span",{className:"flex items-center gap-1 font-mono text-[8.5px] text-mint",children:[s.jsx($l,{size:10,strokeWidth:3}),"完成"]}):s.jsxs("span",{className:"font-mono text-[8.5px] text-mist-500",children:[L,"/",C.exercises.length]})]}),s.jsxs("div",{className:"mt-2.5 flex items-center gap-2",children:[s.jsx(Wu,{value:L,total:C.exercises.length,accent:ae,height:2}),s.jsxs("span",{className:"shrink-0 font-mono text-[8px] text-mist-600",children:[Math.round(L/C.exercises.length*100),"%"]})]})]},C.id)})})]}),s.jsxs("section",{className:"mt-9",children:[s.jsxs("div",{className:"mb-4 flex items-end justify-between gap-3",children:[s.jsxs("div",{children:[s.jsx("div",{className:"eyebrow",children:"最近测试"}),s.jsx("h2",{className:"display mt-1.5 text-[22px] text-mist-50",children:"练习历史"})]}),s.jsxs("span",{className:"font-mono text-[8.5px] text-mist-600",children:["显示最近 ",G.length," 次"]})]}),G.length===0?s.jsxs("div",{className:"rounded-xl border border-dashed border-white/[0.1] bg-white/[0.015] px-4 py-8 text-center",children:[s.jsx(Go,{size:18,className:"mx-auto text-mist-600"}),s.jsx("div",{className:"mt-2 text-[12px] text-mist-300",children:"还没有测试记录"}),s.jsx("p",{className:"mx-auto mt-1 max-w-[420px] text-[10.5px] leading-relaxed text-mist-500",children:o.totalCompleted>0?"之前完成的练习没有保存测试时间。从下一道题开始，运行测试后会在这里显示时间和结果。":"去练习页点击“运行测试”，每次尝试都会记录在这里。"}),s.jsx("a",{href:`#/chapter/${Y.id}/practice`,className:"btn btn-primary btn-sm mt-4",children:"去练习"})]}):s.jsx("div",{className:"overflow-hidden rounded-xl border border-white/[0.07]",children:G.map(C=>{const L=Km.get(C.exerciseId);if(!L)return null;const ve=`#/chapter/${L.chapter.id}/practice/${L.index+1}`;return s.jsxs("a",{href:ve,className:"flex items-center gap-3 border-b border-white/[0.055] bg-white/[0.015] px-3.5 py-2.5 transition-colors last:border-0 hover:bg-white/[0.035]",children:[s.jsx("span",{className:qt("flex h-6 w-6 shrink-0 items-center justify-center rounded-full",C.passed?"bg-mint/12 text-mint":"bg-rose/12 text-rose"),children:C.passed?s.jsx($l,{size:11,strokeWidth:3}):s.jsx(Qo,{size:11,strokeWidth:3})}),s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsx("div",{className:"truncate text-[11.5px] text-mist-200",children:L.exercise.title}),s.jsxs("div",{className:"mt-0.5 flex items-center gap-1.5 font-mono text-[8.5px] text-mist-600",children:[s.jsxs("span",{children:[L.chapter.number," · ",L.chapter.title]}),s.jsx("span",{className:"text-white/15",children:"/"}),s.jsx("span",{children:Cm(C.createdAt)})]})]}),s.jsxs("div",{className:"shrink-0 text-right",children:[s.jsx("div",{className:qt("font-mono text-[9.5px]",C.passed?"text-mint":"text-rose"),children:C.passed?"通过":"未通过"}),typeof C.complexityPassed=="boolean"&&s.jsxs("div",{className:qt("mt-0.5 font-mono text-[8px]",C.complexityPassed?"text-mint/60":"text-amber"),children:["复杂度",C.complexityPassed?"通过":"未通过"]}),s.jsxs("div",{className:"mt-0.5 font-mono text-[8.5px] text-mist-600",children:[C.passedCount,"/",C.totalCount," · ",Ey(C.durationMs)]})]})]},C.id)})})]}),s.jsxs("section",{className:"mt-9 rounded-xl border border-sky/15 bg-sky/[0.035] p-4",children:[s.jsx("div",{className:"text-[11.5px] font-medium text-mist-200",children:"记录说明"}),s.jsxs("ul",{className:"mt-1.5 space-y-1 text-[10.5px] leading-[1.8] text-mist-400",children:[s.jsx("li",{children:"· 记录只保存在当前浏览器，不会上传，也不会自动同步到其他设备。"}),s.jsx("li",{children:"· 不同电脑、不同浏览器、本地地址和线上地址各自拥有独立的记录。"}),s.jsx("li",{children:"· 导出文件包含完成进度、练习历史和每道题当前保存的代码。"}),s.jsx("li",{children:"· 最多保留最近 200 次测试记录。"})]})]})]})}const qy=he.lazy(()=>l_(()=>import("./ChapterPage-wuXOMaIl.js"),[],import.meta.url).then(o=>({default:o.ChapterPage})));function wy(){return s.jsx("div",{className:"flex min-h-[55vh] items-center justify-center",children:s.jsxs("div",{className:"flex items-center gap-2.5 font-mono text-[10px] text-mist-500",children:[s.jsx("span",{className:"h-1.5 w-1.5 animate-pulse rounded-full bg-mint"}),"正在打开章节…"]})})}function Dy(){return s.jsxs("div",{className:"flex min-h-[62vh] flex-col items-center justify-center text-center",children:[s.jsx("div",{className:"font-mono text-[10px] tracking-[0.2em] text-mist-600",children:"404"}),s.jsx("h1",{className:"display mt-4 text-[34px] text-mist-50 sm:text-[42px]",children:"没有找到这个页面"}),s.jsx("p",{className:"mt-2 max-w-[400px] text-[13px] leading-relaxed text-mist-500",children:"你访问的地址不存在。"}),s.jsxs("div",{className:"mt-7 flex gap-2",children:[s.jsx("a",{href:"#/",className:"btn btn-primary",children:"回到首页"}),s.jsx("a",{href:"#/chapter/array/practice",className:"btn btn-secondary",children:"去练习"})]})]})}function Cy({route:o}){return o.name==="home"?s.jsx(by,{}):o.name==="cheatsheet"?s.jsx(vy,{}):o.name==="records"?s.jsx(Ay,{}):o.name==="chapter"?s.jsx(he.Suspense,{fallback:s.jsx(wy,{}),children:s.jsx(qy,{chapterId:o.chapterId,tab:o.tab,exerciseIndex:o.exerciseIndex})}):s.jsx(Dy,{})}function Uy(o){return o.name==="chapter"?`chapter:${o.chapterId}:${o.tab}`:o.name==="not-found"?`not-found:${o.path}`:o.name}function Ry(){const o=ty();return he.useEffect(()=>{window.scrollTo({top:0,behavior:"auto"})},[Uy(o)]),he.useEffect(()=>{if(o.name==="chapter"){const y=ey.get(o.chapterId);document.title=y?`${y.title} · PyStruct`:"未找到章节 · PyStruct"}else o.name==="cheatsheet"?document.title="复杂度速查表 · PyStruct":o.name==="records"?document.title="学习记录 · PyStruct":document.title="PyStruct · Python 数据结构练习"},[Xm(o)]),s.jsx(cy,{route:o,children:s.jsx(Cy,{route:o})})}Pp.createRoot(document.getElementById("root")).render(s.jsx(he.StrictMode,{children:s.jsx(iy,{children:s.jsx(Ry,{})})}));export{Ju as A,u_ as B,yy as C,Xy as D,y_ as G,Hm as L,Wu as P,Ym as S,C_ as T,Qo as X,q_ as a,mi as b,Z as c,Yy as d,$l as e,qt as f,D_ as g,r_ as h,Ee as i,s as j,Sn as k,dy as l,Hy as m,By as n,Fu as o,he as r,Jo as u,Ly as w};
