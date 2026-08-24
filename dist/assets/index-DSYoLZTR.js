function zf(o,c){for(var u=0;u<c.length;u++){const d=c[u];if(typeof d!="string"&&!Array.isArray(d)){for(const h in d)if(h!=="default"&&!(h in o)){const v=Object.getOwnPropertyDescriptor(d,h);v&&Object.defineProperty(o,h,v.get?v:{enumerable:!0,get:()=>d[h]})}}}return Object.freeze(Object.defineProperty(o,Symbol.toStringTag,{value:"Module"}))}(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))d(h);new MutationObserver(h=>{for(const v of h)if(v.type==="childList")for(const b of v.addedNodes)b.tagName==="LINK"&&b.rel==="modulepreload"&&d(b)}).observe(document,{childList:!0,subtree:!0});function u(h){const v={};return h.integrity&&(v.integrity=h.integrity),h.referrerPolicy&&(v.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?v.credentials="include":h.crossOrigin==="anonymous"?v.credentials="omit":v.credentials="same-origin",v}function d(h){if(h.ep)return;h.ep=!0;const v=u(h);fetch(h.href,v)}})();function kc(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Ka={exports:{}},Pr={},Qa={exports:{}},Z={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tc;function Of(){if(tc)return Z;tc=1;var o=Symbol.for("react.element"),c=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),v=Symbol.for("react.provider"),b=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),D=Symbol.for("react.memo"),M=Symbol.for("react.lazy"),_=Symbol.iterator;function V(g){return g===null||typeof g!="object"?null:(g=_&&g[_]||g["@@iterator"],typeof g=="function"?g:null)}var te={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,L={};function R(g,N,J){this.props=g,this.context=N,this.refs=L,this.updater=J||te}R.prototype.isReactComponent={},R.prototype.setState=function(g,N){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,N,"setState")},R.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function q(){}q.prototype=R.prototype;function G(g,N,J){this.props=g,this.context=N,this.refs=L,this.updater=J||te}var Y=G.prototype=new q;Y.constructor=G,T(Y,R.prototype),Y.isPureReactComponent=!0;var X=Array.isArray,be=Object.prototype.hasOwnProperty,ke={current:null},_e={key:!0,ref:!0,__self:!0,__source:!0};function Re(g,N,J){var ee,re={},le=null,se=null;if(N!=null)for(ee in N.ref!==void 0&&(se=N.ref),N.key!==void 0&&(le=""+N.key),N)be.call(N,ee)&&!_e.hasOwnProperty(ee)&&(re[ee]=N[ee]);var ae=arguments.length-2;if(ae===1)re.children=J;else if(1<ae){for(var fe=Array(ae),Ge=0;Ge<ae;Ge++)fe[Ge]=arguments[Ge+2];re.children=fe}if(g&&g.defaultProps)for(ee in ae=g.defaultProps,ae)re[ee]===void 0&&(re[ee]=ae[ee]);return{$$typeof:o,type:g,key:le,ref:se,props:re,_owner:ke.current}}function pt(g,N){return{$$typeof:o,type:g.type,key:N,ref:g.ref,props:g.props,_owner:g._owner}}function Ke(g){return typeof g=="object"&&g!==null&&g.$$typeof===o}function jt(g){var N={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(J){return N[J]})}var ht=/\/+/g;function Qe(g,N){return typeof g=="object"&&g!==null&&g.key!=null?jt(""+g.key):N.toString(36)}function at(g,N,J,ee,re){var le=typeof g;(le==="undefined"||le==="boolean")&&(g=null);var se=!1;if(g===null)se=!0;else switch(le){case"string":case"number":se=!0;break;case"object":switch(g.$$typeof){case o:case c:se=!0}}if(se)return se=g,re=re(se),g=ee===""?"."+Qe(se,0):ee,X(re)?(J="",g!=null&&(J=g.replace(ht,"$&/")+"/"),at(re,N,J,"",function(Ge){return Ge})):re!=null&&(Ke(re)&&(re=pt(re,J+(!re.key||se&&se.key===re.key?"":(""+re.key).replace(ht,"$&/")+"/")+g)),N.push(re)),1;if(se=0,ee=ee===""?".":ee+":",X(g))for(var ae=0;ae<g.length;ae++){le=g[ae];var fe=ee+Qe(le,ae);se+=at(le,N,J,fe,re)}else if(fe=V(g),typeof fe=="function")for(g=fe.call(g),ae=0;!(le=g.next()).done;)le=le.value,fe=ee+Qe(le,ae++),se+=at(le,N,J,fe,re);else if(le==="object")throw N=String(g),Error("Objects are not valid as a React child (found: "+(N==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":N)+"). If you meant to render a collection of children, use an array instead.");return se}function gt(g,N,J){if(g==null)return g;var ee=[],re=0;return at(g,ee,"","",function(le){return N.call(J,le,re++)}),ee}function Ae(g){if(g._status===-1){var N=g._result;N=N(),N.then(function(J){(g._status===0||g._status===-1)&&(g._status=1,g._result=J)},function(J){(g._status===0||g._status===-1)&&(g._status=2,g._result=J)}),g._status===-1&&(g._status=0,g._result=N)}if(g._status===1)return g._result.default;throw g._result}var ge={current:null},U={transition:null},K={ReactCurrentDispatcher:ge,ReactCurrentBatchConfig:U,ReactCurrentOwner:ke};function A(){throw Error("act(...) is not supported in production builds of React.")}return Z.Children={map:gt,forEach:function(g,N,J){gt(g,function(){N.apply(this,arguments)},J)},count:function(g){var N=0;return gt(g,function(){N++}),N},toArray:function(g){return gt(g,function(N){return N})||[]},only:function(g){if(!Ke(g))throw Error("React.Children.only expected to receive a single React element child.");return g}},Z.Component=R,Z.Fragment=u,Z.Profiler=h,Z.PureComponent=G,Z.StrictMode=d,Z.Suspense=j,Z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=K,Z.act=A,Z.cloneElement=function(g,N,J){if(g==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+g+".");var ee=T({},g.props),re=g.key,le=g.ref,se=g._owner;if(N!=null){if(N.ref!==void 0&&(le=N.ref,se=ke.current),N.key!==void 0&&(re=""+N.key),g.type&&g.type.defaultProps)var ae=g.type.defaultProps;for(fe in N)be.call(N,fe)&&!_e.hasOwnProperty(fe)&&(ee[fe]=N[fe]===void 0&&ae!==void 0?ae[fe]:N[fe])}var fe=arguments.length-2;if(fe===1)ee.children=J;else if(1<fe){ae=Array(fe);for(var Ge=0;Ge<fe;Ge++)ae[Ge]=arguments[Ge+2];ee.children=ae}return{$$typeof:o,type:g.type,key:re,ref:le,props:ee,_owner:se}},Z.createContext=function(g){return g={$$typeof:b,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},g.Provider={$$typeof:v,_context:g},g.Consumer=g},Z.createElement=Re,Z.createFactory=function(g){var N=Re.bind(null,g);return N.type=g,N},Z.createRef=function(){return{current:null}},Z.forwardRef=function(g){return{$$typeof:C,render:g}},Z.isValidElement=Ke,Z.lazy=function(g){return{$$typeof:M,_payload:{_status:-1,_result:g},_init:Ae}},Z.memo=function(g,N){return{$$typeof:D,type:g,compare:N===void 0?null:N}},Z.startTransition=function(g){var N=U.transition;U.transition={};try{g()}finally{U.transition=N}},Z.unstable_act=A,Z.useCallback=function(g,N){return ge.current.useCallback(g,N)},Z.useContext=function(g){return ge.current.useContext(g)},Z.useDebugValue=function(){},Z.useDeferredValue=function(g){return ge.current.useDeferredValue(g)},Z.useEffect=function(g,N){return ge.current.useEffect(g,N)},Z.useId=function(){return ge.current.useId()},Z.useImperativeHandle=function(g,N,J){return ge.current.useImperativeHandle(g,N,J)},Z.useInsertionEffect=function(g,N){return ge.current.useInsertionEffect(g,N)},Z.useLayoutEffect=function(g,N){return ge.current.useLayoutEffect(g,N)},Z.useMemo=function(g,N){return ge.current.useMemo(g,N)},Z.useReducer=function(g,N,J){return ge.current.useReducer(g,N,J)},Z.useRef=function(g){return ge.current.useRef(g)},Z.useState=function(g){return ge.current.useState(g)},Z.useSyncExternalStore=function(g,N,J){return ge.current.useSyncExternalStore(g,N,J)},Z.useTransition=function(){return ge.current.useTransition()},Z.version="18.3.1",Z}var nc;function lo(){return nc||(nc=1,Qa.exports=Of()),Qa.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rc;function Af(){if(rc)return Pr;rc=1;var o=lo(),c=Symbol.for("react.element"),u=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,h=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,v={key:!0,ref:!0,__self:!0,__source:!0};function b(C,j,D){var M,_={},V=null,te=null;D!==void 0&&(V=""+D),j.key!==void 0&&(V=""+j.key),j.ref!==void 0&&(te=j.ref);for(M in j)d.call(j,M)&&!v.hasOwnProperty(M)&&(_[M]=j[M]);if(C&&C.defaultProps)for(M in j=C.defaultProps,j)_[M]===void 0&&(_[M]=j[M]);return{$$typeof:c,type:C,key:V,ref:te,props:_,_owner:h.current}}return Pr.Fragment=u,Pr.jsx=b,Pr.jsxs=b,Pr}var lc;function Ff(){return lc||(lc=1,Ka.exports=Af()),Ka.exports}var i=Ff(),I=lo();const Tt=kc(I),Bf=zf({__proto__:null,default:Tt},[I]);var Wl={},Ga={exports:{}},He={},Ya={exports:{}},Ja={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ic;function $f(){return ic||(ic=1,(function(o){function c(U,K){var A=U.length;U.push(K);e:for(;0<A;){var g=A-1>>>1,N=U[g];if(0<h(N,K))U[g]=K,U[A]=N,A=g;else break e}}function u(U){return U.length===0?null:U[0]}function d(U){if(U.length===0)return null;var K=U[0],A=U.pop();if(A!==K){U[0]=A;e:for(var g=0,N=U.length,J=N>>>1;g<J;){var ee=2*(g+1)-1,re=U[ee],le=ee+1,se=U[le];if(0>h(re,A))le<N&&0>h(se,re)?(U[g]=se,U[le]=A,g=le):(U[g]=re,U[ee]=A,g=ee);else if(le<N&&0>h(se,A))U[g]=se,U[le]=A,g=le;else break e}}return K}function h(U,K){var A=U.sortIndex-K.sortIndex;return A!==0?A:U.id-K.id}if(typeof performance=="object"&&typeof performance.now=="function"){var v=performance;o.unstable_now=function(){return v.now()}}else{var b=Date,C=b.now();o.unstable_now=function(){return b.now()-C}}var j=[],D=[],M=1,_=null,V=3,te=!1,T=!1,L=!1,R=typeof setTimeout=="function"?setTimeout:null,q=typeof clearTimeout=="function"?clearTimeout:null,G=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Y(U){for(var K=u(D);K!==null;){if(K.callback===null)d(D);else if(K.startTime<=U)d(D),K.sortIndex=K.expirationTime,c(j,K);else break;K=u(D)}}function X(U){if(L=!1,Y(U),!T)if(u(j)!==null)T=!0,Ae(be);else{var K=u(D);K!==null&&ge(X,K.startTime-U)}}function be(U,K){T=!1,L&&(L=!1,q(Re),Re=-1),te=!0;var A=V;try{for(Y(K),_=u(j);_!==null&&(!(_.expirationTime>K)||U&&!jt());){var g=_.callback;if(typeof g=="function"){_.callback=null,V=_.priorityLevel;var N=g(_.expirationTime<=K);K=o.unstable_now(),typeof N=="function"?_.callback=N:_===u(j)&&d(j),Y(K)}else d(j);_=u(j)}if(_!==null)var J=!0;else{var ee=u(D);ee!==null&&ge(X,ee.startTime-K),J=!1}return J}finally{_=null,V=A,te=!1}}var ke=!1,_e=null,Re=-1,pt=5,Ke=-1;function jt(){return!(o.unstable_now()-Ke<pt)}function ht(){if(_e!==null){var U=o.unstable_now();Ke=U;var K=!0;try{K=_e(!0,U)}finally{K?Qe():(ke=!1,_e=null)}}else ke=!1}var Qe;if(typeof G=="function")Qe=function(){G(ht)};else if(typeof MessageChannel<"u"){var at=new MessageChannel,gt=at.port2;at.port1.onmessage=ht,Qe=function(){gt.postMessage(null)}}else Qe=function(){R(ht,0)};function Ae(U){_e=U,ke||(ke=!0,Qe())}function ge(U,K){Re=R(function(){U(o.unstable_now())},K)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(U){U.callback=null},o.unstable_continueExecution=function(){T||te||(T=!0,Ae(be))},o.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):pt=0<U?Math.floor(1e3/U):5},o.unstable_getCurrentPriorityLevel=function(){return V},o.unstable_getFirstCallbackNode=function(){return u(j)},o.unstable_next=function(U){switch(V){case 1:case 2:case 3:var K=3;break;default:K=V}var A=V;V=K;try{return U()}finally{V=A}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(U,K){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var A=V;V=U;try{return K()}finally{V=A}},o.unstable_scheduleCallback=function(U,K,A){var g=o.unstable_now();switch(typeof A=="object"&&A!==null?(A=A.delay,A=typeof A=="number"&&0<A?g+A:g):A=g,U){case 1:var N=-1;break;case 2:N=250;break;case 5:N=1073741823;break;case 4:N=1e4;break;default:N=5e3}return N=A+N,U={id:M++,callback:K,priorityLevel:U,startTime:A,expirationTime:N,sortIndex:-1},A>g?(U.sortIndex=A,c(D,U),u(j)===null&&U===u(D)&&(L?(q(Re),Re=-1):L=!0,ge(X,A-g))):(U.sortIndex=N,c(j,U),T||te||(T=!0,Ae(be))),U},o.unstable_shouldYield=jt,o.unstable_wrapCallback=function(U){var K=V;return function(){var A=V;V=K;try{return U.apply(this,arguments)}finally{V=A}}}})(Ja)),Ja}var ac;function Vf(){return ac||(ac=1,Ya.exports=$f()),Ya.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oc;function Wf(){if(oc)return He;oc=1;var o=lo(),c=Vf();function u(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var d=new Set,h={};function v(e,t){b(e,t),b(e+"Capture",t)}function b(e,t){for(h[e]=t,e=0;e<t.length;e++)d.add(t[e])}var C=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),j=Object.prototype.hasOwnProperty,D=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,M={},_={};function V(e){return j.call(_,e)?!0:j.call(M,e)?!1:D.test(e)?_[e]=!0:(M[e]=!0,!1)}function te(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function T(e,t,n,r){if(t===null||typeof t>"u"||te(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function L(e,t,n,r,l,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var R={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){R[e]=new L(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];R[t]=new L(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){R[e]=new L(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){R[e]=new L(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){R[e]=new L(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){R[e]=new L(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){R[e]=new L(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){R[e]=new L(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){R[e]=new L(e,5,!1,e.toLowerCase(),null,!1,!1)});var q=/[\-:]([a-z])/g;function G(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(q,G);R[t]=new L(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(q,G);R[t]=new L(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(q,G);R[t]=new L(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){R[e]=new L(e,1,!1,e.toLowerCase(),null,!1,!1)}),R.xlinkHref=new L("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){R[e]=new L(e,1,!1,e.toLowerCase(),null,!0,!0)});function Y(e,t,n,r){var l=R.hasOwnProperty(t)?R[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(T(t,n,l,r)&&(n=null),r||l===null?V(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var X=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,be=Symbol.for("react.element"),ke=Symbol.for("react.portal"),_e=Symbol.for("react.fragment"),Re=Symbol.for("react.strict_mode"),pt=Symbol.for("react.profiler"),Ke=Symbol.for("react.provider"),jt=Symbol.for("react.context"),ht=Symbol.for("react.forward_ref"),Qe=Symbol.for("react.suspense"),at=Symbol.for("react.suspense_list"),gt=Symbol.for("react.memo"),Ae=Symbol.for("react.lazy"),ge=Symbol.for("react.offscreen"),U=Symbol.iterator;function K(e){return e===null||typeof e!="object"?null:(e=U&&e[U]||e["@@iterator"],typeof e=="function"?e:null)}var A=Object.assign,g;function N(e){if(g===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);g=t&&t[1]||""}return`
`+g+e}var J=!1;function ee(e,t){if(!e||J)return"";J=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(w){var r=w}Reflect.construct(e,[],t)}else{try{t.call()}catch(w){r=w}e.call(t.prototype)}else{try{throw Error()}catch(w){r=w}e()}}catch(w){if(w&&r&&typeof w.stack=="string"){for(var l=w.stack.split(`
`),a=r.stack.split(`
`),s=l.length-1,f=a.length-1;1<=s&&0<=f&&l[s]!==a[f];)f--;for(;1<=s&&0<=f;s--,f--)if(l[s]!==a[f]){if(s!==1||f!==1)do if(s--,f--,0>f||l[s]!==a[f]){var m=`
`+l[s].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=s&&0<=f);break}}}finally{J=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?N(e):""}function re(e){switch(e.tag){case 5:return N(e.type);case 16:return N("Lazy");case 13:return N("Suspense");case 19:return N("SuspenseList");case 0:case 2:case 15:return e=ee(e.type,!1),e;case 11:return e=ee(e.type.render,!1),e;case 1:return e=ee(e.type,!0),e;default:return""}}function le(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case _e:return"Fragment";case ke:return"Portal";case pt:return"Profiler";case Re:return"StrictMode";case Qe:return"Suspense";case at:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case jt:return(e.displayName||"Context")+".Consumer";case Ke:return(e._context.displayName||"Context")+".Provider";case ht:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case gt:return t=e.displayName||null,t!==null?t:le(e.type)||"Memo";case Ae:t=e._payload,e=e._init;try{return le(e(t))}catch{}}return null}function se(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return le(t);case 8:return t===Re?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ae(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function fe(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ge(e){var t=fe(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(s){r=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Mr(e){e._valueTracker||(e._valueTracker=Ge(e))}function ao(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=fe(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ur(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ql(e,t){var n=t.checked;return A({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function oo(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=ae(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function so(e,t){t=t.checked,t!=null&&Y(e,"checked",t,!1)}function ei(e,t){so(e,t);var n=ae(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ti(e,t.type,n):t.hasOwnProperty("defaultValue")&&ti(e,t.type,ae(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function uo(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ti(e,t,n){(t!=="number"||Ur(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Vn=Array.isArray;function gn(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+ae(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function ni(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(u(91));return A({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function co(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(u(92));if(Vn(n)){if(1<n.length)throw Error(u(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ae(n)}}function fo(e,t){var n=ae(t.value),r=ae(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function mo(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function po(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ri(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?po(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Lr,ho=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Lr=Lr||document.createElement("div"),Lr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Lr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Wn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Hn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Fc=["Webkit","ms","Moz","O"];Object.keys(Hn).forEach(function(e){Fc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Hn[t]=Hn[e]})});function go(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Hn.hasOwnProperty(e)&&Hn[e]?(""+t).trim():t+"px"}function xo(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=go(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var Bc=A({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function li(e,t){if(t){if(Bc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(u(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(u(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(u(61))}if(t.style!=null&&typeof t.style!="object")throw Error(u(62))}}function ii(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ai=null;function oi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var si=null,xn=null,vn=null;function vo(e){if(e=mr(e)){if(typeof si!="function")throw Error(u(280));var t=e.stateNode;t&&(t=il(t),si(e.stateNode,e.type,t))}}function yo(e){xn?vn?vn.push(e):vn=[e]:xn=e}function wo(){if(xn){var e=xn,t=vn;if(vn=xn=null,vo(e),t)for(e=0;e<t.length;e++)vo(t[e])}}function bo(e,t){return e(t)}function jo(){}var ui=!1;function ko(e,t,n){if(ui)return e(t,n);ui=!0;try{return bo(e,t,n)}finally{ui=!1,(xn!==null||vn!==null)&&(jo(),wo())}}function Kn(e,t){var n=e.stateNode;if(n===null)return null;var r=il(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,t,typeof n));return n}var ci=!1;if(C)try{var Qn={};Object.defineProperty(Qn,"passive",{get:function(){ci=!0}}),window.addEventListener("test",Qn,Qn),window.removeEventListener("test",Qn,Qn)}catch{ci=!1}function $c(e,t,n,r,l,a,s,f,m){var w=Array.prototype.slice.call(arguments,3);try{t.apply(n,w)}catch(S){this.onError(S)}}var Gn=!1,zr=null,Or=!1,di=null,Vc={onError:function(e){Gn=!0,zr=e}};function Wc(e,t,n,r,l,a,s,f,m){Gn=!1,zr=null,$c.apply(Vc,arguments)}function Hc(e,t,n,r,l,a,s,f,m){if(Wc.apply(this,arguments),Gn){if(Gn){var w=zr;Gn=!1,zr=null}else throw Error(u(198));Or||(Or=!0,di=w)}}function en(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function No(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function So(e){if(en(e)!==e)throw Error(u(188))}function Kc(e){var t=e.alternate;if(!t){if(t=en(e),t===null)throw Error(u(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var a=l.alternate;if(a===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===a.child){for(a=l.child;a;){if(a===n)return So(l),e;if(a===r)return So(l),t;a=a.sibling}throw Error(u(188))}if(n.return!==r.return)n=l,r=a;else{for(var s=!1,f=l.child;f;){if(f===n){s=!0,n=l,r=a;break}if(f===r){s=!0,r=l,n=a;break}f=f.sibling}if(!s){for(f=a.child;f;){if(f===n){s=!0,n=a,r=l;break}if(f===r){s=!0,r=a,n=l;break}f=f.sibling}if(!s)throw Error(u(189))}}if(n.alternate!==r)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:t}function Co(e){return e=Kc(e),e!==null?Eo(e):null}function Eo(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Eo(e);if(t!==null)return t;e=e.sibling}return null}var Po=c.unstable_scheduleCallback,_o=c.unstable_cancelCallback,Qc=c.unstable_shouldYield,Gc=c.unstable_requestPaint,ye=c.unstable_now,Yc=c.unstable_getCurrentPriorityLevel,fi=c.unstable_ImmediatePriority,Io=c.unstable_UserBlockingPriority,Ar=c.unstable_NormalPriority,Jc=c.unstable_LowPriority,To=c.unstable_IdlePriority,Fr=null,xt=null;function Xc(e){if(xt&&typeof xt.onCommitFiberRoot=="function")try{xt.onCommitFiberRoot(Fr,e,void 0,(e.current.flags&128)===128)}catch{}}var ot=Math.clz32?Math.clz32:ed,Zc=Math.log,qc=Math.LN2;function ed(e){return e>>>=0,e===0?32:31-(Zc(e)/qc|0)|0}var Br=64,$r=4194304;function Yn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Vr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,a=e.pingedLanes,s=n&268435455;if(s!==0){var f=s&~l;f!==0?r=Yn(f):(a&=s,a!==0&&(r=Yn(a)))}else s=n&~l,s!==0?r=Yn(s):a!==0&&(r=Yn(a));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,a=t&-t,l>=a||l===16&&(a&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-ot(t),l=1<<n,r|=e[n],t&=~l;return r}function td(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-ot(a),f=1<<s,m=l[s];m===-1?((f&n)===0||(f&r)!==0)&&(l[s]=td(f,t)):m<=t&&(e.expiredLanes|=f),a&=~f}}function mi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ro(){var e=Br;return Br<<=1,(Br&4194240)===0&&(Br=64),e}function pi(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Jn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ot(t),e[t]=n}function rd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-ot(n),a=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~a}}function hi(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ot(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var oe=0;function Do(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Mo,gi,Uo,Lo,zo,xi=!1,Wr=[],Rt=null,Dt=null,Mt=null,Xn=new Map,Zn=new Map,Ut=[],ld="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Oo(e,t){switch(e){case"focusin":case"focusout":Rt=null;break;case"dragenter":case"dragleave":Dt=null;break;case"mouseover":case"mouseout":Mt=null;break;case"pointerover":case"pointerout":Xn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zn.delete(t.pointerId)}}function qn(e,t,n,r,l,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[l]},t!==null&&(t=mr(t),t!==null&&gi(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function id(e,t,n,r,l){switch(t){case"focusin":return Rt=qn(Rt,e,t,n,r,l),!0;case"dragenter":return Dt=qn(Dt,e,t,n,r,l),!0;case"mouseover":return Mt=qn(Mt,e,t,n,r,l),!0;case"pointerover":var a=l.pointerId;return Xn.set(a,qn(Xn.get(a)||null,e,t,n,r,l)),!0;case"gotpointercapture":return a=l.pointerId,Zn.set(a,qn(Zn.get(a)||null,e,t,n,r,l)),!0}return!1}function Ao(e){var t=tn(e.target);if(t!==null){var n=en(t);if(n!==null){if(t=n.tag,t===13){if(t=No(n),t!==null){e.blockedOn=t,zo(e.priority,function(){Uo(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Hr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=yi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ai=r,n.target.dispatchEvent(r),ai=null}else return t=mr(n),t!==null&&gi(t),e.blockedOn=n,!1;t.shift()}return!0}function Fo(e,t,n){Hr(e)&&n.delete(t)}function ad(){xi=!1,Rt!==null&&Hr(Rt)&&(Rt=null),Dt!==null&&Hr(Dt)&&(Dt=null),Mt!==null&&Hr(Mt)&&(Mt=null),Xn.forEach(Fo),Zn.forEach(Fo)}function er(e,t){e.blockedOn===t&&(e.blockedOn=null,xi||(xi=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,ad)))}function tr(e){function t(l){return er(l,e)}if(0<Wr.length){er(Wr[0],e);for(var n=1;n<Wr.length;n++){var r=Wr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Rt!==null&&er(Rt,e),Dt!==null&&er(Dt,e),Mt!==null&&er(Mt,e),Xn.forEach(t),Zn.forEach(t),n=0;n<Ut.length;n++)r=Ut[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Ut.length&&(n=Ut[0],n.blockedOn===null);)Ao(n),n.blockedOn===null&&Ut.shift()}var yn=X.ReactCurrentBatchConfig,Kr=!0;function od(e,t,n,r){var l=oe,a=yn.transition;yn.transition=null;try{oe=1,vi(e,t,n,r)}finally{oe=l,yn.transition=a}}function sd(e,t,n,r){var l=oe,a=yn.transition;yn.transition=null;try{oe=4,vi(e,t,n,r)}finally{oe=l,yn.transition=a}}function vi(e,t,n,r){if(Kr){var l=yi(e,t,n,r);if(l===null)Li(e,t,r,Qr,n),Oo(e,r);else if(id(l,e,t,n,r))r.stopPropagation();else if(Oo(e,r),t&4&&-1<ld.indexOf(e)){for(;l!==null;){var a=mr(l);if(a!==null&&Mo(a),a=yi(e,t,n,r),a===null&&Li(e,t,r,Qr,n),a===l)break;l=a}l!==null&&r.stopPropagation()}else Li(e,t,r,null,n)}}var Qr=null;function yi(e,t,n,r){if(Qr=null,e=oi(r),e=tn(e),e!==null)if(t=en(e),t===null)e=null;else if(n=t.tag,n===13){if(e=No(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Qr=e,null}function Bo(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Yc()){case fi:return 1;case Io:return 4;case Ar:case Jc:return 16;case To:return 536870912;default:return 16}default:return 16}}var Lt=null,wi=null,Gr=null;function $o(){if(Gr)return Gr;var e,t=wi,n=t.length,r,l="value"in Lt?Lt.value:Lt.textContent,a=l.length;for(e=0;e<n&&t[e]===l[e];e++);var s=n-e;for(r=1;r<=s&&t[n-r]===l[a-r];r++);return Gr=l.slice(e,1<r?1-r:void 0)}function Yr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Jr(){return!0}function Vo(){return!1}function Ye(e){function t(n,r,l,a,s){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(n=e[f],this[f]=n?n(a):a[f]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Jr:Vo,this.isPropagationStopped=Vo,this}return A(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Jr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Jr)},persist:function(){},isPersistent:Jr}),t}var wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bi=Ye(wn),nr=A({},wn,{view:0,detail:0}),ud=Ye(nr),ji,ki,rr,Xr=A({},nr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Si,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==rr&&(rr&&e.type==="mousemove"?(ji=e.screenX-rr.screenX,ki=e.screenY-rr.screenY):ki=ji=0,rr=e),ji)},movementY:function(e){return"movementY"in e?e.movementY:ki}}),Wo=Ye(Xr),cd=A({},Xr,{dataTransfer:0}),dd=Ye(cd),fd=A({},nr,{relatedTarget:0}),Ni=Ye(fd),md=A({},wn,{animationName:0,elapsedTime:0,pseudoElement:0}),pd=Ye(md),hd=A({},wn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),gd=Ye(hd),xd=A({},wn,{data:0}),Ho=Ye(xd),vd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function bd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=wd[e])?!!t[e]:!1}function Si(){return bd}var jd=A({},nr,{key:function(e){if(e.key){var t=vd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Yr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?yd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Si,charCode:function(e){return e.type==="keypress"?Yr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Yr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),kd=Ye(jd),Nd=A({},Xr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ko=Ye(Nd),Sd=A({},nr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Si}),Cd=Ye(Sd),Ed=A({},wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Pd=Ye(Ed),_d=A({},Xr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Id=Ye(_d),Td=[9,13,27,32],Ci=C&&"CompositionEvent"in window,lr=null;C&&"documentMode"in document&&(lr=document.documentMode);var Rd=C&&"TextEvent"in window&&!lr,Qo=C&&(!Ci||lr&&8<lr&&11>=lr),Go=" ",Yo=!1;function Jo(e,t){switch(e){case"keyup":return Td.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xo(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var bn=!1;function Dd(e,t){switch(e){case"compositionend":return Xo(t);case"keypress":return t.which!==32?null:(Yo=!0,Go);case"textInput":return e=t.data,e===Go&&Yo?null:e;default:return null}}function Md(e,t){if(bn)return e==="compositionend"||!Ci&&Jo(e,t)?(e=$o(),Gr=wi=Lt=null,bn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Qo&&t.locale!=="ko"?null:t.data;default:return null}}var Ud={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ud[e.type]:t==="textarea"}function qo(e,t,n,r){yo(r),t=nl(t,"onChange"),0<t.length&&(n=new bi("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var ir=null,ar=null;function Ld(e){xs(e,0)}function Zr(e){var t=Cn(e);if(ao(t))return e}function zd(e,t){if(e==="change")return t}var es=!1;if(C){var Ei;if(C){var Pi="oninput"in document;if(!Pi){var ts=document.createElement("div");ts.setAttribute("oninput","return;"),Pi=typeof ts.oninput=="function"}Ei=Pi}else Ei=!1;es=Ei&&(!document.documentMode||9<document.documentMode)}function ns(){ir&&(ir.detachEvent("onpropertychange",rs),ar=ir=null)}function rs(e){if(e.propertyName==="value"&&Zr(ar)){var t=[];qo(t,ar,e,oi(e)),ko(Ld,t)}}function Od(e,t,n){e==="focusin"?(ns(),ir=t,ar=n,ir.attachEvent("onpropertychange",rs)):e==="focusout"&&ns()}function Ad(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zr(ar)}function Fd(e,t){if(e==="click")return Zr(t)}function Bd(e,t){if(e==="input"||e==="change")return Zr(t)}function $d(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var st=typeof Object.is=="function"?Object.is:$d;function or(e,t){if(st(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!j.call(t,l)||!st(e[l],t[l]))return!1}return!0}function ls(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function is(e,t){var n=ls(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ls(n)}}function as(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?as(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function os(){for(var e=window,t=Ur();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ur(e.document)}return t}function _i(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Vd(e){var t=os(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&as(n.ownerDocument.documentElement,n)){if(r!==null&&_i(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,a=Math.min(r.start,l);r=r.end===void 0?a:Math.min(r.end,l),!e.extend&&a>r&&(l=r,r=a,a=l),l=is(n,a);var s=is(n,r);l&&s&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Wd=C&&"documentMode"in document&&11>=document.documentMode,jn=null,Ii=null,sr=null,Ti=!1;function ss(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ti||jn==null||jn!==Ur(r)||(r=jn,"selectionStart"in r&&_i(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),sr&&or(sr,r)||(sr=r,r=nl(Ii,"onSelect"),0<r.length&&(t=new bi("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=jn)))}function qr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var kn={animationend:qr("Animation","AnimationEnd"),animationiteration:qr("Animation","AnimationIteration"),animationstart:qr("Animation","AnimationStart"),transitionend:qr("Transition","TransitionEnd")},Ri={},us={};C&&(us=document.createElement("div").style,"AnimationEvent"in window||(delete kn.animationend.animation,delete kn.animationiteration.animation,delete kn.animationstart.animation),"TransitionEvent"in window||delete kn.transitionend.transition);function el(e){if(Ri[e])return Ri[e];if(!kn[e])return e;var t=kn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in us)return Ri[e]=t[n];return e}var cs=el("animationend"),ds=el("animationiteration"),fs=el("animationstart"),ms=el("transitionend"),ps=new Map,hs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function zt(e,t){ps.set(e,t),v(t,[e])}for(var Di=0;Di<hs.length;Di++){var Mi=hs[Di],Hd=Mi.toLowerCase(),Kd=Mi[0].toUpperCase()+Mi.slice(1);zt(Hd,"on"+Kd)}zt(cs,"onAnimationEnd"),zt(ds,"onAnimationIteration"),zt(fs,"onAnimationStart"),zt("dblclick","onDoubleClick"),zt("focusin","onFocus"),zt("focusout","onBlur"),zt(ms,"onTransitionEnd"),b("onMouseEnter",["mouseout","mouseover"]),b("onMouseLeave",["mouseout","mouseover"]),b("onPointerEnter",["pointerout","pointerover"]),b("onPointerLeave",["pointerout","pointerover"]),v("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),v("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),v("onBeforeInput",["compositionend","keypress","textInput","paste"]),v("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),v("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),v("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ur="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qd=new Set("cancel close invalid load scroll toggle".split(" ").concat(ur));function gs(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Hc(r,t,void 0,e),e.currentTarget=null}function xs(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var s=r.length-1;0<=s;s--){var f=r[s],m=f.instance,w=f.currentTarget;if(f=f.listener,m!==a&&l.isPropagationStopped())break e;gs(l,f,w),a=m}else for(s=0;s<r.length;s++){if(f=r[s],m=f.instance,w=f.currentTarget,f=f.listener,m!==a&&l.isPropagationStopped())break e;gs(l,f,w),a=m}}}if(Or)throw e=di,Or=!1,di=null,e}function ce(e,t){var n=t[$i];n===void 0&&(n=t[$i]=new Set);var r=e+"__bubble";n.has(r)||(vs(t,e,2,!1),n.add(r))}function Ui(e,t,n){var r=0;t&&(r|=4),vs(n,e,r,t)}var tl="_reactListening"+Math.random().toString(36).slice(2);function cr(e){if(!e[tl]){e[tl]=!0,d.forEach(function(n){n!=="selectionchange"&&(Qd.has(n)||Ui(n,!1,e),Ui(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[tl]||(t[tl]=!0,Ui("selectionchange",!1,t))}}function vs(e,t,n,r){switch(Bo(t)){case 1:var l=od;break;case 4:l=sd;break;default:l=vi}n=l.bind(null,t,n,e),l=void 0,!ci||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Li(e,t,n,r,l){var a=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var f=r.stateNode.containerInfo;if(f===l||f.nodeType===8&&f.parentNode===l)break;if(s===4)for(s=r.return;s!==null;){var m=s.tag;if((m===3||m===4)&&(m=s.stateNode.containerInfo,m===l||m.nodeType===8&&m.parentNode===l))return;s=s.return}for(;f!==null;){if(s=tn(f),s===null)return;if(m=s.tag,m===5||m===6){r=a=s;continue e}f=f.parentNode}}r=r.return}ko(function(){var w=a,S=oi(n),E=[];e:{var k=ps.get(e);if(k!==void 0){var z=bi,F=e;switch(e){case"keypress":if(Yr(n)===0)break e;case"keydown":case"keyup":z=kd;break;case"focusin":F="focus",z=Ni;break;case"focusout":F="blur",z=Ni;break;case"beforeblur":case"afterblur":z=Ni;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":z=Wo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":z=dd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":z=Cd;break;case cs:case ds:case fs:z=pd;break;case ms:z=Pd;break;case"scroll":z=ud;break;case"wheel":z=Id;break;case"copy":case"cut":case"paste":z=gd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":z=Ko}var B=(t&4)!==0,we=!B&&e==="scroll",x=B?k!==null?k+"Capture":null:k;B=[];for(var p=w,y;p!==null;){y=p;var P=y.stateNode;if(y.tag===5&&P!==null&&(y=P,x!==null&&(P=Kn(p,x),P!=null&&B.push(dr(p,P,y)))),we)break;p=p.return}0<B.length&&(k=new z(k,F,null,n,S),E.push({event:k,listeners:B}))}}if((t&7)===0){e:{if(k=e==="mouseover"||e==="pointerover",z=e==="mouseout"||e==="pointerout",k&&n!==ai&&(F=n.relatedTarget||n.fromElement)&&(tn(F)||F[kt]))break e;if((z||k)&&(k=S.window===S?S:(k=S.ownerDocument)?k.defaultView||k.parentWindow:window,z?(F=n.relatedTarget||n.toElement,z=w,F=F?tn(F):null,F!==null&&(we=en(F),F!==we||F.tag!==5&&F.tag!==6)&&(F=null)):(z=null,F=w),z!==F)){if(B=Wo,P="onMouseLeave",x="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(B=Ko,P="onPointerLeave",x="onPointerEnter",p="pointer"),we=z==null?k:Cn(z),y=F==null?k:Cn(F),k=new B(P,p+"leave",z,n,S),k.target=we,k.relatedTarget=y,P=null,tn(S)===w&&(B=new B(x,p+"enter",F,n,S),B.target=y,B.relatedTarget=we,P=B),we=P,z&&F)t:{for(B=z,x=F,p=0,y=B;y;y=Nn(y))p++;for(y=0,P=x;P;P=Nn(P))y++;for(;0<p-y;)B=Nn(B),p--;for(;0<y-p;)x=Nn(x),y--;for(;p--;){if(B===x||x!==null&&B===x.alternate)break t;B=Nn(B),x=Nn(x)}B=null}else B=null;z!==null&&ys(E,k,z,B,!1),F!==null&&we!==null&&ys(E,we,F,B,!0)}}e:{if(k=w?Cn(w):window,z=k.nodeName&&k.nodeName.toLowerCase(),z==="select"||z==="input"&&k.type==="file")var $=zd;else if(Zo(k))if(es)$=Bd;else{$=Ad;var W=Od}else(z=k.nodeName)&&z.toLowerCase()==="input"&&(k.type==="checkbox"||k.type==="radio")&&($=Fd);if($&&($=$(e,w))){qo(E,$,n,S);break e}W&&W(e,k,w),e==="focusout"&&(W=k._wrapperState)&&W.controlled&&k.type==="number"&&ti(k,"number",k.value)}switch(W=w?Cn(w):window,e){case"focusin":(Zo(W)||W.contentEditable==="true")&&(jn=W,Ii=w,sr=null);break;case"focusout":sr=Ii=jn=null;break;case"mousedown":Ti=!0;break;case"contextmenu":case"mouseup":case"dragend":Ti=!1,ss(E,n,S);break;case"selectionchange":if(Wd)break;case"keydown":case"keyup":ss(E,n,S)}var H;if(Ci)e:{switch(e){case"compositionstart":var Q="onCompositionStart";break e;case"compositionend":Q="onCompositionEnd";break e;case"compositionupdate":Q="onCompositionUpdate";break e}Q=void 0}else bn?Jo(e,n)&&(Q="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(Q="onCompositionStart");Q&&(Qo&&n.locale!=="ko"&&(bn||Q!=="onCompositionStart"?Q==="onCompositionEnd"&&bn&&(H=$o()):(Lt=S,wi="value"in Lt?Lt.value:Lt.textContent,bn=!0)),W=nl(w,Q),0<W.length&&(Q=new Ho(Q,e,null,n,S),E.push({event:Q,listeners:W}),H?Q.data=H:(H=Xo(n),H!==null&&(Q.data=H)))),(H=Rd?Dd(e,n):Md(e,n))&&(w=nl(w,"onBeforeInput"),0<w.length&&(S=new Ho("onBeforeInput","beforeinput",null,n,S),E.push({event:S,listeners:w}),S.data=H))}xs(E,t)})}function dr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function nl(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,a=l.stateNode;l.tag===5&&a!==null&&(l=a,a=Kn(e,n),a!=null&&r.unshift(dr(e,a,l)),a=Kn(e,t),a!=null&&r.push(dr(e,a,l))),e=e.return}return r}function Nn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ys(e,t,n,r,l){for(var a=t._reactName,s=[];n!==null&&n!==r;){var f=n,m=f.alternate,w=f.stateNode;if(m!==null&&m===r)break;f.tag===5&&w!==null&&(f=w,l?(m=Kn(n,a),m!=null&&s.unshift(dr(n,m,f))):l||(m=Kn(n,a),m!=null&&s.push(dr(n,m,f)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var Gd=/\r\n?/g,Yd=/\u0000|\uFFFD/g;function ws(e){return(typeof e=="string"?e:""+e).replace(Gd,`
`).replace(Yd,"")}function rl(e,t,n){if(t=ws(t),ws(e)!==t&&n)throw Error(u(425))}function ll(){}var zi=null,Oi=null;function Ai(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Fi=typeof setTimeout=="function"?setTimeout:void 0,Jd=typeof clearTimeout=="function"?clearTimeout:void 0,bs=typeof Promise=="function"?Promise:void 0,Xd=typeof queueMicrotask=="function"?queueMicrotask:typeof bs<"u"?function(e){return bs.resolve(null).then(e).catch(Zd)}:Fi;function Zd(e){setTimeout(function(){throw e})}function Bi(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),tr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);tr(t)}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function js(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Sn=Math.random().toString(36).slice(2),vt="__reactFiber$"+Sn,fr="__reactProps$"+Sn,kt="__reactContainer$"+Sn,$i="__reactEvents$"+Sn,qd="__reactListeners$"+Sn,ef="__reactHandles$"+Sn;function tn(e){var t=e[vt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[kt]||n[vt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=js(e);e!==null;){if(n=e[vt])return n;e=js(e)}return t}e=n,n=e.parentNode}return null}function mr(e){return e=e[vt]||e[kt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Cn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(u(33))}function il(e){return e[fr]||null}var Vi=[],En=-1;function At(e){return{current:e}}function de(e){0>En||(e.current=Vi[En],Vi[En]=null,En--)}function ue(e,t){En++,Vi[En]=e.current,e.current=t}var Ft={},De=At(Ft),Fe=At(!1),nn=Ft;function Pn(e,t){var n=e.type.contextTypes;if(!n)return Ft;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},a;for(a in n)l[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function Be(e){return e=e.childContextTypes,e!=null}function al(){de(Fe),de(De)}function ks(e,t,n){if(De.current!==Ft)throw Error(u(168));ue(De,t),ue(Fe,n)}function Ns(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(u(108,se(e)||"Unknown",l));return A({},n,r)}function ol(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ft,nn=De.current,ue(De,e),ue(Fe,Fe.current),!0}function Ss(e,t,n){var r=e.stateNode;if(!r)throw Error(u(169));n?(e=Ns(e,t,nn),r.__reactInternalMemoizedMergedChildContext=e,de(Fe),de(De),ue(De,e)):de(Fe),ue(Fe,n)}var Nt=null,sl=!1,Wi=!1;function Cs(e){Nt===null?Nt=[e]:Nt.push(e)}function tf(e){sl=!0,Cs(e)}function Bt(){if(!Wi&&Nt!==null){Wi=!0;var e=0,t=oe;try{var n=Nt;for(oe=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Nt=null,sl=!1}catch(l){throw Nt!==null&&(Nt=Nt.slice(e+1)),Po(fi,Bt),l}finally{oe=t,Wi=!1}}return null}var _n=[],In=0,ul=null,cl=0,qe=[],et=0,rn=null,St=1,Ct="";function ln(e,t){_n[In++]=cl,_n[In++]=ul,ul=e,cl=t}function Es(e,t,n){qe[et++]=St,qe[et++]=Ct,qe[et++]=rn,rn=e;var r=St;e=Ct;var l=32-ot(r)-1;r&=~(1<<l),n+=1;var a=32-ot(t)+l;if(30<a){var s=l-l%5;a=(r&(1<<s)-1).toString(32),r>>=s,l-=s,St=1<<32-ot(t)+l|n<<l|r,Ct=a+e}else St=1<<a|n<<l|r,Ct=e}function Hi(e){e.return!==null&&(ln(e,1),Es(e,1,0))}function Ki(e){for(;e===ul;)ul=_n[--In],_n[In]=null,cl=_n[--In],_n[In]=null;for(;e===rn;)rn=qe[--et],qe[et]=null,Ct=qe[--et],qe[et]=null,St=qe[--et],qe[et]=null}var Je=null,Xe=null,me=!1,ut=null;function Ps(e,t){var n=lt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function _s(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Je=e,Xe=Ot(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Je=e,Xe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=rn!==null?{id:St,overflow:Ct}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=lt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Je=e,Xe=null,!0):!1;default:return!1}}function Qi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Gi(e){if(me){var t=Xe;if(t){var n=t;if(!_s(e,t)){if(Qi(e))throw Error(u(418));t=Ot(n.nextSibling);var r=Je;t&&_s(e,t)?Ps(r,n):(e.flags=e.flags&-4097|2,me=!1,Je=e)}}else{if(Qi(e))throw Error(u(418));e.flags=e.flags&-4097|2,me=!1,Je=e}}}function Is(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Je=e}function dl(e){if(e!==Je)return!1;if(!me)return Is(e),me=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ai(e.type,e.memoizedProps)),t&&(t=Xe)){if(Qi(e))throw Ts(),Error(u(418));for(;t;)Ps(e,t),t=Ot(t.nextSibling)}if(Is(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Xe=Ot(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Xe=null}}else Xe=Je?Ot(e.stateNode.nextSibling):null;return!0}function Ts(){for(var e=Xe;e;)e=Ot(e.nextSibling)}function Tn(){Xe=Je=null,me=!1}function Yi(e){ut===null?ut=[e]:ut.push(e)}var nf=X.ReactCurrentBatchConfig;function pr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(u(309));var r=n.stateNode}if(!r)throw Error(u(147,e));var l=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var f=l.refs;s===null?delete f[a]:f[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(u(284));if(!n._owner)throw Error(u(290,e))}return e}function fl(e,t){throw e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Rs(e){var t=e._init;return t(e._payload)}function Ds(e){function t(x,p){if(e){var y=x.deletions;y===null?(x.deletions=[p],x.flags|=16):y.push(p)}}function n(x,p){if(!e)return null;for(;p!==null;)t(x,p),p=p.sibling;return null}function r(x,p){for(x=new Map;p!==null;)p.key!==null?x.set(p.key,p):x.set(p.index,p),p=p.sibling;return x}function l(x,p){return x=Yt(x,p),x.index=0,x.sibling=null,x}function a(x,p,y){return x.index=y,e?(y=x.alternate,y!==null?(y=y.index,y<p?(x.flags|=2,p):y):(x.flags|=2,p)):(x.flags|=1048576,p)}function s(x){return e&&x.alternate===null&&(x.flags|=2),x}function f(x,p,y,P){return p===null||p.tag!==6?(p=Fa(y,x.mode,P),p.return=x,p):(p=l(p,y),p.return=x,p)}function m(x,p,y,P){var $=y.type;return $===_e?S(x,p,y.props.children,P,y.key):p!==null&&(p.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===Ae&&Rs($)===p.type)?(P=l(p,y.props),P.ref=pr(x,p,y),P.return=x,P):(P=Ll(y.type,y.key,y.props,null,x.mode,P),P.ref=pr(x,p,y),P.return=x,P)}function w(x,p,y,P){return p===null||p.tag!==4||p.stateNode.containerInfo!==y.containerInfo||p.stateNode.implementation!==y.implementation?(p=Ba(y,x.mode,P),p.return=x,p):(p=l(p,y.children||[]),p.return=x,p)}function S(x,p,y,P,$){return p===null||p.tag!==7?(p=mn(y,x.mode,P,$),p.return=x,p):(p=l(p,y),p.return=x,p)}function E(x,p,y){if(typeof p=="string"&&p!==""||typeof p=="number")return p=Fa(""+p,x.mode,y),p.return=x,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case be:return y=Ll(p.type,p.key,p.props,null,x.mode,y),y.ref=pr(x,null,p),y.return=x,y;case ke:return p=Ba(p,x.mode,y),p.return=x,p;case Ae:var P=p._init;return E(x,P(p._payload),y)}if(Vn(p)||K(p))return p=mn(p,x.mode,y,null),p.return=x,p;fl(x,p)}return null}function k(x,p,y,P){var $=p!==null?p.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return $!==null?null:f(x,p,""+y,P);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case be:return y.key===$?m(x,p,y,P):null;case ke:return y.key===$?w(x,p,y,P):null;case Ae:return $=y._init,k(x,p,$(y._payload),P)}if(Vn(y)||K(y))return $!==null?null:S(x,p,y,P,null);fl(x,y)}return null}function z(x,p,y,P,$){if(typeof P=="string"&&P!==""||typeof P=="number")return x=x.get(y)||null,f(p,x,""+P,$);if(typeof P=="object"&&P!==null){switch(P.$$typeof){case be:return x=x.get(P.key===null?y:P.key)||null,m(p,x,P,$);case ke:return x=x.get(P.key===null?y:P.key)||null,w(p,x,P,$);case Ae:var W=P._init;return z(x,p,y,W(P._payload),$)}if(Vn(P)||K(P))return x=x.get(y)||null,S(p,x,P,$,null);fl(p,P)}return null}function F(x,p,y,P){for(var $=null,W=null,H=p,Q=p=0,Pe=null;H!==null&&Q<y.length;Q++){H.index>Q?(Pe=H,H=null):Pe=H.sibling;var ie=k(x,H,y[Q],P);if(ie===null){H===null&&(H=Pe);break}e&&H&&ie.alternate===null&&t(x,H),p=a(ie,p,Q),W===null?$=ie:W.sibling=ie,W=ie,H=Pe}if(Q===y.length)return n(x,H),me&&ln(x,Q),$;if(H===null){for(;Q<y.length;Q++)H=E(x,y[Q],P),H!==null&&(p=a(H,p,Q),W===null?$=H:W.sibling=H,W=H);return me&&ln(x,Q),$}for(H=r(x,H);Q<y.length;Q++)Pe=z(H,x,Q,y[Q],P),Pe!==null&&(e&&Pe.alternate!==null&&H.delete(Pe.key===null?Q:Pe.key),p=a(Pe,p,Q),W===null?$=Pe:W.sibling=Pe,W=Pe);return e&&H.forEach(function(Jt){return t(x,Jt)}),me&&ln(x,Q),$}function B(x,p,y,P){var $=K(y);if(typeof $!="function")throw Error(u(150));if(y=$.call(y),y==null)throw Error(u(151));for(var W=$=null,H=p,Q=p=0,Pe=null,ie=y.next();H!==null&&!ie.done;Q++,ie=y.next()){H.index>Q?(Pe=H,H=null):Pe=H.sibling;var Jt=k(x,H,ie.value,P);if(Jt===null){H===null&&(H=Pe);break}e&&H&&Jt.alternate===null&&t(x,H),p=a(Jt,p,Q),W===null?$=Jt:W.sibling=Jt,W=Jt,H=Pe}if(ie.done)return n(x,H),me&&ln(x,Q),$;if(H===null){for(;!ie.done;Q++,ie=y.next())ie=E(x,ie.value,P),ie!==null&&(p=a(ie,p,Q),W===null?$=ie:W.sibling=ie,W=ie);return me&&ln(x,Q),$}for(H=r(x,H);!ie.done;Q++,ie=y.next())ie=z(H,x,Q,ie.value,P),ie!==null&&(e&&ie.alternate!==null&&H.delete(ie.key===null?Q:ie.key),p=a(ie,p,Q),W===null?$=ie:W.sibling=ie,W=ie);return e&&H.forEach(function(Lf){return t(x,Lf)}),me&&ln(x,Q),$}function we(x,p,y,P){if(typeof y=="object"&&y!==null&&y.type===_e&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case be:e:{for(var $=y.key,W=p;W!==null;){if(W.key===$){if($=y.type,$===_e){if(W.tag===7){n(x,W.sibling),p=l(W,y.props.children),p.return=x,x=p;break e}}else if(W.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===Ae&&Rs($)===W.type){n(x,W.sibling),p=l(W,y.props),p.ref=pr(x,W,y),p.return=x,x=p;break e}n(x,W);break}else t(x,W);W=W.sibling}y.type===_e?(p=mn(y.props.children,x.mode,P,y.key),p.return=x,x=p):(P=Ll(y.type,y.key,y.props,null,x.mode,P),P.ref=pr(x,p,y),P.return=x,x=P)}return s(x);case ke:e:{for(W=y.key;p!==null;){if(p.key===W)if(p.tag===4&&p.stateNode.containerInfo===y.containerInfo&&p.stateNode.implementation===y.implementation){n(x,p.sibling),p=l(p,y.children||[]),p.return=x,x=p;break e}else{n(x,p);break}else t(x,p);p=p.sibling}p=Ba(y,x.mode,P),p.return=x,x=p}return s(x);case Ae:return W=y._init,we(x,p,W(y._payload),P)}if(Vn(y))return F(x,p,y,P);if(K(y))return B(x,p,y,P);fl(x,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,p!==null&&p.tag===6?(n(x,p.sibling),p=l(p,y),p.return=x,x=p):(n(x,p),p=Fa(y,x.mode,P),p.return=x,x=p),s(x)):n(x,p)}return we}var Rn=Ds(!0),Ms=Ds(!1),ml=At(null),pl=null,Dn=null,Ji=null;function Xi(){Ji=Dn=pl=null}function Zi(e){var t=ml.current;de(ml),e._currentValue=t}function qi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Mn(e,t){pl=e,Ji=Dn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&($e=!0),e.firstContext=null)}function tt(e){var t=e._currentValue;if(Ji!==e)if(e={context:e,memoizedValue:t,next:null},Dn===null){if(pl===null)throw Error(u(308));Dn=e,pl.dependencies={lanes:0,firstContext:e}}else Dn=Dn.next=e;return t}var an=null;function ea(e){an===null?an=[e]:an.push(e)}function Us(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,ea(t)):(n.next=l.next,l.next=n),t.interleaved=n,Et(e,r)}function Et(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var $t=!1;function ta(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ls(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Pt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Vt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(ne&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Et(e,n)}return l=r.interleaved,l===null?(t.next=t,ea(r)):(t.next=l.next,l.next=t),r.interleaved=t,Et(e,n)}function hl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,hi(e,n)}}function zs(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?l=a=s:a=a.next=s,n=n.next}while(n!==null);a===null?l=a=t:a=a.next=t}else l=a=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function gl(e,t,n,r){var l=e.updateQueue;$t=!1;var a=l.firstBaseUpdate,s=l.lastBaseUpdate,f=l.shared.pending;if(f!==null){l.shared.pending=null;var m=f,w=m.next;m.next=null,s===null?a=w:s.next=w,s=m;var S=e.alternate;S!==null&&(S=S.updateQueue,f=S.lastBaseUpdate,f!==s&&(f===null?S.firstBaseUpdate=w:f.next=w,S.lastBaseUpdate=m))}if(a!==null){var E=l.baseState;s=0,S=w=m=null,f=a;do{var k=f.lane,z=f.eventTime;if((r&k)===k){S!==null&&(S=S.next={eventTime:z,lane:0,tag:f.tag,payload:f.payload,callback:f.callback,next:null});e:{var F=e,B=f;switch(k=t,z=n,B.tag){case 1:if(F=B.payload,typeof F=="function"){E=F.call(z,E,k);break e}E=F;break e;case 3:F.flags=F.flags&-65537|128;case 0:if(F=B.payload,k=typeof F=="function"?F.call(z,E,k):F,k==null)break e;E=A({},E,k);break e;case 2:$t=!0}}f.callback!==null&&f.lane!==0&&(e.flags|=64,k=l.effects,k===null?l.effects=[f]:k.push(f))}else z={eventTime:z,lane:k,tag:f.tag,payload:f.payload,callback:f.callback,next:null},S===null?(w=S=z,m=E):S=S.next=z,s|=k;if(f=f.next,f===null){if(f=l.shared.pending,f===null)break;k=f,f=k.next,k.next=null,l.lastBaseUpdate=k,l.shared.pending=null}}while(!0);if(S===null&&(m=E),l.baseState=m,l.firstBaseUpdate=w,l.lastBaseUpdate=S,t=l.shared.interleaved,t!==null){l=t;do s|=l.lane,l=l.next;while(l!==t)}else a===null&&(l.shared.lanes=0);un|=s,e.lanes=s,e.memoizedState=E}}function Os(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(u(191,l));l.call(r)}}}var hr={},yt=At(hr),gr=At(hr),xr=At(hr);function on(e){if(e===hr)throw Error(u(174));return e}function na(e,t){switch(ue(xr,t),ue(gr,e),ue(yt,hr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ri(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ri(t,e)}de(yt),ue(yt,t)}function Un(){de(yt),de(gr),de(xr)}function As(e){on(xr.current);var t=on(yt.current),n=ri(t,e.type);t!==n&&(ue(gr,e),ue(yt,n))}function ra(e){gr.current===e&&(de(yt),de(gr))}var pe=At(0);function xl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var la=[];function ia(){for(var e=0;e<la.length;e++)la[e]._workInProgressVersionPrimary=null;la.length=0}var vl=X.ReactCurrentDispatcher,aa=X.ReactCurrentBatchConfig,sn=0,he=null,Ne=null,Ce=null,yl=!1,vr=!1,yr=0,rf=0;function Me(){throw Error(u(321))}function oa(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!st(e[n],t[n]))return!1;return!0}function sa(e,t,n,r,l,a){if(sn=a,he=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,vl.current=e===null||e.memoizedState===null?sf:uf,e=n(r,l),vr){a=0;do{if(vr=!1,yr=0,25<=a)throw Error(u(301));a+=1,Ce=Ne=null,t.updateQueue=null,vl.current=cf,e=n(r,l)}while(vr)}if(vl.current=jl,t=Ne!==null&&Ne.next!==null,sn=0,Ce=Ne=he=null,yl=!1,t)throw Error(u(300));return e}function ua(){var e=yr!==0;return yr=0,e}function wt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ce===null?he.memoizedState=Ce=e:Ce=Ce.next=e,Ce}function nt(){if(Ne===null){var e=he.alternate;e=e!==null?e.memoizedState:null}else e=Ne.next;var t=Ce===null?he.memoizedState:Ce.next;if(t!==null)Ce=t,Ne=e;else{if(e===null)throw Error(u(310));Ne=e,e={memoizedState:Ne.memoizedState,baseState:Ne.baseState,baseQueue:Ne.baseQueue,queue:Ne.queue,next:null},Ce===null?he.memoizedState=Ce=e:Ce=Ce.next=e}return Ce}function wr(e,t){return typeof t=="function"?t(e):t}function ca(e){var t=nt(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var r=Ne,l=r.baseQueue,a=n.pending;if(a!==null){if(l!==null){var s=l.next;l.next=a.next,a.next=s}r.baseQueue=l=a,n.pending=null}if(l!==null){a=l.next,r=r.baseState;var f=s=null,m=null,w=a;do{var S=w.lane;if((sn&S)===S)m!==null&&(m=m.next={lane:0,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null}),r=w.hasEagerState?w.eagerState:e(r,w.action);else{var E={lane:S,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null};m===null?(f=m=E,s=r):m=m.next=E,he.lanes|=S,un|=S}w=w.next}while(w!==null&&w!==a);m===null?s=r:m.next=f,st(r,t.memoizedState)||($e=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=m,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do a=l.lane,he.lanes|=a,un|=a,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function da(e){var t=nt(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,a=t.memoizedState;if(l!==null){n.pending=null;var s=l=l.next;do a=e(a,s.action),s=s.next;while(s!==l);st(a,t.memoizedState)||($e=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function Fs(){}function Bs(e,t){var n=he,r=nt(),l=t(),a=!st(r.memoizedState,l);if(a&&(r.memoizedState=l,$e=!0),r=r.queue,fa(Ws.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||Ce!==null&&Ce.memoizedState.tag&1){if(n.flags|=2048,br(9,Vs.bind(null,n,r,l,t),void 0,null),Ee===null)throw Error(u(349));(sn&30)!==0||$s(n,t,l)}return l}function $s(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=he.updateQueue,t===null?(t={lastEffect:null,stores:null},he.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Vs(e,t,n,r){t.value=n,t.getSnapshot=r,Hs(t)&&Ks(e)}function Ws(e,t,n){return n(function(){Hs(t)&&Ks(e)})}function Hs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!st(e,n)}catch{return!0}}function Ks(e){var t=Et(e,1);t!==null&&mt(t,e,1,-1)}function Qs(e){var t=wt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:wr,lastRenderedState:e},t.queue=e,e=e.dispatch=of.bind(null,he,e),[t.memoizedState,e]}function br(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=he.updateQueue,t===null?(t={lastEffect:null,stores:null},he.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Gs(){return nt().memoizedState}function wl(e,t,n,r){var l=wt();he.flags|=e,l.memoizedState=br(1|t,n,void 0,r===void 0?null:r)}function bl(e,t,n,r){var l=nt();r=r===void 0?null:r;var a=void 0;if(Ne!==null){var s=Ne.memoizedState;if(a=s.destroy,r!==null&&oa(r,s.deps)){l.memoizedState=br(t,n,a,r);return}}he.flags|=e,l.memoizedState=br(1|t,n,a,r)}function Ys(e,t){return wl(8390656,8,e,t)}function fa(e,t){return bl(2048,8,e,t)}function Js(e,t){return bl(4,2,e,t)}function Xs(e,t){return bl(4,4,e,t)}function Zs(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function qs(e,t,n){return n=n!=null?n.concat([e]):null,bl(4,4,Zs.bind(null,t,e),n)}function ma(){}function eu(e,t){var n=nt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&oa(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function tu(e,t){var n=nt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&oa(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function nu(e,t,n){return(sn&21)===0?(e.baseState&&(e.baseState=!1,$e=!0),e.memoizedState=n):(st(n,t)||(n=Ro(),he.lanes|=n,un|=n,e.baseState=!0),t)}function lf(e,t){var n=oe;oe=n!==0&&4>n?n:4,e(!0);var r=aa.transition;aa.transition={};try{e(!1),t()}finally{oe=n,aa.transition=r}}function ru(){return nt().memoizedState}function af(e,t,n){var r=Qt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},lu(e))iu(t,n);else if(n=Us(e,t,n,r),n!==null){var l=Oe();mt(n,e,r,l),au(n,t,r)}}function of(e,t,n){var r=Qt(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(lu(e))iu(t,l);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,f=a(s,n);if(l.hasEagerState=!0,l.eagerState=f,st(f,s)){var m=t.interleaved;m===null?(l.next=l,ea(t)):(l.next=m.next,m.next=l),t.interleaved=l;return}}catch{}finally{}n=Us(e,t,l,r),n!==null&&(l=Oe(),mt(n,e,r,l),au(n,t,r))}}function lu(e){var t=e.alternate;return e===he||t!==null&&t===he}function iu(e,t){vr=yl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function au(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,hi(e,n)}}var jl={readContext:tt,useCallback:Me,useContext:Me,useEffect:Me,useImperativeHandle:Me,useInsertionEffect:Me,useLayoutEffect:Me,useMemo:Me,useReducer:Me,useRef:Me,useState:Me,useDebugValue:Me,useDeferredValue:Me,useTransition:Me,useMutableSource:Me,useSyncExternalStore:Me,useId:Me,unstable_isNewReconciler:!1},sf={readContext:tt,useCallback:function(e,t){return wt().memoizedState=[e,t===void 0?null:t],e},useContext:tt,useEffect:Ys,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,wl(4194308,4,Zs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return wl(4194308,4,e,t)},useInsertionEffect:function(e,t){return wl(4,2,e,t)},useMemo:function(e,t){var n=wt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=wt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=af.bind(null,he,e),[r.memoizedState,e]},useRef:function(e){var t=wt();return e={current:e},t.memoizedState=e},useState:Qs,useDebugValue:ma,useDeferredValue:function(e){return wt().memoizedState=e},useTransition:function(){var e=Qs(!1),t=e[0];return e=lf.bind(null,e[1]),wt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=he,l=wt();if(me){if(n===void 0)throw Error(u(407));n=n()}else{if(n=t(),Ee===null)throw Error(u(349));(sn&30)!==0||$s(r,t,n)}l.memoizedState=n;var a={value:n,getSnapshot:t};return l.queue=a,Ys(Ws.bind(null,r,a,e),[e]),r.flags|=2048,br(9,Vs.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=wt(),t=Ee.identifierPrefix;if(me){var n=Ct,r=St;n=(r&~(1<<32-ot(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=yr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=rf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},uf={readContext:tt,useCallback:eu,useContext:tt,useEffect:fa,useImperativeHandle:qs,useInsertionEffect:Js,useLayoutEffect:Xs,useMemo:tu,useReducer:ca,useRef:Gs,useState:function(){return ca(wr)},useDebugValue:ma,useDeferredValue:function(e){var t=nt();return nu(t,Ne.memoizedState,e)},useTransition:function(){var e=ca(wr)[0],t=nt().memoizedState;return[e,t]},useMutableSource:Fs,useSyncExternalStore:Bs,useId:ru,unstable_isNewReconciler:!1},cf={readContext:tt,useCallback:eu,useContext:tt,useEffect:fa,useImperativeHandle:qs,useInsertionEffect:Js,useLayoutEffect:Xs,useMemo:tu,useReducer:da,useRef:Gs,useState:function(){return da(wr)},useDebugValue:ma,useDeferredValue:function(e){var t=nt();return Ne===null?t.memoizedState=e:nu(t,Ne.memoizedState,e)},useTransition:function(){var e=da(wr)[0],t=nt().memoizedState;return[e,t]},useMutableSource:Fs,useSyncExternalStore:Bs,useId:ru,unstable_isNewReconciler:!1};function ct(e,t){if(e&&e.defaultProps){t=A({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function pa(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:A({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var kl={isMounted:function(e){return(e=e._reactInternals)?en(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Oe(),l=Qt(e),a=Pt(r,l);a.payload=t,n!=null&&(a.callback=n),t=Vt(e,a,l),t!==null&&(mt(t,e,l,r),hl(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Oe(),l=Qt(e),a=Pt(r,l);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Vt(e,a,l),t!==null&&(mt(t,e,l,r),hl(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Oe(),r=Qt(e),l=Pt(n,r);l.tag=2,t!=null&&(l.callback=t),t=Vt(e,l,r),t!==null&&(mt(t,e,r,n),hl(t,e,r))}};function ou(e,t,n,r,l,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,s):t.prototype&&t.prototype.isPureReactComponent?!or(n,r)||!or(l,a):!0}function su(e,t,n){var r=!1,l=Ft,a=t.contextType;return typeof a=="object"&&a!==null?a=tt(a):(l=Be(t)?nn:De.current,r=t.contextTypes,a=(r=r!=null)?Pn(e,l):Ft),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=kl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=a),t}function uu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&kl.enqueueReplaceState(t,t.state,null)}function ha(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},ta(e);var a=t.contextType;typeof a=="object"&&a!==null?l.context=tt(a):(a=Be(t)?nn:De.current,l.context=Pn(e,a)),l.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(pa(e,t,a,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&kl.enqueueReplaceState(l,l.state,null),gl(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Ln(e,t){try{var n="",r=t;do n+=re(r),r=r.return;while(r);var l=n}catch(a){l=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:l,digest:null}}function ga(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function xa(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var df=typeof WeakMap=="function"?WeakMap:Map;function cu(e,t,n){n=Pt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Il||(Il=!0,Ra=r),xa(e,t)},n}function du(e,t,n){n=Pt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){xa(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){xa(e,t),typeof r!="function"&&(Ht===null?Ht=new Set([this]):Ht.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function fu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new df;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=Sf.bind(null,e,t,n),t.then(e,e))}function mu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function pu(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Pt(-1,1),t.tag=2,Vt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var ff=X.ReactCurrentOwner,$e=!1;function ze(e,t,n,r){t.child=e===null?Ms(t,null,n,r):Rn(t,e.child,n,r)}function hu(e,t,n,r,l){n=n.render;var a=t.ref;return Mn(t,l),r=sa(e,t,n,r,a,l),n=ua(),e!==null&&!$e?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,_t(e,t,l)):(me&&n&&Hi(t),t.flags|=1,ze(e,t,r,l),t.child)}function gu(e,t,n,r,l){if(e===null){var a=n.type;return typeof a=="function"&&!Aa(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,xu(e,t,a,r,l)):(e=Ll(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&l)===0){var s=a.memoizedProps;if(n=n.compare,n=n!==null?n:or,n(s,r)&&e.ref===t.ref)return _t(e,t,l)}return t.flags|=1,e=Yt(a,r),e.ref=t.ref,e.return=t,t.child=e}function xu(e,t,n,r,l){if(e!==null){var a=e.memoizedProps;if(or(a,r)&&e.ref===t.ref)if($e=!1,t.pendingProps=r=a,(e.lanes&l)!==0)(e.flags&131072)!==0&&($e=!0);else return t.lanes=e.lanes,_t(e,t,l)}return va(e,t,n,r,l)}function vu(e,t,n){var r=t.pendingProps,l=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ue(On,Ze),Ze|=n;else{if((n&1073741824)===0)return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ue(On,Ze),Ze|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,ue(On,Ze),Ze|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,ue(On,Ze),Ze|=r;return ze(e,t,l,n),t.child}function yu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function va(e,t,n,r,l){var a=Be(n)?nn:De.current;return a=Pn(t,a),Mn(t,l),n=sa(e,t,n,r,a,l),r=ua(),e!==null&&!$e?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,_t(e,t,l)):(me&&r&&Hi(t),t.flags|=1,ze(e,t,n,l),t.child)}function wu(e,t,n,r,l){if(Be(n)){var a=!0;ol(t)}else a=!1;if(Mn(t,l),t.stateNode===null)Sl(e,t),su(t,n,r),ha(t,n,r,l),r=!0;else if(e===null){var s=t.stateNode,f=t.memoizedProps;s.props=f;var m=s.context,w=n.contextType;typeof w=="object"&&w!==null?w=tt(w):(w=Be(n)?nn:De.current,w=Pn(t,w));var S=n.getDerivedStateFromProps,E=typeof S=="function"||typeof s.getSnapshotBeforeUpdate=="function";E||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(f!==r||m!==w)&&uu(t,s,r,w),$t=!1;var k=t.memoizedState;s.state=k,gl(t,r,s,l),m=t.memoizedState,f!==r||k!==m||Fe.current||$t?(typeof S=="function"&&(pa(t,n,S,r),m=t.memoizedState),(f=$t||ou(t,n,f,r,k,m,w))?(E||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=m),s.props=r,s.state=m,s.context=w,r=f):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,Ls(e,t),f=t.memoizedProps,w=t.type===t.elementType?f:ct(t.type,f),s.props=w,E=t.pendingProps,k=s.context,m=n.contextType,typeof m=="object"&&m!==null?m=tt(m):(m=Be(n)?nn:De.current,m=Pn(t,m));var z=n.getDerivedStateFromProps;(S=typeof z=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(f!==E||k!==m)&&uu(t,s,r,m),$t=!1,k=t.memoizedState,s.state=k,gl(t,r,s,l);var F=t.memoizedState;f!==E||k!==F||Fe.current||$t?(typeof z=="function"&&(pa(t,n,z,r),F=t.memoizedState),(w=$t||ou(t,n,w,r,k,F,m)||!1)?(S||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,F,m),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,F,m)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||f===e.memoizedProps&&k===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&k===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=F),s.props=r,s.state=F,s.context=m,r=w):(typeof s.componentDidUpdate!="function"||f===e.memoizedProps&&k===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&k===e.memoizedState||(t.flags|=1024),r=!1)}return ya(e,t,n,r,a,l)}function ya(e,t,n,r,l,a){yu(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return l&&Ss(t,n,!1),_t(e,t,a);r=t.stateNode,ff.current=t;var f=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=Rn(t,e.child,null,a),t.child=Rn(t,null,f,a)):ze(e,t,f,a),t.memoizedState=r.state,l&&Ss(t,n,!0),t.child}function bu(e){var t=e.stateNode;t.pendingContext?ks(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ks(e,t.context,!1),na(e,t.containerInfo)}function ju(e,t,n,r,l){return Tn(),Yi(l),t.flags|=256,ze(e,t,n,r),t.child}var wa={dehydrated:null,treeContext:null,retryLane:0};function ba(e){return{baseLanes:e,cachePool:null,transitions:null}}function ku(e,t,n){var r=t.pendingProps,l=pe.current,a=!1,s=(t.flags&128)!==0,f;if((f=s)||(f=e!==null&&e.memoizedState===null?!1:(l&2)!==0),f?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),ue(pe,l&1),e===null)return Gi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(s=r.children,e=r.fallback,a?(r=t.mode,a=t.child,s={mode:"hidden",children:s},(r&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=s):a=zl(s,r,0,null),e=mn(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=ba(n),t.memoizedState=wa,e):ja(t,s));if(l=e.memoizedState,l!==null&&(f=l.dehydrated,f!==null))return mf(e,t,s,r,f,l,n);if(a){a=r.fallback,s=t.mode,l=e.child,f=l.sibling;var m={mode:"hidden",children:r.children};return(s&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=m,t.deletions=null):(r=Yt(l,m),r.subtreeFlags=l.subtreeFlags&14680064),f!==null?a=Yt(f,a):(a=mn(a,s,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,s=e.child.memoizedState,s=s===null?ba(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~n,t.memoizedState=wa,r}return a=e.child,e=a.sibling,r=Yt(a,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ja(e,t){return t=zl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Nl(e,t,n,r){return r!==null&&Yi(r),Rn(t,e.child,null,n),e=ja(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function mf(e,t,n,r,l,a,s){if(n)return t.flags&256?(t.flags&=-257,r=ga(Error(u(422))),Nl(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,l=t.mode,r=zl({mode:"visible",children:r.children},l,0,null),a=mn(a,l,s,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,(t.mode&1)!==0&&Rn(t,e.child,null,s),t.child.memoizedState=ba(s),t.memoizedState=wa,a);if((t.mode&1)===0)return Nl(e,t,s,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var f=r.dgst;return r=f,a=Error(u(419)),r=ga(a,r,void 0),Nl(e,t,s,r)}if(f=(s&e.childLanes)!==0,$e||f){if(r=Ee,r!==null){switch(s&-s){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|s))!==0?0:l,l!==0&&l!==a.retryLane&&(a.retryLane=l,Et(e,l),mt(r,e,l,-1))}return Oa(),r=ga(Error(u(421))),Nl(e,t,s,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=Cf.bind(null,e),l._reactRetry=t,null):(e=a.treeContext,Xe=Ot(l.nextSibling),Je=t,me=!0,ut=null,e!==null&&(qe[et++]=St,qe[et++]=Ct,qe[et++]=rn,St=e.id,Ct=e.overflow,rn=t),t=ja(t,r.children),t.flags|=4096,t)}function Nu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),qi(e.return,t,n)}function ka(e,t,n,r,l){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=l)}function Su(e,t,n){var r=t.pendingProps,l=r.revealOrder,a=r.tail;if(ze(e,t,r.children,n),r=pe.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Nu(e,n,t);else if(e.tag===19)Nu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ue(pe,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&xl(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),ka(t,!1,l,n,a);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&xl(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}ka(t,!0,n,null,a);break;case"together":ka(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Sl(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function _t(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),un|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,n=Yt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Yt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pf(e,t,n){switch(t.tag){case 3:bu(t),Tn();break;case 5:As(t);break;case 1:Be(t.type)&&ol(t);break;case 4:na(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;ue(ml,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ue(pe,pe.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?ku(e,t,n):(ue(pe,pe.current&1),e=_t(e,t,n),e!==null?e.sibling:null);ue(pe,pe.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Su(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),ue(pe,pe.current),r)break;return null;case 22:case 23:return t.lanes=0,vu(e,t,n)}return _t(e,t,n)}var Cu,Na,Eu,Pu;Cu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Na=function(){},Eu=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,on(yt.current);var a=null;switch(n){case"input":l=ql(e,l),r=ql(e,r),a=[];break;case"select":l=A({},l,{value:void 0}),r=A({},r,{value:void 0}),a=[];break;case"textarea":l=ni(e,l),r=ni(e,r),a=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ll)}li(n,r);var s;n=null;for(w in l)if(!r.hasOwnProperty(w)&&l.hasOwnProperty(w)&&l[w]!=null)if(w==="style"){var f=l[w];for(s in f)f.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else w!=="dangerouslySetInnerHTML"&&w!=="children"&&w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&w!=="autoFocus"&&(h.hasOwnProperty(w)?a||(a=[]):(a=a||[]).push(w,null));for(w in r){var m=r[w];if(f=l!=null?l[w]:void 0,r.hasOwnProperty(w)&&m!==f&&(m!=null||f!=null))if(w==="style")if(f){for(s in f)!f.hasOwnProperty(s)||m&&m.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in m)m.hasOwnProperty(s)&&f[s]!==m[s]&&(n||(n={}),n[s]=m[s])}else n||(a||(a=[]),a.push(w,n)),n=m;else w==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,f=f?f.__html:void 0,m!=null&&f!==m&&(a=a||[]).push(w,m)):w==="children"?typeof m!="string"&&typeof m!="number"||(a=a||[]).push(w,""+m):w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&(h.hasOwnProperty(w)?(m!=null&&w==="onScroll"&&ce("scroll",e),a||f===m||(a=[])):(a=a||[]).push(w,m))}n&&(a=a||[]).push("style",n);var w=a;(t.updateQueue=w)&&(t.flags|=4)}},Pu=function(e,t,n,r){n!==r&&(t.flags|=4)};function jr(e,t){if(!me)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function hf(e,t,n){var r=t.pendingProps;switch(Ki(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Be(t.type)&&al(),Ue(t),null;case 3:return r=t.stateNode,Un(),de(Fe),de(De),ia(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(dl(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ut!==null&&(Ua(ut),ut=null))),Na(e,t),Ue(t),null;case 5:ra(t);var l=on(xr.current);if(n=t.type,e!==null&&t.stateNode!=null)Eu(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(u(166));return Ue(t),null}if(e=on(yt.current),dl(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[vt]=t,r[fr]=a,e=(t.mode&1)!==0,n){case"dialog":ce("cancel",r),ce("close",r);break;case"iframe":case"object":case"embed":ce("load",r);break;case"video":case"audio":for(l=0;l<ur.length;l++)ce(ur[l],r);break;case"source":ce("error",r);break;case"img":case"image":case"link":ce("error",r),ce("load",r);break;case"details":ce("toggle",r);break;case"input":oo(r,a),ce("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},ce("invalid",r);break;case"textarea":co(r,a),ce("invalid",r)}li(n,a),l=null;for(var s in a)if(a.hasOwnProperty(s)){var f=a[s];s==="children"?typeof f=="string"?r.textContent!==f&&(a.suppressHydrationWarning!==!0&&rl(r.textContent,f,e),l=["children",f]):typeof f=="number"&&r.textContent!==""+f&&(a.suppressHydrationWarning!==!0&&rl(r.textContent,f,e),l=["children",""+f]):h.hasOwnProperty(s)&&f!=null&&s==="onScroll"&&ce("scroll",r)}switch(n){case"input":Mr(r),uo(r,a,!0);break;case"textarea":Mr(r),mo(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=ll)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=po(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{is:r.is}):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[vt]=t,e[fr]=r,Cu(e,t,!1,!1),t.stateNode=e;e:{switch(s=ii(n,r),n){case"dialog":ce("cancel",e),ce("close",e),l=r;break;case"iframe":case"object":case"embed":ce("load",e),l=r;break;case"video":case"audio":for(l=0;l<ur.length;l++)ce(ur[l],e);l=r;break;case"source":ce("error",e),l=r;break;case"img":case"image":case"link":ce("error",e),ce("load",e),l=r;break;case"details":ce("toggle",e),l=r;break;case"input":oo(e,r),l=ql(e,r),ce("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=A({},r,{value:void 0}),ce("invalid",e);break;case"textarea":co(e,r),l=ni(e,r),ce("invalid",e);break;default:l=r}li(n,l),f=l;for(a in f)if(f.hasOwnProperty(a)){var m=f[a];a==="style"?xo(e,m):a==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,m!=null&&ho(e,m)):a==="children"?typeof m=="string"?(n!=="textarea"||m!=="")&&Wn(e,m):typeof m=="number"&&Wn(e,""+m):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(h.hasOwnProperty(a)?m!=null&&a==="onScroll"&&ce("scroll",e):m!=null&&Y(e,a,m,s))}switch(n){case"input":Mr(e),uo(e,r,!1);break;case"textarea":Mr(e),mo(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ae(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?gn(e,!!r.multiple,a,!1):r.defaultValue!=null&&gn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=ll)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ue(t),null;case 6:if(e&&t.stateNode!=null)Pu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(u(166));if(n=on(xr.current),on(yt.current),dl(t)){if(r=t.stateNode,n=t.memoizedProps,r[vt]=t,(a=r.nodeValue!==n)&&(e=Je,e!==null))switch(e.tag){case 3:rl(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&rl(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[vt]=t,t.stateNode=r}return Ue(t),null;case 13:if(de(pe),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(me&&Xe!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Ts(),Tn(),t.flags|=98560,a=!1;else if(a=dl(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(u(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(u(317));a[vt]=t}else Tn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),a=!1}else ut!==null&&(Ua(ut),ut=null),a=!0;if(!a)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(pe.current&1)!==0?Se===0&&(Se=3):Oa())),t.updateQueue!==null&&(t.flags|=4),Ue(t),null);case 4:return Un(),Na(e,t),e===null&&cr(t.stateNode.containerInfo),Ue(t),null;case 10:return Zi(t.type._context),Ue(t),null;case 17:return Be(t.type)&&al(),Ue(t),null;case 19:if(de(pe),a=t.memoizedState,a===null)return Ue(t),null;if(r=(t.flags&128)!==0,s=a.rendering,s===null)if(r)jr(a,!1);else{if(Se!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=xl(e),s!==null){for(t.flags|=128,jr(a,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ue(pe,pe.current&1|2),t.child}e=e.sibling}a.tail!==null&&ye()>An&&(t.flags|=128,r=!0,jr(a,!1),t.lanes=4194304)}else{if(!r)if(e=xl(s),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),jr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!me)return Ue(t),null}else 2*ye()-a.renderingStartTime>An&&n!==1073741824&&(t.flags|=128,r=!0,jr(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(n=a.last,n!==null?n.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=ye(),t.sibling=null,n=pe.current,ue(pe,r?n&1|2:n&1),t):(Ue(t),null);case 22:case 23:return za(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Ze&1073741824)!==0&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),null;case 24:return null;case 25:return null}throw Error(u(156,t.tag))}function gf(e,t){switch(Ki(t),t.tag){case 1:return Be(t.type)&&al(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Un(),de(Fe),de(De),ia(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return ra(t),null;case 13:if(de(pe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));Tn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return de(pe),null;case 4:return Un(),null;case 10:return Zi(t.type._context),null;case 22:case 23:return za(),null;case 24:return null;default:return null}}var Cl=!1,Le=!1,xf=typeof WeakSet=="function"?WeakSet:Set,O=null;function zn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){xe(e,t,r)}else n.current=null}function Sa(e,t,n){try{n()}catch(r){xe(e,t,r)}}var _u=!1;function vf(e,t){if(zi=Kr,e=os(),_i(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var s=0,f=-1,m=-1,w=0,S=0,E=e,k=null;t:for(;;){for(var z;E!==n||l!==0&&E.nodeType!==3||(f=s+l),E!==a||r!==0&&E.nodeType!==3||(m=s+r),E.nodeType===3&&(s+=E.nodeValue.length),(z=E.firstChild)!==null;)k=E,E=z;for(;;){if(E===e)break t;if(k===n&&++w===l&&(f=s),k===a&&++S===r&&(m=s),(z=E.nextSibling)!==null)break;E=k,k=E.parentNode}E=z}n=f===-1||m===-1?null:{start:f,end:m}}else n=null}n=n||{start:0,end:0}}else n=null;for(Oi={focusedElem:e,selectionRange:n},Kr=!1,O=t;O!==null;)if(t=O,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,O=e;else for(;O!==null;){t=O;try{var F=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(F!==null){var B=F.memoizedProps,we=F.memoizedState,x=t.stateNode,p=x.getSnapshotBeforeUpdate(t.elementType===t.type?B:ct(t.type,B),we);x.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var y=t.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(u(163))}}catch(P){xe(t,t.return,P)}if(e=t.sibling,e!==null){e.return=t.return,O=e;break}O=t.return}return F=_u,_u=!1,F}function kr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var a=l.destroy;l.destroy=void 0,a!==void 0&&Sa(t,n,a)}l=l.next}while(l!==r)}}function El(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ca(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Iu(e){var t=e.alternate;t!==null&&(e.alternate=null,Iu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[vt],delete t[fr],delete t[$i],delete t[qd],delete t[ef])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Tu(e){return e.tag===5||e.tag===3||e.tag===4}function Ru(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Tu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ea(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ll));else if(r!==4&&(e=e.child,e!==null))for(Ea(e,t,n),e=e.sibling;e!==null;)Ea(e,t,n),e=e.sibling}function Pa(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Pa(e,t,n),e=e.sibling;e!==null;)Pa(e,t,n),e=e.sibling}var Ie=null,dt=!1;function Wt(e,t,n){for(n=n.child;n!==null;)Du(e,t,n),n=n.sibling}function Du(e,t,n){if(xt&&typeof xt.onCommitFiberUnmount=="function")try{xt.onCommitFiberUnmount(Fr,n)}catch{}switch(n.tag){case 5:Le||zn(n,t);case 6:var r=Ie,l=dt;Ie=null,Wt(e,t,n),Ie=r,dt=l,Ie!==null&&(dt?(e=Ie,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ie.removeChild(n.stateNode));break;case 18:Ie!==null&&(dt?(e=Ie,n=n.stateNode,e.nodeType===8?Bi(e.parentNode,n):e.nodeType===1&&Bi(e,n),tr(e)):Bi(Ie,n.stateNode));break;case 4:r=Ie,l=dt,Ie=n.stateNode.containerInfo,dt=!0,Wt(e,t,n),Ie=r,dt=l;break;case 0:case 11:case 14:case 15:if(!Le&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var a=l,s=a.destroy;a=a.tag,s!==void 0&&((a&2)!==0||(a&4)!==0)&&Sa(n,t,s),l=l.next}while(l!==r)}Wt(e,t,n);break;case 1:if(!Le&&(zn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(f){xe(n,t,f)}Wt(e,t,n);break;case 21:Wt(e,t,n);break;case 22:n.mode&1?(Le=(r=Le)||n.memoizedState!==null,Wt(e,t,n),Le=r):Wt(e,t,n);break;default:Wt(e,t,n)}}function Mu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new xf),t.forEach(function(r){var l=Ef.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function ft(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var a=e,s=t,f=s;e:for(;f!==null;){switch(f.tag){case 5:Ie=f.stateNode,dt=!1;break e;case 3:Ie=f.stateNode.containerInfo,dt=!0;break e;case 4:Ie=f.stateNode.containerInfo,dt=!0;break e}f=f.return}if(Ie===null)throw Error(u(160));Du(a,s,l),Ie=null,dt=!1;var m=l.alternate;m!==null&&(m.return=null),l.return=null}catch(w){xe(l,t,w)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Uu(t,e),t=t.sibling}function Uu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ft(t,e),bt(e),r&4){try{kr(3,e,e.return),El(3,e)}catch(B){xe(e,e.return,B)}try{kr(5,e,e.return)}catch(B){xe(e,e.return,B)}}break;case 1:ft(t,e),bt(e),r&512&&n!==null&&zn(n,n.return);break;case 5:if(ft(t,e),bt(e),r&512&&n!==null&&zn(n,n.return),e.flags&32){var l=e.stateNode;try{Wn(l,"")}catch(B){xe(e,e.return,B)}}if(r&4&&(l=e.stateNode,l!=null)){var a=e.memoizedProps,s=n!==null?n.memoizedProps:a,f=e.type,m=e.updateQueue;if(e.updateQueue=null,m!==null)try{f==="input"&&a.type==="radio"&&a.name!=null&&so(l,a),ii(f,s);var w=ii(f,a);for(s=0;s<m.length;s+=2){var S=m[s],E=m[s+1];S==="style"?xo(l,E):S==="dangerouslySetInnerHTML"?ho(l,E):S==="children"?Wn(l,E):Y(l,S,E,w)}switch(f){case"input":ei(l,a);break;case"textarea":fo(l,a);break;case"select":var k=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!a.multiple;var z=a.value;z!=null?gn(l,!!a.multiple,z,!1):k!==!!a.multiple&&(a.defaultValue!=null?gn(l,!!a.multiple,a.defaultValue,!0):gn(l,!!a.multiple,a.multiple?[]:"",!1))}l[fr]=a}catch(B){xe(e,e.return,B)}}break;case 6:if(ft(t,e),bt(e),r&4){if(e.stateNode===null)throw Error(u(162));l=e.stateNode,a=e.memoizedProps;try{l.nodeValue=a}catch(B){xe(e,e.return,B)}}break;case 3:if(ft(t,e),bt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{tr(t.containerInfo)}catch(B){xe(e,e.return,B)}break;case 4:ft(t,e),bt(e);break;case 13:ft(t,e),bt(e),l=e.child,l.flags&8192&&(a=l.memoizedState!==null,l.stateNode.isHidden=a,!a||l.alternate!==null&&l.alternate.memoizedState!==null||(Ta=ye())),r&4&&Mu(e);break;case 22:if(S=n!==null&&n.memoizedState!==null,e.mode&1?(Le=(w=Le)||S,ft(t,e),Le=w):ft(t,e),bt(e),r&8192){if(w=e.memoizedState!==null,(e.stateNode.isHidden=w)&&!S&&(e.mode&1)!==0)for(O=e,S=e.child;S!==null;){for(E=O=S;O!==null;){switch(k=O,z=k.child,k.tag){case 0:case 11:case 14:case 15:kr(4,k,k.return);break;case 1:zn(k,k.return);var F=k.stateNode;if(typeof F.componentWillUnmount=="function"){r=k,n=k.return;try{t=r,F.props=t.memoizedProps,F.state=t.memoizedState,F.componentWillUnmount()}catch(B){xe(r,n,B)}}break;case 5:zn(k,k.return);break;case 22:if(k.memoizedState!==null){Ou(E);continue}}z!==null?(z.return=k,O=z):Ou(E)}S=S.sibling}e:for(S=null,E=e;;){if(E.tag===5){if(S===null){S=E;try{l=E.stateNode,w?(a=l.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(f=E.stateNode,m=E.memoizedProps.style,s=m!=null&&m.hasOwnProperty("display")?m.display:null,f.style.display=go("display",s))}catch(B){xe(e,e.return,B)}}}else if(E.tag===6){if(S===null)try{E.stateNode.nodeValue=w?"":E.memoizedProps}catch(B){xe(e,e.return,B)}}else if((E.tag!==22&&E.tag!==23||E.memoizedState===null||E===e)&&E.child!==null){E.child.return=E,E=E.child;continue}if(E===e)break e;for(;E.sibling===null;){if(E.return===null||E.return===e)break e;S===E&&(S=null),E=E.return}S===E&&(S=null),E.sibling.return=E.return,E=E.sibling}}break;case 19:ft(t,e),bt(e),r&4&&Mu(e);break;case 21:break;default:ft(t,e),bt(e)}}function bt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Tu(n)){var r=n;break e}n=n.return}throw Error(u(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Wn(l,""),r.flags&=-33);var a=Ru(e);Pa(e,a,l);break;case 3:case 4:var s=r.stateNode.containerInfo,f=Ru(e);Ea(e,f,s);break;default:throw Error(u(161))}}catch(m){xe(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yf(e,t,n){O=e,Lu(e)}function Lu(e,t,n){for(var r=(e.mode&1)!==0;O!==null;){var l=O,a=l.child;if(l.tag===22&&r){var s=l.memoizedState!==null||Cl;if(!s){var f=l.alternate,m=f!==null&&f.memoizedState!==null||Le;f=Cl;var w=Le;if(Cl=s,(Le=m)&&!w)for(O=l;O!==null;)s=O,m=s.child,s.tag===22&&s.memoizedState!==null?Au(l):m!==null?(m.return=s,O=m):Au(l);for(;a!==null;)O=a,Lu(a),a=a.sibling;O=l,Cl=f,Le=w}zu(e)}else(l.subtreeFlags&8772)!==0&&a!==null?(a.return=l,O=a):zu(e)}}function zu(e){for(;O!==null;){var t=O;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Le||El(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Le)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:ct(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Os(t,a,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Os(t,s,n)}break;case 5:var f=t.stateNode;if(n===null&&t.flags&4){n=f;var m=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":m.autoFocus&&n.focus();break;case"img":m.src&&(n.src=m.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var w=t.alternate;if(w!==null){var S=w.memoizedState;if(S!==null){var E=S.dehydrated;E!==null&&tr(E)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(u(163))}Le||t.flags&512&&Ca(t)}catch(k){xe(t,t.return,k)}}if(t===e){O=null;break}if(n=t.sibling,n!==null){n.return=t.return,O=n;break}O=t.return}}function Ou(e){for(;O!==null;){var t=O;if(t===e){O=null;break}var n=t.sibling;if(n!==null){n.return=t.return,O=n;break}O=t.return}}function Au(e){for(;O!==null;){var t=O;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{El(4,t)}catch(m){xe(t,n,m)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(m){xe(t,l,m)}}var a=t.return;try{Ca(t)}catch(m){xe(t,a,m)}break;case 5:var s=t.return;try{Ca(t)}catch(m){xe(t,s,m)}}}catch(m){xe(t,t.return,m)}if(t===e){O=null;break}var f=t.sibling;if(f!==null){f.return=t.return,O=f;break}O=t.return}}var wf=Math.ceil,Pl=X.ReactCurrentDispatcher,_a=X.ReactCurrentOwner,rt=X.ReactCurrentBatchConfig,ne=0,Ee=null,je=null,Te=0,Ze=0,On=At(0),Se=0,Nr=null,un=0,_l=0,Ia=0,Sr=null,Ve=null,Ta=0,An=1/0,It=null,Il=!1,Ra=null,Ht=null,Tl=!1,Kt=null,Rl=0,Cr=0,Da=null,Dl=-1,Ml=0;function Oe(){return(ne&6)!==0?ye():Dl!==-1?Dl:Dl=ye()}function Qt(e){return(e.mode&1)===0?1:(ne&2)!==0&&Te!==0?Te&-Te:nf.transition!==null?(Ml===0&&(Ml=Ro()),Ml):(e=oe,e!==0||(e=window.event,e=e===void 0?16:Bo(e.type)),e)}function mt(e,t,n,r){if(50<Cr)throw Cr=0,Da=null,Error(u(185));Jn(e,n,r),((ne&2)===0||e!==Ee)&&(e===Ee&&((ne&2)===0&&(_l|=n),Se===4&&Gt(e,Te)),We(e,r),n===1&&ne===0&&(t.mode&1)===0&&(An=ye()+500,sl&&Bt()))}function We(e,t){var n=e.callbackNode;nd(e,t);var r=Vr(e,e===Ee?Te:0);if(r===0)n!==null&&_o(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&_o(n),t===1)e.tag===0?tf(Bu.bind(null,e)):Cs(Bu.bind(null,e)),Xd(function(){(ne&6)===0&&Bt()}),n=null;else{switch(Do(r)){case 1:n=fi;break;case 4:n=Io;break;case 16:n=Ar;break;case 536870912:n=To;break;default:n=Ar}n=Yu(n,Fu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Fu(e,t){if(Dl=-1,Ml=0,(ne&6)!==0)throw Error(u(327));var n=e.callbackNode;if(Fn()&&e.callbackNode!==n)return null;var r=Vr(e,e===Ee?Te:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Ul(e,r);else{t=r;var l=ne;ne|=2;var a=Vu();(Ee!==e||Te!==t)&&(It=null,An=ye()+500,dn(e,t));do try{kf();break}catch(f){$u(e,f)}while(!0);Xi(),Pl.current=a,ne=l,je!==null?t=0:(Ee=null,Te=0,t=Se)}if(t!==0){if(t===2&&(l=mi(e),l!==0&&(r=l,t=Ma(e,l))),t===1)throw n=Nr,dn(e,0),Gt(e,r),We(e,ye()),n;if(t===6)Gt(e,r);else{if(l=e.current.alternate,(r&30)===0&&!bf(l)&&(t=Ul(e,r),t===2&&(a=mi(e),a!==0&&(r=a,t=Ma(e,a))),t===1))throw n=Nr,dn(e,0),Gt(e,r),We(e,ye()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(u(345));case 2:fn(e,Ve,It);break;case 3:if(Gt(e,r),(r&130023424)===r&&(t=Ta+500-ye(),10<t)){if(Vr(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){Oe(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Fi(fn.bind(null,e,Ve,It),t);break}fn(e,Ve,It);break;case 4:if(Gt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var s=31-ot(r);a=1<<s,s=t[s],s>l&&(l=s),r&=~a}if(r=l,r=ye()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*wf(r/1960))-r,10<r){e.timeoutHandle=Fi(fn.bind(null,e,Ve,It),r);break}fn(e,Ve,It);break;case 5:fn(e,Ve,It);break;default:throw Error(u(329))}}}return We(e,ye()),e.callbackNode===n?Fu.bind(null,e):null}function Ma(e,t){var n=Sr;return e.current.memoizedState.isDehydrated&&(dn(e,t).flags|=256),e=Ul(e,t),e!==2&&(t=Ve,Ve=n,t!==null&&Ua(t)),e}function Ua(e){Ve===null?Ve=e:Ve.push.apply(Ve,e)}function bf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],a=l.getSnapshot;l=l.value;try{if(!st(a(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Gt(e,t){for(t&=~Ia,t&=~_l,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ot(t),r=1<<n;e[n]=-1,t&=~r}}function Bu(e){if((ne&6)!==0)throw Error(u(327));Fn();var t=Vr(e,0);if((t&1)===0)return We(e,ye()),null;var n=Ul(e,t);if(e.tag!==0&&n===2){var r=mi(e);r!==0&&(t=r,n=Ma(e,r))}if(n===1)throw n=Nr,dn(e,0),Gt(e,t),We(e,ye()),n;if(n===6)throw Error(u(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,fn(e,Ve,It),We(e,ye()),null}function La(e,t){var n=ne;ne|=1;try{return e(t)}finally{ne=n,ne===0&&(An=ye()+500,sl&&Bt())}}function cn(e){Kt!==null&&Kt.tag===0&&(ne&6)===0&&Fn();var t=ne;ne|=1;var n=rt.transition,r=oe;try{if(rt.transition=null,oe=1,e)return e()}finally{oe=r,rt.transition=n,ne=t,(ne&6)===0&&Bt()}}function za(){Ze=On.current,de(On)}function dn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Jd(n)),je!==null)for(n=je.return;n!==null;){var r=n;switch(Ki(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&al();break;case 3:Un(),de(Fe),de(De),ia();break;case 5:ra(r);break;case 4:Un();break;case 13:de(pe);break;case 19:de(pe);break;case 10:Zi(r.type._context);break;case 22:case 23:za()}n=n.return}if(Ee=e,je=e=Yt(e.current,null),Te=Ze=t,Se=0,Nr=null,Ia=_l=un=0,Ve=Sr=null,an!==null){for(t=0;t<an.length;t++)if(n=an[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,a=n.pending;if(a!==null){var s=a.next;a.next=l,r.next=s}n.pending=r}an=null}return e}function $u(e,t){do{var n=je;try{if(Xi(),vl.current=jl,yl){for(var r=he.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}yl=!1}if(sn=0,Ce=Ne=he=null,vr=!1,yr=0,_a.current=null,n===null||n.return===null){Se=1,Nr=t,je=null;break}e:{var a=e,s=n.return,f=n,m=t;if(t=Te,f.flags|=32768,m!==null&&typeof m=="object"&&typeof m.then=="function"){var w=m,S=f,E=S.tag;if((S.mode&1)===0&&(E===0||E===11||E===15)){var k=S.alternate;k?(S.updateQueue=k.updateQueue,S.memoizedState=k.memoizedState,S.lanes=k.lanes):(S.updateQueue=null,S.memoizedState=null)}var z=mu(s);if(z!==null){z.flags&=-257,pu(z,s,f,a,t),z.mode&1&&fu(a,w,t),t=z,m=w;var F=t.updateQueue;if(F===null){var B=new Set;B.add(m),t.updateQueue=B}else F.add(m);break e}else{if((t&1)===0){fu(a,w,t),Oa();break e}m=Error(u(426))}}else if(me&&f.mode&1){var we=mu(s);if(we!==null){(we.flags&65536)===0&&(we.flags|=256),pu(we,s,f,a,t),Yi(Ln(m,f));break e}}a=m=Ln(m,f),Se!==4&&(Se=2),Sr===null?Sr=[a]:Sr.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var x=cu(a,m,t);zs(a,x);break e;case 1:f=m;var p=a.type,y=a.stateNode;if((a.flags&128)===0&&(typeof p.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Ht===null||!Ht.has(y)))){a.flags|=65536,t&=-t,a.lanes|=t;var P=du(a,f,t);zs(a,P);break e}}a=a.return}while(a!==null)}Hu(n)}catch($){t=$,je===n&&n!==null&&(je=n=n.return);continue}break}while(!0)}function Vu(){var e=Pl.current;return Pl.current=jl,e===null?jl:e}function Oa(){(Se===0||Se===3||Se===2)&&(Se=4),Ee===null||(un&268435455)===0&&(_l&268435455)===0||Gt(Ee,Te)}function Ul(e,t){var n=ne;ne|=2;var r=Vu();(Ee!==e||Te!==t)&&(It=null,dn(e,t));do try{jf();break}catch(l){$u(e,l)}while(!0);if(Xi(),ne=n,Pl.current=r,je!==null)throw Error(u(261));return Ee=null,Te=0,Se}function jf(){for(;je!==null;)Wu(je)}function kf(){for(;je!==null&&!Qc();)Wu(je)}function Wu(e){var t=Gu(e.alternate,e,Ze);e.memoizedProps=e.pendingProps,t===null?Hu(e):je=t,_a.current=null}function Hu(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=hf(n,t,Ze),n!==null){je=n;return}}else{if(n=gf(n,t),n!==null){n.flags&=32767,je=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Se=6,je=null;return}}if(t=t.sibling,t!==null){je=t;return}je=t=e}while(t!==null);Se===0&&(Se=5)}function fn(e,t,n){var r=oe,l=rt.transition;try{rt.transition=null,oe=1,Nf(e,t,n,r)}finally{rt.transition=l,oe=r}return null}function Nf(e,t,n,r){do Fn();while(Kt!==null);if((ne&6)!==0)throw Error(u(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(u(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(rd(e,a),e===Ee&&(je=Ee=null,Te=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Tl||(Tl=!0,Yu(Ar,function(){return Fn(),null})),a=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||a){a=rt.transition,rt.transition=null;var s=oe;oe=1;var f=ne;ne|=4,_a.current=null,vf(e,n),Uu(n,e),Vd(Oi),Kr=!!zi,Oi=zi=null,e.current=n,yf(n),Gc(),ne=f,oe=s,rt.transition=a}else e.current=n;if(Tl&&(Tl=!1,Kt=e,Rl=l),a=e.pendingLanes,a===0&&(Ht=null),Xc(n.stateNode),We(e,ye()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(Il)throw Il=!1,e=Ra,Ra=null,e;return(Rl&1)!==0&&e.tag!==0&&Fn(),a=e.pendingLanes,(a&1)!==0?e===Da?Cr++:(Cr=0,Da=e):Cr=0,Bt(),null}function Fn(){if(Kt!==null){var e=Do(Rl),t=rt.transition,n=oe;try{if(rt.transition=null,oe=16>e?16:e,Kt===null)var r=!1;else{if(e=Kt,Kt=null,Rl=0,(ne&6)!==0)throw Error(u(331));var l=ne;for(ne|=4,O=e.current;O!==null;){var a=O,s=a.child;if((O.flags&16)!==0){var f=a.deletions;if(f!==null){for(var m=0;m<f.length;m++){var w=f[m];for(O=w;O!==null;){var S=O;switch(S.tag){case 0:case 11:case 15:kr(8,S,a)}var E=S.child;if(E!==null)E.return=S,O=E;else for(;O!==null;){S=O;var k=S.sibling,z=S.return;if(Iu(S),S===w){O=null;break}if(k!==null){k.return=z,O=k;break}O=z}}}var F=a.alternate;if(F!==null){var B=F.child;if(B!==null){F.child=null;do{var we=B.sibling;B.sibling=null,B=we}while(B!==null)}}O=a}}if((a.subtreeFlags&2064)!==0&&s!==null)s.return=a,O=s;else e:for(;O!==null;){if(a=O,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:kr(9,a,a.return)}var x=a.sibling;if(x!==null){x.return=a.return,O=x;break e}O=a.return}}var p=e.current;for(O=p;O!==null;){s=O;var y=s.child;if((s.subtreeFlags&2064)!==0&&y!==null)y.return=s,O=y;else e:for(s=p;O!==null;){if(f=O,(f.flags&2048)!==0)try{switch(f.tag){case 0:case 11:case 15:El(9,f)}}catch($){xe(f,f.return,$)}if(f===s){O=null;break e}var P=f.sibling;if(P!==null){P.return=f.return,O=P;break e}O=f.return}}if(ne=l,Bt(),xt&&typeof xt.onPostCommitFiberRoot=="function")try{xt.onPostCommitFiberRoot(Fr,e)}catch{}r=!0}return r}finally{oe=n,rt.transition=t}}return!1}function Ku(e,t,n){t=Ln(n,t),t=cu(e,t,1),e=Vt(e,t,1),t=Oe(),e!==null&&(Jn(e,1,t),We(e,t))}function xe(e,t,n){if(e.tag===3)Ku(e,e,n);else for(;t!==null;){if(t.tag===3){Ku(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ht===null||!Ht.has(r))){e=Ln(n,e),e=du(t,e,1),t=Vt(t,e,1),e=Oe(),t!==null&&(Jn(t,1,e),We(t,e));break}}t=t.return}}function Sf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Oe(),e.pingedLanes|=e.suspendedLanes&n,Ee===e&&(Te&n)===n&&(Se===4||Se===3&&(Te&130023424)===Te&&500>ye()-Ta?dn(e,0):Ia|=n),We(e,t)}function Qu(e,t){t===0&&((e.mode&1)===0?t=1:(t=$r,$r<<=1,($r&130023424)===0&&($r=4194304)));var n=Oe();e=Et(e,t),e!==null&&(Jn(e,t,n),We(e,n))}function Cf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Qu(e,n)}function Ef(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(u(314))}r!==null&&r.delete(t),Qu(e,n)}var Gu;Gu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Fe.current)$e=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return $e=!1,pf(e,t,n);$e=(e.flags&131072)!==0}else $e=!1,me&&(t.flags&1048576)!==0&&Es(t,cl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Sl(e,t),e=t.pendingProps;var l=Pn(t,De.current);Mn(t,n),l=sa(null,t,r,e,l,n);var a=ua();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Be(r)?(a=!0,ol(t)):a=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,ta(t),l.updater=kl,t.stateNode=l,l._reactInternals=t,ha(t,r,e,n),t=ya(null,t,r,!0,a,n)):(t.tag=0,me&&a&&Hi(t),ze(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Sl(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=_f(r),e=ct(r,e),l){case 0:t=va(null,t,r,e,n);break e;case 1:t=wu(null,t,r,e,n);break e;case 11:t=hu(null,t,r,e,n);break e;case 14:t=gu(null,t,r,ct(r.type,e),n);break e}throw Error(u(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:ct(r,l),va(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:ct(r,l),wu(e,t,r,l,n);case 3:e:{if(bu(t),e===null)throw Error(u(387));r=t.pendingProps,a=t.memoizedState,l=a.element,Ls(e,t),gl(t,r,null,n);var s=t.memoizedState;if(r=s.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){l=Ln(Error(u(423)),t),t=ju(e,t,r,n,l);break e}else if(r!==l){l=Ln(Error(u(424)),t),t=ju(e,t,r,n,l);break e}else for(Xe=Ot(t.stateNode.containerInfo.firstChild),Je=t,me=!0,ut=null,n=Ms(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Tn(),r===l){t=_t(e,t,n);break e}ze(e,t,r,n)}t=t.child}return t;case 5:return As(t),e===null&&Gi(t),r=t.type,l=t.pendingProps,a=e!==null?e.memoizedProps:null,s=l.children,Ai(r,l)?s=null:a!==null&&Ai(r,a)&&(t.flags|=32),yu(e,t),ze(e,t,s,n),t.child;case 6:return e===null&&Gi(t),null;case 13:return ku(e,t,n);case 4:return na(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Rn(t,null,r,n):ze(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:ct(r,l),hu(e,t,r,l,n);case 7:return ze(e,t,t.pendingProps,n),t.child;case 8:return ze(e,t,t.pendingProps.children,n),t.child;case 12:return ze(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,a=t.memoizedProps,s=l.value,ue(ml,r._currentValue),r._currentValue=s,a!==null)if(st(a.value,s)){if(a.children===l.children&&!Fe.current){t=_t(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var f=a.dependencies;if(f!==null){s=a.child;for(var m=f.firstContext;m!==null;){if(m.context===r){if(a.tag===1){m=Pt(-1,n&-n),m.tag=2;var w=a.updateQueue;if(w!==null){w=w.shared;var S=w.pending;S===null?m.next=m:(m.next=S.next,S.next=m),w.pending=m}}a.lanes|=n,m=a.alternate,m!==null&&(m.lanes|=n),qi(a.return,n,t),f.lanes|=n;break}m=m.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(u(341));s.lanes|=n,f=s.alternate,f!==null&&(f.lanes|=n),qi(s,n,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}ze(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,Mn(t,n),l=tt(l),r=r(l),t.flags|=1,ze(e,t,r,n),t.child;case 14:return r=t.type,l=ct(r,t.pendingProps),l=ct(r.type,l),gu(e,t,r,l,n);case 15:return xu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:ct(r,l),Sl(e,t),t.tag=1,Be(r)?(e=!0,ol(t)):e=!1,Mn(t,n),su(t,r,l),ha(t,r,l,n),ya(null,t,r,!0,e,n);case 19:return Su(e,t,n);case 22:return vu(e,t,n)}throw Error(u(156,t.tag))};function Yu(e,t){return Po(e,t)}function Pf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function lt(e,t,n,r){return new Pf(e,t,n,r)}function Aa(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _f(e){if(typeof e=="function")return Aa(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ht)return 11;if(e===gt)return 14}return 2}function Yt(e,t){var n=e.alternate;return n===null?(n=lt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ll(e,t,n,r,l,a){var s=2;if(r=e,typeof e=="function")Aa(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case _e:return mn(n.children,l,a,t);case Re:s=8,l|=8;break;case pt:return e=lt(12,n,t,l|2),e.elementType=pt,e.lanes=a,e;case Qe:return e=lt(13,n,t,l),e.elementType=Qe,e.lanes=a,e;case at:return e=lt(19,n,t,l),e.elementType=at,e.lanes=a,e;case ge:return zl(n,l,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ke:s=10;break e;case jt:s=9;break e;case ht:s=11;break e;case gt:s=14;break e;case Ae:s=16,r=null;break e}throw Error(u(130,e==null?e:typeof e,""))}return t=lt(s,n,t,l),t.elementType=e,t.type=r,t.lanes=a,t}function mn(e,t,n,r){return e=lt(7,e,r,t),e.lanes=n,e}function zl(e,t,n,r){return e=lt(22,e,r,t),e.elementType=ge,e.lanes=n,e.stateNode={isHidden:!1},e}function Fa(e,t,n){return e=lt(6,e,null,t),e.lanes=n,e}function Ba(e,t,n){return t=lt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function If(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=pi(0),this.expirationTimes=pi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pi(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function $a(e,t,n,r,l,a,s,f,m){return e=new If(e,t,n,f,m),t===1?(t=1,a===!0&&(t|=8)):t=0,a=lt(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ta(a),e}function Tf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ke,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Ju(e){if(!e)return Ft;e=e._reactInternals;e:{if(en(e)!==e||e.tag!==1)throw Error(u(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Be(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(u(171))}if(e.tag===1){var n=e.type;if(Be(n))return Ns(e,n,t)}return t}function Xu(e,t,n,r,l,a,s,f,m){return e=$a(n,r,!0,e,l,a,s,f,m),e.context=Ju(null),n=e.current,r=Oe(),l=Qt(n),a=Pt(r,l),a.callback=t??null,Vt(n,a,l),e.current.lanes=l,Jn(e,l,r),We(e,r),e}function Ol(e,t,n,r){var l=t.current,a=Oe(),s=Qt(l);return n=Ju(n),t.context===null?t.context=n:t.pendingContext=n,t=Pt(a,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Vt(l,t,s),e!==null&&(mt(e,l,s,a),hl(e,l,s)),s}function Al(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Zu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Va(e,t){Zu(e,t),(e=e.alternate)&&Zu(e,t)}function Rf(){return null}var qu=typeof reportError=="function"?reportError:function(e){console.error(e)};function Wa(e){this._internalRoot=e}Fl.prototype.render=Wa.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));Ol(e,t,null,null)},Fl.prototype.unmount=Wa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;cn(function(){Ol(null,e,null,null)}),t[kt]=null}};function Fl(e){this._internalRoot=e}Fl.prototype.unstable_scheduleHydration=function(e){if(e){var t=Lo();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ut.length&&t!==0&&t<Ut[n].priority;n++);Ut.splice(n,0,e),n===0&&Ao(e)}};function Ha(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Bl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ec(){}function Df(e,t,n,r,l){if(l){if(typeof r=="function"){var a=r;r=function(){var w=Al(s);a.call(w)}}var s=Xu(t,r,e,0,null,!1,!1,"",ec);return e._reactRootContainer=s,e[kt]=s.current,cr(e.nodeType===8?e.parentNode:e),cn(),s}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var f=r;r=function(){var w=Al(m);f.call(w)}}var m=$a(e,0,!1,null,null,!1,!1,"",ec);return e._reactRootContainer=m,e[kt]=m.current,cr(e.nodeType===8?e.parentNode:e),cn(function(){Ol(t,m,n,r)}),m}function $l(e,t,n,r,l){var a=n._reactRootContainer;if(a){var s=a;if(typeof l=="function"){var f=l;l=function(){var m=Al(s);f.call(m)}}Ol(t,s,e,l)}else s=Df(n,t,e,l,r);return Al(s)}Mo=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Yn(t.pendingLanes);n!==0&&(hi(t,n|1),We(t,ye()),(ne&6)===0&&(An=ye()+500,Bt()))}break;case 13:cn(function(){var r=Et(e,1);if(r!==null){var l=Oe();mt(r,e,1,l)}}),Va(e,1)}},gi=function(e){if(e.tag===13){var t=Et(e,134217728);if(t!==null){var n=Oe();mt(t,e,134217728,n)}Va(e,134217728)}},Uo=function(e){if(e.tag===13){var t=Qt(e),n=Et(e,t);if(n!==null){var r=Oe();mt(n,e,t,r)}Va(e,t)}},Lo=function(){return oe},zo=function(e,t){var n=oe;try{return oe=e,t()}finally{oe=n}},si=function(e,t,n){switch(t){case"input":if(ei(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=il(r);if(!l)throw Error(u(90));ao(r),ei(r,l)}}}break;case"textarea":fo(e,n);break;case"select":t=n.value,t!=null&&gn(e,!!n.multiple,t,!1)}},bo=La,jo=cn;var Mf={usingClientEntryPoint:!1,Events:[mr,Cn,il,yo,wo,La]},Er={findFiberByHostInstance:tn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Uf={bundleType:Er.bundleType,version:Er.version,rendererPackageName:Er.rendererPackageName,rendererConfig:Er.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:X.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Co(e),e===null?null:e.stateNode},findFiberByHostInstance:Er.findFiberByHostInstance||Rf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vl.isDisabled&&Vl.supportsFiber)try{Fr=Vl.inject(Uf),xt=Vl}catch{}}return He.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Mf,He.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ha(t))throw Error(u(200));return Tf(e,t,null,n)},He.createRoot=function(e,t){if(!Ha(e))throw Error(u(299));var n=!1,r="",l=qu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=$a(e,1,!1,null,null,n,!1,r,l),e[kt]=t.current,cr(e.nodeType===8?e.parentNode:e),new Wa(t)},He.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=Co(t),e=e===null?null:e.stateNode,e},He.flushSync=function(e){return cn(e)},He.hydrate=function(e,t,n){if(!Bl(t))throw Error(u(200));return $l(null,e,t,!0,n)},He.hydrateRoot=function(e,t,n){if(!Ha(e))throw Error(u(405));var r=n!=null&&n.hydratedSources||null,l=!1,a="",s=qu;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=Xu(t,null,e,1,n??null,l,!1,a,s),e[kt]=t.current,cr(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Fl(t)},He.render=function(e,t,n){if(!Bl(t))throw Error(u(200));return $l(null,e,t,!1,n)},He.unmountComponentAtNode=function(e){if(!Bl(e))throw Error(u(40));return e._reactRootContainer?(cn(function(){$l(null,null,e,!1,function(){e._reactRootContainer=null,e[kt]=null})}),!0):!1},He.unstable_batchedUpdates=La,He.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Bl(n))throw Error(u(200));if(e==null||e._reactInternals===void 0)throw Error(u(38));return $l(e,t,n,!1,r)},He.version="18.3.1-next-f1338f8080-20240426",He}var sc;function Nc(){if(sc)return Ga.exports;sc=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),Ga.exports=Wf(),Ga.exports}var uc;function Hf(){if(uc)return Wl;uc=1;var o=Nc();return Wl.createRoot=o.createRoot,Wl.hydrateRoot=o.hydrateRoot,Wl}var Kf=Hf();const Qf=kc(Kf);Nc();/**
 * @remix-run/router v1.23.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function _r(){return _r=Object.assign?Object.assign.bind():function(o){for(var c=1;c<arguments.length;c++){var u=arguments[c];for(var d in u)({}).hasOwnProperty.call(u,d)&&(o[d]=u[d])}return o},_r.apply(null,arguments)}var Xt;(function(o){o.Pop="POP",o.Push="PUSH",o.Replace="REPLACE"})(Xt||(Xt={}));const cc="popstate";function Gf(o){o===void 0&&(o={});function c(d,h){let{pathname:v,search:b,hash:C}=d.location;return eo("",{pathname:v,search:b,hash:C},h.state&&h.state.usr||null,h.state&&h.state.key||"default")}function u(d,h){return typeof h=="string"?h:Hl(h)}return Jf(c,u,null,o)}function ve(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function io(o,c){if(!o){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function Yf(){return Math.random().toString(36).substr(2,8)}function dc(o,c){return{usr:o.state,key:o.key,idx:c}}function eo(o,c,u,d){return u===void 0&&(u=null),_r({pathname:typeof o=="string"?o:o.pathname,search:"",hash:""},typeof c=="string"?$n(c):c,{state:u,key:c&&c.key||d||Yf()})}function Hl(o){let{pathname:c="/",search:u="",hash:d=""}=o;return u&&u!=="?"&&(c+=u.charAt(0)==="?"?u:"?"+u),d&&d!=="#"&&(c+=d.charAt(0)==="#"?d:"#"+d),c}function $n(o){let c={};if(o){let u=o.indexOf("#");u>=0&&(c.hash=o.substr(u),o=o.substr(0,u));let d=o.indexOf("?");d>=0&&(c.search=o.substr(d),o=o.substr(0,d)),o&&(c.pathname=o)}return c}function Jf(o,c,u,d){d===void 0&&(d={});let{window:h=document.defaultView,v5Compat:v=!1}=d,b=h.history,C=Xt.Pop,j=null,D=M();D==null&&(D=0,b.replaceState(_r({},b.state,{idx:D}),""));function M(){return(b.state||{idx:null}).idx}function _(){C=Xt.Pop;let R=M(),q=R==null?null:R-D;D=R,j&&j({action:C,location:L.location,delta:q})}function V(R,q){C=Xt.Push;let G=eo(L.location,R,q);D=M()+1;let Y=dc(G,D),X=L.createHref(G);try{b.pushState(Y,"",X)}catch(be){if(be instanceof DOMException&&be.name==="DataCloneError")throw be;h.location.assign(X)}v&&j&&j({action:C,location:L.location,delta:1})}function te(R,q){C=Xt.Replace;let G=eo(L.location,R,q);D=M();let Y=dc(G,D),X=L.createHref(G);b.replaceState(Y,"",X),v&&j&&j({action:C,location:L.location,delta:0})}function T(R){let q=h.location.origin!=="null"?h.location.origin:h.location.href,G=typeof R=="string"?R:Hl(R);return G=G.replace(/ $/,"%20"),ve(q,"No window.location.(origin|href) available to create URL for href: "+G),new URL(G,q)}let L={get action(){return C},get location(){return o(h,b)},listen(R){if(j)throw new Error("A history only accepts one active listener");return h.addEventListener(cc,_),j=R,()=>{h.removeEventListener(cc,_),j=null}},createHref(R){return c(h,R)},createURL:T,encodeLocation(R){let q=T(R);return{pathname:q.pathname,search:q.search,hash:q.hash}},push:V,replace:te,go(R){return b.go(R)}};return L}var fc;(function(o){o.data="data",o.deferred="deferred",o.redirect="redirect",o.error="error"})(fc||(fc={}));function Xf(o,c,u){return u===void 0&&(u="/"),Zf(o,c,u)}function Zf(o,c,u,d){let h=typeof c=="string"?$n(c):c,v=Bn(h.pathname||"/",u);if(v==null)return null;let b=Sc(o);qf(b);let C=null,j=cm(v);for(let D=0;C==null&&D<b.length;++D)C=sm(b[D],j);return C}function Sc(o,c,u,d){c===void 0&&(c=[]),u===void 0&&(u=[]),d===void 0&&(d="");let h=(v,b,C)=>{let j={relativePath:C===void 0?v.path||"":C,caseSensitive:v.caseSensitive===!0,childrenIndex:b,route:v};j.relativePath.startsWith("/")&&(ve(j.relativePath.startsWith(d),'Absolute route path "'+j.relativePath+'" nested under path '+('"'+d+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),j.relativePath=j.relativePath.slice(d.length));let D=Zt([d,j.relativePath]),M=u.concat(j);v.children&&v.children.length>0&&(ve(v.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+D+'".')),Sc(v.children,c,M,D)),!(v.path==null&&!v.index)&&c.push({path:D,score:am(D,v.index),routesMeta:M})};return o.forEach((v,b)=>{var C;if(v.path===""||!((C=v.path)!=null&&C.includes("?")))h(v,b);else for(let j of Cc(v.path))h(v,b,j)}),c}function Cc(o){let c=o.split("/");if(c.length===0)return[];let[u,...d]=c,h=u.endsWith("?"),v=u.replace(/\?$/,"");if(d.length===0)return h?[v,""]:[v];let b=Cc(d.join("/")),C=[];return C.push(...b.map(j=>j===""?v:[v,j].join("/"))),h&&C.push(...b),C.map(j=>o.startsWith("/")&&j===""?"/":j)}function qf(o){o.sort((c,u)=>c.score!==u.score?u.score-c.score:om(c.routesMeta.map(d=>d.childrenIndex),u.routesMeta.map(d=>d.childrenIndex)))}const em=/^:[\w-]+$/,tm=3,nm=2,rm=1,lm=10,im=-2,mc=o=>o==="*";function am(o,c){let u=o.split("/"),d=u.length;return u.some(mc)&&(d+=im),c&&(d+=nm),u.filter(h=>!mc(h)).reduce((h,v)=>h+(em.test(v)?tm:v===""?rm:lm),d)}function om(o,c){return o.length===c.length&&o.slice(0,-1).every((d,h)=>d===c[h])?o[o.length-1]-c[c.length-1]:0}function sm(o,c,u){let{routesMeta:d}=o,h={},v="/",b=[];for(let C=0;C<d.length;++C){let j=d[C],D=C===d.length-1,M=v==="/"?c:c.slice(v.length)||"/",_=to({path:j.relativePath,caseSensitive:j.caseSensitive,end:D},M),V=j.route;if(!_)return null;Object.assign(h,_.params),b.push({params:h,pathname:Zt([v,_.pathname]),pathnameBase:hm(Zt([v,_.pathnameBase])),route:V}),_.pathnameBase!=="/"&&(v=Zt([v,_.pathnameBase]))}return b}function to(o,c){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let[u,d]=um(o.path,o.caseSensitive,o.end),h=c.match(u);if(!h)return null;let v=h[0],b=v.replace(/(.)\/+$/,"$1"),C=h.slice(1);return{params:d.reduce((D,M,_)=>{let{paramName:V,isOptional:te}=M;if(V==="*"){let L=C[_]||"";b=v.slice(0,v.length-L.length).replace(/(.)\/+$/,"$1")}const T=C[_];return te&&!T?D[V]=void 0:D[V]=(T||"").replace(/%2F/g,"/"),D},{}),pathname:v,pathnameBase:b,pattern:o}}function um(o,c,u){c===void 0&&(c=!1),u===void 0&&(u=!0),io(o==="*"||!o.endsWith("*")||o.endsWith("/*"),'Route path "'+o+'" will be treated as if it were '+('"'+o.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+o.replace(/\*$/,"/*")+'".'));let d=[],h="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(b,C,j)=>(d.push({paramName:C,isOptional:j!=null}),j?"/?([^\\/]+)?":"/([^\\/]+)"));return o.endsWith("*")?(d.push({paramName:"*"}),h+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):u?h+="\\/*$":o!==""&&o!=="/"&&(h+="(?:(?=\\/|$))"),[new RegExp(h,c?void 0:"i"),d]}function cm(o){try{return o.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return io(!1,'The URL path "'+o+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+c+").")),o}}function Bn(o,c){if(c==="/")return o;if(!o.toLowerCase().startsWith(c.toLowerCase()))return null;let u=c.endsWith("/")?c.length-1:c.length,d=o.charAt(u);return d&&d!=="/"?null:o.slice(u)||"/"}const dm=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,fm=o=>dm.test(o);function mm(o,c){c===void 0&&(c="/");let{pathname:u,search:d="",hash:h=""}=typeof o=="string"?$n(o):o,v;if(u)if(fm(u))v=u;else{if(u.includes("//")){let b=u;u=_c(u),io(!1,"Pathnames cannot have embedded double slashes - normalizing "+(b+" -> "+u))}u.startsWith("/")?v=pc(u.substring(1),"/"):v=pc(u,c)}else v=c;return{pathname:v,search:gm(d),hash:xm(h)}}function pc(o,c){let u=c.replace(/\/+$/,"").split("/");return o.split("/").forEach(h=>{h===".."?u.length>1&&u.pop():h!=="."&&u.push(h)}),u.length>1?u.join("/"):"/"}function Xa(o,c,u,d){return"Cannot include a '"+o+"' character in a manually specified "+("`to."+c+"` field ["+JSON.stringify(d)+"].  Please separate it out to the ")+("`to."+u+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function pm(o){return o.filter((c,u)=>u===0||c.route.path&&c.route.path.length>0)}function Ec(o,c){let u=pm(o);return c?u.map((d,h)=>h===u.length-1?d.pathname:d.pathnameBase):u.map(d=>d.pathnameBase)}function Pc(o,c,u,d){d===void 0&&(d=!1);let h;typeof o=="string"?h=$n(o):(h=_r({},o),ve(!h.pathname||!h.pathname.includes("?"),Xa("?","pathname","search",h)),ve(!h.pathname||!h.pathname.includes("#"),Xa("#","pathname","hash",h)),ve(!h.search||!h.search.includes("#"),Xa("#","search","hash",h)));let v=o===""||h.pathname==="",b=v?"/":h.pathname,C;if(b==null)C=u;else{let _=c.length-1;if(!d&&b.startsWith("..")){let V=b.split("/");for(;V[0]==="..";)V.shift(),_-=1;h.pathname=V.join("/")}C=_>=0?c[_]:"/"}let j=mm(h,C),D=b&&b!=="/"&&b.endsWith("/"),M=(v||b===".")&&u.endsWith("/");return!j.pathname.endsWith("/")&&(D||M)&&(j.pathname+="/"),j}const _c=o=>o.replace(/\/\/+/g,"/"),Zt=o=>_c(o.join("/")),hm=o=>o.replace(/\/+$/,"").replace(/^\/*/,"/"),gm=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,xm=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o;function vm(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}const Ic=["post","put","patch","delete"];new Set(Ic);const ym=["get",...Ic];new Set(ym);/**
 * React Router v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ir(){return Ir=Object.assign?Object.assign.bind():function(o){for(var c=1;c<arguments.length;c++){var u=arguments[c];for(var d in u)({}).hasOwnProperty.call(u,d)&&(o[d]=u[d])}return o},Ir.apply(null,arguments)}const Yl=I.createContext(null),Tc=I.createContext(null),qt=I.createContext(null),Jl=I.createContext(null),hn=I.createContext({outlet:null,matches:[],isDataRoute:!1}),Rc=I.createContext(null);function wm(o,c){let{relative:u}=c===void 0?{}:c;Tr()||ve(!1);let{basename:d,navigator:h}=I.useContext(qt),{hash:v,pathname:b,search:C}=Xl(o,{relative:u}),j=b;return d!=="/"&&(j=b==="/"?d:Zt([d,b])),h.createHref({pathname:j,search:C,hash:v})}function Tr(){return I.useContext(Jl)!=null}function Rr(){return Tr()||ve(!1),I.useContext(Jl).location}function Dc(o){I.useContext(qt).static||I.useLayoutEffect(o)}function bm(){let{isDataRoute:o}=I.useContext(hn);return o?Mm():jm()}function jm(){Tr()||ve(!1);let o=I.useContext(Yl),{basename:c,future:u,navigator:d}=I.useContext(qt),{matches:h}=I.useContext(hn),{pathname:v}=Rr(),b=JSON.stringify(Ec(h,u.v7_relativeSplatPath)),C=I.useRef(!1);return Dc(()=>{C.current=!0}),I.useCallback(function(D,M){if(M===void 0&&(M={}),!C.current)return;if(typeof D=="number"){d.go(D);return}let _=Pc(D,JSON.parse(b),v,M.relative==="path");o==null&&c!=="/"&&(_.pathname=_.pathname==="/"?c:Zt([c,_.pathname])),(M.replace?d.replace:d.push)(_,M.state,M)},[c,d,b,v,o])}function Xl(o,c){let{relative:u}=c===void 0?{}:c,{future:d}=I.useContext(qt),{matches:h}=I.useContext(hn),{pathname:v}=Rr(),b=JSON.stringify(Ec(h,d.v7_relativeSplatPath));return I.useMemo(()=>Pc(o,JSON.parse(b),v,u==="path"),[o,b,v,u])}function km(o,c){return Nm(o,c)}function Nm(o,c,u,d){Tr()||ve(!1);let{navigator:h}=I.useContext(qt),{matches:v}=I.useContext(hn),b=v[v.length-1],C=b?b.params:{};b&&b.pathname;let j=b?b.pathnameBase:"/";b&&b.route;let D=Rr(),M;if(c){var _;let R=typeof c=="string"?$n(c):c;j==="/"||(_=R.pathname)!=null&&_.startsWith(j)||ve(!1),M=R}else M=D;let V=M.pathname||"/",te=V;if(j!=="/"){let R=j.replace(/^\//,"").split("/");te="/"+V.replace(/^\//,"").split("/").slice(R.length).join("/")}let T=Xf(o,{pathname:te}),L=_m(T&&T.map(R=>Object.assign({},R,{params:Object.assign({},C,R.params),pathname:Zt([j,h.encodeLocation?h.encodeLocation(R.pathname).pathname:R.pathname]),pathnameBase:R.pathnameBase==="/"?j:Zt([j,h.encodeLocation?h.encodeLocation(R.pathnameBase).pathname:R.pathnameBase])})),v,u,d);return c&&L?I.createElement(Jl.Provider,{value:{location:Ir({pathname:"/",search:"",hash:"",state:null,key:"default"},M),navigationType:Xt.Pop}},L):L}function Sm(){let o=Dm(),c=vm(o)?o.status+" "+o.statusText:o instanceof Error?o.message:JSON.stringify(o),u=o instanceof Error?o.stack:null,h={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return I.createElement(I.Fragment,null,I.createElement("h2",null,"Unexpected Application Error!"),I.createElement("h3",{style:{fontStyle:"italic"}},c),u?I.createElement("pre",{style:h},u):null,null)}const Cm=I.createElement(Sm,null);class Em extends I.Component{constructor(c){super(c),this.state={location:c.location,revalidation:c.revalidation,error:c.error}}static getDerivedStateFromError(c){return{error:c}}static getDerivedStateFromProps(c,u){return u.location!==c.location||u.revalidation!=="idle"&&c.revalidation==="idle"?{error:c.error,location:c.location,revalidation:c.revalidation}:{error:c.error!==void 0?c.error:u.error,location:u.location,revalidation:c.revalidation||u.revalidation}}componentDidCatch(c,u){console.error("React Router caught the following error during render",c,u)}render(){return this.state.error!==void 0?I.createElement(hn.Provider,{value:this.props.routeContext},I.createElement(Rc.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Pm(o){let{routeContext:c,match:u,children:d}=o,h=I.useContext(Yl);return h&&h.static&&h.staticContext&&(u.route.errorElement||u.route.ErrorBoundary)&&(h.staticContext._deepestRenderedBoundaryId=u.route.id),I.createElement(hn.Provider,{value:c},d)}function _m(o,c,u,d){var h;if(c===void 0&&(c=[]),u===void 0&&(u=null),d===void 0&&(d=null),o==null){var v;if(!u)return null;if(u.errors)o=u.matches;else if((v=d)!=null&&v.v7_partialHydration&&c.length===0&&!u.initialized&&u.matches.length>0)o=u.matches;else return null}let b=o,C=(h=u)==null?void 0:h.errors;if(C!=null){let M=b.findIndex(_=>_.route.id&&(C==null?void 0:C[_.route.id])!==void 0);M>=0||ve(!1),b=b.slice(0,Math.min(b.length,M+1))}let j=!1,D=-1;if(u&&d&&d.v7_partialHydration)for(let M=0;M<b.length;M++){let _=b[M];if((_.route.HydrateFallback||_.route.hydrateFallbackElement)&&(D=M),_.route.id){let{loaderData:V,errors:te}=u,T=_.route.loader&&V[_.route.id]===void 0&&(!te||te[_.route.id]===void 0);if(_.route.lazy||T){j=!0,D>=0?b=b.slice(0,D+1):b=[b[0]];break}}}return b.reduceRight((M,_,V)=>{let te,T=!1,L=null,R=null;u&&(te=C&&_.route.id?C[_.route.id]:void 0,L=_.route.errorElement||Cm,j&&(D<0&&V===0?(Um("route-fallback"),T=!0,R=null):D===V&&(T=!0,R=_.route.hydrateFallbackElement||null)));let q=c.concat(b.slice(0,V+1)),G=()=>{let Y;return te?Y=L:T?Y=R:_.route.Component?Y=I.createElement(_.route.Component,null):_.route.element?Y=_.route.element:Y=M,I.createElement(Pm,{match:_,routeContext:{outlet:M,matches:q,isDataRoute:u!=null},children:Y})};return u&&(_.route.ErrorBoundary||_.route.errorElement||V===0)?I.createElement(Em,{location:u.location,revalidation:u.revalidation,component:L,error:te,children:G(),routeContext:{outlet:null,matches:q,isDataRoute:!0}}):G()},null)}var Mc=(function(o){return o.UseBlocker="useBlocker",o.UseRevalidator="useRevalidator",o.UseNavigateStable="useNavigate",o})(Mc||{}),Uc=(function(o){return o.UseBlocker="useBlocker",o.UseLoaderData="useLoaderData",o.UseActionData="useActionData",o.UseRouteError="useRouteError",o.UseNavigation="useNavigation",o.UseRouteLoaderData="useRouteLoaderData",o.UseMatches="useMatches",o.UseRevalidator="useRevalidator",o.UseNavigateStable="useNavigate",o.UseRouteId="useRouteId",o})(Uc||{});function Im(o){let c=I.useContext(Yl);return c||ve(!1),c}function Tm(o){let c=I.useContext(Tc);return c||ve(!1),c}function Rm(o){let c=I.useContext(hn);return c||ve(!1),c}function Lc(o){let c=Rm(),u=c.matches[c.matches.length-1];return u.route.id||ve(!1),u.route.id}function Dm(){var o;let c=I.useContext(Rc),u=Tm(),d=Lc();return c!==void 0?c:(o=u.errors)==null?void 0:o[d]}function Mm(){let{router:o}=Im(Mc.UseNavigateStable),c=Lc(Uc.UseNavigateStable),u=I.useRef(!1);return Dc(()=>{u.current=!0}),I.useCallback(function(h,v){v===void 0&&(v={}),u.current&&(typeof h=="number"?o.navigate(h):o.navigate(h,Ir({fromRouteId:c},v)))},[o,c])}const hc={};function Um(o,c,u){hc[o]||(hc[o]=!0)}function Lm(o,c){o==null||o.v7_startTransition,o==null||o.v7_relativeSplatPath}function it(o){ve(!1)}function zm(o){let{basename:c="/",children:u=null,location:d,navigationType:h=Xt.Pop,navigator:v,static:b=!1,future:C}=o;Tr()&&ve(!1);let j=c.replace(/^\/*/,"/"),D=I.useMemo(()=>({basename:j,navigator:v,static:b,future:Ir({v7_relativeSplatPath:!1},C)}),[j,C,v,b]);typeof d=="string"&&(d=$n(d));let{pathname:M="/",search:_="",hash:V="",state:te=null,key:T="default"}=d,L=I.useMemo(()=>{let R=Bn(M,j);return R==null?null:{location:{pathname:R,search:_,hash:V,state:te,key:T},navigationType:h}},[j,M,_,V,te,T,h]);return L==null?null:I.createElement(qt.Provider,{value:D},I.createElement(Jl.Provider,{children:u,value:L}))}function Om(o){let{children:c,location:u}=o;return km(no(c),u)}new Promise(()=>{});function no(o,c){c===void 0&&(c=[]);let u=[];return I.Children.forEach(o,(d,h)=>{if(!I.isValidElement(d))return;let v=[...c,h];if(d.type===I.Fragment){u.push.apply(u,no(d.props.children,v));return}d.type!==it&&ve(!1),!d.props.index||!d.props.children||ve(!1);let b={id:d.props.id||v.join("-"),caseSensitive:d.props.caseSensitive,element:d.props.element,Component:d.props.Component,index:d.props.index,path:d.props.path,loader:d.props.loader,action:d.props.action,errorElement:d.props.errorElement,ErrorBoundary:d.props.ErrorBoundary,hasErrorBoundary:d.props.ErrorBoundary!=null||d.props.errorElement!=null,shouldRevalidate:d.props.shouldRevalidate,handle:d.props.handle,lazy:d.props.lazy};d.props.children&&(b.children=no(d.props.children,v)),u.push(b)}),u}/**
 * React Router DOM v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Kl(){return Kl=Object.assign?Object.assign.bind():function(o){for(var c=1;c<arguments.length;c++){var u=arguments[c];for(var d in u)({}).hasOwnProperty.call(u,d)&&(o[d]=u[d])}return o},Kl.apply(null,arguments)}function zc(o,c){if(o==null)return{};var u={};for(var d in o)if({}.hasOwnProperty.call(o,d)){if(c.indexOf(d)!==-1)continue;u[d]=o[d]}return u}function Am(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function Fm(o,c){return o.button===0&&(!c||c==="_self")&&!Am(o)}const Bm=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],$m=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],Vm="6";try{window.__reactRouterVersion=Vm}catch{}const Wm=I.createContext({isTransitioning:!1}),Hm="startTransition",gc=Bf[Hm];function Km(o){let{basename:c,children:u,future:d,window:h}=o,v=I.useRef();v.current==null&&(v.current=Gf({window:h,v5Compat:!0}));let b=v.current,[C,j]=I.useState({action:b.action,location:b.location}),{v7_startTransition:D}=d||{},M=I.useCallback(_=>{D&&gc?gc(()=>j(_)):j(_)},[j,D]);return I.useLayoutEffect(()=>b.listen(M),[b,M]),I.useEffect(()=>Lm(d),[d]),I.createElement(zm,{basename:c,children:u,location:C.location,navigationType:C.action,navigator:b,future:d})}const Qm=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Gm=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Dr=I.forwardRef(function(c,u){let{onClick:d,relative:h,reloadDocument:v,replace:b,state:C,target:j,to:D,preventScrollReset:M,viewTransition:_}=c,V=zc(c,Bm),{basename:te}=I.useContext(qt),T,L=!1;if(typeof D=="string"&&Gm.test(D)&&(T=D,Qm))try{let Y=new URL(window.location.href),X=D.startsWith("//")?new URL(Y.protocol+D):new URL(D),be=Bn(X.pathname,te);X.origin===Y.origin&&be!=null?D=be+X.search+X.hash:L=!0}catch{}let R=wm(D,{relative:h}),q=Jm(D,{replace:b,state:C,target:j,preventScrollReset:M,relative:h,viewTransition:_});function G(Y){d&&d(Y),Y.defaultPrevented||q(Y)}return I.createElement("a",Kl({},V,{href:T||R,onClick:L||v?d:G,ref:u,target:j}))}),pn=I.forwardRef(function(c,u){let{"aria-current":d="page",caseSensitive:h=!1,className:v="",end:b=!1,style:C,to:j,viewTransition:D,children:M}=c,_=zc(c,$m),V=Xl(j,{relative:_.relative}),te=Rr(),T=I.useContext(Tc),{navigator:L,basename:R}=I.useContext(qt),q=T!=null&&Xm(V)&&D===!0,G=L.encodeLocation?L.encodeLocation(V).pathname:V.pathname,Y=te.pathname,X=T&&T.navigation&&T.navigation.location?T.navigation.location.pathname:null;h||(Y=Y.toLowerCase(),X=X?X.toLowerCase():null,G=G.toLowerCase()),X&&R&&(X=Bn(X,R)||X);const be=G!=="/"&&G.endsWith("/")?G.length-1:G.length;let ke=Y===G||!b&&Y.startsWith(G)&&Y.charAt(be)==="/",_e=X!=null&&(X===G||!b&&X.startsWith(G)&&X.charAt(G.length)==="/"),Re={isActive:ke,isPending:_e,isTransitioning:q},pt=ke?d:void 0,Ke;typeof v=="function"?Ke=v(Re):Ke=[v,ke?"active":null,_e?"pending":null,q?"transitioning":null].filter(Boolean).join(" ");let jt=typeof C=="function"?C(Re):C;return I.createElement(Dr,Kl({},_,{"aria-current":pt,className:Ke,ref:u,style:jt,to:j,viewTransition:D}),typeof M=="function"?M(Re):M)});var ro;(function(o){o.UseScrollRestoration="useScrollRestoration",o.UseSubmit="useSubmit",o.UseSubmitFetcher="useSubmitFetcher",o.UseFetcher="useFetcher",o.useViewTransitionState="useViewTransitionState"})(ro||(ro={}));var xc;(function(o){o.UseFetcher="useFetcher",o.UseFetchers="useFetchers",o.UseScrollRestoration="useScrollRestoration"})(xc||(xc={}));function Ym(o){let c=I.useContext(Yl);return c||ve(!1),c}function Jm(o,c){let{target:u,replace:d,state:h,preventScrollReset:v,relative:b,viewTransition:C}=c===void 0?{}:c,j=bm(),D=Rr(),M=Xl(o,{relative:b});return I.useCallback(_=>{if(Fm(_,u)){_.preventDefault();let V=d!==void 0?d:Hl(D)===Hl(M);j(o,{replace:V,state:h,preventScrollReset:v,relative:b,viewTransition:C})}},[D,j,M,d,h,u,o,v,b,C])}function Xm(o,c){c===void 0&&(c={});let u=I.useContext(Wm);u==null&&ve(!1);let{basename:d}=Ym(ro.useViewTransitionState),h=Xl(o,{relative:c.relative});if(!u.isTransitioning)return!1;let v=Bn(u.currentLocation.pathname,d)||u.currentLocation.pathname,b=Bn(u.nextLocation.pathname,d)||u.nextLocation.pathname;return to(h.pathname,b)!=null||to(h.pathname,v)!=null}const vc=({open:o=!1})=>i.jsx("svg",{className:`w-4 h-4 transition-transform duration-300 ${o?"rotate-180":""}`,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:i.jsx("path",{d:"m6 9 6 6 6-6"})}),Zm=()=>i.jsx("svg",{className:"w-6 h-6",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:i.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})}),qm=()=>i.jsx("svg",{className:"w-6 h-6",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:i.jsx("path",{d:"M6 6l12 12M18 6 6 18"})}),ep=()=>{const[o,c]=I.useState(!1),[u,d]=I.useState(null),[h,v]=I.useState(null);I.useEffect(()=>{const T="concise-plus-jakarta-font";if(!document.getElementById(T)){const L=document.createElement("link");L.id=T,L.rel="stylesheet",L.href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",document.head.appendChild(L)}},[]),I.useEffect(()=>{const T=()=>{window.innerWidth>=1024&&(c(!1),v(null))};return window.addEventListener("resize",T),()=>{window.removeEventListener("resize",T)}},[]),I.useEffect(()=>(o?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[o]);const b=[{to:"/",label:"Home"},{to:"/about",label:"About"}],C=[{key:"committee",label:"Committee",links:[{to:"/committee-member",label:"Committee Members"},{to:"/technicalprogramcommitte",label:"Technical Program Committee"}]},{key:"callforpapers",label:"Call for Papers",links:[{to:"/callforpapers",label:"Call for Papers"},{to:"/author-guidelines",label:"Submission"},{to:"/publication-ethics",label:"Publication Ethics"}]},{key:"speakers",label:"Speakers",links:[{to:"/speakers",label:"Speakers"},{to:"/keynotespeakers",label:"Keynote Speakers"}]}],j=[{to:"/registration",label:"Registration"},{to:"/contact",label:"Contact"}],D=()=>{c(T=>!T),v(null),d(null)},M=()=>{c(!1),v(null)},_=T=>{d(L=>L===T?null:T)},V=T=>{v(L=>L===T?null:T)},te=({isActive:T})=>`
      relative
      flex
      items-center
      h-10
      px-3
      xl:px-3.5
      rounded-lg
      text-[13px]
      xl:text-[14px]
      font-semibold
      tracking-[-0.015em]
      transition-all
      duration-200
      ${T?"text-blue-700 bg-blue-50/80":"text-slate-700 hover:text-blue-700 hover:bg-slate-50"}
    `;return i.jsxs(i.Fragment,{children:[i.jsx("header",{className:`\r
          fixed\r
          top-0\r
          left-0\r
          right-0\r
          z-50\r
\r
          h-[74px]\r
          sm:h-[80px]\r
          lg:h-[84px]\r
\r
          bg-white/95\r
          backdrop-blur-xl\r
\r
          border-b\r
          border-slate-200/80\r
\r
          shadow-[0_4px_20px_rgba(15,23,42,0.06)]\r
        `,style:{fontFamily:"'Plus Jakarta Sans', sans-serif"},children:i.jsxs("nav",{className:`\r
            relative\r
            h-full\r
            max-w-[1440px]\r
            mx-auto\r
\r
            px-4\r
            sm:px-6\r
            lg:px-8\r
            xl:px-10\r
\r
            flex\r
            items-center\r
          `,"aria-label":"Main navigation",children:[i.jsxs(Dr,{to:"/",onClick:M,className:`\r
              flex\r
              items-center\r
              shrink-0\r
              group\r
              focus:outline-none\r
\r
              lg:absolute\r
              lg:left-8\r
              xl:left-10\r
              lg:top-1/2\r
              lg:-translate-y-1/2\r
              lg:z-20\r
            `,"aria-label":"United University - ConCISE 2027",children:[i.jsx("div",{className:`\r
                relative\r
                flex\r
                items-center\r
                justify-center\r
                shrink-0\r
\r
                w-[48px]\r
                h-[48px]\r
\r
                sm:w-[54px]\r
                sm:h-[54px]\r
\r
                md:w-[58px]\r
                md:h-[58px]\r
\r
                lg:w-[66px]\r
                lg:h-[66px]\r
\r
                xl:w-[70px]\r
                xl:h-[70px]\r
\r
                rounded-full\r
                bg-white\r
                overflow-hidden\r
\r
                transition-all\r
                duration-300\r
\r
                group-hover:scale-[1.02]\r
                group-hover:shadow-lg\r
\r
                shadow-sm\r
                ring-1\r
                ring-slate-200\r
              `,children:i.jsx("img",{src:"/images/uu_logo.jpeg",alt:"United University",loading:"eager",className:`\r
                  w-full\r
                  h-full\r
                  object-contain\r
                  p-0.5\r
                  block\r
                `})}),i.jsxs("div",{className:`\r
                ml-2.5\r
                sm:ml-3\r
                md:ml-3.5\r
                lg:ml-4\r
\r
                leading-none\r
                whitespace-nowrap\r
              `,children:[i.jsxs("div",{className:`\r
                  text-[11px]\r
                  sm:text-[12px]\r
                  md:text-[13px]\r
                  lg:text-[15px]\r
                  xl:text-[16px]\r
\r
                  font-extrabold\r
                  tracking-[-0.035em]\r
                  uppercase\r
                `,children:[i.jsx("span",{className:"text-[#123B72]",children:"UNITED"}),i.jsx("span",{className:"text-[#E52B2B] ml-1",children:"UNIVERSITY"})]}),i.jsx("div",{className:`\r
                  mt-1\r
\r
                  text-[7px]\r
                  sm:text-[8px]\r
                  md:text-[9px]\r
                  lg:text-[10px]\r
\r
                  font-semibold\r
                  tracking-[0.13em]\r
                  text-[#123B72]\r
                  uppercase\r
                `,children:"PRAYAGRAJ"})]})]}),i.jsx("div",{className:`\r
              hidden\r
              lg:flex\r
              w-full\r
              items-center\r
              justify-center\r
            `,children:i.jsxs("div",{className:`\r
                flex\r
                items-center\r
                gap-0.5\r
                xl:gap-1\r
              `,children:[b.map(({to:T,label:L})=>i.jsx(pn,{to:T,end:T==="/",className:te,children:L},T)),C.map(({key:T,label:L,links:R})=>i.jsxs("div",{className:"relative",children:[i.jsxs("button",{type:"button",onClick:()=>_(T),className:`
                      relative
                      flex
                      items-center
                      gap-1.5

                      h-10

                      px-3
                      xl:px-3.5

                      rounded-lg

                      text-[13px]
                      xl:text-[14px]

                      font-semibold
                      tracking-[-0.015em]

                      transition-all
                      duration-200

                      ${u===T?"text-blue-700 bg-blue-50/80":"text-slate-700 hover:text-blue-700 hover:bg-slate-50"}
                    `,children:[L,i.jsx(vc,{open:u===T})]}),i.jsxs("div",{className:`
                      absolute
                      top-[calc(100%+9px)]
                      left-0

                      w-[255px]

                      rounded-xl

                      bg-white
                      border
                      border-slate-200

                      shadow-[0_15px_45px_rgba(15,23,42,0.12)]

                      overflow-hidden

                      transition-all
                      duration-200
                      origin-top

                      ${u===T?"opacity-100 scale-100 visible":"opacity-0 scale-95 invisible pointer-events-none"}
                    `,children:[i.jsx("div",{className:`\r
                        h-[3px]\r
                        bg-gradient-to-r\r
                        from-blue-600\r
                        via-indigo-500\r
                        to-cyan-400\r
                      `}),i.jsx("div",{className:"py-2",children:R.map(({to:q,label:G})=>i.jsxs(pn,{to:q,onClick:()=>d(null),className:({isActive:Y})=>`
                              group
                              flex
                              items-center
                              justify-between

                              mx-2
                              px-3.5
                              py-3

                              rounded-lg

                              text-[13px]
                              font-medium

                              transition-all
                              duration-200

                              ${Y?"bg-blue-50 text-blue-700":"text-slate-600 hover:bg-slate-50 hover:text-blue-700"}
                            `,children:[i.jsx("span",{children:G}),i.jsx("svg",{className:`\r
                                w-4\r
                                h-4\r
\r
                                opacity-0\r
                                -translate-x-1\r
\r
                                group-hover:opacity-100\r
                                group-hover:translate-x-0\r
\r
                                transition-all\r
                                duration-200\r
                              `,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("path",{d:"M9 18l6-6-6-6"})})]},q))})]})]},T)),j.map(({to:T,label:L})=>i.jsx(pn,{to:T,className:({isActive:R})=>`
                    relative
                    flex
                    items-center

                    h-10

                    px-3
                    xl:px-3.5

                    rounded-lg

                    text-[13px]
                    xl:text-[14px]

                    font-semibold
                    tracking-[-0.015em]

                    transition-all
                    duration-200

                    ${T==="/registration"?R?"bg-blue-700 text-white shadow-md shadow-blue-700/20":"bg-slate-900 text-white hover:bg-blue-700 shadow-sm":R?"text-blue-700 bg-blue-50/80":"text-slate-700 hover:text-blue-700 hover:bg-slate-50"}
                  `,children:L},T))]})}),i.jsx("div",{className:`\r
              lg:hidden\r
              ml-auto\r
            `,children:i.jsx("button",{type:"button",onClick:D,"aria-label":o?"Close navigation menu":"Open navigation menu","aria-expanded":o,className:`\r
                flex\r
                items-center\r
                justify-center\r
\r
                w-10\r
                h-10\r
\r
                rounded-xl\r
\r
                text-slate-800\r
                bg-slate-50\r
\r
                border\r
                border-slate-200\r
\r
                hover:bg-blue-50\r
                hover:text-blue-700\r
\r
                transition-all\r
                duration-200\r
\r
                focus:outline-none\r
              `,children:o?i.jsx(qm,{}):i.jsx(Zm,{})})})]})}),i.jsx("div",{className:`
          lg:hidden

          fixed
          inset-0
          z-40

          bg-slate-950/30
          backdrop-blur-sm

          transition-all
          duration-300

          ${o?"opacity-100 visible":"opacity-0 invisible pointer-events-none"}
        `,onClick:M,children:i.jsx("div",{className:`
            absolute

            top-[74px]
            sm:top-[80px]

            left-0
            right-0

            bg-white

            border-t
            border-slate-200

            shadow-[0_20px_50px_rgba(15,23,42,0.15)]

            max-h-[calc(100vh-74px)]

            overflow-y-auto

            transition-all
            duration-300

            ${o?"translate-y-0 opacity-100":"-translate-y-4 opacity-0"}
          `,onClick:T=>T.stopPropagation(),style:{fontFamily:"'Plus Jakarta Sans', sans-serif"},children:i.jsxs("div",{className:"px-5 py-6",children:[i.jsxs("div",{className:`\r
                mb-5\r
                pb-4\r
                border-b\r
                border-slate-100\r
              `,children:[i.jsx("p",{className:`\r
                  text-[10px]\r
                  uppercase\r
                  tracking-[0.24em]\r
                  font-bold\r
                  text-blue-600\r
                `,children:"ConCISE 2027"}),i.jsx("p",{className:`\r
                  mt-1\r
                  text-sm\r
                  font-medium\r
                  text-slate-500\r
                `,children:"International Conference"})]}),i.jsxs("div",{className:"space-y-1",children:[b.map(({to:T,label:L})=>i.jsx(pn,{to:T,end:T==="/",onClick:M,className:({isActive:R})=>`
                      flex
                      items-center

                      h-12

                      px-4

                      rounded-xl

                      text-[15px]
                      font-semibold

                      transition-all

                      ${R?"bg-blue-50 text-blue-700":"text-slate-700 hover:bg-slate-50 hover:text-blue-700"}
                    `,children:L},T)),C.map(({key:T,label:L,links:R})=>i.jsxs("div",{children:[i.jsxs("button",{type:"button",onClick:()=>V(T),className:`
                        w-full
                        flex
                        items-center
                        justify-between

                        h-12

                        px-4

                        rounded-xl

                        text-[15px]
                        font-semibold

                        transition-all

                        ${h===T?"bg-blue-50 text-blue-700":"text-slate-700 hover:bg-slate-50 hover:text-blue-700"}
                      `,children:[i.jsx("span",{children:L}),i.jsx(vc,{open:h===T})]}),h===T&&i.jsx("div",{className:`\r
                          ml-4\r
                          mt-1\r
                          mb-2\r
\r
                          pl-3\r
\r
                          border-l-2\r
                          border-blue-100\r
\r
                          space-y-1\r
                        `,children:R.map(({to:q,label:G})=>i.jsx(pn,{to:q,onClick:M,className:({isActive:Y})=>`
                                flex
                                items-center

                                min-h-[44px]

                                px-3

                                rounded-lg

                                text-sm
                                font-medium

                                transition-all

                                ${Y?"text-blue-700 bg-blue-50":"text-slate-600 hover:text-blue-700 hover:bg-slate-50"}
                              `,children:G},q))})]},T)),i.jsx(pn,{to:"/registration",onClick:M,className:({isActive:T})=>`
                  flex
                  items-center
                  justify-center

                  h-12

                  mt-3

                  px-5

                  rounded-xl

                  text-[14px]
                  font-bold

                  transition-all

                  ${T?"bg-blue-700 text-white":"bg-slate-900 text-white hover:bg-blue-700"}
                `,children:"Registration"}),i.jsx(pn,{to:"/contact",onClick:M,className:({isActive:T})=>`
                  flex
                  items-center

                  h-12

                  mt-1

                  px-4

                  rounded-xl

                  text-[15px]
                  font-semibold

                  transition-all

                  ${T?"bg-blue-50 text-blue-700":"text-slate-700 hover:bg-slate-50 hover:text-blue-700"}
                `,children:"Contact"})]}),i.jsx("div",{className:`\r
                mt-7\r
                pt-5\r
                border-t\r
                border-slate-100\r
              `,children:i.jsxs("p",{className:`\r
                  text-xs\r
                  text-slate-400\r
                  leading-relaxed\r
                `,children:["ConCISE 2027",i.jsx("br",{}),"International Conference on Computational Intelligence & Systems Engineering"]})})]})})})]})};var Oc={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},yc=Tt.createContext&&Tt.createContext(Oc),tp=["attr","size","title"];function np(o,c){if(o==null)return{};var u,d,h=rp(o,c);if(Object.getOwnPropertySymbols){var v=Object.getOwnPropertySymbols(o);for(d=0;d<v.length;d++)u=v[d],c.indexOf(u)===-1&&{}.propertyIsEnumerable.call(o,u)&&(h[u]=o[u])}return h}function rp(o,c){if(o==null)return{};var u={};for(var d in o)if({}.hasOwnProperty.call(o,d)){if(c.indexOf(d)!==-1)continue;u[d]=o[d]}return u}function Ql(){return Ql=Object.assign?Object.assign.bind():function(o){for(var c=1;c<arguments.length;c++){var u=arguments[c];for(var d in u)({}).hasOwnProperty.call(u,d)&&(o[d]=u[d])}return o},Ql.apply(null,arguments)}function wc(o,c){var u=Object.keys(o);if(Object.getOwnPropertySymbols){var d=Object.getOwnPropertySymbols(o);c&&(d=d.filter(function(h){return Object.getOwnPropertyDescriptor(o,h).enumerable})),u.push.apply(u,d)}return u}function Gl(o){for(var c=1;c<arguments.length;c++){var u=arguments[c]!=null?arguments[c]:{};c%2?wc(Object(u),!0).forEach(function(d){lp(o,d,u[d])}):Object.getOwnPropertyDescriptors?Object.defineProperties(o,Object.getOwnPropertyDescriptors(u)):wc(Object(u)).forEach(function(d){Object.defineProperty(o,d,Object.getOwnPropertyDescriptor(u,d))})}return o}function lp(o,c,u){return(c=ip(c))in o?Object.defineProperty(o,c,{value:u,enumerable:!0,configurable:!0,writable:!0}):o[c]=u,o}function ip(o){var c=ap(o,"string");return typeof c=="symbol"?c:c+""}function ap(o,c){if(typeof o!="object"||!o)return o;var u=o[Symbol.toPrimitive];if(u!==void 0){var d=u.call(o,c);if(typeof d!="object")return d;throw new TypeError("@@toPrimitive must return a primitive value.")}return(c==="string"?String:Number)(o)}function Ac(o){return o&&o.map((c,u)=>Tt.createElement(c.tag,Gl({key:u},c.attr),Ac(c.child)))}function Zl(o){return c=>Tt.createElement(op,Ql({attr:Gl({},o.attr)},c),Ac(o.child))}function op(o){var c=u=>{var{attr:d,size:h,title:v}=o,b=np(o,tp),C=h||u.size||"1em",j;return u.className&&(j=u.className),o.className&&(j=(j?j+" ":"")+o.className),Tt.createElement("svg",Ql({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},u.attr,d,b,{className:j,style:Gl(Gl({color:o.color||u.color},u.style),o.style),height:C,width:C,xmlns:"http://www.w3.org/2000/svg"}),v&&Tt.createElement("title",null,v),o.children)};return yc!==void 0?Tt.createElement(yc.Consumer,null,u=>c(u)):c(Oc)}function sp(o){return Zl({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"},child:[]}]})(o)}function up(o){return Zl({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"},child:[]}]})(o)}function cp(o){return Zl({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"},child:[]}]})(o)}function dp(o){return Zl({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"},child:[]}]})(o)}const fp=()=>i.jsx("footer",{className:"w-full bg-gradient-to-br from-blue-900 via-black to-gray-900 text-white py-10",children:i.jsxs("div",{className:"w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8",children:[i.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",children:[i.jsxs("div",{children:[i.jsx("h3",{className:"text-xl font-bold mb-4",children:"About ConCISE"}),i.jsx("p",{className:"text-gray-400 text-sm leading-relaxed text-justify",children:"ConCISE 2027 is an international conference that brings together researchers, academicians, and industry professionals to discuss the latest advancements in intelligent computing, communication, and technology."})]}),i.jsxs("div",{children:[i.jsx("h3",{className:"text-xl font-bold mb-4",children:"Quick Links"}),i.jsx("ul",{className:"space-y-2",children:[{to:"/",label:"Home"},{to:"/about",label:"About"},{to:"/committee-member",label:"Committee"},{to:"/speakers",label:"Speakers"},{to:"/callforpapers",label:"Call For Papers"}].map(({to:o,label:c})=>i.jsx("li",{children:i.jsxs(Dr,{to:o,className:"text-gray-400 relative hover:text-blue-400 transition-transform transform hover:scale-105 group",children:[c,i.jsx("span",{className:"absolute bottom-[-4px] left-0 w-0 h-[2px] bg-gradient-to-r from-purple-400 via-violet-500 to-emerald-400 transition-all duration-500 group-hover:w-full"})]})},o))})]}),i.jsxs("div",{children:[i.jsx("h3",{className:"text-xl font-bold mb-4",children:"Contact Information"}),i.jsxs("ul",{className:"space-y-2 text-gray-400 text-sm",children:[i.jsx("li",{children:"Department of CSE"}),i.jsx("li",{children:"+919161292060"}),i.jsx("li",{children:"sanjeev.kumar@uniteduniversity.edu.in"}),i.jsx("li",{children:"United University, Prayagraj, Uttar Pradesh (INDIA)"})]})]}),i.jsxs("div",{children:[i.jsx("h3",{className:"text-xl font-bold mb-4",children:"Follow Us"}),i.jsx("div",{className:"flex space-x-4",children:[{href:"https://facebook.com",Icon:dp},{href:"https://twitter.com",Icon:sp},{href:"https://linkedin.com",Icon:up},{href:"https://instagram.com",Icon:cp}].map(({href:o,Icon:c})=>i.jsx("a",{href:o,target:"_blank",rel:"noopener noreferrer",className:"text-gray-400 hover:text-blue-400 transition-transform transform hover:scale-110",children:i.jsx(c,{className:"text-2xl"})},o))})]})]}),i.jsx("div",{className:"mt-8 border-t border-gray-700 pt-6 text-center text-sm text-gray-400",children:"© ConCISE-2027 | Developed by United University Prayagraj. All Rights Reserved."})]})}),mp=()=>{const[o,c]=I.useState(!1);return I.useEffect(()=>{c(!0)},[]),i.jsxs("div",{className:`\r
        relative\r
        overflow-hidden\r
        min-h-[calc(100vh-74px)]\r
        flex\r
        flex-col\r
        justify-between\r
      `,style:{fontFamily:"'Plus Jakarta Sans', sans-serif"},children:[i.jsx("style",{children:`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

          .carousel-title {
            letter-spacing: -0.035em;
          }

          .carousel-subtitle {
            letter-spacing: -0.02em;
          }
        `}),i.jsx("div",{className:`\r
          absolute\r
          inset-0\r
          bg-cover\r
          bg-center\r
          bg-no-repeat\r
          scale-[1.01]\r
        `,style:{backgroundImage:"url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLEj1jRQzV6_4n5USrdfu6ZoYBrU_gYmPPDgX_TDwqMWrM1KtU6M4__Dnu&s=10)"}}),i.jsx("div",{className:`\r
          absolute\r
          inset-0\r
          bg-gradient-to-br\r
          from-indigo-900/75\r
          via-blue-900/65\r
          to-violet-900/75\r
        `}),i.jsx("div",{className:`\r
          absolute\r
          inset-x-0\r
          bottom-0\r
          h-48\r
          bg-gradient-to-t\r
          from-black/40\r
          to-transparent\r
        `}),i.jsx("div",{className:`\r
          absolute\r
          top-20\r
          left-10\r
          w-72\r
          h-72\r
          bg-blue-500\r
          rounded-full\r
          mix-blend-multiply\r
          filter\r
          blur-3xl\r
          opacity-20\r
          animate-float\r
        `}),i.jsx("div",{className:`\r
          absolute\r
          top-40\r
          right-10\r
          w-72\r
          h-72\r
          bg-violet-500\r
          rounded-full\r
          mix-blend-multiply\r
          filter\r
          blur-3xl\r
          opacity-20\r
          animate-float\r
        `,style:{animationDelay:"2s"}}),i.jsx("div",{className:`\r
          absolute\r
          bottom-20\r
          left-1/2\r
          w-72\r
          h-72\r
          bg-emerald-500\r
          rounded-full\r
          mix-blend-multiply\r
          filter\r
          blur-3xl\r
          opacity-20\r
          animate-float\r
        `,style:{animationDelay:"4s"}}),i.jsx("div",{className:`\r
          relative\r
          z-10\r
          flex-1\r
          flex\r
          flex-col\r
          justify-center\r
          items-center\r
          text-center\r
          text-white\r
          px-4\r
          pt-24\r
          sm:pt-28\r
          lg:pt-24\r
          pb-16\r
          sm:pb-20\r
        `,children:i.jsxs("div",{className:`
            w-full
            max-w-6xl
            mx-auto
            flex
            flex-col
            items-center
            ${o?"animate-fade-in-down":"opacity-0"}
          `,children:[i.jsx("div",{className:"mb-5 sm:mb-6",children:i.jsx("span",{className:`\r
                inline-block\r
                px-5\r
                sm:px-6\r
                py-1.5\r
                sm:py-2\r
                rounded-full\r
                bg-white/10\r
                backdrop-blur-md\r
                border\r
                border-white/25\r
                text-cyan-200\r
                text-xs\r
                sm:text-sm\r
                font-semibold\r
                tracking-[0.18em]\r
                uppercase\r
                shadow-lg\r
              `,children:"CONCISE-2027"})}),i.jsx("h1",{className:`\r
              carousel-title\r
              font-semibold\r
              text-2xl\r
              sm:text-4xl\r
              md:text-5xl\r
              lg:text-[56px]\r
              leading-tight\r
              text-white\r
              drop-shadow-2xl\r
              mb-3\r
            `,children:"International Conference on"}),i.jsx("h2",{className:`\r
              carousel-title\r
              font-semibold\r
              text-2xl\r
              sm:text-4xl\r
              md:text-5xl\r
              lg:text-[58px]\r
              leading-[1.08]\r
              text-white\r
              max-w-6xl\r
              mx-auto\r
              drop-shadow-2xl\r
            `,children:"Computational Intelligence & Systems Engineering"}),i.jsxs("div",{className:`
              mt-8
              sm:mt-9
              space-y-4
              ${o?"animate-fade-in-up":"opacity-0"}
            `,style:{animationDelay:"0.3s"},children:[i.jsx("p",{className:`\r
                text-lg\r
                sm:text-xl\r
                md:text-2xl\r
                font-medium\r
                text-cyan-300\r
                drop-shadow-lg\r
              `,children:"📅 07-08 May 2027"}),i.jsxs("div",{className:"pt-1",children:[i.jsx("p",{className:`\r
                  text-sm\r
                  sm:text-base\r
                  md:text-lg\r
                  font-medium\r
                  text-white/80\r
                  mb-1\r
                `,children:"Organized by"}),i.jsx("p",{className:`\r
                  carousel-subtitle\r
                  text-base\r
                  sm:text-lg\r
                  md:text-xl\r
                  font-medium\r
                  text-white\r
                  drop-shadow-lg\r
                `,children:"Department of Computer Science & Engineering"}),i.jsx("p",{className:`\r
                  carousel-subtitle\r
                  text-sm\r
                  sm:text-base\r
                  md:text-lg\r
                  font-medium\r
                  text-white/90\r
                  mt-1\r
                  drop-shadow-lg\r
                `,children:"United University, Prayagraj, India"})]})]}),i.jsxs("div",{className:"mt-7 flex justify-center items-center gap-2",children:[i.jsx("div",{className:"h-1 w-10 rounded-full bg-cyan-400"}),i.jsx("div",{className:"h-1 w-5 rounded-full bg-blue-400"}),i.jsx("div",{className:"h-1 w-2.5 rounded-full bg-violet-400"})]})]})})]})},pp=()=>{const o=()=>{const v=new Date("September 08, 2027 00:00:00 GMT+00:00")-new Date;if(v>0){const b=Math.floor(v/864e5),C=Math.floor(v%(1e3*60*60*24)/(1e3*60*60)),j=Math.floor(v%(1e3*60*60)/(1e3*60)),D=Math.floor(v%(1e3*60)/1e3);return{days:b,hours:C,minutes:j,seconds:D}}else return{days:0,hours:0,minutes:0,seconds:0}},[c,u]=I.useState(o());return I.useEffect(()=>{const d=setInterval(()=>{u(o())},1e3);return()=>clearInterval(d)},[]),i.jsxs("div",{className:"w-full px-4 py-6 flex flex-col items-center bg-gradient-to-br from-blue-200 via-indigo-300 to-indigo-400 rounded-3xl shadow-lg",children:[i.jsx("h2",{className:"text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-500 to-emerald-400 mb-4 text-center drop-shadow-md",children:"Countdown to ConCISE 2027"}),i.jsxs("div",{className:"flex flex-wrap justify-center gap-6 text-center",children:[i.jsxs("div",{className:"flex flex-col items-center",children:[i.jsx("span",{className:"text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 drop-shadow-md",style:{width:"3ch"},children:String(c.days).padStart(2,"0")}),i.jsx("p",{className:"text-gray-900 text-sm md:text-base font-semibold",children:"Days"})]}),i.jsx("span",{className:"text-4xl md:text-5xl font-bold text-blue-900 drop-shadow-md",children:":"}),i.jsxs("div",{className:"flex flex-col items-center",children:[i.jsx("span",{className:"text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-500 to-green-500 drop-shadow-md",style:{width:"3ch"},children:String(c.hours).padStart(2,"0")}),i.jsx("p",{className:"text-gray-900 text-sm md:text-base font-semibold",children:"Hours"})]}),i.jsx("span",{className:"text-4xl md:text-5xl font-bold text-blue-900 drop-shadow-md",children:":"}),i.jsxs("div",{className:"flex flex-col items-center",children:[i.jsx("span",{className:"text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-violet-500 to-emerald-400 drop-shadow-md",style:{width:"3ch"},children:String(c.minutes).padStart(2,"0")}),i.jsx("p",{className:"text-gray-900 text-sm md:text-base font-semibold",children:"Minutes"})]}),i.jsx("span",{className:"text-4xl md:text-5xl font-bold text-blue-900 drop-shadow-md",children:":"}),i.jsxs("div",{className:"flex flex-col items-center",children:[i.jsx("span",{className:"text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-violet-500 to-emerald-400 drop-shadow-md",style:{width:"3ch"},children:String(c.seconds).padStart(2,"0")}),i.jsx("p",{className:"text-gray-900 text-sm md:text-base font-semibold",children:"Seconds"})]})]})]})},hp=()=>i.jsxs("div",{className:"w-full px-4 sm:px-6 lg:px-8 py-8 bg-gray-100",children:[i.jsx("div",{className:"max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between",children:i.jsxs("div",{className:"md:w-full flex flex-col items-center md:items-start text-center md:text-left space-y-6",children:[i.jsx("h2",{className:"text-3xl font-bold text-gray-800",children:"About The ConCISE 2027"}),i.jsx("p",{className:"text-gray-600 text-justify",children:"ConCISE 2027 is a two-day International Conference that brings together researchers, academicians, scientists, industry professionals, engineers, policymakers, and students from across the globe to share knowledge, present innovative research, and explore emerging technological trends. The conference provides a common platform for research, collaboration, and knowledge exchange in key areas including Computational Intelligence, Artificial Intelligence, Smart Computing, Cognitive Computing, Systems Engineering, IoT, Generative AI, Cloud Computing, Machine Learning, Deep Learning, and related emerging technologies. Through keynote talks, technical sessions, paper presentations, and expert interactions, ConCISE 2027 aims to foster interdisciplinary collaboration and academia–industry partnerships, while highlighting innovative solutions for a smarter, sustainable, and connected future."}),i.jsx("p",{className:"text-gray-600 text-justify"})]})}),i.jsx("div",{className:"flex justify-center mt-8",children:i.jsxs("div",{className:"flex items-center justify-center flex-wrap gap-4",children:[i.jsx("a",{href:"https://cmt3.research.microsoft.com/AICCT2025/Submission/Index",children:i.jsx("button",{className:"px-6 py-2 bg-emerald-600 text-white rounded-full shadow-md hover:bg-emerald-800",children:"SUBMIT ARTICLE"})}),i.jsx("a",{href:"/files/Word_Sample_template_8.25 x11_column.docx",download:!0,className:"text-blue-600 underline hover:text-blue-800",children:i.jsx("button",{className:"px-6 py-2 bg-emerald-600 text-white rounded-full shadow-md hover:bg-emerald-800",children:"DOC TEMPLATE"})})]})})]}),gp=()=>{const o=[{event:"Paper Submission Deadline:",date:"Feb 30, 2027"},{event:"Notification of Acceptance:",date:"Mar 30, 2027"},{event:"Final Paper Submission:",date:"Apr 30, 2027"},{event:"Early Bird Registration:",date:"Apr 30, 2027"},{event:"Conference Date",date:"May 07-08, 2027"},{event:"Paper Submission Guidelines",date:i.jsx("a",{href:"https://drive.google.com/file/d/15iPQvMuTVWg51UFVYIU14jWz-wQFsGNZ/view?usp=drive_link",target:"_blank",rel:"noopener noreferrer",className:"inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition",children:"MS Template Download"})}];return i.jsxs("div",{className:"w-full max-w-3xl mx-auto px-4",children:[i.jsxs("h2",{className:"text-4xl font-bold text-center text-blue-800 mb-6 pt-4",children:["Important",i.jsx("span",{className:"text-emerald-500 font-serif font-thin",children:" Dates "})]}),i.jsx("div",{className:"bg-gradient-to-r from-blue-500 via-purple-600 to-violet-500 rounded-3xl shadow-lg py-6",children:i.jsx("div",{className:"bg-gradient-to-r from-blue-500 via-violet-500 to-emerald-400 p-1 rounded-3xl shadow-lg",children:i.jsx("table",{className:"w-full bg-white text-gray-800 rounded-3xl overflow-hidden text-base sm:text-lg md:text-xl",children:i.jsx("tbody",{children:o.map((c,u)=>i.jsxs("tr",{className:"font-thin border-b-2 border-gray-300 hover:bg-gray-100 transition-colors",children:[i.jsx("td",{className:"py-2 px-2 sm:py-3 sm:px-6 text-left align-top break-words max-w-[160px] sm:max-w-none text-sm sm:text-base md:text-xl",children:c.event}),i.jsx("td",{className:"py-2 px-2 sm:py-3 sm:px-6 text-right align-top break-words max-w-[180px] sm:max-w-none text-sm sm:text-base md:text-xl",children:c.date})]},u))})})})})]})},xp=()=>{const[o,c]=I.useState(!1);I.useEffect(()=>{const d=new IntersectionObserver(v=>{v.forEach(b=>{b.isIntersecting&&c(!0)})},{threshold:.1}),h=document.getElementById("speakers-section");return h&&d.observe(h),()=>{h&&d.unobserve(h)}},[]);const u=[{name:"Coming Soon",gradient:"from-blue-500 to-cyan-500",accent:"blue"},{name:"Coming Soon",gradient:"from-blue-500 to-violet-500",accent:"violet"},{name:"Coming Soon",gradient:"from-orange-500 to-red-500",accent:"orange"}];return i.jsxs("section",{id:"speakers-section",className:`\r
        relative\r
        overflow-hidden\r
        bg-white\r
        py-14\r
        sm:py-16\r
        lg:py-20\r
      `,style:{fontFamily:"'Plus Jakarta Sans', sans-serif"},children:[i.jsx("style",{children:`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

          .speaker-name {
            letter-spacing: -0.025em;
          }

          .speaker-description {
            letter-spacing: -0.01em;
          }

          /* ==================================================
             OPTIMIZED COMING SOON ANIMATIONS
             ================================================== */

          @keyframes comingSoonFloat {
            0%,
            100% {
              transform: translate3d(0, 0, 0);
            }

            50% {
              transform: translate3d(0, -7px, 0);
            }
          }

          @keyframes comingSoonPulse {
            0% {
              transform: scale(0.92);
              opacity: 0.45;
            }

            50% {
              transform: scale(1);
              opacity: 0.9;
            }

            100% {
              transform: scale(0.92);
              opacity: 0.45;
            }
          }

          @keyframes comingSoonGlow {
            0%,
            100% {
              opacity: 0.35;
              transform: scale(0.96);
            }

            50% {
              opacity: 0.7;
              transform: scale(1.04);
            }
          }

          @keyframes comingSoonShimmer {
            0% {
              transform: translateX(-120%);
            }

            100% {
              transform: translateX(120%);
            }
          }

          @keyframes comingSoonDot {
            0%,
            100% {
              transform: translateY(0);
              opacity: 0.35;
            }

            50% {
              transform: translateY(-5px);
              opacity: 1;
            }
          }

          @keyframes comingSoonRotate {
            from {
              transform: rotate(0deg);
            }

            to {
              transform: rotate(360deg);
            }
          }

          .coming-soon-float {
            animation: comingSoonFloat 4s ease-in-out infinite;
            will-change: transform;
          }

          .coming-soon-pulse {
            animation: comingSoonPulse 2.8s ease-in-out infinite;
            will-change: transform, opacity;
          }

          .coming-soon-glow {
            animation: comingSoonGlow 3.2s ease-in-out infinite;
            will-change: transform, opacity;
          }

          .coming-soon-shimmer {
            animation: comingSoonShimmer 3.8s ease-in-out infinite;
            will-change: transform;
          }

          .coming-soon-dot {
            animation: comingSoonDot 1.6s ease-in-out infinite;
            will-change: transform, opacity;
          }

          .coming-soon-rotate {
            animation: comingSoonRotate 18s linear infinite;
            will-change: transform;
          }

          /* Accessibility */
          @media (prefers-reduced-motion: reduce) {
            .coming-soon-float,
            .coming-soon-pulse,
            .coming-soon-glow,
            .coming-soon-shimmer,
            .coming-soon-dot,
            .coming-soon-rotate {
              animation: none !important;
            }
          }
        `}),i.jsx("div",{className:`\r
          absolute\r
          inset-0\r
          bg-gradient-to-br\r
          from-blue-50\r
          via-indigo-50\r
          to-violet-50\r
          opacity-60\r
        `}),i.jsx("div",{className:`\r
          absolute\r
          top-0\r
          right-0\r
          w-72\r
          h-72\r
          sm:w-96\r
          sm:h-96\r
          bg-blue-300\r
          rounded-full\r
          mix-blend-multiply\r
          filter\r
          blur-3xl\r
          opacity-15\r
          animate-float\r
        `}),i.jsx("div",{className:`\r
          absolute\r
          bottom-0\r
          left-0\r
          w-72\r
          h-72\r
          sm:w-96\r
          sm:h-96\r
          bg-violet-300\r
          rounded-full\r
          mix-blend-multiply\r
          filter\r
          blur-3xl\r
          opacity-15\r
          animate-float\r
        `,style:{animationDelay:"2s"}}),i.jsxs("div",{className:`\r
          relative\r
          z-10\r
          max-w-6xl\r
          mx-auto\r
          px-4\r
          sm:px-6\r
          lg:px-8\r
        `,children:[i.jsxs("div",{className:`
            text-center
            mb-9
            sm:mb-10
            ${o?"animate-fade-in-up":"opacity-0"}
          `,children:[i.jsx("div",{className:"mb-3",children:i.jsx("span",{className:`\r
                inline-block\r
                px-4\r
                py-1\r
                bg-blue-100\r
                text-blue-700\r
                border\r
                border-blue-200\r
                rounded-full\r
                text-[11px]\r
                sm:text-xs\r
                font-semibold\r
                uppercase\r
                tracking-[0.16em]\r
              `,children:"ConCISE-2027"})}),i.jsxs("h2",{className:`\r
              speaker-name\r
              text-3xl\r
              sm:text-4xl\r
              lg:text-[42px]\r
              leading-tight\r
              font-semibold\r
              text-slate-900\r
            `,children:["Keynote"," ",i.jsx("span",{className:`\r
                bg-clip-text\r
                text-transparent\r
                bg-gradient-to-r\r
                from-blue-600\r
                to-violet-600\r
              `,children:"Speakers"})]}),i.jsx("p",{className:`\r
              mt-3\r
              text-sm\r
              sm:text-[15px]\r
              text-slate-500\r
              max-w-2xl\r
              mx-auto\r
              leading-6\r
              font-normal\r
            `,children:"World-renowned experts and thought leaders sharing their insights"}),i.jsxs("div",{className:"mt-4 flex justify-center items-center gap-2",children:[i.jsx("div",{className:"h-1 w-10 rounded-full bg-blue-500"}),i.jsx("div",{className:"h-1 w-5 rounded-full bg-indigo-400"}),i.jsx("div",{className:"h-1 w-2.5 rounded-full bg-violet-400"})]})]}),i.jsx("div",{className:`\r
            grid\r
            grid-cols-1\r
            sm:grid-cols-2\r
            lg:grid-cols-3\r
            gap-5\r
            lg:gap-6\r
          `,children:u.map((d,h)=>i.jsx("div",{className:`
                group
                ${o?"animate-fade-in-up":"opacity-0"}
              `,style:{animationDelay:`${h*.15}s`},children:i.jsxs("div",{className:`\r
                  relative\r
                  h-full\r
                  bg-white\r
                  rounded-2xl\r
                  overflow-hidden\r
                  border\r
                  border-slate-200\r
                  shadow-md\r
                  hover:shadow-xl\r
                  transition-all\r
                  duration-300\r
                  hover:-translate-y-1\r
                `,children:[i.jsx("div",{className:`
                    h-1.5
                    w-full
                    bg-gradient-to-r
                    ${d.gradient}
                  `}),i.jsxs("div",{className:`\r
                    relative\r
                    h-64\r
                    sm:h-60\r
                    lg:h-64\r
                    overflow-hidden\r
                    bg-gradient-to-br\r
                    from-slate-50\r
                    via-white\r
                    to-slate-100\r
                    flex\r
                    items-center\r
                    justify-center\r
                  `,children:[i.jsx("div",{className:`
                      absolute
                      w-52
                      h-52
                      rounded-full
                      bg-gradient-to-r
                      ${d.gradient}
                      blur-3xl
                      opacity-20
                      coming-soon-glow
                    `,style:{animationDelay:`${h*.35}s`}}),i.jsx("div",{className:`\r
                      absolute\r
                      w-44\r
                      h-44\r
                      rounded-full\r
                      border\r
                      border-dashed\r
                      border-slate-300/70\r
                      coming-soon-rotate\r
                    `,style:{animationDirection:h%2===0?"normal":"reverse"}}),i.jsx("div",{className:`\r
                      absolute\r
                      w-36\r
                      h-36\r
                      rounded-full\r
                      border\r
                      border-slate-200\r
                      coming-soon-pulse\r
                    `,style:{animationDelay:`${h*.3}s`}}),i.jsx("div",{className:`
                      absolute
                      top-[25%]
                      left-[24%]
                      w-2
                      h-2
                      rounded-full
                      bg-gradient-to-r
                      ${d.gradient}
                      coming-soon-dot
                    `}),i.jsx("div",{className:`
                      absolute
                      top-[32%]
                      right-[23%]
                      w-1.5
                      h-1.5
                      rounded-full
                      bg-gradient-to-r
                      ${d.gradient}
                      coming-soon-dot
                    `,style:{animationDelay:"0.4s"}}),i.jsx("div",{className:`
                      absolute
                      bottom-[27%]
                      left-[28%]
                      w-1.5
                      h-1.5
                      rounded-full
                      bg-gradient-to-r
                      ${d.gradient}
                      coming-soon-dot
                    `,style:{animationDelay:"0.8s"}}),i.jsx("div",{className:`
                      absolute
                      bottom-[23%]
                      right-[27%]
                      w-2
                      h-2
                      rounded-full
                      bg-gradient-to-r
                      ${d.gradient}
                      coming-soon-dot
                    `,style:{animationDelay:"1.1s"}}),i.jsx("div",{className:"relative z-10 coming-soon-float",children:i.jsx("div",{className:`
                        relative
                        w-28
                        h-28
                        rounded-full
                        bg-gradient-to-br
                        ${d.gradient}
                        p-[2px]
                        shadow-lg
                        coming-soon-pulse
                      `,children:i.jsx("div",{className:`\r
                          w-full\r
                          h-full\r
                          rounded-full\r
                          bg-white\r
                          flex\r
                          items-center\r
                          justify-center\r
                        `,children:i.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",className:`\r
                            w-12\r
                            h-12\r
                            text-slate-400\r
                          `,children:i.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.25a7.5 7.5 0 0 1 15 0"})})})})}),i.jsx("div",{className:`\r
                      absolute\r
                      bottom-5\r
                      left-1/2\r
                      -translate-x-1/2\r
                      z-20\r
                    `,children:i.jsxs("div",{className:`\r
                        relative\r
                        overflow-hidden\r
                        whitespace-nowrap\r
                        px-5\r
                        py-2\r
                        rounded-full\r
                        bg-white/90\r
                        backdrop-blur-md\r
                        border\r
                        border-slate-200\r
                        shadow-lg\r
                      `,children:[i.jsx("div",{className:`\r
                          absolute\r
                          inset-y-0\r
                          w-8\r
                          bg-white/60\r
                          blur-md\r
                          -skew-x-12\r
                          coming-soon-shimmer\r
                        `}),i.jsx("span",{className:`
                          relative
                          z-10
                          text-[11px]
                          sm:text-xs
                          font-bold
                          tracking-[0.2em]
                          uppercase
                          bg-gradient-to-r
                          ${d.gradient}
                          bg-clip-text
                          text-transparent
                        `,children:"Coming Soon"})]})}),i.jsx("div",{className:`
                      absolute
                      bottom-0
                      left-0
                      right-0
                      h-20
                      bg-gradient-to-t
                      ${d.gradient}
                      opacity-[0.04]
                      pointer-events-none
                    `})]}),i.jsxs("div",{className:`\r
                    p-5\r
                    sm:p-5\r
                    min-h-[172px]\r
                    flex\r
                    flex-col\r
                    items-center\r
                    text-center\r
                  `,children:[i.jsx("h3",{className:`\r
                      speaker-name\r
                      text-xl\r
                      sm:text-[22px]\r
                      font-semibold\r
                      text-slate-900\r
                      leading-[1.35]\r
                      mb-2\r
                      group-hover:text-blue-700\r
                      transition-colors\r
                      duration-200\r
                    `,children:d.name}),i.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[i.jsxs("span",{className:"relative flex h-2.5 w-2.5",children:[i.jsx("span",{className:`
                          absolute
                          inline-flex
                          h-full
                          w-full
                          rounded-full
                          bg-gradient-to-r
                          ${d.gradient}
                          opacity-60
                          coming-soon-pulse
                        `}),i.jsx("span",{className:`
                          relative
                          inline-flex
                          rounded-full
                          h-2.5
                          w-2.5
                          bg-gradient-to-r
                          ${d.gradient}
                        `})]}),i.jsx("span",{className:`\r
                        text-xs\r
                        font-medium\r
                        text-slate-500\r
                        tracking-wide\r
                      `,children:"Speaker announcement in progress"})]}),i.jsx("p",{className:`\r
                      speaker-description\r
                      text-[13px]\r
                      text-slate-500\r
                      leading-5\r
                      font-normal\r
                      max-w-[280px]\r
                    `,children:"Stay tuned for the announcement of our distinguished keynote speaker."})]}),i.jsx("div",{className:`
                    absolute
                    inset-0
                    pointer-events-none
                    bg-gradient-to-br
                    ${d.gradient}
                    opacity-0
                    group-hover:opacity-[0.025]
                    transition-opacity
                    duration-500
                  `})]})},h))}),i.jsx("div",{className:`
            text-center
            mt-9
            ${o?"animate-fade-in-up":"opacity-0"}
          `,style:{animationDelay:"0.7s"},children:i.jsxs("button",{className:`\r
              px-7\r
              py-3\r
              bg-gradient-to-r\r
              from-indigo-900\r
              via-indigo-900\r
              to-violet-900\r
              text-white\r
              font-semibold\r
              text-sm\r
              rounded-full\r
              shadow-md\r
              hover:shadow-xl\r
              transition-all\r
              duration-300\r
              hover:-translate-y-0.5\r
            `,children:["See all speakers",i.jsx("span",{className:"ml-2",children:"→"})]})})]})]})},vp=()=>i.jsxs("div",{children:[i.jsx(mp,{}),i.jsx(pp,{}),i.jsx(gp,{}),i.jsx(hp,{}),i.jsx(xp,{})]}),yp=[{value:"2",label:"Conference Days",icon:"📅"},{value:"71+",label:"TPC Members",icon:"👥"},{value:"Global",label:"Reach",icon:"🌍"},{value:"Scopus",label:"Indexed",icon:"📖"}],wp=[{icon:"🎤",text:"Engage with leading global experts and keynote speakers"},{icon:"🔬",text:"Discover the latest research trends and innovations"},{icon:"🤝",text:"Network with researchers, academicians & industry leaders"},{icon:"📝",text:"Present your research and receive expert feedback"},{icon:"🚀",text:"Explore international collaboration opportunities"},{icon:"🏆",text:"Publish in Scopus/SCIE indexed journals"}],bp=()=>{const[o,c]=I.useState(!1);return I.useEffect(()=>{const u="concise-about-font";if(!document.getElementById(u)){const h=document.createElement("link");h.id=u,h.rel="stylesheet",h.href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",document.head.appendChild(h)}const d=setTimeout(()=>{c(!0)},100);return()=>clearTimeout(d)},[]),i.jsxs("div",{className:`\r
        min-h-screen\r
        bg-gradient-to-br\r
        from-slate-900\r
        via-indigo-950\r
        to-blue-900\r
        pt-[74px]\r
        sm:pt-[80px]\r
        lg:pt-[84px]\r
      `,style:{fontFamily:"'Plus Jakarta Sans', sans-serif"},children:[i.jsx("section",{className:`\r
          relative\r
          overflow-hidden\r
          bg-gradient-to-br\r
          from-slate-50\r
          via-blue-50\r
          to-indigo-50\r
          pt-5\r
          sm:pt-6\r
          lg:pt-7\r
          pb-8\r
          sm:pb-9\r
          px-4\r
          text-center\r
        `,children:i.jsxs("div",{className:"relative z-10 max-w-4xl mx-auto",children:[i.jsx("div",{className:"mb-3",children:i.jsx("span",{className:`\r
                inline-block\r
                px-4\r
                py-1\r
                bg-blue-100\r
                text-blue-700\r
                text-[11px]\r
                sm:text-xs\r
                font-semibold\r
                rounded-full\r
                border\r
                border-blue-200\r
                tracking-[0.16em]\r
                uppercase\r
              `,children:"CONCISE-2027"})}),i.jsxs("h1",{className:`
              text-3xl
              sm:text-4xl
              lg:text-[46px]
              leading-[1.1]
              font-semibold
              text-slate-900
              tracking-[-0.04em]
              transition-all
              duration-700
              ${o?"opacity-100 translate-y-0":"opacity-0 translate-y-4"}
            `,children:["About"," ",i.jsx("span",{className:`\r
                bg-clip-text\r
                text-transparent\r
                bg-gradient-to-r\r
                from-blue-600\r
                to-violet-600\r
              `,children:"ConCISE-2027"})]}),i.jsx("p",{className:`
              max-w-3xl
              mx-auto
              mt-3
              text-sm
              sm:text-[15px]
              leading-6
              text-slate-500
              font-normal
              transition-all
              duration-700
              delay-100
              ${o?"opacity-100 translate-y-0":"opacity-0 translate-y-4"}
            `,children:"International Conference on Computational Intelligence & Systems Engineering"}),i.jsxs("div",{className:"mt-5 flex justify-center items-center gap-2",children:[i.jsx("div",{className:"h-1 w-10 rounded-full bg-blue-500"}),i.jsx("div",{className:"h-1 w-5 rounded-full bg-indigo-400"}),i.jsx("div",{className:"h-1 w-2.5 rounded-full bg-violet-400"})]})]})}),i.jsxs("div",{className:`\r
          bg-gradient-to-br\r
          from-slate-900\r
          via-indigo-950\r
          to-blue-900\r
        `,children:[i.jsx("section",{className:"max-w-5xl mx-auto px-4 pt-9 pb-9",children:i.jsx("div",{className:`\r
              grid\r
              grid-cols-2\r
              md:grid-cols-4\r
              gap-3\r
            `,children:yp.map((u,d)=>i.jsxs("div",{className:`\r
                  bg-white\r
                  bg-opacity-5\r
                  border\r
                  border-white\r
                  border-opacity-10\r
                  rounded-2xl\r
                  p-4\r
                  sm:p-5\r
                  text-center\r
                  hover:bg-opacity-10\r
                  transition-all\r
                  duration-300\r
                `,children:[i.jsx("div",{className:"text-2xl sm:text-3xl mb-1.5",children:u.icon}),i.jsx("div",{className:`\r
                    text-xl\r
                    sm:text-2xl\r
                    font-semibold\r
                    text-white\r
                    tracking-tight\r
                  `,children:u.value}),i.jsx("div",{className:`\r
                    text-slate-400\r
                    text-[11px]\r
                    sm:text-xs\r
                    mt-1\r
                    font-medium\r
                  `,children:u.label})]},d))})}),i.jsx("section",{className:"max-w-5xl mx-auto px-4 pb-9",children:i.jsxs("div",{className:`\r
              bg-white\r
              bg-opacity-5\r
              border\r
              border-white\r
              border-opacity-10\r
              rounded-2xl\r
              p-6\r
              md:p-8\r
              flex\r
              flex-col\r
              lg:flex-row\r
              gap-7\r
              items-start\r
            `,children:[i.jsxs("div",{className:`\r
                flex\r
                lg:flex-col\r
                items-center\r
                justify-center\r
                lg:justify-start\r
                gap-3\r
                flex-shrink-0\r
                w-full\r
                lg:w-28\r
              `,children:[i.jsx("div",{className:`\r
                  w-24\r
                  h-24\r
                  sm:w-28\r
                  sm:h-28\r
                  flex\r
                  items-center\r
                  justify-center\r
                  overflow-hidden\r
                  p-1\r
                `}),i.jsx("div",{className:`\r
                  w-24\r
                  sm:w-28\r
                  flex\r
                  items-center\r
                  justify-center\r
                  overflow-hidden\r
                  p-2\r
                `})]}),i.jsxs("div",{className:"flex-1",children:[i.jsx("h2",{className:`\r
                  text-xl\r
                  sm:text-2xl\r
                  font-semibold\r
                  text-white\r
                  mb-3\r
                  tracking-[-0.025em]\r
                `,children:"About The Conference"}),i.jsx("p",{className:`\r
                  text-slate-300\r
                  text-[13px]\r
                  sm:text-sm\r
                  text-justify\r
                  leading-6\r
                  font-normal\r
                `,children:"ConCISE 2027 is a two-day International Conference that brings together researchers, academicians, scientists, industry professionals, engineers, policymakers, and students from across the globe to share knowledge, present innovative research, and explore emerging technological trends. The conference provides a common platform for research, collaboration, and knowledge exchange in key areas including Computational Intelligence, Artificial Intelligence, Smart Computing, Cognitive Computing, Systems Engineering, IoT, Generative AI, Cloud Computing, Machine Learning, Deep Learning, and related emerging technologies. Through keynote talks, technical sessions, paper presentations, and expert interactions, ConCISE 2027 aims to foster interdisciplinary collaboration and academia–industry partnerships, while highlighting innovative solutions for a smarter, sustainable, and connected future."}),i.jsxs("div",{className:`\r
                  flex\r
                  flex-wrap\r
                  gap-3\r
                  pt-5\r
                `,children:[i.jsx("a",{href:"https://cmt3.research.microsoft.com/AICCT2025/Submission/Index",target:"_blank",rel:"noopener noreferrer",className:`\r
                    px-5\r
                    py-2.5\r
                    bg-gradient-to-r\r
                    from-cyan-500\r
                    to-blue-600\r
                    text-white\r
                    font-semibold\r
                    rounded-full\r
                    hover:scale-[1.02]\r
                    transition-all\r
                    duration-200\r
                    shadow-lg\r
                    text-xs\r
                    sm:text-sm\r
                  `,children:"Submit Article"}),i.jsx("a",{href:"/files/Word_Sample_template_8.25 x11_column.docx",download:!0,className:`\r
                    px-5\r
                    py-2.5\r
                    bg-white\r
                    bg-opacity-10\r
                    border\r
                    border-white\r
                    border-opacity-20\r
                    text-white\r
                    font-semibold\r
                    rounded-full\r
                    hover:bg-opacity-20\r
                    transition-all\r
                    duration-200\r
                    text-xs\r
                    sm:text-sm\r
                  `,children:"Doc Template"})]})]})]})}),i.jsxs("section",{className:"max-w-5xl mx-auto px-4 pb-9",children:[i.jsxs("div",{className:"text-center mb-6",children:[i.jsxs("h2",{className:`\r
                text-2xl\r
                sm:text-3xl\r
                font-semibold\r
                text-white\r
                mb-2\r
                tracking-[-0.03em]\r
              `,children:["Mission &"," ",i.jsx("span",{className:`\r
                  bg-clip-text\r
                  text-transparent\r
                  bg-gradient-to-r\r
                  from-cyan-400\r
                  to-violet-400\r
                `,children:"Vision"})]}),i.jsxs("div",{className:"flex justify-center gap-1.5",children:[i.jsx("div",{className:"h-1 w-8 rounded-full bg-cyan-400"}),i.jsx("div",{className:"h-1 w-4 rounded-full bg-violet-400"})]})]}),i.jsx("div",{className:`\r
              grid\r
              grid-cols-1\r
              md:grid-cols-2\r
              gap-4\r
            `,children:[{icon:"🎯",title:"Our Mission",color:"from-blue-500 to-cyan-400",text:"To provide a global platform for researchers and professionals to present innovative ideas and solutions to real-world challenges in computing, communication, and technology — fostering collaboration across borders."},{icon:"🔭",title:"Our Vision",color:"from-violet-500 to-indigo-400",text:"We envision a future where intelligent technology drives sustainable development and innovation, creating opportunities for researchers worldwide to shape the digital future together."}].map((u,d)=>i.jsxs("div",{className:`\r
                  bg-white\r
                  rounded-2xl\r
                  overflow-hidden\r
                  shadow-lg\r
                  hover:scale-[1.02]\r
                  transition-all\r
                  duration-200\r
                `,children:[i.jsx("div",{className:`
                    h-1.5
                    w-full
                    bg-gradient-to-r
                    ${u.color}
                  `}),i.jsxs("div",{className:"p-6",children:[i.jsx("div",{className:"text-3xl mb-3",children:u.icon}),i.jsx("h3",{className:`\r
                      text-lg\r
                      font-semibold\r
                      text-gray-900\r
                      mb-2\r
                      tracking-[-0.02em]\r
                    `,children:u.title}),i.jsx("p",{className:`\r
                      text-gray-600\r
                      text-sm\r
                      leading-6\r
                      font-normal\r
                    `,children:u.text})]})]},d))})]}),i.jsxs("section",{className:"max-w-5xl mx-auto px-4 pb-9",children:[i.jsxs("div",{className:"text-center mb-6",children:[i.jsxs("h2",{className:`\r
                text-2xl\r
                sm:text-3xl\r
                font-semibold\r
                text-white\r
                mb-2\r
                tracking-[-0.03em]\r
              `,children:["Why"," ",i.jsx("span",{className:`\r
                  bg-clip-text\r
                  text-transparent\r
                  bg-gradient-to-r\r
                  from-amber-400\r
                  to-orange-400\r
                `,children:"Attend?"})]}),i.jsxs("div",{className:"flex justify-center gap-1.5",children:[i.jsx("div",{className:"h-1 w-8 rounded-full bg-amber-400"}),i.jsx("div",{className:"h-1 w-4 rounded-full bg-orange-400"})]})]}),i.jsx("div",{className:`\r
              grid\r
              grid-cols-1\r
              sm:grid-cols-2\r
              lg:grid-cols-3\r
              gap-3\r
            `,children:wp.map((u,d)=>i.jsxs("div",{className:`\r
                  flex\r
                  items-start\r
                  gap-3\r
                  bg-white\r
                  bg-opacity-5\r
                  border\r
                  border-white\r
                  border-opacity-10\r
                  rounded-xl\r
                  p-4\r
                  hover:bg-opacity-10\r
                  transition-all\r
                  duration-200\r
                `,children:[i.jsx("span",{className:`\r
                    text-xl\r
                    flex-shrink-0\r
                  `,children:u.icon}),i.jsx("p",{className:`\r
                    text-slate-300\r
                    text-[13px]\r
                    leading-5\r
                    font-normal\r
                  `,children:u.text})]},d))})]}),i.jsx("section",{className:`\r
            max-w-3xl\r
            mx-auto\r
            px-4\r
            pb-12\r
            text-center\r
          `,children:i.jsxs("div",{className:`\r
              bg-gradient-to-br\r
              from-blue-600\r
              to-violet-700\r
              rounded-2xl\r
              p-7\r
              sm:p-8\r
              shadow-2xl\r
            `,children:[i.jsx("h2",{className:`\r
                text-xl\r
                sm:text-2xl\r
                font-semibold\r
                text-white\r
                mb-2\r
                tracking-[-0.025em]\r
              `,children:"Ready to Join ConCISE-2027?"}),i.jsx("p",{className:`\r
                text-blue-100\r
                text-sm\r
                mb-6\r
                leading-6\r
                max-w-xl\r
                mx-auto\r
                font-normal\r
              `,children:"Submit your research and be part of the global conversation shaping the future of intelligent computing."}),i.jsxs("div",{className:`\r
                flex\r
                flex-wrap\r
                gap-3\r
                justify-center\r
              `,children:[i.jsx("a",{href:"https://cmt3.research.microsoft.com/AICCT2025/Submission/Index",target:"_blank",rel:"noopener noreferrer",className:`\r
                  px-6\r
                  py-2.5\r
                  bg-white\r
                  text-blue-700\r
                  font-semibold\r
                  rounded-full\r
                  hover:scale-[1.02]\r
                  transition-all\r
                  duration-200\r
                  shadow-lg\r
                  text-xs\r
                  sm:text-sm\r
                `,children:"Submit Your Paper"}),i.jsx(Dr,{to:"/registration",className:`\r
                  px-6\r
                  py-2.5\r
                  bg-white\r
                  bg-opacity-20\r
                  border\r
                  border-white\r
                  border-opacity-40\r
                  text-white\r
                  font-semibold\r
                  rounded-full\r
                  hover:bg-opacity-30\r
                  transition-all\r
                  duration-200\r
                  text-xs\r
                  sm:text-sm\r
                `,children:"Register Now"})]})]})})]})]})},Za=[{title:"Chief Patron",color:"from-amber-500 to-yellow-400",bg:"from-amber-50 to-yellow-50",border:"border-amber-300",badge:"bg-amber-100 text-amber-800",members:["Dr. Jagdish Gulati, Pro Chancellor, United University, Prayagraj, Uttar Pradesh, India"]},{title:"Patron",color:"from-purple-600 to-indigo-500",bg:"from-purple-50 to-indigo-50",border:"border-purple-300",badge:"bg-purple-100 text-purple-800",members:["Prof. A.M. Agarwal, Vice Chancellor, Prayagraj, U.P., India"]},{title:"General Chair",color:"from-blue-600 to-cyan-500",bg:"from-blue-50 to-cyan-50",border:"border-blue-300",badge:"bg-blue-100 text-blue-800",members:["Prof. (Dr.) Siddhartha Bhattacharya, VSBTU, Ostrava, Czech Republic AUC, Zagreb, Croatia","Prof. (Dr.) Jyoti Sekhar Banerjee, Bengal Institute of Technology, Kolkata, India","Dr. Chetan Vyas, Dean, United University, Prayagraj, India"]},{title:"Program Chair",color:"from-emerald-600 to-teal-500",bg:"from-emerald-50 to-teal-50",border:"border-emerald-300",badge:"bg-emerald-100 text-emerald-800",members:["Dr. Prashant Shukla, HoD (Faculty of Engg. and Technology), United University, Prayagraj, India","Dr. Sanjeev Kumar, United University, Prayagraj, India"]},{title:"Technical Chairs",color:"from-rose-600 to-pink-500",bg:"from-rose-50 to-pink-50",border:"border-rose-300",badge:"bg-rose-100 text-rose-800",members:["Dr. Manoj Kumar Pal, United University, Prayagraj, India","Dr. Ashutosh Kumar Tripathi, United University, Prayagraj, India","Dr. Santosh Kumar Sharma, United University, Prayagraj, India"]},{title:"Editorial Chair",color:"from-violet-600 to-purple-500",bg:"from-violet-50 to-purple-50",border:"border-violet-300",badge:"bg-violet-100 text-violet-800",members:["Prof. (Dr.) Siddhartha Bhattacharya, VSBTU, Ostrava, Czech Republic AUC, Zagreb, Croatia","Prof. (Dr.) Jyoti Sekhar Banerjee, Bengal Institute of Technology, Kolkata, India","Dr. Prashant Shukla, HoD (Faculty of Engg. and Technology), United University, Prayagraj, India","Dr. Sanjeev Kumar, United University, Prayagraj, India","Dr. Manoj Kumar Pal, United University, Prayagraj, India"]},{title:"Publicity Chair",color:"from-orange-500 to-amber-400",bg:"from-orange-50 to-amber-50",border:"border-orange-300",badge:"bg-orange-100 text-orange-800",members:["Dr. Tulika Narang, United University, Prayagraj, India"]},{title:"Publicity Co-Chairs",color:"from-sky-600 to-blue-400",bg:"from-sky-50 to-blue-50",border:"border-sky-300",badge:"bg-sky-100 text-sky-800",members:["Mr. Naveen Kumar Gupta, United University, Prayagraj, India","Mr. Umakant Singh, United University, Prayagraj, India","Mr. Saurabh Srivastava, United University, Prayagraj, India"]},{title:"Finance Chair",color:"from-green-600 to-emerald-400",bg:"from-green-50 to-emerald-50",border:"border-green-300",badge:"bg-green-100 text-green-800",members:["Mrs. Archana Tandon, United University, Prayagraj, India"]},{title:"Finance Co-Chairs",color:"from-teal-600 to-cyan-400",bg:"from-teal-50 to-cyan-50",border:"border-teal-300",badge:"bg-teal-100 text-teal-800",members:["Mr. Gaurav Dwivedi, United University, Prayagraj, India","Mr. Ravindra Verma, United University, Prayagraj, India"]},{title:"Sponsorship Chair",color:"from-fuchsia-600 to-pink-400",bg:"from-fuchsia-50 to-pink-50",border:"border-fuchsia-300",badge:"bg-fuchsia-100 text-fuchsia-800",members:["Dr. Sweta Singh, United University, Prayagraj, India"]},{title:"Sponsorship Co-Chairs",color:"from-indigo-600 to-blue-400",bg:"from-indigo-50 to-blue-50",border:"border-indigo-300",badge:"bg-indigo-100 text-indigo-800",members:["Dr. Mukesh Kumar, United University, Prayagraj, India"]},{title:"Local Organizing Chair",color:"from-lime-600 to-green-400",bg:"from-lime-50 to-green-50",border:"border-lime-300",badge:"bg-lime-100 text-lime-800",members:["Mr. Rahul Vyas, United University, Prayagraj, India","Mr. Praven Kumar Srivastva, United University, Prayagraj, India"]},{title:"Local Organizing Co-Chairs",color:"from-red-500 to-rose-400",bg:"from-red-50 to-rose-50",border:"border-red-300",badge:"bg-red-100 text-red-800",members:["Mr. Biju Natesan, United University, Prayagraj, India","Mr. Anurag Tripathi, United University, Prayagraj, India","Mrs. Vibha Tripathi, United University, Prayagraj, India"]},{title:"Conference Secretaries",color:"from-cyan-600 to-sky-400",bg:"from-cyan-50 to-sky-50",border:"border-cyan-300",badge:"bg-cyan-100 text-cyan-800",members:["Ms. Priyanka, United University, Prayagraj, India","Ms. Kumkum Dwivedi, United University, Prayagraj, India"]}],jp=()=>{const[o,c]=I.useState(null),u=Za[0],d=Za[1],h=Za.slice(2);return i.jsxs("div",{className:`\r
        min-h-screen\r
        bg-gradient-to-br\r
        from-slate-950\r
        via-indigo-950\r
        to-blue-950\r
        pt-24\r
        pb-20\r
        px-4\r
      `,style:{fontFamily:"'DM Sans', sans-serif"},children:[i.jsxs("div",{className:"text-center mb-14",children:[i.jsx("span",{className:`\r
            inline-block\r
            px-5\r
            py-2\r
            bg-indigo-500/10\r
            text-indigo-200\r
            text-xs\r
            sm:text-sm\r
            font-semibold\r
            rounded-full\r
            border\r
            border-indigo-400/30\r
            mb-6\r
            tracking-[0.28em]\r
            uppercase\r
          `,children:"ConCISE 2027"}),i.jsxs("h1",{className:`\r
            text-4xl\r
            sm:text-5xl\r
            lg:text-6xl\r
            font-semibold\r
            text-white\r
            mb-5\r
            leading-tight\r
            tracking-tight\r
          `,style:{fontFamily:"'Playfair Display', serif"},children:["Conference"," ",i.jsx("span",{className:`\r
              bg-clip-text\r
              text-transparent\r
              bg-gradient-to-r\r
              from-cyan-400\r
              via-blue-400\r
              to-violet-400\r
            `,children:"Committees"})]}),i.jsx("p",{className:`\r
            text-base\r
            sm:text-lg\r
            text-slate-300\r
            max-w-2xl\r
            mx-auto\r
            leading-relaxed\r
            font-normal\r
          `,children:"Meet the esteemed members contributing to the success of ConCISE-2027."}),i.jsxs("div",{className:"mt-7 flex justify-center items-center gap-2",children:[i.jsx("div",{className:"h-1 w-14 rounded-full bg-cyan-400"}),i.jsx("div",{className:"h-1 w-8 rounded-full bg-blue-400"}),i.jsx("div",{className:"h-1 w-4 rounded-full bg-violet-400"})]})]}),i.jsx("div",{className:"max-w-2xl mx-auto mb-4",children:i.jsxs("div",{onMouseEnter:()=>c("chief"),onMouseLeave:()=>c(null),className:`
            relative
            rounded-2xl
            overflow-hidden
            border
            ${u.border}
            border-opacity-50
            bg-white
            shadow-xl
            transition-all
            duration-300
            ${o==="chief"?"scale-[1.015] shadow-amber-500/30":""}
          `,children:[i.jsx("div",{className:`
              h-1.5
              w-full
              bg-gradient-to-r
              ${u.color}
            `}),i.jsxs("div",{className:`
              bg-gradient-to-br
              ${u.bg}
              px-6
              py-5
              flex
              flex-col
              items-center
            `,children:[i.jsx("span",{className:`
                text-[11px]
                font-bold
                px-4
                py-1.5
                rounded-full
                ${u.badge}
                mb-3
                tracking-[0.2em]
                uppercase
              `,children:u.title}),u.members.map((v,b)=>{const[C,...j]=v.split(",");return i.jsxs("div",{className:"text-center",children:[i.jsx("p",{className:`\r
                      text-lg\r
                      sm:text-xl\r
                      font-bold\r
                      text-gray-900\r
                      tracking-tight\r
                    `,children:C.trim()}),i.jsx("p",{className:`\r
                      text-xs\r
                      sm:text-sm\r
                      text-gray-500\r
                      mt-1\r
                      leading-relaxed\r
                    `,children:j.join(",").trim()})]},b)})]})]})}),i.jsx("div",{className:"max-w-xl mx-auto mb-12",children:i.jsxs("div",{onMouseEnter:()=>c("patron"),onMouseLeave:()=>c(null),className:`
            relative
            rounded-2xl
            overflow-hidden
            border
            ${d.border}
            border-opacity-50
            bg-white
            shadow-xl
            transition-all
            duration-300
            ${o==="patron"?"scale-[1.015] shadow-purple-500/30":""}
          `,children:[i.jsx("div",{className:`
              h-1.5
              w-full
              bg-gradient-to-r
              ${d.color}
            `}),i.jsxs("div",{className:`
              bg-gradient-to-br
              ${d.bg}
              px-6
              py-5
              flex
              flex-col
              items-center
            `,children:[i.jsx("span",{className:`
                text-[11px]
                font-bold
                px-4
                py-1.5
                rounded-full
                ${d.badge}
                mb-3
                tracking-[0.2em]
                uppercase
              `,children:d.title}),d.members.map((v,b)=>{const[C,...j]=v.split(",");return i.jsxs("div",{className:"text-center",children:[i.jsx("p",{className:`\r
                      text-lg\r
                      sm:text-xl\r
                      font-bold\r
                      text-gray-900\r
                      tracking-tight\r
                    `,children:C.trim()}),i.jsx("p",{className:`\r
                      text-xs\r
                      sm:text-sm\r
                      text-gray-500\r
                      mt-1\r
                      leading-relaxed\r
                    `,children:j.join(",").trim()})]},b)})]})]})}),i.jsx("div",{className:`\r
          max-w-5xl\r
          mx-auto\r
          grid\r
          grid-cols-1\r
          sm:grid-cols-2\r
          lg:grid-cols-3\r
          gap-6\r
        `,children:h.map((v,b)=>i.jsxs("div",{onMouseEnter:()=>c(`card-${b}`),onMouseLeave:()=>c(null),className:`
              relative
              rounded-2xl
              overflow-hidden
              border
              ${v.border}
              border-opacity-40
              shadow-xl
              bg-white
              transition-all
              duration-300
              ${o===`card-${b}`?"scale-[1.025] shadow-indigo-400/30":""}
            `,children:[i.jsx("div",{className:`
                h-1.5
                w-full
                bg-gradient-to-r
                ${v.color}
              `}),i.jsxs("div",{className:`
                bg-gradient-to-br
                ${v.bg}
                p-5
              `,children:[i.jsx("div",{className:"mb-5",children:i.jsx("span",{className:`
                    inline-block
                    text-[11px]
                    font-bold
                    px-3
                    py-1.5
                    rounded-full
                    ${v.badge}
                    tracking-[0.16em]
                    uppercase
                    leading-tight
                  `,children:v.title})}),i.jsx("div",{className:"space-y-4",children:v.members.map((C,j)=>{const[D,...M]=C.split(",");return i.jsxs("div",{className:`\r
                        border-b\r
                        border-gray-200/70\r
                        pb-3\r
                        last:border-0\r
                        last:pb-0\r
                      `,children:[i.jsx("p",{className:`\r
                          text-sm\r
                          font-bold\r
                          text-gray-800\r
                          leading-snug\r
                          tracking-tight\r
                        `,children:D.trim()}),M.length>0&&i.jsx("p",{className:`\r
                            text-xs\r
                            text-gray-500\r
                            mt-1\r
                            leading-relaxed\r
                            font-normal\r
                          `,children:M.join(",").trim()})]},j)})})]})]},b))})]})},kp=()=>i.jsxs("main",{className:"min-h-screen bg-[#070B18] overflow-hidden relative",children:[i.jsx("style",{children:`
          /* -----------------------------------------------
             Slow orbital movement
             ----------------------------------------------- */

          @keyframes speakerOrbit {
            from {
              transform: rotate(0deg);
            }

            to {
              transform: rotate(360deg);
            }
          }

          @keyframes speakerOrbitReverse {
            from {
              transform: rotate(360deg);
            }

            to {
              transform: rotate(0deg);
            }
          }

          /* -----------------------------------------------
             Core breathing effect
             ----------------------------------------------- */

          @keyframes speakerCorePulse {
            0%,
            100% {
              transform: scale(0.96);
              opacity: 0.75;
            }

            50% {
              transform: scale(1.04);
              opacity: 1;
            }
          }

          /* -----------------------------------------------
             Signal pulse
             ----------------------------------------------- */

          @keyframes speakerSignal {
            0% {
              transform: scale(0.7);
              opacity: 0;
            }

            35% {
              opacity: 0.45;
            }

            100% {
              transform: scale(1.35);
              opacity: 0;
            }
          }

          /* -----------------------------------------------
             Horizontal scanner
             ----------------------------------------------- */

          @keyframes speakerScan {
            0% {
              transform: translateX(-160%);
              opacity: 0;
            }

            20% {
              opacity: 1;
            }

            80% {
              opacity: 1;
            }

            100% {
              transform: translateX(420%);
              opacity: 0;
            }
          }

          /* -----------------------------------------------
             Floating particles
             ----------------------------------------------- */

          @keyframes speakerParticle {
            0%,
            100% {
              transform: translate3d(0, 0, 0);
              opacity: 0.2;
            }

            50% {
              transform: translate3d(0, -12px, 0);
              opacity: 0.8;
            }
          }

          /* -----------------------------------------------
             Text breathing
             ----------------------------------------------- */

          @keyframes speakerTextGlow {
            0%,
            100% {
              opacity: 0.7;
            }

            50% {
              opacity: 1;
            }
          }

          /* -----------------------------------------------
             Progress signal
             ----------------------------------------------- */

          @keyframes speakerProgress {
            0% {
              transform: translateX(-130%);
            }

            100% {
              transform: translateX(260%);
            }
          }

          .speaker-orbit {
            animation: speakerOrbit 20s linear infinite;
            will-change: transform;
          }

          .speaker-orbit-reverse {
            animation: speakerOrbitReverse 14s linear infinite;
            will-change: transform;
          }

          .speaker-core {
            animation: speakerCorePulse 3.2s ease-in-out infinite;
            will-change: transform, opacity;
          }

          .speaker-signal {
            animation: speakerSignal 3.2s ease-out infinite;
            will-change: transform, opacity;
          }

          .speaker-scan {
            animation: speakerScan 4.5s ease-in-out infinite;
            will-change: transform, opacity;
          }

          .speaker-particle {
            animation: speakerParticle 4s ease-in-out infinite;
            will-change: transform, opacity;
          }

          .speaker-text-glow {
            animation: speakerTextGlow 3s ease-in-out infinite;
          }

          .speaker-progress {
            animation: speakerProgress 3.2s ease-in-out infinite;
            will-change: transform;
          }

          /* -----------------------------------------------
             Accessibility
             ----------------------------------------------- */

          @media (prefers-reduced-motion: reduce) {
            .speaker-orbit,
            .speaker-orbit-reverse,
            .speaker-core,
            .speaker-signal,
            .speaker-scan,
            .speaker-particle,
            .speaker-text-glow,
            .speaker-progress {
              animation: none !important;
            }
          }
        `}),i.jsx("div",{className:`\r
          absolute\r
          inset-0\r
          pointer-events-none\r
          opacity-[0.055]\r
        `,style:{backgroundImage:`
            linear-gradient(
              rgba(148,163,184,0.35) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(148,163,184,0.35) 1px,
              transparent 1px
            )
          `,backgroundSize:"44px 44px"}}),i.jsx("div",{className:`\r
          absolute\r
          -top-44\r
          left-1/2\r
          -translate-x-1/2\r
          w-[540px]\r
          h-[540px]\r
          rounded-full\r
          bg-blue-600/10\r
          blur-[120px]\r
          pointer-events-none\r
        `}),i.jsx("div",{className:`\r
          absolute\r
          -bottom-48\r
          -right-28\r
          w-[480px]\r
          h-[480px]\r
          rounded-full\r
          bg-violet-600/10\r
          blur-[120px]\r
          pointer-events-none\r
        `}),i.jsxs("div",{className:"absolute inset-0 pointer-events-none",children:[i.jsx("span",{className:`\r
            speaker-particle\r
            absolute\r
            left-[12%]\r
            top-[27%]\r
            w-1.5\r
            h-1.5\r
            rounded-full\r
            bg-cyan-400\r
          `}),i.jsx("span",{className:`\r
            speaker-particle\r
            absolute\r
            left-[23%]\r
            top-[66%]\r
            w-1\r
            h-1\r
            rounded-full\r
            bg-blue-400\r
          `,style:{animationDelay:"0.8s"}}),i.jsx("span",{className:`\r
            speaker-particle\r
            absolute\r
            left-[34%]\r
            top-[20%]\r
            w-1\r
            h-1\r
            rounded-full\r
            bg-indigo-300\r
          `,style:{animationDelay:"1.5s"}}),i.jsx("span",{className:`\r
            speaker-particle\r
            absolute\r
            right-[19%]\r
            top-[25%]\r
            w-1.5\r
            h-1.5\r
            rounded-full\r
            bg-violet-400\r
          `,style:{animationDelay:"1.1s"}}),i.jsx("span",{className:`\r
            speaker-particle\r
            absolute\r
            right-[12%]\r
            top-[65%]\r
            w-1\r
            h-1\r
            rounded-full\r
            bg-cyan-300\r
          `,style:{animationDelay:"2s"}}),i.jsx("span",{className:`\r
            speaker-particle\r
            absolute\r
            right-[34%]\r
            bottom-[18%]\r
            w-1\r
            h-1\r
            rounded-full\r
            bg-blue-300\r
          `,style:{animationDelay:"2.6s"}})]}),i.jsx("section",{className:`\r
          relative\r
          z-10\r
          min-h-screen\r
          flex\r
          items-center\r
          justify-center\r
          px-5\r
          py-24\r
        `,children:i.jsxs("div",{className:"w-full max-w-4xl mx-auto text-center",children:[i.jsx("div",{className:"mb-7",children:i.jsxs("span",{className:`\r
                inline-flex\r
                items-center\r
                gap-2\r
                px-4\r
                py-2\r
                rounded-full\r
                border\r
                border-blue-400/20\r
                bg-blue-500/[0.08]\r
                text-blue-300\r
                text-[11px]\r
                sm:text-xs\r
                font-semibold\r
                tracking-[0.22em]\r
                uppercase\r
              `,children:[i.jsx("span",{className:`\r
                  w-1.5\r
                  h-1.5\r
                  rounded-full\r
                  bg-cyan-400\r
                  shadow-[0_0_10px_rgba(34,211,238,0.8)]\r
                `}),"ConCISE-2027"]})}),i.jsxs("div",{className:`\r
              relative\r
              mx-auto\r
              w-[230px]\r
              h-[230px]\r
              sm:w-[280px]\r
              sm:h-[280px]\r
              flex\r
              items-center\r
              justify-center\r
              mb-10\r
            `,children:[i.jsx("div",{className:`\r
                speaker-orbit\r
                absolute\r
                inset-0\r
                rounded-full\r
                border\r
                border-dashed\r
                border-blue-400/20\r
              `,children:i.jsx("span",{className:`\r
                  absolute\r
                  -top-1\r
                  left-1/2\r
                  -translate-x-1/2\r
                  w-2.5\r
                  h-2.5\r
                  rounded-full\r
                  bg-cyan-400\r
                  shadow-[0_0_18px_rgba(34,211,238,0.95)]\r
                `})}),i.jsx("div",{className:`\r
                speaker-orbit-reverse\r
                absolute\r
                inset-[28px]\r
                rounded-full\r
                border\r
                border-violet-400/20\r
              `,children:i.jsx("span",{className:`\r
                  absolute\r
                  top-1/2\r
                  -right-1\r
                  w-2\r
                  h-2\r
                  rounded-full\r
                  bg-violet-400\r
                  shadow-[0_0_16px_rgba(167,139,250,0.9)]\r
                `})}),i.jsx("div",{className:`\r
                speaker-signal\r
                absolute\r
                w-[118px]\r
                h-[118px]\r
                rounded-full\r
                border\r
                border-cyan-400/20\r
              `}),i.jsx("div",{className:`\r
                absolute\r
                w-[150px]\r
                h-[150px]\r
                rounded-full\r
                border\r
                border-white/[0.06]\r
              `}),i.jsxs("div",{className:`\r
                speaker-core\r
                relative\r
                z-10\r
                w-[112px]\r
                h-[112px]\r
                sm:w-[128px]\r
                sm:h-[128px]\r
                rounded-full\r
                bg-gradient-to-br\r
                from-slate-900\r
                via-indigo-950\r
                to-blue-950\r
                border\r
                border-white/10\r
                flex\r
                items-center\r
                justify-center\r
                overflow-hidden\r
              `,children:[i.jsx("div",{className:`\r
                  absolute\r
                  inset-0\r
                  bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.18),transparent_65%)]\r
                `}),i.jsx("div",{className:`\r
                  speaker-scan\r
                  absolute\r
                  left-0\r
                  top-1/2\r
                  w-1/3\r
                  h-px\r
                  bg-gradient-to-r\r
                  from-transparent\r
                  via-cyan-300\r
                  to-transparent\r
                `}),i.jsxs("div",{className:"relative z-10",children:[i.jsxs("svg",{className:`\r
                    w-9\r
                    h-9\r
                    sm:w-10\r
                    sm:h-10\r
                    mx-auto\r
                    text-cyan-300\r
                  `,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("circle",{cx:"12",cy:"8",r:"3.2"}),i.jsx("path",{d:"M5.5 20c.7-3.5 3-5.5 6.5-5.5s5.8 2 6.5 5.5"}),i.jsx("path",{d:"M3.5 12.5v-1.5"}),i.jsx("path",{d:"M20.5 12.5v-1.5"})]}),i.jsx("div",{className:`\r
                    mt-1\r
                    text-[9px]\r
                    sm:text-[10px]\r
                    font-semibold\r
                    tracking-[0.25em]\r
                    text-slate-400\r
                    uppercase\r
                  `,children:"Experts"})]})]})]}),i.jsxs("h1",{className:`\r
              text-4xl\r
              sm:text-5xl\r
              lg:text-6xl\r
              font-extrabold\r
              tracking-[-0.045em]\r
              text-white\r
              leading-tight\r
            `,children:["Meet Our"," ",i.jsx("span",{className:`\r
                bg-gradient-to-r\r
                from-cyan-300\r
                via-blue-400\r
                to-violet-400\r
                bg-clip-text\r
                text-transparent\r
              `,children:"Speakers"})]}),i.jsxs("div",{className:"mt-6",children:[i.jsx("p",{className:`\r
                speaker-text-glow\r
                text-2xl\r
                sm:text-3xl\r
                font-bold\r
                tracking-[0.08em]\r
                uppercase\r
                text-white\r
              `,children:"Coming Soon"}),i.jsx("p",{className:`\r
                mt-3\r
                max-w-xl\r
                mx-auto\r
                text-sm\r
                sm:text-base\r
                leading-7\r
                text-slate-400\r
              `,children:"Our distinguished keynote and invited speakers will be announced shortly."})]}),i.jsx("div",{className:`\r
              mx-auto\r
              mt-8\r
              w-[190px]\r
              sm:w-[240px]\r
              h-[2px]\r
              rounded-full\r
              bg-white/10\r
              overflow-hidden\r
            `,children:i.jsx("div",{className:`\r
                speaker-progress\r
                h-full\r
                w-1/2\r
                rounded-full\r
                bg-gradient-to-r\r
                from-transparent\r
                via-cyan-400\r
                to-transparent\r
              `})}),i.jsxs("div",{className:`\r
              mt-7\r
              flex\r
              flex-wrap\r
              items-center\r
              justify-center\r
              gap-x-3\r
              gap-y-2\r
              text-[10px]\r
              sm:text-xs\r
              uppercase\r
              tracking-[0.18em]\r
              text-slate-500\r
            `,children:[i.jsx("span",{children:"Knowledge"}),i.jsx("span",{className:"w-1 h-1 rounded-full bg-cyan-400"}),i.jsx("span",{children:"Innovation"}),i.jsx("span",{className:"w-1 h-1 rounded-full bg-blue-400"}),i.jsx("span",{children:"Global Experts"})]})]})})]}),Np=[{category:"Student / Research Scholar",amount:"₹7,000",icon:"🎓",color:"from-blue-500 to-cyan-400",bg:"bg-blue-50",border:"border-blue-200"},{category:"Academician",amount:"₹8,000",icon:"👨‍🏫",color:"from-violet-500 to-purple-400",bg:"bg-violet-50",border:"border-violet-200"},{category:"Industry Person",amount:"₹10,000",icon:"💼",color:"from-emerald-500 to-teal-400",bg:"bg-emerald-50",border:"border-emerald-200"},{category:"Foreign Student / Research Scholar",amount:"USD 200",icon:"🌍",color:"from-orange-500 to-amber-400",bg:"bg-orange-50",border:"border-orange-200"},{category:"Foreign Academics",amount:"USD 200",icon:"🏛️",color:"from-rose-500 to-pink-400",bg:"bg-rose-50",border:"border-rose-200"}],bc=[{label:"Account Holder",value:"United University"},{label:"Account Number",value:"50100366340061"},{label:"IFSC Code",value:"HDFC0006735"},{label:"SWIFT Code",value:"HDFCINBBNRI"},{label:"Branch",value:"HDFC, Rawatpur, Prayagraj"},{label:"Account Type",value:"Current Account"}],Sp=()=>{const[o,c]=I.useState(!1);return I.useEffect(()=>{const u="concise-registration-font";if(!document.getElementById(u)){const d=document.createElement("link");d.id=u,d.rel="stylesheet",d.href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",document.head.appendChild(d)}},[]),i.jsxs("div",{className:`\r
        min-h-screen\r
        bg-gradient-to-br\r
        from-slate-50\r
        via-blue-50\r
        to-indigo-50\r
        pt-24\r
        sm:pt-24\r
        pb-12\r
        px-4\r
      `,style:{fontFamily:"'Plus Jakarta Sans', sans-serif"},children:[i.jsxs("div",{className:"text-center mb-9",children:[i.jsx("span",{className:`\r
            inline-block\r
            px-4\r
            py-1\r
            bg-blue-100\r
            text-blue-700\r
            text-[11px]\r
            sm:text-xs\r
            font-semibold\r
            rounded-full\r
            border\r
            border-blue-200\r
            mb-3\r
            tracking-[0.16em]\r
            uppercase\r
          `,children:"ConCISE-2027"}),i.jsxs("h1",{className:`\r
            text-3xl\r
            sm:text-4xl\r
            lg:text-[44px]\r
            font-semibold\r
            text-gray-900\r
            mb-2\r
            leading-tight\r
            tracking-[-0.035em]\r
          `,children:["Registration"," ",i.jsx("span",{className:`\r
              bg-clip-text\r
              text-transparent\r
              bg-gradient-to-r\r
              from-blue-600\r
              to-violet-600\r
            `,children:"Details"})]}),i.jsx("p",{className:`\r
            text-gray-500\r
            text-sm\r
            sm:text-[15px]\r
            max-w-xl\r
            mx-auto\r
            leading-6\r
            font-normal\r
          `,children:"Complete your registration before the deadline to secure your spot at ConCISE-2027."}),i.jsxs("div",{className:"mt-4 flex justify-center gap-2",children:[i.jsx("div",{className:"h-1 w-10 rounded-full bg-blue-500"}),i.jsx("div",{className:"h-1 w-5 rounded-full bg-indigo-400"}),i.jsx("div",{className:"h-1 w-2.5 rounded-full bg-violet-400"})]})]}),i.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[i.jsxs("div",{className:`\r
            bg-gradient-to-r\r
            from-blue-600\r
            to-violet-600\r
            rounded-2xl\r
            px-5\r
            sm:px-6\r
            py-4\r
            sm:py-5\r
            flex\r
            flex-col\r
            sm:flex-row\r
            items-center\r
            justify-between\r
            gap-4\r
            text-white\r
            shadow-lg\r
          `,children:[i.jsxs("div",{className:"flex items-center gap-3",children:[i.jsx("div",{className:"text-3xl leading-none",children:"📅"}),i.jsxs("div",{children:[i.jsx("p",{className:`\r
                  text-blue-200\r
                  text-[11px]\r
                  sm:text-xs\r
                  font-medium\r
                  uppercase\r
                  tracking-[0.12em]\r
                `,children:"Last Date of Registration"}),i.jsx("p",{className:`\r
                  text-xl\r
                  sm:text-2xl\r
                  font-semibold\r
                  tracking-tight\r
                `,children:"April 30, 2027"})]})]}),i.jsx("button",{onClick:()=>c(!0),className:`\r
              px-6\r
              py-2.5\r
              bg-white\r
              text-blue-700\r
              font-semibold\r
              rounded-full\r
              hover:scale-[1.03]\r
              transition-all\r
              duration-200\r
              shadow-md\r
              text-sm\r
              flex-shrink-0\r
            `,children:"Register Here →"})]}),i.jsxs("div",{children:[i.jsxs("h2",{className:`\r
              text-xl\r
              sm:text-2xl\r
              font-semibold\r
              text-gray-900\r
              mb-4\r
              flex\r
              items-center\r
              gap-3\r
              tracking-[-0.02em]\r
            `,children:[i.jsx("span",{className:`\r
                w-8\r
                h-8\r
                rounded-full\r
                bg-gradient-to-br\r
                from-blue-500\r
                to-violet-500\r
                flex\r
                items-center\r
                justify-center\r
                text-white\r
                text-sm\r
                font-semibold\r
                flex-shrink-0\r
              `,children:"₹"}),"Registration Fees"]}),i.jsx("div",{className:`\r
              grid\r
              grid-cols-1\r
              sm:grid-cols-2\r
              lg:grid-cols-3\r
              gap-4\r
            `,children:Np.map((u,d)=>i.jsxs("div",{className:`
                  ${u.bg}
                  border
                  ${u.border}
                  rounded-2xl
                  p-4
                  sm:p-5
                  hover:shadow-md
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                `,children:[i.jsx("div",{className:`
                    w-11
                    h-11
                    rounded-xl
                    bg-gradient-to-br
                    ${u.color}
                    flex
                    items-center
                    justify-center
                    text-xl
                    mb-3
                    shadow-md
                  `,children:u.icon}),i.jsx("p",{className:`\r
                    text-gray-600\r
                    text-[13px]\r
                    sm:text-sm\r
                    font-medium\r
                    mb-1\r
                    leading-5\r
                  `,children:u.category}),i.jsx("p",{className:`\r
                    text-xl\r
                    sm:text-2xl\r
                    font-semibold\r
                    text-gray-900\r
                    tracking-[-0.02em]\r
                  `,children:u.amount})]},d))})]}),i.jsxs("div",{children:[i.jsxs("h2",{className:`\r
              text-xl\r
              sm:text-2xl\r
              font-semibold\r
              text-gray-900\r
              mb-4\r
              flex\r
              items-center\r
              gap-3\r
              tracking-[-0.02em]\r
            `,children:[i.jsx("span",{className:`\r
                w-8\r
                h-8\r
                rounded-full\r
                bg-gradient-to-br\r
                from-emerald-500\r
                to-teal-500\r
                flex\r
                items-center\r
                justify-center\r
                text-white\r
                text-sm\r
                flex-shrink-0\r
              `,children:"🏦"}),"Bank Account Details"]}),i.jsx("div",{className:`\r
              bg-white\r
              border\r
              border-gray-200\r
              rounded-2xl\r
              overflow-hidden\r
              shadow-sm\r
            `,children:bc.map((u,d)=>i.jsxs("div",{className:`
                  flex
                  flex-col
                  sm:flex-row
                  sm:items-center
                  gap-1
                  sm:gap-4
                  px-5
                  sm:px-6
                  py-3
                  ${d!==bc.length-1?"border-b border-gray-100":""}
                  hover:bg-gray-50
                  transition-colors
                `,children:[i.jsxs("div",{className:"flex items-center gap-3 sm:w-40 flex-shrink-0",children:[i.jsx("div",{className:`\r
                      w-1.5\r
                      h-1.5\r
                      rounded-full\r
                      bg-gradient-to-br\r
                      from-blue-400\r
                      to-violet-400\r
                      flex-shrink-0\r
                    `}),i.jsx("span",{className:`\r
                      text-gray-500\r
                      text-[11px]\r
                      sm:text-xs\r
                      font-semibold\r
                      uppercase\r
                      tracking-wide\r
                    `,children:u.label})]}),i.jsx("span",{className:`\r
                    text-gray-900\r
                    font-medium\r
                    text-sm\r
                    sm:text-[13px]\r
                    break-all\r
                    sm:break-normal\r
                    sm:ml-1\r
                  `,children:u.value})]},d))})]}),i.jsxs("div",{className:"text-center pt-1",children:[i.jsx("button",{onClick:()=>c(!0),className:`\r
              px-8\r
              py-3\r
              bg-gradient-to-r\r
              from-blue-600\r
              to-violet-600\r
              text-white\r
              font-semibold\r
              rounded-full\r
              hover:scale-[1.03]\r
              transition-all\r
              duration-200\r
              shadow-lg\r
              text-sm\r
            `,children:"Proceed to Register →"}),i.jsx("p",{className:`\r
              text-gray-400\r
              text-xs\r
              mt-2\r
            `,children:"Registration deadline: April 30, 2027"})]})]}),o&&i.jsx("div",{className:`\r
            fixed\r
            inset-0\r
            flex\r
            items-center\r
            justify-center\r
            z-50\r
            bg-black\r
            bg-opacity-50\r
            px-4\r
          `,children:i.jsxs("div",{className:`\r
              bg-white\r
              rounded-2xl\r
              shadow-2xl\r
              p-7\r
              max-w-sm\r
              w-full\r
              text-center\r
              relative\r
              border\r
              border-gray-100\r
            `,children:[i.jsx("button",{onClick:()=>c(!1),className:`\r
                absolute\r
                top-3\r
                right-4\r
                text-gray-400\r
                hover:text-gray-700\r
                text-2xl\r
                font-medium\r
                transition-colors\r
              `,"aria-label":"Close",children:"×"}),i.jsx("div",{className:`\r
                w-14\r
                h-14\r
                bg-red-100\r
                rounded-full\r
                flex\r
                items-center\r
                justify-center\r
                text-2xl\r
                mx-auto\r
                mb-4\r
              `,children:"🔒"}),i.jsx("h2",{className:`\r
                text-xl\r
                font-semibold\r
                text-gray-900\r
                mb-2\r
                tracking-tight\r
              `,children:"Registration Closed"}),i.jsx("p",{className:`\r
                text-gray-500\r
                text-sm\r
                leading-6\r
                mb-5\r
              `,children:"Thank you for your interest. Registration for ConCISE-2027 is now closed."}),i.jsx("button",{onClick:()=>c(!1),className:`\r
                w-full\r
                py-2.5\r
                bg-gradient-to-r\r
                from-blue-600\r
                to-violet-600\r
                text-white\r
                font-semibold\r
                rounded-full\r
                hover:scale-[1.02]\r
                transition-all\r
                duration-200\r
                shadow-md\r
                text-sm\r
              `,children:"Close"})]})})]})},Cp=()=>{const o=[{title:"Track-1: Intelligent Systems",topics:["Intelligent Human Interfacing and Agent-Based Systems","Cognitive and Reactive Distributed AI Systems","Intelligent Time Series Prediction","AI and Robotic Process Automation","Fog & Edge Computing","Generative and Explainable AI","Embedded Systems"]},{title:"Track-2: Advanced Computing and Modeling",topics:["NLP and Machine Translation","Intelligent Control and Automation","Visual and Multimedia Computing","Combinatorial Game Theory","Distributed Quantum Computing","Nature-Inspired Computing","Cloud Computing Techniques for Big Data","High-Performance Data Mining Algorithms","Statistical Modeling of Intelligent Systems"]},{title:"Track-3: Systems Engineering and Security",topics:["Modeling and Simulation of Intelligent Systems","Holistic Integration of Intelligent Systems","Intelligent Systems Requirements Management","Human-Centric Lifecycle Management of Smart Systems","Intelligent Subsystem Integration and Management","System of Interest (SoI) Identification","Risk and Trade-off Analysis and Optimization","Security, Privacy, and Game Theory in Networked Systems","Secured Smart Systems Integration","Distributed Systems Security"]},{title:"Track-4: Systems Engineering Applications",topics:["Aerospace and Defense Systems","Software and IT Infrastructure","Healthcare Systems","Transportation Systems","Smart Surveillance","Pattern Recognition and Analysis","Real-Time Systems","Complex Multimodal Systems"]}];return i.jsx("div",{className:"min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-indigo-300 p-8",children:i.jsxs("div",{className:"max-w-7xl mx-auto pt-20",children:[i.jsx("h1",{className:"text-4xl font-extrabold text-center text-blue-800 mb-6 pt-4",children:"Call for Papers"}),i.jsx("p",{className:"text-lg text-gray-800 leading-relaxed mb-8 text-center",children:"ConCISE-2027 is soliciting original, previously unpublished, and high-quality research papers addressing research challenges and advances in the tracks mentioned below. The topics of the conference include, but are not limited to:"}),i.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12",children:o.map((c,u)=>i.jsx("div",{className:"bg-gradient-to-r from-blue-500 via-violet-500 to-emerald-400 p-1 rounded-lg shadow-lg hover:scale-105 transition-transform",children:i.jsxs("div",{className:"bg-white rounded-lg p-4 h-full",children:[i.jsx("h2",{className:"text-xl font-bold text-blue-700 text-left mb-4",children:c.title}),i.jsx("ul",{className:"list-disc list-inside space-y-2 text-gray-700",children:c.topics.map((d,h)=>i.jsx("li",{children:d},h))})]})},u))})]})})},Ep=()=>i.jsx("div",{className:"min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-indigo-300 p-8",children:i.jsx("div",{className:"max-w-7xl mx-auto pt-20",children:i.jsx("div",{className:"bg-gradient-to-r from-blue-500 via-violet-500 to-emerald-400 p-1 rounded-lg shadow-lg",children:i.jsxs("div",{className:"bg-white rounded-lg p-6",children:[i.jsx("h2",{className:"text-3xl font-extrabold text-blue-800 mb-6 text-center",children:"Submission"}),i.jsx("p",{className:"text-lg text-gray-800 mb-4",children:"We are excited to welcome authors to submit their technical papers for the International Conference on Computational Intelligence & Systems Engineering (ConCISE), 2K27 using Microsoft CMT. Please cohere to the instructions outlined below to ensure a smooth submission process:"}),i.jsx("h3",{className:"text-2xl font-bold text-blue-700 mb-4",children:"Accessing the Submission System:"}),i.jsxs("p",{className:"text-lg text-gray-800 mb-4",children:["To submit your paper, access the Conference Management Toolkit (Microsoft CMT) via the provided",i.jsx(Dr,{className:"text-blue-600 underline hover:text-blue-800",to:"https://cmt3.research.microsoft.com/User/Login?ReturnUrl=%2FAICCT2025%2FSubmission%2FIndex",target:"blank",children:"submission link"}),"."]}),i.jsx("h3",{className:"text-2xl font-bold text-blue-700 mb-4",children:"Paper Preparation:"}),i.jsx("p",{className:"text-lg text-gray-800 mb-4",children:"Prepare your paper in accordance with the conference paper template below and the guidelines available on the conference website."}),i.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 text-lg",children:[i.jsxs("li",{children:[i.jsx("span",{className:"font-bold",children:"Template in Microsoft Word:"}),i.jsx("a",{href:"/files/Word_Sample_template_8.25 x11_column.docx",download:!0,className:"text-blue-600 underline hover:text-blue-800",children:"Click here to download"})]}),i.jsxs("li",{children:[i.jsx("span",{className:"font-bold",children:"To download Conference Brochure:"}),i.jsx("a",{href:"/files/AICCT.pdf",download:!0,className:"text-blue-600 underline hover:text-blue-800",children:"Click here to download"})]})]}),i.jsxs("p",{className:"text-lg text-gray-800 mb-4",children:["After getting the acceptance e-mail of the paper, the author needs to submit the following agreement to the conference email:",i.jsx("a",{href:"mailto:sanjeev.kumar@uniteduniversity.edu.in",className:"text-md text-blue-600 underline hover:text-blue-800",children:"sanjeev.kumar@uniteduniversity.edu.in"}),". Otherwise, the accepted paper will not be published in the conference proceedings."]}),i.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 text-lg",children:[i.jsxs("li",{children:[i.jsx("span",{className:"font-bold",children:"Publishing Agreement Form (Copyright Form):"}),i.jsx("a",{href:"/files/Copyright-Form.pdf",download:!0,className:"text-blue-600 underline hover:text-blue-800",children:"Click here to download"})]}),i.jsxs("li",{children:[i.jsx("span",{className:"font-bold",children:"Permission Guideline:"}),i.jsx("a",{href:"/files/Permission-guidelines.zip",download:!0,className:"text-blue-600 underline hover:text-blue-800",children:"Click here to download"})]})]}),i.jsx("br",{}),i.jsxs("p",{children:[i.jsx("h2",{className:"text-2xl font-bold text-gray-800 mb-4",children:"ConCISE-2027 Paper Categories"}),i.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 mb-4",children:[i.jsx("li",{children:"Regular Paper – 10 pages maximum (2 additional pages allowed but at an extra charge)"}),i.jsx("li",{children:"There is no provision for submitting short papers and poster papers."})]}),i.jsx("p",{className:"text-gray-700 leading-relaxed",children:"Regular papers should present novel perspectives within the general scope of the conference. Short papers (Work-in-Progress) are an opportunity to present preliminary or interim results. Posters are intended for ongoing research projects, concrete realizations, or industrial applications/project presentations. Double-Blind review is to be followed strictly. That means the author will submit the paper without their name and address details."})]}),i.jsx("h3",{className:"text-2xl font-bold text-blue-700 mt-6 mb-4",children:"Paper Submission:"}),i.jsx("p",{className:"text-lg text-gray-800 mb-4",children:"Log in to Microsoft CMT using your credentials and click the “Create New Submission” link. Fill in the required details, including the paper title, abstract, and author information. Upload your paper in PDF format as per the provided submission instructions. Assign appropriate keywords to your submission."}),i.jsx("h3",{className:"text-2xl font-bold text-blue-700 mt-6 mb-4",children:"Review Process:"}),i.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 text-lg",children:[i.jsx("li",{children:"There is a call for paper with the firm deadline in terms of submission, acceptance, review of the revised submission and camera-ready submission. The Editorial Board has decided to implement desk review and rejection by the editorial board. On scrutinizing the papers by the editorial board, if the papers are rejected in the process of desk review, that will not assign any review further. All submissions will be screened for plagiarism by iThenticateR or Turnitin, and when identified, the submissions by the same author will be rejected at any stage of the conference even after the conference and after the publication of the proceedings online from the CRC. The question of reimbursement of registration fees will not be applicable here."}),i.jsxs("li",{children:["Names and Affiliations of the authors must NOT be included anywhere in the paper during the initial submission. For the peer review purpose, self-references are NOT permitted. If the author needs to refer to his/her own paper, the reference MUST be made in the third person in the text description of the submitted article. Any attempt to reveal author details and affiliation at the time of initial submission will lead to rejection summarily of the paper without further processing. The review will be fully Double- Blind in nature."," "]}),i.jsxs("li",{children:[" ","All papers that conform to submission guidelines will be evaluated based on originality, technical and/or research content/depth, correctness, relevance to conference, contributions, and readability. Acceptance of papers will be communicated to authors by the submission portal. The authors of the accepted papers will be allowed to make corrections in accordance with the suggestions of the reviewers and submit final camera-ready papers within the stipulated deadline. All camera-ready papers must be prepared in conformance with the reviewer's report. The Editorial Board is responsible for the correctness of the manuscript, including formal presentation and completeness. Editorial Board is also responsible for ensuring that the content of each contribution meets the designated requirements of the publisher. Editorial Board or the Publisher's decision would be final in this regard. Acceptance based on the recommendation of reviewers will be at the sole discretion of the editors."]})]}),i.jsx("h3",{className:"text-2xl font-bold text-blue-700 mt-6 mb-4",children:"Mode of Presentation:"}),i.jsx("p",{className:"text-lg text-gray-800 mb-4",children:"ConCISE-2027 will be held in hybrid mode, where authors shall present their papers either in physical mode at the conference venue or online as per their preference and convenience. The proceedings and certificates will be sent to the email ids of the corresponding authors. However, all matters related to publication and indexing will remain unchanged."}),i.jsxs("p",{className:"text-lg text-gray-800 mb-4",children:[i.jsx("span",{className:"font-bold",children:"PPT Template for ConCISE:"}),i.jsx("a",{href:"/files/ppt-template.pptx",download:!0,className:"text-blue-600 underline hover:text-blue-800",children:"Click here to download"})]}),i.jsx("h3",{className:"text-2xl font-bold text-blue-700 mt-6 mb-4",children:"Revisions and Camera-Ready Submission:"}),i.jsx("p",{className:"text-lg text-gray-800",children:"If your paper is accepted with revisions, carefully address the reviewers’ comments and revise your paper accordingly. Submit the final camera-ready version of your paper by the specified deadline. ."}),i.jsx("h3",{className:"text-2xl font-bold text-blue-700 mt-6 mb-4",children:"Microsoft CMT for Review:"}),i.jsxs("p",{className:"text-lg text-gray-800",children:["The"," ",i.jsxs("a",{href:"/",className:"text-blue-600 underline hover:text-blue-800",children:["Microsoft CMT service"," "]}),"will be used for managing the peer-reviewing process for this conference. This service is provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support. ."]}),i.jsx("h3",{className:"text-2xl font-bold text-blue-700 mt-6 mb-4",children:"Contact Us:"}),i.jsxs("p",{className:"text-lg text-gray-800",children:["For any queries, feel free to",i.jsxs("a",{href:"/",className:"text-blue-600 underline hover:text-blue-800",children:[" ","contact us"]}),"."]})]})})})}),Pp=()=>i.jsx("div",{className:"min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-indigo-300 p-8",children:i.jsx("div",{className:"max-w-7xl mx-auto pt-20",children:i.jsx("div",{className:"bg-gradient-to-r from-blue-500 via-violet-500 to-emerald-400 p-1 rounded-lg shadow-lg",children:i.jsxs("div",{className:"bg-white rounded-lg p-6",children:[i.jsx("h2",{className:"text-3xl font-extrabold text-blue-800 mb-6 text-center",children:"Publication Ethics"}),i.jsxs("p",{className:"text-lg text-gray-800 mb-4",children:["The International Conference on Innovations in Computing, Communication, and Technology (ConCISE) 2027 is dedicated to maintaining the highest standards of publication ethics and will stop publication malpractices at all costs. Among other things, the Editorial Board is in charge of stopping publication misconduct. Plagiarism in any form is not tolerated by the ConCISE-2027, and unethical behavior is unacceptable. Authors who have contributed articles confirm that the content of the manuscript is original. Additionally, the submission by the authors indicates that the work has not been previously published in any language, in whole or in part, and that it is not presently being considered for publication anywhere else. According to the Code of Conduct for editors, authors, and reviewers within the ConCISE-2027 are expected to uphold the highest standards of good publication practice and take full responsibility for carrying out their assigned tasks. The author(s) of an article surrenders copyright to United University,Prayagraj, India upon acceptance for publication; nevertheless, authors are still responsible for the content of their published works. As part of the ConCISE-2027 guidelines as written on the conference website",i.jsx("a",{href:"https://www.ConCISE.in",className:"text-blue-600 underline hover:text-blue-800",target:"_blank",rel:"noopener noreferrer",children:"https://www.ConCISE.in"}),"."]}),i.jsx("h3",{className:"text-2xl font-bold text-blue-700 mb-4",children:"Publication and Authorship"}),i.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 text-lg",children:[i.jsx("li",{children:"All papers submitted are subjected to a rigorous peer-review procedure by the international reviewers who possess specialized knowledge in the relevant field."}),i.jsx("li",{children:"The evaluation process considers originality, readability, significance, soundness, and relevancy."}),i.jsx("li",{children:"After reviewing and the document the process of the acceptance, acceptance with modifications or rejection."}),i.jsx("li",{children:"Articles that are rejected won't be reviewed again."}),i.jsx("li",{children:"The acceptance of the manuscript is subject to the copyright, libel, and plagiarism laws that will be in effect at that time."}),i.jsx("li",{children:"It is not permissible for any research to be published more than once."})]}),i.jsx("h3",{className:"text-2xl font-bold text-blue-700 mt-6 mb-4",children:"Author's Responsibilities"}),i.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 text-lg",children:[i.jsx("li",{children:"It is required of authors to attest that their manuscripts are their unique creations."}),i.jsx("li",{children:"The authors attest that the manuscript hasn't been published anywhere else before."}),i.jsx("li",{children:"Peer review requires authors to take part in it."}),i.jsx("li",{children:"Authors must swiftly respond to requests for clarifications, raw data, and documentation of ethics approval, patient consents, and copyright permissions."}),i.jsx("li",{children:"Every author included in the publication has to have made a substantial contribution to the investigation."}),i.jsx("li",{children:"The authors must attest to the veracity and authenticity of all the data in the work."}),i.jsx("li",{children:`When a first judgment indicates that "revisions necessary," writers should promptly, methodically, and point-by-point address the reviewers' feedback. Retractions and error corrections must be provided by authors.`}),i.jsx("li",{children:"Any conflicts of interest by authors must be disclosed to the editors."}),i.jsx("li",{children:"Writers are required to notify the editors of any mistakes they find in their published work."}),i.jsx("li",{children:"They should then revise and resubmit their work to the journal by the specified deadline."})]}),i.jsx("h3",{className:"text-2xl font-bold text-blue-700 mt-6 mb-4",children:"Reviewers' Responsibilities"}),i.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 text-lg",children:[i.jsx("li",{children:"All information pertaining to articles should be treated as privileged information and kept confidential by reviewers."}),i.jsx("li",{children:"Reviews must to be carried out impartially, without any personal jabs at the writer. They should clearly articulate their opinions and provide evidence to back them up."}),i.jsx("li",{children:"It is the responsibility of reviewers to locate pertinent literature that hasn't been referenced by the writers."}),i.jsx("li",{children:"In addition, reviewers ought to draw the Editor in Chief's attention to any notable resemblance or overlap that may exist between the article being considered and any other published paper about which they are personally aware."}),i.jsx("li",{children:"It is not appropriate for reviewers to work on manuscripts where they have a conflict of interest due to partnerships, competing ties, organizations, or enterprises associated with the articles."})]}),i.jsx("h3",{className:"text-2xl font-bold text-blue-700 mt-6 mb-4",children:"Editors' Responsibilities"}),i.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 text-lg",children:[i.jsx("li",{children:"Editors bear full accountability and the power to approve or disapprove an article. They are also in charge of the publication's content and general standard."}),i.jsx("li",{children:"When trying to make a magazine better, editors should constantly take the demands of the authors and readers into account."}),i.jsx("li",{children:"The integrity of the academic record and the caliber of the papers should be ensured by editors."}),i.jsx("li",{children:"When necessary, editors ought to release errata pages or make corrections, and need to be well-informed on the financing sources of research projects."}),i.jsx("li",{children:"Editors ought to base their decisions exclusively on the significance, novelty, lucidity, and pertinence of the papers to the publication's scope."}),i.jsx("li",{children:"Reviewers' anonymity should be protected by editors."}),i.jsx("li",{children:"Editors have an obligation to make sure that all research material they publish complies with widely recognized ethical standards."}),i.jsx("li",{children:"Editors ought to approve a paper only after they are fairly certain about it, and should take appropriate action in the event that they suspect misbehavior, regardless of whether the paper has been published or not, and should endeavor to resolve the issues better."}),i.jsx("li",{children:"Editors ought to have evidence of misbehavior before rejecting an article; they shouldn't act solely on suspicion."}),i.jsx("li",{children:"Conflicts of interest between staff, authors, reviewers, and board members should not be permitted by editors."})]})]})})})}),_p=()=>i.jsxs("main",{className:"min-h-screen bg-[#070B18] overflow-hidden relative",children:[i.jsx("style",{children:`
          @keyframes orbitSlow {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes orbitReverse {
            from {
              transform: rotate(360deg);
            }
            to {
              transform: rotate(0deg);
            }
          }

          @keyframes signalPulse {
            0%,
            100% {
              transform: scale(0.92);
              opacity: 0.35;
            }

            50% {
              transform: scale(1.05);
              opacity: 0.8;
            }
          }

          @keyframes corePulse {
            0%,
            100% {
              box-shadow:
                0 0 0 0 rgba(59, 130, 246, 0.08),
                0 0 30px rgba(59, 130, 246, 0.12);
            }

            50% {
              box-shadow:
                0 0 0 18px rgba(59, 130, 246, 0),
                0 0 55px rgba(99, 102, 241, 0.25);
            }
          }

          @keyframes scanLine {
            0% {
              transform: translateX(-120%);
              opacity: 0;
            }

            20% {
              opacity: 1;
            }

            80% {
              opacity: 1;
            }

            100% {
              transform: translateX(420%);
              opacity: 0;
            }
          }

          @keyframes floatParticle {
            0%,
            100% {
              transform: translate3d(0, 0, 0);
              opacity: 0.25;
            }

            50% {
              transform: translate3d(0, -12px, 0);
              opacity: 0.8;
            }
          }

          @keyframes textGlow {
            0%,
            100% {
              opacity: 0.75;
            }

            50% {
              opacity: 1;
            }
          }

          @keyframes progressMove {
            0% {
              transform: translateX(-100%);
            }

            100% {
              transform: translateX(250%);
            }
          }

          .orbit-slow {
            animation: orbitSlow 18s linear infinite;
            will-change: transform;
          }

          .orbit-reverse {
            animation: orbitReverse 12s linear infinite;
            will-change: transform;
          }

          .signal-pulse {
            animation: signalPulse 3.2s ease-in-out infinite;
            will-change: transform, opacity;
          }

          .core-pulse {
            animation: corePulse 3s ease-in-out infinite;
            will-change: box-shadow;
          }

          .scan-line {
            animation: scanLine 4s ease-in-out infinite;
            will-change: transform, opacity;
          }

          .particle {
            animation: floatParticle 3.5s ease-in-out infinite;
            will-change: transform, opacity;
          }

          .text-glow {
            animation: textGlow 3s ease-in-out infinite;
          }

          .progress-move {
            animation: progressMove 3s ease-in-out infinite;
            will-change: transform;
          }

          @media (prefers-reduced-motion: reduce) {
            .orbit-slow,
            .orbit-reverse,
            .signal-pulse,
            .core-pulse,
            .scan-line,
            .particle,
            .text-glow,
            .progress-move {
              animation: none !important;
            }
          }
        `}),i.jsx("div",{className:`\r
          absolute\r
          inset-0\r
          opacity-[0.055]\r
          pointer-events-none\r
        `,style:{backgroundImage:`
            linear-gradient(rgba(148,163,184,0.35) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148,163,184,0.35) 1px, transparent 1px)
          `,backgroundSize:"44px 44px"}}),i.jsx("div",{className:`\r
          absolute\r
          -top-40\r
          left-1/2\r
          -translate-x-1/2\r
          w-[520px]\r
          h-[520px]\r
          rounded-full\r
          bg-blue-600/10\r
          blur-[120px]\r
          pointer-events-none\r
        `}),i.jsx("div",{className:`\r
          absolute\r
          bottom-[-180px]\r
          right-[-100px]\r
          w-[420px]\r
          h-[420px]\r
          rounded-full\r
          bg-violet-600/10\r
          blur-[110px]\r
          pointer-events-none\r
        `}),i.jsxs("div",{className:"absolute inset-0 pointer-events-none",children:[i.jsx("span",{className:"particle absolute left-[12%] top-[28%] w-1.5 h-1.5 rounded-full bg-cyan-400"}),i.jsx("span",{className:"particle absolute left-[22%] top-[68%] w-1 h-1 rounded-full bg-blue-400",style:{animationDelay:"0.7s"}}),i.jsx("span",{className:"particle absolute right-[18%] top-[25%] w-1.5 h-1.5 rounded-full bg-violet-400",style:{animationDelay:"1.2s"}}),i.jsx("span",{className:"particle absolute right-[12%] top-[65%] w-1 h-1 rounded-full bg-cyan-300",style:{animationDelay:"1.8s"}}),i.jsx("span",{className:"particle absolute left-[35%] top-[18%] w-1 h-1 rounded-full bg-indigo-300",style:{animationDelay:"2.2s"}})]}),i.jsx("section",{className:`\r
          relative\r
          z-10\r
          min-h-screen\r
          flex\r
          items-center\r
          justify-center\r
          px-5\r
          py-24\r
        `,children:i.jsxs("div",{className:"w-full max-w-4xl mx-auto text-center",children:[i.jsx("div",{className:"mb-7",children:i.jsxs("span",{className:`\r
                inline-flex\r
                items-center\r
                gap-2\r
                px-4\r
                py-2\r
                rounded-full\r
                border\r
                border-blue-400/20\r
                bg-blue-500/[0.08]\r
                text-blue-300\r
                text-[11px]\r
                sm:text-xs\r
                font-semibold\r
                tracking-[0.22em]\r
                uppercase\r
              `,children:[i.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"}),"ConCISE-2027"]})}),i.jsxs("div",{className:`\r
              relative\r
              mx-auto\r
              w-[230px]\r
              h-[230px]\r
              sm:w-[270px]\r
              sm:h-[270px]\r
              flex\r
              items-center\r
              justify-center\r
              mb-10\r
            `,children:[i.jsx("div",{className:`\r
                orbit-slow\r
                absolute\r
                inset-0\r
                rounded-full\r
                border\r
                border-dashed\r
                border-blue-400/20\r
              `,children:i.jsx("span",{className:`\r
                  absolute\r
                  -top-1\r
                  left-1/2\r
                  -translate-x-1/2\r
                  w-2.5\r
                  h-2.5\r
                  rounded-full\r
                  bg-cyan-400\r
                  shadow-[0_0_18px_rgba(34,211,238,0.9)]\r
                `})}),i.jsx("div",{className:`\r
                orbit-reverse\r
                absolute\r
                inset-[24px]\r
                rounded-full\r
                border\r
                border-violet-400/20\r
              `,children:i.jsx("span",{className:`\r
                  absolute\r
                  top-1/2\r
                  -right-1\r
                  w-2\r
                  h-2\r
                  rounded-full\r
                  bg-violet-400\r
                  shadow-[0_0_16px_rgba(167,139,250,0.9)]\r
                `})}),i.jsx("div",{className:`\r
                signal-pulse\r
                absolute\r
                inset-[48px]\r
                rounded-full\r
                border\r
                border-blue-400/20\r
              `}),i.jsxs("div",{className:`\r
                core-pulse\r
                relative\r
                z-10\r
                w-[112px]\r
                h-[112px]\r
                sm:w-[128px]\r
                sm:h-[128px]\r
                rounded-full\r
                bg-gradient-to-br\r
                from-slate-900\r
                via-indigo-950\r
                to-blue-950\r
                border\r
                border-white/10\r
                flex\r
                items-center\r
                justify-center\r
                overflow-hidden\r
              `,children:[i.jsx("div",{className:`\r
                  absolute\r
                  inset-0\r
                  bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.18),transparent_65%)]\r
                `}),i.jsx("div",{className:`\r
                  scan-line\r
                  absolute\r
                  left-0\r
                  top-1/2\r
                  w-1/3\r
                  h-px\r
                  bg-gradient-to-r\r
                  from-transparent\r
                  via-cyan-300\r
                  to-transparent\r
                `}),i.jsxs("div",{className:"relative z-10",children:[i.jsxs("div",{className:`\r
                    text-[10px]\r
                    sm:text-xs\r
                    font-semibold\r
                    tracking-[0.28em]\r
                    text-cyan-300\r
                    mb-1\r
                  `,children:["Keynotespeakers"," "]}),i.jsx("div",{className:`\r
                    text-2xl\r
                    sm:text-3xl\r
                    font-black\r
                    tracking-[-0.05em]\r
                    text-white\r
                  `,children:"2027"})]})]})]}),i.jsxs("h1",{className:`\r
              text-4xl\r
              sm:text-5xl\r
              lg:text-6xl\r
              font-extrabold\r
              tracking-[-0.045em]\r
              text-white\r
              leading-tight\r
            `,children:["Technical Program"," ",i.jsx("span",{className:`\r
                bg-gradient-to-r\r
                from-cyan-300\r
                via-blue-400\r
                to-violet-400\r
                bg-clip-text\r
                text-transparent\r
              `,children:"Committee"})]}),i.jsxs("div",{className:"mt-6",children:[i.jsx("p",{className:`\r
                text-2xl\r
                sm:text-3xl\r
                font-bold\r
                tracking-[0.08em]\r
                uppercase\r
                text-white\r
                text-glow\r
              `,children:"Coming Soon"}),i.jsx("p",{className:`\r
                mt-3\r
                max-w-xl\r
                mx-auto\r
                text-sm\r
                sm:text-base\r
                leading-7\r
                text-slate-400\r
              `,children:"Our distinguished Technical Program Committee members will be announced shortly."})]}),i.jsx("div",{className:`\r
              mx-auto\r
              mt-8\r
              w-[190px]\r
              sm:w-[240px]\r
              h-[2px]\r
              rounded-full\r
              bg-white/10\r
              overflow-hidden\r
            `,children:i.jsx("div",{className:`\r
                progress-move\r
                h-full\r
                w-1/2\r
                rounded-full\r
                bg-gradient-to-r\r
                from-transparent\r
                via-cyan-400\r
                to-transparent\r
              `})}),i.jsxs("div",{className:`\r
              mt-7\r
              flex\r
              items-center\r
              justify-center\r
              gap-3\r
              text-[10px]\r
              sm:text-xs\r
              uppercase\r
              tracking-[0.18em]\r
              text-slate-500\r
            `,children:[i.jsx("span",{children:"Research"}),i.jsx("span",{className:"w-1 h-1 rounded-full bg-blue-400"}),i.jsx("span",{children:"Innovation"}),i.jsx("span",{className:"w-1 h-1 rounded-full bg-violet-400"}),i.jsx("span",{children:"Technology"})]})]})})]}),Ip=()=>{const o=[{icon:i.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:i.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"})}),label:"Email",value:"sanjeev.kumar@uniteduniversity.edu.in",href:"mailto:sanjeev.kumar@uniteduniversity.edu.in",color:"from-blue-500 to-cyan-400",bg:"bg-blue-50",border:"border-blue-100"},{icon:i.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:i.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"})}),label:"Phone",value:"+91 9161292060 / +91 9935101906",href:"tel:+919161292060",color:"from-emerald-500 to-teal-400",bg:"bg-emerald-50",border:"border-emerald-100"},{icon:i.jsxs("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[i.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"}),i.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M15 11a3 3 0 11-6 0 3 3 0 016 0z"})]}),label:"Address",value:"Faculty of Engineering & Technology, United University, Rawatpur, Prayagraj, Uttar Pradesh, India – 211012",href:null,color:"from-violet-500 to-purple-400",bg:"bg-violet-50",border:"border-violet-100"}];return i.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 pt-24 pb-16 px-4",children:[i.jsxs("div",{className:"text-center mb-12",children:[i.jsx("span",{className:"inline-block px-4 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full border border-blue-200 mb-4 tracking-widest uppercase",children:"ConCISE-2027"}),i.jsxs("h1",{className:"text-4xl sm:text-5xl font-black text-gray-900 mb-3",children:["Contact"," ",i.jsx("span",{className:"bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600",children:"Us"})]}),i.jsx("p",{className:"text-gray-500 text-lg max-w-xl mx-auto",children:"Have questions? We'd love to hear from you. Reach out to us anytime."}),i.jsxs("div",{className:"mt-5 flex justify-center gap-2",children:[i.jsx("div",{className:"h-1 w-12 rounded-full bg-blue-500"}),i.jsx("div",{className:"h-1 w-6 rounded-full bg-indigo-400"}),i.jsx("div",{className:"h-1 w-3 rounded-full bg-violet-400"})]})]}),i.jsxs("div",{className:"max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8",children:[i.jsxs("div",{className:"space-y-4",children:[i.jsx("h2",{className:"text-xl font-bold text-gray-800 mb-5",children:"For any Queries:"}),o.map((c,u)=>i.jsxs("div",{className:`${c.bg} border ${c.border} rounded-3xl p-5 flex items-start gap-4 hover:shadow-md transition-all duration-300 group`,children:[i.jsx("div",{className:`w-12 h-12 rounded-2xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300`,children:c.icon}),i.jsxs("div",{children:[i.jsx("p",{className:"text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1",children:c.label}),c.href?i.jsx("a",{href:c.href,className:"text-gray-800 font-semibold hover:text-blue-600 transition-colors text-sm leading-relaxed",children:c.value}):i.jsx("p",{className:"text-gray-800 font-semibold text-sm leading-relaxed",children:c.value})]})]},u)),i.jsxs("div",{className:"bg-gradient-to-r from-blue-600 to-violet-600 rounded-3xl p-6 text-white mt-6",children:[i.jsx("p",{className:"text-xs font-semibold uppercase tracking-widest text-blue-200 mb-2",children:"Organized by"}),i.jsx("p",{className:"font-bold text-lg",children:"Department of Computer Science & Engineering"}),i.jsx("p",{className:"text-blue-200 text-sm mt-1",children:"United University, Prayagraj"})]})]}),i.jsxs("div",{className:"flex flex-col gap-4",children:[i.jsx("h2",{className:"text-xl font-bold text-gray-800",children:"Find Us"}),i.jsx("div",{className:"rounded-3xl overflow-hidden shadow-xl border border-gray-200 flex-1 min-h-80",children:i.jsx("iframe",{title:"United University Map",src:"https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d115337.73679665258!2d81.67447647392822!3d25.394623544207818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x398533a4e2e9d1b9%3A0x7d8f6607de9fcdc7!2sJhalwa%2C%20Rawatpur%2C%20Prayagraj%2C%20Uttar%20Pradesh%20211012!3m2!1d25.3946465!2d81.756878!5e0!3m2!1sen!2sin!4v1754629779934!5m2!1sen!2sin",width:"100%",height:"100%",style:{border:0,minHeight:"320px"},allowFullScreen:"",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"})})]})]})]})},qa=[{name:"Dr. Shashi Bhushan",affiliation:"Amity University Punjab, India"},{name:"Dr. Manoj Kumar",affiliation:"University of Wollongong Dubai"},{name:"Dr. Sujith Jayaprakash",affiliation:"BlueCrest University College, Ghana"},{name:"Dr. Suman",affiliation:"Bhagwan Parshuram Institute of Technology, Delhi"},{name:"Dr. Abhilasha Singh",affiliation:"SRM Institute of Science and Technology, Delhi-NCR Campus, Ghaziabad"},{name:"Dr. Bhawna Suri",affiliation:"Bhagwan Parshuram Institute of Technology, Delhi"},{name:"Dr. Sherin Zafar",affiliation:"Jamia Hamdard, Delhi"},{name:"Prof(Dr) Laxmi Ahuja",affiliation:"Amity University, India"},{name:"Dr. Praveen Kumar",affiliation:"Amity University Tashkent Uzbekistan"},{name:"Dr. Seema Rawat",affiliation:"Amity University Tashkent, Uzbekistan"},{name:"Dr. Rana Majumdar",affiliation:"Sister Nivedita University"},{name:"Dr. Francisca Nonyelum Ogwueleka",affiliation:"University of Abuja, Nigeria"},{name:"Dr. Olumide Owolabi",affiliation:"University of Abuja, Nigeria"},{name:"Dr. Kirti Seth",affiliation:"Inha University Tashkent"},{name:"Dr. Suleiman Salihu Jauro",affiliation:"Gombe State University Nigeria"},{name:"Dr. Valentina Emilia Balas",affiliation:"Aurel Vlaicu University of Arad, Romania"},{name:"Dr. Utkarsh Goel",affiliation:"IIIT Allahabad, India"},{name:"Dr. Abhay Kumar Agarwal",affiliation:"Kamla Nehru Institute of Technology, Sultanpur"},{name:"Dr. Hashim Ibrahim Bisallah",affiliation:"Kampala International University, Uganda"},{name:"Dr. Sandeep Singh",affiliation:"Dept. of CSE, The NorthCap University, Gurugram"},{name:"Dr. Vikash Yadav",affiliation:"Board of Technical Education, Uttar Pradesh, India"},{name:"Dr. Alhassan Adamu",affiliation:"Kano University of Science and Technology, Wudil"},{name:"Dr. Gurseen Rakhra",affiliation:"Manav Rachna International Institute of Research and Studies, India"},{name:"Dr. H. M. Singh",affiliation:"SHUATS, Prayagraj, Uttar Pradesh"},{name:"Dr. Sunil Kumar",affiliation:"Manipal University Jaipur"},{name:"Dr. Benatiallah Ali",affiliation:"Laboratory Leesi Adrar University, Algeria"},{name:"Dr. Bireshwar Dass Mazumdar",affiliation:"Bennet University Prayagraj"},{name:"Dr. Radha Raman Chandan",affiliation:"School of Management Sciences (SMS), Varanasi"},{name:"Dr. Manmohan Mishra",affiliation:"United Institute of Management, India"},{name:"Dr. Praveen Kumar Shukla",affiliation:"Department of Computer Science & Engineering, Babu Banarasi Das University, Lucknow, India"},{name:"Dr. Muhammed Kabir Ahmed",affiliation:"Department of Computer Science Gombe State University"},{name:"Dr. Yogesh Kumar Gupta",affiliation:"Banasthali Vidyapith, India"},{name:"Dr. Mahima Shanker Pandey",affiliation:"Galgotias College of Engineering & Technology, Greater Noida"},{name:"Dr. Neeraj Chugh",affiliation:"University of Petroleum and Energy Studies, Dehradun, Uttarakhand"},{name:"Dr. Arun Kumar Yadav",affiliation:"NIT Hamirpur, India"},{name:"Dr. Chintan Kr Mandal",affiliation:"Jadavpur University, India"},{name:"Dr. Dac-Nhuong Le",affiliation:"Haiphong University, Vietnam"},{name:"Dr. Piyush Mahendru",affiliation:"Manav Rachna University, India"},{name:"Dr. Audu Musa Mabu",affiliation:"Yobe State University, Damaturu, Nigeria"},{name:"Dr. P. Raghu Vamsi",affiliation:"Jaypee Institute of Information Technology, Noida, India"},{name:"Dr. Avdhesh Gupta",affiliation:"Ajay Kumar Garg Engineering College, Ghaziabad"},{name:"Dr. Mustapha Ismail",affiliation:"Gombe State University, Nigeria"},{name:"Dr. Obunadike Georgina Nkolika",affiliation:"Federal University Dutsinma, Katsina State Nigeria"},{name:"Dr. Gaurav Khanna",affiliation:"Jaypee Institute of Information Technology, Noida, India"},{name:"Dr. Rajesh Kumar",affiliation:"University of Allahabad"},{name:"Dr. Arjun Singh",affiliation:"Manipal University Jaipur"},{name:"Dr. Sunita Tiwari",affiliation:"G B Pant DSEU Okhla-1 Campus, India"},{name:"Dr. B D Mazumdar",affiliation:"Bennet University, Noida, India"},{name:"Dr. Mukund Pratap Singh",affiliation:"Bennett University, Greater Noida"},{name:"Dr. Naveen Kumar",affiliation:"Thapar University, Punjab, India"},{name:"Dr. Rahul Bhandari",affiliation:"Chandigarh University, Punjab, India"},{name:"Dr. Shabir Ali",affiliation:"Galgotias University, Department of Engineering and Technology, Greater Noida"},{name:"Dr. Tribhuvan Singh",affiliation:"Siksha O Anusandhan (Deemed to be University), Bhubaneswar, Odisha, India"},{name:"Dr. Rakesh Ahuja",affiliation:"Chitkara University, Punjab, India"},{name:"Dr. Vijendra Pratap Singh",affiliation:"Mahatma Gandhi Kashi Vidyapith, Varanasi, India"},{name:"Dr. Rajwant Singh Rao",affiliation:"Guru Ghasidas Vishwavidyalaya Bilaspur Chhattisgarh, India"},{name:"Dr. Rohit Kumar Sachan",affiliation:"Bennett University Greater Noida"},{name:"Dr. Ashish Kumar Mishra",affiliation:"Rajkiya Engineering College Ambedkar Nagar Uttar Pradesh India"},{name:"Dr. Shivendu Mishra",affiliation:"Rajkiya Engineering College Ambedkar Nagar, India"},{name:"Dr. Prince Rajpoot",affiliation:"Rajkiya Engineering College Ambedkar Nagar, India"},{name:"Murali Natti",affiliation:"Apple Inc., USA"},{name:"Sagar Kesarpu",affiliation:"McLean, USA"},{name:"Reena Chandra",affiliation:"Amazon Inc, USA"},{name:"Swati Karni",affiliation:"SAIC/Department of Veteran Affairs, USA"},{name:"Ajay Prasad",affiliation:"Apple, USA"},{name:"Shilpi Yadav",affiliation:"IBM, USA"},{name:"Savi Grover",affiliation:"NBC Universal, USA"},{name:"Prassanna R Rajgopal",affiliation:"Cybersecurity Leader and Independent Researcher, USA"},{name:"Naga Sai Mrunal",affiliation:"Humana Inc., USA"},{name:"Swapnil Joijode",affiliation:"Hauppauge Inc., USA"},{name:"Deepak Pai",affiliation:"IBM, USA"},{name:"Sheeba Bromia Amalraj",affiliation:"TBC Corporation, USA"},{name:"Vasudevan Senathi Ramdoss",affiliation:"Financial investment sector, USA"},{name:"Kishore Bandela",affiliation:"MassDOT, USA"},{name:"Karthik Sirigiri",affiliation:"RedMane Technology LLC, USA"}],jc=["from-blue-500 to-cyan-400","from-violet-500 to-purple-400","from-emerald-500 to-teal-400","from-rose-500 to-pink-400","from-orange-500 to-amber-400","from-indigo-500 to-blue-400","from-teal-500 to-green-400","from-fuchsia-500 to-pink-400"],Tp=o=>o.replace(/^(Dr\.|Prof\.|Prof\(Dr\)|Mr\.|Mrs\.|Ms\.)\s*/i,"").trim().split(" ").slice(0,2).map(d=>d[0]).join("").toUpperCase(),Rp=o=>/\bUSA\b/i.test(o)?{label:"USA",color:"bg-blue-100 text-blue-700"}:/India/i.test(o)?{label:"India",color:"bg-orange-100 text-orange-700"}:/Nigeria/i.test(o)?{label:"Nigeria",color:"bg-green-100 text-green-700"}:/Uzbekistan/i.test(o)?{label:"Uzbekistan",color:"bg-teal-100 text-teal-700"}:/Romania/i.test(o)?{label:"Romania",color:"bg-red-100 text-red-700"}:/Uganda/i.test(o)?{label:"Uganda",color:"bg-yellow-100 text-yellow-700"}:/Algeria/i.test(o)?{label:"Algeria",color:"bg-emerald-100 text-emerald-700"}:/Vietnam/i.test(o)?{label:"Vietnam",color:"bg-rose-100 text-rose-700"}:/Ghana/i.test(o)?{label:"Ghana",color:"bg-amber-100 text-amber-700"}:/Dubai/i.test(o)?{label:"UAE",color:"bg-sky-100 text-sky-700"}:/Croatia|Czech/i.test(o)?{label:"Europe",color:"bg-purple-100 text-purple-700"}:null,Dp=()=>{const[o,c]=I.useState(""),u=qa.filter(d=>d.name.toLowerCase().includes(o.toLowerCase())||d.affiliation.toLowerCase().includes(o.toLowerCase()));return i.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-900 pt-24 pb-16 px-4",children:[i.jsxs("div",{className:"text-center mb-12",children:[i.jsx("span",{className:"inline-block px-4 py-1 bg-indigo-500 bg-opacity-30 text-indigo-200 text-sm font-semibold rounded-full border border-indigo-400 border-opacity-40 mb-4 tracking-widest uppercase",children:"ConCISE-2027"}),i.jsxs("h1",{className:"text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight",children:["Technical Program"," ",i.jsx("span",{className:"bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400",children:"Committee"})]}),i.jsx("p",{className:"text-lg text-slate-300 max-w-2xl mx-auto mb-2",children:"Distinguished researchers and academics from across the globe."}),i.jsxs("span",{className:"inline-block mt-2 px-4 py-1 bg-white bg-opacity-10 text-white text-sm font-semibold rounded-full border border-white border-opacity-20",children:[qa.length," Members Worldwide"]}),i.jsxs("div",{className:"mt-6 flex justify-center gap-2",children:[i.jsx("div",{className:"h-1 w-12 rounded-full bg-cyan-400"}),i.jsx("div",{className:"h-1 w-6 rounded-full bg-blue-400"}),i.jsx("div",{className:"h-1 w-3 rounded-full bg-violet-400"})]})]}),i.jsxs("div",{className:"max-w-xl mx-auto mb-10",children:[i.jsxs("div",{className:"relative",children:[i.jsx("svg",{className:"absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:i.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"})}),i.jsx("input",{type:"text",placeholder:"Search by name or affiliation...",value:o,onChange:d=>c(d.target.value),className:"w-full pl-12 pr-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-full text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300 text-sm"}),o&&i.jsx("button",{onClick:()=>c(""),className:"absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors",children:"✕"})]}),o&&i.jsxs("p",{className:"text-center text-slate-400 text-sm mt-2",children:["Showing ",u.length," of ",qa.length," members"]})]}),i.jsx("div",{className:"max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",children:u.map((d,h)=>{const v=jc[h%jc.length],b=Rp(d.affiliation);return i.jsxs("div",{className:"group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-white border-opacity-10",children:[i.jsx("div",{className:`h-1.5 w-full bg-gradient-to-r ${v}`}),i.jsxs("div",{className:"p-5",children:[i.jsxs("div",{className:"flex items-center gap-3 mb-3",children:[i.jsx("div",{className:`w-11 h-11 rounded-full bg-gradient-to-br ${v} flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-md`,children:Tp(d.name)}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("p",{className:"font-bold text-gray-900 text-sm leading-tight truncate",children:d.name}),b&&i.jsx("span",{className:`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mt-1 ${b.color}`,children:b.label})]})]}),i.jsx("div",{className:`h-px w-full bg-gradient-to-r ${v} opacity-30 mb-3`}),i.jsx("p",{className:"text-gray-500 text-xs leading-relaxed",children:d.affiliation})]})]},h)})}),u.length===0&&i.jsxs("div",{className:"text-center py-20 text-slate-400",children:[i.jsx("p",{className:"text-5xl mb-4",children:"🔍"}),i.jsx("p",{className:"text-lg font-semibold",children:"No members found"}),i.jsx("p",{className:"text-sm mt-1",children:"Try a different name or affiliation"})]})]})},Mp=()=>i.jsxs(Km,{children:[i.jsx(ep,{}),i.jsxs(Om,{children:[i.jsx(it,{path:"/",element:i.jsx(vp,{})}),i.jsx(it,{path:"/about",element:i.jsx(bp,{})}),i.jsx(it,{path:"/committee-member",element:i.jsx(jp,{})}),i.jsx(it,{path:"/speakers",element:i.jsx(kp,{})}),i.jsx(it,{path:"/registration",element:i.jsx(Sp,{})}),i.jsx(it,{path:"/callforpapers",element:i.jsx(Cp,{})}),i.jsx(it,{path:"/author-guidelines",element:i.jsx(Ep,{})}),i.jsx(it,{path:"/publication-ethics",element:i.jsx(Pp,{})}),i.jsx(it,{path:"/keynotespeakers",element:i.jsx(_p,{})}),i.jsx(it,{path:"/contact",element:i.jsx(Ip,{})}),i.jsx(it,{path:"/technicalprogramcommitte",element:i.jsx(Dp,{})})]}),i.jsx(fp,{})]});Qf.createRoot(document.getElementById("root")).render(i.jsx(Tt.StrictMode,{children:i.jsx(Mp,{})}));
