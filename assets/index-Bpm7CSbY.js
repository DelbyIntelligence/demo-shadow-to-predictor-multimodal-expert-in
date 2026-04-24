(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function g_(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var dd={exports:{}},Uo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qv;function ES(){if(qv)return Uo;qv=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:s,type:r,key:f,ref:l!==void 0?l:null,props:c}}return Uo.Fragment=e,Uo.jsx=i,Uo.jsxs=i,Uo}var Yv;function bS(){return Yv||(Yv=1,dd.exports=ES()),dd.exports}var g=bS(),hd={exports:{}},nt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zv;function TS(){if(Zv)return nt;Zv=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),y=Symbol.iterator;function E(z){return z===null||typeof z!="object"?null:(z=y&&z[y]||z["@@iterator"],typeof z=="function"?z:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,M={};function x(z,ne,ye){this.props=z,this.context=ne,this.refs=M,this.updater=ye||b}x.prototype.isReactComponent={},x.prototype.setState=function(z,ne){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ne,"setState")},x.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function U(){}U.prototype=x.prototype;function L(z,ne,ye){this.props=z,this.context=ne,this.refs=M,this.updater=ye||b}var N=L.prototype=new U;N.constructor=L,T(N,x.prototype),N.isPureReactComponent=!0;var G=Array.isArray;function F(){}var P={H:null,A:null,T:null,S:null},j=Object.prototype.hasOwnProperty;function D(z,ne,ye){var Y=ye.ref;return{$$typeof:s,type:z,key:ne,ref:Y!==void 0?Y:null,props:ye}}function C(z,ne){return D(z.type,ne,z.props)}function H(z){return typeof z=="object"&&z!==null&&z.$$typeof===s}function se(z){var ne={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(ye){return ne[ye]})}var te=/\/+/g;function ue(z,ne){return typeof z=="object"&&z!==null&&z.key!=null?se(""+z.key):ne.toString(36)}function he(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(F,F):(z.status="pending",z.then(function(ne){z.status==="pending"&&(z.status="fulfilled",z.value=ne)},function(ne){z.status==="pending"&&(z.status="rejected",z.reason=ne)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function B(z,ne,ye,Y,de){var Ee=typeof z;(Ee==="undefined"||Ee==="boolean")&&(z=null);var Se=!1;if(z===null)Se=!0;else switch(Ee){case"bigint":case"string":case"number":Se=!0;break;case"object":switch(z.$$typeof){case s:case e:Se=!0;break;case v:return Se=z._init,B(Se(z._payload),ne,ye,Y,de)}}if(Se)return de=de(z),Se=Y===""?"."+ue(z,0):Y,G(de)?(ye="",Se!=null&&(ye=Se.replace(te,"$&/")+"/"),B(de,ne,ye,"",function(it){return it})):de!=null&&(H(de)&&(de=C(de,ye+(de.key==null||z&&z.key===de.key?"":(""+de.key).replace(te,"$&/")+"/")+Se)),ne.push(de)),1;Se=0;var Ge=Y===""?".":Y+":";if(G(z))for(var He=0;He<z.length;He++)Y=z[He],Ee=Ge+ue(Y,He),Se+=B(Y,ne,ye,Ee,de);else if(He=E(z),typeof He=="function")for(z=He.call(z),He=0;!(Y=z.next()).done;)Y=Y.value,Ee=Ge+ue(Y,He++),Se+=B(Y,ne,ye,Ee,de);else if(Ee==="object"){if(typeof z.then=="function")return B(he(z),ne,ye,Y,de);throw ne=String(z),Error("Objects are not valid as a React child (found: "+(ne==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ne)+"). If you meant to render a collection of children, use an array instead.")}return Se}function Q(z,ne,ye){if(z==null)return z;var Y=[],de=0;return B(z,Y,"","",function(Ee){return ne.call(ye,Ee,de++)}),Y}function K(z){if(z._status===-1){var ne=z._result;ne=ne(),ne.then(function(ye){(z._status===0||z._status===-1)&&(z._status=1,z._result=ye)},function(ye){(z._status===0||z._status===-1)&&(z._status=2,z._result=ye)}),z._status===-1&&(z._status=0,z._result=ne)}if(z._status===1)return z._result.default;throw z._result}var Me=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ne=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(ne))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},Te={map:Q,forEach:function(z,ne,ye){Q(z,function(){ne.apply(this,arguments)},ye)},count:function(z){var ne=0;return Q(z,function(){ne++}),ne},toArray:function(z){return Q(z,function(ne){return ne})||[]},only:function(z){if(!H(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return nt.Activity=_,nt.Children=Te,nt.Component=x,nt.Fragment=i,nt.Profiler=l,nt.PureComponent=L,nt.StrictMode=r,nt.Suspense=m,nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,nt.__COMPILER_RUNTIME={__proto__:null,c:function(z){return P.H.useMemoCache(z)}},nt.cache=function(z){return function(){return z.apply(null,arguments)}},nt.cacheSignal=function(){return null},nt.cloneElement=function(z,ne,ye){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var Y=T({},z.props),de=z.key;if(ne!=null)for(Ee in ne.key!==void 0&&(de=""+ne.key),ne)!j.call(ne,Ee)||Ee==="key"||Ee==="__self"||Ee==="__source"||Ee==="ref"&&ne.ref===void 0||(Y[Ee]=ne[Ee]);var Ee=arguments.length-2;if(Ee===1)Y.children=ye;else if(1<Ee){for(var Se=Array(Ee),Ge=0;Ge<Ee;Ge++)Se[Ge]=arguments[Ge+2];Y.children=Se}return D(z.type,de,Y)},nt.createContext=function(z){return z={$$typeof:f,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},nt.createElement=function(z,ne,ye){var Y,de={},Ee=null;if(ne!=null)for(Y in ne.key!==void 0&&(Ee=""+ne.key),ne)j.call(ne,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(de[Y]=ne[Y]);var Se=arguments.length-2;if(Se===1)de.children=ye;else if(1<Se){for(var Ge=Array(Se),He=0;He<Se;He++)Ge[He]=arguments[He+2];de.children=Ge}if(z&&z.defaultProps)for(Y in Se=z.defaultProps,Se)de[Y]===void 0&&(de[Y]=Se[Y]);return D(z,Ee,de)},nt.createRef=function(){return{current:null}},nt.forwardRef=function(z){return{$$typeof:d,render:z}},nt.isValidElement=H,nt.lazy=function(z){return{$$typeof:v,_payload:{_status:-1,_result:z},_init:K}},nt.memo=function(z,ne){return{$$typeof:p,type:z,compare:ne===void 0?null:ne}},nt.startTransition=function(z){var ne=P.T,ye={};P.T=ye;try{var Y=z(),de=P.S;de!==null&&de(ye,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(F,Me)}catch(Ee){Me(Ee)}finally{ne!==null&&ye.types!==null&&(ne.types=ye.types),P.T=ne}},nt.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},nt.use=function(z){return P.H.use(z)},nt.useActionState=function(z,ne,ye){return P.H.useActionState(z,ne,ye)},nt.useCallback=function(z,ne){return P.H.useCallback(z,ne)},nt.useContext=function(z){return P.H.useContext(z)},nt.useDebugValue=function(){},nt.useDeferredValue=function(z,ne){return P.H.useDeferredValue(z,ne)},nt.useEffect=function(z,ne){return P.H.useEffect(z,ne)},nt.useEffectEvent=function(z){return P.H.useEffectEvent(z)},nt.useId=function(){return P.H.useId()},nt.useImperativeHandle=function(z,ne,ye){return P.H.useImperativeHandle(z,ne,ye)},nt.useInsertionEffect=function(z,ne){return P.H.useInsertionEffect(z,ne)},nt.useLayoutEffect=function(z,ne){return P.H.useLayoutEffect(z,ne)},nt.useMemo=function(z,ne){return P.H.useMemo(z,ne)},nt.useOptimistic=function(z,ne){return P.H.useOptimistic(z,ne)},nt.useReducer=function(z,ne,ye){return P.H.useReducer(z,ne,ye)},nt.useRef=function(z){return P.H.useRef(z)},nt.useState=function(z){return P.H.useState(z)},nt.useSyncExternalStore=function(z,ne,ye){return P.H.useSyncExternalStore(z,ne,ye)},nt.useTransition=function(){return P.H.useTransition()},nt.version="19.2.5",nt}var Kv;function kh(){return Kv||(Kv=1,hd.exports=TS()),hd.exports}var $=kh();const AS=g_($);var md={exports:{}},Oo={},pd={exports:{}},gd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qv;function RS(){return Qv||(Qv=1,(function(s){function e(B,Q){var K=B.length;B.push(Q);e:for(;0<K;){var Me=K-1>>>1,Te=B[Me];if(0<l(Te,Q))B[Me]=Q,B[K]=Te,K=Me;else break e}}function i(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var Q=B[0],K=B.pop();if(K!==Q){B[0]=K;e:for(var Me=0,Te=B.length,z=Te>>>1;Me<z;){var ne=2*(Me+1)-1,ye=B[ne],Y=ne+1,de=B[Y];if(0>l(ye,K))Y<Te&&0>l(de,ye)?(B[Me]=de,B[Y]=K,Me=Y):(B[Me]=ye,B[ne]=K,Me=ne);else if(Y<Te&&0>l(de,K))B[Me]=de,B[Y]=K,Me=Y;else break e}}return Q}function l(B,Q){var K=B.sortIndex-Q.sortIndex;return K!==0?K:B.id-Q.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var f=Date,d=f.now();s.unstable_now=function(){return f.now()-d}}var m=[],p=[],v=1,_=null,y=3,E=!1,b=!1,T=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function N(B){for(var Q=i(p);Q!==null;){if(Q.callback===null)r(p);else if(Q.startTime<=B)r(p),Q.sortIndex=Q.expirationTime,e(m,Q);else break;Q=i(p)}}function G(B){if(T=!1,N(B),!b)if(i(m)!==null)b=!0,F||(F=!0,se());else{var Q=i(p);Q!==null&&he(G,Q.startTime-B)}}var F=!1,P=-1,j=5,D=-1;function C(){return M?!0:!(s.unstable_now()-D<j)}function H(){if(M=!1,F){var B=s.unstable_now();D=B;var Q=!0;try{e:{b=!1,T&&(T=!1,U(P),P=-1),E=!0;var K=y;try{t:{for(N(B),_=i(m);_!==null&&!(_.expirationTime>B&&C());){var Me=_.callback;if(typeof Me=="function"){_.callback=null,y=_.priorityLevel;var Te=Me(_.expirationTime<=B);if(B=s.unstable_now(),typeof Te=="function"){_.callback=Te,N(B),Q=!0;break t}_===i(m)&&r(m),N(B)}else r(m);_=i(m)}if(_!==null)Q=!0;else{var z=i(p);z!==null&&he(G,z.startTime-B),Q=!1}}break e}finally{_=null,y=K,E=!1}Q=void 0}}finally{Q?se():F=!1}}}var se;if(typeof L=="function")se=function(){L(H)};else if(typeof MessageChannel<"u"){var te=new MessageChannel,ue=te.port2;te.port1.onmessage=H,se=function(){ue.postMessage(null)}}else se=function(){x(H,0)};function he(B,Q){P=x(function(){B(s.unstable_now())},Q)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(B){B.callback=null},s.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):j=0<B?Math.floor(1e3/B):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_next=function(B){switch(y){case 1:case 2:case 3:var Q=3;break;default:Q=y}var K=y;y=Q;try{return B()}finally{y=K}},s.unstable_requestPaint=function(){M=!0},s.unstable_runWithPriority=function(B,Q){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var K=y;y=B;try{return Q()}finally{y=K}},s.unstable_scheduleCallback=function(B,Q,K){var Me=s.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?Me+K:Me):K=Me,B){case 1:var Te=-1;break;case 2:Te=250;break;case 5:Te=1073741823;break;case 4:Te=1e4;break;default:Te=5e3}return Te=K+Te,B={id:v++,callback:Q,priorityLevel:B,startTime:K,expirationTime:Te,sortIndex:-1},K>Me?(B.sortIndex=K,e(p,B),i(m)===null&&B===i(p)&&(T?(U(P),P=-1):T=!0,he(G,K-Me))):(B.sortIndex=Te,e(m,B),b||E||(b=!0,F||(F=!0,se()))),B},s.unstable_shouldYield=C,s.unstable_wrapCallback=function(B){var Q=y;return function(){var K=y;y=Q;try{return B.apply(this,arguments)}finally{y=K}}}})(gd)),gd}var Jv;function CS(){return Jv||(Jv=1,pd.exports=RS()),pd.exports}var vd={exports:{}},Tn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $v;function wS(){if($v)return Tn;$v=1;var s=kh();function e(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:m,containerInfo:p,implementation:v}}var f=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Tn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Tn.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return c(m,p,null,v)},Tn.flushSync=function(m){var p=f.T,v=r.p;try{if(f.T=null,r.p=2,m)return m()}finally{f.T=p,r.p=v,r.d.f()}},Tn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(m,p))},Tn.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},Tn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,_=d(v,p.crossOrigin),y=typeof p.integrity=="string"?p.integrity:void 0,E=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?r.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:_,integrity:y,fetchPriority:E}):v==="script"&&r.d.X(m,{crossOrigin:_,integrity:y,fetchPriority:E,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Tn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=d(p.as,p.crossOrigin);r.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&r.d.M(m)},Tn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,_=d(v,p.crossOrigin);r.d.L(m,v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Tn.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=d(p.as,p.crossOrigin);r.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else r.d.m(m)},Tn.requestFormReset=function(m){r.d.r(m)},Tn.unstable_batchedUpdates=function(m,p){return m(p)},Tn.useFormState=function(m,p,v){return f.H.useFormState(m,p,v)},Tn.useFormStatus=function(){return f.H.useHostTransitionStatus()},Tn.version="19.2.5",Tn}var e0;function NS(){if(e0)return vd.exports;e0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),vd.exports=wS(),vd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var t0;function DS(){if(t0)return Oo;t0=1;var s=CS(),e=kh(),i=NS();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var h=u.alternate;if(h===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===h.child){for(h=u.child;h;){if(h===a)return m(u),t;if(h===o)return m(u),n;h=h.sibling}throw Error(r(188))}if(a.return!==o.return)a=u,o=h;else{for(var S=!1,A=u.child;A;){if(A===a){S=!0,a=u,o=h;break}if(A===o){S=!0,o=u,a=h;break}A=A.sibling}if(!S){for(A=h.child;A;){if(A===a){S=!0,a=h,o=u;break}if(A===o){S=!0,o=h,a=u;break}A=A.sibling}if(!S)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var _=Object.assign,y=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),U=Symbol.for("react.consumer"),L=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),D=Symbol.for("react.activity"),C=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function se(t){return t===null||typeof t!="object"?null:(t=H&&t[H]||t["@@iterator"],typeof t=="function"?t:null)}var te=Symbol.for("react.client.reference");function ue(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===te?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case T:return"Fragment";case x:return"Profiler";case M:return"StrictMode";case G:return"Suspense";case F:return"SuspenseList";case D:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case b:return"Portal";case L:return t.displayName||"Context";case U:return(t._context.displayName||"Context")+".Consumer";case N:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case P:return n=t.displayName||null,n!==null?n:ue(t.type)||"Memo";case j:n=t._payload,t=t._init;try{return ue(t(n))}catch{}}return null}var he=Array.isArray,B=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K={pending:!1,data:null,method:null,action:null},Me=[],Te=-1;function z(t){return{current:t}}function ne(t){0>Te||(t.current=Me[Te],Me[Te]=null,Te--)}function ye(t,n){Te++,Me[Te]=t.current,t.current=n}var Y=z(null),de=z(null),Ee=z(null),Se=z(null);function Ge(t,n){switch(ye(Ee,n),ye(de,t),ye(Y,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?gv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=gv(n),t=vv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ne(Y),ye(Y,t)}function He(){ne(Y),ne(de),ne(Ee)}function it(t){t.memoizedState!==null&&ye(Se,t);var n=Y.current,a=vv(n,t.type);n!==a&&(ye(de,t),ye(Y,a))}function Ut(t){de.current===t&&(ne(Y),ne(de)),Se.current===t&&(ne(Se),wo._currentValue=K)}var ft,jt;function q(t){if(ft===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ft=n&&n[1]||"",jt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ft+t+jt}var Mn=!1;function ut(t,n){if(!t||Mn)return"";Mn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var _e=function(){throw Error()};if(Object.defineProperty(_e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_e,[])}catch(ce){var ie=ce}Reflect.construct(t,[],_e)}else{try{_e.call()}catch(ce){ie=ce}t.call(_e.prototype)}}else{try{throw Error()}catch(ce){ie=ce}(_e=t())&&typeof _e.catch=="function"&&_e.catch(function(){})}}catch(ce){if(ce&&ie&&typeof ce.stack=="string")return[ce.stack,ie.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=o.DetermineComponentFrameRoot(),S=h[0],A=h[1];if(S&&A){var I=S.split(`
`),ee=A.split(`
`);for(u=o=0;o<I.length&&!I[o].includes("DetermineComponentFrameRoot");)o++;for(;u<ee.length&&!ee[u].includes("DetermineComponentFrameRoot");)u++;if(o===I.length||u===ee.length)for(o=I.length-1,u=ee.length-1;1<=o&&0<=u&&I[o]!==ee[u];)u--;for(;1<=o&&0<=u;o--,u--)if(I[o]!==ee[u]){if(o!==1||u!==1)do if(o--,u--,0>u||I[o]!==ee[u]){var me=`
`+I[o].replace(" at new "," at ");return t.displayName&&me.includes("<anonymous>")&&(me=me.replace("<anonymous>",t.displayName)),me}while(1<=o&&0<=u);break}}}finally{Mn=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?q(a):""}function pt(t,n){switch(t.tag){case 26:case 27:case 5:return q(t.type);case 16:return q("Lazy");case 13:return t.child!==n&&n!==null?q("Suspense Fallback"):q("Suspense");case 19:return q("SuspenseList");case 0:case 15:return ut(t.type,!1);case 11:return ut(t.type.render,!1);case 1:return ut(t.type,!0);case 31:return q("Activity");default:return""}}function Ke(t){try{var n="",a=null;do n+=pt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var wt=Object.prototype.hasOwnProperty,Ye=s.unstable_scheduleCallback,O=s.unstable_cancelCallback,R=s.unstable_shouldYield,ae=s.unstable_requestPaint,pe=s.unstable_now,be=s.unstable_getCurrentPriorityLevel,ve=s.unstable_ImmediatePriority,We=s.unstable_UserBlockingPriority,Le=s.unstable_NormalPriority,ze=s.unstable_LowPriority,gt=s.unstable_IdlePriority,Re=s.log,Be=s.unstable_setDisableYieldValue,Ze=null,Xe=null;function Pe(t){if(typeof Re=="function"&&Be(t),Xe&&typeof Xe.setStrictMode=="function")try{Xe.setStrictMode(Ze,t)}catch{}}var $e=Math.clz32?Math.clz32:k,rt=Math.log,Ot=Math.LN2;function k(t){return t>>>=0,t===0?32:31-(rt(t)/Ot|0)|0}var Ce=256,fe=262144,xe=4194304;function we(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ue(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,h=t.suspendedLanes,S=t.pingedLanes;t=t.warmLanes;var A=o&134217727;return A!==0?(o=A&~h,o!==0?u=we(o):(S&=A,S!==0?u=we(S):a||(a=A&~t,a!==0&&(u=we(a))))):(A=o&~h,A!==0?u=we(A):S!==0?u=we(S):a||(a=o&~t,a!==0&&(u=we(a)))),u===0?0:n!==0&&n!==u&&(n&h)===0&&(h=u&-u,a=n&-n,h>=a||h===32&&(a&4194048)!==0)?n:u}function et(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function kt(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function sn(){var t=xe;return xe<<=1,(xe&62914560)===0&&(xe=4194304),t}function Mt(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function pn(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function hi(t,n,a,o,u,h){var S=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,I=t.expirationTimes,ee=t.hiddenUpdates;for(a=S&~a;0<a;){var me=31-$e(a),_e=1<<me;A[me]=0,I[me]=-1;var ie=ee[me];if(ie!==null)for(ee[me]=null,me=0;me<ie.length;me++){var ce=ie[me];ce!==null&&(ce.lane&=-536870913)}a&=~_e}o!==0&&Gs(t,o,0),h!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=h&~(S&~n))}function Gs(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-$e(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function Vs(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-$e(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function Ai(t,n){var a=n&-n;return a=(a&42)!==0?1:Ja(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ja(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ur(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function js(){var t=Q.p;return t!==0?t:(t=window.event,t===void 0?32:Hv(t.type))}function $a(t,n){var a=Q.p;try{return Q.p=t,n()}finally{Q.p=a}}var mi=Math.random().toString(36).slice(2),Yt="__reactFiber$"+mi,gn="__reactProps$"+mi,Bi="__reactContainer$"+mi,ks="__reactEvents$"+mi,ru="__reactListeners$"+mi,su="__reactHandles$"+mi,w="__reactResources$"+mi,W="__reactMarker$"+mi;function le(t){delete t[Yt],delete t[gn],delete t[ks],delete t[ru],delete t[su]}function oe(t){var n=t[Yt];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Bi]||a[Yt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=bv(t);t!==null;){if(a=t[Yt])return a;t=bv(t)}return n}t=a,a=t.parentNode}return null}function X(t){if(t=t[Yt]||t[Bi]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ae(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Ne(t){var n=t[w];return n||(n=t[w]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function De(t){t[W]=!0}var Ve=new Set,tt={};function Je(t,n){Ie(t,n),Ie(t+"Capture",n)}function Ie(t,n){for(tt[t]=n,t=0;t<n.length;t++)Ve.add(n[t])}var St=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Nt={},Pt={};function En(t){return wt.call(Pt,t)?!0:wt.call(Nt,t)?!1:St.test(t)?Pt[t]=!0:(Nt[t]=!0,!1)}function xt(t,n,a){if(En(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function je(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function on(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}function at(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Dn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function pa(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,h=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(S){a=""+S,h.call(this,S)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function vn(t){if(!t._valueTracker){var n=Dn(t)?"checked":"value";t._valueTracker=pa(t,n,""+t[n])}}function ga(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=Dn(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function Ct(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Jn=/[\n"\\]/g;function fn(t){return t.replace(Jn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function bn(t,n,a,o,u,h,S,A){t.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?t.type=S:t.removeAttribute("type"),n!=null?S==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+at(n)):t.value!==""+at(n)&&(t.value=""+at(n)):S!=="submit"&&S!=="reset"||t.removeAttribute("value"),n!=null?$n(t,S,at(n)):a!=null?$n(t,S,at(a)):o!=null&&t.removeAttribute("value"),u==null&&h!=null&&(t.defaultChecked=!!h),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+at(A):t.removeAttribute("name")}function pi(t,n,a,o,u,h,S,A){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(t.type=h),n!=null||a!=null){if(!(h!=="submit"&&h!=="reset"||n!=null)){vn(t);return}a=a!=null?""+at(a):"",n=n!=null?""+at(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=A?t.checked:!!o,t.defaultChecked=!!o,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(t.name=S),vn(t)}function $n(t,n,a){n==="number"&&Ct(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Ii(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+at(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function fm(t,n,a){if(n!=null&&(n=""+at(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+at(a):""}function dm(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(he(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=at(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),vn(t)}function Or(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var _x=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function hm(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||_x.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function mm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&hm(t,u,o)}else for(var h in n)n.hasOwnProperty(h)&&hm(t,h,n[h])}function ou(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function il(t){return yx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var lu=null;function cu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Pr=null,zr=null;function pm(t){var n=X(t);if(n&&(t=n.stateNode)){var a=t[gn]||null;e:switch(t=n.stateNode,n.type){case"input":if(bn(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+fn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[gn]||null;if(!u)throw Error(r(90));bn(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&ga(o)}break e;case"textarea":fm(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Ii(t,!!a.multiple,n,!1)}}}var uu=!1;function gm(t,n,a){if(uu)return t(n,a);uu=!0;try{var o=t(n);return o}finally{if(uu=!1,(Pr!==null||zr!==null)&&(kl(),Pr&&(n=Pr,t=zr,zr=Pr=null,pm(n),t)))for(n=0;n<t.length;n++)pm(t[n])}}function Ws(t,n){var a=t.stateNode;if(a===null)return null;var o=a[gn]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Hi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fu=!1;if(Hi)try{var Xs={};Object.defineProperty(Xs,"passive",{get:function(){fu=!0}}),window.addEventListener("test",Xs,Xs),window.removeEventListener("test",Xs,Xs)}catch{fu=!1}var va=null,du=null,al=null;function vm(){if(al)return al;var t,n=du,a=n.length,o,u="value"in va?va.value:va.textContent,h=u.length;for(t=0;t<a&&n[t]===u[t];t++);var S=a-t;for(o=1;o<=S&&n[a-o]===u[h-o];o++);return al=u.slice(t,1<o?1-o:void 0)}function rl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function sl(){return!0}function _m(){return!1}function Ln(t){function n(a,o,u,h,S){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=h,this.target=S,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(h):h[A]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?sl:_m,this.isPropagationStopped=_m,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=sl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=sl)},persist:function(){},isPersistent:sl}),n}var er={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ol=Ln(er),qs=_({},er,{view:0,detail:0}),Sx=Ln(qs),hu,mu,Ys,ll=_({},qs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ys&&(Ys&&t.type==="mousemove"?(hu=t.screenX-Ys.screenX,mu=t.screenY-Ys.screenY):mu=hu=0,Ys=t),hu)},movementY:function(t){return"movementY"in t?t.movementY:mu}}),xm=Ln(ll),Mx=_({},ll,{dataTransfer:0}),Ex=Ln(Mx),bx=_({},qs,{relatedTarget:0}),pu=Ln(bx),Tx=_({},er,{animationName:0,elapsedTime:0,pseudoElement:0}),Ax=Ln(Tx),Rx=_({},er,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Cx=Ln(Rx),wx=_({},er,{data:0}),ym=Ln(wx),Nx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ux(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Lx[t])?!!n[t]:!1}function gu(){return Ux}var Ox=_({},qs,{key:function(t){if(t.key){var n=Nx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=rl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Dx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gu,charCode:function(t){return t.type==="keypress"?rl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?rl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Px=Ln(Ox),zx=_({},ll,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sm=Ln(zx),Bx=_({},qs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gu}),Ix=Ln(Bx),Fx=_({},er,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hx=Ln(Fx),Gx=_({},ll,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Vx=Ln(Gx),jx=_({},er,{newState:0,oldState:0}),kx=Ln(jx),Wx=[9,13,27,32],vu=Hi&&"CompositionEvent"in window,Zs=null;Hi&&"documentMode"in document&&(Zs=document.documentMode);var Xx=Hi&&"TextEvent"in window&&!Zs,Mm=Hi&&(!vu||Zs&&8<Zs&&11>=Zs),Em=" ",bm=!1;function Tm(t,n){switch(t){case"keyup":return Wx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Am(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Br=!1;function qx(t,n){switch(t){case"compositionend":return Am(n);case"keypress":return n.which!==32?null:(bm=!0,Em);case"textInput":return t=n.data,t===Em&&bm?null:t;default:return null}}function Yx(t,n){if(Br)return t==="compositionend"||!vu&&Tm(t,n)?(t=vm(),al=du=va=null,Br=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Mm&&n.locale!=="ko"?null:n.data;default:return null}}var Zx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Zx[t.type]:n==="textarea"}function Cm(t,n,a,o){Pr?zr?zr.push(o):zr=[o]:Pr=o,n=Ql(n,"onChange"),0<n.length&&(a=new ol("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var Ks=null,Qs=null;function Kx(t){uv(t,0)}function cl(t){var n=Ae(t);if(ga(n))return t}function wm(t,n){if(t==="change")return n}var Nm=!1;if(Hi){var _u;if(Hi){var xu="oninput"in document;if(!xu){var Dm=document.createElement("div");Dm.setAttribute("oninput","return;"),xu=typeof Dm.oninput=="function"}_u=xu}else _u=!1;Nm=_u&&(!document.documentMode||9<document.documentMode)}function Lm(){Ks&&(Ks.detachEvent("onpropertychange",Um),Qs=Ks=null)}function Um(t){if(t.propertyName==="value"&&cl(Qs)){var n=[];Cm(n,Qs,t,cu(t)),gm(Kx,n)}}function Qx(t,n,a){t==="focusin"?(Lm(),Ks=n,Qs=a,Ks.attachEvent("onpropertychange",Um)):t==="focusout"&&Lm()}function Jx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return cl(Qs)}function $x(t,n){if(t==="click")return cl(n)}function ey(t,n){if(t==="input"||t==="change")return cl(n)}function ty(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var jn=typeof Object.is=="function"?Object.is:ty;function Js(t,n){if(jn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!wt.call(n,u)||!jn(t[u],n[u]))return!1}return!0}function Om(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Pm(t,n){var a=Om(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Om(a)}}function zm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?zm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Bm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Ct(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Ct(t.document)}return n}function yu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var ny=Hi&&"documentMode"in document&&11>=document.documentMode,Ir=null,Su=null,$s=null,Mu=!1;function Im(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Mu||Ir==null||Ir!==Ct(o)||(o=Ir,"selectionStart"in o&&yu(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),$s&&Js($s,o)||($s=o,o=Ql(Su,"onSelect"),0<o.length&&(n=new ol("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Ir)))}function tr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Fr={animationend:tr("Animation","AnimationEnd"),animationiteration:tr("Animation","AnimationIteration"),animationstart:tr("Animation","AnimationStart"),transitionrun:tr("Transition","TransitionRun"),transitionstart:tr("Transition","TransitionStart"),transitioncancel:tr("Transition","TransitionCancel"),transitionend:tr("Transition","TransitionEnd")},Eu={},Fm={};Hi&&(Fm=document.createElement("div").style,"AnimationEvent"in window||(delete Fr.animationend.animation,delete Fr.animationiteration.animation,delete Fr.animationstart.animation),"TransitionEvent"in window||delete Fr.transitionend.transition);function nr(t){if(Eu[t])return Eu[t];if(!Fr[t])return t;var n=Fr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Fm)return Eu[t]=n[a];return t}var Hm=nr("animationend"),Gm=nr("animationiteration"),Vm=nr("animationstart"),iy=nr("transitionrun"),ay=nr("transitionstart"),ry=nr("transitioncancel"),jm=nr("transitionend"),km=new Map,bu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");bu.push("scrollEnd");function gi(t,n){km.set(t,n),Je(n,[t])}var ul=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ei=[],Hr=0,Tu=0;function fl(){for(var t=Hr,n=Tu=Hr=0;n<t;){var a=ei[n];ei[n++]=null;var o=ei[n];ei[n++]=null;var u=ei[n];ei[n++]=null;var h=ei[n];if(ei[n++]=null,o!==null&&u!==null){var S=o.pending;S===null?u.next=u:(u.next=S.next,S.next=u),o.pending=u}h!==0&&Wm(a,u,h)}}function dl(t,n,a,o){ei[Hr++]=t,ei[Hr++]=n,ei[Hr++]=a,ei[Hr++]=o,Tu|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Au(t,n,a,o){return dl(t,n,a,o),hl(t)}function ir(t,n){return dl(t,null,null,n),hl(t)}function Wm(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,h=t.return;h!==null;)h.childLanes|=a,o=h.alternate,o!==null&&(o.childLanes|=a),h.tag===22&&(t=h.stateNode,t===null||t._visibility&1||(u=!0)),t=h,h=h.return;return t.tag===3?(h=t.stateNode,u&&n!==null&&(u=31-$e(a),t=h.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),h):null}function hl(t){if(50<Mo)throw Mo=0,zf=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Gr={};function sy(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kn(t,n,a,o){return new sy(t,n,a,o)}function Ru(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Gi(t,n){var a=t.alternate;return a===null?(a=kn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Xm(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function ml(t,n,a,o,u,h){var S=0;if(o=t,typeof t=="function")Ru(t)&&(S=1);else if(typeof t=="string")S=fS(t,a,Y.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case D:return t=kn(31,a,n,u),t.elementType=D,t.lanes=h,t;case T:return ar(a.children,u,h,n);case M:S=8,u|=24;break;case x:return t=kn(12,a,n,u|2),t.elementType=x,t.lanes=h,t;case G:return t=kn(13,a,n,u),t.elementType=G,t.lanes=h,t;case F:return t=kn(19,a,n,u),t.elementType=F,t.lanes=h,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case L:S=10;break e;case U:S=9;break e;case N:S=11;break e;case P:S=14;break e;case j:S=16,o=null;break e}S=29,a=Error(r(130,t===null?"null":typeof t,"")),o=null}return n=kn(S,a,n,u),n.elementType=t,n.type=o,n.lanes=h,n}function ar(t,n,a,o){return t=kn(7,t,o,n),t.lanes=a,t}function Cu(t,n,a){return t=kn(6,t,null,n),t.lanes=a,t}function qm(t){var n=kn(18,null,null,0);return n.stateNode=t,n}function wu(t,n,a){return n=kn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Ym=new WeakMap;function ti(t,n){if(typeof t=="object"&&t!==null){var a=Ym.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Ke(n)},Ym.set(t,n),n)}return{value:t,source:n,stack:Ke(n)}}var Vr=[],jr=0,pl=null,eo=0,ni=[],ii=0,_a=null,Ri=1,Ci="";function Vi(t,n){Vr[jr++]=eo,Vr[jr++]=pl,pl=t,eo=n}function Zm(t,n,a){ni[ii++]=Ri,ni[ii++]=Ci,ni[ii++]=_a,_a=t;var o=Ri;t=Ci;var u=32-$e(o)-1;o&=~(1<<u),a+=1;var h=32-$e(n)+u;if(30<h){var S=u-u%5;h=(o&(1<<S)-1).toString(32),o>>=S,u-=S,Ri=1<<32-$e(n)+u|a<<u|o,Ci=h+t}else Ri=1<<h|a<<u|o,Ci=t}function Nu(t){t.return!==null&&(Vi(t,1),Zm(t,1,0))}function Du(t){for(;t===pl;)pl=Vr[--jr],Vr[jr]=null,eo=Vr[--jr],Vr[jr]=null;for(;t===_a;)_a=ni[--ii],ni[ii]=null,Ci=ni[--ii],ni[ii]=null,Ri=ni[--ii],ni[ii]=null}function Km(t,n){ni[ii++]=Ri,ni[ii++]=Ci,ni[ii++]=_a,Ri=n.id,Ci=n.overflow,_a=t}var _n=null,Gt=null,yt=!1,xa=null,ai=!1,Lu=Error(r(519));function ya(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw to(ti(n,t)),Lu}function Qm(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[Yt]=t,n[gn]=o,a){case"dialog":ht("cancel",n),ht("close",n);break;case"iframe":case"object":case"embed":ht("load",n);break;case"video":case"audio":for(a=0;a<bo.length;a++)ht(bo[a],n);break;case"source":ht("error",n);break;case"img":case"image":case"link":ht("error",n),ht("load",n);break;case"details":ht("toggle",n);break;case"input":ht("invalid",n),pi(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":ht("invalid",n);break;case"textarea":ht("invalid",n),dm(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||mv(n.textContent,a)?(o.popover!=null&&(ht("beforetoggle",n),ht("toggle",n)),o.onScroll!=null&&ht("scroll",n),o.onScrollEnd!=null&&ht("scrollend",n),o.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||ya(t,!0)}function Jm(t){for(_n=t.return;_n;)switch(_n.tag){case 5:case 31:case 13:ai=!1;return;case 27:case 3:ai=!0;return;default:_n=_n.return}}function kr(t){if(t!==_n)return!1;if(!yt)return Jm(t),yt=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Qf(t.type,t.memoizedProps)),a=!a),a&&Gt&&ya(t),Jm(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Gt=Ev(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Gt=Ev(t)}else n===27?(n=Gt,Oa(t.type)?(t=nd,nd=null,Gt=t):Gt=n):Gt=_n?si(t.stateNode.nextSibling):null;return!0}function rr(){Gt=_n=null,yt=!1}function Uu(){var t=xa;return t!==null&&(zn===null?zn=t:zn.push.apply(zn,t),xa=null),t}function to(t){xa===null?xa=[t]:xa.push(t)}var Ou=z(null),sr=null,ji=null;function Sa(t,n,a){ye(Ou,n._currentValue),n._currentValue=a}function ki(t){t._currentValue=Ou.current,ne(Ou)}function Pu(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function zu(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var h=u.dependencies;if(h!==null){var S=u.child;h=h.firstContext;e:for(;h!==null;){var A=h;h=u;for(var I=0;I<n.length;I++)if(A.context===n[I]){h.lanes|=a,A=h.alternate,A!==null&&(A.lanes|=a),Pu(h.return,a,t),o||(S=null);break e}h=A.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(r(341));S.lanes|=a,h=S.alternate,h!==null&&(h.lanes|=a),Pu(S,a,t),S=null}else S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===t){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function Wr(t,n,a,o){t=null;for(var u=n,h=!1;u!==null;){if(!h){if((u.flags&524288)!==0)h=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(r(387));if(S=S.memoizedProps,S!==null){var A=u.type;jn(u.pendingProps.value,S.value)||(t!==null?t.push(A):t=[A])}}else if(u===Se.current){if(S=u.alternate,S===null)throw Error(r(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(wo):t=[wo])}u=u.return}t!==null&&zu(n,t,a,o),n.flags|=262144}function gl(t){for(t=t.firstContext;t!==null;){if(!jn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function or(t){sr=t,ji=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function xn(t){return $m(sr,t)}function vl(t,n){return sr===null&&or(t),$m(t,n)}function $m(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ji===null){if(t===null)throw Error(r(308));ji=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ji=ji.next=n;return a}var oy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},ly=s.unstable_scheduleCallback,cy=s.unstable_NormalPriority,en={$$typeof:L,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Bu(){return{controller:new oy,data:new Map,refCount:0}}function no(t){t.refCount--,t.refCount===0&&ly(cy,function(){t.controller.abort()})}var io=null,Iu=0,Xr=0,qr=null;function uy(t,n){if(io===null){var a=io=[];Iu=0,Xr=Vf(),qr={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Iu++,n.then(ep,ep),n}function ep(){if(--Iu===0&&io!==null){qr!==null&&(qr.status="fulfilled");var t=io;io=null,Xr=0,qr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function fy(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var tp=B.S;B.S=function(t,n){Ig=pe(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&uy(t,n),tp!==null&&tp(t,n)};var lr=z(null);function Fu(){var t=lr.current;return t!==null?t:Ht.pooledCache}function _l(t,n){n===null?ye(lr,lr.current):ye(lr,n.pool)}function np(){var t=Fu();return t===null?null:{parent:en._currentValue,pool:t}}var Yr=Error(r(460)),Hu=Error(r(474)),xl=Error(r(542)),yl={then:function(){}};function ip(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ap(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,sp(t),t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=Ht,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,sp(t),t}throw ur=n,Yr}}function cr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ur=a,Yr):a}}var ur=null;function rp(){if(ur===null)throw Error(r(459));var t=ur;return ur=null,t}function sp(t){if(t===Yr||t===xl)throw Error(r(483))}var Zr=null,ao=0;function Sl(t){var n=ao;return ao+=1,Zr===null&&(Zr=[]),ap(Zr,t,n)}function ro(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Ml(t,n){throw n.$$typeof===y?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function op(t){function n(Z,V){if(t){var J=Z.deletions;J===null?(Z.deletions=[V],Z.flags|=16):J.push(V)}}function a(Z,V){if(!t)return null;for(;V!==null;)n(Z,V),V=V.sibling;return null}function o(Z){for(var V=new Map;Z!==null;)Z.key!==null?V.set(Z.key,Z):V.set(Z.index,Z),Z=Z.sibling;return V}function u(Z,V){return Z=Gi(Z,V),Z.index=0,Z.sibling=null,Z}function h(Z,V,J){return Z.index=J,t?(J=Z.alternate,J!==null?(J=J.index,J<V?(Z.flags|=67108866,V):J):(Z.flags|=67108866,V)):(Z.flags|=1048576,V)}function S(Z){return t&&Z.alternate===null&&(Z.flags|=67108866),Z}function A(Z,V,J,ge){return V===null||V.tag!==6?(V=Cu(J,Z.mode,ge),V.return=Z,V):(V=u(V,J),V.return=Z,V)}function I(Z,V,J,ge){var qe=J.type;return qe===T?me(Z,V,J.props.children,ge,J.key):V!==null&&(V.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===j&&cr(qe)===V.type)?(V=u(V,J.props),ro(V,J),V.return=Z,V):(V=ml(J.type,J.key,J.props,null,Z.mode,ge),ro(V,J),V.return=Z,V)}function ee(Z,V,J,ge){return V===null||V.tag!==4||V.stateNode.containerInfo!==J.containerInfo||V.stateNode.implementation!==J.implementation?(V=wu(J,Z.mode,ge),V.return=Z,V):(V=u(V,J.children||[]),V.return=Z,V)}function me(Z,V,J,ge,qe){return V===null||V.tag!==7?(V=ar(J,Z.mode,ge,qe),V.return=Z,V):(V=u(V,J),V.return=Z,V)}function _e(Z,V,J){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Cu(""+V,Z.mode,J),V.return=Z,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case E:return J=ml(V.type,V.key,V.props,null,Z.mode,J),ro(J,V),J.return=Z,J;case b:return V=wu(V,Z.mode,J),V.return=Z,V;case j:return V=cr(V),_e(Z,V,J)}if(he(V)||se(V))return V=ar(V,Z.mode,J,null),V.return=Z,V;if(typeof V.then=="function")return _e(Z,Sl(V),J);if(V.$$typeof===L)return _e(Z,vl(Z,V),J);Ml(Z,V)}return null}function ie(Z,V,J,ge){var qe=V!==null?V.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return qe!==null?null:A(Z,V,""+J,ge);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case E:return J.key===qe?I(Z,V,J,ge):null;case b:return J.key===qe?ee(Z,V,J,ge):null;case j:return J=cr(J),ie(Z,V,J,ge)}if(he(J)||se(J))return qe!==null?null:me(Z,V,J,ge,null);if(typeof J.then=="function")return ie(Z,V,Sl(J),ge);if(J.$$typeof===L)return ie(Z,V,vl(Z,J),ge);Ml(Z,J)}return null}function ce(Z,V,J,ge,qe){if(typeof ge=="string"&&ge!==""||typeof ge=="number"||typeof ge=="bigint")return Z=Z.get(J)||null,A(V,Z,""+ge,qe);if(typeof ge=="object"&&ge!==null){switch(ge.$$typeof){case E:return Z=Z.get(ge.key===null?J:ge.key)||null,I(V,Z,ge,qe);case b:return Z=Z.get(ge.key===null?J:ge.key)||null,ee(V,Z,ge,qe);case j:return ge=cr(ge),ce(Z,V,J,ge,qe)}if(he(ge)||se(ge))return Z=Z.get(J)||null,me(V,Z,ge,qe,null);if(typeof ge.then=="function")return ce(Z,V,J,Sl(ge),qe);if(ge.$$typeof===L)return ce(Z,V,J,vl(V,ge),qe);Ml(V,ge)}return null}function Fe(Z,V,J,ge){for(var qe=null,bt=null,ke=V,ot=V=0,_t=null;ke!==null&&ot<J.length;ot++){ke.index>ot?(_t=ke,ke=null):_t=ke.sibling;var Tt=ie(Z,ke,J[ot],ge);if(Tt===null){ke===null&&(ke=_t);break}t&&ke&&Tt.alternate===null&&n(Z,ke),V=h(Tt,V,ot),bt===null?qe=Tt:bt.sibling=Tt,bt=Tt,ke=_t}if(ot===J.length)return a(Z,ke),yt&&Vi(Z,ot),qe;if(ke===null){for(;ot<J.length;ot++)ke=_e(Z,J[ot],ge),ke!==null&&(V=h(ke,V,ot),bt===null?qe=ke:bt.sibling=ke,bt=ke);return yt&&Vi(Z,ot),qe}for(ke=o(ke);ot<J.length;ot++)_t=ce(ke,Z,ot,J[ot],ge),_t!==null&&(t&&_t.alternate!==null&&ke.delete(_t.key===null?ot:_t.key),V=h(_t,V,ot),bt===null?qe=_t:bt.sibling=_t,bt=_t);return t&&ke.forEach(function(Fa){return n(Z,Fa)}),yt&&Vi(Z,ot),qe}function Qe(Z,V,J,ge){if(J==null)throw Error(r(151));for(var qe=null,bt=null,ke=V,ot=V=0,_t=null,Tt=J.next();ke!==null&&!Tt.done;ot++,Tt=J.next()){ke.index>ot?(_t=ke,ke=null):_t=ke.sibling;var Fa=ie(Z,ke,Tt.value,ge);if(Fa===null){ke===null&&(ke=_t);break}t&&ke&&Fa.alternate===null&&n(Z,ke),V=h(Fa,V,ot),bt===null?qe=Fa:bt.sibling=Fa,bt=Fa,ke=_t}if(Tt.done)return a(Z,ke),yt&&Vi(Z,ot),qe;if(ke===null){for(;!Tt.done;ot++,Tt=J.next())Tt=_e(Z,Tt.value,ge),Tt!==null&&(V=h(Tt,V,ot),bt===null?qe=Tt:bt.sibling=Tt,bt=Tt);return yt&&Vi(Z,ot),qe}for(ke=o(ke);!Tt.done;ot++,Tt=J.next())Tt=ce(ke,Z,ot,Tt.value,ge),Tt!==null&&(t&&Tt.alternate!==null&&ke.delete(Tt.key===null?ot:Tt.key),V=h(Tt,V,ot),bt===null?qe=Tt:bt.sibling=Tt,bt=Tt);return t&&ke.forEach(function(MS){return n(Z,MS)}),yt&&Vi(Z,ot),qe}function It(Z,V,J,ge){if(typeof J=="object"&&J!==null&&J.type===T&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case E:e:{for(var qe=J.key;V!==null;){if(V.key===qe){if(qe=J.type,qe===T){if(V.tag===7){a(Z,V.sibling),ge=u(V,J.props.children),ge.return=Z,Z=ge;break e}}else if(V.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===j&&cr(qe)===V.type){a(Z,V.sibling),ge=u(V,J.props),ro(ge,J),ge.return=Z,Z=ge;break e}a(Z,V);break}else n(Z,V);V=V.sibling}J.type===T?(ge=ar(J.props.children,Z.mode,ge,J.key),ge.return=Z,Z=ge):(ge=ml(J.type,J.key,J.props,null,Z.mode,ge),ro(ge,J),ge.return=Z,Z=ge)}return S(Z);case b:e:{for(qe=J.key;V!==null;){if(V.key===qe)if(V.tag===4&&V.stateNode.containerInfo===J.containerInfo&&V.stateNode.implementation===J.implementation){a(Z,V.sibling),ge=u(V,J.children||[]),ge.return=Z,Z=ge;break e}else{a(Z,V);break}else n(Z,V);V=V.sibling}ge=wu(J,Z.mode,ge),ge.return=Z,Z=ge}return S(Z);case j:return J=cr(J),It(Z,V,J,ge)}if(he(J))return Fe(Z,V,J,ge);if(se(J)){if(qe=se(J),typeof qe!="function")throw Error(r(150));return J=qe.call(J),Qe(Z,V,J,ge)}if(typeof J.then=="function")return It(Z,V,Sl(J),ge);if(J.$$typeof===L)return It(Z,V,vl(Z,J),ge);Ml(Z,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,V!==null&&V.tag===6?(a(Z,V.sibling),ge=u(V,J),ge.return=Z,Z=ge):(a(Z,V),ge=Cu(J,Z.mode,ge),ge.return=Z,Z=ge),S(Z)):a(Z,V)}return function(Z,V,J,ge){try{ao=0;var qe=It(Z,V,J,ge);return Zr=null,qe}catch(ke){if(ke===Yr||ke===xl)throw ke;var bt=kn(29,ke,null,Z.mode);return bt.lanes=ge,bt.return=Z,bt}finally{}}}var fr=op(!0),lp=op(!1),Ma=!1;function Gu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Vu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ea(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ba(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(At&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=hl(t),Wm(t,null,a),n}return dl(t,o,n,a),hl(t)}function so(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Vs(t,a)}}function ju(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,h=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};h===null?u=h=S:h=h.next=S,a=a.next}while(a!==null);h===null?u=h=n:h=h.next=n}else u=h=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:h,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var ku=!1;function oo(){if(ku){var t=qr;if(t!==null)throw t}}function lo(t,n,a,o){ku=!1;var u=t.updateQueue;Ma=!1;var h=u.firstBaseUpdate,S=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var I=A,ee=I.next;I.next=null,S===null?h=ee:S.next=ee,S=I;var me=t.alternate;me!==null&&(me=me.updateQueue,A=me.lastBaseUpdate,A!==S&&(A===null?me.firstBaseUpdate=ee:A.next=ee,me.lastBaseUpdate=I))}if(h!==null){var _e=u.baseState;S=0,me=ee=I=null,A=h;do{var ie=A.lane&-536870913,ce=ie!==A.lane;if(ce?(vt&ie)===ie:(o&ie)===ie){ie!==0&&ie===Xr&&(ku=!0),me!==null&&(me=me.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var Fe=t,Qe=A;ie=n;var It=a;switch(Qe.tag){case 1:if(Fe=Qe.payload,typeof Fe=="function"){_e=Fe.call(It,_e,ie);break e}_e=Fe;break e;case 3:Fe.flags=Fe.flags&-65537|128;case 0:if(Fe=Qe.payload,ie=typeof Fe=="function"?Fe.call(It,_e,ie):Fe,ie==null)break e;_e=_({},_e,ie);break e;case 2:Ma=!0}}ie=A.callback,ie!==null&&(t.flags|=64,ce&&(t.flags|=8192),ce=u.callbacks,ce===null?u.callbacks=[ie]:ce.push(ie))}else ce={lane:ie,tag:A.tag,payload:A.payload,callback:A.callback,next:null},me===null?(ee=me=ce,I=_e):me=me.next=ce,S|=ie;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;ce=A,A=ce.next,ce.next=null,u.lastBaseUpdate=ce,u.shared.pending=null}}while(!0);me===null&&(I=_e),u.baseState=I,u.firstBaseUpdate=ee,u.lastBaseUpdate=me,h===null&&(u.shared.lanes=0),wa|=S,t.lanes=S,t.memoizedState=_e}}function cp(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function up(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)cp(a[t],n)}var Kr=z(null),El=z(0);function fp(t,n){t=$i,ye(El,t),ye(Kr,n),$i=t|n.baseLanes}function Wu(){ye(El,$i),ye(Kr,Kr.current)}function Xu(){$i=El.current,ne(Kr),ne(El)}var Wn=z(null),ri=null;function Ta(t){var n=t.alternate;ye(Jt,Jt.current&1),ye(Wn,t),ri===null&&(n===null||Kr.current!==null||n.memoizedState!==null)&&(ri=t)}function qu(t){ye(Jt,Jt.current),ye(Wn,t),ri===null&&(ri=t)}function dp(t){t.tag===22?(ye(Jt,Jt.current),ye(Wn,t),ri===null&&(ri=t)):Aa()}function Aa(){ye(Jt,Jt.current),ye(Wn,Wn.current)}function Xn(t){ne(Wn),ri===t&&(ri=null),ne(Jt)}var Jt=z(0);function bl(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ed(a)||td(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Wi=0,st=null,zt=null,tn=null,Tl=!1,Qr=!1,dr=!1,Al=0,co=0,Jr=null,dy=0;function Zt(){throw Error(r(321))}function Yu(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!jn(t[a],n[a]))return!1;return!0}function Zu(t,n,a,o,u,h){return Wi=h,st=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=t===null||t.memoizedState===null?Zp:ff,dr=!1,h=a(o,u),dr=!1,Qr&&(h=mp(n,a,o,u)),hp(t),h}function hp(t){B.H=ho;var n=zt!==null&&zt.next!==null;if(Wi=0,tn=zt=st=null,Tl=!1,co=0,Jr=null,n)throw Error(r(300));t===null||nn||(t=t.dependencies,t!==null&&gl(t)&&(nn=!0))}function mp(t,n,a,o){st=t;var u=0;do{if(Qr&&(Jr=null),co=0,Qr=!1,25<=u)throw Error(r(301));if(u+=1,tn=zt=null,t.updateQueue!=null){var h=t.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}B.H=Kp,h=n(a,o)}while(Qr);return h}function hy(){var t=B.H,n=t.useState()[0];return n=typeof n.then=="function"?uo(n):n,t=t.useState()[0],(zt!==null?zt.memoizedState:null)!==t&&(st.flags|=1024),n}function Ku(){var t=Al!==0;return Al=0,t}function Qu(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Ju(t){if(Tl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Tl=!1}Wi=0,tn=zt=st=null,Qr=!1,co=Al=0,Jr=null}function wn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?st.memoizedState=tn=t:tn=tn.next=t,tn}function $t(){if(zt===null){var t=st.alternate;t=t!==null?t.memoizedState:null}else t=zt.next;var n=tn===null?st.memoizedState:tn.next;if(n!==null)tn=n,zt=t;else{if(t===null)throw st.alternate===null?Error(r(467)):Error(r(310));zt=t,t={memoizedState:zt.memoizedState,baseState:zt.baseState,baseQueue:zt.baseQueue,queue:zt.queue,next:null},tn===null?st.memoizedState=tn=t:tn=tn.next=t}return tn}function Rl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function uo(t){var n=co;return co+=1,Jr===null&&(Jr=[]),t=ap(Jr,t,n),n=st,(tn===null?n.memoizedState:tn.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?Zp:ff),t}function Cl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return uo(t);if(t.$$typeof===L)return xn(t)}throw Error(r(438,String(t)))}function $u(t){var n=null,a=st.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=st.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Rl(),st.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=C;return n.index++,a}function Xi(t,n){return typeof n=="function"?n(t):n}function wl(t){var n=$t();return ef(n,zt,t)}function ef(t,n,a){var o=t.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var u=t.baseQueue,h=o.pending;if(h!==null){if(u!==null){var S=u.next;u.next=h.next,h.next=S}n.baseQueue=u=h,o.pending=null}if(h=t.baseState,u===null)t.memoizedState=h;else{n=u.next;var A=S=null,I=null,ee=n,me=!1;do{var _e=ee.lane&-536870913;if(_e!==ee.lane?(vt&_e)===_e:(Wi&_e)===_e){var ie=ee.revertLane;if(ie===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),_e===Xr&&(me=!0);else if((Wi&ie)===ie){ee=ee.next,ie===Xr&&(me=!0);continue}else _e={lane:0,revertLane:ee.revertLane,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},I===null?(A=I=_e,S=h):I=I.next=_e,st.lanes|=ie,wa|=ie;_e=ee.action,dr&&a(h,_e),h=ee.hasEagerState?ee.eagerState:a(h,_e)}else ie={lane:_e,revertLane:ee.revertLane,gesture:ee.gesture,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},I===null?(A=I=ie,S=h):I=I.next=ie,st.lanes|=_e,wa|=_e;ee=ee.next}while(ee!==null&&ee!==n);if(I===null?S=h:I.next=A,!jn(h,t.memoizedState)&&(nn=!0,me&&(a=qr,a!==null)))throw a;t.memoizedState=h,t.baseState=S,t.baseQueue=I,o.lastRenderedState=h}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function tf(t){var n=$t(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,h=n.memoizedState;if(u!==null){a.pending=null;var S=u=u.next;do h=t(h,S.action),S=S.next;while(S!==u);jn(h,n.memoizedState)||(nn=!0),n.memoizedState=h,n.baseQueue===null&&(n.baseState=h),a.lastRenderedState=h}return[h,o]}function pp(t,n,a){var o=st,u=$t(),h=yt;if(h){if(a===void 0)throw Error(r(407));a=a()}else a=n();var S=!jn((zt||u).memoizedState,a);if(S&&(u.memoizedState=a,nn=!0),u=u.queue,rf(_p.bind(null,o,u,t),[t]),u.getSnapshot!==n||S||tn!==null&&tn.memoizedState.tag&1){if(o.flags|=2048,$r(9,{destroy:void 0},vp.bind(null,o,u,a,n),null),Ht===null)throw Error(r(349));h||(Wi&127)!==0||gp(o,n,a)}return a}function gp(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=st.updateQueue,n===null?(n=Rl(),st.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function vp(t,n,a,o){n.value=a,n.getSnapshot=o,xp(n)&&yp(t)}function _p(t,n,a){return a(function(){xp(n)&&yp(t)})}function xp(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!jn(t,a)}catch{return!0}}function yp(t){var n=ir(t,2);n!==null&&Bn(n,t,2)}function nf(t){var n=wn();if(typeof t=="function"){var a=t;if(t=a(),dr){Pe(!0);try{a()}finally{Pe(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xi,lastRenderedState:t},n}function Sp(t,n,a,o){return t.baseState=a,ef(t,zt,typeof o=="function"?o:Xi)}function my(t,n,a,o,u){if(Ll(t))throw Error(r(485));if(t=n.action,t!==null){var h={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){h.listeners.push(S)}};B.T!==null?a(!0):h.isTransition=!1,o(h),a=n.pending,a===null?(h.next=n.pending=h,Mp(n,h)):(h.next=a.next,n.pending=a.next=h)}}function Mp(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var h=B.T,S={};B.T=S;try{var A=a(u,o),I=B.S;I!==null&&I(S,A),Ep(t,n,A)}catch(ee){af(t,n,ee)}finally{h!==null&&S.types!==null&&(h.types=S.types),B.T=h}}else try{h=a(u,o),Ep(t,n,h)}catch(ee){af(t,n,ee)}}function Ep(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){bp(t,n,o)},function(o){return af(t,n,o)}):bp(t,n,a)}function bp(t,n,a){n.status="fulfilled",n.value=a,Tp(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Mp(t,a)))}function af(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Tp(n),n=n.next;while(n!==o)}t.action=null}function Tp(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Ap(t,n){return n}function Rp(t,n){if(yt){var a=Ht.formState;if(a!==null){e:{var o=st;if(yt){if(Gt){t:{for(var u=Gt,h=ai;u.nodeType!==8;){if(!h){u=null;break t}if(u=si(u.nextSibling),u===null){u=null;break t}}h=u.data,u=h==="F!"||h==="F"?u:null}if(u){Gt=si(u.nextSibling),o=u.data==="F!";break e}}ya(o)}o=!1}o&&(n=a[0])}}return a=wn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ap,lastRenderedState:n},a.queue=o,a=Xp.bind(null,st,o),o.dispatch=a,o=nf(!1),h=uf.bind(null,st,!1,o.queue),o=wn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=my.bind(null,st,u,h,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function Cp(t){var n=$t();return wp(n,zt,t)}function wp(t,n,a){if(n=ef(t,n,Ap)[0],t=wl(Xi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=uo(n)}catch(S){throw S===Yr?xl:S}else o=n;n=$t();var u=n.queue,h=u.dispatch;return a!==n.memoizedState&&(st.flags|=2048,$r(9,{destroy:void 0},py.bind(null,u,a),null)),[o,h,t]}function py(t,n){t.action=n}function Np(t){var n=$t(),a=zt;if(a!==null)return wp(n,a,t);$t(),n=n.memoizedState,a=$t();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function $r(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=st.updateQueue,n===null&&(n=Rl(),st.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function Dp(){return $t().memoizedState}function Nl(t,n,a,o){var u=wn();st.flags|=t,u.memoizedState=$r(1|n,{destroy:void 0},a,o===void 0?null:o)}function Dl(t,n,a,o){var u=$t();o=o===void 0?null:o;var h=u.memoizedState.inst;zt!==null&&o!==null&&Yu(o,zt.memoizedState.deps)?u.memoizedState=$r(n,h,a,o):(st.flags|=t,u.memoizedState=$r(1|n,h,a,o))}function Lp(t,n){Nl(8390656,8,t,n)}function rf(t,n){Dl(2048,8,t,n)}function gy(t){st.flags|=4;var n=st.updateQueue;if(n===null)n=Rl(),st.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Up(t){var n=$t().memoizedState;return gy({ref:n,nextImpl:t}),function(){if((At&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Op(t,n){return Dl(4,2,t,n)}function Pp(t,n){return Dl(4,4,t,n)}function zp(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Bp(t,n,a){a=a!=null?a.concat([t]):null,Dl(4,4,zp.bind(null,n,t),a)}function sf(){}function Ip(t,n){var a=$t();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Yu(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function Fp(t,n){var a=$t();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Yu(n,o[1]))return o[0];if(o=t(),dr){Pe(!0);try{t()}finally{Pe(!1)}}return a.memoizedState=[o,n],o}function of(t,n,a){return a===void 0||(Wi&1073741824)!==0&&(vt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Hg(),st.lanes|=t,wa|=t,a)}function Hp(t,n,a,o){return jn(a,n)?a:Kr.current!==null?(t=of(t,a,o),jn(t,n)||(nn=!0),t):(Wi&42)===0||(Wi&1073741824)!==0&&(vt&261930)===0?(nn=!0,t.memoizedState=a):(t=Hg(),st.lanes|=t,wa|=t,n)}function Gp(t,n,a,o,u){var h=Q.p;Q.p=h!==0&&8>h?h:8;var S=B.T,A={};B.T=A,uf(t,!1,n,a);try{var I=u(),ee=B.S;if(ee!==null&&ee(A,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var me=fy(I,o);fo(t,n,me,Zn(t))}else fo(t,n,o,Zn(t))}catch(_e){fo(t,n,{then:function(){},status:"rejected",reason:_e},Zn())}finally{Q.p=h,S!==null&&A.types!==null&&(S.types=A.types),B.T=S}}function vy(){}function lf(t,n,a,o){if(t.tag!==5)throw Error(r(476));var u=Vp(t).queue;Gp(t,u,n,K,a===null?vy:function(){return jp(t),a(o)})}function Vp(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:K,baseState:K,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xi,lastRenderedState:K},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xi,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function jp(t){var n=Vp(t);n.next===null&&(n=t.alternate.memoizedState),fo(t,n.next.queue,{},Zn())}function cf(){return xn(wo)}function kp(){return $t().memoizedState}function Wp(){return $t().memoizedState}function _y(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Zn();t=Ea(a);var o=ba(n,t,a);o!==null&&(Bn(o,n,a),so(o,n,a)),n={cache:Bu()},t.payload=n;return}n=n.return}}function xy(t,n,a){var o=Zn();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ll(t)?qp(n,a):(a=Au(t,n,a,o),a!==null&&(Bn(a,t,o),Yp(a,n,o)))}function Xp(t,n,a){var o=Zn();fo(t,n,a,o)}function fo(t,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ll(t))qp(n,u);else{var h=t.alternate;if(t.lanes===0&&(h===null||h.lanes===0)&&(h=n.lastRenderedReducer,h!==null))try{var S=n.lastRenderedState,A=h(S,a);if(u.hasEagerState=!0,u.eagerState=A,jn(A,S))return dl(t,n,u,0),Ht===null&&fl(),!1}catch{}finally{}if(a=Au(t,n,u,o),a!==null)return Bn(a,t,o),Yp(a,n,o),!0}return!1}function uf(t,n,a,o){if(o={lane:2,revertLane:Vf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Ll(t)){if(n)throw Error(r(479))}else n=Au(t,a,o,2),n!==null&&Bn(n,t,2)}function Ll(t){var n=t.alternate;return t===st||n!==null&&n===st}function qp(t,n){Qr=Tl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Yp(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Vs(t,a)}}var ho={readContext:xn,use:Cl,useCallback:Zt,useContext:Zt,useEffect:Zt,useImperativeHandle:Zt,useLayoutEffect:Zt,useInsertionEffect:Zt,useMemo:Zt,useReducer:Zt,useRef:Zt,useState:Zt,useDebugValue:Zt,useDeferredValue:Zt,useTransition:Zt,useSyncExternalStore:Zt,useId:Zt,useHostTransitionStatus:Zt,useFormState:Zt,useActionState:Zt,useOptimistic:Zt,useMemoCache:Zt,useCacheRefresh:Zt};ho.useEffectEvent=Zt;var Zp={readContext:xn,use:Cl,useCallback:function(t,n){return wn().memoizedState=[t,n===void 0?null:n],t},useContext:xn,useEffect:Lp,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Nl(4194308,4,zp.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Nl(4194308,4,t,n)},useInsertionEffect:function(t,n){Nl(4,2,t,n)},useMemo:function(t,n){var a=wn();n=n===void 0?null:n;var o=t();if(dr){Pe(!0);try{t()}finally{Pe(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=wn();if(a!==void 0){var u=a(n);if(dr){Pe(!0);try{a(n)}finally{Pe(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=xy.bind(null,st,t),[o.memoizedState,t]},useRef:function(t){var n=wn();return t={current:t},n.memoizedState=t},useState:function(t){t=nf(t);var n=t.queue,a=Xp.bind(null,st,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:sf,useDeferredValue:function(t,n){var a=wn();return of(a,t,n)},useTransition:function(){var t=nf(!1);return t=Gp.bind(null,st,t.queue,!0,!1),wn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=st,u=wn();if(yt){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ht===null)throw Error(r(349));(vt&127)!==0||gp(o,n,a)}u.memoizedState=a;var h={value:a,getSnapshot:n};return u.queue=h,Lp(_p.bind(null,o,h,t),[t]),o.flags|=2048,$r(9,{destroy:void 0},vp.bind(null,o,h,a,n),null),a},useId:function(){var t=wn(),n=Ht.identifierPrefix;if(yt){var a=Ci,o=Ri;a=(o&~(1<<32-$e(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Al++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=dy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:cf,useFormState:Rp,useActionState:Rp,useOptimistic:function(t){var n=wn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=uf.bind(null,st,!0,a),a.dispatch=n,[t,n]},useMemoCache:$u,useCacheRefresh:function(){return wn().memoizedState=_y.bind(null,st)},useEffectEvent:function(t){var n=wn(),a={impl:t};return n.memoizedState=a,function(){if((At&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},ff={readContext:xn,use:Cl,useCallback:Ip,useContext:xn,useEffect:rf,useImperativeHandle:Bp,useInsertionEffect:Op,useLayoutEffect:Pp,useMemo:Fp,useReducer:wl,useRef:Dp,useState:function(){return wl(Xi)},useDebugValue:sf,useDeferredValue:function(t,n){var a=$t();return Hp(a,zt.memoizedState,t,n)},useTransition:function(){var t=wl(Xi)[0],n=$t().memoizedState;return[typeof t=="boolean"?t:uo(t),n]},useSyncExternalStore:pp,useId:kp,useHostTransitionStatus:cf,useFormState:Cp,useActionState:Cp,useOptimistic:function(t,n){var a=$t();return Sp(a,zt,t,n)},useMemoCache:$u,useCacheRefresh:Wp};ff.useEffectEvent=Up;var Kp={readContext:xn,use:Cl,useCallback:Ip,useContext:xn,useEffect:rf,useImperativeHandle:Bp,useInsertionEffect:Op,useLayoutEffect:Pp,useMemo:Fp,useReducer:tf,useRef:Dp,useState:function(){return tf(Xi)},useDebugValue:sf,useDeferredValue:function(t,n){var a=$t();return zt===null?of(a,t,n):Hp(a,zt.memoizedState,t,n)},useTransition:function(){var t=tf(Xi)[0],n=$t().memoizedState;return[typeof t=="boolean"?t:uo(t),n]},useSyncExternalStore:pp,useId:kp,useHostTransitionStatus:cf,useFormState:Np,useActionState:Np,useOptimistic:function(t,n){var a=$t();return zt!==null?Sp(a,zt,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:$u,useCacheRefresh:Wp};Kp.useEffectEvent=Up;function df(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:_({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var hf={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=Zn(),u=Ea(o);u.payload=n,a!=null&&(u.callback=a),n=ba(t,u,o),n!==null&&(Bn(n,t,o),so(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=Zn(),u=Ea(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ba(t,u,o),n!==null&&(Bn(n,t,o),so(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Zn(),o=Ea(a);o.tag=2,n!=null&&(o.callback=n),n=ba(t,o,a),n!==null&&(Bn(n,t,a),so(n,t,a))}};function Qp(t,n,a,o,u,h,S){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,h,S):n.prototype&&n.prototype.isPureReactComponent?!Js(a,o)||!Js(u,h):!0}function Jp(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&hf.enqueueReplaceState(n,n.state,null)}function hr(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=_({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function $p(t){ul(t)}function eg(t){console.error(t)}function tg(t){ul(t)}function Ul(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function ng(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function mf(t,n,a){return a=Ea(a),a.tag=3,a.payload={element:null},a.callback=function(){Ul(t,n)},a}function ig(t){return t=Ea(t),t.tag=3,t}function ag(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var h=o.value;t.payload=function(){return u(h)},t.callback=function(){ng(n,a,o)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(t.callback=function(){ng(n,a,o),typeof u!="function"&&(Na===null?Na=new Set([this]):Na.add(this));var A=o.stack;this.componentDidCatch(o.value,{componentStack:A!==null?A:""})})}function yy(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Wr(n,a,u,!0),a=Wn.current,a!==null){switch(a.tag){case 31:case 13:return ri===null?Wl():a.alternate===null&&Kt===0&&(Kt=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===yl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Ff(t,o,u)),!1;case 22:return a.flags|=65536,o===yl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Ff(t,o,u)),!1}throw Error(r(435,a.tag))}return Ff(t,o,u),Wl(),!1}if(yt)return n=Wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Lu&&(t=Error(r(422),{cause:o}),to(ti(t,a)))):(o!==Lu&&(n=Error(r(423),{cause:o}),to(ti(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=ti(o,a),u=mf(t.stateNode,o,u),ju(t,u),Kt!==4&&(Kt=2)),!1;var h=Error(r(520),{cause:o});if(h=ti(h,a),So===null?So=[h]:So.push(h),Kt!==4&&(Kt=2),n===null)return!0;o=ti(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=mf(a.stateNode,o,t),ju(a,t),!1;case 1:if(n=a.type,h=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Na===null||!Na.has(h))))return a.flags|=65536,u&=-u,a.lanes|=u,u=ig(u),ag(u,t,a,o),ju(a,u),!1}a=a.return}while(a!==null);return!1}var pf=Error(r(461)),nn=!1;function yn(t,n,a,o){n.child=t===null?lp(n,null,a,o):fr(n,t.child,a,o)}function rg(t,n,a,o,u){a=a.render;var h=n.ref;if("ref"in o){var S={};for(var A in o)A!=="ref"&&(S[A]=o[A])}else S=o;return or(n),o=Zu(t,n,a,S,h,u),A=Ku(),t!==null&&!nn?(Qu(t,n,u),qi(t,n,u)):(yt&&A&&Nu(n),n.flags|=1,yn(t,n,o,u),n.child)}function sg(t,n,a,o,u){if(t===null){var h=a.type;return typeof h=="function"&&!Ru(h)&&h.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=h,og(t,n,h,o,u)):(t=ml(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(h=t.child,!Ef(t,u)){var S=h.memoizedProps;if(a=a.compare,a=a!==null?a:Js,a(S,o)&&t.ref===n.ref)return qi(t,n,u)}return n.flags|=1,t=Gi(h,o),t.ref=n.ref,t.return=n,n.child=t}function og(t,n,a,o,u){if(t!==null){var h=t.memoizedProps;if(Js(h,o)&&t.ref===n.ref)if(nn=!1,n.pendingProps=o=h,Ef(t,u))(t.flags&131072)!==0&&(nn=!0);else return n.lanes=t.lanes,qi(t,n,u)}return gf(t,n,a,o,u)}function lg(t,n,a,o){var u=o.children,h=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(h=h!==null?h.baseLanes|a:a,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~h}else o=0,n.child=null;return cg(t,n,h,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&_l(n,h!==null?h.cachePool:null),h!==null?fp(n,h):Wu(),dp(n);else return o=n.lanes=536870912,cg(t,n,h!==null?h.baseLanes|a:a,a,o)}else h!==null?(_l(n,h.cachePool),fp(n,h),Aa(),n.memoizedState=null):(t!==null&&_l(n,null),Wu(),Aa());return yn(t,n,u,a),n.child}function mo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function cg(t,n,a,o,u){var h=Fu();return h=h===null?null:{parent:en._currentValue,pool:h},n.memoizedState={baseLanes:a,cachePool:h},t!==null&&_l(n,null),Wu(),dp(n),t!==null&&Wr(t,n,o,!0),n.childLanes=u,null}function Ol(t,n){return n=zl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function ug(t,n,a){return fr(n,t.child,null,a),t=Ol(n,n.pendingProps),t.flags|=2,Xn(n),n.memoizedState=null,t}function Sy(t,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(yt){if(o.mode==="hidden")return t=Ol(n,o),n.lanes=536870912,mo(null,t);if(qu(n),(t=Gt)?(t=Mv(t,ai),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:_a!==null?{id:Ri,overflow:Ci}:null,retryLane:536870912,hydrationErrors:null},a=qm(t),a.return=n,n.child=a,_n=n,Gt=null)):t=null,t===null)throw ya(n);return n.lanes=536870912,null}return Ol(n,o)}var h=t.memoizedState;if(h!==null){var S=h.dehydrated;if(qu(n),u)if(n.flags&256)n.flags&=-257,n=ug(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(nn||Wr(t,n,a,!1),u=(a&t.childLanes)!==0,nn||u){if(o=Ht,o!==null&&(S=Ai(o,a),S!==0&&S!==h.retryLane))throw h.retryLane=S,ir(t,S),Bn(o,t,S),pf;Wl(),n=ug(t,n,a)}else t=h.treeContext,Gt=si(S.nextSibling),_n=n,yt=!0,xa=null,ai=!1,t!==null&&Km(n,t),n=Ol(n,o),n.flags|=4096;return n}return t=Gi(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Pl(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function gf(t,n,a,o,u){return or(n),a=Zu(t,n,a,o,void 0,u),o=Ku(),t!==null&&!nn?(Qu(t,n,u),qi(t,n,u)):(yt&&o&&Nu(n),n.flags|=1,yn(t,n,a,u),n.child)}function fg(t,n,a,o,u,h){return or(n),n.updateQueue=null,a=mp(n,o,a,u),hp(t),o=Ku(),t!==null&&!nn?(Qu(t,n,h),qi(t,n,h)):(yt&&o&&Nu(n),n.flags|=1,yn(t,n,a,h),n.child)}function dg(t,n,a,o,u){if(or(n),n.stateNode===null){var h=Gr,S=a.contextType;typeof S=="object"&&S!==null&&(h=xn(S)),h=new a(o,h),n.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=hf,n.stateNode=h,h._reactInternals=n,h=n.stateNode,h.props=o,h.state=n.memoizedState,h.refs={},Gu(n),S=a.contextType,h.context=typeof S=="object"&&S!==null?xn(S):Gr,h.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(df(n,a,S,o),h.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(S=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),S!==h.state&&hf.enqueueReplaceState(h,h.state,null),lo(n,o,h,u),oo(),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){h=n.stateNode;var A=n.memoizedProps,I=hr(a,A);h.props=I;var ee=h.context,me=a.contextType;S=Gr,typeof me=="object"&&me!==null&&(S=xn(me));var _e=a.getDerivedStateFromProps;me=typeof _e=="function"||typeof h.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,me||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(A||ee!==S)&&Jp(n,h,o,S),Ma=!1;var ie=n.memoizedState;h.state=ie,lo(n,o,h,u),oo(),ee=n.memoizedState,A||ie!==ee||Ma?(typeof _e=="function"&&(df(n,a,_e,o),ee=n.memoizedState),(I=Ma||Qp(n,a,I,o,ie,ee,S))?(me||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=ee),h.props=o,h.state=ee,h.context=S,o=I):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{h=n.stateNode,Vu(t,n),S=n.memoizedProps,me=hr(a,S),h.props=me,_e=n.pendingProps,ie=h.context,ee=a.contextType,I=Gr,typeof ee=="object"&&ee!==null&&(I=xn(ee)),A=a.getDerivedStateFromProps,(ee=typeof A=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(S!==_e||ie!==I)&&Jp(n,h,o,I),Ma=!1,ie=n.memoizedState,h.state=ie,lo(n,o,h,u),oo();var ce=n.memoizedState;S!==_e||ie!==ce||Ma||t!==null&&t.dependencies!==null&&gl(t.dependencies)?(typeof A=="function"&&(df(n,a,A,o),ce=n.memoizedState),(me=Ma||Qp(n,a,me,o,ie,ce,I)||t!==null&&t.dependencies!==null&&gl(t.dependencies))?(ee||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(o,ce,I),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(o,ce,I)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||S===t.memoizedProps&&ie===t.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&ie===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ce),h.props=o,h.state=ce,h.context=I,o=me):(typeof h.componentDidUpdate!="function"||S===t.memoizedProps&&ie===t.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&ie===t.memoizedState||(n.flags|=1024),o=!1)}return h=o,Pl(t,n),o=(n.flags&128)!==0,h||o?(h=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:h.render(),n.flags|=1,t!==null&&o?(n.child=fr(n,t.child,null,u),n.child=fr(n,null,a,u)):yn(t,n,a,u),n.memoizedState=h.state,t=n.child):t=qi(t,n,u),t}function hg(t,n,a,o){return rr(),n.flags|=256,yn(t,n,a,o),n.child}var vf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _f(t){return{baseLanes:t,cachePool:np()}}function xf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Yn),t}function mg(t,n,a){var o=n.pendingProps,u=!1,h=(n.flags&128)!==0,S;if((S=h)||(S=t!==null&&t.memoizedState===null?!1:(Jt.current&2)!==0),S&&(u=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,t===null){if(yt){if(u?Ta(n):Aa(),(t=Gt)?(t=Mv(t,ai),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:_a!==null?{id:Ri,overflow:Ci}:null,retryLane:536870912,hydrationErrors:null},a=qm(t),a.return=n,n.child=a,_n=n,Gt=null)):t=null,t===null)throw ya(n);return td(t)?n.lanes=32:n.lanes=536870912,null}var A=o.children;return o=o.fallback,u?(Aa(),u=n.mode,A=zl({mode:"hidden",children:A},u),o=ar(o,u,a,null),A.return=n,o.return=n,A.sibling=o,n.child=A,o=n.child,o.memoizedState=_f(a),o.childLanes=xf(t,S,a),n.memoizedState=vf,mo(null,o)):(Ta(n),yf(n,A))}var I=t.memoizedState;if(I!==null&&(A=I.dehydrated,A!==null)){if(h)n.flags&256?(Ta(n),n.flags&=-257,n=Sf(t,n,a)):n.memoizedState!==null?(Aa(),n.child=t.child,n.flags|=128,n=null):(Aa(),A=o.fallback,u=n.mode,o=zl({mode:"visible",children:o.children},u),A=ar(A,u,a,null),A.flags|=2,o.return=n,A.return=n,o.sibling=A,n.child=o,fr(n,t.child,null,a),o=n.child,o.memoizedState=_f(a),o.childLanes=xf(t,S,a),n.memoizedState=vf,n=mo(null,o));else if(Ta(n),td(A)){if(S=A.nextSibling&&A.nextSibling.dataset,S)var ee=S.dgst;S=ee,o=Error(r(419)),o.stack="",o.digest=S,to({value:o,source:null,stack:null}),n=Sf(t,n,a)}else if(nn||Wr(t,n,a,!1),S=(a&t.childLanes)!==0,nn||S){if(S=Ht,S!==null&&(o=Ai(S,a),o!==0&&o!==I.retryLane))throw I.retryLane=o,ir(t,o),Bn(S,t,o),pf;ed(A)||Wl(),n=Sf(t,n,a)}else ed(A)?(n.flags|=192,n.child=t.child,n=null):(t=I.treeContext,Gt=si(A.nextSibling),_n=n,yt=!0,xa=null,ai=!1,t!==null&&Km(n,t),n=yf(n,o.children),n.flags|=4096);return n}return u?(Aa(),A=o.fallback,u=n.mode,I=t.child,ee=I.sibling,o=Gi(I,{mode:"hidden",children:o.children}),o.subtreeFlags=I.subtreeFlags&65011712,ee!==null?A=Gi(ee,A):(A=ar(A,u,a,null),A.flags|=2),A.return=n,o.return=n,o.sibling=A,n.child=o,mo(null,o),o=n.child,A=t.child.memoizedState,A===null?A=_f(a):(u=A.cachePool,u!==null?(I=en._currentValue,u=u.parent!==I?{parent:I,pool:I}:u):u=np(),A={baseLanes:A.baseLanes|a,cachePool:u}),o.memoizedState=A,o.childLanes=xf(t,S,a),n.memoizedState=vf,mo(t.child,o)):(Ta(n),a=t.child,t=a.sibling,a=Gi(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(S=n.deletions,S===null?(n.deletions=[t],n.flags|=16):S.push(t)),n.child=a,n.memoizedState=null,a)}function yf(t,n){return n=zl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function zl(t,n){return t=kn(22,t,null,n),t.lanes=0,t}function Sf(t,n,a){return fr(n,t.child,null,a),t=yf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function pg(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Pu(t.return,n,a)}function Mf(t,n,a,o,u,h){var S=t.memoizedState;S===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:h}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=o,S.tail=a,S.tailMode=u,S.treeForkCount=h)}function gg(t,n,a){var o=n.pendingProps,u=o.revealOrder,h=o.tail;o=o.children;var S=Jt.current,A=(S&2)!==0;if(A?(S=S&1|2,n.flags|=128):S&=1,ye(Jt,S),yn(t,n,o,a),o=yt?eo:0,!A&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&pg(t,a,n);else if(t.tag===19)pg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&bl(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Mf(n,!1,u,a,h,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&bl(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Mf(n,!0,a,null,h,o);break;case"together":Mf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function qi(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),wa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Wr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=Gi(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Gi(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Ef(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&gl(t)))}function My(t,n,a){switch(n.tag){case 3:Ge(n,n.stateNode.containerInfo),Sa(n,en,t.memoizedState.cache),rr();break;case 27:case 5:it(n);break;case 4:Ge(n,n.stateNode.containerInfo);break;case 10:Sa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,qu(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Ta(n),n.flags|=128,null):(a&n.child.childLanes)!==0?mg(t,n,a):(Ta(n),t=qi(t,n,a),t!==null?t.sibling:null);Ta(n);break;case 19:var u=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(Wr(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return gg(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ye(Jt,Jt.current),o)break;return null;case 22:return n.lanes=0,lg(t,n,a,n.pendingProps);case 24:Sa(n,en,t.memoizedState.cache)}return qi(t,n,a)}function vg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)nn=!0;else{if(!Ef(t,a)&&(n.flags&128)===0)return nn=!1,My(t,n,a);nn=(t.flags&131072)!==0}else nn=!1,yt&&(n.flags&1048576)!==0&&Zm(n,eo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=cr(n.elementType),n.type=t,typeof t=="function")Ru(t)?(o=hr(t,o),n.tag=1,n=dg(null,n,t,o,a)):(n.tag=0,n=gf(null,n,t,o,a));else{if(t!=null){var u=t.$$typeof;if(u===N){n.tag=11,n=rg(null,n,t,o,a);break e}else if(u===P){n.tag=14,n=sg(null,n,t,o,a);break e}}throw n=ue(t)||t,Error(r(306,n,""))}}return n;case 0:return gf(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=hr(o,n.pendingProps),dg(t,n,o,u,a);case 3:e:{if(Ge(n,n.stateNode.containerInfo),t===null)throw Error(r(387));o=n.pendingProps;var h=n.memoizedState;u=h.element,Vu(t,n),lo(n,o,null,a);var S=n.memoizedState;if(o=S.cache,Sa(n,en,o),o!==h.cache&&zu(n,[en],a,!0),oo(),o=S.element,h.isDehydrated)if(h={element:o,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=h,n.memoizedState=h,n.flags&256){n=hg(t,n,o,a);break e}else if(o!==u){u=ti(Error(r(424)),n),to(u),n=hg(t,n,o,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Gt=si(t.firstChild),_n=n,yt=!0,xa=null,ai=!0,a=lp(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(rr(),o===u){n=qi(t,n,a);break e}yn(t,n,o,a)}n=n.child}return n;case 26:return Pl(t,n),t===null?(a=Cv(n.type,null,n.pendingProps,null))?n.memoizedState=a:yt||(a=n.type,t=n.pendingProps,o=Jl(Ee.current).createElement(a),o[Yt]=n,o[gn]=t,Sn(o,a,t),De(o),n.stateNode=o):n.memoizedState=Cv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return it(n),t===null&&yt&&(o=n.stateNode=Tv(n.type,n.pendingProps,Ee.current),_n=n,ai=!0,u=Gt,Oa(n.type)?(nd=u,Gt=si(o.firstChild)):Gt=u),yn(t,n,n.pendingProps.children,a),Pl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&yt&&((u=o=Gt)&&(o=Jy(o,n.type,n.pendingProps,ai),o!==null?(n.stateNode=o,_n=n,Gt=si(o.firstChild),ai=!1,u=!0):u=!1),u||ya(n)),it(n),u=n.type,h=n.pendingProps,S=t!==null?t.memoizedProps:null,o=h.children,Qf(u,h)?o=null:S!==null&&Qf(u,S)&&(n.flags|=32),n.memoizedState!==null&&(u=Zu(t,n,hy,null,null,a),wo._currentValue=u),Pl(t,n),yn(t,n,o,a),n.child;case 6:return t===null&&yt&&((t=a=Gt)&&(a=$y(a,n.pendingProps,ai),a!==null?(n.stateNode=a,_n=n,Gt=null,t=!0):t=!1),t||ya(n)),null;case 13:return mg(t,n,a);case 4:return Ge(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=fr(n,null,o,a):yn(t,n,o,a),n.child;case 11:return rg(t,n,n.type,n.pendingProps,a);case 7:return yn(t,n,n.pendingProps,a),n.child;case 8:return yn(t,n,n.pendingProps.children,a),n.child;case 12:return yn(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,Sa(n,n.type,o.value),yn(t,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,or(n),u=xn(u),o=o(u),n.flags|=1,yn(t,n,o,a),n.child;case 14:return sg(t,n,n.type,n.pendingProps,a);case 15:return og(t,n,n.type,n.pendingProps,a);case 19:return gg(t,n,a);case 31:return Sy(t,n,a);case 22:return lg(t,n,a,n.pendingProps);case 24:return or(n),o=xn(en),t===null?(u=Fu(),u===null&&(u=Ht,h=Bu(),u.pooledCache=h,h.refCount++,h!==null&&(u.pooledCacheLanes|=a),u=h),n.memoizedState={parent:o,cache:u},Gu(n),Sa(n,en,u)):((t.lanes&a)!==0&&(Vu(t,n),lo(n,null,null,a),oo()),u=t.memoizedState,h=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Sa(n,en,o)):(o=h.cache,Sa(n,en,o),o!==u.cache&&zu(n,[en],a,!0))),yn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Yi(t){t.flags|=4}function bf(t,n,a,o,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(kg())t.flags|=8192;else throw ur=yl,Hu}else t.flags&=-16777217}function _g(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Uv(n))if(kg())t.flags|=8192;else throw ur=yl,Hu}function Bl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?sn():536870912,t.lanes|=n,is|=n)}function po(t,n){if(!yt)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function Vt(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function Ey(t,n,a){var o=n.pendingProps;switch(Du(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Vt(n),null;case 1:return Vt(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),ki(en),He(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(kr(n)?Yi(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Uu())),Vt(n),null;case 26:var u=n.type,h=n.memoizedState;return t===null?(Yi(n),h!==null?(Vt(n),_g(n,h)):(Vt(n),bf(n,u,null,o,a))):h?h!==t.memoizedState?(Yi(n),Vt(n),_g(n,h)):(Vt(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&Yi(n),Vt(n),bf(n,u,t,o,a)),null;case 27:if(Ut(n),a=Ee.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Yi(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Vt(n),null}t=Y.current,kr(n)?Qm(n):(t=Tv(u,o,a),n.stateNode=t,Yi(n))}return Vt(n),null;case 5:if(Ut(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Yi(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Vt(n),null}if(h=Y.current,kr(n))Qm(n);else{var S=Jl(Ee.current);switch(h){case 1:h=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:h=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":h=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":h=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":h=S.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof o.is=="string"?S.createElement("select",{is:o.is}):S.createElement("select"),o.multiple?h.multiple=!0:o.size&&(h.size=o.size);break;default:h=typeof o.is=="string"?S.createElement(u,{is:o.is}):S.createElement(u)}}h[Yt]=n,h[gn]=o;e:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)h.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break e;for(;S.sibling===null;){if(S.return===null||S.return===n)break e;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=h;e:switch(Sn(h,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&Yi(n)}}return Vt(n),bf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&Yi(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(t=Ee.current,kr(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=_n,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[Yt]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||mv(t.nodeValue,a)),t||ya(n,!0)}else t=Jl(t).createTextNode(o),t[Yt]=n,n.stateNode=t}return Vt(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=kr(n),a!==null){if(t===null){if(!o)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Yt]=n}else rr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Vt(n),t=!1}else a=Uu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Xn(n),n):(Xn(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Vt(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=kr(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Yt]=n}else rr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Vt(n),u=!1}else u=Uu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Xn(n),n):(Xn(n),null)}return Xn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),h=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(h=o.memoizedState.cachePool.pool),h!==u&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Bl(n,n.updateQueue),Vt(n),null);case 4:return He(),t===null&&Xf(n.stateNode.containerInfo),Vt(n),null;case 10:return ki(n.type),Vt(n),null;case 19:if(ne(Jt),o=n.memoizedState,o===null)return Vt(n),null;if(u=(n.flags&128)!==0,h=o.rendering,h===null)if(u)po(o,!1);else{if(Kt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(h=bl(t),h!==null){for(n.flags|=128,po(o,!1),t=h.updateQueue,n.updateQueue=t,Bl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Xm(a,t),a=a.sibling;return ye(Jt,Jt.current&1|2),yt&&Vi(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&pe()>Vl&&(n.flags|=128,u=!0,po(o,!1),n.lanes=4194304)}else{if(!u)if(t=bl(h),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Bl(n,t),po(o,!0),o.tail===null&&o.tailMode==="hidden"&&!h.alternate&&!yt)return Vt(n),null}else 2*pe()-o.renderingStartTime>Vl&&a!==536870912&&(n.flags|=128,u=!0,po(o,!1),n.lanes=4194304);o.isBackwards?(h.sibling=n.child,n.child=h):(t=o.last,t!==null?t.sibling=h:n.child=h,o.last=h)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=pe(),t.sibling=null,a=Jt.current,ye(Jt,u?a&1|2:a&1),yt&&Vi(n,o.treeForkCount),t):(Vt(n),null);case 22:case 23:return Xn(n),Xu(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Vt(n),n.subtreeFlags&6&&(n.flags|=8192)):Vt(n),a=n.updateQueue,a!==null&&Bl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&ne(lr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ki(en),Vt(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function by(t,n){switch(Du(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ki(en),He(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Ut(n),null;case 31:if(n.memoizedState!==null){if(Xn(n),n.alternate===null)throw Error(r(340));rr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Xn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));rr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ne(Jt),null;case 4:return He(),null;case 10:return ki(n.type),null;case 22:case 23:return Xn(n),Xu(),t!==null&&ne(lr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ki(en),null;case 25:return null;default:return null}}function xg(t,n){switch(Du(n),n.tag){case 3:ki(en),He();break;case 26:case 27:case 5:Ut(n);break;case 4:He();break;case 31:n.memoizedState!==null&&Xn(n);break;case 13:Xn(n);break;case 19:ne(Jt);break;case 10:ki(n.type);break;case 22:case 23:Xn(n),Xu(),t!==null&&ne(lr);break;case 24:ki(en)}}function go(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var h=a.create,S=a.inst;o=h(),S.destroy=o}a=a.next}while(a!==u)}}catch(A){Lt(n,n.return,A)}}function Ra(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var h=u.next;o=h;do{if((o.tag&t)===t){var S=o.inst,A=S.destroy;if(A!==void 0){S.destroy=void 0,u=n;var I=a,ee=A;try{ee()}catch(me){Lt(u,I,me)}}}o=o.next}while(o!==h)}}catch(me){Lt(n,n.return,me)}}function yg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{up(n,a)}catch(o){Lt(t,t.return,o)}}}function Sg(t,n,a){a.props=hr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Lt(t,n,o)}}function vo(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(u){Lt(t,n,u)}}function wi(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Lt(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Lt(t,n,u)}else a.current=null}function Mg(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Lt(t,t.return,u)}}function Tf(t,n,a){try{var o=t.stateNode;Xy(o,t.type,a,n),o[gn]=n}catch(u){Lt(t,t.return,u)}}function Eg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Oa(t.type)||t.tag===4}function Af(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Eg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Oa(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Rf(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi));else if(o!==4&&(o===27&&Oa(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(Rf(t,n,a),t=t.sibling;t!==null;)Rf(t,n,a),t=t.sibling}function Il(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&Oa(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Il(t,n,a),t=t.sibling;t!==null;)Il(t,n,a),t=t.sibling}function bg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Sn(n,o,a),n[Yt]=t,n[gn]=a}catch(h){Lt(t,t.return,h)}}var Zi=!1,an=!1,Cf=!1,Tg=typeof WeakSet=="function"?WeakSet:Set,dn=null;function Ty(t,n){if(t=t.containerInfo,Zf=rc,t=Bm(t),yu(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,h=o.focusNode;o=o.focusOffset;try{a.nodeType,h.nodeType}catch{a=null;break e}var S=0,A=-1,I=-1,ee=0,me=0,_e=t,ie=null;t:for(;;){for(var ce;_e!==a||u!==0&&_e.nodeType!==3||(A=S+u),_e!==h||o!==0&&_e.nodeType!==3||(I=S+o),_e.nodeType===3&&(S+=_e.nodeValue.length),(ce=_e.firstChild)!==null;)ie=_e,_e=ce;for(;;){if(_e===t)break t;if(ie===a&&++ee===u&&(A=S),ie===h&&++me===o&&(I=S),(ce=_e.nextSibling)!==null)break;_e=ie,ie=_e.parentNode}_e=ce}a=A===-1||I===-1?null:{start:A,end:I}}else a=null}a=a||{start:0,end:0}}else a=null;for(Kf={focusedElem:t,selectionRange:a},rc=!1,dn=n;dn!==null;)if(n=dn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,dn=t;else for(;dn!==null;){switch(n=dn,h=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&h!==null){t=void 0,a=n,u=h.memoizedProps,h=h.memoizedState,o=a.stateNode;try{var Fe=hr(a.type,u);t=o.getSnapshotBeforeUpdate(Fe,h),o.__reactInternalSnapshotBeforeUpdate=t}catch(Qe){Lt(a,a.return,Qe)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)$f(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":$f(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(r(163))}if(t=n.sibling,t!==null){t.return=n.return,dn=t;break}dn=n.return}}function Ag(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Qi(t,a),o&4&&go(5,a);break;case 1:if(Qi(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(S){Lt(a,a.return,S)}else{var u=hr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(S){Lt(a,a.return,S)}}o&64&&yg(a),o&512&&vo(a,a.return);break;case 3:if(Qi(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{up(t,n)}catch(S){Lt(a,a.return,S)}}break;case 27:n===null&&o&4&&bg(a);case 26:case 5:Qi(t,a),n===null&&o&4&&Mg(a),o&512&&vo(a,a.return);break;case 12:Qi(t,a);break;case 31:Qi(t,a),o&4&&wg(t,a);break;case 13:Qi(t,a),o&4&&Ng(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Oy.bind(null,a),eS(t,a))));break;case 22:if(o=a.memoizedState!==null||Zi,!o){n=n!==null&&n.memoizedState!==null||an,u=Zi;var h=an;Zi=o,(an=n)&&!h?Ji(t,a,(a.subtreeFlags&8772)!==0):Qi(t,a),Zi=u,an=h}break;case 30:break;default:Qi(t,a)}}function Rg(t){var n=t.alternate;n!==null&&(t.alternate=null,Rg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&le(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Wt=null,Un=!1;function Ki(t,n,a){for(a=a.child;a!==null;)Cg(t,n,a),a=a.sibling}function Cg(t,n,a){if(Xe&&typeof Xe.onCommitFiberUnmount=="function")try{Xe.onCommitFiberUnmount(Ze,a)}catch{}switch(a.tag){case 26:an||wi(a,n),Ki(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:an||wi(a,n);var o=Wt,u=Un;Oa(a.type)&&(Wt=a.stateNode,Un=!1),Ki(t,n,a),Ao(a.stateNode),Wt=o,Un=u;break;case 5:an||wi(a,n);case 6:if(o=Wt,u=Un,Wt=null,Ki(t,n,a),Wt=o,Un=u,Wt!==null)if(Un)try{(Wt.nodeType===9?Wt.body:Wt.nodeName==="HTML"?Wt.ownerDocument.body:Wt).removeChild(a.stateNode)}catch(h){Lt(a,n,h)}else try{Wt.removeChild(a.stateNode)}catch(h){Lt(a,n,h)}break;case 18:Wt!==null&&(Un?(t=Wt,yv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),fs(t)):yv(Wt,a.stateNode));break;case 4:o=Wt,u=Un,Wt=a.stateNode.containerInfo,Un=!0,Ki(t,n,a),Wt=o,Un=u;break;case 0:case 11:case 14:case 15:Ra(2,a,n),an||Ra(4,a,n),Ki(t,n,a);break;case 1:an||(wi(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Sg(a,n,o)),Ki(t,n,a);break;case 21:Ki(t,n,a);break;case 22:an=(o=an)||a.memoizedState!==null,Ki(t,n,a),an=o;break;default:Ki(t,n,a)}}function wg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{fs(t)}catch(a){Lt(n,n.return,a)}}}function Ng(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{fs(t)}catch(a){Lt(n,n.return,a)}}function Ay(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Tg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Tg),n;default:throw Error(r(435,t.tag))}}function Fl(t,n){var a=Ay(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=Py.bind(null,t,o);o.then(u,u)}})}function On(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],h=t,S=n,A=S;e:for(;A!==null;){switch(A.tag){case 27:if(Oa(A.type)){Wt=A.stateNode,Un=!1;break e}break;case 5:Wt=A.stateNode,Un=!1;break e;case 3:case 4:Wt=A.stateNode.containerInfo,Un=!0;break e}A=A.return}if(Wt===null)throw Error(r(160));Cg(h,S,u),Wt=null,Un=!1,h=u.alternate,h!==null&&(h.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Dg(n,t),n=n.sibling}var vi=null;function Dg(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:On(n,t),Pn(t),o&4&&(Ra(3,t,t.return),go(3,t),Ra(5,t,t.return));break;case 1:On(n,t),Pn(t),o&512&&(an||a===null||wi(a,a.return)),o&64&&Zi&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=vi;if(On(n,t),Pn(t),o&512&&(an||a===null||wi(a,a.return)),o&4){var h=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){e:{o=t.type,a=t.memoizedProps,u=u.ownerDocument||u;t:switch(o){case"title":h=u.getElementsByTagName("title")[0],(!h||h[W]||h[Yt]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=u.createElement(o),u.head.insertBefore(h,u.querySelector("head > title"))),Sn(h,o,a),h[Yt]=t,De(h),o=h;break e;case"link":var S=Dv("link","href",u).get(o+(a.href||""));if(S){for(var A=0;A<S.length;A++)if(h=S[A],h.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&h.getAttribute("rel")===(a.rel==null?null:a.rel)&&h.getAttribute("title")===(a.title==null?null:a.title)&&h.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){S.splice(A,1);break t}}h=u.createElement(o),Sn(h,o,a),u.head.appendChild(h);break;case"meta":if(S=Dv("meta","content",u).get(o+(a.content||""))){for(A=0;A<S.length;A++)if(h=S[A],h.getAttribute("content")===(a.content==null?null:""+a.content)&&h.getAttribute("name")===(a.name==null?null:a.name)&&h.getAttribute("property")===(a.property==null?null:a.property)&&h.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&h.getAttribute("charset")===(a.charSet==null?null:a.charSet)){S.splice(A,1);break t}}h=u.createElement(o),Sn(h,o,a),u.head.appendChild(h);break;default:throw Error(r(468,o))}h[Yt]=t,De(h),o=h}t.stateNode=o}else Lv(u,t.type,t.stateNode);else t.stateNode=Nv(u,o,t.memoizedProps);else h!==o?(h===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):h.count--,o===null?Lv(u,t.type,t.stateNode):Nv(u,o,t.memoizedProps)):o===null&&t.stateNode!==null&&Tf(t,t.memoizedProps,a.memoizedProps)}break;case 27:On(n,t),Pn(t),o&512&&(an||a===null||wi(a,a.return)),a!==null&&o&4&&Tf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(On(n,t),Pn(t),o&512&&(an||a===null||wi(a,a.return)),t.flags&32){u=t.stateNode;try{Or(u,"")}catch(Fe){Lt(t,t.return,Fe)}}o&4&&t.stateNode!=null&&(u=t.memoizedProps,Tf(t,u,a!==null?a.memoizedProps:u)),o&1024&&(Cf=!0);break;case 6:if(On(n,t),Pn(t),o&4){if(t.stateNode===null)throw Error(r(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(Fe){Lt(t,t.return,Fe)}}break;case 3:if(tc=null,u=vi,vi=$l(n.containerInfo),On(n,t),vi=u,Pn(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{fs(n.containerInfo)}catch(Fe){Lt(t,t.return,Fe)}Cf&&(Cf=!1,Lg(t));break;case 4:o=vi,vi=$l(t.stateNode.containerInfo),On(n,t),Pn(t),vi=o;break;case 12:On(n,t),Pn(t);break;case 31:On(n,t),Pn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Fl(t,o)));break;case 13:On(n,t),Pn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Gl=pe()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Fl(t,o)));break;case 22:u=t.memoizedState!==null;var I=a!==null&&a.memoizedState!==null,ee=Zi,me=an;if(Zi=ee||u,an=me||I,On(n,t),an=me,Zi=ee,Pn(t),o&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||I||Zi||an||mr(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){I=a=n;try{if(h=I.stateNode,u)S=h.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{A=I.stateNode;var _e=I.memoizedProps.style,ie=_e!=null&&_e.hasOwnProperty("display")?_e.display:null;A.style.display=ie==null||typeof ie=="boolean"?"":(""+ie).trim()}}catch(Fe){Lt(I,I.return,Fe)}}}else if(n.tag===6){if(a===null){I=n;try{I.stateNode.nodeValue=u?"":I.memoizedProps}catch(Fe){Lt(I,I.return,Fe)}}}else if(n.tag===18){if(a===null){I=n;try{var ce=I.stateNode;u?Sv(ce,!0):Sv(I.stateNode,!1)}catch(Fe){Lt(I,I.return,Fe)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Fl(t,a))));break;case 19:On(n,t),Pn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Fl(t,o)));break;case 30:break;case 21:break;default:On(n,t),Pn(t)}}function Pn(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(Eg(o)){a=o;break}o=o.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,h=Af(t);Il(t,h,u);break;case 5:var S=a.stateNode;a.flags&32&&(Or(S,""),a.flags&=-33);var A=Af(t);Il(t,A,S);break;case 3:case 4:var I=a.stateNode.containerInfo,ee=Af(t);Rf(t,ee,I);break;default:throw Error(r(161))}}catch(me){Lt(t,t.return,me)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Lg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Lg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function Qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Ag(t,n.alternate,n),n=n.sibling}function mr(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Ra(4,n,n.return),mr(n);break;case 1:wi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Sg(n,n.return,a),mr(n);break;case 27:Ao(n.stateNode);case 26:case 5:wi(n,n.return),mr(n);break;case 22:n.memoizedState===null&&mr(n);break;case 30:mr(n);break;default:mr(n)}t=t.sibling}}function Ji(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=t,h=n,S=h.flags;switch(h.tag){case 0:case 11:case 15:Ji(u,h,a),go(4,h);break;case 1:if(Ji(u,h,a),o=h,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ee){Lt(o,o.return,ee)}if(o=h,u=o.updateQueue,u!==null){var A=o.stateNode;try{var I=u.shared.hiddenCallbacks;if(I!==null)for(u.shared.hiddenCallbacks=null,u=0;u<I.length;u++)cp(I[u],A)}catch(ee){Lt(o,o.return,ee)}}a&&S&64&&yg(h),vo(h,h.return);break;case 27:bg(h);case 26:case 5:Ji(u,h,a),a&&o===null&&S&4&&Mg(h),vo(h,h.return);break;case 12:Ji(u,h,a);break;case 31:Ji(u,h,a),a&&S&4&&wg(u,h);break;case 13:Ji(u,h,a),a&&S&4&&Ng(u,h);break;case 22:h.memoizedState===null&&Ji(u,h,a),vo(h,h.return);break;case 30:break;default:Ji(u,h,a)}n=n.sibling}}function wf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&no(a))}function Nf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&no(t))}function _i(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Ug(t,n,a,o),n=n.sibling}function Ug(t,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:_i(t,n,a,o),u&2048&&go(9,n);break;case 1:_i(t,n,a,o);break;case 3:_i(t,n,a,o),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&no(t)));break;case 12:if(u&2048){_i(t,n,a,o),t=n.stateNode;try{var h=n.memoizedProps,S=h.id,A=h.onPostCommit;typeof A=="function"&&A(S,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(I){Lt(n,n.return,I)}}else _i(t,n,a,o);break;case 31:_i(t,n,a,o);break;case 13:_i(t,n,a,o);break;case 23:break;case 22:h=n.stateNode,S=n.alternate,n.memoizedState!==null?h._visibility&2?_i(t,n,a,o):_o(t,n):h._visibility&2?_i(t,n,a,o):(h._visibility|=2,es(t,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&wf(S,n);break;case 24:_i(t,n,a,o),u&2048&&Nf(n.alternate,n);break;default:_i(t,n,a,o)}}function es(t,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var h=t,S=n,A=a,I=o,ee=S.flags;switch(S.tag){case 0:case 11:case 15:es(h,S,A,I,u),go(8,S);break;case 23:break;case 22:var me=S.stateNode;S.memoizedState!==null?me._visibility&2?es(h,S,A,I,u):_o(h,S):(me._visibility|=2,es(h,S,A,I,u)),u&&ee&2048&&wf(S.alternate,S);break;case 24:es(h,S,A,I,u),u&&ee&2048&&Nf(S.alternate,S);break;default:es(h,S,A,I,u)}n=n.sibling}}function _o(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:_o(a,o),u&2048&&wf(o.alternate,o);break;case 24:_o(a,o),u&2048&&Nf(o.alternate,o);break;default:_o(a,o)}n=n.sibling}}var xo=8192;function ts(t,n,a){if(t.subtreeFlags&xo)for(t=t.child;t!==null;)Og(t,n,a),t=t.sibling}function Og(t,n,a){switch(t.tag){case 26:ts(t,n,a),t.flags&xo&&t.memoizedState!==null&&dS(a,vi,t.memoizedState,t.memoizedProps);break;case 5:ts(t,n,a);break;case 3:case 4:var o=vi;vi=$l(t.stateNode.containerInfo),ts(t,n,a),vi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=xo,xo=16777216,ts(t,n,a),xo=o):ts(t,n,a));break;default:ts(t,n,a)}}function Pg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function yo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];dn=o,Bg(o,t)}Pg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)zg(t),t=t.sibling}function zg(t){switch(t.tag){case 0:case 11:case 15:yo(t),t.flags&2048&&Ra(9,t,t.return);break;case 3:yo(t);break;case 12:yo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Hl(t)):yo(t);break;default:yo(t)}}function Hl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];dn=o,Bg(o,t)}Pg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ra(8,n,n.return),Hl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Hl(n));break;default:Hl(n)}t=t.sibling}}function Bg(t,n){for(;dn!==null;){var a=dn;switch(a.tag){case 0:case 11:case 15:Ra(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:no(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,dn=o;else e:for(a=t;dn!==null;){o=dn;var u=o.sibling,h=o.return;if(Rg(o),o===a){dn=null;break e}if(u!==null){u.return=h,dn=u;break e}dn=h}}}var Ry={getCacheForType:function(t){var n=xn(en),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return xn(en).controller.signal}},Cy=typeof WeakMap=="function"?WeakMap:Map,At=0,Ht=null,dt=null,vt=0,Dt=0,qn=null,Ca=!1,ns=!1,Df=!1,$i=0,Kt=0,wa=0,pr=0,Lf=0,Yn=0,is=0,So=null,zn=null,Uf=!1,Gl=0,Ig=0,Vl=1/0,jl=null,Na=null,ln=0,Da=null,as=null,ea=0,Of=0,Pf=null,Fg=null,Mo=0,zf=null;function Zn(){return(At&2)!==0&&vt!==0?vt&-vt:B.T!==null?Vf():js()}function Hg(){if(Yn===0)if((vt&536870912)===0||yt){var t=fe;fe<<=1,(fe&3932160)===0&&(fe=262144),Yn=t}else Yn=536870912;return t=Wn.current,t!==null&&(t.flags|=32),Yn}function Bn(t,n,a){(t===Ht&&(Dt===2||Dt===9)||t.cancelPendingCommit!==null)&&(rs(t,0),La(t,vt,Yn,!1)),pn(t,a),((At&2)===0||t!==Ht)&&(t===Ht&&((At&2)===0&&(pr|=a),Kt===4&&La(t,vt,Yn,!1)),Ni(t))}function Gg(t,n,a){if((At&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||et(t,n),u=o?Dy(t,n):If(t,n,!0),h=o;do{if(u===0){ns&&!o&&La(t,n,0,!1);break}else{if(a=t.current.alternate,h&&!wy(a)){u=If(t,n,!1),h=!1;continue}if(u===2){if(h=n,t.errorRecoveryDisabledLanes&h)var S=0;else S=t.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;e:{var A=t;u=So;var I=A.current.memoizedState.isDehydrated;if(I&&(rs(A,S).flags|=256),S=If(A,S,!1),S!==2){if(Df&&!I){A.errorRecoveryDisabledLanes|=h,pr|=h,u=4;break e}h=zn,zn=u,h!==null&&(zn===null?zn=h:zn.push.apply(zn,h))}u=S}if(h=!1,u!==2)continue}}if(u===1){rs(t,0),La(t,n,0,!0);break}e:{switch(o=t,h=u,h){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:La(o,n,Yn,!Ca);break e;case 2:zn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Gl+300-pe(),10<u)){if(La(o,n,Yn,!Ca),Ue(o,0,!0)!==0)break e;ea=n,o.timeoutHandle=_v(Vg.bind(null,o,a,zn,jl,Uf,n,Yn,pr,is,Ca,h,"Throttled",-0,0),u);break e}Vg(o,a,zn,jl,Uf,n,Yn,pr,is,Ca,h,null,-0,0)}}break}while(!0);Ni(t)}function Vg(t,n,a,o,u,h,S,A,I,ee,me,_e,ie,ce){if(t.timeoutHandle=-1,_e=n.subtreeFlags,_e&8192||(_e&16785408)===16785408){_e={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},Og(n,h,_e);var Fe=(h&62914560)===h?Gl-pe():(h&4194048)===h?Ig-pe():0;if(Fe=hS(_e,Fe),Fe!==null){ea=h,t.cancelPendingCommit=Fe(Kg.bind(null,t,n,h,a,o,u,S,A,I,me,_e,null,ie,ce)),La(t,h,S,!ee);return}}Kg(t,n,h,a,o,u,S,A,I)}function wy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],h=u.getSnapshot;u=u.value;try{if(!jn(h(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function La(t,n,a,o){n&=~Lf,n&=~pr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var h=31-$e(u),S=1<<h;o[h]=-1,u&=~S}a!==0&&Gs(t,a,n)}function kl(){return(At&6)===0?(Eo(0),!1):!0}function Bf(){if(dt!==null){if(Dt===0)var t=dt.return;else t=dt,ji=sr=null,Ju(t),Zr=null,ao=0,t=dt;for(;t!==null;)xg(t.alternate,t),t=t.return;dt=null}}function rs(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,Zy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ea=0,Bf(),Ht=t,dt=a=Gi(t.current,null),vt=n,Dt=0,qn=null,Ca=!1,ns=et(t,n),Df=!1,is=Yn=Lf=pr=wa=Kt=0,zn=So=null,Uf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var u=31-$e(o),h=1<<u;n|=t[u],o&=~h}return $i=n,fl(),a}function jg(t,n){st=null,B.H=ho,n===Yr||n===xl?(n=rp(),Dt=3):n===Hu?(n=rp(),Dt=4):Dt=n===pf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,qn=n,dt===null&&(Kt=1,Ul(t,ti(n,t.current)))}function kg(){var t=Wn.current;return t===null?!0:(vt&4194048)===vt?ri===null:(vt&62914560)===vt||(vt&536870912)!==0?t===ri:!1}function Wg(){var t=B.H;return B.H=ho,t===null?ho:t}function Xg(){var t=B.A;return B.A=Ry,t}function Wl(){Kt=4,Ca||(vt&4194048)!==vt&&Wn.current!==null||(ns=!0),(wa&134217727)===0&&(pr&134217727)===0||Ht===null||La(Ht,vt,Yn,!1)}function If(t,n,a){var o=At;At|=2;var u=Wg(),h=Xg();(Ht!==t||vt!==n)&&(jl=null,rs(t,n)),n=!1;var S=Kt;e:do try{if(Dt!==0&&dt!==null){var A=dt,I=qn;switch(Dt){case 8:Bf(),S=6;break e;case 3:case 2:case 9:case 6:Wn.current===null&&(n=!0);var ee=Dt;if(Dt=0,qn=null,ss(t,A,I,ee),a&&ns){S=0;break e}break;default:ee=Dt,Dt=0,qn=null,ss(t,A,I,ee)}}Ny(),S=Kt;break}catch(me){jg(t,me)}while(!0);return n&&t.shellSuspendCounter++,ji=sr=null,At=o,B.H=u,B.A=h,dt===null&&(Ht=null,vt=0,fl()),S}function Ny(){for(;dt!==null;)qg(dt)}function Dy(t,n){var a=At;At|=2;var o=Wg(),u=Xg();Ht!==t||vt!==n?(jl=null,Vl=pe()+500,rs(t,n)):ns=et(t,n);e:do try{if(Dt!==0&&dt!==null){n=dt;var h=qn;t:switch(Dt){case 1:Dt=0,qn=null,ss(t,n,h,1);break;case 2:case 9:if(ip(h)){Dt=0,qn=null,Yg(n);break}n=function(){Dt!==2&&Dt!==9||Ht!==t||(Dt=7),Ni(t)},h.then(n,n);break e;case 3:Dt=7;break e;case 4:Dt=5;break e;case 7:ip(h)?(Dt=0,qn=null,Yg(n)):(Dt=0,qn=null,ss(t,n,h,7));break;case 5:var S=null;switch(dt.tag){case 26:S=dt.memoizedState;case 5:case 27:var A=dt;if(S?Uv(S):A.stateNode.complete){Dt=0,qn=null;var I=A.sibling;if(I!==null)dt=I;else{var ee=A.return;ee!==null?(dt=ee,Xl(ee)):dt=null}break t}}Dt=0,qn=null,ss(t,n,h,5);break;case 6:Dt=0,qn=null,ss(t,n,h,6);break;case 8:Bf(),Kt=6;break e;default:throw Error(r(462))}}Ly();break}catch(me){jg(t,me)}while(!0);return ji=sr=null,B.H=o,B.A=u,At=a,dt!==null?0:(Ht=null,vt=0,fl(),Kt)}function Ly(){for(;dt!==null&&!R();)qg(dt)}function qg(t){var n=vg(t.alternate,t,$i);t.memoizedProps=t.pendingProps,n===null?Xl(t):dt=n}function Yg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=fg(a,n,n.pendingProps,n.type,void 0,vt);break;case 11:n=fg(a,n,n.pendingProps,n.type.render,n.ref,vt);break;case 5:Ju(n);default:xg(a,n),n=dt=Xm(n,$i),n=vg(a,n,$i)}t.memoizedProps=t.pendingProps,n===null?Xl(t):dt=n}function ss(t,n,a,o){ji=sr=null,Ju(n),Zr=null,ao=0;var u=n.return;try{if(yy(t,u,n,a,vt)){Kt=1,Ul(t,ti(a,t.current)),dt=null;return}}catch(h){if(u!==null)throw dt=u,h;Kt=1,Ul(t,ti(a,t.current)),dt=null;return}n.flags&32768?(yt||o===1?t=!0:ns||(vt&536870912)!==0?t=!1:(Ca=t=!0,(o===2||o===9||o===3||o===6)&&(o=Wn.current,o!==null&&o.tag===13&&(o.flags|=16384))),Zg(n,t)):Xl(n)}function Xl(t){var n=t;do{if((n.flags&32768)!==0){Zg(n,Ca);return}t=n.return;var a=Ey(n.alternate,n,$i);if(a!==null){dt=a;return}if(n=n.sibling,n!==null){dt=n;return}dt=n=t}while(n!==null);Kt===0&&(Kt=5)}function Zg(t,n){do{var a=by(t.alternate,t);if(a!==null){a.flags&=32767,dt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){dt=t;return}dt=t=a}while(t!==null);Kt=6,dt=null}function Kg(t,n,a,o,u,h,S,A,I){t.cancelPendingCommit=null;do ql();while(ln!==0);if((At&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));if(h=n.lanes|n.childLanes,h|=Tu,hi(t,a,h,S,A,I),t===Ht&&(dt=Ht=null,vt=0),as=n,Da=t,ea=a,Of=h,Pf=u,Fg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,zy(Le,function(){return tv(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=B.T,B.T=null,u=Q.p,Q.p=2,S=At,At|=4;try{Ty(t,n,a)}finally{At=S,Q.p=u,B.T=o}}ln=1,Qg(),Jg(),$g()}}function Qg(){if(ln===1){ln=0;var t=Da,n=as,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=B.T,B.T=null;var o=Q.p;Q.p=2;var u=At;At|=4;try{Dg(n,t);var h=Kf,S=Bm(t.containerInfo),A=h.focusedElem,I=h.selectionRange;if(S!==A&&A&&A.ownerDocument&&zm(A.ownerDocument.documentElement,A)){if(I!==null&&yu(A)){var ee=I.start,me=I.end;if(me===void 0&&(me=ee),"selectionStart"in A)A.selectionStart=ee,A.selectionEnd=Math.min(me,A.value.length);else{var _e=A.ownerDocument||document,ie=_e&&_e.defaultView||window;if(ie.getSelection){var ce=ie.getSelection(),Fe=A.textContent.length,Qe=Math.min(I.start,Fe),It=I.end===void 0?Qe:Math.min(I.end,Fe);!ce.extend&&Qe>It&&(S=It,It=Qe,Qe=S);var Z=Pm(A,Qe),V=Pm(A,It);if(Z&&V&&(ce.rangeCount!==1||ce.anchorNode!==Z.node||ce.anchorOffset!==Z.offset||ce.focusNode!==V.node||ce.focusOffset!==V.offset)){var J=_e.createRange();J.setStart(Z.node,Z.offset),ce.removeAllRanges(),Qe>It?(ce.addRange(J),ce.extend(V.node,V.offset)):(J.setEnd(V.node,V.offset),ce.addRange(J))}}}}for(_e=[],ce=A;ce=ce.parentNode;)ce.nodeType===1&&_e.push({element:ce,left:ce.scrollLeft,top:ce.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<_e.length;A++){var ge=_e[A];ge.element.scrollLeft=ge.left,ge.element.scrollTop=ge.top}}rc=!!Zf,Kf=Zf=null}finally{At=u,Q.p=o,B.T=a}}t.current=n,ln=2}}function Jg(){if(ln===2){ln=0;var t=Da,n=as,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=B.T,B.T=null;var o=Q.p;Q.p=2;var u=At;At|=4;try{Ag(t,n.alternate,n)}finally{At=u,Q.p=o,B.T=a}}ln=3}}function $g(){if(ln===4||ln===3){ln=0,ae();var t=Da,n=as,a=ea,o=Fg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?ln=5:(ln=0,as=Da=null,ev(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Na=null),Ur(a),n=n.stateNode,Xe&&typeof Xe.onCommitFiberRoot=="function")try{Xe.onCommitFiberRoot(Ze,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=B.T,u=Q.p,Q.p=2,B.T=null;try{for(var h=t.onRecoverableError,S=0;S<o.length;S++){var A=o[S];h(A.value,{componentStack:A.stack})}}finally{B.T=n,Q.p=u}}(ea&3)!==0&&ql(),Ni(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===zf?Mo++:(Mo=0,zf=t):Mo=0,Eo(0)}}function ev(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,no(n)))}function ql(){return Qg(),Jg(),$g(),tv()}function tv(){if(ln!==5)return!1;var t=Da,n=Of;Of=0;var a=Ur(ea),o=B.T,u=Q.p;try{Q.p=32>a?32:a,B.T=null,a=Pf,Pf=null;var h=Da,S=ea;if(ln=0,as=Da=null,ea=0,(At&6)!==0)throw Error(r(331));var A=At;if(At|=4,zg(h.current),Ug(h,h.current,S,a),At=A,Eo(0,!1),Xe&&typeof Xe.onPostCommitFiberRoot=="function")try{Xe.onPostCommitFiberRoot(Ze,h)}catch{}return!0}finally{Q.p=u,B.T=o,ev(t,n)}}function nv(t,n,a){n=ti(a,n),n=mf(t.stateNode,n,2),t=ba(t,n,2),t!==null&&(pn(t,2),Ni(t))}function Lt(t,n,a){if(t.tag===3)nv(t,t,a);else for(;n!==null;){if(n.tag===3){nv(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Na===null||!Na.has(o))){t=ti(a,t),a=ig(2),o=ba(n,a,2),o!==null&&(ag(a,o,n,t),pn(o,2),Ni(o));break}}n=n.return}}function Ff(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new Cy;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Df=!0,u.add(a),t=Uy.bind(null,t,n,a),n.then(t,t))}function Uy(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ht===t&&(vt&a)===a&&(Kt===4||Kt===3&&(vt&62914560)===vt&&300>pe()-Gl?(At&2)===0&&rs(t,0):Lf|=a,is===vt&&(is=0)),Ni(t)}function iv(t,n){n===0&&(n=sn()),t=ir(t,n),t!==null&&(pn(t,n),Ni(t))}function Oy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),iv(t,a)}function Py(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),iv(t,a)}function zy(t,n){return Ye(t,n)}var Yl=null,os=null,Hf=!1,Zl=!1,Gf=!1,Ua=0;function Ni(t){t!==os&&t.next===null&&(os===null?Yl=os=t:os=os.next=t),Zl=!0,Hf||(Hf=!0,Iy())}function Eo(t,n){if(!Gf&&Zl){Gf=!0;do for(var a=!1,o=Yl;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var h=0;else{var S=o.suspendedLanes,A=o.pingedLanes;h=(1<<31-$e(42|t)+1)-1,h&=u&~(S&~A),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(a=!0,ov(o,h))}else h=vt,h=Ue(o,o===Ht?h:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(h&3)===0||et(o,h)||(a=!0,ov(o,h));o=o.next}while(a);Gf=!1}}function By(){av()}function av(){Zl=Hf=!1;var t=0;Ua!==0&&Yy()&&(t=Ua);for(var n=pe(),a=null,o=Yl;o!==null;){var u=o.next,h=rv(o,n);h===0?(o.next=null,a===null?Yl=u:a.next=u,u===null&&(os=a)):(a=o,(t!==0||(h&3)!==0)&&(Zl=!0)),o=u}ln!==0&&ln!==5||Eo(t),Ua!==0&&(Ua=0)}function rv(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,h=t.pendingLanes&-62914561;0<h;){var S=31-$e(h),A=1<<S,I=u[S];I===-1?((A&a)===0||(A&o)!==0)&&(u[S]=kt(A,n)):I<=n&&(t.expiredLanes|=A),h&=~A}if(n=Ht,a=vt,a=Ue(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(Dt===2||Dt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&O(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||et(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&O(o),Ur(a)){case 2:case 8:a=We;break;case 32:a=Le;break;case 268435456:a=gt;break;default:a=Le}return o=sv.bind(null,t),a=Ye(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&O(o),t.callbackPriority=2,t.callbackNode=null,2}function sv(t,n){if(ln!==0&&ln!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ql()&&t.callbackNode!==a)return null;var o=vt;return o=Ue(t,t===Ht?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(Gg(t,o,n),rv(t,pe()),t.callbackNode!=null&&t.callbackNode===a?sv.bind(null,t):null)}function ov(t,n){if(ql())return null;Gg(t,n,!0)}function Iy(){Ky(function(){(At&6)!==0?Ye(ve,By):av()})}function Vf(){if(Ua===0){var t=Xr;t===0&&(t=Ce,Ce<<=1,(Ce&261888)===0&&(Ce=256)),Ua=t}return Ua}function lv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:il(""+t)}function cv(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function Fy(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var h=lv((u[gn]||null).action),S=o.submitter;S&&(n=(n=S[gn]||null)?lv(n.formAction):S.getAttribute("formAction"),n!==null&&(h=n,S=null));var A=new ol("action","action",null,o,u);t.push({event:A,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ua!==0){var I=S?cv(u,S):new FormData(u);lf(a,{pending:!0,data:I,method:u.method,action:h},null,I)}}else typeof h=="function"&&(A.preventDefault(),I=S?cv(u,S):new FormData(u),lf(a,{pending:!0,data:I,method:u.method,action:h},h,I))},currentTarget:u}]})}}for(var jf=0;jf<bu.length;jf++){var kf=bu[jf],Hy=kf.toLowerCase(),Gy=kf[0].toUpperCase()+kf.slice(1);gi(Hy,"on"+Gy)}gi(Hm,"onAnimationEnd"),gi(Gm,"onAnimationIteration"),gi(Vm,"onAnimationStart"),gi("dblclick","onDoubleClick"),gi("focusin","onFocus"),gi("focusout","onBlur"),gi(iy,"onTransitionRun"),gi(ay,"onTransitionStart"),gi(ry,"onTransitionCancel"),gi(jm,"onTransitionEnd"),Ie("onMouseEnter",["mouseout","mouseover"]),Ie("onMouseLeave",["mouseout","mouseover"]),Ie("onPointerEnter",["pointerout","pointerover"]),Ie("onPointerLeave",["pointerout","pointerover"]),Je("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Je("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Je("onBeforeInput",["compositionend","keypress","textInput","paste"]),Je("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Je("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Je("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bo));function uv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;e:{var h=void 0;if(n)for(var S=o.length-1;0<=S;S--){var A=o[S],I=A.instance,ee=A.currentTarget;if(A=A.listener,I!==h&&u.isPropagationStopped())break e;h=A,u.currentTarget=ee;try{h(u)}catch(me){ul(me)}u.currentTarget=null,h=I}else for(S=0;S<o.length;S++){if(A=o[S],I=A.instance,ee=A.currentTarget,A=A.listener,I!==h&&u.isPropagationStopped())break e;h=A,u.currentTarget=ee;try{h(u)}catch(me){ul(me)}u.currentTarget=null,h=I}}}}function ht(t,n){var a=n[ks];a===void 0&&(a=n[ks]=new Set);var o=t+"__bubble";a.has(o)||(fv(n,t,2,!1),a.add(o))}function Wf(t,n,a){var o=0;n&&(o|=4),fv(a,t,o,n)}var Kl="_reactListening"+Math.random().toString(36).slice(2);function Xf(t){if(!t[Kl]){t[Kl]=!0,Ve.forEach(function(a){a!=="selectionchange"&&(Vy.has(a)||Wf(a,!1,t),Wf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Kl]||(n[Kl]=!0,Wf("selectionchange",!1,n))}}function fv(t,n,a,o){switch(Hv(n)){case 2:var u=gS;break;case 8:u=vS;break;default:u=od}a=u.bind(null,n,a,t),u=void 0,!fu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function qf(t,n,a,o,u){var h=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var S=o.tag;if(S===3||S===4){var A=o.stateNode.containerInfo;if(A===u)break;if(S===4)for(S=o.return;S!==null;){var I=S.tag;if((I===3||I===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;A!==null;){if(S=oe(A),S===null)return;if(I=S.tag,I===5||I===6||I===26||I===27){o=h=S;continue e}A=A.parentNode}}o=o.return}gm(function(){var ee=h,me=cu(a),_e=[];e:{var ie=km.get(t);if(ie!==void 0){var ce=ol,Fe=t;switch(t){case"keypress":if(rl(a)===0)break e;case"keydown":case"keyup":ce=Px;break;case"focusin":Fe="focus",ce=pu;break;case"focusout":Fe="blur",ce=pu;break;case"beforeblur":case"afterblur":ce=pu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ce=xm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ce=Ex;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ce=Ix;break;case Hm:case Gm:case Vm:ce=Ax;break;case jm:ce=Hx;break;case"scroll":case"scrollend":ce=Sx;break;case"wheel":ce=Vx;break;case"copy":case"cut":case"paste":ce=Cx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ce=Sm;break;case"toggle":case"beforetoggle":ce=kx}var Qe=(n&4)!==0,It=!Qe&&(t==="scroll"||t==="scrollend"),Z=Qe?ie!==null?ie+"Capture":null:ie;Qe=[];for(var V=ee,J;V!==null;){var ge=V;if(J=ge.stateNode,ge=ge.tag,ge!==5&&ge!==26&&ge!==27||J===null||Z===null||(ge=Ws(V,Z),ge!=null&&Qe.push(To(V,ge,J))),It)break;V=V.return}0<Qe.length&&(ie=new ce(ie,Fe,null,a,me),_e.push({event:ie,listeners:Qe}))}}if((n&7)===0){e:{if(ie=t==="mouseover"||t==="pointerover",ce=t==="mouseout"||t==="pointerout",ie&&a!==lu&&(Fe=a.relatedTarget||a.fromElement)&&(oe(Fe)||Fe[Bi]))break e;if((ce||ie)&&(ie=me.window===me?me:(ie=me.ownerDocument)?ie.defaultView||ie.parentWindow:window,ce?(Fe=a.relatedTarget||a.toElement,ce=ee,Fe=Fe?oe(Fe):null,Fe!==null&&(It=c(Fe),Qe=Fe.tag,Fe!==It||Qe!==5&&Qe!==27&&Qe!==6)&&(Fe=null)):(ce=null,Fe=ee),ce!==Fe)){if(Qe=xm,ge="onMouseLeave",Z="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Qe=Sm,ge="onPointerLeave",Z="onPointerEnter",V="pointer"),It=ce==null?ie:Ae(ce),J=Fe==null?ie:Ae(Fe),ie=new Qe(ge,V+"leave",ce,a,me),ie.target=It,ie.relatedTarget=J,ge=null,oe(me)===ee&&(Qe=new Qe(Z,V+"enter",Fe,a,me),Qe.target=J,Qe.relatedTarget=It,ge=Qe),It=ge,ce&&Fe)t:{for(Qe=jy,Z=ce,V=Fe,J=0,ge=Z;ge;ge=Qe(ge))J++;ge=0;for(var qe=V;qe;qe=Qe(qe))ge++;for(;0<J-ge;)Z=Qe(Z),J--;for(;0<ge-J;)V=Qe(V),ge--;for(;J--;){if(Z===V||V!==null&&Z===V.alternate){Qe=Z;break t}Z=Qe(Z),V=Qe(V)}Qe=null}else Qe=null;ce!==null&&dv(_e,ie,ce,Qe,!1),Fe!==null&&It!==null&&dv(_e,It,Fe,Qe,!0)}}e:{if(ie=ee?Ae(ee):window,ce=ie.nodeName&&ie.nodeName.toLowerCase(),ce==="select"||ce==="input"&&ie.type==="file")var bt=wm;else if(Rm(ie))if(Nm)bt=ey;else{bt=Jx;var ke=Qx}else ce=ie.nodeName,!ce||ce.toLowerCase()!=="input"||ie.type!=="checkbox"&&ie.type!=="radio"?ee&&ou(ee.elementType)&&(bt=wm):bt=$x;if(bt&&(bt=bt(t,ee))){Cm(_e,bt,a,me);break e}ke&&ke(t,ie,ee),t==="focusout"&&ee&&ie.type==="number"&&ee.memoizedProps.value!=null&&$n(ie,"number",ie.value)}switch(ke=ee?Ae(ee):window,t){case"focusin":(Rm(ke)||ke.contentEditable==="true")&&(Ir=ke,Su=ee,$s=null);break;case"focusout":$s=Su=Ir=null;break;case"mousedown":Mu=!0;break;case"contextmenu":case"mouseup":case"dragend":Mu=!1,Im(_e,a,me);break;case"selectionchange":if(ny)break;case"keydown":case"keyup":Im(_e,a,me)}var ot;if(vu)e:{switch(t){case"compositionstart":var _t="onCompositionStart";break e;case"compositionend":_t="onCompositionEnd";break e;case"compositionupdate":_t="onCompositionUpdate";break e}_t=void 0}else Br?Tm(t,a)&&(_t="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(_t="onCompositionStart");_t&&(Mm&&a.locale!=="ko"&&(Br||_t!=="onCompositionStart"?_t==="onCompositionEnd"&&Br&&(ot=vm()):(va=me,du="value"in va?va.value:va.textContent,Br=!0)),ke=Ql(ee,_t),0<ke.length&&(_t=new ym(_t,t,null,a,me),_e.push({event:_t,listeners:ke}),ot?_t.data=ot:(ot=Am(a),ot!==null&&(_t.data=ot)))),(ot=Xx?qx(t,a):Yx(t,a))&&(_t=Ql(ee,"onBeforeInput"),0<_t.length&&(ke=new ym("onBeforeInput","beforeinput",null,a,me),_e.push({event:ke,listeners:_t}),ke.data=ot)),Fy(_e,t,ee,a,me)}uv(_e,n)})}function To(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Ql(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,h=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||h===null||(u=Ws(t,a),u!=null&&o.unshift(To(t,u,h)),u=Ws(t,n),u!=null&&o.push(To(t,u,h))),t.tag===3)return o;t=t.return}return[]}function jy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function dv(t,n,a,o,u){for(var h=n._reactName,S=[];a!==null&&a!==o;){var A=a,I=A.alternate,ee=A.stateNode;if(A=A.tag,I!==null&&I===o)break;A!==5&&A!==26&&A!==27||ee===null||(I=ee,u?(ee=Ws(a,h),ee!=null&&S.unshift(To(a,ee,I))):u||(ee=Ws(a,h),ee!=null&&S.push(To(a,ee,I)))),a=a.return}S.length!==0&&t.push({event:n,listeners:S})}var ky=/\r\n?/g,Wy=/\u0000|\uFFFD/g;function hv(t){return(typeof t=="string"?t:""+t).replace(ky,`
`).replace(Wy,"")}function mv(t,n){return n=hv(n),hv(t)===n}function Bt(t,n,a,o,u,h){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||Or(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&Or(t,""+o);break;case"className":je(t,"class",o);break;case"tabIndex":je(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":je(t,a,o);break;case"style":mm(t,o,h);break;case"data":if(n!=="object"){je(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=il(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(a==="formAction"?(n!=="input"&&Bt(t,n,"name",u.name,u,null),Bt(t,n,"formEncType",u.formEncType,u,null),Bt(t,n,"formMethod",u.formMethod,u,null),Bt(t,n,"formTarget",u.formTarget,u,null)):(Bt(t,n,"encType",u.encType,u,null),Bt(t,n,"method",u.method,u,null),Bt(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=il(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=Fi);break;case"onScroll":o!=null&&ht("scroll",t);break;case"onScrollEnd":o!=null&&ht("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=il(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":ht("beforetoggle",t),ht("toggle",t),xt(t,"popover",o);break;case"xlinkActuate":on(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":on(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":on(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":on(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":on(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":on(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":on(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":on(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":on(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":xt(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=xx.get(a)||a,xt(t,a,o))}}function Yf(t,n,a,o,u,h){switch(a){case"style":mm(t,o,h);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"children":typeof o=="string"?Or(t,o):(typeof o=="number"||typeof o=="bigint")&&Or(t,""+o);break;case"onScroll":o!=null&&ht("scroll",t);break;case"onScrollEnd":o!=null&&ht("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Fi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!tt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),h=t[gn]||null,h=h!=null?h[a]:null,typeof h=="function"&&t.removeEventListener(n,h,u),typeof o=="function")){typeof h!="function"&&h!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,u);break e}a in t?t[a]=o:o===!0?t.setAttribute(a,""):xt(t,a,o)}}}function Sn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ht("error",t),ht("load",t);var o=!1,u=!1,h;for(h in a)if(a.hasOwnProperty(h)){var S=a[h];if(S!=null)switch(h){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Bt(t,n,h,S,a,null)}}u&&Bt(t,n,"srcSet",a.srcSet,a,null),o&&Bt(t,n,"src",a.src,a,null);return;case"input":ht("invalid",t);var A=h=S=u=null,I=null,ee=null;for(o in a)if(a.hasOwnProperty(o)){var me=a[o];if(me!=null)switch(o){case"name":u=me;break;case"type":S=me;break;case"checked":I=me;break;case"defaultChecked":ee=me;break;case"value":h=me;break;case"defaultValue":A=me;break;case"children":case"dangerouslySetInnerHTML":if(me!=null)throw Error(r(137,n));break;default:Bt(t,n,o,me,a,null)}}pi(t,h,A,I,ee,S,u,!1);return;case"select":ht("invalid",t),o=S=h=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":h=A;break;case"defaultValue":S=A;break;case"multiple":o=A;default:Bt(t,n,u,A,a,null)}n=h,a=S,t.multiple=!!o,n!=null?Ii(t,!!o,n,!1):a!=null&&Ii(t,!!o,a,!0);return;case"textarea":ht("invalid",t),h=u=o=null;for(S in a)if(a.hasOwnProperty(S)&&(A=a[S],A!=null))switch(S){case"value":o=A;break;case"defaultValue":u=A;break;case"children":h=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:Bt(t,n,S,A,a,null)}dm(t,o,u,h);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(o=a[I],o!=null))switch(I){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Bt(t,n,I,o,a,null)}return;case"dialog":ht("beforetoggle",t),ht("toggle",t),ht("cancel",t),ht("close",t);break;case"iframe":case"object":ht("load",t);break;case"video":case"audio":for(o=0;o<bo.length;o++)ht(bo[o],t);break;case"image":ht("error",t),ht("load",t);break;case"details":ht("toggle",t);break;case"embed":case"source":case"link":ht("error",t),ht("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ee in a)if(a.hasOwnProperty(ee)&&(o=a[ee],o!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Bt(t,n,ee,o,a,null)}return;default:if(ou(n)){for(me in a)a.hasOwnProperty(me)&&(o=a[me],o!==void 0&&Yf(t,n,me,o,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(o=a[A],o!=null&&Bt(t,n,A,o,a,null))}function Xy(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,h=null,S=null,A=null,I=null,ee=null,me=null;for(ce in a){var _e=a[ce];if(a.hasOwnProperty(ce)&&_e!=null)switch(ce){case"checked":break;case"value":break;case"defaultValue":I=_e;default:o.hasOwnProperty(ce)||Bt(t,n,ce,null,o,_e)}}for(var ie in o){var ce=o[ie];if(_e=a[ie],o.hasOwnProperty(ie)&&(ce!=null||_e!=null))switch(ie){case"type":h=ce;break;case"name":u=ce;break;case"checked":ee=ce;break;case"defaultChecked":me=ce;break;case"value":S=ce;break;case"defaultValue":A=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(r(137,n));break;default:ce!==_e&&Bt(t,n,ie,ce,o,_e)}}bn(t,S,A,I,ee,me,h,u);return;case"select":ce=S=A=ie=null;for(h in a)if(I=a[h],a.hasOwnProperty(h)&&I!=null)switch(h){case"value":break;case"multiple":ce=I;default:o.hasOwnProperty(h)||Bt(t,n,h,null,o,I)}for(u in o)if(h=o[u],I=a[u],o.hasOwnProperty(u)&&(h!=null||I!=null))switch(u){case"value":ie=h;break;case"defaultValue":A=h;break;case"multiple":S=h;default:h!==I&&Bt(t,n,u,h,o,I)}n=A,a=S,o=ce,ie!=null?Ii(t,!!a,ie,!1):!!o!=!!a&&(n!=null?Ii(t,!!a,n,!0):Ii(t,!!a,a?[]:"",!1));return;case"textarea":ce=ie=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!o.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Bt(t,n,A,null,o,u)}for(S in o)if(u=o[S],h=a[S],o.hasOwnProperty(S)&&(u!=null||h!=null))switch(S){case"value":ie=u;break;case"defaultValue":ce=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==h&&Bt(t,n,S,u,o,h)}fm(t,ie,ce);return;case"option":for(var Fe in a)if(ie=a[Fe],a.hasOwnProperty(Fe)&&ie!=null&&!o.hasOwnProperty(Fe))switch(Fe){case"selected":t.selected=!1;break;default:Bt(t,n,Fe,null,o,ie)}for(I in o)if(ie=o[I],ce=a[I],o.hasOwnProperty(I)&&ie!==ce&&(ie!=null||ce!=null))switch(I){case"selected":t.selected=ie&&typeof ie!="function"&&typeof ie!="symbol";break;default:Bt(t,n,I,ie,o,ce)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qe in a)ie=a[Qe],a.hasOwnProperty(Qe)&&ie!=null&&!o.hasOwnProperty(Qe)&&Bt(t,n,Qe,null,o,ie);for(ee in o)if(ie=o[ee],ce=a[ee],o.hasOwnProperty(ee)&&ie!==ce&&(ie!=null||ce!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":if(ie!=null)throw Error(r(137,n));break;default:Bt(t,n,ee,ie,o,ce)}return;default:if(ou(n)){for(var It in a)ie=a[It],a.hasOwnProperty(It)&&ie!==void 0&&!o.hasOwnProperty(It)&&Yf(t,n,It,void 0,o,ie);for(me in o)ie=o[me],ce=a[me],!o.hasOwnProperty(me)||ie===ce||ie===void 0&&ce===void 0||Yf(t,n,me,ie,o,ce);return}}for(var Z in a)ie=a[Z],a.hasOwnProperty(Z)&&ie!=null&&!o.hasOwnProperty(Z)&&Bt(t,n,Z,null,o,ie);for(_e in o)ie=o[_e],ce=a[_e],!o.hasOwnProperty(_e)||ie===ce||ie==null&&ce==null||Bt(t,n,_e,ie,o,ce)}function pv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function qy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],h=u.transferSize,S=u.initiatorType,A=u.duration;if(h&&A&&pv(S)){for(S=0,A=u.responseEnd,o+=1;o<a.length;o++){var I=a[o],ee=I.startTime;if(ee>A)break;var me=I.transferSize,_e=I.initiatorType;me&&pv(_e)&&(I=I.responseEnd,S+=me*(I<A?1:(A-ee)/(I-ee)))}if(--o,n+=8*(h+S)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Zf=null,Kf=null;function Jl(t){return t.nodeType===9?t:t.ownerDocument}function gv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function vv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Qf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Jf=null;function Yy(){var t=window.event;return t&&t.type==="popstate"?t===Jf?!1:(Jf=t,!0):(Jf=null,!1)}var _v=typeof setTimeout=="function"?setTimeout:void 0,Zy=typeof clearTimeout=="function"?clearTimeout:void 0,xv=typeof Promise=="function"?Promise:void 0,Ky=typeof queueMicrotask=="function"?queueMicrotask:typeof xv<"u"?function(t){return xv.resolve(null).then(t).catch(Qy)}:_v;function Qy(t){setTimeout(function(){throw t})}function Oa(t){return t==="head"}function yv(t,n){var a=n,o=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(u),fs(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Ao(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Ao(a);for(var h=a.firstChild;h;){var S=h.nextSibling,A=h.nodeName;h[W]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&h.rel.toLowerCase()==="stylesheet"||a.removeChild(h),h=S}}else a==="body"&&Ao(t.ownerDocument.body);a=u}while(a);fs(n)}function Sv(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function $f(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$f(a),le(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Jy(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[W])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(h=t.getAttribute("rel"),h==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(h!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(h=t.getAttribute("src"),(h!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&h&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var h=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===h)return t}else return t;if(t=si(t.nextSibling),t===null)break}return null}function $y(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=si(t.nextSibling),t===null))return null;return t}function Mv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=si(t.nextSibling),t===null))return null;return t}function ed(t){return t.data==="$?"||t.data==="$~"}function td(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function eS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var nd=null;function Ev(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function bv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function Tv(t,n,a){switch(n=Jl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Ao(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);le(t)}var oi=new Map,Av=new Set;function $l(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ta=Q.d;Q.d={f:tS,r:nS,D:iS,C:aS,L:rS,m:sS,X:lS,S:oS,M:cS};function tS(){var t=ta.f(),n=kl();return t||n}function nS(t){var n=X(t);n!==null&&n.tag===5&&n.type==="form"?jp(n):ta.r(t)}var ls=typeof document>"u"?null:document;function Rv(t,n,a){var o=ls;if(o&&typeof n=="string"&&n){var u=fn(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Av.has(u)||(Av.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Sn(n,"link",t),De(n),o.head.appendChild(n)))}}function iS(t){ta.D(t),Rv("dns-prefetch",t,null)}function aS(t,n){ta.C(t,n),Rv("preconnect",t,n)}function rS(t,n,a){ta.L(t,n,a);var o=ls;if(o&&t&&n){var u='link[rel="preload"][as="'+fn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+fn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+fn(a.imageSizes)+'"]')):u+='[href="'+fn(t)+'"]';var h=u;switch(n){case"style":h=cs(t);break;case"script":h=us(t)}oi.has(h)||(t=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),oi.set(h,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(Ro(h))||n==="script"&&o.querySelector(Co(h))||(n=o.createElement("link"),Sn(n,"link",t),De(n),o.head.appendChild(n)))}}function sS(t,n){ta.m(t,n);var a=ls;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+fn(o)+'"][href="'+fn(t)+'"]',h=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=us(t)}if(!oi.has(h)&&(t=_({rel:"modulepreload",href:t},n),oi.set(h,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Co(h)))return}o=a.createElement("link"),Sn(o,"link",t),De(o),a.head.appendChild(o)}}}function oS(t,n,a){ta.S(t,n,a);var o=ls;if(o&&t){var u=Ne(o).hoistableStyles,h=cs(t);n=n||"default";var S=u.get(h);if(!S){var A={loading:0,preload:null};if(S=o.querySelector(Ro(h)))A.loading=5;else{t=_({rel:"stylesheet",href:t,"data-precedence":n},a),(a=oi.get(h))&&id(t,a);var I=S=o.createElement("link");De(I),Sn(I,"link",t),I._p=new Promise(function(ee,me){I.onload=ee,I.onerror=me}),I.addEventListener("load",function(){A.loading|=1}),I.addEventListener("error",function(){A.loading|=2}),A.loading|=4,ec(S,n,o)}S={type:"stylesheet",instance:S,count:1,state:A},u.set(h,S)}}}function lS(t,n){ta.X(t,n);var a=ls;if(a&&t){var o=Ne(a).hoistableScripts,u=us(t),h=o.get(u);h||(h=a.querySelector(Co(u)),h||(t=_({src:t,async:!0},n),(n=oi.get(u))&&ad(t,n),h=a.createElement("script"),De(h),Sn(h,"link",t),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(u,h))}}function cS(t,n){ta.M(t,n);var a=ls;if(a&&t){var o=Ne(a).hoistableScripts,u=us(t),h=o.get(u);h||(h=a.querySelector(Co(u)),h||(t=_({src:t,async:!0,type:"module"},n),(n=oi.get(u))&&ad(t,n),h=a.createElement("script"),De(h),Sn(h,"link",t),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(u,h))}}function Cv(t,n,a,o){var u=(u=Ee.current)?$l(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=cs(a.href),a=Ne(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=cs(a.href);var h=Ne(u).hoistableStyles,S=h.get(t);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(t,S),(h=u.querySelector(Ro(t)))&&!h._p&&(S.instance=h,S.state.loading=5),oi.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},oi.set(t,a),h||uS(u,t,a,S.state))),n&&o===null)throw Error(r(528,""));return S}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=us(a),a=Ne(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function cs(t){return'href="'+fn(t)+'"'}function Ro(t){return'link[rel="stylesheet"]['+t+"]"}function wv(t){return _({},t,{"data-precedence":t.precedence,precedence:null})}function uS(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),Sn(n,"link",a),De(n),t.head.appendChild(n))}function us(t){return'[src="'+fn(t)+'"]'}function Co(t){return"script[async]"+t}function Nv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+fn(a.href)+'"]');if(o)return n.instance=o,De(o),o;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),De(o),Sn(o,"style",u),ec(o,a.precedence,t),n.instance=o;case"stylesheet":u=cs(a.href);var h=t.querySelector(Ro(u));if(h)return n.state.loading|=4,n.instance=h,De(h),h;o=wv(a),(u=oi.get(u))&&id(o,u),h=(t.ownerDocument||t).createElement("link"),De(h);var S=h;return S._p=new Promise(function(A,I){S.onload=A,S.onerror=I}),Sn(h,"link",o),n.state.loading|=4,ec(h,a.precedence,t),n.instance=h;case"script":return h=us(a.src),(u=t.querySelector(Co(h)))?(n.instance=u,De(u),u):(o=a,(u=oi.get(h))&&(o=_({},a),ad(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),De(u),Sn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,ec(o,a.precedence,t));return n.instance}function ec(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,h=u,S=0;S<o.length;S++){var A=o[S];if(A.dataset.precedence===n)h=A;else if(h!==u)break}h?h.parentNode.insertBefore(t,h.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function id(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var tc=null;function Dv(t,n,a){if(tc===null){var o=new Map,u=tc=new Map;u.set(a,o)}else u=tc,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var h=a[u];if(!(h[W]||h[Yt]||t==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var S=h.getAttribute(n)||"";S=t+S;var A=o.get(S);A?A.push(h):o.set(S,[h])}}return o}function Lv(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function fS(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Uv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function dS(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=cs(o.href),h=n.querySelector(Ro(u));if(h){n=h._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=nc.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=h,De(h);return}h=n.ownerDocument||n,o=wv(o),(u=oi.get(u))&&id(o,u),h=h.createElement("link"),De(h);var S=h;S._p=new Promise(function(A,I){S.onload=A,S.onerror=I}),Sn(h,"link",o),a.instance=h}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=nc.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var rd=0;function hS(t,n){return t.stylesheets&&t.count===0&&ac(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&ac(t,t.stylesheets),t.unsuspend){var h=t.unsuspend;t.unsuspend=null,h()}},6e4+n);0<t.imgBytes&&rd===0&&(rd=62500*qy());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ac(t,t.stylesheets),t.unsuspend)){var h=t.unsuspend;t.unsuspend=null,h()}},(t.imgBytes>rd?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function nc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ac(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var ic=null;function ac(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ic=new Map,n.forEach(mS,t),ic=null,nc.call(t))}function mS(t,n){if(!(n.state.loading&4)){var a=ic.get(t);if(a)var o=a.get(null);else{a=new Map,ic.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<u.length;h++){var S=u[h];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),o=S)}o&&a.set(null,o)}u=n.instance,S=u.getAttribute("data-precedence"),h=a.get(S)||o,h===o&&a.set(null,u),a.set(S,u),this.count++,o=nc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),h?h.parentNode.insertBefore(u,h.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var wo={$$typeof:L,Provider:null,Consumer:null,_currentValue:K,_currentValue2:K,_threadCount:0};function pS(t,n,a,o,u,h,S,A,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Mt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mt(0),this.hiddenUpdates=Mt(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=h,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.incompleteTransitions=new Map}function Ov(t,n,a,o,u,h,S,A,I,ee,me,_e){return t=new pS(t,n,a,S,I,ee,me,_e,A),n=1,h===!0&&(n|=24),h=kn(3,null,null,n),t.current=h,h.stateNode=t,n=Bu(),n.refCount++,t.pooledCache=n,n.refCount++,h.memoizedState={element:o,isDehydrated:a,cache:n},Gu(h),t}function Pv(t){return t?(t=Gr,t):Gr}function zv(t,n,a,o,u,h){u=Pv(u),o.context===null?o.context=u:o.pendingContext=u,o=Ea(n),o.payload={element:a},h=h===void 0?null:h,h!==null&&(o.callback=h),a=ba(t,o,n),a!==null&&(Bn(a,t,n),so(a,t,n))}function Bv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function sd(t,n){Bv(t,n),(t=t.alternate)&&Bv(t,n)}function Iv(t){if(t.tag===13||t.tag===31){var n=ir(t,67108864);n!==null&&Bn(n,t,67108864),sd(t,67108864)}}function Fv(t){if(t.tag===13||t.tag===31){var n=Zn();n=Ja(n);var a=ir(t,n);a!==null&&Bn(a,t,n),sd(t,n)}}var rc=!0;function gS(t,n,a,o){var u=B.T;B.T=null;var h=Q.p;try{Q.p=2,od(t,n,a,o)}finally{Q.p=h,B.T=u}}function vS(t,n,a,o){var u=B.T;B.T=null;var h=Q.p;try{Q.p=8,od(t,n,a,o)}finally{Q.p=h,B.T=u}}function od(t,n,a,o){if(rc){var u=ld(o);if(u===null)qf(t,n,o,sc,a),Gv(t,o);else if(xS(u,t,n,a,o))o.stopPropagation();else if(Gv(t,o),n&4&&-1<_S.indexOf(t)){for(;u!==null;){var h=X(u);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var S=we(h.pendingLanes);if(S!==0){var A=h;for(A.pendingLanes|=2,A.entangledLanes|=2;S;){var I=1<<31-$e(S);A.entanglements[1]|=I,S&=~I}Ni(h),(At&6)===0&&(Vl=pe()+500,Eo(0))}}break;case 31:case 13:A=ir(h,2),A!==null&&Bn(A,h,2),kl(),sd(h,2)}if(h=ld(o),h===null&&qf(t,n,o,sc,a),h===u)break;u=h}u!==null&&o.stopPropagation()}else qf(t,n,o,null,a)}}function ld(t){return t=cu(t),cd(t)}var sc=null;function cd(t){if(sc=null,t=oe(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=f(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return sc=t,null}function Hv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(be()){case ve:return 2;case We:return 8;case Le:case ze:return 32;case gt:return 268435456;default:return 32}default:return 32}}var ud=!1,Pa=null,za=null,Ba=null,No=new Map,Do=new Map,Ia=[],_S="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Gv(t,n){switch(t){case"focusin":case"focusout":Pa=null;break;case"dragenter":case"dragleave":za=null;break;case"mouseover":case"mouseout":Ba=null;break;case"pointerover":case"pointerout":No.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Do.delete(n.pointerId)}}function Lo(t,n,a,o,u,h){return t===null||t.nativeEvent!==h?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:h,targetContainers:[u]},n!==null&&(n=X(n),n!==null&&Iv(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function xS(t,n,a,o,u){switch(n){case"focusin":return Pa=Lo(Pa,t,n,a,o,u),!0;case"dragenter":return za=Lo(za,t,n,a,o,u),!0;case"mouseover":return Ba=Lo(Ba,t,n,a,o,u),!0;case"pointerover":var h=u.pointerId;return No.set(h,Lo(No.get(h)||null,t,n,a,o,u)),!0;case"gotpointercapture":return h=u.pointerId,Do.set(h,Lo(Do.get(h)||null,t,n,a,o,u)),!0}return!1}function Vv(t){var n=oe(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){t.blockedOn=n,$a(t.priority,function(){Fv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,$a(t.priority,function(){Fv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function oc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ld(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);lu=o,a.target.dispatchEvent(o),lu=null}else return n=X(a),n!==null&&Iv(n),t.blockedOn=a,!1;n.shift()}return!0}function jv(t,n,a){oc(t)&&a.delete(n)}function yS(){ud=!1,Pa!==null&&oc(Pa)&&(Pa=null),za!==null&&oc(za)&&(za=null),Ba!==null&&oc(Ba)&&(Ba=null),No.forEach(jv),Do.forEach(jv)}function lc(t,n){t.blockedOn===n&&(t.blockedOn=null,ud||(ud=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,yS)))}var cc=null;function kv(t){cc!==t&&(cc=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){cc===t&&(cc=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(cd(o||a)===null)continue;break}var h=X(a);h!==null&&(t.splice(n,3),n-=3,lf(h,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function fs(t){function n(I){return lc(I,t)}Pa!==null&&lc(Pa,t),za!==null&&lc(za,t),Ba!==null&&lc(Ba,t),No.forEach(n),Do.forEach(n);for(var a=0;a<Ia.length;a++){var o=Ia[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Ia.length&&(a=Ia[0],a.blockedOn===null);)Vv(a),a.blockedOn===null&&Ia.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],h=a[o+1],S=u[gn]||null;if(typeof h=="function")S||kv(a);else if(S){var A=null;if(h&&h.hasAttribute("formAction")){if(u=h,S=h[gn]||null)A=S.formAction;else if(cd(u)!==null)continue}else A=S.action;typeof A=="function"?a[o+1]=A:(a.splice(o,3),o-=3),kv(a)}}}function Wv(){function t(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function fd(t){this._internalRoot=t}uc.prototype.render=fd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=Zn();zv(a,o,t,n,null,null)},uc.prototype.unmount=fd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;zv(t.current,2,null,t,null,null),kl(),n[Bi]=null}};function uc(t){this._internalRoot=t}uc.prototype.unstable_scheduleHydration=function(t){if(t){var n=js();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ia.length&&n!==0&&n<Ia[a].priority;a++);Ia.splice(a,0,t),a===0&&Vv(t)}};var Xv=e.version;if(Xv!=="19.2.5")throw Error(r(527,Xv,"19.2.5"));Q.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var SS={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fc.isDisabled&&fc.supportsFiber)try{Ze=fc.inject(SS),Xe=fc}catch{}}return Oo.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,o="",u=$p,h=eg,S=tg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=Ov(t,1,!1,null,null,a,o,null,u,h,S,Wv),t[Bi]=n.current,Xf(t),new fd(n)},Oo.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var o=!1,u="",h=$p,S=eg,A=tg,I=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(h=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Ov(t,1,!0,n,a??null,o,u,I,h,S,A,Wv),n.context=Pv(null),a=n.current,o=Zn(),o=Ja(o),u=Ea(o),u.callback=null,ba(a,u,o),a=o,n.current.lanes=a,pn(n,a),Ni(n),t[Bi]=n.current,Xf(t),new uc(n)},Oo.version="19.2.5",Oo}var n0;function LS(){if(n0)return md.exports;n0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),md.exports=DS(),md.exports}var US=LS();const OS=g_(US);/**
 * react-router v7.14.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var i0="popstate";function a0(s){return typeof s=="object"&&s!=null&&"pathname"in s&&"search"in s&&"hash"in s&&"state"in s&&"key"in s}function PS(s={}){function e(r,l){var p;let c=(p=l.state)==null?void 0:p.masked,{pathname:f,search:d,hash:m}=c||r.location;return eh("",{pathname:f,search:d,hash:m},l.state&&l.state.usr||null,l.state&&l.state.key||"default",c?{pathname:r.location.pathname,search:r.location.search,hash:r.location.hash}:void 0)}function i(r,l){return typeof l=="string"?l:Xo(l)}return BS(e,i,null,s)}function qt(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function Oi(s,e){if(!s){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function zS(){return Math.random().toString(36).substring(2,10)}function r0(s,e){return{usr:s.state,key:s.key,idx:e,masked:s.unstable_mask?{pathname:s.pathname,search:s.search,hash:s.hash}:void 0}}function eh(s,e,i=null,r,l){return{pathname:typeof s=="string"?s:s.pathname,search:"",hash:"",...typeof e=="string"?zs(e):e,state:i,key:e&&e.key||r||zS(),unstable_mask:l}}function Xo({pathname:s="/",search:e="",hash:i=""}){return e&&e!=="?"&&(s+=e.charAt(0)==="?"?e:"?"+e),i&&i!=="#"&&(s+=i.charAt(0)==="#"?i:"#"+i),s}function zs(s){let e={};if(s){let i=s.indexOf("#");i>=0&&(e.hash=s.substring(i),s=s.substring(0,i));let r=s.indexOf("?");r>=0&&(e.search=s.substring(r),s=s.substring(0,r)),s&&(e.pathname=s)}return e}function BS(s,e,i,r={}){let{window:l=document.defaultView,v5Compat:c=!1}=r,f=l.history,d="POP",m=null,p=v();p==null&&(p=0,f.replaceState({...f.state,idx:p},""));function v(){return(f.state||{idx:null}).idx}function _(){d="POP";let M=v(),x=M==null?null:M-p;p=M,m&&m({action:d,location:T.location,delta:x})}function y(M,x){d="PUSH";let U=a0(M)?M:eh(T.location,M,x);p=v()+1;let L=r0(U,p),N=T.createHref(U.unstable_mask||U);try{f.pushState(L,"",N)}catch(G){if(G instanceof DOMException&&G.name==="DataCloneError")throw G;l.location.assign(N)}c&&m&&m({action:d,location:T.location,delta:1})}function E(M,x){d="REPLACE";let U=a0(M)?M:eh(T.location,M,x);p=v();let L=r0(U,p),N=T.createHref(U.unstable_mask||U);f.replaceState(L,"",N),c&&m&&m({action:d,location:T.location,delta:0})}function b(M){return IS(M)}let T={get action(){return d},get location(){return s(l,f)},listen(M){if(m)throw new Error("A history only accepts one active listener");return l.addEventListener(i0,_),m=M,()=>{l.removeEventListener(i0,_),m=null}},createHref(M){return e(l,M)},createURL:b,encodeLocation(M){let x=b(M);return{pathname:x.pathname,search:x.search,hash:x.hash}},push:y,replace:E,go(M){return f.go(M)}};return T}function IS(s,e=!1){let i="http://localhost";typeof window<"u"&&(i=window.location.origin!=="null"?window.location.origin:window.location.href),qt(i,"No window.location.(origin|href) available to create URL");let r=typeof s=="string"?s:Xo(s);return r=r.replace(/ $/,"%20"),!e&&r.startsWith("//")&&(r=i+r),new URL(r,i)}function v_(s,e,i="/"){return FS(s,e,i,!1)}function FS(s,e,i,r){let l=typeof e=="string"?zs(e):e,c=da(l.pathname||"/",i);if(c==null)return null;let f=__(s);HS(f);let d=null;for(let m=0;d==null&&m<f.length;++m){let p=QS(c);d=ZS(f[m],p,r)}return d}function __(s,e=[],i=[],r="",l=!1){let c=(f,d,m=l,p)=>{let v={relativePath:p===void 0?f.path||"":p,caseSensitive:f.caseSensitive===!0,childrenIndex:d,route:f};if(v.relativePath.startsWith("/")){if(!v.relativePath.startsWith(r)&&m)return;qt(v.relativePath.startsWith(r),`Absolute route path "${v.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(r.length)}let _=bi([r,v.relativePath]),y=i.concat(v);f.children&&f.children.length>0&&(qt(f.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${_}".`),__(f.children,e,y,_,m)),!(f.path==null&&!f.index)&&e.push({path:_,score:qS(_,f.index),routesMeta:y})};return s.forEach((f,d)=>{var m;if(f.path===""||!((m=f.path)!=null&&m.includes("?")))c(f,d);else for(let p of x_(f.path))c(f,d,!0,p)}),e}function x_(s){let e=s.split("/");if(e.length===0)return[];let[i,...r]=e,l=i.endsWith("?"),c=i.replace(/\?$/,"");if(r.length===0)return l?[c,""]:[c];let f=x_(r.join("/")),d=[];return d.push(...f.map(m=>m===""?c:[c,m].join("/"))),l&&d.push(...f),d.map(m=>s.startsWith("/")&&m===""?"/":m)}function HS(s){s.sort((e,i)=>e.score!==i.score?i.score-e.score:YS(e.routesMeta.map(r=>r.childrenIndex),i.routesMeta.map(r=>r.childrenIndex)))}var GS=/^:[\w-]+$/,VS=3,jS=2,kS=1,WS=10,XS=-2,s0=s=>s==="*";function qS(s,e){let i=s.split("/"),r=i.length;return i.some(s0)&&(r+=XS),e&&(r+=jS),i.filter(l=>!s0(l)).reduce((l,c)=>l+(GS.test(c)?VS:c===""?kS:WS),r)}function YS(s,e){return s.length===e.length&&s.slice(0,-1).every((r,l)=>r===e[l])?s[s.length-1]-e[e.length-1]:0}function ZS(s,e,i=!1){let{routesMeta:r}=s,l={},c="/",f=[];for(let d=0;d<r.length;++d){let m=r[d],p=d===r.length-1,v=c==="/"?e:e.slice(c.length)||"/",_=qc({path:m.relativePath,caseSensitive:m.caseSensitive,end:p},v),y=m.route;if(!_&&p&&i&&!r[r.length-1].route.index&&(_=qc({path:m.relativePath,caseSensitive:m.caseSensitive,end:!1},v)),!_)return null;Object.assign(l,_.params),f.push({params:l,pathname:bi([c,_.pathname]),pathnameBase:tM(bi([c,_.pathnameBase])),route:y}),_.pathnameBase!=="/"&&(c=bi([c,_.pathnameBase]))}return f}function qc(s,e){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let[i,r]=KS(s.path,s.caseSensitive,s.end),l=e.match(i);if(!l)return null;let c=l[0],f=c.replace(/(.)\/+$/,"$1"),d=l.slice(1);return{params:r.reduce((p,{paramName:v,isOptional:_},y)=>{if(v==="*"){let b=d[y]||"";f=c.slice(0,c.length-b.length).replace(/(.)\/+$/,"$1")}const E=d[y];return _&&!E?p[v]=void 0:p[v]=(E||"").replace(/%2F/g,"/"),p},{}),pathname:c,pathnameBase:f,pattern:s}}function KS(s,e=!1,i=!0){Oi(s==="*"||!s.endsWith("*")||s.endsWith("/*"),`Route path "${s}" will be treated as if it were "${s.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${s.replace(/\*$/,"/*")}".`);let r=[],l="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(f,d,m,p,v)=>{if(r.push({paramName:d,isOptional:m!=null}),m){let _=v.charAt(p+f.length);return _&&_!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return s.endsWith("*")?(r.push({paramName:"*"}),l+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):i?l+="\\/*$":s!==""&&s!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,e?void 0:"i"),r]}function QS(s){try{return s.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Oi(!1,`The URL path "${s}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${e}).`),s}}function da(s,e){if(e==="/")return s;if(!s.toLowerCase().startsWith(e.toLowerCase()))return null;let i=e.endsWith("/")?e.length-1:e.length,r=s.charAt(i);return r&&r!=="/"?null:s.slice(i)||"/"}var JS=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function $S(s,e="/"){let{pathname:i,search:r="",hash:l=""}=typeof s=="string"?zs(s):s,c;return i?(i=S_(i),i.startsWith("/")?c=o0(i.substring(1),"/"):c=o0(i,e)):c=e,{pathname:c,search:nM(r),hash:iM(l)}}function o0(s,e){let i=Yc(e).split("/");return s.split("/").forEach(l=>{l===".."?i.length>1&&i.pop():l!=="."&&i.push(l)}),i.length>1?i.join("/"):"/"}function _d(s,e,i,r){return`Cannot include a '${s}' character in a manually specified \`to.${e}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function eM(s){return s.filter((e,i)=>i===0||e.route.path&&e.route.path.length>0)}function y_(s){let e=eM(s);return e.map((i,r)=>r===e.length-1?i.pathname:i.pathnameBase)}function Wh(s,e,i,r=!1){let l;typeof s=="string"?l=zs(s):(l={...s},qt(!l.pathname||!l.pathname.includes("?"),_d("?","pathname","search",l)),qt(!l.pathname||!l.pathname.includes("#"),_d("#","pathname","hash",l)),qt(!l.search||!l.search.includes("#"),_d("#","search","hash",l)));let c=s===""||l.pathname==="",f=c?"/":l.pathname,d;if(f==null)d=i;else{let _=e.length-1;if(!r&&f.startsWith("..")){let y=f.split("/");for(;y[0]==="..";)y.shift(),_-=1;l.pathname=y.join("/")}d=_>=0?e[_]:"/"}let m=$S(l,d),p=f&&f!=="/"&&f.endsWith("/"),v=(c||f===".")&&i.endsWith("/");return!m.pathname.endsWith("/")&&(p||v)&&(m.pathname+="/"),m}var S_=s=>s.replace(/\/\/+/g,"/"),bi=s=>S_(s.join("/")),Yc=s=>s.replace(/\/+$/,""),tM=s=>Yc(s).replace(/^\/*/,"/"),nM=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,iM=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s,aM=class{constructor(s,e,i,r=!1){this.status=s,this.statusText=e||"",this.internal=r,i instanceof Error?(this.data=i.toString(),this.error=i):this.data=i}};function rM(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}function sM(s){let e=s.map(i=>i.route.path).filter(Boolean);return bi(e)||"/"}var M_=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function E_(s,e){let i=s;if(typeof i!="string"||!JS.test(i))return{absoluteURL:void 0,isExternal:!1,to:i};let r=i,l=!1;if(M_)try{let c=new URL(window.location.href),f=i.startsWith("//")?new URL(c.protocol+i):new URL(i),d=da(f.pathname,e);f.origin===c.origin&&d!=null?i=d+f.search+f.hash:l=!0}catch{Oi(!1,`<Link to="${i}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:l,to:i}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var b_=["POST","PUT","PATCH","DELETE"];new Set(b_);var oM=["GET",...b_];new Set(oM);var Bs=$.createContext(null);Bs.displayName="DataRouter";var eu=$.createContext(null);eu.displayName="DataRouterState";var T_=$.createContext(!1);function lM(){return $.useContext(T_)}var A_=$.createContext({isTransitioning:!1});A_.displayName="ViewTransition";var cM=$.createContext(new Map);cM.displayName="Fetchers";var uM=$.createContext(null);uM.displayName="Await";var fi=$.createContext(null);fi.displayName="Navigation";var Yo=$.createContext(null);Yo.displayName="Location";var ma=$.createContext({outlet:null,matches:[],isDataRoute:!1});ma.displayName="Route";var Xh=$.createContext(null);Xh.displayName="RouteError";var R_="REACT_ROUTER_ERROR",fM="REDIRECT",dM="ROUTE_ERROR_RESPONSE";function hM(s){if(s.startsWith(`${R_}:${fM}:{`))try{let e=JSON.parse(s.slice(28));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.location=="string"&&typeof e.reloadDocument=="boolean"&&typeof e.replace=="boolean")return e}catch{}}function mM(s){if(s.startsWith(`${R_}:${dM}:{`))try{let e=JSON.parse(s.slice(40));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string")return new aM(e.status,e.statusText,e.data)}catch{}}function pM(s,{relative:e}={}){qt(Zo(),"useHref() may be used only in the context of a <Router> component.");let{basename:i,navigator:r}=$.useContext(fi),{hash:l,pathname:c,search:f}=Ko(s,{relative:e}),d=c;return i!=="/"&&(d=c==="/"?i:bi([i,c])),r.createHref({pathname:d,search:f,hash:l})}function Zo(){return $.useContext(Yo)!=null}function zi(){return qt(Zo(),"useLocation() may be used only in the context of a <Router> component."),$.useContext(Yo).location}var C_="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function w_(s){$.useContext(fi).static||$.useLayoutEffect(s)}function gM(){let{isDataRoute:s}=$.useContext(ma);return s?wM():vM()}function vM(){qt(Zo(),"useNavigate() may be used only in the context of a <Router> component.");let s=$.useContext(Bs),{basename:e,navigator:i}=$.useContext(fi),{matches:r}=$.useContext(ma),{pathname:l}=zi(),c=JSON.stringify(y_(r)),f=$.useRef(!1);return w_(()=>{f.current=!0}),$.useCallback((m,p={})=>{if(Oi(f.current,C_),!f.current)return;if(typeof m=="number"){i.go(m);return}let v=Wh(m,JSON.parse(c),l,p.relative==="path");s==null&&e!=="/"&&(v.pathname=v.pathname==="/"?e:bi([e,v.pathname])),(p.replace?i.replace:i.push)(v,p.state,p)},[e,i,c,l,s])}$.createContext(null);function Ko(s,{relative:e}={}){let{matches:i}=$.useContext(ma),{pathname:r}=zi(),l=JSON.stringify(y_(i));return $.useMemo(()=>Wh(s,JSON.parse(l),r,e==="path"),[s,l,r,e])}function _M(s,e){return N_(s,e)}function N_(s,e,i){var M;qt(Zo(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:r}=$.useContext(fi),{matches:l}=$.useContext(ma),c=l[l.length-1],f=c?c.params:{},d=c?c.pathname:"/",m=c?c.pathnameBase:"/",p=c&&c.route;{let x=p&&p.path||"";L_(d,!p||x.endsWith("*")||x.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${d}" (under <Route path="${x}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${x}"> to <Route path="${x==="/"?"*":`${x}/*`}">.`)}let v=zi(),_;if(e){let x=typeof e=="string"?zs(e):e;qt(m==="/"||((M=x.pathname)==null?void 0:M.startsWith(m)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${m}" but pathname "${x.pathname}" was given in the \`location\` prop.`),_=x}else _=v;let y=_.pathname||"/",E=y;if(m!=="/"){let x=m.replace(/^\//,"").split("/");E="/"+y.replace(/^\//,"").split("/").slice(x.length).join("/")}let b=v_(s,{pathname:E});Oi(p||b!=null,`No routes matched location "${_.pathname}${_.search}${_.hash}" `),Oi(b==null||b[b.length-1].route.element!==void 0||b[b.length-1].route.Component!==void 0||b[b.length-1].route.lazy!==void 0,`Matched leaf route at location "${_.pathname}${_.search}${_.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let T=EM(b&&b.map(x=>Object.assign({},x,{params:Object.assign({},f,x.params),pathname:bi([m,r.encodeLocation?r.encodeLocation(x.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:x.pathname]),pathnameBase:x.pathnameBase==="/"?m:bi([m,r.encodeLocation?r.encodeLocation(x.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:x.pathnameBase])})),l,i);return e&&T?$.createElement(Yo.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",unstable_mask:void 0,..._},navigationType:"POP"}},T):T}function xM(){let s=CM(),e=rM(s)?`${s.status} ${s.statusText}`:s instanceof Error?s.message:JSON.stringify(s),i=s instanceof Error?s.stack:null,r="rgba(200,200,200, 0.5)",l={padding:"0.5rem",backgroundColor:r},c={padding:"2px 4px",backgroundColor:r},f=null;return console.error("Error handled by React Router default ErrorBoundary:",s),f=$.createElement($.Fragment,null,$.createElement("p",null,"💿 Hey developer 👋"),$.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",$.createElement("code",{style:c},"ErrorBoundary")," or"," ",$.createElement("code",{style:c},"errorElement")," prop on your route.")),$.createElement($.Fragment,null,$.createElement("h2",null,"Unexpected Application Error!"),$.createElement("h3",{style:{fontStyle:"italic"}},e),i?$.createElement("pre",{style:l},i):null,f)}var yM=$.createElement(xM,null),D_=class extends $.Component{constructor(s){super(s),this.state={location:s.location,revalidation:s.revalidation,error:s.error}}static getDerivedStateFromError(s){return{error:s}}static getDerivedStateFromProps(s,e){return e.location!==s.location||e.revalidation!=="idle"&&s.revalidation==="idle"?{error:s.error,location:s.location,revalidation:s.revalidation}:{error:s.error!==void 0?s.error:e.error,location:e.location,revalidation:s.revalidation||e.revalidation}}componentDidCatch(s,e){this.props.onError?this.props.onError(s,e):console.error("React Router caught the following error during render",s)}render(){let s=this.state.error;if(this.context&&typeof s=="object"&&s&&"digest"in s&&typeof s.digest=="string"){const i=mM(s.digest);i&&(s=i)}let e=s!==void 0?$.createElement(ma.Provider,{value:this.props.routeContext},$.createElement(Xh.Provider,{value:s,children:this.props.component})):this.props.children;return this.context?$.createElement(SM,{error:s},e):e}};D_.contextType=T_;var xd=new WeakMap;function SM({children:s,error:e}){let{basename:i}=$.useContext(fi);if(typeof e=="object"&&e&&"digest"in e&&typeof e.digest=="string"){let r=hM(e.digest);if(r){let l=xd.get(e);if(l)throw l;let c=E_(r.location,i);if(M_&&!xd.get(e))if(c.isExternal||r.reloadDocument)window.location.href=c.absoluteURL||c.to;else{const f=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(c.to,{replace:r.replace}));throw xd.set(e,f),f}return $.createElement("meta",{httpEquiv:"refresh",content:`0;url=${c.absoluteURL||c.to}`})}}return s}function MM({routeContext:s,match:e,children:i}){let r=$.useContext(Bs);return r&&r.static&&r.staticContext&&(e.route.errorElement||e.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=e.route.id),$.createElement(ma.Provider,{value:s},i)}function EM(s,e=[],i){let r=i==null?void 0:i.state;if(s==null){if(!r)return null;if(r.errors)s=r.matches;else if(e.length===0&&!r.initialized&&r.matches.length>0)s=r.matches;else return null}let l=s,c=r==null?void 0:r.errors;if(c!=null){let v=l.findIndex(_=>_.route.id&&(c==null?void 0:c[_.route.id])!==void 0);qt(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(c).join(",")}`),l=l.slice(0,Math.min(l.length,v+1))}let f=!1,d=-1;if(i&&r){f=r.renderFallback;for(let v=0;v<l.length;v++){let _=l[v];if((_.route.HydrateFallback||_.route.hydrateFallbackElement)&&(d=v),_.route.id){let{loaderData:y,errors:E}=r,b=_.route.loader&&!y.hasOwnProperty(_.route.id)&&(!E||E[_.route.id]===void 0);if(_.route.lazy||b){i.isStatic&&(f=!0),d>=0?l=l.slice(0,d+1):l=[l[0]];break}}}}let m=i==null?void 0:i.onError,p=r&&m?(v,_)=>{var y,E;m(v,{location:r.location,params:((E=(y=r.matches)==null?void 0:y[0])==null?void 0:E.params)??{},unstable_pattern:sM(r.matches),errorInfo:_})}:void 0;return l.reduceRight((v,_,y)=>{let E,b=!1,T=null,M=null;r&&(E=c&&_.route.id?c[_.route.id]:void 0,T=_.route.errorElement||yM,f&&(d<0&&y===0?(L_("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),b=!0,M=null):d===y&&(b=!0,M=_.route.hydrateFallbackElement||null)));let x=e.concat(l.slice(0,y+1)),U=()=>{let L;return E?L=T:b?L=M:_.route.Component?L=$.createElement(_.route.Component,null):_.route.element?L=_.route.element:L=v,$.createElement(MM,{match:_,routeContext:{outlet:v,matches:x,isDataRoute:r!=null},children:L})};return r&&(_.route.ErrorBoundary||_.route.errorElement||y===0)?$.createElement(D_,{location:r.location,revalidation:r.revalidation,component:T,error:E,children:U(),routeContext:{outlet:null,matches:x,isDataRoute:!0},onError:p}):U()},null)}function qh(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function bM(s){let e=$.useContext(Bs);return qt(e,qh(s)),e}function TM(s){let e=$.useContext(eu);return qt(e,qh(s)),e}function AM(s){let e=$.useContext(ma);return qt(e,qh(s)),e}function Yh(s){let e=AM(s),i=e.matches[e.matches.length-1];return qt(i.route.id,`${s} can only be used on routes that contain a unique "id"`),i.route.id}function RM(){return Yh("useRouteId")}function CM(){var r;let s=$.useContext(Xh),e=TM("useRouteError"),i=Yh("useRouteError");return s!==void 0?s:(r=e.errors)==null?void 0:r[i]}function wM(){let{router:s}=bM("useNavigate"),e=Yh("useNavigate"),i=$.useRef(!1);return w_(()=>{i.current=!0}),$.useCallback(async(l,c={})=>{Oi(i.current,C_),i.current&&(typeof l=="number"?await s.navigate(l):await s.navigate(l,{fromRouteId:e,...c}))},[s,e])}var l0={};function L_(s,e,i){!e&&!l0[s]&&(l0[s]=!0,Oi(!1,i))}$.memo(NM);function NM({routes:s,future:e,state:i,isStatic:r,onError:l}){return N_(s,void 0,{state:i,isStatic:r,onError:l})}function Mr(s){qt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function DM({basename:s="/",children:e=null,location:i,navigationType:r="POP",navigator:l,static:c=!1,unstable_useTransitions:f}){qt(!Zo(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let d=s.replace(/^\/*/,"/"),m=$.useMemo(()=>({basename:d,navigator:l,static:c,unstable_useTransitions:f,future:{}}),[d,l,c,f]);typeof i=="string"&&(i=zs(i));let{pathname:p="/",search:v="",hash:_="",state:y=null,key:E="default",unstable_mask:b}=i,T=$.useMemo(()=>{let M=da(p,d);return M==null?null:{location:{pathname:M,search:v,hash:_,state:y,key:E,unstable_mask:b},navigationType:r}},[d,p,v,_,y,E,r,b]);return Oi(T!=null,`<Router basename="${d}"> is not able to match the URL "${p}${v}${_}" because it does not start with the basename, so the <Router> won't render anything.`),T==null?null:$.createElement(fi.Provider,{value:m},$.createElement(Yo.Provider,{children:e,value:T}))}function LM({children:s,location:e}){return _M(th(s),e)}function th(s,e=[]){let i=[];return $.Children.forEach(s,(r,l)=>{if(!$.isValidElement(r))return;let c=[...e,l];if(r.type===$.Fragment){i.push.apply(i,th(r.props.children,c));return}qt(r.type===Mr,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),qt(!r.props.index||!r.props.children,"An index route cannot have child routes.");let f={id:r.props.id||c.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,middleware:r.props.middleware,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(f.children=th(r.props.children,c)),i.push(f)}),i}var Fc="get",Hc="application/x-www-form-urlencoded";function tu(s){return typeof HTMLElement<"u"&&s instanceof HTMLElement}function UM(s){return tu(s)&&s.tagName.toLowerCase()==="button"}function OM(s){return tu(s)&&s.tagName.toLowerCase()==="form"}function PM(s){return tu(s)&&s.tagName.toLowerCase()==="input"}function zM(s){return!!(s.metaKey||s.altKey||s.ctrlKey||s.shiftKey)}function BM(s,e){return s.button===0&&(!e||e==="_self")&&!zM(s)}var dc=null;function IM(){if(dc===null)try{new FormData(document.createElement("form"),0),dc=!1}catch{dc=!0}return dc}var FM=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function yd(s){return s!=null&&!FM.has(s)?(Oi(!1,`"${s}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Hc}"`),null):s}function HM(s,e){let i,r,l,c,f;if(OM(s)){let d=s.getAttribute("action");r=d?da(d,e):null,i=s.getAttribute("method")||Fc,l=yd(s.getAttribute("enctype"))||Hc,c=new FormData(s)}else if(UM(s)||PM(s)&&(s.type==="submit"||s.type==="image")){let d=s.form;if(d==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let m=s.getAttribute("formaction")||d.getAttribute("action");if(r=m?da(m,e):null,i=s.getAttribute("formmethod")||d.getAttribute("method")||Fc,l=yd(s.getAttribute("formenctype"))||yd(d.getAttribute("enctype"))||Hc,c=new FormData(d,s),!IM()){let{name:p,type:v,value:_}=s;if(v==="image"){let y=p?`${p}.`:"";c.append(`${y}x`,"0"),c.append(`${y}y`,"0")}else p&&c.append(p,_)}}else{if(tu(s))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');i=Fc,r=null,l=Hc,f=s}return c&&l==="text/plain"&&(f=c,c=void 0),{action:r,method:i.toLowerCase(),encType:l,formData:c,body:f}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Zh(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function U_(s,e,i,r){let l=typeof s=="string"?new URL(s,typeof window>"u"?"server://singlefetch/":window.location.origin):s;return i?l.pathname.endsWith("/")?l.pathname=`${l.pathname}_.${r}`:l.pathname=`${l.pathname}.${r}`:l.pathname==="/"?l.pathname=`_root.${r}`:e&&da(l.pathname,e)==="/"?l.pathname=`${Yc(e)}/_root.${r}`:l.pathname=`${Yc(l.pathname)}.${r}`,l}async function GM(s,e){if(s.id in e)return e[s.id];try{let i=await import(s.module);return e[s.id]=i,i}catch(i){return console.error(`Error loading route module \`${s.module}\`, reloading page...`),console.error(i),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function VM(s){return s==null?!1:s.href==null?s.rel==="preload"&&typeof s.imageSrcSet=="string"&&typeof s.imageSizes=="string":typeof s.rel=="string"&&typeof s.href=="string"}async function jM(s,e,i){let r=await Promise.all(s.map(async l=>{let c=e.routes[l.route.id];if(c){let f=await GM(c,i);return f.links?f.links():[]}return[]}));return qM(r.flat(1).filter(VM).filter(l=>l.rel==="stylesheet"||l.rel==="preload").map(l=>l.rel==="stylesheet"?{...l,rel:"prefetch",as:"style"}:{...l,rel:"prefetch"}))}function c0(s,e,i,r,l,c){let f=(m,p)=>i[p]?m.route.id!==i[p].route.id:!0,d=(m,p)=>{var v;return i[p].pathname!==m.pathname||((v=i[p].route.path)==null?void 0:v.endsWith("*"))&&i[p].params["*"]!==m.params["*"]};return c==="assets"?e.filter((m,p)=>f(m,p)||d(m,p)):c==="data"?e.filter((m,p)=>{var _;let v=r.routes[m.route.id];if(!v||!v.hasLoader)return!1;if(f(m,p)||d(m,p))return!0;if(m.route.shouldRevalidate){let y=m.route.shouldRevalidate({currentUrl:new URL(l.pathname+l.search+l.hash,window.origin),currentParams:((_=i[0])==null?void 0:_.params)||{},nextUrl:new URL(s,window.origin),nextParams:m.params,defaultShouldRevalidate:!0});if(typeof y=="boolean")return y}return!0}):[]}function kM(s,e,{includeHydrateFallback:i}={}){return WM(s.map(r=>{let l=e.routes[r.route.id];if(!l)return[];let c=[l.module];return l.clientActionModule&&(c=c.concat(l.clientActionModule)),l.clientLoaderModule&&(c=c.concat(l.clientLoaderModule)),i&&l.hydrateFallbackModule&&(c=c.concat(l.hydrateFallbackModule)),l.imports&&(c=c.concat(l.imports)),c}).flat(1))}function WM(s){return[...new Set(s)]}function XM(s){let e={},i=Object.keys(s).sort();for(let r of i)e[r]=s[r];return e}function qM(s,e){let i=new Set;return new Set(e),s.reduce((r,l)=>{let c=JSON.stringify(XM(l));return i.has(c)||(i.add(c),r.push({key:c,link:l})),r},[])}function Kh(){let s=$.useContext(Bs);return Zh(s,"You must render this element inside a <DataRouterContext.Provider> element"),s}function YM(){let s=$.useContext(eu);return Zh(s,"You must render this element inside a <DataRouterStateContext.Provider> element"),s}var Qh=$.createContext(void 0);Qh.displayName="FrameworkContext";function Jh(){let s=$.useContext(Qh);return Zh(s,"You must render this element inside a <HydratedRouter> element"),s}function ZM(s,e){let i=$.useContext(Qh),[r,l]=$.useState(!1),[c,f]=$.useState(!1),{onFocus:d,onBlur:m,onMouseEnter:p,onMouseLeave:v,onTouchStart:_}=e,y=$.useRef(null);$.useEffect(()=>{if(s==="render"&&f(!0),s==="viewport"){let T=x=>{x.forEach(U=>{f(U.isIntersecting)})},M=new IntersectionObserver(T,{threshold:.5});return y.current&&M.observe(y.current),()=>{M.disconnect()}}},[s]),$.useEffect(()=>{if(r){let T=setTimeout(()=>{f(!0)},100);return()=>{clearTimeout(T)}}},[r]);let E=()=>{l(!0)},b=()=>{l(!1),f(!1)};return i?s!=="intent"?[c,y,{}]:[c,y,{onFocus:Po(d,E),onBlur:Po(m,b),onMouseEnter:Po(p,E),onMouseLeave:Po(v,b),onTouchStart:Po(_,E)}]:[!1,y,{}]}function Po(s,e){return i=>{s&&s(i),i.defaultPrevented||e(i)}}function KM({page:s,...e}){let i=lM(),{router:r}=Kh(),l=$.useMemo(()=>v_(r.routes,s,r.basename),[r.routes,s,r.basename]);return l?i?$.createElement(JM,{page:s,matches:l,...e}):$.createElement($M,{page:s,matches:l,...e}):null}function QM(s){let{manifest:e,routeModules:i}=Jh(),[r,l]=$.useState([]);return $.useEffect(()=>{let c=!1;return jM(s,e,i).then(f=>{c||l(f)}),()=>{c=!0}},[s,e,i]),r}function JM({page:s,matches:e,...i}){let r=zi(),{future:l}=Jh(),{basename:c}=Kh(),f=$.useMemo(()=>{if(s===r.pathname+r.search+r.hash)return[];let d=U_(s,c,l.unstable_trailingSlashAwareDataRequests,"rsc"),m=!1,p=[];for(let v of e)typeof v.route.shouldRevalidate=="function"?m=!0:p.push(v.route.id);return m&&p.length>0&&d.searchParams.set("_routes",p.join(",")),[d.pathname+d.search]},[c,l.unstable_trailingSlashAwareDataRequests,s,r,e]);return $.createElement($.Fragment,null,f.map(d=>$.createElement("link",{key:d,rel:"prefetch",as:"fetch",href:d,...i})))}function $M({page:s,matches:e,...i}){let r=zi(),{future:l,manifest:c,routeModules:f}=Jh(),{basename:d}=Kh(),{loaderData:m,matches:p}=YM(),v=$.useMemo(()=>c0(s,e,p,c,r,"data"),[s,e,p,c,r]),_=$.useMemo(()=>c0(s,e,p,c,r,"assets"),[s,e,p,c,r]),y=$.useMemo(()=>{if(s===r.pathname+r.search+r.hash)return[];let T=new Set,M=!1;if(e.forEach(U=>{var N;let L=c.routes[U.route.id];!L||!L.hasLoader||(!v.some(G=>G.route.id===U.route.id)&&U.route.id in m&&((N=f[U.route.id])!=null&&N.shouldRevalidate)||L.hasClientLoader?M=!0:T.add(U.route.id))}),T.size===0)return[];let x=U_(s,d,l.unstable_trailingSlashAwareDataRequests,"data");return M&&T.size>0&&x.searchParams.set("_routes",e.filter(U=>T.has(U.route.id)).map(U=>U.route.id).join(",")),[x.pathname+x.search]},[d,l.unstable_trailingSlashAwareDataRequests,m,r,c,v,e,s,f]),E=$.useMemo(()=>kM(_,c),[_,c]),b=QM(_);return $.createElement($.Fragment,null,y.map(T=>$.createElement("link",{key:T,rel:"prefetch",as:"fetch",href:T,...i})),E.map(T=>$.createElement("link",{key:T,rel:"modulepreload",href:T,...i})),b.map(({key:T,link:M})=>$.createElement("link",{key:T,nonce:i.nonce,...M,crossOrigin:M.crossOrigin??i.crossOrigin})))}function eE(...s){return e=>{s.forEach(i=>{typeof i=="function"?i(e):i!=null&&(i.current=e)})}}var tE=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{tE&&(window.__reactRouterVersion="7.14.2")}catch{}function nE({basename:s,children:e,unstable_useTransitions:i,window:r}){let l=$.useRef();l.current==null&&(l.current=PS({window:r,v5Compat:!0}));let c=l.current,[f,d]=$.useState({action:c.action,location:c.location}),m=$.useCallback(p=>{i===!1?d(p):$.startTransition(()=>d(p))},[i]);return $.useLayoutEffect(()=>c.listen(m),[c,m]),$.createElement(DM,{basename:s,children:e,location:f.location,navigationType:f.action,navigator:c,unstable_useTransitions:i})}var O_=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Rr=$.forwardRef(function({onClick:e,discover:i="render",prefetch:r="none",relative:l,reloadDocument:c,replace:f,unstable_mask:d,state:m,target:p,to:v,preventScrollReset:_,viewTransition:y,unstable_defaultShouldRevalidate:E,...b},T){let{basename:M,navigator:x,unstable_useTransitions:U}=$.useContext(fi),L=typeof v=="string"&&O_.test(v),N=E_(v,M);v=N.to;let G=pM(v,{relative:l}),F=zi(),P=null;if(d){let he=Wh(d,[],F.unstable_mask?F.unstable_mask.pathname:"/",!0);M!=="/"&&(he.pathname=he.pathname==="/"?M:bi([M,he.pathname])),P=x.createHref(he)}let[j,D,C]=ZM(r,b),H=sE(v,{replace:f,unstable_mask:d,state:m,target:p,preventScrollReset:_,relative:l,viewTransition:y,unstable_defaultShouldRevalidate:E,unstable_useTransitions:U});function se(he){e&&e(he),he.defaultPrevented||H(he)}let te=!(N.isExternal||c),ue=$.createElement("a",{...b,...C,href:(te?P:void 0)||N.absoluteURL||G,onClick:te?se:e,ref:eE(T,D),target:p,"data-discover":!L&&i==="render"?"true":void 0});return j&&!L?$.createElement($.Fragment,null,ue,$.createElement(KM,{page:G})):ue});Rr.displayName="Link";var iE=$.forwardRef(function({"aria-current":e="page",caseSensitive:i=!1,className:r="",end:l=!1,style:c,to:f,viewTransition:d,children:m,...p},v){let _=Ko(f,{relative:p.relative}),y=zi(),E=$.useContext(eu),{navigator:b,basename:T}=$.useContext(fi),M=E!=null&&fE(_)&&d===!0,x=b.encodeLocation?b.encodeLocation(_).pathname:_.pathname,U=y.pathname,L=E&&E.navigation&&E.navigation.location?E.navigation.location.pathname:null;i||(U=U.toLowerCase(),L=L?L.toLowerCase():null,x=x.toLowerCase()),L&&T&&(L=da(L,T)||L);const N=x!=="/"&&x.endsWith("/")?x.length-1:x.length;let G=U===x||!l&&U.startsWith(x)&&U.charAt(N)==="/",F=L!=null&&(L===x||!l&&L.startsWith(x)&&L.charAt(x.length)==="/"),P={isActive:G,isPending:F,isTransitioning:M},j=G?e:void 0,D;typeof r=="function"?D=r(P):D=[r,G?"active":null,F?"pending":null,M?"transitioning":null].filter(Boolean).join(" ");let C=typeof c=="function"?c(P):c;return $.createElement(Rr,{...p,"aria-current":j,className:D,ref:v,style:C,to:f,viewTransition:d},typeof m=="function"?m(P):m)});iE.displayName="NavLink";var aE=$.forwardRef(({discover:s="render",fetcherKey:e,navigate:i,reloadDocument:r,replace:l,state:c,method:f=Fc,action:d,onSubmit:m,relative:p,preventScrollReset:v,viewTransition:_,unstable_defaultShouldRevalidate:y,...E},b)=>{let{unstable_useTransitions:T}=$.useContext(fi),M=cE(),x=uE(d,{relative:p}),U=f.toLowerCase()==="get"?"get":"post",L=typeof d=="string"&&O_.test(d),N=G=>{if(m&&m(G),G.defaultPrevented)return;G.preventDefault();let F=G.nativeEvent.submitter,P=(F==null?void 0:F.getAttribute("formmethod"))||f,j=()=>M(F||G.currentTarget,{fetcherKey:e,method:P,navigate:i,replace:l,state:c,relative:p,preventScrollReset:v,viewTransition:_,unstable_defaultShouldRevalidate:y});T&&i!==!1?$.startTransition(()=>j()):j()};return $.createElement("form",{ref:b,method:U,action:x,onSubmit:r?m:N,...E,"data-discover":!L&&s==="render"?"true":void 0})});aE.displayName="Form";function rE(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function P_(s){let e=$.useContext(Bs);return qt(e,rE(s)),e}function sE(s,{target:e,replace:i,unstable_mask:r,state:l,preventScrollReset:c,relative:f,viewTransition:d,unstable_defaultShouldRevalidate:m,unstable_useTransitions:p}={}){let v=gM(),_=zi(),y=Ko(s,{relative:f});return $.useCallback(E=>{if(BM(E,e)){E.preventDefault();let b=i!==void 0?i:Xo(_)===Xo(y),T=()=>v(s,{replace:b,unstable_mask:r,state:l,preventScrollReset:c,relative:f,viewTransition:d,unstable_defaultShouldRevalidate:m});p?$.startTransition(()=>T()):T()}},[_,v,y,i,r,l,e,s,c,f,d,m,p])}var oE=0,lE=()=>`__${String(++oE)}__`;function cE(){let{router:s}=P_("useSubmit"),{basename:e}=$.useContext(fi),i=RM(),r=s.fetch,l=s.navigate;return $.useCallback(async(c,f={})=>{let{action:d,method:m,encType:p,formData:v,body:_}=HM(c,e);if(f.navigate===!1){let y=f.fetcherKey||lE();await r(y,i,f.action||d,{unstable_defaultShouldRevalidate:f.unstable_defaultShouldRevalidate,preventScrollReset:f.preventScrollReset,formData:v,body:_,formMethod:f.method||m,formEncType:f.encType||p,flushSync:f.flushSync})}else await l(f.action||d,{unstable_defaultShouldRevalidate:f.unstable_defaultShouldRevalidate,preventScrollReset:f.preventScrollReset,formData:v,body:_,formMethod:f.method||m,formEncType:f.encType||p,replace:f.replace,state:f.state,fromRouteId:i,flushSync:f.flushSync,viewTransition:f.viewTransition})},[r,l,e,i])}function uE(s,{relative:e}={}){let{basename:i}=$.useContext(fi),r=$.useContext(ma);qt(r,"useFormAction must be used inside a RouteContext");let[l]=r.matches.slice(-1),c={...Ko(s||".",{relative:e})},f=zi();if(s==null){c.search=f.search;let d=new URLSearchParams(c.search),m=d.getAll("index");if(m.some(v=>v==="")){d.delete("index"),m.filter(_=>_).forEach(_=>d.append("index",_));let v=d.toString();c.search=v?`?${v}`:""}}return(!s||s===".")&&l.route.index&&(c.search=c.search?c.search.replace(/^\?/,"?index&"):"?index"),i!=="/"&&(c.pathname=c.pathname==="/"?i:bi([i,c.pathname])),Xo(c)}function fE(s,{relative:e}={}){let i=$.useContext(A_);qt(i!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=P_("useViewTransitionState"),l=Ko(s,{relative:e});if(!i.isTransitioning)return!1;let c=da(i.currentLocation.pathname,r)||i.currentLocation.pathname,f=da(i.nextLocation.pathname,r)||i.nextLocation.pathname;return qc(l.pathname,f)!=null||qc(l.pathname,c)!=null}function dE(){return g.jsxs("div",{className:"page home-page",children:[g.jsxs("div",{className:"hero",children:[g.jsx("h1",{className:"hero-title",children:"Shadow-to-Predictor"}),g.jsx("p",{className:"hero-subtitle",children:"Multimodal Expert Intervention Learning for AV Safety"}),g.jsx("p",{className:"hero-description",children:"Capturing the 'pre-cognitive' signals of expert safety drivers to predict interventions 200-500ms before they occur. Encoding human intuition to achieve 99.999% safety through tacit knowledge transfer."})]}),g.jsxs("div",{className:"grid-3",style:{marginBottom:"2rem"},children:[g.jsxs("div",{className:"metric-card",children:[g.jsx("div",{className:"metric-icon",children:"🧠"}),g.jsx("h3",{children:"Neural Prediction"}),g.jsx("p",{children:"U-Net Transformer with 100x fewer parameters than SOTA"})]}),g.jsxs("div",{className:"metric-card",children:[g.jsx("div",{className:"metric-icon",children:"👋"}),g.jsx("h3",{children:"Smart Glove Sensors"}),g.jsx("p",{children:"32 pressure sensors at 100Hz capture micro-gestures"})]}),g.jsxs("div",{className:"metric-card",children:[g.jsx("div",{className:"metric-icon",children:"👁️"}),g.jsx("h3",{children:"Multi-Modal Fusion"}),g.jsx("p",{children:"Glove + IMU + Gaze + Vehicle + LiDAR integration"})]})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"System Architecture"}),g.jsxs("div",{className:"architecture-steps",children:[g.jsxs("div",{className:"step",children:[g.jsx("div",{className:"step-number",children:"1"}),g.jsxs("div",{className:"step-content",children:[g.jsx("h4",{children:"Capture Layer"}),g.jsx("p",{children:"Deploy Delby energy-harvesting gloves on safety drivers during AV testing. Record synchronized streams: hand pressure (16 sensors/glove at 100Hz), IMU data, in-cabin eye-tracking, steering wheel torque, and full sensor suite."})]})]}),g.jsxs("div",{className:"step",children:[g.jsx("div",{className:"step-number",children:"2"}),g.jsxs("div",{className:"step-content",children:[g.jsx("h4",{children:"Annotation Pipeline"}),g.jsx("p",{children:"Use actual intervention moments as ground truth labels. Create 'intervention prediction windows' from t-3s to t-0s (takeover moment). Build corpus of pre-intervention patterns."})]})]}),g.jsxs("div",{className:"step",children:[g.jsx("div",{className:"step-number",children:"3"}),g.jsxs("div",{className:"step-content",children:[g.jsx("h4",{children:"Feature Extraction"}),g.jsx("p",{children:"Apply Delby's U-Net Transformer to learn compressed representations of multimodal pre-intervention patterns. Treat glove pressure + hand kinematics as a 'sixth sense' modality."})]})]}),g.jsxs("div",{className:"step",children:[g.jsx("div",{className:"step-number",children:"4"}),g.jsxs("div",{className:"step-content",children:[g.jsx("h4",{children:"Transfer Learning"}),g.jsx("p",{children:"Fine-tune behavior predictor on expert intervention corpus. Deploy on fleet AVs to create 'synthetic safety driver' that flags scenarios 500ms before human would intervene."})]})]}),g.jsxs("div",{className:"step",children:[g.jsx("div",{className:"step-number",children:"5"}),g.jsxs("div",{className:"step-content",children:[g.jsx("h4",{children:"Feedback Loop"}),g.jsx("p",{children:"Log all high-confidence predictions for human review. Create exponentially growing corpus of near-miss scenarios without actual safety events."})]})]})]})]}),g.jsxs("div",{className:"grid-2",children:[g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Key Innovation"}),g.jsxs("p",{className:"innovation-text",children:[g.jsx("strong",{children:"Pre-Cognitive Signal Capture:"})," By analyzing the 200-500ms window before intervention, we capture the tacit knowledge that separates 99.9% from 99.999% safety. Expert drivers exhibit measurable physiological and behavioral signals before conscious decision-making:"]}),g.jsxs("ul",{className:"feature-list",children:[g.jsx("li",{children:"Grip tension changes (50-100ms before conscious awareness)"}),g.jsx("li",{children:"Micro-gestures in hand trajectory (150-200ms lead time)"}),g.jsx("li",{children:"Gaze fixation on threat zones (200-300ms before action)"}),g.jsx("li",{children:"Pupil dilation and reduced blink rate (physiological arousal)"}),g.jsx("li",{children:"Hand acceleration patterns (pre-movement preparation)"})]})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Technical Specifications"}),g.jsxs("ul",{className:"spec-list",children:[g.jsxs("li",{children:[g.jsx("strong",{children:"Sensor Fusion:"})," Kalman filter-based multi-modal integration"]}),g.jsxs("li",{children:[g.jsx("strong",{children:"Model:"})," U-Net Transformer (8,448 parameters)"]}),g.jsxs("li",{children:[g.jsx("strong",{children:"Sampling Rate:"})," 100Hz for glove sensors, 30Hz for vision"]}),g.jsxs("li",{children:[g.jsx("strong",{children:"Latency:"})," <50ms end-to-end prediction"]}),g.jsxs("li",{children:[g.jsx("strong",{children:"Accuracy:"})," 95%+ intervention prediction at 500ms lead time"]}),g.jsxs("li",{children:[g.jsx("strong",{children:"False Positive Rate:"})," <2% (configurable threshold)"]})]})]})]}),g.jsxs("div",{className:"cta-section",children:[g.jsx("h3",{children:"Explore the System"}),g.jsxs("div",{className:"cta-grid",children:[g.jsxs(Rr,{to:"/capture",className:"cta-card",children:[g.jsx("h4",{children:"Live Capture"}),g.jsx("p",{children:"View real-time sensor data streams"})]}),g.jsxs(Rr,{to:"/prediction",className:"cta-card",children:[g.jsx("h4",{children:"Prediction Model"}),g.jsx("p",{children:"See intervention prediction in action"})]}),g.jsxs(Rr,{to:"/explorer",className:"cta-card",children:[g.jsx("h4",{children:"Data Explorer"}),g.jsx("p",{children:"Analyze training corpus and patterns"})]}),g.jsxs(Rr,{to:"/visualization",className:"cta-card",children:[g.jsx("h4",{children:"3D Visualization"}),g.jsx("p",{children:"Immersive AV sensor visualization"})]})]})]}),g.jsx("style",{jsx:!0,children:`
        .hero {
          text-align: center;
          margin-bottom: 4rem;
          padding: 2rem;
        }

        .hero-title {
          font-size: 3.5rem;
          background: linear-gradient(135deg, #4299e1 0%, #667eea 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: #a0aec0;
          margin-bottom: 1rem;
        }

        .hero-description {
          font-size: 1.1rem;
          color: #cbd5e0;
          max-width: 900px;
          margin: 0 auto;
          line-height: 1.8;
        }

        .metric-card {
          background: rgba(26, 32, 58, 0.6);
          border: 1px solid rgba(66, 153, 225, 0.2);
          border-radius: 1rem;
          padding: 2rem;
          text-align: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .metric-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(66, 153, 225, 0.2);
        }

        .metric-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .metric-card h3 {
          color: #4299e1;
          margin-bottom: 0.5rem;
        }

        .metric-card p {
          color: #a0aec0;
          line-height: 1.6;
        }

        .architecture-steps {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .step {
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
        }

        .step-number {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #4299e1 0%, #667eea 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          font-weight: bold;
          flex-shrink: 0;
        }

        .step-content h4 {
          color: #4299e1;
          margin-bottom: 0.5rem;
          font-size: 1.2rem;
        }

        .step-content p {
          color: #cbd5e0;
          line-height: 1.7;
        }

        .innovation-text {
          color: #cbd5e0;
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        .feature-list,
        .spec-list {
          list-style: none;
          padding: 0;
        }

        .feature-list li,
        .spec-list li {
          color: #cbd5e0;
          padding: 0.75rem 0;
          border-bottom: 1px solid rgba(66, 153, 225, 0.1);
          line-height: 1.6;
        }

        .feature-list li:before {
          content: "→ ";
          color: #4299e1;
          font-weight: bold;
          margin-right: 0.5rem;
        }

        .spec-list strong {
          color: #4299e1;
        }

        .cta-section {
          margin-top: 3rem;
          text-align: center;
        }

        .cta-section h3 {
          font-size: 2rem;
          color: #4299e1;
          margin-bottom: 2rem;
        }

        .cta-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .cta-card {
          background: rgba(26, 32, 58, 0.6);
          border: 2px solid rgba(66, 153, 225, 0.3);
          border-radius: 1rem;
          padding: 2rem;
          text-decoration: none;
          transition: all 0.3s ease;
          display: block;
        }

        .cta-card:hover {
          transform: translateY(-5px);
          border-color: #4299e1;
          box-shadow: 0 10px 30px rgba(66, 153, 225, 0.3);
        }

        .cta-card h4 {
          color: #4299e1;
          font-size: 1.3rem;
          margin-bottom: 0.5rem;
        }

        .cta-card p {
          color: #a0aec0;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2rem;
          }

          .hero-subtitle {
            font-size: 1.2rem;
          }

          .step {
            flex-direction: column;
          }
        }
      `})]})}class $h{constructor(){this.time=0,this.interventionScheduled=!1,this.interventionTime=null,this.baselineNoise=.02,this.scenario="normal",this.gloveSensorPositions=this.initializeGloveSensors(),this.scenarios={normal:{interventionProb:.01,dangerLevel:.1},pedestrian:{interventionProb:.7,dangerLevel:.8},suddenBrake:{interventionProb:.9,dangerLevel:.95},laneChange:{interventionProb:.5,dangerLevel:.6},intersection:{interventionProb:.6,dangerLevel:.7}}}initializeGloveSensors(){return{left:[{name:"L_Palm_Base",x:0,y:0},{name:"L_Palm_Center",x:0,y:1},{name:"L_Thumb_Base",x:-1,y:0},{name:"L_Thumb_Mid",x:-1.5,y:.5},{name:"L_Thumb_Tip",x:-2,y:1},{name:"L_Index_Base",x:.5,y:2},{name:"L_Index_Mid",x:.5,y:3},{name:"L_Index_Tip",x:.5,y:4},{name:"L_Middle_Base",x:0,y:2},{name:"L_Middle_Mid",x:0,y:3.5},{name:"L_Middle_Tip",x:0,y:4.5},{name:"L_Ring_Base",x:-.5,y:2},{name:"L_Ring_Mid",x:-.5,y:3},{name:"L_Ring_Tip",x:-.5,y:4},{name:"L_Pinky_Base",x:-1,y:1.5},{name:"L_Pinky_Tip",x:-1,y:3}],right:[{name:"R_Palm_Base",x:0,y:0},{name:"R_Palm_Center",x:0,y:1},{name:"R_Thumb_Base",x:1,y:0},{name:"R_Thumb_Mid",x:1.5,y:.5},{name:"R_Thumb_Tip",x:2,y:1},{name:"R_Index_Base",x:-.5,y:2},{name:"R_Index_Mid",x:-.5,y:3},{name:"R_Index_Tip",x:-.5,y:4},{name:"R_Middle_Base",x:0,y:2},{name:"R_Middle_Mid",x:0,y:3.5},{name:"R_Middle_Tip",x:0,y:4.5},{name:"R_Ring_Base",x:.5,y:2},{name:"R_Ring_Mid",x:.5,y:3},{name:"R_Ring_Tip",x:.5,y:4},{name:"R_Pinky_Base",x:1,y:1.5},{name:"R_Pinky_Tip",x:1,y:3}]}}setScenario(e){this.scenarios[e]&&(this.scenario=e,this.interventionScheduled=Math.random()<this.scenarios[e].interventionProb,this.interventionScheduled&&(this.interventionTime=this.time+3e3+Math.random()*2e3))}generateFrame(e=10){this.time+=e;const i=this.scenarios[this.scenario],r=this.interventionScheduled?(this.interventionTime-this.time)/1e3:1/0,l=this.interventionScheduled&&r<.5?Math.max(0,1-r*2):0;return{timestamp:this.time,glove:this.generateGloveData(l),imu:this.generateIMUData(l),gaze:this.generateGazeData(l),vehicle:this.generateVehicleData(i.dangerLevel),lidar:this.generateLidarData(i.dangerLevel),intervention:{scheduled:this.interventionScheduled,timeToIntervention:r,occurred:this.interventionScheduled&&r<=0}}}generateGloveData(e){const i=this.gloveSensorPositions.left.map((l,c)=>{const f=.3+Math.sin(this.time/1e3+c)*.1,d=(Math.random()-.5)*this.baselineNoise,m=e*.4*(l.name.includes("Tip")?1.5:1);return Math.max(0,Math.min(1,f+d+m))}),r=this.gloveSensorPositions.right.map((l,c)=>{const f=.35+Math.sin(this.time/1e3+c+1)*.1,d=(Math.random()-.5)*this.baselineNoise,m=e*.5*(l.name.includes("Palm")?1.2:1);return Math.max(0,Math.min(1,f+d+m))});return{left:i,right:r,sensorPositions:this.gloveSensorPositions,totalPressure:{left:i.reduce((l,c)=>l+c,0),right:r.reduce((l,c)=>l+c,0)}}}generateIMUData(e){const i=e*2;return{leftHand:{acceleration:[(Math.random()-.5)*(1+i),(Math.random()-.5)*(1+i),9.81+(Math.random()-.5)*.5],gyroscope:[(Math.random()-.5)*(.5+i),(Math.random()-.5)*(.5+i),(Math.random()-.5)*(.5+i)]},rightHand:{acceleration:[(Math.random()-.5)*(1+i*1.5),(Math.random()-.5)*(1+i*1.5),9.81+(Math.random()-.5)*.5],gyroscope:[(Math.random()-.5)*(.5+i*1.5),(Math.random()-.5)*(.5+i*1.5),(Math.random()-.5)*(.5+i*1.5)]}}}generateGazeData(e){const i={x:.5+Math.sin(this.time/2e3)*.2,y:.4+Math.cos(this.time/3e3)*.15};if(e>0){const r={x:.3,y:.5};i.x+=(r.x-i.x)*e,i.y+=(r.y-i.y)*e}return{position:i,fixationDuration:e>.5?200+e*300:50+Math.random()*100,pupilDiameter:4+e*1.5+(Math.random()-.5)*.3,blinkRate:Math.max(0,15-e*10)}}generateVehicleData(e){return{speed:60+(Math.random()-.5)*5-e*10,acceleration:-e*3+(Math.random()-.5)*.5,steeringAngle:Math.sin(this.time/5e3)*5+e*15,brakePressure:e*.7,throttlePosition:Math.max(0,.4-e*.3),lateralAcceleration:Math.sin(this.time/3e3)*2+e*3}}generateLidarData(e){const i=[],r=50-e*40;return i.push({type:e>.5?"pedestrian":"vehicle",distance:r,angle:(Math.random()-.5)*20,velocity:-5-e*10,confidence:.85+Math.random()*.15}),Math.random()<.7&&i.push({type:"vehicle",distance:8+Math.random()*4,angle:-90+(Math.random()-.5)*10,velocity:2,confidence:.9}),{objects:i,scanRate:10,maxRange:200,pointCloudSize:1e5}}reset(){this.time=0,this.interventionScheduled=!1,this.interventionTime=null,this.scenario="normal"}}function hE(s,e){const i=[],r=[];for(let l=-20;l<20;l+=1)for(let c=0;c<50;c+=1)i.push(l,-1.5,c),r.push(.3,.3,.3);return s.objects.forEach(l=>{const c=l.angle*Math.PI/180,f=l.distance*Math.sin(c),d=l.distance*Math.cos(c);for(let m=0;m<50;m++){const p=(Math.random()-.5)*2,v=Math.random()*2,_=(Math.random()-.5)*3;i.push(f+p,v,d+_),l.type==="pedestrian"?r.push(1,.3,.3):r.push(.3,.6,1)}}),{points:i,colors:r}}function mE(s){if(!s||!s.left||!s.right)return{left:[],right:[]};const e=s.sensorPositions.left.map((r,l)=>({x:r.x,y:r.y,value:s.left[l],name:r.name})),i=s.sensorPositions.right.map((r,l)=>({x:r.x,y:r.y,value:s.right[l],name:r.name}));return{left:e,right:i}}function hc(s){return`${(s*100).toFixed(1)}%`}function pE(){const[s,e]=$.useState(!1),[i,r]=$.useState(null),[l,c]=$.useState("normal"),f=$.useRef(null),d=$.useRef(null);$.useEffect(()=>(f.current=new $h,()=>{d.current&&clearInterval(d.current)}),[]);const m=()=>{e(!0),f.current.setScenario(l),d.current=setInterval(()=>{const _=f.current.generateFrame(10);r(_)},10)},p=()=>{e(!1),d.current&&(clearInterval(d.current),d.current=null)},v=_=>{c(_),s&&f.current.setScenario(_)};return g.jsxs("div",{className:"page",children:[g.jsxs("div",{className:"page-header",children:[g.jsx("h2",{children:"Live Sensor Capture"}),g.jsx("p",{children:"Real-time multi-modal sensor data streaming from Delby smart gloves and vehicle sensors"})]}),g.jsxs("div",{className:"card",children:[g.jsxs("div",{className:"controls-row",children:[g.jsxs("div",{className:"control-group",children:[g.jsx("label",{className:"control-label",children:"Scenario"}),g.jsxs("select",{className:"control-select",value:l,onChange:_=>v(_.target.value),disabled:s,children:[g.jsx("option",{value:"normal",children:"Normal Driving"}),g.jsx("option",{value:"pedestrian",children:"Pedestrian Crossing"}),g.jsx("option",{value:"suddenBrake",children:"Sudden Brake Required"}),g.jsx("option",{value:"laneChange",children:"Aggressive Lane Change"}),g.jsx("option",{value:"intersection",children:"Complex Intersection"})]})]}),g.jsx("div",{className:"button-group",children:s?g.jsx("button",{className:"btn btn-danger",onClick:p,children:"Stop Capture"}):g.jsx("button",{className:"btn btn-primary",onClick:m,children:"Start Capture"})})]}),s&&g.jsxs("div",{className:"status-indicator active",children:[g.jsx("div",{className:"status-dot"}),"Capturing at 100Hz"]})]}),i&&g.jsxs(g.Fragment,{children:[g.jsxs("div",{className:"grid-2",children:[g.jsx(gE,{data:i.glove}),g.jsx(vE,{data:i.imu})]}),g.jsxs("div",{className:"grid-2",children:[g.jsx(_E,{data:i.gaze}),g.jsx(xE,{data:i.vehicle})]}),g.jsx(yE,{data:i.lidar}),i.intervention.scheduled&&g.jsxs("div",{className:"card intervention-warning",children:[g.jsx("h3",{children:"⚠️ Intervention Alert"}),g.jsxs("p",{children:["Time to intervention:"," ",g.jsx("strong",{children:i.intervention.timeToIntervention>0?`${i.intervention.timeToIntervention.toFixed(2)}s`:"INTERVENING NOW!"})]})]})]})]})}function gE({data:s}){const e=mE(s);return g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Glove Pressure Sensors"}),g.jsxs("div",{className:"glove-grid",children:[g.jsxs("div",{className:"glove-hand",children:[g.jsx("h4",{children:"Left Hand"}),g.jsx("div",{className:"sensor-grid",children:e.left.map((i,r)=>g.jsx("div",{className:"sensor-point",style:{left:`${(i.x+2)*20}%`,top:`${(5-i.y)*15}%`,background:`rgba(66, 153, 225, ${i.value})`},title:`${i.name}: ${i.value.toFixed(2)}`},r))}),g.jsxs("div",{className:"metric-value",children:[s.totalPressure.left.toFixed(2),g.jsx("span",{className:"metric-unit",children:"N total"})]})]}),g.jsxs("div",{className:"glove-hand",children:[g.jsx("h4",{children:"Right Hand"}),g.jsx("div",{className:"sensor-grid",children:e.right.map((i,r)=>g.jsx("div",{className:"sensor-point",style:{left:`${(i.x+2)*20}%`,top:`${(5-i.y)*15}%`,background:`rgba(66, 153, 225, ${i.value})`},title:`${i.name}: ${i.value.toFixed(2)}`},r))}),g.jsxs("div",{className:"metric-value",children:[s.totalPressure.right.toFixed(2),g.jsx("span",{className:"metric-unit",children:"N total"})]})]})]})]})}function vE({data:s}){const e=Math.sqrt(s.leftHand.acceleration.reduce((r,l)=>r+l*l,0)),i=Math.sqrt(s.rightHand.acceleration.reduce((r,l)=>r+l*l,0));return g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"IMU Data (Hand Motion)"}),g.jsxs("div",{className:"imu-grid",children:[g.jsxs("div",{className:"imu-hand",children:[g.jsx("h4",{children:"Left Hand"}),g.jsxs("div",{className:"imu-metrics",children:[g.jsxs("div",{className:"imu-metric",children:[g.jsx("span",{className:"label",children:"Accel X:"}),g.jsxs("span",{className:"value",children:[s.leftHand.acceleration[0].toFixed(2)," m/s²"]})]}),g.jsxs("div",{className:"imu-metric",children:[g.jsx("span",{className:"label",children:"Accel Y:"}),g.jsxs("span",{className:"value",children:[s.leftHand.acceleration[1].toFixed(2)," m/s²"]})]}),g.jsxs("div",{className:"imu-metric",children:[g.jsx("span",{className:"label",children:"Accel Z:"}),g.jsxs("span",{className:"value",children:[s.leftHand.acceleration[2].toFixed(2)," m/s²"]})]}),g.jsxs("div",{className:"imu-metric highlight",children:[g.jsx("span",{className:"label",children:"Magnitude:"}),g.jsxs("span",{className:"value",children:[e.toFixed(2)," m/s²"]})]})]})]}),g.jsxs("div",{className:"imu-hand",children:[g.jsx("h4",{children:"Right Hand"}),g.jsxs("div",{className:"imu-metrics",children:[g.jsxs("div",{className:"imu-metric",children:[g.jsx("span",{className:"label",children:"Accel X:"}),g.jsxs("span",{className:"value",children:[s.rightHand.acceleration[0].toFixed(2)," m/s²"]})]}),g.jsxs("div",{className:"imu-metric",children:[g.jsx("span",{className:"label",children:"Accel Y:"}),g.jsxs("span",{className:"value",children:[s.rightHand.acceleration[1].toFixed(2)," m/s²"]})]}),g.jsxs("div",{className:"imu-metric",children:[g.jsx("span",{className:"label",children:"Accel Z:"}),g.jsxs("span",{className:"value",children:[s.rightHand.acceleration[2].toFixed(2)," m/s²"]})]}),g.jsxs("div",{className:"imu-metric highlight",children:[g.jsx("span",{className:"label",children:"Magnitude:"}),g.jsxs("span",{className:"value",children:[i.toFixed(2)," m/s²"]})]})]})]})]})]})}function _E({data:s}){return g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Eye Tracking"}),g.jsxs("div",{className:"gaze-display",children:[g.jsx("div",{className:"gaze-viewport",children:g.jsx("div",{className:"gaze-point",style:{left:`${s.position.x*100}%`,top:`${s.position.y*100}%`}})}),g.jsxs("div",{className:"gaze-metrics",children:[g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Fixation Duration"}),g.jsxs("div",{className:"metric-value",children:[s.fixationDuration.toFixed(0),g.jsx("span",{className:"metric-unit",children:"ms"})]})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Pupil Diameter"}),g.jsxs("div",{className:"metric-value",children:[s.pupilDiameter.toFixed(2),g.jsx("span",{className:"metric-unit",children:"mm"})]})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Blink Rate"}),g.jsxs("div",{className:"metric-value",children:[s.blinkRate.toFixed(1),g.jsx("span",{className:"metric-unit",children:"/min"})]})]})]})]})]})}function xE({data:s}){return g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Vehicle Dynamics"}),g.jsxs("div",{className:"grid-3",style:{gap:"1rem"},children:[g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Speed"}),g.jsxs("div",{className:"metric-value",children:[s.speed.toFixed(1),g.jsx("span",{className:"metric-unit",children:"km/h"})]})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Acceleration"}),g.jsxs("div",{className:"metric-value",children:[s.acceleration.toFixed(2),g.jsx("span",{className:"metric-unit",children:"m/s²"})]})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Steering Angle"}),g.jsxs("div",{className:"metric-value",children:[s.steeringAngle.toFixed(1),g.jsx("span",{className:"metric-unit",children:"°"})]})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Brake Pressure"}),g.jsxs("div",{className:"metric-value",children:[(s.brakePressure*100).toFixed(0),g.jsx("span",{className:"metric-unit",children:"%"})]})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Throttle"}),g.jsxs("div",{className:"metric-value",children:[(s.throttlePosition*100).toFixed(0),g.jsx("span",{className:"metric-unit",children:"%"})]})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Lateral Accel"}),g.jsxs("div",{className:"metric-value",children:[s.lateralAcceleration.toFixed(2),g.jsx("span",{className:"metric-unit",children:"m/s²"})]})]})]})]})}function yE({data:s}){return g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"LiDAR Objects"}),g.jsxs("div",{className:"lidar-info",children:[g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Objects Detected"}),g.jsx("div",{className:"metric-value",children:s.objects.length})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Scan Rate"}),g.jsxs("div",{className:"metric-value",children:[s.scanRate,g.jsx("span",{className:"metric-unit",children:"Hz"})]})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Point Cloud Size"}),g.jsxs("div",{className:"metric-value",children:[(s.pointCloudSize/1e3).toFixed(0),g.jsx("span",{className:"metric-unit",children:"K points"})]})]})]}),g.jsx("div",{className:"objects-list",children:s.objects.map((e,i)=>g.jsxs("div",{className:"object-item",children:[g.jsx("div",{className:"object-type",children:e.type}),g.jsxs("div",{className:"object-details",children:[g.jsxs("span",{children:["Distance: ",e.distance.toFixed(1),"m"]}),g.jsxs("span",{children:["Angle: ",e.angle.toFixed(1),"°"]}),g.jsxs("span",{children:["Velocity: ",e.velocity.toFixed(1),"m/s"]}),g.jsxs("span",{children:["Confidence: ",(e.confidence*100).toFixed(0),"%"]})]})]},i))})]})}class Sd{constructor(e,i){this.stateDim=e,this.measurementDim=i,this.x=new Array(e).fill(0),this.P=this.identity(e),this.Q=this.identity(e).map(r=>r.map(l=>l*.001)),this.R=this.identity(i).map(r=>r.map(l=>l*.1)),this.F=this.identity(e),this.H=this.zeros(i,e);for(let r=0;r<Math.min(i,e);r++)this.H[r][r]=1}predict(e){for(let l=0;l<this.stateDim-1;l++)this.F[l][l+1]=e;this.x=this.matrixVectorMultiply(this.F,this.x);const i=this.matrixMultiply(this.F,this.P),r=this.matrixMultiply(i,this.transpose(this.F));return this.P=this.matrixAdd(r,this.Q),this.x}update(e){const i=this.matrixVectorMultiply(this.H,this.x),r=e.map((E,b)=>E-i[b]),l=this.matrixMultiply(this.H,this.P),c=this.matrixMultiply(l,this.transpose(this.H)),f=this.matrixAdd(c,this.R),d=this.matrixMultiply(this.P,this.transpose(this.H)),m=this.matrixInverse(f),p=this.matrixMultiply(d,m),v=this.matrixVectorMultiply(p,r);this.x=this.x.map((E,b)=>E+v[b]);const _=this.matrixMultiply(p,this.H),y=this.matrixSubtract(this.identity(this.stateDim),_);return this.P=this.matrixMultiply(y,this.P),this.x}getState(){return[...this.x]}getUncertainty(){return this.P.map((e,i)=>Math.sqrt(e[i]))}identity(e){const i=this.zeros(e,e);for(let r=0;r<e;r++)i[r][r]=1;return i}zeros(e,i){return Array(e).fill(0).map(()=>Array(i).fill(0))}transpose(e){return e[0].map((i,r)=>e.map(l=>l[r]))}matrixAdd(e,i){return e.map((r,l)=>r.map((c,f)=>c+i[l][f]))}matrixSubtract(e,i){return e.map((r,l)=>r.map((c,f)=>c-i[l][f]))}matrixMultiply(e,i){const r=this.zeros(e.length,i[0].length);for(let l=0;l<e.length;l++)for(let c=0;c<i[0].length;c++)for(let f=0;f<i.length;f++)r[l][c]+=e[l][f]*i[f][c];return r}matrixVectorMultiply(e,i){return e.map(r=>r.reduce((l,c,f)=>l+c*i[f],0))}matrixInverse(e){const i=e.length,r=e.map((l,c)=>[...l,...this.identity(i)[c]]);for(let l=0;l<i;l++){let c=l;for(let d=l+1;d<i;d++)Math.abs(r[d][l])>Math.abs(r[c][l])&&(c=d);[r[l],r[c]]=[r[c],r[l]];const f=r[l][l];if(!(Math.abs(f)<1e-10)){for(let d=0;d<2*i;d++)r[l][d]/=f;for(let d=0;d<i;d++)if(d!==l){const m=r[d][l];for(let p=0;p<2*i;p++)r[d][p]-=m*r[l][p]}}}return r.map(l=>l.slice(i))}}class SE{constructor(){this.handKF=new Sd(6,3),this.gazeKF=new Sd(4,2),this.vehicleKF=new Sd(6,3),this.history=[],this.maxHistoryLength=300}processSensorData(e,i){this.handKF.predict(i),this.gazeKF.predict(i),this.vehicleKF.predict(i),e.handPosition&&this.handKF.update(e.handPosition),e.gazePosition&&this.gazeKF.update(e.gazePosition),e.vehicleDynamics&&this.vehicleKF.update(e.vehicleDynamics);const r={timestamp:Date.now(),hand:this.handKF.getState(),gaze:this.gazeKF.getState(),vehicle:this.vehicleKF.getState(),pressure:e.pressure||[],uncertainty:{hand:this.handKF.getUncertainty(),gaze:this.gazeKF.getUncertainty(),vehicle:this.vehicleKF.getUncertainty()}};return this.history.push(r),this.history.length>this.maxHistoryLength&&this.history.shift(),r}getHistory(e=3e3){const i=Date.now()-e;return this.history.filter(r=>r.timestamp>=i)}getFeatureVector(){if(this.history.length===0)return null;const e=this.getHistory(500);return{handVelocity:this.computeStats(e.map(r=>this.magnitude(r.hand.slice(1,3)))),gazeVelocity:this.computeStats(e.map(r=>this.magnitude(r.gaze.slice(2,4)))),vehicleAccel:this.computeStats(e.map(r=>Math.abs(r.vehicle[2]))),pressureGradient:this.computePressureGradient(e),uncertainty:this.computeStats(e.map(r=>this.magnitude(r.uncertainty.hand)))}}magnitude(e){return Math.sqrt(e.reduce((i,r)=>i+r*r,0))}computeStats(e){if(e.length===0)return{mean:0,std:0,max:0,min:0};const i=e.reduce((d,m)=>d+m,0)/e.length,r=e.reduce((d,m)=>d+Math.pow(m-i,2),0)/e.length,l=Math.sqrt(r),c=Math.max(...e),f=Math.min(...e);return{mean:i,std:l,max:c,min:f}}computePressureGradient(e){if(e.length<2)return{mean:0,max:0};const i=[];for(let r=1;r<e.length;r++){const l=e[r-1].pressure,c=e[r].pressure;if(l.length>0&&c.length>0){const f=c.map((d,m)=>Math.abs(d-(l[m]||0)));i.push(Math.max(...f))}}return{mean:i.reduce((r,l)=>r+l,0)/i.length||0,max:Math.max(...i,0)}}}class ME{constructor(e={}){this.inputDim=e.inputDim||128,this.hiddenDim=e.hiddenDim||64,this.outputDim=e.outputDim||1,this.numLayers=e.numLayers||4,this.numHeads=e.numHeads||4,this.initializeWeights()}initializeWeights(){this.encoderWeights=[];for(let e=0;e<this.numLayers;e++){const i=e===0?this.inputDim:this.hiddenDim;this.encoderWeights.push(this.createLayer(i,this.hiddenDim))}this.attentionWeights=this.createAttentionLayer(this.hiddenDim,this.numHeads),this.decoderWeights=[];for(let e=0;e<this.numLayers;e++){const i=e===this.numLayers-1?this.outputDim:this.hiddenDim;this.decoderWeights.push(this.createLayer(this.hiddenDim,i))}}createLayer(e,i){const r=Math.sqrt(2/(e+i));return{weights:Array(i).fill(0).map(()=>Array(e).fill(0).map(()=>(Math.random()-.5)*2*r)),bias:Array(i).fill(0).map(()=>(Math.random()-.5)*.1)}}createAttentionLayer(e,i){const r=Math.floor(e/i);return{query:this.createLayer(e,e),key:this.createLayer(e,e),value:this.createLayer(e,e),output:this.createLayer(e,e),headDim:r,numHeads:i}}forward(e){let i=this.normalize(e);const r=[];for(let l=0;l<this.encoderWeights.length;l++)i=this.linearLayer(i,this.encoderWeights[l]),i=this.relu(i),r.push([...i]),l>0&&i.length===r[l-1].length&&(i=i.map((c,f)=>c+r[l-1][f]*.5));i=this.multiHeadAttention(i);for(let l=0;l<this.decoderWeights.length;l++){const c=this.decoderWeights.length-1-l;c>=0&&c<r.length&&i.length===r[c].length&&(i=i.map((f,d)=>f+r[c][d]*.3)),i=this.linearLayer(i,this.decoderWeights[l]),l===this.decoderWeights.length-1?i=this.sigmoid(i):i=this.relu(i)}return i}multiHeadAttention(e){const{query:i,key:r,value:l,output:c,headDim:f,numHeads:d}=this.attentionWeights,m=this.linearLayer(e,i),p=this.linearLayer(e,r),v=this.linearLayer(e,l),_=[];for(let E=0;E<d;E++){const b=E*f,T=b+f,M=m.slice(b,T),x=p.slice(b,T),U=v.slice(b,T),L=this.softmax(M.map((G,F)=>G*x[F]/Math.sqrt(f))),N=U.map((G,F)=>G*L[F]);_.push(...N)}const y=this.linearLayer(_,c);return e.map((E,b)=>E+y[b])}linearLayer(e,i){const{weights:r,bias:l}=i;return r.map((c,f)=>c.reduce((m,p,v)=>m+p*(e[v]||0),0)+l[f])}normalize(e){const i=e.reduce((c,f)=>c+f,0)/e.length,r=e.reduce((c,f)=>c+Math.pow(f-i,2),0)/e.length,l=Math.sqrt(r+1e-8);return e.map(c=>(c-i)/l)}relu(e){return e.map(i=>Math.max(0,i))}sigmoid(e){return e.map(i=>1/(1+Math.exp(-i)))}softmax(e){const i=Math.max(...e),r=e.map(c=>Math.exp(c-i)),l=r.reduce((c,f)=>c+f,0);return r.map(c=>c/l)}getParameterCount(){let e=0;return this.encoderWeights.forEach(i=>{e+=i.weights.length*i.weights[0].length,e+=i.bias.length}),["query","key","value","output"].forEach(i=>{const r=this.attentionWeights[i];e+=r.weights.length*r.weights[0].length,e+=r.bias.length}),this.decoderWeights.forEach(i=>{e+=i.weights.length*i.weights[0].length,e+=i.bias.length}),e}}class EE{constructor(){this.model=new ME({inputDim:128,hiddenDim:64,outputDim:1,numLayers:4,numHeads:4}),this.predictionWindow=500,this.confidenceThreshold=.75,this.predictions=[]}prepareFeatures(e){const i=e.getFeatureVector();if(!i)return null;const r=[];r.push(i.handVelocity.mean,i.handVelocity.std,i.handVelocity.max,i.handVelocity.min,...Array(16).fill(0)),r.push(i.gazeVelocity.mean,i.gazeVelocity.std,i.gazeVelocity.max,i.gazeVelocity.min,...Array(16).fill(0)),r.push(i.vehicleAccel.mean,i.vehicleAccel.std,i.vehicleAccel.max,i.vehicleAccel.min,...Array(16).fill(0)),r.push(i.pressureGradient.mean,i.pressureGradient.max,...Array(18).fill(0)),r.push(i.uncertainty.mean,i.uncertainty.std,i.uncertainty.max,i.uncertainty.min,...Array(16).fill(0));const l=this.computeCorrelations(i);return r.push(...l,...Array(Math.max(0,28-l.length)).fill(0)),r.slice(0,128)}computeCorrelations(e){return[e.handVelocity.mean*e.gazeVelocity.mean,e.handVelocity.std*e.vehicleAccel.std,e.pressureGradient.max*e.handVelocity.max,e.gazeVelocity.mean*e.vehicleAccel.mean,e.uncertainty.mean*e.handVelocity.mean,Math.abs(e.handVelocity.mean-e.gazeVelocity.mean),e.pressureGradient.mean*e.uncertainty.mean]}predict(e){const i=this.prepareFeatures(e);if(!i)return{probability:0,confidence:0,willIntervene:!1};const l=this.model.forward(i)[0],c=e.getFeatureVector().uncertainty,f=1-Math.min(c.mean/10,1),d=l>this.confidenceThreshold&&f>.6,m={timestamp:Date.now(),probability:l,confidence:f,willIntervene:d,features:{handVelocity:i.slice(0,4),gazeVelocity:i.slice(20,24),vehicleAccel:i.slice(40,44),pressureGradient:i.slice(60,62),uncertainty:i.slice(80,84)}};return this.predictions.push(m),this.predictions.length>100&&this.predictions.shift(),m}getRecentPredictions(e=50){return this.predictions.slice(-e)}getModelInfo(){return{architecture:"U-Net Transformer",parameters:this.model.getParameterCount(),inputDim:128,hiddenDim:64,numLayers:4,numHeads:4,predictionWindow:this.predictionWindow,confidenceThreshold:this.confidenceThreshold}}}function bE(){const[s,e]=$.useState(!1),[i,r]=$.useState(null),[l,c]=$.useState([]),[f,d]=$.useState("pedestrian"),[m,p]=$.useState(null),v=$.useRef(null),_=$.useRef(null),y=$.useRef(null),E=$.useRef(null);$.useEffect(()=>(v.current=new $h,_.current=new SE,y.current=new EE,p(y.current.getModelInfo()),()=>{E.current&&clearInterval(E.current)}),[]);const b=()=>{e(!0),c([]),v.current.reset(),v.current.setScenario(f),E.current=setInterval(()=>{const U=v.current.generateFrame(10);_.current.processSensorData({handPosition:[U.imu.rightHand.acceleration[0],U.imu.rightHand.acceleration[1],U.imu.rightHand.acceleration[2]],gazePosition:[U.gaze.position.x,U.gaze.position.y],vehicleDynamics:[U.vehicle.speed/100,U.vehicle.acceleration,U.vehicle.steeringAngle/45],pressure:[...U.glove.left,...U.glove.right]},.01);const N={...y.current.predict(_.current),actualIntervention:U.intervention.occurred,timeToIntervention:U.intervention.timeToIntervention,scheduled:U.intervention.scheduled};r(N),c(G=>[...G.slice(-99),N])},10)},T=()=>{e(!1),E.current&&(clearInterval(E.current),E.current=null)},M=U=>{d(U),s&&T()},x=l.length>0?CE(l):null;return g.jsxs("div",{className:"page",children:[g.jsxs("div",{className:"page-header",children:[g.jsx("h2",{children:"Intervention Prediction"}),g.jsx("p",{children:"U-Net Transformer predicting driver interventions 200-500ms in advance"})]}),g.jsx("div",{className:"card",children:g.jsxs("div",{className:"controls-row",children:[g.jsxs("div",{className:"control-group",children:[g.jsx("label",{className:"control-label",children:"Test Scenario"}),g.jsxs("select",{className:"control-select",value:f,onChange:U=>M(U.target.value),disabled:s,children:[g.jsx("option",{value:"normal",children:"Normal Driving"}),g.jsx("option",{value:"pedestrian",children:"Pedestrian Crossing"}),g.jsx("option",{value:"suddenBrake",children:"Sudden Brake Required"}),g.jsx("option",{value:"laneChange",children:"Aggressive Lane Change"}),g.jsx("option",{value:"intersection",children:"Complex Intersection"})]})]}),g.jsx("div",{className:"button-group",children:s?g.jsx("button",{className:"btn btn-danger",onClick:T,children:"Stop"}):g.jsx("button",{className:"btn btn-primary",onClick:b,children:"Start Prediction"})})]})}),m&&g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Model Architecture"}),g.jsxs("div",{className:"grid-4",children:[g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Architecture"}),g.jsx("div",{className:"metric-value",style:{fontSize:"1.2rem"},children:m.architecture})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Parameters"}),g.jsx("div",{className:"metric-value",children:m.parameters.toLocaleString()})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Input Dim"}),g.jsx("div",{className:"metric-value",children:m.inputDim})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Prediction Window"}),g.jsxs("div",{className:"metric-value",children:[m.predictionWindow,g.jsx("span",{className:"metric-unit",children:"ms"})]})]})]})]}),i&&g.jsxs(g.Fragment,{children:[g.jsxs("div",{className:"grid-2",children:[g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Real-Time Prediction"}),g.jsx(TE,{prediction:i}),g.jsxs("div",{className:"grid-3",style:{marginTop:"1.5rem",gap:"1rem"},children:[g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Probability"}),g.jsx("div",{className:"metric-value",children:hc(i.probability)})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Confidence"}),g.jsx("div",{className:"metric-value",children:hc(i.confidence)})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Status"}),g.jsx("div",{className:"metric-value",style:{fontSize:"1.2rem",color:i.willIntervene?"#f56565":"#48bb78"},children:i.willIntervene?"ALERT":"SAFE"})]})]}),i.scheduled&&g.jsxs("div",{className:"intervention-status",children:[g.jsx("h4",{children:"Ground Truth Intervention"}),g.jsx("p",{children:i.timeToIntervention>0?`${i.timeToIntervention.toFixed(2)}s until intervention`:"Intervention occurring NOW"}),i.willIntervene&&i.timeToIntervention>.2&&g.jsxs("div",{className:"success-message",children:["✓ Successfully predicted ",i.timeToIntervention.toFixed(2),"s in advance"]})]})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Feature Contributions"}),g.jsx(AE,{features:i.features})]})]}),l.length>10&&g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Prediction Timeline"}),g.jsx(RE,{predictions:l})]}),x&&g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Performance Metrics"}),g.jsxs("div",{className:"grid-4",children:[g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Avg Probability"}),g.jsx("div",{className:"metric-value",children:hc(x.avgProbability)})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Avg Confidence"}),g.jsx("div",{className:"metric-value",children:hc(x.avgConfidence)})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"True Positives"}),g.jsx("div",{className:"metric-value",children:x.truePositives})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"False Positives"}),g.jsx("div",{className:"metric-value",children:x.falsePositives})]})]})]})]})]})}function TE({prediction:s}){const e=s.probability*100,i=s.confidence*100;return g.jsx("div",{className:"gauge-container",children:g.jsxs("svg",{width:"100%",height:"200",viewBox:"0 0 300 200",children:[g.jsx("path",{d:"M 50 150 A 100 100 0 0 1 250 150",fill:"none",stroke:"rgba(66, 153, 225, 0.2)",strokeWidth:"20"}),g.jsx("path",{d:"M 50 150 A 100 100 0 0 1 250 150",fill:"none",stroke:"#4299e1",strokeWidth:"20",strokeDasharray:`${e/100*314} 314`}),g.jsx("circle",{cx:"150",cy:"150",r:"60",fill:"rgba(66, 153, 225, 0.1)"}),g.jsx("circle",{cx:"150",cy:"150",r:"60",fill:"none",stroke:"#667eea",strokeWidth:"4",strokeDasharray:`${i/100*377} 377`,transform:"rotate(-90 150 150)"}),g.jsxs("text",{x:"150",y:"140",textAnchor:"middle",fill:"#4299e1",fontSize:"32",fontWeight:"bold",children:[e.toFixed(0),"%"]}),g.jsx("text",{x:"150",y:"165",textAnchor:"middle",fill:"#a0aec0",fontSize:"14",children:"Intervention Risk"})]})})}function AE({features:s}){const e=[{name:"Hand Velocity",values:s.handVelocity},{name:"Gaze Velocity",values:s.gazeVelocity},{name:"Vehicle Accel",values:s.vehicleAccel},{name:"Pressure Grad",values:s.pressureGradient},{name:"Uncertainty",values:s.uncertainty}];return g.jsx("div",{className:"feature-list",children:e.map((i,r)=>{const l=Math.max(...i.values.map(Math.abs)),c=l/10;return g.jsxs("div",{className:"feature-item",children:[g.jsx("div",{className:"feature-name",children:i.name}),g.jsx("div",{className:"feature-bar-container",children:g.jsx("div",{className:"feature-bar",style:{width:`${Math.min(c*100,100)}%`,background:`rgba(66, 153, 225, ${.4+c*.6})`}})}),g.jsx("div",{className:"feature-value",children:l.toFixed(3)})]},r)})})}function RE({predictions:s}){const e=s.slice(-100),i=600,r=i/e.length;return g.jsxs("div",{className:"timeline-container",children:[g.jsxs("svg",{width:"100%",height:"150",viewBox:`0 0 ${i} 150`,children:[g.jsx("line",{x1:"0",y1:"25",x2:i,y2:"25",stroke:"rgba(66, 153, 225, 0.1)"}),g.jsx("line",{x1:"0",y1:"75",x2:i,y2:"75",stroke:"rgba(66, 153, 225, 0.2)"}),g.jsx("line",{x1:"0",y1:"125",x2:i,y2:"125",stroke:"rgba(66, 153, 225, 0.1)"}),g.jsx("polyline",{points:e.map((l,c)=>`${c*r},${125-l.probability*100}`).join(" "),fill:"none",stroke:"#4299e1",strokeWidth:"2"}),e.map((l,c)=>l.willIntervene?g.jsx("circle",{cx:c*r,cy:125-l.probability*100,r:"4",fill:"#f56565"},c):null),g.jsx("line",{x1:"0",y1:"50",x2:i,y2:"50",stroke:"#ed8936",strokeWidth:"1",strokeDasharray:"4 4"}),g.jsx("text",{x:"5",y:"20",fill:"#a0aec0",fontSize:"10",children:"100%"}),g.jsx("text",{x:"5",y:"80",fill:"#a0aec0",fontSize:"10",children:"50%"}),g.jsx("text",{x:"5",y:"140",fill:"#a0aec0",fontSize:"10",children:"0%"})]}),g.jsxs("div",{className:"timeline-legend",children:[g.jsxs("div",{className:"legend-item",children:[g.jsx("div",{className:"legend-color",style:{background:"#4299e1"}}),"Intervention Probability"]}),g.jsxs("div",{className:"legend-item",children:[g.jsx("div",{className:"legend-color",style:{background:"#f56565"}}),"Predicted Intervention"]}),g.jsxs("div",{className:"legend-item",children:[g.jsx("div",{className:"legend-color",style:{background:"#ed8936"}}),"Threshold (75%)"]})]})]})}function CE(s){const e=s.reduce((c,f)=>c+f.probability,0)/s.length,i=s.reduce((c,f)=>c+f.confidence,0)/s.length,r=s.filter(c=>c.willIntervene&&c.scheduled&&c.timeToIntervention<=.5).length,l=s.filter(c=>c.willIntervene&&(!c.scheduled||c.timeToIntervention>1)).length;return{avgProbability:e,avgConfidence:i,truePositives:r,falsePositives:l}}function wE(){const[s,e]=$.useState("intervention-corpus"),[i,r]=$.useState(null),l={"intervention-corpus":{name:"Expert Intervention Corpus",description:"Labeled intervention events from expert safety drivers",samples:12847,duration:"287.3 hours",avgPreCogWindow:"468ms",scenarios:[{type:"Pedestrian",count:3421,avgLeadTime:"512ms"},{type:"Sudden Brake",count:2891,avgLeadTime:"445ms"},{type:"Lane Change",count:2156,avgLeadTime:"489ms"},{type:"Intersection",count:1987,avgLeadTime:"501ms"},{type:"Cut-in",count:1543,avgLeadTime:"423ms"},{type:"Other",count:849,avgLeadTime:"456ms"}]},"near-miss":{name:"Near-Miss Predictions",description:"High-confidence predictions that did not result in intervention",samples:3456,duration:"43.2 hours",avgConfidence:"82%",falsePositiveRate:"1.8%"},"normal-driving":{name:"Normal Driving Baseline",description:"Non-intervention driving for negative examples",samples:45621,duration:"1,423 hours",avgConfidence:"12%"}},c=[{id:1,timestamp:"2026-04-15 14:23:41",scenario:"Pedestrian",leadTime:523,confidence:.94,features:{gripTension:.87,handVelocity:2.3,gazeFixation:312,pupilDilation:1.8}},{id:2,timestamp:"2026-04-15 14:45:12",scenario:"Sudden Brake",leadTime:445,confidence:.91,features:{gripTension:.92,handVelocity:3.1,gazeFixation:278,pupilDilation:2.1}},{id:3,timestamp:"2026-04-15 15:12:33",scenario:"Lane Change",leadTime:498,confidence:.88,features:{gripTension:.79,handVelocity:1.9,gazeFixation:345,pupilDilation:1.6}},{id:4,timestamp:"2026-04-15 15:34:56",scenario:"Intersection",leadTime:512,confidence:.93,features:{gripTension:.85,handVelocity:2.7,gazeFixation:289,pupilDilation:1.9}},{id:5,timestamp:"2026-04-15 16:01:22",scenario:"Cut-in",leadTime:412,confidence:.86,features:{gripTension:.91,handVelocity:3.4,gazeFixation:245,pupilDilation:2.3}}],f=l[s];return g.jsxs("div",{className:"page",children:[g.jsxs("div",{className:"page-header",children:[g.jsx("h2",{children:"Training Data Explorer"}),g.jsx("p",{children:"Browse and analyze the expert intervention training corpus"})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Dataset Selection"}),g.jsx("div",{className:"dataset-tabs",children:Object.keys(l).map(d=>g.jsx("button",{className:`dataset-tab ${s===d?"active":""}`,onClick:()=>e(d),children:l[d].name},d))})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:f.name}),g.jsx("p",{style:{color:"#a0aec0",marginBottom:"1.5rem"},children:f.description}),g.jsxs("div",{className:"grid-4",children:[g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Total Samples"}),g.jsx("div",{className:"metric-value",children:f.samples.toLocaleString()})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Total Duration"}),g.jsx("div",{className:"metric-value",children:f.duration})]}),f.avgPreCogWindow&&g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Avg Pre-Cog Window"}),g.jsx("div",{className:"metric-value",children:f.avgPreCogWindow})]}),f.avgConfidence&&g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Avg Confidence"}),g.jsx("div",{className:"metric-value",children:f.avgConfidence})]})]})]}),f.scenarios&&g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Scenario Distribution"}),g.jsx("div",{className:"scenario-list",children:f.scenarios.map((d,m)=>{const p=d.count/f.samples*100;return g.jsxs("div",{className:"scenario-item",children:[g.jsxs("div",{className:"scenario-header",children:[g.jsx("div",{className:"scenario-name",children:d.type}),g.jsxs("div",{className:"scenario-count",children:[d.count.toLocaleString()," samples (",p.toFixed(1),"%)"]})]}),g.jsx("div",{className:"scenario-bar-container",children:g.jsx("div",{className:"scenario-bar",style:{width:`${p}%`}})}),g.jsxs("div",{className:"scenario-details",children:["Avg lead time: ",g.jsx("strong",{children:d.avgLeadTime})]})]},m)})})]}),s==="intervention-corpus"&&g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Sample Interventions"}),g.jsxs("div",{className:"samples-table",children:[g.jsxs("div",{className:"table-header",children:[g.jsx("div",{children:"ID"}),g.jsx("div",{children:"Timestamp"}),g.jsx("div",{children:"Scenario"}),g.jsx("div",{children:"Lead Time"}),g.jsx("div",{children:"Confidence"}),g.jsx("div",{children:"Actions"})]}),c.map(d=>g.jsxs("div",{className:"table-row",children:[g.jsxs("div",{children:["#",d.id]}),g.jsx("div",{children:d.timestamp}),g.jsx("div",{children:g.jsx("span",{className:"scenario-badge",children:d.scenario})}),g.jsxs("div",{children:[d.leadTime,"ms"]}),g.jsxs("div",{children:[(d.confidence*100).toFixed(0),"%"]}),g.jsx("div",{children:g.jsx("button",{className:"btn-small",onClick:()=>r(d),children:"View Details"})})]},d.id))]})]}),i&&g.jsx("div",{className:"modal-overlay",onClick:()=>r(null),children:g.jsxs("div",{className:"modal",onClick:d=>d.stopPropagation(),children:[g.jsxs("div",{className:"modal-header",children:[g.jsxs("h3",{children:["Intervention Details - #",i.id]}),g.jsx("button",{className:"modal-close",onClick:()=>r(null),children:"×"})]}),g.jsxs("div",{className:"modal-content",children:[g.jsxs("div",{className:"grid-2",children:[g.jsxs("div",{className:"detail-group",children:[g.jsx("div",{className:"detail-label",children:"Timestamp"}),g.jsx("div",{className:"detail-value",children:i.timestamp})]}),g.jsxs("div",{className:"detail-group",children:[g.jsx("div",{className:"detail-label",children:"Scenario"}),g.jsx("div",{className:"detail-value",children:i.scenario})]}),g.jsxs("div",{className:"detail-group",children:[g.jsx("div",{className:"detail-label",children:"Lead Time"}),g.jsxs("div",{className:"detail-value",children:[i.leadTime,"ms"]})]}),g.jsxs("div",{className:"detail-group",children:[g.jsx("div",{className:"detail-label",children:"Confidence"}),g.jsxs("div",{className:"detail-value",children:[(i.confidence*100).toFixed(0),"%"]})]})]}),g.jsx("h4",{style:{marginTop:"1.5rem",color:"#4299e1"},children:"Feature Measurements"}),g.jsx("div",{className:"grid-2",children:Object.entries(i.features).map(([d,m])=>g.jsxs("div",{className:"feature-measurement",children:[g.jsx("div",{className:"feature-label",children:d.replace(/([A-Z])/g," $1").replace(/^./,p=>p.toUpperCase())}),g.jsx("div",{className:"feature-bar-container",children:g.jsx("div",{className:"feature-bar",style:{width:`${Math.min(m*50,100)}%`}})}),g.jsx("div",{className:"feature-value",children:m.toFixed(2)})]},d))})]})]})}),g.jsx("style",{jsx:!0,children:`
        .dataset-tabs {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .dataset-tab {
          padding: 0.75rem 1.5rem;
          background: rgba(26, 32, 58, 0.6);
          border: 1px solid rgba(66, 153, 225, 0.3);
          border-radius: 0.5rem;
          color: #a0aec0;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.95rem;
        }

        .dataset-tab:hover {
          border-color: #4299e1;
          color: #4299e1;
        }

        .dataset-tab.active {
          background: rgba(66, 153, 225, 0.2);
          border-color: #4299e1;
          color: #4299e1;
          font-weight: 600;
        }

        .scenario-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .scenario-item {
          background: rgba(10, 14, 39, 0.3);
          border: 1px solid rgba(66, 153, 225, 0.2);
          border-radius: 0.5rem;
          padding: 1rem;
        }

        .scenario-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.75rem;
        }

        .scenario-name {
          font-weight: 600;
          color: #4299e1;
        }

        .scenario-count {
          color: #a0aec0;
        }

        .scenario-bar-container {
          height: 8px;
          background: rgba(10, 14, 39, 0.5);
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .scenario-bar {
          height: 100%;
          background: linear-gradient(90deg, #4299e1, #667eea);
          transition: width 0.5s ease;
        }

        .scenario-details {
          color: #cbd5e0;
          font-size: 0.9rem;
        }

        .scenario-details strong {
          color: #4299e1;
        }

        .samples-table {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .table-header,
        .table-row {
          display: grid;
          grid-template-columns: 60px 180px 140px 100px 100px 120px;
          gap: 1rem;
          padding: 1rem;
          align-items: center;
        }

        .table-header {
          background: rgba(66, 153, 225, 0.1);
          border-radius: 0.5rem;
          font-weight: 600;
          color: #4299e1;
          font-size: 0.9rem;
        }

        .table-row {
          background: rgba(10, 14, 39, 0.3);
          border: 1px solid rgba(66, 153, 225, 0.2);
          border-radius: 0.5rem;
          color: #cbd5e0;
          transition: all 0.3s ease;
        }

        .table-row:hover {
          background: rgba(66, 153, 225, 0.1);
          border-color: #4299e1;
        }

        .scenario-badge {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          background: rgba(66, 153, 225, 0.2);
          border-radius: 1rem;
          font-size: 0.85rem;
          color: #4299e1;
        }

        .btn-small {
          padding: 0.5rem 1rem;
          background: rgba(66, 153, 225, 0.2);
          border: 1px solid #4299e1;
          border-radius: 0.5rem;
          color: #4299e1;
          cursor: pointer;
          font-size: 0.85rem;
          transition: all 0.3s ease;
        }

        .btn-small:hover {
          background: rgba(66, 153, 225, 0.3);
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 2rem;
        }

        .modal {
          background: rgba(26, 32, 58, 0.95);
          border: 1px solid rgba(66, 153, 225, 0.3);
          border-radius: 1rem;
          max-width: 800px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          backdrop-filter: blur(10px);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid rgba(66, 153, 225, 0.2);
        }

        .modal-header h3 {
          color: #4299e1;
          margin: 0;
        }

        .modal-close {
          background: none;
          border: none;
          color: #a0aec0;
          font-size: 2rem;
          cursor: pointer;
          line-height: 1;
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-close:hover {
          color: #4299e1;
        }

        .modal-content {
          padding: 1.5rem;
        }

        .detail-group {
          padding: 1rem;
          background: rgba(10, 14, 39, 0.5);
          border-radius: 0.5rem;
        }

        .detail-label {
          color: #a0aec0;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .detail-value {
          color: #4299e1;
          font-size: 1.2rem;
          font-weight: 600;
        }

        .feature-measurement {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem;
          background: rgba(10, 14, 39, 0.5);
          border-radius: 0.5rem;
        }

        .feature-label {
          min-width: 140px;
          color: #a0aec0;
          font-size: 0.9rem;
        }

        .feature-bar-container {
          flex: 1;
          height: 20px;
          background: rgba(10, 14, 39, 0.8);
          border-radius: 10px;
          overflow: hidden;
        }

        .feature-bar {
          height: 100%;
          background: linear-gradient(90deg, #4299e1, #667eea);
          transition: width 0.5s ease;
        }

        .feature-value {
          min-width: 60px;
          text-align: right;
          color: #4299e1;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .table-header,
          .table-row {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }

          .table-header {
            display: none;
          }

          .modal {
            margin: 1rem;
          }
        }
      `})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const em="170",NE=0,u0=1,DE=2,z_=1,LE=2,oa=3,Ka=0,Gn=1,la=2,qa=0,Rs=1,f0=2,d0=3,h0=4,UE=5,Tr=100,OE=101,PE=102,zE=103,BE=104,IE=200,FE=201,HE=202,GE=203,nh=204,ih=205,VE=206,jE=207,kE=208,WE=209,XE=210,qE=211,YE=212,ZE=213,KE=214,ah=0,rh=1,sh=2,Ns=3,oh=4,lh=5,ch=6,uh=7,B_=0,QE=1,JE=2,Ya=0,$E=1,eb=2,tb=3,nb=4,ib=5,ab=6,rb=7,I_=300,Ds=301,Ls=302,fh=303,dh=304,nu=306,hh=1e3,Cr=1001,mh=1002,Ti=1003,sb=1004,mc=1005,Li=1006,Md=1007,wr=1008,ha=1009,F_=1010,H_=1011,qo=1012,tm=1013,Nr=1014,ca=1015,Qo=1016,nm=1017,im=1018,Us=1020,G_=35902,V_=1021,j_=1022,Ei=1023,k_=1024,W_=1025,Cs=1026,Os=1027,X_=1028,am=1029,q_=1030,rm=1031,sm=1033,Gc=33776,Vc=33777,jc=33778,kc=33779,ph=35840,gh=35841,vh=35842,_h=35843,xh=36196,yh=37492,Sh=37496,Mh=37808,Eh=37809,bh=37810,Th=37811,Ah=37812,Rh=37813,Ch=37814,wh=37815,Nh=37816,Dh=37817,Lh=37818,Uh=37819,Oh=37820,Ph=37821,Wc=36492,zh=36494,Bh=36495,Y_=36283,Ih=36284,Fh=36285,Hh=36286,ob=3200,lb=3201,Z_=0,cb=1,Xa="",ci="srgb",Is="srgb-linear",iu="linear",Ft="srgb",ds=7680,m0=519,ub=512,fb=513,db=514,K_=515,hb=516,mb=517,pb=518,gb=519,p0=35044,g0="300 es",ua=2e3,Zc=2001;class Fs{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ed=Math.PI/180,Gh=180/Math.PI;function Jo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(An[s&255]+An[s>>8&255]+An[s>>16&255]+An[s>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[i&63|128]+An[i>>8&255]+"-"+An[i>>16&255]+An[i>>24&255]+An[r&255]+An[r>>8&255]+An[r>>16&255]+An[r>>24&255]).toLowerCase()}function Fn(s,e,i){return Math.max(e,Math.min(i,s))}function vb(s,e){return(s%e+e)%e}function bd(s,e,i){return(1-i)*s+i*e}function zo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function In(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Rt{constructor(e=0,i=0){Rt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Fn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,f=this.y-e.y;return this.x=c*r-f*l+e.x,this.y=c*l+f*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lt{constructor(e,i,r,l,c,f,d,m,p){lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,f,d,m,p)}set(e,i,r,l,c,f,d,m,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=m,v[6]=r,v[7]=f,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,f=r[0],d=r[3],m=r[6],p=r[1],v=r[4],_=r[7],y=r[2],E=r[5],b=r[8],T=l[0],M=l[3],x=l[6],U=l[1],L=l[4],N=l[7],G=l[2],F=l[5],P=l[8];return c[0]=f*T+d*U+m*G,c[3]=f*M+d*L+m*F,c[6]=f*x+d*N+m*P,c[1]=p*T+v*U+_*G,c[4]=p*M+v*L+_*F,c[7]=p*x+v*N+_*P,c[2]=y*T+E*U+b*G,c[5]=y*M+E*L+b*F,c[8]=y*x+E*N+b*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],d=e[5],m=e[6],p=e[7],v=e[8];return i*f*v-i*d*p-r*c*v+r*d*m+l*c*p-l*f*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],d=e[5],m=e[6],p=e[7],v=e[8],_=v*f-d*p,y=d*m-v*c,E=p*c-f*m,b=i*_+r*y+l*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=_*T,e[1]=(l*p-v*r)*T,e[2]=(d*r-l*f)*T,e[3]=y*T,e[4]=(v*i-l*m)*T,e[5]=(l*c-d*i)*T,e[6]=E*T,e[7]=(r*m-p*i)*T,e[8]=(f*i-r*c)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,f,d){const m=Math.cos(c),p=Math.sin(c);return this.set(r*m,r*p,-r*(m*f+p*d)+f+e,-l*p,l*m,-l*(-p*f+m*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Td.makeScale(e,i)),this}rotate(e){return this.premultiply(Td.makeRotation(-e)),this}translate(e,i){return this.premultiply(Td.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Td=new lt;function Q_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Kc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _b(){const s=Kc("canvas");return s.style.display="block",s}const v0={};function jo(s){s in v0||(v0[s]=!0,console.warn(s))}function xb(s,e,i){return new Promise(function(r,l){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}function yb(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sb(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Et={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(s,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===Ft&&(s.r=fa(s.r),s.g=fa(s.g),s.b=fa(s.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Ft&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xa?iu:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,i){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function fa(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const _0=[.64,.33,.3,.6,.15,.06],x0=[.2126,.7152,.0722],y0=[.3127,.329],S0=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),M0=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et.define({[Is]:{primaries:_0,whitePoint:y0,transfer:iu,toXYZ:S0,fromXYZ:M0,luminanceCoefficients:x0,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:_0,whitePoint:y0,transfer:Ft,toXYZ:S0,fromXYZ:M0,luminanceCoefficients:x0,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}});let hs;class Mb{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hs===void 0&&(hs=Kc("canvas")),hs.width=e.width,hs.height=e.height;const r=hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=hs}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Kc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=fa(c[f]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(fa(i[r]/255)*255):i[r]=fa(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Eb=0;class J_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=Jo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,d=l.length;f<d;f++)l[f].isDataTexture?c.push(Ad(l[f].image)):c.push(Ad(l[f]))}else c=Ad(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function Ad(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mb.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bb=0;class Vn extends Fs{constructor(e=Vn.DEFAULT_IMAGE,i=Vn.DEFAULT_MAPPING,r=Cr,l=Cr,c=Li,f=wr,d=Ei,m=ha,p=Vn.DEFAULT_ANISOTROPY,v=Xa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=Jo(),this.name="",this.source=new J_(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==I_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hh:e.x=e.x-Math.floor(e.x);break;case Cr:e.x=e.x<0?0:1;break;case mh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hh:e.y=e.y-Math.floor(e.y);break;case Cr:e.y=e.y<0?0:1;break;case mh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=I_;Vn.DEFAULT_ANISOTROPY=1;class Qt{constructor(e=0,i=0,r=0,l=1){Qt.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*r+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*r+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*r+f[11]*l+f[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const m=e.elements,p=m[0],v=m[4],_=m[8],y=m[1],E=m[5],b=m[9],T=m[2],M=m[6],x=m[10];if(Math.abs(v-y)<.01&&Math.abs(_-T)<.01&&Math.abs(b-M)<.01){if(Math.abs(v+y)<.1&&Math.abs(_+T)<.1&&Math.abs(b+M)<.1&&Math.abs(p+E+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(p+1)/2,N=(E+1)/2,G=(x+1)/2,F=(v+y)/4,P=(_+T)/4,j=(b+M)/4;return L>N&&L>G?L<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(L),l=F/r,c=P/r):N>G?N<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(N),r=F/l,c=j/l):G<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(G),r=P/c,l=j/c),this.set(r,l,c,i),this}let U=Math.sqrt((M-b)*(M-b)+(_-T)*(_-T)+(y-v)*(y-v));return Math.abs(U)<.001&&(U=1),this.x=(M-b)/U,this.y=(_-T)/U,this.z=(y-v)/U,this.w=Math.acos((p+E+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tb extends Fs{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Qt(0,0,e,i),this.scissorTest=!1,this.viewport=new Qt(0,0,e,i);const l={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new Vn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const f=r.count;for(let d=0;d<f;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,l=e.textures.length;r<l;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new J_(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dr extends Tb{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class $_ extends Vn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ab extends Vn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $o{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,f,d){let m=r[l+0],p=r[l+1],v=r[l+2],_=r[l+3];const y=c[f+0],E=c[f+1],b=c[f+2],T=c[f+3];if(d===0){e[i+0]=m,e[i+1]=p,e[i+2]=v,e[i+3]=_;return}if(d===1){e[i+0]=y,e[i+1]=E,e[i+2]=b,e[i+3]=T;return}if(_!==T||m!==y||p!==E||v!==b){let M=1-d;const x=m*y+p*E+v*b+_*T,U=x>=0?1:-1,L=1-x*x;if(L>Number.EPSILON){const G=Math.sqrt(L),F=Math.atan2(G,x*U);M=Math.sin(M*F)/G,d=Math.sin(d*F)/G}const N=d*U;if(m=m*M+y*N,p=p*M+E*N,v=v*M+b*N,_=_*M+T*N,M===1-d){const G=1/Math.sqrt(m*m+p*p+v*v+_*_);m*=G,p*=G,v*=G,_*=G}}e[i]=m,e[i+1]=p,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,l,c,f){const d=r[l],m=r[l+1],p=r[l+2],v=r[l+3],_=c[f],y=c[f+1],E=c[f+2],b=c[f+3];return e[i]=d*b+v*_+m*E-p*y,e[i+1]=m*b+v*y+p*_-d*E,e[i+2]=p*b+v*E+d*y-m*_,e[i+3]=v*b-d*_-m*y-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,f=e._order,d=Math.cos,m=Math.sin,p=d(r/2),v=d(l/2),_=d(c/2),y=m(r/2),E=m(l/2),b=m(c/2);switch(f){case"XYZ":this._x=y*v*_+p*E*b,this._y=p*E*_-y*v*b,this._z=p*v*b+y*E*_,this._w=p*v*_-y*E*b;break;case"YXZ":this._x=y*v*_+p*E*b,this._y=p*E*_-y*v*b,this._z=p*v*b-y*E*_,this._w=p*v*_+y*E*b;break;case"ZXY":this._x=y*v*_-p*E*b,this._y=p*E*_+y*v*b,this._z=p*v*b+y*E*_,this._w=p*v*_-y*E*b;break;case"ZYX":this._x=y*v*_-p*E*b,this._y=p*E*_+y*v*b,this._z=p*v*b-y*E*_,this._w=p*v*_+y*E*b;break;case"YZX":this._x=y*v*_+p*E*b,this._y=p*E*_+y*v*b,this._z=p*v*b-y*E*_,this._w=p*v*_-y*E*b;break;case"XZY":this._x=y*v*_-p*E*b,this._y=p*E*_-y*v*b,this._z=p*v*b+y*E*_,this._w=p*v*_+y*E*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],f=i[1],d=i[5],m=i[9],p=i[2],v=i[6],_=i[10],y=r+d+_;if(y>0){const E=.5/Math.sqrt(y+1);this._w=.25/E,this._x=(v-m)*E,this._y=(c-p)*E,this._z=(f-l)*E}else if(r>d&&r>_){const E=2*Math.sqrt(1+r-d-_);this._w=(v-m)/E,this._x=.25*E,this._y=(l+f)/E,this._z=(c+p)/E}else if(d>_){const E=2*Math.sqrt(1+d-r-_);this._w=(c-p)/E,this._x=(l+f)/E,this._y=.25*E,this._z=(m+v)/E}else{const E=2*Math.sqrt(1+_-r-d);this._w=(f-l)/E,this._x=(c+p)/E,this._y=(m+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fn(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,f=e._w,d=i._x,m=i._y,p=i._z,v=i._w;return this._x=r*v+f*d+l*p-c*m,this._y=l*v+f*m+c*d-r*p,this._z=c*v+f*p+r*m-l*d,this._w=f*v-r*d-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,c=this._z,f=this._w;let d=f*e._w+r*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=f,this._x=r,this._y=l,this._z=c,this;const m=1-d*d;if(m<=Number.EPSILON){const E=1-i;return this._w=E*f+i*this._w,this._x=E*r+i*this._x,this._y=E*l+i*this._y,this._z=E*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),v=Math.atan2(p,d),_=Math.sin((1-i)*v)/p,y=Math.sin(i*v)/p;return this._w=f*_+this._w*y,this._x=r*_+this._x*y,this._y=l*_+this._y*y,this._z=c*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class re{constructor(e=0,i=0,r=0){re.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(E0.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(E0.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,f=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*f,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,f=e.y,d=e.z,m=e.w,p=2*(f*l-d*r),v=2*(d*i-c*l),_=2*(c*r-f*i);return this.x=i+m*p+f*_-d*v,this.y=r+m*v+d*p-c*_,this.z=l+m*_+c*v-f*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,f=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*f-r*m,this.z=r*d-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Rd.copy(this).projectOnVector(e),this.sub(Rd)}reflect(e){return this.sub(Rd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Fn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rd=new re,E0=new $o;class el{constructor(e=new re(1/0,1/0,1/0),i=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(xi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(xi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=xi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let f=0,d=c.count;f<d;f++)e.isMesh===!0?e.getVertexPosition(f,xi):xi.fromBufferAttribute(c,f),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),pc.copy(r.boundingBox)),pc.applyMatrix4(e.matrixWorld),this.union(pc)}const l=e.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),gc.subVectors(this.max,Bo),ms.subVectors(e.a,Bo),ps.subVectors(e.b,Bo),gs.subVectors(e.c,Bo),Ha.subVectors(ps,ms),Ga.subVectors(gs,ps),gr.subVectors(ms,gs);let i=[0,-Ha.z,Ha.y,0,-Ga.z,Ga.y,0,-gr.z,gr.y,Ha.z,0,-Ha.x,Ga.z,0,-Ga.x,gr.z,0,-gr.x,-Ha.y,Ha.x,0,-Ga.y,Ga.x,0,-gr.y,gr.x,0];return!Cd(i,ms,ps,gs,gc)||(i=[1,0,0,0,1,0,0,0,1],!Cd(i,ms,ps,gs,gc))?!1:(vc.crossVectors(Ha,Ga),i=[vc.x,vc.y,vc.z],Cd(i,ms,ps,gs,gc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(na),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const na=[new re,new re,new re,new re,new re,new re,new re,new re],xi=new re,pc=new el,ms=new re,ps=new re,gs=new re,Ha=new re,Ga=new re,gr=new re,Bo=new re,gc=new re,vc=new re,vr=new re;function Cd(s,e,i,r,l){for(let c=0,f=s.length-3;c<=f;c+=3){vr.fromArray(s,c);const d=l.x*Math.abs(vr.x)+l.y*Math.abs(vr.y)+l.z*Math.abs(vr.z),m=e.dot(vr),p=i.dot(vr),v=r.dot(vr);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>d)return!1}return!0}const Rb=new el,Io=new re,wd=new re;class tl{constructor(e=new re,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):Rb.setFromPoints(e).getCenter(r);let l=0;for(let c=0,f=e.length;c<f;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);const i=Io.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Io,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(wd)),this.expandByPoint(Io.copy(e.center).sub(wd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ia=new re,Nd=new re,_c=new re,Va=new re,Dd=new re,xc=new re,Ld=new re;class om{constructor(e=new re,i=new re(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ia)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ia.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ia.copy(this.origin).addScaledVector(this.direction,i),ia.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Nd.copy(e).add(i).multiplyScalar(.5),_c.copy(i).sub(e).normalize(),Va.copy(this.origin).sub(Nd);const c=e.distanceTo(i)*.5,f=-this.direction.dot(_c),d=Va.dot(this.direction),m=-Va.dot(_c),p=Va.lengthSq(),v=Math.abs(1-f*f);let _,y,E,b;if(v>0)if(_=f*m-d,y=f*d-m,b=c*v,_>=0)if(y>=-b)if(y<=b){const T=1/v;_*=T,y*=T,E=_*(_+f*y+2*d)+y*(f*_+y+2*m)+p}else y=c,_=Math.max(0,-(f*y+d)),E=-_*_+y*(y+2*m)+p;else y=-c,_=Math.max(0,-(f*y+d)),E=-_*_+y*(y+2*m)+p;else y<=-b?(_=Math.max(0,-(-f*c+d)),y=_>0?-c:Math.min(Math.max(-c,-m),c),E=-_*_+y*(y+2*m)+p):y<=b?(_=0,y=Math.min(Math.max(-c,-m),c),E=y*(y+2*m)+p):(_=Math.max(0,-(f*c+d)),y=_>0?c:Math.min(Math.max(-c,-m),c),E=-_*_+y*(y+2*m)+p);else y=f>0?-c:c,_=Math.max(0,-(f*y+d)),E=-_*_+y*(y+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Nd).addScaledVector(_c,y),E}intersectSphere(e,i){ia.subVectors(e.center,this.origin);const r=ia.dot(this.direction),l=ia.dot(ia)-r*r,c=e.radius*e.radius;if(l>c)return null;const f=Math.sqrt(c-l),d=r-f,m=r+f;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,f,d,m;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,y=this.origin;return p>=0?(r=(e.min.x-y.x)*p,l=(e.max.x-y.x)*p):(r=(e.max.x-y.x)*p,l=(e.min.x-y.x)*p),v>=0?(c=(e.min.y-y.y)*v,f=(e.max.y-y.y)*v):(c=(e.max.y-y.y)*v,f=(e.min.y-y.y)*v),r>f||c>l||((c>r||isNaN(r))&&(r=c),(f<l||isNaN(l))&&(l=f),_>=0?(d=(e.min.z-y.z)*_,m=(e.max.z-y.z)*_):(d=(e.max.z-y.z)*_,m=(e.min.z-y.z)*_),r>m||d>l)||((d>r||r!==r)&&(r=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,ia)!==null}intersectTriangle(e,i,r,l,c){Dd.subVectors(i,e),xc.subVectors(r,e),Ld.crossVectors(Dd,xc);let f=this.direction.dot(Ld),d;if(f>0){if(l)return null;d=1}else if(f<0)d=-1,f=-f;else return null;Va.subVectors(this.origin,e);const m=d*this.direction.dot(xc.crossVectors(Va,xc));if(m<0)return null;const p=d*this.direction.dot(Dd.cross(Va));if(p<0||m+p>f)return null;const v=-d*Va.dot(Ld);return v<0?null:this.at(v/f,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt{constructor(e,i,r,l,c,f,d,m,p,v,_,y,E,b,T,M){Xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,f,d,m,p,v,_,y,E,b,T,M)}set(e,i,r,l,c,f,d,m,p,v,_,y,E,b,T,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=l,x[1]=c,x[5]=f,x[9]=d,x[13]=m,x[2]=p,x[6]=v,x[10]=_,x[14]=y,x[3]=E,x[7]=b,x[11]=T,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/vs.setFromMatrixColumn(e,0).length(),c=1/vs.setFromMatrixColumn(e,1).length(),f=1/vs.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*f,i[9]=r[9]*f,i[10]=r[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,f=Math.cos(r),d=Math.sin(r),m=Math.cos(l),p=Math.sin(l),v=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const y=f*v,E=f*_,b=d*v,T=d*_;i[0]=m*v,i[4]=-m*_,i[8]=p,i[1]=E+b*p,i[5]=y-T*p,i[9]=-d*m,i[2]=T-y*p,i[6]=b+E*p,i[10]=f*m}else if(e.order==="YXZ"){const y=m*v,E=m*_,b=p*v,T=p*_;i[0]=y+T*d,i[4]=b*d-E,i[8]=f*p,i[1]=f*_,i[5]=f*v,i[9]=-d,i[2]=E*d-b,i[6]=T+y*d,i[10]=f*m}else if(e.order==="ZXY"){const y=m*v,E=m*_,b=p*v,T=p*_;i[0]=y-T*d,i[4]=-f*_,i[8]=b+E*d,i[1]=E+b*d,i[5]=f*v,i[9]=T-y*d,i[2]=-f*p,i[6]=d,i[10]=f*m}else if(e.order==="ZYX"){const y=f*v,E=f*_,b=d*v,T=d*_;i[0]=m*v,i[4]=b*p-E,i[8]=y*p+T,i[1]=m*_,i[5]=T*p+y,i[9]=E*p-b,i[2]=-p,i[6]=d*m,i[10]=f*m}else if(e.order==="YZX"){const y=f*m,E=f*p,b=d*m,T=d*p;i[0]=m*v,i[4]=T-y*_,i[8]=b*_+E,i[1]=_,i[5]=f*v,i[9]=-d*v,i[2]=-p*v,i[6]=E*_+b,i[10]=y-T*_}else if(e.order==="XZY"){const y=f*m,E=f*p,b=d*m,T=d*p;i[0]=m*v,i[4]=-_,i[8]=p*v,i[1]=y*_+T,i[5]=f*v,i[9]=E*_-b,i[2]=b*_-E,i[6]=d*v,i[10]=T*_+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cb,e,wb)}lookAt(e,i,r){const l=this.elements;return Kn.subVectors(e,i),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),ja.crossVectors(r,Kn),ja.lengthSq()===0&&(Math.abs(r.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),ja.crossVectors(r,Kn)),ja.normalize(),yc.crossVectors(Kn,ja),l[0]=ja.x,l[4]=yc.x,l[8]=Kn.x,l[1]=ja.y,l[5]=yc.y,l[9]=Kn.y,l[2]=ja.z,l[6]=yc.z,l[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,f=r[0],d=r[4],m=r[8],p=r[12],v=r[1],_=r[5],y=r[9],E=r[13],b=r[2],T=r[6],M=r[10],x=r[14],U=r[3],L=r[7],N=r[11],G=r[15],F=l[0],P=l[4],j=l[8],D=l[12],C=l[1],H=l[5],se=l[9],te=l[13],ue=l[2],he=l[6],B=l[10],Q=l[14],K=l[3],Me=l[7],Te=l[11],z=l[15];return c[0]=f*F+d*C+m*ue+p*K,c[4]=f*P+d*H+m*he+p*Me,c[8]=f*j+d*se+m*B+p*Te,c[12]=f*D+d*te+m*Q+p*z,c[1]=v*F+_*C+y*ue+E*K,c[5]=v*P+_*H+y*he+E*Me,c[9]=v*j+_*se+y*B+E*Te,c[13]=v*D+_*te+y*Q+E*z,c[2]=b*F+T*C+M*ue+x*K,c[6]=b*P+T*H+M*he+x*Me,c[10]=b*j+T*se+M*B+x*Te,c[14]=b*D+T*te+M*Q+x*z,c[3]=U*F+L*C+N*ue+G*K,c[7]=U*P+L*H+N*he+G*Me,c[11]=U*j+L*se+N*B+G*Te,c[15]=U*D+L*te+N*Q+G*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],f=e[1],d=e[5],m=e[9],p=e[13],v=e[2],_=e[6],y=e[10],E=e[14],b=e[3],T=e[7],M=e[11],x=e[15];return b*(+c*m*_-l*p*_-c*d*y+r*p*y+l*d*E-r*m*E)+T*(+i*m*E-i*p*y+c*f*y-l*f*E+l*p*v-c*m*v)+M*(+i*p*_-i*d*E-c*f*_+r*f*E+c*d*v-r*p*v)+x*(-l*d*v-i*m*_+i*d*y+l*f*_-r*f*y+r*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],d=e[5],m=e[6],p=e[7],v=e[8],_=e[9],y=e[10],E=e[11],b=e[12],T=e[13],M=e[14],x=e[15],U=_*M*p-T*y*p+T*m*E-d*M*E-_*m*x+d*y*x,L=b*y*p-v*M*p-b*m*E+f*M*E+v*m*x-f*y*x,N=v*T*p-b*_*p+b*d*E-f*T*E-v*d*x+f*_*x,G=b*_*m-v*T*m-b*d*y+f*T*y+v*d*M-f*_*M,F=i*U+r*L+l*N+c*G;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/F;return e[0]=U*P,e[1]=(T*y*c-_*M*c-T*l*E+r*M*E+_*l*x-r*y*x)*P,e[2]=(d*M*c-T*m*c+T*l*p-r*M*p-d*l*x+r*m*x)*P,e[3]=(_*m*c-d*y*c-_*l*p+r*y*p+d*l*E-r*m*E)*P,e[4]=L*P,e[5]=(v*M*c-b*y*c+b*l*E-i*M*E-v*l*x+i*y*x)*P,e[6]=(b*m*c-f*M*c-b*l*p+i*M*p+f*l*x-i*m*x)*P,e[7]=(f*y*c-v*m*c+v*l*p-i*y*p-f*l*E+i*m*E)*P,e[8]=N*P,e[9]=(b*_*c-v*T*c-b*r*E+i*T*E+v*r*x-i*_*x)*P,e[10]=(f*T*c-b*d*c+b*r*p-i*T*p-f*r*x+i*d*x)*P,e[11]=(v*d*c-f*_*c-v*r*p+i*_*p+f*r*E-i*d*E)*P,e[12]=G*P,e[13]=(v*T*l-b*_*l+b*r*y-i*T*y-v*r*M+i*_*M)*P,e[14]=(b*d*l-f*T*l-b*r*m+i*T*m+f*r*M-i*d*M)*P,e[15]=(f*_*l-v*d*l+v*r*m-i*_*m-f*r*y+i*d*y)*P,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,f=e.x,d=e.y,m=e.z,p=c*f,v=c*d;return this.set(p*f+r,p*d-l*m,p*m+l*d,0,p*d+l*m,v*d+r,v*m-l*f,0,p*m-l*d,v*m+l*f,c*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,f){return this.set(1,r,c,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,f=i._y,d=i._z,m=i._w,p=c+c,v=f+f,_=d+d,y=c*p,E=c*v,b=c*_,T=f*v,M=f*_,x=d*_,U=m*p,L=m*v,N=m*_,G=r.x,F=r.y,P=r.z;return l[0]=(1-(T+x))*G,l[1]=(E+N)*G,l[2]=(b-L)*G,l[3]=0,l[4]=(E-N)*F,l[5]=(1-(y+x))*F,l[6]=(M+U)*F,l[7]=0,l[8]=(b+L)*P,l[9]=(M-U)*P,l[10]=(1-(y+T))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let c=vs.set(l[0],l[1],l[2]).length();const f=vs.set(l[4],l[5],l[6]).length(),d=vs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],yi.copy(this);const p=1/c,v=1/f,_=1/d;return yi.elements[0]*=p,yi.elements[1]*=p,yi.elements[2]*=p,yi.elements[4]*=v,yi.elements[5]*=v,yi.elements[6]*=v,yi.elements[8]*=_,yi.elements[9]*=_,yi.elements[10]*=_,i.setFromRotationMatrix(yi),r.x=c,r.y=f,r.z=d,this}makePerspective(e,i,r,l,c,f,d=ua){const m=this.elements,p=2*c/(i-e),v=2*c/(r-l),_=(i+e)/(i-e),y=(r+l)/(r-l);let E,b;if(d===ua)E=-(f+c)/(f-c),b=-2*f*c/(f-c);else if(d===Zc)E=-f/(f-c),b=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=p,m[4]=0,m[8]=_,m[12]=0,m[1]=0,m[5]=v,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=b,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,l,c,f,d=ua){const m=this.elements,p=1/(i-e),v=1/(r-l),_=1/(f-c),y=(i+e)*p,E=(r+l)*v;let b,T;if(d===ua)b=(f+c)*_,T=-2*_;else if(d===Zc)b=c*_,T=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*p,m[4]=0,m[8]=0,m[12]=-y,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-E,m[2]=0,m[6]=0,m[10]=T,m[14]=-b,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const vs=new re,yi=new Xt,Cb=new re(0,0,0),wb=new re(1,1,1),ja=new re,yc=new re,Kn=new re,b0=new Xt,T0=new $o;class Pi{constructor(e=0,i=0,r=0,l=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],f=l[4],d=l[8],m=l[1],p=l[5],v=l[9],_=l[2],y=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Fn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-f,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Fn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,E),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-f,p));break;case"YZX":this._z=Math.asin(Fn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-Fn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return b0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(b0,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return T0.setFromEuler(this),this.setFromQuaternion(T0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class ex{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nb=0;const A0=new re,_s=new $o,aa=new Xt,Sc=new re,Fo=new re,Db=new re,Lb=new $o,R0=new re(1,0,0),C0=new re(0,1,0),w0=new re(0,0,1),N0={type:"added"},Ub={type:"removed"},xs={type:"childadded",child:null},Ud={type:"childremoved",child:null};class mn extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=Jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const e=new re,i=new Pi,r=new $o,l=new re(1,1,1);function c(){r.setFromEuler(i,!1)}function f(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Xt},normalMatrix:{value:new lt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ex,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return _s.setFromAxisAngle(e,i),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,i){return _s.setFromAxisAngle(e,i),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(R0,e)}rotateY(e){return this.rotateOnAxis(C0,e)}rotateZ(e){return this.rotateOnAxis(w0,e)}translateOnAxis(e,i){return A0.copy(e).applyQuaternion(this.quaternion),this.position.add(A0.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(R0,e)}translateY(e){return this.translateOnAxis(C0,e)}translateZ(e){return this.translateOnAxis(w0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(aa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Sc.copy(e):Sc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?aa.lookAt(Fo,Sc,this.up):aa.lookAt(Sc,Fo,this.up),this.quaternion.setFromRotationMatrix(aa),l&&(aa.extractRotation(l.matrixWorld),_s.setFromRotationMatrix(aa),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(N0),xs.child=e,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Ub),Ud.child=e,this.dispatchEvent(Ud),Ud.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),aa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),aa.multiply(e.parent.matrixWorld)),e.applyMatrix4(aa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(N0),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const f=this.children[r].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,Db),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,Lb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const _=m[p];c(e.shapes,_)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(e.materials,this.material[m]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(e.animations,m))}}if(i){const d=f(e.geometries),m=f(e.materials),p=f(e.textures),v=f(e.images),_=f(e.shapes),y=f(e.skeletons),E=f(e.animations),b=f(e.nodes);d.length>0&&(r.geometries=d),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),_.length>0&&(r.shapes=_),y.length>0&&(r.skeletons=y),E.length>0&&(r.animations=E),b.length>0&&(r.nodes=b)}return r.object=l,r;function f(d){const m=[];for(const p in d){const v=d[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}mn.DEFAULT_UP=new re(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new re,ra=new re,Od=new re,sa=new re,ys=new re,Ss=new re,D0=new re,Pd=new re,zd=new re,Bd=new re,Id=new Qt,Fd=new Qt,Hd=new Qt;class Mi{constructor(e=new re,i=new re,r=new re){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Si.subVectors(e,i),l.cross(Si);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Si.subVectors(l,i),ra.subVectors(r,i),Od.subVectors(e,i);const f=Si.dot(Si),d=Si.dot(ra),m=Si.dot(Od),p=ra.dot(ra),v=ra.dot(Od),_=f*p-d*d;if(_===0)return c.set(0,0,0),null;const y=1/_,E=(p*m-d*v)*y,b=(f*v-d*m)*y;return c.set(1-E-b,b,E)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,sa)===null?!1:sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(e,i,r,l,c,f,d,m){return this.getBarycoord(e,i,r,l,sa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,sa.x),m.addScaledVector(f,sa.y),m.addScaledVector(d,sa.z),m)}static getInterpolatedAttribute(e,i,r,l,c,f){return Id.setScalar(0),Fd.setScalar(0),Hd.setScalar(0),Id.fromBufferAttribute(e,i),Fd.fromBufferAttribute(e,r),Hd.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(Id,c.x),f.addScaledVector(Fd,c.y),f.addScaledVector(Hd,c.z),f}static isFrontFacing(e,i,r,l){return Si.subVectors(r,i),ra.subVectors(e,i),Si.cross(ra).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),ra.subVectors(this.a,this.b),Si.cross(ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Mi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Mi.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let f,d;ys.subVectors(l,r),Ss.subVectors(c,r),Pd.subVectors(e,r);const m=ys.dot(Pd),p=Ss.dot(Pd);if(m<=0&&p<=0)return i.copy(r);zd.subVectors(e,l);const v=ys.dot(zd),_=Ss.dot(zd);if(v>=0&&_<=v)return i.copy(l);const y=m*_-v*p;if(y<=0&&m>=0&&v<=0)return f=m/(m-v),i.copy(r).addScaledVector(ys,f);Bd.subVectors(e,c);const E=ys.dot(Bd),b=Ss.dot(Bd);if(b>=0&&E<=b)return i.copy(c);const T=E*p-m*b;if(T<=0&&p>=0&&b<=0)return d=p/(p-b),i.copy(r).addScaledVector(Ss,d);const M=v*b-E*_;if(M<=0&&_-v>=0&&E-b>=0)return D0.subVectors(c,l),d=(_-v)/(_-v+(E-b)),i.copy(l).addScaledVector(D0,d);const x=1/(M+T+y);return f=T*x,d=y*x,i.copy(r).addScaledVector(ys,f).addScaledVector(Ss,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const tx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ka={h:0,s:0,l:0},Mc={h:0,s:0,l:0};function Gd(s,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(e-s)*6*i:i<1/2?e:i<2/3?s+(e-s)*6*(2/3-i):s}class mt{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=Et.workingColorSpace){return this.r=e,this.g=i,this.b=r,Et.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=Et.workingColorSpace){if(e=vb(e,1),i=Fn(i,0,1),r=Fn(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,f=2*r-c;this.r=Gd(f,c,e+1/3),this.g=Gd(f,c,e),this.b=Gd(f,c,e-1/3)}return Et.toWorkingColorSpace(this,l),this}setStyle(e,i=ci){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const f=l[1],d=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ci){const r=tx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return Et.fromWorkingColorSpace(Rn.copy(this),e),Math.round(Fn(Rn.r*255,0,255))*65536+Math.round(Fn(Rn.g*255,0,255))*256+Math.round(Fn(Rn.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Et.workingColorSpace){Et.fromWorkingColorSpace(Rn.copy(this),i);const r=Rn.r,l=Rn.g,c=Rn.b,f=Math.max(r,l,c),d=Math.min(r,l,c);let m,p;const v=(d+f)/2;if(d===f)m=0,p=0;else{const _=f-d;switch(p=v<=.5?_/(f+d):_/(2-f-d),f){case r:m=(l-c)/_+(l<c?6:0);break;case l:m=(c-r)/_+2;break;case c:m=(r-l)/_+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,i=Et.workingColorSpace){return Et.fromWorkingColorSpace(Rn.copy(this),i),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=ci){Et.fromWorkingColorSpace(Rn.copy(this),e);const i=Rn.r,r=Rn.g,l=Rn.b;return e!==ci?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(ka),this.setHSL(ka.h+e,ka.s+i,ka.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ka),e.getHSL(Mc);const r=bd(ka.h,Mc.h,i),l=bd(ka.s,Mc.s,i),c=bd(ka.l,Mc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new mt;mt.NAMES=tx;let Ob=0;class Lr extends Fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ob++}),this.uuid=Jo(),this.name="",this.blending=Rs,this.side=Ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(r.blending=this.blending),this.side!==Ka&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==nh&&(r.blendSrc=this.blendSrc),this.blendDst!==ih&&(r.blendDst=this.blendDst),this.blendEquation!==Tr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==m0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const f=[];for(const d in c){const m=c[d];delete m.metadata,f.push(m)}return f}if(i){const c=l(e.textures),f=l(e.images);c.length>0&&(r.textures=c),f.length>0&&(r.images=f)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class nx extends Lr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=B_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rn=new re,Ec=new Rt;class Ui{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=p0,this.updateRanges=[],this.gpuType=ca,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Ec.fromBufferAttribute(this,i),Ec.applyMatrix3(e),this.setXY(i,Ec.x,Ec.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)rn.fromBufferAttribute(this,i),rn.applyMatrix3(e),this.setXYZ(i,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)rn.fromBufferAttribute(this,i),rn.applyMatrix4(e),this.setXYZ(i,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)rn.fromBufferAttribute(this,i),rn.applyNormalMatrix(e),this.setXYZ(i,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)rn.fromBufferAttribute(this,i),rn.transformDirection(e),this.setXYZ(i,rn.x,rn.y,rn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=zo(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=In(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=zo(i,this.array)),i}setX(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=zo(i,this.array)),i}setY(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=zo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=zo(i,this.array)),i}setW(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=In(i,this.array),r=In(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=In(i,this.array),r=In(r,this.array),l=In(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=In(i,this.array),r=In(r,this.array),l=In(l,this.array),c=In(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==p0&&(e.usage=this.usage),e}}class ix extends Ui{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class ax extends Ui{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Cn extends Ui{constructor(e,i,r){super(new Float32Array(e),i,r)}}let Pb=0;const li=new Xt,Vd=new mn,Ms=new re,Qn=new el,Ho=new el,hn=new re;class di extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=Jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Q_(e)?ax:ix)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new lt().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,i,r){return li.makeTranslation(e,i,r),this.applyMatrix4(li),this}scale(e,i,r){return li.makeScale(e,i,r),this.applyMatrix4(li),this}lookAt(e){return Vd.lookAt(e),Vd.updateMatrix(),this.applyMatrix4(Vd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const f=e[l];r.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Cn(r,3))}else{for(let r=0,l=i.count;r<l;r++){const c=e[r];i.setXYZ(r,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new el);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];Qn.setFromBufferAttribute(c),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){const r=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),i)for(let c=0,f=i.length;c<f;c++){const d=i[c];Ho.setFromBufferAttribute(d),this.morphTargetsRelative?(hn.addVectors(Qn.min,Ho.min),Qn.expandByPoint(hn),hn.addVectors(Qn.max,Ho.max),Qn.expandByPoint(hn)):(Qn.expandByPoint(Ho.min),Qn.expandByPoint(Ho.max))}Qn.getCenter(r);let l=0;for(let c=0,f=e.count;c<f;c++)hn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(hn));if(i)for(let c=0,f=i.length;c<f;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)hn.fromBufferAttribute(d,p),m&&(Ms.fromBufferAttribute(e,p),hn.add(Ms)),l=Math.max(l,r.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ui(new Float32Array(4*r.count),4));const f=this.getAttribute("tangent"),d=[],m=[];for(let j=0;j<r.count;j++)d[j]=new re,m[j]=new re;const p=new re,v=new re,_=new re,y=new Rt,E=new Rt,b=new Rt,T=new re,M=new re;function x(j,D,C){p.fromBufferAttribute(r,j),v.fromBufferAttribute(r,D),_.fromBufferAttribute(r,C),y.fromBufferAttribute(c,j),E.fromBufferAttribute(c,D),b.fromBufferAttribute(c,C),v.sub(p),_.sub(p),E.sub(y),b.sub(y);const H=1/(E.x*b.y-b.x*E.y);isFinite(H)&&(T.copy(v).multiplyScalar(b.y).addScaledVector(_,-E.y).multiplyScalar(H),M.copy(_).multiplyScalar(E.x).addScaledVector(v,-b.x).multiplyScalar(H),d[j].add(T),d[D].add(T),d[C].add(T),m[j].add(M),m[D].add(M),m[C].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let j=0,D=U.length;j<D;++j){const C=U[j],H=C.start,se=C.count;for(let te=H,ue=H+se;te<ue;te+=3)x(e.getX(te+0),e.getX(te+1),e.getX(te+2))}const L=new re,N=new re,G=new re,F=new re;function P(j){G.fromBufferAttribute(l,j),F.copy(G);const D=d[j];L.copy(D),L.sub(G.multiplyScalar(G.dot(D))).normalize(),N.crossVectors(F,D);const H=N.dot(m[j])<0?-1:1;f.setXYZW(j,L.x,L.y,L.z,H)}for(let j=0,D=U.length;j<D;++j){const C=U[j],H=C.start,se=C.count;for(let te=H,ue=H+se;te<ue;te+=3)P(e.getX(te+0)),P(e.getX(te+1)),P(e.getX(te+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ui(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,E=r.count;y<E;y++)r.setXYZ(y,0,0,0);const l=new re,c=new re,f=new re,d=new re,m=new re,p=new re,v=new re,_=new re;if(e)for(let y=0,E=e.count;y<E;y+=3){const b=e.getX(y+0),T=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,M),v.subVectors(f,c),_.subVectors(l,c),v.cross(_),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,T),p.fromBufferAttribute(r,M),d.add(v),m.add(v),p.add(v),r.setXYZ(b,d.x,d.y,d.z),r.setXYZ(T,m.x,m.y,m.z),r.setXYZ(M,p.x,p.y,p.z)}else for(let y=0,E=i.count;y<E;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),f.fromBufferAttribute(i,y+2),v.subVectors(f,c),_.subVectors(l,c),v.cross(_),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)hn.fromBufferAttribute(e,i),hn.normalize(),e.setXYZ(i,hn.x,hn.y,hn.z)}toNonIndexed(){function e(d,m){const p=d.array,v=d.itemSize,_=d.normalized,y=new p.constructor(m.length*v);let E=0,b=0;for(let T=0,M=m.length;T<M;T++){d.isInterleavedBufferAttribute?E=m[T]*d.data.stride+d.offset:E=m[T]*v;for(let x=0;x<v;x++)y[b++]=p[E++]}return new Ui(y,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new di,r=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=e(m,r);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let v=0,_=p.length;v<_;v++){const y=p[v],E=e(y,r);m.push(E)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let d=0,m=f.length;d<m;d++){const p=f[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let _=0,y=p.length;_<y;_++){const E=p[_];v.push(E.toJSON(e.data))}v.length>0&&(l[m]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const c=e.morphAttributes;for(const p in c){const v=[],_=c[p];for(let y=0,E=_.length;y<E;y++)v.push(_[y].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let p=0,v=f.length;p<v;p++){const _=f[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const L0=new Xt,_r=new om,bc=new tl,U0=new re,Tc=new re,Ac=new re,Rc=new re,jd=new re,Cc=new re,O0=new re,wc=new re;class Hn extends mn{constructor(e=new di,i=new nx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,f=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){Cc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const v=d[m],_=c[m];v!==0&&(jd.fromBufferAttribute(_,e),f?Cc.addScaledVector(jd,v):Cc.addScaledVector(jd.sub(i),v))}i.add(Cc)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),bc.copy(r.boundingSphere),bc.applyMatrix4(c),_r.copy(e.ray).recast(e.near),!(bc.containsPoint(_r.origin)===!1&&(_r.intersectSphere(bc,U0)===null||_r.origin.distanceToSquared(U0)>(e.far-e.near)**2))&&(L0.copy(c).invert(),_r.copy(e.ray).applyMatrix4(L0),!(r.boundingBox!==null&&_r.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,_r)))}_computeIntersections(e,i,r){let l;const c=this.geometry,f=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,_=c.attributes.normal,y=c.groups,E=c.drawRange;if(d!==null)if(Array.isArray(f))for(let b=0,T=y.length;b<T;b++){const M=y[b],x=f[M.materialIndex],U=Math.max(M.start,E.start),L=Math.min(d.count,Math.min(M.start+M.count,E.start+E.count));for(let N=U,G=L;N<G;N+=3){const F=d.getX(N),P=d.getX(N+1),j=d.getX(N+2);l=Nc(this,x,e,r,p,v,_,F,P,j),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),T=Math.min(d.count,E.start+E.count);for(let M=b,x=T;M<x;M+=3){const U=d.getX(M),L=d.getX(M+1),N=d.getX(M+2);l=Nc(this,f,e,r,p,v,_,U,L,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(f))for(let b=0,T=y.length;b<T;b++){const M=y[b],x=f[M.materialIndex],U=Math.max(M.start,E.start),L=Math.min(m.count,Math.min(M.start+M.count,E.start+E.count));for(let N=U,G=L;N<G;N+=3){const F=N,P=N+1,j=N+2;l=Nc(this,x,e,r,p,v,_,F,P,j),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),T=Math.min(m.count,E.start+E.count);for(let M=b,x=T;M<x;M+=3){const U=M,L=M+1,N=M+2;l=Nc(this,f,e,r,p,v,_,U,L,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function zb(s,e,i,r,l,c,f,d){let m;if(e.side===Gn?m=r.intersectTriangle(f,c,l,!0,d):m=r.intersectTriangle(l,c,f,e.side===Ka,d),m===null)return null;wc.copy(d),wc.applyMatrix4(s.matrixWorld);const p=i.ray.origin.distanceTo(wc);return p<i.near||p>i.far?null:{distance:p,point:wc.clone(),object:s}}function Nc(s,e,i,r,l,c,f,d,m,p){s.getVertexPosition(d,Tc),s.getVertexPosition(m,Ac),s.getVertexPosition(p,Rc);const v=zb(s,e,i,r,Tc,Ac,Rc,O0);if(v){const _=new re;Mi.getBarycoord(O0,Tc,Ac,Rc,_),l&&(v.uv=Mi.getInterpolatedAttribute(l,d,m,p,_,new Rt)),c&&(v.uv1=Mi.getInterpolatedAttribute(c,d,m,p,_,new Rt)),f&&(v.normal=Mi.getInterpolatedAttribute(f,d,m,p,_,new re),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:m,c:p,normal:new re,materialIndex:0};Mi.getNormal(Tc,Ac,Rc,y.normal),v.face=y,v.barycoord=_}return v}class Za extends di{constructor(e=1,i=1,r=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:f};const d=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const m=[],p=[],v=[],_=[];let y=0,E=0;b("z","y","x",-1,-1,r,i,e,f,c,0),b("z","y","x",1,-1,r,i,-e,f,c,1),b("x","z","y",1,1,e,r,i,l,f,2),b("x","z","y",1,-1,e,r,-i,l,f,3),b("x","y","z",1,-1,e,i,r,l,c,4),b("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new Cn(p,3)),this.setAttribute("normal",new Cn(v,3)),this.setAttribute("uv",new Cn(_,2));function b(T,M,x,U,L,N,G,F,P,j,D){const C=N/P,H=G/j,se=N/2,te=G/2,ue=F/2,he=P+1,B=j+1;let Q=0,K=0;const Me=new re;for(let Te=0;Te<B;Te++){const z=Te*H-te;for(let ne=0;ne<he;ne++){const ye=ne*C-se;Me[T]=ye*U,Me[M]=z*L,Me[x]=ue,p.push(Me.x,Me.y,Me.z),Me[T]=0,Me[M]=0,Me[x]=F>0?1:-1,v.push(Me.x,Me.y,Me.z),_.push(ne/P),_.push(1-Te/j),Q+=1}}for(let Te=0;Te<j;Te++)for(let z=0;z<P;z++){const ne=y+z+he*Te,ye=y+z+he*(Te+1),Y=y+(z+1)+he*(Te+1),de=y+(z+1)+he*Te;m.push(ne,ye,de),m.push(ye,Y,de),K+=6}d.addGroup(E,K,D),E+=K,y+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Za(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ps(s){const e={};for(const i in s){e[i]={};for(const r in s[i]){const l=s[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Nn(s){const e={};for(let i=0;i<s.length;i++){const r=Ps(s[i]);for(const l in r)e[l]=r[l]}return e}function Bb(s){const e=[];for(let i=0;i<s.length;i++)e.push(s[i].clone());return e}function rx(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const Ib={clone:Ps,merge:Nn};var Fb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qa extends Lr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fb,this.fragmentShader=Hb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=Bb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class sx extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ua}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wa=new re,P0=new Rt,z0=new Rt;class ui extends sx{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Gh*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ed*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gh*2*Math.atan(Math.tan(Ed*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){Wa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wa.x,Wa.y).multiplyScalar(-e/Wa.z),Wa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Wa.x,Wa.y).multiplyScalar(-e/Wa.z)}getViewSize(e,i){return this.getViewBounds(e,P0,z0),i.subVectors(z0,P0)}setViewOffset(e,i,r,l,c,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ed*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,p=f.fullHeight;c+=f.offsetX*l/m,i-=f.offsetY*r/p,l*=f.width/m,r*=f.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Es=-90,bs=1;class Gb extends mn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ui(Es,bs,e,i);l.layers=this.layers,this.add(l);const c=new ui(Es,bs,e,i);c.layers=this.layers,this.add(c);const f=new ui(Es,bs,e,i);f.layers=this.layers,this.add(f);const d=new ui(Es,bs,e,i);d.layers=this.layers,this.add(d);const m=new ui(Es,bs,e,i);m.layers=this.layers,this.add(m);const p=new ui(Es,bs,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,f,d,m]=i;for(const p of i)this.remove(p);if(e===ua)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Zc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,f,d,m,p,v]=this.children,_=e.getRenderTarget(),y=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,c),e.setRenderTarget(r,1,l),e.render(i,f),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,m),e.setRenderTarget(r,4,l),e.render(i,p),r.texture.generateMipmaps=T,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(_,y,E),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class ox extends Vn{constructor(e,i,r,l,c,f,d,m,p,v){e=e!==void 0?e:[],i=i!==void 0?i:Ds,super(e,i,r,l,c,f,d,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vb extends Dr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new ox(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Li}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Za(5,5,5),c=new Qa({name:"CubemapFromEquirect",uniforms:Ps(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Gn,blending:qa});c.uniforms.tEquirect.value=i;const f=new Hn(l,c),d=i.minFilter;return i.minFilter===wr&&(i.minFilter=Li),new Gb(1,10,this).update(e,f),i.minFilter=d,f.geometry.dispose(),f.material.dispose(),this}clear(e,i,r,l){const c=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,r,l);e.setRenderTarget(c)}}const kd=new re,jb=new re,kb=new lt;class Er{constructor(e=new re(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=kd.subVectors(r,i).cross(jb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(kd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||kb.getNormalMatrix(e),l=this.coplanarPoint(kd).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xr=new tl,Dc=new re;class lm{constructor(e=new Er,i=new Er,r=new Er,l=new Er,c=new Er,f=new Er){this.planes=[e,i,r,l,c,f]}set(e,i,r,l,c,f){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(f),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=ua){const r=this.planes,l=e.elements,c=l[0],f=l[1],d=l[2],m=l[3],p=l[4],v=l[5],_=l[6],y=l[7],E=l[8],b=l[9],T=l[10],M=l[11],x=l[12],U=l[13],L=l[14],N=l[15];if(r[0].setComponents(m-c,y-p,M-E,N-x).normalize(),r[1].setComponents(m+c,y+p,M+E,N+x).normalize(),r[2].setComponents(m+f,y+v,M+b,N+U).normalize(),r[3].setComponents(m-f,y-v,M-b,N-U).normalize(),r[4].setComponents(m-d,y-_,M-T,N-L).normalize(),i===ua)r[5].setComponents(m+d,y+_,M+T,N+L).normalize();else if(i===Zc)r[5].setComponents(d,_,T,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),xr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){return xr.center.set(0,0,0),xr.radius=.7071067811865476,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Dc.x=l.normal.x>0?e.max.x:e.min.x,Dc.y=l.normal.y>0?e.max.y:e.min.y,Dc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function lx(){let s=null,e=!1,i=null,r=null;function l(c,f){i(c,f),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){s=c}}}function Wb(s){const e=new WeakMap;function i(d,m){const p=d.array,v=d.usage,_=p.byteLength,y=s.createBuffer();s.bindBuffer(m,y),s.bufferData(m,p,v),d.onUploadCallback();let E;if(p instanceof Float32Array)E=s.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?E=s.HALF_FLOAT:E=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=s.SHORT;else if(p instanceof Uint32Array)E=s.UNSIGNED_INT;else if(p instanceof Int32Array)E=s.INT;else if(p instanceof Int8Array)E=s.BYTE;else if(p instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function r(d,m,p){const v=m.array,_=m.updateRanges;if(s.bindBuffer(p,d),_.length===0)s.bufferSubData(p,0,v);else{_.sort((E,b)=>E.start-b.start);let y=0;for(let E=1;E<_.length;E++){const b=_[y],T=_[E];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++y,_[y]=T)}_.length=y+1;for(let E=0,b=_.length;E<b;E++){const T=_[E];s.bufferSubData(p,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(s.deleteBuffer(m.buffer),e.delete(d))}function f(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,m),p.version=d.version}}return{get:l,remove:c,update:f}}class nl extends di{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,f=i/2,d=Math.floor(r),m=Math.floor(l),p=d+1,v=m+1,_=e/d,y=i/m,E=[],b=[],T=[],M=[];for(let x=0;x<v;x++){const U=x*y-f;for(let L=0;L<p;L++){const N=L*_-c;b.push(N,-U,0),T.push(0,0,1),M.push(L/d),M.push(1-x/m)}}for(let x=0;x<m;x++)for(let U=0;U<d;U++){const L=U+p*x,N=U+p*(x+1),G=U+1+p*(x+1),F=U+1+p*x;E.push(L,N,F),E.push(N,G,F)}this.setIndex(E),this.setAttribute("position",new Cn(b,3)),this.setAttribute("normal",new Cn(T,3)),this.setAttribute("uv",new Cn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.width,e.height,e.widthSegments,e.heightSegments)}}var Xb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qb=`#ifdef USE_ALPHAHASH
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
#endif`,Yb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jb=`#ifdef USE_AOMAP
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
#endif`,$b=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r1=`#ifdef USE_IRIDESCENCE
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
#endif`,s1=`#ifdef USE_BUMPMAP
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
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,p1=`#define PI 3.141592653589793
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
} // validated`,g1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v1=`vec3 transformedNormal = objectNormal;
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
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U1=`#ifdef USE_GRADIENTMAP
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
}`,O1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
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
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,F1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j1=`PhysicalMaterial material;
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
#endif`,k1=`struct PhysicalMaterial {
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
}`,W1=`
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
#endif`,X1=`#if defined( RE_IndirectDiffuse )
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
#endif`,q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tT=`#if defined( USE_POINTS_UV )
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
#endif`,nT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oT=`#ifdef USE_MORPHTARGETS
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
#endif`,lT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mT=`#ifdef USE_NORMALMAP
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
#endif`,pT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_T=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ST=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ET=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NT=`float getShadowMask() {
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
}`,DT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LT=`#ifdef USE_SKINNING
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
#endif`,UT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OT=`#ifdef USE_SKINNING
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
#endif`,PT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,FT=`#ifdef USE_TRANSMISSION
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
#endif`,HT=`#ifdef USE_TRANSMISSION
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
#endif`,GT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const WT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XT=`uniform sampler2D t2D;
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
}`,qT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YT=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ZT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QT=`#include <common>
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
}`,JT=`#if DEPTH_PACKING == 3200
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
}`,$T=`#define DISTANCE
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
}`,eA=`#define DISTANCE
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
}`,tA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iA=`uniform float scale;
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
}`,aA=`uniform vec3 diffuse;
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
}`,rA=`#include <common>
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
}`,sA=`uniform vec3 diffuse;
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
}`,oA=`#define LAMBERT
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
}`,lA=`#define LAMBERT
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
}`,cA=`#define MATCAP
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
}`,uA=`#define MATCAP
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
}`,fA=`#define NORMAL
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
}`,dA=`#define NORMAL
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
}`,hA=`#define PHONG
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
}`,mA=`#define PHONG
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
}`,pA=`#define STANDARD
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
}`,gA=`#define STANDARD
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
}`,vA=`#define TOON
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
}`,_A=`#define TOON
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
}`,xA=`uniform float size;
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
}`,yA=`uniform vec3 diffuse;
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
}`,SA=`#include <common>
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
}`,MA=`uniform vec3 color;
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
}`,EA=`uniform float rotation;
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
}`,bA=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Xb,alphahash_pars_fragment:qb,alphamap_fragment:Yb,alphamap_pars_fragment:Zb,alphatest_fragment:Kb,alphatest_pars_fragment:Qb,aomap_fragment:Jb,aomap_pars_fragment:$b,batching_pars_vertex:e1,batching_vertex:t1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:a1,iridescence_fragment:r1,bumpmap_pars_fragment:s1,clipping_planes_fragment:o1,clipping_planes_pars_fragment:l1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:u1,color_fragment:f1,color_pars_fragment:d1,color_pars_vertex:h1,color_vertex:m1,common:p1,cube_uv_reflection_fragment:g1,defaultnormal_vertex:v1,displacementmap_pars_vertex:_1,displacementmap_vertex:x1,emissivemap_fragment:y1,emissivemap_pars_fragment:S1,colorspace_fragment:M1,colorspace_pars_fragment:E1,envmap_fragment:b1,envmap_common_pars_fragment:T1,envmap_pars_fragment:A1,envmap_pars_vertex:R1,envmap_physical_pars_fragment:I1,envmap_vertex:C1,fog_vertex:w1,fog_pars_vertex:N1,fog_fragment:D1,fog_pars_fragment:L1,gradientmap_pars_fragment:U1,lightmap_pars_fragment:O1,lights_lambert_fragment:P1,lights_lambert_pars_fragment:z1,lights_pars_begin:B1,lights_toon_fragment:F1,lights_toon_pars_fragment:H1,lights_phong_fragment:G1,lights_phong_pars_fragment:V1,lights_physical_fragment:j1,lights_physical_pars_fragment:k1,lights_fragment_begin:W1,lights_fragment_maps:X1,lights_fragment_end:q1,logdepthbuf_fragment:Y1,logdepthbuf_pars_fragment:Z1,logdepthbuf_pars_vertex:K1,logdepthbuf_vertex:Q1,map_fragment:J1,map_pars_fragment:$1,map_particle_fragment:eT,map_particle_pars_fragment:tT,metalnessmap_fragment:nT,metalnessmap_pars_fragment:iT,morphinstance_vertex:aT,morphcolor_vertex:rT,morphnormal_vertex:sT,morphtarget_pars_vertex:oT,morphtarget_vertex:lT,normal_fragment_begin:cT,normal_fragment_maps:uT,normal_pars_fragment:fT,normal_pars_vertex:dT,normal_vertex:hT,normalmap_pars_fragment:mT,clearcoat_normal_fragment_begin:pT,clearcoat_normal_fragment_maps:gT,clearcoat_pars_fragment:vT,iridescence_pars_fragment:_T,opaque_fragment:xT,packing:yT,premultiplied_alpha_fragment:ST,project_vertex:MT,dithering_fragment:ET,dithering_pars_fragment:bT,roughnessmap_fragment:TT,roughnessmap_pars_fragment:AT,shadowmap_pars_fragment:RT,shadowmap_pars_vertex:CT,shadowmap_vertex:wT,shadowmask_pars_fragment:NT,skinbase_vertex:DT,skinning_pars_vertex:LT,skinning_vertex:UT,skinnormal_vertex:OT,specularmap_fragment:PT,specularmap_pars_fragment:zT,tonemapping_fragment:BT,tonemapping_pars_fragment:IT,transmission_fragment:FT,transmission_pars_fragment:HT,uv_pars_fragment:GT,uv_pars_vertex:VT,uv_vertex:jT,worldpos_vertex:kT,background_vert:WT,background_frag:XT,backgroundCube_vert:qT,backgroundCube_frag:YT,cube_vert:ZT,cube_frag:KT,depth_vert:QT,depth_frag:JT,distanceRGBA_vert:$T,distanceRGBA_frag:eA,equirect_vert:tA,equirect_frag:nA,linedashed_vert:iA,linedashed_frag:aA,meshbasic_vert:rA,meshbasic_frag:sA,meshlambert_vert:oA,meshlambert_frag:lA,meshmatcap_vert:cA,meshmatcap_frag:uA,meshnormal_vert:fA,meshnormal_frag:dA,meshphong_vert:hA,meshphong_frag:mA,meshphysical_vert:pA,meshphysical_frag:gA,meshtoon_vert:vA,meshtoon_frag:_A,points_vert:xA,points_frag:yA,shadow_vert:SA,shadow_frag:MA,sprite_vert:EA,sprite_frag:bA},Oe={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Di={basic:{uniforms:Nn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Nn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new mt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Nn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Nn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Nn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new mt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Nn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Nn([Oe.points,Oe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Nn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Nn([Oe.common,Oe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Nn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Nn([Oe.sprite,Oe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Nn([Oe.common,Oe.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Nn([Oe.lights,Oe.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Di.physical={uniforms:Nn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Lc={r:0,b:0,g:0},yr=new Pi,TA=new Xt;function AA(s,e,i,r,l,c,f){const d=new mt(0);let m=c===!0?0:1,p,v,_=null,y=0,E=null;function b(U){let L=U.isScene===!0?U.background:null;return L&&L.isTexture&&(L=(U.backgroundBlurriness>0?i:e).get(L)),L}function T(U){let L=!1;const N=b(U);N===null?x(d,m):N&&N.isColor&&(x(N,1),L=!0);const G=s.xr.getEnvironmentBlendMode();G==="additive"?r.buffers.color.setClear(0,0,0,1,f):G==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,f),(s.autoClear||L)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(U,L){const N=b(L);N&&(N.isCubeTexture||N.mapping===nu)?(v===void 0&&(v=new Hn(new Za(1,1,1),new Qa({name:"BackgroundCubeMaterial",uniforms:Ps(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(G,F,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),yr.copy(L.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),v.material.uniforms.envMap.value=N,v.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(TA.makeRotationFromEuler(yr)),v.material.toneMapped=Et.getTransfer(N.colorSpace)!==Ft,(_!==N||y!==N.version||E!==s.toneMapping)&&(v.material.needsUpdate=!0,_=N,y=N.version,E=s.toneMapping),v.layers.enableAll(),U.unshift(v,v.geometry,v.material,0,0,null)):N&&N.isTexture&&(p===void 0&&(p=new Hn(new nl(2,2),new Qa({name:"BackgroundMaterial",uniforms:Ps(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ka,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=N,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.toneMapped=Et.getTransfer(N.colorSpace)!==Ft,N.matrixAutoUpdate===!0&&N.updateMatrix(),p.material.uniforms.uvTransform.value.copy(N.matrix),(_!==N||y!==N.version||E!==s.toneMapping)&&(p.material.needsUpdate=!0,_=N,y=N.version,E=s.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null))}function x(U,L){U.getRGB(Lc,rx(s)),r.buffers.color.setClear(Lc.r,Lc.g,Lc.b,L,f)}return{getClearColor:function(){return d},setClearColor:function(U,L=1){d.set(U),m=L,x(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(U){m=U,x(d,m)},render:T,addToRenderList:M}}function RA(s,e){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=y(null);let c=l,f=!1;function d(C,H,se,te,ue){let he=!1;const B=_(te,se,H);c!==B&&(c=B,p(c.object)),he=E(C,te,se,ue),he&&b(C,te,se,ue),ue!==null&&e.update(ue,s.ELEMENT_ARRAY_BUFFER),(he||f)&&(f=!1,N(C,H,se,te),ue!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ue).buffer))}function m(){return s.createVertexArray()}function p(C){return s.bindVertexArray(C)}function v(C){return s.deleteVertexArray(C)}function _(C,H,se){const te=se.wireframe===!0;let ue=r[C.id];ue===void 0&&(ue={},r[C.id]=ue);let he=ue[H.id];he===void 0&&(he={},ue[H.id]=he);let B=he[te];return B===void 0&&(B=y(m()),he[te]=B),B}function y(C){const H=[],se=[],te=[];for(let ue=0;ue<i;ue++)H[ue]=0,se[ue]=0,te[ue]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:se,attributeDivisors:te,object:C,attributes:{},index:null}}function E(C,H,se,te){const ue=c.attributes,he=H.attributes;let B=0;const Q=se.getAttributes();for(const K in Q)if(Q[K].location>=0){const Te=ue[K];let z=he[K];if(z===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),Te===void 0||Te.attribute!==z||z&&Te.data!==z.data)return!0;B++}return c.attributesNum!==B||c.index!==te}function b(C,H,se,te){const ue={},he=H.attributes;let B=0;const Q=se.getAttributes();for(const K in Q)if(Q[K].location>=0){let Te=he[K];Te===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Te=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Te=C.instanceColor));const z={};z.attribute=Te,Te&&Te.data&&(z.data=Te.data),ue[K]=z,B++}c.attributes=ue,c.attributesNum=B,c.index=te}function T(){const C=c.newAttributes;for(let H=0,se=C.length;H<se;H++)C[H]=0}function M(C){x(C,0)}function x(C,H){const se=c.newAttributes,te=c.enabledAttributes,ue=c.attributeDivisors;se[C]=1,te[C]===0&&(s.enableVertexAttribArray(C),te[C]=1),ue[C]!==H&&(s.vertexAttribDivisor(C,H),ue[C]=H)}function U(){const C=c.newAttributes,H=c.enabledAttributes;for(let se=0,te=H.length;se<te;se++)H[se]!==C[se]&&(s.disableVertexAttribArray(se),H[se]=0)}function L(C,H,se,te,ue,he,B){B===!0?s.vertexAttribIPointer(C,H,se,ue,he):s.vertexAttribPointer(C,H,se,te,ue,he)}function N(C,H,se,te){T();const ue=te.attributes,he=se.getAttributes(),B=H.defaultAttributeValues;for(const Q in he){const K=he[Q];if(K.location>=0){let Me=ue[Q];if(Me===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Me=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Me=C.instanceColor)),Me!==void 0){const Te=Me.normalized,z=Me.itemSize,ne=e.get(Me);if(ne===void 0)continue;const ye=ne.buffer,Y=ne.type,de=ne.bytesPerElement,Ee=Y===s.INT||Y===s.UNSIGNED_INT||Me.gpuType===tm;if(Me.isInterleavedBufferAttribute){const Se=Me.data,Ge=Se.stride,He=Me.offset;if(Se.isInstancedInterleavedBuffer){for(let it=0;it<K.locationSize;it++)x(K.location+it,Se.meshPerAttribute);C.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let it=0;it<K.locationSize;it++)M(K.location+it);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let it=0;it<K.locationSize;it++)L(K.location+it,z/K.locationSize,Y,Te,Ge*de,(He+z/K.locationSize*it)*de,Ee)}else{if(Me.isInstancedBufferAttribute){for(let Se=0;Se<K.locationSize;Se++)x(K.location+Se,Me.meshPerAttribute);C.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Se=0;Se<K.locationSize;Se++)M(K.location+Se);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let Se=0;Se<K.locationSize;Se++)L(K.location+Se,z/K.locationSize,Y,Te,z*de,z/K.locationSize*Se*de,Ee)}}else if(B!==void 0){const Te=B[Q];if(Te!==void 0)switch(Te.length){case 2:s.vertexAttrib2fv(K.location,Te);break;case 3:s.vertexAttrib3fv(K.location,Te);break;case 4:s.vertexAttrib4fv(K.location,Te);break;default:s.vertexAttrib1fv(K.location,Te)}}}}U()}function G(){j();for(const C in r){const H=r[C];for(const se in H){const te=H[se];for(const ue in te)v(te[ue].object),delete te[ue];delete H[se]}delete r[C]}}function F(C){if(r[C.id]===void 0)return;const H=r[C.id];for(const se in H){const te=H[se];for(const ue in te)v(te[ue].object),delete te[ue];delete H[se]}delete r[C.id]}function P(C){for(const H in r){const se=r[H];if(se[C.id]===void 0)continue;const te=se[C.id];for(const ue in te)v(te[ue].object),delete te[ue];delete se[C.id]}}function j(){D(),f=!0,c!==l&&(c=l,p(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:j,resetDefaultState:D,dispose:G,releaseStatesOfGeometry:F,releaseStatesOfProgram:P,initAttributes:T,enableAttribute:M,disableUnusedAttributes:U}}function CA(s,e,i){let r;function l(p){r=p}function c(p,v){s.drawArrays(r,p,v),i.update(v,r,1)}function f(p,v,_){_!==0&&(s.drawArraysInstanced(r,p,v,_),i.update(v,r,_))}function d(p,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,v,0,_);let E=0;for(let b=0;b<_;b++)E+=v[b];i.update(E,r,1)}function m(p,v,_,y){if(_===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let b=0;b<p.length;b++)f(p[b],v[b],y[b]);else{E.multiDrawArraysInstancedWEBGL(r,p,0,v,0,y,0,_);let b=0;for(let T=0;T<_;T++)b+=v[T]*y[T];i.update(b,r,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function wA(s,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(P){return!(P!==Ei&&r.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const j=P===Qo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==ha&&r.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ca&&!j)}function m(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),U=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),N=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),G=b>0,F=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reverseDepthBuffer:y,maxTextures:E,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:N,vertexTextures:G,maxSamples:F}}function NA(s){const e=this;let i=null,r=0,l=!1,c=!1;const f=new Er,d=new lt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const E=_.length!==0||y||r!==0||l;return l=y,r=_.length,E},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,y){i=v(_,y,0)},this.setState=function(_,y,E){const b=_.clippingPlanes,T=_.clipIntersection,M=_.clipShadows,x=s.get(_);if(!l||b===null||b.length===0||c&&!M)c?v(null):p();else{const U=c?0:r,L=U*4;let N=x.clippingState||null;m.value=N,N=v(b,y,L,E);for(let G=0;G!==L;++G)N[G]=i[G];x.clippingState=N,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=U}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(_,y,E,b){const T=_!==null?_.length:0;let M=null;if(T!==0){if(M=m.value,b!==!0||M===null){const x=E+T*4,U=y.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<x)&&(M=new Float32Array(x));for(let L=0,N=E;L!==T;++L,N+=4)f.copy(_[L]).applyMatrix4(U,d),f.normal.toArray(M,N),M[N+3]=f.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function DA(s){let e=new WeakMap;function i(f,d){return d===fh?f.mapping=Ds:d===dh&&(f.mapping=Ls),f}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===fh||d===dh)if(e.has(f)){const m=e.get(f).texture;return i(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const p=new Vb(m.height);return p.fromEquirectangularTexture(s,f),e.set(f,p),f.addEventListener("dispose",l),i(p.texture,f.mapping)}else return null}}return f}function l(f){const d=f.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}class cx extends sx{constructor(e=-1,i=1,r=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,f=r+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,f=c+p*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,f,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const As=4,B0=[.125,.215,.35,.446,.526,.582],Ar=20,Wd=new cx,I0=new mt;let Xd=null,qd=0,Yd=0,Zd=!1;const br=(1+Math.sqrt(5))/2,Ts=1/br,F0=[new re(-br,Ts,0),new re(br,Ts,0),new re(-Ts,0,br),new re(Ts,0,br),new re(0,br,-Ts),new re(0,br,Ts),new re(-1,1,-1),new re(1,1,-1),new re(-1,1,1),new re(1,1,1)];class H0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100){Xd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,r,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xd,qd,Yd),this._renderer.xr.enabled=Zd,e.scissorTest=!1,Uc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Ds||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:Qo,format:Ei,colorSpace:Is,depthBuffer:!1},l=G0(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=G0(e,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LA(c)),this._blurMaterial=UA(c,e,i)}return l}_compileMaterial(e){const i=new Hn(this._lodPlanes[0],e);this._renderer.compile(i,Wd)}_sceneToCubeUV(e,i,r,l){const d=new ui(90,1,i,r),m=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,y=v.toneMapping;v.getClearColor(I0),v.toneMapping=Ya,v.autoClear=!1;const E=new nx({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),b=new Hn(new Za,E);let T=!1;const M=e.background;M?M.isColor&&(E.color.copy(M),e.background=null,T=!0):(E.color.copy(I0),T=!0);for(let x=0;x<6;x++){const U=x%3;U===0?(d.up.set(0,m[x],0),d.lookAt(p[x],0,0)):U===1?(d.up.set(0,0,m[x]),d.lookAt(0,p[x],0)):(d.up.set(0,m[x],0),d.lookAt(0,0,p[x]));const L=this._cubeSize;Uc(l,U*L,x>2?L:0,L,L),v.setRenderTarget(l),T&&v.render(b,d),v.render(e,d)}b.geometry.dispose(),b.material.dispose(),v.toneMapping=y,v.autoClear=_,e.background=M}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===Ds||e.mapping===Ls;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=j0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=V0());const c=l?this._cubemapMaterial:this._equirectMaterial,f=new Hn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const m=this._cubeSize;Uc(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(f,Wd)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=F0[(l-c-1)%F0.length];this._blur(e,c-1,c,f,d)}i.autoClear=r}_blur(e,i,r,l,c){const f=this._pingPongRenderTarget;this._halfBlur(e,f,i,r,l,"latitudinal",c),this._halfBlur(f,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,f,d){const m=this._renderer,p=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new Hn(this._lodPlanes[l],p),y=p.uniforms,E=this._sizeLods[r]-1,b=isFinite(c)?Math.PI/(2*E):2*Math.PI/(2*Ar-1),T=c/b,M=isFinite(c)?1+Math.floor(v*T):Ar;M>Ar&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Ar}`);const x=[];let U=0;for(let P=0;P<Ar;++P){const j=P/T,D=Math.exp(-j*j/2);x.push(D),P===0?U+=D:P<M&&(U+=2*D)}for(let P=0;P<x.length;P++)x[P]=x[P]/U;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=f==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:L}=this;y.dTheta.value=b,y.mipInt.value=L-r;const N=this._sizeLods[l],G=3*N*(l>L-As?l-L+As:0),F=4*(this._cubeSize-N);Uc(i,G,F,3*N,2*N),m.setRenderTarget(i),m.render(_,Wd)}}function LA(s){const e=[],i=[],r=[];let l=s;const c=s-As+1+B0.length;for(let f=0;f<c;f++){const d=Math.pow(2,l);i.push(d);let m=1/d;f>s-As?m=B0[f-s+As-1]:f===0&&(m=0),r.push(m);const p=1/(d-2),v=-p,_=1+p,y=[v,v,_,v,_,_,v,v,_,_,v,_],E=6,b=6,T=3,M=2,x=1,U=new Float32Array(T*b*E),L=new Float32Array(M*b*E),N=new Float32Array(x*b*E);for(let F=0;F<E;F++){const P=F%3*2/3-1,j=F>2?0:-1,D=[P,j,0,P+2/3,j,0,P+2/3,j+1,0,P,j,0,P+2/3,j+1,0,P,j+1,0];U.set(D,T*b*F),L.set(y,M*b*F);const C=[F,F,F,F,F,F];N.set(C,x*b*F)}const G=new di;G.setAttribute("position",new Ui(U,T)),G.setAttribute("uv",new Ui(L,M)),G.setAttribute("faceIndex",new Ui(N,x)),e.push(G),l>As&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function G0(s,e,i){const r=new Dr(s,e,i);return r.texture.mapping=nu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Uc(s,e,i,r,l){s.viewport.set(e,i,r,l),s.scissor.set(e,i,r,l)}function UA(s,e,i){const r=new Float32Array(Ar),l=new re(0,1,0);return new Qa({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:cm(),fragmentShader:`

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
		`,blending:qa,depthTest:!1,depthWrite:!1})}function V0(){return new Qa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cm(),fragmentShader:`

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
		`,blending:qa,depthTest:!1,depthWrite:!1})}function j0(){return new Qa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qa,depthTest:!1,depthWrite:!1})}function cm(){return`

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
	`}function OA(s){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const m=d.mapping,p=m===fh||m===dh,v=m===Ds||m===Ls;if(p||v){let _=e.get(d);const y=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new H0(s)),_=p?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const E=d.image;return p&&E&&E.height>0||v&&E&&l(E)?(i===null&&(i=new H0(s)),_=p?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",c),_.texture):null}}}return d}function l(d){let m=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function f(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function PA(s){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&jo("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function zA(s,e,i,r){const l={},c=new WeakMap;function f(_){const y=_.target;y.index!==null&&e.remove(y.index);for(const b in y.attributes)e.remove(y.attributes[b]);for(const b in y.morphAttributes){const T=y.morphAttributes[b];for(let M=0,x=T.length;M<x;M++)e.remove(T[M])}y.removeEventListener("dispose",f),delete l[y.id];const E=c.get(y);E&&(e.remove(E),c.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(_,y){return l[y.id]===!0||(y.addEventListener("dispose",f),l[y.id]=!0,i.memory.geometries++),y}function m(_){const y=_.attributes;for(const b in y)e.update(y[b],s.ARRAY_BUFFER);const E=_.morphAttributes;for(const b in E){const T=E[b];for(let M=0,x=T.length;M<x;M++)e.update(T[M],s.ARRAY_BUFFER)}}function p(_){const y=[],E=_.index,b=_.attributes.position;let T=0;if(E!==null){const U=E.array;T=E.version;for(let L=0,N=U.length;L<N;L+=3){const G=U[L+0],F=U[L+1],P=U[L+2];y.push(G,F,F,P,P,G)}}else if(b!==void 0){const U=b.array;T=b.version;for(let L=0,N=U.length/3-1;L<N;L+=3){const G=L+0,F=L+1,P=L+2;y.push(G,F,F,P,P,G)}}else return;const M=new(Q_(y)?ax:ix)(y,1);M.version=T;const x=c.get(_);x&&e.remove(x),c.set(_,M)}function v(_){const y=c.get(_);if(y){const E=_.index;E!==null&&y.version<E.version&&p(_)}else p(_);return c.get(_)}return{get:d,update:m,getWireframeAttribute:v}}function BA(s,e,i){let r;function l(y){r=y}let c,f;function d(y){c=y.type,f=y.bytesPerElement}function m(y,E){s.drawElements(r,E,c,y*f),i.update(E,r,1)}function p(y,E,b){b!==0&&(s.drawElementsInstanced(r,E,c,y*f,b),i.update(E,r,b))}function v(y,E,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,E,0,c,y,0,b);let M=0;for(let x=0;x<b;x++)M+=E[x];i.update(M,r,1)}function _(y,E,b,T){if(b===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)p(y[x]/f,E[x],T[x]);else{M.multiDrawElementsInstancedWEBGL(r,E,0,c,y,0,T,0,b);let x=0;for(let U=0;U<b;U++)x+=E[U]*T[U];i.update(x,r,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function IA(s){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,f,d){switch(i.calls++,f){case s.TRIANGLES:i.triangles+=d*(c/3);break;case s.LINES:i.lines+=d*(c/2);break;case s.LINE_STRIP:i.lines+=d*(c-1);break;case s.LINE_LOOP:i.lines+=d*c;break;case s.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function FA(s,e,i){const r=new WeakMap,l=new Qt;function c(f,d,m){const p=f.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let y=r.get(d);if(y===void 0||y.count!==_){let C=function(){j.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var E=C;y!==void 0&&y.texture.dispose();const b=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let N=0;b===!0&&(N=1),T===!0&&(N=2),M===!0&&(N=3);let G=d.attributes.position.count*N,F=1;G>e.maxTextureSize&&(F=Math.ceil(G/e.maxTextureSize),G=e.maxTextureSize);const P=new Float32Array(G*F*4*_),j=new $_(P,G,F,_);j.type=ca,j.needsUpdate=!0;const D=N*4;for(let H=0;H<_;H++){const se=x[H],te=U[H],ue=L[H],he=G*F*4*H;for(let B=0;B<se.count;B++){const Q=B*D;b===!0&&(l.fromBufferAttribute(se,B),P[he+Q+0]=l.x,P[he+Q+1]=l.y,P[he+Q+2]=l.z,P[he+Q+3]=0),T===!0&&(l.fromBufferAttribute(te,B),P[he+Q+4]=l.x,P[he+Q+5]=l.y,P[he+Q+6]=l.z,P[he+Q+7]=0),M===!0&&(l.fromBufferAttribute(ue,B),P[he+Q+8]=l.x,P[he+Q+9]=l.y,P[he+Q+10]=l.z,P[he+Q+11]=ue.itemSize===4?l.w:1)}}y={count:_,texture:j,size:new Rt(G,F)},r.set(d,y),d.addEventListener("dispose",C)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",f.morphTexture,i);else{let b=0;for(let M=0;M<p.length;M++)b+=p[M];const T=d.morphTargetsRelative?1:1-b;m.getUniforms().setValue(s,"morphTargetBaseInfluence",T),m.getUniforms().setValue(s,"morphTargetInfluences",p)}m.getUniforms().setValue(s,"morphTargetsTexture",y.texture,i),m.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:c}}function HA(s,e,i,r){let l=new WeakMap;function c(m){const p=r.render.frame,v=m.geometry,_=e.get(m,v);if(l.get(_)!==p&&(e.update(_),l.set(_,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,s.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,s.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const y=m.skeleton;l.get(y)!==p&&(y.update(),l.set(y,p))}return _}function f(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:f}}class ux extends Vn{constructor(e,i,r,l,c,f,d,m,p,v=Cs){if(v!==Cs&&v!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===Cs&&(r=Nr),r===void 0&&v===Os&&(r=Us),super(null,l,c,f,d,m,v,r,p),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Ti,this.minFilter=m!==void 0?m:Ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const fx=new Vn,k0=new ux(1,1),dx=new $_,hx=new Ab,mx=new ox,W0=[],X0=[],q0=new Float32Array(16),Y0=new Float32Array(9),Z0=new Float32Array(4);function Hs(s,e,i){const r=s[0];if(r<=0||r>0)return s;const l=e*i;let c=W0[l];if(c===void 0&&(c=new Float32Array(l),W0[l]=c),e!==0){r.toArray(c,0);for(let f=1,d=0;f!==e;++f)d+=i,s[f].toArray(c,d)}return c}function cn(s,e){if(s.length!==e.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==e[i])return!1;return!0}function un(s,e){for(let i=0,r=e.length;i<r;i++)s[i]=e[i]}function au(s,e){let i=X0[e];i===void 0&&(i=new Int32Array(e),X0[e]=i);for(let r=0;r!==e;++r)i[r]=s.allocateTextureUnit();return i}function GA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1f(this.addr,e),i[0]=e)}function VA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(cn(i,e))return;s.uniform2fv(this.addr,e),un(i,e)}}function jA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(cn(i,e))return;s.uniform3fv(this.addr,e),un(i,e)}}function kA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(cn(i,e))return;s.uniform4fv(this.addr,e),un(i,e)}}function WA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(cn(i,e))return;s.uniformMatrix2fv(this.addr,!1,e),un(i,e)}else{if(cn(i,r))return;Z0.set(r),s.uniformMatrix2fv(this.addr,!1,Z0),un(i,r)}}function XA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(cn(i,e))return;s.uniformMatrix3fv(this.addr,!1,e),un(i,e)}else{if(cn(i,r))return;Y0.set(r),s.uniformMatrix3fv(this.addr,!1,Y0),un(i,r)}}function qA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(cn(i,e))return;s.uniformMatrix4fv(this.addr,!1,e),un(i,e)}else{if(cn(i,r))return;q0.set(r),s.uniformMatrix4fv(this.addr,!1,q0),un(i,r)}}function YA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1i(this.addr,e),i[0]=e)}function ZA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(cn(i,e))return;s.uniform2iv(this.addr,e),un(i,e)}}function KA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(cn(i,e))return;s.uniform3iv(this.addr,e),un(i,e)}}function QA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(cn(i,e))return;s.uniform4iv(this.addr,e),un(i,e)}}function JA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1ui(this.addr,e),i[0]=e)}function $A(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(cn(i,e))return;s.uniform2uiv(this.addr,e),un(i,e)}}function eR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(cn(i,e))return;s.uniform3uiv(this.addr,e),un(i,e)}}function tR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(cn(i,e))return;s.uniform4uiv(this.addr,e),un(i,e)}}function nR(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let c;this.type===s.SAMPLER_2D_SHADOW?(k0.compareFunction=K_,c=k0):c=fx,i.setTexture2D(e||c,l)}function iR(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||hx,l)}function aR(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||mx,l)}function rR(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||dx,l)}function sR(s){switch(s){case 5126:return GA;case 35664:return VA;case 35665:return jA;case 35666:return kA;case 35674:return WA;case 35675:return XA;case 35676:return qA;case 5124:case 35670:return YA;case 35667:case 35671:return ZA;case 35668:case 35672:return KA;case 35669:case 35673:return QA;case 5125:return JA;case 36294:return $A;case 36295:return eR;case 36296:return tR;case 35678:case 36198:case 36298:case 36306:case 35682:return nR;case 35679:case 36299:case 36307:return iR;case 35680:case 36300:case 36308:case 36293:return aR;case 36289:case 36303:case 36311:case 36292:return rR}}function oR(s,e){s.uniform1fv(this.addr,e)}function lR(s,e){const i=Hs(e,this.size,2);s.uniform2fv(this.addr,i)}function cR(s,e){const i=Hs(e,this.size,3);s.uniform3fv(this.addr,i)}function uR(s,e){const i=Hs(e,this.size,4);s.uniform4fv(this.addr,i)}function fR(s,e){const i=Hs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function dR(s,e){const i=Hs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function hR(s,e){const i=Hs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function mR(s,e){s.uniform1iv(this.addr,e)}function pR(s,e){s.uniform2iv(this.addr,e)}function gR(s,e){s.uniform3iv(this.addr,e)}function vR(s,e){s.uniform4iv(this.addr,e)}function _R(s,e){s.uniform1uiv(this.addr,e)}function xR(s,e){s.uniform2uiv(this.addr,e)}function yR(s,e){s.uniform3uiv(this.addr,e)}function SR(s,e){s.uniform4uiv(this.addr,e)}function MR(s,e,i){const r=this.cache,l=e.length,c=au(i,l);cn(r,c)||(s.uniform1iv(this.addr,c),un(r,c));for(let f=0;f!==l;++f)i.setTexture2D(e[f]||fx,c[f])}function ER(s,e,i){const r=this.cache,l=e.length,c=au(i,l);cn(r,c)||(s.uniform1iv(this.addr,c),un(r,c));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||hx,c[f])}function bR(s,e,i){const r=this.cache,l=e.length,c=au(i,l);cn(r,c)||(s.uniform1iv(this.addr,c),un(r,c));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||mx,c[f])}function TR(s,e,i){const r=this.cache,l=e.length,c=au(i,l);cn(r,c)||(s.uniform1iv(this.addr,c),un(r,c));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||dx,c[f])}function AR(s){switch(s){case 5126:return oR;case 35664:return lR;case 35665:return cR;case 35666:return uR;case 35674:return fR;case 35675:return dR;case 35676:return hR;case 5124:case 35670:return mR;case 35667:case 35671:return pR;case 35668:case 35672:return gR;case 35669:case 35673:return vR;case 5125:return _R;case 36294:return xR;case 36295:return yR;case 36296:return SR;case 35678:case 36198:case 36298:case 36306:case 35682:return MR;case 35679:case 36299:case 36307:return ER;case 35680:case 36300:case 36308:case 36293:return bR;case 36289:case 36303:case 36311:case 36292:return TR}}class RR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=sR(i.type)}}class CR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=AR(i.type)}}class wR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const d=l[c];d.setValue(e,i[d.id],r)}}}const Kd=/(\w+)(\])?(\[|\.)?/g;function K0(s,e){s.seq.push(e),s.map[e.id]=e}function NR(s,e,i){const r=s.name,l=r.length;for(Kd.lastIndex=0;;){const c=Kd.exec(r),f=Kd.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&f+2===l){K0(i,p===void 0?new RR(d,s,e):new CR(d,s,e));break}else{let _=i.map[d];_===void 0&&(_=new wR(d),K0(i,_)),i=_}}}class Xc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=e.getActiveUniform(i,l),f=e.getUniformLocation(i,c.name);NR(c,f,this)}}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,f=i.length;c!==f;++c){const d=i[c],m=r[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const f=e[l];f.id in i&&r.push(f)}return r}}function Q0(s,e,i){const r=s.createShader(e);return s.shaderSource(r,i),s.compileShader(r),r}const DR=37297;let LR=0;function UR(s,e){const i=s.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let f=l;f<c;f++){const d=f+1;r.push(`${d===e?">":" "} ${d}: ${i[f]}`)}return r.join(`
`)}const J0=new lt;function OR(s){Et._getMatrix(J0,Et.workingColorSpace,s);const e=`mat3( ${J0.elements.map(i=>i.toFixed(4))} )`;switch(Et.getTransfer(s)){case iu:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function $0(s,e,i){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=s.getShaderInfoLog(e).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const f=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+UR(s.getShaderSource(e),f)}else return l}function PR(s,e){const i=OR(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function zR(s,e){let i;switch(e){case $E:i="Linear";break;case eb:i="Reinhard";break;case tb:i="Cineon";break;case nb:i="ACESFilmic";break;case ab:i="AgX";break;case rb:i="Neutral";break;case ib:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Oc=new re;function BR(){Et.getLuminanceCoefficients(Oc);const s=Oc.x.toFixed(4),e=Oc.y.toFixed(4),i=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IR(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function FR(s){const e=[];for(const i in s){const r=s[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function HR(s,e){const i={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=s.getActiveAttrib(e,l),f=c.name;let d=1;c.type===s.FLOAT_MAT2&&(d=2),c.type===s.FLOAT_MAT3&&(d=3),c.type===s.FLOAT_MAT4&&(d=4),i[f]={type:c.type,location:s.getAttribLocation(e,f),locationSize:d}}return i}function ko(s){return s!==""}function e_(s,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function t_(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const GR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(s){return s.replace(GR,jR)}const VR=new Map;function jR(s,e){let i=ct[e];if(i===void 0){const r=VR.get(e);if(r!==void 0)i=ct[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Vh(i)}const kR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n_(s){return s.replace(kR,WR)}function WR(s,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function i_(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function XR(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===z_?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===LE?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===oa&&(e="SHADOWMAP_TYPE_VSM"),e}function qR(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ds:case Ls:e="ENVMAP_TYPE_CUBE";break;case nu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function YR(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ls:e="ENVMAP_MODE_REFRACTION";break}return e}function ZR(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case B_:e="ENVMAP_BLENDING_MULTIPLY";break;case QE:e="ENVMAP_BLENDING_MIX";break;case JE:e="ENVMAP_BLENDING_ADD";break}return e}function KR(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function QR(s,e,i,r){const l=s.getContext(),c=i.defines;let f=i.vertexShader,d=i.fragmentShader;const m=XR(i),p=qR(i),v=YR(i),_=ZR(i),y=KR(i),E=IR(i),b=FR(c),T=l.createProgram();let M,x,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(ko).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(ko).join(`
`),x.length>0&&(x+=`
`)):(M=[i_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),x=[i_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ya?"#define TONE_MAPPING":"",i.toneMapping!==Ya?ct.tonemapping_pars_fragment:"",i.toneMapping!==Ya?zR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,PR("linearToOutputTexel",i.outputColorSpace),BR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ko).join(`
`)),f=Vh(f),f=e_(f,i),f=t_(f,i),d=Vh(d),d=e_(d,i),d=t_(d,i),f=n_(f),d=n_(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===g0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===g0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=U+M+f,N=U+x+d,G=Q0(l,l.VERTEX_SHADER,L),F=Q0(l,l.FRAGMENT_SHADER,N);l.attachShader(T,G),l.attachShader(T,F),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function P(H){if(s.debug.checkShaderErrors){const se=l.getProgramInfoLog(T).trim(),te=l.getShaderInfoLog(G).trim(),ue=l.getShaderInfoLog(F).trim();let he=!0,B=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(he=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,T,G,F);else{const Q=$0(l,G,"vertex"),K=$0(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+se+`
`+Q+`
`+K)}else se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",se):(te===""||ue==="")&&(B=!1);B&&(H.diagnostics={runnable:he,programLog:se,vertexShader:{log:te,prefix:M},fragmentShader:{log:ue,prefix:x}})}l.deleteShader(G),l.deleteShader(F),j=new Xc(l,T),D=HR(l,T)}let j;this.getUniforms=function(){return j===void 0&&P(this),j};let D;this.getAttributes=function(){return D===void 0&&P(this),D};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(T,DR)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=LR++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=G,this.fragmentShader=F,this}let JR=0;class $R{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),f=this._getShaderCacheForMaterial(e);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new e2(e),i.set(e,r)),r}}class e2{constructor(e){this.id=JR++,this.code=e,this.usedTimes=0}}function t2(s,e,i,r,l,c,f){const d=new ex,m=new $R,p=new Set,v=[],_=l.logarithmicDepthBuffer,y=l.vertexTextures;let E=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(D){return p.add(D),D===0?"uv":`uv${D}`}function M(D,C,H,se,te){const ue=se.fog,he=te.geometry,B=D.isMeshStandardMaterial?se.environment:null,Q=(D.isMeshStandardMaterial?i:e).get(D.envMap||B),K=Q&&Q.mapping===nu?Q.image.height:null,Me=b[D.type];D.precision!==null&&(E=l.getMaxPrecision(D.precision),E!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",E,"instead."));const Te=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,z=Te!==void 0?Te.length:0;let ne=0;he.morphAttributes.position!==void 0&&(ne=1),he.morphAttributes.normal!==void 0&&(ne=2),he.morphAttributes.color!==void 0&&(ne=3);let ye,Y,de,Ee;if(Me){const Mt=Di[Me];ye=Mt.vertexShader,Y=Mt.fragmentShader}else ye=D.vertexShader,Y=D.fragmentShader,m.update(D),de=m.getVertexShaderID(D),Ee=m.getFragmentShaderID(D);const Se=s.getRenderTarget(),Ge=s.state.buffers.depth.getReversed(),He=te.isInstancedMesh===!0,it=te.isBatchedMesh===!0,Ut=!!D.map,ft=!!D.matcap,jt=!!Q,q=!!D.aoMap,Mn=!!D.lightMap,ut=!!D.bumpMap,pt=!!D.normalMap,Ke=!!D.displacementMap,wt=!!D.emissiveMap,Ye=!!D.metalnessMap,O=!!D.roughnessMap,R=D.anisotropy>0,ae=D.clearcoat>0,pe=D.dispersion>0,be=D.iridescence>0,ve=D.sheen>0,We=D.transmission>0,Le=R&&!!D.anisotropyMap,ze=ae&&!!D.clearcoatMap,gt=ae&&!!D.clearcoatNormalMap,Re=ae&&!!D.clearcoatRoughnessMap,Be=be&&!!D.iridescenceMap,Ze=be&&!!D.iridescenceThicknessMap,Xe=ve&&!!D.sheenColorMap,Pe=ve&&!!D.sheenRoughnessMap,$e=!!D.specularMap,rt=!!D.specularColorMap,Ot=!!D.specularIntensityMap,k=We&&!!D.transmissionMap,Ce=We&&!!D.thicknessMap,fe=!!D.gradientMap,xe=!!D.alphaMap,we=D.alphaTest>0,Ue=!!D.alphaHash,et=!!D.extensions;let kt=Ya;D.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(kt=s.toneMapping);const sn={shaderID:Me,shaderType:D.type,shaderName:D.name,vertexShader:ye,fragmentShader:Y,defines:D.defines,customVertexShaderID:de,customFragmentShaderID:Ee,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:E,batching:it,batchingColor:it&&te._colorsTexture!==null,instancing:He,instancingColor:He&&te.instanceColor!==null,instancingMorph:He&&te.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Is,alphaToCoverage:!!D.alphaToCoverage,map:Ut,matcap:ft,envMap:jt,envMapMode:jt&&Q.mapping,envMapCubeUVHeight:K,aoMap:q,lightMap:Mn,bumpMap:ut,normalMap:pt,displacementMap:y&&Ke,emissiveMap:wt,normalMapObjectSpace:pt&&D.normalMapType===cb,normalMapTangentSpace:pt&&D.normalMapType===Z_,metalnessMap:Ye,roughnessMap:O,anisotropy:R,anisotropyMap:Le,clearcoat:ae,clearcoatMap:ze,clearcoatNormalMap:gt,clearcoatRoughnessMap:Re,dispersion:pe,iridescence:be,iridescenceMap:Be,iridescenceThicknessMap:Ze,sheen:ve,sheenColorMap:Xe,sheenRoughnessMap:Pe,specularMap:$e,specularColorMap:rt,specularIntensityMap:Ot,transmission:We,transmissionMap:k,thicknessMap:Ce,gradientMap:fe,opaque:D.transparent===!1&&D.blending===Rs&&D.alphaToCoverage===!1,alphaMap:xe,alphaTest:we,alphaHash:Ue,combine:D.combine,mapUv:Ut&&T(D.map.channel),aoMapUv:q&&T(D.aoMap.channel),lightMapUv:Mn&&T(D.lightMap.channel),bumpMapUv:ut&&T(D.bumpMap.channel),normalMapUv:pt&&T(D.normalMap.channel),displacementMapUv:Ke&&T(D.displacementMap.channel),emissiveMapUv:wt&&T(D.emissiveMap.channel),metalnessMapUv:Ye&&T(D.metalnessMap.channel),roughnessMapUv:O&&T(D.roughnessMap.channel),anisotropyMapUv:Le&&T(D.anisotropyMap.channel),clearcoatMapUv:ze&&T(D.clearcoatMap.channel),clearcoatNormalMapUv:gt&&T(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&T(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&T(D.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&T(D.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&T(D.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&T(D.sheenRoughnessMap.channel),specularMapUv:$e&&T(D.specularMap.channel),specularColorMapUv:rt&&T(D.specularColorMap.channel),specularIntensityMapUv:Ot&&T(D.specularIntensityMap.channel),transmissionMapUv:k&&T(D.transmissionMap.channel),thicknessMapUv:Ce&&T(D.thicknessMap.channel),alphaMapUv:xe&&T(D.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(pt||R),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!he.attributes.uv&&(Ut||xe),fog:!!ue,useFog:D.fog===!0,fogExp2:!!ue&&ue.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Ge,skinning:te.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ne,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:D.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:kt,decodeVideoTexture:Ut&&D.map.isVideoTexture===!0&&Et.getTransfer(D.map.colorSpace)===Ft,decodeVideoTextureEmissive:wt&&D.emissiveMap.isVideoTexture===!0&&Et.getTransfer(D.emissiveMap.colorSpace)===Ft,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===la,flipSided:D.side===Gn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:et&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&D.extensions.multiDraw===!0||it)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return sn.vertexUv1s=p.has(1),sn.vertexUv2s=p.has(2),sn.vertexUv3s=p.has(3),p.clear(),sn}function x(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)C.push(H),C.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(U(C,D),L(C,D),C.push(s.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function U(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function L(D,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),D.push(d.mask)}function N(D){const C=b[D.type];let H;if(C){const se=Di[C];H=Ib.clone(se.uniforms)}else H=D.uniforms;return H}function G(D,C){let H;for(let se=0,te=v.length;se<te;se++){const ue=v[se];if(ue.cacheKey===C){H=ue,++H.usedTimes;break}}return H===void 0&&(H=new QR(s,C,D,c),v.push(H)),H}function F(D){if(--D.usedTimes===0){const C=v.indexOf(D);v[C]=v[v.length-1],v.pop(),D.destroy()}}function P(D){m.remove(D)}function j(){m.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:N,acquireProgram:G,releaseProgram:F,releaseShaderCache:P,programs:v,dispose:j}}function n2(){let s=new WeakMap;function e(f){return s.has(f)}function i(f){let d=s.get(f);return d===void 0&&(d={},s.set(f,d)),d}function r(f){s.delete(f)}function l(f,d,m){s.get(f)[d]=m}function c(){s=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function i2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function a_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function r_(){const s=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function f(_,y,E,b,T,M){let x=s[e];return x===void 0?(x={id:_.id,object:_,geometry:y,material:E,groupOrder:b,renderOrder:_.renderOrder,z:T,group:M},s[e]=x):(x.id=_.id,x.object=_,x.geometry=y,x.material=E,x.groupOrder=b,x.renderOrder=_.renderOrder,x.z=T,x.group=M),e++,x}function d(_,y,E,b,T,M){const x=f(_,y,E,b,T,M);E.transmission>0?r.push(x):E.transparent===!0?l.push(x):i.push(x)}function m(_,y,E,b,T,M){const x=f(_,y,E,b,T,M);E.transmission>0?r.unshift(x):E.transparent===!0?l.unshift(x):i.unshift(x)}function p(_,y){i.length>1&&i.sort(_||i2),r.length>1&&r.sort(y||a_),l.length>1&&l.sort(y||a_)}function v(){for(let _=e,y=s.length;_<y;_++){const E=s[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:m,finish:v,sort:p}}function a2(){let s=new WeakMap;function e(r,l){const c=s.get(r);let f;return c===void 0?(f=new r_,s.set(r,[f])):l>=c.length?(f=new r_,c.push(f)):f=c[l],f}function i(){s=new WeakMap}return{get:e,dispose:i}}function r2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new re,color:new mt};break;case"SpotLight":i={position:new re,direction:new re,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new re,color:new mt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new re,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":i={color:new mt,position:new re,halfWidth:new re,halfHeight:new re};break}return s[e.id]=i,i}}}function s2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=i,i}}}let o2=0;function l2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function c2(s){const e=new r2,i=s2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new re);const l=new re,c=new Xt,f=new Xt;function d(p){let v=0,_=0,y=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let E=0,b=0,T=0,M=0,x=0,U=0,L=0,N=0,G=0,F=0,P=0;p.sort(l2);for(let D=0,C=p.length;D<C;D++){const H=p[D],se=H.color,te=H.intensity,ue=H.distance,he=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=se.r*te,_+=se.g*te,y+=se.b*te;else if(H.isLightProbe){for(let B=0;B<9;B++)r.probe[B].addScaledVector(H.sh.coefficients[B],te);P++}else if(H.isDirectionalLight){const B=e.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Q=H.shadow,K=i.get(H);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,r.directionalShadow[E]=K,r.directionalShadowMap[E]=he,r.directionalShadowMatrix[E]=H.shadow.matrix,U++}r.directional[E]=B,E++}else if(H.isSpotLight){const B=e.get(H);B.position.setFromMatrixPosition(H.matrixWorld),B.color.copy(se).multiplyScalar(te),B.distance=ue,B.coneCos=Math.cos(H.angle),B.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),B.decay=H.decay,r.spot[T]=B;const Q=H.shadow;if(H.map&&(r.spotLightMap[G]=H.map,G++,Q.updateMatrices(H),H.castShadow&&F++),r.spotLightMatrix[T]=Q.matrix,H.castShadow){const K=i.get(H);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,r.spotShadow[T]=K,r.spotShadowMap[T]=he,N++}T++}else if(H.isRectAreaLight){const B=e.get(H);B.color.copy(se).multiplyScalar(te),B.halfWidth.set(H.width*.5,0,0),B.halfHeight.set(0,H.height*.5,0),r.rectArea[M]=B,M++}else if(H.isPointLight){const B=e.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),B.distance=H.distance,B.decay=H.decay,H.castShadow){const Q=H.shadow,K=i.get(H);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,K.shadowCameraNear=Q.camera.near,K.shadowCameraFar=Q.camera.far,r.pointShadow[b]=K,r.pointShadowMap[b]=he,r.pointShadowMatrix[b]=H.shadow.matrix,L++}r.point[b]=B,b++}else if(H.isHemisphereLight){const B=e.get(H);B.skyColor.copy(H.color).multiplyScalar(te),B.groundColor.copy(H.groundColor).multiplyScalar(te),r.hemi[x]=B,x++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=_,r.ambient[2]=y;const j=r.hash;(j.directionalLength!==E||j.pointLength!==b||j.spotLength!==T||j.rectAreaLength!==M||j.hemiLength!==x||j.numDirectionalShadows!==U||j.numPointShadows!==L||j.numSpotShadows!==N||j.numSpotMaps!==G||j.numLightProbes!==P)&&(r.directional.length=E,r.spot.length=T,r.rectArea.length=M,r.point.length=b,r.hemi.length=x,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=U,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=N+G-F,r.spotLightMap.length=G,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=P,j.directionalLength=E,j.pointLength=b,j.spotLength=T,j.rectAreaLength=M,j.hemiLength=x,j.numDirectionalShadows=U,j.numPointShadows=L,j.numSpotShadows=N,j.numSpotMaps=G,j.numLightProbes=P,r.version=o2++)}function m(p,v){let _=0,y=0,E=0,b=0,T=0;const M=v.matrixWorldInverse;for(let x=0,U=p.length;x<U;x++){const L=p[x];if(L.isDirectionalLight){const N=r.directional[_];N.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(M),_++}else if(L.isSpotLight){const N=r.spot[E];N.position.setFromMatrixPosition(L.matrixWorld),N.position.applyMatrix4(M),N.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(M),E++}else if(L.isRectAreaLight){const N=r.rectArea[b];N.position.setFromMatrixPosition(L.matrixWorld),N.position.applyMatrix4(M),f.identity(),c.copy(L.matrixWorld),c.premultiply(M),f.extractRotation(c),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),N.halfWidth.applyMatrix4(f),N.halfHeight.applyMatrix4(f),b++}else if(L.isPointLight){const N=r.point[y];N.position.setFromMatrixPosition(L.matrixWorld),N.position.applyMatrix4(M),y++}else if(L.isHemisphereLight){const N=r.hemi[T];N.direction.setFromMatrixPosition(L.matrixWorld),N.direction.transformDirection(M),T++}}}return{setup:d,setupView:m,state:r}}function s_(s){const e=new c2(s),i=[],r=[];function l(v){p.camera=v,i.length=0,r.length=0}function c(v){i.push(v)}function f(v){r.push(v)}function d(){e.setup(i)}function m(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:m,pushLight:c,pushShadow:f}}function u2(s){let e=new WeakMap;function i(l,c=0){const f=e.get(l);let d;return f===void 0?(d=new s_(s),e.set(l,[d])):c>=f.length?(d=new s_(s),f.push(d)):d=f[c],d}function r(){e=new WeakMap}return{get:i,dispose:r}}class f2 extends Lr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ob,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class d2 extends Lr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const h2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m2=`uniform sampler2D shadow_pass;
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
}`;function p2(s,e,i){let r=new lm;const l=new Rt,c=new Rt,f=new Qt,d=new f2({depthPacking:lb}),m=new d2,p={},v=i.maxTextureSize,_={[Ka]:Gn,[Gn]:Ka,[la]:la},y=new Qa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:h2,fragmentShader:m2}),E=y.clone();E.defines.HORIZONTAL_PASS=1;const b=new di;b.setAttribute("position",new Ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Hn(b,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=z_;let x=this.type;this.render=function(F,P,j){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||F.length===0)return;const D=s.getRenderTarget(),C=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),se=s.state;se.setBlending(qa),se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);const te=x!==oa&&this.type===oa,ue=x===oa&&this.type!==oa;for(let he=0,B=F.length;he<B;he++){const Q=F[he],K=Q.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const Me=K.getFrameExtents();if(l.multiply(Me),c.copy(K.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/Me.x),l.x=c.x*Me.x,K.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/Me.y),l.y=c.y*Me.y,K.mapSize.y=c.y)),K.map===null||te===!0||ue===!0){const z=this.type!==oa?{minFilter:Ti,magFilter:Ti}:{};K.map!==null&&K.map.dispose(),K.map=new Dr(l.x,l.y,z),K.map.texture.name=Q.name+".shadowMap",K.camera.updateProjectionMatrix()}s.setRenderTarget(K.map),s.clear();const Te=K.getViewportCount();for(let z=0;z<Te;z++){const ne=K.getViewport(z);f.set(c.x*ne.x,c.y*ne.y,c.x*ne.z,c.y*ne.w),se.viewport(f),K.updateMatrices(Q,z),r=K.getFrustum(),N(P,j,K.camera,Q,this.type)}K.isPointLightShadow!==!0&&this.type===oa&&U(K,j),K.needsUpdate=!1}x=this.type,M.needsUpdate=!1,s.setRenderTarget(D,C,H)};function U(F,P){const j=e.update(T);y.defines.VSM_SAMPLES!==F.blurSamples&&(y.defines.VSM_SAMPLES=F.blurSamples,E.defines.VSM_SAMPLES=F.blurSamples,y.needsUpdate=!0,E.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Dr(l.x,l.y)),y.uniforms.shadow_pass.value=F.map.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,s.setRenderTarget(F.mapPass),s.clear(),s.renderBufferDirect(P,null,j,y,T,null),E.uniforms.shadow_pass.value=F.mapPass.texture,E.uniforms.resolution.value=F.mapSize,E.uniforms.radius.value=F.radius,s.setRenderTarget(F.map),s.clear(),s.renderBufferDirect(P,null,j,E,T,null)}function L(F,P,j,D){let C=null;const H=j.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)C=H;else if(C=j.isPointLight===!0?m:d,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const se=C.uuid,te=P.uuid;let ue=p[se];ue===void 0&&(ue={},p[se]=ue);let he=ue[te];he===void 0&&(he=C.clone(),ue[te]=he,P.addEventListener("dispose",G)),C=he}if(C.visible=P.visible,C.wireframe=P.wireframe,D===oa?C.side=P.shadowSide!==null?P.shadowSide:P.side:C.side=P.shadowSide!==null?P.shadowSide:_[P.side],C.alphaMap=P.alphaMap,C.alphaTest=P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,j.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const se=s.properties.get(C);se.light=j}return C}function N(F,P,j,D,C){if(F.visible===!1)return;if(F.layers.test(P.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===oa)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,F.matrixWorld);const te=e.update(F),ue=F.material;if(Array.isArray(ue)){const he=te.groups;for(let B=0,Q=he.length;B<Q;B++){const K=he[B],Me=ue[K.materialIndex];if(Me&&Me.visible){const Te=L(F,Me,D,C);F.onBeforeShadow(s,F,P,j,te,Te,K),s.renderBufferDirect(j,null,te,Te,F,K),F.onAfterShadow(s,F,P,j,te,Te,K)}}}else if(ue.visible){const he=L(F,ue,D,C);F.onBeforeShadow(s,F,P,j,te,he,null),s.renderBufferDirect(j,null,te,he,F,null),F.onAfterShadow(s,F,P,j,te,he,null)}}const se=F.children;for(let te=0,ue=se.length;te<ue;te++)N(se[te],P,j,D,C)}function G(F){F.target.removeEventListener("dispose",G);for(const j in p){const D=p[j],C=F.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const g2={[ah]:rh,[sh]:ch,[oh]:uh,[Ns]:lh,[rh]:ah,[ch]:sh,[uh]:oh,[lh]:Ns};function v2(s,e){function i(){let k=!1;const Ce=new Qt;let fe=null;const xe=new Qt(0,0,0,0);return{setMask:function(we){fe!==we&&!k&&(s.colorMask(we,we,we,we),fe=we)},setLocked:function(we){k=we},setClear:function(we,Ue,et,kt,sn){sn===!0&&(we*=kt,Ue*=kt,et*=kt),Ce.set(we,Ue,et,kt),xe.equals(Ce)===!1&&(s.clearColor(we,Ue,et,kt),xe.copy(Ce))},reset:function(){k=!1,fe=null,xe.set(-1,0,0,0)}}}function r(){let k=!1,Ce=!1,fe=null,xe=null,we=null;return{setReversed:function(Ue){if(Ce!==Ue){const et=e.get("EXT_clip_control");Ce?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const kt=we;we=null,this.setClear(kt)}Ce=Ue},getReversed:function(){return Ce},setTest:function(Ue){Ue?Se(s.DEPTH_TEST):Ge(s.DEPTH_TEST)},setMask:function(Ue){fe!==Ue&&!k&&(s.depthMask(Ue),fe=Ue)},setFunc:function(Ue){if(Ce&&(Ue=g2[Ue]),xe!==Ue){switch(Ue){case ah:s.depthFunc(s.NEVER);break;case rh:s.depthFunc(s.ALWAYS);break;case sh:s.depthFunc(s.LESS);break;case Ns:s.depthFunc(s.LEQUAL);break;case oh:s.depthFunc(s.EQUAL);break;case lh:s.depthFunc(s.GEQUAL);break;case ch:s.depthFunc(s.GREATER);break;case uh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=Ue}},setLocked:function(Ue){k=Ue},setClear:function(Ue){we!==Ue&&(Ce&&(Ue=1-Ue),s.clearDepth(Ue),we=Ue)},reset:function(){k=!1,fe=null,xe=null,we=null,Ce=!1}}}function l(){let k=!1,Ce=null,fe=null,xe=null,we=null,Ue=null,et=null,kt=null,sn=null;return{setTest:function(Mt){k||(Mt?Se(s.STENCIL_TEST):Ge(s.STENCIL_TEST))},setMask:function(Mt){Ce!==Mt&&!k&&(s.stencilMask(Mt),Ce=Mt)},setFunc:function(Mt,pn,hi){(fe!==Mt||xe!==pn||we!==hi)&&(s.stencilFunc(Mt,pn,hi),fe=Mt,xe=pn,we=hi)},setOp:function(Mt,pn,hi){(Ue!==Mt||et!==pn||kt!==hi)&&(s.stencilOp(Mt,pn,hi),Ue=Mt,et=pn,kt=hi)},setLocked:function(Mt){k=Mt},setClear:function(Mt){sn!==Mt&&(s.clearStencil(Mt),sn=Mt)},reset:function(){k=!1,Ce=null,fe=null,xe=null,we=null,Ue=null,et=null,kt=null,sn=null}}}const c=new i,f=new r,d=new l,m=new WeakMap,p=new WeakMap;let v={},_={},y=new WeakMap,E=[],b=null,T=!1,M=null,x=null,U=null,L=null,N=null,G=null,F=null,P=new mt(0,0,0),j=0,D=!1,C=null,H=null,se=null,te=null,ue=null;const he=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Q=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),B=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),B=Q>=2);let Me=null,Te={};const z=s.getParameter(s.SCISSOR_BOX),ne=s.getParameter(s.VIEWPORT),ye=new Qt().fromArray(z),Y=new Qt().fromArray(ne);function de(k,Ce,fe,xe){const we=new Uint8Array(4),Ue=s.createTexture();s.bindTexture(k,Ue),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let et=0;et<fe;et++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(Ce,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,we):s.texImage2D(Ce+et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,we);return Ue}const Ee={};Ee[s.TEXTURE_2D]=de(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=de(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=de(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=de(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),d.setClear(0),Se(s.DEPTH_TEST),f.setFunc(Ns),ut(!1),pt(u0),Se(s.CULL_FACE),q(qa);function Se(k){v[k]!==!0&&(s.enable(k),v[k]=!0)}function Ge(k){v[k]!==!1&&(s.disable(k),v[k]=!1)}function He(k,Ce){return _[k]!==Ce?(s.bindFramebuffer(k,Ce),_[k]=Ce,k===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=Ce),k===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=Ce),!0):!1}function it(k,Ce){let fe=E,xe=!1;if(k){fe=y.get(Ce),fe===void 0&&(fe=[],y.set(Ce,fe));const we=k.textures;if(fe.length!==we.length||fe[0]!==s.COLOR_ATTACHMENT0){for(let Ue=0,et=we.length;Ue<et;Ue++)fe[Ue]=s.COLOR_ATTACHMENT0+Ue;fe.length=we.length,xe=!0}}else fe[0]!==s.BACK&&(fe[0]=s.BACK,xe=!0);xe&&s.drawBuffers(fe)}function Ut(k){return b!==k?(s.useProgram(k),b=k,!0):!1}const ft={[Tr]:s.FUNC_ADD,[OE]:s.FUNC_SUBTRACT,[PE]:s.FUNC_REVERSE_SUBTRACT};ft[zE]=s.MIN,ft[BE]=s.MAX;const jt={[IE]:s.ZERO,[FE]:s.ONE,[HE]:s.SRC_COLOR,[nh]:s.SRC_ALPHA,[XE]:s.SRC_ALPHA_SATURATE,[kE]:s.DST_COLOR,[VE]:s.DST_ALPHA,[GE]:s.ONE_MINUS_SRC_COLOR,[ih]:s.ONE_MINUS_SRC_ALPHA,[WE]:s.ONE_MINUS_DST_COLOR,[jE]:s.ONE_MINUS_DST_ALPHA,[qE]:s.CONSTANT_COLOR,[YE]:s.ONE_MINUS_CONSTANT_COLOR,[ZE]:s.CONSTANT_ALPHA,[KE]:s.ONE_MINUS_CONSTANT_ALPHA};function q(k,Ce,fe,xe,we,Ue,et,kt,sn,Mt){if(k===qa){T===!0&&(Ge(s.BLEND),T=!1);return}if(T===!1&&(Se(s.BLEND),T=!0),k!==UE){if(k!==M||Mt!==D){if((x!==Tr||N!==Tr)&&(s.blendEquation(s.FUNC_ADD),x=Tr,N=Tr),Mt)switch(k){case Rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case f0:s.blendFunc(s.ONE,s.ONE);break;case d0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case h0:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case f0:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case d0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case h0:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}U=null,L=null,G=null,F=null,P.set(0,0,0),j=0,M=k,D=Mt}return}we=we||Ce,Ue=Ue||fe,et=et||xe,(Ce!==x||we!==N)&&(s.blendEquationSeparate(ft[Ce],ft[we]),x=Ce,N=we),(fe!==U||xe!==L||Ue!==G||et!==F)&&(s.blendFuncSeparate(jt[fe],jt[xe],jt[Ue],jt[et]),U=fe,L=xe,G=Ue,F=et),(kt.equals(P)===!1||sn!==j)&&(s.blendColor(kt.r,kt.g,kt.b,sn),P.copy(kt),j=sn),M=k,D=!1}function Mn(k,Ce){k.side===la?Ge(s.CULL_FACE):Se(s.CULL_FACE);let fe=k.side===Gn;Ce&&(fe=!fe),ut(fe),k.blending===Rs&&k.transparent===!1?q(qa):q(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),f.setFunc(k.depthFunc),f.setTest(k.depthTest),f.setMask(k.depthWrite),c.setMask(k.colorWrite);const xe=k.stencilWrite;d.setTest(xe),xe&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),wt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):Ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function ut(k){C!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),C=k)}function pt(k){k!==NE?(Se(s.CULL_FACE),k!==H&&(k===u0?s.cullFace(s.BACK):k===DE?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ge(s.CULL_FACE),H=k}function Ke(k){k!==se&&(B&&s.lineWidth(k),se=k)}function wt(k,Ce,fe){k?(Se(s.POLYGON_OFFSET_FILL),(te!==Ce||ue!==fe)&&(s.polygonOffset(Ce,fe),te=Ce,ue=fe)):Ge(s.POLYGON_OFFSET_FILL)}function Ye(k){k?Se(s.SCISSOR_TEST):Ge(s.SCISSOR_TEST)}function O(k){k===void 0&&(k=s.TEXTURE0+he-1),Me!==k&&(s.activeTexture(k),Me=k)}function R(k,Ce,fe){fe===void 0&&(Me===null?fe=s.TEXTURE0+he-1:fe=Me);let xe=Te[fe];xe===void 0&&(xe={type:void 0,texture:void 0},Te[fe]=xe),(xe.type!==k||xe.texture!==Ce)&&(Me!==fe&&(s.activeTexture(fe),Me=fe),s.bindTexture(k,Ce||Ee[k]),xe.type=k,xe.texture=Ce)}function ae(){const k=Te[Me];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function pe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function We(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ze(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ze(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(k){ye.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),ye.copy(k))}function Pe(k){Y.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function $e(k,Ce){let fe=p.get(Ce);fe===void 0&&(fe=new WeakMap,p.set(Ce,fe));let xe=fe.get(k);xe===void 0&&(xe=s.getUniformBlockIndex(Ce,k.name),fe.set(k,xe))}function rt(k,Ce){const xe=p.get(Ce).get(k);m.get(Ce)!==xe&&(s.uniformBlockBinding(Ce,xe,k.__bindingPointIndex),m.set(Ce,xe))}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),f.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),v={},Me=null,Te={},_={},y=new WeakMap,E=[],b=null,T=!1,M=null,x=null,U=null,L=null,N=null,G=null,F=null,P=new mt(0,0,0),j=0,D=!1,C=null,H=null,se=null,te=null,ue=null,ye.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),c.reset(),f.reset(),d.reset()}return{buffers:{color:c,depth:f,stencil:d},enable:Se,disable:Ge,bindFramebuffer:He,drawBuffers:it,useProgram:Ut,setBlending:q,setMaterial:Mn,setFlipSided:ut,setCullFace:pt,setLineWidth:Ke,setPolygonOffset:wt,setScissorTest:Ye,activeTexture:O,bindTexture:R,unbindTexture:ae,compressedTexImage2D:pe,compressedTexImage3D:be,texImage2D:Be,texImage3D:Ze,updateUBOMapping:$e,uniformBlockBinding:rt,texStorage2D:gt,texStorage3D:Re,texSubImage2D:ve,texSubImage3D:We,compressedTexSubImage2D:Le,compressedTexSubImage3D:ze,scissor:Xe,viewport:Pe,reset:Ot}}function o_(s,e,i,r){const l=_2(r);switch(i){case V_:return s*e;case k_:return s*e;case W_:return s*e*2;case X_:return s*e/l.components*l.byteLength;case am:return s*e/l.components*l.byteLength;case q_:return s*e*2/l.components*l.byteLength;case rm:return s*e*2/l.components*l.byteLength;case j_:return s*e*3/l.components*l.byteLength;case Ei:return s*e*4/l.components*l.byteLength;case sm:return s*e*4/l.components*l.byteLength;case Gc:case Vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case jc:case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gh:case _h:return Math.max(s,16)*Math.max(e,8)/4;case ph:case vh:return Math.max(s,8)*Math.max(e,8)/2;case xh:case yh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Th:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case wh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Wc:case zh:case Bh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Y_:case Ih:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Fh:case Hh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function _2(s){switch(s){case ha:case F_:return{byteLength:1,components:1};case qo:case H_:case Qo:return{byteLength:2,components:1};case nm:case im:return{byteLength:2,components:4};case Nr:case tm:case ca:return{byteLength:4,components:1};case G_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function x2(s,e,i,r,l,c,f){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Rt,v=new WeakMap;let _;const y=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(O,R){return E?new OffscreenCanvas(O,R):Kc("canvas")}function T(O,R,ae){let pe=1;const be=Ye(O);if((be.width>ae||be.height>ae)&&(pe=ae/Math.max(be.width,be.height)),pe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ve=Math.floor(pe*be.width),We=Math.floor(pe*be.height);_===void 0&&(_=b(ve,We));const Le=R?b(ve,We):_;return Le.width=ve,Le.height=We,Le.getContext("2d").drawImage(O,0,0,ve,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+ve+"x"+We+")."),Le}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),O;return O}function M(O){return O.generateMipmaps}function x(O){s.generateMipmap(O)}function U(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(O,R,ae,pe,be=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ve=R;if(R===s.RED&&(ae===s.FLOAT&&(ve=s.R32F),ae===s.HALF_FLOAT&&(ve=s.R16F),ae===s.UNSIGNED_BYTE&&(ve=s.R8)),R===s.RED_INTEGER&&(ae===s.UNSIGNED_BYTE&&(ve=s.R8UI),ae===s.UNSIGNED_SHORT&&(ve=s.R16UI),ae===s.UNSIGNED_INT&&(ve=s.R32UI),ae===s.BYTE&&(ve=s.R8I),ae===s.SHORT&&(ve=s.R16I),ae===s.INT&&(ve=s.R32I)),R===s.RG&&(ae===s.FLOAT&&(ve=s.RG32F),ae===s.HALF_FLOAT&&(ve=s.RG16F),ae===s.UNSIGNED_BYTE&&(ve=s.RG8)),R===s.RG_INTEGER&&(ae===s.UNSIGNED_BYTE&&(ve=s.RG8UI),ae===s.UNSIGNED_SHORT&&(ve=s.RG16UI),ae===s.UNSIGNED_INT&&(ve=s.RG32UI),ae===s.BYTE&&(ve=s.RG8I),ae===s.SHORT&&(ve=s.RG16I),ae===s.INT&&(ve=s.RG32I)),R===s.RGB_INTEGER&&(ae===s.UNSIGNED_BYTE&&(ve=s.RGB8UI),ae===s.UNSIGNED_SHORT&&(ve=s.RGB16UI),ae===s.UNSIGNED_INT&&(ve=s.RGB32UI),ae===s.BYTE&&(ve=s.RGB8I),ae===s.SHORT&&(ve=s.RGB16I),ae===s.INT&&(ve=s.RGB32I)),R===s.RGBA_INTEGER&&(ae===s.UNSIGNED_BYTE&&(ve=s.RGBA8UI),ae===s.UNSIGNED_SHORT&&(ve=s.RGBA16UI),ae===s.UNSIGNED_INT&&(ve=s.RGBA32UI),ae===s.BYTE&&(ve=s.RGBA8I),ae===s.SHORT&&(ve=s.RGBA16I),ae===s.INT&&(ve=s.RGBA32I)),R===s.RGB&&ae===s.UNSIGNED_INT_5_9_9_9_REV&&(ve=s.RGB9_E5),R===s.RGBA){const We=be?iu:Et.getTransfer(pe);ae===s.FLOAT&&(ve=s.RGBA32F),ae===s.HALF_FLOAT&&(ve=s.RGBA16F),ae===s.UNSIGNED_BYTE&&(ve=We===Ft?s.SRGB8_ALPHA8:s.RGBA8),ae===s.UNSIGNED_SHORT_4_4_4_4&&(ve=s.RGBA4),ae===s.UNSIGNED_SHORT_5_5_5_1&&(ve=s.RGB5_A1)}return(ve===s.R16F||ve===s.R32F||ve===s.RG16F||ve===s.RG32F||ve===s.RGBA16F||ve===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function N(O,R){let ae;return O?R===null||R===Nr||R===Us?ae=s.DEPTH24_STENCIL8:R===ca?ae=s.DEPTH32F_STENCIL8:R===qo&&(ae=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Nr||R===Us?ae=s.DEPTH_COMPONENT24:R===ca?ae=s.DEPTH_COMPONENT32F:R===qo&&(ae=s.DEPTH_COMPONENT16),ae}function G(O,R){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ti&&O.minFilter!==Li?Math.log2(Math.max(R.width,R.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?R.mipmaps.length:1}function F(O){const R=O.target;R.removeEventListener("dispose",F),j(R),R.isVideoTexture&&v.delete(R)}function P(O){const R=O.target;R.removeEventListener("dispose",P),C(R)}function j(O){const R=r.get(O);if(R.__webglInit===void 0)return;const ae=O.source,pe=y.get(ae);if(pe){const be=pe[R.__cacheKey];be.usedTimes--,be.usedTimes===0&&D(O),Object.keys(pe).length===0&&y.delete(ae)}r.remove(O)}function D(O){const R=r.get(O);s.deleteTexture(R.__webglTexture);const ae=O.source,pe=y.get(ae);delete pe[R.__cacheKey],f.memory.textures--}function C(O){const R=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(R.__webglFramebuffer[pe]))for(let be=0;be<R.__webglFramebuffer[pe].length;be++)s.deleteFramebuffer(R.__webglFramebuffer[pe][be]);else s.deleteFramebuffer(R.__webglFramebuffer[pe]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[pe])}else{if(Array.isArray(R.__webglFramebuffer))for(let pe=0;pe<R.__webglFramebuffer.length;pe++)s.deleteFramebuffer(R.__webglFramebuffer[pe]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let pe=0;pe<R.__webglColorRenderbuffer.length;pe++)R.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[pe]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ae=O.textures;for(let pe=0,be=ae.length;pe<be;pe++){const ve=r.get(ae[pe]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),f.memory.textures--),r.remove(ae[pe])}r.remove(O)}let H=0;function se(){H=0}function te(){const O=H;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),H+=1,O}function ue(O){const R=[];return R.push(O.wrapS),R.push(O.wrapT),R.push(O.wrapR||0),R.push(O.magFilter),R.push(O.minFilter),R.push(O.anisotropy),R.push(O.internalFormat),R.push(O.format),R.push(O.type),R.push(O.generateMipmaps),R.push(O.premultiplyAlpha),R.push(O.flipY),R.push(O.unpackAlignment),R.push(O.colorSpace),R.join()}function he(O,R){const ae=r.get(O);if(O.isVideoTexture&&Ke(O),O.isRenderTargetTexture===!1&&O.version>0&&ae.__version!==O.version){const pe=O.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(ae,O,R);return}}i.bindTexture(s.TEXTURE_2D,ae.__webglTexture,s.TEXTURE0+R)}function B(O,R){const ae=r.get(O);if(O.version>0&&ae.__version!==O.version){Y(ae,O,R);return}i.bindTexture(s.TEXTURE_2D_ARRAY,ae.__webglTexture,s.TEXTURE0+R)}function Q(O,R){const ae=r.get(O);if(O.version>0&&ae.__version!==O.version){Y(ae,O,R);return}i.bindTexture(s.TEXTURE_3D,ae.__webglTexture,s.TEXTURE0+R)}function K(O,R){const ae=r.get(O);if(O.version>0&&ae.__version!==O.version){de(ae,O,R);return}i.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture,s.TEXTURE0+R)}const Me={[hh]:s.REPEAT,[Cr]:s.CLAMP_TO_EDGE,[mh]:s.MIRRORED_REPEAT},Te={[Ti]:s.NEAREST,[sb]:s.NEAREST_MIPMAP_NEAREST,[mc]:s.NEAREST_MIPMAP_LINEAR,[Li]:s.LINEAR,[Md]:s.LINEAR_MIPMAP_NEAREST,[wr]:s.LINEAR_MIPMAP_LINEAR},z={[ub]:s.NEVER,[gb]:s.ALWAYS,[fb]:s.LESS,[K_]:s.LEQUAL,[db]:s.EQUAL,[pb]:s.GEQUAL,[hb]:s.GREATER,[mb]:s.NOTEQUAL};function ne(O,R){if(R.type===ca&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Li||R.magFilter===Md||R.magFilter===mc||R.magFilter===wr||R.minFilter===Li||R.minFilter===Md||R.minFilter===mc||R.minFilter===wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,Me[R.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,Me[R.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,Me[R.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,Te[R.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,Te[R.minFilter]),R.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,z[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ti||R.minFilter!==mc&&R.minFilter!==wr||R.type===ca&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const ae=e.get("EXT_texture_filter_anisotropic");s.texParameterf(O,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function ye(O,R){let ae=!1;O.__webglInit===void 0&&(O.__webglInit=!0,R.addEventListener("dispose",F));const pe=R.source;let be=y.get(pe);be===void 0&&(be={},y.set(pe,be));const ve=ue(R);if(ve!==O.__cacheKey){be[ve]===void 0&&(be[ve]={texture:s.createTexture(),usedTimes:0},f.memory.textures++,ae=!0),be[ve].usedTimes++;const We=be[O.__cacheKey];We!==void 0&&(be[O.__cacheKey].usedTimes--,We.usedTimes===0&&D(R)),O.__cacheKey=ve,O.__webglTexture=be[ve].texture}return ae}function Y(O,R,ae){let pe=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(pe=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(pe=s.TEXTURE_3D);const be=ye(O,R),ve=R.source;i.bindTexture(pe,O.__webglTexture,s.TEXTURE0+ae);const We=r.get(ve);if(ve.version!==We.__version||be===!0){i.activeTexture(s.TEXTURE0+ae);const Le=Et.getPrimaries(Et.workingColorSpace),ze=R.colorSpace===Xa?null:Et.getPrimaries(R.colorSpace),gt=R.colorSpace===Xa||Le===ze?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Re=T(R.image,!1,l.maxTextureSize);Re=wt(R,Re);const Be=c.convert(R.format,R.colorSpace),Ze=c.convert(R.type);let Xe=L(R.internalFormat,Be,Ze,R.colorSpace,R.isVideoTexture);ne(pe,R);let Pe;const $e=R.mipmaps,rt=R.isVideoTexture!==!0,Ot=We.__version===void 0||be===!0,k=ve.dataReady,Ce=G(R,Re);if(R.isDepthTexture)Xe=N(R.format===Os,R.type),Ot&&(rt?i.texStorage2D(s.TEXTURE_2D,1,Xe,Re.width,Re.height):i.texImage2D(s.TEXTURE_2D,0,Xe,Re.width,Re.height,0,Be,Ze,null));else if(R.isDataTexture)if($e.length>0){rt&&Ot&&i.texStorage2D(s.TEXTURE_2D,Ce,Xe,$e[0].width,$e[0].height);for(let fe=0,xe=$e.length;fe<xe;fe++)Pe=$e[fe],rt?k&&i.texSubImage2D(s.TEXTURE_2D,fe,0,0,Pe.width,Pe.height,Be,Ze,Pe.data):i.texImage2D(s.TEXTURE_2D,fe,Xe,Pe.width,Pe.height,0,Be,Ze,Pe.data);R.generateMipmaps=!1}else rt?(Ot&&i.texStorage2D(s.TEXTURE_2D,Ce,Xe,Re.width,Re.height),k&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Re.width,Re.height,Be,Ze,Re.data)):i.texImage2D(s.TEXTURE_2D,0,Xe,Re.width,Re.height,0,Be,Ze,Re.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){rt&&Ot&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Xe,$e[0].width,$e[0].height,Re.depth);for(let fe=0,xe=$e.length;fe<xe;fe++)if(Pe=$e[fe],R.format!==Ei)if(Be!==null)if(rt){if(k)if(R.layerUpdates.size>0){const we=o_(Pe.width,Pe.height,R.format,R.type);for(const Ue of R.layerUpdates){const et=Pe.data.subarray(Ue*we/Pe.data.BYTES_PER_ELEMENT,(Ue+1)*we/Pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,Ue,Pe.width,Pe.height,1,Be,et)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,Pe.width,Pe.height,Re.depth,Be,Pe.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,Xe,Pe.width,Pe.height,Re.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?k&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,Pe.width,Pe.height,Re.depth,Be,Ze,Pe.data):i.texImage3D(s.TEXTURE_2D_ARRAY,fe,Xe,Pe.width,Pe.height,Re.depth,0,Be,Ze,Pe.data)}else{rt&&Ot&&i.texStorage2D(s.TEXTURE_2D,Ce,Xe,$e[0].width,$e[0].height);for(let fe=0,xe=$e.length;fe<xe;fe++)Pe=$e[fe],R.format!==Ei?Be!==null?rt?k&&i.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,Pe.width,Pe.height,Be,Pe.data):i.compressedTexImage2D(s.TEXTURE_2D,fe,Xe,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?k&&i.texSubImage2D(s.TEXTURE_2D,fe,0,0,Pe.width,Pe.height,Be,Ze,Pe.data):i.texImage2D(s.TEXTURE_2D,fe,Xe,Pe.width,Pe.height,0,Be,Ze,Pe.data)}else if(R.isDataArrayTexture)if(rt){if(Ot&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Xe,Re.width,Re.height,Re.depth),k)if(R.layerUpdates.size>0){const fe=o_(Re.width,Re.height,R.format,R.type);for(const xe of R.layerUpdates){const we=Re.data.subarray(xe*fe/Re.data.BYTES_PER_ELEMENT,(xe+1)*fe/Re.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xe,Re.width,Re.height,1,Be,Ze,we)}R.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,Be,Ze,Re.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,Xe,Re.width,Re.height,Re.depth,0,Be,Ze,Re.data);else if(R.isData3DTexture)rt?(Ot&&i.texStorage3D(s.TEXTURE_3D,Ce,Xe,Re.width,Re.height,Re.depth),k&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,Be,Ze,Re.data)):i.texImage3D(s.TEXTURE_3D,0,Xe,Re.width,Re.height,Re.depth,0,Be,Ze,Re.data);else if(R.isFramebufferTexture){if(Ot)if(rt)i.texStorage2D(s.TEXTURE_2D,Ce,Xe,Re.width,Re.height);else{let fe=Re.width,xe=Re.height;for(let we=0;we<Ce;we++)i.texImage2D(s.TEXTURE_2D,we,Xe,fe,xe,0,Be,Ze,null),fe>>=1,xe>>=1}}else if($e.length>0){if(rt&&Ot){const fe=Ye($e[0]);i.texStorage2D(s.TEXTURE_2D,Ce,Xe,fe.width,fe.height)}for(let fe=0,xe=$e.length;fe<xe;fe++)Pe=$e[fe],rt?k&&i.texSubImage2D(s.TEXTURE_2D,fe,0,0,Be,Ze,Pe):i.texImage2D(s.TEXTURE_2D,fe,Xe,Be,Ze,Pe);R.generateMipmaps=!1}else if(rt){if(Ot){const fe=Ye(Re);i.texStorage2D(s.TEXTURE_2D,Ce,Xe,fe.width,fe.height)}k&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Be,Ze,Re)}else i.texImage2D(s.TEXTURE_2D,0,Xe,Be,Ze,Re);M(R)&&x(pe),We.__version=ve.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function de(O,R,ae){if(R.image.length!==6)return;const pe=ye(O,R),be=R.source;i.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+ae);const ve=r.get(be);if(be.version!==ve.__version||pe===!0){i.activeTexture(s.TEXTURE0+ae);const We=Et.getPrimaries(Et.workingColorSpace),Le=R.colorSpace===Xa?null:Et.getPrimaries(R.colorSpace),ze=R.colorSpace===Xa||We===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);const gt=R.isCompressedTexture||R.image[0].isCompressedTexture,Re=R.image[0]&&R.image[0].isDataTexture,Be=[];for(let xe=0;xe<6;xe++)!gt&&!Re?Be[xe]=T(R.image[xe],!0,l.maxCubemapSize):Be[xe]=Re?R.image[xe].image:R.image[xe],Be[xe]=wt(R,Be[xe]);const Ze=Be[0],Xe=c.convert(R.format,R.colorSpace),Pe=c.convert(R.type),$e=L(R.internalFormat,Xe,Pe,R.colorSpace),rt=R.isVideoTexture!==!0,Ot=ve.__version===void 0||pe===!0,k=be.dataReady;let Ce=G(R,Ze);ne(s.TEXTURE_CUBE_MAP,R);let fe;if(gt){rt&&Ot&&i.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,$e,Ze.width,Ze.height);for(let xe=0;xe<6;xe++){fe=Be[xe].mipmaps;for(let we=0;we<fe.length;we++){const Ue=fe[we];R.format!==Ei?Xe!==null?rt?k&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,we,0,0,Ue.width,Ue.height,Xe,Ue.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,we,$e,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?k&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,we,0,0,Ue.width,Ue.height,Xe,Pe,Ue.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,we,$e,Ue.width,Ue.height,0,Xe,Pe,Ue.data)}}}else{if(fe=R.mipmaps,rt&&Ot){fe.length>0&&Ce++;const xe=Ye(Be[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,$e,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Re){rt?k&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Be[xe].width,Be[xe].height,Xe,Pe,Be[xe].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,$e,Be[xe].width,Be[xe].height,0,Xe,Pe,Be[xe].data);for(let we=0;we<fe.length;we++){const et=fe[we].image[xe].image;rt?k&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,we+1,0,0,et.width,et.height,Xe,Pe,et.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,we+1,$e,et.width,et.height,0,Xe,Pe,et.data)}}else{rt?k&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Xe,Pe,Be[xe]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,$e,Xe,Pe,Be[xe]);for(let we=0;we<fe.length;we++){const Ue=fe[we];rt?k&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,we+1,0,0,Xe,Pe,Ue.image[xe]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,we+1,$e,Xe,Pe,Ue.image[xe])}}}M(R)&&x(s.TEXTURE_CUBE_MAP),ve.__version=be.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function Ee(O,R,ae,pe,be,ve){const We=c.convert(ae.format,ae.colorSpace),Le=c.convert(ae.type),ze=L(ae.internalFormat,We,Le,ae.colorSpace),gt=r.get(R),Re=r.get(ae);if(Re.__renderTarget=R,!gt.__hasExternalTextures){const Be=Math.max(1,R.width>>ve),Ze=Math.max(1,R.height>>ve);be===s.TEXTURE_3D||be===s.TEXTURE_2D_ARRAY?i.texImage3D(be,ve,ze,Be,Ze,R.depth,0,We,Le,null):i.texImage2D(be,ve,ze,Be,Ze,0,We,Le,null)}i.bindFramebuffer(s.FRAMEBUFFER,O),pt(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,be,Re.__webglTexture,0,ut(R)):(be===s.TEXTURE_2D||be>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pe,be,Re.__webglTexture,ve),i.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(O,R,ae){if(s.bindRenderbuffer(s.RENDERBUFFER,O),R.depthBuffer){const pe=R.depthTexture,be=pe&&pe.isDepthTexture?pe.type:null,ve=N(R.stencilBuffer,be),We=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=ut(R);pt(R)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,ve,R.width,R.height):ae?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,ve,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ve,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,We,s.RENDERBUFFER,O)}else{const pe=R.textures;for(let be=0;be<pe.length;be++){const ve=pe[be],We=c.convert(ve.format,ve.colorSpace),Le=c.convert(ve.type),ze=L(ve.internalFormat,We,Le,ve.colorSpace),gt=ut(R);ae&&pt(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,ze,R.width,R.height):pt(R)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,ze,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ze,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ge(O,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(s.FRAMEBUFFER,O),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=r.get(R.depthTexture);pe.__renderTarget=R,(!pe.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),he(R.depthTexture,0);const be=pe.__webglTexture,ve=ut(R);if(R.depthTexture.format===Cs)pt(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,be,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,be,0);else if(R.depthTexture.format===Os)pt(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,be,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,be,0);else throw new Error("Unknown depthTexture format")}function He(O){const R=r.get(O),ae=O.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==O.depthTexture){const pe=O.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),pe){const be=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,pe.removeEventListener("dispose",be)};pe.addEventListener("dispose",be),R.__depthDisposeCallback=be}R.__boundDepthTexture=pe}if(O.depthTexture&&!R.__autoAllocateDepthBuffer){if(ae)throw new Error("target.depthTexture not supported in Cube render targets");Ge(R.__webglFramebuffer,O)}else if(ae){R.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(i.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[pe]),R.__webglDepthbuffer[pe]===void 0)R.__webglDepthbuffer[pe]=s.createRenderbuffer(),Se(R.__webglDepthbuffer[pe],O,!1);else{const be=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=R.__webglDepthbuffer[pe];s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,ve)}}else if(i.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Se(R.__webglDepthbuffer,O,!1);else{const pe=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,be)}i.bindFramebuffer(s.FRAMEBUFFER,null)}function it(O,R,ae){const pe=r.get(O);R!==void 0&&Ee(pe.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ae!==void 0&&He(O)}function Ut(O){const R=O.texture,ae=r.get(O),pe=r.get(R);O.addEventListener("dispose",P);const be=O.textures,ve=O.isWebGLCubeRenderTarget===!0,We=be.length>1;if(We||(pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture()),pe.__version=R.version,f.memory.textures++),ve){ae.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(R.mipmaps&&R.mipmaps.length>0){ae.__webglFramebuffer[Le]=[];for(let ze=0;ze<R.mipmaps.length;ze++)ae.__webglFramebuffer[Le][ze]=s.createFramebuffer()}else ae.__webglFramebuffer[Le]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ae.__webglFramebuffer=[];for(let Le=0;Le<R.mipmaps.length;Le++)ae.__webglFramebuffer[Le]=s.createFramebuffer()}else ae.__webglFramebuffer=s.createFramebuffer();if(We)for(let Le=0,ze=be.length;Le<ze;Le++){const gt=r.get(be[Le]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),f.memory.textures++)}if(O.samples>0&&pt(O)===!1){ae.__webglMultisampledFramebuffer=s.createFramebuffer(),ae.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let Le=0;Le<be.length;Le++){const ze=be[Le];ae.__webglColorRenderbuffer[Le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ae.__webglColorRenderbuffer[Le]);const gt=c.convert(ze.format,ze.colorSpace),Re=c.convert(ze.type),Be=L(ze.internalFormat,gt,Re,ze.colorSpace,O.isXRRenderTarget===!0),Ze=ut(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,Be,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,ae.__webglColorRenderbuffer[Le])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(ae.__webglDepthRenderbuffer=s.createRenderbuffer(),Se(ae.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ve){i.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),ne(s.TEXTURE_CUBE_MAP,R);for(let Le=0;Le<6;Le++)if(R.mipmaps&&R.mipmaps.length>0)for(let ze=0;ze<R.mipmaps.length;ze++)Ee(ae.__webglFramebuffer[Le][ze],O,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ze);else Ee(ae.__webglFramebuffer[Le],O,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);M(R)&&x(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(We){for(let Le=0,ze=be.length;Le<ze;Le++){const gt=be[Le],Re=r.get(gt);i.bindTexture(s.TEXTURE_2D,Re.__webglTexture),ne(s.TEXTURE_2D,gt),Ee(ae.__webglFramebuffer,O,gt,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,0),M(gt)&&x(s.TEXTURE_2D)}i.unbindTexture()}else{let Le=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Le=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Le,pe.__webglTexture),ne(Le,R),R.mipmaps&&R.mipmaps.length>0)for(let ze=0;ze<R.mipmaps.length;ze++)Ee(ae.__webglFramebuffer[ze],O,R,s.COLOR_ATTACHMENT0,Le,ze);else Ee(ae.__webglFramebuffer,O,R,s.COLOR_ATTACHMENT0,Le,0);M(R)&&x(Le),i.unbindTexture()}O.depthBuffer&&He(O)}function ft(O){const R=O.textures;for(let ae=0,pe=R.length;ae<pe;ae++){const be=R[ae];if(M(be)){const ve=U(O),We=r.get(be).__webglTexture;i.bindTexture(ve,We),x(ve),i.unbindTexture()}}}const jt=[],q=[];function Mn(O){if(O.samples>0){if(pt(O)===!1){const R=O.textures,ae=O.width,pe=O.height;let be=s.COLOR_BUFFER_BIT;const ve=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,We=r.get(O),Le=R.length>1;if(Le)for(let ze=0;ze<R.length;ze++)i.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let ze=0;ze<R.length;ze++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(be|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(be|=s.STENCIL_BUFFER_BIT)),Le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,We.__webglColorRenderbuffer[ze]);const gt=r.get(R[ze]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,gt,0)}s.blitFramebuffer(0,0,ae,pe,0,0,ae,pe,be,s.NEAREST),m===!0&&(jt.length=0,q.length=0,jt.push(s.COLOR_ATTACHMENT0+ze),O.depthBuffer&&O.resolveDepthBuffer===!1&&(jt.push(ve),q.push(ve),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,jt))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Le)for(let ze=0;ze<R.length;ze++){i.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.RENDERBUFFER,We.__webglColorRenderbuffer[ze]);const gt=r.get(R[ze]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.TEXTURE_2D,gt,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&m){const R=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function ut(O){return Math.min(l.maxSamples,O.samples)}function pt(O){const R=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ke(O){const R=f.render.frame;v.get(O)!==R&&(v.set(O,R),O.update())}function wt(O,R){const ae=O.colorSpace,pe=O.format,be=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ae!==Is&&ae!==Xa&&(Et.getTransfer(ae)===Ft?(pe!==Ei||be!==ha)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ae)),R}function Ye(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(p.width=O.naturalWidth||O.width,p.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(p.width=O.displayWidth,p.height=O.displayHeight):(p.width=O.width,p.height=O.height),p}this.allocateTextureUnit=te,this.resetTextureUnits=se,this.setTexture2D=he,this.setTexture2DArray=B,this.setTexture3D=Q,this.setTextureCube=K,this.rebindTextures=it,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Mn,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=pt}function y2(s,e){function i(r,l=Xa){let c;const f=Et.getTransfer(l);if(r===ha)return s.UNSIGNED_BYTE;if(r===nm)return s.UNSIGNED_SHORT_4_4_4_4;if(r===im)return s.UNSIGNED_SHORT_5_5_5_1;if(r===G_)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===F_)return s.BYTE;if(r===H_)return s.SHORT;if(r===qo)return s.UNSIGNED_SHORT;if(r===tm)return s.INT;if(r===Nr)return s.UNSIGNED_INT;if(r===ca)return s.FLOAT;if(r===Qo)return s.HALF_FLOAT;if(r===V_)return s.ALPHA;if(r===j_)return s.RGB;if(r===Ei)return s.RGBA;if(r===k_)return s.LUMINANCE;if(r===W_)return s.LUMINANCE_ALPHA;if(r===Cs)return s.DEPTH_COMPONENT;if(r===Os)return s.DEPTH_STENCIL;if(r===X_)return s.RED;if(r===am)return s.RED_INTEGER;if(r===q_)return s.RG;if(r===rm)return s.RG_INTEGER;if(r===sm)return s.RGBA_INTEGER;if(r===Gc||r===Vc||r===jc||r===kc)if(f===Ft)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Gc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Vc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===jc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===kc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Gc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Vc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===jc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===kc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ph||r===gh||r===vh||r===_h)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===ph)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===gh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===vh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_h)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xh||r===yh||r===Sh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===xh||r===yh)return f===Ft?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Sh)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Mh||r===Eh||r===bh||r===Th||r===Ah||r===Rh||r===Ch||r===wh||r===Nh||r===Dh||r===Lh||r===Uh||r===Oh||r===Ph)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Mh)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Eh)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===bh)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Th)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ah)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Rh)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ch)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wh)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Nh)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dh)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Lh)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Uh)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Oh)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ph)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wc||r===zh||r===Bh)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Wc)return f===Ft?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===zh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bh)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Y_||r===Ih||r===Fh||r===Hh)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Wc)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Ih)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Fh)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Hh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Us?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}class S2 extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Wo extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const M2={type:"move"};class Qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,f=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){f=!0;for(const T of e.hand.values()){const M=i.getJointPose(T,r),x=this._getHandJoint(p,T);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],y=v.position.distanceTo(_.position),E=.02,b=.005;p.inputState.pinching&&y>E+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=E-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(M2)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Wo;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const E2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b2=`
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

}`;class T2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new Vn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=r.depthNear||i.depthFar!=r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Qa({vertexShader:E2,fragmentShader:b2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Hn(new nl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class A2 extends Fs{constructor(e,i){super();const r=this;let l=null,c=1,f=null,d="local-floor",m=1,p=null,v=null,_=null,y=null,E=null,b=null;const T=new T2,M=i.getContextAttributes();let x=null,U=null;const L=[],N=[],G=new Rt;let F=null;const P=new ui;P.viewport=new Qt;const j=new ui;j.viewport=new Qt;const D=[P,j],C=new S2;let H=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let de=L[Y];return de===void 0&&(de=new Qd,L[Y]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Y){let de=L[Y];return de===void 0&&(de=new Qd,L[Y]=de),de.getGripSpace()},this.getHand=function(Y){let de=L[Y];return de===void 0&&(de=new Qd,L[Y]=de),de.getHandSpace()};function te(Y){const de=N.indexOf(Y.inputSource);if(de===-1)return;const Ee=L[de];Ee!==void 0&&(Ee.update(Y.inputSource,Y.frame,p||f),Ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function ue(){l.removeEventListener("select",te),l.removeEventListener("selectstart",te),l.removeEventListener("selectend",te),l.removeEventListener("squeeze",te),l.removeEventListener("squeezestart",te),l.removeEventListener("squeezeend",te),l.removeEventListener("end",ue),l.removeEventListener("inputsourceschange",he);for(let Y=0;Y<L.length;Y++){const de=N[Y];de!==null&&(N[Y]=null,L[Y].disconnect(de))}H=null,se=null,T.reset(),e.setRenderTarget(x),E=null,y=null,_=null,l=null,U=null,ye.stop(),r.isPresenting=!1,e.setPixelRatio(F),e.setSize(G.width,G.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){c=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){d=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||f},this.setReferenceSpace=function(Y){p=Y},this.getBaseLayer=function(){return y!==null?y:E},this.getBinding=function(){return _},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(Y){if(l=Y,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",te),l.addEventListener("selectstart",te),l.addEventListener("selectend",te),l.addEventListener("squeeze",te),l.addEventListener("squeezestart",te),l.addEventListener("squeezeend",te),l.addEventListener("end",ue),l.addEventListener("inputsourceschange",he),M.xrCompatible!==!0&&await i.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(G),l.renderState.layers===void 0){const de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};E=new XRWebGLLayer(l,i,de),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),U=new Dr(E.framebufferWidth,E.framebufferHeight,{format:Ei,type:ha,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let de=null,Ee=null,Se=null;M.depth&&(Se=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,de=M.stencil?Os:Cs,Ee=M.stencil?Us:Nr);const Ge={colorFormat:i.RGBA8,depthFormat:Se,scaleFactor:c};_=new XRWebGLBinding(l,i),y=_.createProjectionLayer(Ge),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),U=new Dr(y.textureWidth,y.textureHeight,{format:Ei,type:ha,depthTexture:new ux(y.textureWidth,y.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),p=null,f=await l.requestReferenceSpace(d),ye.setContext(l),ye.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function he(Y){for(let de=0;de<Y.removed.length;de++){const Ee=Y.removed[de],Se=N.indexOf(Ee);Se>=0&&(N[Se]=null,L[Se].disconnect(Ee))}for(let de=0;de<Y.added.length;de++){const Ee=Y.added[de];let Se=N.indexOf(Ee);if(Se===-1){for(let He=0;He<L.length;He++)if(He>=N.length){N.push(Ee),Se=He;break}else if(N[He]===null){N[He]=Ee,Se=He;break}if(Se===-1)break}const Ge=L[Se];Ge&&Ge.connect(Ee)}}const B=new re,Q=new re;function K(Y,de,Ee){B.setFromMatrixPosition(de.matrixWorld),Q.setFromMatrixPosition(Ee.matrixWorld);const Se=B.distanceTo(Q),Ge=de.projectionMatrix.elements,He=Ee.projectionMatrix.elements,it=Ge[14]/(Ge[10]-1),Ut=Ge[14]/(Ge[10]+1),ft=(Ge[9]+1)/Ge[5],jt=(Ge[9]-1)/Ge[5],q=(Ge[8]-1)/Ge[0],Mn=(He[8]+1)/He[0],ut=it*q,pt=it*Mn,Ke=Se/(-q+Mn),wt=Ke*-q;if(de.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(wt),Y.translateZ(Ke),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ge[10]===-1)Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const Ye=it+Ke,O=Ut+Ke,R=ut-wt,ae=pt+(Se-wt),pe=ft*Ut/O*Ye,be=jt*Ut/O*Ye;Y.projectionMatrix.makePerspective(R,ae,pe,be,Ye,O),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Me(Y,de){de===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(de.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(l===null)return;let de=Y.near,Ee=Y.far;T.texture!==null&&(T.depthNear>0&&(de=T.depthNear),T.depthFar>0&&(Ee=T.depthFar)),C.near=j.near=P.near=de,C.far=j.far=P.far=Ee,(H!==C.near||se!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),H=C.near,se=C.far),P.layers.mask=Y.layers.mask|2,j.layers.mask=Y.layers.mask|4,C.layers.mask=P.layers.mask|j.layers.mask;const Se=Y.parent,Ge=C.cameras;Me(C,Se);for(let He=0;He<Ge.length;He++)Me(Ge[He],Se);Ge.length===2?K(C,P,j):C.projectionMatrix.copy(P.projectionMatrix),Te(Y,C,Se)};function Te(Y,de,Ee){Ee===null?Y.matrix.copy(de.matrixWorld):(Y.matrix.copy(Ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(de.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Gh*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(y===null&&E===null))return m},this.setFoveation=function(Y){m=Y,y!==null&&(y.fixedFoveation=Y),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=Y)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(C)};let z=null;function ne(Y,de){if(v=de.getViewerPose(p||f),b=de,v!==null){const Ee=v.views;E!==null&&(e.setRenderTargetFramebuffer(U,E.framebuffer),e.setRenderTarget(U));let Se=!1;Ee.length!==C.cameras.length&&(C.cameras.length=0,Se=!0);for(let He=0;He<Ee.length;He++){const it=Ee[He];let Ut=null;if(E!==null)Ut=E.getViewport(it);else{const jt=_.getViewSubImage(y,it);Ut=jt.viewport,He===0&&(e.setRenderTargetTextures(U,jt.colorTexture,y.ignoreDepthValues?void 0:jt.depthStencilTexture),e.setRenderTarget(U))}let ft=D[He];ft===void 0&&(ft=new ui,ft.layers.enable(He),ft.viewport=new Qt,D[He]=ft),ft.matrix.fromArray(it.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(it.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),He===0&&(C.matrix.copy(ft.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Se===!0&&C.cameras.push(ft)}const Ge=l.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")){const He=_.getDepthInformation(Ee[0]);He&&He.isValid&&He.texture&&T.init(e,He,l.renderState)}}for(let Ee=0;Ee<L.length;Ee++){const Se=N[Ee],Ge=L[Ee];Se!==null&&Ge!==void 0&&Ge.update(Se,de,p||f)}z&&z(Y,de),de.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:de}),b=null}const ye=new lx;ye.setAnimationLoop(ne),this.setAnimationLoop=function(Y){z=Y},this.dispose=function(){}}}const Sr=new Pi,R2=new Xt;function C2(s,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function r(M,x){x.color.getRGB(M.fogColor.value,rx(s)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,U,L,N){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),_(M,x)):x.isMeshPhongMaterial?(c(M,x),v(M,x)):x.isMeshStandardMaterial?(c(M,x),y(M,x),x.isMeshPhysicalMaterial&&E(M,x,N)):x.isMeshMatcapMaterial?(c(M,x),b(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),T(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(f(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?m(M,x,U,L):x.isSpriteMaterial?p(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Gn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Gn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const U=e.get(x),L=U.envMap,N=U.envMapRotation;L&&(M.envMap.value=L,Sr.copy(N),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),M.envMapRotation.value.setFromMatrix4(R2.makeRotationFromEuler(Sr)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function f(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function m(M,x,U,L){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*U,M.scale.value=L*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function p(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function _(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function E(M,x,U){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Gn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,x){x.matcap&&(M.matcap.value=x.matcap)}function T(M,x){const U=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function w2(s,e,i,r){let l={},c={},f=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(U,L){const N=L.program;r.uniformBlockBinding(U,N)}function p(U,L){let N=l[U.id];N===void 0&&(b(U),N=v(U),l[U.id]=N,U.addEventListener("dispose",M));const G=L.program;r.updateUBOMapping(U,G);const F=e.render.frame;c[U.id]!==F&&(y(U),c[U.id]=F)}function v(U){const L=_();U.__bindingPointIndex=L;const N=s.createBuffer(),G=U.__size,F=U.usage;return s.bindBuffer(s.UNIFORM_BUFFER,N),s.bufferData(s.UNIFORM_BUFFER,G,F),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,N),N}function _(){for(let U=0;U<d;U++)if(f.indexOf(U)===-1)return f.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(U){const L=l[U.id],N=U.uniforms,G=U.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let F=0,P=N.length;F<P;F++){const j=Array.isArray(N[F])?N[F]:[N[F]];for(let D=0,C=j.length;D<C;D++){const H=j[D];if(E(H,F,D,G)===!0){const se=H.__offset,te=Array.isArray(H.value)?H.value:[H.value];let ue=0;for(let he=0;he<te.length;he++){const B=te[he],Q=T(B);typeof B=="number"||typeof B=="boolean"?(H.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,se+ue,H.__data)):B.isMatrix3?(H.__data[0]=B.elements[0],H.__data[1]=B.elements[1],H.__data[2]=B.elements[2],H.__data[3]=0,H.__data[4]=B.elements[3],H.__data[5]=B.elements[4],H.__data[6]=B.elements[5],H.__data[7]=0,H.__data[8]=B.elements[6],H.__data[9]=B.elements[7],H.__data[10]=B.elements[8],H.__data[11]=0):(B.toArray(H.__data,ue),ue+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,se,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function E(U,L,N,G){const F=U.value,P=L+"_"+N;if(G[P]===void 0)return typeof F=="number"||typeof F=="boolean"?G[P]=F:G[P]=F.clone(),!0;{const j=G[P];if(typeof F=="number"||typeof F=="boolean"){if(j!==F)return G[P]=F,!0}else if(j.equals(F)===!1)return j.copy(F),!0}return!1}function b(U){const L=U.uniforms;let N=0;const G=16;for(let P=0,j=L.length;P<j;P++){const D=Array.isArray(L[P])?L[P]:[L[P]];for(let C=0,H=D.length;C<H;C++){const se=D[C],te=Array.isArray(se.value)?se.value:[se.value];for(let ue=0,he=te.length;ue<he;ue++){const B=te[ue],Q=T(B),K=N%G,Me=K%Q.boundary,Te=K+Me;N+=Me,Te!==0&&G-Te<Q.storage&&(N+=G-Te),se.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),se.__offset=N,N+=Q.storage}}}const F=N%G;return F>0&&(N+=G-F),U.__size=N,U.__cache={},this}function T(U){const L={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(L.boundary=4,L.storage=4):U.isVector2?(L.boundary=8,L.storage=8):U.isVector3||U.isColor?(L.boundary=16,L.storage=12):U.isVector4?(L.boundary=16,L.storage=16):U.isMatrix3?(L.boundary=48,L.storage=48):U.isMatrix4?(L.boundary=64,L.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),L}function M(U){const L=U.target;L.removeEventListener("dispose",M);const N=f.indexOf(L.__bindingPointIndex);f.splice(N,1),s.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function x(){for(const U in l)s.deleteBuffer(l[U]);f=[],l={},c={}}return{bind:m,update:p,dispose:x}}class N2{constructor(e={}){const{canvas:i=_b(),context:r=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=f;const b=new Uint32Array(4),T=new Int32Array(4);let M=null,x=null;const U=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ci,this.toneMapping=Ya,this.toneMappingExposure=1;const N=this;let G=!1,F=0,P=0,j=null,D=-1,C=null;const H=new Qt,se=new Qt;let te=null;const ue=new mt(0);let he=0,B=i.width,Q=i.height,K=1,Me=null,Te=null;const z=new Qt(0,0,B,Q),ne=new Qt(0,0,B,Q);let ye=!1;const Y=new lm;let de=!1,Ee=!1;const Se=new Xt,Ge=new Xt,He=new re,it=new Qt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function jt(){return j===null?K:1}let q=r;function Mn(w,W){return i.getContext(w,W)}try{const w={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${em}`),i.addEventListener("webglcontextlost",xe,!1),i.addEventListener("webglcontextrestored",we,!1),i.addEventListener("webglcontextcreationerror",Ue,!1),q===null){const W="webgl2";if(q=Mn(W,w),q===null)throw Mn(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ut,pt,Ke,wt,Ye,O,R,ae,pe,be,ve,We,Le,ze,gt,Re,Be,Ze,Xe,Pe,$e,rt,Ot,k;function Ce(){ut=new PA(q),ut.init(),rt=new y2(q,ut),pt=new wA(q,ut,e,rt),Ke=new v2(q,ut),pt.reverseDepthBuffer&&y&&Ke.buffers.depth.setReversed(!0),wt=new IA(q),Ye=new n2,O=new x2(q,ut,Ke,Ye,pt,rt,wt),R=new DA(N),ae=new OA(N),pe=new Wb(q),Ot=new RA(q,pe),be=new zA(q,pe,wt,Ot),ve=new HA(q,be,pe,wt),Xe=new FA(q,pt,O),Re=new NA(Ye),We=new t2(N,R,ae,ut,pt,Ot,Re),Le=new C2(N,Ye),ze=new a2,gt=new u2(ut),Ze=new AA(N,R,ae,Ke,ve,E,m),Be=new p2(N,ve,pt),k=new w2(q,wt,pt,Ke),Pe=new CA(q,ut,wt),$e=new BA(q,ut,wt),wt.programs=We.programs,N.capabilities=pt,N.extensions=ut,N.properties=Ye,N.renderLists=ze,N.shadowMap=Be,N.state=Ke,N.info=wt}Ce();const fe=new A2(N,q);this.xr=fe,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const w=ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(B,Q,!1))},this.getSize=function(w){return w.set(B,Q)},this.setSize=function(w,W,le=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,Q=W,i.width=Math.floor(w*K),i.height=Math.floor(W*K),le===!0&&(i.style.width=w+"px",i.style.height=W+"px"),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(B*K,Q*K).floor()},this.setDrawingBufferSize=function(w,W,le){B=w,Q=W,K=le,i.width=Math.floor(w*le),i.height=Math.floor(W*le),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(H)},this.getViewport=function(w){return w.copy(z)},this.setViewport=function(w,W,le,oe){w.isVector4?z.set(w.x,w.y,w.z,w.w):z.set(w,W,le,oe),Ke.viewport(H.copy(z).multiplyScalar(K).round())},this.getScissor=function(w){return w.copy(ne)},this.setScissor=function(w,W,le,oe){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,W,le,oe),Ke.scissor(se.copy(ne).multiplyScalar(K).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(w){Ke.setScissorTest(ye=w)},this.setOpaqueSort=function(w){Me=w},this.setTransparentSort=function(w){Te=w},this.getClearColor=function(w){return w.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(w=!0,W=!0,le=!0){let oe=0;if(w){let X=!1;if(j!==null){const Ae=j.texture.format;X=Ae===sm||Ae===rm||Ae===am}if(X){const Ae=j.texture.type,Ne=Ae===ha||Ae===Nr||Ae===qo||Ae===Us||Ae===nm||Ae===im,De=Ze.getClearColor(),Ve=Ze.getClearAlpha(),tt=De.r,Je=De.g,Ie=De.b;Ne?(b[0]=tt,b[1]=Je,b[2]=Ie,b[3]=Ve,q.clearBufferuiv(q.COLOR,0,b)):(T[0]=tt,T[1]=Je,T[2]=Ie,T[3]=Ve,q.clearBufferiv(q.COLOR,0,T))}else oe|=q.COLOR_BUFFER_BIT}W&&(oe|=q.DEPTH_BUFFER_BIT),le&&(oe|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xe,!1),i.removeEventListener("webglcontextrestored",we,!1),i.removeEventListener("webglcontextcreationerror",Ue,!1),ze.dispose(),gt.dispose(),Ye.dispose(),R.dispose(),ae.dispose(),ve.dispose(),Ot.dispose(),k.dispose(),We.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Gs),fe.removeEventListener("sessionend",Vs),Ai.stop()};function xe(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const w=wt.autoReset,W=Be.enabled,le=Be.autoUpdate,oe=Be.needsUpdate,X=Be.type;Ce(),wt.autoReset=w,Be.enabled=W,Be.autoUpdate=le,Be.needsUpdate=oe,Be.type=X}function Ue(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){const W=w.target;W.removeEventListener("dispose",et),kt(W)}function kt(w){sn(w),Ye.remove(w)}function sn(w){const W=Ye.get(w).programs;W!==void 0&&(W.forEach(function(le){We.releaseProgram(le)}),w.isShaderMaterial&&We.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,le,oe,X,Ae){W===null&&(W=Ut);const Ne=X.isMesh&&X.matrixWorld.determinant()<0,De=ks(w,W,le,oe,X);Ke.setMaterial(oe,Ne);let Ve=le.index,tt=1;if(oe.wireframe===!0){if(Ve=be.getWireframeAttribute(le),Ve===void 0)return;tt=2}const Je=le.drawRange,Ie=le.attributes.position;let St=Je.start*tt,Nt=(Je.start+Je.count)*tt;Ae!==null&&(St=Math.max(St,Ae.start*tt),Nt=Math.min(Nt,(Ae.start+Ae.count)*tt)),Ve!==null?(St=Math.max(St,0),Nt=Math.min(Nt,Ve.count)):Ie!=null&&(St=Math.max(St,0),Nt=Math.min(Nt,Ie.count));const Pt=Nt-St;if(Pt<0||Pt===1/0)return;Ot.setup(X,oe,De,le,Ve);let En,xt=Pe;if(Ve!==null&&(En=pe.get(Ve),xt=$e,xt.setIndex(En)),X.isMesh)oe.wireframe===!0?(Ke.setLineWidth(oe.wireframeLinewidth*jt()),xt.setMode(q.LINES)):xt.setMode(q.TRIANGLES);else if(X.isLine){let je=oe.linewidth;je===void 0&&(je=1),Ke.setLineWidth(je*jt()),X.isLineSegments?xt.setMode(q.LINES):X.isLineLoop?xt.setMode(q.LINE_LOOP):xt.setMode(q.LINE_STRIP)}else X.isPoints?xt.setMode(q.POINTS):X.isSprite&&xt.setMode(q.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)xt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const je=X._multiDrawStarts,on=X._multiDrawCounts,at=X._multiDrawCount,Dn=Ve?pe.get(Ve).bytesPerElement:1,pa=Ye.get(oe).currentProgram.getUniforms();for(let vn=0;vn<at;vn++)pa.setValue(q,"_gl_DrawID",vn),xt.render(je[vn]/Dn,on[vn])}else if(X.isInstancedMesh)xt.renderInstances(St,Pt,X.count);else if(le.isInstancedBufferGeometry){const je=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,on=Math.min(le.instanceCount,je);xt.renderInstances(St,Pt,on)}else xt.render(St,Pt)};function Mt(w,W,le){w.transparent===!0&&w.side===la&&w.forceSinglePass===!1?(w.side=Gn,w.needsUpdate=!0,Yt(w,W,le),w.side=Ka,w.needsUpdate=!0,Yt(w,W,le),w.side=la):Yt(w,W,le)}this.compile=function(w,W,le=null){le===null&&(le=w),x=gt.get(le),x.init(W),L.push(x),le.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),w!==le&&w.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),x.setupLights();const oe=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let Ne=0;Ne<Ae.length;Ne++){const De=Ae[Ne];Mt(De,le,X),oe.add(De)}else Mt(Ae,le,X),oe.add(Ae)}),L.pop(),x=null,oe},this.compileAsync=function(w,W,le=null){const oe=this.compile(w,W,le);return new Promise(X=>{function Ae(){if(oe.forEach(function(Ne){Ye.get(Ne).currentProgram.isReady()&&oe.delete(Ne)}),oe.size===0){X(w);return}setTimeout(Ae,10)}ut.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let pn=null;function hi(w){pn&&pn(w)}function Gs(){Ai.stop()}function Vs(){Ai.start()}const Ai=new lx;Ai.setAnimationLoop(hi),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(w){pn=w,fe.setAnimationLoop(w),w===null?Ai.stop():Ai.start()},fe.addEventListener("sessionstart",Gs),fe.addEventListener("sessionend",Vs),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(W),W=fe.getCamera()),w.isScene===!0&&w.onBeforeRender(N,w,W,j),x=gt.get(w,L.length),x.init(W),L.push(x),Ge.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Y.setFromProjectionMatrix(Ge),Ee=this.localClippingEnabled,de=Re.init(this.clippingPlanes,Ee),M=ze.get(w,U.length),M.init(),U.push(M),fe.enabled===!0&&fe.isPresenting===!0){const Ae=N.xr.getDepthSensingMesh();Ae!==null&&Ja(Ae,W,-1/0,N.sortObjects)}Ja(w,W,0,N.sortObjects),M.finish(),N.sortObjects===!0&&M.sort(Me,Te),ft=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ft&&Ze.addToRenderList(M,w),this.info.render.frame++,de===!0&&Re.beginShadows();const le=x.state.shadowsArray;Be.render(le,w,W),de===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=M.opaque,X=M.transmissive;if(x.setupLights(),W.isArrayCamera){const Ae=W.cameras;if(X.length>0)for(let Ne=0,De=Ae.length;Ne<De;Ne++){const Ve=Ae[Ne];js(oe,X,w,Ve)}ft&&Ze.render(w);for(let Ne=0,De=Ae.length;Ne<De;Ne++){const Ve=Ae[Ne];Ur(M,w,Ve,Ve.viewport)}}else X.length>0&&js(oe,X,w,W),ft&&Ze.render(w),Ur(M,w,W);j!==null&&(O.updateMultisampleRenderTarget(j),O.updateRenderTargetMipmap(j)),w.isScene===!0&&w.onAfterRender(N,w,W),Ot.resetDefaultState(),D=-1,C=null,L.pop(),L.length>0?(x=L[L.length-1],de===!0&&Re.setGlobalState(N.clippingPlanes,x.state.camera)):x=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function Ja(w,W,le,oe){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)le=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)x.pushLight(w),w.castShadow&&x.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){oe&&it.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ge);const Ne=ve.update(w),De=w.material;De.visible&&M.push(w,Ne,De,le,it.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){const Ne=ve.update(w),De=w.material;if(oe&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),it.copy(w.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),it.copy(Ne.boundingSphere.center)),it.applyMatrix4(w.matrixWorld).applyMatrix4(Ge)),Array.isArray(De)){const Ve=Ne.groups;for(let tt=0,Je=Ve.length;tt<Je;tt++){const Ie=Ve[tt],St=De[Ie.materialIndex];St&&St.visible&&M.push(w,Ne,St,le,it.z,Ie)}}else De.visible&&M.push(w,Ne,De,le,it.z,null)}}const Ae=w.children;for(let Ne=0,De=Ae.length;Ne<De;Ne++)Ja(Ae[Ne],W,le,oe)}function Ur(w,W,le,oe){const X=w.opaque,Ae=w.transmissive,Ne=w.transparent;x.setupLightsView(le),de===!0&&Re.setGlobalState(N.clippingPlanes,le),oe&&Ke.viewport(H.copy(oe)),X.length>0&&$a(X,W,le),Ae.length>0&&$a(Ae,W,le),Ne.length>0&&$a(Ne,W,le),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function js(w,W,le,oe){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[oe.id]===void 0&&(x.state.transmissionRenderTarget[oe.id]=new Dr(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Qo:ha,minFilter:wr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));const Ae=x.state.transmissionRenderTarget[oe.id],Ne=oe.viewport||H;Ae.setSize(Ne.z,Ne.w);const De=N.getRenderTarget();N.setRenderTarget(Ae),N.getClearColor(ue),he=N.getClearAlpha(),he<1&&N.setClearColor(16777215,.5),N.clear(),ft&&Ze.render(le);const Ve=N.toneMapping;N.toneMapping=Ya;const tt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),x.setupLightsView(oe),de===!0&&Re.setGlobalState(N.clippingPlanes,oe),$a(w,le,oe),O.updateMultisampleRenderTarget(Ae),O.updateRenderTargetMipmap(Ae),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ie=0,St=W.length;Ie<St;Ie++){const Nt=W[Ie],Pt=Nt.object,En=Nt.geometry,xt=Nt.material,je=Nt.group;if(xt.side===la&&Pt.layers.test(oe.layers)){const on=xt.side;xt.side=Gn,xt.needsUpdate=!0,mi(Pt,le,oe,En,xt,je),xt.side=on,xt.needsUpdate=!0,Je=!0}}Je===!0&&(O.updateMultisampleRenderTarget(Ae),O.updateRenderTargetMipmap(Ae))}N.setRenderTarget(De),N.setClearColor(ue,he),tt!==void 0&&(oe.viewport=tt),N.toneMapping=Ve}function $a(w,W,le){const oe=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Ae=w.length;X<Ae;X++){const Ne=w[X],De=Ne.object,Ve=Ne.geometry,tt=oe===null?Ne.material:oe,Je=Ne.group;De.layers.test(le.layers)&&mi(De,W,le,Ve,tt,Je)}}function mi(w,W,le,oe,X,Ae){w.onBeforeRender(N,W,le,oe,X,Ae),w.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(N,W,le,oe,w,Ae),X.transparent===!0&&X.side===la&&X.forceSinglePass===!1?(X.side=Gn,X.needsUpdate=!0,N.renderBufferDirect(le,W,oe,X,w,Ae),X.side=Ka,X.needsUpdate=!0,N.renderBufferDirect(le,W,oe,X,w,Ae),X.side=la):N.renderBufferDirect(le,W,oe,X,w,Ae),w.onAfterRender(N,W,le,oe,X,Ae)}function Yt(w,W,le){W.isScene!==!0&&(W=Ut);const oe=Ye.get(w),X=x.state.lights,Ae=x.state.shadowsArray,Ne=X.state.version,De=We.getParameters(w,X.state,Ae,W,le),Ve=We.getProgramCacheKey(De);let tt=oe.programs;oe.environment=w.isMeshStandardMaterial?W.environment:null,oe.fog=W.fog,oe.envMap=(w.isMeshStandardMaterial?ae:R).get(w.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,tt===void 0&&(w.addEventListener("dispose",et),tt=new Map,oe.programs=tt);let Je=tt.get(Ve);if(Je!==void 0){if(oe.currentProgram===Je&&oe.lightsStateVersion===Ne)return Bi(w,De),Je}else De.uniforms=We.getUniforms(w),w.onBeforeCompile(De,N),Je=We.acquireProgram(De,Ve),tt.set(Ve,Je),oe.uniforms=De.uniforms;const Ie=oe.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=Re.uniform),Bi(w,De),oe.needsLights=su(w),oe.lightsStateVersion=Ne,oe.needsLights&&(Ie.ambientLightColor.value=X.state.ambient,Ie.lightProbe.value=X.state.probe,Ie.directionalLights.value=X.state.directional,Ie.directionalLightShadows.value=X.state.directionalShadow,Ie.spotLights.value=X.state.spot,Ie.spotLightShadows.value=X.state.spotShadow,Ie.rectAreaLights.value=X.state.rectArea,Ie.ltc_1.value=X.state.rectAreaLTC1,Ie.ltc_2.value=X.state.rectAreaLTC2,Ie.pointLights.value=X.state.point,Ie.pointLightShadows.value=X.state.pointShadow,Ie.hemisphereLights.value=X.state.hemi,Ie.directionalShadowMap.value=X.state.directionalShadowMap,Ie.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ie.spotShadowMap.value=X.state.spotShadowMap,Ie.spotLightMatrix.value=X.state.spotLightMatrix,Ie.spotLightMap.value=X.state.spotLightMap,Ie.pointShadowMap.value=X.state.pointShadowMap,Ie.pointShadowMatrix.value=X.state.pointShadowMatrix),oe.currentProgram=Je,oe.uniformsList=null,Je}function gn(w){if(w.uniformsList===null){const W=w.currentProgram.getUniforms();w.uniformsList=Xc.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function Bi(w,W){const le=Ye.get(w);le.outputColorSpace=W.outputColorSpace,le.batching=W.batching,le.batchingColor=W.batchingColor,le.instancing=W.instancing,le.instancingColor=W.instancingColor,le.instancingMorph=W.instancingMorph,le.skinning=W.skinning,le.morphTargets=W.morphTargets,le.morphNormals=W.morphNormals,le.morphColors=W.morphColors,le.morphTargetsCount=W.morphTargetsCount,le.numClippingPlanes=W.numClippingPlanes,le.numIntersection=W.numClipIntersection,le.vertexAlphas=W.vertexAlphas,le.vertexTangents=W.vertexTangents,le.toneMapping=W.toneMapping}function ks(w,W,le,oe,X){W.isScene!==!0&&(W=Ut),O.resetTextureUnits();const Ae=W.fog,Ne=oe.isMeshStandardMaterial?W.environment:null,De=j===null?N.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Is,Ve=(oe.isMeshStandardMaterial?ae:R).get(oe.envMap||Ne),tt=oe.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Je=!!le.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ie=!!le.morphAttributes.position,St=!!le.morphAttributes.normal,Nt=!!le.morphAttributes.color;let Pt=Ya;oe.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pt=N.toneMapping);const En=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,xt=En!==void 0?En.length:0,je=Ye.get(oe),on=x.state.lights;if(de===!0&&(Ee===!0||w!==C)){const bn=w===C&&oe.id===D;Re.setState(oe,w,bn)}let at=!1;oe.version===je.__version?(je.needsLights&&je.lightsStateVersion!==on.state.version||je.outputColorSpace!==De||X.isBatchedMesh&&je.batching===!1||!X.isBatchedMesh&&je.batching===!0||X.isBatchedMesh&&je.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&je.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&je.instancing===!1||!X.isInstancedMesh&&je.instancing===!0||X.isSkinnedMesh&&je.skinning===!1||!X.isSkinnedMesh&&je.skinning===!0||X.isInstancedMesh&&je.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&je.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&je.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&je.instancingMorph===!1&&X.morphTexture!==null||je.envMap!==Ve||oe.fog===!0&&je.fog!==Ae||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Re.numPlanes||je.numIntersection!==Re.numIntersection)||je.vertexAlphas!==tt||je.vertexTangents!==Je||je.morphTargets!==Ie||je.morphNormals!==St||je.morphColors!==Nt||je.toneMapping!==Pt||je.morphTargetsCount!==xt)&&(at=!0):(at=!0,je.__version=oe.version);let Dn=je.currentProgram;at===!0&&(Dn=Yt(oe,W,X));let pa=!1,vn=!1,ga=!1;const Ct=Dn.getUniforms(),Jn=je.uniforms;if(Ke.useProgram(Dn.program)&&(pa=!0,vn=!0,ga=!0),oe.id!==D&&(D=oe.id,vn=!0),pa||C!==w){Ke.buffers.depth.getReversed()?(Se.copy(w.projectionMatrix),yb(Se),Sb(Se),Ct.setValue(q,"projectionMatrix",Se)):Ct.setValue(q,"projectionMatrix",w.projectionMatrix),Ct.setValue(q,"viewMatrix",w.matrixWorldInverse);const pi=Ct.map.cameraPosition;pi!==void 0&&pi.setValue(q,He.setFromMatrixPosition(w.matrixWorld)),pt.logarithmicDepthBuffer&&Ct.setValue(q,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Ct.setValue(q,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,vn=!0,ga=!0)}if(X.isSkinnedMesh){Ct.setOptional(q,X,"bindMatrix"),Ct.setOptional(q,X,"bindMatrixInverse");const bn=X.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ct.setValue(q,"boneTexture",bn.boneTexture,O))}X.isBatchedMesh&&(Ct.setOptional(q,X,"batchingTexture"),Ct.setValue(q,"batchingTexture",X._matricesTexture,O),Ct.setOptional(q,X,"batchingIdTexture"),Ct.setValue(q,"batchingIdTexture",X._indirectTexture,O),Ct.setOptional(q,X,"batchingColorTexture"),X._colorsTexture!==null&&Ct.setValue(q,"batchingColorTexture",X._colorsTexture,O));const fn=le.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&Xe.update(X,le,Dn),(vn||je.receiveShadow!==X.receiveShadow)&&(je.receiveShadow=X.receiveShadow,Ct.setValue(q,"receiveShadow",X.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Jn.envMap.value=Ve,Jn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&W.environment!==null&&(Jn.envMapIntensity.value=W.environmentIntensity),vn&&(Ct.setValue(q,"toneMappingExposure",N.toneMappingExposure),je.needsLights&&ru(Jn,ga),Ae&&oe.fog===!0&&Le.refreshFogUniforms(Jn,Ae),Le.refreshMaterialUniforms(Jn,oe,K,Q,x.state.transmissionRenderTarget[w.id]),Xc.upload(q,gn(je),Jn,O)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Xc.upload(q,gn(je),Jn,O),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Ct.setValue(q,"center",X.center),Ct.setValue(q,"modelViewMatrix",X.modelViewMatrix),Ct.setValue(q,"normalMatrix",X.normalMatrix),Ct.setValue(q,"modelMatrix",X.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const bn=oe.uniformsGroups;for(let pi=0,$n=bn.length;pi<$n;pi++){const Ii=bn[pi];k.update(Ii,Dn),k.bind(Ii,Dn)}}return Dn}function ru(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function su(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,W,le){Ye.get(w.texture).__webglTexture=W,Ye.get(w.depthTexture).__webglTexture=le;const oe=Ye.get(w);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=le===void 0,oe.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,W){const le=Ye.get(w);le.__webglFramebuffer=W,le.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,le=0){j=w,F=W,P=le;let oe=!0,X=null,Ae=!1,Ne=!1;if(w){const Ve=Ye.get(w);if(Ve.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(q.FRAMEBUFFER,null),oe=!1;else if(Ve.__webglFramebuffer===void 0)O.setupRenderTarget(w);else if(Ve.__hasExternalTextures)O.rebindTextures(w,Ye.get(w.texture).__webglTexture,Ye.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ie=w.depthTexture;if(Ve.__boundDepthTexture!==Ie){if(Ie!==null&&Ye.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(w)}}const tt=w.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ne=!0);const Je=Ye.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Je[W])?X=Je[W][le]:X=Je[W],Ae=!0):w.samples>0&&O.useMultisampledRTT(w)===!1?X=Ye.get(w).__webglMultisampledFramebuffer:Array.isArray(Je)?X=Je[le]:X=Je,H.copy(w.viewport),se.copy(w.scissor),te=w.scissorTest}else H.copy(z).multiplyScalar(K).floor(),se.copy(ne).multiplyScalar(K).floor(),te=ye;if(Ke.bindFramebuffer(q.FRAMEBUFFER,X)&&oe&&Ke.drawBuffers(w,X),Ke.viewport(H),Ke.scissor(se),Ke.setScissorTest(te),Ae){const Ve=Ye.get(w.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ve.__webglTexture,le)}else if(Ne){const Ve=Ye.get(w.texture),tt=W||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ve.__webglTexture,le||0,tt)}D=-1},this.readRenderTargetPixels=function(w,W,le,oe,X,Ae,Ne){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(De=De[Ne]),De){Ke.bindFramebuffer(q.FRAMEBUFFER,De);try{const Ve=w.texture,tt=Ve.format,Je=Ve.type;if(!pt.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-oe&&le>=0&&le<=w.height-X&&q.readPixels(W,le,oe,X,rt.convert(tt),rt.convert(Je),Ae)}finally{const Ve=j!==null?Ye.get(j).__webglFramebuffer:null;Ke.bindFramebuffer(q.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,W,le,oe,X,Ae,Ne){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(De=De[Ne]),De){const Ve=w.texture,tt=Ve.format,Je=Ve.type;if(!pt.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=w.width-oe&&le>=0&&le<=w.height-X){Ke.bindFramebuffer(q.FRAMEBUFFER,De);const Ie=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ie),q.bufferData(q.PIXEL_PACK_BUFFER,Ae.byteLength,q.STREAM_READ),q.readPixels(W,le,oe,X,rt.convert(tt),rt.convert(Je),0);const St=j!==null?Ye.get(j).__webglFramebuffer:null;Ke.bindFramebuffer(q.FRAMEBUFFER,St);const Nt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await xb(q,Nt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ie),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ae),q.deleteBuffer(Ie),q.deleteSync(Nt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,W=null,le=0){w.isTexture!==!0&&(jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1]);const oe=Math.pow(2,-le),X=Math.floor(w.image.width*oe),Ae=Math.floor(w.image.height*oe),Ne=W!==null?W.x:0,De=W!==null?W.y:0;O.setTexture2D(w,0),q.copyTexSubImage2D(q.TEXTURE_2D,le,0,0,Ne,De,X,Ae),Ke.unbindTexture()},this.copyTextureToTexture=function(w,W,le=null,oe=null,X=0){w.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,w=arguments[1],W=arguments[2],X=arguments[3]||0,le=null);let Ae,Ne,De,Ve,tt,Je,Ie,St,Nt;const Pt=w.isCompressedTexture?w.mipmaps[X]:w.image;le!==null?(Ae=le.max.x-le.min.x,Ne=le.max.y-le.min.y,De=le.isBox3?le.max.z-le.min.z:1,Ve=le.min.x,tt=le.min.y,Je=le.isBox3?le.min.z:0):(Ae=Pt.width,Ne=Pt.height,De=Pt.depth||1,Ve=0,tt=0,Je=0),oe!==null?(Ie=oe.x,St=oe.y,Nt=oe.z):(Ie=0,St=0,Nt=0);const En=rt.convert(W.format),xt=rt.convert(W.type);let je;W.isData3DTexture?(O.setTexture3D(W,0),je=q.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(O.setTexture2DArray(W,0),je=q.TEXTURE_2D_ARRAY):(O.setTexture2D(W,0),je=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,W.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,W.unpackAlignment);const on=q.getParameter(q.UNPACK_ROW_LENGTH),at=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Dn=q.getParameter(q.UNPACK_SKIP_PIXELS),pa=q.getParameter(q.UNPACK_SKIP_ROWS),vn=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Pt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Pt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ve),q.pixelStorei(q.UNPACK_SKIP_ROWS,tt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Je);const ga=w.isDataArrayTexture||w.isData3DTexture,Ct=W.isDataArrayTexture||W.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Jn=Ye.get(w),fn=Ye.get(W),bn=Ye.get(Jn.__renderTarget),pi=Ye.get(fn.__renderTarget);Ke.bindFramebuffer(q.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ke.bindFramebuffer(q.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let $n=0;$n<De;$n++)ga&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ye.get(w).__webglTexture,X,Je+$n),w.isDepthTexture?(Ct&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ye.get(W).__webglTexture,X,Nt+$n),q.blitFramebuffer(Ve,tt,Ae,Ne,Ie,St,Ae,Ne,q.DEPTH_BUFFER_BIT,q.NEAREST)):Ct?q.copyTexSubImage3D(je,X,Ie,St,Nt+$n,Ve,tt,Ae,Ne):q.copyTexSubImage2D(je,X,Ie,St,Nt+$n,Ve,tt,Ae,Ne);Ke.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ct?w.isDataTexture||w.isData3DTexture?q.texSubImage3D(je,X,Ie,St,Nt,Ae,Ne,De,En,xt,Pt.data):W.isCompressedArrayTexture?q.compressedTexSubImage3D(je,X,Ie,St,Nt,Ae,Ne,De,En,Pt.data):q.texSubImage3D(je,X,Ie,St,Nt,Ae,Ne,De,En,xt,Pt):w.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,X,Ie,St,Ae,Ne,En,xt,Pt.data):w.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,X,Ie,St,Pt.width,Pt.height,En,Pt.data):q.texSubImage2D(q.TEXTURE_2D,X,Ie,St,Ae,Ne,En,xt,Pt);q.pixelStorei(q.UNPACK_ROW_LENGTH,on),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,at),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Dn),q.pixelStorei(q.UNPACK_SKIP_ROWS,pa),q.pixelStorei(q.UNPACK_SKIP_IMAGES,vn),X===0&&W.generateMipmaps&&q.generateMipmap(je),Ke.unbindTexture()},this.copyTextureToTexture3D=function(w,W,le=null,oe=null,X=0){return w.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,oe=arguments[1]||null,w=arguments[2],W=arguments[3],X=arguments[4]||0),jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,W,le,oe,X)},this.initRenderTarget=function(w){Ye.get(w).__webglFramebuffer===void 0&&O.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?O.setTextureCube(w,0):w.isData3DTexture?O.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?O.setTexture2DArray(w,0):O.setTexture2D(w,0),Ke.unbindTexture()},this.resetState=function(){F=0,P=0,j=null,Ke.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ua}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Et._getDrawingBufferColorSpace(e),i.unpackColorSpace=Et._getUnpackColorSpace()}}class um{constructor(e,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new mt(e),this.near=i,this.far=r}clone(){return new um(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class D2 extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class px extends Lr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qc=new re,Jc=new re,l_=new Xt,Go=new om,Pc=new tl,Jd=new re,c_=new re;class L2 extends mn{constructor(e=new di,i=new px){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,c=i.count;l<c;l++)Qc.fromBufferAttribute(i,l-1),Jc.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Qc.distanceTo(Jc);e.setAttribute("lineDistance",new Cn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,f=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Pc.copy(r.boundingSphere),Pc.applyMatrix4(l),Pc.radius+=c,e.ray.intersectsSphere(Pc)===!1)return;l_.copy(l).invert(),Go.copy(e.ray).applyMatrix4(l_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=this.isLineSegments?2:1,v=r.index,y=r.attributes.position;if(v!==null){const E=Math.max(0,f.start),b=Math.min(v.count,f.start+f.count);for(let T=E,M=b-1;T<M;T+=p){const x=v.getX(T),U=v.getX(T+1),L=zc(this,e,Go,m,x,U);L&&i.push(L)}if(this.isLineLoop){const T=v.getX(b-1),M=v.getX(E),x=zc(this,e,Go,m,T,M);x&&i.push(x)}}else{const E=Math.max(0,f.start),b=Math.min(y.count,f.start+f.count);for(let T=E,M=b-1;T<M;T+=p){const x=zc(this,e,Go,m,T,T+1);x&&i.push(x)}if(this.isLineLoop){const T=zc(this,e,Go,m,b-1,E);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function zc(s,e,i,r,l,c){const f=s.geometry.attributes.position;if(Qc.fromBufferAttribute(f,l),Jc.fromBufferAttribute(f,c),i.distanceSqToSegment(Qc,Jc,Jd,c_)>r)return;Jd.applyMatrix4(s.matrixWorld);const m=e.ray.origin.distanceTo(Jd);if(!(m<e.near||m>e.far))return{distance:m,point:c_.clone().applyMatrix4(s.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:s}}const u_=new re,f_=new re;class U2 extends L2{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let l=0,c=i.count;l<c;l+=2)u_.fromBufferAttribute(i,l),f_.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+u_.distanceTo(f_);e.setAttribute("lineDistance",new Cn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gx extends Lr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const d_=new Xt,jh=new om,Bc=new tl,Ic=new re;class O2 extends mn{constructor(e=new di,i=new gx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,f=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Bc.copy(r.boundingSphere),Bc.applyMatrix4(l),Bc.radius+=c,e.ray.intersectsSphere(Bc)===!1)return;d_.copy(l).invert(),jh.copy(e.ray).applyMatrix4(d_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=r.index,_=r.attributes.position;if(p!==null){const y=Math.max(0,f.start),E=Math.min(p.count,f.start+f.count);for(let b=y,T=E;b<T;b++){const M=p.getX(b);Ic.fromBufferAttribute(_,M),h_(Ic,M,m,l,e,i,this)}}else{const y=Math.max(0,f.start),E=Math.min(_.count,f.start+f.count);for(let b=y,T=E;b<T;b++)Ic.fromBufferAttribute(_,b),h_(Ic,b,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function h_(s,e,i,r,l,c,f){const d=jh.distanceSqToPoint(s);if(d<i){const m=new re;jh.closestPointToPoint(s,m),m.applyMatrix4(r);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:f})}}class $c extends di{constructor(e=1,i=1,r=1,l=32,c=1,f=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:l,heightSegments:c,openEnded:f,thetaStart:d,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const v=[],_=[],y=[],E=[];let b=0;const T=[],M=r/2;let x=0;U(),f===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new Cn(_,3)),this.setAttribute("normal",new Cn(y,3)),this.setAttribute("uv",new Cn(E,2));function U(){const N=new re,G=new re;let F=0;const P=(i-e)/r;for(let j=0;j<=c;j++){const D=[],C=j/c,H=C*(i-e)+e;for(let se=0;se<=l;se++){const te=se/l,ue=te*m+d,he=Math.sin(ue),B=Math.cos(ue);G.x=H*he,G.y=-C*r+M,G.z=H*B,_.push(G.x,G.y,G.z),N.set(he,P,B).normalize(),y.push(N.x,N.y,N.z),E.push(te,1-C),D.push(b++)}T.push(D)}for(let j=0;j<l;j++)for(let D=0;D<c;D++){const C=T[D][j],H=T[D+1][j],se=T[D+1][j+1],te=T[D][j+1];(e>0||D!==0)&&(v.push(C,H,te),F+=3),(i>0||D!==c-1)&&(v.push(H,se,te),F+=3)}p.addGroup(x,F,0),x+=F}function L(N){const G=b,F=new Rt,P=new re;let j=0;const D=N===!0?e:i,C=N===!0?1:-1;for(let se=1;se<=l;se++)_.push(0,M*C,0),y.push(0,C,0),E.push(.5,.5),b++;const H=b;for(let se=0;se<=l;se++){const ue=se/l*m+d,he=Math.cos(ue),B=Math.sin(ue);P.x=D*B,P.y=M*C,P.z=D*he,_.push(P.x,P.y,P.z),y.push(0,C,0),F.x=he*.5+.5,F.y=B*.5*C+.5,E.push(F.x,F.y),b++}for(let se=0;se<l;se++){const te=G+se,ue=H+se;N===!0?v.push(ue,ue+1,te):v.push(ue+1,ue,te),j+=3}p.addGroup(x,j,N===!0?1:2),x+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $c(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vo extends Lr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Z_,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vx extends mn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const $d=new Xt,m_=new re,p_=new re;class P2{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lm,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;m_.setFromMatrixPosition(e.matrixWorld),i.position.copy(m_),p_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(p_),i.updateMatrixWorld(),$d.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply($d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class z2 extends P2{constructor(){super(new cx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class B2 extends vx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new z2}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class I2 extends vx{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class F2 extends U2{constructor(e=10,i=10,r=4473924,l=8947848){r=new mt(r),l=new mt(l);const c=i/2,f=e/i,d=e/2,m=[],p=[];for(let y=0,E=0,b=-d;y<=i;y++,b+=f){m.push(-d,0,b,d,0,b),m.push(b,0,-d,b,0,d);const T=y===c?r:l;T.toArray(p,E),E+=3,T.toArray(p,E),E+=3,T.toArray(p,E),E+=3,T.toArray(p,E),E+=3}const v=new di;v.setAttribute("position",new Cn(m,3)),v.setAttribute("color",new Cn(p,3));const _=new px({vertexColors:!0,toneMapped:!1});super(v,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:em}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=em);function H2(){const s=$.useRef(null),e=$.useRef(null),i=$.useRef(null),r=$.useRef(null),l=$.useRef(null),c=$.useRef(null),f=$.useRef(null),d=$.useRef(null),[m,p]=$.useState(!1),[v,_]=$.useState("pedestrian"),[y,E]=$.useState("overhead"),[b,T]=$.useState(!0),[M,x]=$.useState(!0);$.useEffect(()=>{if(!s.current)return;const G=new D2;G.background=new mt(658983),G.fog=new um(658983,50,200),e.current=G;const F=new ui(60,s.current.clientWidth/s.current.clientHeight,.1,1e3);F.position.set(0,30,-30),F.lookAt(0,0,20),r.current=F;const P=new N2({antialias:!0});P.setSize(s.current.clientWidth,s.current.clientHeight),P.shadowMap.enabled=!0,s.current.appendChild(P.domElement),i.current=P;const j=new I2(4210816,.5);G.add(j);const D=new B2(16777215,.8);D.position.set(10,20,10),D.castShadow=!0,G.add(D);const C=new F2(100,50,4364769,1712174);C.position.y=-1.5,G.add(C);const H=new nl(10,100),se=new Vo({color:2963272,roughness:.8}),te=new Hn(H,se);te.rotation.x=-Math.PI/2,te.position.y=-1.49,G.add(te);for(let ye=0;ye<10;ye++){const Y=new Za(.3,.01,3),de=new Vo({color:16777215,emissive:16777215,emissiveIntensity:.5}),Ee=new Hn(Y,de);Ee.position.set(0,-1.48,ye*10-5),G.add(Ee)}const ue=new Wo,he=new Hn(new Za(2,1.5,4.5),new Vo({color:4364769,metalness:.7,roughness:.3}));he.position.y=.75,ue.add(he);const B=new Vo({color:1711930,transparent:!0,opacity:.7,metalness:.9,roughness:.1}),Q=new Hn(new Za(1.8,.8,.1),B);Q.position.set(0,1.2,1.5),ue.add(Q);const K=new $c(.3,.3,.4,16),Me=new Vo({color:6717162,emissive:6717162,emissiveIntensity:.5}),Te=new Hn(K,Me);Te.position.y=1.8,ue.add(Te),ue.position.set(0,0,0),G.add(ue),c.current=ue,d.current=new $h,d.current.setScenario(v);const z=()=>{!s.current||!F||!P||(F.aspect=s.current.clientWidth/s.current.clientHeight,F.updateProjectionMatrix(),P.setSize(s.current.clientWidth,s.current.clientHeight))};window.addEventListener("resize",z);const ne=()=>{if(f.current=requestAnimationFrame(ne),m&&d.current){const ye=d.current.generateFrame(16),{points:Y,colors:de}=hE(ye.lidar,ye.vehicle);U(G,Y,de);const Ee=ue.children.find(Se=>Se.geometry instanceof $c);Ee&&(Ee.rotation.y+=.1),y==="follow"&&(F.position.x=0+Math.sin(Date.now()*3e-4)*2,F.position.z=-25+Math.cos(Date.now()*5e-4)*5,F.lookAt(0,0,10))}P.render(G,F)};return ne(),()=>{window.removeEventListener("resize",z),f.current&&cancelAnimationFrame(f.current),s.current&&P.domElement&&s.current.removeChild(P.domElement),P.dispose()}},[]),$.useEffect(()=>{if(!r.current)return;const G=r.current;switch(y){case"overhead":G.position.set(0,30,-30),G.lookAt(0,0,20);break;case"follow":G.position.set(0,8,-25),G.lookAt(0,0,10);break;case"side":G.position.set(25,10,0),G.lookAt(0,0,0);break;case"driver":G.position.set(0,2,-2),G.lookAt(0,1,10);break}},[y]),$.useEffect(()=>{d.current&&m&&d.current.setScenario(v)},[v,m]);const U=(G,F,P)=>{if(l.current&&(G.remove(l.current),l.current.geometry.dispose(),l.current.material.dispose()),!M)return;const j=new di;j.setAttribute("position",new Cn(F,3)),j.setAttribute("color",new Cn(P,3));const D=new gx({size:.15,vertexColors:!0,transparent:!0,opacity:.8}),C=new O2(j,D);G.add(C),l.current=C},L=()=>{p(!0),d.current.reset(),d.current.setScenario(v)},N=()=>{p(!1),l.current&&e.current&&(e.current.remove(l.current),l.current=null)};return g.jsxs("div",{className:"page",children:[g.jsxs("div",{className:"page-header",children:[g.jsx("h2",{children:"3D Sensor Visualization"}),g.jsx("p",{children:"Immersive view of autonomous vehicle sensor data and point clouds"})]}),g.jsx("div",{className:"card",children:g.jsxs("div",{className:"viz-controls",children:[g.jsxs("div",{className:"control-group",children:[g.jsx("label",{className:"control-label",children:"Scenario"}),g.jsxs("select",{className:"control-select",value:v,onChange:G=>_(G.target.value),children:[g.jsx("option",{value:"normal",children:"Normal Driving"}),g.jsx("option",{value:"pedestrian",children:"Pedestrian Crossing"}),g.jsx("option",{value:"suddenBrake",children:"Sudden Brake"}),g.jsx("option",{value:"laneChange",children:"Lane Change"}),g.jsx("option",{value:"intersection",children:"Intersection"})]})]}),g.jsxs("div",{className:"control-group",children:[g.jsx("label",{className:"control-label",children:"View Mode"}),g.jsxs("select",{className:"control-select",value:y,onChange:G=>E(G.target.value),children:[g.jsx("option",{value:"overhead",children:"Overhead View"}),g.jsx("option",{value:"follow",children:"Following View"}),g.jsx("option",{value:"side",children:"Side View"}),g.jsx("option",{value:"driver",children:"Driver POV"})]})]}),g.jsx("div",{className:"control-group",children:g.jsxs("label",{className:"control-label",children:[g.jsx("input",{type:"checkbox",checked:b,onChange:G=>T(G.target.checked)})," ","Show Grid"]})}),g.jsx("div",{className:"control-group",children:g.jsxs("label",{className:"control-label",children:[g.jsx("input",{type:"checkbox",checked:M,onChange:G=>x(G.target.checked)})," ","Show Point Cloud"]})}),g.jsx("div",{className:"button-group",children:m?g.jsx("button",{className:"btn btn-danger",onClick:N,children:"Stop"}):g.jsx("button",{className:"btn btn-primary",onClick:L,children:"Start Visualization"})})]})}),g.jsx("div",{className:"card",children:g.jsx("div",{ref:s,style:{width:"100%",height:"600px",borderRadius:"0.5rem",overflow:"hidden",background:"#0a0e27"}})}),g.jsxs("div",{className:"grid-3",children:[g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"LiDAR System"}),g.jsxs("div",{className:"info-list",children:[g.jsxs("div",{className:"info-item",children:[g.jsx("span",{className:"info-label",children:"Type:"}),g.jsx("span",{className:"info-value",children:"360° Rotating"})]}),g.jsxs("div",{className:"info-item",children:[g.jsx("span",{className:"info-label",children:"Range:"}),g.jsx("span",{className:"info-value",children:"200m"})]}),g.jsxs("div",{className:"info-item",children:[g.jsx("span",{className:"info-label",children:"Resolution:"}),g.jsx("span",{className:"info-value",children:"0.1° angular"})]}),g.jsxs("div",{className:"info-item",children:[g.jsx("span",{className:"info-label",children:"Update Rate:"}),g.jsx("span",{className:"info-value",children:"10 Hz"})]})]})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Camera Array"}),g.jsxs("div",{className:"info-list",children:[g.jsxs("div",{className:"info-item",children:[g.jsx("span",{className:"info-label",children:"Cameras:"}),g.jsx("span",{className:"info-value",children:"8 total (360° coverage)"})]}),g.jsxs("div",{className:"info-item",children:[g.jsx("span",{className:"info-label",children:"Resolution:"}),g.jsx("span",{className:"info-value",children:"1920x1080 @ 30fps"})]}),g.jsxs("div",{className:"info-item",children:[g.jsx("span",{className:"info-label",children:"FOV:"}),g.jsx("span",{className:"info-value",children:"120° per camera"})]}),g.jsxs("div",{className:"info-item",children:[g.jsx("span",{className:"info-label",children:"HDR:"}),g.jsx("span",{className:"info-value",children:"Yes"})]})]})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Radar System"}),g.jsxs("div",{className:"info-list",children:[g.jsxs("div",{className:"info-item",children:[g.jsx("span",{className:"info-label",children:"Type:"}),g.jsx("span",{className:"info-value",children:"77 GHz FMCW"})]}),g.jsxs("div",{className:"info-item",children:[g.jsx("span",{className:"info-label",children:"Range:"}),g.jsx("span",{className:"info-value",children:"250m"})]}),g.jsxs("div",{className:"info-item",children:[g.jsx("span",{className:"info-label",children:"Velocity Resolution:"}),g.jsx("span",{className:"info-value",children:"±0.1 m/s"})]}),g.jsxs("div",{className:"info-item",children:[g.jsx("span",{className:"info-label",children:"Update Rate:"}),g.jsx("span",{className:"info-value",children:"20 Hz"})]})]})]})]})]})}function G2(){const[s,e]=$.useState({hiddenDim:64,numLayers:4,numHeads:4,confidenceThreshold:.75,predictionWindow:500,kalmanProcessNoise:.001,kalmanMeasurementNoise:.1,fusionWindowMs:3e3,handVelocityWeight:1,gazeVelocityWeight:.8,vehicleAccelWeight:1.2,pressureGradientWeight:1.5,uncertaintyWeight:.6}),[i,r]=$.useState({conservative:{confidenceThreshold:.85,predictionWindow:600,uncertaintyWeight:.8},balanced:{confidenceThreshold:.75,predictionWindow:500,uncertaintyWeight:.6},aggressive:{confidenceThreshold:.65,predictionWindow:400,uncertaintyWeight:.4}}),l=(d,m)=>{e(p=>({...p,[d]:parseFloat(m)||0}))},c=d=>{e(m=>({...m,...i[d]}))},f=j2(s);return g.jsxs("div",{className:"page",children:[g.jsxs("div",{className:"page-header",children:[g.jsx("h2",{children:"Parameter Tuning"}),g.jsx("p",{children:"Adjust model and system parameters for optimal intervention prediction"})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Presets"}),g.jsxs("div",{className:"preset-buttons",children:[g.jsx("button",{className:"btn btn-secondary",onClick:()=>c("conservative"),children:"Conservative (High Precision)"}),g.jsx("button",{className:"btn btn-secondary",onClick:()=>c("balanced"),children:"Balanced (Default)"}),g.jsx("button",{className:"btn btn-secondary",onClick:()=>c("aggressive"),children:"Aggressive (High Recall)"})]})]}),g.jsxs("div",{className:"grid-2",children:[g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Model Architecture"}),g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Hidden Dimension: ",s.hiddenDim]}),g.jsx("input",{type:"range",className:"slider",min:"32",max:"128",step:"16",value:s.hiddenDim,onChange:d=>l("hiddenDim",d.target.value)}),g.jsx("div",{className:"control-hint",children:"Affects model capacity and parameter count. Higher = more expressive but slower."})]}),g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Number of Layers: ",s.numLayers]}),g.jsx("input",{type:"range",className:"slider",min:"2",max:"8",step:"1",value:s.numLayers,onChange:d=>l("numLayers",d.target.value)}),g.jsx("div",{className:"control-hint",children:"Depth of the network. More layers can capture complex patterns."})]}),g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Attention Heads: ",s.numHeads]}),g.jsx("input",{type:"range",className:"slider",min:"2",max:"8",step:"1",value:s.numHeads,onChange:d=>l("numHeads",d.target.value)}),g.jsx("div",{className:"control-hint",children:"Multi-head attention for capturing different feature interactions."})]}),g.jsxs("div",{className:"parameter-info",children:[g.jsx("h4",{children:"Estimated Parameters"}),g.jsx("div",{className:"metric-value",children:V2(s).toLocaleString()})]})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Prediction Thresholds"}),g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Confidence Threshold: ",s.confidenceThreshold.toFixed(2)]}),g.jsx("input",{type:"range",className:"slider",min:"0.5",max:"0.95",step:"0.05",value:s.confidenceThreshold,onChange:d=>l("confidenceThreshold",d.target.value)}),g.jsx("div",{className:"control-hint",children:"Minimum confidence to trigger intervention alert. Higher = fewer false positives."})]}),g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Prediction Window: ",s.predictionWindow,"ms"]}),g.jsx("input",{type:"range",className:"slider",min:"200",max:"800",step:"50",value:s.predictionWindow,onChange:d=>l("predictionWindow",d.target.value)}),g.jsx("div",{className:"control-hint",children:"How far ahead to predict interventions. Longer = more lead time but less accuracy."})]}),g.jsxs("div",{className:"tradeoff-viz",children:[g.jsx("h4",{children:"Precision vs Recall Tradeoff"}),g.jsxs("div",{className:"tradeoff-slider",children:[g.jsx("span",{className:"tradeoff-label",children:"High Precision"}),g.jsx("div",{className:"tradeoff-indicator",style:{left:`${(s.confidenceThreshold-.5)/.45*100}%`}}),g.jsx("span",{className:"tradeoff-label",children:"High Recall"})]})]})]})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Sensor Fusion Parameters"}),g.jsxs("div",{className:"grid-2",children:[g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Kalman Process Noise: ",s.kalmanProcessNoise.toFixed(4)]}),g.jsx("input",{type:"range",className:"slider",min:"0.0001",max:"0.01",step:"0.0001",value:s.kalmanProcessNoise,onChange:d=>l("kalmanProcessNoise",d.target.value)}),g.jsx("div",{className:"control-hint",children:"Model uncertainty in system dynamics. Lower = trust the model more."})]}),g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Kalman Measurement Noise: ",s.kalmanMeasurementNoise.toFixed(2)]}),g.jsx("input",{type:"range",className:"slider",min:"0.01",max:"1.0",step:"0.01",value:s.kalmanMeasurementNoise,onChange:d=>l("kalmanMeasurementNoise",d.target.value)}),g.jsx("div",{className:"control-hint",children:"Sensor measurement uncertainty. Lower = trust sensors more."})]}),g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Fusion Window: ",s.fusionWindowMs,"ms"]}),g.jsx("input",{type:"range",className:"slider",min:"1000",max:"5000",step:"500",value:s.fusionWindowMs,onChange:d=>l("fusionWindowMs",d.target.value)}),g.jsx("div",{className:"control-hint",children:"Historical data window for feature extraction. Longer = more context."})]})]})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Feature Weights"}),g.jsx("p",{style:{color:"#a0aec0",marginBottom:"1.5rem"},children:"Adjust the relative importance of different sensor modalities in the prediction model."}),g.jsxs("div",{className:"grid-2",children:[g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Hand Velocity Weight: ",s.handVelocityWeight.toFixed(2)]}),g.jsx("input",{type:"range",className:"slider",min:"0.2",max:"2.0",step:"0.1",value:s.handVelocityWeight,onChange:d=>l("handVelocityWeight",d.target.value)})]}),g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Gaze Velocity Weight: ",s.gazeVelocityWeight.toFixed(2)]}),g.jsx("input",{type:"range",className:"slider",min:"0.2",max:"2.0",step:"0.1",value:s.gazeVelocityWeight,onChange:d=>l("gazeVelocityWeight",d.target.value)})]}),g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Vehicle Accel Weight: ",s.vehicleAccelWeight.toFixed(2)]}),g.jsx("input",{type:"range",className:"slider",min:"0.2",max:"2.0",step:"0.1",value:s.vehicleAccelWeight,onChange:d=>l("vehicleAccelWeight",d.target.value)})]}),g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Pressure Gradient Weight: ",s.pressureGradientWeight.toFixed(2)]}),g.jsx("input",{type:"range",className:"slider",min:"0.2",max:"2.0",step:"0.1",value:s.pressureGradientWeight,onChange:d=>l("pressureGradientWeight",d.target.value)})]}),g.jsxs("div",{className:"control-group",children:[g.jsxs("label",{className:"control-label",children:["Uncertainty Weight: ",s.uncertaintyWeight.toFixed(2)]}),g.jsx("input",{type:"range",className:"slider",min:"0.2",max:"2.0",step:"0.1",value:s.uncertaintyWeight,onChange:d=>l("uncertaintyWeight",d.target.value)})]})]}),g.jsxs("div",{className:"feature-weights-viz",children:[g.jsx("h4",{children:"Relative Feature Importance"}),g.jsx("div",{className:"weights-bars",children:[{name:"Hand Velocity",value:s.handVelocityWeight},{name:"Gaze Velocity",value:s.gazeVelocityWeight},{name:"Vehicle Accel",value:s.vehicleAccelWeight},{name:"Pressure Grad",value:s.pressureGradientWeight},{name:"Uncertainty",value:s.uncertaintyWeight}].map((d,m)=>{const v=d.value/2*100;return g.jsxs("div",{className:"weight-bar-item",children:[g.jsx("div",{className:"weight-name",children:d.name}),g.jsx("div",{className:"weight-bar-container",children:g.jsx("div",{className:"weight-bar",style:{width:`${v}%`}})}),g.jsx("div",{className:"weight-value",children:d.value.toFixed(2)})]},m)})})]})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Estimated Performance Impact"}),g.jsxs("div",{className:"grid-4",children:[g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Precision"}),g.jsxs("div",{className:"metric-value",children:[(f.precision*100).toFixed(1),"%"]})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Recall"}),g.jsxs("div",{className:"metric-value",children:[(f.recall*100).toFixed(1),"%"]})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"F1 Score"}),g.jsxs("div",{className:"metric-value",children:[(f.f1*100).toFixed(1),"%"]})]}),g.jsxs("div",{className:"metric",children:[g.jsx("div",{className:"metric-label",children:"Latency"}),g.jsxs("div",{className:"metric-value",children:[f.latency.toFixed(0),g.jsx("span",{className:"metric-unit",children:"ms"})]})]})]}),g.jsxs("div",{className:"performance-notes",children:[g.jsx("h4",{children:"Notes"}),g.jsxs("ul",{children:[g.jsx("li",{children:"These are estimated values based on parameter choices"}),g.jsx("li",{children:"Actual performance depends on training data quality and distribution"}),g.jsx("li",{children:"Deploy to test environment to validate performance metrics"}),g.jsx("li",{children:"Consider A/B testing different parameter configurations with real drivers"})]})]})]}),g.jsx("style",{jsx:!0,children:`
        .preset-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .control-hint {
          color: #a0aec0;
          font-size: 0.85rem;
          margin-top: 0.5rem;
          font-style: italic;
        }

        .parameter-info {
          margin-top: 1.5rem;
          padding: 1rem;
          background: rgba(66, 153, 225, 0.1);
          border-radius: 0.5rem;
          text-align: center;
        }

        .parameter-info h4 {
          color: #a0aec0;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .parameter-info .metric-value {
          font-size: 2rem;
        }

        .tradeoff-viz {
          margin-top: 1.5rem;
          padding: 1rem;
          background: rgba(10, 14, 39, 0.5);
          border-radius: 0.5rem;
        }

        .tradeoff-viz h4 {
          color: #4299e1;
          margin-bottom: 1rem;
          text-align: center;
        }

        .tradeoff-slider {
          position: relative;
          height: 40px;
          background: linear-gradient(90deg, #48bb78, #ed8936, #f56565);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 1rem;
        }

        .tradeoff-label {
          color: white;
          font-weight: 600;
          font-size: 0.85rem;
          z-index: 1;
        }

        .tradeoff-indicator {
          position: absolute;
          width: 4px;
          height: 100%;
          background: white;
          box-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
          transition: left 0.3s ease;
        }

        .feature-weights-viz {
          margin-top: 2rem;
          padding: 1.5rem;
          background: rgba(10, 14, 39, 0.3);
          border-radius: 0.5rem;
        }

        .feature-weights-viz h4 {
          color: #4299e1;
          margin-bottom: 1rem;
        }

        .weights-bars {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .weight-bar-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .weight-name {
          min-width: 140px;
          color: #a0aec0;
        }

        .weight-bar-container {
          flex: 1;
          height: 24px;
          background: rgba(10, 14, 39, 0.8);
          border-radius: 12px;
          overflow: hidden;
        }

        .weight-bar {
          height: 100%;
          background: linear-gradient(90deg, #4299e1, #667eea);
          transition: width 0.3s ease;
          border-radius: 12px;
        }

        .weight-value {
          min-width: 50px;
          text-align: right;
          color: #4299e1;
          font-weight: 600;
        }

        .performance-notes {
          margin-top: 1.5rem;
          padding: 1rem;
          background: rgba(237, 137, 54, 0.1);
          border: 1px solid rgba(237, 137, 54, 0.3);
          border-radius: 0.5rem;
        }

        .performance-notes h4 {
          color: #ed8936;
          margin-bottom: 0.75rem;
        }

        .performance-notes ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .performance-notes li {
          color: #cbd5e0;
          padding: 0.5rem 0;
          padding-left: 1.5rem;
          position: relative;
        }

        .performance-notes li:before {
          content: '→';
          color: #ed8936;
          position: absolute;
          left: 0;
        }
      `})]})}function V2(s){const{hiddenDim:e,numLayers:i,numHeads:r}=s,l=128,c=1;let f=l*e+e;return f+=(i-1)*(e*e+e),f+=4*(e*e+e),f+=(i-1)*(e*e+e),f+=e*c+c,Math.floor(f)}function j2(s){const{confidenceThreshold:e,predictionWindow:i,hiddenDim:r,numLayers:l}=s,c=.75+(e-.75)*.3,f=.95-(e-.5)*.4,d=2*c*f/(c+f),m=20,p=r/64*(l/4)*15,v=i/100,_=m+p+v;return{precision:c,recall:f,f1:d,latency:_}}function k2(){const s=zi(),[e,i]=$.useState(!1),r=[{path:"/",label:"Home"},{path:"/capture",label:"Live Capture"},{path:"/prediction",label:"Prediction"},{path:"/explorer",label:"Data Explorer"},{path:"/visualization",label:"3D Viz"},{path:"/tuning",label:"Parameters"}];return g.jsxs("nav",{className:"main-nav",children:[g.jsx("div",{className:"nav-brand",children:g.jsxs("div",{className:"brand-text",children:[g.jsx("h1",{children:"Delby AI"}),g.jsx("p",{children:"Sensor Data Platform for Autonomous Vehicles"})]})}),g.jsx("button",{className:"nav-toggle",onClick:()=>i(!e),"aria-label":"Toggle menu",children:"☰"}),g.jsx("div",{className:`nav-links ${e?"open":""}`,children:r.map(l=>g.jsx(Rr,{to:l.path,className:s.pathname===l.path?"active":"",onClick:()=>i(!1),children:l.label},l.path))})]})}function W2(){return g.jsx(nE,{basename:"/demo-shadow-to-predictor-multimodal-expert-in",children:g.jsxs("div",{className:"app",children:[g.jsx(k2,{}),g.jsx("main",{className:"main-content",children:g.jsxs(LM,{children:[g.jsx(Mr,{path:"/",element:g.jsx(dE,{})}),g.jsx(Mr,{path:"/capture",element:g.jsx(pE,{})}),g.jsx(Mr,{path:"/prediction",element:g.jsx(bE,{})}),g.jsx(Mr,{path:"/explorer",element:g.jsx(wE,{})}),g.jsx(Mr,{path:"/visualization",element:g.jsx(H2,{})}),g.jsx(Mr,{path:"/tuning",element:g.jsx(G2,{})})]})})]})})}OS.createRoot(document.getElementById("root")).render(g.jsx(AS.StrictMode,{children:g.jsx(W2,{})}));
