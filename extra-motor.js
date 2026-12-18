(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.hk(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.v(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.cS(b)
return new t(c,this)}:function(){if(t===null)t=A.cS(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.cS(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
cX(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ct(a){var t,s,r,q,p,o=a[v.dispatchPropertyName]
if(o==null)if($.cV==null){A.hc()
o=a[v.dispatchPropertyName]}if(o!=null){t=o.p
if(!1===t)return o.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return o.i
if(o.e===s)throw A.b(A.dq("Return interceptor for "+A.i(t(a,o))))}r=a.constructor
if(r==null)q=null
else{p=$.cd
if(p==null)p=$.cd=v.getIsolateTag("_$dart_js")
q=r[p]}if(q!=null)return q
q=A.hg(a)
if(q!=null)return q
if(typeof a=="function")return B.y
t=Object.getPrototypeOf(a)
if(t==null)return B.o
if(t===Object.prototype)return B.o
if(typeof r=="function"){p=$.cd
if(p==null)p=$.cd=v.getIsolateTag("_$dart_js")
Object.defineProperty(r,p,{value:B.i,enumerable:false,writable:true,configurable:true})
return B.i}return B.i},
eH(a,b){if(a>4294967295)throw A.b(A.bx(a,0,4294967295,"length",null))
return J.eJ(new Array(a),b)},
eI(a,b){return A.v(new Array(a),b.i("n<0>"))},
eJ(a,b){var t=A.v(a,b.i("n<0>"))
t.$flags=1
return t},
eK(a,b){var t=u.U
return J.et(t.a(a),t.a(b))},
a8(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aw.prototype
return J.bl.prototype}if(typeof a=="string")return J.a_.prototype
if(a==null)return J.ax.prototype
if(typeof a=="boolean")return J.bk.prototype
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.M.prototype
if(typeof a=="symbol")return J.ag.prototype
if(typeof a=="bigint")return J.af.prototype
return a}if(a instanceof A.h)return a
return J.ct(a)},
e1(a){if(typeof a=="string")return J.a_.prototype
if(a==null)return a
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.M.prototype
if(typeof a=="symbol")return J.ag.prototype
if(typeof a=="bigint")return J.af.prototype
return a}if(a instanceof A.h)return a
return J.ct(a)},
bJ(a){if(a==null)return a
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.M.prototype
if(typeof a=="symbol")return J.ag.prototype
if(typeof a=="bigint")return J.af.prototype
return a}if(a instanceof A.h)return a
return J.ct(a)},
h8(a){if(typeof a=="number")return J.ae.prototype
if(typeof a=="string")return J.a_.prototype
if(a==null)return a
if(!(a instanceof A.h))return J.ak.prototype
return a},
h9(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.M.prototype
if(typeof a=="symbol")return J.ag.prototype
if(typeof a=="bigint")return J.af.prototype
return a}if(a instanceof A.h)return a
return J.ct(a)},
eq(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.a8(a).E(a,b)},
d2(a,b){return J.bJ(a).l(a,b)},
er(a,b){return J.bJ(a).ag(a,b)},
es(a){return J.h9(a).ah(a)},
et(a,b){return J.h8(a).t(a,b)},
eu(a,b){return J.bJ(a).I(a,b)},
b4(a){return J.a8(a).gn(a)},
ev(a){return J.bJ(a).gam(a)},
b5(a){return J.bJ(a).gq(a)},
cz(a){return J.e1(a).gj(a)},
ew(a){return J.a8(a).gB(a)},
aq(a){return J.a8(a).h(a)},
bi:function bi(){},
bk:function bk(){},
ax:function ax(){},
az:function az(){},
U:function U(){},
bu:function bu(){},
ak:function ak(){},
M:function M(){},
af:function af(){},
ag:function ag(){},
n:function n(a){this.$ti=a},
bj:function bj(){},
bS:function bS(a){this.$ti=a},
Z:function Z(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ae:function ae(){},
aw:function aw(){},
bl:function bl(){},
a_:function a_(){}},A={cB:function cB(){},
dn(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
eX(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
cW(a){var t,s
for(t=$.C.length,s=0;s<t;++s)if(a===$.C[s])return!0
return!1},
eP(a,b,c,d){if(u.O.b(a))return new A.au(a,b,c.i("@<0>").H(d).i("au<1,2>"))
return new A.a1(a,b,c.i("@<0>").H(d).i("a1<1,2>"))},
eF(){return new A.bz("No element")},
aB:function aB(a){this.a=a},
c3:function c3(){},
j:function j(){},
P:function P(){},
a0:function a0(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a1:function a1(a,b,c){this.a=a
this.b=b
this.$ti=c},
au:function au(a,b,c){this.a=a
this.b=b
this.$ti=c},
aG:function aG(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
ac:function ac(){},
aN:function aN(a,b){this.a=a
this.$ti=b},
eE(a,b,c){var t,s,r,q,p,o,n,m=A.r(a),l=A.cD(new A.H(a,m.i("H<1>")),!0,b),k=l.length,j=0
for(;;){if(!(j<k)){t=!0
break}s=l[j]
if(typeof s!="string"||"__proto__"===s){t=!1
break}++j}if(t){r={}
for(q=0,j=0;j<l.length;l.length===k||(0,A.bK)(l),++j,q=p){s=l[j]
c.a(a.u(0,s))
p=q+1
r[s]=q}o=A.cD(new A.O(a,m.i("O<2>")),!0,c)
n=new A.at(r,o,b.i("@<0>").H(c).i("at<1,2>"))
n.$keys=l
return n}return new A.as(A.eN(a,b,c),b.i("@<0>").H(c).i("as<1,2>"))},
e8(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
hO(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.p.b(a)},
i(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.aq(a)
return t},
bv(a){var t,s=$.dj
if(s==null)s=$.dj=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
eR(a,b){var t,s,r,q,p,o=null,n=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(n==null)return o
if(3>=n.length)return A.a(n,3)
t=n[3]
if(b<2||b>36)throw A.b(A.bx(b,2,36,"radix",o))
if(b===10&&t!=null)return parseInt(a,10)
if(b<10||t==null){s=b<=10?47+b:86+b
r=n[1]
for(q=r.length,p=0;p<q;++p)if((r.charCodeAt(p)|32)>s)return o}return parseInt(a,b)},
bw(a){var t,s,r,q
if(a instanceof A.h)return A.B(A.ao(a),null)
t=J.a8(a)
if(t===B.x||t===B.z||u.o.b(a)){s=B.j(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.B(A.ao(a),null)},
eS(a){var t,s,r
if(typeof a=="number"||A.cQ(a))return J.aq(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.S)return a.h(0)
t=$.ep()
for(s=0;s<1;++s){r=t[s].aR(a)
if(r!=null)return r}return"Instance of '"+A.bw(a)+"'"},
o(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.a.M(t,10)|55296)>>>0,t&1023|56320)}throw A.b(A.bx(a,0,1114111,null,null))},
a(a,b){if(a==null)J.cz(a)
throw A.b(A.e_(a,b))},
e_(a,b){var t,s="index"
if(!A.dS(b))return new A.R(!0,b,s,null)
t=J.cz(a)
if(b<0||b>=t)return A.da(b,t,a,s)
return new A.aM(null,null,!0,b,s,"Value not in range")},
dY(a){return new A.R(!0,a,null,null)},
b(a){return A.q(a,new Error())},
q(a,b){var t
if(a==null)a=new A.aQ()
b.dartException=a
t=A.hl
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
hl(){return J.aq(this.dartException)},
D(a,b){throw A.q(a,b==null?new Error():b)},
m(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.D(A.fz(a,b,c),t)},
fz(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.aS("'"+t+"': Cannot "+p+" "+m+l+o)},
bK(a){throw A.b(A.T(a))},
Q(a){var t,s,r,q,p,o
a=A.hj(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.v([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.c5(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
c6(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
dp(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
cC(a,b){var t=b==null,s=t?null:b.method
return new A.bn(a,s,t?null:b.receiver)},
cY(a){if(a==null)return new A.c1(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.aa(a,a.dartException)
return A.h2(a)},
aa(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
h2(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.a.M(s,16)&8191)===10)switch(r){case 438:return A.aa(a,A.cC(A.i(t)+" (Error "+r+")",null))
case 445:case 5007:A.i(t)
return A.aa(a,new A.aL())}}if(a instanceof TypeError){q=$.eb()
p=$.ec()
o=$.ed()
n=$.ee()
m=$.eh()
l=$.ei()
k=$.eg()
$.ef()
j=$.ek()
i=$.ej()
h=q.D(t)
if(h!=null)return A.aa(a,A.cC(A.u(t),h))
else{h=p.D(t)
if(h!=null){h.method="call"
return A.aa(a,A.cC(A.u(t),h))}else if(o.D(t)!=null||n.D(t)!=null||m.D(t)!=null||l.D(t)!=null||k.D(t)!=null||n.D(t)!=null||j.D(t)!=null||i.D(t)!=null){A.u(t)
return A.aa(a,new A.aL())}}return A.aa(a,new A.bD(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.aP()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.aa(a,new A.R(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.aP()
return a},
e5(a){if(a==null)return J.b4(a)
if(typeof a=="object")return A.bv(a)
return J.b4(a)},
h7(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.v(0,a[t],a[s])}return b},
fI(a,b,c,d,e,f){u.Z.a(a)
switch(A.b3(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.b(new A.cc("Unsupported number of arguments for wrapped closure"))},
h3(a,b){var t=a.$identity
if(!!t)return t
t=A.h4(a,b)
a.$identity=t
return t},
h4(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.fI)},
eD(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.bA().constructor.prototype):Object.create(new A.ab(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.d7(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.ez(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.d7(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
ez(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.b("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.ex)}throw A.b("Error in functionType of tearoff")},
eA(a,b,c,d){var t=A.d6
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
d7(a,b,c,d){if(c)return A.eC(a,b,d)
return A.eA(b.length,d,a,b)},
eB(a,b,c,d){var t=A.d6,s=A.ey
switch(b?-1:a){case 0:throw A.b(new A.by("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
eC(a,b,c){var t,s
if($.d4==null)$.d4=A.d3("interceptor")
if($.d5==null)$.d5=A.d3("receiver")
t=b.length
s=A.eB(t,c,a,b)
return s},
cS(a){return A.eD(a)},
ex(a,b){return A.ck(v.typeUniverse,A.ao(a.a),b)},
d6(a){return a.a},
ey(a){return a.b},
d3(a){var t,s,r,q=new A.ab("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.b(A.b6("Field name "+a+" not found."))},
e2(a){return v.getIsolateTag(a)},
hN(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
hg(a){var t,s,r,q,p,o=A.u($.e4.$1(a)),n=$.cs[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.cx[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.dO($.dX.$2(a,o))
if(r!=null){n=$.cs[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.cx[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.cy(t)
$.cs[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.cx[o]=t
return t}if(q==="-"){p=A.cy(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.e6(a,t)
if(q==="*")throw A.b(A.dq(o))
if(v.leafTags[o]===true){p=A.cy(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.e6(a,t)},
e6(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.cX(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
cy(a){return J.cX(a,!1,null,!!a.$iay)},
hi(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.cy(t)
else return J.cX(t,c,null,null)},
hc(){if(!0===$.cV)return
$.cV=!0
A.hd()},
hd(){var t,s,r,q,p,o,n,m
$.cs=Object.create(null)
$.cx=Object.create(null)
A.hb()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.e7.$1(p)
if(o!=null){n=A.hi(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
hb(){var t,s,r,q,p,o,n=B.p()
n=A.an(B.q,A.an(B.r,A.an(B.k,A.an(B.k,A.an(B.t,A.an(B.u,A.an(B.v(B.j),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.e4=new A.cu(q)
$.dX=new A.cv(p)
$.e7=new A.cw(o)},
an(a,b){return a(b)||b},
h6(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
eL(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.b(A.cA("Illegal RegExp pattern ("+String(p)+")",a))},
hj(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
as:function as(a,b){this.a=a
this.$ti=b},
ar:function ar(){},
at:function at(a,b,c){this.a=a
this.b=b
this.$ti=c},
aV:function aV(a,b){this.a=a
this.$ti=b},
aW:function aW(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aO:function aO(){},
c5:function c5(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aL:function aL(){},
bn:function bn(a,b,c){this.a=a
this.b=b
this.c=c},
bD:function bD(a){this.a=a},
c1:function c1(a){this.a=a},
S:function S(){},
ba:function ba(){},
bB:function bB(){},
bA:function bA(){},
ab:function ab(a,b){this.a=a
this.b=b},
by:function by(a){this.a=a},
N:function N(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bW:function bW(a,b){this.a=a
this.b=b
this.c=null},
H:function H(a,b){this.a=a
this.$ti=b},
aE:function aE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
O:function O(a,b){this.a=a
this.$ti=b},
aF:function aF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aC:function aC(a,b){this.a=a
this.$ti=b},
aD:function aD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cu:function cu(a){this.a=a},
cv:function cv(a){this.a=a},
cw:function cw(a){this.a=a},
bm:function bm(a,b){this.a=a
this.b=b
this.d=null},
ch:function ch(a){this.b=a},
hk(a){throw A.q(new A.aB("Field '"+a+"' has been assigned during initialization."),new Error())},
cb(a){var t=new A.ca(a)
return t.b=t},
ca:function ca(a){this.a=a
this.b=null},
fx(a){return a},
eQ(a,b,c){var t=new DataView(a,b)
return t},
a2:function a2(){},
aI:function aI(){},
cl:function cl(a){this.a=a},
br:function br(){},
ai:function ai(){},
aH:function aH(){},
bs:function bs(){},
aJ:function aJ(){},
aX:function aX(){},
aY:function aY(){},
cF(a,b){var t=b.c
return t==null?b.c=A.b0(a,"d9",[b.x]):t},
dl(a){var t=a.w
if(t===6||t===7)return A.dl(a.x)
return t===11||t===12},
eV(a){return a.as},
cU(a){return A.cj(v.typeUniverse,a,!1)},
a5(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.a5(a0,t,a2,a3)
if(s===t)return a1
return A.dH(a0,s,!0)
case 7:t=a1.x
s=A.a5(a0,t,a2,a3)
if(s===t)return a1
return A.dG(a0,s,!0)
case 8:r=a1.y
q=A.am(a0,r,a2,a3)
if(q===r)return a1
return A.b0(a0,a1.x,q)
case 9:p=a1.x
o=A.a5(a0,p,a2,a3)
n=a1.y
m=A.am(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.cN(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.am(a0,k,a2,a3)
if(j===k)return a1
return A.dI(a0,l,j)
case 11:i=a1.x
h=A.a5(a0,i,a2,a3)
g=a1.y
f=A.fZ(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.dF(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.am(a0,e,a2,a3)
p=a1.x
o=A.a5(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.cO(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.b(A.b8("Attempted to substitute unexpected RTI kind "+a))}},
am(a,b,c,d){var t,s,r,q,p=b.length,o=A.cm(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.a5(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
h_(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.cm(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.a5(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
fZ(a,b,c,d){var t,s=b.a,r=A.am(a,s,c,d),q=b.b,p=A.am(a,q,c,d),o=b.c,n=A.h_(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.bG()
t.a=r
t.b=p
t.c=n
return t},
v(a,b){a[v.arrayRti]=b
return a},
dZ(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.ha(t)
return a.$S()}return null},
he(a,b){var t
if(A.dl(b))if(a instanceof A.S){t=A.dZ(a)
if(t!=null)return t}return A.ao(a)},
ao(a){if(a instanceof A.h)return A.r(a)
if(Array.isArray(a))return A.a4(a)
return A.cP(J.a8(a))},
a4(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
r(a){var t=a.$ti
return t!=null?t:A.cP(a)},
cP(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.fG(a,t)},
fG(a,b){var t=a instanceof A.S?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.fl(v.typeUniverse,t.name)
b.$ccache=s
return s},
ha(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.cj(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
e3(a){return A.a7(A.r(a))},
fY(a){var t=a instanceof A.S?A.dZ(a):null
if(t!=null)return t
if(u.R.b(a))return J.ew(a).a
if(Array.isArray(a))return A.a4(a)
return A.ao(a)},
a7(a){var t=a.r
return t==null?a.r=new A.ci(a):t},
bL(a){return A.a7(A.cj(v.typeUniverse,a,!1))},
fF(a){var t=this
t.b=A.fX(t)
return t.b(a)},
fX(a){var t,s,r,q,p
if(a===u.K)return A.fO
if(A.a9(a))return A.fS
t=a.w
if(t===6)return A.fD
if(t===1)return A.dU
if(t===7)return A.fJ
s=A.fW(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.a9)){a.f="$i"+r
if(r==="I")return A.fM
if(a===u.m)return A.fL
return A.fR}}else if(t===10){q=A.h6(a.x,a.y)
p=q==null?A.dU:q
return p==null?A.dN(p):p}return A.fB},
fW(a){if(a.w===8){if(a===u.S)return A.dS
if(a===u.i||a===u.H)return A.fN
if(a===u.N)return A.fQ
if(a===u.y)return A.cQ}return null},
fE(a){var t=this,s=A.fA
if(A.a9(t))s=A.fu
else if(t===u.K)s=A.dN
else if(A.ap(t)){s=A.fC
if(t===u.w)s=A.fr
else if(t===u.v)s=A.dO
else if(t===u.u)s=A.fo
else if(t===u.n)s=A.dM
else if(t===u.I)s=A.fq
else if(t===u.A)s=A.ft}else if(t===u.S)s=A.b3
else if(t===u.N)s=A.u
else if(t===u.y)s=A.fn
else if(t===u.H)s=A.dL
else if(t===u.i)s=A.fp
else if(t===u.m)s=A.fs
t.a=s
return t.a(a)},
fB(a){var t=this
if(a==null)return A.ap(t)
return A.hf(v.typeUniverse,A.he(a,t),t)},
fD(a){if(a==null)return!0
return this.x.b(a)},
fR(a){var t,s=this
if(a==null)return A.ap(s)
t=s.f
if(a instanceof A.h)return!!a[t]
return!!J.a8(a)[t]},
fM(a){var t,s=this
if(a==null)return A.ap(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.h)return!!a[t]
return!!J.a8(a)[t]},
fL(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.h)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
dT(a){if(typeof a=="object"){if(a instanceof A.h)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
fA(a){var t=this
if(a==null){if(A.ap(t))return a}else if(t.b(a))return a
throw A.q(A.dP(a,t),new Error())},
fC(a){var t=this
if(a==null||t.b(a))return a
throw A.q(A.dP(a,t),new Error())},
dP(a,b){return new A.aZ("TypeError: "+A.dz(a,A.B(b,null)))},
dz(a,b){return A.bf(a)+": type '"+A.B(A.fY(a),null)+"' is not a subtype of type '"+b+"'"},
F(a,b){return new A.aZ("TypeError: "+A.dz(a,b))},
fJ(a){var t=this
return t.x.b(a)||A.cF(v.typeUniverse,t).b(a)},
fO(a){return a!=null},
dN(a){if(a!=null)return a
throw A.q(A.F(a,"Object"),new Error())},
fS(a){return!0},
fu(a){return a},
dU(a){return!1},
cQ(a){return!0===a||!1===a},
fn(a){if(!0===a)return!0
if(!1===a)return!1
throw A.q(A.F(a,"bool"),new Error())},
fo(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.q(A.F(a,"bool?"),new Error())},
fp(a){if(typeof a=="number")return a
throw A.q(A.F(a,"double"),new Error())},
fq(a){if(typeof a=="number")return a
if(a==null)return a
throw A.q(A.F(a,"double?"),new Error())},
dS(a){return typeof a=="number"&&Math.floor(a)===a},
b3(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.q(A.F(a,"int"),new Error())},
fr(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.q(A.F(a,"int?"),new Error())},
fN(a){return typeof a=="number"},
dL(a){if(typeof a=="number")return a
throw A.q(A.F(a,"num"),new Error())},
dM(a){if(typeof a=="number")return a
if(a==null)return a
throw A.q(A.F(a,"num?"),new Error())},
fQ(a){return typeof a=="string"},
u(a){if(typeof a=="string")return a
throw A.q(A.F(a,"String"),new Error())},
dO(a){if(typeof a=="string")return a
if(a==null)return a
throw A.q(A.F(a,"String?"),new Error())},
fs(a){if(A.dT(a))return a
throw A.q(A.F(a,"JSObject"),new Error())},
ft(a){if(a==null)return a
if(A.dT(a))return a
throw A.q(A.F(a,"JSObject?"),new Error())},
dV(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.B(a[r],b)
return t},
fV(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.dV(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.B(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
dQ(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.v([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.b.l(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.a(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.B(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.B(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.B(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.B(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.B(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
B(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.B(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.B(a.x,b)+">"
if(m===8){q=A.h1(a.x)
p=a.y
return p.length>0?q+("<"+A.dV(p,b)+">"):q}if(m===10)return A.fV(a,b)
if(m===11)return A.dQ(a,b,null)
if(m===12)return A.dQ(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
h1(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
fm(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
fl(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.cj(a,b,!1)
else if(typeof n=="number"){t=n
s=A.b1(a,5,"#")
r=A.cm(t)
for(q=0;q<t;++q)r[q]=s
p=A.b0(a,b,r)
o[b]=p
return p}else return n},
fj(a,b){return A.dJ(a.tR,b)},
fi(a,b){return A.dJ(a.eT,b)},
cj(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.dD(A.dB(a,null,b,!1))
s.set(b,t)
return t},
ck(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.dD(A.dB(a,b,c,!0))
r.set(c,s)
return s},
fk(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.cN(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
X(a,b){b.a=A.fE
b.b=A.fF
return b},
b1(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.K(null,null)
t.w=b
t.as=c
s=A.X(a,t)
a.eC.set(c,s)
return s},
dH(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.fg(a,b,s,c)
a.eC.set(s,t)
return t},
fg(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.a9(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.ap(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.K(null,null)
r.w=6
r.x=b
r.as=c
return A.X(a,r)},
dG(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.fe(a,b,s,c)
a.eC.set(s,t)
return t},
fe(a,b,c,d){var t,s
if(d){t=b.w
if(A.a9(b)||b===u.K)return b
else if(t===1)return A.b0(a,"d9",[b])
else if(b===u.P||b===u.T)return u.Q}s=new A.K(null,null)
s.w=7
s.x=b
s.as=c
return A.X(a,s)},
fh(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.K(null,null)
t.w=13
t.x=b
t.as=r
s=A.X(a,t)
a.eC.set(r,s)
return s},
b_(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
fd(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
b0(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.b_(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.K(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.X(a,s)
a.eC.set(q,r)
return r},
cN(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.b_(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.K(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.X(a,p)
a.eC.set(r,o)
return o},
dI(a,b,c){var t,s,r="+"+(b+"("+A.b_(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.K(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.X(a,t)
a.eC.set(r,s)
return s},
dF(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.b_(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.b_(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.fd(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.K(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.X(a,q)
a.eC.set(s,p)
return p},
cO(a,b,c,d){var t,s=b.as+("<"+A.b_(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.ff(a,b,c,s,d)
a.eC.set(s,t)
return t},
ff(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.cm(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.a5(a,b,s,0)
n=A.am(a,c,s,0)
return A.cO(a,o,n,c!==n)}}m=new A.K(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.X(a,m)},
dB(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
dD(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.f8(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.dC(a,s,m,l,!1)
else if(r===46)s=A.dC(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.a3(a.u,a.e,l.pop()))
break
case 94:l.push(A.fh(a.u,l.pop()))
break
case 35:l.push(A.b1(a.u,5,"#"))
break
case 64:l.push(A.b1(a.u,2,"@"))
break
case 126:l.push(A.b1(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.fa(a,l)
break
case 38:A.f9(a,l)
break
case 63:q=a.u
l.push(A.dH(q,A.a3(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.dG(q,A.a3(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.f7(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.dE(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.fc(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.a3(a.u,a.e,n)},
f8(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
dC(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.fm(t,p.x)[q]
if(o==null)A.D('No "'+q+'" in "'+A.eV(p)+'"')
d.push(A.ck(t,p,o))}else d.push(q)
return n},
fa(a,b){var t,s=a.u,r=A.dA(a,b),q=b.pop()
if(typeof q=="string")b.push(A.b0(s,q,r))
else{t=A.a3(s,a.e,q)
switch(t.w){case 11:b.push(A.cO(s,t,r,a.n))
break
default:b.push(A.cN(s,t,r))
break}}},
f7(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.dA(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.a3(q,a.e,p)
r=new A.bG()
r.a=t
r.b=o
r.c=n
b.push(A.dF(q,s,r))
return
case-4:b.push(A.dI(q,b.pop(),t))
return
default:throw A.b(A.b8("Unexpected state under `()`: "+A.i(p)))}},
f9(a,b){var t=b.pop()
if(0===t){b.push(A.b1(a.u,1,"0&"))
return}if(1===t){b.push(A.b1(a.u,4,"1&"))
return}throw A.b(A.b8("Unexpected extended operation "+A.i(t)))},
dA(a,b){var t=b.splice(a.p)
A.dE(a.u,a.e,t)
a.p=b.pop()
return t},
a3(a,b,c){if(typeof c=="string")return A.b0(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.fb(a,b,c)}else return c},
dE(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.a3(a,b,c[t])},
fc(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.a3(a,b,c[t])},
fb(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.b(A.b8("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.b(A.b8("Bad index "+c+" for "+b.h(0)))},
hf(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.l(a,b,null,c,null)
s.set(c,t)}return t},
l(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.a9(d))return!0
t=b.w
if(t===4)return!0
if(A.a9(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.l(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.l(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.l(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.l(a,b.x,c,d,e))return!1
return A.l(a,A.cF(a,b),c,d,e)}if(t===6)return A.l(a,q,c,d,e)&&A.l(a,b.x,c,d,e)
if(r===7){if(A.l(a,b,c,d.x,e))return!0
return A.l(a,b,c,A.cF(a,d),e)}if(r===6)return A.l(a,b,c,q,e)||A.l(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.L)return!0
if(r===12){if(b===u.g)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.l(a,k,c,j,e)||!A.l(a,j,e,k,c))return!1}return A.dR(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.dR(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.fK(a,b,c,d,e)}if(p&&r===10)return A.fP(a,b,c,d,e)
return!1},
dR(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.l(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.l(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.l(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.l(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.l(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
fK(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.ck(a,b,s[p])
return A.dK(a,q,null,c,d.y,e)}return A.dK(a,b.y,null,c,d.y,e)},
dK(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.l(a,b[t],d,e[t],f))return!1
return!0},
fP(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.l(a,s[t],c,r[t],e))return!1
return!0},
ap(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.a9(a))if(t!==6)s=t===7&&A.ap(a.x)
return s},
a9(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
dJ(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
cm(a){return a>0?new Array(a):v.typeUniverse.sEA},
K:function K(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
bG:function bG(){this.c=this.b=this.a=null},
ci:function ci(a){this.a=a},
bF:function bF(){},
aZ:function aZ(a){this.a=a},
eM(a,b){return new A.N(a.i("@<0>").H(b).i("N<1,2>"))},
dg(a,b,c){return b.i("@<0>").H(c).i("df<1,2>").a(A.h7(a,new A.N(b.i("@<0>").H(c).i("N<1,2>"))))},
bq(a,b){return new A.N(a.i("@<0>").H(b).i("N<1,2>"))},
eN(a,b,c){var t=A.eM(b,c)
a.F(0,new A.bX(t,b,c))
return t},
bY(a){var t,s
if(A.cW(a))return"{...}"
t=new A.aj("")
try{s={}
B.b.l($.C,a)
t.a+="{"
s.a=!0
a.F(0,new A.bZ(s,t))
t.a+="}"}finally{if(0>=$.C.length)return A.a($.C,-1)
$.C.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
bX:function bX(a,b,c){this.a=a
this.b=b
this.c=c},
L:function L(){},
z:function z(){},
bZ:function bZ(a,b){this.a=a
this.b=b},
b2:function b2(){},
ah:function ah(){},
aR:function aR(){},
al:function al(){},
fU(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.cY(s)
r=A.cA(String(t),null)
throw A.b(r)}r=A.cp(q)
return r},
cp(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.bH(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.cp(a[t])
return a},
de(a,b,c){return new A.aA(a,b)},
fy(a){return a.aX()},
f5(a,b){return new A.ce(a,[],A.h5())},
f6(a,b,c){var t,s=new A.aj(""),r=A.f5(s,b)
r.W(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
bH:function bH(a,b){this.a=a
this.b=b
this.c=null},
bI:function bI(a){this.a=a},
bb:function bb(){},
bd:function bd(){},
aA:function aA(a,b){this.a=a
this.b=b},
bo:function bo(a,b){this.a=a
this.b=b},
bT:function bT(){},
bV:function bV(a){this.b=a},
bU:function bU(a){this.a=a},
cf:function cf(){},
cg:function cg(a,b){this.a=a
this.b=b},
ce:function ce(a,b,c){this.c=a
this.a=b
this.b=c},
f1(a,b){var t,s,r=$.w(),q=a.length,p=4-q%4
if(p===4)p=0
for(t=0,s=0;s<q;++s){t=t*10+a.charCodeAt(s)-48;++p
if(p===4){r=r.G(0,$.d_()).K(0,A.aT(t))
t=0
p=0}}if(b)return r.p(0)
return r},
dr(a){if(48<=a&&a<=57)return a-48
return(a|32)-97+10},
f2(a,b,c){var t,s,r,q,p,o,n,m=a.length,l=m-b,k=B.m.aG(l/4),j=new Uint16Array(k),i=k-1,h=l-i*4
for(t=b,s=0,r=0;r<h;++r,t=q){q=t+1
if(!(t<m))return A.a(a,t)
p=A.dr(a.charCodeAt(t))
if(p>=16)return null
s=s*16+p}o=i-1
if(!(i>=0&&i<k))return A.a(j,i)
j[i]=s
for(;t<m;o=n){for(s=0,r=0;r<4;++r,t=q){q=t+1
if(!(t>=0&&t<m))return A.a(a,t)
p=A.dr(a.charCodeAt(t))
if(p>=16)return null
s=s*16+p}n=o-1
if(!(o>=0&&o<k))return A.a(j,o)
j[o]=s}if(k===1){if(0>=k)return A.a(j,0)
m=j[0]===0}else m=!1
if(m)return $.w()
m=A.t(k,j)
return new A.k(m===0?!1:c,j,m)},
f4(a,b){var t,s,r,q,p,o
if(a==="")return null
t=$.em().aj(a)
if(t==null)return null
s=t.b
r=s.length
if(1>=r)return A.a(s,1)
q=s[1]==="-"
if(4>=r)return A.a(s,4)
p=s[4]
o=s[3]
if(5>=r)return A.a(s,5)
if(p!=null)return A.f1(p,q)
if(o!=null)return A.f2(o,2,q)
return null},
t(a,b){var t,s=b.length
for(;;){if(a>0){t=a-1
if(!(t<s))return A.a(b,t)
t=b[t]===0}else t=!1
if(!t)break;--a}return a},
cL(a,b,c,d){var t,s,r,q=new Uint16Array(d),p=c-b
for(t=a.length,s=0;s<p;++s){r=b+s
if(!(r>=0&&r<t))return A.a(a,r)
r=a[r]
if(!(s<d))return A.a(q,s)
q[s]=r}return q},
W(a){var t
if(a===0)return $.w()
if(a===1)return $.Y()
if(a===2)return $.en()
if(Math.abs(a)<4294967296)return A.aT(B.a.V(a))
t=A.eZ(a)
return t},
aT(a){var t,s,r,q,p=a<0
if(p){if(a===-9223372036854776e3){t=new Uint16Array(4)
t[3]=32768
s=A.t(4,t)
return new A.k(s!==0,t,s)}a=-a}if(a<65536){t=new Uint16Array(1)
t[0]=a
s=A.t(1,t)
return new A.k(s===0?!1:p,t,s)}if(a<=4294967295){t=new Uint16Array(2)
t[0]=a&65535
t[1]=B.a.M(a,16)
s=A.t(2,t)
return new A.k(s===0?!1:p,t,s)}s=B.a.C(B.a.gai(a)-1,16)+1
t=new Uint16Array(s)
for(r=0;a!==0;r=q){q=r+1
if(!(r<s))return A.a(t,r)
t[r]=a&65535
a=B.a.C(a,65536)}s=A.t(s,t)
return new A.k(s===0?!1:p,t,s)},
eZ(a){var t,s,r,q,p,o,n,m
if(isNaN(a)||a==1/0||a==-1/0)throw A.b(A.b6("Value must be finite: "+a))
t=a<0
if(t)a=-a
a=Math.floor(a)
if(a===0)return $.w()
s=$.el()
for(r=s.$flags|0,q=0;q<8;++q){r&2&&A.m(s)
if(!(q<8))return A.a(s,q)
s[q]=0}r=J.es(B.C.gaF(s))
r.$flags&2&&A.m(r,13)
r.setFloat64(0,a,!0)
p=(s[7]<<4>>>0)+(s[6]>>>4)-1075
o=new Uint16Array(4)
o[0]=(s[1]<<8>>>0)+s[0]
o[1]=(s[3]<<8>>>0)+s[2]
o[2]=(s[5]<<8>>>0)+s[4]
o[3]=s[6]&15|16
n=new A.k(!1,o,4)
if(p<0)m=n.N(0,-p)
else m=p>0?n.L(0,p):n
if(t)return m.p(0)
return m},
cM(a,b,c,d){var t,s,r,q,p
if(b===0)return 0
if(c===0&&d===a)return b
for(t=b-1,s=a.length,r=d.$flags|0;t>=0;--t){q=t+c
if(!(t<s))return A.a(a,t)
p=a[t]
r&2&&A.m(d)
if(!(q>=0&&q<d.length))return A.a(d,q)
d[q]=p}for(t=c-1;t>=0;--t){r&2&&A.m(d)
if(!(t<d.length))return A.a(d,t)
d[t]=0}return b+c},
dx(a,b,c,d){var t,s,r,q,p,o,n,m=B.a.C(c,16),l=B.a.R(c,16),k=16-l,j=B.a.L(1,k)-1
for(t=b-1,s=a.length,r=d.$flags|0,q=0;t>=0;--t){if(!(t<s))return A.a(a,t)
p=a[t]
o=t+m+1
n=B.a.N(p,k)
r&2&&A.m(d)
if(!(o>=0&&o<d.length))return A.a(d,o)
d[o]=(n|q)>>>0
q=B.a.L((p&j)>>>0,l)}r&2&&A.m(d)
if(!(m>=0&&m<d.length))return A.a(d,m)
d[m]=q},
ds(a,b,c,d){var t,s,r,q=B.a.C(c,16)
if(B.a.R(c,16)===0)return A.cM(a,b,q,d)
t=b+q+1
A.dx(a,b,c,d)
for(s=d.$flags|0,r=q;--r,r>=0;){s&2&&A.m(d)
if(!(r<d.length))return A.a(d,r)
d[r]=0}s=t-1
if(!(s>=0&&s<d.length))return A.a(d,s)
if(d[s]===0)t=s
return t},
f3(a,b,c,d){var t,s,r,q,p,o,n=B.a.C(c,16),m=B.a.R(c,16),l=16-m,k=B.a.L(1,m)-1,j=a.length
if(!(n>=0&&n<j))return A.a(a,n)
t=B.a.N(a[n],m)
s=b-n-1
for(r=d.$flags|0,q=0;q<s;++q){p=q+n+1
if(!(p<j))return A.a(a,p)
o=a[p]
p=B.a.L((o&k)>>>0,l)
r&2&&A.m(d)
if(!(q<d.length))return A.a(d,q)
d[q]=(p|t)>>>0
t=B.a.N(o,m)}r&2&&A.m(d)
if(!(s>=0&&s<d.length))return A.a(d,s)
d[s]=t},
c7(a,b,c,d){var t,s,r,q,p=b-d
if(p===0)for(t=b-1,s=a.length,r=c.length;t>=0;--t){if(!(t<s))return A.a(a,t)
q=a[t]
if(!(t<r))return A.a(c,t)
p=q-c[t]
if(p!==0)return p}return p},
f_(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.a(a,p)
o=a[p]
if(!(p<s))return A.a(c,p)
q+=o+c[p]
r&2&&A.m(e)
if(!(p<e.length))return A.a(e,p)
e[p]=q&65535
q=B.a.M(q,16)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.a(a,p)
q+=a[p]
r&2&&A.m(e)
if(!(p<e.length))return A.a(e,p)
e[p]=q&65535
q=B.a.M(q,16)}r&2&&A.m(e)
if(!(b>=0&&b<e.length))return A.a(e,b)
e[b]=q},
bE(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.a(a,p)
o=a[p]
if(!(p<s))return A.a(c,p)
q+=o-c[p]
r&2&&A.m(e)
if(!(p<e.length))return A.a(e,p)
e[p]=q&65535
q=0-(B.a.M(q,16)&1)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.a(a,p)
q+=a[p]
r&2&&A.m(e)
if(!(p<e.length))return A.a(e,p)
e[p]=q&65535
q=0-(B.a.M(q,16)&1)}},
dy(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l
if(a===0)return
for(t=b.length,s=d.length,r=d.$flags|0,q=0;--f,f>=0;e=m,c=p){p=c+1
if(!(c<t))return A.a(b,c)
o=b[c]
if(!(e>=0&&e<s))return A.a(d,e)
n=a*o+d[e]+q
m=e+1
r&2&&A.m(d)
d[e]=n&65535
q=B.a.C(n,65536)}for(;q!==0;e=m){if(!(e>=0&&e<s))return A.a(d,e)
l=d[e]+q
m=e+1
r&2&&A.m(d)
d[e]=l&65535
q=B.a.C(l,65536)}},
f0(a,b,c){var t,s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
t=b[c]
if(t===a)return 65535
s=c-1
if(!(s>=0&&s<q))return A.a(b,s)
r=B.a.Y((t<<16|b[s])>>>0,a)
if(r>65535)return 65535
return r},
eO(a,b,c,d){var t,s=c?J.eI(a,d):J.eH(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
cD(a,b,c){var t,s=A.v([],c.i("n<0>"))
for(t=J.b5(a);t.k();)B.b.l(s,c.a(t.gm()))
if(b)return s
s.$flags=1
return s},
dh(a,b){var t,s
if(Array.isArray(a))return A.v(a.slice(0),b.i("n<0>"))
t=A.v([],b.i("n<0>"))
for(s=J.b5(a);s.k();)B.b.l(t,s.gm())
return t},
dk(a,b){return new A.bm(a,A.eL(a,!1,b,!1,!1,""))},
dm(a,b,c){var t=J.b5(b)
if(!t.k())return a
if(c.length===0){do a+=A.i(t.gm())
while(t.k())}else{a+=A.i(t.gm())
while(t.k())a=a+c+A.i(t.gm())}return a},
bf(a){if(typeof a=="number"||A.cQ(a)||a==null)return J.aq(a)
if(typeof a=="string")return JSON.stringify(a)
return A.eS(a)},
b8(a){return new A.b7(a)},
b6(a){return new A.R(!1,null,null,a)},
bx(a,b,c,d,e){return new A.aM(b,c,!0,a,d,"Invalid value")},
eT(a,b,c){if(0>a||a>c)throw A.b(A.bx(a,0,c,"start",null))
if(a>b||b>c)throw A.b(A.bx(b,a,c,"end",null))
return b},
da(a,b,c,d){return new A.bg(b,!0,a,d,"Index out of range")},
cH(a){return new A.aS(a)},
dq(a){return new A.bC(a)},
T(a){return new A.bc(a)},
cA(a,b){return new A.av(a,b)},
eG(a,b,c){var t,s
if(A.cW(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.v([],u.s)
B.b.l($.C,a)
try{A.fT(a,t)}finally{if(0>=$.C.length)return A.a($.C,-1)
$.C.pop()}s=A.dm(b,u.V.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
dd(a,b,c){var t,s
if(A.cW(a))return b+"..."+c
t=new A.aj(b)
B.b.l($.C,a)
try{s=t
s.a=A.dm(s.a,a,", ")}finally{if(0>=$.C.length)return A.a($.C,-1)
$.C.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
fT(a,b){var t,s,r,q,p,o,n,m=a.gq(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.i(m.gm())
B.b.l(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.k()){if(k<=4){B.b.l(b,A.i(q))
return}s=A.i(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.k();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.b.l(b,"...")
return}}r=A.i(q)
s=A.i(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.b.l(b,n)
B.b.l(b,r)
B.b.l(b,s)},
di(a,b){var t=J.b4(a)
b=J.b4(b)
b=A.eX(A.dn(A.dn($.eo(),t),b))
return b},
k:function k(a,b,c){this.a=a
this.b=b
this.c=c},
c8:function c8(){},
c9:function c9(){},
f:function f(){},
b7:function b7(a){this.a=a},
aQ:function aQ(){},
R:function R(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aM:function aM(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
bg:function bg(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
aS:function aS(a){this.a=a},
bC:function bC(a){this.a=a},
bz:function bz(a){this.a=a},
bc:function bc(a){this.a=a},
bt:function bt(){},
aP:function aP(){},
cc:function cc(a){this.a=a},
av:function av(a,b){this.a=a
this.b=b},
bh:function bh(){},
d:function d(){},
V:function V(a,b,c){this.a=a
this.b=b
this.$ti=c},
aK:function aK(){},
h:function h(){},
aj:function aj(a){this.a=a},
dW(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(b.a===0)throw A.b(B.n)
A.cr(a)
t=A.r(b).i("H<1>")
s=A.dh(new A.H(b,t),t.i("d.E"))
B.b.au(s)
r=$.w()
for(t=s.length,q=0;q<s.length;s.length===t||(0,A.bK)(s),++q){p=s[q]
if(p.length===0)A.D(A.d8("participant"))
o=b.u(0,p)
o.toString
if(o<0)throw A.b(A.dc(p,o))
if(o>9007199254740991)throw A.b(B.d)
r=r.K(0,A.W(o))}n=$.w()
t=r.t(0,n)
if(t===0)throw A.b(A.dc(B.b.gaM(s),0))
m=A.W(a)
if(m.a)m=m.p(0)
t=u.N
o=u.t
l=A.bq(t,o)
k=A.bq(t,o)
for(o=s.length,j=r.c===0,q=0;q<s.length;s.length===o||(0,A.bK)(s),++q){p=s[q]
i=b.u(0,p)
i.toString
h=m.G(0,A.W(i))
if(j)A.D(B.e)
g=h.a0(r)
l.v(0,p,g)
k.v(0,p,h.O(0,g.G(0,r)))
n=n.K(0,g)}f=A.cR(m.O(0,n))
o=A.dh(s,t)
B.b.a8(o,new A.cq(k))
for(e=0;e<f;++e){if(!(e<o.length))return A.a(o,e)
p=o[e]
j=l.u(0,p)
j.toString
l.v(0,p,j.K(0,$.Y()))}d=a<0
t=A.bq(t,u.S)
for(o=s.length,q=0;q<s.length;s.length===o||(0,A.bK)(s),++q){p=s[q]
if(d)j=l.u(0,p).p(0)
else{j=l.u(0,p)
j.toString}i=$.d1()
if(j.t(0,i)>0||j.t(0,i.p(0))<0)A.D(B.d)
t.v(0,p,j.V(0))}return t},
cq:function cq(a){this.a=a},
be:function be(){},
db(a,b){return new A.bQ('Invalid amount "'+a+'": '+b)},
d8(a){return new A.bO("Empty "+a+" id")},
dc(a,b){return new A.bR("Invalid weight "+b+' for participant "'+a+'"')},
bp:function bp(){},
bQ:function bQ(a){this.a=a},
bM:function bM(a){this.a=a},
c_:function c_(a){this.a=a},
bO:function bO(a){this.a=a},
c0:function c0(a){this.a=a},
bN:function bN(a){this.a=a},
bR:function bR(a){this.a=a},
cE(a,b){var t,s,r,q,p,o=$.ea().aj(a)
if(o==null)throw A.b(A.db(a,"expected [+-]digits[.digits]"))
t=o.b
if(3>=t.length)return A.a(t,3)
s=t[3]
if(s==null)s=""
if(s.length>2)throw A.b(A.db(a,"EUR allows 2 decimals"))
r=t[2]
r.toString
q=r+B.c.aQ(s,2,"0")
p=A.f4(q,null)
if(p==null)A.D(A.cA("Could not parse BigInt",q))
if(1>=t.length)return A.a(t,1)
return new A.A(A.cr(A.cR(t[1]==="-"?p.p(0):p)),b)},
A:function A(a,b){this.a=a
this.b=b},
h0(a,b){var t,s,r,q,p,o=u.z
o=A.bq(o,o)
for(t=new A.aC(b,A.r(b).i("aC<1,2>")).gq(0),s=a.b;t.k();){r=t.d
q=r.a
p=r.b
if(p>9007199254740991||p<-9007199254740991)A.D(B.d)
o.v(0,q,new A.A(p,s))}return A.eE(o,u.N,u.B)},
c4:function c4(){},
bP:function bP(a){this.a=a},
hh(){if(typeof A.cT()=="function")A.D(A.b6("Attempting to rewrap a JS function."))
var t=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.fw,A.cT())
t[$.cZ()]=A.cT()
v.G.parigoExtra=t},
fv(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="null"
A.u(a)
A.u(b)
try{j={}
t=B.l.aI(b,null)
if(!u.j.b(t)||t.length!==3||J.er(t,new A.cn()))return d
i=t
if(0>=i.length)return A.a(i,0)
i=A.u(i[0])
if(B.c.X(i,"-"))A.D(B.h)
s=A.cE(i,B.f)
i=t
if(1>=i.length)return A.a(i,1)
i=A.u(i[1])
if(B.c.X(i,"-"))A.D(B.h)
r=A.cE(i,B.f)
i=t
if(2>=i.length)return A.a(i,2)
q=A.u(i[2])
j.a=null
p=null
switch(a){case"pareja":n=q
if(B.c.X(n,"-"))A.D(B.h)
h=A.cE(n,B.f)
j.a=h
n=A.dW(h.a,A.dg(["01",s.a,"02",r.a],u.N,u.S))
i=A.r(n).i("O<2>")
p=A.eP(new A.O(n,i),i.i("A(d.E)").a(new A.co(j)),i.i("d.E"),u.B)
break
case"gasolina":o=A.eR(q,10)
if(o==null||o<2||o>12||A.i(o)!==q)return d
i=s
g=u.B.a(r)
i.ad(g)
g=A.cR(A.W(i.a).K(0,A.W(g.a)))
i=i.b
j.a=new A.A(A.cr(g),i)
n=A.v([],u.s)
m=1
for(;;){i=m
if(typeof i!=="number")return i.aW()
if(!(i<=o))break
J.d2(n,B.c.an(J.aq(m),2,"0"))
i=m
if(typeof i!=="number")return i.K()
m=i+1}f=A.cD(n,!1,u.N)
f.$flags=3
p=new A.bP(f).aD(j.a).gap()
break
default:return d}n=j.a.a5()
l=A.v([],u.s)
for(i=J.b5(p);i.k();){k=i.gm()
J.d2(l,k.a5())}n=B.l.aK(A.dg(["total",n,"shares",l],u.N,u.K),null)
return n}catch(e){n=A.cY(e)
if(n instanceof A.av)return d
else if(n instanceof A.bp)return d
else throw e}},
cn:function cn(){},
co:function co(a){this.a=a},
fw(a,b,c,d){u.Z.a(a)
A.b3(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
cr(a){if(a>9007199254740991||a<-9007199254740991)throw A.b(B.d)
return a},
cR(a){var t=$.d1()
if(a.t(0,t)>0||a.t(0,t.p(0))<0)throw A.b(B.d)
return a.V(0)}},B={}
var w=[A,J,B]
var $={}
A.cB.prototype={}
J.bi.prototype={
E(a,b){return a===b},
gn(a){return A.bv(a)},
h(a){return"Instance of '"+A.bw(a)+"'"},
gB(a){return A.a7(A.cP(this))}}
J.bk.prototype={
h(a){return String(a)},
gn(a){return a?519018:218159},
gB(a){return A.a7(u.y)},
$ip:1,
$ia6:1}
J.ax.prototype={
E(a,b){return null==b},
h(a){return"null"},
gn(a){return 0},
$ip:1}
J.az.prototype={$iy:1}
J.U.prototype={
gn(a){return 0},
h(a){return String(a)}}
J.bu.prototype={}
J.ak.prototype={}
J.M.prototype={
h(a){var t=a[$.e9()]
if(t==null)t=a[$.cZ()]
if(t==null)return this.av(a)
return"JavaScript function for "+J.aq(t)},
$iad:1}
J.af.prototype={
gn(a){return 0},
h(a){return String(a)}}
J.ag.prototype={
gn(a){return 0},
h(a){return String(a)}}
J.n.prototype={
l(a,b){A.a4(a).c.a(b)
a.$flags&1&&A.m(a,29)
a.push(b)},
I(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gaM(a){if(a.length>0)return a[0]
throw A.b(A.eF())},
ag(a,b){var t,s
A.a4(a).i("a6(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.b(A.T(a))}return!1},
a8(a,b){var t,s,r,q,p,o=A.a4(a)
o.i("c(1,1)?").a(b)
a.$flags&2&&A.m(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.fH()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.aV()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.h3(b,2))
if(q>0)this.aC(a,q)},
au(a){return this.a8(a,null)},
aC(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
gam(a){return a.length!==0},
h(a){return A.dd(a,"[","]")},
gq(a){return new J.Z(a,a.length,A.a4(a).i("Z<1>"))},
gn(a){return A.bv(a)},
gj(a){return a.length},
v(a,b,c){var t
A.a4(a).c.a(c)
a.$flags&2&&A.m(a)
t=a.length
if(b>=t)throw A.b(A.e_(a,b))
a[b]=c},
$ij:1,
$id:1,
$iI:1}
J.bj.prototype={
aR(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.bw(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.bS.prototype={}
J.Z.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.bK(r)
throw A.b(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iE:1}
J.ae.prototype={
t(a,b){var t
A.dL(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.ga7(b)
if(this.ga7(a)===t)return 0
if(this.ga7(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
ga7(a){return a===0?1/a<0:a<0},
V(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.b(A.cH(""+a+".toInt()"))},
aG(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.b(A.cH(""+a+".ceil()"))},
h(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gn(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
R(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
Y(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.af(a,b)},
C(a,b){return(a|0)===a?a/b|0:this.af(a,b)},
af(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.b(A.cH("Result of truncating division is "+A.i(t)+": "+A.i(a)+" ~/ "+b))},
L(a,b){if(b<0)throw A.b(A.dY(b))
return b>31?0:a<<b>>>0},
N(a,b){var t
if(b<0)throw A.b(A.dY(b))
if(a>0)t=this.ae(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
M(a,b){var t
if(a>0)t=this.ae(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
ae(a,b){return b>31?0:a>>>b},
gB(a){return A.a7(u.H)},
$ix:1,
$iG:1}
J.aw.prototype={
gai(a){var t,s=a<0?-a-1:a,r=s
for(t=32;r>=4294967296;){r=this.C(r,4294967296)
t+=32}return t-Math.clz32(r)},
gB(a){return A.a7(u.S)},
$ip:1,
$ic:1}
J.bl.prototype={
gB(a){return A.a7(u.i)},
$ip:1}
J.a_.prototype={
X(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
S(a,b,c){return a.substring(b,A.eT(b,c,a.length))},
G(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.b(B.w)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
an(a,b,c){var t=b-a.length
if(t<=0)return a
return this.G(c,t)+a},
aQ(a,b,c){var t=b-a.length
if(t<=0)return a
return a+this.G(c,t)},
t(a,b){var t
A.u(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
h(a){return a},
gn(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gB(a){return A.a7(u.N)},
gj(a){return a.length},
$ip:1,
$ix:1,
$ic2:1,
$ie:1}
A.aB.prototype={
h(a){return"LateInitializationError: "+this.a}}
A.c3.prototype={}
A.j.prototype={}
A.P.prototype={
gq(a){var t=this
return new A.a0(t,t.gj(t),A.r(t).i("a0<P.E>"))},
gJ(a){return this.gj(this)===0},
aP(a){var t,s,r=this,q=r.gj(r)
for(t=0,s="";t<q;++t){s+=A.i(r.I(0,t))
if(q!==r.gj(r))throw A.b(A.T(r))}return s.charCodeAt(0)==0?s:s}}
A.a0.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.e1(r),p=q.gj(r)
if(s.b!==p)throw A.b(A.T(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.I(r,t);++s.c
return!0},
$iE:1}
A.a1.prototype={
gq(a){return new A.aG(J.b5(this.a),this.b,A.r(this).i("aG<1,2>"))},
gj(a){return J.cz(this.a)}}
A.au.prototype={$ij:1}
A.aG.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gm())
return!0}t.a=null
return!1},
gm(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iE:1}
A.ac.prototype={}
A.aN.prototype={
gj(a){return this.a.length},
I(a,b){var t=this.a
return J.eu(t,t.length-1-b)}}
A.as.prototype={}
A.ar.prototype={
gJ(a){return this.b.length===0},
h(a){return A.bY(this)},
$iJ:1}
A.at.prototype={
gj(a){return this.b.length},
gaA(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
F(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gaA()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gap(){return new A.aV(this.b,this.$ti.i("aV<2>"))}}
A.aV.prototype={
gj(a){return this.a.length},
gq(a){var t=this.a
return new A.aW(t,t.length,this.$ti.i("aW<1>"))}}
A.aW.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iE:1}
A.aO.prototype={}
A.c5.prototype={
D(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.aL.prototype={
h(a){return"Null check operator used on a null value"}}
A.bn.prototype={
h(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.bD.prototype={
h(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.c1.prototype={
h(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.S.prototype={
h(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.e8(s==null?"unknown":s)+"'"},
$iad:1,
gaU(){return this},
$C:"$1",
$R:1,
$D:null}
A.ba.prototype={$C:"$2",$R:2}
A.bB.prototype={}
A.bA.prototype={
h(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.e8(t)+"'"}}
A.ab.prototype={
E(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.ab))return!1
return this.$_target===b.$_target&&this.a===b.a},
gn(a){return(A.e5(this.a)^A.bv(this.$_target))>>>0},
h(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bw(this.a)+"'")}}
A.by.prototype={
h(a){return"RuntimeError: "+this.a}}
A.N.prototype={
gj(a){return this.a},
gJ(a){return this.a===0},
gP(){return new A.H(this,A.r(this).i("H<1>"))},
aH(a){var t=this.b
if(t==null)return!1
return t[a]!=null},
u(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.aN(b)},
aN(a){var t,s,r=this.d
if(r==null)return null
t=r[this.ak(a)]
s=this.al(t,a)
if(s<0)return null
return t[s].b},
v(a,b,c){var t,s,r=this,q=A.r(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.a9(t==null?r.b=r.a3():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.a9(s==null?r.c=r.a3():s,b,c)}else r.aO(b,c)},
aO(a,b){var t,s,r,q,p=this,o=A.r(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.a3()
s=p.ak(a)
r=t[s]
if(r==null)t[s]=[p.a4(a,b)]
else{q=p.al(r,a)
if(q>=0)r[q].b=b
else r.push(p.a4(a,b))}},
F(a,b){var t,s,r=this
A.r(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.b(A.T(r))
t=t.c}},
a9(a,b,c){var t,s=A.r(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.a4(b,c)
else t.b=c},
a4(a,b){var t=this,s=A.r(t),r=new A.bW(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
ak(a){return J.b4(a)&1073741823},
al(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.eq(a[s].a,b))return s
return-1},
h(a){return A.bY(this)},
a3(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$idf:1}
A.bW.prototype={}
A.H.prototype={
gj(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var t=this.a
return new A.aE(t,t.r,t.e,this.$ti.i("aE<1>"))}}
A.aE.prototype={
gm(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.b(A.T(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iE:1}
A.O.prototype={
gj(a){return this.a.a},
gq(a){var t=this.a
return new A.aF(t,t.r,t.e,this.$ti.i("aF<1>"))}}
A.aF.prototype={
gm(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.b(A.T(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iE:1}
A.aC.prototype={
gj(a){return this.a.a},
gq(a){var t=this.a
return new A.aD(t,t.r,t.e,this.$ti.i("aD<1,2>"))}}
A.aD.prototype={
gm(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.b(A.T(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.V(t.a,t.b,s.$ti.i("V<1,2>"))
s.c=t.c
return!0}},
$iE:1}
A.cu.prototype={
$1(a){return this.a(a)},
$S:0}
A.cv.prototype={
$2(a,b){return this.a(a,b)},
$S:2}
A.cw.prototype={
$1(a){return this.a(A.u(a))},
$S:3}
A.bm.prototype={
h(a){return"RegExp/"+this.a+"/"+this.b.flags},
aj(a){var t=this.b.exec(a)
if(t==null)return null
return new A.ch(t)},
$ic2:1,
$ieU:1}
A.ch.prototype={}
A.ca.prototype={
A(){var t=this.b
if(t===this)throw A.b(new A.aB("Field '"+this.a+"' has not been initialized."))
return t}}
A.a2.prototype={
gB(a){return B.D},
aE(a,b,c){var t=new DataView(a,b)
return t},
ah(a){return this.aE(a,0,null)},
$ip:1,
$ia2:1}
A.aI.prototype={
gaF(a){if(((a.$flags|0)&2)!==0)return new A.cl(a.buffer)
else return a.buffer}}
A.cl.prototype={
ah(a){var t=A.eQ(this.a,0,null)
t.$flags=3
return t}}
A.br.prototype={
gB(a){return B.E},
$ip:1}
A.ai.prototype={
gj(a){return a.length},
$iay:1}
A.aH.prototype={$ij:1,$id:1,$iI:1}
A.bs.prototype={
gB(a){return B.G},
$ip:1,
$icG:1}
A.aJ.prototype={
gB(a){return B.H},
gj(a){return a.length},
$ip:1}
A.aX.prototype={}
A.aY.prototype={}
A.K.prototype={
i(a){return A.ck(v.typeUniverse,this,a)},
H(a){return A.fk(v.typeUniverse,this,a)}}
A.bG.prototype={}
A.ci.prototype={
h(a){return A.B(this.a,null)}}
A.bF.prototype={
h(a){return this.a}}
A.aZ.prototype={}
A.bX.prototype={
$2(a,b){this.a.v(0,this.b.a(a),this.c.a(b))},
$S:4}
A.L.prototype={
gq(a){return new A.a0(a,a.length,A.ao(a).i("a0<L.E>"))},
I(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gam(a){return a.length!==0},
ag(a,b){var t,s
A.ao(a).i("a6(L.E)").a(b)
t=a.length
for(s=0;s<t;++s)if(b.$1(a[s]))return!0
return!1},
h(a){return A.dd(a,"[","]")}}
A.z.prototype={
F(a,b){var t,s,r,q=A.r(this)
q.i("~(z.K,z.V)").a(b)
for(t=this.gP(),t=t.gq(t),q=q.i("z.V");t.k();){s=t.gm()
r=this.u(0,s)
b.$2(s,r==null?q.a(r):r)}},
gj(a){var t=this.gP()
return t.gj(t)},
gJ(a){var t=this.gP()
return t.gJ(t)},
h(a){return A.bY(this)},
$iJ:1}
A.bZ.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.i(a)
s.a=(s.a+=t)+": "
t=A.i(b)
s.a+=t},
$S:1}
A.b2.prototype={}
A.ah.prototype={
F(a,b){this.a.F(0,this.$ti.i("~(1,2)").a(b))},
gJ(a){return this.a.a===0},
gj(a){return this.a.a},
h(a){return A.bY(this.a)},
gap(){var t=this.a
return new A.O(t,A.r(t).i("O<2>"))},
$iJ:1}
A.aR.prototype={}
A.al.prototype={}
A.bH.prototype={
u(a,b){var t,s=this.b
if(s==null)return this.c.u(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.aB(b):t}},
gj(a){return this.b==null?this.c.a:this.U().length},
gJ(a){return this.gj(0)===0},
gP(){if(this.b==null){var t=this.c
return new A.H(t,A.r(t).i("H<1>"))}return new A.bI(this)},
F(a,b){var t,s,r,q,p=this
u.x.a(b)
if(p.b==null)return p.c.F(0,b)
t=p.U()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.cp(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.b(A.T(p))}},
U(){var t=u.M.a(this.c)
if(t==null)t=this.c=A.v(Object.keys(this.a),u.s)
return t},
aB(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.cp(this.a[a])
return this.b[a]=t}}
A.bI.prototype={
gj(a){return this.a.gj(0)},
I(a,b){var t=this.a
if(t.b==null)t=t.gP().I(0,b)
else{t=t.U()
if(!(b<t.length))return A.a(t,b)
t=t[b]}return t},
gq(a){var t=this.a
if(t.b==null){t=t.gP()
t=t.gq(t)}else{t=t.U()
t=new J.Z(t,t.length,A.a4(t).i("Z<1>"))}return t}}
A.bb.prototype={}
A.bd.prototype={}
A.aA.prototype={
h(a){var t=A.bf(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.bo.prototype={
h(a){return"Cyclic error in JSON stringify"}}
A.bT.prototype={
aI(a,b){var t=A.fU(a,this.gaJ().a)
return t},
aK(a,b){var t=A.f6(a,this.gaL().b,null)
return t},
gaL(){return B.B},
gaJ(){return B.A}}
A.bV.prototype={}
A.bU.prototype={}
A.cf.prototype={
ar(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.c.S(a,s,r)
s=r+1
p=A.o(92)
t.a+=p
p=A.o(117)
t.a+=p
p=A.o(100)
t.a+=p
p=q>>>8&15
p=A.o(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.o(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.o(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.c.S(a,s,r)
s=r+1
p=A.o(92)
t.a+=p
switch(q){case 8:p=A.o(98)
t.a+=p
break
case 9:p=A.o(116)
t.a+=p
break
case 10:p=A.o(110)
t.a+=p
break
case 12:p=A.o(102)
t.a+=p
break
case 13:p=A.o(114)
t.a+=p
break
default:p=A.o(117)
t.a+=p
p=A.o(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.o(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.o(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.c.S(a,s,r)
s=r+1
p=A.o(92)
t.a+=p
p=A.o(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.c.S(a,s,n)},
a_(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.b(new A.bo(a,null))}B.b.l(t,a)},
W(a){var t,s,r,q,p=this
if(p.aq(a))return
p.a_(a)
try{t=p.b.$1(a)
if(!p.aq(t)){r=A.de(a,null,p.gab())
throw A.b(r)}r=p.a
if(0>=r.length)return A.a(r,-1)
r.pop()}catch(q){s=A.cY(q)
r=A.de(a,s,p.gab())
throw A.b(r)}},
aq(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.m.h(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.ar(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.a_(a)
r.aS(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.a_(a)
s=r.aT(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return s}else return!1},
aS(a){var t,s=this.c
s.a+="["
if(J.ev(a)){if(0>=a.length)return A.a(a,0)
this.W(a[0])
for(t=1;t<a.length;++t){s.a+=","
this.W(a[t])}}s.a+="]"},
aT(a){var t,s,r,q,p,o,n=this,m={}
if(a.gJ(a)){n.c.a+="{}"
return!0}t=a.gj(a)*2
s=A.eO(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.F(0,new A.cg(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.ar(A.u(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.a(s,o)
n.W(s[o])}q.a+="}"
return!0}}
A.cg.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.b.v(t,s.a++,a)
B.b.v(t,s.a++,b)},
$S:1}
A.ce.prototype={
gab(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.k.prototype={
p(a){var t,s,r=this,q=r.c
if(q===0)return r
t=!r.a
s=r.b
q=A.t(q,s)
return new A.k(q===0?!1:t,s,q)},
aw(a){var t,s,r,q,p,o,n,m=this.c
if(m===0)return $.w()
t=m+a
s=this.b
r=new Uint16Array(t)
for(q=m-1,p=s.length;q>=0;--q){o=q+a
if(!(q<p))return A.a(s,q)
n=s[q]
if(!(o>=0&&o<t))return A.a(r,o)
r[o]=n}p=this.a
o=A.t(t,r)
return new A.k(o===0?!1:p,r,o)},
az(a){var t,s,r,q,p,o,n,m,l=this,k=l.c
if(k===0)return $.w()
t=k-a
if(t<=0)return l.a?$.d0():$.w()
s=l.b
r=new Uint16Array(t)
for(q=s.length,p=a;p<k;++p){o=p-a
if(!(p>=0&&p<q))return A.a(s,p)
n=s[p]
if(!(o<t))return A.a(r,o)
r[o]=n}o=l.a
n=A.t(t,r)
m=new A.k(n===0?!1:o,r,n)
if(o)for(p=0;p<a;++p){if(!(p<q))return A.a(s,p)
if(s[p]!==0)return m.O(0,$.Y())}return m},
L(a,b){var t,s,r,q,p,o=this
if(b<0)throw A.b(A.b6("shift-amount must be posititve "+b))
t=o.c
if(t===0)return o
s=B.a.C(b,16)
if(B.a.R(b,16)===0)return o.aw(s)
r=t+s+1
q=new Uint16Array(r)
A.dx(o.b,t,b,q)
t=o.a
p=A.t(r,q)
return new A.k(p===0?!1:t,q,p)},
N(a,b){var t,s,r,q,p,o,n,m,l,k=this
if(b<0)throw A.b(A.b6("shift-amount must be posititve "+b))
t=k.c
if(t===0)return k
s=B.a.C(b,16)
r=B.a.R(b,16)
if(r===0)return k.az(s)
q=t-s
if(q<=0)return k.a?$.d0():$.w()
p=k.b
o=new Uint16Array(q)
A.f3(p,t,b,o)
t=k.a
n=A.t(q,o)
m=new A.k(n===0?!1:t,o,n)
if(t){t=p.length
if(!(s>=0&&s<t))return A.a(p,s)
if((p[s]&B.a.L(1,r)-1)>>>0!==0)return m.O(0,$.Y())
for(l=0;l<s;++l){if(!(l<t))return A.a(p,l)
if(p[l]!==0)return m.O(0,$.Y())}}return m},
t(a,b){var t,s
u.F.a(b)
t=this.a
if(t===b.a){s=A.c7(this.b,this.c,b.b,b.c)
return t?0-s:s}return t?-1:1},
Z(a,b){var t,s,r,q=this,p=q.c,o=a.c
if(p<o)return a.Z(q,b)
if(p===0)return $.w()
if(o===0)return q.a===b?q:q.p(0)
t=p+1
s=new Uint16Array(t)
A.f_(q.b,p,a.b,o,s)
r=A.t(t,s)
return new A.k(r===0?!1:b,s,r)},
T(a,b){var t,s,r,q=this,p=q.c
if(p===0)return $.w()
t=a.c
if(t===0)return q.a===b?q:q.p(0)
s=new Uint16Array(p)
A.bE(q.b,p,a.b,t,s)
r=A.t(p,s)
return new A.k(r===0?!1:b,s,r)},
K(a,b){var t,s,r=this,q=r.c
if(q===0)return b
t=b.c
if(t===0)return r
s=r.a
if(s===b.a)return r.Z(b,s)
if(A.c7(r.b,q,b.b,t)>=0)return r.T(b,s)
return b.T(r,!s)},
O(a,b){var t,s,r=this,q=r.c
if(q===0)return b.p(0)
t=b.c
if(t===0)return r
s=r.a
if(s!==b.a)return r.Z(b,s)
if(A.c7(r.b,q,b.b,t)>=0)return r.T(b,s)
return b.T(r,!s)},
G(a,b){var t,s,r,q,p,o,n,m=this.c,l=b.c
if(m===0||l===0)return $.w()
t=m+l
s=this.b
r=b.b
q=new Uint16Array(t)
for(p=r.length,o=0;o<l;){if(!(o<p))return A.a(r,o)
A.dy(r[o],s,0,q,o,m);++o}p=this.a!==b.a
n=A.t(t,q)
return new A.k(n===0?!1:p,q,n)},
a0(a){var t,s,r,q
if(this.c<a.c)return $.w()
this.aa(a)
t=$.cJ.A()-$.aU.A()
s=A.cL($.cI.A(),$.aU.A(),$.cJ.A(),t)
r=A.t(t,s)
q=new A.k(!1,s,r)
return this.a!==a.a&&r>0?q.p(0):q},
ac(a){var t,s,r,q=this
if(q.c<a.c)return q
q.aa(a)
t=A.cL($.cI.A(),0,$.aU.A(),$.aU.A())
s=A.t($.aU.A(),t)
r=new A.k(!1,t,s)
if($.cK.A()>0)r=r.N(0,$.cK.A())
return q.a&&r.c>0?r.p(0):r},
aa(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c
if(c===$.du&&a.c===$.dw&&d.b===$.dt&&a.b===$.dv)return
t=a.b
s=a.c
r=s-1
if(!(r>=0&&r<t.length))return A.a(t,r)
q=16-B.a.gai(t[r])
if(q>0){p=new Uint16Array(s+5)
o=A.ds(t,s,q,p)
n=new Uint16Array(c+5)
m=A.ds(d.b,c,q,n)}else{n=A.cL(d.b,0,c,c+2)
o=s
p=t
m=c}r=o-1
if(!(r>=0&&r<p.length))return A.a(p,r)
l=p[r]
k=m-o
j=new Uint16Array(m)
i=A.cM(p,o,k,j)
h=m+1
r=n.$flags|0
if(A.c7(n,m,j,i)>=0){r&2&&A.m(n)
if(!(m>=0&&m<n.length))return A.a(n,m)
n[m]=1
A.bE(n,h,j,i,n)}else{r&2&&A.m(n)
if(!(m>=0&&m<n.length))return A.a(n,m)
n[m]=0}r=o+2
g=new Uint16Array(r)
if(!(o>=0&&o<r))return A.a(g,o)
g[o]=1
A.bE(g,o+1,p,o,g)
f=m-1
for(r=n.length;k>0;){e=A.f0(l,n,f);--k
A.dy(e,g,0,n,k,o)
if(!(f>=0&&f<r))return A.a(n,f)
if(n[f]<e){i=A.cM(g,o,k,j)
A.bE(n,h,j,i,n)
while(--e,n[f]<e)A.bE(n,h,j,i,n)}--f}$.dt=d.b
$.du=c
$.dv=t
$.dw=s
$.cI.b=n
$.cJ.b=h
$.aU.b=o
$.cK.b=q},
gn(a){var t,s,r,q,p=new A.c8(),o=this.c
if(o===0)return 6707
t=this.a?83585:429689
for(s=this.b,r=s.length,q=0;q<o;++q){if(!(q<r))return A.a(s,q)
t=p.$2(t,s[q])}return new A.c9().$1(t)},
E(a,b){if(b==null)return!1
return b instanceof A.k&&this.t(0,b)===0},
Y(a,b){if(b.c===0)throw A.b(B.e)
return this.a0(b)},
ao(a){var t,s
if(a===0)return $.Y()
t=$.Y()
for(s=this;a!==0;){if((a&1)===1)t=t.G(0,s)
a=a>>>1
if(a!==0)s=s.G(0,s)}return t},
V(a){var t,s,r,q
for(t=this.c-1,s=this.b,r=s.length,q=0;t>=0;--t){if(!(t<r))return A.a(s,t)
q=q*65536+s[t]}return this.a?-q:q},
h(a){var t,s,r,q,p,o=this,n=o.c
if(n===0)return"0"
if(n===1){if(o.a){n=o.b
if(0>=n.length)return A.a(n,0)
return B.a.h(-n[0])}n=o.b
if(0>=n.length)return A.a(n,0)
return B.a.h(n[0])}t=A.v([],u.s)
n=o.a
s=n?o.p(0):o
while(s.c>1){r=$.d_()
if(r.c===0)A.D(B.e)
q=s.ac(r).h(0)
B.b.l(t,q)
p=q.length
if(p===1)B.b.l(t,"000")
if(p===2)B.b.l(t,"00")
if(p===3)B.b.l(t,"0")
s=s.a0(r)}r=s.b
if(0>=r.length)return A.a(r,0)
B.b.l(t,B.a.h(r[0]))
if(n)B.b.l(t,"-")
return new A.aN(t,u.q).aP(0)},
$ib9:1,
$ix:1}
A.c8.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:5}
A.c9.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:6}
A.f.prototype={}
A.b7.prototype={
h(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bf(t)
return"Assertion failed"}}
A.aQ.prototype={}
A.R.prototype={
ga2(){return"Invalid argument"+(!this.a?"(s)":"")},
ga1(){return""},
h(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.ga2()+r+p
if(!t.a)return o
return o+t.ga1()+": "+A.bf(t.ga6())},
ga6(){return this.b}}
A.aM.prototype={
ga6(){return A.dM(this.b)},
ga2(){return"RangeError"},
ga1(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.i(r):""
else if(r==null)t=": Not greater than or equal to "+A.i(s)
else if(r>s)t=": Not in inclusive range "+A.i(s)+".."+A.i(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.i(s)
return t}}
A.bg.prototype={
ga6(){return A.b3(this.b)},
ga2(){return"RangeError"},
ga1(){if(A.b3(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gj(a){return this.f}}
A.aS.prototype={
h(a){return"Unsupported operation: "+this.a}}
A.bC.prototype={
h(a){return"UnimplementedError: "+this.a}}
A.bz.prototype={
h(a){return"Bad state: "+this.a}}
A.bc.prototype={
h(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bf(t)+"."}}
A.bt.prototype={
h(a){return"Out of Memory"},
$if:1}
A.aP.prototype={
h(a){return"Stack Overflow"},
$if:1}
A.cc.prototype={
h(a){return"Exception: "+this.a}}
A.av.prototype={
h(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.b
if(typeof r=="string"){if(r.length>78)r=B.c.S(r,0,75)+"..."
return s+"\n"+r}else return s}}
A.bh.prototype={
h(a){return"IntegerDivisionByZeroException"},
$if:1}
A.d.prototype={
gj(a){var t,s=this.gq(this)
for(t=0;s.k();)++t
return t},
I(a,b){var t,s=this.gq(this)
for(t=b;s.k();){if(t===0)return s.gm();--t}throw A.b(A.da(b,b-t,this,"index"))},
h(a){return A.eG(this,"(",")")}}
A.V.prototype={
h(a){return"MapEntry("+A.i(this.a)+": "+A.i(this.b)+")"}}
A.aK.prototype={
gn(a){return A.h.prototype.gn.call(this,0)},
h(a){return"null"}}
A.h.prototype={$ih:1,
E(a,b){return this===b},
gn(a){return A.bv(this)},
h(a){return"Instance of '"+A.bw(this)+"'"},
gB(a){return A.e3(this)},
toString(){return this.h(this)}}
A.aj.prototype={
gj(a){return this.a.length},
h(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ieW:1}
A.cq.prototype={
$2(a,b){var t,s,r
A.u(a)
A.u(b)
t=this.a
s=t.u(0,b)
s.toString
t=t.u(0,a)
t.toString
r=s.t(0,t)
return r!==0?r:B.c.t(a,b)},
$S:7}
A.be.prototype={
E(a,b){if(b==null)return!1
return b instanceof A.be},
gn(a){return A.di("EUR",2)},
h(a){return"EUR"}}
A.bp.prototype={
h(a){return A.e3(this).h(0)+": "+this.a}}
A.bQ.prototype={}
A.bM.prototype={}
A.c_.prototype={}
A.bO.prototype={}
A.c0.prototype={}
A.bN.prototype={}
A.bR.prototype={}
A.A.prototype={
ad(a){var t=a.b,s=this.b
if(!t.E(0,s))throw A.b(new A.bM("Currency mismatch: "+s.h(0)+" vs "+t.h(0)))},
t(a,b){u.B.a(b)
this.ad(b)
return B.a.t(this.a,b.a)},
a5(){var t,s,r,q,p=this.a,o=A.W(p)
if(o.a)o=o.p(0)
t=p<0?"-":""
s=o.Y(0,A.W(10).ao(2))
p=A.W(10).ao(2)
if(p.c===0)A.D(B.e)
r=o.ac(p)
if(r.a)r=p.a?r.O(0,p):r.K(0,p)
q=B.c.an(r.h(0),2,"0")
return t+s.h(0)+"."+q},
E(a,b){if(b==null)return!1
return b instanceof A.A&&b.a===this.a&&b.b.E(0,this.b)},
gn(a){return A.di(this.a,this.b)},
h(a){return this.a5()+" EUR"},
$ix:1}
A.c4.prototype={}
A.bP.prototype={
aD(a){var t,s,r,q=this.a,p=q.length
if(p===0)throw A.b(B.n)
t=A.bq(u.N,u.S)
for(s=0;s<p;++s){r=q[s]
if(r.length===0)A.D(A.d8("participant"))
if(t.aH(r))throw A.b(new A.bN('Participant "'+r+'" is listed more than once'))
t.v(0,r,1)}return A.h0(a,A.dW(a.a,t))}}
A.cn.prototype={
$1(a){return typeof a!="string"},
$S:8}
A.co.prototype={
$1(a){var t
A.b3(a)
t=this.a.a
return new A.A(A.cr(a),t.b)},
$S:9};(function aliases(){var t=J.U.prototype
t.av=t.h})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._static_1
t(J,"fH","eK",10)
s(A,"h5","fy",0)
t(A,"cT","fv",11)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.h,null)
r(A.h,[A.cB,J.bi,A.aO,J.Z,A.f,A.c3,A.d,A.a0,A.aG,A.ac,A.ah,A.ar,A.aW,A.c5,A.c1,A.S,A.z,A.bW,A.aE,A.aF,A.aD,A.bm,A.ch,A.ca,A.cl,A.K,A.bG,A.ci,A.L,A.b2,A.bb,A.bd,A.cf,A.k,A.bt,A.aP,A.cc,A.av,A.bh,A.V,A.aK,A.aj,A.be,A.bp,A.A,A.c4])
r(J.bi,[J.bk,J.ax,J.az,J.af,J.ag,J.ae,J.a_])
r(J.az,[J.U,J.n,A.a2,A.aI])
r(J.U,[J.bu,J.ak,J.M])
s(J.bj,A.aO)
s(J.bS,J.n)
r(J.ae,[J.aw,J.bl])
r(A.f,[A.aB,A.aQ,A.bn,A.bD,A.by,A.bF,A.aA,A.b7,A.R,A.aS,A.bC,A.bz,A.bc])
r(A.d,[A.j,A.a1,A.aV])
r(A.j,[A.P,A.H,A.O,A.aC])
s(A.au,A.a1)
r(A.P,[A.aN,A.bI])
s(A.al,A.ah)
s(A.aR,A.al)
s(A.as,A.aR)
s(A.at,A.ar)
s(A.aL,A.aQ)
r(A.S,[A.ba,A.bB,A.cu,A.cw,A.c9,A.cn,A.co])
r(A.bB,[A.bA,A.ab])
r(A.z,[A.N,A.bH])
r(A.ba,[A.cv,A.bX,A.bZ,A.cg,A.c8,A.cq])
r(A.aI,[A.br,A.ai])
s(A.aX,A.ai)
s(A.aY,A.aX)
s(A.aH,A.aY)
r(A.aH,[A.bs,A.aJ])
s(A.aZ,A.bF)
s(A.bo,A.aA)
s(A.bT,A.bb)
r(A.bd,[A.bV,A.bU])
s(A.ce,A.cf)
r(A.R,[A.aM,A.bg])
r(A.bp,[A.bQ,A.bM,A.c_,A.bO,A.c0,A.bN,A.bR])
s(A.bP,A.c4)
t(A.aX,A.L)
t(A.aY,A.ac)
t(A.al,A.b2)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",e0:"double",G:"num",e:"String",a6:"bool",aK:"Null",I:"List",h:"Object",J:"Map",y:"JSObject"},mangledNames:{},types:["@(@)","~(h?,h?)","@(@,e)","@(e)","~(@,@)","c(c,c)","c(c)","c(e,e)","a6(@)","A(c)","c(@,@)","e(e,e)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti")}
A.fj(v.typeUniverse,JSON.parse('{"M":"U","bu":"U","ak":"U","hr":"a2","bk":{"a6":[],"p":[]},"ax":{"p":[]},"az":{"y":[]},"U":{"y":[]},"n":{"I":["1"],"j":["1"],"y":[],"d":["1"]},"bj":{"aO":[]},"bS":{"n":["1"],"I":["1"],"j":["1"],"y":[],"d":["1"]},"Z":{"E":["1"]},"ae":{"G":[],"x":["G"]},"aw":{"c":[],"G":[],"x":["G"],"p":[]},"bl":{"G":[],"x":["G"],"p":[]},"a_":{"e":[],"x":["e"],"c2":[],"p":[]},"aB":{"f":[]},"j":{"d":["1"]},"P":{"j":["1"],"d":["1"]},"a0":{"E":["1"]},"a1":{"d":["2"],"d.E":"2"},"au":{"a1":["1","2"],"j":["2"],"d":["2"],"d.E":"2"},"aG":{"E":["2"]},"aN":{"P":["1"],"j":["1"],"d":["1"],"d.E":"1","P.E":"1"},"as":{"aR":["1","2"],"al":["1","2"],"ah":["1","2"],"b2":["1","2"],"J":["1","2"]},"ar":{"J":["1","2"]},"at":{"ar":["1","2"],"J":["1","2"]},"aV":{"d":["1"],"d.E":"1"},"aW":{"E":["1"]},"aL":{"f":[]},"bn":{"f":[]},"bD":{"f":[]},"S":{"ad":[]},"ba":{"ad":[]},"bB":{"ad":[]},"bA":{"ad":[]},"ab":{"ad":[]},"by":{"f":[]},"N":{"z":["1","2"],"df":["1","2"],"J":["1","2"],"z.K":"1","z.V":"2"},"H":{"j":["1"],"d":["1"],"d.E":"1"},"aE":{"E":["1"]},"O":{"j":["1"],"d":["1"],"d.E":"1"},"aF":{"E":["1"]},"aC":{"j":["V<1,2>"],"d":["V<1,2>"],"d.E":"V<1,2>"},"aD":{"E":["V<1,2>"]},"bm":{"eU":[],"c2":[]},"a2":{"y":[],"p":[]},"aI":{"y":[]},"br":{"y":[],"p":[]},"ai":{"ay":["1"],"y":[]},"aH":{"L":["c"],"I":["c"],"ay":["c"],"j":["c"],"y":[],"d":["c"],"ac":["c"]},"bs":{"cG":[],"L":["c"],"I":["c"],"ay":["c"],"j":["c"],"y":[],"d":["c"],"ac":["c"],"p":[],"L.E":"c"},"aJ":{"L":["c"],"I":["c"],"ay":["c"],"j":["c"],"y":[],"d":["c"],"ac":["c"],"p":[],"L.E":"c"},"bF":{"f":[]},"aZ":{"f":[]},"z":{"J":["1","2"]},"ah":{"J":["1","2"]},"aR":{"al":["1","2"],"ah":["1","2"],"b2":["1","2"],"J":["1","2"]},"bH":{"z":["e","@"],"J":["e","@"],"z.K":"e","z.V":"@"},"bI":{"P":["e"],"j":["e"],"d":["e"],"d.E":"e","P.E":"e"},"aA":{"f":[]},"bo":{"f":[]},"b9":{"x":["b9"]},"c":{"G":[],"x":["G"]},"G":{"x":["G"]},"e":{"x":["e"],"c2":[]},"k":{"b9":[],"x":["b9"]},"b7":{"f":[]},"aQ":{"f":[]},"R":{"f":[]},"aM":{"f":[]},"bg":{"f":[]},"aS":{"f":[]},"bC":{"f":[]},"bz":{"f":[]},"bc":{"f":[]},"bt":{"f":[]},"aP":{"f":[]},"bh":{"f":[]},"aj":{"eW":[]},"A":{"x":["A"]},"eY":{"I":["c"],"j":["c"],"d":["c"]},"cG":{"I":["c"],"j":["c"],"d":["c"]}}'))
A.fi(v.typeUniverse,JSON.parse('{"j":1,"ai":1,"bb":2,"bd":2}'))
var u=(function rtii(){var t=A.cU
return{t:t("b9"),U:t("x<@>"),O:t("j<@>"),C:t("f"),Z:t("ad"),V:t("d<@>"),s:t("n<e>"),b:t("n<@>"),T:t("ax"),m:t("y"),g:t("M"),p:t("ay<@>"),j:t("I<@>"),f:t("J<@,@>"),B:t("A"),P:t("aK"),K:t("h"),L:t("hs"),q:t("aN<e>"),N:t("e"),R:t("p"),o:t("ak"),F:t("k"),y:t("a6"),i:t("e0"),z:t("@"),S:t("c"),Q:t("d9<aK>?"),A:t("y?"),M:t("I<@>?"),X:t("h?"),v:t("e?"),u:t("a6?"),I:t("e0?"),w:t("c?"),n:t("G?"),H:t("G"),x:t("~(e,@)")}})();(function constants(){B.x=J.bi.prototype
B.b=J.n.prototype
B.a=J.aw.prototype
B.m=J.ae.prototype
B.c=J.a_.prototype
B.y=J.M.prototype
B.z=J.az.prototype
B.C=A.aJ.prototype
B.o=J.bu.prototype
B.i=J.ak.prototype
B.f=new A.be()
B.e=new A.bh()
B.j=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.p=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.v=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.q=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.u=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.t=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.r=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.k=function(hooks) { return hooks; }

B.l=new A.bT()
B.w=new A.bt()
B.I=new A.c3()
B.h=new A.av("Negative amount",null)
B.A=new A.bU(null)
B.B=new A.bV(null)
B.d=new A.c_("Amount outside the supported range +-(2^53 - 1) minor units")
B.n=new A.c0("At least one participant is required")
B.D=A.bL("hm")
B.E=A.bL("hn")
B.F=A.bL("h")
B.G=A.bL("cG")
B.H=A.bL("eY")})();(function staticFields(){$.cd=null
$.C=A.v([],A.cU("n<h>"))
$.dj=null
$.d5=null
$.d4=null
$.e4=null
$.dX=null
$.e7=null
$.cs=null
$.cx=null
$.cV=null
$.dt=null
$.du=null
$.dv=null
$.dw=null
$.cI=A.cb("_lastQuoRemDigits")
$.cJ=A.cb("_lastQuoRemUsed")
$.aU=A.cb("_lastRemUsed")
$.cK=A.cb("_lastRem_nsh")})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal,s=hunkHelpers.lazy
t($,"hp","e9",()=>A.e2("_$dart_dartClosure"))
t($,"ho","cZ",()=>A.e2("_$dart_dartClosure_dartJSInterop"))
t($,"hM","ep",()=>A.v([new J.bj()],A.cU("n<aO>")))
t($,"ht","eb",()=>A.Q(A.c6({
toString:function(){return"$receiver$"}})))
t($,"hu","ec",()=>A.Q(A.c6({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"hv","ed",()=>A.Q(A.c6(null)))
t($,"hw","ee",()=>A.Q(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"hz","eh",()=>A.Q(A.c6(void 0)))
t($,"hA","ei",()=>A.Q(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"hy","eg",()=>A.Q(A.dp(null)))
t($,"hx","ef",()=>A.Q(function(){try{null.$method$}catch(r){return r.message}}()))
t($,"hC","ek",()=>A.Q(A.dp(void 0)))
t($,"hB","ej",()=>A.Q(function(){try{(void 0).$method$}catch(r){return r.message}}()))
t($,"hJ","w",()=>A.aT(0))
t($,"hH","Y",()=>A.aT(1))
t($,"hI","en",()=>A.aT(2))
t($,"hF","d0",()=>$.Y().p(0))
t($,"hD","d_",()=>A.aT(1e4))
s($,"hG","em",()=>A.dk("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1))
t($,"hE","el",()=>new Uint8Array(A.fx(8)))
t($,"hK","eo",()=>A.e5(B.F))
t($,"hL","d1",()=>A.W(9007199254740991))
t($,"hq","ea",()=>A.dk("^([+-]?)([0-9]+)(?:[.,]([0-9]+))?$",!0))})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.a2,SharedArrayBuffer:A.a2,ArrayBufferView:A.aI,DataView:A.br,Uint16Array:A.bs,Uint8Array:A.aJ})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Uint16Array:true,Uint8Array:false})
A.ai.$nativeSuperclassTag="ArrayBufferView"
A.aX.$nativeSuperclassTag="ArrayBufferView"
A.aY.$nativeSuperclassTag="ArrayBufferView"
A.aH.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.hh
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()